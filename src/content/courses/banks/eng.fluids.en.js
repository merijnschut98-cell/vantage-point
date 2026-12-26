// Test bank eng.fluids (English): fixed questions for the topic and level tests. Ids b1, b2, ... are never reused; a retired item goes in retired.
// Merijn, 6 Dec: no question of the lessons comes back; a variant (same question, every number changed) is at most a fifth of the bank. This bank has none.
export default {
  items: [
    // ---- pipes: Flow and pressure in pipes ----
    {
      id: 'b1',
      topic: 'pipes',
      level: 1,
      source: {
        lesson: 'eng.fluids.flow',
        quote: 'Above that, erosion (the liquid wearing the pipe away), noise and pressure drop climb; below it, solids may settle.'
      },
      q: 'Water with sand flows through a long pipe. To save electricity the pump now runs at a quarter of the old flow. After a few weeks the pipe is full of sand. Why?',
      options: [
        'The water got thicker and could no longer carry sand',
        'The water went faster and wore the pipe out',
        'The water flows too slowly to carry the sand along',
        'The water now loses more pressure through friction'
      ],
      answer: 'The water flows too slowly to carry the sand along',
      why: 'A quarter of the flow gives a quarter of the speed. Sand keeps moving only at roughly 1 metre per second; slower, it sinks to the bottom. The water does not get thicker, and at lower flow the pressure loss actually shrinks. So set a lowest pump speed, or choose a thinner pipe.'
    },
    {
      id: 'b2',
      topic: 'pipes',
      level: 1,
      source: {
        lesson: 'eng.fluids.flow',
        quote: 'In practice every bend, valve and filter adds its own pressure drop; engineers count each as a length of straight pipe that loses the same.'
      },
      q: 'Two pipes are equally wide and carry the same flow of water. Pipe A is 15 metres long, with nine bends, three valves and a filter. Pipe B is 30 metres long and straight. Which loses the most pressure?',
      options: ['Probably A: each part counts as extra pipe', 'B: twice the length is twice the loss', 'Both the same: width and flow are equal', 'B: water flows faster through a straight pipe'],
      answer: 'Probably A: each part counts as extra pipe',
      why: 'Any bend, valve or filter costs pressure, just like a length of straight pipe. Together they can cost more than the 15 metres that pipe A is shorter. So length counts, but not on its own. The water flows equally fast in both, because the width and the flow are the same.'
    },
    {
      id: 'b3',
      topic: 'pipes',
      level: 1,
      source: {
        lesson: 'eng.fluids.flow',
        quote: 'The Reynolds number tells which: density × velocity × diameter / viscosity (how thick the liquid is).'
      },
      kind: 'all',
      q: 'Syrup flows so calmly through a pipe that it does not mix. You want eddies: turbulent flow. For that the Reynolds number has to go up. What helps? Select all that apply.',
      options: [
        'Warm the syrup, so that it gets thinner',
        'Pump more syrup per hour through the same pipe',
        'Let the same syrup flow through a wider pipe',
        'Cool the syrup, so that it gets thicker',
        'Make the pipe shorter'
      ],
      answers: [
        'Warm the syrup, so that it gets thinner',
        'Pump more syrup per hour through the same pipe'
      ],
      why: 'Eddies arise at high speed and in a thin liquid. Warm syrup is thinner, and more syrup per hour means more speed. In a wider pipe the same amount flows slower, and that weighs more than the larger diameter. The length does not count.'
    },
    {
      id: 'b4',
      topic: 'pipes',
      level: 2,
      source: {
        lesson: 'eng.fluids.friction',
        quote: 'In laminar flow it is simply 64 / Reynolds number.'
      },
      q: 'A pump pushes heavy oil through a long pipe. The oil flows calmly, in layers. In winter the pump trips on high pressure, at the same flow. What helps most?',
      options: ['Make the inside of the pipe smoother', 'Raise the pressure at which the pump trips', 'Put a stronger motor on the pump', 'Heat the pipe with the oil in it'],
      answer: 'Heat the pipe with the oil in it',
      why: 'Cold oil can be many times thicker. When oil flows in layers, the friction rises in line with that thickness. Warm oil is thinner, so the pressure drops. With such a calm flow a smooth wall makes almost no difference. A stronger motor or a higher limit loads the pipe even more.'
    },
    {
      id: 'b5',
      topic: 'pipes',
      level: 2,
      source: {
        lesson: 'eng.fluids.friction',
        quote: 'Roughness is the height of the bumps on the inside wall.'
      },
      q: 'A plant can replace one old, rough pipe with a smooth one of the same size. Pipe A carries fast cooling water full of eddies, pipe B thick shampoo, calmly in layers. Where does the pressure loss fall most?',
      options: ['The shampoo pipe: it sticks to rough walls', 'The water pipe: eddies hit the rough wall', 'Both the same: the walls get equally smooth', 'Neither: the size of the pipe stays the same'],
      answer: 'The water pipe: eddies hit the rough wall',
      why: 'Fast water swirls right up to the wall, so any unevenness gives extra friction. A smooth wall takes that away. Shampoo that flows in layers slides past the wall in a very slow layer; there roughness makes almost no difference. The size counts heavily, but it stays the same here.',
      hint: 'How fast does each liquid move right beside the wall?'
    },
    {
      id: 'b6',
      topic: 'pipes',
      level: 2,
      source: {
        lesson: 'eng.fluids.friction',
        quote: 'That is the classic slow loss: the same pump delivers a bit less every year, and nobody notices until a new user is added.'
      },
      kind: 'match',
      q: 'Three pipes deliver less water than expected. What is the most likely cause for each pipe?',
      pairs: [['The flow has been falling slowly for years', 'Rust and scale make the pipe rougher and narrower'], ['A short, new pipe has never reached its flow', 'The bends and valves themselves cost much pressure'], ['The flow has been low since yesterday’s maintenance', 'A filter was put back wrongly or is clogged']],
      why: 'Look at the moment. A slow fall fits rust and scale, which grow a little each year. A sudden fall after maintenance points to the part that was worked on. If the loss was there from the start, look at the design: bends and valves count as extra metres of pipe.'
    },
    {
      id: 'b7',
      topic: 'pipes',
      level: 3,
      source: {
        lesson: 'eng.fluids.valves',
        quote: 'Against surges: close valves slowly, well beyond the time the wave needs to run up and down the line, and fit surge vessels on long lines.'
      },
      q: 'At the end of a long water pipe a valve closes in 2 seconds. Each time it closes the pipe shakes, and one support has already come loose. What do you tackle first?',
      options: ['Make the supports of the pipe heavier', 'Let the valve close much more slowly', 'Take a thinner pipe, with less water in it', 'Replace the valve: it no longer closes well'],
      answer: 'Let the valve close much more slowly',
      why: 'A long pipe full of flowing water has a lot of momentum. If that water stops in 2 seconds, a pressure wave runs back: water hammer. If the valve closes slowly, that wave stays small. Heavier supports hold the pipe, but the pressure shock remains. In a thinner pipe the water flows faster, and that makes the blow bigger.'
    },
    {
      id: 'b8',
      topic: 'pipes',
      level: 3,
      source: {
        lesson: 'eng.fluids.valves',
        quote: 'Experts argue about the final element: a valve gives fast, fine control; a speed drive (next topic) wastes less.'
      },
      q: 'A pump brings water to a tank 40 metres up. A valve throttles the flow. A supplier wants to run the pump slower and promises a huge saving. What is the best judgement?',
      options: [
        'A gain, but less: the 40 metres of height remain',
        'No gain: such a pump has to keep running at full speed',
        'As promised: without a valve there is no loss left',
        'Keep the valve: throttling costs no extra electricity'
      ],
      answer: 'A gain, but less: the 40 metres of height remain',
      why: 'A valve wastes pressure, so running slower does save. But the supplier calculates as if there were just friction. Here the pump always has to make enough pressure for 40 metres, so the speed can come down only a little. Ask for a calculation with the height in it.'
    },
    {
      id: 'b9',
      topic: 'pipes',
      level: 4,
      source: {
        lesson: 'eng.fluids.sizing',
        quote: 'They mostly flow laminar, where friction rises roughly in proportion to velocity, not with its square.'
      },
      q: 'A designer chooses a pipe and a pump for paint, with the rules of thumb for water. Paint is thick, but gets thinner when it flows faster. What do you ask him?',
      options: ['“How thick is this paint in the tin, standing still?”', '“Was its thickness measured at our speed?”', '“How heavy is a litre of this paint?”', '“Can the pump be smaller, as flowing paint is thinner?”'],
      answer: '“Was its thickness measured at our speed?”',
      why: 'The rules for water assume a thin liquid that swirls. Paint flows calmly in layers, and its thickness changes with the speed. So the thickness in the tin says too little; you need a measurement at the speed in the pipe. Without it, a smaller pump is a gamble too.'
    },
    {
      id: 'b10',
      topic: 'pipes',
      level: 4,
      source: {
        lesson: 'eng.fluids.sizing',
        quote: 'Replacing it with a bigger one stops production; a parallel line next to it splits the flow, and two equal lines each carry half, so the drop falls to about a quarter.'
      },
      kind: 'best',
      q: 'A plant needs a quarter more water, but the pipe is too tight and the pump is at its maximum. The plant has to keep running. What is the best choice?',
      options: [
        'Replace the pipe with a thicker one',
        'Lay a second, equal pipe beside it',
        'Put a stronger pump on the same pipe',
        'Raise the flow in small steps'
      ],
      answer: 'Lay a second, equal pipe beside it',
      close: 'Replace the pipe with a thicker one',
      why: 'With two equal pipes, half flows through each, so the friction drops a lot. You can lay the second while the first keeps working. A thicker pipe wins if the plant is going to be down for a while anyway. A stronger pump pays for the extra friction for years.'
    },
    // ---- pumps: Pumps ----
    {
      id: 'b11',
      topic: 'pumps',
      level: 1,
      source: {
        lesson: 'eng.fluids.pumps',
        quote: 'Change the pipework, and the duty point moves along the pump curve.'
      },
      kind: 'match',
      q: 'Something changes in a cooling circuit with a centrifugal pump. What happens to the flow and to the pressure right after the pump?',
      pairs: [
        [
          'A valve after the pump closes further',
          'Less flow, more pressure'
        ],
        [
          'A new branch is added and opened',
          'More flow, less pressure'
        ],
        [
          'The impeller of the pump is worn',
          'Less flow, less pressure'
        ]
      ],
      why: 'Make the path narrower and less water gets through, while the pressure rises. Give the water an extra path and the opposite happens. A worn impeller makes the pump itself weaker, so both drop. So two readings show you whether to look at the pipework or at the pump.'
    },
    {
      id: 'b12',
      topic: 'pumps',
      level: 1,
      source: {
        lesson: 'eng.fluids.pumps',
        quote: 'A positive displacement pump (gear, lobe, screw, piston, diaphragm) pushes a fixed volume per turn, so its flow barely changes with pressure.'
      },
      q: 'A reactor needs exactly 40 litres of additive per hour. The pressure in the reactor varies between 6 and 10 bar. Which pump fits best?',
      options: ['A large centrifugal pump with a valve behind it', 'A centrifugal pump that gives 40 litres at 10 bar', 'A diaphragm pump, with a fixed volume per stroke', 'Two small centrifugal pumps side by side'],
      answer: 'A diaphragm pump, with a fixed volume per stroke',
      why: 'With a centrifugal pump the flow depends on the back pressure. If that varies from 6 to 10 bar, the dose varies too, whatever the valve or impeller. A diaphragm pump pushes the same amount per stroke, almost regardless of the pressure. It does need a relief valve, in case the pipe gets blocked.'
    },
    {
      id: 'b13',
      topic: 'pumps',
      level: 1,
      source: {
        lesson: 'eng.fluids.pumps',
        quote: 'Hydraulic power = density × g × flow × head; the motor must supply that divided by the pump efficiency.'
      },
      q: 'A centrifugal pump uses 20 kW to pump water. Now brine goes through it, which weighs 1.25 times as much per litre. Flow, speed and efficiency stay the same. How much power is needed?',
      options: ['16 kW', '20 kW', '25 kW', '31 kW'],
      answer: '25 kW',
      why: 'The pump lifts the same number of litres just as high, but each litre weighs 1.25 times as much. So the power rises just as much: 20 × 1.25 = 25 kW. The pressure after the pump rises by 1.25 too. So check that the motor and the pipe can take it before you change liquid.',
      hint: 'Think of the weight the pump moves per second.'
    },
    {
      id: 'b14',
      topic: 'pumps',
      level: 2,
      source: {
        lesson: 'eng.fluids.speed',
        quote: 'In such systems the savings are smaller than the cube law suggests: ask what share of the head is static.'
      },
      kind: 'match',
      q: 'A pump starts running 10% slower. How much water still comes through in each of these three systems?',
      pairs: [
        [
          'A closed cooling circuit, with no height difference',
          'About 10% less'
        ],
        [
          'A pipe to a tank that stands 30 metres higher',
          'Clearly more than 10% less'
        ],
        [
          'A pressure vessel that already took almost the pump’s highest pressure',
          'Almost nothing'
        ]
      ],
      why: 'With no height, the flow follows the speed. If the water has to go up, a fixed part of the pressure is first spent on that height. The pump’s pressure falls faster than its speed, so less is left. If the pump already needed almost all its pressure, the flow nearly stops.'
    },
    {
      id: 'b15',
      topic: 'pumps',
      level: 2,
      source: {
        lesson: 'eng.fluids.speed',
        quote: 'On systems that are mostly friction, such as circulation loops, ventilation and cooling circuits, speed control usually saves far more.'
      },
      kind: 'all',
      q: 'Running slower saves electricity when a machine often has to give less and has no height to overcome. Where does a variable-speed drive pay? Select all that apply.',
      options: [
        'A cooling pump in a closed loop, mostly half needed',
        'A boiler pump that delivers the same day and night',
        'A cooling pump with a valve that is half closed all year',
        'A fire pump that runs 20 hours a year',
        'A fan that has to give half as much at night',
        'A pump to a tank 50 metres up'
      ],
      answers: [
        'A cooling pump in a closed loop, mostly half needed',
        'A cooling pump with a valve that is half closed all year',
        'A fan that has to give half as much at night'
      ],
      why: 'The two cooling pumps and the fan often give more than is needed; you remove that surplus. The boiler pump has no surplus. The fire pump runs too few hours to earn back a drive. The pump to the high tank mainly has to reach the height, and that fails when it runs slowly.'
    },
    {
      id: 'b16',
      topic: 'pumps',
      level: 2,
      source: {
        lesson: 'eng.fluids.speed',
        quote: 'Costs: the drive itself, about 3% drive losses, harmonics (distortion of the mains voltage that can heat transformers and upset other equipment), and bearing currents: small currents through the motor bearings that pit them.'
      },
      q: 'Three large pumps got a variable-speed drive and now use less electricity. Yet the transformer gets hotter, and other equipment has faults. What is the most likely cause?',
      options: [
        'The pumps no longer cool the transformer enough',
        'The drives distort the current in the network',
        'The pumps draw more current at low speed',
        'The drives stand too close to the transformer'
      ],
      answer: 'The drives distort the current in the network',
      why: 'A drive takes current in short pulses. That distortion, called harmonics, heats the transformer and disturbs other equipment, even when consumption falls. Measure how strong the distortion is. Reactors or filters make the current smoother again.'
    },
    {
      id: 'b17',
      topic: 'pumps',
      level: 3,
      source: {
        lesson: 'eng.fluids.cavitation',
        quote: 'Running above design flow raises NPSHr.'
      },
      q: 'Since spring a pump has been delivering 30% more water than before. Now there are deep pits in the impeller of the pump, although the water is clean. What do you have checked first?',
      options: ['Whether the pipe after the pump is wide enough', 'Whether the motor has enough power to spare', 'Whether the bearings of the pump are worn', 'Whether the pressure at the inlet is high enough'],
      answer: 'Whether the pressure at the inlet is high enough',
      why: 'With more flow the pump needs more inlet pressure, while the suction pipe leaves less of it. If the pressure drops too far, vapour bubbles form and collapse in the pump (cavitation). That knocks pits in the impeller. A weak motor, a tight pipe after it or worn bearings do not make such pits.'
    },
    {
      id: 'b18',
      topic: 'pumps',
      level: 3,
      source: {
        lesson: 'eng.fluids.cavitation',
        quote: 'NPSHa (available) comes from the installation: the pressure on the liquid surface as head, plus the liquid height above the pump inlet, minus friction in the suction line (the pipe from tank to pump), minus the vapour pressure as head.'
      },
      q: 'A pump draws water from a vessel in which the water is boiling. Vapour bubbles form in the pump and damage it. Which change helps?',
      options: [
        'Lower the pressure in the vessel even more',
        'Put a larger impeller in the pump',
        'Close the valve before the pump a little',
        'Place the pump a few metres lower'
      ],
      answer: 'Place the pump a few metres lower',
      why: 'Boiling water turns to vapour at once when the pressure drops a little. Here extra inlet pressure can come only from the weight of the water above, and that grows when the pump stands lower. A valve before the pump costs pressure. In a vessel at lower pressure the water boils cooler, but it keeps boiling.'
    },
    {
      id: 'b19',
      topic: 'pumps',
      level: 4,
      source: {
        lesson: 'eng.fluids.pumpsystem',
        quote: 'Impeller trimming follows the affinity laws for diameter: flow scales with it, head with its square, power roughly with its cube.'
      },
      kind: 'best',
      q: 'A cooling pump delivers a quarter too much water. The need will never change again. A variable-speed drive costs ten times as much as making the impeller smaller. What is the best choice?',
      options: [
        'Close the valve after the pump a bit more',
        'Put a variable-speed drive on the pump',
        'Trim the impeller to the size that fits',
        'Trim the impeller as small as possible'
      ],
      answer: 'Trim the impeller to the size that fits',
      close: 'Put a variable-speed drive on the pump',
      why: 'A smaller impeller saves about as much electricity here as a drive, for a tenth of the price. A drive is better when the need varies, for example by season. A valve costs little, but the pump keeps making pressure that you throw away. With an impeller that is too small, too little water comes through.'
    },
    {
      id: 'b20',
      topic: 'pumps',
      level: 4,
      source: {
        lesson: 'eng.fluids.pumpsystem',
        quote: 'The options, roughly in order: switch off what isn’t needed (pumps for nothing, open bypass lines); remove system losses (open valves, clean strainers); right-size, by impeller trimming or a smaller pump; speed control; restore efficiency by refurbishing.'
      },
      kind: 'order',
      q: 'A pump house wastes electricity. First you take the waste out of the system, then you adapt the pumps. In which order do you do this?',
      items: [
        'Close the open bypass that sends water round for nothing',
        'Clean the filter that the remaining water has to pass',
        'At this low resistance, measure which impellers are too large, and trim them',
        'Put a drive on the pump with the fitting impeller',
        'Measure how much less electricity the pump house now uses'
      ],
      why: 'First the water that does nothing stops, then the resistance goes down. Only after that do you know how much the pump really has to deliver and which impeller fits. The drive then follows the varying demand. If you start with a drive while the filter is full, you save less than promised.'
    },
    // ---- heat: Heat transfer and heat exchangers ----
    {
      id: 'b21',
      topic: 'heat',
      level: 1,
      source: {
        lesson: 'eng.fluids.transfer',
        quote: 'Insulation works because it traps still air in fibres or foam.'
      },
      q: 'A steam pipe is insulated with wool. Because there is little space, a mechanic presses the wool flat. After that the outside gets much hotter. Why?',
      options: ['Flat wool holds far less still air', 'Flat wool holds more insulating material', 'The steam in the pipe has got hotter', 'Flat wool lies tighter against the hot pipe'],
      answer: 'Flat wool holds far less still air',
      why: 'It is not the wool that holds the heat back, but the air standing still between the fibres. Press that air out and the heat passes much more easily. How tight the wool lies matters little. If there is little space, choose a thinner material that insulates better.'
    },
    {
      id: 'b22',
      topic: 'heat',
      level: 1,
      source: {
        lesson: 'eng.fluids.transfer',
        quote: 'Wet insulation insulates badly, and water trapped under cladding causes corrosion under insulation.'
      },
      q: 'A cold water pipe runs through a warm, humid hall. A contractor wants to insulate it with open wool, just like the steam pipe beside it. Why does that go wrong?',
      options: [
        'Moisture from the air turns to water in the cold wool',
        'Wool lets far more heat through at low temperature',
        'The jacket around the wool draws heat from the hall',
        'Insulating makes no sense at such a small difference'
      ],
      answer: 'Moisture from the air turns to water in the cold wool',
      why: 'Humid air creeps through the open wool to the cold pipe and turns to water there, as on a cold glass. Wet wool insulates badly and the pipe starts to rust. On a steam pipe the moisture dries away. A cold pipe needs foam that lets no air through, with sealed seams.'
    },
    {
      id: 'b23',
      topic: 'heat',
      level: 1,
      source: {
        lesson: 'eng.fluids.transfer',
        quote: 'Insulation also protects people from burns.'
      },
      kind: 'all',
      q: 'A pipe with water at 120 °C runs through a hall at head height. What does insulating it bring? Select all that apply.',
      options: [
        'Less fuel is needed to keep the water hot',
        'Nobody gets burnt on the outside any more',
        'The water reaches the users hotter',
        'The pipe wall can take more pressure',
        'The pipe can no longer rust under the insulation'
      ],
      answers: [
        'Less fuel is needed to keep the water hot',
        'Nobody gets burnt on the outside any more',
        'The water reaches the users hotter'
      ],
      why: 'Insulation keeps heat in, and that works three ways: less fuel, hotter water at the end and a safe outside. The pipe itself does not get stronger. It can still rust: water that gets under the insulation stays there and you do not see it.'
    },
    {
      id: 'b24',
      topic: 'heat',
      level: 2,
      source: {
        lesson: 'eng.fluids.heat',
        quote: 'It follows from either stream: Q = m × cp × ΔT (mass flow × specific heat × temperature change).'
      },
      q: 'A report works out how much steam is needed to heat oil. For a cubic metre the engineer took 1,000 kilos, as for water. In reality less steam is needed. Why?',
      options: ['The steam gives off more heat than thought', 'The oil needs more heat per kilo', 'The oil weighs less per litre than water', 'The oil comes in colder than water'],
      answer: 'The oil weighs less per litre than water',
      why: 'How much heat you need depends on the number of kilos. A cubic metre of this oil weighs about 850 kilos, not 1,000. So on paper the report heats kilos that are not there. If oil needed more heat per kilo, there would be too little steam instead.'
    },
    {
      id: 'b25',
      topic: 'heat',
      level: 2,
      source: {
        lesson: 'eng.fluids.heat',
        quote: 'If an exchanger stops reaching its temperature, ask what changed: higher flow, fouling on the wall (deposits that lower U), a warmer cooling medium, or air or condensate (condensed steam) blocking part of the area.'
      },
      q: 'A cooler cools a product with water. Today both the product and the water come out warmer than normal. What goes in is as warm as ever, and the product flow is the same. Where do you look first?',
      options: [
        'At dirt on the plates of the cooler',
        'At the pump of the product',
        'At the temperature of the cooling water going in',
        'At the supply of the cooling water'
      ],
      answer: 'At the supply of the cooling water',
      why: 'If less cooling water flows, each litre warms up more and the water still carries away less heat in total. That fits both readings. Dirt on the plates is the best-known cause of poor cooling, but then the water would come out colder. Look for a clogged strainer or a half-closed valve.'
    },
    {
      id: 'b26',
      topic: 'heat',
      level: 2,
      source: {
        lesson: 'eng.fluids.heat',
        quote: 'A plate heat exchanger is a stack of thin corrugated plates with rubber gaskets: compact, efficient, easy to open and clean; common in food and building services, but limited in pressure and sensitive to particles.'
      },
      q: 'A dairy is looking for a heat exchanger for a clean product at low pressure. It has to open quickly, so that you can check every surface inside. Which type fits, and why?',
      options: ['A tube exchanger: you pull the bundle straight out', 'A tube exchanger: it can take the highest pressure', 'A plate exchanger: it is the smallest and most efficient', 'A plate exchanger: you take the plates apart'],
      answer: 'A plate exchanger: you take the plates apart',
      why: 'A plate exchanger is a pack of thin plates with rubber seals between them. Open the pack and you see both sides of each plate. It is also small and efficient, but that is not what the dairy asked for. At high pressure or with dirty streams the tube exchanger wins.',
      hint: 'The question names two wishes for this exchanger. Test each option on both.'
    },
    {
      id: 'b27',
      topic: 'heat',
      level: 3,
      source: {
        lesson: 'eng.fluids.lmtd',
        quote: 'Fouling adds a resistance: 1 / U dirty = 1 / U clean + fouling resistance, in m² °C per W.'
      },
      q: 'A supplier adds no extra plates for fouling to a milk cooler. “Our plates pass heat so well that a thin layer makes no difference.” What do you answer?',
      options: [
        '“Agreed: nothing sticks to plates this good.”',
        '“Add extra plates: here fouling weighs heavily.”',
        '“Agreed: fouling costs a good and a poor cooler the same.”',
        '“Better raise the flow, then fouling is no problem.”'
      ],
      answer: '“Add extra plates: here fouling weighs heavily.”',
      why: 'A layer of fouling holds heat back, and that amount is always about the same. In a poor exchanger it is lost among the rest. With very good plates it is suddenly a large share: the cooler can work a quarter worse. That is why designers often add 10 to 25%.'
    },
    {
      id: 'b28',
      topic: 'heat',
      level: 3,
      source: {
        lesson: 'eng.fluids.lmtd',
        quote: 'A tight approach shrinks the LMTD, so the area must grow.'
      },
      q: 'A heat exchanger comes in three sizes. From small to medium pays back in 2 years, from medium to large in 10. In one go from small to large takes 4. The limit is 5 years. What do you choose?',
      options: ['Small: it costs the least', 'Large: 4 years is under the limit', 'Medium: the next step takes too long', 'Small: 2 and 10 years together is too long'],
      answer: 'Medium: the next step takes too long',
      why: 'Judge each step separately. The first step easily meets the limit, so whoever chooses small leaves a good investment behind. Those 4 years for large look good, but come from the strong first step: the extra money for the second comes back only after 10 years.'
    },
    {
      id: 'b29',
      topic: 'heat',
      level: 4,
      source: { lesson: 'eng.fluids.recovery', quote: 'In batch plants the timing rarely fits, so thermal storage, such as a hot water buffer tank, bridges the gap.' },
      kind: 'order',
      q: 'A plant makes its products in batches. It wants to use heat from one step in another. Put the steps in order.',
      items: ['Write down which streams need cooling and which need heating', 'Pair what fits together in temperature', 'Check whether each pair runs at the same moment', 'Store heat where the times do not fit', 'After the start, check that the heat is really used'],
      why: 'You can pair only when you know the streams. Then time counts: in batch work one step is often done before the other begins. A tank of hot water bridges that. The last check is needed because an exchanger is sometimes bypassed without anyone noticing.',
    },
    {
      id: 'b30',
      topic: 'heat',
      level: 4,
      source: {
        lesson: 'eng.fluids.recovery',
        quote: 'When one stops, the other must still run on steam or cooling water.'
      },
      q: 'A heat exchanger gives 160 of the 200 kW a product needs. A small steam heater does the rest. Production runs day and night, but the exchanger sometimes has to be off for cleaning. What do you advise?',
      options: ['Replace the heater with one of 200 kW', 'Replace the heater with one of 160 kW', 'Change nothing, and clean at the weekend', 'Change nothing, and give the exchanger hotter water'],
      answer: 'Replace the heater with one of 200 kW',
      why: 'With the exchanger off, the heater has to do it all alone: 200 kW. With 160 kW you are 40 kW short, because the old heater has then been replaced. At the weekend production runs too. Hotter water does not help when the exchanger is off. Also lay a pipe around the exchanger.'
    },
    // ---- utilities: Steam and utilities ----
    {
      id: 'b31',
      topic: 'utilities',
      level: 1,
      source: {
        lesson: 'eng.fluids.steam',
        quote: 'Experts tell them apart by the look: live steam from a failed trap is clear for a few centimetres from the outlet; flash steam is white from the start, lazy and wet.'
      },
      kind: 'match',
      q: 'A steam trap lets water out of a steam pipe and holds the steam back. What is going on in these three situations?',
      pairs: [
        [
          'A slow, white plume comes from the condensate tank',
          'Normal: hot water boils up briefly'
        ],
        [
          'Behind a steam trap comes a jet that is clear at first',
          'The trap is stuck open and leaks steam'
        ],
        [
          'A heater does not get warm, and the trap is cold',
          'The trap is blocked and holds water back'
        ]
      ],
      why: 'You cannot see real steam; it turns white only further on. So a jet that is clear at first is steam escaping. A plume that is white at once comes from hot water that boils briefly at lower pressure. If the trap stays cold, water is standing in the heater, and that can give hard knocks.'
    },
    {
      id: 'b32',
      topic: 'utilities',
      level: 1,
      source: {
        lesson: 'eng.fluids.steam',
        quote: 'Condensing 1 kg at about 7 bar(g) releases around 2,050 kJ, at a fixed temperature of about 170 °C.'
      },
      q: 'A product has to reach 95 °C. Steam does that now. A project wants to use free waste heat: water at 90 °C. What is the problem?',
      options: ['The water gives off its heat too slowly', 'The water needs a steam trap as well', 'The water is too hard to control', 'The water is itself colder than 95 °C'],
      answer: 'The water is itself colder than 95 °C',
      why: 'Heat goes from warm to cold, so a product never gets warmer than the water beside it. You do not have to drop the idea: let the hot water preheat and let steam do the last degrees. A steam trap belongs with steam, not with hot water.'
    },
    {
      id: 'b33',
      topic: 'utilities',
      level: 1,
      source: {
        lesson: 'eng.fluids.steam',
        quote: 'That makes steam compact to distribute and easy to control: the steam pressure sets the heating temperature.'
      },
      q: 'Fruit puree burns on when the wall of the heater gets hotter than 125 °C. The wall gets as hot as the steam. You want to heat as fast as possible. Which steam do you choose?',
      options: [
        '0.5 bar: steam at 111 °C',
        '1 bar: steam at 120 °C',
        '1.5 bar: steam at 127 °C',
        '2 bar: steam at 134 °C'
      ],
      answer: '1 bar: steam at 120 °C',
      why: 'The pressure sets how hot the steam is. The hotter the steam, the faster it goes, so you want the hottest that stays below 125 °C. Steam at 111 °C works too, but is slower. At 127 °C the puree burns on, and then you have to stop to clean.'
    },
    {
      id: 'b34',
      topic: 'utilities',
      level: 2,
      source: {
        lesson: 'eng.fluids.cooling',
        quote: 'A tower can only cool towards the wet-bulb temperature: the lowest temperature evaporation can reach in the outside air.'
      },
      kind: 'all',
      q: 'A process needs cooling water at 28 °C. It is 35 °C outside, but a wet surface cools to 22 °C through evaporation. What can supply the cooling water? Select all that apply.',
      options: [
        'A cooling tower, in which water evaporates',
        'A dry cooler with a very large surface',
        'A chiller that runs on electricity',
        'A dry cooler with a stronger fan',
        'Two dry coolers one after the other'
      ],
      answers: [
        'A cooling tower, in which water evaporates',
        'A chiller that runs on electricity'
      ],
      why: 'A dry cooler blows air at 35 °C past pipes, so the water never gets colder than 35 °C, however large or strong it is. In a tower water evaporates, which brings it to a few degrees above 22 °C. A chiller can do it too, but uses more electricity.'
    },
    {
      id: 'b35',
      topic: 'utilities',
      level: 2,
      source: {
        lesson: 'eng.fluids.cooling',
        quote: 'A chiller’s COP, coefficient of performance, is cold delivered per unit of electricity, often around 3 to 6 for water-cooled machines.'
      },
      q: 'A chiller supplies 500 kW of cooling. The cooling tower that removes its heat was also chosen at 500 kW. On hot days the tower turns out too small. What was forgotten?',
      options: [
        'The chiller’s electricity turns into heat as well',
        'The tower should have been chosen on the electricity',
        'The chiller makes the outside air more humid',
        'The tower cools worse with humid air in summer'
      ],
      answer: 'The chiller’s electricity turns into heat as well',
      why: 'The tower has to get rid of two things: the heat from the process and the electricity the chiller itself uses. That electricity often adds about a quarter, so roughly 625 kW here. Humid air does make it harder, but a tower is already selected for that.'
    },
    {
      id: 'b36',
      topic: 'utilities',
      level: 2,
      source: {
        lesson: 'eng.fluids.cooling',
        quote: 'A dry cooler blows air over finned coils and can never get below the air temperature.'
      },
      q: 'A chiller makes water at 8 °C all year. A supplier wants to do that for free in winter with a dry cooler, which blows outside air past pipes. What do you ask first?',
      options: [
        'How many hours a year it is colder than 8 °C outside',
        'How humid the outside air is in winter',
        'Whether the dry cooler can be larger for warm days',
        'Whether the chiller can be sold afterwards'
      ],
      answer: 'How many hours a year it is colder than 8 °C outside',
      why: 'A dry cooler never makes water colder than the outside air. For water at 8 °C it has to be a few degrees colder still outside. So the number of those hours decides the saving. Humidity counts for a cooling tower, where water evaporates. In summer you still need the chiller.'
    },
    {
      id: 'b37',
      topic: 'utilities',
      level: 3,
      source: {
        lesson: 'eng.fluids.steamloss',
        quote: 'Dutch plants now also weigh e-boilers and heat pumps against gas; the gas and power prices decide.'
      },
      q: 'A plant has two steam boilers: an electric one with 99% efficiency and a gas boiler with 88%. Yet it nearly always runs on gas. When is the electric boiler the cheapest after all?',
      options: ['Day and night: then 99% efficiency counts most', 'In hours when power is very cheap', 'In winter: then the most steam is needed', 'At low pressure: then the water is less hot'],
      answer: 'In hours when power is very cheap',
      why: 'Efficiency says how much energy you lose, not what that energy costs. Per kWh, electricity usually costs far more than gas, and 11 points less loss does not make up for it. Running day and night only widens the gap. In hours with very cheap power it turns round. So it often pays to keep the gas boiler too.'
    },
    {
      id: 'b38',
      topic: 'utilities',
      level: 3,
      source: {
        lesson: 'eng.fluids.steamloss',
        quote: 'A boiler that cycles on and off at low load wastes too: each restart purges the hot furnace with cold air, and casing losses stay the same at any load.'
      },
      q: 'In summer a plant needs so little steam that one boiler is enough. Yet two are running, at a low setting. “That way neither works too hard,” say the operators. What do you advise?',
      options: ['Leave it: a boiler is most efficient at a low setting', 'Leave it: otherwise the plant has no standby', 'Swap daily which boiler works hardest', 'Run one, with the other as a standby'],
      answer: 'Run one, with the other as a standby',
      why: 'A hot boiler loses heat through its wall, even when it does almost nothing. With two boilers you lose that twice. At a low setting they also keep switching on and off, and at each start cold air blows through the hot boiler. A standby does not have to run along: it has to be able to start.'
    },
    {
      id: 'b39',
      topic: 'utilities',
      level: 4,
      source: {
        lesson: 'eng.fluids.audit',
        quote: 'Avoid double counting between projects that claim the same kWh.'
      },
      q: 'A plant first repairs its compressed-air leaks: 20% less electricity. Then comes a more efficient compressor, which saves 15%. The energy manager promises 35% together. Is that right?',
      options: [
        'No, less: that 15% applies to what is left',
        'Yes: you may add the two percentages together',
        'No, more: the two measures reinforce one another',
        'Yes, once the compressor has run for a full year'
      ],
      answer: 'No, less: that 15% applies to what is left',
      why: 'Say consumption is 100 now. After the leaks it is 80. The compressor saves 15% of that 80, so 12. Together that is 32%, not 35%. Such a gap looks small, but a report that keeps adding soon promises more than the bill will show.'
    },
    {
      id: 'b40',
      topic: 'utilities',
      level: 4,
      source: {
        lesson: 'eng.fluids.audit',
        quote: 'Fix leaks before sizing a new compressor or boiler, or you buy capacity for losses.'
      },
      q: 'A plant needs a new steam boiler. Much steam is now lost through broken steam traps and bare pipes. Repairing pays back within a year. What is the best plan?',
      options: [
        'Buy a boiler for today’s peak now, repair later',
        'Repair now, and still buy the large boiler for growth',
        'Repair first, then measure and choose the boiler on that',
        'Buy a smaller boiler now, repair later'
      ],
      answer: 'Repair first, then measure and choose the boiler on that',
      why: 'Today’s peak includes the steam that is lost. After the repair less is needed, but how much less you know only when you measure. A boiler that is too large runs inefficiently for years. Buying a smaller one now is a gamble: until the repair it runs short of steam.'
    },
  ],
};
