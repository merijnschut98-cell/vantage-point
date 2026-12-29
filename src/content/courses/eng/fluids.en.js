// eng.fluids (EN): Pumps, flow and heat as 4 topics × 4 levels: flow and pressure in pipes, pumps, heat transfer and heat exchangers, steam and utilities.
export default {
  lessons: [
    // Topic: Flow and pressure in pipes
    {
      id: 'eng.fluids.flow',
      gist: 'Friction uses up the pressure the pump makes; in turbulent flow the pressure drop grows roughly with the square of the flow.',
      title: 'Pressure, flow and pressure drop',
      pre: [
        {
          q: 'The flow through an existing pipe doubles. The flow is turbulent (swirling), as in most process pipes. What happens to the pressure lost to friction in the pipe, roughly?',
          options: ['It roughly doubles, in step with the flow', 'It stays the same, because the pipe is unchanged', 'It roughly quadruples', 'It halves, because the liquid moves faster'],
          answer: 'It roughly quadruples',
          why: 'In turbulent flow the friction pressure drop rises roughly with the velocity squared: 2 × 2 = 4.',
        },
      ],
      parts: [
        {
          id: 'head',
          title: 'Pressure and head',
          teach: [
            'Liquids flow from high to low pressure. A pump makes the pressure; pipes, bends, valves, filters and heat exchangers (units that pass heat from one liquid to another) use it up through friction.\n\nPump people talk in head: the height in metres to which the pump could lift the liquid. 10 m of water is about 1 bar. A centrifugal pump, one with a spinning wheel inside, gives the same head with any thin liquid; the pressure that head gives scales with density, the mass per m³.',
          ],
          why: [
            'Liquid flows toward lower pressure, so the pump builds pressure at the start and friction takes it away. A column of liquid presses down with its weight, so pressure can also be given as a height in metres.',
          ],
          simpler: [
            'Think of a water tower above a village. The higher the water stands, the harder it comes out of the tap. That is why pump people say a pump can lift liquid so many metres, instead of giving so much pressure. On the way through the pipes some of that push is lost.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'drop',
          title: 'Pressure drop and flow',
          teach: [
            'The pressure drop is the pressure lost to friction between two points. In turbulent flow, the swirling flow found in most process pipes, it rises roughly with the velocity squared. Double the flow in the same pipe and the drop roughly quadruples.\n\nThat is why pushing more through an existing line often fails: the pump can’t deliver the extra pressure. One pipe size larger lowers the velocity, and the drop falls sharply.',
          ],
          why: [
            'In turbulent flow the liquid swirls against the wall and against itself. More speed means more liquid colliding every second, and each collision is also harder, so friction grows with the square of the speed.',
          ],
          simpler: [
            'Think of a busy corridor after a concert. When everyone walks faster, people bump into each other and the walls more often and harder, and it takes much more effort to get ahead. A wider corridor gives everyone more room, so it is much calmer there.',
          ],
          ask: ['r0'],
        },
        {
          id: 'speed',
          title: 'Velocity and pipe size',
          teach: [
            'Velocity = flow / pipe cross-section, the area of the inside circle. Typical design velocities for water-like liquids are 1 to 3 m/s. Above that, erosion (the liquid wearing the pipe away), noise and pressure drop climb; below it, solids may settle.\n\nPipe size is given as DN, the nominal diameter in mm: DN50 is roughly 50 mm inside. The real bore depends on the wall thickness, so ask for it when the numbers get tight.',
          ],
          why: [
            'The same amount of liquid has to pass through less cross-section, so it moves faster. Fast liquid scours and makes noise; slow liquid can no longer carry its solid particles, which then sink to the bottom.',
          ],
          simpler: [
            'Think of a stream. Where it is wide, it flows slowly and the sand stays on the bed. Where it narrows, it flows fast and scours away the bank. A pipe therefore gets a size in the middle: not too narrow, not too wide.',
          ],
          ask: ['r4'],
        },
        {
          id: 'laminar',
          title: 'Laminar or turbulent',
          teach: [
            'Slow, thick flow is laminar: layers slide smoothly past each other, fastest in the centre. Most flows of thin liquids are turbulent.\n\nThe Reynolds number tells which: density × velocity × diameter / viscosity (how thick the liquid is). Below about 2,300 the flow is laminar, above about 4,000 turbulent. Water at 1.4 m/s in a 50 mm pipe gives about 70,000; a thick syrup in the same pipe can drop below 100. Turbulence mixes and transfers heat well; laminar flow heats up slowly.',
          ],
          why: [
            'Stickiness damps every disturbance, so a slow or thick liquid stays in neat layers. At high speed the tendency to keep moving straight on wins and small disturbances turn into eddies. The Reynolds number weighs the two against each other.',
          ],
          simpler: [
            'Honey dripping off a spoon flows in smooth layers: its thickness damps every unrest. Water tumbling down as a waterfall swirls and splashes, because it is too fast to stay calm. That swirling mixes everything, the heat included.',
          ],
          model: { id: 'eng.fluids.flow.laminar', after: 0 },
          ask: ['r3', 'c0'],
        },
        {
          id: 'fittings',
          title: 'Fittings, filters and pipe choice',
          teach: [
            'In practice every bend, valve and filter adds its own pressure drop; engineers count each as a length of straight pipe that loses the same. A clogged strainer, a coarse filter that catches debris, can lose several times the pressure of a clean one.\n\nExperts argue over pipe size: a bigger pipe costs more to buy, a smaller one costs pumping energy for twenty years. A sharp question when a line won’t deliver: “What is the pressure before and after each filter and valve, right now?”',
          ],
          why: [
            'Where the flow turns or has to squeeze through a narrowing, it breaks away from the wall and swirls. That costs energy just like friction. A clogged filter forces everything through a smaller opening, so the loss grows there.',
          ],
          simpler: [
            'Think of a motorway. On the straight stretch everyone drives smoothly on. At a sharp bend or where lanes merge, cars brake and speed up again, and that costs time and fuel. A pipe with bends and filters loses pressure in the same way.',
          ],
          example: {
            kind: 'worked',
            text: 'A cooling water circuit pumps 10 m³ per hour through a DN50 line. The velocity is about 1.4 m/s and the friction drop is 0.8 bar.\n\nA new machine needs double the flow, 20 m³ per hour. The velocity becomes 2.8 m/s and the drop roughly four times larger, about 3.2 bar. The pump can only add 2 bar at that flow, so it won’t work. With a DN80 line the velocity falls to about 1.1 m/s and the drop to roughly 0.3 bar: the pipe, not the pump, was the problem.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Double the flow in that line and you need four times the pressure. The pump won’t make it, so we upsize the pipe.”',
      recall: [
        {
          q: 'A pipe carries 12 m³ of water per hour. The water swirls (turbulent flow) and loses 0.5 bar to friction. The flow is raised to 18 m³ per hour in the same pipe. Roughly what happens to the drop?',
          hint: 'First see by what factor the flow grows. In turbulent flow, does the drop grow by that same factor, or faster?',
          options: ['It rises in proportion to the flow, to about 0.75 bar', 'It rises with the square of the flow, to about 1.1 bar', 'It stays about the same, because the pipe has not changed', 'It becomes about three times larger, to about 1.5 bar'],
          answer: 'It rises with the square of the flow, to about 1.1 bar',
          why: 'In turbulent flow the drop grows roughly with the flow squared: one and a half times the flow gives about 2.25 times the drop, so about 1.1 bar.',
        },
        {
          q: 'A pump pushes water through a long pipe with a filter into an open tank. There are pressure gauges at the inlet and outlet of the pump, after the filter and at the tank. Where is the pressure highest?',
          options: ['At the tank, because the water piles up there', 'The same everywhere, because water does not compress', 'At the pump outlet, because pressure is lost after that', 'At the pump inlet, because the pipe starts there'],
          answer: 'At the pump outlet, because pressure is lost after that',
          hint: 'Follow the water from the pump to the tank and ask what each part does to the pressure.',
          why: 'The pump builds the pressure at its outlet. From there the pipe and the filter take it away bit by bit, until the water runs into the open tank.',
        },
        {
          q: 'The same centrifugal pump, at the same flow and speed, now pumps a thin liquid with a density of 1,200 kg/m³ instead of water (1,000 kg/m³). What changes?',
          options: ['The head in metres drops by about 20%, the pressure stays the same', 'Same head in metres, about 20% more pressure in bar', 'Head and pressure both stay the same as with water', 'The flow roughly doubles because the liquid is heavier'],
          answer: 'Same head in metres, about 20% more pressure in bar',
          why: 'A centrifugal pump gives the same head for any thin liquid; pressure = density × g × head, so it rises with density: 1,200 / 1,000 = 20% more.',
        },
        {
          q: 'A factory heats a thick sauce by pumping it through a hot tube. The sauce at the wall is already hot, that in the middle still cold. Why?',
          options: ['It flows calmly in layers that hardly mix with each other', 'Thick sauce can take up less heat than thin sauce', 'The sauce goes through the tube too fast to take up heat', 'The wall of the tube lets too little heat through'],
          answer: 'It flows calmly in layers that hardly mix with each other',
          why: 'The hot sauce stays along the wall. The cold sauce in the middle hardly gets there, so the heat has to creep through slowly. Flowing in layers is called laminar. That is why mixing helps far more than a better wall.',
        },
        {
          q: 'A designer chooses how thick a water pipe will be. The thinner the pipe, the faster the water has to flow. What is true? Select all that apply.',
          kind: 'all',
          options: ['For water he often picks a speed of 1 to 3 metres per second', 'The size “DN50” means that the pipe is 50.0 mm inside', 'If it flows too fast, the pipe makes noise and wears', 'If it flows too slowly, dirt sinks to the bottom', 'The faster it flows, the less friction the pump has to overcome'],
          answers: ['For water he often picks a speed of 1 to 3 metres per second', 'If it flows too fast, the pipe makes noise and wears', 'If it flows too slowly, dirt sinks to the bottom'],
          why: 'Too fast and too slow both have a price, which is why 1 to 3 metres per second is usual. Flowing faster gives more friction. DN is a round name: the real inside size depends on how thick the wall is.',
        },
        {
          q: 'A line does not deliver the flow you expect. Put the steps of the approach in the right order.',
          kind: 'order',
          items: ['At the real flow, measure the pressure before and after each filter and valve', 'Compare each drop with the datasheet or the expectation', 'Find the part with the biggest deviation, for example a clogged filter', 'Fix that part before you order a bigger pump or line'],
          why: 'One pressure reading says nothing; only when you compare it with what you expect do you see what is off. Then take the largest deviation, because small ones do not explain the shortfall. Often it is a full filter or a valve that is half closed. A larger pump would only hide that problem.',
        },
      ],
      practice: [
        {
          q: 'A supplier explains which pump and pipe he is offering. He uses four technical terms. What does each mean?',
          kind: 'match',
          pairs: [
            ['Head', 'Pump pressure expressed in metres of liquid'],
            ['DN', 'Nominal pipe diameter in mm'],
            ['Laminar', 'Calm flow in layers, with little mixing'],
            ['Turbulent', 'Swirling flow that mixes and transfers heat well'],
          ],
          why: 'Head in metres says how high a pump can push the liquid; that is handy, because the number is the same for water and other thin liquids. DN is a size name, not an exact inside diameter. And the difference between calm and swirling matters: swirling costs pump pressure, but it does pass heat faster.',
        },
      ],
      situation: {
        scene: 'You’re at a plastics client. They want to raise the flow in a cooling water circuit by 40% to cool a new machine, using the existing pipes and pump.',
        ask: 'What do you ask?',
        model: 'What is the pressure drop in the circuit now, and what would 40% more flow do to it: roughly 1.4² = 2 times the friction drop? Where on its curve, its graph of head against flow, does the pump run, and can it deliver that head at the higher flow? Which section of pipe has the highest velocity? Maybe one undersized section or a clogged filter is the real limit.',
        rubric: [
          'Expects the friction drop to rise with flow squared',
          'Checks the pump curve at the new flow',
          'Looks for the narrowest section or a restriction such as a filter',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds why you can’t just push twice as much through the same pipe.',
      terms: [
        { term: 'Head', def: 'Pressure, such as a pump’s, expressed as metres of liquid column; 10 m of water is about 1 bar.' },
        { term: 'Pressure drop', def: 'Pressure lost to friction in pipes, valves and equipment; grows with velocity squared in turbulent flow.' },
        { term: 'DN', def: 'Nominal pipe diameter in mm; the real inside diameter depends on the wall thickness.' },
        { term: 'Laminar', def: 'Smooth flow in layers, typical of slow or thick liquids; little mixing.' },
        { term: 'Turbulent', def: 'Swirling flow, typical of thin liquids in process pipes; mixes and transfers heat well.' },
        { term: 'Reynolds number', def: 'Number that tells laminar (below about 2,300) from turbulent (above about 4,000) flow.' },
      ],
    },
    {
      id: 'eng.fluids.friction',
      gist: 'Pressure drop = f × (L / D) × ρ × v² / 2, with friction factor f from the Moody chart in turbulent flow.',
      title: 'Pipe friction: Darcy–Weisbach and the Moody chart',
      pre: [
        {
          q: 'An old carbon steel cooling water line delivers clearly less flow than when it was new, with the same pump at the same speed. What is the most likely reason?',
          options: ['The water has become noticeably thicker over the years', 'Pumps lose half their head after five years', 'Old pipes leak so badly that the flow meter reads very low', 'Rust and scale made the wall rougher and the bore narrower'],
          answer: 'Rust and scale made the wall rougher and the bore narrower',
          why: 'Rust and scale make the opening smaller and the wall bumpy. The water then meets more friction, and the same pump gets less of it through. Checking the pump can be useful too, but it does not simply lose half its head after five years.',
        },
      ],
      parts: [
        {
          id: 'equation',
          title: 'The Darcy–Weisbach equation',
          teach: [
            'Engineers calculate pipe friction with the Darcy–Weisbach equation: pressure drop = f × (L / D) × ρ × v² / 2. L is the pipe length, D the inside diameter, ρ (rho) the density and v the velocity.\n\nThe last part, ρ × v² / 2, is the velocity head expressed as pressure: for water at 2 m/s it is 2,000 Pa, 0.02 bar. Twice the length doubles the drop; twice the velocity makes it four times larger.',
          ],
          why: [
            'Every bit of pipe rubs the same, so more length simply adds up. A narrower pipe has more wall for each litre of liquid, hence L divided by D. Speed enters squared, because more liquid hits the wall harder.',
          ],
          simpler: [
            'Think of a cyclist riding into the wind. Every kilometre costs the same effort, so a longer stretch costs more. But whoever pedals faster feels the wind much more strongly: the resistance grows faster than the speed itself.',
          ],
          ask: ['r0'],
        },
        {
          id: 'factor',
          title: 'Friction factor and the Moody chart',
          teach: [
            'f is the friction factor, a number without units. It depends on two things: the Reynolds number (the measure of laminar or turbulent) and the roughness of the wall compared with the diameter.\n\nIn laminar flow it is simply 64 / Reynolds number. In turbulent flow engineers read it from the Moody chart, published by Lewis Moody in 1944: a graph of f against the Reynolds number, with one curve for each relative roughness. For commercial steel pipes in turbulent water flow, f is typically 0.015 to 0.03.',
          ],
          why: [
            'The bigger the bumps on the wall compared with the pipe, the more eddies behind them and the bigger f. In laminar flow the layers glide past the bumps, so only the stickiness counts, through Reynolds.',
          ],
          simpler: [
            'A skater on smooth ice glides far; on rough, grainy ice you keep catching. The bigger the bumps compared with the skate, the more resistance. The Moody chart is a map that tells how much resistance to expect at which speed and which roughness.',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'rough',
          title: 'Roughness, rust and scale',
          teach: [
            'Roughness is the height of the bumps on the inside wall. New drawn stainless steel, as in food plants, is about 0.0015 mm; new commercial carbon steel about 0.045 mm. Rust and scale make old pipes far rougher and also narrow the bore.\n\nThat is the classic slow loss: the same pump delivers a bit less every year, and nobody notices until a new user is added.',
          ],
          why: [
            'Rust and scale are bumps on the wall that the flow swirls away from. The scale layer also makes the pipe narrower, so the same liquid has to move faster, and speed counts squared.',
          ],
          simpler: [
            'Think of a drain that has not been cleaned for years. A crust of soap and grease sits on the wall. The hole is narrower and the wall is rough, so the water runs away with difficulty. Nobody sees it happen, until the sink stays full.',
          ],
          model: { id: 'eng.fluids.friction.rough', after: 0 },
          ask: ['r4'],
        },
        {
          id: 'minor',
          title: 'Bends, valves and strainers',
          teach: [
            'Bends, tees, valves and strainers add a minor loss: K × ρ × v² / 2, with K a number per fitting from tables. An open gate valve has K of about 0.2; a 90° elbow roughly 0.2 to 1.5, depending on its type and size; a fully open globe valve, where the flow turns through a seat, around 5 to 10.\n\nIn a compact plant with many fittings, the minor losses can be as large as the straight pipe.',
          ],
          why: [
            'A bend or seat forces the flow to change direction. The liquid then breaks away from the wall and forms an eddy, which loses its energy as heat. The sharper the detour, the bigger K.',
          ],
          simpler: [
            'Think of a shopping trolley in a supermarket. In a straight aisle it rolls smoothly. At every sharp corner you have to slow down and steer, and at a narrow gate you have to zigzag. The sharper the turn, the more speed you lose.',
          ],
          example: {
            kind: 'worked',
            text: 'A dairy pumps cleaning water at 2 m/s through 100 m of stainless pipe with an 80 mm bore. The Reynolds number is about 160,000, so turbulent; for smooth stainless the Moody chart gives about 0.017, rounded up here to f ≈ 0.02 for welds and some ageing.\n\nThe straight pipe then loses about 0.5 bar. Ten elbows at K = 0.5 add about 0.1 bar together and one open globe valve at K = 8 another 0.16 bar.\n\nIn total about 0.76 bar, and a third of it is in the fittings. Swapping the globe valve for a low-loss valve saves 0.16 bar on every run.',
          },
          ask: ['r3'],
        },
        {
          id: 'measure',
          title: 'Estimate or measurement',
          teach: [
            'Experts know these numbers are estimates. Fluid mechanics textbooks treat friction factors from the Moody chart as good to roughly 15%, and real roughness after ten years is a guess.\n\nSo a calculated pressure drop is a starting point, not a fact. When a line underperforms, a measured drop beats any calculation. A sharp question: “Is that pressure drop calculated, or did someone measure it at this flow?”',
          ],
          why: [
            'The friction factor comes from tests with neat pipes, while real pipes each have their own roughness, welds and scale. A measurement picks up all those deviations in one go.',
          ],
          simpler: [
            'A route planner estimates the travel time from the length and the type of road. But the real trip depends on roadworks, rain and bridges that are open. Whoever really wants to know how long it takes drives the stretch with a stopwatch.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Half the pressure drop in that skid is fittings. Before you buy a bigger pump, count the elbows and look at that globe valve.”',
      recall: [
        {
          q: 'Two pipes have the same diameter, the same friction factor and the same velocity, but one is twice as long. What is the difference in friction pressure drop?',
          options: ['They are equal, because the velocity is the same', 'The longer pipe has twice the pressure drop', 'The longer pipe has four times the pressure drop', 'The longer pipe has a quarter more pressure drop'],
          answer: 'The longer pipe has twice the pressure drop',
          why: 'Every metre of pipe slows the water by the same amount. So twice the metres costs twice the pressure. Four times as much belongs to something else: flowing twice as fast, because the velocity counts squared.',
        },
        {
          q: 'Thick glucose syrup flows calmly, in layers, through a pipe (laminar). The inside of the pipe is a bit rough. How much does that roughness matter for the friction?',
          options: ['Hardly at all: speed, thickness of the syrup and pipe size set the friction', 'A great deal: as with swirling water, it is mainly the wall that sets the friction', 'That depends on the speed of the pump and the length of the pipe', 'That depends on the material of the pump and the number of bends'],
          answer: 'Hardly at all: speed, thickness of the syrup and pipe size set the friction',
          why: 'At the wall a thin layer of syrup almost stands still. It covers the bumps, so the rest slides over them. Speed, thickness and pipe size sit together in one number, the Reynolds number (Re). In calm flow the friction factor is 64 / Re. In swirling water the bumps do stick out into the flow.',
        },
        {
          q: 'An engineer uses a graph to look up how much friction water has in a pipe. Along the bottom he picks how strongly the water swirls. Then he picks one of the curves. What does each curve stand for?',
          hint: 'The graph gives the friction for a straight piece of pipe. What can then still differ between two pipes?',
          options: ['How rough the wall is, compared with the diameter', 'How long the pipe is, compared with the diameter', 'How many bends and valves there are in the pipe', 'How much water goes through the pipe per hour'],
          answer: 'How rough the wall is, compared with the diameter',
          why: 'Bumps of 0.1 mm slow the water more in a thin pipe than in a thick one. So roughness counts compared with the diameter. Length and bends count for the pressure loss too, but only in the sum that follows. How much water flows is already in the swirling (the Reynolds number). This is the Moody chart.',
        },
        {
          q: 'A valve for emergencies stays open all year. In this type, a globe valve, the water makes a sharp bend. A colleague wants a gate valve: there a plate slides up. What do you think?',
          options: ['Do not do it, because open valves cost the same pressure', 'Do not do it, because that plate hangs half in the flow', 'Do it, because it costs the pump less pressure all year', 'Do it, because a gate valve is better for controlling flow'],
          answer: 'Do it, because it costs the pump less pressure all year',
          why: 'What slows the water is the path it takes, not whether the valve is open. Through an open gate valve it runs almost straight, because the plate is completely out of the way. An open globe valve easily costs 25 times as much pressure. That one is better for controlling, but that is not needed here.',
        },
        {
          q: 'An old steel water pipe asks for more and more pressure from the pump, while just as much water goes through. How is that possible? Select all that apply.',
          kind: 'all',
          options: ['Steel gets smoother over the years, and that costs pressure', 'Rust and scale make the wall rougher', 'Water gets heavier when it flows in the same pipe for long', 'Scale makes the opening smaller', 'Water flowing calmly in layers suffers most from a rough wall'],
          answers: ['Rust and scale make the wall rougher', 'Scale makes the opening smaller'],
          why: 'A rough wall and a smaller opening both slow the water down, so the pump has to push harder. A rough wall matters mainly when the water swirls. If it flows in calm layers, the still water along the wall covers the bumps.',
        },
        {
          q: 'According to a calculation a ten-year-old pipe loses 0.5 bar of pressure. Two measurements at the same flow both give 0.9 bar. What is the best response?',
          options: ['Go with 0.5, because the friction chart is accurate', 'Go with 0.9, and look for where the difference comes from', 'Go with 0.7, because the real loss must lie in between', 'Go with 0.9, and order a pump that can handle that'],
          answer: 'Go with 0.9, and look for where the difference comes from',
          why: 'A calculation uses an estimated roughness, and nobody knows how rough a pipe is after ten years. So two equal measurements win. Nearly double points to something you can find, such as scale or a half-closed valve. A bigger pump only pushes harder against it, and that costs power every day.',
        },
      ],
      practice: [
        {
          q: 'The formula for the pressure loss in a pipe has four symbols. What does each symbol tell you?',
          kind: 'match',
          pairs: [
            ['f', 'How strongly the wall slows the flow'],
            ['L / D', 'How long the pipe is compared with its inside size'],
            ['ρ × v² / 2', 'How much pressure sits in the movement of the water'],
            ['K', 'How much extra a bend or valve slows the flow'],
          ],
          why: 'This shows where you can gain. A shorter or wider pipe makes L / D smaller. Flowing more slowly helps most, because the speed v counts squared. Fewer bends or a roomier valve lowers K. And a smooth, clean wall lowers f.',
        },
      ],
      situation: {
        scene: 'You’re at a dairy. The CIP system, which cleans tanks and pipes in place without taking them apart, struggles to reach its cleaning velocity in the longest line. Cleaning guidelines often ask for about 1.5 m/s or more. The project engineer wants a bigger CIP supply pump.',
        ask: 'What do you ask before the pump is ordered?',
        model: 'What velocity do we actually reach in that line, measured, and what drop does the pump see there? How long is it, what bore, and how many bends, valves and strainers are in it? Is a fitting such as a globe valve or a half-blocked strainer eating the pressure? Has the line been extended over the years? A bigger pump fights the fittings; removing a few big losses may be cheaper.',
        rubric: [
          'Asks for measured velocity and pressure drop in that line',
          'Looks at length, bore and the minor losses of fittings',
          'Considers removing big losses before buying a bigger pump',
        ],
      },
      sayIt: 'Explain to a project engineer in 60 seconds what the friction factor is and why fittings matter.',
      terms: [
        { term: 'Darcy–Weisbach equation', def: 'Pressure drop = friction factor × (length / diameter) × density × velocity² / 2; the standard pipe friction formula.' },
        { term: 'Friction factor', def: 'The number f in Darcy–Weisbach; depends on the Reynolds number and the relative roughness of the wall.' },
        { term: 'Moody chart', def: 'Graph of the friction factor against the Reynolds number, one curve per relative roughness (Moody, 1944).' },
        { term: 'Roughness', def: 'Height of the bumps on a pipe’s inside wall; rises with rust and scale and raises friction.' },
        { term: 'Minor loss', def: 'Pressure drop in a fitting such as a bend or valve: K × density × velocity² / 2.' },
      ],
    },
    {
      id: 'eng.fluids.valves',
      gist: 'A control valve sets flow by pressure drop: for water, flow = Kv × √(drop in bar); every bar in it is wasted pump energy.',
      title: 'Control valves, Kv and pressure surges',
      pre: [
        {
          q: 'A control valve on a cooling water line sits at 15% open almost all year. What does that most likely tell you?',
          options: ['The valve is well chosen for this job and needs no change', 'The flow meter in the line is broken and reads far too high', 'The pipe is too small for the flow, so the valve barely opens', 'Valve and pump are oversized, so pressure burns in the valve'],
          answer: 'Valve and pump are oversized, so pressure burns in the valve',
          why: 'At 15% open the valve holds back a lot of pressure. The pump first made that pressure with electricity, so it is money thrown away. If the pipe were too small, the valve would be far open instead. This close to shut it also controls poorly: a small nudge changes the flow a lot at once.',
        },
      ],
      parts: [
        {
          id: 'kv',
          title: 'Kv: the size of a valve',
          teach: [
            'A control valve changes flow by adding pressure drop. It is the usual final element of a control loop: the part that carries out the controller’s signal.\n\nValve size is given as the Kv value: the flow of water in m³ per hour through the open valve at a drop of 1 bar. For water, flow = Kv × √(pressure drop in bar); for other liquids divide the drop by the relative density first. Americans use Cv, in US gallons per minute at 1 psi: Cv ≈ 1.16 × Kv.',
          ],
          why: [
            'A valve narrows the passage, and the liquid squeezes through that narrowing at a higher speed, which costs pressure. Kv measures how roomy the passage is: a bigger Kv needs less pressure drop for the same flow.',
          ],
          simpler: [
            'Think of the entrance of a festival. If the gate is wide, many people walk through smoothly without a crush. If it is narrow, they have to push to get the same stream through. Kv says how wide the gate is.',
          ],
          ask: ['r0'],
        },
        {
          id: 'authority',
          title: 'Valve authority and oversizing',
          teach: [
            'Valve authority is the share of the circuit’s pressure drop that the valve takes. Too little and the valve hardly changes the flow until it is almost shut; designers often aim for roughly 0.3 to 0.5.\n\nBut every bar in a valve is pump energy burned. A DOE and Hydraulic Institute sourcebook notes that many control valves normally run less than 50% open: a sign of oversizing. A valve that lives below 20% or above 80% open is worth a look.',
          ],
          why: [
            'A valve only steers the flow when it carries a good share of the pressure drop; otherwise the rest of the circuit decides. An oversized valve therefore has to be nearly shut and throttles pump pressure away.',
          ],
          simpler: [
            'Think of an amplifier that is far too powerful for the room. You turn the volume knob up only a little and it is already loud, so fine adjustment hardly works. An oversized valve behaves like that: it sits nearly shut, and the pump supplies force that the valve immediately throttles away.',
          ],
          ask: ['r4'],
        },
        {
          id: 'survey',
          title: 'The pressure survey',
          teach: [
            'A pressure survey shows where the pressure goes. Measure, at the real flow, the pressure at pump suction and discharge and before and after each exchanger, strainer and valve. Compare each drop with its datasheet.\n\nYou quickly find the surprise: a strainer losing 1.2 bar where 0.3 is normal, a control valve burning 3 bar, a heat exchanger fouled shut.',
          ],
          why: [
            'Pressure gets used up along the way in every component, and you only see those losses if you measure them separately. The difference between two measuring points is exactly what the component in between eats.',
          ],
          simpler: [
            'Think of your pay that is gone long before it should be. Only when you go through your bank statement do you see which items swallowed it: a subscription here, an expensive dinner there. A pressure survey is that statement for the pump’s pressure.',
          ],
          example: {
            kind: 'faded',
            text: 'A pressure survey on the cooling water supply to a chemical reactor, at the normal flow of 20 m³ per hour: pump discharge 5.2 bar, after the heat exchanger 4.6 bar, before the control valve 4.4 bar, after the valve 1.4 bar, return to the tower 1.0 bar. The valve has a rated Kv of 40. At this flow it works at a Kv of about 11.5, roughly 29% of its rated value, and it takes 3.0 of the 4.2 bar circuit drop: about 71%.',
            ask: 'What does this say about the valve, and what do you propose?',
            reveal: 'The valve is far larger than this duty needs and lives at under a third of its range, while it burns most of the pump pressure. About 2 bar of that is unnecessary: roughly 1.1 kW of hydraulic power lost all year, before pump and motor losses.\n\nTrim the impeller or add a speed drive, so the valve takes about 1 bar and still controls.',
          },
          ask: ['r2'],
        },
        {
          id: 'hammer',
          title: 'Pressure surges and water hammer',
          teach: [
            'A pressure surge, water hammer in a liquid line, follows a fast valve closure. The Joukowsky equation gives its size: rise = density × wave speed × change in velocity. In water-filled steel pipe the pressure wave travels at roughly 1,000 to 1,400 m/s; in plastic pipe much slower.\n\nStopping water at 1 m/s with a wave speed of 1,200 m/s gives a surge of about 12 bar. That bursts gaskets and shakes pipe supports loose.',
            'Against surges: close valves slowly, well beyond the time the wave needs to run up and down the line, and fit surge vessels on long lines.',
          ],
          why: [
            'Flowing liquid has mass and speed. When the valve closes, all that motion stops in an instant and the stop travels back as a pressure wave. Water is barely compressible, so the wave is fast and the peak high.',
            'If you close the valve more slowly than the wave needs to travel there and back, the reflected wave arrives while the valve is open and the surge dies out. A surge vessel has a gas cushion that yields.',
          ],
          simpler: [
            'Think of a long train that suddenly brakes hard. The front carriages stand still, but the rest keeps rolling and crashes into them, and that shock runs like a wave along the whole train. If the driver brakes gently, the carriages run up against each other softly.',
            'Think of a bouncy castle that children fall onto: the air in it gives way and absorbs the blow, while a stone floor hits straight back. A surge vessel is such a cushion of gas for a pressure surge. A valve that closes slowly lets the flow run out gently.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'choice',
          title: 'Valve or speed control',
          teach: [
            'Experts argue about the final element: a valve gives fast, fine control; a speed drive (next topic) wastes less. Many plants combine them: the drive sets the pressure, the valve trims.\n\nA sharp question: “What is this valve’s position and pressure drop at normal flow?”',
          ],
          why: [
            'A valve throttles away pressure the pump first made, so the pump works as hard as ever. A frequency drive makes the pump itself produce less pressure. So speed control saves energy, while a valve controls faster and finer.',
          ],
          simpler: [
            'Think of a vacuum cleaner on its top setting whose hose you pinch to get less suction. It gets weaker, but the motor races on and the consumption hardly falls. If you turn the setting lower, the motor itself works less hard.',
          ],
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “That valve sits at fifteen percent and drops three bar. We’re paying the pump to fight the valve.”',
      recall: [
        {
          q: 'The pressure drop across an open control valve in a water line becomes four times larger. What happens to the flow through the valve?',
          hint: 'Think of the Kv formula: the flow does not grow one-for-one with the drop. Which mathematical step links them?',
          options: ['The flow doubles', 'The flow becomes four times larger', 'The flow stays the same', 'The flow halves'],
          answer: 'The flow doubles',
          why: 'To push twice as much water through the same opening you need four times the pressure. So the other way round, four times the drop gives twice the flow. Engineers use flow = Kv × √(pressure drop), and √4 is 2. Kv says how much water the valve lets through.',
        },
        {
          q: 'In a long steel pipe a valve closes very quickly. The flowing water then runs into the valve and causes a pressure surge. In which case does that blow become heavier?',
          hint: 'The surge comes from liquid that has to lose its motion. What about that motion can be bigger or smaller?',
          options: ['If you let the valve close more slowly', 'If the pipe is made of plastic instead of steel', 'If the water was flowing faster before closing', 'If a lighter liquid than water flows through it'],
          answer: 'If the water was flowing faster before closing',
          why: 'Fast water has more motion, and that has to go all at once. Plastic stretches a little and so softens the blow. A light liquid pushes less hard. And closing slowly gives the water time to slow down. Engineers work this out with the Joukowsky equation.',
        },
        {
          q: 'You measure that a strainer costs 0.9 bar of pressure at normal flow. According to the maker it is 0.2 bar when clean. What do you conclude?',
          options: ['It is clogged: clean it and add a pressure-difference check', 'The datasheet is wrong; strainers in practice lose about 1 bar of pressure', 'The pump is too small for this circuit and must be replaced first', 'The strainer is fine: a higher drop just means it catches more dirt'],
          answer: 'It is clogged: clean it and add a pressure-difference check',
          why: 'More than four times the clean drop at the same flow means debris; a pressure-difference gauge across it tells operators when to clean.',
        },
        {
          q: 'An operator wants a valve on a long liquid line to close in one second. Why do engineers make such valves close slowly instead?',
          options: ['To spare the valve seat, which wears faster when it slams shut', 'Because fast-acting valves cost far more to buy', 'To give the flow meter in the line enough time to settle down', 'To avoid a surge that bursts gaskets and loosens supports'],
          answer: 'To avoid a surge that bursts gaskets and loosens supports',
          why: 'A fast closure stops the liquid suddenly; the Joukowsky surge can reach tens of bar. You sometimes hear it at home: the washing machine snaps a valve shut and the pipe gives a thud.',
        },
        {
          q: 'A pump delivers cooling water and a control valve throttles the flow. That valve has been one third open all year. A colleague asks what is wrong with that. What do you tell him? Select all that apply.',
          kind: 'all',
          options: ['The valve was probably chosen too large', 'Throttling more saves pressure in the valve', 'At 85% open the valve would be too large', 'The pressure the valve takes away first cost the pump electricity', 'The Kv value on the valve says how much pressure it can take'],
          answers: ['The valve was probably chosen too large', 'The pressure the valve takes away first cost the pump electricity'],
          why: 'A valve that is too large has to close a long way to keep the flow small. The pump then makes pressure that the valve destroys again at once. At 85% open it is rather on the small side. The Kv value says how much water can pass, not how much pressure it can take.',
        },
        {
          q: 'A pump runs at full speed. Right behind it, a control valve is only 20% open for almost the whole year. So the pump pushes hard and the valve holds back. Which question do you ask first?',
          options: ['How much pressure is lost in the valve, and can the pump run slower?', 'Can the valve close more slowly, so that there is no pressure surge?', 'Can we have a larger pump, so that the valve has more to control?', 'Can we have a larger valve, so that more water can pass through?'],
          answer: 'How much pressure is lost in the valve, and can the pump run slower?',
          why: 'It is accelerating and braking at once. If the pump runs slower, it does not make that extra pressure and the valve can open further. A larger pump pushes even harder. A larger valve has to close even further. A pressure surge is a different problem, one of closing quickly.',
        },
      ],
      practice: [
        {
          q: 'Four terms you hear when people talk about valves in a water pipe. What does each term mean?',
          kind: 'match',
          pairs: [
            ['Kv', 'How many m³ of water per hour pass the open valve at 1 bar of pressure difference'],
            ['Valve authority', 'What share of the pressure loss in the whole circuit sits in the valve'],
            ['Pressure surge', 'The blow in the pipe when flowing water suddenly stands still'],
            ['Surge vessel', 'A vessel with air that absorbs such a blow in a long pipe'],
          ],
          why: 'When choosing a valve you first check whether enough water can pass: Kv. If almost all the pressure loss sits elsewhere, turning the valve does little: low valve authority. A valve that closes quickly gives a pressure surge; the air in a surge vessel then acts as a spring.',
        },
      ],
      situation: {
        scene: 'You’re at a food plant. Operators complain about loud bangs in the hot water line each time a filling machine stops, and two gaskets have blown this quarter. Maintenance wants stronger gaskets.',
        ask: 'What do you ask?',
        model: 'What happens when the filler stops: does an automatic valve snap shut, and how fast? How long is the line, and what is the velocity in it? A fast closure gives a pressure surge of density × wave speed × velocity change, easily over 10 bar. Can the valve close slower, or can we fit a surge vessel? Stronger gaskets move the failure to the next weakest point.',
        rubric: [
          'Links the bangs to a fast valve closure and a pressure surge',
          'Asks for closing time, line length and velocity',
          'Proposes slower closing or a surge vessel instead of stronger gaskets',
        ],
      },
      sayIt: 'Explain to a maintenance supervisor in 60 seconds what a Kv value is and why a valve at 15% open wastes energy.',
      terms: [
        { term: 'Control valve', def: 'Valve with an actuator that a controller opens and closes to steer the process.' },
        { term: 'Kv value', def: 'Flow of water in m³ per hour through an open valve at 1 bar drop; Cv ≈ 1.16 × Kv.' },
        { term: 'Valve authority', def: 'The share of a circuit’s pressure drop taken by the control valve; often aimed at roughly 0.3 to 0.5.' },
        { term: 'Pressure survey', def: 'Measuring the pressure before and after each component at real flow, to see where the pressure goes.' },
        { term: 'Pressure surge', def: 'Water hammer in a liquid line: a pressure spike when flow stops fast; density × wave speed × velocity change.' },
      ],
    },
    {
      id: 'eng.fluids.sizing',
      gist: 'Friction pressure drop scales roughly with 1 / D⁵, so pipe size is an economic choice: the economic diameter has the lowest lifetime cost.',
      title: 'Pipe size and life-cycle cost',
      pre: [
        {
          q: 'You replace a pipe with one that is twice as wide. Just as much water passes through, so it flows four times as slowly. Friction counts with the speed squared. Roughly what is left of the pressure loss from friction?',
          options: ['Half, because the pipe is twice as wide', 'A quarter, because the water flows four times as slowly', 'A few percent, because the lower speed counts squared', 'The same, because just as much water passes through'],
          answer: 'A few percent, because the lower speed counts squared',
          why: 'Four times as slow, squared, is already one sixteenth. And in a wide pipe a smaller share of the water touches the wall, which halves it again: about 3% is left. That is why one size up can save so much pump power, while the pipe itself costs only a little more.',
        },
      ],
      parts: [
        {
          id: 'fifth',
          title: 'One size up: the fifth power',
          teach: [
            'At the same flow the velocity scales with 1 / D², and Darcy–Weisbach divides v² by D once more. So the friction drop scales with about 1 / D⁵.\n\nOne size up, from an 80 to a 100 mm bore: the drop falls by two-thirds. In a worked example in the DOE and Hydraulic Institute pumping sourcebook, going from a 6-inch to an 8-inch pipe cut the yearly friction pumping cost by about four times.',
          ],
          why: [
            'A wider pipe wins on two fronts: the cross-section grows with the square of the diameter, so the speed drops, and friction counts that speed squared again. A little extra diameter therefore makes a big difference.',
          ],
          simpler: [
            'Think of lemonade through a straw. If you take a straw that is only a little wider, drinking gets much easier: you suck less hard for the same sip. A pipe a size bigger works like that: the flow gets much more room.',
          ],
          ask: ['r0'],
        },
        {
          id: 'economic',
          title: 'The economic pipe diameter',
          teach: [
            'So pipe size is an economic choice. A bigger pipe costs more to buy, support and insulate; a smaller one costs pumping energy every hour for decades. The economic pipe diameter is where the two together are lowest: the lowest life-cycle cost.\n\nThe usual 1 to 3 m/s design velocities are a stand-in for that sum. When energy gets dearer, the optimum moves to bigger pipes and lower velocities.',
          ],
          why: [
            'Purchase cost grows roughly with pipe size, while pumping cost falls with a high power of it. The lines cross: first a bit more diameter gains a lot, later extra steel costs more than it saves.',
          ],
          simpler: [
            'An LED lamp costs more in the shop but uses much less power, so over the years it is cheaper. A lamp that is far more expensive and uses hardly less power no longer pays. With a pipe you look for the point where buying and using together are cheapest.',
          ],
          ask: ['r2', 'r5'],
        },
        {
          id: 'power',
          title: 'What a pipe costs in energy',
          teach: [
            'Friction power is the power a pipe takes: pressure drop in Pa × flow in m³ per second gives watts of hydraulic power. Divide by the efficiency from grid to water, often only 50 to 70%, to get electricity.\n\nExample: 0.5 bar extra at 100 m³ per hour is about 1.4 kW hydraulic, about 2.1 kW electric at 65%, some 17,000 kWh a year at 8,000 hours.',
          ],
          why: [
            'Power is force times speed: the pressure drop pushes against a volume that passes every second. What the pump delivers for that, the motor must draw from the grid through a chain of conversions that each lose something.',
          ],
          simpler: [
            'Think of a wheelbarrow full of sand that you push up a slope. What you deliver depends on how heavy it is and how fast you walk. But your body has to eat more than that: your muscles get only a part of what is in your bread.',
          ],
          model: { id: 'eng.fluids.sizing.power', after: 0 },
          ask: ['r1'],
        },
        {
          id: 'thick',
          title: 'Thick food products',
          teach: [
            'Thick food products break the simple rules. Yoghurt, sauces and chocolate are often shear-thinning: they get thinner the faster they are sheared, so viscosity is not one number. They mostly flow laminar, where friction rises roughly in proportion to velocity, not with its square.\n\nSizing them needs rheology data, measurements of how thickness changes with shear, and usually positive displacement pumps.',
          ],
          why: [
            'In shear thinning, long particles line up when sheared faster and slide past each other more easily, so the thickness depends on the speed. In laminar flow only layers slide past each other, so the friction grows with the speed.',
          ],
          simpler: [
            'Think of ketchup in a bottle: it stays put until you hit it or shake it hard, and then it suddenly flows easily. It is thin when you move it and thick when it lies still. That is why such stuff has no fixed thickness.',
          ],
          ask: ['r3'],
        },
        {
          id: 'retrofit',
          title: 'Relieving an existing line',
          teach: [
            'Experts in existing plants debate how to debottleneck a line. Replacing it with a bigger one stops production; a parallel line next to it splits the flow, and two equal lines each carry half, so the drop falls to about a quarter.\n\nTypical failure: a project picks the cheapest pipe and hands operations a pumping bill. A sharp question: “What does this line cost in pumping energy per year, compared with one size larger?”',
          ],
          why: [
            'In parallel pipes the liquid moves slower, and because friction goes with the speed squared, the pressure drop falls far more than the flow per pipe. An extra pipe acts like a wider one, without tearing out the old.',
          ],
          simpler: [
            'At a busy cinema there is a queue at the ticket desk. Replacing the desk with a faster one stops ticket sales. Opening an extra desk next to the existing one splits the waiting people, and the queues at both get much shorter.',
          ],
          example: {
            kind: 'faded',
            text: 'A dairy plans a new 300 m whey line for 60 m³ per hour, running 6,000 hours a year. With f = 0.02: an 80 mm bore gives 3.3 m/s and a friction drop of 4.1 bar; a 100 mm bore gives 2.1 m/s and 1.35 bar. The larger stainless line costs about €18,000 more installed. Grid-to-water efficiency is 65%; power costs €0.15 per kWh. The pressure difference of about 2.8 bar costs roughly 7 kW of electricity at that efficiency: about 42,600 kWh and €6,400 a year.',
            ask: 'Which line do you choose, and what do you check before you decide?',
            reveal: 'The larger line: the extra cost pays back in about 2.8 years and the line lasts decades. The small line also sits at 3.3 m/s, above the usual velocity range.\n\nStill check the pump curve, because the smaller line also needs a bigger pump, and test the power price: with cheaper power the payback takes longer.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What engineers say: “The small pipe is cheaper on the purchase order and dearer every month after. Show me the twenty-year number.”',
      recall: [
        {
          q: 'A pipe of 50 mm is replaced by one of 65 mm, so 30% wider. Just as much water passes through, now at only 60% of the old speed. Roughly what is left of the pressure loss from friction?',
          options: ['A quarter, because friction falls much harder than the speed', 'Three-quarters, because the loss falls as much as the pipe grows', 'Just over half, because the loss falls as much as the speed', 'The same, because the flow sets the loss and that is unchanged'],
          answer: 'A quarter, because friction falls much harder than the speed',
          why: 'Speed counts squared: 60% of 60% is only 36%. The wider pipe also has less wall per litre of water, and that brings you to about a quarter. So a small step in pipe size makes a big difference to the electricity bill of the pump.',
        },
        {
          q: 'A line has 0.8 bar more friction drop than needed at 50 m³ per hour. Besides the pressure drop and the flow, which two things do you need to estimate the yearly electricity cost of that extra drop?',
          options: ['The efficiency from socket to water and the running hours', 'The pipe length and the friction factor of the line', 'The Reynolds number and the roughness of the pipe wall', 'The purchase price of the pipe and of the pump'],
          answer: 'The efficiency from socket to water and the running hours',
          why: 'Pressure drop times flow is the power lost in the water. Motor and pump lose some too, so you draw more from the socket: divide by the efficiency. Times the running hours gives kWh, and those you pay for. Length and friction factor are already in the 0.8 bar.',
        },
        {
          q: 'The economic diameter is the pipe size that costs least over all the years together: purchase plus pump power. A plant expects electricity to get much dearer. What happens to that size on a new project?',
          hint: 'The economic diameter balances two costs. Which of the two changes with the power price, and which pipe size lowers it?',
          options: ['It gets smaller, because a thin pipe is cheaper', 'It gets larger, because the pump has to deliver more water', 'It gets larger, because friction in the pipe costs more then', 'It stays the same, because the flow does not change'],
          answer: 'It gets larger, because friction in the pipe costs more then',
          why: 'In a wide pipe the water flows more slowly, so there is less friction and the pump uses less power. If power is dear, the wider pipe pays for itself sooner. A thin pipe is cheaper to buy; that one wins if power is cheap or the pump runs little.',
        },
        {
          q: 'A thick sauce flows calmly in layers through a pipe (laminar). Assume it stays equally thick. The flow goes up by 20%. Roughly what happens to the pressure drop from friction?',
          options: ['It rises by about 44%', 'It roughly doubles', 'It stays the same', 'It rises by about 20%'],
          answer: 'It rises by about 20%',
          why: 'In calm layers the friction keeps pace with the speed: 20% faster gives about 20% more drop. The 44% (1.2 × 1.2) belongs to swirling water, where the speed counts squared. So ask how a liquid flows before you calculate.',
        },
        {
          q: 'A water pipe in a plant is too tight: too much pressure is lost. Five colleagues have an idea. Who is right? Select all that apply.',
          kind: 'all',
          options: ['“A second, equal pipe does not help, because the same water flows”', '“A second pipe splits the water and cuts the pressure loss”', '“A wider pipe cuts the pressure loss, but replacing it means downtime”', '“A narrower pipe costs the pump less electricity”', '“First measure per section where the pressure is lost”'],
          answers: ['“A second pipe splits the water and cuts the pressure loss”', '“A wider pipe cuts the pressure loss, but replacing it means downtime”', '“First measure per section where the pressure is lost”'],
          why: 'With two equal pipes, half the water goes through each. The pressure loss then falls to about a quarter. A wider pipe helps too, but needs a stop. In a narrower pipe the pump has to work harder. Measuring keeps you from replacing the wrong section.',
        },
        {
          q: 'There are two plans for a new cooling water pipe. The thin pipe is cheaper, but the pump has to work harder for it. The thick one is dearer. What is the best question for choosing?',
          kind: 'best',
          options: ['What do purchase and power cost together, over all the years?', 'What does each pipe cost to buy and install?', 'Does the water flow at a normal speed of 1 to 3 m/s?', 'How many supports does each pipe need?'],
          answer: 'What do purchase and power cost together, over all the years?',
          close: 'Does the water flow at a normal speed of 1 to 3 m/s?',
          why: 'The thin one wins on purchase, the thick one on power. The cost over all the years adds those two up. A speed of 1 to 3 metres per second is a good rule of thumb for a first size, but both pipes may meet it.',
        },
      ],
      practice: [
        {
          q: 'A plant is choosing a pipe for a thick sauce. Four technical terms come up in the meeting. What does each mean?',
          kind: 'match',
          pairs: [
            ['Economic diameter', 'The pipe size that costs least over all the years together'],
            ['Shear-thinning', 'A product that gets thinner when you make it flow faster'],
            ['Rheology data', 'Measurements of how thick the product is at different speeds'],
            ['Friction power', 'The pump power that is used up by friction in the pipe'],
          ],
          why: 'A thin pipe is cheap, but needs more pump power every year: that is the trade-off. With sauce it is harder than with water. Ketchup, for example, gets thinner when it moves. Without measurements of that thickness you calculate with the wrong number and choose a pump that is too large or too small.',
        },
      ],
      situation: {
        scene: 'You’re at a chemicals client. A project to add a second reactor proposes a new 400 m transfer line in the smallest size that “fits the flow”, to stay in budget. The energy manager isn’t on the project team.',
        ask: 'What do you ask the project team?',
        model: 'What velocity and friction drop does the chosen size give, and what would one size larger give? How many hours a year will it run, and what is the pumping energy cost per year for each option? What is the extra purchase cost, and the payback time? Does the smaller line force a bigger pump? Let’s put the life-cycle cost of both options on one page before the budget decides.',
        rubric: [
          'Asks for velocity and drop for the chosen and the next size',
          'Turns the drop into yearly pumping energy and cost',
          'Compares life-cycle cost, not only purchase price',
        ],
      },
      sayIt: 'Explain to a project manager in 60 seconds why the cheapest pipe is often the most expensive.',
      terms: [
        { term: 'Economic pipe diameter', def: 'The pipe size where purchase cost plus lifetime pumping energy cost is lowest.' },
        { term: 'Life-cycle cost', def: 'All costs of an asset over its life: purchase, energy, operation, maintenance, downtime and disposal. Short: LCC.' },
        { term: 'Friction power', def: 'Pressure drop × flow: the hydraulic power lost to friction in a pipe, in watts.' },
        { term: 'Shear-thinning', def: 'Getting thinner the faster it is sheared, as yoghurt and many sauces do; viscosity is not one number.' },
      ],
    },
    // Topic: Pumps
    {
      id: 'eng.fluids.pumps',
      gist: 'The operating point of a centrifugal pump is where pump curve and system curve cross; a positive displacement pump needs a relief valve.',
      title: 'Pump curve, system curve and duty point',
      pre: [
        {
          q: 'A centrifugal pump, one with a spinning wheel inside, runs with its discharge valve (the valve on its outlet) fully closed. What happens?',
          hint: 'The wheel keeps turning while nothing can leave. Where does the energy from the motor end up?',
          options: ['Pressure rises a little, flow is zero and the liquid heats up', 'The pressure climbs until the pipe finally bursts open', 'The pump stops by itself as soon as the flow drops to zero', 'Nothing special happens: it is a normal operating point'],
          answer: 'Pressure rises a little, flow is zero and the liquid heats up',
          why: 'A centrifugal pump has a maximum head at zero flow; all its power then turns into heat in the trapped liquid.',
        },
      ],
      parts: [
        {
          id: 'centrifugal',
          title: 'The centrifugal pump',
          teach: [
            'Two pump families. A centrifugal pump spins an impeller, a wheel with curved vanes, and flings the liquid outward. It is simple, cheap and ideal for thin liquids and large flows.\n\nIts flow drops as the pressure against it rises, and against a closed valve it just churns: pressure tops out, flow is zero, and the trapped liquid heats up.',
          ],
          why: [
            'The impeller gives the liquid speed and the casing turns it into pressure. With more back pressure, liquid slips back past the vanes, so the flow falls. Against a closed valve only churning is left.',
          ],
          simpler: [
            'Turn the handle of a salad spinner. The lettuce flies to the outer wall and the water is flung out. If you press against that wall with your hand to hold the water back, less and less comes out, while the handle simply keeps turning.',
          ],
          ask: ['r4'],
        },
        {
          id: 'displacement',
          title: 'The positive displacement pump',
          teach: [
            'A positive displacement pump (gear, lobe, screw, piston, diaphragm) pushes a fixed volume per turn, so its flow barely changes with pressure. It suits thick liquids, dosing and high pressures.\n\nBut against a closed valve the pressure climbs until something breaks. So it needs a relief valve: a spring-loaded valve that opens at a set pressure and sends the liquid back.',
          ],
          why: [
            'A displacement pump traps a fixed volume and pushes it forward, whatever the back pressure. If the outlet is closed, the pressure rises until something gives way. A relief valve is the way out.',
          ],
          simpler: [
            'Think of a syringe whose tip you hold shut. You push the plunger and it does not give way: the pressure in the syringe rises until something tears or pops off. A relief valve is a side channel that opens before that point, so the liquid can go back.',
          ],
          ask: ['r0'],
        },
        {
          id: 'curves',
          title: 'Pump curve and system curve',
          teach: [
            'A centrifugal pump has a pump curve: head against flow, high at low flow and falling as flow rises. The pipework has a system curve: static head (height difference and vessel pressure to overcome) plus friction, which grows with flow squared.\n\nWhere the two curves cross is the duty point: the flow and head you actually get. Change the pipework, and the duty point moves along the pump curve.',
          ],
          why: [
            'The pump gives less pressure the more flows through it, while the piping asks for more pressure the more must pass. Only where the two are equal is the flow in balance, and there the flow settles.',
          ],
          simpler: [
            'Think of an electric scooter on a flat road. The faster it goes, the less the motor can still push and the more the wind pushes back. The scooter settles at the speed where both forces are equal. That is how a pump finds its flow in a piping system.',
          ],
          ask: ['r1', 'r5'],
        },
        {
          id: 'bep',
          title: 'The best efficiency point',
          teach: [
            'Every pump has a best efficiency point (BEP), the flow where it runs most efficiently and most smoothly. Running far from it, roughly below 70% or above 120% of the BEP flow, causes vibration, heating, and wear on the seals and bearings.\n\nThe mechanical seal, where the spinning shaft leaves the casing, is usually the first to go; vibration monitoring is in the module Maintenance. Many “bad pumps” are good pumps in the wrong place on their curve.',
          ],
          why: [
            'Impeller and casing are made for a particular flow pattern. At another flow the liquid hits the vanes in the wrong place and swirls away behind them, and that unrest shakes the shaft, bearings and seal.',
          ],
          simpler: [
            'Runners have a pace at which they run most smoothly. Force the pace far above or below it, and the stride gets clumsy and knees and ankles wear faster. A pump has such a pace: the BEP.',
          ],
          model: { id: 'eng.fluids.pumps.bep', after: 0 },
          ask: ['r3', 'c0'],
        },
        {
          id: 'throttle',
          title: 'Throttling and oversized pumps',
          teach: [
            'Throttling, closing a valve to cut the flow, moves the duty point by adding friction: it works, but burns energy across the valve. Hydraulic power = density × g × flow × head; the motor must supply that divided by the pump efficiency.\n\nWhy are so many pumps oversized? Each designer adds a safety margin on flow and head, and the margins stack up. A sharp question: “What are the real flow and head now, compared with the BEP?”',
          ],
          why: [
            'Throttling changes nothing about the pump: at the same speed the pump curve stays the same. The valve destroys the surplus pressure as heat in the liquid. Margins from every designer pile up into a pump that is too big.',
          ],
          simpler: [
            'Think of a room where the heating is on full and you open a window because it gets too warm. It works, it gets cooler, but the heating keeps burning and the heat goes outside. Throttling is that open window.',
          ],
          example: {
            kind: 'worked',
            text: 'A cooling pump was chosen with its best efficiency point (BEP) at 100 m³ per hour, but the plant only needs 60, so a valve is half closed. At 60 m³ per hour the pump makes 45 m of head, while the pipework needs only 25 m: 20 m burns in the valve.\n\nThe hydraulic power at the pump is then about 7.4 kW, while only 4.1 kW is needed. About 3.3 kW is wasted in the valve: over 26,000 kWh a year at 8,000 hours, before motor and pump losses.\n\nAnd at 60% of its BEP flow the pump vibrates: seals last four months. Trimming the impeller (machining it smaller) or a speed drive fixes both.',
          },
          ask: ['r2'],
        },
      ],
      said: 'What engineers say: “That pump isn’t bad, it’s throttled back to 60% of BEP. Trim the impeller and I bet the seal problem goes away.”',
      recall: [
        {
          q: 'A gear pump pushes away the same amount of oil every turn. It is running, and someone closes the valve on its outlet. What protects the pump and the pipe?',
          hint: 'This pump keeps pushing the same volume every turn. Where can that liquid go if the outlet is shut?',
          options: ['A check valve after the pump, which stops backflow', 'A relief valve, which opens when the pressure gets too high', 'A strainer before the pump, which catches coarse dirt', 'Nothing: the oil simply stops and the pressure stays the same'],
          answer: 'A relief valve, which opens when the pressure gets too high',
          why: 'The pump keeps pushing oil that has nowhere to go, so the pressure climbs fast until something opens or breaks. The relief valve lets the oil out in time. A check valve only stops flow in the wrong direction. This kind of pump is called a positive displacement pump.',
        },
        {
          q: 'A centrifugal pump is connected to a pipe. The flow at which it settles by itself is called its duty point. Where does that lie?',
          hint: 'The pump can offer many combinations, and the pipework asks for many. Which single one do you get in practice?',
          options: ['Where the maker put it on the nameplate', 'Where it just gives the pressure the pipe asks for', 'Where the pump can give its very highest pressure', 'Where the first vapour bubbles form in the pump'],
          answer: 'Where it just gives the pressure the pipe asks for',
          why: 'The pump delivers less water as the back pressure rises. The pipe asks for more pressure as more water goes through it. There is only one point where the two are equal, and the pump settles there by itself. If you close a valve further, that point shifts to less water.',
        },
        {
          q: 'A pump must keep delivering the same amount of water, but push it twice as high: the head doubles. What happens to the power it gives to the water?',
          options: ['It stays the same, because the amount of water does not change', 'It becomes four times larger, because the head counts squared', 'It halves, because a higher head slows the pump', 'It doubles, because power scales with the head'],
          answer: 'It doubles, because power scales with the head',
          why: 'Lifting each litre twice as high takes twice the energy. The number of litres per second stays the same, so the power doubles. Squares belong to friction, not to lifting. So check whether the motor can handle that.',
        },
        {
          q: 'A centrifugal pump delivers only 40% of the flow it was built for (its BEP), all year. What is the likely consequence?',
          options: ['It runs at its most efficient point', 'More vibration, heating, and seal and bearing wear', 'Less wear, because it pumps far less than it was built for', 'No noticeable consequence for the pump'],
          answer: 'More vibration, heating, and seal and bearing wear',
          why: 'The pump is shaped for much more water. At 40% the water collides and swirls inside, and that keeps pushing the shaft sideways. Bearings and seals wear because of it. A larger share of the energy also becomes heat instead of flow. So less water does not mean less wear here.',
        },
        {
          q: 'Most water pumps are centrifugal pumps: a spinning wheel with vanes flings the water outward. What is true of such a pump? Select all that apply.',
          kind: 'all',
          options: ['If it has to pump against more pressure, it delivers less water', 'It has a spinning wheel, not a piston going back and forth', 'It delivers the same amount of water, however high the pressure is', 'It suits large amounts of thin liquid, such as water', 'It suits small amounts of something very thick, such as paste'],
          answers: ['If it has to pump against more pressure, it delivers less water', 'It has a spinning wheel, not a piston going back and forth', 'It suits large amounts of thin liquid, such as water'],
          why: 'The wheel flings, but does not lock the water in. So with more pressure against it, water slips back and less comes out. A pump that traps a fixed bite each time and pushes it on, a positive displacement pump, does deliver a fixed amount and suits thick products better.',
        },
        {
          q: 'You want to know how much water a pump will deliver in your pipe. Put the steps in the right order.',
          kind: 'order',
          items: ['Take the graph of the pump: how much pressure it gives at each flow', 'Draw a second line in that graph: how much pressure the pipe asks for at each flow', 'Find where the two lines cross: that is the duty point', 'Compare that point with the flow at which the pump runs most efficiently'],
          why: 'The pump alone does not tell you how much water will come; that also depends on the pipe. So you need both lines before you can find where they cross. Only then can you see whether that point lies close to the BEP, the flow at which the pump runs most efficiently and calmly.',
        },
      ],
      practice: [
        {
          q: 'A mechanic shows you a pump that has been taken apart. He mentions four technical terms. What does each mean?',
          kind: 'match',
          pairs: [
            ['Impeller', 'Spinning wheel with curved vanes that flings the liquid outward'],
            ['Relief valve', 'Spring-loaded valve that opens at a set pressure'],
            ['BEP', 'The flow at which the pump runs most efficiently and smoothly'],
            ['Mechanical seal', 'Seal where the spinning shaft leaves the casing'],
          ],
          why: 'The impeller gives the water speed, and the BEP says at how much water it works best. If a pump runs far from it, it vibrates and the seal around the shaft starts to leak sooner. The relief valve is there for safety: it lets pressure out before something breaks.',
        },
      ],
      situation: {
        scene: 'You’re at a chemicals client. The maintenance lead says pump P-204 “eats mechanical seals”, the seals where the shaft leaves the pump, and wants to switch to a more expensive brand.',
        ask: 'What do you ask before they buy?',
        model: 'Where on its curve does P-204 actually run: what are the real flow and head compared with its BEP? Is it throttled with a valve? Is there any sign of cavitation, boiling at the pump inlet, such as a gravel noise or a low suction tank? And is the seal type right for this liquid and temperature? A pump running far from BEP will eat any brand of seal.',
        rubric: [
          'Asks for the real duty point compared with the BEP',
          'Checks for throttling or an oversized pump',
          'Considers cavitation and the seal choice before blaming the brand',
        ],
      },
      sayIt: 'Explain to a maintenance planner in 60 seconds what a pump curve, a system curve and the duty point are.',
      terms: [
        { term: 'Centrifugal pump', def: 'A pump with a spinning impeller; its flow falls as the pressure against it rises.' },
        { term: 'Positive displacement pump', def: 'A pump that pushes a fixed volume per turn; needs a relief valve.' },
        { term: 'Pump curve', def: 'The maker’s graph of head against flow for a pump at a given speed.' },
        { term: 'System curve', def: 'The head the pipework needs at each flow: static head plus friction.' },
        { term: 'Duty point', def: 'Where the pump curve and the system curve cross: the real flow and head.' },
        { term: 'BEP', def: 'Best efficiency point: the flow where a pump runs most efficiently and smoothly.' },
      ],
    },
    {
      id: 'eng.fluids.speed',
      gist: 'For a centrifugal pump power scales with speed cubed, so speed control saves a lot in friction systems and less with large static head.',
      title: 'Speed control and the affinity laws',
      pre: [
        {
          q: 'A pump circulates water in a closed loop with no height difference, so all its head goes to friction. It is slowed to 80% speed. What happens to its power, roughly?',
          options: ['It drops to 80%, in step with the speed', 'It drops to 64%, with the speed squared', 'It drops to about half', 'It stays the same, because the loop is unchanged'],
          answer: 'It drops to about half',
          why: 'Power scales with speed cubed: 0.8 × 0.8 × 0.8 = 0.51.',
        },
      ],
      parts: [
        {
          id: 'laws',
          title: 'The affinity laws',
          teach: [
            'A VFD, variable frequency drive, changes motor speed by changing the frequency of the electricity it feeds the motor: 50 Hz is full speed on a European grid, 40 Hz is 80%.\n\nFor a centrifugal pump or fan, the affinity laws say: flow scales with speed, head with speed squared, and power with speed cubed. At 80% speed you get 80% flow, 64% head and about 51% power.',
          ],
          why: [
            'The impeller gives the liquid a speed proportional to the rotation speed. Pressure comes from that speed squared, flow grows with the speed itself, and power is pressure times flow. So power rises with the cube.',
          ],
          simpler: [
            'Think of a wind turbine. If the wind blows a little softer, it yields much less power, because the energy in the wind grows faster than the wind speed itself. A pump works the same way: a small step back in speed gives a much bigger step less in power.',
          ],
          model: { id: 'eng.fluids.speed.laws', after: 0 },
          ask: ['r0', 'r1'],
        },
        {
          id: 'throttle',
          title: 'Throttling or speed control',
          teach: [
            'Compare that with throttling: closing a valve to cut the flow. To get 80% flow that way, the pump keeps running at full speed and its power drops only a little, because the valve burns the extra head.\n\nOn systems that are mostly friction, such as circulation loops, ventilation and cooling circuits, speed control usually saves far more.',
          ],
          why: [
            'Throttling lets the pump run at full pressure and pinches the surplus away, so the power hardly falls. A lower speed makes the pump itself produce less pressure, and the power falls with the cube of the speed.',
          ],
          simpler: [
            'Think of a scooter where you give full throttle while the brake is half on to go slower. The motor works hard and the brake gets hot, so the energy is lost. If you ease off the throttle, the scooter uses much less.',
          ],
          ask: ['r4'],
        },
        {
          id: 'static',
          title: 'Static head',
          teach: [
            'The catch is static head: the height or pressure the pump must overcome even at zero flow. If the pump has to lift liquid 30 m or push into a vessel at 5 bar, it must reach that head before any flow starts. Turn the speed down too far and flow collapses to zero.\n\nIn such systems the savings are smaller than the cube law suggests: ask what share of the head is static.',
          ],
          why: [
            'Static head is a threshold that the pump has to reach before anything flows. At a lower speed the pump pressure lies below the threshold, so the flow stops, while only the part above the threshold scales with the speed.',
          ],
          simpler: [
            'Think of a heavy door with a strong door closer. If you push too softly, it does not move at all. Only above a certain force does it open. In the same way a pump to a high vessel needs a minimum speed before anything flows.',
          ],
          ask: ['r2'],
        },
        {
          id: 'extras',
          title: 'Gains and costs of the drive',
          teach: [
            'Other gains: gentle starts, no water hammer (the bang when flow stops suddenly), and control of pressure or flow straight from a sensor instead of a valve.\n\nCosts: the drive itself, about 3% drive losses, harmonics (distortion of the mains voltage that can heat transformers and upset other equipment), and bearing currents: small currents through the motor bearings that pit them. Motors and drives in depth: module Motors, drives and fluid power.',
          ],
          why: [
            'A drive builds up the speed gradually, so the flow accelerates gently and there is no surge. The drive makes its voltage with fast-switching semiconductors; that costs some heat, distorts the current and sends switching voltage to the bearings.',
          ],
          simpler: [
            'Think of a dimmer in the living room. The light comes on gently instead of with a bang, and you set exactly how much you want. But the dimmer itself gets warm and can make a lamp hum or put noise on the power. A pump’s drive is such a dimmer.',
          ],
          ask: ['r5'],
        },
        {
          id: 'profile',
          title: 'The load profile',
          teach: [
            'Experts warn that the cube law is optimistic: at low speed the motor and pump efficiencies drop too, so real savings are smaller. A common failure: a drive fitted but left at 50 Hz, with the old valve still throttling.\n\nSo engineers size the case with a load profile: how many hours a year at each flow. A sharp question: “Show me the speed and valve position over a normal week.”',
          ],
          why: [
            'The cube law holds for an ideal pump. In reality the efficiency of pump and motor also falls at low speed, and that eats part of the gain. How long which flow runs decides how much is left.',
          ],
          simpler: [
            'Think of a gym membership. Whether it pays off depends not only on the price, but on how often you really go. A drive is such a membership: the saving depends on how long the pump runs at low flow.',
          ],
          example: {
            kind: 'worked',
            text: 'A circulation pump takes 30 kW at full speed in a friction-only loop. It runs 8,000 hours a year: 2,000 hours at full flow and 6,000 hours at 70% flow.\n\nIf a valve throttles it to 70% flow, the pump curve says it still draws about 25.5 kW: about 213,000 kWh a year in all. With a VFD at 70% speed the power falls to about 10 kW, with 3% drive losses on top: about 125,000 kWh a year in all.\n\nThat saves about 88,000 kWh a year, roughly €13,000 at €0.15 per kWh, for a drive costing a fraction of that.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “It’s a closed loop, all friction. Put a drive on it and control it on differential pressure (the pressure difference across the loop); the valve can stay open.”',
      recall: [
        {
          q: 'A pump in a friction-only loop is slowed to 50% speed, with no drive losses. Roughly what happens to its power?',
          options: ['It roughly halves', 'It falls to about a quarter', 'It falls to about an eighth', 'It falls to about 70%'],
          answer: 'It falls to about an eighth',
          why: 'Power scales with speed cubed, so half the speed gives about an eighth of the power. The flow halves, and the head falls to a quarter.',
        },
        {
          q: 'A pump feeds spray nozzles that need a minimum pressure for a fine spray. The speed is turned down a little. The flow drops a little, yet the spray turns coarse. What explains it?',
          options: ['The pressure follows the power, so it falls with the cube of the speed', 'The flow falls with the square of the speed, so it drops faster than the pressure', 'The pressure falls in step with the speed, so it drops as fast as the flow', 'The pressure falls with the square of the speed, so it drops faster than the flow'],
          answer: 'The pressure falls with the square of the speed, so it drops faster than the flow',
          hint: 'Look at how flow and pressure each depend on the speed.',
          why: 'Flow follows the speed, head follows the speed squared and power the cube. A small cut in speed therefore cuts the pressure about twice as much, in percent, as the flow, and the nozzles run short first.',
        },
        {
          q: 'A variable speed drive lets a pump or fan run slower when less is needed. A factory has money for three drives and four machines. Where does the drive bring in the least?',
          options: ['A pump that moves water round in a closed loop', 'A pump that brings water to a high tank on the roof', 'A fan that has to give less air for most hours', 'A pump with a valve that is almost fully closed'],
          answer: 'A pump that brings water to a high tank on the roof',
          why: 'The water has to go up anyway, and if the pump runs much slower, it no longer reaches the roof. So it can only slow down a little. With the other three the power goes into friction, and that falls fast when you run slower.',
        },
        {
          q: 'A variable speed drive makes a pump run slower when less water is needed. You want to estimate how much electricity that saves a year. Which information do you need most?',
          options: ['How much power the motor draws according to the nameplate', 'How the demand for water is spread over the hours of the year', 'How many m³ of water the pump moves in a whole year', 'How much water the pump can give according to the design'],
          answer: 'How the demand for water is spread over the hours of the year',
          why: 'At full flow the drive saves nothing. The gain comes from the hours in which the pump can run slower. The yearly total hides that: a thousand quiet hours and a few full ones can give the same total as a pump that always runs at half. Such a list of hours at each flow is called a load profile.',
        },
        {
          q: 'A pump sends water round a closed loop, where all the pressure goes into friction. From now on 70% of the flow is enough. What is the best response?',
          kind: 'best',
          options: ['Lower the speed: the power then falls far more than with closing the valve', 'Close the valve a bit: it is quick and cheap, and the pump draws less too', 'Add a second pump in parallel and run both at full speed', 'Fit a smaller motor and change nothing else'],
          answer: 'Lower the speed: the power then falls far more than with closing the valve',
          close: 'Close the valve a bit: it is quick and cheap, and the pump draws less too',
          why: 'The pump has to deliver less from now on, so the saving counts for years. In a friction-only loop the power falls with the cube of the speed. Throttling saves only a little, because the valve burns the extra pressure. Closing the valve is fine when it is only for a few days.',
        },
        {
          q: 'A pump gets a drive that lets it run slower. Four technical terms come up in the meeting about it. What does each mean?',
          kind: 'match',
          pairs: [
            ['Variable frequency drive', 'Changes motor speed by changing the frequency'],
            ['Harmonics', 'Distortion of the mains voltage that can heat transformers'],
            ['Bearing currents', 'Small currents through the motor bearings that pit them'],
            ['Water hammer', 'The bang when flow stops suddenly'],
          ],
          why: 'A frequency drive starts a pump gently and lets it run slower, so water hammer is less likely. But it has drawbacks too. It pollutes the mains with harmonics, and small currents can run through the motor bearings. So ask the supplier what he does against those two.',
        },
      ],
      practice: [
        {
          q: 'A pump always runs flat out, and a valve throttles the water. You want to show what a drive saves that lets the pump run slower. Put the steps in order.',
          kind: 'order',
          items: ['Measure for how many hours a year much or little water is needed', 'Find the power for those situations: now with the valve, later with the drive', 'Turn that difference into euros a year', 'After fitting, check that the pump really runs slower and the valve is open'],
          why: 'A pump that is needed flat out all year gains nothing from a drive. So you start with the hours. Then you compare now and later for each situation, and only then do you have euros. After fitting you check that the old valve is not still throttling.',
        },
      ],
      situation: {
        scene: 'You’re at a food client. A supplier pitches VFDs, speed drives, on all 40 pumps in the plant with “50% energy savings guaranteed”.',
        ask: 'What do you ask before anyone signs?',
        model: 'Which of these pumps actually run at reduced flow for long periods, and which run flat out? For each, how much of the head is static? A pump lifting to a high tank saves little. Can we log flow or valve position on the biggest ten for two weeks to build a load profile? And what exactly does “guaranteed” mean: measured how, against which baseline, the energy use before the change?',
        rubric: [
          'Asks which pumps run at part flow and for how long',
          'Raises static head as a limit on savings',
          'Asks for measurement: load profile and a baseline for the guarantee',
        ],
      },
      sayIt: 'Explain the affinity laws to a plant manager in 60 seconds, and why a VFD doesn’t save on every pump.',
      terms: [
        { term: 'VFD', def: 'Variable frequency drive: changes the motor speed by changing the supply frequency.' },
        { term: 'Affinity laws', def: 'Flow scales with speed, head with speed squared, power with speed cubed.' },
        { term: 'Throttling', def: 'Closing a valve to reduce flow; the pump keeps full speed and the valve burns the extra head.' },
        { term: 'Static head', def: 'Height and pressure difference the pump must overcome even at zero flow.' },
        { term: 'Load profile', def: 'Hours per year at each flow or load; the basis of any savings estimate.' },
      ],
    },
    {
      id: 'eng.fluids.cavitation',
      gist: 'A pump cavitates when the pressure at the inlet drops below the vapour pressure; keep NPSHa above NPSHr, with margin.',
      title: 'Cavitation and NPSH',
      pre: [
        {
          q: 'A pump sounds as if it is pumping gravel. Its suction tank, the tank it draws from, is nearly empty and the liquid is hot. What is the most likely cause?',
          options: ['A loose coupling between the motor and the pump', 'Too much flow resistance on the discharge side', 'A blocked cooling vent on the pump motor', 'Vapour bubbles, from too little pressure at the inlet'],
          answer: 'Vapour bubbles, from too little pressure at the inlet',
          why: 'A low tank level gives less pressure at the pump inlet, and hot liquid boils sooner. Together that is enough to form vapour bubbles. Further into the pump they collapse again, and that sounds like gravel. This is called cavitation, and it eats away the pump wheel.',
        },
      ],
      parts: [
        {
          id: 'boiling',
          title: 'Boiling at low pressure',
          teach: [
            'A liquid boils when the pressure on it falls below its vapour pressure, and that rises with temperature. Water at 20 °C boils at about 0.023 bar absolute (measured from vacuum); at 80 °C already at about 0.47 bar absolute.\n\nSo boiling is not only about heat. Lower the pressure enough and cold water boils too.',
          ],
          why: [
            'Molecules in a liquid keep escaping as vapour, and the pressure above pushes them back. If that pressure is lower than the vapour pressure, the escaping molecules win and vapour forms inside the liquid. Heat increases the urge to escape.',
          ],
          simpler: [
            'Think of boiling at high altitude. On top of a high mountain the air pressure is lower, so water boils there at a lower temperature, long before it is really hot. A pump that sucks in water makes such a low-pressure area at its inlet.',
          ],
          ask: ['r0'],
        },
        {
          id: 'bubbles',
          title: 'Cavitation in the pump',
          teach: [
            'The pump inlet is where the pressure dips lowest. If it falls below the vapour pressure, vapour bubbles form there and collapse violently further along the impeller, the spinning wheel. That is cavitation.\n\nSymptoms: a crackling, gravel-like noise, vibration, falling flow and head, and pitted, sponge-like damage on the impeller. Seals and bearings suffer too. Heavy cavitation can wreck an impeller within weeks.',
          ],
          why: [
            'The bubbles form where the pressure is low and are carried to higher pressure in the impeller. There they collapse, and the water filling the space hits the metal. Every blow chips off a bit of metal.',
          ],
          simpler: [
            'Think of bubble wrap that you step on: the air in the bubbles is compressed and the plastic collapses with a bang. Vapour bubbles in a pump do that over and over, right against the metal of the impeller, and knock pieces out of it.',
          ],
          ask: ['r4'],
        },
        {
          id: 'npsh',
          title: 'NPSHa and NPSHr',
          teach: [
            'Engineers check it with NPSH, net positive suction head, in metres. NPSHr (required) comes from the pump maker’s curve and rises with flow.\n\nNPSHa (available) comes from the installation: the pressure on the liquid surface as head, plus the liquid height above the pump inlet, minus friction in the suction line (the pipe from tank to pump), minus the vapour pressure as head. The rule: NPSHa must stay above NPSHr, with a margin.',
          ],
          why: [
            'NPSHa is the pressure left at the inlet: surface pressure plus height, minus friction in the suction line and minus vapour pressure. NPSHr is what the pump itself needs, because the liquid loses more pressure in the impeller.',
          ],
          simpler: [
            'Think of a hiker with a full water bottle. On the way some is lost through leaking and evaporating. What is left at the summit must be enough for what you need there. NPSHa is the water that arrives, NPSHr what you need at least.',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'fixes',
          title: 'What lowers NPSHa',
          teach: [
            'What lowers NPSHa: a low tank level, hot liquid, a long or narrow suction line, a clogged suction strainer (coarse filter), a partly closed suction valve, a vessel under vacuum.\n\nFixes: raise the tank or lower the pump, a wider and shorter suction line, cooler liquid, a clean strainer, and never throttle on the suction side. Running above design flow raises NPSHr.',
          ],
          why: [
            'Everything that takes pressure away at the inlet makes the margin against boiling shrink: less height above, more friction in the suction line, or a higher vapour pressure from heat. Each fix reverses one of those causes.',
          ],
          simpler: [
            'A fire engine that sucks water from a canal does badly if the hose is long, thin and kinked, or if the canal is low. Put the engine closer to the water and take a wide, short hose, and it works again. Hot water makes it harder still.',
          ],
          model: { id: 'eng.fluids.cavitation.fixes', after: 0 },
          ask: ['r3'],
        },
        {
          id: 'margin',
          title: 'How much margin is enough',
          teach: [
            'A detail many miss: makers measure NPSHr at the point where the head has already dropped 3% from cavitation. So at NPSHa = NPSHr the pump already cavitates.\n\nExperts argue about how much margin is enough. The guideline of the Hydraulic Institute, the American pump association, suggests NPSHa of roughly 1.1 to 2 times NPSHr, depending on the application: more for large, fast pumps. A sharp question: “What is NPSHa at the lowest tank level and the hottest day, not at design?”',
          ],
          why: [
            'Manufacturers define NPSHr as the point where the head has noticeably dropped, and by then the bubbles are already there. With NPSHa equal to NPSHr they are already knocking pieces out of the impeller, which is why you need margin.',
          ],
          simpler: [
            'Think of a rope whose maker says it starts to stretch at a certain weight. That figure is where the damage begins, not the safe load. A sensible climber hangs well below it, even on a bad day.',
          ],
          example: {
            kind: 'faded',
            text: 'A condensate pump takes water at 95 °C from a vented tank, open to the air. Pressure on the surface: 1.01 bar absolute; vapour pressure at 95 °C: 0.85 bar. The difference, 0.16 bar, is about 1.7 m of water.\n\nThe tank level sits 1.5 m above the pump inlet; suction friction is 0.5 m. That makes NPSHa about 2.7 m. The pump curve says NPSHr = 3.0 m at the duty flow, and the impeller is pitted.',
            ask: 'What does this say, and what is the fix?',
            reveal: 'NPSHa is below the 3.0 m NPSHr, so the pump cavitates, and the impeller shows it.\n\nRaising the tank 1 m gives an NPSHa of about 3.7 m: a margin of 0.7 m, about 1.2 times NPSHr. That is at the low end of the usual range, so confirm it with the pump maker. That, not a new pump brand, is the fix.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “It’s hot condensate with a metre and a half of liquid above the pump. Of course it cavitates. Raise the tank.”',
      recall: [
        {
          q: 'A pump draws from an open tank and starts to cavitate: vapour bubbles form. Which change gives the pump even less suction pressure (NPSHa)?',
          options: ['A higher liquid level in the suction tank', 'Hotter liquid in the suction tank', 'A wider, shorter suction pipe from the tank', 'Running the pump at a lower speed'],
          answer: 'Hotter liquid in the suction tank',
          why: 'The warmer a liquid, the more easily it boils. So it takes less pressure loss before bubbles form, and the reserve on the suction side shrinks. A higher level and a wide, short pipe increase that reserve. A lower speed mainly reduces what the pump itself needs.',
        },
        {
          q: 'If the pressure at the inlet of a pump gets too low, vapour bubbles form that damage the pump (cavitation). The maker states how much suction pressure the pump needs. When are you safe?',
          options: ['When the liquid is just starting to boil at the pump inlet', 'When the installation offers well over the suction pressure the pump needs', 'When the pump needs more suction pressure than the installation offers', 'When the suction pipe is so narrow that the liquid enters faster'],
          answer: 'When the installation offers well over the suction pressure the pump needs',
          why: 'What the installation offers is called NPSHa (available), what the pump needs NPSHr (required). Exactly equal is not enough: at the stated value bubbles are already forming. Hence the margin. A narrow suction pipe adds friction, and then less pressure is left.',
        },
        {
          q: 'A pump needs pressure at its inlet, or vapour bubbles form. NPSHr is what the pump needs, NPSHa what the installation gives. The water in the suction tank rises; the flow stays the same. What happens?',
          options: ['NPSHa rises, and NPSHr stays the same', 'NPSHa rises, and NPSHr falls', 'NPSHa stays the same, and NPSHr falls', 'NPSHa and NPSHr both stay the same'],
          answer: 'NPSHa rises, and NPSHr stays the same',
          hint: 'Compare what the level changes with what the pump itself decides.',
          why: 'More water above the inlet pushes harder, so the installation gives more. What the pump needs depends on the pump itself and on the flow. Nothing has changed there. So the margin gets bigger.',
        },
        {
          q: 'A pump delivers too much water. So an operator closes the suction valve, the valve before the pump, halfway. What is the result?',
          options: ['This is the safest way to let less water through', 'Vapour bubbles may form; better to throttle after the pump', 'The pressure at the inlet rises, as less water flows', 'Pump, seal and bearings hardly notice it'],
          answer: 'Vapour bubbles may form; better to throttle after the pump',
          why: 'The pressure now drops exactly where it is already lowest: at the pump inlet. The liquid can start to boil there, and the bubbles knock pits into the impeller. That is called cavitation. If you throttle after the pump, the pressure at the inlet stays good. Better still is running the pump slower.',
        },
        {
          q: 'A pump has cavitation: vapour bubbles form in the liquid and collapse again in the pump wheel (the impeller). What may you notice then? Select all that apply.',
          kind: 'all',
          options: ['Rising head as the bubbles grow', 'A crackling noise as if gravel is going through', 'A pump churning against a closed valve', 'Vibration and falling flow', 'Pitting of the impeller, which looks like a sponge'],
          answers: ['A crackling noise as if gravel is going through', 'Vibration and falling flow', 'Pitting of the impeller, which looks like a sponge'],
          why: 'When the bubbles collapse, you hear crackling and the pump vibrates. They take up room, so flow and head fall instead. In time the blows knock pits into the metal. The snapping shrimp does this on purpose: the bang of its claw comes from such a bubble.',
        },
        {
          q: 'At its normal flow a pump needs 4.0 m of suction head (NPSHr). By design the installation offers 4.3 m (NPSHa). What is the best conclusion?',
          options: ['The pump is safe, because NPSHa is above what the pump needs', 'The pump needs a larger impeller right away', 'There is no risk as long as the pump does not crackle', 'The margin is small: recalculate for a low tank on a hot day'],
          answer: 'The margin is small: recalculate for a low tank on a hot day',
          why: 'If the tank level drops or the liquid gets warmer, that 0.3 m is soon gone. And at the stated 4.0 m the pump already gives 3% less head: that is how the number is set. So the Hydraulic Institute advises at least 1.1 times that value, and more for many pumps.',
        },
      ],
      practice: [
        {
          q: 'There must be enough pressure on the suction side of a pump, or the liquid starts to boil. What do these four terms mean?',
          kind: 'match',
          pairs: [
            ['NPSHr', 'The suction pressure the pump needs at least (required)'],
            ['NPSHa', 'The suction pressure the installation really offers (available)'],
            ['Vapour pressure', 'The pressure below which a liquid starts to boil'],
            ['Suction strainer', 'A coarse filter that stops dirt before the pump'],
          ],
          why: 'Keep the letters apart: r belongs to the pump, a to your installation. What you offer can drop unnoticed. Warmer liquid boils at a higher pressure, and a full suction strainer lets less through. If a then gets too close to r, you hear the pump crackle.',
        },
      ],
      situation: {
        scene: 'You’re at a brewery. The CIP return pump, which pumps the cleaning liquid back after cleaning tanks and pipes in place, has needed a new impeller three times this year; the old ones are pitted like a sponge. Maintenance blames the supplier.',
        ask: 'What do you ask?',
        model: 'That pitting looks like cavitation. How hot is the cleaning liquid at the pump, and how high is the liquid level above the pump inlet? How long and narrow is the suction line, and is there a strainer or a half-closed valve before the pump? What is the NPSHr at the actual flow, and does it run above design flow? Let’s compare NPSHa with NPSHr before we change supplier.',
        rubric: [
          'Recognises the pitting as a likely cavitation sign',
          'Asks about temperature, liquid level and suction line restrictions',
          'Proposes comparing NPSHa with NPSHr at the real flow',
        ],
      },
      sayIt: 'Explain cavitation to a production supervisor in 60 seconds, and say what makes it worse.',
      terms: [
        { term: 'Vapour pressure', def: 'The pressure at which a liquid boils at a given temperature; rises with temperature.' },
        { term: 'Cavitation', def: 'Vapour bubbles forming and collapsing in a pump because the inlet pressure is too low.' },
        { term: 'Suction line', def: 'The pipe from the tank to the pump inlet; its friction lowers NPSHa.' },
        { term: 'NPSHa', def: 'Net positive suction head available: the suction margin the installation offers, in metres.' },
        { term: 'NPSHr', def: 'Net positive suction head required: what the pump needs at a given flow, from the maker’s curve (measured at 3% head loss).' },
      ],
    },
    {
      id: 'eng.fluids.pumpsystem',
      gist: 'Wire-to-water efficiency is motor × drive × pump; save roughly in this order: switch off, remove losses, right-size, speed control, overhaul.',
      title: 'Pump systems: from wire to water',
      pre: [
        {
          q: 'Two identical cooling water pumps run together all year. Behind each a valve is half closed, because for most of the year they supply almost twice what is needed. What do you do first?',
          options: ['Have the impellers of both pumps made smaller', 'Open both valves, so that there is less resistance', 'Have a variable speed drive fitted to both pumps', 'Measure if one pump will do, then stop the other'],
          answer: 'Measure if one pump will do, then stop the other',
          why: 'A pump that is off uses nothing, and switching off needs no investment. On a hot day you add the second. Smaller impellers or speed drives fit if you need both pumps all the time. With the valves open they deliver even more water that nobody asks for.',
        },
      ],
      parts: [
        {
          id: 'efficiency',
          title: 'Efficiency from wire to water',
          teach: [
            'Wire-to-water efficiency is the hydraulic power that reaches the water divided by the electricity taken from the grid: motor × drive × pump. With 95%, 97% and 70% that comes to about 64%.\n\nA DOE and Hydraulic Institute sourcebook notes that pump efficiencies of 50 to 60% or lower are common in plants, and that a pump can lose 10 to 25% of its efficiency before it is replaced, from worn wear rings and impellers.',
          ],
          why: [
            'Each link passes on only part of what it receives, and the next cannot recover a loss. So you multiply the efficiencies: less is left than even the weakest link passes on alone.',
          ],
          simpler: [
            'Think of people passing buckets of water along a line to put out a fire. At every handover a splash goes over the rim. The more links in the line, the less arrives at the end.',
          ],
          model: { id: 'eng.fluids.pumpsystem.efficiency', after: 0 },
          ask: ['r0'],
        },
        {
          id: 'specific',
          title: 'Specific pumping energy',
          teach: [
            'A handy plant number is specific pumping energy: kWh per m³ pumped. It shows drift over months, and compares pumps that do the same job.\n\nThe same sourcebook flags two warning signs: a pump running 30% or more away from its BEP flow, and a system imbalance above 20%, where the hydraulic power delivered exceeds what the users need by more than a fifth.',
          ],
          why: [
            'A pump that does its job worse needs more energy for the same volume. By dividing energy by volume you read that off directly, even when the flow changes, and you see wear growing long before there is a failure.',
          ],
          simpler: [
            'Think of the consumption of a coffee machine per cup. If you put in more and more power for the same cup, something is wrong. The number per cup shows that, even if you make a lot of coffee on one day and little on another.',
          ],
          ask: ['r1'],
        },
        {
          id: 'options',
          title: 'The saving options in order',
          teach: [
            'The options, roughly in order: switch off what isn’t needed (pumps for nothing, open bypass lines); remove system losses (open valves, clean strainers); right-size, by impeller trimming or a smaller pump; speed control; restore efficiency by refurbishing.\n\nImpeller trimming follows the affinity laws for diameter: flow scales with it, head with its square, power roughly with its cube. A 2% trim gives about 2% less flow, 4% less head and 6 to 8% less power (the sourcebook quotes 8%). Impellers are rarely trimmed below about 70% of their original size.',
          ],
          why: [
            'You start with what is cheapest and removes the most: what you switch off, you need not make more efficient. A trimmed impeller is smaller at the rim, so the liquid gets less speed and the pump makes less pressure.',
          ],
          simpler: [
            'Think of clearing up before a house move. You throw away what you do not use, repair what is broken, then choose a suitable size and only at the end buy new furniture. The order makes sure you do not pay for things you never needed.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'parallel',
          title: 'Pumps in parallel',
          teach: [
            'Parallel pumps are common in cooling and water systems. Starting a second identical pump does not double the flow where the system has much friction: the system curve climbs steeply, so the second pump adds far less.\n\nStaging means running as few pumps as possible, each near its BEP. With speed drives, two pumps at reduced speed can beat one at full speed; the curves decide, not habit.',
          ],
          why: [
            'At the same head the pumps together deliver twice the flow. But in a system with much friction the required head rises with the flow squared, so the new operating point lies higher, where each pump delivers less.',
          ],
          simpler: [
            'Think of a rowing boat that gets an extra rower. Together they push harder, but the boat only goes a little faster, because the resistance of the water grows quickly with speed. The higher the speed, the less an extra rower adds.',
          ],
          ask: ['r3'],
        },
        {
          id: 'measure',
          title: 'Measure before you buy',
          teach: [
            'Experts measure before they buy: a clamp-on flow meter, two pressure gauges and a power meter give the real duty point and efficiency in a day. In US manufacturing, the same source says, pumps use roughly a quarter of the electricity of industrial motor systems, so this matters.\n\nEnergy is usually the largest cost over a pump’s life when it runs many hours. A sharp question: “What is the kWh per m³ of this pump, and what should it be?”',
          ],
          why: [
            'With flow, pressure difference across the pump and power drawn you know everything needed: flow times pressure difference is what the water gets, and the power is what the grid delivers. Their ratio is the real efficiency.',
          ],
          simpler: [
            'If you want to lose weight, you start by measuring what you eat and weigh yourself, before you buy a diet plan. Without measuring you do not know where the weight comes from. In the same way engineers measure flow, pressure and power before they buy a pump.',
          ],
          example: {
            kind: 'faded',
            text: 'Two 55 kW pumps in parallel supply cooling water at a chemical plant, both throttled. Measured: 300 m³ per hour in total at 42 m head; electrical input 2 × 40 = 80 kW. The users need 300 m³ per hour at 28 m. The plant runs 8,000 hours a year at €0.15 per kWh. Together the pumps deliver about 34 kW hydraulic, a wire-to-water efficiency of about 43%; about 23 kW is needed, so the system imbalance is about 50%. One pump with a drive delivering 23 kW at 70% wire to water would draw about 33 kW.',
            ask: 'What does this say, and what do you propose?',
            reveal: 'A wire-to-water efficiency of 43% and an imbalance of 50% are far from what a good system achieves: the imbalance should be under 20%. One pump with a drive that delivers what is needed saves about 47 kW: roughly 378,000 kWh and €57,000 a year.\n\nCheck the redundancy the plant needs before removing the second pump.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “Forty-three percent wire to water and fifty percent more head than anyone needs. That pump house is a heater.”',
      recall: [
        {
          q: 'A supplier gives three efficiencies for a pump system: the variable speed drive manages 95%, the motor 90% and the pump 60%. About how much of the electricity is turned into pressure and flow of the water?',
          hint: 'Imagine feeding 100 units of electricity in and follow them through each part.',
          options: ['About 82%: the average of the three efficiencies', 'About 60%: the efficiency of the weakest link', 'About 51%: the three efficiencies multiplied together', 'About 45%: 100% minus the three losses added up'],
          answer: 'About 51%: the three efficiencies multiplied together',
          why: 'Of 100 units the drive passes on 95. The motor turns those into 85 or 86, and the pump gives 60% of that to the water: about 51. So each link loses a share of what it receives, not of the full 100. If you add up the losses, you count part of them twice.',
        },
        {
          q: 'A pump has run for years at 30 kW and 150 m³ per hour. Now it still draws 30 kW but delivers only 120 m³ per hour. What does its specific pumping energy (kWh per m³) show?',
          options: ['It has fallen: the pump uses less energy per hour', 'It has risen: the same energy now moves less water', 'It is unchanged, because the power drawn is the same', 'It has fallen: the lower flow means less friction in the system'],
          answer: 'It has risen: the same energy now moves less water',
          why: 'Specific pumping energy is the energy of an hour divided by the volume pumped in it. The same 30 kWh now moves 120 instead of 150 m³, so it rises from 0.20 to 0.25 kWh per m³: a drift worth investigating.',
        },
        {
          q: 'An impeller is trimmed 5% in diameter. Using the rules of thumb (power scales with diameter cubed for small trims), by about how much does power fall?',
          options: ['About 5%', 'About 10%', 'About 14%', 'About 25%'],
          answer: 'About 14%',
          why: 'The impeller becomes 0.95 times as large. Cubed that is 0.95 × 0.95 × 0.95, about 0.86. So 86% of the power is left: about 14% less. Trimming a small piece therefore saves a lot of electricity.',
        },
        {
          q: 'A cooling loop with a lot of friction runs one pump. A second identical pump is started in parallel. What happens to the flow?',
          options: ['It goes up, but by far less than double', 'It doubles, because the pumps are identical', 'It drops, because the pumps work against one another', 'It stays the same, because the pipe cannot carry more'],
          answer: 'It goes up, but by far less than double',
          why: 'More water through the same pipe gives much more friction. So both pumps have to push harder, and then each delivers less than when one ran alone. Together they do give more than one pump, but in such a loop it makes little difference.',
        },
        {
          q: 'You want to bring down the energy use of a pump system. Put the steps in the usual order.',
          kind: 'order',
          items: ['Switch off what does not need to run, such as open bypass lines', 'Take out resistance in what keeps running: valves open, strainers clean', 'Fit the pump to that lower resistance: smaller, or trim the impeller', 'Follow whatever still varies in demand with speed control', 'Refurbish the speed-controlled pump that remains, to restore its efficiency'],
          why: 'A pump that is off no longer needs improving, so that comes first. If you then remove resistance, the pump can be smaller; buy it earlier and it is too large again at once. Speed control is for what still varies after that. And you overhaul only the pump that stays.',
        },
        {
          q: 'A plant thinks its large cooling water pump delivers more than needed and therefore uses too much power. What is the best first step?',
          kind: 'best',
          options: ['Measure the motor current for a day, and compare it with the nameplate', 'Have the impeller made smaller, and compare the use after a month', 'Track the pump’s kWh for a year, and compare it month by month', 'Measure flow, pressure and power for a day, and compare with demand'],
          answer: 'Measure flow, pressure and power for a day, and compare with demand',
          close: 'Have the impeller made smaller, and compare the use after a month',
          why: 'Only flow, pressure and power together tell you what the pump really delivers and what that costs. Current alone does not show how much water comes out. A smaller impeller is right if the measurement shows that the pump always delivers too much. It cannot be undone, so measure first.',
        },
      ],
      practice: [
        {
          q: 'Which signs say a pump system deserves attention? The BEP is the flow at which the pump runs most efficiently. Select all that apply.',
          kind: 'all',
          options: ['The pump runs 30% or more away from its BEP flow', 'Two parallel pumps both run close to their BEP', 'The pump gives the water over a fifth more power than is needed', 'The kWh per m³ pumped has stayed the same for years', 'The valve after the pump is fully open', 'The kWh per m³ pumped rises month after month'],
          answers: ['The pump runs 30% or more away from its BEP flow', 'The pump gives the water over a fifth more power than is needed', 'The kWh per m³ pumped rises month after month'],
          why: 'The DOE sourcebook names a pump running 30% or more from its BEP and an imbalance above 20% as warning signs, and a rising specific energy shows drift over months. The other three point to a healthy system.',
        },
      ],
      situation: {
        scene: 'You’re at a large dairy. The energy bill shows the cooling water pump house as one of the biggest electricity users. Nobody knows the real flow; the pumps were installed fifteen years ago for a planned extension that never came.',
        ask: 'What do you ask, and what do you propose to measure?',
        model: 'How many pumps run, at what valve positions, and how many hours? Can we measure flow, suction and discharge pressure and electrical power on each for a week? Then we know the duty point, the wire-to-water efficiency and the system imbalance. If the pumps were sized for an extension that never came, switching one off, trimming impellers or a speed drive may each save a lot. Which pumps are needed as standby?',
        rubric: [
          'Asks for real flow, head, power and running hours',
          'Calculates wire-to-water efficiency and system imbalance',
          'Considers switching off, trimming and speed control, keeping standby needs in mind',
        ],
      },
      sayIt: 'Explain to an energy manager in 60 seconds what wire-to-water efficiency is and how you would find waste in a pump house.',
      terms: [
        { term: 'Wire-to-water efficiency', def: 'Hydraulic power delivered to the water divided by electricity drawn: motor × drive × pump.' },
        { term: 'Specific pumping energy', def: 'Electricity per m³ pumped, in kWh per m³; tracks a pump’s performance over time.' },
        { term: 'System imbalance', def: 'How much the hydraulic power delivered exceeds what users need; above 20% flags waste (DOE).' },
        { term: 'Impeller trimming', def: 'Machining an impeller to a smaller diameter to cut flow, head and power for good.' },
        { term: 'Parallel pumps', def: 'Two or more pumps feeding one header; the second adds less flow as friction grows.' },
        { term: 'Staging', def: 'Running as few pumps as possible, each near its BEP, and starting more only on demand.' },
      ],
    },
    // Topic: Heat transfer and heat exchangers
    {
      id: 'eng.fluids.transfer',
      gist: 'Heat moves by conduction, convection and radiation; heat flow Q = U × A × ΔT, and the weakest layer sets U.',
      title: 'How heat moves: conduction, convection, insulation',
      pre: [
        {
          q: 'Heat flows through the wall of a pipe from the hot steam inside to the cold air outside. Which change makes more heat flow?',
          options: ['A thicker layer of insulation around it', 'Colder steam inside the pipe', 'A larger temperature difference', 'Still air around the pipe instead of a draught'],
          answer: 'A larger temperature difference',
          why: 'Heat flow = U × area × temperature difference: a bigger difference drives more heat. Insulation and still air slow it down.',
        },
      ],
      parts: [
        {
          id: 'modes',
          title: 'Three ways heat moves',
          teach: [
            'Heat flows from hot to cold in three ways. Conduction: through a solid or a still layer, from molecule to molecule. Convection: a moving liquid or gas carries the heat away. Radiation: hot surfaces glow heat, visible or not.\n\nFor walls and pipes engineers combine them: heat flow Q = U × A × ΔT. A is the area, ΔT the temperature difference and U the U-value, in W per m² per °C: how easily heat passes.',
          ],
          why: [
            'Heat moves from warm to cold because fast molecules pass their energy on to slow ones. The bigger the difference, the stronger that transfer. More surface lets more molecules take part, so Q grows with both A and ΔT.',
          ],
          simpler: [
            'Think of a campfire. Your face feels the radiant heat without touching anything. A metal poker in the fire gets warm on your side too, because the heat creeps through the metal. And the hot air rises and carries heat upward.',
          ],
          model: { id: 'eng.fluids.transfer.modes', after: 0 },
          ask: ['r0', 'r4'],
        },
        {
          id: 'conduct',
          title: 'Conduction and insulation',
          teach: [
            'Thermal conductivity tells how well a material conducts heat, in W per metre per °C. Copper about 400, carbon steel about 50, stainless steel about 16, water 0.6, mineral wool about 0.04.\n\nInsulation works because it traps still air in fibres or foam. 50 mm of mineral wool holds back heat about as well as a steel wall some 60 m thick would.',
          ],
          why: [
            'In metal, free electrons carry the heat on at lightning speed. Fibres or foam hold still air, and a gas conducts poorly because its molecules sit far apart. Insulation is mainly a way of keeping air still.',
          ],
          simpler: [
            'A down jacket keeps you warm, not because of the down itself, but because it holds still air between the fluffs. A metal bench feels much colder in winter than a wooden bench, even though they have the same temperature, because metal carries the heat of your body away much faster.',
          ],
          ask: ['r2'],
        },
        {
          id: 'films',
          title: 'Films and resistances',
          teach: [
            'At every surface a thin film of liquid or gas clings to the wall and resists heat. Still air outside a pipe is a poor carrier, around 10 W per m² per °C including radiation; turbulent water inside carries thousands.\n\nEngineers add the resistances like links in a chain: 1 / U = the sum of all the film and wall resistances. The weakest film sets U, so improve that side first.',
          ],
          why: [
            'Right next to a wall the liquid is almost still, so the heat has to get through mainly by conduction. That layer is thin but conducts poorly. The resistances sit in series, so the biggest one nearly decides the whole.',
          ],
          simpler: [
            'A parcel passes through several links and the sorting centre is the slowest. If you make the courier faster, you notice nothing: the delivery time is set by the sorting centre. In the same way the worst-conducting layer sets the heat transfer.',
          ],
          ask: ['r3'],
        },
        {
          id: 'bare',
          title: 'Bare pipes and valves',
          teach: [
            'Bare hot surfaces are energy waste you can see. A DOE steam tip sheet puts the loss of a bare 2-inch (about DN50) steam line at about 10 bar(g) at roughly 500 W per metre, all year, and says insulation typically cuts such losses by 90%. DOE advises insulating any surface above about 50 °C.\n\nA bare DN100 valve at 150 °C loses roughly 0.7 kW. Valves and flanges are often stripped for maintenance and never re-covered.',
          ],
          why: [
            'A hot surface gives off heat to the air and by radiation, in proportion to its area and temperature difference. Insulation puts still air around the metal, so the outer surface is much cooler and the loss drops sharply.',
          ],
          simpler: [
            'Think of tea in an open cup or in a thermos flask. In the open cup it cools quickly, because the heat goes freely to the air. In the thermos flask the insulation holds the heat for a long time. A bare valve is that open cup, day and night.',
          ],
          example: {
            kind: 'worked',
            text: 'On a walk through a food plant you count 40 m of bare DN50 steam line at about 10 bar(g) and 6 bare valves. Using about 530 W per metre and about 0.9 kW per valve with its flanges, you lose about 27 kW in all.\n\nOver 8,000 hours that is about 213,000 kWh of heat. With a boiler efficiency of 85% that is roughly 250,000 kWh of gas, and at €0.045 per kWh of gas about €11,300 a year.\n\nInsulation saving 90% is worth about €10,100 a year. Removable jackets for the valves and new lagging for the pipe often pay back within a year or so.',
          },
          ask: ['r1', 'c0'],
        },
        {
          id: 'insulate',
          title: 'Insulation thickness and upkeep',
          teach: [
            'Experts argue about insulation thickness: more saves heat but costs more and takes space; free software such as 3E Plus finds the optimum. Wet insulation insulates badly, and water trapped under cladding causes corrosion under insulation.\n\nInsulation also protects people from burns. A sharp question on a walk: “Which hot valves and flanges were opened in maintenance and never re-insulated?”',
          ],
          why: [
            'Water in insulation takes the place of still air, and water conducts heat much better, so the layer loses its effect. It also stays against the metal, where it causes corrosion under the cladding, unseen.',
          ],
          simpler: [
            'A wet woollen jumper keeps you much less warm than a dry one, because water takes the place of the air in the fibres and carries heat away. If you keep wearing it, it also gets clammy on your skin. Wet insulation does the same to a pipe.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Every bare valve on that steam header is a small heater running all year. Put jackets on them.”',
      recall: [
        {
          q: 'A hot water tank loses heat through its wall. The temperature difference with the hall doubles, everything else stays the same. What happens to the heat loss?',
          options: ['The heat loss stays the same, as the insulation is unchanged', 'The heat loss becomes four times larger', 'The heat loss doubles', 'The heat loss halves'],
          answer: 'The heat loss doubles',
          why: 'Q = U × A × ΔT: the heat loss is proportional to the temperature difference. Twice the difference gives twice the loss; the square belongs to flow in pipes, not to heat.',
        },
        {
          q: 'A bare steam line loses about 500 W per metre while it is hot, and insulation cuts that loss by about 90%. The line now runs 4,000 hours a year instead of 8,000. What happens to the yearly heat saving from insulating it?',
          options: ['It halves: the saving is the avoided power times the running hours', 'It stays the same, since the loss per metre is the same', 'It falls by about 90%, the share that insulation removes', 'It rises, since a line that is off cools and heats up more often'],
          answer: 'It halves: the saving is the avoided power times the running hours',
          why: 'Energy saved = avoided power × running hours. Half the hours gives half the saving, whatever the loss per metre.',
        },
        {
          q: 'A hot pipe loses heat. You may put one layer of 5 cm around it. Four colleagues each name a material. Which keeps the heat in best?',
          options: ['“Steel: it is so dense that little heat gets through”', '“Stainless: it feels cold, so it stops heat”', '“Water: it takes up a lot of heat and holds it”', '“Mineral wool: it holds air that cannot move”'],
          answer: '“Mineral wool: it holds air that cannot move”',
          why: 'Still air passes on heat very badly. Steel and stainless steel pass it on well: stainless feels cold because it draws the heat out of your hand. Water sits in between, but still lets through far more heat than wool. That is why you wrap a hot pipe in wool.',
        },
        {
          q: 'A thick, slow sauce flows through tubes. Hot water around the tubes warms it, but too slowly. Where can you best make the heat pass through faster?',
          options: ['At the hot water, by making more water flow past', 'In the tube wall, by switching to tubes made of copper', 'At the sauce, where a layer that stands still blocks the heat', 'Nowhere: the material of the wall decides how fast it goes'],
          answer: 'At the sauce, where a layer that stands still blocks the heat',
          why: 'The heat has to pass three layers: water, metal and sauce. The slowest one sets the pace. Water and metal let heat through easily; the sluggish layer of sauce against the wall does not. So better mixing on that side helps most. How well all the layers together pass heat is called the U-value.',
        },
        {
          q: 'You talk with a heating engineer about heat loss. Which example or explanation belongs to each word?',
          kind: 'match',
          pairs: [
            ['Conduction', 'A steel spoon in hot soup gets hot at the top as well'],
            ['Convection', 'A fan blows warm air into the room'],
            ['Radiation', 'The sun warms your face on a cold winter day'],
            ['U-value', 'How easily heat passes through a wall, in W per m² per °C'],
          ],
          why: 'In the spoon, heat passes upwards from particle to particle: conduction. The fan makes air flow, and that carries the heat along: convection. The sun does not touch you and the air is cold, so that is radiation. The U-value is not a fourth way for heat to move, but the total for a wall.',
        },
        {
          q: 'After a repair a valve at 150 °C is left bare. The mechanic thinks wrapping it again is not needed. Which answers to him are right? Select all that apply.',
          kind: 'all',
          options: ['“Above about 50 °C, insulating is the advice of the US Department of Energy”', '“Just polish it: shiny metal reflects the heat, that is enough”', '“Wrap it dry: wet insulation works badly and the metal starts to rust”', '“Do it for the energy; insulation does not help against burns”', '“Without an agreement, such a valve often stays bare for years”'],
          answers: ['“Above about 50 °C, insulating is the advice of the US Department of Energy”', '“Wrap it dry: wet insulation works badly and the metal starts to rust”', '“Without an agreement, such a valve often stays bare for years”'],
          why: 'Insulation works like a thick jumper: it holds air that cannot move. If it gets wet, there is water in that place. A bare valve keeps losing heat to the air around it, even if it shines. And it is dangerous: at 150 °C you burn your hand at once.',
        },
      ],
      practice: [
        {
          q: 'In a factory you see hot steam pipes without insulation. You want to show the boss what wrapping them saves per year. In what order do you work?',
          kind: 'order',
          items: ['Count the metres of bare pipe and the bare valves', 'Estimate with a rule of thumb per metre how much power leaks away', 'Multiply that power by the running hours: the heat per year', 'Convert that heat into gas and euros'],
          why: 'The loss is per metre and per valve, so you count first. Then you know what is leaking away right now. Only with the running hours is that an amount per year, and an amount of money goes with that. A rough estimate is enough to see whether wrapping is worth it.',
        },
      ],
      situation: {
        scene: 'You’re at a chemical plant on a Gemba walk, a walk to see the work where it happens. In the boiler house and along the steam header you see bare valves, flanges without covers and a stretch of pipe where the cladding is dented and wet.',
        ask: 'What do you ask, and what do you propose?',
        model: 'How much bare surface is there, at what temperature, and how many hours a year is it hot? Who re-insulates after maintenance, and is it part of closing the work order? Why is that cladding wet: a leaking valve or rain? With rough figures per metre and per valve we can put a yearly loss on it and plan removable jackets, plus a check for corrosion under the wet section.',
        rubric: [
          'Asks for the bare surface, its temperature and the hours hot',
          'Links missing insulation to how maintenance closes its work',
          'Notes the wet insulation as a loss and a corrosion risk',
        ],
      },
      sayIt: 'Explain to a maintenance manager in 60 seconds why bare valves and flanges cost money and what U means.',
      terms: [
        { term: 'Conduction', def: 'Heat passing through a solid or still layer, from molecule to molecule.' },
        { term: 'Convection', def: 'Heat carried away by a moving liquid or gas.' },
        { term: 'U-value', def: 'How easily heat passes through a wall and its surface films, in W per m² per °C; Q = U × A × ΔT.' },
        { term: 'Thermal conductivity', def: 'How well a material conducts heat, in W per m per °C; copper about 400, mineral wool about 0.04.' },
        { term: 'Insulation', def: 'A layer that traps still air to slow heat flow; typically cuts the loss of a bare pipe by about 90%.' },
      ],
    },
    {
      id: 'eng.fluids.heat',
      gist: 'The heat duty Q = m × cp × ΔT follows from each stream; counterflow transfers the most heat per area.',
      title: 'Heat exchangers',
      pre: [
        {
          q: 'In a heat exchanger hot and cold water flow past each other in opposite directions, with a metal wall between them. The hot water cools from 80 to 40 degrees. Can the cold water come out at 60 degrees?',
          options: ['No, because the cold water stays below 40 degrees', 'No, because then they have to flow the same way', 'Yes, because the metal wall makes heat of its own', 'Yes, because it leaves where the hot water comes in'],
          answer: 'Yes, because it leaves where the hot water comes in',
          why: 'Over the last metres the cold water flows past water of almost 80 degrees, so there it can still warm up a lot. If they flow the same way, they move towards one temperature together and the cold water stays below 40 degrees. That is why plants usually choose counterflow.',
        },
      ],
      parts: [
        {
          id: 'types',
          title: 'Plate and shell-and-tube exchangers',
          teach: [
            'A heat exchanger moves heat from a hot stream to a cold one through a wall, without mixing them.\n\nA plate heat exchanger is a stack of thin corrugated plates with rubber gaskets: compact, efficient, easy to open and clean; common in food and building services, but limited in pressure and sensitive to particles. A shell and tube exchanger has a bundle of tubes inside a large shell: it handles high pressures, high temperatures and dirty streams; common in chemicals and refineries.',
          ],
          why: [
            'A wall lets heat through but no liquid. Many thin plates give much wall and turbulence per volume, but the gaskets hold only low pressure. A tube bundle in a shell is sturdy and can take pressure and dirt.',
          ],
          simpler: [
            'Think of a booklet. Each page is a wall that heat passes through, and you can easily open it to clean, but it does not hold high pressure. A tube bundle is a sturdy pipe case: less contact per volume, but strong enough for high pressure and dirt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'duty',
          title: 'The heat duty',
          teach: [
            'The heat duty is the heat moved per second, in kW. It follows from either stream: Q = m × cp × ΔT (mass flow × specific heat × temperature change). At steady state the hot side gives what the cold side takes, minus small losses.\n\nWhat an exchanger can transfer is Q = U × A × ΔT mean: U is how well heat passes through the wall and the liquid films on it, A the area, and ΔT mean the average temperature difference between the streams.',
          ],
          why: [
            'What one stream loses in heat, the other takes up, because heat does not disappear. Per kilo of liquid a temperature change always goes with the same heat, so mass, specific heat and temperature change set the heat duty.',
          ],
          simpler: [
            'Think of filling a bathtub. Every litre of hot water you let in gives off heat to the colder water in the bath. The heat the hot water loses is exactly what the bathwater gains.',
          ],
          example: {
            kind: 'worked',
            text: 'A product cooler: 5,000 kg per hour, cp 3.8 kJ per kg per °C, cooled from 70 to 30 °C. The heat duty is about 211 kW. Cooling water enters at 15 °C and may leave at 25 °C: that takes about 18 m³ per hour.\n\nIn summer the water comes in at 20 °C. To stay at 25 °C out, the water may only rise 5 °C, so it needs twice the flow, about 36 m³ per hour, and the smaller temperature difference means the area may not be enough at all. That’s why coolers struggle in July.',
          },
          ask: ['r0', 'r1'],
        },
        {
          id: 'flow',
          title: 'Counterflow and parallel flow',
          teach: [
            'Counterflow, with the streams in opposite directions, keeps a temperature difference along the whole length. It transfers the most heat for a given area, and the cold stream can leave hotter than the hot stream leaves.\n\nIn parallel flow, both streams in the same direction, the cold outlet can never get above the hot outlet.',
          ],
          why: [
            'In counter-flow the coldest product meets the coolest part of the warm stream, the warmest product the hottest part. So a driving difference stays everywhere. In parallel flow the temperatures approach each other and the difference dies away.',
          ],
          simpler: [
            'Think of the legs of a duck in cold water. The blood on its way to the foot gives its heat to the blood coming back, because they flow past each other in opposite directions. So the foot gets cold, but the heat stays in the body.',
          ],
          model: { id: 'eng.fluids.heat.flow', after: 0 },
          ask: ['r2'],
        },
        {
          id: 'approach',
          title: 'The approach and what goes wrong',
          teach: [
            'The approach is the smallest temperature gap between the two streams. A tight approach of 2 to 5 °C recovers a lot of heat but needs a large area.\n\nIf an exchanger stops reaching its temperature, ask what changed: higher flow, fouling on the wall (deposits that lower U), a warmer cooling medium, or air or condensate (condensed steam) blocking part of the area.',
          ],
          why: [
            'Heat flows only where there is a difference, and a smaller difference goes slower. To bring the streams close together you need much wall for the last degrees. Fouling or a warmer coolant eats that difference.',
          ],
          simpler: [
            'Think of tanks of water connected by a little tube. If the water in one tank stands much higher, it flows over quickly. If the levels are nearly equal, it runs more and more slowly. For the very last bit you need a much wider tube.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'clean',
          title: 'Cleaning and leak safety',
          teach: [
            'Experts argue about cleaning: clean on a fixed schedule, or when U has dropped by an agreed share? Too early wastes production time, too late wastes energy.\n\nA classic failure in food: a pinhole in a plate lets raw product leak into pasteurised product. So the pasteurised side is kept at higher pressure: a leak then flows the safe way. A sharp question: “What is U now, compared with U just after cleaning?”',
          ],
          why: [
            'A layer of deposit acts as insulation in the wall, so while it grows, U falls. A leak runs from high to low pressure; keep the safe side at higher pressure and clean product leaks into the raw side.',
          ],
          simpler: [
            'Think of dental plaque. A layer grows every day and you do not feel it. If you never brush, you get cavities; if you brush all the time, it is a waste of your time. Cleaning an exchanger is a search for the right rhythm.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Same flows, same inlet temperatures, four degrees warmer out than last month. That’s most likely fouling. Schedule a clean.”',
      recall: [
        {
          q: 'In a cooler, plates pass heat from product to cooling water. A quarter of the plates is closed off for repair. The flows and the temperatures at which they enter are unchanged. What became smaller first?',
          options: ['How well a plate passes heat, because there are fewer plates left', 'The temperature difference at the inlet, because hot and cold meet less', 'The area that passes heat, because the closed plates do not take part', 'The flow of cooling water, because a quarter of the plates is closed'],
          answer: 'The area that passes heat, because the closed plates do not take part',
          hint: 'Ask which of the three describes the hardware and which describes the streams.',
          why: 'The amount of heat depends on three things: how well a plate passes heat (U), how much area there is and the temperature difference. The plates that remain have not become worse, but there are fewer of them. So the product leaves the cooler warmer.',
        },
        {
          q: 'A cooler must remove a fixed heat duty. The cooling water may now warm up by 15 °C instead of 5 °C. What happens to the cooling water flow needed?',
          options: ['The water flow becomes about three times larger', 'The water flow falls to about a third', 'The water flow falls to about half', 'The water flow stays the same, because the heat duty is the same'],
          answer: 'The water flow falls to about a third',
          why: 'The heat duty is mass flow × specific heat × temperature rise. At the same duty and a rise three times as large, a third of the water is enough.',
        },
        {
          q: 'A cooler cools milk with cold water that flows against the milk. After maintenance the water hoses are swapped: the water now flows the same way as the milk. Everything else is the same. What do you notice?',
          options: ['The milk comes out just as cold, because the wall is still the same size', 'The milk comes out warmer, because near the end little temperature difference is left', 'The milk comes out colder, because the coldest water now meets the hottest milk', 'The milk comes out just as cold, because the same amount of water flows past'],
          answer: 'The milk comes out warmer, because near the end little temperature difference is left',
          why: 'Heat passes as long as there is a difference. If milk and water flow the same way, the difference is large at first and then almost gone: the last part of the wall does little. If the water flows against the milk, the milk meets the coldest water at the very end. So swap the hoses back.',
        },
        {
          q: 'A plate cooler cools product with water. The flows and the temperatures at which they enter are the same as last month. Yet the product now leaves 4 °C warmer. What is the most likely cause?',
          options: ['Dirt on the plates holds the heat back', 'More product flows through than last month', 'The cooling water enters colder than before', 'A larger cooler has been put in its place'],
          answer: 'Dirt on the plates holds the heat back',
          why: 'Everything that goes in is the same, so the cooler itself passes on less heat. Deposits on the plates work like a blanket; engineers say that the U-value drops. Colder water or a larger cooler would make the product colder instead.',
        },
        {
          q: 'A factory chooses a device that passes heat from one liquid to another. It can be a pack of thin plates, or a bundle of tubes in a thick shell. What is true? Select all that apply.',
          kind: 'all',
          options: ['The pack of plates is small and easy to open for cleaning', 'The pack of plates can take the highest pressure', 'The bundle of tubes can take high pressure and dirty liquid', 'Solid particles easily get stuck between the plates', 'The bundle of tubes takes up the least space'],
          answers: ['The pack of plates is small and easy to open for cleaning', 'The bundle of tubes can take high pressure and dirty liquid', 'Solid particles easily get stuck between the plates'],
          why: 'You take a pack of plates apart easily, but the rubber in between cannot take high pressure and the gaps are narrow. Tubes in a shell are bigger and stronger, and dirt passes through more easily.',
        },
        {
          q: 'A heat exchanger warms milk with hot water. Each week the milk comes out a degree cooler. The flow and the temperature of the water have not changed. What do you want to know first?',
          options: ['How much a larger heat exchanger would cost', 'How many plates it has according to the drawing', 'Whether the hot water could be made even hotter', 'How it performed when it had just been cleaned'],
          answer: 'How it performed when it had just been cleaned',
          why: 'If it performs well just after cleaning and then less and less, there is probably dirt on the wall. Cleaning is then enough. Hotter water hides the problem for a while, and makes milk burn on sooner. Engineers express how well it passes heat in the U-value, and follow it over time.',
        },
      ],
      practice: [
        {
          q: 'An engineer explains how a heat exchanger that heats water with steam is doing. He uses four technical terms. What does each mean?',
          kind: 'match',
          pairs: [
            ['Heat duty', 'The heat transferred per second, in kW'],
            ['Approach', 'The smallest temperature gap between the two streams'],
            ['Fouling', 'Deposits on the wall that hold the heat back'],
            ['Condensate', 'Condensed steam'],
          ],
          why: 'The heat duty is the job; the approach shows how far the exchanger gets. If that smallest gap between hot and cold grows while nothing else changes, you look for deposits. In a steam heater, condensate that does not drain can also block part of the area.',
        },
      ],
      situation: {
        scene: 'You’re at a brewery. In summer the wort cooler can’t get the wort, the sweet liquid that becomes beer, down to 12 °C, and the brewmaster wants a bigger chiller, the refrigeration unit that makes the cold water.',
        ask: 'What do you ask?',
        model: 'What are the temperatures in and out on both sides in summer compared with winter? If the cooling medium comes in warmer, the temperature difference shrinks and the same exchanger transfers less. When was it last cleaned, and is U falling over time? Is the problem the chiller’s capacity, the exchanger’s area, or the cooling medium flow? Each has a different fix.',
        rubric: [
          'Asks for inlet and outlet temperatures on both sides, summer vs winter',
          'Checks fouling and the trend in performance',
          'Separates chiller capacity from exchanger area and flow limits',
        ],
      },
      sayIt: 'Explain to a new process operator in 60 seconds what makes a heat exchanger work better or worse.',
      terms: [
        { term: 'Plate heat exchanger', def: 'Compact exchanger of stacked corrugated plates; easy to clean, limited in pressure.' },
        { term: 'Shell and tube', def: 'Exchanger with a tube bundle in a shell; robust for high pressure and dirty streams.' },
        { term: 'Heat duty', def: 'The heat an exchanger moves per second, in kW: mass flow × specific heat × temperature change.' },
        { term: 'Counterflow', def: 'Streams moving in opposite directions; the most effective arrangement.' },
        { term: 'Approach', def: 'The smallest temperature difference between the hot and the cold stream in an exchanger.' },
        { term: 'Fouling', def: 'Deposits on the heat transfer surface that lower U and so the heat transferred.' },
      ],
    },
    {
      id: 'eng.fluids.lmtd',
      gist: 'Q = U × A × LMTD, the mean temperature difference: fouling lowers U and a tight approach shrinks it, so more area is needed.',
      title: 'LMTD, U and why exchangers fall short',
      pre: [
        {
          q: 'In a heat exchanger the difference between hot and cold is 40 °C at one end and 10 °C at the other. Engineers do not simply take the middle, 25 °C. Why not?',
          options: ['Because the middle is too low once the water starts to swirl', 'Because old steam tables happen to use a different calculation', 'Because the difference drops fast at first and then ever more slowly', 'Because the middle does not show which liquid flows where'],
          answer: 'Because the difference drops fast at first and then ever more slowly',
          why: 'Where the difference is large, much heat passes, so it shrinks fast. After that it stays small over a long stretch. The true average is therefore lower than the middle. There is a formula of its own for it: the log mean temperature difference, LMTD for short.',
        },
      ],
      parts: [
        {
          id: 'lmtd',
          title: 'The log mean',
          teach: [
            'The rating formula is Q = U × A × LMTD. The LMTD, log mean temperature difference, is the true average gap: (ΔT1 − ΔT2) / ln(ΔT1 / ΔT2), with ΔT1 and ΔT2 the gaps at the two ends.\n\nIn counterflow one end pairs hot in with cold out, the other hot out with cold in. Gaps of 30 and 10 °C give an LMTD of about 18.2 °C, not the simple average of 20.',
          ],
          why: [
            'The difference between the streams does not change linearly along the exchanger: where it is large it falls quickly, where it is small more slowly. An ordinary average counts the large difference too heavily; the logarithmic mean corrects that.',
          ],
          simpler: [
            'A hot pan on the counter cools quickly to begin with, and more and more slowly as it gets lukewarm. The temperature therefore does not fall along a straight line, and a plain average of start and end is wrong. The temperature difference in an exchanger falls back in the same way.',
          ],
          ask: ['r0'],
        },
        {
          id: 'uvalues',
          title: 'U values and the approach',
          teach: [
            'Typical U values, as rough orders of size: a plate exchanger water to water about 3,000 to 7,000 W per m² per °C; shell and tube water to water about 800 to 1,500; anything with a gas side far lower.\n\nA tight approach shrinks the LMTD, so the area must grow. When both streams carry similar heat per degree, halving the approach roughly doubles the area. That is the energy-versus-area trade-off behind ΔTmin in pinch analysis (Process engineering basics).',
          ],
          why: [
            'A tight approach means a small driving difference, and Q = U × A × LMTD must deliver the same heat with less LMTD. More area is then the only way. A gas side conducts poorly, so U stays low.',
          ],
          simpler: [
            'Think of solar panels. A sunny day gives a lot of power per panel, a grey day much less. If you want the same power on a grey day, you need many more panels. A tight approach is that grey day.',
          ],
          ask: ['r3', 'r1'],
        },
        {
          id: 'fouling',
          title: 'Fouling resistance and margin',
          teach: [
            'Fouling adds a resistance: 1 / U dirty = 1 / U clean + fouling resistance, in m² °C per W. Designers add extra area as a fouling margin, often 10 to 25%, from tables such as those of TEMA, the US association of shell and tube makers.\n\nFouling is faster at low velocity and high wall temperature; milk protein, for example, burns on hot plates.',
          ],
          why: [
            'Deposit is an extra layer in the series of resistances, and layers add up. At low speed the flow does not wash the particles away, and at high wall temperature substances such as protein bake onto the wall.',
          ],
          simpler: [
            'A kettle in an area with hard water gets a crust on the heating element. The heat has difficulty getting into the water and it takes longer and longer. That is how deposit works in an exchanger: a thin layer holds the heat back.',
          ],
          ask: ['r4'],
        },
        {
          id: 'rating',
          title: 'Rating from the plant’s own data',
          teach: [
            'Rating means checking what a given exchanger delivers: U = Q / (A × LMTD), calculated from the plant’s own flows and temperatures. Trend it daily and you see fouling grow and the effect of each clean.\n\nWhy coolers struggle in summer: warmer cooling water shrinks the LMTD, and nothing else changes. Lower flow on one side also lowers its film coefficient, so U drops too.',
          ],
          why: [
            'You know the heat duty, area and mean difference from measurements, so U is what remains in the equation. If U falls over time with the same fluids, there is an extra resistance in the wall: deposit.',
          ],
          simpler: [
            'Think of your gas meter. From the meter readings and the weather you can work out how much gas your house needs per degree of cold. If that number rises over the years, your house leaks heat, for example through gaps or wet insulation.',
          ],
          example: {
            kind: 'faded',
            text: 'A dairy’s plate cooler cools 5 kg per second of product (cp 3.9 kJ per kg per °C) from 60 to 20 °C, in counterflow with cooling water from 12 to 32 °C. The heat duty is 780 kW and the area 12 m². Just after cleaning, U was 5,000 W per m² per °C. The end gaps are 28 and 8 °C: an LMTD of about 16 °C. The current data give a U of about 4,070 W per m² per °C.',
            ask: 'What does this say about the cooler, and what do you do?',
            reveal: 'U is about 19% below the clean 5,000: a fouling resistance of about 0.000046 m² °C per W explains it. Put U in a trend: if it keeps falling, plan the clean around production rather than when the product goes out of spec.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'traps',
          title: 'Traps in the data',
          teach: [
            'Experts know the traps. Temperature sensors are often off by 0.5 °C; with a 2 °C approach that alone swings the calculated U by a quarter. Multi-pass and crossflow designs need a correction factor below 1 on the LMTD.\n\nWhen outlet temperatures are unknown, engineers use the effectiveness method instead. A sharp question: “Show me U over the last six months, from the plant’s own temperatures.”',
          ],
          why: [
            'U comes from dividing by a small temperature difference, so a small error becomes a big error in the answer. In cross-flow the streams do not run purely against each other, so a correction factor scales the LMTD down.',
          ],
          simpler: [
            'Think of weighing a cat by weighing yourself with and without the cat on the scale. If the scale is off by only a little, the weight of the cat suddenly does not add up, because you subtract large numbers from each other. A tight approach works the same way.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “U is down a fifth since the last clean, and it’s the same plate pack. Don’t buy a chiller, plan a CIP.”',
      recall: [
        {
          q: 'In a heat exchanger the difference between hot and cold is 40 °C at the start and 10 °C at the end. It drops fast at first and then stays small for a long stretch. How large is the difference on average over the whole length?',
          options: ['More than 25 °C, because the large difference counts most', 'Less than 25 °C, because over the longest stretch it is small', 'Equal to 25 °C, because that lies midway between 40 and 10 °C', 'Equal to 10 °C, because the smallest difference sets the heat'],
          answer: 'Less than 25 °C, because over the longest stretch it is small',
          why: 'The true average here is about 21.6 °C. If you calculate with 25 °C, you think more heat passes than really does, and you buy an exchanger that is too small. Engineers call this average the LMTD. If the differences at both ends are equal, the ordinary average is right.',
        },
        {
          q: 'A cooler always has to remove the same amount of heat. In which cases does it need more plate area for that? Select all that apply.',
          kind: 'all',
          options: ['The cooling water enters colder than before', 'The plates are cleaned more often and stay cleaner', 'There are deposits on the plates, which hold heat back', 'The designer no longer adds a reserve for dirt', 'The product must get almost as cold as the cooling water'],
          answers: ['There are deposits on the plates, which hold heat back', 'The product must get almost as cold as the cooling water'],
          why: 'Area makes up for what is missing elsewhere. Deposits let less heat through per m². And when product and water are almost equally cold, little difference drives the heat across. Colder water and clean plates help. Without a reserve the cooler gets smaller, but it soon falls short once it fouls.',
        },
        {
          q: 'The U of a heat exchanger says how well it passes heat on. Plant data show U sliding from 4,000 to 3,000 over three months, at the same flows. What is the best response?',
          options: ['Replace the sensors, because U is a fixed value of the exchanger', 'Raise the product flow to scour the plates clean', 'Order a larger exchanger straight away', 'Treat it as fouling and plan the clean on the trend'],
          answer: 'Treat it as fouling and plan the clean on the trend',
          why: 'A steady fall in U at constant flows is the signature of fouling; the trend lets you clean before it hurts production.',
        },
        {
          q: 'Cooling water of 10 °C cools product. One cooler must bring the product to 18 °C, another to 12 °C, so almost as cold as the water. Why does the second need far more area?',
          options: ['On the last stretch the difference is small, so heat passes slowly', 'Such low temperatures call for thick plates of stainless steel', 'The cooling water must then flow past the plates four times as fast', 'The plates let less heat through as the product gets colder'],
          answer: 'On the last stretch the difference is small, so heat passes slowly',
          why: 'Heat passes faster when the difference is larger. At 18 °C there is still 8 °C of difference at the end, at 12 °C only 2 °C. So those last degrees cost the most area. That smallest difference is called the approach. So always ask whether those last degrees are really needed.',
        },
        {
          q: 'A quotation for a heat exchanger contains four technical terms. What does each mean?',
          kind: 'match',
          pairs: [
            ['U', 'How easily heat passes through the wall'],
            ['LMTD', 'The average difference between the hot and the cold stream'],
            ['Fouling resistance', 'How much extra the deposits on the wall hold heat back'],
            ['TEMA', 'A US association with tables for designers'],
          ],
          why: 'With U and LMTD the supplier works out how much area a clean exchanger needs. Then he adds a reserve for dirt: that is the fouling resistance, often from the TEMA tables. So ask which value he took: with too little reserve you clean more often, with too much you buy too large.',
        },
        {
          q: 'Every day a team uses four temperature sensors to work out how well a cooler is doing. Product and cooling water differ by only 2 °C at the end. The result jumps up and down from day to day. What is the best explanation?',
          options: ['The plates are much dirtier on one day than on another', 'The formula does not hold for coolers with such a small difference', 'A sensor that is 0.5 °C off weighs heavily on so small a difference', 'By nature the cooler works better on one day than on another'],
          answer: 'A sensor that is 0.5 °C off weighs heavily on so small a difference',
          why: 'Half a degree on a difference of 2 °C is already a quarter; on 20 °C you would not notice. Dirt builds up slowly, over weeks, and does not jump back and forth. So calibrate the sensors first and look at the line over weeks before you have anyone clean it.',
        },
      ],
      practice: [
        {
          q: 'You want to know whether a heat exchanger is getting worse over time. Put the steps in order.',
          kind: 'order',
          items: ['Measure the flows and temperatures on both sides', 'From those measurements, work out how much heat is passed on', 'For that heat, find the average temperature difference, from the same measurements', 'Divide the heat by the area and that difference, and track the result every week'],
          why: 'Without measurements you have nothing to calculate with. For the last division you need both the heat and the average difference, so those come first. The result is the U-value: heat per m² per degree of difference. If it drops week after week, the exchanger is fouling.',
        },
      ],
      situation: {
        scene: 'You’re at a food plant. The pasteuriser’s cooling section misses its outlet temperature every afternoon in summer. The engineering manager wants to add plates for €40,000.',
        ask: 'What do you ask before the plates are ordered?',
        model: 'Can we calculate U from the plant’s own data, morning against afternoon, and since the last clean? Is it U that drops, which points to fouling, or only the LMTD, because the ice water comes in warmer in the afternoon? How accurate are the temperature sensors? If the chiller can’t hold its supply temperature, more plates won’t fix it.',
        rubric: [
          'Asks to calculate U from plant data over time',
          'Separates a falling U from a shrinking LMTD',
          'Checks sensor accuracy and the cooling supply before adding area',
        ],
      },
      sayIt: 'Explain to an engineering manager in 60 seconds what LMTD is and how a U trend shows fouling.',
      terms: [
        { term: 'LMTD', def: 'Log mean temperature difference: (ΔT1 − ΔT2) / ln(ΔT1 / ΔT2), the true average gap in an exchanger.' },
        { term: 'Fouling resistance', def: 'The extra heat resistance of a deposit layer: 1 / U dirty = 1 / U clean + fouling resistance.' },
        { term: 'Fouling margin', def: 'Extra area added at design so an exchanger still meets duty when fouled, often 10 to 25%.' },
        { term: 'Rating', def: 'Checking what a given exchanger delivers, or what U it achieves, from real flows and temperatures.' },
      ],
    },
    {
      id: 'eng.fluids.recovery',
      gist: 'Regeneration recovers heat but costs plates and pressure drop; clean at the interval where energy loss plus cleaning cost per production hour is lowest.',
      title: 'Heat recovery and cleaning economics',
      pre: [
        {
          q: 'Regeneration is recovering heat from milk that has already been pasteurised. A milk pasteuriser now reaches 85%. The supplier offers extra plates to reach 93%. What does that mainly buy?',
          options: ['Less heating and cooling, but the pump has to push harder', 'A shorter cleaning time between production runs', 'A higher pasteurisation temperature for the same milk', 'Less product held in the plant that is lost when it is cleaned'],
          answer: 'Less heating and cooling, but the pump has to push harder',
          why: 'The cold milk reaches the heater already warmer, and the warm milk reaches the cooler already colder, so those two have less to do. There is a price: extra plates cost money, slow the milk and hold more product. So check whether the saving is worth it.',
        },
      ],
      parts: [
        {
          id: 'regen',
          title: 'Regeneration in the pasteuriser',
          teach: [
            'A pasteuriser recovers heat in its regeneration section: hot pasteurised milk preheats the cold raw milk. Regeneration efficiency = temperature gained in regeneration / total rise from raw to pasteurisation temperature.\n\nThe Tetra Pak Dairy Processing Handbook uses 90 to 94% in its design example for a milk pasteuriser. Each extra point saves twice: less heating at the hot end and less cooling at the cold end.',
          ],
          why: [
            'The hot milk has to be cooled anyway, and the cold milk has to be heated. If you let them help each other through a wall, one side supplies the heat the other needs, without an external source.',
          ],
          simpler: [
            'Think of the ventilation system of a school with heat recovery. The warm air going out warms the cold fresh air coming in, in a small unit, without them mixing. You have to heat much less as a result.',
          ],
          ask: ['r1'],
        },
        {
          id: 'cost',
          title: 'What extra plates cost',
          teach: [
            'More regeneration is not free. More plates mean more area, more pressure drop, so a stronger booster pump, and more product held up inside.\n\nA leak in a plate must not contaminate the product: the pasteurised side must stay at the higher pressure, so a pinhole leaks the safe way. Plate packs are pressure-tested regularly for that reason.',
          ],
          why: [
            'More plates means more wall to force the milk along, so the pump has to work harder. A leak flows from high to low pressure, so with the clean side at higher pressure the product stays clean.',
          ],
          simpler: [
            'A face mask with an extra layer catches more, but breathing gets harder, because the air has to pass through more fabric. An exchanger with extra plates works like that: you recover more heat, but the pump has to push harder to get the milk through.',
          ],
          ask: ['r4'],
        },
        {
          id: 'cleaning',
          title: 'The cheapest cleaning interval',
          teach: [
            'Fouling makes cleaning a cost balance. Between cleans U falls, so steam and ice water use rise, or throughput drops; a clean costs downtime, water and chemicals.\n\nThe cleaning interval that costs least is where the average cost per production hour, energy loss plus cleaning, is lowest. Plants that clean “every Friday” rarely know where that point is.',
          ],
          why: [
            'Every day the losses grow, but a cleaning costs a fixed amount. Averaged per day, waiting wins at first because the fixed cost spreads; later the growing loss wins. The minimum lies where they balance.',
          ],
          simpler: [
            'Think of going to the hairdresser. If you go far too often, it costs a lot of time and money. If you never go, your hair gets worse and worse and you cannot see anything. Somewhere in the middle you have the lowest cost for looking neat. Cleaning works the same way.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'sources',
          title: 'Other sources of waste heat',
          teach: [
            'Beyond one machine: match hot streams that need cooling with cold streams that need heating, as pinch analysis does in Process engineering basics. In batch plants the timing rarely fits, so thermal storage, such as a hot water buffer tank, bridges the gap.\n\nOther sources: boiler flue gas through an economiser, a heat exchanger that preheats the boiler feed water, typically saving a few percent of fuel; compressor heat (module Motors, drives and fluid power); heat pumps for low-temperature heat.',
          ],
          why: [
            'Heat only goes from warm to cold, so a warm stream can only heat what is colder. If supply and demand do not coincide, an insulated tank keeps the heat. A heat pump pumps heat against that direction, with electricity.',
          ],
          simpler: [
            'Think of the hot shower water flowing to the sewer. An exchanger in the drain gives its heat to the cold water going to the shower. If no shower is running at the same time, you store the heat in a boiler. That way you use heat that would otherwise wash away.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'loops',
          title: 'Complexity of recovery loops',
          teach: [
            'Experts argue about complexity: every recovery loop adds pumps, controls and a dependency between two process steps. When one stops, the other must still run on steam or cooling water.\n\nTypical failure: a recovery exchanger that fouled years ago, now bypassed, while everyone thinks it works. A sharp question: “Which recovery exchangers are actually in service, and what temperature do they reach today?”',
          ],
          why: [
            'A recovery loop connects two processes that then depend on each other. If the source drops out, the user misses its heat. A clogged exchanger goes unnoticed, because the bypass simply lets the flow through and the process keeps running.',
          ],
          simpler: [
            'Think of a carpool group. Driving together saves petrol, but as soon as the driver is ill, all the others have to get to work another way. And if the car has quietly broken down and everyone takes the bus anyway, nobody notices that the carpool no longer works.',
          ],
          example: {
            kind: 'faded',
            text: 'A dairy pasteurises 5.7 kg per second of milk (cp 3.9 kJ per kg per °C) from 4 °C raw to 74 °C, 4,000 hours a year. Regeneration is 85%; the supplier offers 93%. Heat costs about €0.05 per kWh; cooling comes from ice water made by a chiller with a COP of 3 (3 kWh of cold per kWh of electricity) at €0.15 per kWh. At 85% the heater has to supply about 233 kW, at 93% about 109 kW: about 124 kW less, and the cooler saves the same.',
            ask: 'What is the extra regeneration worth a year, and what do you set against it?',
            reveal: 'That is about €25,000 a year in heat and another €25,000 in cooling: about €50,000 a year in all, before the cost of extra plates and pumping energy.\n\nSet the extra pressure drop, the product held up inside and the cleaning frequency against it before you order 93%.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Every point of regeneration pays twice: once at the heater, once at the chiller.”',
      recall: [
        {
          q: 'A plant wants to use waste heat instead of throwing it away. The plan lists four measures. What happens in each measure?',
          kind: 'match',
          pairs: [
            ['Regeneration', 'Hot pasteurised milk preheats the cold raw milk'],
            ['Economiser', 'Flue gas preheats the boiler feed water'],
            ['Thermal storage', 'A buffer tank keeps hot water until it is needed'],
            ['Heat pump', 'A machine uses electricity to lift lukewarm heat to a higher temperature'],
          ],
          why: 'Which one you choose depends on what is wrong with the heat. If the temperature is right and there is demand at the same time, you pass it on directly, as with milk or flue gas. If it comes at the wrong moment, you store it. If it is too lukewarm, a heat pump raises it, using electricity.',
        },
        {
          q: 'A pasteuriser recovers 90% of the heat from the outgoing milk (regeneration). Raw milk comes in at 5 °C and has to reach 75 °C. Which part of that rise does the heater still supply?',
          options: ['The first 10% of the rise, from 5 to 12 °C', 'The last 10% of the rise, from 68 to 75 °C', '90% of the rise, from 5 to 68 °C', 'The full rise from 5 to 75 °C: regeneration does not change the heater load'],
          answer: 'The last 10% of the rise, from 68 to 75 °C',
          why: '90% regeneration covers 90% of the 70 °C rise, from 5 to 68 °C. The heater only supplies the last 10%, from 68 to 75 °C.',
        },
        {
          q: 'A plant manager wants to clean the pasteuriser’s heater as rarely as possible to save production time. Why is that not the cheapest?',
          options: ['Fouling slows the throughput, but costs no extra energy', 'The plates wear out faster when they are cleaned often', 'Food law sets a fixed number of cleans per week for a heater', 'A dirty heater takes ever more steam and sometimes slows the line'],
          answer: 'A dirty heater takes ever more steam and sometimes slows the line',
          why: 'Dirt on the wall holds heat back. So the heater needs more and more steam, and sometimes the milk has to run slower. It does not show as downtime, but you pay daily. With very little cleaning it costs more than the cleans you save; with a great deal of cleaning it is the other way round.',
        },
        {
          q: 'In a plant the hot waste water is released in the afternoon, and the process needs warm water in the morning. Those times are fixed, and the waste water is hot enough. What do you need to use the heat?',
          options: ['A heat exchanger with a larger surface', 'A heat pump that raises the temperature', 'A buffer tank that is well insulated', 'A control that keeps both flows equal'],
          answer: 'A buffer tank that is well insulated',
          why: 'The heat is there, just at the wrong moment. An insulated tank keeps it until the next morning. A larger heat exchanger helps if both flows run at the same time, and a heat pump if the heat is not hot enough. Here time is the one problem.',
        },
        {
          q: 'A dairy warms cold raw milk with the heat of pasteurised milk, in a plate exchanger. It wants to add plates to save energy. What must it count on? Select all that apply.',
          kind: 'all',
          options: ['The milk loses more pressure between the plates', 'There will be less milk in the plant', 'A stronger pump may be needed', 'It saves on heating and on cooling too', 'With enough plates it recovers more than 100% of the heat', 'The pasteurised side must stay at the higher pressure'],
          answers: ['The milk loses more pressure between the plates', 'A stronger pump may be needed', 'It saves on heating and on cooling too', 'The pasteurised side must stay at the higher pressure'],
          why: 'Extra plates save on two sides, but cost pressure, and more milk stands in the plant. Recovering more than 100% is impossible. If the pressure on the pasteurised side is too low, raw milk leaks in through a pinhole. That is dangerous for whoever drinks the milk.',
        },
        {
          q: 'A plant recovers waste heat with heat exchangers in four places. Yet its gas use stays high. You walk round to see why. What is the best first question?',
          options: ['How many plates does an exchanger have, according to the drawing?', 'Can more exchangers be added, so that more heat comes back?', 'Which place, on paper, recovers the smallest share of the heat in its stream?', 'Which exchangers are really switched on, and what temperature do they reach now?'],
          answer: 'Which exchangers are really switched on, and what temperature do they reach now?',
          why: 'An exchanger that clogged up years ago is sometimes skipped with a bypass. Everyone thinks it works, but no heat passes through it any more. You see that in today’s temperatures, not on the drawing. Find that out before you buy another one.',
        },
      ],
      practice: [
        {
          q: 'A heat exchanger slowly fouls. Cleaning costs money, but so does waiting too long. Put the steps in order to find how often cleaning is cheapest.',
          kind: 'order',
          items: ['Measure how much more steam and ice water it uses as it gets dirtier', 'Work out what that extra use costs with short and with long runs', 'Add the cost of a clean to that, such as downtime and chemicals', 'Choose the time between cleans at which everything together costs least per running hour'],
          why: 'Without measuring, the extra use is a guess. If you looked only at that, you would clean every day; that is why you add the cost of a clean before you choose. The best moment lies in between. If food safety calls for earlier cleaning, that comes first.',
        },
      ],
      situation: {
        scene: 'You’re at a cheese plant. A heat recovery exchanger between whey and incoming milk was installed six years ago. The energy report still counts its saving, but steam use per tonne has crept back up.',
        ask: 'What do you ask?',
        model: 'Is that exchanger actually in service, or bypassed? What temperatures does it reach today compared with commissioning, and what is its U trend? How often is it cleaned, and who owns it? Do the whey and the milk still run at the same times since the schedule changed? The saving in the report may be on paper only.',
        rubric: [
          'Checks whether the recovery exchanger is really in service',
          'Compares today’s temperatures and U with commissioning',
          'Asks about cleaning, ownership and whether the streams still coincide',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why regeneration pays twice and how to choose a cleaning interval.',
      terms: [
        { term: 'Regeneration section', def: 'The part of a pasteuriser where hot outgoing product preheats cold incoming product.' },
        { term: 'Regeneration efficiency', def: 'Temperature gained in regeneration divided by the total rise from raw to pasteurisation temperature.' },
        { term: 'Cleaning interval', def: 'Time between cleans; the cheapest one balances growing fouling losses against the cost of each clean.' },
        { term: 'Thermal storage', def: 'A store of heat, such as a hot water tank, that bridges the time between a hot and a cold stream.' },
        { term: 'Economiser', def: 'A heat exchanger that preheats boiler feed water with the flue gas, saving fuel.' },
      ],
    },
    // Topic: Steam and utilities
    {
      id: 'eng.fluids.steam',
      gist: 'Steam gives up most of its heat as it condenses; a steam trap passes condensate and holds back steam, and fails silently.',
      title: 'Steam and condensate',
      pre: [
        {
          q: 'A factory can heat its vessels with hot water or with steam from a boiler. Many factories choose steam. What is the big advantage?',
          options: ['Steam is free once the boiler has been paid for', 'Steam is heavier than water and so carries more heat along', 'Steam does not need pipes, water does', 'Steam turning back into water gives off much heat at once'],
          answer: 'Steam turning back into water gives off much heat at once',
          why: 'On top of that, the temperature stays the same. Hot water can only give heat by cooling down itself. It gets ever cooler along the way, and you have to pump round far more of it.',
        },
      ],
      parts: [
        {
          id: 'latent',
          title: 'Steam and latent heat',
          teach: [
            'Plants mostly use saturated steam: steam at the boiling point that belongs to its pressure. It carries its heat mainly as latent heat, the heat released when it turns back into water. Condensing 1 kg at about 7 bar(g) releases around 2,050 kJ, at a fixed temperature of about 170 °C.\n\nThat makes steam compact to distribute and easy to control: the steam pressure sets the heating temperature. Raise the pressure and the temperature rises with it.',
          ],
          why: [
            'Turning water into steam takes a lot of energy to pull the molecules apart, and that energy is released again on condensing. At a fixed pressure that happens at a fixed temperature, so the pressure sets the heating temperature.',
          ],
          simpler: [
            'Think of a whistling kettle. The steam coming out of the spout burns your hand much worse than hot air of the same temperature, because it gives off an enormous amount of heat when it condenses on your skin. That is why steam is such a good heater.',
          ],
          ask: ['r3'],
        },
        {
          id: 'trap',
          title: 'The steam trap',
          teach: [
            'After condensing, the water, called condensate, must leave the heat exchanger, or it floods the surface and heating drops. A steam trap does that: an automatic valve that lets condensate out and keeps steam in.\n\nA trap stuck open blows live steam, fresh steam straight from the supply, into the condensate line. A trap stuck closed waterlogs the exchanger and can cause water hammer: steam slams slugs of water through the pipes, with bangs that break pipes and gaskets.',
          ],
          why: [
            'A steam trap works on the difference between water and steam: a float, bimetal or disc reacts to density or temperature. It lets water through, and the lighter, hotter steam closes it.',
          ],
          simpler: [
            'Think of the float switch of a cellar pump. When the water rises, the float lifts and the pump starts; when the water is gone, the float sinks and the pump stops. A steam trap works like this: water lifts the float and opens the drain, steam lets the float sink and closes the drain.',
          ],
          ask: ['r1'],
        },
        {
          id: 'fail',
          title: 'Steam traps fail quietly',
          teach: [
            'Traps fail quietly. In systems without a test programme, 15 to 30% of the traps can be failed: the US DOE gives that range for systems not maintained for three to five years. Good plants test every trap regularly by listening with an ultrasound tester or measuring the temperature on both sides.\n\nCondensate is hot, clean water: returning it to the boiler saves fuel, water and treatment chemicals. It still holds a good part of the heat the boiler put into the steam.',
          ],
          why: [
            'A trap that stays open lets steam escape, often without noise or a visible leak, and a trap that closes only lets the process weaken. Nothing sounds an alarm. Only testing shows which trap is broken.',
          ],
          simpler: [
            'Think of a smoke detector with a flat battery. It does not beep, no light is on, and nobody notices anything until there is a fire. A faulty steam trap works like that: quietly broken. Only whoever tests it knows whether it still works.',
          ],
          ask: ['r2'],
        },
        {
          id: 'flash',
          title: 'Flash steam and real leaks',
          teach: [
            'Not every plume means a leak. When hot condensate drops to a lower pressure, part of it boils off as flash steam: from 7 bar(g) to the open air, about 13% of the condensate. A vent (an open pipe to the air) on a condensate tank often shows some.\n\nExperts tell them apart by the look: live steam from a failed trap is clear for a few centimetres from the outlet; flash steam is white from the start, lazy and wet.',
          ],
          why: [
            'Condensate under high pressure is hotter than the boiling point at low pressure. When the pressure drops, the water has too much energy and part of it boils away, while the rest cools down to the new boiling point.',
          ],
          simpler: [
            'Think of a pressure cooker that you open while the contents are still hot. The pressure falls away, and the hot contents boil up a little immediately: the vapour comes out as a cloud without you adding any heat.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'numbers',
          title: 'The numbers to ask for',
          teach: [
            'Steam leaks and uninsulated pipes and valves are visible money. The numbers to ask for: boiler efficiency, the share of condensate returned, and steam use per tonne of product.\n\nFouling in steam-heated exchangers, such as scale (hard mineral deposits) or burnt-on product, lowers heat transfer like in any exchanger. A sharp question: “When was every trap last tested, and what share failed?”',
          ],
          why: [
            'Each number shows a different link in the chain: boiler efficiency the generation, the return the reuse, steam per tonne the end use. A deviation points to where to look, even without knowing what is wrong.',
          ],
          simpler: [
            'Think of a doctor who looks at a few figures: blood pressure, weight and blood values. Each figure says something different and together they point to where it chafes. That is how you look at a steam system: efficiency, return and consumption per tonne.',
          ],
          example: {
            kind: 'worked',
            text: 'A trap survey at a food plant finds 30 of 200 traps failed open. One failed-open trap is estimated to lose 15 kg of steam per hour: about 120 tonnes of steam a year at 8,000 hours.\n\nAt an assumed €40 per tonne of steam (it depends on the gas price), that is €4,800 a year per trap, and €144,000 for all 30, if each loses that much. A new trap costs a few hundred euros. Even if the real average loss is half the estimate, the repair pays back within a few months.\n\nReplace traps only with the line isolated, depressurised and cooled down. Then set up a regular trap test so it doesn’t creep back.',
          },
          ask: ['r0', 'r5'],
        },
      ],
      said: 'What engineers say: “Before we talk about a new boiler, let’s survey the traps. Every failed-open trap is a small leak you pay for all year.”',
      recall: [
        {
          q: 'A heater gets a heat duty twice as large from condensing steam, at the same steam pressure. Roughly what happens to its steam use in kg per hour?',
          options: ['It stays the same, because the steam pressure sets the use', 'The steam use becomes about four times larger, because heat scales with the square', 'The steam use roughly halves, because a bigger load uses steam more efficiently', 'It roughly doubles, because each kg of steam gives up the same heat'],
          answer: 'It roughly doubles, because each kg of steam gives up the same heat',
          why: 'At a fixed pressure each kg of steam gives up the same heat as it condenses, so steam use follows the duty: twice the duty, twice the kg of steam per hour.',
        },
        {
          q: 'Steam heats a heat exchanger and turns back into water as it does. A steam trap lets that water drain and keeps the steam in. Now the trap is stuck closed. What happens?',
          options: ['Live steam blows through the trap straight to the drain', 'The exchanger fills with water and heats ever more poorly', 'The exchanger heats better, because no steam escapes', 'Not much, because an exchanger also works without a trap'],
          answer: 'The exchanger fills with water and heats ever more poorly',
          why: 'The water covers more and more of the wall where steam should condense, so less heat passes. Steam can also drag the water along and slam it through the pipe: water hammer. Live steam blowing through belongs to a trap that is stuck open instead.',
        },
        {
          q: 'A plant heats with steam from a boiler. The steam gives off its heat and turns back into water: condensate. Why does that water go back to the boiler?',
          hint: 'Think about what the boiler would otherwise have to take in: what was already done to this water, and what does it carry?',
          options: ['The law requires plants to reuse that water themselves', 'It is still hot and clean: that saves fuel and chemicals', 'It has become dirty, and boiling in the boiler cleans it again', 'It raises the pressure in the boiler, so more steam comes out'],
          answer: 'It is still hot and clean: that saves fuel and chemicals',
          why: 'That water is still almost as hot as boiling, so the boiler has less heating to do than with cold mains water. It has also been treated already: there is hardly any limescale in it. So whatever you throw away, you pay for again. The pressure in the boiler does not change because of it.',
        },
        {
          q: 'Steam heats a kettle of soup and turns back into water as it does. The steam pressure goes from 3 to 6 bar above the outside air. What happens to the temperature at which the steam heats?',
          options: ['It rises, because the boiling point is higher under pressure', 'It falls, because denser steam carries less heat per kilo', 'It stays the same, because steam simply is 100 °C', 'It depends on the type of steam trap that is fitted'],
          answer: 'It rises, because the boiling point is higher under pressure',
          why: 'Under higher pressure water boils only at a higher temperature, as in a pressure cooker. Steam then also turns back into water at that higher temperature: about 144 °C at 3 bar and 165 °C at 6 bar above the outside air. The familiar 100 °C holds only without extra pressure.',
        },
        {
          q: 'At a tank with condensate, the hot water that forms from steam, a white, wet plume comes out of an open pipe. A colleague says: “A steam trap must have failed.” What is true? Select all that apply.',
          kind: 'all',
          options: ['The plume proves that a steam trap is stuck open', 'Part of the hot water boils, because the pressure is lower here', 'Live steam from a leak would look just the same', 'You get such a plume once the steam is above 20 bar', 'At this tank such a plume is normal; it need not be a leak'],
          answers: ['Part of the hot water boils, because the pressure is lower here', 'At this tank such a plume is normal; it need not be a leak'],
          why: 'This is called flash steam. In the pipe, hot condensate is under pressure. In the open tank that pressure is gone and part of it boils off. Live steam from a failed trap is clear for the first few centimetres; flash steam is white at once, lazy and wet. Keep your hand away: both are dangerously hot.',
        },
        {
          q: 'Steam pipes contain steam traps: valves that let water through and hold steam back. Some are broken and leak costly steam. You tackle that. Put the steps in order.',
          kind: 'order',
          items: ['Test each trap, with sound or by measuring the temperature on both sides', 'Estimate for the broken traps how much steam they let through per hour', 'Turn that steam into euros a year and ask for money for the repair', 'Replace them, with the line isolated, without pressure and cooled down', 'Have the traps tested again every year after that'],
          why: 'First you must know which traps leak and how much steam that costs. With an amount in euros you get the repair arranged. The line holds hot steam under pressure, so you work on it only once it is isolated, depressurised and cooled down. Without a regular test, new ones fail again unnoticed.',
        },
      ],
      practice: [
        {
          q: 'A mechanic explains what happens in a steam pipe when steam cools down. He uses four technical terms. What does each mean?',
          kind: 'match',
          pairs: [
            ['Steam trap', 'Automatic valve that lets condensate out and keeps steam in'],
            ['Latent heat', 'The heat released when steam turns back into water'],
            ['Flash steam', 'Steam formed when hot condensate drops to a lower pressure'],
            ['Water hammer', 'Steam slamming slugs of water through the pipes with a bang'],
          ],
          why: 'Steam gives off its heat by turning back into water. That water has to go, and the steam trap takes care of that. If it stays, steam can drag it along as a slug: dangerous water hammer. Flash steam is not a fault: part of the hot water simply boils again when the pressure drops.',
        },
      ],
      situation: {
        scene: 'You’re at a food plant. The gas bill rose sharply and the plant manager wants to replace the 20-year-old boiler with a high-efficiency one.',
        ask: 'What do you ask before the boiler decision?',
        model: 'How much steam do we use per tonne of product, and how has that moved? What share of condensate comes back to the boiler? When were the steam traps last surveyed, and how many failed? Are there leaks and uninsulated valves? And what is the measured efficiency of the current boiler? A new boiler only fixes the last of these.',
        rubric: [
          'Asks for steam use per tonne of product and its trend',
          'Raises traps, leaks, insulation and condensate return',
          'Asks for the measured boiler efficiency before replacing it',
        ],
      },
      sayIt: 'Explain to a finance manager in 60 seconds what a steam trap does and why failed traps cost money.',
      terms: [
        { term: 'Saturated steam', def: 'Steam at its boiling point; its pressure fixes its temperature.' },
        { term: 'Condensate', def: 'The hot water left after steam has given up its latent heat.' },
        { term: 'Steam trap', def: 'An automatic valve that lets condensate out of steam equipment and keeps steam in.' },
        { term: 'Water hammer', def: 'Violent pressure shocks in a pipe, for example when condensate is slammed through steam pipes or a liquid stops suddenly.' },
        { term: 'Flash steam', def: 'Steam that forms when hot condensate drops to a lower pressure; normal, not a leak.' },
      ],
    },
    {
      id: 'eng.fluids.cooling',
      gist: 'A cooling tower cools by evaporation towards the wet-bulb temperature; blowdown is evaporation / (cycles of concentration − 1).',
      title: 'Cooling water, cooling towers and chillers',
      pre: [
        {
          q: 'A white plume comes out of a factory’s cooling tower. Warm water falls from top to bottom through a stream of air. How does the water lose most of its heat there?',
          hint: 'The air in the tower takes up only a little heat by getting warmer. What else can it take up?',
          options: ['By evaporating a small part of the water into the air', 'By running the water through finned tubes with air blown over them', 'By a chiller in the tower that cools with electricity', 'By cold outside air that cools the water without any water evaporating'],
          answer: 'By evaporating a small part of the water into the air',
          why: 'It is the same as with sweat: when water evaporates, it takes heat with it. In the tower the warm water falls through a stream of air. A small part evaporates, which cools the rest. That is why you have to keep topping up water, and why such a tower can make colder water than a dry cooler.',
        },
      ],
      parts: [
        {
          id: 'ways',
          title: 'Four ways to cool',
          teach: [
            'Plants cool in four ways. Once-through cooling uses tap or ground water once and drains it: simple and wasteful. An open cooling tower cools by evaporation. A dry cooler blows air over finned coils and can never get below the air temperature. A chiller, a refrigeration machine, makes water colder than the outside air, at the cost of electricity.\n\nEach is a utility: a service the process needs but does not sell.',
          ],
          why: [
            'The lower the temperature you want, the more you have to do. Air cools only to the air temperature, evaporation goes below that to the wet-bulb temperature, and only a machine with electricity pumps heat from cold to warm.',
          ],
          simpler: [
            'Think of hot soup that you want to let cool. If you leave it standing, it cools to room temperature. If you blow on it, it goes faster because a little evaporates. If you want it colder than the room, it has to go in the fridge, and that needs electricity.',
          ],
          ask: ['r4'],
        },
        {
          id: 'evaporation',
          title: 'Evaporation and wet bulb',
          teach: [
            'Evaporating 1 kg of water takes about 2,400 kJ. So a cooling tower loses roughly 1% of its circulating water for every 6 °C of cooling. The range is the drop from warm water in to cold water out.\n\nA tower can only cool towards the wet-bulb temperature: the lowest temperature evaporation can reach in the outside air. The gap between cold water out and wet bulb is the tower’s approach, as with heat exchangers, often a few degrees.',
          ],
          why: [
            'The fastest molecules escape when liquid evaporates and take a lot of energy with them, so the rest cools. Evaporation stops when the air is saturated, so the wet-bulb temperature, which includes humidity, is the lower limit.',
          ],
          simpler: [
            'Think of sweating on a warm day. The moisture that evaporates from your skin takes heat with it and cools you. On a dry day that works well, on a muggy day with damp air little evaporates and you stay sticky and warm. A cooling tower works like that.',
          ],
          ask: ['r0', 'r2'],
        },
        {
          id: 'blowdown',
          title: 'Cycles and blowdown',
          teach: [
            'Evaporation leaves the salts behind. Cycles of concentration tell how many times more concentrated the tower water is than the make-up water, measured by conductivity. To hold the salts at a limit, part of the water is drained: the blowdown.\n\nBlowdown = evaporation / (cycles − 1). The US Federal Energy Management Program notes many systems run at 2 to 4 cycles, while 6 or more may be possible with good water treatment.',
          ],
          why: [
            'Evaporated water takes no salts with it, so they stay in the circuit. Add fresh water and the concentration climbs until you bleed some off. The higher the concentration, the less bleeding is needed for the same salt limit.',
          ],
          simpler: [
            'Think of a lake without an outlet, like the Dead Sea. Rivers bring in salt, the sun evaporates only the water, and the salt stays behind. The lake gets saltier and saltier. To prevent that, water has to go out and fresh water in.',
          ],
          example: {
            kind: 'worked',
            text: 'A food plant’s cooling tower circulates 200 m³ per hour and cools it from 35 to 29 °C, a 6 °C range. That takes an evaporation of about 2.1 m³ per hour.\n\nAt 3 cycles the blowdown is about 1.05 m³ per hour and the make-up 3.15 m³ per hour. At 5 cycles the blowdown falls to about 0.53 and the make-up to 2.63 m³ per hour.\n\nThe saving, about 0.53 m³ per hour over 6,000 hours, is roughly 3,150 m³ a year: at an assumed €2 per m³ for water plus discharge, about €6,300, if the water treatment can handle 5 cycles.',
          },
          ask: ['r1'],
        },
        {
          id: 'chiller',
          title: 'Chillers and Legionella',
          teach: [
            'A chiller’s COP, coefficient of performance, is cold delivered per unit of electricity, often around 3 to 6 for water-cooled machines. Every degree warmer chilled water typically saves a few percent.\n\nIn the Netherlands a wet cooling tower also needs a Legionella risk analysis, a management plan and a logbook, under the Dutch decree on environmental activities (Bal). Legionella bacteria grow in warm water and spread in the spray.',
          ],
          why: [
            'A chiller pumps heat from cold to warm and needs less energy the smaller that temperature difference is. So warmer chilled water is more efficient. Legionella thrives in warm, still water, and spray carries it into the air.',
          ],
          simpler: [
            'Think of pumping water up to a roof terrace. The higher the terrace, the more force it costs. A chiller pumps heat up in temperature. The less far it has to lift that heat, the more efficiently it works.',
          ],
          ask: ['r5'],
        },
        {
          id: 'waste',
          title: 'Waste in cooling water',
          teach: [
            'Typical waste a Lean eye spots: tap water cooling a vacuum pump once and then going to the drain; chilled water at 7 °C used where 28 °C tower water would do; chillers running in winter when outside air could cool for free; tower fans at full speed all year.\n\nExperts argue about cycles: more saves water, but scale and corrosion need better treatment. A sharp question: “What temperature does this user really need, and where does its cold come from?”',
          ],
          why: [
            'Cold costs energy, and the colder the more. If you use chilled water for something warm water also does, you pay a machine for a temperature nobody needs. Cold outside air can do that job in winter without a compressor.',
          ],
          simpler: [
            'Think of an office where the heating and the air conditioning simply keep running at night, while the building is empty. Nobody wanted it that way; it was set up like that and nobody asked why. Waste of cooling water is often such a habit.',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “That vacuum pump runs on tap water straight to the drain. Put it on the tower loop and stop paying twice.”',
      recall: [
        {
          q: 'A cooling tower cools its circulating water by 12 °C instead of 6 °C, at the same flow. What happens to the evaporation?',
          options: ['It stays the same: it follows the flow, not the cooling', 'It doubles: twice the cooling, twice the heat to evaporate', 'It halves: a bigger range needs less water', 'It rises a little: most of the heat leaves with the air'],
          answer: 'It doubles: twice the cooling, twice the heat to evaporate',
          why: 'Twice as many degrees colder means taking away twice as much heat. In a cooling tower evaporation does most of that work, so twice as much evaporates too. As a rule of thumb about 1% of the water disappears per 6 °C, so here about 2%. You have to keep topping that up.',
        },
        {
          q: 'A cooling tower drains water (blowdown), or it gets too salty. The cycles of concentration say how many times saltier the tower water is than fresh water. Blowdown = evaporation divided by (cycles − 1). The cycles go from 2 to 4. What happens to the blowdown?',
          options: ['It halves, because the cycles double', 'It falls to about a third of its value', 'It stays the same, as the evaporation does', 'It doubles, just as the cycles do'],
          answer: 'It falls to about a third of its value',
          why: 'At 2 cycles you divide the evaporation by 1, so the blowdown is as large as the evaporation. At 4 you divide by 3, and a third is left. So saltier tower water saves a lot of water. It only works if the water treatment can still hold off scale and corrosion then.',
        },
        {
          q: 'A cooling tower can cool water at best to the wet-bulb temperature, 21 °C today. By design it stays 4 °C above that, but it delivers water at 30 °C. What do you conclude?',
          options: ['This is normal for a cooling tower on a warm day', 'The tower is fine, but its water has become far too salty', 'The water treatment is dosing far too many chemicals into the water', 'The tower cools poorly: check the fill, fans and spray nozzles'],
          answer: 'The tower cools poorly: check the fill, fans and spray nozzles',
          why: 'By design, water of 21 + 4 = 25 °C should come out, and it is 30 °C. The warm day is no excuse, because it is already in the 21 °C. Often the fill (which the water trickles down) is fouled, a fan has stopped or the nozzles spread the water badly.',
        },
        {
          q: 'A process needs cooling water at about 30 °C but is cooled with 6 °C chilled water. Where is the waste?',
          options: ['Nowhere: colder is the safer choice for the process', 'The pump energy needed for the extra flow of chilled water', 'Chiller power for cold a cooling tower makes far cheaper', 'The insulation that the chilled water pipes need'],
          answer: 'Chiller power for cold a cooling tower makes far cheaper',
          why: 'A chiller works like a fridge: the colder, the more electricity. A cooling tower can also supply water at 30 °C, and it only uses electricity for a fan and a pump. So you pay for cold the process does not need. Ask of every user of chilled water what temperature is really needed.',
        },
        {
          q: 'A factory needs cooling water and gets four proposals from suppliers. The director asks you what each proposal actually does. What belongs together?',
          kind: 'match',
          pairs: [
            ['Once-through cooling', 'Uses water once and drains it'],
            ['Open cooling tower', 'Cools by evaporation'],
            ['Dry cooler', 'Blows air over finned coils and can never get below the air temperature'],
            ['Chiller', 'Makes water colder than the outside air, using electricity'],
          ],
          why: 'Each way has its price. Using water once takes a lot of water. An open tower evaporates a small part and so cools deeper than air alone. A dry cooler saves that water, but falls short on a hot day. A chiller gets lower, but takes the most electricity.',
        },
        {
          q: 'A factory cools its process with a chiller and a cooling tower on the roof, in which water evaporates. What do you need to know about that? Select all that apply.',
          kind: 'all',
          options: ['The bacterium Legionella grows mainly in ice-cold water', 'A chiller with a higher COP gives more cooling per kWh of electricity', 'If the cooling water need not be so cold, the machine uses less electricity', 'A chiller makes cold without using electricity', 'The cooling tower needs a Legionella plan and a logbook', 'A cooler that just blows air never cools further than the temperature of that air'],
          answers: ['A chiller with a higher COP gives more cooling per kWh of electricity', 'If the cooling water need not be so cold, the machine uses less electricity', 'The cooling tower needs a Legionella plan and a logbook', 'A cooler that just blows air never cools further than the temperature of that air'],
          why: 'A chiller is a kind of fridge: the colder it has to be, the harder it works. The cooling tower holds lukewarm water that turns into mist. Legionella can grow and spread in it, and that makes people ill. Hence the plan and the logbook.',
        },
      ],
      practice: [
        {
          q: 'A vacuum pump is cooled with tap water that then goes to the drain. What is the best first question?',
          kind: 'best',
          options: ['What do the tap water and discharge cost a year?', 'What temperature does the pump really need, and can cooling tower water supply it?', 'Could the tap water be colder, so the pump runs more efficiently?', 'Could the vacuum pump run without cooling?'],
          answer: 'What temperature does the pump really need, and can cooling tower water supply it?',
          close: 'What do the tap water and discharge cost a year?',
          why: 'Knowing the cost only helps once there is something to choose. First it must be clear how cold the pump really needs it, because then you know whether cooling tower water will do. The yearly cost is the best question when the alternative is already settled and you have to justify the investment.',
        },
      ],
      situation: {
        scene: 'You’re at a chemical plant in January. On your walk you hear the chillers running and see the cooling tower fans at full speed; a row of vacuum pumps is cooled with tap water that runs to the drain.',
        ask: 'What do you ask?',
        model: 'Which users really need chilled water, at what temperature, and could outside air cool them in winter (free cooling)? How are the tower fans controlled, on temperature or always on? How much tap water do those vacuum pumps use a year, and could they go on the tower loop? What cycles of concentration does the tower run at? Each of these is waste without a production loss.',
        rubric: [
          'Asks which users truly need chilled water and considers free cooling',
          'Questions fan control and once-through tap water cooling',
          'Asks for the cycles of concentration and water use',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds how a cooling tower works and where cooling water is wasted.',
      terms: [
        { term: 'Utility', def: 'A service the process needs but does not sell, such as steam, cooling water or compressed air.' },
        { term: 'Cooling tower', def: 'A tower that cools water by evaporating a small part of it into the air.' },
        { term: 'Wet-bulb temperature', def: 'The lowest temperature evaporation can reach in the outside air; the limit for a cooling tower.' },
        { term: 'Cycles of concentration', def: 'How many times more concentrated the circulating water is than the make-up water.' },
        { term: 'Blowdown', def: 'Draining part of the water to keep dissolved salts below a limit; in cooling towers and boilers alike.' },
        { term: 'COP', def: 'Coefficient of performance: cold (or heat) delivered per unit of electricity used.' },
      ],
    },
    {
      id: 'eng.fluids.steamloss',
      gist: 'Steam cost follows from steam heat minus feedwater heat, boiler efficiency and fuel price; losses sit in the boiler house and in distribution.',
      title: 'Steam system losses, from boiler to trap',
      pre: [
        {
          q: 'A factory makes steam with a gas boiler and the gas bill is high. Four colleagues each point to a spot where heat gets away. Which spot usually costs the most?',
          options: ['The stack: the burnt gases leave there', 'The casing: it gives off heat day and night', 'The water inlet: cooler water goes in there', 'The blowdown: boiling boiler water runs off there'],
          answer: 'The stack: the burnt gases leave there',
          why: 'The flame heats the water, but the burnt gases go up the stack hot. The hotter that flue gas, the more gas you burn for nothing. The casing is insulated and only a little water goes out through the blowdown. So look at the flue gas temperature first.',
        },
      ],
      parts: [
        {
          id: 'price',
          title: 'What a tonne of steam costs',
          teach: [
            'The cost of a tonne of steam follows from three numbers: the heat in the steam minus the heat already in the feed water, the boiler efficiency, and the fuel price. Steam at 10 bar(g) holds about 2,780 kJ per kg; feed water at 80 °C about 335.\n\nSo each tonne needs about 2,445 MJ; at 88% efficiency 2,780 MJ of gas, about 88 m³ of Dutch natural gas (31.65 MJ per m³). At €0.45 per m³ that is about €40 per tonne.',
          ],
          why: [
            'The water has to go from feed-water temperature to steam, and that energy comes from fuel of which the boiler delivers only part. Dividing by efficiency gives what you buy, times the price gives what you pay.',
          ],
          simpler: [
            'Think of a geyser that heats cold tap water. What you use in gas depends on how cold the water started, how warm it has to get and how much heat the geyser itself loses. Making steam is that, only at much higher temperatures.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'boilerhouse',
          title: 'Losses in the boiler house',
          teach: [
            'In the boiler house, the flue gas loss is the biggest: heat leaving with the exhaust. An economiser recovers part of it. Blowdown, draining concentrated boiler water, takes a few percent more.\n\nA boiler that cycles on and off at low load wastes too: each restart purges the hot furnace with cold air, and casing losses stay the same at any load. Boiler efficiency is the share of fuel energy that ends up in the steam.',
          ],
          why: [
            'Flue gas leaves hot through the stack and so always takes heat with it. At low load the boiler cycles on and off, and each restart purges the furnace with cold air, while the shell keeps losing heat.',
          ],
          simpler: [
            'Think of an open fireplace. The heat of the flames warms the room, but a large part goes up the chimney with the hot smoke. Each time you relight the fire, cold air is drawn through and cools it down.',
          ],
          ask: ['r3'],
        },
        {
          id: 'distribution',
          title: 'Losses in distribution',
          teach: [
            'In distribution: leaks, failed traps, bare pipes and valves that give heat to the hall, and dead legs, unused branches still kept hot. DOE advises testing traps weekly to monthly at high pressure, monthly to quarterly at medium and at least yearly at low pressure.\n\nHot condensate from high pressure can feed a flash vessel: a tank at lower pressure where the flash steam is separated and used, for example for low-pressure heating.',
          ],
          why: [
            'Steam gives up heat wherever it can: through holes, through the metal into the air, and in unused branches that fill with steam and condense. A flash vessel lets hot condensate boil at lower pressure and uses that steam.',
          ],
          simpler: [
            'Think of a long garden hose to the back garden with a few holes. At the end less water arrives than went in at the start, and nobody sees where it goes. In a steam network the holes are leaks and broken traps, and bare pipe gives off heat too.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'return',
          title: 'Condensate return',
          teach: [
            'Condensate return is the share of condensate that gets back to the boiler. Every tonne drained loses its heat, some 335 MJ at 90 °C compared with make-up water at 10 °C, plus the water, the treatment chemicals and the discharge fee.\n\nSome condensate is drained because it might be contaminated with product. A conductivity or turbidity monitor can divert only the bad batches instead of draining everything.',
          ],
          why: [
            'Condensate is already hot water that has been treated by the boiler. If you throw it away, you pay again for heating from cold water, for the chemicals and for the discharge. A meter can tell which part is clean.',
          ],
          simpler: [
            'Think of frying oil. If you throw the oil away after each portion of chips and add cold oil, you have to heat everything again. If you filter the oil only where needed and reuse the rest, you save a lot.',
          ],
          example: {
            kind: 'faded',
            text: 'A food plant raises 20,000 tonnes of steam a year. 45% of the condensate returns at 90 °C; make-up water enters at 10 °C. A project could raise the return to 75%. Boiler efficiency 88%, gas 31.65 MJ per m³ at €0.45, water plus treatment plus discharge about €3 per tonne. Water heat: 4.19 kJ per kg per °C. The extra return is about 6,000 tonnes a year; each tonne enters 80 °C warmer than make-up water, which saves about 12 m³ of gas.',
            ask: 'What is the project worth a year, and what do you set against it?',
            reveal: 'Gas: about 72,000 m³ a year, roughly €32,500. Water and treatment: 6,000 × €3 is about €18,000. About €50,000 a year in all, to be weighed against pipes, pumps and a meter against contamination.',
          },
          ask: ['r2'],
        },
        {
          id: 'balance',
          title: 'The steam balance',
          teach: [
            'Experts draw a steam balance: steam produced against steam used per area, measured, with the gap as losses. The unexplained gap is often larger than anyone expected. Dutch plants now also weigh e-boilers and heat pumps against gas; the gas and power prices decide.\n\nA sharp question: “What does a tonne of our steam cost, and how much of it reaches a product?”',
          ],
          why: [
            'What the boiler makes in steam has to arrive somewhere. If you measure each department separately, the difference remains as a loss that is charged to nobody. That turns a suspicion into a number and a department.',
          ],
          simpler: [
            'Think of a rain barrel with taps. You know how much water went in and measure at each tap what came out. If less came out than went in, something leaks somewhere. That is how you find the loss in a steam network: what does not come out is gone.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “We drain half our condensate because one line might carry product. Put a conductivity probe on that line and bring the rest home.”',
      recall: [
        {
          q: 'Two factories make steam with a gas boiler. One pays far more for gas per tonne of steam than the other. Which three numbers do you ask for to explain that difference?',
          options: ['Steam pressure, pipe length and the number of traps', 'Heat per kilo of steam, boiler efficiency and gas price', 'Water price, chemicals used and discharge cost', 'Boiler size, running hours and the number of boilers'],
          answer: 'Heat per kilo of steam, boiler efficiency and gas price',
          why: 'Follow the euro. First: how much heat has to go into each kilo of water? Then: how much is lost in the boiler, because you have to burn extra gas for that. That is the efficiency. And then: what does that gas cost? Steam traps and running hours decide how much steam you need, not what a tonne costs.',
        },
        {
          q: 'A plant has 400 steam traps that nobody has tested for four years. Roughly how many failed traps do you expect?',
          options: ['Probably nothing is wrong, because steam traps are robust', 'Probably about 15 to 30% have failed: testing pays off', 'Probably about 1 to 2% have failed: a stray trap', 'Probably more than half have failed'],
          answer: 'Probably about 15 to 30% have failed: testing pays off',
          why: 'The US DOE gives 15 to 30% failed traps for systems not maintained for three to five years. Steam traps fail quietly, so without a test programme nobody notices.',
        },
        {
          q: 'After use, steam becomes hot water again: condensate. A plant sends only 30% back to the boiler. The rest goes down the drain, for fear that there is product in it. What is the best next step?',
          options: ['Send the condensate back and accept the risk of product in it', 'Raise the pressure in the boiler to make up for the lost heat', 'Send clean streams back and put a monitor on the streams at risk', 'Buy a larger water treatment plant to fill the boiler with fresh water'],
          answer: 'Send clean streams back and put a monitor on the streams at risk',
          why: 'At many users no product can get into the condensate at all; that water is hot, clean and already paid for. Where it can, a monitor lets only the contaminated part drain away. Simply sending everything back is dangerous: product in the boiler can damage it.',
        },
        {
          q: 'A steam boiler is far too large for today’s demand. It switches on and off every few minutes. Before each start a fan blows the furnace clean with cold air. Why does this cost extra gas?',
          options: ['One start takes more gas than a whole hour of burning', 'The steam gets too wet to be able to heat with it', 'The safety valve lets steam escape during the start', 'Blowing it clean sends heat up the chimney'],
          answer: 'Blowing it clean sends heat up the chimney',
          why: 'Blowing it clean is there for safety: no gas may be left behind. So you never skip it. What you can do is make the boiler start less often, for example with a smaller boiler when demand is low. The outside also keeps losing heat, however little steam you make.',
        },
        {
          q: 'You walk along a factory’s steam pipes with five people, looking for heat that is lost. Who is right? Select all that apply.',
          kind: 'all',
          options: ['“Nobody uses this branch, but it is hot, so it costs money”', '“At lower pressure we can get steam from hot condensate again”', '“Dry steam flows here, so a bare pipe does no harm”', '“We have to test the steam traps on high pressure more often”', '“A failed steam trap lets through steam we have already paid for”'],
          answers: ['“Nobody uses this branch, but it is hot, so it costs money”', '“At lower pressure we can get steam from hot condensate again”', '“We have to test the steam traps on high pressure more often”', '“A failed steam trap lets through steam we have already paid for”'],
          why: 'A hot pipe loses heat, whether the steam is wet or dry and whether anyone uses it or not. A failed trap loses more steam at high pressure, so you test more often there. Steam that forms from hot condensate is called flash steam, and you can catch it to heat something with.',
        },
        {
          q: 'A plant wants to know where its steam goes: far more is produced than arrives at the departments. What is the best way to go about it?',
          hint: 'Ask for each option what you would really know afterwards that you do not know now.',
          options: ['Assume the boiler efficiency from the nameplate and call the rest consumption', 'Measure steam per department and set it against the production: the unexplained gap is the loss', 'Fit a larger boiler so the gap is no longer noticed', 'Lower the steam pressure so less can be lost'],
          answer: 'Measure steam per department and set it against the production: the unexplained gap is the loss',
          why: 'A steam balance sets the steam produced against the steam measured per area, and the unexplained gap is often larger than anyone expected. Assumptions about efficiency hide that gap instead of showing it.',
        },
      ],
      practice: [
        {
          q: 'An energy manager wants to know how much gas money goes into a tonne of steam. He starts with the water that enters the boiler. In what order does he calculate?',
          kind: 'order',
          items: ['Take the heat in the steam and subtract the heat in the feed water', 'Divide by the boiler efficiency for the fuel energy', 'Convert the fuel energy to m³ of gas', 'Multiply by the gas price for the cost per tonne'],
          why: 'Water that enters the boiler already warm needs less heat, so you subtract that first. The boiler loses a share, so more gas has to go in than heat comes out. Only when you know how much energy that is can you convert it to m³ and then to euros.',
        },
      ],
      situation: {
        scene: 'You’re at a dairy. Steam use per tonne of product has risen 15% in two years while output stayed flat. The utilities manager says the boiler is fine because it passed its efficiency test.',
        ask: 'What do you ask?',
        model: 'If the boiler is fine, where does the extra steam go? Is there a steam balance per area, with meters? What share of condensate returns now, compared with two years ago? When were the traps last surveyed, and what share failed? Are there new dead legs, bare valves or leaks from recent projects? Boiler efficiency only covers the boiler house; the losses may be downstream.',
        rubric: [
          'Separates boiler efficiency from distribution and end-use losses',
          'Asks for a steam balance, condensate return and trap survey results',
          'Looks for recent changes such as dead legs, bare valves and leaks',
        ],
      },
      sayIt: 'Explain to a finance manager in 60 seconds what a tonne of steam costs and where it leaks away.',
      terms: [
        { term: 'Boiler efficiency', def: 'The share of fuel energy that ends up in the steam.' },
        { term: 'Flue gas loss', def: 'Heat leaving a boiler with the exhaust gases; usually its largest loss.' },
        { term: 'Flash vessel', def: 'A tank at lower pressure where flash steam from hot condensate is separated and reused.' },
        { term: 'Condensate return', def: 'The share of condensate that gets back to the boiler house.' },
        { term: 'Steam balance', def: 'Steam produced against steam used per area, measured; the gap shows the losses.' },
      ],
    },
    {
      id: 'eng.fluids.audit',
      gist: 'Find utility waste with the weekend test, prove savings against an energy baseline, and work in order: cut demand, improve generation, change the source.',
      title: 'The utility waste walk and the energy case',
      pre: [
        {
          q: 'A plant makes its own steam, compressed air and cooling: the utilities. It is Saturday and production is stopped. Which reading tells you most about waste in them?',
          options: ['How much power is stated on the nameplate of the boiler', 'How much steam, compressed air and cooling an ordinary working day takes', 'How much the energy for the utilities cost last year', 'How much steam, compressed air and cooling is still being used now'],
          answer: 'How much steam, compressed air and cooling is still being used now',
          why: 'When nothing is being made, almost nothing should be needed. So what the meters still show goes to leaks or to equipment that was left on. On a working day you do not see it, because it disappears among normal use. The same waste does carry on then.',
        },
      ],
      parts: [
        {
          id: 'weekend',
          title: 'The weekend test',
          teach: [
            'Utility waste hides because nobody owns it. Treat it like any waste: go and see. The weekend test shows the base load: air compressors still loading (leaks, often 20 to 30% of output in plants without a leak programme; see Motors, drives and fluid power), steam still flowing, chillers and tower fans running, pumps circulating for nothing.\n\nWrite each finding down with an estimate of kW and hours.',
          ],
          why: [
            'Without production nothing needs to run, so everything that still consumes goes to leaks, losses and forgotten equipment. That stays hidden on a working day, because the useful consumption then lies on top of it.',
          ],
          simpler: [
            'Think of the water meter of your house. If you close all the taps and the meter still turns, a pipe leaks somewhere. A weekend test is that meter reading with the taps closed: whatever still runs is loss.',
          ],
          ask: ['r4'],
        },
        {
          id: 'baseline',
          title: 'The energy baseline',
          teach: [
            'Savings need an energy baseline (Motors, drives and fluid power shows how to prove savings with one): the energy a plant would have used without the change, normalised for output. A common form is a straight line fitted through monthly data: energy = fixed part + variable part × tonnes.\n\nThe fixed part is the base load, the variable part the kWh per tonne. A drop in the fixed part after a leak campaign is visible; a drop hidden by a busier month is not.',
          ],
          why: [
            'Consumption has a part that grows with production and a part that does not depend on it. Separate them with a straight line and you see a drop in the fixed part, even in a busy month.',
          ],
          simpler: [
            'Think of a phone plan: a fixed amount plus a rate per call. A higher bill can come from the fixed amount or from more calling. Whoever separates them sees which part has fallen.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'priority',
          title: 'Priorities and payback',
          teach: [
            'Prioritise by money and effort, and in the right order: first reduce demand (switch off, fix leaks, lower pressures and temperatures), then make the supply efficient, then change the source.\n\nPayback time, investment divided by yearly cash saving, is the common first filter; Cost engineering covers NPV and the rest. Fix leaks before sizing a new compressor or boiler, or you buy capacity for losses.',
          ],
          why: [
            'Every kWh you do not demand, you do not have to generate, distribute and cool. A measure at the front of the chain therefore works through everything after it. Whoever sizes the source first buys capacity for losses.',
          ],
          simpler: [
            'Think of a swimming pool that leaks water. You can buy a heavier pump and a bigger reservoir to keep the level up, or close the hole. If you close the hole, you do not need to buy anything bigger.',
          ],
          example: {
            kind: 'faded',
            text: 'A weekend walk at a dairy gives four measures, each with an investment and a yearly cash saving: repair air leaks, €4,000 for €30,000; repair failed steam traps, €6,000 for €25,000; speed drives on the cooling tower pumps, €25,000 for €9,000; a heat pump for the CIP water, €400,000 for €60,000. The paybacks are about seven weeks, about 0.24 years, about 2.8 years and about 6.7 years. The site uses well over 25,000 m³ of gas a year.',
            ask: 'Which measures pass a first check at five years, and in what order do you tackle them?',
            reveal: 'The first three pass a check at five years, so they probably fall under the energy-saving obligation; confirm that with the legal method and prices. Do leaks and steam traps first: they also shrink the heat and air demand that the heat pump and the controls are sized for.',
          },
          ask: ['r0', 'r3'],
        },
        {
          id: 'law',
          title: 'The energy-saving obligation',
          teach: [
            'In the Netherlands the energy-saving obligation applies to sites using 50,000 kWh of electricity or 25,000 m³ of natural gas (or equivalent) a year or more. They must take all measures with a payback time of five years or less, calculated with a legally fixed method and prices. A move to seven years from 2027 has been proposed, so check RVO (the Netherlands Enterprise Agency).\n\nThey report every four years, using RVO’s recognised measures list of accepted measures per sector.',
            'Sites from 10 million kWh or 170,000 m³ of gas a year may also have a separate research duty: an energy audit of their processes.',
          ],
          why: [
            'The rule only asks for what pays back quickly, so that nobody ends up financially worse off. A fixed payback time does not let companies choose for themselves what they include, and fixed prices and a list make it checkable.',
            'Large users have far more to gain and more processes in which waste hides, so a general list is not enough for them. A study finds out where their energy really goes, instead of just ticking off standard measures.',
          ],
          simpler: [
            'Think of a rule for home owners: do the improvements that pay themselves back quickly, such as insulating glass or cavity wall insulation. The owner pays nothing extra, because the saving covers the cost. Only measures that pay back only after a long time do not have to be done.',
            'Think of school. For a small subject a short test is enough. For a large subject with a lot of material an extensive exam is needed, because a short test does not show where the gaps are.',
          ],
          ask: ['r2'],
        },
        {
          id: 'stick',
          title: 'Making savings stick',
          teach: [
            'Experts know savings fade: a fixed leak returns, a valve gets closed again. Savings stick with an owner, a daily or weekly kWh per tonne on the board, and a check in the routine.\n\nAvoid double counting between projects that claim the same kWh. A sharp question: “Who looks at this utility’s number every week, and what do they do when it rises?”',
          ],
          why: [
            'A repaired leak does not stay repaired: hoses wear, valves get turned shut again and new leaks appear. Without someone who follows the number, consumption drifts back. An owner and a visible figure keep attention on it.',
          ],
          simpler: [
            'Think of a garden. You weed it and it looks lovely, but weeds keep growing. Without someone who looks regularly, it is full again in a short time.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Saturday morning, nothing running, and the plant still pulls a third of its weekday load. That’s our first project list.”',
      recall: [
        {
          q: 'A speed drive costs €18,000 and saves €9,000 a year in electricity. How do you work out the payback time of that measure?',
          hint: 'Try it on the two amounts in the question: which sum gives a number of years that makes sense?',
          options: ['The yearly cash saving divided by the investment', 'The investment multiplied by the life of the measure', 'The investment divided by the yearly cash saving', 'The saving in kWh divided by the running hours'],
          answer: 'The investment divided by the yearly cash saving',
          why: '€18,000 divided by €9,000 a year is 2 years: then you have your money back. Turn the division around and you get 0.5, which is the share you get back each year. Beware: the payback time says nothing about what the measure still brings after that.',
        },
        {
          q: 'A plant fits its energy baseline as energy = fixed part + variable part × tonnes. A leak campaign removes compressed air leaks that ran all day, whatever the output. Which part of the baseline should drop?',
          options: ['The variable part, the kWh per tonne', 'The fixed part, the base load', 'Both parts, by the same share', 'Neither: the saving shows in the total energy'],
          answer: 'The fixed part, the base load',
          why: 'Leaks run whatever the output, so they sit in the fixed part, the base load. A drop there is visible; a drop in total energy can be hidden by a busier month.',
        },
        {
          q: 'The Dutch energy-saving obligation applies to sites with certain activities that affect the environment, if they use at least 50,000 kWh of electricity or 25,000 m³ of natural gas a year. Four companies have such an activity. Which one falls under the obligation?',
          hint: 'There are two thresholds, one for electricity and one for gas. Must a site pass both, or is one enough?',
          options: ['40,000 kWh of electricity and 30,000 m³ of gas a year', '30,000 kWh of electricity and 15,000 m³ of gas a year', '45,000 kWh of electricity and 20,000 m³ of gas a year', '20,000 kWh of electricity and 10,000 m³ of gas a year'],
          answer: '40,000 kWh of electricity and 30,000 m³ of gas a year',
          why: 'The little word “or” decides: reaching one limit is enough. With 30,000 m³ of gas the site is over the gas limit, even though its electricity stays below. A site that stays just under both limits does not fall under it; you do not add the two numbers together.',
        },
        {
          q: 'In a plant compressed air leaks, the steam boiler is old and management wants to stop using gas. All of it has to be done at some point. In what order do you work?',
          options: ['First another energy source, then generate more efficiently, then use less', 'First generate more efficiently, then use less, then another energy source', 'First use less, then generate more efficiently, then another energy source', 'First another energy source, then use less, then generate more efficiently'],
          answer: 'First use less, then generate more efficiently, then another energy source',
          why: 'What you do not use, you need not generate. If you buy a new boiler or heat pump first, it is too large as soon as the leaks are sealed. Using less is usually the cheapest too: switching off and sealing leaks costs little. A boiler that breaks down cannot wait, of course.',
        },
        {
          q: 'A plant measures on a Saturday, with production stopped, what energy is being used. Which findings point to waste? Select all that apply.',
          kind: 'all',
          options: ['The consumption per tonne of product at full production', 'Air compressors still loading because of leaks', 'Steam still flowing, for example through leaks or failed traps', 'The payback time of a measure', 'Chillers and tower fans still running'],
          answers: ['Air compressors still loading because of leaks', 'Steam still flowing, for example through leaks or failed traps', 'Chillers and tower fans still running'],
          why: 'The weekend test shows the base load: what runs while nothing is made. The consumption per tonne and the payback time need production or a calculation, and come later.',
        },
        {
          q: 'A leak campaign saved a lot of compressed air last year, but this year the consumption is creeping up again. What is the best first question?',
          kind: 'best',
          options: ['Should we start a new leak detection campaign?', 'Who looks at this number every week, and what do they do when it rises?', 'Which measure has the longest payback time?', 'What does the next compressor cost if consumption keeps rising?'],
          answer: 'Who looks at this number every week, and what do they do when it rises?',
          close: 'Should we start a new leak detection campaign?',
          why: 'The campaign worked, but the consumption creeps back: so the follow-up is missing. A saving only stays with an owner, a number on the board and a fixed check. A new campaign is right when those are in place and the number still rises; otherwise the same decay starts again.',
        },
      ],
      practice: [
        {
          q: 'A plant is looking for wasted energy and wants to show what measures bring in. The plan uses four terms. What does each mean?',
          kind: 'match',
          pairs: [
            ['Energy baseline', 'The energy that would have been used without the change, normalised for output'],
            ['Base load', 'The fixed part of the consumption, even when stopped'],
            ['Payback time', 'Investment divided by the yearly cash saving'],
            ['Weekend test', 'A check with production stopped that shows hidden consumption'],
          ],
          why: 'Suppose you seal leaks. Because it is busy, total use still rises. The baseline then shows that it would have been even higher without you. At the weekend, when everything stands still, you see the base load, and so where there is more to gain. The payback time helps you choose what to do first.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturing plant that must report under the Dutch energy-saving obligation next year. The site manager asks you to “find the quick wins” in two days.',
        ask: 'How do you approach the two days, and what do you ask for?',
        model: 'Can I see monthly energy and output data for two years, to fit a baseline and see the base load? Can we do a walk on Saturday with production stopped, metering air, steam and power? Which utilities have meters and owners? I’ll list each finding with kW, hours, investment and payback time, check it against the recognised measures list, and put demand cuts such as leaks and traps first.',
        rubric: [
          'Asks for energy and output data to set a baseline and base load',
          'Plans a weekend walk across air, steam, cooling and power',
          'Ranks findings by payback and checks the obligation and measures list',
        ],
      },
      sayIt: 'Explain to a site manager in 60 seconds what the Dutch energy-saving obligation asks and how a weekend walk finds utility waste.',
      terms: [
        { term: 'Base load', def: 'Power drawn when nothing is produced.' },
        { term: 'Energy baseline', def: 'A model of energy use in a reference period, used to predict what the plant would have used later; the gap is the saving.' },
        { term: 'Payback time', def: 'Investment divided by yearly cash saving.' },
        { term: 'Energy-saving obligation', def: 'Dutch rule: sites from 50,000 kWh of electricity or 25,000 m³ of gas a year must take all measures that pay back in five years or less (seven years from 2027 has been proposed), and report every four years.' },
        { term: 'Recognised measures list', def: 'RVO’s list of accepted energy-saving measures per sector, used for the obligation.' },
      ],
    },
  ],
};
