// eng.gridplanning (EN): Grid planning and the energy transition, 4 topics × 4 levels: load and forecasting; network design and redundancy; investment planning; flexibility and alternatives to building.
export default {
  lessons: [
    {
      id: 'eng.gridplanning.demand',
      gist: 'A group\'s peak is number times single peak times the coincidence factor; the factor falls as the group grows and differs per appliance.',
      title: 'From home to station: simultaneity',
      pre: [
        {
          q: 'A street has 100 homes that heat with gas. Each connection can deliver about 17 kVA, 1,700 kVA together. Which peak for the whole street did a grid planner traditionally assume?',
          options: ['About 100 to 150 kVA, far below that 1,700', 'About 850 kVA: half, to be safe', 'About 1,700 kVA: the connections added together', 'About 17 kVA: the size of one connection'],
          answer: 'About 100 to 150 kVA, far below that 1,700',
          why: 'Not everyone uses the most at the same time: one is cooking, another is out. So planners traditionally used 1 to 1.5 kVA per home, which makes 100 to 150 kVA for 100 homes.',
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
          q: 'A planner adds an office district and a residential district on one distribution substation. Why is the combined peak lower than the sum of the two separate peaks?',
          options: ['Offices use far less per square metre than homes', 'A distribution substation uses the average instead of the peak', 'The districts peak at different times of the day', 'The contracted transport capacity of both districts has been lowered'],
          answer: 'The districts peak at different times of the day',
          why: 'Offices peak during the day and homes in the evening. What occurs at the same moment is smaller than the sum of the maxima.',
        },
        {
          q: 'Not everything in a neighbourhood is on at once; a factor says what share is. What does each of these do at its busiest moment?',
          kind: 'match',
          pairs: [
            ['Heat pumps on a cold evening', 'Nearly all at once: factor 0.8 to 1'],
            ['11 kW chargers without smart charging', 'Some at once: factor 0.2 to 0.3 in a street'],
            ['Solar panels on a sunny afternoon', 'All feed back at the same time'],
            ['One home at its busiest moment', 'Peaks briefly at about 5 to 8 kVA'],
          ],
          why: 'Each category has its own factor, so planners calculate per category: heat pumps run almost together in the cold, chargers spread out, solar panels feed back on the same sunny afternoon.',
        },
        {
          q: 'Why does a planner use a lower peak per home at a primary substation than on an LV cable?',
          options: ['Primary substations have larger transformers that absorb short peaks', 'The bigger the group, the smaller the share that peaks together', 'MV has lower grid losses than LV', 'Homes on a primary substation use less power'],
          answer: 'The bigger the group, the smaller the share that peaks together',
          why: 'In a large group the peaks average out; the factor falls with the number of connections. Unless everyone does the same thing at once. After the England v West Germany penalty shootout in 1990, British demand jumped by 2,800 MW: over a million kettles.',
        },
        {
          q: 'A study measures a peak of 2.3 kW per all-electric home. Why does a planner still use a higher value?',
          options: ['Because a study of a few homes reads too low at peaks', 'Because the planner designs for a colder winter than the study covered', 'Because the peak per home grows when the group gets larger', 'Because the grid operator may pass the difference on to customers'],
          answer: 'Because the planner designs for a colder winter than the study covered',
          why: 'A measurement holds for the weather of the measurement period; a planner designs for a colder winter, when more heat pumps run at once.',
        },
        {
          q: 'Not all homes in a street use a lot of power at the same moment. So a grid planner works with a coincidence factor. What is true about that factor? Select all that apply.',
          kind: 'all',
          options: ['It equals the number of connections in the group', 'It is the combined peak divided by the sum of the separate peaks', 'A factor above 1 shows that connections reinforce one another at peak', 'A factor of 0.1 means the group asks a tenth at peak of what the connections can ask together'],
          answers: ['It is the combined peak divided by the sum of the separate peaks', 'A factor of 0.1 means the group asks a tenth at peak of what the connections can ask together'],
          why: 'The factor is the combined peak divided by the sum of the separate peaks, so it lies between 0 and 1. At 0.1 the group asks a tenth of what the connections can ask together.',
        },
        {
          q: 'For an old estate on gas, a planner knows which share of all connections peaks at once. He uses the same factor for a new estate with heat pumps. What is a colleague’s best response?',
          options: ['Keep the old factor and add a safety margin', 'Assume fewer homes in the new estate until the sum fits', 'Treat the estate as one big connection in the calculation', 'Ask which factor he uses per type of appliance and per grid level'],
          answer: 'Ask which factor he uses per type of appliance and per grid level',
          why: 'On a cold evening nearly all heat pumps run at once, so the old factor is too low. A margin hides that. Asking for the factor per type of appliance and per grid level shows where the calculation is wrong.',
        },
      ],
      practice: [
        {
          q: 'Put the groups in order from the highest to the lowest peak per home.',
          kind: 'order',
          items: [
            'One home, with oven, kettle and dishwasher all on',
            'Ten homes together',
            'A hundred homes on a distribution substation',
          ],
          why: 'The bigger the group, the lower the peak per home: about 5 to 8 kVA, then 2 to 3 kVA, then 1 to 1.5 kVA.',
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
            'Voltage. Current through a cable’s resistance costs voltage along the way (voltage drop). Long, heavily loaded feeders end low on a winter evening; streets full of solar panels rise on a sunny afternoon.\n\nAt the customer, LV (low voltage) must stay within 230 V ±10%, measured as 10-minute averages (EN 50160), so 207 to 253 V: that is the voltage band. If the voltage gets too high, solar inverters switch themselves off. The planner splits the band between the MV and the LV part of the grid.',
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
          q: 'Several heavily loaded cables will be laid right beside an existing one, over a long stretch. Its own customers stay the same. What should the planner expect for the loading of that existing cable?',
          options: ['It goes up, because the warm soil around it lowers its rating', 'It goes up, because the neighbours feed more current into it', 'It stays put, because its rating follows from cross-section and soil type', 'It stays put, because its own customers draw no more than before'],
          answer: 'It goes up, because the warm soil around it lowers its rating',
          hint: 'Loading compares the current with a limit. What sets that limit for a cable?',
          why: 'Loading is the current as a % of what the cable may carry. Loaded cables alongside warm the soil, so the cable sheds its own heat less well and its rating drops. The same current is then a larger share.',
        },
        {
          q: 'A new 3 MVA connection on a 10 kV feeder draws about 173 A. What does that mean for a common aluminium MV cable of 250 to 300 A?',
          options: ['It is little: not even a quarter of what the cable can carry continuously', 'It is well above what the cable can carry', 'It is well over half of what the cable can carry continuously', 'It is just too much for a single 300 A cable'],
          answer: 'It is well over half of what the cable can carry continuously',
          why: 'About 173 A is well over half of 250 to 300 A: one connection already takes a large part of the feeder’s rating.',
        },
        {
          q: 'On sunny afternoons the inverters in a new housing estate keep tripping. What is the most likely cause?',
          options: ['The transformer is overloaded by household use', 'The voltage in the street gets too high', 'The LV cables in the street are too thick', 'There is a fault in the primary substation'],
          answer: 'The voltage in the street gets too high',
          why: 'Feed-in pushes the voltage up; above about 253 V inverters disconnect themselves.',
        },
        {
          q: 'A primary substation supplies a number of cable feeders. One feeder is overloaded, while the substation itself still has room. How is that possible?',
          options: ['The substation uses a looser limit than the feeders', 'Feeders are built heavier than the transformers', 'Unlike transformers, cables have no fixed limit', 'The feeders do not all peak at the same moment'],
          answer: 'The feeders do not all peak at the same moment',
          why: 'The station carries the sum of all feeders. Demand and generation are unevenly spread; one feeder can be full while the rest have plenty of room.',
        },
        {
          q: 'A planner has the computer calculate how the power runs through the grid (a load flow). Which numbers does he get back from it? Select all that apply.',
          kind: 'all',
          options: ['The number of customers on the feeder', 'The loading of a cable or transformer, as % of what it may carry', 'The chance that the cable or transformer fails next year', 'The voltage at a point in the grid, as % of the nominal voltage'],
          answers: ['The loading of a cable or transformer, as % of what it may carry', 'The voltage at a point in the grid, as % of the nominal voltage'],
          why: 'A load flow works with current and voltage, so those two come back. They show the planner whether a cable or transformer gets too full and whether the voltage stays right everywhere. Customers and failure chances come from other data.',
        },
        {
          q: 'A planner looks at a neighbourhood grid at more than one bad moment. Which problem arises in each situation?',
          kind: 'match',
          pairs: [
            ['Winter evening with heat pumps and chargers, little sun', 'Offtake congestion: too much power taken from the grid'],
            ['Sunny spring afternoon with little use', 'Feed-in congestion: too much power put on the grid'],
            ['Long feeder full of solar panels on a sunny afternoon', 'The voltage at the end rises above the band'],
          ],
          why: 'The same grid has two worst moments: the winter evening peak for offtake and the sunny spring afternoon for feed-in, with the voltage on top on a long feeder.',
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
          q: 'A substation peaked at 36 MVA last year and can carry 45 MVA. New customers have been promised 6 MVA they don’t use yet. What belongs in the forecast?',
          options: ['The measurement, an expected share of the promise and the growth', 'The measured 36 MVA of last year, because that is what really flows', 'The promised 6 MVA, added on top of the 45 MVA capacity', 'The measurement plus the requests from the whole region, to be safe'],
          answer: 'The measurement, an expected share of the promise and the growth',
          why: 'The measured 36 MVA is the start. Customers will still use most of what they were promised, and existing customers grow too. Leave that out and there seem to be 9 MVA free that will soon be gone.',
        },
      ],
      parts: [
        {
          id: 'layers',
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
          q: 'A planner builds a station forecast in layers, such as the measured peak, the promised capacity and the growth. Which statements about this are correct? Select all that apply.',
          kind: 'all',
          options: ['Autonomous growth is the growth from customers who have yet to connect', 'The measured peak is fixed, the scenario growth is an expectation', 'Promises count for part, because not every customer uses it all', 'Promises and scenario growth are best merged into one number', 'Keeping the layers apart shows where the forecast is certain and where not', 'The measured peak is corrected for temperature and for switching after faults'],
          answers: ['The measured peak is fixed, the scenario growth is an expectation', 'Promises count for part, because not every customer uses it all', 'Keeping the layers apart shows where the forecast is certain and where not', 'The measured peak is corrected for temperature and for switching after faults'],
          why: 'The measurement is fixed, after correction for weather and switching; the growth is an expectation. Promises count for part, through a realisation factor. Autonomous growth comes from existing customers instead. Keeping the layers apart shows where the forecast is uncertain.',
        },
        {
          q: 'According to the forecast, a station will be full in 2028 with fast growth, and in 2030 with slow growth. What does that difference tell the planner?',
          options: ['That he may ignore the slow growth, because the fast one is the safe choice', 'That the year is uncertain, so steps that are always useful pay off more', 'That the station will be full in 2029, the middle of the two', 'That the measured peak of the station is wrong and must be determined again'],
          answer: 'That the year is uncertain, so steps that are always useful pay off more',
          why: 'The further apart the years, the less you know when the station will be full. Then a step that is useful with fast and slow growth (no regret) pays off, such as buying a site early.',
        },
        {
          q: 'A planner takes only the high scenario as the basis for the plan. What is the biggest risk?',
          options: ['That the measured peak no longer counts in the forecast', 'That the bottleneck is predicted later than it arrives', 'Overbuilding: building for demand that may not arrive', 'That customers in the queue lose their place'],
          answer: 'Overbuilding: building for demand that may not arrive',
          why: 'The high scenario gives the earliest and largest demand; if it does not come, the build was for demand that never arrives.',
        },
        {
          q: 'A 60 MW data centre applies for a connection at a station. How does the planner put that into the forecast?',
          options: ['As an extra percent of autonomous growth per year', 'No: large customers are already in the scenarios', 'Spread over ten years, so growth stays smooth', 'As a separate step in the year it connects'],
          answer: 'As a separate step in the year it connects',
          why: 'A large request gives a jump, not gradual growth; as a percentage the bottleneck lands in the wrong year.',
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
          q: 'A grid operator has promised customers 8 MVA in total on a station. Nobody knows how much they will really use. A planner forecasts in which year the station is full. What is the best way to count those 8 MVA?',
          kind: 'best',
          options: ['Count the promises in full, so the bottleneck does not come too late', 'Leave the promises out until the customers are really connected, then adjust', 'Count a share and show how the year shifts if that share is different', 'Take the average of what the neighbouring stations use of their promises'],
          answer: 'Count a share and show how the year shifts if that share is different',
          close: 'Count the promises in full, so the bottleneck does not come too late',
          why: 'Every number here is an assumption. Work with a share (the realisation factor) and also show another, and you see how strongly the year in which the station is full depends on it. Counting everything is right when the contracts are signed and building has started.',
        },
        {
          q: 'A planner predicts how full a station will get. What goes wrong with each pitfall?',
          kind: 'match',
          pairs: [
            ['Charging hubs in the queue and in the scenario growth', 'Double counting: the forecast comes out too high'],
            ['A mild winter as the basis', 'The peak is underestimated'],
            ['Looking only at offtake', 'Feed-in may be the bottleneck sooner'],
          ],
          why: 'Double counting moves the bottleneck too early, a mild winter and looking only at offtake hide the real peak.',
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
          q: 'A planner checks an LV cable for one moment: the coldest evening, all heat pumps on, a fixed factor for chargers. What does that miss?',
          options: ['Nothing: the peak at that one moment is what counts', 'The cost of the cable work per metre of trench', 'How often and how long the limit is exceeded', 'The voltage at the customer at the far end of the cable'],
          answer: 'How often and how long the limit is exceeded',
          why: 'A snapshot gives one number; whether it is 3 or 300 hours a year, you can’t see.',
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
          q: 'A computer calculates 1,000 possible years and gives the highest load on a cable for each year, the yearly peak. The planner chooses the 95th percentile of those. What does that chosen peak mean?',
          hint: 'Picture the 1,000 yearly peaks lined up from low to high. Where does the chosen one stand among them?',
          options: ['In 95% of the years the yearly peak stays below this value', 'It is the average of the highest 95% of the yearly peaks', 'It is the heaviest yearly peak, with 5% taken off', 'In 95% of the years the cable is overloaded'],
          answer: 'In 95% of the years the yearly peak stays below this value',
          why: 'Line up the 1,000 yearly peaks from low to high and 950 lie below this value. So in one year in twenty the peak still goes above it; the planner takes that risk knowingly.',
        },
        {
          q: 'What determines how much extra feed-in or offtake still fits at a point in the grid? Select all that apply.',
          kind: 'all',
          options: ['The price the customer pays for the connection', 'The rating of cables and transformers', 'The protection in the grid', 'The voltage band at the customer', 'The age of the cable'],
          answers: ['The rating of cables and transformers', 'The protection in the grid', 'The voltage band at the customer'],
          why: 'Hosting capacity is the most that can be added before a limit of loading, voltage or protection is reached.',
        },
        {
          q: 'With a snapshot a planner calculates just one moment. Why do planners still often use it for a first check?',
          options: ['A time series cannot calculate voltage or loading', 'It is quick and safe, but often too cautious', 'A snapshot gives a more accurate picture of the year', 'A time series needs no measurement data or profiles'],
          answer: 'It is quick and safe, but often too cautious',
          why: 'A snapshot calculates one bad moment: quick and safe, but it does not show how often or how long the limit is reached.',
        },
        {
          q: 'Hosting capacity is how much can still be added at a point in the grid. Why is it usually lowest for feed-in, such as from solar panels, at the end of a long feeder?',
          options: ['The thinnest and oldest cables of the network often lie there', 'Protection against short circuits is missing there', 'The voltage is the first to leave its band there', 'Most customers are connected there'],
          answer: 'The voltage is the first to leave its band there',
          why: 'Feed-in raises the voltage along the whole cable length; at the end the rise is largest.',
        },
        {
          q: 'A planner calculates how full a grid can get. Which explanation goes with each concept?',
          kind: 'match',
          pairs: [
            ['Time-series calculation', 'A load flow for all hours of the year with a profile per type of connection'],
            ['Probabilistic load flow', 'Many random draws, with a distribution of the peak as the result'],
            ['Hosting capacity', 'How much extra feed-in or offtake fits before a limit is reached'],
            ['Reference year', 'The weather year you calculate with, often a cold year'],
          ],
          why: 'A time series shows how often it gets too full. A probabilistic calculation shows how likely that is. The hosting capacity says what can still be added, and a cold reference year keeps you from being too optimistic.',
        },
        {
          q: 'A colleague presents a time-series calculation of an LV street as proof that reinforcement is not needed. Which question is best to ask first?',
          kind: 'best',
          options: ['How much the reinforcement costs per metre of cable, on an average route', 'Which percentile and reference year were used, and what the worst hour is', 'How many homes in the street already have a heat pump, and since when', 'How good the grid data and measurement data of the street are, and how old'],
          answer: 'Which percentile and reference year were used, and what the worst hour is',
          close: 'How good the grid data and measurement data of the street are, and how old',
          why: 'The colleague says reinforcement is not needed. Whether that holds depends on the risk he takes: which percentile, which year and how bad the worst hour is. Data quality is the right second question, and goes first when you already know that the measurements are old or have gaps.',
        },
      ],
      practice: [
        {
          q: 'In a probabilistic load flow a planner works with very many random cases, called draws. Put the steps in order.',
          kind: 'order',
          items: [
            'For each draw, randomly determine who has a heat pump or car and when it charges',
            'Calculate each draw as a load flow',
            'Determine the distribution of the peak from all draws',
            'Choose a percentile of that distribution, for example the 95th',
          ],
          why: 'One draw is one possible neighbourhood on one possible day. Only when you have calculated them all do you see which peaks are common and which are rare. Then you can choose how much risk you take: that is the percentile.',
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
          q: 'A new LV cable stays well below its rating. Can the design still be rejected?',
          options: ['No, because the rating is the test that counts for a design', 'No, because an LV cable needs no reserve', 'Yes, on the purchase price of the cable per metre', 'Yes, on the voltage or on the short-circuit current'],
          answer: 'Yes, on the voltage or on the short-circuit current',
          why: 'The rating only says that the cable does not get too hot. At the end the voltage can still drop too far, or the short-circuit current can be so small that the fuse melts too slowly. Then you reject the design as well.',
        },
      ],
      parts: [
        {
          id: 'checks',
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
          q: 'What increases the voltage drop over an LV cable? Select all that apply.',
          kind: 'all',
          options: ['A smaller current through the cable', 'A larger current through the cable', 'A higher resistance of the cable', 'A lower resistance of the cable'],
          answers: ['A larger current through the cable', 'A higher resistance of the cable'],
          why: 'The drop over a conductor is current times resistance: more current or more resistance gives a larger drop.',
        },
        {
          q: 'At the customer the voltage may only vary within fixed limits, the voltage band. Why may the low-voltage cable in the street use only a few percent of it?',
          options: ['Because the band must also be shared with the primary substation and MV cables', 'Because an LV cable simply carries little current', 'Because the transformer in the distribution substation absorbs the rest of the drop', 'Because the customer measures the voltage at the start of the cable, near the substation'],
          answer: 'Because the band must also be shared with the primary substation and MV cables',
          why: 'The band of 207 to 253 V must be divided over the whole grid: primary substation, MV cables, transformer and LV cables share the voltage budget.',
        },
        {
          q: 'The medium-voltage (MV) network brings power from the primary substation to the small stations in the neighbourhood. How is such a network in the Netherlands usually switched on a normal day?',
          options: ['As a web of cables with the switches closed', 'As separate branches without a link between them', 'As a ring of cables that is open at one point', 'With two cables side by side to a station'],
          answer: 'As a ring of cables that is open at one point',
          why: 'Because of that open point each station is fed from one side, and a fault stays limited to one half. Then the operator closes the point and the power comes from the other side.',
        },
        {
          q: 'A long low-voltage cable does not get anywhere near too hot, but customers at the end complain about flickering lights and appliances cutting out. What do you check first?',
          options: ['Whether the voltage at the end of the cable drops too far', 'Whether the substation in the street can stand a short circuit', 'Whether the transformer in the substation is overloaded', 'Whether there is reserve if a cable fails'],
          answer: 'Whether the voltage at the end of the cable drops too far',
          why: 'The longer the cable, the more voltage is lost along the way. The drop is largest at the end, and that often causes trouble before the current does. The complaints also come from right there.',
        },
        {
          q: 'An installer reports that at the end of a long, thin LV cable a fuse trips slowly in a short circuit. What is the cause?',
          options: ['The short-circuit current there is too large for the fuse', 'The voltage at the end is too low for the fuse', 'The short-circuit current there is small, so the fuse melts slowly', 'The cable has no earthing of its own at the end'],
          answer: 'The short-circuit current there is small, so the fuse melts slowly',
          why: 'At the end of a long, thin cable the short-circuit current is small. Then a fuse takes long to melt, and that is a short-circuit check.',
        },
        {
          q: 'A grid designer checks a design on four points. Which question goes with which check?',
          kind: 'match',
          pairs: [
            ['Thermal', 'Does the current stay below the rating of cables and transformers?'],
            ['Voltage', 'Does the customer stay within the voltage band?'],
            ['Short circuit', 'Can the equipment take the fault current, and does the protection trip fast?'],
            ['Reserve', 'What happens if something fails?'],
          ],
          why: 'Every design must pass all four checks; the check that fails first is decisive.',
        },
      ],
      practice: [
        {
          q: 'A new low-voltage cable to 40 homes with heat pumps is at 81% of the current it may carry. Towards the end the voltage drops a little more than the guideline allows. What is the best solution?',
          options: ['Keep the design: the cable stays below its rating', 'Split the homes over two cables or lay a thicker cable', 'Raise the voltage budget of the LV cable to 10%', 'Fit a heavier transformer in the distribution substation'],
          answer: 'Split the homes over two cables or lay a thicker cable',
          why: 'Voltage is decisive. Fewer homes per cable or a thicker cable lowers the drop; a heavier transformer does not help the voltage at the end of the cable.',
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
          q: 'Two MV feeders form a ring and can each carry 250 A. Feeder A peaks at 170 A, feeder B at 140 A. After a fault at the start of A, can B take over all of A’s customers?',
          options: ['Yes, because both feeders are below 250 A', 'Yes, provided the switching happens within an hour', 'No, because together they exceed 250 A', 'No, because rings cannot switch over'],
          answer: 'No, because together they exceed 250 A',
          why: '170 + 140 = 310 A: more than one 250 A feeder can carry.',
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
          q: 'Two equally heavy power cables (feeders) together supply a ring of stations. If one fails, the other must take over everything. How much may they deliver together at most at the busiest moment?',
          options: ['Half of what one feeder can carry', 'What both feeders can carry together', 'As much as one feeder can carry alone', 'Two thirds of what both can carry together'],
          answer: 'As much as one feeder can carry alone',
          why: 'After a fault everything goes through one feeder. So together they may not deliver more than that one can carry: shared evenly, each sits at about 50% at most.',
        },
        {
          q: 'In a ring feeder A peaks at 90 A and feeder B at 130 A. Both feeders can carry 250 A. A fault puts all of A out of supply. What is the best conclusion?',
          options: ['B can take over only part of A, because B already carries 130 A itself', 'B can take over all of A, because the sum stays below what one feeder carries', 'B cannot take over anything, because a feeder never carries another one’s load', 'B can take over all of it, but only if B itself is below 100 A'],
          answer: 'B can take over all of A, because the sum stays below what one feeder carries',
          why: 'Together 220 A is less than one 250 A feeder carries, so the reserve is full. That B already carries 130 A itself does not change that.',
        },
        {
          q: 'Two cable feeders supply a ring of stations, each one half. Where they meet, the ring is open. One half gets many new customers, the other does not. What is usually the cheapest first step?',
          options: ['Lay a new feeder from the primary substation', 'Move the point where the ring stands open', 'Make the stations in the ring remote-controlled', 'Replace the transformer in the primary substation'],
          answer: 'Move the point where the ring stands open',
          why: 'Move the open point and stations shift from the full feeder to the quiet one. That is a matter of switching, without digging. A new feeder or transformer costs far more.',
        },
        {
          q: 'Stations in a neighbourhood hang on a ring of cables. A grid operator makes the switches in that ring remote-controlled. What does that change?',
          options: ['The room the neighbouring feeder has to take over', 'The rating of the cables in the ring', 'The chance that a cable fault occurs somewhere in the ring', 'The time until power is back: minutes instead of hours'],
          answer: 'The time until power is back: minutes instead of hours',
          why: 'After a fault nobody has to drive to each station to switch. The cables themselves stay the same, so they carry no more current and fail no less often.',
        },
        {
          q: 'Medium-voltage cables often supply the stations of a neighbourhood in a ring (MV ring). How does such a ring work? Select all that apply.',
          kind: 'all',
          options: ['Two feeders meet at a point that is normally open', 'On a normal day the current goes round and the switches are closed', 'After a cable fault, technicians isolate the faulty section and close the open point', 'A cable fault takes down the whole ring until the repair is done'],
          answers: ['Two feeders meet at a point that is normally open', 'After a cable fault, technicians isolate the faulty section and close the open point'],
          why: 'An MV ring has a point that is normally open, so a fault hits only one half. After isolating, you close that point and the other feeder takes over the healthy part. So the customers need not wait for the repair.',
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
          q: 'An HV/MV substation has two transformers of equal size. How much load can it firmly supply under strict N-1 (the station must keep supplying when any one component fails)?',
          options: ['The sum of both transformers, because both are in service', 'Three quarters of one transformer, with a quarter as reserve', 'Half of one transformer, so the other can take over', 'What one transformer carries, because the other is the reserve'],
          answer: 'What one transformer carries, because the other is the reserve',
          why: 'If one transformer fails, the other must carry everything. Half the installed capacity is reserve.',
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
          q: 'A substation has one large transformer and a much smaller one. A colleague says: the large one shows how strong the station is, so firm capacity is what it can carry. How do you judge that?',
          options: ['Right: if the small unit fails, the large one takes over, so count what it carries', 'Right: the large unit does most of the work, so it sets what the station holds', 'Wrong: on a normal day both are running, so count what the pair carries together', 'Wrong: the large unit may itself fail, so count what the small one can then carry'],
          answer: 'Wrong: the large unit may itself fail, so count what the small one can then carry',
          hint: 'Picture the single outage that hurts this station most.',
          why: 'Firm capacity is what the station delivers with its largest component out. Here the large transformer can be the one that fails, and then the small one has to carry the load on its own.',
        },
        {
          q: 'Why does a grid operator schedule planned maintenance at times of low load?',
          options: ['Because crews can work faster and more safely when the load is low', 'Because the reserve is briefly missing, so an outage matters less', 'Because a grid needs no reserve at busy moments', 'Because the law forbids planned maintenance at busy moments'],
          answer: 'Because the reserve is briefly missing, so an outage matters less',
          why: 'During planned work you often run without reserve. If something fails then, the consequences are smaller at low load.',
        },
        {
          q: 'During digging work a cable in a medium-voltage ring has been torn. Customers have no power. How do they usually get it back before the repair?',
          options: ['Through the point in the ring that is normally open', 'Through a second cable that takes over at once', 'Through a battery in a station in the neighbourhood', 'Through an emergency generator at the customers'],
          answer: 'Through the point in the ring that is normally open',
          why: 'A ring can be fed from two sides, but is normally open at one point. Technicians isolate the broken piece and close that point. Then the power comes from the other side.',
        },
        {
          q: 'At a full station the grid operator keeps room free in case a transformer fails. A new customer may use that reserve: capacity “from the emergency lane”. What does that mean for the customer?',
          hint: 'Think of the lane beside a motorway: you may sometimes drive there. When do you have to get off it?',
          options: ['The customer pays a higher tariff than a firm customer', 'The customer gets priority over firm customers in a fault', 'The customer is curtailed during outages or maintenance', 'The customer is connected straight to TenneT’s grid'],
          answer: 'The customer is curtailed during outages or maintenance',
          why: 'The reserve is there for faults and maintenance. As long as everything works the customer may use it, but if something fails the station needs it itself and the customer has to take or feed in less.',
        },
        {
          q: 'Not every part of the power grid is protected equally well against failure. What applies after a fault at each grid level?',
          kind: 'match',
          pairs: [
            ['110 kV and higher', 'The Energy Act requires a single-fault reserve: at most a short interruption'],
            ['MV ring', 'Switching over within a few hours'],
            ['LV grid', 'Customers wait for the repair'],
          ],
          why: 'The requirement differs per voltage level: meshed and legally required on the transmission grid, switching in MV rings, waiting for the repair in LV.',
        },
        {
          q: 'A sales department has sold a station’s reserve to customers as non-firm: transport that may be curtailed when something fails. What is the planner’s best next step?',
          options: ['Sell more non-firm, so the reserve is fully used', 'Drop the N-1 requirement for the station now the reserve is sold', 'Give management an overview of the non-firm customers', 'Test whether the customers can really be curtailed within minutes'],
          answer: 'Test whether the customers can really be curtailed within minutes',
          why: 'A non-firm contract only works if the control room can carry it out in minutes. An overview for management does not help there: without a test nobody knows whether it works.',
        },
      ],
      practice: [
        {
          q: 'A station is designed to N-1: it must keep supplying, even when something fails. Which events can such a design cope with? Select all that apply.',
          kind: 'all',
          options: ['Two faults at the same time', 'Failure of one transformer', 'A fault while another part is in maintenance', 'Failure of one cable', 'Failure of one busbar in the station'],
          answers: ['Failure of one transformer', 'Failure of one cable', 'Failure of one busbar in the station'],
          why: 'N-1 copes with the failure of one component: a transformer, a cable or a busbar. With two faults at once, more is missing than the design covers. The same holds during maintenance: the reserve is then already in use.',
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
          q: 'An extra cable for an MV ring costs €2 million. Without it there is a small chance that customers are limited for days after a winter fault. How do you decide on a risk basis?',
          options: ['Build, because a risk of limits lasting days is not acceptable', 'Do not build, because the chance is small enough to ignore', 'Build once the cable is over forty years old', 'Put the risk per year in euros next to the yearly cost'],
          answer: 'Put the risk per year in euros next to the yearly cost',
          why: 'Probability times consequence gives a risk per year; compare it with what the measure costs per year.',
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
            'Limits. Where the Energy Act requires N-1, at 110 kV and above including the HV/MV transformers, a grid operator cannot drop it on its own calculation: that needs an exemption from the ACM. The ACM granted such exemptions to TenneT and to Liander, for example.\n\nOn MV and LV there is more room for the operator’s own trade-offs. And some consequences you don’t trade for money: a hospital or a safety risk weighs in beyond the euros, as with ALARP.',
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
          q: 'A planner wants to express the risk of a rare, long outage in euros per year. Which combination gives that?',
          options: ['The energy not served times the duration of the outage in hours, per customer', 'The repair cost divided by the number of customers affected', 'The chance per year times the energy not served times the value per MWh', 'The annual cost of the measure times its lifetime'],
          answer: 'The chance per year times the energy not served times the value per MWh',
          why: 'Risk in euros is the chance of failure per year times the consequence, and the consequence is mainly energy not served times what an MWh is worth.',
        },
        {
          q: 'A measure against an outage costs the equivalent of €100,000 a year. When is it worth that money, if the grid operator decides on risk?',
          options: ['When the risk it removes per year is larger than that €100,000', 'When the measure lasts more than 40 years, without maintenance', 'When the chance of the fault is below 1% per year, without consequences', 'When the grid operator uses the ACM’s VOLL for the outcome'],
          answer: 'When the risk it removes per year is larger than that €100,000',
          why: 'A measure pays if the risk it removes per year exceeds its equivalent annual cost; otherwise a cheaper route, such as non-firm contracts, is wiser.',
        },
        {
          q: 'At what value did the ACM set the VOLL, the value of undelivered electricity, in 2022?',
          hint: 'It is far more than the price of the electricity itself: think of what a factory loses in an hour without power.',
          options: ['About €69 per MWh', 'About €690 per MWh', 'About €69,000 per MWh', 'About €6.9 million per MWh'],
          answer: 'About €69,000 per MWh',
          why: '€68,887 per MWh, about €69 per kWh, after research by Ecorys and SEO.',
        },
        {
          q: 'A primary substation must keep supplying when one component fails (N-1). A regional grid operator calculates that the risk is small and wants to leave out that reserve. Why is that not simply allowed?',
          options: ['Because the law forbids expressing risk in euros', 'Because transformers rarely fail for longer than a day', 'Because TenneT designs the regional substations itself', 'Because the law requires it there, unless exempted'],
          answer: 'Because the law requires it there, unless exempted',
          why: 'For these stations the reserve is in the Energy Act. Your own calculation does not set a law aside, however favourable the result. The grid operator can ask the ACM for an exemption, though.',
        },
        {
          q: 'A grid operator wants to decide on risk whether a measure against an outage is worth its money. Put the steps in order.',
          kind: 'order',
          items: [
            'Estimate the chance of failure per year and the energy not served if it goes wrong',
            'Turn that energy into a risk per year with the value per MWh',
            'Put that risk next to the annual cost of the measure',
          ],
          why: 'The risk per year is chance times consequence, expressed in euros. Only then is it in the same unit as the yearly cost of the measure, and can you see which of the two is larger.',
        },
        {
          q: 'A grid operator calculates that reserve at a station costs more than the risk in euros, and wants to leave the reserve out. Which caveats do you raise about that calculation? Select all that apply.',
          kind: 'all',
          options: ['A legal requirement lapses if the result in euros is favourable', 'The value per MWh can reverse the outcome', 'A chance nobody has measured gives false precision', 'An outage that rarely happens need not be counted', 'A hospital on the station weighs more than the euros show'],
          answers: ['The value per MWh can reverse the outcome', 'A chance nobody has measured gives false precision', 'A hospital on the station weighs more than the euros show'],
          why: 'The outcome depends on an assumed value per MWh and on chances that are often estimated. A hospital losing power does not fit in euros. A rare, long outage does count: risk is chance times consequence. And a legal requirement still applies; that takes an exemption.',
        },
      ],
      practice: [
        {
          q: 'A grid operator values power it fails to deliver at €20 per kWh (€20,000 per MWh). The regulator ACM set that value, the VOLL, at €68,887 per MWh. What is the best way to present that in a decision?',
          options: ['Use the highest value, because it is the safest', 'Show both outcomes and say which value you use', 'Use your own value, because it comes out cheaper', 'Take the average of both values'],
          answer: 'Show both outcomes and say which value you use',
          why: 'The difference between the values can reverse the outcome, so always say which value you use and show both outcomes.',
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
          q: 'Under the Energy Act, who reviews the investment plans of the Dutch grid operators?',
          options: ['Netbeheer Nederland, the grid operators’ association', 'The Ministry of Climate and Green Growth', 'The ACM, the regulator of the grid', 'The provinces, for their part of the country'],
          answer: 'The ACM, the regulator of the grid',
          why: 'The ACM reviews the plans every two years and reports under-investment to the minister.',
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
          q: 'What is in a grid operator’s investment plan? Select all that apply.',
          kind: 'all',
          options: ['The ACM’s annual report', 'The scenarios planned against', 'The bottlenecks in the coming years', 'The customers’ opinion of the plan', 'The measures and what they cost', 'What will not be done in time'],
          answers: ['The scenarios planned against', 'The bottlenecks in the coming years', 'The measures and what they cost', 'What will not be done in time'],
          why: 'The plan describes the scenarios, the bottlenecks, the measures, what they cost and what will not be done in time, at least ten years ahead. The ACM’s annual report and customers’ opinions do not belong in it.',
        },
        {
          lintOk: 'Acting on complaints is how many people picture a regulator; the plans are reviewed in a fixed round.',
          q: 'How often does the ACM review the investment plans under the Energy Act?',
          hint: 'The reviews follow the plans themselves. How often does a grid operator have to publish a new one?',
          options: ['Every year, with the tariffs', 'Every two years, per plan round', 'Every five years, per regulatory period', 'When a customer or municipality files a complaint'],
          answer: 'Every two years, per plan round',
          why: 'Grid operators make a new plan every two years, because the demand for power changes fast. The ACM reviews each new plan, so not yearly and not only after a complaint.',
        },
        {
          q: 'An investment plan shows that the grid operator cannot make all necessary investments in time. What does the ACM do?',
          options: ['It reports the underinvestment to the minister', 'It raises the grid operator’s tariffs at once', 'It takes over the grid area from the grid operator for a while', 'It strikes the late investments from the plan'],
          answer: 'It reports the underinvestment to the minister',
          why: 'The ACM supervises, but builds nothing itself and takes over no grid. So it goes to the minister. In April 2026 the ACM made such a report for six grid operators (article 5.8 of the Energy Act).',
        },
        {
          lintOk: 'Replacing old cables is a well-known worry about grids; the ACM pointed at something else.',
          q: 'What did the ACM find in April 2026 that grid operators still take too little account of in their plans?',
          options: ['The replacement of old cables and transformers', 'Smarter use of the existing grid', 'The growth in the number of solar panels', 'The cost of permits and land'],
          answer: 'Smarter use of the existing grid',
          why: 'Such as alternative transport rights, time-dependent tariffs, batteries and energy hubs.',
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
          why: 'A plan without a look back repeats the mistake. The question about what did not succeed shows what the organisation can really build.',
        },
      ],
      practice: [
        {
          q: 'A grid operator submits its investment plan to the regulator, the ACM. Which explanation goes with each concept?',
          kind: 'match',
          pairs: [
            ['Planning horizon', 'How far ahead the plan looks: at least ten years'],
            ['Binding course of conduct', 'Mandatory improvements the ACM imposes for the next plan'],
            ['Under-investment', 'The grid operator cannot make all necessary investments in time'],
          ],
          why: 'The ACM reviews whether the plan is reasonable, transparent and traceable. If it is insufficient, a binding course of conduct follows; if the grid operator cannot do everything in time, the ACM reports under-investment to the minister.',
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
          q: 'Roughly how long does a new HV/MV substation take in the Netherlands, from first plan to energised (switched on for the first time)?',
          options: ['About 6 months to a year', 'About 1 to 2 years', 'Often 5 to 10 years', 'About 2 to 3 years, with a permit'],
          answer: 'Often 5 to 10 years',
          why: 'Finding a site and getting permits takes the most time; building is the shorter part.',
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
            text: 'A region has one team of substation engineers free to start one new HV/MV substation this year. Station A goes over its limit in 2029 in every scenario, with 15 MW of requests waiting behind it. Station B only goes over in the high scenario, around 2030, but the operator already owns a site there. Separately, feeder C is over its limit today; the fix is 2 km of cable, 18 months, by the cable team.\n\nFeeder C needs the cable team, not the substation engineers, so start it now. Station A: demand is certain, and with a 5 to 10-year lead time it is already late, so the substation team starts A, with non-firm contracts for the 15 MW in the meantime. Station B gets a no-regret step: start permits on the owned site, and decide on building once the scenarios are clearer.',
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
          q: 'What is the downside of building before demand is certain?',
          options: ['If demand does not arrive, a station stands unused', 'The operator then loses the ACM’s approval for the plan', 'Building too early makes the grid less reliable', 'The lead time of the project gets longer when it starts early'],
          answer: 'If demand does not arrive, a station stands unused',
          why: 'Building for demand that does not arrive costs money without benefit; that is why planners prefer steps that fit every scenario.',
        },
        {
          lintOk: 'No regret is often read as little money lost; the lesson means useful in every scenario.',
          q: 'What is a no-regret measure in grid planning?',
          hint: 'The plan has several scenarios. What is a planner afraid of after spending money on a measure?',
          options: ['A measure no resident objects to', 'The cheapest option on the shortlist', 'A step that is useful in every scenario', 'A measure that needs no permit or consultation at all'],
          answer: 'A step that is useful in every scenario',
          why: 'Like buying a site early: it pays off whichever scenario comes true.',
        },
        {
          q: 'Under the ACM’s prioritisation rules, which kind of project goes first in the connection queue?',
          options: ['The oldest request in the queue, first come first served', 'The largest request in MW, because it matters most', 'Projects whose owners pay the most for it', 'Projects that relieve congestion for others'],
          answer: 'Projects that relieve congestion for others',
          why: 'Such a project frees room for others in the queue, like a battery that relieves the grid at busy hours. That is why it comes even before safety and basic needs. Anyone without priority waits in order of request.',
        },
        {
          q: 'A grid operator sketches in a scenario how demand for power grows in a region. What does it take into account for that region? Select all that apply.',
          kind: 'all',
          options: ['The number of stations contractors can build per year', 'The regional energy strategies (RES)', 'The heat plans of municipalities', 'The number of new technicians per year', 'The real queue of requests'],
          answers: ['The regional energy strategies (RES)', 'The heat plans of municipalities', 'The real queue of requests'],
          why: 'Nationally the shared scenarios apply; regionally the RES, the heat plans of municipalities and the real queue count.',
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
          q: 'A station goes over its limit only in the high growth scenario, around 2030. The grid operator already has a site for a new station. What is the best step?',
          kind: 'best',
          options: ['Build the whole station now, because the high scenario may come', 'Start permits on the owned site and decide on building later', 'Take it out of the plan, because the low scenario does not need it', 'Wait until demand is certain and then look for a site'],
          answer: 'Start permits on the owned site and decide on building later',
          close: 'Build the whole station now, because the high scenario may come',
          why: 'The new station is needed only in the high scenario. Permits take long, so if you start them now, you are in time when that scenario comes. If it does not, you have not built anything yet. Building it all now is right if the limit is also passed in the low scenario.',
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
          q: 'What does a planner rank a region’s bottlenecks on when not everything can be done at once?',
          options: ['On the age of the assets in the bottleneck', 'On the order in which complaints came in', 'On the effect per scarce unit of people or time', 'On the size of the area the bottleneck covers'],
          answer: 'On the effect per scarce unit of people or time',
          why: 'When people and time are scarce, you rank on what a bottleneck yields per scarce unit, not on age or order of arrival.',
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
          q: 'Why does a grid operator discount the future yields of a measure back to today with the discount rate?',
          options: ['Because money that arrives later is worth less today', 'Because the ACM does not allow the yields of later years', 'Because yields of later years often come out lower', 'Because costs and benefits must fall in the same year'],
          answer: 'Because money that arrives later is worth less today',
          why: 'The NPV counts all future cash flows discounted to today, minus the investment. That makes options with a different duration comparable.',
        },
        {
          q: 'Two projects unlock about the same MW from the queue, but one needs three times as many substation engineers, who are scarcer than money. Which measure best helps the planner choose?',
          kind: 'best',
          options: ['The total cost of the project in euros', 'MW unlocked per team-year of substation engineering', 'The age of the station the project is attached to', 'The number of customers in the queue that the project helps'],
          answer: 'MW unlocked per team-year of substation engineering',
          close: 'The total cost of the project in euros',
          why: 'Both projects deliver the same MW, but one takes three times as much of what is scarcest: the engineers. MW per team-year shows that difference. The total cost in euros is the best measure when it is the money that runs out and there are people enough.',
        },
        {
          q: 'The ACM has drawn up a prioritisation framework for the grid operators. What does that framework actually decide?',
          options: ['Which projects in the investment plan are built first', 'The order of customers in the queue', 'The level of grid tariffs per customer group', 'Which customers must curtail first'],
          answer: 'The order of customers in the queue',
          why: 'It is about who gets free capacity first, not about the order of building. Curtailment is agreed separately, in contracts.',
        },
        {
          q: 'Why do grid operators increasingly rank their projects on the people they need rather than on the money?',
          options: ['People are now scarcer than budget', 'The ACM forbids ranking projects on money', 'People are the largest cost item', 'Money counts after building'],
          answer: 'People are now scarcer than budget',
          why: 'Budgets grew fast; the number of designers, work planners and fitters did not.',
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
          q: 'A planner prioritises bottlenecks in a region. Which pitfalls belong to that? Select all that apply.',
          kind: 'all',
          options: ['A project moved up so that digging is shared', 'Most projects are labelled urgent', 'Weights nobody can explain', 'A second figure, such as MW per team-year', 'A ranking that is overturned over and over'],
          answers: ['Most projects are labelled urgent', 'Weights nobody can explain', 'A ranking that is overturned over and over'],
          why: 'Pitfalls are that everything is urgent, that nobody can explain the weights and that the ranking is constantly overturned. Bundling with replacement work and a second figure per scarce unit are good reasons to deviate from the score.',
        },
      ],
      practice: [
        {
          q: 'A grid operator has too few substation engineers. It can do project P, or Q and R together. P helps 20 MW out of the queue, Q helps 6 MW. R lowers the chance that an old station fails. What is the best first question?',
          kind: 'best',
          options: ['Which of the three projects is the cheapest', 'Whether a contractor can prepare Q without substation engineers', 'Whether a failure at R also endangers people', 'How many customers in the queue are behind Q'],
          answer: 'Whether a failure at R also endangers people',
          close: 'Whether a contractor can prepare Q without substation engineers',
          why: 'If a failure at R is dangerous for people, R goes first, however many MW P unlocks. That answer can turn the whole choice around, so you ask it first. If R is not about safety, then whether a contractor can prepare Q is the best next question.',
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
          why: 'The budget does not decide how much gets built; people and crews are the limit, and they do not grow with the money.',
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
          q: 'What determines how many jobs a team of work planners gets ready per year for the crews in the field?',
          options: ['The number of crews in the field and the contractor’s hourly rates', 'The budget the grid operator has set for next year', 'People, jobs per week and working weeks, with rework costing capacity', 'The number of requests in the grid operator’s queue for the coming year'],
          answer: 'People, jobs per week and working weeks, with rework costing capacity',
          why: 'Preparation is a capacity: people times jobs per week times working weeks. Rework costs preparation time again and lowers what comes out net.',
        },
        {
          q: 'Why do standard designs speed up grid expansion for a grid operator?',
          options: ['The ACM requires standard designs, so approval is dropped', 'Less design work, bulk buying and crews who know the job', 'They make a permit for the digging unnecessary', 'They make cables and transformers fit for a higher load'],
          answer: 'Less design work, bulk buying and crews who know the job',
          why: 'If every station is the same, you draw it once, buy large numbers and a crew builds faster because it knows the design. Materials can also move from one job to another. Permits are still needed.',
        },
        {
          q: 'A grid operator works with contractors on a framework agreement. What do those contractors most need from the grid operator?',
          options: ['Higher hourly rates', 'Fewer inspections on site', 'A steady flow of build-ready packages', 'Their own authority to switch the grid'],
          answer: 'A steady flow of build-ready packages',
          why: 'Erratic or incomplete release leaves crews idle and leads to overtime and claims.',
        },
        {
          q: 'A grid operator wants to speed up grid construction with improvement work. Where does improvement work in grid construction usually pay off most?',
          options: ['Making field crews work faster', 'Buying more vans and tools for the crews', 'Longer working days in summer', 'Waiting and rework around the field work'],
          answer: 'Waiting and rework around the field work',
          why: 'Field work is a small part of the lead time; waiting and rework are the large part.',
        },
        {
          q: 'Why can early agreements with municipalities, such as reserving spots for stations in new estates, speed up building the grid by years?',
          options: ['Because sites and permits often take longer than building', 'Because municipalities pay for building the station themselves', 'Because the KLIC notification is then no longer needed', 'Because standard designs then no longer have to be applied'],
          answer: 'Because sites and permits often take longer than building',
          why: 'Finding a site for an MV station or substation can take longer than building, and municipalities decide about space. That is why early agreements save years.',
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
          q: 'A region wants 1,200 jobs built next year. Contractors can handle 1,300, but the work planners get only about 765 ready: 30% of their jobs come back for rework. What is the best first action?',
          kind: 'best',
          options: ['Hire extra contractors to reach the 1,300 jobs', 'Find and tackle the biggest causes of rework', 'Have the work planners work faster with less checking', 'Release the 1,200 jobs and see what happens'],
          answer: 'Find and tackle the biggest causes of rework',
          close: 'Hire extra contractors to reach the 1,300 jobs',
          why: 'Preparation is the narrowest step, so extra crews outside would only wait longer. Less rework gives those same planners time back, without new people. Hiring contractors is right when the work outside is the narrowest step and jobs are lying ready.',
        },
        {
          q: 'Work on the grid has to be prepared before a crew can build it. Which explanation goes with each concept?',
          kind: 'match',
          pairs: [
            ['Work preparation', 'Turning a design into a complete, buildable job'],
            ['Standardising', 'Using one design or package for many jobs'],
            ['Rework', 'Redoing part of a job because something was wrong or changed'],
            ['First time right', 'A job prepared so that it can be built without rework or a second visit'],
          ],
          why: 'A job prepared first time right costs no rework; standardising and good work preparation make that possible.',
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
          q: 'A solar farm is connected at 70% of its peak capacity. What happens to the farm’s yearly yield?',
          options: ['The farm delivers 70% of its yearly yield, because the rest is cut off', 'The farm loses about 30% of its yearly yield, because it misses the top', 'The farm is restricted to winter deliveries, because the feeder is full in summer', 'The farm loses just a few percent, because panels rarely reach their peak'],
          answer: 'The farm loses just a few percent, because panels rarely reach their peak',
          why: 'Panels rarely reach their peak, so capping at 70% of peak capacity costs only a few percent of the yearly yield.',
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
          q: 'Three companies on a site peak separately at different moments. Where does the room that a group contract frees come from?',
          options: ['From the difference between the sum of the separate peaks and the combined peak', 'From a higher voltage on the shared connection', 'From the fact that the companies together use less energy than separately', 'From a lower tariff the grid operator charges for groups'],
          answer: 'From the difference between the sum of the separate peaks and the combined peak',
          why: 'A group contract divides the capacity among them: the combined peak is lower than the sum of the separate peaks, and that difference is the room.',
        },
        {
          q: 'On a full grid, grid operators also offer transport that is not always guaranteed. What does each right or contract provide?',
          kind: 'match',
          pairs: [
            ['Time-block transport right', 'Capacity only in fixed blocks, on regional grids'],
            ['Time-duration transport right', 'Transport in at least 85% of the hours, on TenneT’s grid'],
            ['Non-firm', 'Transport only if there is room'],
            ['Capacity steering contract', 'The customer limits or raises use on call or in blocks, for a fee'],
          ],
          why: 'Alternative transport rights are transport that is not always guaranteed; they differ in when the capacity is there.',
        },
        {
          q: 'What is a time-duration transport right?',
          hint: 'The name has two parts, time and duration. What do you think is limited, and what do you still get?',
          options: ['Transport in the night hours, between ten in the evening and six', 'Transport guaranteed in at least 85% of the hours', 'A connection that lapses after ten years if it is not used', 'Transport that is delivered in the summer half-year'],
          answer: 'Transport guaranteed in at least 85% of the hours',
          why: 'In the remaining hours the grid operator may limit it, announced a day ahead.',
        },
        {
          q: 'A solar farm and a wind farm want to share one connection (cable pooling). What does a planner most need to know?',
          options: ['Whether sun and wind reach their peak at once', 'Whether both farms have the same owner', 'Whether the wind farm is older than the solar farm', 'Whether the municipality has approved cable pooling'],
          answer: 'Whether sun and wind reach their peak at once',
          why: 'Only when together they exceed the shared connection is curtailment needed; that is rare.',
        },
        {
          q: 'A grid operator sees that a cable feeder in a rural area is getting too full. What is the best first question before planning a reinforcement?',
          kind: 'best',
          options: ['How long the reinforcement takes and what it costs per kilometre', 'Which options make room without building, and how many MW they yield', 'Whether the customers on the feeder are willing to pay more for transport', 'Whether the ACM is willing to approve the reinforcement before work starts'],
          answer: 'Which options make room without building, and how many MW they yield',
          close: 'How long the reinforcement takes and what it costs per kilometre',
          why: 'Perhaps building is not needed, or only later. So first ask what can be done without building and how many MW that gives. How long reinforcement takes and what it costs is the best question once those options turn out to make too little room.',
        },
        {
          q: 'A grid operator can also use the existing grid more cleverly instead of reinforcing it, for example with flex contracts. What are the limits of that? Select all that apply.',
          kind: 'all',
          options: ['They make investment plans unnecessary', 'They often buy time and rarely replace reinforcement', 'Contracts have to be measured, steered and enforced', 'They apply to solar farms, not to businesses', 'It is not yet clear who bears the risk if a customer does not deliver'],
          answers: ['They often buy time and rarely replace reinforcement', 'Contracts have to be measured, steered and enforced', 'It is not yet clear who bears the risk if a customer does not deliver'],
          why: 'Using the grid smarter often buys time, loads the control room and leaves open who bears the risk if a customer does not deliver. It does not make a plan unnecessary.',
        },
      ],
      practice: [
        {
          q: 'A cable feeder can take 12 MW of generated power and already carries 4 MW. A 10 MW solar farm and a 6 MW wind farm want to join. How do you find a solution that fits? Put the steps in order.',
          kind: 'order',
          items: [
            'Add everything up: 20 MW, so it does not fit on the feeder like this',
            'Clip the solar farm to 70%, so 7 MW',
            'Let the clipped solar farm and the wind farm deliver 8 MW at most together',
            'Add up again: 4 + 8 = 12 MW, exactly what the feeder can take',
          ],
          why: 'First it turns out that simply connecting does not fit. Clipping costs the solar farm little. Solar and wind rarely peak together, so one shared 8 MW connection is nearly always enough for both. With the 4 MW already there, that makes 12 MW.',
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
          q: 'At busy moments too much current goes through a medium-voltage cable. How many hours a year does such an overfull cable usually really go above its limit?',
          options: ['Usually a few hundred hours or fewer', 'Usually about 2,000 to 3,000 hours', 'Usually about 4,000 to 5,000 hours', 'Usually about 6,000 to 7,000 hours'],
          answer: 'Usually a few hundred hours or fewer',
          why: 'A year has 8,760 hours, and peaks are short. That is why flexibility is worth so much: whoever uses less power in those few hours makes room on the cable for the rest of the year.',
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
          q: 'Two solar parks with the same panels share a feeder. Park A is clipped. Park B is connected for its full panel peak and turns down on request, for a fee. On a bright noon the feeder has room to spare. What happens?',
          options: ['Both deliver in full, as curtailment bites when the grid is full', 'Both stay capped, as either deal puts a fixed ceiling on a park beforehand', 'A delivers in full, while B waits, as B may feed in after a request to do so', 'B delivers in full, while A stays capped, as the limit on A is fixed'],
          answer: 'B delivers in full, while A stays capped, as the limit on A is fixed',
          hint: 'Think about when each of the two arrangements has an effect.',
          why: 'Clipping is a fixed form of curtailment: the smaller connection holds Park A back even when the feeder has room. Park B turns down when asked, so with room on the feeder it can deliver in full.',
        },
        {
          q: 'The Dutch grid operators share a platform, GOPACS. What do they mainly use it for?',
          hint: 'GOPACS is something the grid operators share. Which problem can they only solve with help from market parties?',
          options: ['Publishing maps that show where the grid is full', 'Billing connection costs to new customers', 'Paying companies to relieve a full part of the grid', 'Planning the grid operators’ cable work'],
          answer: 'Paying companies to relieve a full part of the grid',
          why: 'A company in the full area uses less, a company outside it uses more. That removes the bottleneck and keeps supply and demand in the country equal. That swap is called redispatch.',
        },
        {
          q: 'A grid operator says a cable is full. Still, many new customers can join if a few companies use less power now and then. How is that possible?',
          options: ['The cable is only rarely completely full', 'Flexible customers pay a higher tariff', 'Flexibility lowers the voltage in the grid', 'TenneT then takes over the peak'],
          answer: 'The cable is only rarely completely full',
          why: 'The busiest hours decide whether a cable is called full. If companies use less just then, room comes free in all the other hours that was already there but that nobody was allowed to use.',
        },
        {
          q: 'What is the biggest practical risk of flex contracts for a grid operator?',
          options: ['They require the customer to get a heavier grid connection', 'The customer doesn’t really curtail when needed', 'The national balance is upset by the curtailment', 'The cable may not be reinforced during the contract'],
          answer: 'The customer doesn’t really curtail when needed',
          why: 'Flex is only real if it is delivered and measured; otherwise the cable gets overloaded anyway. Reinforcement can simply go on meanwhile, and with redispatch a matching bid keeps the balance.',
        },
        {
          q: 'Match each contract to what it provides.',
          kind: 'match',
          pairs: [
            ['Time-dependent contract', 'Guaranteed capacity only outside certain hours, such as the evening peak'],
            ['Capacity-limiting contract (CBC)', 'The customer is paid to stay below a limit; it only knew limiting'],
            ['Capacity steering contract (CSC)', 'The customer limits or raises use on call; widens what the CBC could do'],
          ],
          why: 'Names and terms change, so check the current rules: the CSC widens the CBC, as it also allows raising use.',
        },
        {
          q: 'An area is full. The grid operator solves it with redispatch through the GOPACS platform. What belongs to that? Select all that apply.',
          kind: 'all',
          options: ['The congestion area is cut off from the national grid', 'One party inside the congestion area regulates down', 'One party outside the congestion area regulates up', 'The national balance stays in order'],
          answers: ['One party inside the congestion area regulates down', 'One party outside the congestion area regulates up', 'The national balance stays in order'],
          why: 'Redispatch couples a bid inside the area with a counter-bid outside it, so the bottleneck disappears and the national balance holds.',
        },
      ],
      practice: [
        {
          q: 'Put the steps of congestion management for a forecast peak in order.',
          kind: 'order',
          items: [
            'The grid operator forecasts the peak a day ahead',
            'It calls on the flexible customers',
            'The customers limit their use or feed-in',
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
          q: 'A large battery is built in a congestion area. Does it then help against the congestion by itself?',
          options: ['Yes, a battery in the area removes the peak', 'Yes, with a battery over 10 MW next to the substation', 'No, batteries do not help against congestion', 'No: on market prices it sometimes charges during the peak'],
          answer: 'No: on market prices it sometimes charges during the peak',
          why: 'National prices and local congestion are different signals; they don’t always line up.',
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
          q: 'A battery behind a bottleneck holds plenty of MWh, but its MW rating is modest. One evening, for a short spell, the cable goes over its limit by far more than that MW rating. What should the planner expect?',
          options: ['The overload is covered, since the spare MWh lets it push harder for a short while', 'The overload is covered, since such a short spell uses up little of its MWh', 'Part of the overload stays, since the battery gives out no faster than its MW', 'Part of the overload stays, since a battery reacts too slowly to a short spell'],
          answer: 'Part of the overload stays, since the battery gives out no faster than its MW',
          hint: 'Ask what each of the two battery numbers puts a limit on.',
          why: 'MW is how fast the battery can deliver and MWh is how much it holds. Plenty of stored energy does not raise the rate, so whatever goes beyond its MW stays on the cable.',
        },
        {
          q: 'A grid operator wants to cover a four-hour evening peak with a battery. What should he mainly look at when choosing?',
          options: ['That the battery has enough MWh, not only enough MW', 'That the battery is as small as possible, to save costs', 'That the battery has enough MW, because power decides everything', 'That the battery can trade on the day-ahead market'],
          answer: 'That the battery has enough MWh, not only enough MW',
          why: 'Power (MW) says how fast it can discharge, energy (MWh) how long. A peak of several hours calls for enough MWh, not only enough MW.',
        },
        {
          q: 'In which situation is a grid battery most likely to make local congestion in an area worse?',
          options: ['When it shares a connection with a solar farm', 'When the grid operator steers it through a contract', 'When it cuts a factory’s peaks behind the meter', 'When it trades freely on national prices'],
          answer: 'When it trades freely on national prices',
          why: 'Prices follow the national system, so it may charge just when the local grid is fullest.',
        },
        {
          q: 'The owner of a battery signs a contract: for 85% of the hours in the year he may certainly take and deliver power. What does he give up?',
          options: ['Delivering power, until the contract ends', 'The certainty in the remaining 15% of the hours', '15% of the power, throughout the year', 'The freedom to trade on the power market'],
          answer: 'The certainty in the remaining 15% of the hours',
          why: 'In that 15% the grid operator may limit him. In return he can be connected sooner. It is about hours, not about less power; in the other hours he is free to trade.',
        },
        {
          q: 'A grid operator uses a battery at a bottleneck. Where does it help the grid? Select all that apply.',
          kind: 'all',
          options: ['When it charges fully in the evening, at the moment of the local peak', 'Behind the meter, when it shaves a factory’s offtake peak', 'In an area full of sun, where it charges in the afternoon and discharges in the evening', 'When it follows the national price instead of the bottleneck', 'On a busy LV station, when a small battery postpones a transformer replacement by a few years'],
          answers: ['Behind the meter, when it shaves a factory’s offtake peak', 'In an area full of sun, where it charges in the afternoon and discharges in the evening', 'On a busy LV station, when a small battery postpones a transformer replacement by a few years'],
          why: 'A battery helps when it is run to relieve the local bottleneck: shaving a factory’s offtake peak, moving afternoon sun to the evening, or postponing a transformer replacement. Charging in the local peak or following only the national price works the wrong way.',
        },
        {
          q: 'Why can a grid operator not own and operate batteries itself to resolve congestion?',
          options: ['The directive bars it except for narrow exceptions; steering goes via contracts', 'Under the European directive battery ownership is reserved for public bodies', 'Batteries are too expensive for a grid operator ever to be profitable', 'A battery technically cannot relieve feed-in congestion, though it can relieve offtake'],
          answer: 'The directive bars it except for narrow exceptions; steering goes via contracts',
          why: 'Under the European directive (2019/944) grid operators may not own or operate batteries themselves except for narrow exceptions. So they steer through contracts and prices, and the question is who decides in the peak hour.',
        },
      ],
      practice: [
        {
          q: 'A neighbourhood substation is overloaded on winter evenings and someone proposes a community battery. Put in order how you assess it.',
          kind: 'order',
          items: [
            'Determine the overloaded power and the length of the peak window',
            'Check whether the battery’s power and energy fit',
            'See how many years of peak growth the battery stays sufficient for',
          ],
          why: 'First you know how large and how long the overload is, then you check whether the battery fits, and finally you see how long the solution lasts.',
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
          q: 'A €6 million reinforcement can be done three years later with flex contracts. What is the main gain from that deferral?',
          options: ['The reinforcement turns out not to be needed afterwards, not even later', 'The ACM pays the flex costs back to you afterwards, largely', 'You no longer need a safety net for when the flex does not come', 'The money is spent later, and that saves interest'],
          answer: 'The money is spent later, and that saves interest',
          why: 'Deferral moves the investment; money you spend later is worth less today.',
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
          q: 'A €10 million reinforcement is deferred by a year at a discount rate of 5%. What is the best way to estimate the gain of that year quickly?',
          options: ['As the full amount, because the money was not spent for a year', 'As a few percent of the investment: investment times discount rate', 'As the annual flex costs divided by the discount rate', 'As nothing, because the reinforcement has to come anyway'],
          answer: 'As a few percent of the investment: investment times discount rate',
          why: 'Spending a year later saves the interest on the amount: investment times discount rate, here about €500,000. It does not save the full amount, because the reinforcement still comes.',
        },
        {
          q: 'A grid operator pays a customer for flexibility to postpone a reinforcement. Which explanation goes with each concept?',
          kind: 'match',
          pairs: [
            ['Availability payment', 'An amount per kW per year to stand ready'],
            ['Activation payment', 'An amount per time or per MWh that the customer really shifts'],
            ['Break-even year', 'The year in which flex costs more per year than the deferral yields'],
          ],
          why: 'Flex costs a fixed payment to stand ready and a payment for actually shifting; the break-even year is the year in which those costs exceed the deferral.',
        },
        {
          q: 'A grid operator postpones a cable reinforcement and buys flex instead. When does deferring with flex stop paying off?',
          options: ['When the customer with flex has to pay a higher tariff', 'When flex costs more per year than the deferral yields', 'After five years, according to the System Code rules', 'When the cable is more than 80% loaded at peak'],
          answer: 'When flex costs more per year than the deferral yields',
          why: 'From that break-even year, building is cheaper than continuing to shift.',
        },
        {
          q: 'A grid operator buys flex for a bottleneck that keeps growing. Why does flex on a growing bottleneck get more expensive every year?',
          options: ['Each year there are more hours and MW above the limit', 'The ACM raises the regulated flex price a bit every single year', 'Batteries wear out and get more expensive to replace each year', 'Customers become less flexible and ask more money every year'],
          answer: 'Each year there are more hours and MW above the limit',
          why: 'The load duration curve moves up, so shifting is needed more often and in larger amounts.',
        },
        {
          q: 'A grid operator postpones a heavier cable. Instead, customers use less power at busy hours (flex). What do you have ready for when they fail to do that? Select all that apply.',
          kind: 'all',
          options: ['A new calculation in which the cable is needed later', 'A plan for who is cut off in an emergency', 'A route to lead power through other cables', 'A plan in which the heavier cable is scrapped', 'A mobile transformer to put in place'],
          answers: ['A plan for who is cut off in an emergency', 'A route to lead power through other cables', 'A mobile transformer to put in place'],
          why: 'If a customer does not take part in a cold week, you must be able to do something that day: switch over, place a mobile transformer or, in an emergency, cut off load. Another calculation or a scrapped cable takes no load off the grid that evening.',
        },
        {
          q: 'From 2027 to 2031 cost-based regulation applies to grid operators. What does it mean for flex contracts, compared with investments?',
          options: ['Flex contracts get a lower return than reinforcements of the cable', 'Investments in cables qualify for compensation, flex contracts do not', 'The grid operator gets efficient costs back, flex contracts included', 'Flex contracts must be paid from the grid operator’s profit'],
          answer: 'The grid operator gets efficient costs back, flex contracts included',
          why: 'Under cost-based regulation grid operators get efficient costs back, whether they are investments or flex contracts.',
        },
      ],
      practice: [
        {
          q: 'Paying customers to use less power (flex) is now cheaper than a heavier cable. In three years it will cost more, and a cable takes years of preparation. What is the best plan?',
          options: ['Start on the cable in three years, when flex gets too expensive, and then build fast', 'Keep extending the flex until the heavier cable is no longer needed', 'Scrap the cable, because flex is cheaper now, and arrange nothing else', 'Prepare now, so the cable is there in three years, with an emergency plan for the flex'],
          answer: 'Prepare now, so the cable is there in three years, with an emergency plan for the flex',
          why: 'If you wait until flex is too expensive, you keep paying that high price for years while the cable is being prepared. The emergency plan is for when customers fail to deliver once in those three years.',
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
