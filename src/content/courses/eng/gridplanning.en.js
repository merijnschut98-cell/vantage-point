// eng.gridplanning (EN): Grid planning and the energy transition, 4 topics × 4 levels: load and forecasting; network design and redundancy; investment planning; flexibility and alternatives to building.
export default {
  lessons: [
    {
      id: 'eng.gridplanning.demand',
      gist: 'A group\'s peak is number times single peak times the coincidence factor; the factor falls as the group grows and differs per appliance.',
      title: 'From home to station: simultaneity',
      pre: [
        {
          q: 'A planner chooses a transformer for an old street with 100 homes on gas. Each home can use at most 17 kW at a time. How much did such a transformer have to supply at the busiest moment in the past?',
          options: ['About 100 to 150 kW', 'About 850 kW, half', 'About 1,700 kW, the full sum', 'About 17 kW, one home'],
          answer: 'About 100 to 150 kW',
          why: 'One is cooking, another is not at home, and hardly anyone uses all they can at the same moment. Planners call that simultaneity. Over the whole street that leaves only 1 to 1.5 kW per home. With heat pumps this no longer holds, because on a cold evening almost all of them run together.',
        },
      ],
      parts: [
        {
          id: 'factor',
          title: 'The coincidence factor',
          teach: [
            'All grid planning starts with how much power will flow at the same moment. Simultaneity is the share of everyone’s maximum that occurs at the same time.\n\nPlanners use a coincidence factor: the group’s combined peak divided by the sum of the individual peaks. Group peak = number × individual peak × factor. A factor of 0.1 means the group at peak asks a tenth of what all connections together could draw.',
          ],
          why: [
            'Not everyone switches everything on at the same moment: one person does the laundry, another cooks, a third is out. So the peaks of single connections partly miss each other, and the combined peak is smaller than the sum.',
          ],
          simpler: [
            'Think of the lift in a block of flats. All residents could want it at the same moment, but that never happens. The lift builder counts on the share that really comes together. A planner does the same with the coincidence factor: what share of all the maxima really runs at the same time in the peak.',
          ],
          ask: ['r4'],
        },
        {
          id: 'group',
          model: { id: 'eng.gridplanning.demand.group', after: 0 },
          title: 'Bigger group, lower peak',
          teach: [
            'The factor falls as the group grows (rules of thumb that differ per grid operator). One home briefly peaks at about 5 to 8 kVA, when oven, kettle and dishwasher run together. Ten homes together sit at about 2 to 3 kVA per home.\n\nFrom about a hundred homes, at the distribution substation or above, planners used 1 to 1.5 kVA for a gas-heated home: the after-diversity peak per home. That is why a primary substation sees a lower peak per home than an LV cable.',
          ],
          why: [
            'With few homes, a single big user can set the peak. The more homes, the more one home’s spikes are averaged out by the quiet moments of another, so the peak per home falls.',
          ],
          simpler: [
            'Think of rain on a roof. On a tile a shower can hit hard for a moment, but across the whole roof hard and soft drops average out. Homes work the same way: a home shoots up briefly, a big group together gives a flatter peak per home.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'categories',
          title: 'Each category has its own factor',
          teach: [
            'New appliances each have their own factor, so planners work per category. Heat pumps almost all run on a cold evening: factor 0.8 to 1. 11 kW chargers without smart charging: about 0.2 to 0.3 in a street. Solar panels all feed in at once on a sunny afternoon.\n\nA 2025 smart-meter study for RVO and Netbeheer Nederland, the grid operators’ association, measured about 2.3 kW per all-electric home after diversity; planners add margin for colder winters.',
          ],
          why: [
            'Each kind of appliance follows its own rhythm: a heat pump reacts to the weather, so to all homes at once, a charge point to when people get home. The more appliances share a cause, the higher their factor.',
          ],
          simpler: [
            'Think of a stretch of beach. When the sun breaks through, all bathers jump in the water together, because the weather is the same for everyone. A picnic starts spread out, because everybody has their own time. So a planner counts appliances that react to the same weather more heavily.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'levels',
          title: 'Large customers and grid levels',
          teach: [
            'Large customers count differently: with their contracted transport capacity, the capacity the grid operator agreed with them, times a factor of their own, because they don’t all peak at once either. An office district peaks in the daytime, a residential area in the evening; together on one station that gives a lower peak than the sum.\n\nThe factor applies per grid level: LV cable, distribution substation, MV feeder, primary substation. Each step up smooths the peaks further.',
          ],
          why: [
            'Each layer feeds more customers, and they peak at different moments. An office peaks by day and a residential area in the evening, so the peaks sit side by side and the total is lower than the separate peaks added.',
          ],
          simpler: [
            'A cleaning crew that serves an office, a school and a sports hall need not plan for the busiest moments of all of them at once, because they are full at different hours. In the same way a shared part of the grid peaks lower than the separate peaks added up, and each level dampens the peaks further.',
          ],
          ask: ['r0'],
        },
        {
          id: 'pitfalls',
          title: 'Pitfalls and the sharp question',
          teach: [
            'Pitfalls: copying factors from an old district to one with heat pumps, or using one number per home while the mix changes. Smart meters now give real, summed profiles per street, but only within the limits of privacy.\n\nExperts argue about how fast smart charging will lower the factor for chargers. A sharp question: “Which simultaneity per category are we assuming here, and at which grid level?”',
          ],
          why: [
            'A factor belongs to a certain mix of appliances and a certain group size. If the mix changes, for example through heat pumps, the old number no longer holds, because it was measured on behaviour that is gone.',
          ],
          simpler: [
            'You do not simply copy a soup recipe for a family to a canteen. It stops being right when the guests eat other portions. In the same way a factor from an old neighbourhood is useless when the mix of appliances changes. So always ask what the number was made for.',
          ],
          example: {
            kind: 'worked',
            text: 'A new estate gets 120 all-electric homes. The planner uses a factor per category: 1.5 kVA per home after diversity for base use, 3 kW heat pumps with factor 0.9 on a cold evening, and 60 chargers of 11 kW with factor 0.25. That gives 180 kVA for base use, 324 kVA for the heat pumps and 165 kVA for the chargers (kW and kVA roughly equal here).\n\nTogether that is 669 kVA: 106% of a 630 kVA distribution substation. With smart charging the chargers’ factor drops to 0.1; then 570 kVA is left, 90%. So the choice for smart charging decides whether one station is enough.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “On the cable we count three kVA per house, on the station one and a half: the more houses, the less they peak together.”',
      recall: [
        {
          q: 'A transformer feeds a housing area and an office area. The homes use 400 kW at their busiest moment, and so do the offices. Still the transformer never has to supply 800 kW. Why not?',
          options: ['Offices use far less per square metre than homes', 'A transformer has to handle the average, not the peak', 'The offices are busy by day, and the homes mainly in the evening', 'The grid operator has lowered the contract of both areas'],
          answer: 'The offices are busy by day, and the homes mainly in the evening',
          why: 'You may add peaks only if they fall at the same moment. At four in the afternoon the offices run, at six in the evening the homes cook. So together the transformer stays well below 800 kW, and it can be smaller.',
        },
        {
          q: 'In a neighbourhood not everything is on at once. A planner wants to know how much coincides at the busiest moment. What fits each of these four?',
          kind: 'match',
          pairs: [
            ['Heat pumps on a cold evening', 'Almost all at once'],
            ['11 kW chargers without smart charging', 'About a quarter at once, because cars come home at different times'],
            ['Solar panels on a sunny afternoon', 'All at once, but then they send power back'],
            ['One home at its busiest moment', 'Briefly about 5 to 8 kW, with oven, kettle and dishwasher on together'],
          ],
          why: 'A cold evening is cold for everyone, and a sunny afternoon is sunny for all roofs. Such things coincide. Charging cars and cooking everyone does at their own moment. That is why a planner looks at each kind of device separately.',
        },
        {
          q: 'A planner uses a lower peak per home when looking at thousands of homes together than at one street. Why?',
          options: ['Thousands of homes share a bigger transformer, and that absorbs peaks', 'The more homes, the smaller the share that peaks at the same moment', 'On the way to many homes less power is lost per home', 'In a large group of homes a home uses less per year'],
          answer: 'The more homes, the smaller the share that peaks at the same moment',
          why: 'In a large group the peaks average out, unless everyone does the same thing at once. After the England against West Germany penalty shoot-out in 1990, British demand jumped by 2,800 MW: more than a million kettles.',
        },
        {
          q: 'Researchers measured a peak of 2.3 kW per home in new homes with a heat pump. That was in a mild winter. A planner still uses more for such homes. Why?',
          options: ['Because meters in homes show too little at a peak', 'Because the grid must also hold in a much colder winter', 'Because the peak per home gets bigger when more homes are added', 'Because he may pass on the cost of a heavier cable'],
          answer: 'Because the grid must also hold in a much colder winter',
          why: 'A measurement tells what happened in that one winter. A cable lies there for decades, and one day a hard winter comes. Then the heat pumps run longer and more often together, just when nobody can do without heating.',
        },
        {
          q: 'A hundred homes together can use 1,000 kW. At the busiest moment they use 100 kW together. A planner calls that a simultaneity factor of 0.1. What is right about such a factor? Select all that apply.',
          kind: 'all',
          options: ['It is higher if there are more homes in the group', 'You divide the peak of the group by the separate peaks together', 'It can go above 1 when it is very cold', 'At 0.1, a tenth of everything is in use at the busiest moment'],
          answers: ['You divide the peak of the group by the separate peaks together', 'At 0.1, a tenth of everything is in use at the busiest moment'],
          why: '100 divided by 1,000 is 0.1. Above 1 is impossible: the group can never use more than all the homes together can. And with more homes the factor drops, because the bigger the group, the more the peaks are spread over the evening.',
        },
        {
          q: 'A planner knows how much power a home in an old neighbourhood needs at the busiest moment. He wants to use that number for a new neighbourhood without gas too. What is the best thing a colleague can say?',
          options: ['“Good, but add a quarter to that number, to be safe.”', '“Good, because new homes use power more economically.”', '“Rather take the average of a few old neighbourhoods.”', '“Work out separately what the heat pumps need together.”'],
          answer: '“Work out separately what the heat pumps need together.”',
          why: 'Without gas everyone heats with electricity. Homes cook and do the washing at their own moments, but on a cold evening almost all heat pumps run together. An old number is then much too low, and adding a quarter is a guess. Calculating per kind of device shows where the peak comes from.',
        },
      ],
      practice: [
        {
          q: 'A planner divides the peak of a group of homes by the number of homes. Put the groups in order, from the highest to the lowest peak per home.',
          kind: 'order',
          items: [
            'One home, with oven, kettle and dishwasher all on',
            'Ten homes together',
            'A hundred homes on a distribution substation',
          ],
          why: 'One home can briefly have everything on at once: 5 to 8 kW. In a group of ten there is always someone doing nothing, which leaves 2 to 3 kW per home. With a hundred homes that is only 1 to 1.5 kW.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator in a meeting about a new estate of 400 homes without gas. The developer has written “400 × 17 kVA = 6.8 MVA” in his plan and is shocked by the cost of eleven distribution substations.',
        ask: 'How do you help get the conversation onto the right number?',
        model: 'I would explain that the grid is not built for the sum of all connections but for the peak after diversity. Then I would ask the grid planner which factor he uses per category: base use, heat pumps, chargers. And I would ask the developer whether smart charging can go into the sales contracts, because that lowers the chargers’ peak the most.',
        rubric: [
          'Explains that the grid is designed for the combined peak, not the sum',
          'Asks for the factor per category',
          'Looks for a measure that lowers the peak, such as smart charging',
        ],
      },
      sayIt: 'Explain to a developer in 60 seconds why 400 connections of 17 kVA don’t need 6.8 MVA of grid.',
      terms: [
        { term: 'Simultaneity', def: 'The share of everyone’s maximum load that occurs at the same moment.' },
        { term: 'Coincidence factor', def: 'A group’s combined peak divided by the sum of the individual peaks; it falls as the group grows.' },
        { term: 'After-diversity peak', def: 'The share of the group peak you count per home; traditionally 1 to 1.5 kVA for a gas-heated home.' },
        { term: 'Contracted transport capacity', def: 'The maximum kW the grid operator has agreed to transport for a connection.' },
      ],
    },
    {
      id: 'eng.gridplanning.loadflow',
      gist: 'A load flow gives current per cable and transformer and voltage per point; one feeder can be full while the station has room.',
      film: 'eng.gridplanning.loadflow',
      title: 'Load flow in plain words',
      pre: [
        {
          q: 'Two identical cables carry the same current: one lies in moist soil, the other in dry soil. Which gets too hot first?',
          options: ['Both equally fast, because the current decides the heat', 'The one in moist soil, because water makes the cable hotter', 'The one in dry soil, because the heat escapes less easily', 'Neither, because cables are not affected by the soil'],
          answer: 'The one in dry soil, because the heat escapes less easily',
          why: 'Current heats the cable and the heat has to go into the ground. Dry soil carries heat away poorly, so that cable overheats sooner.',
        },
      ],
      parts: [
        {
          id: 'question',
          title: 'What a load flow answers',
          teach: [
            'A load flow, or load-flow calculation, answers one question: with all demand and generation at a given moment, what current flows through every cable and transformer, and what voltage does every point in the grid get? Dutch grid planners run it in tools such as Vision or PowerFactory.\n\nPer asset you get two numbers: the loading, the current as a % of what the asset may carry, and the voltage as a % of nominal. Red is above 100% or outside the voltage band.',
          ],
          why: [
            'A load flow solves the laws of current and voltage for the whole grid at once: what one customer uses or generates has to travel through the cables. So you get a current per cable and a voltage per point.',
          ],
          simpler: [
            'Think of the water mains of a city. If you know where every tap is open and where the water enters the city, you can work out how much water runs through each pipe and what pressure each tap gets. A load flow does that for current and voltage in the grid.',
          ],
          film: true,
          ask: ['r4'],
        },
        {
          id: 'rating',
          title: 'Rating of cable and transformer',
          teach: [
            'Every cable and transformer has a rating: the current it can carry continuously without overheating. For a cable that depends on cross-section, soil type, soil temperature and nearby cables (see Transformers and cables).\n\nRule of thumb: a common aluminium MV cable (medium voltage, 10 or 20 kV) carries roughly 250 to 300 A, at 10 kV about 4 to 5 MVA. MVA (apparent power) is close to MW for most equipment. Current: I = S / (√3 × U), so 2.5 MVA at 10 kV is about 144 A.',
          ],
          why: [
            'Current through a cable heats it, and that heat has to go into the ground. A cable in dry soil or with neighbours beside it loses its heat poorly and overheats sooner, so it can carry less current.',
          ],
          simpler: [
            'An electric heater in a small cupboard gets much hotter than in the open air, because the heat cannot get away. A cable works the same. If the ground is dry or warm cables lie next to it, less current may flow. That is its rating.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'voltage',
          title: 'Voltage and the voltage band',
          teach: [
            'Voltage. Current through a cable’s resistance costs voltage along the way (voltage drop). Long, heavily loaded feeders end low on a winter evening; streets full of solar panels rise on a sunny afternoon.\n\nAt the customer, LV (low voltage) must stay within 230 V ±10%, so 207 to 253 V: that is the voltage band. Each week 95% of the ten-minute averages must be inside it, and none may be above 253 V. If the voltage gets too high, solar inverters switch themselves off. The planner splits the band between the MV and the LV part of the grid.',
          ],
          why: [
            'Every metre of cable has resistance, and current through resistance costs voltage. With consumption the voltage at the end is lower; with feed-in the current pushes the other way and the voltage at the end rises.',
          ],
          simpler: [
            'Think of a long garden hose with the tap at the end open. The more water flows through, the more pressure is lost on the way and the weaker the jet at the end. Voltage falls the same way along a long, heavily loaded cable, and it has to stay within the band.',
          ],
          ask: ['r2'],
        },
        {
          id: 'feeder',
          title: 'One feeder can be full',
          teach: [
            'A feeder is one outgoing MV cable route from a substation, with the MV stations on it. The station transformer carries the sum of all its feeders, and they don’t peak together. One feeder with a new business park or three solar farms sits at 100% while the rest sit at 40%.\n\nSo green on the public capacity map at station level doesn’t mean there is room at your address. A planner looks at the station, the feeder and the voltage at the end.',
          ],
          why: [
            'A substation feeds many feeders that each peak at another moment or through other customers. The substation sees the sum, but a feeder with a lot of new load can reach its own limit while the substation still has room.',
          ],
          simpler: [
            'Think of a canteen with many serving hatches. There is enough food in the kitchen, but at the hatch everyone wants, the queue jams. In the same way a substation can have room while a feeder is already full: the room counts per cable, not as an average.',
          ],
          ask: ['r3'],
        },
        {
          id: 'moments',
          title: 'The two worst moments',
          teach: [
            'Two worst moments: the winter evening peak (heat pumps, chargers, little sun) for offtake, taking power from the grid; and a sunny spring afternoon with low demand for feed-in, putting power onto the grid.\n\nSame grid, two problems: offtake congestion and feed-in congestion. Whether those two moments are too cautious is covered in the lesson on time series. Ask in every planning meeting: “What is decisive here, offtake or feed-in?”',
          ],
          why: [
            'The grid must cope with both extremes. With high demand the voltage at the customer falls; with much generation the current reverses and the voltage rises. Each extreme tests another part of the design.',
          ],
          simpler: [
            'A bridge must not only carry the heaviest traffic, it must also survive the hardest frost, when the material shrinks. Every load needs its own check. So a planner tests the grid on the cold winter evening and on the sunny afternoon: each moment has its own problem.',
          ],
          example: {
            kind: 'worked',
            text: 'A 10 kV feeder, rated 300 A, peaks at 210 A on a winter evening. The HV/MV station above it has 80 MVA of transformers and peaks at 45 MVA. A food factory at its end asks for 2.5 MVA extra offtake, mostly in the evening. Sales says: “The station is barely half full.”\n\nThose 2.5 MVA are about 144 A. The feeder then peaks at 354 A, 118% of its rating: the feeder is the limit, not the station. Then check the voltage at the end. Options: move the normally open point so the neighbouring feeder takes some over, a dedicated cable from the station, or offer the 2.5 MVA non-firm or outside the evening peak until reinforced.',
          },
          ask: ['r5', 'c0', 'c1'],
        },
      ],
      said: 'What engineers say: “The station has room, but that feeder is at 95% in the winter peak and the voltage at the end is already at the limit.”',
      recall: [
        {
          q: 'A power cable has been in the ground for years and does not get too warm. Now three other cables are laid right next to it, which get warm too. The same current still flows through the old cable. What changes for that cable?',
          options: ['It can take less current, because the ground around it gets warmer', 'More current goes through it, because the neighbours push it in', 'Nothing, because what a cable can take depends on thickness and soil', 'Nothing, because the customers on that cable ask no more than before'],
          answer: 'It can take less current, because the ground around it gets warmer',
          hint: 'A cable gets warm from the current. Where does that heat have to go?',
          why: 'A cable has to lose its heat to the ground. If that ground is already warm from the neighbours, that works less well. The same current can then suddenly be too much. How much a cable can take is called its rating. So that also depends on what lies next to it.',
        },
        {
          q: 'A big power cable in the neighbourhood can take 250 to 300 amps. A new factory needs 173. What does that mean for the cable?',
          options: ['There is still plenty of room, because this is less than a quarter', 'This does not fit, because it is far more than the cable can take', 'This one customer already takes up more than half of the cable', 'This just does not fit, because it is slightly more than the cable takes'],
          answer: 'This one customer already takes up more than half of the cable',
          why: '173 of the 300 is already 58%, and of the 250 even 69%. A lot of homes and shops are on such a cable as well. So one big customer can decide whether a new cable is needed. The power here is 3 MVA, at 10,000 volts.',
        },
        {
          q: 'In a new housing area every roof has solar panels. On sunny afternoons the inverters keep switching themselves off: the boxes that make solar power fit for the socket. What is the most likely cause?',
          options: ['The homes then use too much power for the transformer', 'The voltage in the street rises too high', 'The cables in the street were chosen too thick', 'There is a fault in the big substation'],
          answer: 'The voltage in the street rises too high',
          why: 'All the roofs push power into the cable at the same moment, and that pushes the voltage up. Above about 253 volts an inverter switches itself off, to protect the appliances in the home. A little later it tries again.',
        },
        {
          q: 'Twelve cables run into the city from a big transformer station. One cable is overloaded, and yet the station itself still has room. How can that be?',
          options: ['The station may be overloaded for a shorter time than a cable', 'A cable can take more than the transformers in the station', 'A station has a fixed limit, and a cable does not', 'One cable is busy while little current flows through the others'],
          answer: 'One cable is busy while little current flows through the others',
          why: 'The station supplies the sum of all cables at that moment. If one cable has a big factory and the others mainly homes, that one cable is full while the total is modest. So a bigger transformer does not solve this.',
        },
        {
          q: 'A planner has a computer work out how the current flows through a neighbourhood. Such a calculation is called a load flow. What does the computer tell him afterwards? Select all that apply.',
          kind: 'all',
          options: ['How many customers are on a cable', 'How full a cable or transformer is', 'How big the chance is that a cable breaks', 'Whether the voltage at the customers stays right'],
          answers: ['How full a cable or transformer is', 'Whether the voltage at the customers stays right'],
          why: 'The calculation is about current and voltage, so those two come out. How many customers there are is something you have to put in yourself. And whether a cable breaks depends on wear and digging; this calculation knows nothing about that.',
        },
        {
          q: 'A planner looks at a neighbourhood at three different moments. Which problem can arise at each moment?',
          kind: 'match',
          pairs: [
            ['A cold winter evening, with all heat pumps on', 'The homes ask for more power than the grid can bring'],
            ['A sunny spring afternoon, while hardly anyone is home', 'The roofs supply more power than the grid can carry off'],
            ['A sunny afternoon, at the end of a very long cable', 'The voltage at the last home gets too high'],
          ],
          why: 'The same grid can fill up in two ways: through use and through generation. If you calculate only the winter evening, you miss the sunny afternoon. And in a long cable you get complaints about the voltage, even when the cable itself is far from full.',
        },
      ],
      practice: [
        {
          q: 'A factory asks for extra capacity. With it the cable feeder would reach 118% of what it may carry, while the station above it is half full. What is the planner’s best next step?',
          options: ['Have a heavier transformer installed in the station', 'Check the voltage at the end and look for options for the feeder', 'Reject the request, because a feeder above 100% cannot take more', 'Wait for the next winter peak and measure again'],
          answer: 'Check the voltage at the end and look for options for the feeder',
          why: 'The feeder is the limit, not the station. The planner also checks the voltage at the end and looks for options: moving the open point, a dedicated cable or offering the request non-firm. A heavier transformer does not help the feeder.',
        },
        {
          q: 'A factory asks for extra capacity on a medium-voltage feeder. The planner checks whether the feeder can carry it. Put the steps in order.',
          kind: 'order',
          items: [
            'Determine the extra current of the request',
            'Add it to the feeder’s peak',
            'Compare the result with the feeder’s rating',
          ],
          why: 'First the extra current, then the feeder’s new peak, and then the check against the rating. The voltage at the end is checked alongside.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator such as Enexis, on a project about connection lead times. An account manager is frustrated: “The public capacity map shows our area as available, but grid planning says no to this customer. Customers think we’re hiding something.”',
        ask: 'What do you ask the grid planner to make that gap explainable?',
        model: 'I would ask at what level the map shows capacity: only the substation, or the feeders too? Then: what is the limit for this customer, the feeder loading or the voltage at the end, and in which situation, offtake or feed-in? If the map only shows stations, the account managers need one sentence to explain that to customers, and maybe the map needs a warning that feeders can be full.',
        rubric: [
          'Asks at which grid level the capacity map shows room',
          'Asks which asset and which situation (offtake or feed-in) is decisive',
          'Turns the answer into something account managers can tell customers',
        ],
      },
      sayIt: 'Explain to a new account manager in 60 seconds why a station with room can still mean no for a customer.',
      terms: [
        { term: 'Load flow', def: 'A calculation of the currents and voltages in every part of the grid at a given moment.' },
        { term: 'Rating', def: 'The current a cable or transformer can carry continuously without overheating.' },
        { term: 'Loading', def: 'The current a cable or transformer has to carry; in a load flow given as a % of its rating.' },
        { term: 'Voltage band', def: 'The allowed range at the customer: 230 V ±10% on LV, so 207 to 253 V.' },
        { term: 'Feeder', def: 'One outgoing MV cable route from a substation, with the MV stations on it.' },
        { term: 'Feed-in', def: 'Putting power onto the grid, from solar panels, wind turbines or batteries; the opposite of offtake.' },
      ],
    },
    {
      id: 'eng.gridplanning.forecast',
      gist: 'A forecast adds measured peak, committed capacity times the realisation factor, autonomous growth and scenario growth; the first year over the limit is the bottleneck.',
      title: 'Forecast per station: from scenario to bottleneck',
      pre: [
        {
          q: 'A transformer station supplied 36 MVA at the busiest moment last year and can handle 45. New customers have been promised 6 MVA but do not use it yet. What should a planner reckon with for the coming years?',
          options: ['With 36, plus part of the promised 6, plus growth at the old customers', 'With 36, because that is what was really measured', 'With 45 plus the promised 6, because together that is the maximum', 'With 36, plus the applications from the whole region, to be safe'],
          answer: 'With 36, plus part of the promised 6, plus growth at the old customers',
          why: 'The 36 is a good start, but it will not stay that way: the new customers will start running, and the old ones buy heat pumps and cars. If you leave that out, 9 MVA seems free that will soon be gone.',
        },
      ],
      parts: [
        {
          id: 'layers',
          model: { id: 'eng.gridplanning.forecast.layers', after: 0 },
          title: 'The layers of a station forecast',
          teach: [
            'A planner builds a station forecast in layers. First the measured peak, corrected for temperature and cleaned of switching after faults. On top come the capacity promised to customers who are still building. Then autonomous growth: existing customers who use a bit more each year.\n\nFinally growth from scenarios: heat pumps, chargers and solar panels per district, from municipal heat plans and the regional energy strategies (RES).',
          ],
          why: [
            'Each layer has its own source and uncertainty: what is measured is fixed, what is promised probably comes, what follows from scenarios is an expectation. Keeping them apart shows where the forecast is certain.',
          ],
          simpler: [
            'A building drawing of a house starts with what already stands, adds the permitted extension on top, and finally the plans the residents still have. Each layer is less certain. A planner builds a forecast the same way: measurement as the base, then commitments, then growth.',
          ],
          ask: ['r0'],
        },
        {
          id: 'scenarios',
          title: 'National scenarios per station',
          teach: [
            'Those scenarios come nationally from Netbeheer Nederland. Its Scenarios Edition 2025, the basis for the 2026 investment plans, build on II3050 and have four pictures: Steady Middle Course (our translation of the Dutch name), the expected path based on trends and policy, plus three explorations around it.\n\nPlanners spread those national numbers over districts and stations, for example with the Energy Transition Model (ETM). Each grid operator chooses which scenario it uses in its plan.',
          ],
          why: [
            'Nobody knows how fast people will buy heat pumps and cars, so coherent stories about the future are chosen. A scenario keeps its assumptions together, so that all grid operators can plan from the same picture and differences stay explainable.',
          ],
          simpler: [
            'A travel agency lays different routes side by side: along the coast, through the mountains, past the lakes. It does not say which you will drive, but each route is a coherent plan. The national scenarios do the same, each a picture of the future, and a grid operator picks a scenario to plan with.',
          ],
          ask: ['r4'],
        },
        {
          id: 'promises',
          title: 'Promised is not built',
          teach: [
            'Not everything promised arrives. Planners therefore use a realisation factor: the share of promised capacity that is expected to be really used, often somewhere between half and three quarters (rule of thumb; each operator picks its own value). Use it or lose it, a rule, takes unused capacity back.\n\nOne large request, such as a data centre or an electrolyser, doesn’t count as a growth percentage but as a separate step in the year it connects.',
          ],
          why: [
            'A commitment is a right, not a building permit or a running business. Customers often ask for more than they build or use, so a planner counts only part of it. A large project arrives as a jump.',
          ],
          simpler: [
            'A wedding organiser knows that not everyone who accepts will come. The planning therefore assumes fewer guests than acceptances. A planner counts only part of the promised capacity the same way. A big party is counted separately, on the day it arrives.',
          ],
          ask: ['r3'],
        },
        {
          id: 'exceedance',
          title: 'The year of exceedance',
          teach: [
            'The output per asset and per scenario is the year of exceedance: the first year the forecast goes above the limit. That becomes a bottleneck in the investment plan.\n\nThe distance between the low and the high scenario shows how uncertain that year is. If they are far apart, no-regret steps (steps that pay off in every scenario) are extra valuable.',
          ],
          why: [
            'If you put the growth line of the forecast against the fixed limit of an asset, they cross in a certain year. If growth differs per scenario, that crossing moves, and the distance between them is the uncertainty.',
          ],
          simpler: [
            'A child grows along the marks on a door frame. The mark where the child touches the top of the frame is the moment they can no longer walk under it. If they grow fast or slowly, that moment comes sooner or later. That is how you find the year an asset is full.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'pitfalls',
          title: 'Pitfalls in the forecast',
          teach: [
            'Pitfalls: double counting, when charging hubs sit in the queue and in the scenario growth; a mild winter as the base; looking only at offtake while feed-in binds first. In April 2026 the ACM, the Dutch regulator, wrote that it is understandable that grid operators plan for the scenario that asks most of their grid, but that this risks investing more than needed.\n\nA sharp question: “Which part of this growth is promised, which part scenario, and are we counting anything twice?”',
          ],
          why: [
            'Each source of growth may already contain the same demand: a promised charging hub is also in the scenario with more cars. Add both and you count the same cars twice; your base decides the outcome.',
          ],
          simpler: [
            'A bird count that notes a bird from every lookout counts the same bird again and again. Growth goes the same way: a charging hub that is in the queue and also in the scenario then counts again without reason. So ask which source each piece of growth comes from.',
          ],
          example: {
            kind: 'faded',
            text: 'A substation has a firm capacity of 40 MVA. The measured peak, temperature-corrected, is 31 MVA in 2026. Promised to customers still building: 8 MVA, with a realisation factor of 75%: that counts for 6 MVA, so 37 MVA in 2026. Autonomous growth: 0.5 MVA a year. The high scenario adds 1.5 MVA a year for heat pumps from 2027, the low scenario 0.5 MVA.\n\nIn the high scenario the station grows by 2 MVA a year and stands at 41 MVA in 2028, above the limit. In the low scenario that is 1 MVA a year and it only happens in 2030. If everything promised counts, it already happens in 2027.',
            ask: 'What would you do now?',
            reveal: 'The year of exceedance depends as much on the assumption about the promises as on the scenario: 2028 or 2030, and 2027 if everything comes. Show both sensitivities and ask account management which promises will really be built. Only then is the year sharp enough to decide when the expansion must start.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'What engineers say: “In the high scenario it is full in 2028, in the low one in 2030. But if all those promises really come, it’s next year.”',
      recall: [
        {
          q: 'A planner predicts how busy a station will be in ten years. He adds up three things: the measured peak of now, what has been promised to new customers, and the expected growth. What is right about that? Select all that apply.',
          kind: 'all',
          options: ['“Growth” is about new customers who still have to be connected', 'The peak of now is measured, the growth remains an expectation', 'A promise counts only in part, because some use less', 'You add promise and growth together as one number, which is clearest', 'If you keep the three apart, you see what is certain and what is not', 'You first correct the measured peak for a mild or hard winter'],
          answers: ['The peak of now is measured, the growth remains an expectation', 'A promise counts only in part, because some use less', 'If you keep the three apart, you see what is certain and what is not', 'You first correct the measured peak for a mild or hard winter'],
          why: 'The growth comes from existing customers, for example through heat pumps. If you threw everything together, you would no longer see which part is fixed and which part is an expectation. And after a mild winter the measured peak is too low to start from.',
        },
        {
          q: 'A station fills up in 2028 if power use grows fast, and in 2030 if it grows slowly. What use are those two years to a planner?',
          options: ['He can forget 2030, because assuming the earliest year is safer', 'He sees how uncertain it is, and starts with steps that are right in both', 'He can calculate with 2029, because that is right in the middle', 'He sees there is a mistake, because a station has just one such year'],
          answer: 'He sees how uncertain it is, and starts with steps that are right in both',
          why: 'Nobody knows how fast people will buy heat pumps. Two years show honestly how much that matters. Buying land early is useful in both cases. Building can wait until you see which way it goes.',
        },
        {
          q: 'Power use can grow fast or slowly. A planner assumes fast growth for all stations. What is the biggest risk?',
          options: ['That he can no longer use last year’s peak', 'That the stations fill up much later in his plan than in reality', 'That stations get built that will stand half empty', 'That customers on the waiting list lose their place'],
          answer: 'That stations get built that will stand half empty',
          why: 'Fast growth is possible, but not certain. If you build for the fastest everywhere, some stations will be half empty later, and the crews were needed more elsewhere. So compare a fast and a slow path, and start with steps that are right in both.',
        },
        {
          q: 'A data centre applies for as much power as a small town. It opens in three years. A planner predicts how busy the station will get in the coming ten years. How does he include the data centre?',
          options: ['As slightly faster growth, a few percent extra per year', 'He leaves it out, because large customers are in the national outlook', 'In ten equal pieces, spread over the coming ten years', 'As one big jump, in the year in which it opens'],
          answer: 'As one big jump, in the year in which it opens',
          why: 'A neighbourhood grows home by home, but a data centre switches on in one go. If you spread that over ten years, the station seems to fill up only much later, and the new transformer comes too late.',
        },
        {
          q: 'How much power will be needed later? Grid operators use national scenarios: worked-out pictures of the future, one of which is called Steady Middle Course. What is true about them? Select all that apply.',
          kind: 'all',
          options: ['Grid operators must use the same scenario by order of the ACM', 'Steady Middle Course is based on today’s trends and policy', 'Planners spread the national figures over neighbourhoods and stations', 'A grid operator chooses for itself which scenario it uses in its plan'],
          answers: ['Steady Middle Course is based on today’s trends and policy', 'Planners spread the national figures over neighbourhoods and stations', 'A grid operator chooses for itself which scenario it uses in its plan'],
          why: 'Planners spread the national figures over neighbourhoods and stations, so they see where it gets tight. Steady Middle Course is the expected course based on trends and policy. The ACM prescribes no scenario: each grid operator chooses.',
        },
      ],
      practice: [
        {
          q: 'New customers have been promised 8 MVA together on a station. Nobody knows how much they will really use. A planner wants to predict in which year the station is full. What is the best way to count those 8 MVA?',
          kind: 'best',
          options: ['In full, so that he is at least not too late with building', 'Not yet, and he adjusts it once the customers are running', 'In part, and he also shows the year for a different part', 'Like the next station: customers there used half'],
          answer: 'In part, and he also shows the year for a different part',
          close: 'In full, so that he is at least not too late with building',
          why: 'How much customers will use is an assumption. If you show two assumptions side by side, everyone knows how certain the year is. Counting it in full is right if the contracts are signed and building has started, but otherwise you may build for nothing.',
        },
        {
          q: 'Three planners predict how full a station will get, and each makes a mistake. What goes wrong because of it?',
          kind: 'match',
          pairs: [
            ['He counts a new charging plaza with the applications, and again with the growth', 'The station seems full sooner than it really is'],
            ['He starts from the peak of a very mild winter', 'The station seems to have room longer than it really has'],
            ['He looks only at use, while many solar panels are being added', 'The station fills up on a sunny afternoon, and nobody saw it coming'],
          ],
          why: 'The first builds too early and the other two too late. Too early costs money and crews that are needed elsewhere, too late means customers have to wait. That is why a colleague checks the assumptions, and not only the sum.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator on a project to improve the forecasts for the investment plan. Every region uses a different realisation factor for promises, from 50% to 100%, and nobody remembers why.',
        ask: 'What do you propose to straighten this out?',
        model: 'I would first look back: of the promises from three to five years ago, what share is really used now, per customer type? That gives a measured realisation factor instead of a feeling. Then I would propose agreeing one factor per customer type, with its basis written down, and updating it every year. Large requests I would keep separate and assess one by one.',
        rubric: [
          'Wants to measure the factor from old promises instead of assuming it',
          'Proposes a shared, documented factor per customer type',
          'Keeps large single requests separate',
        ],
      },
      sayIt: 'Explain to an alderman in 60 seconds why the station is full on paper while the meter still shows room.',
      terms: [
        { term: 'Autonomous growth', def: 'The yearly growth in use by existing customers, apart from new requests and scenarios.' },
        { term: 'Steady Middle Course', def: 'The Netbeheer Nederland scenario (Edition 2025) that follows the expected course of the energy transition based on trends and policy.' },
        { term: 'Realisation factor', def: 'The share of promised capacity that is expected to be really used.' },
        { term: 'Year of exceedance', def: 'The first year in which an asset’s forecast in a scenario goes above its limit.' },
      ],
    },
    {
      id: 'eng.gridplanning.timeseries',
      gist: 'A time series runs every hour of the year and shows how often and by how much a limit is exceeded, not just the peak.',
      title: 'Time series and hosting capacity',
      pre: [
        {
          q: 'A planner calculates a street cable for one moment: the coldest evening of the year, with all heat pumps on. The cable turns out to be overloaded then. What does he not know yet?',
          options: ['Nothing, because the heaviest moment is what counts', 'How much the digging will cost per metre of street', 'Whether that happens 3 hours a year, or 300 hours', 'Whether the voltage at the last home gets low'],
          answer: 'Whether that happens 3 hours a year, or 300 hours',
          why: 'That matters a lot for the solution. If it is a few hours a year, you may be able to turn down the charge points for a while. If it is hundreds of hours, you need a thicker cable. For that you have to calculate all the hours of the year.',
        },
      ],
      parts: [
        {
          id: 'series',
          title: 'All hours of the year',
          teach: [
            'The classic method calculates two snapshots: the winter evening for offtake and the sunny afternoon for feed-in, with fixed simultaneity. That is safe, but often too cautious.\n\nA time-series load flow runs the load flow for all 8,760 hours or 35,040 quarter-hours of a year, with a profile per connection type. Per asset you then get the exceedance duration (how many hours) and the energy above the limit, readable in the load duration curve: all hours of the year sorted from highest to lowest load.',
          ],
          why: [
            'A snapshot looks at the worst moment, which seldom occurs. Calculate all hours and you see how often and how long a limit is really reached, and how much margin was in the assumption.',
          ],
          simpler: [
            'A shopkeeper notes only the busiest minute of a Saturday and assumes it is always that busy. Only with the counts of all hours does it turn out it was busy only briefly. The calculation of all hours likewise shows how often and how long a limit is really reached.',
          ],
          ask: ['r2'],
        },
        {
          id: 'draws',
          title: 'Draws and percentiles',
          teach: [
            'The profiles come from summed smart-meter data, from standard profiles per customer type and from models: heat pumps that follow the outdoor temperature, car charging sessions.\n\nA probabilistic load flow goes further: it draws hundreds of times at random who has a heat pump or car and when it charges, and calculates each draw. You get a distribution of the peak. Planners then pick a percentile, for example the 95th: the peak that is not exceeded in 95% of the draws.',
          ],
          why: [
            'Who has a heat pump and when a car charges is chance. By drawing at random hundreds of times you see how the peak turns out in practice, and with a percentile you choose how careful to be.',
          ],
          simpler: [
            'Someone throws dice again and again to see how often a high total comes up. After many throws it shows which total you almost never exceed. The planner likewise draws at random who has a heat pump, calculates each draw, and picks a safe outcome from the series.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'hosting',
          title: 'Hosting capacity',
          teach: [
            'Hosting capacity is how much extra feed-in or offtake can be added at a point before a limit is hit: rating, voltage band or protection. At the end of a long feeder it is usually lowest, because there the voltage leaves the band first during feed-in.\n\nThe public capacity map is a coarse version per station; hosting capacity per feeder or per cable is finer.',
          ],
          why: [
            'A point has several limits: current that heats the cable, voltage leaving the band, protection that does not trip. The strictest limit decides what can be added, at the end of a long feeder often the voltage.',
          ],
          simpler: [
            'Think of a canal with a lock. A ship has to get through the shallowest spot and the narrowest lock gate. That strictest limit decides how big a ship may be. Hosting capacity is the same: how much can be added before a limit in the grid is reached.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'value',
          title: 'What it yields and needs',
          teach: [
            'What it delivers: often a limit turns out to be hit only a few hours a year, and then flexibility is cheaper than reinforcement. What it needs: a correct network model in the GIS and good measurement data.\n\nAnd a reference year: the weather year you calculate with. A mild year underestimates heat pumps; many grid operators choose a cold year, for example a winter that occurs once in ten years.',
          ],
          why: [
            'A model shows that a limit is reached only briefly; then the grid need not be heavier, only relieved. The model is only as good as its data: an error in the GIS or a missing meter shifts the outcome.',
          ],
          simpler: [
            'A diary looks full, until you see that appointments overlap only at rare moments. Then you do not hire an assistant, you move an appointment. The calculation shows in the same way that a limit is seldom reached. That only works if the diary is right.',
          ],
          ask: ['r4'],
        },
        {
          id: 'risk',
          title: 'How much risk do you take?',
          teach: [
            'Experts argue about how much risk the 95th percentile takes: in one case in twenty the real peak is above it, and who carries that? Supporters say worst-case planning digs up streets years too early; opponents point to the first really cold week.\n\nPitfall: a fine model on poor network data. A sharp question: “Which percentile, which reference year, and what happens in the worst hour?”',
          ],
          why: [
            'A percentile chooses a chance: whoever takes the 95th accepts that the real peak is sometimes higher. A higher percentile is safer but means earlier reinforcement; it is a choice about who carries the remaining risk.',
          ],
          simpler: [
            'A baker chooses how many loaves to bake. Bake for the very busiest day, and most days a lot is left over. Bake for an ordinary day, and sometimes the bread sells out. A planner chooses a percentile in the same way: how much chance of a shortfall they still accept.',
          ],
          example: {
            kind: 'faded',
            text: 'An LV cable with a rating of 230 kVA feeds 60 homes, many of which will soon get a heat pump and a charger. The classic snapshot with fixed factors gives 260 kVA, 113% of the rating. The plan: reinforce the cable.\n\nA probabilistic calculation with 1,000 draws and a cold reference year gives: the 95th percentile of the yearly peak is 215 kVA, about 93% of the rating. The worst draw reaches 245 kVA, with 6 hours above 230 kVA in that year.',
            ask: 'What would you do now?',
            reveal: 'Even the worst draw is only 6 hours a year above the limit. Cables can take short overloads, so reinforcing now is probably too early.\n\nPut a meter in the distribution substation, agree a trigger (for example: reinforce once the measured peak reaches 90%) and discuss smart charging with the municipality. Record which risk you take and who carries it. Combine the later reinforcement with other digging in the street.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “In the snapshot it’s red, but in the time series it’s only a few hours a year above the limit. We solve that with smart charging first.”',
      recall: [
        {
          q: 'A computer works through 1,000 possible winters and gives the highest load on a cable for each winter. The planner chooses the cable on the 95th percentile of those. What does that number mean?',
          hint: 'Put the 1,000 winters in a row in your mind, from light to heavy. Where is the chosen winter?',
          options: ['In 950 of the 1,000 winters the load stays below it', 'In 50 of the 1,000 winters the load stays below it', 'In a normal winter the load is below it 95% of the time', 'In the heaviest winter the load is 5% above it'],
          answer: 'In 950 of the 1,000 winters the load stays below it',
          why: 'Put the 1,000 results in a row from low to high and walk to number 950. So in one in twenty winters the load does go above it. How many hours that then lasts, this number does not say. The planner takes the risk on purpose, because a cable for the very heaviest winter costs far more.',
        },
        {
          q: 'A farmer wants solar panels on a big barn at the end of a long cable. A planner finds out how much solar power can still be added. What decides that? Select all that apply.',
          kind: 'all',
          options: ['How much the farmer pays for his connection', 'How much current the cable and the transformer can take', 'Whether the protection still works with current from two sides', 'Whether the voltage at the customers stays within the limits', 'How old the cable is according to the records'],
          answers: ['How much current the cable and the transformer can take', 'Whether the protection still works with current from two sides', 'Whether the voltage at the customers stays within the limits'],
          why: 'The first limit you hit decides how much can be added. On a long cable that is often the voltage, even when the cable is far from full. Age says little: an old cable in good condition can take just as much. The jargon for what can still be added: hosting capacity.',
        },
        {
          q: 'A planner can calculate a cable for all the hours of a year, or only for the heaviest evening. For a first check he often picks that one evening. Why?',
          options: ['Calculating a year says nothing about the voltage', 'It is quick, and you are on the safe side', 'One evening gives a better picture of the whole year', 'For a whole year you need no data from customers'],
          answer: 'It is quick, and you are on the safe side',
          why: 'If the cable can take the heaviest evening, it can take the rest of the year too, and you are done. If not, you do not know yet whether it is about three hours or three hundred. Only then does it pay to calculate all the hours.',
        },
        {
          q: 'Two farmers on the same long cable want solar panels. One lives right by the station, the other at the end. Far less solar power fits at the second one. Why?',
          options: ['The oldest and thinnest cables are often at the end', 'A good protection device is often missing at the end', 'At the end the voltage is the first to rise too high', 'Most customers in a village live at the end'],
          answer: 'At the end the voltage is the first to rise too high',
          why: 'Power sent back pushes the voltage up, and every metre of cable adds a little. Right by the station you hardly notice. At the end it has all added up, and the voltage goes above the limit there first.',
        },
        {
          q: 'A planner studies how full a power grid can get. He uses four technical terms. What does each one mean?',
          kind: 'match',
          pairs: [
            ['Time-series calculation', 'Calculating all the hours of a year one after another'],
            ['Probabilistic load flow', 'Calculating thousands of possible years, and seeing how often it gets too busy'],
            ['Hosting capacity', 'How many solar panels or how much use can still be added in a place'],
            ['Reference year', 'The year whose weather you use, often a year with a cold winter'],
          ],
          why: 'The first shows for how many hours it is too busy, the second how big the chance of that is. With the third you can answer a customer. And if you pick a mild winter for the weather, the result looks better than it is.',
        },
        {
          q: 'A colleague has calculated a whole year for the cable in a street. “See, we don’t need to lay a thicker cable.” What is the best question to ask first?',
          kind: 'best',
          options: ['How much a thicker cable would cost per metre, digging included', 'Which winter he assumed, and how heavy the busiest hour was then', 'How many homes in the street already have a heat pump, and since when', 'How good the data on the cables and homes in the street are, and how old'],
          answer: 'Which winter he assumed, and how heavy the busiest hour was then',
          close: 'How good the data on the cables and homes in the street are, and how old',
          why: 'With a mild winter every cable looks thick enough. So first you want to know how hard he put the cable to the test. Whether the data are right is the good second question. It comes first if you already know there are mistakes in them.',
        },
      ],
      practice: [
        {
          q: 'A planner does not know who will buy a heat pump or electric car. So he has the computer make up a possible neighbourhood a thousand times. Put the steps in order.',
          kind: 'order',
          items: [
            'The computer draws lots for which home gets a heat pump or car',
            'The computer works out how heavily the cable is loaded there',
            'The planner puts the thousand results in a row, from low to high',
            'The planner chooses a cable that can take almost all results',
          ],
          why: 'One made-up neighbourhood says little, because it may happen to be very busy or very quiet. Only with a thousand side by side do you see what happens often and what rarely. Then you can choose how much risk you take.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator in a meeting about the LV reinforcement programme. The team wants to reinforce every street that goes above 100% in the snapshot: about 2,000 cables. A data analyst says time series might halve that number.',
        ask: 'What do you ask before the programme is changed?',
        model: 'I would ask for a trial on a few hundred cables: how many drop below the limit with time series and a cold reference year, and at which percentile? Then: how good are the network data for those cables, because a model on wrong data only moves the risk. And I would agree what happens to the cables that drop off the list: measure them and agree a trigger at which you still reinforce.',
        rubric: [
          'Wants a trial on part of the cables first',
          'Asks about data quality, percentile and reference year',
          'Sets up a safety net for cables that are not reinforced',
        ],
      },
      sayIt: 'Explain to a manager in 60 seconds why a cable that is red in the calculation can still last for years.',
      terms: [
        { term: 'Time-series load flow', def: 'A load flow for every hour or quarter-hour of a year, with a profile per connection type.' },
        { term: 'Probabilistic load flow', def: 'Many random draws of who has what and when it runs, giving a distribution of the peak.' },
        { term: 'Percentile', def: 'The value a given share of the outcomes stays below; the 95th percentile is not exceeded in 95% of cases.' },
        { term: 'Hosting capacity', def: 'How much extra feed-in or offtake can be added at a point before a loading, voltage or protection limit is hit.' },
        { term: 'Reference year', def: 'The weather year a time-series calculation uses, often a cold year so heat pumps are not underestimated.' },
        { term: 'Load duration curve', def: 'All quarter-hour or hourly values of a year, sorted from high to low; shows how long the load is above a limit.' },
      ],
    },
    {
      id: 'eng.gridplanning.criteria',
      gist: 'Every grid design must pass four checks: thermal, voltage, short-circuit and reserve; the check that fails first is the decisive one.',
      title: 'Design criteria: four checks for every grid design',
      pre: [
        {
          q: 'A designer chooses a cable for a long street. The cable does not get too warm anywhere. Still a colleague rejects the design. Can that be right?',
          options: ['No, because a cable that stays cool is thick enough', 'No, because a street cable does not need a spare cable', 'Yes, because a cable may not be too expensive per metre', 'Yes, because the voltage in the last home can be too low'],
          answer: 'Yes, because the voltage in the last home can be too low',
          why: 'Not too warm is only one of the demands. In a long cable voltage is lost on the way, and then the light flickers at the far end. Also, the current in a short circuit can be so small there that the fuse melts too slowly. Both are good reasons to reject it.',
        },
      ],
      parts: [
        {
          id: 'checks',
          model: { id: 'eng.gridplanning.criteria.checks', after: 0 },
          title: 'The four checks',
          teach: [
            'Every grid design has to pass four checks. Thermal: does the current stay below the rating of cables and transformers? Voltage: does the customer stay within the voltage band? Short circuit: can the equipment handle the fault current, and is that current at the end of the cable large enough for the protection to trip quickly? Reserve: what happens if something fails?\n\nThe check that fails first is decisive.',
          ],
          why: [
            'A grid can fail in four ways: an overheated cable, a voltage outside the band, a short-circuit current that is too large or too small, or an outage without reserve. Each check catches another weakness, so all four must pass.',
          ],
          simpler: [
            'A crane is inspected for lifting capacity, wind, the stability of its base and the emergency stop. If everything is fine except the base, it may not work. A planner tests a grid design against all checks in the same way, and the weakest check decides what you have to change.',
          ],
          ask: ['r5'],
        },
        {
          id: 'structure',
          title: 'Network structure and reserve',
          teach: [
            'The network structure decides how much reserve there can be. A radial network has one path from station to customer: if it fails, the customer waits for the repair. Most Dutch LV networks are built that way.\n\nMV networks are rings that are open at one point, so after a fault you can feed from the other side. High-voltage networks are meshed: closed loops, so the current takes another path without interruption.',
          ],
          why: [
            'A reserve is only possible if there is another route. A radial network has none, a ring has a route that takes over, and a meshed network has so many routes that the current moves another way without interruption.',
          ],
          simpler: [
            'An island with only a ferry is stranded if it fails. With a tunnel as well there is a detour, and with many connections you hardly notice a closure. The shape of the grid likewise decides how much reserve is possible.',
          ],
          ask: ['r2'],
        },
        {
          id: 'voltage',
          title: 'The voltage budget',
          teach: [
            'The voltage band of 207 to 253 V has to be shared across the whole grid: the voltage budget. The primary substation regulates the MV voltage, the transformer in the distribution substation sits on a fixed tap, and the rest of the drop or rise has to fit in the MV and LV cables.\n\nGrid operators set in their design guidelines what percentage each part may use; for the LV cable a few percent is common. The drop over a conductor is current times resistance.',
          ],
          why: [
            'The primary substation sets the MV voltage, the transformer sits on a fixed tap and every cable costs voltage. What one part uses up is gone for the next, so you divide the band over all parts.',
          ],
          simpler: [
            'Think of a tank of petrol for a long drive. Each leg uses a part, and what is used up early is missing later. The voltage band is a stock in the same way: each part of the grid may use a piece of it, and what a part takes, the next no longer has.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'shortcircuit',
          title: 'Short-circuit withstand',
          teach: [
            'Short-circuit withstand is whether switches, cables and busbars survive the huge current of a fault for a short time. More generation and bigger transformers raise that current, so a new transformer can make an old installation too weak.\n\nAt the end of a long, thin LV cable the fault current is small instead, and then the fuse blows too slowly. Designers use standard cables and transformers, so these checks are largely done in advance.',
          ],
          why: [
            'In a short circuit only the resistance of source and cable limits the current. A strong source nearby gives an enormous current that can damage equipment, a weak source far away too little to melt the fuse quickly.',
          ],
          simpler: [
            'In a storm the wind blows at full force through a wide street near the coast, but at the end of a long, narrow alley there is only a breeze. In the same way short-circuit current near a strong grid is huge and can damage equipment, while a long, thin cable gives too little to make the fuse act quickly.',
          ],
          ask: ['r4'],
        },
        {
          id: 'pitfalls',
          title: 'Pitfalls in the checks',
          teach: [
            'Pitfalls: checking only the thermal limit while voltage binds first; fitting a bigger transformer without checking the installation’s short-circuit withstand. Experts argue whether to design for 2050 now, with thicker cables that lie half empty for years, or step by step.\n\nThe voltage quality requirements are in the ACM’s Electricity System Code (our translation of the Dutch name) and EN 50160; the rest is the grid operator’s own policy. A sharp question: “Which of the four checks is decisive here?”',
          ],
          why: [
            'A design is as strong as its weakest check. Check only the current and you miss that the voltage gets tight first; fit a heavier transformer and the short-circuit current rises for equipment not built for it.',
          ],
          simpler: [
            'If you hang a chain from a sturdy hook but do not inspect the links, you notice the weak link only when it snaps. A designer does the same by looking only at the current while the voltage is tight, or by placing a heavier transformer without checking that the switches can take that short-circuit current.',
          ],
          example: {
            kind: 'worked',
            text: 'A new LV cable (aluminium, 150 mm²) of 300 m goes to 40 homes. Rating about 250 A. The design guideline gives the LV cable a voltage budget of 5%, about 11.5 V. The homes get heat pumps, so the planner counts 3.5 kVA per home after diversity: 140 kVA together.\n\nThermally that corresponds to about 202 A, 81% of 250 A: fine. Voltage, calculated cautiously with all load at the end and balanced over the phases: the drop comes to about 12.7 V, 5.5% of 230 V: just over budget. Voltage is decisive here, not current. Solution: split the homes over two cables, or a thicker cable.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “Thermally it copes easily, but at that length you won’t make the voltage at the end.”',
      recall: [
        {
          q: 'At the end of a long street the light flickers in the evening: too much voltage is lost on the way through the cable. What makes that loss bigger? Select all that apply.',
          kind: 'all',
          options: ['A few homes in the street that stand empty', 'More charge points in the street, so more current', 'A thinner cable, which holds the current back more', 'A thicker cable, which holds the current back less'],
          answers: ['More charge points in the street, so more current', 'A thinner cable, which holds the current back more'],
          why: 'The loss is current times resistance. More charge points give more current, a thinner or longer cable gives more resistance. If homes are empty or you lay a thicker cable, the loss gets smaller and the light burns steadily.',
        },
        {
          q: 'Between 207 and 253 volts must come out of a socket. In the cable of a street only a small part of that difference may be lost. Why not all of it?',
          options: ['Earlier in the grid, up to the street, voltage is already lost too', 'So little current flows through a street cable that nothing gets lost', 'The transformer near the street makes up the loss in the cable again', 'The meter in the home shows too low a voltage, and you must deduct that'],
          answer: 'Earlier in the grid, up to the street, voltage is already lost too',
          why: 'The current has already had a long journey: through the big station, a long cable to the neighbourhood and a small transformer. Each part uses a bit of the leeway. If the street cable takes it all, the last home drops below 207 volts.',
        },
        {
          q: 'From a big station a power cable runs in a ring past the distribution substations (transformer kiosks) in a neighbourhood, and back again. How is such a ring in the Netherlands usually switched on an ordinary day?',
          options: ['Fully closed, so that the power comes from two sides', 'In separate pieces, which cannot be joined together', 'Open in one place, so that each kiosk gets power from one side', 'Doubled, with two cables side by side to each kiosk'],
          answer: 'Open in one place, so that each kiosk gets power from one side',
          why: 'That open spot is called the normally open point. If something breaks, only half of the ring goes dark. After that the grid operator closes the open point, and most kiosks get power from the other side. If the ring were always closed, one fault would take everything out at once.',
        },
        {
          q: 'A long low-voltage cable stays cool enough. Still, in the last houses the lights flicker and appliances cut out. What do you check first?',
          options: ['Whether enough voltage is left at that spot', 'Whether the substation in the street can stand a short circuit', 'Whether the transformer in the substation is overloaded', 'Whether there is reserve if a cable fails'],
          answer: 'Whether enough voltage is left at that spot',
          why: 'The longer the cable, the more voltage is lost along the way. At the last houses the drop is largest, and that often causes trouble before the current does. If the transformer is overloaded, the first houses notice it too.',
        },
        {
          q: 'A short circuit occurs at the end of a long, thin street cable. The fuse at the start should then melt quickly, but here it takes dangerously long. Why?',
          options: ['Too much current flows, and then a fuse stays whole', 'The voltage is too high there, and that keeps the fuse cool', 'The long cable holds the current back, so too little flows', 'The cable is too thick there, so the heat does not reach the fuse'],
          answer: 'The long cable holds the current back, so too little flows',
          why: 'A fuse melts faster when more current goes through it. A long, thin cable limits the short-circuit current too. Then the fuse melts slowly, while there is danger all that time. That is why a designer checks this, even if the cable is thick enough otherwise.',
        },
        {
          q: 'A designer checks a new cable on four points. Which question does he ask for each point?',
          kind: 'match',
          pairs: [
            ['Thermal', 'Does the cable get too warm anywhere?'],
            ['Voltage', 'Does the last home still get at least 207 volts?'],
            ['Short circuit', 'Does the fuse melt fast enough if something goes wrong?'],
            ['Reserve', 'Is there another way for the power if the cable breaks?'],
          ],
          why: 'The design is only good if all four are right. Which one fails first differs: in a short, busy street it is often the heat, in a long street the voltage. That weakest one decides how thick the cable must be.',
        },
      ],
      practice: [
        {
          q: 'A new cable feeds 40 homes with heat pumps. It does not get too warm: 81% of the current it can take flows through it. But at the last home the voltage drops slightly too far. What is the best solution?',
          options: ['Leave it, because the cable still has 19% of room', 'Divide the homes over two cables, or lay a thicker cable', 'Agree that the voltage in this street may be a bit lower', 'Put a heavier transformer at the start of the street'],
          answer: 'Divide the homes over two cables, or lay a thicker cable',
          why: 'A thicker cable holds the current back less, and with fewer homes per cable less current flows. Both help against the voltage loss. A heavier transformer can supply more, but changes nothing about the cable to the last home.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator on a project to approve designs faster. Designers say every LV design is checked again by hand on all four checks, even when it is a standard situation.',
        ask: 'Which question do you ask to make the check lighter without risk?',
        model: 'I would ask for which situations the standard cables and transformers already pass all four checks in advance: up to what length and how many homes. Within those limits a design can pass with a simple check; outside them the full calculation follows. I would also ask how often the manual check really found something in recent years, and which check it was.',
        rubric: [
          'Looks for the limits within which standard designs are pre-checked',
          'Separates a light check from a full calculation',
          'Asks for evidence of how often the manual check finds something',
        ],
      },
      sayIt: 'Explain to a colleague in 60 seconds why a cable that easily handles the current can still be rejected.',
      terms: [
        { term: 'Network structure', def: 'How cables and stations are connected: as a radial, open-ring or meshed network.' },
        { term: 'Radial network', def: 'A network with one path from station to customer and no way to switch over; most LV networks are built this way.' },
        { term: 'Meshed', def: 'A network with closed loops, in which the current takes another path without interruption if one link fails.' },
        { term: 'Voltage budget', def: 'The share of the voltage band each part of the grid, from primary substation to home, may use.' },
        { term: 'Short-circuit withstand', def: 'Whether switches, cables and busbars survive the current of a short circuit for a short time.' },
      ],
    },
    {
      id: 'eng.gridplanning.structures',
      gist: 'An MV ring has full reserve when the sum of both feeders stays below the capacity of one feeder.',
      title: 'The MV ring: reserve by switching',
      pre: [
        {
          q: 'Two cables each feed half a neighbourhood and are each other’s backup. Each cable can take 250 amps. At the busiest moment 170 flows through cable A and 140 through cable B. Cable A breaks. Can B take over everything?',
          options: ['Yes, because both cables are below 250', 'Yes, if it is switched over within an hour', 'No, because together it is 310, and that is too much', 'No, because a cable cannot take on anything extra'],
          answer: 'No, because together it is 310, and that is too much',
          why: 'After the fault B must carry its own 140 and the 170 of A. So on an ordinary day there seems to be room enough, but the backup is gone. You notice that only on the evening it goes wrong, unless you add the two up beforehand.',
        },
      ],
      parts: [
        {
          id: 'ring',
          title: 'How an MV ring works',
          teach: [
            'An MV ring consists of two feeders that meet at a normally open point: a switch that is kept open. If a stretch of cable fails, field crews isolate it and close the open point, so the other feeder takes over the healthy part.\n\nFor the planner one question counts: is there enough room after switching?',
          ],
          why: [
            'The feeders of a ring are connected to each other through an open switch. If a section fails, you close that switch and the other feeder supplies the healthy part, without waiting for the repair.',
          ],
          simpler: [
            'Railway lines run to the city, with a link between them that normally stays unused. If part of a line is out, the train uses the link and carries on over the other line. A ring works like this: the normally open point is closed and the other feeder supplies the healthy part.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'reserve',
          title: 'The switching reserve',
          teach: [
            'That room is the switching reserve. If one feeder must be able to take over everything from the other at peak, the sum of both may not exceed the rating of one feeder; with two equal feeders that means about 50% each at most.\n\nIn practice planners often allow more, around 60 to 70% (rule of thumb, differs per operator), because a fault usually moves only part of the feeder and cables can take a bit more for a short time.',
          ],
          why: [
            'The feeder that takes over carries its own load plus the other’s. If the sum exceeds its limit, it overheats. So the sum must stay under the rating of one feeder.',
          ],
          simpler: [
            'A neighbour temporarily takes over the guests from across the street. Their own family is already at the table. If the table is too small for everyone, it does not fit. The switching reserve is the room at the table that has to stay free to take in the other.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'openpoint',
          title: 'Move the open point or link',
          teach: [
            'The cheapest first step when one half grows is moving the normally open point, so the load is spread more evenly over the two feeders. That doesn’t change the sum: if the sum is already too high, only an extra link or a new feeder helps.\n\nAn inter-station link connects feeders from two different primary substations. Then a neighbouring station can help out if a whole substation fails.',
          ],
          why: [
            'The open point only moves where the border between the feeders runs: what one feeder gains, the other loses. The total load stays the same, only the split changes; an extra cable does add capacity.',
          ],
          simpler: [
            'A sliding wall in a hall divides the chairs over the sides. If a side is full and the opposite side empty, you slide the wall. If the whole hall has too many people, moving does not help: you need another hall.',
          ],
          ask: ['r2'],
        },
        {
          id: 'restoration',
          title: 'Restoration time',
          teach: [
            'Restoration time is how long customers are without power until they are switched over. By hand, with crews driving to the stations, that is often one to two hours. With remote-controlled switches, which work from the control room, it can take minutes.\n\nWhere you put those switches is a planning choice: where are the most customers times the most minutes? That drives the yearly outage duration: the minutes per customer per year without power.',
          ],
          why: [
            'A customer without power waits until someone switches. A fitter has to drive to the substation; a remote-controlled switch works from the control room. The wait is a person’s driving time or a signal’s seconds.',
          ],
          simpler: [
            'A light goes out in the house. If you have to walk to the meter cupboard to flip the circuit, it takes time. If there is a switch by the sofa, it is solved straight away. Switching by hand likewise takes much longer than with a remote-controlled switch.',
          ],
          ask: ['r3'],
        },
        {
          id: 'pitfall',
          title: 'The reserve disappears unnoticed',
          teach: [
            'Pitfall: new connections keep landing on one half, and the switching reserve disappears unnoticed. Nobody notices until the first fault in winter. Experts argue whether it is better to invest in automation or in extra cable; automation shortens the interruption but creates no room.\n\nA sharp question for every new connection: “Can the neighbouring feeder still take over this feeder at the winter peak?”',
          ],
          why: [
            'Every new connection on a feeder takes a piece of the room the neighbouring feeder needs in a fault. The reserve wears away without anyone changing a cable, and you only notice when the reserve is needed.',
          ],
          simpler: [
            'An emergency jar in a drawer runs empty because someone keeps taking a little out for small expenses. Nobody notices until the washing machine breaks. The switching reserve wears away through new connections in the same way, until a fault comes in winter.',
          ],
          example: {
            kind: 'worked',
            text: 'Feeders A and B form a ring and can each carry 300 A. A peaks at 190 A, B at 150 A. A fault close to the substation leaves all of feeder A without supply.\n\nAll of A onto B comes to 340 A, 113% of 300 A: too much. Half of A onto B, about 95 A, gives B 245 A, 82%: that works. The other half waits for the repair, or goes via a third link. So the reserve is only partial.\n\nFor full reserve of feeder A via feeder B, the two peaks together, 340 A, must stay below 300 A: it is 40 A too much. Moving the open point doesn’t help, because the sum stays the same. Options: a link to a feeder from a neighbouring station, or a new feeder that takes over part of A.',
            split: 'For full reserve of feeder A via feeder B, the two peaks together, 340 A,',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Each feeder is neatly below its limit, but together they can no longer back each other up. The reserve has been eaten.”',
      recall: [
        {
          q: 'Two equally thick cables feed a neighbourhood together. If one breaks, the other has to take over everything. How much current may flow through the two together at most at the busiest moment?',
          options: ['Half of what one cable can take', 'As much as both cables together can take', 'As much as one cable can take', 'Two thirds of what both together can take'],
          answer: 'As much as one cable can take',
          why: 'After a fault everything goes through the cable that is left, so the total has to fit in it. If you divide it fairly, each cable is normally only half full. That seems a waste, but that empty half is the backup.',
        },
        {
          q: 'Cable A and cable B are each other’s backup and can each take 250 amps. At the busiest moment 90 flows through A and 130 through B. Then A breaks. What can B do?',
          options: ['Take over part of A, because B is already half full itself', 'Take over all of A, because together that is 220', 'Take over nothing, because B has its own customers', 'Take over all of A, if B itself first gets below 100'],
          answer: 'Take over all of A, because together that is 220',
          why: '90 + 130 = 220, and that fits in one cable of 250. That B is already half full does not matter: it is about the total. If a customer of 40 amps joins later, it no longer fits.',
        },
        {
          q: 'Two cable feeders supply a ring of stations, each one half. Where they meet, the ring is open. One half gets many new customers, the other does not. What is usually the cheapest first step?',
          options: ['Lay a new feeder from the primary substation', 'Move the point where the ring stands open', 'Make the stations in the ring remote-controlled', 'Replace the transformer in the primary substation'],
          answer: 'Move the point where the ring stands open',
          why: 'Move the open point and stations shift from the full feeder to the quiet one. That is a matter of switching, without digging. A new feeder or transformer costs far more.',
        },
        {
          q: 'In a neighbourhood the power fails about once a year. A technician then drives past the substations to reroute the power. The grid operator makes those switches remotely operated. What does the neighbourhood notice?',
          options: ['The power fails less often, because the cables last longer', 'The power no longer fails, because there is a backup cable', 'Nothing, because the broken cable has to be repaired anyway', 'The power fails just as often, but is back much sooner'],
          answer: 'The power fails just as often, but is back much sooner',
          why: 'Driving and searching takes an hour or more, pressing a button a few minutes. The customers then get power by another route, and the broken cable can be repaired later. The cables themselves stay just as vulnerable. So if you want fewer faults, you have to do something else.',
        },
        {
          q: 'The distribution substations (transformer kiosks) of a neighbourhood are on a ring of two cables. In one place that ring is open. What is right about it? Select all that apply.',
          kind: 'all',
          options: ['At the open spot the two cables can be joined together', 'On an ordinary day the current runs around the whole ring', 'After a fault most kiosks get power from the other side', 'In a fault the whole neighbourhood is dark until the cable is fixed'],
          answers: ['At the open spot the two cables can be joined together', 'After a fault most kiosks get power from the other side'],
          why: 'Because of the open spot, the normally open point, only one half goes dark in a fault. Technicians isolate the broken part and close the open point. Then the other cable takes over the healthy kiosks, and the repair can safely wait until the next day.',
        },
        {
          q: 'Two feeders supply a ring together; if one fails, the other takes over. All new customers land on the same feeder. It stays just below its limit. What happens to the reserve?',
          options: ['It disappears, and you only notice with a fault in winter', 'It grows along, because the other feeder now carries less', 'It stays the same, because no feeder goes over its limit', 'It comes back as soon as the switches work remotely'],
          answer: 'It disappears, and you only notice with a fault in winter',
          why: 'In a fault one feeder must carry everything from both. Every new customer makes that sum larger, until the neighbouring feeder can no longer manage it. On normal days you do not see that, because the full feeder stays below its limit.',
        },
      ],
      practice: [
        {
          q: 'Stations in a neighbourhood hang on a ring of two cable feeders, which is open at one point. A cable fails. How does the power come back? Put the steps in order.',
          kind: 'order',
          items: [
            'A piece of cable fails',
            'Technicians isolate the faulty section',
            'The open point in the ring is closed',
            'The other feeder supplies the healthy part',
          ],
          why: 'Close the open point while the broken piece is still attached and you switch onto the fault again. So isolate first. Then the other feeder can supply the healthy part.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator. An account manager wants to connect a 1.5 MVA charging hub to a feeder that, according to the load flow, still has 20% room. The grid planner hesitates and mentions the switching reserve.',
        ask: 'How do you help the two understand each other?',
        model: 'I would ask the planner to explain it in one sentence: if the neighbouring feeder fails, this feeder must take over those customers, and then that 20% is needed. Then I would ask whether the charging hub can be non-firm, so it is curtailed during a switchover, and how often that is expected to happen. That gives the account manager an offer instead of a no.',
        rubric: [
          'Has the switching reserve explained in plain words',
          'Looks for an offer where the customer is curtailed during switching',
          'Asks how often that is needed in practice',
        ],
      },
      sayIt: 'Explain to an account manager in 60 seconds why a feeder with 20% room can still be full.',
      terms: [
        { term: 'Normally open point', def: 'The switch in an MV ring that is kept open; you close it to feed a section from the other side.' },
        { term: 'Switching reserve', def: 'The room a feeder must have to take over the neighbouring feeder’s customers after a fault.' },
        { term: 'Inter-station link', def: 'A link between feeders from two primary substations, so one station can help the other.' },
        { term: 'Restoration time', def: 'How long customers are without power after a fault until they are fed by another route.' },
      ],
    },
    {
      id: 'eng.gridplanning.redundancy',
      gist: 'N-1 means the grid keeps supplying when one component fails; firm capacity is what the station delivers without its largest component.',
      film: 'eng.gridplanning.redundancy',
      figure: 'eng.gridplanning.n1',
      title: 'N-1 and redundancy',
      pre: [
        {
          q: 'A big station turns high voltage into medium voltage and has two transformers of the same size. The law demands that it keeps supplying if one fails. How much power may the grid operator then firmly promise to customers?',
          options: ['As much as both can handle together', 'Three quarters of what one transformer can handle', 'Half of what one of them can handle', 'As much as one of them can handle'],
          answer: 'As much as one of them can handle',
          why: 'If one fails, the other has to carry everything. So half of the station stands ready as backup. The jargon for this demand is N-1: it also works with one part fewer. If you promise more, the lights go out in a winter fault.',
        },
      ],
      parts: [
        {
          id: 'n1',
          title: 'What N-1 does and doesn’t cover',
          teach: [
            'N-1 means the grid keeps supplying when any single component fails: a transformer, a cable, a line, a busbar (the thick conductor in a station that all incoming and outgoing circuits connect to). N is everything in service; minus one is the worst single outage.\n\nIt does not cover two faults at once, or a fault while another part is in maintenance. During planned work you often run without reserve, which is why you schedule maintenance for low-load periods.',
          ],
          why: [
            'The design is tested by removing one component in thought and checking that the rest carries the load. Two faults at once, or a fault during maintenance, is another case: more is missing than the design covers.',
          ],
          simpler: [
            'An aeroplane can keep flying if either engine fails, because the other takes over. If the other engine fails too, it cannot. N-1 gives that kind of guarantee against a lone failure. If a part is also in maintenance, the reserve is missing.',
          ],
          film: true,
          ask: ['r1', 'c0'],
        },
        {
          id: 'firm',
          title: 'Firm capacity costs room',
          teach: [
            'What it costs. A station with two 40 MVA transformers has a firm capacity of about 40 MVA, not 80: what it can deliver with the largest component out. For most of the year half of it sits idle as reserve.\n\nThe same goes for a pair of cables. So “the station is half empty” and “the station is full” can both be true. Transformers can be overloaded for a few hours in cold weather, so planners sometimes count a bit above 40.',
          ],
          why: [
            'If one transformer fails, the other must carry everything. Normally you may therefore not ask more than one can do, or the reserve is gone. The half standing idle is the price for covering that failure.',
          ],
          simpler: [
            'A company van always has a spare wheel in the boot. That wheel carries nothing on ordinary days, but without it you are stranded after a puncture. In a substation the reserve transformer stands idle in the same way: it does not count in what you may normally deliver.',
          ],
          ask: ['r0'],
        },
        {
          id: 'levels',
          title: 'Rules per voltage level',
          teach: [
            'The rules differ per voltage level. Since 1 January 2026 the Energy Act (our translation of the Dutch name) requires the single-contingency reserve on the transmission grid: 110 kV and above, including the transformers down to the regional grid. A single fault may cause only a short interruption; the exact limits are in the current codes, so check them.\n\nMV rings don’t have that requirement: the reserve is switching over within hours. In LV customers wait for the repair.',
          ],
          why: [
            'The higher the voltage level, the more customers depend on one connection and the larger the consequence of a failure. So a reserve is required by law at high voltage, MV has rings, and LV accepts waiting for repair.',
          ],
          simpler: [
            'A hospital has an emergency generator, a house a torch. The more people depend on a facility, the heavier you make the reserve. So the strictest reserve requirement applies at the highest voltage, and streets can wait for repair.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'nonfirm',
          title: 'Non-firm: the emergency lane',
          teach: [
            'When operators relax it. With congestion everywhere, grid operators started selling the reserve as non-firm capacity: a customer may use it in normal operation but is curtailed or disconnected when a component fails or is in maintenance. TenneT called this using the emergency lane, as on a motorway.\n\nYou trade security of supply for capacity now. The contract must say who carries that risk, and the control room must be able to act on it within minutes.',
          ],
          why: [
            'The reserve is capacity that goes unused in ordinary times. If you sell it to a customer who gives it up as soon as a component fails, you use the room now without building, but supply is no longer guaranteed.',
          ],
          simpler: [
            'A hotel keeps a room free in case a guest in need arrives. If it rents the room to someone who has to leave as soon as needed, the room is used without building more. That guest knows their stay is not certain.',
          ],
          ask: ['r3'],
        },
        {
          id: 'pitfalls',
          title: 'Strict N-1 or not',
          teach: [
            'Experts argue whether strict N-1 is still affordable everywhere, or whether some customers would rather accept a rare interruption than wait years. Pitfall: non-firm contracts sold, but nobody tested whether the control room can really curtail them.\n\nTwo sharp questions: “Is this limit thermal, or is it the N-1 reserve?” and “What happens if that other transformer is in maintenance?”',
          ],
          why: [
            'The stricter the requirement, the more capacity stands idle as reserve while customers wait. That is why a rare outage is weighed against customers waiting for years, and why a contract that promises curtailment must really be tested.',
          ],
          simpler: [
            'A school wants a substitute teacher for every class. That is safe, but it costs a lot, and meanwhile some classes have no teacher at all. Sometimes you prefer a small chance that a lesson is cancelled. Grid experts weigh in the same way how strict the reserve must be.',
          ],
          example: {
            kind: 'faded',
            text: 'An HV/MV station has two 40 MVA transformers, so a firm capacity of about 40 MVA. Peak load is 46 MVA and growing by about 2 MVA a year. If a transformer fails at peak, the other carries 46 MVA, 115%. In normal operation 34 MVA of transformer capacity sits idle. A new station nearby is planned, but it is still 6 years away; in 3 years the peak is already 52 MVA.\n\nTwo new requests are waiting: a 3 MVA cold store and a 4 MVA battery.',
            ask: 'What would you do now?',
            reveal: 'The station is already 6 MVA over N-1, so new firm requests cannot be accepted. The 115% is survivable for a few cold hours, but only if you can shift load: so ask how many MVA you can switch to neighbouring stations through the MV grid.\n\nBecause a large part sits idle in normal operation, you can offer both requests non-firm: full capacity normally, curtailed when a transformer is out. Watch the growth: the reserve gets thinner every year.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “On paper it’s half empty, but that’s our N-1 reserve. We can only release it non-firm.”',
      recall: [
        {
          q: 'A station has a transformer of 40 MVA and one of 20. It has to keep supplying if one fails. “Then we can promise 40”, says a colleague. What do you answer?',
          options: ['Right: if the small one fails, the big one simply keeps supplying 40', 'Right: the big one does most of the work, so it decides what is possible', 'Wrong: they run together, so you can promise 60', 'Wrong: if the big one fails, there is only 20 left'],
          answer: 'Wrong: if the big one fails, there is only 20 left',
          hint: 'Picture the single outage that hurts this station most.',
          why: 'You do not know which of the two will give up, so you count on the nastiest one: the big one. Then the small one is left. If two transformers differ, you always look at what remains without the biggest.',
        },
        {
          q: 'A station has two transformers that are each other’s backup. One of them has to be off for a week for maintenance. The grid operator chooses a quiet week in spring. Why?',
          options: ['Then the technicians work faster, because it is warmer outside', 'Then the other can cope, because there is no backup that week', 'Then backup is not needed, because that demand applies to winter', 'Then the law allows it, because maintenance is forbidden in winter'],
          answer: 'Then the other can cope, because there is no backup that week',
          why: 'For a week everything hangs on one transformer: there is no N-1 any more, engineers say. In winter it might not manage alone. In a quiet week it can, and if something does go wrong, the consequences are smaller. It is never entirely without risk.',
        },
        {
          q: 'During digging work a cable in a medium-voltage ring has been torn. Customers have no power. How do they usually get it back before the repair?',
          options: ['Through the point in the ring that is normally open', 'Through a second cable that takes over at once', 'Through a battery in a station in the neighbourhood', 'Through an emergency generator at the customers'],
          answer: 'Through the point in the ring that is normally open',
          why: 'A ring can be fed from two sides, but is normally open at one point. Technicians isolate the broken piece and close that point. Then the power comes from the other side.',
        },
        {
          q: 'A station keeps room free for when a transformer fails. A battery owner may use that room in the meantime. The grid operator calls it “driving on the hard shoulder”. What must the owner accept for that?',
          hint: 'Think of the lane beside a motorway: you may sometimes drive there. When do you have to get off it?',
          options: ['That he pays more than the other customers', 'That he is connected after the other customers', 'That he has to stop if something fails', 'That he gets the room at night, not by day'],
          answer: 'That he has to stop if something fails',
          why: 'As long as everything works, the backup is empty anyway and the battery can use it. If a transformer fails, the other customers need that room themselves. For a battery that is fine, for a hospital it is not.',
        },
        {
          q: 'Somewhere in the power grid a cable breaks. How soon is the power back? That depends on which cable it is.',
          kind: 'match',
          pairs: [
            ['A high-voltage line between cities', 'Almost at once: there is a second way, the law demands it'],
            ['A cable in the ring past the distribution substations of a neighbourhood', 'Usually within a few hours: first someone has to switch'],
            ['The cable under one street', 'Only when the cable is fixed: there is no second way'],
          ],
          why: 'The more people depend on a cable, the more backup goes with it. Cities hang on a high-voltage line, a few dozen homes on a street cable. Laying a second cable under every street would be far too expensive.',
        },
        {
          q: 'A station has spare room for emergencies. It has now been sold to customers who promise to stop as soon as something fails. What must the planner arrange first?',
          options: ['Find more such customers, so that the backup is well used', 'Drop the backup requirement for this station, now that it is sold', 'Make a list of these customers for the board', 'Try out whether those customers really stop within a few minutes'],
          answer: 'Try out whether those customers really stop within a few minutes',
          why: 'In a fault there is no time to call and wait. If the customers do not stop fast enough, the transformer that is left gets overloaded and everything goes dark. A promise on paper is a backup only once you have tested it.',
        },
      ],
      practice: [
        {
          q: 'A station is built so that it keeps supplying if one part fails. So in which events do the customers keep power? Select all that apply.',
          kind: 'all',
          options: ['Two parts break on the same day', 'One of the transformers breaks', 'Something breaks while another part is under maintenance', 'One of the cables to the station breaks', 'One of the busbars that divide the power in the station breaks'],
          answers: ['One of the transformers breaks', 'One of the cables to the station breaks', 'One of the busbars that divide the power in the station breaks'],
          why: 'Engineers call this N-1: the station can cope with one at a time, not two. Maintenance counts too: if a part is already off, the backup is used up, and nothing else may break. That is why a grid operator plans maintenance in a quiet period, such as spring.',
        },
      ],
      situation: {
        scene: 'You are at a congestion session of a regional grid operator. A representative of a business park says: “By your own figures both transformers run at 45%. You are at half your capacity and still say no.”',
        ask: 'How do you help the operator answer this without hiding behind jargon?',
        model: 'I would simply say that the second half is the reserve that keeps the lights on if one transformer fails. Then I would ask the grid planner whether that reserve can be offered non-firm: usable normally, curtailed during a fault or maintenance. And I would ask the companies who can live with that, and for how many hours a year.',
        rubric: [
          'Explains the reserve in one plain sentence',
          'Raises non-firm use of the N-1 reserve as an option',
          'Asks which customers accept curtailment, and how often',
        ],
      },
      sayIt: 'Explain to a business owner in 60 seconds why a half-empty substation can still be full.',
      terms: [
        { term: 'N-1', def: 'The grid keeps supplying when any single component fails.' },
        { term: 'Busbar', def: 'The thick conductor in a station that all incoming and outgoing circuits connect to.' },
        { term: 'Firm capacity', def: 'What a station can deliver with its largest component out of service.' },
        { term: 'Non-firm', def: 'Capacity the grid operator may curtail, for example when the reserve is needed.' },
        { term: 'Emergency lane', def: 'TenneT’s image for the N-1 reserve: capacity you may use until a fault or maintenance needs it back.' },
      ],
    },
    {
      id: 'eng.gridplanning.riskdesign',
      gist: 'Risk-based design weighs probability times energy not served times value per MWh against the annual cost of the measure.',
      title: 'Risk-based design: when to relax N-1',
      pre: [
        {
          q: 'An extra cable costs €2 million. Without it there is a small chance that a district has too little power for days. One of you finds that unacceptable, the other finds the chance too small. Which comparison helps you decide?',
          options: ['The damage of one such outage next to the price of the cable', 'The chance of an outage here next to that in other districts', 'The price of this cable next to that of the previous cable', 'The risk per year in euros next to the cost per year'],
          answer: 'The risk per year in euros next to the cost per year',
          why: 'Your colleagues each look at one half: one at the damage, the other at the chance. Chance times damage gives euros a year, and you put those next to the yearly cost of the cable. Just the damage of one outage leaves out the chance, and then nearly any cable seems worth it.',
        },
      ],
      parts: [
        {
          id: 'risk',
          title: 'Risk in euros per year',
          teach: [
            'Strict N-1 is deterministic: the design passes or not. Risk-based design asks what a shortfall costs. Monetised risk is the probability of failure per year times the consequence in euros.\n\nFor a grid the consequence is mainly energy not served: the MWh customers don’t get, plus damage and repair costs. That lets you compare a rare, large interruption with a measure that costs money every year.',
          ],
          why: [
            'Strict N-1 only says whether the design complies. By multiplying chance and consequence you get an amount per year, so that a rare large outage and a measure that costs money every year can be compared in the same unit.',
          ],
          simpler: [
            'An insurer works with chance times damage. A small chance of enormous damage can weigh the same in euros per year as a large chance of small damage. A planner likewise turns a rare long outage into euros per year, to set it beside a measure.',
          ],
          ask: ['r0'],
        },
        {
          id: 'voll',
          title: 'What an unserved MWh is worth',
          teach: [
            'What is an unserved MWh worth? In 2022, after research by Ecorys and SEO, the ACM set the VOLL (value of lost load) at €68,887 per MWh: about €69 per kWh, averaged over households and businesses. That value is meant for the security of supply of the whole system.\n\nGrid operators often use their own value framework for grid decisions, for example an amount per customer minute. The difference between those values can flip the outcome, so always state which value you use.',
          ],
          why: [
            'What an hour without power costs depends on who loses it: a factory loses production, a household comfort. The VOLL averages that into one amount per MWh. Another value changes the risk and can flip the outcome.',
          ],
          simpler: [
            'What a day without internet costs depends on who misses it: a web shop loses sales, a pensioner an evening film. An average value for a megawatt-hour not supplied puts that into a figure. If you take another value, the outcome changes.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'sum',
          title: 'Risk against annual cost',
          teach: [
            'The sum: probability of it going wrong per year × energy not served when it does × value per MWh. Against it stands the equivalent annual cost of the measure: at 4% over 40 years about 5.05% of the price per year.\n\nIf the risk removed is larger than the yearly cost, the measure pays. If it is smaller, you are better off with non-firm contracts, switching, or a mobile transformer as an emergency measure.',
          ],
          why: [
            'A measure pays off if the risk it removes is greater than its yearly cost. So you convert the price into an amount per year using interest and lifetime, and put the risk down per year too.',
          ],
          simpler: [
            'An expensive bicycle lock pays off if the chance of theft times the value of the bike is greater than what the lock costs per year. A planner sets the removed risk beside the yearly cost of the measure in the same way, and chooses a cheaper option if the risk is smaller.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'limits',
          title: 'Where the law says no',
          teach: [
            'Limits. Where the Energy Act requires N-1, at 110 kV and above including the HV/MV transformers, a grid operator cannot drop it on its own calculation: that needs an exemption from the ACM. The ACM granted such exemptions to TenneT and to Liander, for example. Ten-minute interruptions up to 100 MW are allowed (110–220 kV).\n\nOn MV and LV there is more room for the operator’s own trade-offs. And some consequences you don’t trade for money: a hospital or a safety risk weighs in beyond the euros, as with ALARP.',
          ],
          why: [
            'A law has no price: N-1 at high voltage is a requirement, not a calculation result. Whoever wants out needs permission. Some consequences, such as a hospital going dark, also do not fit in euros and weigh extra.',
          ],
          simpler: [
            'A speed limit sign is not the result of a trade-off of yours: even if you know it can be done safely, you may not go faster without an exemption. Some rules you do not trade for money, such as a safety risk. N-1 on the high-voltage grid is the same.',
          ],
          ask: ['r3'],
        },
        {
          id: 'debate',
          title: 'Who signs for the risk?',
          teach: [
            'Experts argue whether risk-based design connects more customers sooner or quietly makes the grid more fragile. Supporters: strict N-1 keeps half idle everywhere. Opponents: the tail, a rare long outage, gets underestimated.\n\nPitfall: false precision with probabilities nobody measured. A sharp question: “Which risk in euros are we knowingly taking here, at what value per MWh, and who signs for it?”',
          ],
          why: [
            'Risk-based calculation uses an average over the years, but a rare long outage is exactly the tail of that distribution. The smaller the chance, the harder it is to measure, and so the easier it is to underestimate.',
          ],
          simpler: [
            'A fire station exists for a fire that is rare: usually nothing happens. Yet that big fire justifies the station. A calculation on the average chance can underestimate a long outage in the same way. Opponents fear exactly that.',
          ],
          example: {
            kind: 'faded',
            text: 'An HV/MV station has two 40 MVA transformers and a peak above firm capacity. A third transformer with bays and building costs €3 million and lasts 40 years. The equivalent annual cost at 4% is about €151,500 a year.\n\nWithout a third transformer: the chance that a transformer fails in winter is about 1% a year. Repair takes four weeks; even after switching through the MV grid, about 250 MWh can then not be delivered, so you expect 2.5 MWh a year. With the grid operator’s own value, €20 per kWh, that is €50,000 of risk a year. With the ACM’s VOLL, €68,887 per MWh, about €172,000 a year.',
            ask: 'What would you do now?',
            reveal: 'With the VOLL the risk is above the annual cost: building pays. At €20 per kWh it is below: then it doesn’t. So the value per MWh decides.\n\nPresent both outcomes, ask what hangs off the station (a hospital changes the picture), and look at middle routes: a mobile transformer on call or non-firm contracts for new customers. Also check whether the 1% chance is measured or guessed. And the law requires N-1 here: leaving the shortfall in place needs an exemption from the ACM.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “With our own value per kWh that third transformer doesn’t pay, with the VOLL it does. That’s no longer a technical question, it’s a choice.”',
      recall: [
        {
          q: 'Once in fifty years a station may fail for a few days. A planner wants to express that risk in euros per year. What does he multiply?',
          options: ['The chance per year, the number of customers and the hours without power', 'The power that customers miss, what it is worth and the repair time', 'The chance per year, the power that customers miss and what it is worth', 'The chance per year, the price of a spare station and its lifetime'],
          answer: 'The chance per year, the power that customers miss and what it is worth',
          why: 'Once in fifty years is a chance of 2% a year. If customers miss €5 million worth of power, the risk is €100,000 a year. With customers and hours you know how many people are affected for how long, but not yet any euros. Without the chance you know how bad one time is.',
        },
        {
          q: 'A grid operator considers a second cable against outages. It costs the equivalent of € 100,000 a year. When is it worth that money?',
          options: ['If it takes away more than € 100,000 of risk per year', 'If it lasts more than forty years without maintenance', 'If the chance of an outage now is smaller than 1% a year', 'If the regulator has approved the second cable'],
          answer: 'If it takes away more than € 100,000 of risk per year',
          why: 'If without the cable you would lose € 150,000 a year on average to outages and with it almost nothing, you earn it back. If it saves only € 40,000, look for something cheaper, such as customers who stop for a while in an outage.',
        },
        {
          q: 'When the power fails, a factory stands still and food spoils in shops. The regulator had it worked out what that costs on average for each megawatt-hour (1,000 kWh) that customers miss. What was the result?',
          hint: 'It is much more than the price of the power itself: think of what a factory loses in an hour without power.',
          options: ['About € 69', 'About € 690', 'About € 69,000', 'About € 6.9 million'],
          answer: 'About € 69,000',
          why: 'Buying a megawatt-hour of power costs only a fraction of that. Missing it costs much more: machines stand still and people cannot work. The exact figure from 2022 is € 68,887. It is called the VOLL (value of lost load), and grid operators use it to decide whether extra backup is worth its money.',
        },
        {
          q: 'A grid operator wants to build a large station on the 110 kilovolt grid without a spare transformer. By its own calculation the risk is small, and it saves millions. Why is it not simply allowed to?',
          options: ['The law lays down with which amount it calculates the risk', 'The law leaves this decision to the national grid operator', 'The law first asks for a second calculation by someone else', 'The law requires a spare here, unless it gets an exemption'],
          answer: 'The law requires a spare here, unless it gets an exemption',
          why: 'A whole city sometimes depends on such a station. That is why the law requires N-1 here: if one component fails, the power may be gone for a short while at most. A better calculation does not change that. With a good reason, it can ask the regulator for an exemption. At lower voltages it may weigh more itself.',
        },
        {
          q: 'A grid operator wants to know whether a backup cable is worth its money. Put the steps in order.',
          kind: 'order',
          items: [
            'Estimate how often it goes wrong, and how much power customers then miss',
            'Work out how many euros that risk is worth per year',
            'Put that amount next to the cost of the cable per year',
          ],
          why: 'You can compare euros per year only with euros per year. So the risk has to be converted first. Without the first estimate you have nothing to convert, and whoever starts with the cost often looks for a risk to match.',
        },
        {
          q: 'A second cable to a hospital and a residential area costs €300,000 a year. A planner estimates outage damage at €200,000 a year: chance times consequence. “So don’t do it”, he says. What is wrong with that? Select all that apply.',
          kind: 'all',
          options: ['He looks too much at the law and too little at money', 'If you estimate the damage per outage higher, the result can flip', 'The chance of an outage is an estimate, so the amount is not certain', 'He should not have counted an outage that rarely happens', 'What an outage means for the hospital does not fit in an amount'],
          answers: ['If you estimate the damage per outage higher, the result can flip', 'The chance of an outage is an estimate, so the amount is not certain', 'What an outage means for the hospital does not fit in an amount'],
          why: 'The €200,000 rests on two estimates: how often it goes wrong and what that costs. Choose them differently, and the cable may pay off after all. In the hospital it is about patients, and you weigh those separately, beside the money. A rare outage simply counts, because the damage can be large.',
        },
      ],
      practice: [
        {
          q: 'A spare cable pays if you calculate with the amount the regulator names for power that customers miss. With the lower amount that you use yourselves, it just does not pay. What do you put in the proposal to management?',
          options: ['The result with the official amount of the regulator', 'Both results, with the amount that belongs to each result', 'The result with the amount that you use for other cables', 'The result with the average of the two amounts'],
          answer: 'Both results, with the amount that belongs to each result',
          why: 'There is something to be said for each of the two amounts, and that is why the decision hangs on that choice. If you show one result, you have already made that choice for management. An average seems fair, but hides that the answer flips. If both amounts gave the same answer, one would be enough.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator in a meeting about a station with an N-1 shortfall. Asset management wants a third transformer; grid planning wants non-firm contracts and to save money. They use different values for an unserved kWh and are stuck.',
        ask: 'How do you move the meeting forward?',
        model: 'I would propose first choosing one agreed value framework, or putting both outcomes side by side so it is visible that the value decides. Then I would ask what hangs off the station that doesn’t fit in euros, such as a hospital. And I would put the decision explicitly with someone who is allowed to accept the risk, with the middle option of a mobile transformer included.',
        rubric: [
          'Makes the value per kWh visible as the deciding assumption',
          'Asks about consequences that fall outside the euros',
          'Puts the decision with someone allowed to accept the risk',
        ],
      },
      sayIt: 'Explain to a board member in 60 seconds why a third transformer pays with one value and not with another.',
      terms: [
        { term: 'Monetised risk', def: 'Probability of failure per year times the consequence in euros: risk in euros per year.' },
        { term: 'Energy not served', def: 'The energy customers don’t get because of an interruption, in MWh.' },
        { term: 'VOLL', def: 'Value of lost load: the value of undelivered electricity; the ACM set it at €68,887 per MWh in 2022.' },
        { term: 'Equivalent annual cost', def: 'An option’s life-cycle cost spread into one yearly figure, so options with different lives compare.' },
        { term: 'Exemption', def: 'Permission from the ACM to deviate from a legal rule, such as N-1.' },
        { term: 'ALARP', def: 'As low as reasonably practicable: reduce a risk until the cost is grossly out of proportion to the gain.' },
      ],
    },
    {
      id: 'eng.gridplanning.plan',
      gist: 'Grid operators publish an investment plan every two years, looking at least ten years ahead; the ACM reviews it and reports under-investment to the minister.',
      title: 'The investment plan',
      pre: [
        {
          q: 'A grid operator writes down which cables and stations it will build. It is the only one in its area, so customers cannot go elsewhere. Who checks whether that plan is reasonable?',
          options: ['The association of grid operators', 'The ministry', 'The regulator, the ACM', 'The provinces, for their own part'],
          answer: 'The regulator, the ACM',
          why: 'The ACM watches companies without competition and is independent of politics and of the grid operators. It looks at a new plan every two years. If a grid operator cannot build enough, the ACM reports that to the minister.',
        },
      ],
      parts: [
        {
          id: 'plan',
          title: 'What the plan contains',
          teach: [
            'Every grid operator, regional and TenneT, makes an investment plan every two years. It looks at least ten years ahead, the planning horizon, and describes the scenarios, the bottlenecks, the measures, what they cost and what won’t be done in time.\n\nThe recent rounds are called IP2024 and IP2026; the ACM reviewed the plans for 2026 in April 2026. Municipalities and provinces read the plan for their own spatial plans.',
          ],
          why: [
            'A grid is built years ahead, so the operator must write down now what it expects, will do and will not manage. Because it is public, municipalities and the regulator can test it and align their own plans.',
          ],
          simpler: [
            'A housing association publishes a maintenance plan: which blocks come up, why and what it costs. Tenants and the municipality can align their own work with it. The investment plan of a grid operator is like that: a public plan with bottlenecks, measures and what will not be done in time.',
          ],
          ask: ['r0'],
        },
        {
          id: 'review',
          title: 'The ACM review',
          teach: [
            'Under the Energy Act, in force since 1 January 2026, the ACM reviews the plans every two years: are they reasonable, transparent and traceable? If a plan falls short, the ACM can impose a binding course of conduct: required improvements for the next plan.\n\nIf a plan shows a grid operator cannot make all necessary investments in time, the ACM reports that under-investment to the minister (article 5.8 of the Energy Act).',
          ],
          why: [
            'A regulator can only test a plan for reasonableness and traceability, so the operator has to put assumptions and choices openly on paper. If it turns out investments will not fit in time, a notification to the minister follows.',
          ],
          simpler: [
            'A pupil hands in an assignment. The teacher does not check whether the idea is nice, but whether the reasoning holds and can be followed. If not, it has to be redone. The regulator tests an investment plan like that: is it reasonable and traceable, and will it really work out?',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'april',
          title: 'The round of April 2026',
          teach: [
            'In April 2026 the ACM gave every grid operator the green light to adopt its IP2026. At the same time it reported under-investment for Coteq, Enexis, Liander, Stedin, TenneT and Westland Infra, and found the plans of Coteq, RENDO and Westland Infra not traceable enough: they get a binding course of conduct for 2028.\n\nThe ACM also saw that grid operators still take too little account of smarter use of the existing grid.',
          ],
          why: [
            'The regulator weighs each plan separately against the same questions: are the assumptions clear, does the work fit the expected demand, is smarter use included? Where that does not show, a mandatory improvement for the next plan follows.',
          ],
          simpler: [
            'An inspector walks past all vehicles on the site: nearly all may go on, some get a re-inspection, and the inspector remarks that not enough drivers do the cheap tyre check. The regulator inspects the plans like that: most approved, some sent back, plus a remark about smarter use.',
          ],
          ask: ['r3'],
        },
        {
          id: 'money',
          title: 'Money and the planning cycle',
          teach: [
            'The money: grid operators expect to have to invest more than €200 billion together in the coming years. Under the cost-based regulation of 2027–2031 they recover efficient costs, and the ACM reviews the plans more on substance.\n\nThe plan is the public face of an internal cycle: forecast, bottlenecks, solutions, prioritisation, work package. The next lessons walk through those steps.',
          ],
          why: [
            'Building a grid costs money the operator advances; it earns it back through tariffs customers pay. That is why regulation decides which costs it may recover, and why the regulator looks at the content of the plans.',
          ],
          simpler: [
            'A neighbourhood shop buys a new fridge, pays for it from the till and passes part of it on in the prices. The owner may not simply ask any price. A grid operator advances money in the same way and gets it back through tariffs, within the rules of the regulator.',
          ],
          ask: ['r4'],
        },
        {
          id: 'pitfall',
          title: 'A plan that promises too much',
          teach: [
            'Pitfall: a plan that promises more than the organisation can build. Experts argue whether grid operators should plan on the heaviest scenario; in April 2026 the ACM asked the minister for sharper political choices, so that not every possible future has to be built for at once.\n\nA sharp question: “Which investments from the previous plan were not done in time, and why?”',
          ],
          why: [
            'A plan that promises more than people and materials can build does not get built: execution capacity is the limit, not the money in the plan. So it needs an honest answer on what failed in the previous plan.',
          ],
          simpler: [
            'A cook puts the whole menu on the card while the kitchen is small. Then the dishes come late or not at all. What you promise has to fit in the kitchen. A plan that promises more than the organisation can build is a promise on paper in the same way.',
          ],
          example: {
            kind: 'worked',
            text: 'A region’s investment planning team counts 120 bottlenecks in the next ten years. The teams solve 9 a year on average, so 90 in ten years: 30 bottlenecks, a quarter, do not come in time. The investment plan must show that honestly, because a report of under-investment follows. A measure costs about €4 million on average, so the programme about €480 million.\n\nThe discussion then turns to three routes: solve more per year (standardise, more work planners), fewer bottlenecks (flexibility, smarter use) or a fair order (prioritisation).',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “There are 120 bottlenecks in the IP, but we manage nine a year. The plan now says so honestly.”',
      recall: [
        {
          q: 'A port wants to use twice as much power in eight years. It reads the grid operator’s investment plan to see whether the grid can handle that by then. What does it find in there? Select all that apply.',
          kind: 'all',
          options: ['What the port will pay per month for power', 'How demand for power may grow, according to the grid operator', 'Where the grid gets too full in the coming years', 'In which order the grid operator connects companies on the waiting list', 'What it is going to build and what that costs', 'What it will not finish in time'],
          answers: ['How demand for power may grow, according to the grid operator', 'Where the grid gets too full in the coming years', 'What it is going to build and what that costs', 'What it will not finish in time'],
          why: 'The plan looks at least ten years ahead: scenarios, bottlenecks, measures, costs and what will not be done in time. So the port sees whether anything is built in its area. It is about the grid itself. What a customer pays and who goes first on the waiting list are not in it.',
        },
        {
          lintOk: 'Acting on complaints is how many people picture a regulator; the plans are reviewed in a fixed round.',
          q: 'A grid operator makes a plan with all the cables and stations it will build. The regulator, the ACM, reviews it. How often is there such a new plan to review?',
          hint: 'Use changes fast, but building takes years. Which rhythm fits that?',
          options: ['Yearly, together with the tariffs', 'Once in two years', 'Once in five years', 'When a customer or municipality complains'],
          answer: 'Once in two years',
          why: 'Five years is too long: in that time so many heat pumps and charge points are added that the plan is no longer right. A new plan every year would be too much work, because building takes years. So no complaint is needed for the ACM to look.',
        },
        {
          q: 'A grid operator writes in its plan that it cannot lay all the cables needed on time. The regulator, the ACM, reads that. What does it do?',
          options: ['The ACM reports it to the minister', 'The ACM raises the grid operator’s tariffs', 'The grid operator loses its grid for a time', 'The ACM scraps the cables that will be late'],
          answer: 'The ACM reports it to the minister',
          why: 'The regulator checks, but has no technicians of its own and builds nothing. If it really cannot be done on time, it is a matter for politics. In April 2026 the ACM made such a report for six grid operators at once.',
        },
        {
          lintOk: 'Replacing old cables is a well-known worry about grids; the ACM pointed at something else.',
          q: 'In April 2026 the regulator judged the building plans of the grid operators. They were full of new cables and stations. What did the regulator still miss most?',
          options: ['Replacing old cables and transformers', 'Smarter use of the cables already in the ground', 'The growth in the number of solar panels on roofs', 'The cost of land and permits'],
          answer: 'Smarter use of the cables already in the ground',
          why: 'Building takes years and there are too few technicians. Meanwhile many cables are full for only a few hours a day. With batteries, or customers who shift their use, more can already fit now. So that belongs in such a plan too.',
        },
        {
          q: 'Behind a grid operator’s investment plan is a cycle that keeps coming back. Put the steps in order.',
          kind: 'order',
          items: [
            'Make the forecast: how much demand is coming',
            'Find the bottlenecks: where will it get too full',
            'Think of solutions for each bottleneck',
            'Prioritise: choose which solution goes first',
            'Put together the work package from the chosen solutions',
          ],
          why: 'Each step uses the one before: without a forecast you do not know where it gets full, and without solutions there is nothing to choose. There are too few people for everything, so you only make the work package after choosing.',
        },
        {
          q: 'An investment plan promises more than the organisation can build. Which question helps prevent that?',
          options: ['How many investments the plan contains in total, and what they cost', 'Whether the plan is also public for municipalities and residents', 'How many municipalities have read and assessed the plan', 'Which investments from the previous plan did not work out, and why'],
          answer: 'Which investments from the previous plan did not work out, and why',
          why: 'If only half was done last year, and the new plan is just as full, it will happen again. By finding out why projects were left, you see how much your people can really handle. A list of amounts does not show that.',
        },
      ],
      practice: [
        {
          q: 'A grid operator has its building plan checked by the regulator, the ACM. The answer has three difficult terms. What does each one mean?',
          kind: 'match',
          pairs: [
            ['Planning horizon', 'How far ahead the plan looks: at least ten years'],
            ['Binding course of conduct', 'An order: this must be better in the next plan'],
            ['Under-investment', 'The grid operator cannot build what is needed on time'],
          ],
          why: 'The first is a demand on any plan. You get the second if the plan is not good enough, for example because nobody can follow the choices. The third is the most serious: it goes on to the minister, because customers then end up without power or have to wait a long time.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator. The ACM has asked for the next investment plan to be more traceable: why is each project in it, and why in that year? The team has the reasoning spread over spreadsheets of different planners.',
        ask: 'Where do you start?',
        model: 'I would first pick one project and trace the chain back with a planner: which forecast, which scenario, which load flow, which solution and why this year. From that one example I would make a fixed format that answers the same questions for every bottleneck. Then I would look at which steps are manual now, so the format isn’t only filled in for the ACM but also helps the work itself.',
        rubric: [
          'Traces one project from forecast to year',
          'Turns that into a fixed format for all bottlenecks',
          'Makes sure the format helps the team’s own work, not only the review',
        ],
      },
      sayIt: 'Explain to a councillor in 60 seconds what is in an investment plan and why the ACM reviews it.',
      terms: [
        { term: 'Investment plan', def: 'The public plan in which a grid operator sets out its bottlenecks and planned expansions every two years; the ACM reviews it.' },
        { term: 'Planning horizon', def: 'How far ahead a plan looks; for an investment plan at least ten years.' },
        { term: 'Binding course of conduct', def: 'Required improvements the ACM imposes on a grid operator whose plan falls short.' },
        { term: 'Energy Act', def: 'The act that since 1 January 2026 sets the framework for grids and energy markets; replaced the Electricity Act of 1998 and the Gas Act.' },
        { term: 'Under-investment', def: 'A grid operator cannot make all necessary investments in time; the ACM reports it to the minister.' },
      ],
    },
    {
      id: 'eng.gridplanning.investment',
      gist: 'Grid operators plan against scenarios and build before demand is certain, because lead times are long; no-regret steps pay off in every scenario.',
      title: 'Investment planning',
      pre: [
        {
          q: 'A city needs a new, large transformer station. How long does that take in the Netherlands roughly, from the first plan until the station supplies power?',
          options: ['About 6 months to a year', 'About 1 to 2 years', 'Often 5 to 10 years', 'About 2 to 3 years, with a permit'],
          answer: 'Often 5 to 10 years',
          why: 'The building itself is the shortest part. Finding a place, bringing residents along and getting permits takes most of the years. So whoever waits until the grid is full is years too late. That is why a grid operator often starts looking for land before it seems needed.',
        },
      ],
      parts: [
        {
          id: 'scenarios',
          title: 'Planning against a scenario',
          teach: [
            'Grid operators plan against a scenario, never against a single forecast: a consistent picture of future demand and generation.\n\nNationally there are shared scenarios for 2030 to 2050: II3050, the grid operators’ joint outlook, worked out in Netbeheer Nederland’s scenarios. Regionally the regional energy strategies (RES), municipal heat plans and the real queue count.',
          ],
          why: [
            'A plan can only be defended if the future it rests on is clear. So shared scenarios serve as the background and are supplemented regionally with real data: municipal plans and the queue.',
          ],
          simpler: [
            'A farmer does not choose crops by today’s weather, but by a coherent picture of the season: a wet variant and a dry variant. They choose what yields something in any case. A grid operator plans against scenarios in the same way, supplemented with what is already known locally.',
          ],
          ask: ['r4'],
        },
        {
          id: 'bottlenecks',
          title: 'The bottleneck list',
          teach: [
            'The bottleneck list. Run load flows per scenario per year and you see where and when each asset goes over its limit. Each bottleneck gets a solution (an extra cable, a third transformer, a new station), a price and a date.\n\nThat way it becomes the investment plan the ACM reviews and municipalities can read. Ask: “Which bottlenecks have moved since the previous plan, and why?”',
          ],
          why: [
            'Run the load flow per scenario and per year and you see, per asset, the year it reaches its limit. Sort that and you get a list of where and when something must happen, with solution, price and date.',
          ],
          simpler: [
            'A mechanic who goes over a car notes for each part when it needs replacing, what it will be and what it costs. A bottleneck list becomes a plan in the same way: per asset the year, the solution and the price.',
          ],
          ask: ['r5'],
        },
        {
          id: 'queue',
          title: 'Priority in the queue',
          teach: [
            'Prioritising. More is needed than there are people and money, so bottlenecks are ranked by risk (overload, safety), waiting customers and how ready the solution is.\n\nFor the connection queue, the ACM lets grid operators give priority to projects with social value: first projects that relieve congestion, then safety (such as hospitals, emergency services and defence), then basic needs (such as housing and education). The revised framework keeps that order, and since 1 July 2026 there is one queue for small and large consumption.',
          ],
          why: [
            'There are too few people and too little money for everything at once, so the order decides who is helped first. Priority for projects that relieve congestion or serve safety keeps the grid workable for the greatest possible public interest.',
          ],
          simpler: [
            'In the emergency department the most seriously ill are helped before anyone else, not whoever has waited longest. Projects that relieve congestion or serve safety get priority in the queue in the same way, and homes and schools come after.',
          ],
          ask: ['r3'],
        },
        {
          id: 'leadtime',
          title: 'Lead times and building ahead',
          teach: [
            'Lead times (rule of thumb): LV reinforcement and new MV/LV stations, months to a year; MV cables and stations, one to three years; a new HV/MV substation, 5 to 10 years, mostly site and permits.\n\nSo you have to build before demand is certain: anticipatory investment. The ACM accepts this when it follows from plausible scenarios. Experts argue about the balance: build too early and assets sit idle; wait for certainty and you are always late.',
          ],
          why: [
            'Building a substation takes years because land, permits and design come one after another. If you wait until demand is certain, you stand that many years without capacity. That is why you build on the basis of likely scenarios.',
          ],
          simpler: [
            'You do not plant a tree only when you need shade: it needs time to grow. A grid has to be built ahead in the same way, on what is likely to come. Building too early costs money for nothing, building too late makes the customer wait.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'noregret',
          model: { id: 'eng.gridplanning.investment.noregret', after: 0 },
          title: 'No-regret steps',
          teach: [
            'A no-regret measure is a step that pays off in every scenario. Buying a site or starting permits early often is; building the whole station often isn’t.\n\nQuestions that land well in a planning meeting: “Which scenario is this based on?”, “What happens to the date if demand comes faster?” and “Which steps are no-regret?” Pitfall: a plan on one scenario that everyone forgot was only one.',
          ],
          why: [
            'Some steps are needed in every scenario: reserving a site or arranging a permit does not change if demand comes faster or slower. Such a step is never a waste, while a complete substation can be.',
          ],
          simpler: [
            'A removal firm prepares boxes, applies for a parking permit for the van and arranges the keys. Those steps stay useful whether a lot or little furniture goes along. Unloading the whole house starts only when everything is certain.',
          ],
          example: {
            kind: 'worked',
            text: 'A region has one team of substation engineers free to start one new HV/MV substation this year. Station A goes over its limit in 2029 in every scenario, with 15 MW of requests waiting behind it. Station B goes over around 2030 in the high scenario and only around 2045 in the low one; the operator already owns a site there. Separately, feeder C is over its limit today; the fix is 2 km of cable, 18 months, by the cable team.\n\nFeeder C needs the cable team, not the substation engineers, so start it now. Station A: demand is certain, and with a 5 to 10-year lead time it is already late, so the substation team starts A, with non-firm contracts for the 15 MW in the meantime. Station B gets a no-regret step: start permits on the owned site, and decide on building once the scenarios are clearer.',
            split: 'Feeder C needs the cable team, not the substation engineers, so start it now. Station A:',
          },
          ask: ['r2', 'c0'],
        },
      ],
      said: 'What engineers say: “In the high scenario that station is full in 2030. If we wait until it’s certain, it won’t stand until 2036.”',
      recall: [
        {
          q: 'A new substation must be ready in 2033. How do you determine the year in which the work must start at the latest?',
          options: ['You wait until demand is certain and then start', 'You count forward from the current year with the average growth', 'You start in the year in which the ACM reviews the plan', 'You count back from 2033 with the lead time of the project'],
          answer: 'You count back from 2033 with the lead time of the project',
          why: 'A start date follows from the date something must be ready, minus the lead time. With 5 to 10 years for a substation, the start comes well before the date on which demand is certain.',
        },
        {
          q: 'A grid planner expects a village to use far more power in five years, but that is not certain. He can build an extra station now. What is the biggest risk of that?',
          options: ['The money has been spent and the station is hardly used', 'The regulator no longer approves the next plans', 'The power in the village fails more often with the extra station', 'Building takes longer than if he waits a while'],
          answer: 'The money has been spent and the station is hardly used',
          why: 'If the growth does not come, money and crews have gone into an empty station while customers elsewhere are waiting. Waiting until it is certain is no option either, because building takes years. So a planner often starts with the land and the permit: those nearly always come in useful.',
        },
        {
          lintOk: 'No regret is often read as little money lost; the lesson means useful in every scenario.',
          q: 'A grid operator is sure that a station has to be added some day, but not whether that is in five or fifteen years. It wants a step now that it will not regret. Which one fits?',
          hint: 'It does not know the future. For which spending does that not matter?',
          options: ['Build the station now, because building takes years anyway', 'Wait until the growth is clear, because that costs nothing', 'Buy the land now, because suitable land is hard to find', 'Plan for the fastest growth, because then you are safe'],
          answer: 'Buy the land now, because suitable land is hard to find',
          why: 'The land is needed either way. If growth is slow, it lies ready a little longer. A station that stands empty for ten years is a regret. Waiting looks free, but land and permits take years, and with fast growth you do not have those. Such a step is called no-regret.',
        },
        {
          q: 'The grid in an area is full and four projects are on the waiting list. Under the rules one kind of project may go first of all. Which one?',
          options: ['The project that has been on the list longest', 'The project that asks for the most power', 'The project that offers the most money for it', 'The project that makes room for the others'],
          answer: 'The project that makes room for the others',
          why: 'A battery that gives power back at busy hours makes the whole queue shorter. Such a customer is called a congestion reliever and goes even before police and hospitals. After that come safety and basic needs, and whoever has no priority waits in order of application.',
        },
        {
          q: 'A planner wants to know how much power a region needs in ten years. Which information helps him? Select all that apply.',
          kind: 'all',
          options: ['How many stations a contractor can build per year', 'Where the region wants wind turbines and solar farms', 'Which neighbourhoods the municipality takes off gas', 'How many new technicians are added per year', 'Which companies are already on the waiting list'],
          answers: ['Where the region wants wind turbines and solar farms', 'Which neighbourhoods the municipality takes off gas', 'Which companies are already on the waiting list'],
          why: 'Neighbourhoods without gas get heat pumps, and companies on the waiting list really will want power. That decides the demand. Contractors and technicians decide something else: how much of it you can build on time. Keep those two questions apart.',
        },
        {
          q: 'A grid operator has scenarios for how much power will be needed later. How does that become an investment plan? Put the steps in order.',
          kind: 'order',
          items: [
            'Calculate per scenario and per year how full the grid gets',
            'See where and when a cable or transformer goes over its limit',
            'Give each bottleneck a solution, a price and a date',
            'Bring everything together in the investment plan the ACM reviews',
          ],
          why: 'A scenario is still only an expected demand. Only when you calculate it on the grid do you see where it gets tight and when. Then you know what to solve, and all of that is the plan the ACM reviews.',
        },
      ],
      practice: [
        {
          q: 'If power use grows fast, a substation is full around 2030. If it grows slowly, that takes until around 2045. The grid operator already has land for a new substation. Permits take years. What is the best thing for the grid operator to do?',
          kind: 'best',
          options: ['Build the new substation now, because it may go fast', 'Apply for the permit now, and decide about building later', 'Take the new substation out of the plan, because it may also go slowly', 'Wait until it is certain, and then apply for the permit'],
          answer: 'Apply for the permit now, and decide about building later',
          close: 'Build the new substation now, because it may go fast',
          why: 'A permit costs little and takes long, building costs a lot and can wait. That way you are on time if it goes fast, and with slow growth the permit is useful too. Building now is right if the station is full around 2030 even then.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator helping the investment planning team. Every quarter the team spends weeks recalculating all scenarios for all stations, and the final ranking barely changes.',
        ask: 'What do you ask before proposing a lighter process?',
        model: 'I would ask which stations really moved in the ranking over the last four quarters, and why. If it’s always the same ten near their limits, I would propose recalculating everything once a year and each quarter updating only stations near their limit or with large new requests. And I would check with the users of the ranking whether a lighter cycle still gives them what they need.',
        rubric: [
          'Asks for evidence of how often the ranking really changes',
          'Proposes focusing effort on stations near their limits',
          'Checks what the users of the ranking need',
        ],
      },
      sayIt: 'Explain to a municipal official in 60 seconds why the grid operator builds before demand is certain.',
      terms: [
        { term: 'Scenario', def: 'A consistent picture of future demand and generation that planners calculate against.' },
        { term: 'II3050', def: 'The Integrated Infrastructure Outlook 2030–2050: the grid operators’ scenarios for the energy system.' },
        { term: 'Bottleneck', def: 'A place and year where an asset goes over its limit in a scenario.' },
        { term: 'Anticipatory investment', def: 'Building grid capacity before demand is certain, because lead times are long.' },
        { term: 'No-regret measure', def: 'A step that pays off in every scenario.' },
      ],
    },
    {
      id: 'eng.gridplanning.prioritise',
      gist: 'Rank bottlenecks on a few criteria, use NPV per measure, and also ask what a project yields per scarce unit, such as MW per team-year.',
      title: 'Prioritising: risk, NPV and scarce people',
      pre: [
        {
          q: 'In ten places the power grid is too full. This year there are enough technicians for three. How do you choose which three?',
          options: ['The places with the oldest cables and stations', 'The places that were complained about first', 'The places that solve the most per technician', 'The places with the largest surface area'],
          answer: 'The places that solve the most per technician',
          why: 'Technicians are the scarcest here. If one project helps a hundred customers with ten technicians, and the other only twenty with the same ten, the choice is quickly made. Old or reported early says nothing about how much you solve with it.',
        },
      ],
      parts: [
        {
          id: 'criteria',
          title: 'A handful of criteria',
          teach: [
            'Grid operators rank bottlenecks on a handful of criteria (weighted differently per operator): legal duty and safety, the monetised risk of the existing grid, waiting customers in MW, and how ready the solution is: land, permit, design.\n\nNote: the ACM’s prioritisation framework sets the order of customers in the queue, not which project is built first. In practice planners do look at which projects unlock socially important requests.',
          ],
          why: [
            'When there are more bottlenecks than capacity, every project must be measured the same way. Put criteria such as safety, risk, waiting customers and readiness side by side and the project that solves most and is fastest comes first.',
          ],
          simpler: [
            'A chief editor chooses which news goes on the front page: what matters most, what touches the most readers and what is ready to print. A grid operator ranks bottlenecks in the same way on legal duty, risk, waiting customers and readiness.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'npv',
          title: 'The business case and NPV',
          teach: [
            'Each measure needs a business case. The NPV (net present value) counts all future cash flows, discounted to today, minus the investment; discounting uses the discount rate. Grid operators often take the return the ACM allows on their capital.\n\nBenefits are risk removed, losses avoided and customers connected. For large projects there is sometimes a social cost-benefit analysis (SCBA), which also counts benefits to society.',
          ],
          why: [
            'A euro later is worth less than a euro now, because you can put it to use now. The discount rate converts future benefits back to today, so you can fairly set them next to the investment.',
          ],
          simpler: [
            'A friend promises you an amount after a while. You would rather have it now, because then you can do something with it straight away. The promise is worth less than the same amount now. Net present value converts all future benefits back to today in the same way.',
          ],
          ask: ['r0'],
        },
        {
          id: 'bundling',
          title: 'Bundling',
          teach: [
            'Bundling often saves more than clever ranking: combining reinforcement with the replacement of old cables that are due anyway, and with the municipality’s street works. Dig once, switch once.\n\nThat can mean a project goes a bit earlier or later than the ranking says, because bundling tips the balance.',
          ],
          why: [
            'Every dig and every switching operation costs fixed time and disruption, no matter how much you put in that hole. If you do reinforcement, replacement and street works in one job, you share those fixed costs.',
          ],
          simpler: [
            'Renovating a bathroom while the floor is open anyway is smarter than later replacing the pipes and breaking it up again. The disruption and clearing up then come with the same job. A grid operator bundles reinforcement, replacement and street works in the same way.',
          ],
          ask: ['r4'],
        },
        {
          id: 'scarcity',
          title: 'Scarcity as the denominator',
          teach: [
            'Many grid operators use a multi-criteria analysis: each project gets scores on the criteria, with weights, and the sum gives the rank. Useful for discussion, but the weights are choices.\n\nBecause people are scarcer than money, a second number helps: what does a project deliver per unit of scarcity, for example MW unlocked per team-year of substation engineers? That pulls forward projects that need little scarce work.',
          ],
          why: [
            'A project that opens up a lot of MW but uses up all the scarce engineers holds other projects back. If you divide the result by what is scarce, you see which project gives the most per scarce unit.',
          ],
          simpler: [
            'A market trader with a small stall does not only look at what a product earns, but at how much shelf space it takes. Products that need little shelf come forward. A planner looks at what a project yields per unit of scarce work in the same way.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'pitfalls',
          title: 'Pitfalls in prioritising',
          teach: [
            'Pitfalls: everything is “urgent”; weights nobody can explain; a ranking that is overturned every quarter. Experts argue whether social value fits in euros, and how open to be with customers who have to wait.\n\nA sharp question: “Which scarcity are we ranking on: money, people or material? And what does the ranking say if we use that scarcity as the denominator?”',
          ],
          why: [
            'If everything is called urgent, the word says nothing; if nobody can explain the weights, nobody can defend the ranking; and a list that keeps changing makes teams start over again and again.',
          ],
          simpler: [
            'A to-do list with everything at the top does not help with choosing. A ranking nobody can explain, nobody believes. And whoever keeps shuffling the order starts everything and finishes nothing. Bottlenecks work the same way: urgent means something, or else nothing.',
          ],
          example: {
            kind: 'faded',
            text: 'A region has 3 team-years of substation engineering this year. Three candidates:\nP: €6 million, unlocks 20 MW from the queue, needs 3 team-years (about 6.7 MW per team-year).\nQ: €2 million, unlocks 6 MW, needs 1 team-year (6 MW per team-year).\nR: €4 million, lowers the risk of an old station by €250,000 a year for 40 years; needs 1.5 team-years. At a discount rate of 4% the NPV of R is about €0.95 million positive: R pays on its own.',
            ask: 'What would you do now?',
            reveal: 'With 3 team-years you can do P alone (20 MW), or Q plus R (6 MW plus the risk). On waiting customers P wins. But first ask whether R’s risk is a safety risk: then R goes first. Otherwise P now, R next year, and see whether a contractor or a standard design can carry Q without substation engineers.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “Money we have. It’s about what we get most out of three team-years of substation engineering.”',
      recall: [
        {
          q: 'Cable A yields € 1 million next year, cable B only in twenty years. In the calculation a planner gives B’s million a much lower value. Why?',
          options: ['Money you get later is worth less now', 'The regulator does not count later proceeds', 'Later proceeds often turn out lower in reality', 'Costs and proceeds have to fall in the same year'],
          answer: 'Money you get later is worth less now',
          why: 'With a million from next year you can do something else for twenty years, or you have to borrow less. That is why a planner converts everything back to today. Then you can put a fast and a slow solution side by side fairly.',
        },
        {
          q: 'Two projects give power to equally many customers on the waiting list. One takes three years of work by a specialised engineer, the other one year. There is enough money, but not enough such engineers. What is the best way to compare the projects?',
          kind: 'best',
          options: ['By what they cost in total in euros', 'By how much room they give per engineering year', 'By how old the station is that they belong to', 'By how many customers are on the waiting list'],
          answer: 'By how much room they give per engineering year',
          close: 'By what they cost in total in euros',
          why: 'Divide the result by what is scarcest. Here that is the engineers: with three years of work you could also do three of the other projects. The total cost is the best measure if the money has run out and there are enough people.',
        },
        {
          q: 'The regulator, the ACM, has made a list of who goes first when the power grid is full. Police and hospitals are high on it, for example. What is that list about?',
          options: ['About which cables and stations are built first', 'About which customer gets power first when room comes free', 'About which customers pay the least for their power', 'About which customers get less first when it is busy'],
          answer: 'About which customer gets power first when room comes free',
          why: 'When room comes free somewhere, the list decides who may use it. Which cable is laid first is up to the grid operator. And who uses less at busy hours is agreed separately, in return for payment.',
        },
        {
          q: 'A grid operator used to rank its projects by cost. Now it first looks at how many designers and technicians each project needs. What is the best reason for that?',
          options: ['People are now scarcer than budget', 'Projects with few people are also the cheapest', 'People are the largest cost item', 'With few people less goes wrong'],
          answer: 'People are now scarcer than budget',
          why: 'A lot of money has been added in recent years, but training a designer or technician takes years. If you choose the cheapest project and it takes the most people, more others are left undone.',
        },
        {
          q: 'On a grid operator’s ranking a cable reinforcement is in place 9 and replacing old cables in the same street in place 14. What is the best consideration?',
          kind: 'best',
          options: ['Follow the ranking strictly, because the order is already justified', 'Do the reinforcement and let the replacement wait until later', 'Combine both and reinforce a bit later, if that saves digging', 'Combine both, even if the reinforcement then comes years later'],
          answer: 'Combine both and reinforce a bit later, if that saves digging',
          close: 'Combine both, even if the reinforcement then comes years later',
          why: 'Digging once often saves more than the exact order, so a little later is fine. But the reinforcement ranks higher for a reason: waiting for years leaves the bottleneck in place. Combining with years of delay is right only when the bottleneck itself is also years away.',
        },
        {
          q: 'A grid operator makes a ranking of projects, because there are too few people to do everything at once. What makes such a list stop working? Select all that apply.',
          kind: 'all',
          options: ['A cable goes sooner because the municipality is opening the street anyway', 'Almost any project gets the label “urgent”', 'Nobody can explain where the points come from', 'Next to the points it also shows how many technicians a project takes', 'The order is overturned once in a few weeks'],
          answers: ['Almost any project gets the label “urgent”', 'Nobody can explain where the points come from', 'The order is overturned once in a few weeks'],
          why: 'If everything is urgent, the list no longer chooses. If nobody understands the points, whoever shouts loudest wins. And crews cannot prepare anything if the order keeps shifting. Riding along with the municipality’s work is a good reason to deviate.',
        },
      ],
      practice: [
        {
          q: 'There are too few engineers. Project P gives 20 MW of room for the waiting list. In that time you can also do Q and R: 6 MW, and an old station gets more reliable. What is the best first question?',
          kind: 'best',
          options: ['How many engineering hours are needed per MW', 'Whether a contractor can prepare project Q', 'What can happen if the old station fails', 'How many customers are on the waiting list at Q'],
          answer: 'What can happen if the old station fails',
          close: 'Whether a contractor can prepare project Q',
          why: 'If someone can get hurt when the station fails, that goes first, however much room P gives. That one answer can turn the choice around. Hours per MW only says something about room, and there P already wins. If there is no danger, the contractor is the best next question: that frees engineers.',
        },
        {
          q: 'A grid operator chooses which bottlenecks to tackle first. Which question does each criterion ask?',
          kind: 'match',
          pairs: [
            ['Legal duty and safety', 'Does this project have to happen for the law or for safety?'],
            ['Risk in euros', 'What does a failure of the existing grid cost per year?'],
            ['Waiting customers', 'How many MW from the queue does it free up?'],
            ['Ready to execute', 'Are land, permit and design in place?'],
          ],
          why: 'A bottleneck with little risk can still go first, because many customers are waiting or because the permit is already settled. That is why you ask several questions. How much each one counts differs per grid operator.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator. The bottleneck ranking comes from a multi-criteria analysis with twelve criteria. Every month regional managers ask to move a project up, and nobody can explain why one project sits above another.',
        ask: 'What do you propose?',
        model: 'I would bring the twelve criteria back to the few that really decide the rank: see which criteria change the order when you leave them out. Then I would add one number per project per scarce resource, such as MW per team-year. And I would agree a fixed moment each quarter to change the list, with a short reason per change, so the monthly pushing stops.',
        rubric: [
          'Reduces the criteria to what really decides the order',
          'Adds a measure per scarce resource',
          'Agrees a fixed moment and reasoning for changes',
        ],
      },
      sayIt: 'Explain to a regional manager in 60 seconds why the project with the most MW doesn’t always go first.',
      terms: [
        { term: 'NPV', def: 'Net present value: all future cash flows discounted to today, minus the investment.' },
        { term: 'Discount rate', def: 'The yearly rate used to bring future cash back to today; usually the company’s required rate of return.' },
        { term: 'SCBA', def: 'Social cost-benefit analysis: a business case that also counts costs and benefits to society.' },
        { term: 'Bundling', def: 'Combining several jobs in one street or outage, so you dig and switch once.' },
        { term: 'Multi-criteria analysis', def: 'Scoring projects on several weighted criteria; the weighted sum gives the rank.' },
      ],
    },
    {
      id: 'eng.gridplanning.execution',
      gist: 'A plan moves as fast as the narrowest step in the chain; improvement usually helps most in the waiting and rework, not in the field.',
      title: 'From plan to built grid',
      pre: [
        {
          lintOk: 'Scarce copper makes the news, so it tempts as the cause; the lesson points at people and crews.',
          q: 'A grid operator doubles its budget for grid expansion, but then does not build twice as much grid. What holds that back most in the Netherlands?',
          options: ['There are too few people and crews for the work', 'Contractors raise their rates when there is more work', 'The ACM releases the extra money only after a year', 'Copper and aluminium get scarcer with the demand'],
          answer: 'There are too few people and crews for the work',
          why: 'Every job needs people to prepare it and carry it out, and in the Netherlands they have been scarce for years. Twice the money does not suddenly give you twice the technicians. Higher rates and expensive copper make a job cost more, but without a crew it does not move at all.',
        },
      ],
      parts: [
        {
          id: 'chain',
          title: 'The narrowest step in the chain',
          teach: [
            'A plan moves as fast as the narrowest step of the chain: design, work preparation, permits, materials, switching, crews, commissioning. Work preparation turns a design into a complete, buildable job: drawings, materials, permits, switching plan.\n\nDutch grid operators have been short of field technicians and work planners for years. Doubling the budget does nothing if the work planners can only prepare so many jobs a week.',
          ],
          why: [
            'Work moves to the next step only when the previous is done, so the slowest step decides how much is finished per year. More money for the plan changes nothing if all jobs pass through the same narrow step.',
          ],
          simpler: [
            'If you pour a bucket of water into a funnel, it empties at the speed of the narrow end. A bigger bucket above the funnel speeds up nothing. A plan goes as fast as its narrowest step in the same way: design, permit, material or crews.',
          ],
          ask: ['r5'],
        },
        {
          id: 'standard',
          title: 'Standardising',
          teach: [
            'Standardisation is one design for many jobs: a standard MV station, a standard substation layout, a standard materials kit. It saves design time, allows bulk purchasing, lets materials move to another job when one stalls, and makes crews faster because they know the work.\n\nEvery non-standard design costs preparation hours and rework: redoing part of a job because something was wrong or changed. Grid operators increasingly share standards.',
          ],
          why: [
            'A standard design only needs to be devised and checked once, and everything around it (material, tools, people) then fits every job. A deviating design starts from zero each time and gives more mistakes.',
          ],
          simpler: [
            'A fast-food chain makes the same sandwich everywhere in the same steps. Staff know the work, purchasing is done in large quantities and an employee can work at another branch without explanation. A standard design saves time and mistakes in the same way.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'contractors',
          title: 'Contractors and framework agreements',
          teach: [
            'Much field work is done by a contractor, an outside company, on a long-running framework agreement: one contract for a flow of jobs at fixed rates. Switching and grid operation usually stay in-house.\n\nContractors need a steady, predictable flow: work packages released on time, complete, with permits sorted. Release erratically and crews stand idle, then overtime, then claims. Experts argue whether contractors should prepare standard jobs themselves.',
          ],
          why: [
            'A contractor keeps fixed crews and equipment; those costs go on even when there is nothing to do. If work arrives erratically, crews stand idle or work overtime, and both cost money that is passed on.',
          ],
          simpler: [
            'A taxi company with fixed drivers plans well with an even stream of rides. If all rides come together, not enough cars are available; if they drop away, drivers stand idle. Contractors need a predictable stream of work in the same way.',
          ],
          ask: ['r2'],
        },
        {
          id: 'permits',
          title: 'Permits and space',
          teach: [
            'Permits and space. Finding a spot for an MV station in a neighbourhood, or a site for a substation, can take longer than building.\n\nMunicipalities decide on space, so early agreements, such as reserving station sites in new housing areas, save years. Cable work needs a KLIC notification (asking where other cables and pipes lie) and local digging permits.',
          ],
          why: [
            'A substation needs land, owned by a municipality or private owner with their own plans. Permits and negotiations follow their own procedure that does not speed up with more people, so securing space early saves years.',
          ],
          simpler: [
            'Whoever builds a shed has to know where it may stand, and the neighbours, the municipality and the pipes in the ground all have an opinion. The building itself is then quick. Finding a spot for a substation can likewise take longer than the construction.',
          ],
          ask: ['r4'],
        },
        {
          id: 'rework',
          title: 'Where improvement work helps',
          teach: [
            'Where improvement work helps most (rule of thumb): not in the field, which is often under 10% of the lead time, but in the waiting and rework around it.\n\nAim for first time right: a job prepared so it can be built without rework or a second visit. Release only ready work, bundle jobs by area and outage, level the flow to contractors. Measure the share of jobs released ready, weekly plan reliability and the lead time per step.',
          ],
          why: [
            'A job that is not right at once goes back to an earlier step or gets a second visit. The lead time therefore sits mostly in waiting and repair, not in the work itself.',
          ],
          simpler: [
            'A plumber who arrives without the right part has to go back. The work itself is short, the driving back and waiting cost the time. The lead time of a job likewise sits mostly in waiting and repair. Being well prepared and done in the same visit saves the most.',
          ],
          example: {
            kind: 'faded',
            text: 'A region plans 1,200 MV/LV station jobs next year. Contractors say they can build 1,300.\n\nThe region has 10 work planners. Without rework they prepare 880 jobs a year together. But 30% of prepared jobs come back for rework (design changes, wrong grid data), costing half the original preparation time each time. Net, preparation therefore comes to about 765 jobs.',
            ask: 'What would you do now?',
            reveal: 'Preparation is the constraint, not the contractors. The 1,200 won’t happen; say so now and agree which jobs go first.\n\nThen attack the constraint: find the biggest causes of rework (halving it to 15% brings it to about 820 jobs), use standard designs so a job needs less preparation, and consider letting the contractor prepare standard jobs.',
          },
          ask: ['r3', 'c0', 'c1'],
        },
      ],
      said: 'What engineers say: “The contractors are desperate for work, but we can’t get the packages ready fast enough.”',
      recall: [
        {
          q: 'Before a crew can dig, planners get the job ready: drawing, permit, materials. A team wants to know how many jobs it can handle per year. What does that depend on?',
          options: ['On how many crews stand ready outside to dig', 'On how much money the grid operator may spend this year', 'On how many people there are, and how much they must redo', 'On how many customers are waiting for power right now'],
          answer: 'On how many people there are, and how much they must redo',
          why: 'Five people who each do three jobs a week reach about 700 a year. If a third comes back because something was wrong, it is far fewer. So preventing mistakes can yield as much as hiring extra people.',
        },
        {
          q: 'A grid operator built each distribution substation (transformer kiosk) differently. Now it uses the same design for almost all kiosks. Why does building go faster?',
          options: ['The regulator no longer has to approve a fixed design', 'You draw it once, buy in bulk and the crew knows the work', 'A fixed design no longer needs a permit', 'A kiosk with a fixed design can handle more power'],
          answer: 'You draw it once, buy in bulk and the crew knows the work',
          why: 'It saves time not in one place but in three: drawing, buying and building. And if one job is delayed, the kiosk can go to another job, because it fits everywhere. A permit is still needed.',
        },
        {
          q: 'A grid operator works with contractors on a framework agreement. What do those contractors most need from the grid operator?',
          options: ['Higher hourly rates', 'Fewer inspections on site', 'A steady flow of build-ready packages', 'Their own authority to switch the grid'],
          answer: 'A steady flow of build-ready packages',
          why: 'If a crew gets nothing one month and ten jobs the next, half of them not ready, it first stands idle and then has to work overtime. That costs the contractor money, and it comes back to the grid operator. Regularity makes it cheaper for both.',
        },
        {
          q: 'A grid operator wants to speed up grid construction with improvement work. Where does improvement work in grid construction usually pay off most?',
          options: ['Making field crews work faster', 'Buying more vans and tools for the crews', 'Longer working days in summer', 'Waiting and rework around the field work'],
          answer: 'Waiting and rework around the field work',
          why: 'In a project of a year the crew may be busy outside for a few weeks. If it works 20% faster, that saves days. If you halve the waiting for a permit, materials or a corrected drawing, it saves months.',
        },
        {
          q: 'In a district that has yet to be built, a transformer station will be needed in a few years. The design is standard and the material is ready. Why do you start talking to the municipality now?',
          options: ['Getting a site and permit often takes longer than building', 'The municipality knows best how much power the district will use', 'The municipality finds out for you where other cables are buried', 'The municipality pays part if the station belongs to the district'],
          answer: 'Getting a site and permit often takes longer than building',
          why: 'The municipality decides on the space. Once the district has been drawn, there is often no room left and you search for years. A standard design does not help against that. How much power is needed you work out yourself, and the position of other cables you request with a KLIC notification.',
        },
        {
          q: 'A design for a new cable is ready. Which steps must it still go through before power runs through the cable? Select all that apply.',
          kind: 'all',
          options: ['A new framework agreement for this one job', 'Work preparation: turning the design into a buildable job', 'Arranging the permits', 'Setting the contractors’ rates again', 'Commissioning'],
          answers: ['Work preparation: turning the design into a buildable job', 'Arranging the permits', 'Commissioning'],
          why: 'First the design becomes a buildable job with permits and material, then a crew builds it, and after commissioning power runs through it. Agreements and rates with contractors are already fixed in a framework agreement for many jobs together.',
        },
      ],
      practice: [
        {
          q: 'A region wants to build 1,200 jobs. Contractors can handle 1,300, its job planners get 765 ready: 30 percent come back because of wrong grid data and changed designs. Contractors use the same data. What is the best first action?',
          kind: 'best',
          options: ['Having contractors prepare the standard jobs', 'Finding and removing the causes of the returns', 'Hiring extra contractors to catch up on the backlog', 'Releasing jobs earlier and sending documents later'],
          answer: 'Finding and removing the causes of the returns',
          close: 'Having contractors prepare the standard jobs',
          why: 'Preparation is the narrowest step, and it loses a lot of time on redoing work. If you remove the cause, time comes free without new people. Having contractors prepare is a good second step, but now they would get the same wrong data. More crews or half-ready jobs just mean waiting in the field.',
        },
        {
          q: 'A crew is going to lay a cable. All kinds of things happen before and after. Which term fits which situation?',
          kind: 'match',
          pairs: [
            ['Work preparation', 'A colleague arranges the drawing, the permit and the materials'],
            ['Standardising', 'The same design is used for many jobs'],
            ['Rework', 'The drawing was wrong, so part has to be redone'],
            ['First time right', 'The crew comes once, and everything is right at once'],
          ],
          why: 'The last is what you are aiming for: right the first time. That works only if the job is well prepared, and a fixed design helps with that. Redoing something costs time twice: first the planner’s and then the crew’s.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator. The board wants to build 30% more MV/LV stations next year and has asked contractors for extra crews. You are asked to support the programme.',
        ask: 'What do you ask before the extra crews are contracted?',
        model: 'I would ask where the narrowest step in the chain is: how many jobs a week do preparation, permits and switching really deliver build-ready? If they already deliver less than the crews can build, extra crews will stand idle. Then I would ask how much rework comes back from the field and from design changes, because reducing that is often the fastest gain.',
        rubric: [
          'Asks about the capacity of every step, not just the crews',
          'Names the risk of idle crews when preparation is the bottleneck',
          'Asks about rework as a source of capacity',
        ],
      },
      sayIt: 'Explain to a board member in 60 seconds why more crews don’t mean more grid built.',
      terms: [
        { term: 'Work preparation', def: 'Turning a design into a complete, buildable job: drawings, materials, permits, switching plan.' },
        { term: 'Standardisation', def: 'Using one design or kit for many jobs, so each job needs less design and preparation.' },
        { term: 'Rework', def: 'Redoing part of a job because something was wrong or changed.' },
        { term: 'Contractor', def: 'An outside company that builds for the grid operator.' },
        { term: 'Framework agreement', def: 'A long-term contract with a contractor for a stream of jobs at agreed terms.' },
        { term: 'First time right', def: 'A job prepared so it can be built without rework or a second visit.' },
      ],
    },
    {
      id: 'eng.gridplanning.alternatives',
      gist: 'Using the grid smarter, such as clipping, cable pooling and alternative transport rights, frees room without building, but often only buys time.',
      title: 'Using the grid smarter instead of building',
      pre: [
        {
          q: 'A solar farm can supply 10 MW at its best. It may send only 7 MW onto the grid, because otherwise the cable gets too full. How much power does the farm lose over a whole year because of that?',
          options: ['Seven tenths, because it supplies on far fewer days', 'Three tenths, because the top 3 MW is lost', 'The yield of the summer, because the sun is too strong then', 'Only a few percent, because the sun is rarely that bright'],
          answer: 'Only a few percent, because the sun is rarely that bright',
          why: 'A farm gets above 7 MW only on clear afternoons around summer. In the morning, in the evening and when it is cloudy it is far below that and does not notice the limit. For the cable it makes a big difference: another farm can join.',
        },
      ],
      parts: [
        {
          id: 'why',
          title: 'Can it be done without building?',
          teach: [
            'Every bottleneck comes with the question: can it be done without building, or later? The national grid congestion action programme (LAN) calls this making better use, and in April 2026 the ACM wrote that grid operators still take too little account of smarter use of the existing grid in their investment plans.\n\nThis topic looks at the options from the planner’s side: how many MW do they deliver, in which hours, and how certain? What a customer can do alone is in The electricity grid.',
          ],
          why: [
            'A grid only needs to be bigger for the hours it is too full. Avoid those hours and you can postpone or cancel building. So a planner first asks what is possible without building, and how certain that is.',
          ],
          simpler: [
            'Before a company builds a new warehouse because it is full, it looks at whether the pallets can be stacked more cleverly. A planner starts at every bottleneck in the same way by asking whether it can be done without building, and how much that yields.',
          ],
          ask: ['r4'],
        },
        {
          id: 'clipping',
          title: 'Clipping and cable pooling',
          teach: [
            'Clipping: connecting a solar farm at about 70% of its peak power, common among Dutch grid operators. Panels rarely reach their peak, so the loss is small, a few percent of the yearly yield.\n\nCable pooling: a solar and a wind farm share one connection. Sun delivers mostly midday and in summer, wind more often in winter and at night, so the shared connection can be much smaller than the sum.',
          ],
          why: [
            'A solar park reaches its full output only at a few moments. A slightly lower connection therefore costs little energy. Wind and sun peak at other moments, so they can share a connection.',
          ],
          simpler: [
            'A car park is not built for the absolute peak day of the year. You lose hardly any customers and save a lot of land. Connecting a solar park at slightly less than its peak costs little yield in the same way. Sun and wind peak at other moments, so they can share the same connection.',
          ],
          ask: ['r3'],
        },
        {
          id: 'rights',
          title: 'Alternative transport rights',
          teach: [
            'Alternative transport rights: transport that is not always guaranteed. A time-block right gives capacity only in fixed blocks, on regional grids; a time-duration right in at least 85% of the hours, on TenneT’s high-voltage grid. Both are in the code since 1 April 2025. Non-firm gives transport only when there is room.\n\nFor congestion management the ACM added the capacity steering contract (CSC) to the code at the end of 2025: the customer lowers or raises its use on call or in fixed blocks, for a fee.',
          ],
          why: [
            'A guaranteed right must always be covered, even at the worst moment, and needs a lot of reserve. A right in certain blocks or part of the hours may be restricted; the customer trades certainty for earlier access.',
          ],
          simpler: [
            'A traveller with a guaranteed seat pays more than a traveller without a reservation, who only sits if there is room. Whoever accepts uncertainty can come along sooner. A customer with a time-limited right trades certainty for an earlier connection in the same way.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'groups',
          title: 'One contract together',
          teach: [
            'Customers can also join forces. With a group transport agreement companies sign one contract and share the capacity; check the current code for who must offer it. Energy hubs pool demand, generation and storage on one site.\n\nFor the planner what counts is the difference between the sum of the individual peaks and the combined peak: that is the room it frees.',
          ],
          why: [
            'Companies do not peak at the same moment, so the combined peak lies below the sum of their separate peaks. If they share a contract, the operator only has to cover that lower combined peak and room is freed up.',
          ],
          simpler: [
            'Neighbours who share a ladder need fewer than if each buys their own, because they use it at different moments. Companies share a contract in the same way: their peaks do not coincide, so the grid only has to carry the combined peak.',
          ],
          ask: ['r0'],
        },
        {
          id: 'limits',
          title: 'What these options cannot do',
          teach: [
            'The limits: these options often buy time; they rarely replace reinforcement. Every contract must be measured, steered and enforced, and that loads the control room. Experts argue about who carries the risk if a customer doesn’t deliver.\n\nA sharp question for every proposal: “What does this deliver in MW, in which hours, and how certain is it?”',
          ],
          why: [
            'A contract does not change what physically fits over the cable; it shifts use in time. It only works if customers really adjust, and that needs measuring, steering and enforcing, which burdens the control room.',
          ],
          simpler: [
            'A diversion sign sends cars around a busy spot, but does not make the road wider. It helps as long as drivers heed it and someone puts up and watches the sign. These options buy time in the same way: they shift use, but seldom replace a heavier cable.',
          ],
          example: {
            kind: 'worked',
            text: 'A rural feeder can carry 12 MW of feed-in; 4 MW is already on it. Requests: a 10 MWp solar farm and a 6 MW wind farm. Connected separately and firm that would be 20 MW, far too much.\n\nStep 1, clipping: the solar farm goes to 70%, so 7 MW. Step 2, cable pooling: solar (7 MW) and wind (6 MW) share one 8 MW connection. Only when both deliver near full output at once must at most 5 MW be curtailed, and that is rare. The total on the feeder is then 4 MW plus 8 MW, 12 MW: it fits. The farms lose a few percent of yield, but are connected years earlier.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “Separately it doesn’t fit. Clip the solar and put it on one cable with the wind, and it does.”',
      recall: [
        {
          q: 'A bakery runs at night, an office by day and a sports club in the evening. Each has its own contract for 100 kW. If they take one contract together, less than 300 kW is needed. Where does that gain come from?',
          options: ['They are never all busy at once', 'They get a higher voltage together', 'They use less power together than separately', 'They pay a lower rate as a group'],
          answer: 'They are never all busy at once',
          why: 'Separately each keeps its own 100 kW occupied, even at hours when it does nothing. Together they use the room in turns. Their use stays the same; only the peak is lower. What is left over is for customers on the waiting list.',
        },
        {
          q: 'The grid is full. Customers who do not always need power can still get in with a special agreement. What does each agreement involve?',
          kind: 'match',
          pairs: [
            ['Time-block transport right', 'Power in fixed hours, for example only at night'],
            ['Time-duration transport right', 'Power in at least 85% of the hours, on the national grid'],
            ['Non-firm', 'Power as long as there is room, without certainty'],
            ['Capacity steering contract', 'Getting paid to use less, or more, on request'],
          ],
          why: 'With the first you know exactly when, with the second how many hours, and with the third you know nothing for sure. The fourth is different: you get paid for it. A battery can live with all four, a hospital with none of them.',
        },
        {
          q: 'A battery owner gets a “duration-based” contract on the national power grid. That is cheaper than an ordinary contract. What does he get for it?',
          hint: 'The name says “duration”: it is about how much time, not which time.',
          options: ['Power at night, between ten and six o’clock', 'Power in at least 85% of the hours of the year', 'Power for ten years, and then it stops', 'Power in the summer half-year, when there is a lot of sun'],
          answer: 'Power in at least 85% of the hours of the year',
          why: 'It is about how many hours, not which ones. In the other hours, at most 15%, the grid operator may limit him. He hears that a day ahead. A battery can easily plan around that.',
        },
        {
          q: 'A solar farm and a wind farm want to use one cable together instead of one each. That saves a lot of money and room. What does a planner mainly need to know?',
          options: ['How often it is very windy and brightly sunny at once', 'Whether the two farms have the same owner', 'Which of the two farms was built first', 'Whether the municipality approves of sharing a cable'],
          answer: 'How often it is very windy and brightly sunny at once',
          why: 'The cable is too small only when both farms run at full power together, and that rarely happens: strong wind comes mainly in winter, bright sun in summer. In those few hours one of the two has to supply a bit less. Jargon: cable pooling.',
        },
        {
          q: 'A cable in the countryside is getting too full. The grid operator thinks of a thicker one, but it will not be there for five years. What is the best question to ask first?',
          kind: 'best',
          options: ['How long the digging takes, and what a kilometre of cable costs', 'How much room can be gained without a new cable', 'Whether the customers on the cable want to pay more', 'Whether the regulator approves the thicker cable'],
          answer: 'How much room can be gained without a new cable',
          close: 'How long the digging takes, and what a kilometre of cable costs',
          why: 'Perhaps a solar farm can supply a bit less, or two companies can share a connection. Then there is room as soon as next year. What building costs and how long it takes is the best question once this turns out to yield too little.',
        },
        {
          q: 'A grid operator pays customers to use less at busy hours, so that it does not have to lay a new cable. What drawbacks does that have? Select all that apply.',
          kind: 'all',
          options: ['After that it needs no more building plans', 'It is usually a delay: the cable has to come later anyway', 'Someone must measure and check daily whether customers do it', 'Solar farms may take part in this, but companies may not', 'It has to be settled separately who pays if a customer does not stick to it'],
          answers: ['It is usually a delay: the cable has to come later anyway', 'Someone must measure and check daily whether customers do it', 'It has to be settled separately who pays if a customer does not stick to it'],
          why: 'A cable is simply there, but an agreement has to be made to work day after day. Still, delay is worth a lot: customers do not have to wait for years. Companies can simply take part, and making plans is still needed, because use keeps growing.',
        },
      ],
      practice: [
        {
          q: 'A cable can take 12 MW and already carries 4 MW. A 10 MW solar farm and a 6 MW wind farm want to join it too. How do you find a solution that fits? Put the steps in order.',
          kind: 'order',
          items: [
            'Add everything up: 4 + 10 + 6 = 20 MW, that is too much',
            'Limit the solar farm from 10 to 7 MW',
            'Let that smaller solar farm and the wind farm supply 8 MW at most together',
            'Add up again: 4 + 8 = 12 MW, that fits',
          ],
          why: 'Simply connecting does not fit. A solar farm rarely reaches its full power, so limiting it to 7 MW costs little. Sun and wind also hardly ever peak at the same time, so 8 MW together is usually enough for them. With the 4 MW that was already there, you get 12 MW.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator in a meeting on the investment plan. Someone says: “The ACM wants us to include smarter use, but we don’t know what it delivers, so we leave it out.”',
        ask: 'How do you help the team include it anyway?',
        model: 'I would ask for a simple estimate per bottleneck: which options fit here, clipping, cable pooling, a group contract or a CSC, and how many MW do they deliver in which hours? Include them as a range, with the assumption written down, instead of as zero. And I would agree that the team looks back after a year at how much was really delivered, so the estimate gets better.',
        rubric: [
          'Asks per bottleneck which options fit and what they deliver',
          'Includes uncertain options as a range instead of zero',
          'Agrees a look-back to improve the estimates',
        ],
      },
      sayIt: 'Explain to a solar farm developer in 60 seconds why clipping and a shared connection gain him years.',
      terms: [
        { term: 'Clipping', def: 'Connecting a solar farm at part of its peak power, usually 70%, with little loss of yield.' },
        { term: 'Cable pooling', def: 'Several generation installations, such as solar and wind, sharing one connection.' },
        { term: 'Alternative transport rights', def: 'Transport that is not always guaranteed, such as in fixed time blocks or in at least 85% of the hours.' },
        { term: 'Capacity steering contract', def: 'CSC: a contract in which a customer lowers or raises its use on call or in fixed blocks for a fee; it widens what the CBC could do.' },
        { term: 'Group transport agreement', def: 'One transport contract for a group of customers, who share the contracted capacity among themselves.' },
      ],
    },
    {
      id: 'eng.gridplanning.flex',
      gist: 'A congested feeder is over its limit in only a few hours, so flexibility in those hours frees a lot of capacity for more customers.',
      film: 'eng.gridplanning.flex',
      title: 'Flexibility and congestion management',
      pre: [
        {
          q: 'A power cable is “full”, says the grid operator. No customer can be added. A year has 8,760 hours. For how many of those hours is such a cable usually really too busy?',
          options: ['A few hundred hours, or fewer', 'About 2,000 to 3,000 hours', 'About 4,000 to 5,000 hours', 'About 6,000 to 7,000 hours'],
          answer: 'A few hundred hours, or fewer',
          why: 'It is often about a few hours on cold winter evenings. The rest of the year there is room to spare. So a new customer who switches off its machines on those few evenings can simply join. That is why it is worth money if customers can shift their use.',
        },
      ],
      parts: [
        {
          id: 'hours',
          title: 'Few hours above the limit',
          teach: [
            'Grid congestion means that at some moments more transport is requested than the grid can safely handle. There are few such moments: a congested feeder may be over its limit for only a few hundred of the 8,760 hours a year.\n\nFlexibility plays on that. If a few customers use or feed in less in those hours, more customers fit on the same grid. Limiting the top few percent of hours frees a much larger share of capacity.',
          ],
          why: [
            'A grid is built for the highest peak, but that peak lasts few hours. If you shave the top off those hours, the capacity needed for the whole grid falls, so more fits without a new cable.',
          ],
          simpler: [
            'A stadium is built for the big final, but it is almost never that full. If some visitors choose another day, the crowd fits in a much smaller stadium. Taking away the peak hours frees up a lot of capacity in the same way.',
          ],
          film: true,
          ask: ['r2'],
        },
        {
          id: 'market',
          title: 'Congestion management and GOPACS',
          teach: [
            'Congestion management is steering offtake or feed-in at peak moments with contracts or paid flexibility. Before a grid operator says no, the System Code requires it to study whether that can create room. If so, it forecasts the peak a day ahead, calls the flexible customers and checks with metering data whether they delivered.\n\nThrough GOPACS, the grid operators’ joint platform, it mainly buys redispatch: one party inside the area down, one outside it up, so the national balance holds.',
          ],
          why: [
            'If a customer uses less on call, room is freed on the cable at that moment. The operator forecasts the peak, picks who adjusts and checks with meter data that the room really came.',
          ],
          simpler: [
            'For a sold-out film a cinema asks people to come to a later showing, for a fee. The counter staff know in advance who signs up and afterwards see whether the seats really become free. The operator buys room from flexible customers in the same way.',
          ],
          ask: ['r1', 'r5', 'c0'],
        },
        {
          id: 'curtail',
          title: 'Curtailment and the CSP',
          teach: [
            'Curtailment is limiting feed-in or offtake at moments when the grid is full. Clipping solar farms, from the previous lesson, is a fixed form of it.\n\nWind and solar farms can also be asked to curtail at certain moments, for a fee. For redispatch a congestion service provider (CSP) is required: a party that places customers’ bids on GOPACS, because the response has to come within hours.',
          ],
          why: [
            'A solar or wind park can lower its output quickly by adjusting inverters or blades. That is why they can help quickly on a full grid, for compensation of the lost yield; a CSP bundles the bids for the operator.',
          ],
          simpler: [
            'The tap of a bath is quickly turned off: the water stops almost immediately. A solar park can scale back its feed-in quickly in the same way when the grid is full. It gets the lost yield compensated, and an intermediary puts the bid on the platform of the grid operator.',
          ],
          ask: ['r0'],
        },
        {
          id: 'contracts',
          title: 'Contract types',
          teach: [
            'Contract types (names and terms change, check the current rules): a time-dependent contract, with capacity guaranteed only outside certain hours, such as the evening peak; and contracts in which a customer is paid to adjust use on request.\n\nThe latter was the capacity-limiting contract (CBC), which only allowed limiting. At the end of 2025 the ACM added the capacity steering contract (CSC); it widens what the CBC could do. Existing group contracts continue.',
          ],
          why: [
            'A contract settles when capacity is guaranteed. If the grid is full only in the evening peak, a customer can have the full connection outside it and less within it: little burden for them, far less building for the operator.',
          ],
          simpler: [
            'A swimming pool gives lane swimmers a cheaper subscription that does not apply in the busy hours. More then fit in the pool without it getting bigger. A contract with guaranteed capacity outside the evening peak admits more customers in the same way.',
          ],
          ask: ['r4'],
        },
        {
          id: 'limits',
          title: 'The limits of flex',
          teach: [
            'The limits. Flex only works if the flexible party really responds; it needs forecasting and metering, and gets harder as peaks lengthen: heat pumps turn short peaks into long winter evenings. It buys time; it rarely replaces reinforcement (the lesson on the value of deferral works that out).\n\nExperts argue whether flex payments reward the right customers or just whoever happens to sit in a congestion area. Ask: “How many hours a year is this feeder over its limit, and is that growing?”',
          ],
          why: [
            'Flex shifts use, but how much room it frees depends on whether customers really respond and for how long. If the peak lengthens, a heat pump or cold store must wait longer than its buffer allows.',
          ],
          simpler: [
            'A thermos keeps coffee warm for a while, but not indefinitely. If it takes longer, the coffee cools anyway. Flex reaches only as far as the customer’s buffer in the same way; if the peak gets longer, the saving stops and a heavier cable remains necessary.',
          ],
          example: {
            kind: 'worked',
            text: 'A feeder can handle 6 MW. Its peak is 5.8 MW, on winter weekdays from 17:00 to 20:00; outside that window it never exceeds 4.2 MW. A cold store asks for 1.5 MW and can pre-cool in the afternoon and switch its compressors off for three hours.\n\nFirm, it doesn’t fit: together it comes to 7.3 MW, well above 6. With a time-dependent contract that excludes 17:00 to 20:00 it does: at peak the cold store adds nothing, and outside it the feeder reaches at most 5.7 MW. Then: check that the cold store really holds temperature for three hours, agree how you measure, and allow for a window that may stretch to 16:00 to 21:00 as heat pumps arrive.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “We can connect them tomorrow if they sign a time-dependent contract and stay off the grid between five and eight.”',
      recall: [
        {
          q: 'Two solar farms of the same size are on one cable. Farm A may never supply more than 70%. Farm B may supply everything, but gets paid to cut back when the grid operator asks. It is sunny and the cable has room. What happens?',
          options: ['Both supply everything, because the cable has room anyway', 'Both supply 70%, because that is the agreement', 'A supplies everything, and B waits until it is asked', 'B supplies everything, and A is stuck at 70%'],
          answer: 'B supplies everything, and A is stuck at 70%',
          hint: 'Think about when each of the two arrangements has an effect.',
          why: 'A’s limit is fixed in its connection and applies when it is quiet too. B has to do less only when the cable risks getting too full. So an agreement on request wastes less solar power, but then someone has to watch and pay.',
        },
        {
          q: 'The Dutch grid operators share a trading platform, GOPACS. What do they mainly use it for?',
          hint: 'For which problem does a grid operator need help from companies?',
          options: ['To show on a map where the grid is full', 'To send bills to new customers', 'To pay companies that help a full area', 'To coordinate the digging work of grid operators'],
          answer: 'To pay companies that help a full area',
          why: 'If it is going to be too busy somewhere tomorrow evening, the grid operator puts out a request there. A company in that area then uses less, and a company elsewhere the same amount more. That way use across the Netherlands stays equal to what is generated.',
        },
        {
          q: 'A grid operator says a cable is full. Still, many new customers can join if a few companies use less power now and then. How is that possible?',
          options: ['The cable is only rarely completely full', 'Flexible customers pay a higher tariff', 'Flexibility lowers the voltage in the grid', 'TenneT then takes over the peak'],
          answer: 'The cable is only rarely completely full',
          why: 'The busiest hours decide whether a cable is called full. If companies use less just then, room comes free in all the other hours that was already there but that nobody was allowed to use.',
        },
        {
          q: 'A grid operator does not lay a thicker cable, because a factory promises to use less power on busy evenings. What can most easily go wrong?',
          options: ['The factory needs a heavier connection for the agreement', 'The factory does not cut back, on the very evening it is needed', 'The factory cuts back, and that upsets the national balance', 'The cable may no longer be replaced because of the agreement'],
          answer: 'The factory does not cut back, on the very evening it is needed',
          why: 'A cable always works; a promise has to be kept each time. If the factory has a rush order that evening, the cable gets overloaded after all. That is why the grid operator measures along, and has something in reserve for when it fails.',
        },
        {
          q: 'A company can agree in three ways with the grid operator to avoid the busy hours. What does each contract involve?',
          kind: 'match',
          pairs: [
            ['Time-dependent contract', 'In fixed hours, such as the evening, you have no right to power'],
            ['Capacity-limiting contract (CBC)', 'You get paid to stay under a limit on request'],
            ['Capacity steering contract (CSC)', 'You get paid to use less on request, or more'],
          ],
          why: 'With the first you know beforehand which hours it is. With the other two the grid operator sends a message when needed: the call-off. The third works both ways, which is handy with a lot of sun: then you want someone to use power.',
        },
        {
          q: 'In one area the power grid is too full tonight. The grid operator solves it with a swap between two companies. What belongs to that swap? Select all that apply.',
          kind: 'all',
          options: ['The area is cut off from the rest for a few hours', 'A company in the area uses less power tonight', 'A company outside the area uses the same amount more', 'Across the Netherlands total use stays the same'],
          answers: ['A company in the area uses less power tonight', 'A company outside the area uses the same amount more', 'Across the Netherlands total use stays the same'],
          why: 'If only the company in the full area cut back, there would be power left over nationally. That is why a counter-move always belongs to it, in a place where the grid does have room. The jargon for this swap is redispatch.',
        },
      ],
      practice: [
        {
          q: 'Tomorrow at six a power cable will probably get too full. Some companies are paid if they use less then. In what order does that go?',
          kind: 'order',
          items: [
            'The grid operator forecasts the peak a day ahead',
            'It calls on the companies with such a contract',
            'The companies limit their use or feed-in',
            'It checks with measurement data whether they delivered',
          ],
          why: 'You can only call customers when you know when it will be full, and they need time to shift their use. The measurement comes afterwards: without a check you do not know whether the cable will really be relieved next time.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator on a project to speed up congestion studies. A study takes 9 months on average. The planners say the calculations take 3 weeks; the rest is gathering data from customers on how flexible they are.',
        ask: 'What do you ask to find out where the 9 months go?',
        model: 'I would ask to walk through one recent study step by step: when was each customer asked, when did the answer come, and how often was a second round needed? If waiting on customers is most of it, I would test a standard flex questionnaire up front with a fixed deadline, and a standard contract offer if they don’t respond.',
        rubric: [
          'Walks through one real study step by step instead of averages',
          'Separates calculation time from waiting on customers',
          'Proposes a concrete change, such as a standard questionnaire or deadline',
        ],
      },
      sayIt: 'Explain to a business owner in 60 seconds how a time-dependent contract can get them connected years earlier.',
      terms: [
        { term: 'Congestion management', def: 'Steering offtake or feed-in at peak moments with contracts or paid flexibility, so more customers fit on a full grid.' },
        { term: 'GOPACS', def: 'The joint platform of the Dutch grid operators for buying flexibility against congestion, mainly as redispatch.' },
        { term: 'Redispatch', def: 'Moving production or demand from inside a congested area to outside it.' },
        { term: 'Curtailment', def: 'Limiting a customer’s feed-in or offtake at moments when the grid is full.' },
        { term: 'Time-dependent contract', def: 'Capacity guaranteed only outside certain hours or for part of the year.' },
        { term: 'Capacity-limiting contract', def: 'CBC: a customer is paid to stay below an agreed limit when the grid operator asks; widened by the CSC.' },
      ],
    },
    {
      id: 'eng.gridplanning.storage',
      gist: 'A battery shifts energy in time: MW is power, MWh is energy, and it helps mostly when it is steered at the local bottleneck.',
      film: 'eng.gridplanning.storage',
      title: 'Batteries on the grid',
      pre: [
        {
          q: 'In an area where the power grid is full, a big battery is coming. The owner buys power when it is cheap and sells when it is expensive. Does that relieve the grid there?',
          options: ['Yes, because a battery takes the load off', 'Yes, as long as the battery is big enough', 'No, because batteries cannot help a grid', 'Not by itself: it may start charging at a busy hour'],
          answer: 'Not by itself: it may start charging at a busy hour',
          why: 'The price follows the whole of the Netherlands, the load on the grid only this area. If power is cheap nationally while the grid here is already full, the battery makes it worse. With an agreement about the busy hours it can help.',
        },
      ],
      parts: [
        {
          id: 'units',
          title: 'MW is power, MWh is energy',
          teach: [
            'A battery shifts energy in time: charge now, discharge later. It has two numbers. MW is its power: how fast it can charge or discharge. MWh is its energy: how much it holds. A 10 MW / 20 MWh battery delivers 10 MW for 2 hours.\n\nMost grid batteries last 1 to 4 hours at full power. To cover a 4-hour evening peak you need enough MWh, not just MW.',
          ],
          why: [
            'A battery has a maximum rate at which power flows in or out (MW) and a content (MWh). How long it delivers is that content divided by the rate, so a long peak needs content, not only power.',
          ],
          simpler: [
            'A milk bottle has a spout and a content. The spout decides how fast you pour, the content how long you can keep pouring. A bottle with a wide spout but little milk is quickly empty. Power decides the rate, energy the duration.',
          ],
          film: true,
          ask: ['r0', 'r1'],
        },
        {
          id: 'helps',
          title: 'Where a battery helps',
          teach: [
            'Where it helps: placed behind the bottleneck and run to solve the local problem. In an area full of solar it charges at midday and empties in the evening.\n\nPeak shaving is cutting the highest peaks of a connection. A battery behind the meter, on the customer’s side, can cut a factory’s offtake peak so the company manages with a smaller connection. At a busy LV station a small battery can delay a transformer swap by a few years.',
          ],
          why: [
            'A battery relieves the bottleneck only if it sits behind it and is charged for the peak. If it charges when it is locally busy, or discharges where the cable is already empty, it makes things worse.',
          ],
          simpler: [
            'A fire bucket is best placed at the fire you want to put out, not at the tap. A battery helps most in the same way when it sits behind the bottleneck and charges and discharges when it is needed locally. Then it can even keep a large connection smaller.',
          ],
          ask: ['r4'],
        },
        {
          id: 'worse',
          title: 'Where it gets worse',
          teach: [
            'Where it makes things worse. A battery trading on the day-ahead market, where today the price for each hour or quarter-hour of tomorrow is set, responds to national prices, not to your feeder. Prices drop when the whole country has lots of wind, and that can be exactly your local evening peak, so it charges at the worst moment.\n\nA battery also needs both offtake and feed-in capacity, and many batteries reacting to the same price create new peaks together.',
          ],
          why: [
            'A market price reflects the whole country, not your cable. If the price falls because it is windy everywhere, all batteries charge at the same moment, even if your feeder is already busy. Aligned reactions create new peaks.',
          ],
          simpler: [
            'When a supermarket has a special offer, all customers come together, even if your street is already busy. A battery reacts to a national price and not to the local cable in the same way, and many batteries together create a new peak.',
          ],
          ask: ['r2'],
        },
        {
          id: 'contracts',
          title: 'Contracts for batteries',
          teach: [
            'How operators handle it. Batteries are often offered non-firm or time-bound contracts. A time-duration transport right guarantees transport in at least 85% of the hours of a year; it grew out of TenneT’s ATR85 proposal, and the ACM made it a standard product on TenneT’s grid, in the code since April 2025. In the other 15%, up to about 1,300 hours, the grid operator may limit it, announced at least a day ahead.\n\nSharing a connection with a solar farm works well: the battery fills the gap the farm leaves.',
          ],
          why: [
            'A guaranteed transport right needs reserve for every hour of the year. If the operator may restrict in a small part of the hours, it builds less and the battery still has access most of the year.',
          ],
          simpler: [
            'A cable car runs on almost all days, but closes in a storm. Whoever has a ticket knows they almost always get up. A battery gets a right to transport in most of the hours in the same way, and the operator may restrict in the remaining hours, provided it is announced in advance.',
          ],
          ask: ['r3'],
        },
        {
          id: 'control',
          title: 'Who steers the battery?',
          teach: [
            'Experts argue about who should steer batteries. The EU Electricity Directive (2019/944) forbids grid operators from owning or operating batteries themselves, with a few narrow exceptions, so they steer through contracts and prices.\n\nPitfall: a contract that limits the battery in the wrong hours, because the local peak has shifted. The question that sharpens it: “Who decides what the battery does in the peak hour: the grid or the market?”',
          ],
          why: [
            'Whoever owns a battery chooses when it charges and discharges. A grid operator trading itself would distort a market it also makes the rules for; so it steers through contracts and prices, and the owner decides in the peak hour.',
          ],
          simpler: [
            'A referee who also plays is not a fair referee. A grid operator likewise may not own or run batteries, or it would play in the market it has to manage. It can only steer with rules and prices, and the owner decides.',
          ],
          example: {
            kind: 'faded',
            text: 'A village LV station has a 400 kVA transformer. On winter weekdays the peak is 460 kVA, from 17:00 to 20:00: 60 kW too much for 3 hours, so 180 kWh.\n\nA local energy cooperative proposes a 150 kW / 300 kWh community battery and wants to earn money trading on the day-ahead market. The peak grows by about 20 kVA a year, and the peak window stays 3 hours. Assume kVA and kW are roughly equal here. In 2 years the overload is 100 kW for three hours: 300 kWh, all the battery holds. In 3 years it is 120 kW: 360 kWh.',
            ask: 'What would you do now?',
            reveal: 'The battery has the power (150 kW) and the energy (300 kWh), so technically it fits, but only if it is full at 17:00 on a winter day, when there is little sun. So it must charge overnight or early afternoon. And it must not trade between 17:00 and 20:00: put that window in the agreement with the cooperative.\n\nGrowth makes it too small after about 2 years: it buys time, after which the transformer still goes to 630 kVA.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “A battery helps if we can steer it at five o’clock. If it chases prices, it’s just another big connection.”',
      recall: [
        {
          q: 'Tonight a cable is overloaded by 5 MW for half an hour. There is a battery that can supply only 2 MW at a time, but keeps that up for ten hours. Is that enough?',
          options: ['Yes, because it can also supply its ten hours of power in half an hour', 'Yes, because half an hour is short and there is plenty of power in it', 'No, because the cable is 5 MW too full, and it takes off only 2', 'No, because a battery reacts too slowly to a peak of half an hour'],
          answer: 'No, because the cable is 5 MW too full, and it takes off only 2',
          hint: 'The battery has two limits: how much is in it, and how fast it can come out.',
          why: 'Think of a big bucket with a small tap. There is enough in it, but it does not come out faster. MW is the size of the tap, MWh the size of the bucket. You need both: fast enough, and long enough.',
        },
        {
          q: 'A cable is too full for four hours each winter evening. The grid operator is looking for a battery to absorb that. What should it mainly look at?',
          options: ['Whether the battery lasts four hours, and not just whether it is strong enough', 'Whether the battery is as small as possible, so that it costs little', 'Whether the battery is strong enough, because then the duration follows', 'Whether the battery can also trade power when the price is high'],
          answer: 'Whether the battery lasts four hours, and not just whether it is strong enough',
          why: 'Many batteries are strong enough, but empty after two hours. Then the cable is too full for the last two hours after all. You read strength in MW, how much fits in it in MWh. For a long peak the latter is often the problem.',
        },
        {
          q: 'Four batteries stand in an area where the power grid is full in the evening. Which one most easily makes it worse?',
          options: ['The battery that shares a cable with a solar farm', 'The battery that does what the grid operator asks', 'The battery that helps a factory to peak less', 'The battery that mainly watches the power price'],
          answer: 'The battery that mainly watches the power price',
          why: 'The power price is national. It can be low because it is very windy at sea, while the grid here is already full. Then this battery starts charging and adds to the load. The other three watch what happens on the cable here.',
        },
        {
          q: 'The grid is full, but a battery owner may still connect. The contract says that in 85% of the hours of the year he can be sure of taking and supplying power. What does he notice of that?',
          options: ['He may use at most 85% of his power', 'He sometimes hears that he may not run the next day', 'He may not run in winter, when the grid is busiest', 'He has to stop as soon as his hours for that year are used up'],
          answer: 'He sometimes hears that he may not run the next day',
          why: 'The 85% is about hours, not about power. In the other 15%, up to about 1,300 hours a year, the grid operator may limit him when the grid is busy, with a day’s notice. A whole winter does not fit in that: it is a quarter of the year. In return the owner gets a place years sooner.',
        },
        {
          q: 'A grid operator looks at when a battery really helps a full power grid. In which cases is that so? Select all that apply.',
          kind: 'all',
          options: ['It charges fully at seven in the evening, when everyone is cooking', 'It supplies a factory with power at the moment the factory peaks', 'It charges with solar power by day and gives it back in the evening', 'It charges and discharges when the national price is favourable', 'It helps a neighbourhood for a few years, until a bigger transformer comes'],
          answers: ['It supplies a factory with power at the moment the factory peaks', 'It charges with solar power by day and gives it back in the evening', 'It helps a neighbourhood for a few years, until a bigger transformer comes'],
          why: 'A battery helps if it charges at quiet hours and supplies at busy ones, in that one place. Charging while everyone is cooking makes it worse. And the national price knows nothing about this neighbourhood, so then it is a matter of luck.',
        },
        {
          q: 'A grid operator wants to buy a battery itself to help a full area. In Europe that is almost never allowed. How does it then usually solve it?',
          options: ['It pays the owner of a battery to help at busy hours', 'It asks the municipality to buy and operate the battery', 'It waits, because batteries are still too expensive to yield anything', 'It lays a cable, because a battery does not help against too much sun'],
          answer: 'It pays the owner of a battery to help at busy hours',
          why: 'A grid operator is the only one in its area and therefore may not trade in power itself; that would be unfair to other companies. With a contract it can still agree what a battery does at busy hours. There are only a few exceptions to the rule.',
        },
      ],
      practice: [
        {
          q: 'A distribution substation (transformer kiosk) in a neighbourhood is overloaded on winter evenings. Someone suggests a neighbourhood battery. Put in order how you find out whether that is a good idea.',
          kind: 'order',
          items: [
            'Measure how much too much it is, and for how many hours per evening',
            'Check whether the battery can take that, and lasts that long',
            'Work out for how many years that goes well as heat pumps are added',
          ],
          why: 'Without the first step you do not know which battery you need. And if it fits today, the question is whether it still fits in three years. If not, it is a delay, and that can still be worthwhile.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator. A manager says in a meeting: “Batteries are the solution to congestion, let’s just connect every battery that applies.” Grid planning looks uncomfortable.',
        ask: 'What do you ask to make the discussion concrete?',
        model: 'I would ask: who steers the batteries in the queue during the local peak hour, the grid or the market? Then: in which of our congestion areas is the problem offtake and where feed-in, because a battery helps very differently there. And can we connect batteries first where they sign a contract that keeps them out of the peak hours?',
        rubric: [
          'Asks who steers the battery in the peak hour',
          'Distinguishes offtake from feed-in congestion',
          'Links faster connection to contract terms for the peak hours',
        ],
      },
      sayIt: 'Explain to a colleague in 60 seconds when a battery helps the grid and when it makes congestion worse.',
      terms: [
        { term: 'MW', def: 'Power, in megawatts: for a battery, how fast it can charge or discharge.' },
        { term: 'MWh', def: 'Energy, in megawatt-hours: for a battery, how much it holds; MWh / MW gives the hours at full power.' },
        { term: 'Peak shaving', def: 'Using a battery or flexible load to cut the highest peaks of a connection.' },
        { term: 'Behind the meter', def: 'On the customer’s side of the connection, so it reduces what the grid sees.' },
        { term: 'Day-ahead market', def: 'The market where today the price for each hour or quarter-hour of tomorrow is set.' },
        { term: 'Time-duration transport right', def: 'A contract in which transport is guaranteed only part of the time: at least 85% of the hours of a year.' },
      ],
    },
    {
      id: 'eng.gridplanning.deferral',
      gist: 'Flex moves the date of reinforcement; that pays off until the break-even year, when flex costs more per year than the deferral earns.',
      title: 'Flex or build: the value of deferral',
      pre: [
        {
          q: 'A €6 million cable reinforcement can wait three years, if customers use less at busy hours in return for payment (flex contracts). What is the main gain from that delay?',
          options: ['The reinforcement turns out not to be needed afterwards, not even later', 'The ACM later pays most of the flex costs back to you', 'You need nothing in reserve for when customers do not cut back', 'The money is spent later, and that saves interest'],
          answer: 'The money is spent later, and that saves interest',
          why: 'On € 6 million you pay interest every year. So borrowing three years later saves three years of interest. The cable usually still comes, and meanwhile you pay the customers who use less. Delay pays as long as those payments are lower than the interest.',
        },
      ],
      parts: [
        {
          id: 'value',
          title: 'The value of deferral',
          teach: [
            'Flex rarely replaces reinforcement; it moves the date. The gain is the deferral value: an investment that comes later costs less today. At a discount rate of 4% (the rate you discount with): deferring €5 million by three years saves about €0.56 million.\n\nRule of thumb per year: investment times discount rate. €8 million a year later at 4% saves about €320,000.',
          ],
          why: [
            'Money you spend later can earn a return until then, so a postponed investment costs less now. The larger the amount and the higher the discount rate, the more postponement is worth.',
          ],
          simpler: [
            'You are saving for a new laptop. If you buy it later instead of now, the amount stays longer in your account and grows. Postponing an investment is worth money in the same way: what you spend later costs you less today.',
          ],
          ask: ['r0'],
        },
        {
          id: 'cost',
          model: { id: 'eng.gridplanning.deferral.cost', after: 0 },
          title: 'What flex costs',
          teach: [
            'Against that stand the costs of flex. An availability payment pays a customer per kW per year to stand ready; an activation payment pays per call or per MWh actually shifted.\n\nOn a growing bottleneck those costs grow every year: more hours above the limit and more MW per hour, as the load duration curve shows. The break-even year is the year in which flex costs more per year than deferral saves. By then the reinforcement must stand.',
          ],
          why: [
            'Flex costs per hour the customer stands ready or shifts. On a growing bottleneck the hours above the limit grow, and so do the MW per hour, so costs rise every year until they exceed the gain from postponing.',
          ],
          simpler: [
            'A babysitter is cheap as long as you are rarely out. If you go out more often and for longer, the bill grows. Flex gets more expensive in the same way as the bottleneck grows, until it costs more than the postponement yields. Then you have to build.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'risk',
          title: 'If the flex does not come',
          teach: [
            'The risk: flex that doesn’t come. A customer who doesn’t curtail, or a cold week with too little flex available. The planner then needs a safety net: a load-shedding plan, switching, or a mobile transformer.\n\nAnd flex takes work: contracts, metering, a congestion service provider (CSP) and a control room that forecasts and calls every day. Those costs belong in the sum too.',
          ],
          why: [
            'Flex is an agreement, not a device: if the customer does not deliver, the room is not there. So the planner needs a safety net that works independently, and the organisation must forecast, call and check.',
          ],
          simpler: [
            'A parachutist carries a reserve parachute in case the main parachute does not open. A planner needs a safety net in the same way for when the flex does not come: switching over, load shedding or a mobile transformer. And the main parachute needs upkeep too: contracts, metering and steering.',
          ],
          ask: ['r4'],
        },
        {
          id: 'regulation',
          title: 'Regulation plays a part',
          teach: [
            'Regulation plays a part. Under cost-based regulation, 2027–2031, grid operators recover efficient costs, whether they are investments or flex contracts.\n\nIn April 2026 the ACM wrote that smarter use can shrink the investment need and that grid operators still take too little account of it. Experts argue whether flex gets enough weight at grid operators next to familiar reinforcement.',
          ],
          why: [
            'A grid operator chooses what it gets back. If regulation pays efficient costs of flex contracts as well as of cables, there is no financial reason to prefer reinforcement. If that differs, the money pulls the choice.',
          ],
          simpler: [
            'If you only get expenses reimbursed by buying a new machine, you buy a new machine, even if repairing would do. The reimbursement rule decides what a grid operator chooses in the same way. If flex is reimbursed as well as building, there is no incentive to only build.',
          ],
          ask: ['r5'],
        },
        {
          id: 'start',
          title: 'Starting the build on time',
          teach: [
            'Pitfall: presenting flex as a permanent fix while the peak grows every year, and starting the reinforcement too late. With a lead time of 5 to 10 years for a station, building must start long before the break-even year arrives.\n\nA sharp question: “In which year does flex cost more than building, so when must we start, and what do we do if the flex doesn’t come?”',
          ],
          why: [
            'Flex gets more expensive as the bottleneck grows, while a substation takes years to build. Wait until flex is too costly and you must bridge the remaining build time with even costlier flex or without capacity.',
          ],
          simpler: [
            'A plaster helps for a while with a lingering injury, but an operation has a long waiting list. If you wait until the plaster stops working, you then wait a long time. Reinforcement likewise has to start long before flex gets too expensive.',
          ],
          example: {
            kind: 'faded',
            text: 'An €8 million reinforcement could start this year. With flex contracts the bottleneck can be bridged for a while; one year of deferral saves about €320,000. Estimated flex costs: year 1 €150,000, year 2 €250,000, year 3 €400,000, year 4 €650,000, because the hours above the limit grow fast. Discount rate 4%. Two years of deferral save about €0.60 million, the flex costs about €0.38 million in present value: a net gain of about €0.23 million.',
            ask: 'What would you do now?',
            reveal: 'Year 1 and year 2 cost less than a year of deferral saves; year 3 costs more. Break-even in year 3: the reinforcement must be ready by then.\n\nStart preparation now, so the reinforcement really stands in year 3, and set up a safety net in case the flex doesn’t come.',
          },
          ask: ['r2', 'c0'],
        },
      ],
      said: 'What engineers say: “Two years of flex is cheaper than building now. But by year three that cable has to be in, so we start preparing now.”',
      recall: [
        {
          q: 'A new cable of € 10 million can be laid a year later. The grid operator pays 5% interest on money it borrows. How much does that year of delay yield roughly?',
          options: ['€ 10 million, because you do not spend that this year', '€ 500,000, because you borrow that amount a year later', '€ 50,000, because you save half a percent of the cable', 'Nothing, because the cable has to come next year anyway'],
          answer: '€ 500,000, because you borrow that amount a year later',
          why: '5% of € 10 million is € 500,000. You do not save the € 10 million itself, because the cable still comes. This number also tells you how much you can pay customers at most to use less at busy hours that year.',
        },
        {
          q: 'A grid operator pays a cold store to use less power on busy evenings, so that a new cable can wait. What does each term mean?',
          kind: 'match',
          pairs: [
            ['Availability payment', 'A fixed amount per year, for standing by'],
            ['Activation payment', 'An amount for each time the cold store really cuts back'],
            ['Break-even year', 'The year in which these payments cost more than the delay yields'],
          ],
          why: 'So the cold store also gets money if a mild winter comes and nobody calls. If it gets busier each year, the grid operator calls more often and the second item goes up. One day the cable is then cheaper.',
        },
        {
          q: 'A grid operator postpones a heavier cable. That saves € 50,000 a year. It does pay customers to use less at busy times: € 20,000 this year, then € 35,000 and € 55,000. What do you conclude?',
          options: ['Over three years more is saved than paid in total: go on', 'In year three the cable is cheaper: start building well before', 'As long as enough customers join, paying stays the cheaper way', 'Wait until the cable is really full; then building is cheaper'],
          answer: 'In year three the cable is cheaper: start building well before',
          why: 'In year three the delay costs more than it saves. That you kept some money in the first years does not change that: each extra year of waiting then costs money. Building takes years, so start in time. How full the cable is says nothing about which is cheaper.',
        },
        {
          q: 'A grid operator pays customers to use less power on busy evenings. The amount per time is fixed for five years. More and more heat pumps arrive in the district. Why does the bill still rise every year?',
          options: ['It is too busy more often and for longer, so it calls on more help', 'Power itself gets more expensive, so the customers pass that on', 'The customers deliver less, so it has to look for others as well', 'The cable wears faster, so it has to be inspected more often'],
          answer: 'It is too busy more often and for longer, so it calls on more help',
          why: 'First it was ten evenings of one hour, then forty evenings of three hours. Each time someone is paid, even though the amount per time is the same. That is why this is usually a solution for a few years, and you prepare the new cable in the meantime.',
        },
        {
          q: 'A grid operator postpones a heavier cable. Instead, customers use less power at busy hours (flex). What do you have ready for when they fail to do that? Select all that apply.',
          kind: 'all',
          options: ['A new calculation in which the cable is needed later', 'A plan for who is cut off in an emergency', 'A route to lead power through other cables', 'A plan in which the heavier cable is scrapped', 'A mobile transformer to put in place'],
          answers: ['A plan for who is cut off in an emergency', 'A route to lead power through other cables', 'A mobile transformer to put in place'],
          why: 'If a customer does not take part in a cold week, you must be able to do something that day: switch over, place a mobile transformer or, in an emergency, cut off load. Another calculation or a scrapped cable takes no load off the grid that evening.',
        },
        {
          q: 'A grid operator can lay a cable, or pay customers to use less at busy hours. Which of the two costs may it pass on in its tariffs from 2027 to 2031?',
          options: ['Mainly the cable, and half of the payments to customers', 'The cable, but not the payments to customers', 'Both, as long as the money was spent wisely', 'Neither, because that has to come out of the profit'],
          answer: 'Both, as long as the money was spent wisely',
          why: 'The regulator looks at whether the costs make sense, not at whether a cable comes of it. So the grid operator does not have to build just because it gets that money back. It can simply choose the cheapest solution that works well.',
        },
      ],
      practice: [
        {
          q: 'Paying customers to use less power at busy hours now costs less than a heavier cable. In three years it will cost more, because the district is growing. A new cable takes three years. What is the best planning?',
          options: ['Start on the cable in three years, when it is cheaper', 'Stop paying now, and have the cable laid in a rush', 'Calculate again next year, when the growth is clearer', 'Prepare the cable now, and pay customers until it is there'],
          answer: 'Prepare the cable now, and pay customers until it is there',
          why: 'If you start when the cable is cheaper, you pay the high bill for another three years. Calculating again is wise when the growth is uncertain, but costs a year here. Stopping lets the cable get overloaded now. Also make an emergency plan for when customers do not deliver.',
        },
      ],
      situation: {
        scene: 'You are at a regional grid operator. A region has bridged three bottlenecks with flex contracts and is proud of it. Nobody has a date by which the reinforcements must still start.',
        ask: 'Which questions do you ask?',
        model: 'I would ask per bottleneck how the flex costs and the hours above the limit develop over the coming years, and in which year flex becomes more expensive than building. Then I would count back with the lead time: when must preparation start to be in time? And I would ask what happens in a cold week if the flex doesn’t come, and who arranges that safety net.',
        rubric: [
          'Asks for the break-even year per bottleneck',
          'Counts back with the lead time to a start date',
          'Asks about a safety net if the flex doesn’t deliver',
        ],
      },
      sayIt: 'Explain to a finance director in 60 seconds why flex saves money but doesn’t make the reinforcement unnecessary.',
      terms: [
        { term: 'Deferral value', def: 'What it is worth to make an investment later: the money is spent later and is worth less today.' },
        { term: 'Availability payment', def: 'A fixed amount per kW per year to keep flexible capacity on standby.' },
        { term: 'Activation payment', def: 'An amount per call or per MWh that a customer actually adjusts its use.' },
        { term: 'Break-even year', def: 'The year in which flex costs more per year than deferring the reinforcement saves.' },
        { term: 'CSP', def: 'Congestion service provider: a party that pools customers’ flexible capacity and offers it for congestion management.' },
      ],
    },
  ],
};
