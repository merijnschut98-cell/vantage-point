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
      q: 'A new pipe is just 15 metres long, but has 9 bends, 3 valves and a filter. An engineer says: “It is so short that it hardly loses pressure.” What is the best answer?',
      options: [
        '“Count the bends, the valves and the filter as well.”',
        '“True: the length of the pipe decides the pressure loss.”',
        '“True, as long as the flow in the pipe is turbulent.”',
        '“First ask the supplier for a stronger pump.”'
      ],
      answer: '“Count the bends, the valves and the filter as well.”',
      why: 'Any bend, valve or filter costs pressure, just like a length of straight pipe. In this pipe they can cost more together than the 15 metres themselves. Turbulent flow does not remove that loss. Choose the pump only when the total loss is known.'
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
      q: 'A pipe with heavy oil is no longer heated in winter. Now the pump trips on high pressure, while just as much oil passes through. Why?',
      options: [
        'The cold oil starts to flow turbulently',
        'The cold pipe shrinks and becomes much narrower',
        'The pump motor gives less force in the cold',
        'The cold oil is thicker and gives more friction'
      ],
      answer: 'The cold oil is thicker and gives more friction',
      why: 'Heavy oil flows calmly, in layers. Then the friction rises in line with the thickness of the oil, and cold oil can be many times thicker. The pipe does shrink, but almost unmeasurably. Turn the heating back on, or pump less oil per hour.'
    },
    {
      id: 'b5',
      topic: 'pipes',
      level: 2,
      source: {
        lesson: 'eng.fluids.friction',
        quote: 'Roughness is the height of the bumps on the inside wall.'
      },
      q: 'A new stainless steel pipe does not reach its flow. The welds are rough on the inside. What does a rough weld do to the flow?',
      options: ['It makes the liquid at the wall thicker', 'It gives more friction, and that costs pressure', 'It costs pressure, but that comes back later in the pipe', 'It mainly slows a calm, laminar flow'],
      answer: 'It gives more friction, and that costs pressure',
      why: 'Water flows over a rough wall with more friction. The same flow then needs more pressure than the pump has, so less water comes through. Pressure lost to friction does not come back. Roughness counts in turbulent flow; in laminar flow it makes almost no difference.',
      hint: 'Think about what the pump has to overcome and what that depends on.'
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
      pairs: [
        [
          'The flow has been falling slowly for years',
          'Rust and scale make the pipe rougher and narrower'
        ],
        [
          'A short pipe with many bends loses a lot of pressure',
          'The bends and valves themselves cost much pressure'
        ],
        [
          'The flow has been low since yesterday’s maintenance',
          'A filter was put back wrongly or is clogged'
        ]
      ],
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
      q: 'A valve at the end of a long water pipe used to close in 30 seconds. A new motor closes it in 2 seconds. Since then the pipe shakes at each stop. Why?',
      options: [
        'The valve lets more water through while closing',
        'The water hits the valve and gives a pressure wave',
        'The valve no longer closes completely',
        'The supports of the pipe were loose already'
      ],
      answer: 'The water hits the valve and gives a pressure wave',
      why: 'A long pipe full of flowing water has a lot of momentum. If that water stops in 2 seconds, a pressure wave runs back through the pipe: water hammer. If you close slowly, that wave dies away. So let the valve close more slowly, or fit a pressure vessel that absorbs the shock.'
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
      q: 'A designer chooses a pipe and a pump for paint. He uses the rules of thumb for water. The paint is thick, and gets thinner when it flows faster. What do you ask him?',
      options: [
        '“Can the pipe be rougher, so the paint mixes better?”',
        '“Have you measured how this paint flows?”',
        '“How heavy is this paint per litre?”',
        '“Can the pump be smaller, as paint loses less pressure?”'
      ],
      answer: '“Have you measured how this paint flows?”',
      why: 'The rules for water assume a thin liquid that swirls. Paint flows calmly in layers, and its thickness changes with the speed. So without a measurement you do not know the pressure loss. The weight says little about the friction, and a thick liquid loses more pressure.'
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
      options: [
        'A large centrifugal pump with a valve behind it',
        'A centrifugal pump with a smaller impeller',
        'A diaphragm pump, with a fixed volume per stroke',
        'Two small centrifugal pumps side by side'
      ],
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
        'A cooling pump that a valve throttles all year',
        'A fire pump that runs 20 hours a year',
        'A fan that has to give half as much at night',
        'A pump to a tank 50 metres up'
      ],
      answers: [
        'A cooling pump in a closed loop, mostly half needed',
        'A cooling pump that a valve throttles all year',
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
      q: 'A pump has just enough pressure at its inlet to prevent vapour bubbles. Production wants 30% more water through the same pump. What do you ask the engineer first?',
      options: [
        'Whether the pipe after the pump is wide enough',
        'Whether the motor has enough power to spare',
        'How much more electricity the pump will use',
        'Whether the inlet pressure is still enough then'
      ],
      answer: 'Whether the inlet pressure is still enough then',
      why: 'With more flow two bad things happen: the pump needs more inlet pressure, and the suction pipe leaves less of it. The tight margin can then be gone, and vapour bubbles damage the impeller (cavitation). Check the motor and the discharge pipe too, but they do not cause vapour bubbles.'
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
        'Clean the filter that the useful water has to pass',
        'At this low resistance, measure which impellers are too large, and trim them',
        'Put a drive on the pump with the fitting impeller',
        'Replace the worn rings of the pump that stays'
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
      options: [
        'Flat wool holds far less still air',
        'Flat wool holds more insulating material',
        'The steam in the pipe has got hotter',
        'The wool is too dry to insulate well'
      ],
      answer: 'Flat wool holds far less still air',
      why: 'It is not the wool that holds the heat back, but the air standing still between the fibres. Press that air out and the heat passes much more easily. Wet wool insulates badly too. If there is little space, choose a thinner material that insulates better.'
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
      q: 'A report works out how much steam is needed to heat oil. It uses 1,000 kilos per cubic metre, as for water. In reality less steam is needed. Why?',
      options: [
        'The steam gives off more heat than thought',
        'The heater is too large for this oil',
        'The oil weighs less per litre than water',
        'The oil comes in colder than water'
      ],
      answer: 'The oil weighs less per litre than water',
      why: 'How much heat you need depends on the number of kilos. A cubic metre of this oil weighs about 850 kilos, not 1,000. So on paper the report heats kilos that are not there. With water you do not notice such a mistake, because the figure is right there.'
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
      q: 'A heat exchanger comes in three sizes. The step from small to medium pays back in 2 years, the one from medium to large in 10 years. The limit is 5 years. What do you choose?',
      options: [
        'Small: it costs the least',
        'Large: it recovers the most heat',
        'Medium: the next step takes too long',
        'No exchanger: together the steps take too long'
      ],
      answer: 'Medium: the next step takes too long',
      why: 'Judge each step separately. The first step easily meets the limit, so whoever chooses small leaves a good investment behind. The second step does not meet it. Each extra plate recovers less heat than the one before, and that is why the largest model is rarely the best buy.'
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
      q: 'A heat exchanger gives 160 of the 200 kW a product needs. A small steam heater does the last 40 kW. The exchanger sometimes has to be off for cleaning. What do you advise?',
      options: [
        'Make the heater large enough for the full 200 kW',
        'Leave the heater as it is and run slower then',
        'Leave the heater as it is and clean at the weekend',
        'Make the heater larger: 100 kW, half of it'
      ],
      answer: 'Make the heater large enough for the full 200 kW',
      why: 'Without the exchanger, 160 kW is missing. With a heater of 40 or 100 kW the product then does not get hot enough. Cleaning at the weekend sounds smart, but an exchanger can also spring a leak unexpectedly. Also lay a pipe around the exchanger, so that production can go on.'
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
      options: [
        'The water carries too much heat per kilo',
        'The water needs a steam trap as well',
        'The water is too hard to control',
        'The water is itself colder than 95 °C'
      ],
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
      q: 'An electric boiler reaches 99% efficiency, a gas boiler 88%. The supplier says: “So electric is cheaper.” What is the best answer?',
      options: [
        '“Electric does not get the water hot enough for steam.”',
        '“What does the steam cost, at power and gas prices?”',
        '“True: whoever wastes less makes cheaper steam.”',
        '“True, if it lasts as long as the gas boiler.”'
      ],
      answer: '“What does the steam cost, at power and gas prices?”',
      why: 'Efficiency says how much energy you lose, not what that energy costs. Electricity is usually far dearer per kWh than gas, and 11 points less loss does not make up for that. An electric boiler can make steam perfectly well. It pays mainly in hours with cheap power, or when gas gets dearer.'
    },
    {
      id: 'b38',
      topic: 'utilities',
      level: 3,
      source: {
        lesson: 'eng.fluids.steamloss',
        quote: 'A boiler that cycles on and off at low load wastes too: each restart purges the hot furnace with cold air, and casing losses stay the same at any load.'
      },
      q: 'In summer a plant needs little steam. Yet its two boilers both run, at a low setting. “That way neither works too hard,” say the operators. What do you think of that?',
      options: [
        'Good: fuel use is the same with one boiler',
        'Good: a boiler is most efficient at a low setting',
        'Good: together they have to start less often',
        'Not good: one boiler uses less than two'
      ],
      answer: 'Not good: one boiler uses less than two',
      why: 'A hot boiler loses heat through its wall, even when it does almost nothing. With two boilers you lose that twice. At a low setting they also keep switching on and off, and at each start cold air blows through the hot boiler. Run one, keep the other as a standby and swap them.'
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
