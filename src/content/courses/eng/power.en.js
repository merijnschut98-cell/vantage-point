// eng.power (EN): Motors, drives and fluid power: electricity and energy in the plant, electric motors, starting and drives, compressed air and hydraulics; 4 topics × 4 levels.
export default {
  lessons: [
    // Topic: Electricity and energy in the plant
    {
      id: 'eng.power.basics',
      gist: 'Power (kW) and energy (kWh = kW × time) are not the same; efficiencies in a chain multiply.',
      title: 'Power, energy and three-phase',
      pre: [
        {
          q: 'A pump draws 25 kW of electrical power, steadily, for 6 hours. How much energy has it used?',
          options: ['25 kWh', '4.2 kWh', '150 kW', '150 kWh'],
          answer: '150 kWh',
          why: 'kW is how fast the pump uses energy, kWh is how much it used in total. Each hour adds 25 kWh, so after 6 hours that is 6 × 25 = 150 kWh. 150 kW cannot be right: that is a speed, and it stayed at 25 the whole time.',
        },
      ],
      parts: [
        {
          id: 'kwh',
          title: 'Power and energy',
          teach: [
            'Power is the rate of using energy, in watts (W) or kilowatts (kW, 1,000 W). Energy is power × time, in kWh (kilowatt-hours). A motor drawing 15 kW for 8 hours uses 120 kWh.\n\nThe energy bill charges kWh; the grid connection and peak charges are about kW. Mixing the two up is the most common error in energy discussions.',
          ],
          why: [
            'Energy is power that keeps running for a while: the longer a machine draws, the more kWh add up. That is why a small machine that is always on can use more energy than a big one that runs briefly.',
          ],
          simpler: [
            'Think of a tap and a bathtub. How far the tap is open is the power: how much water comes out per minute. How much water is in the tub after a while is the energy. The bill is for the full tub, the connection is sized for the tap.',
          ],
          pictures: [{ id: 'eng.power.basics.kwh', alt: 'Table with power in kW and energy in kWh: what each measures and what you are charged for.' }],
          ask: ['r0'],
        },
        {
          id: 'chain',
          title: 'Efficiency in a chain',
          teach: [
            'Efficiency is useful output divided by input. A motor at 93% turns 93% of its electrical input into shaft power; the rest becomes heat. Losses multiply along a chain: motor 93%, gearbox 95%, pump 70% gives 0.93 × 0.95 × 0.70 = 62% from the plug to the water.\n\nSo the weakest link dominates: a badly chosen pump wastes more than a premium motor can ever save.',
          ],
          why: [
            'Each link lets part of what goes in escape as heat, and the next link only gets what is left. That is why the efficiencies multiply and the total ends up below that of the weakest link.',
          ],
          simpler: [
            'A row of people passes a bucket of water along. Everyone spills a little, and the next person only gets what is still in the bucket. What arrives at the end is less than the worst spiller would leave alone, because the losses pile up.',
          ],
          example: {
            kind: 'worked',
            text: 'A cooling-water pump must deliver 11 kW of hydraulic power (the power that actually goes into the water) whenever it runs, 6,000 hours a year. The pump is 70% efficient and the motor 92%.\n\nTogether that is 0.70 × 0.92, about 64%, so the pump takes 17.1 kW of electricity: 102,600 kWh a year, about €15,400 at €0.15 per kWh, likely more than the pump cost to buy.\n\nA pump at 80% instead of 70% takes about 15 kW: roughly 13,000 kWh and €2,000 a year less. Efficiency is a running cost, not a spec-sheet detail.',
          },
          pictures: [{ id: 'eng.power.basics.chain', alt: 'A chain of motor, gearbox and pump with their efficiencies, and the efficiency of the whole chain from the plug to the water.' }],
          ask: ['r2'],
        },
        {
          id: 'phases',
          title: 'Three-phase power',
          teach: [
            'Industry runs on three-phase alternating current: three wires, each with a voltage that swings back and forth 50 times a second (50 Hz), each a third of a cycle behind the other. In Europe that is 400 V between two phases and 230 V between a phase and neutral, the return wire.\n\nThe electrical power of a three-phase load is √3 × voltage × current × power factor (explained next). A motor drawing 30 A at 400 V with a power factor of 0.85 takes about 17.7 kW.',
          ],
          why: [
            'Three voltages, each a third of a cycle behind the last, together deliver steady power. The √3 comes from basing the power on the voltage between two phases, which is √3 times the voltage from a phase to neutral.',
          ],
          simpler: [
            'A rowing boat with several rowers who each pull at a different moment gets a push all the time and rarely stalls. In the same way each phase gives its push to the motor at its own moment, and together they deliver steady power.',
          ],
          ask: ['r1'],
        },
        {
          id: 'factor',
          title: 'The power factor',
          teach: [
            'The power factor (cos φ) says how much of the current does useful work; the rest only flows back and forth to build the motor’s magnetic field. A fully loaded motor reaches about 0.8 to 0.9; a lightly loaded one drops well below that, with lower efficiency too.\n\nLow power factor means more current for the same work, so thicker cables and bigger transformers. Some grid contracts charge extra for it, and capacitors that supply that field current locally are the usual fix; level 3 of this topic goes deeper.',
          ],
          why: [
            'A motor needs a magnetic field, and building it takes current that swings back and forth without doing work. That current still heats the cables, so they must be thicker for the same useful power.',
          ],
          simpler: [
            'A glass of beer with a thick head of foam: you pay for the whole glass, but you only drink the beer. The beer is the useful work, the foam is the current that only swings back and forth, and the glass is what the cable has to carry. More foam needs a bigger glass.',
          ],
          ask: ['r4'],
        },
        {
          id: 'plate',
          title: 'The nameplate',
          teach: [
            'A motor nameplate, the metal plate on the housing, gives the rated power, which is the mechanical output at the shaft, not the electrical input, plus voltage, current, speed, power factor and efficiency class.\n\nIn practice many motors run well below their rating, often at half or less. A clamp meter around one cable gives the real current in seconds. When someone quotes “kW”, ask: shaft output or electrical input, rated or measured?',
          ],
          why: [
            'The maker states what the motor can deliver at the shaft without overheating. What it draws from the grid is more, because part stays behind in the motor itself as heat.',
          ],
          simpler: [
            'A racing cyclist delivers only part of what the body burns to the pedals; the rest becomes heat. The number on a motor plate is what reaches the pedals, the power at the shaft, not the energy that goes in.',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “It’s a fifteen kW motor, but it’s only drawing nine. That’s nine kW, not fifteen, and it’s running at a lousy power factor.”',
      recall: [
        {
          q: 'A press draws a lot of power when it strikes, and little when it waits. How do you work out how much energy it used in one shift?',
          options: ['The highest power times the whole shift', 'The power at one moment times the whole shift', 'The power per period times its duration, added up', 'The power of the connection times the whole shift'],
          answer: 'The power per period times its duration, added up',
          hint: 'Think about what the power does during the shift.',
          why: 'Energy is power times time, so you count a changing load part by part. The highest power gives too much, and one reading may just fall on a strike. The connection says what the press may draw, not what it drew.',
        },
        {
          q: 'You put a clamp meter around the cable of a three-phase motor and read 50 A. The voltage is 400 V. You want to know how many kW the motor takes in. Which figure are you still missing?',
          options: ['How fast the motor turns and how many poles it has', 'How efficient the motor is and what frequency the grid has', 'What share of the current really does work: the power factor', 'How much power is stated on the nameplate of the motor'],
          answer: 'What share of the current really does work: the power factor',
          why: 'A motor also draws current to build its magnetic field, and that does no work. So without the power factor your estimate is too high. Because there are three phases you also multiply by √3, about 1.73. The nameplate says what the motor is rated to deliver, not what it takes in now.',
        },
        {
          q: 'A drive chain has a motor at 96%, a gearbox at 94% and a pump at 65% efficiency. How does the efficiency of the whole chain compare with that of the pump?',
          hint: 'Try it with 100 units going in. Follow them through the three parts one by one, then compare with the pump alone.',
          options: ['It is about equal, because the pump is the weakest link and sets the chain', 'It is higher, because the motor and the gearbox partly make up for the pump’s loss', 'It is lower, because the losses of the three parts multiply', 'It sits in the middle of the three, about the average'],
          answer: 'It is lower, because the losses of the three parts multiply',
          why: 'Efficiencies in a chain multiply, so the whole always lies below the weakest link: here about 59% against 65% for the pump.',
        },
        {
          q: 'A motor nameplate says 30 kW. What does that number mean?',
          options: ['The electrical power it draws from the grid', 'The rated mechanical output at the shaft', 'The peak power it needs at start-up', 'Its yearly energy use in kWh'],
          answer: 'The rated mechanical output at the shaft',
          why: 'A motor states what it can deliver at the shaft, at full load. It then takes a little more from the grid, because part of it becomes heat. If it runs at half load, it uses much less. So you cannot read from the plate what a motor is using now.',
        },
        {
          q: 'A motor draws current that does work, and current that just goes back and forth for its magnetic field. The power factor says how large the useful part is. What is true? Select all that apply.',
          kind: 'all',
          options: ['With a higher power factor the motor itself becomes more efficient', 'At a power factor of 1 all the current does useful work', 'A motor that has almost nothing to do has a low power factor', 'A low power factor makes the motor turn more slowly', 'With a low power factor more current runs through the cables'],
          answers: ['At a power factor of 1 all the current does useful work', 'A motor that has almost nothing to do has a low power factor', 'With a low power factor more current runs through the cables'],
          why: 'Part of the current goes back and forth for the magnetic field and does no work. With a light load that part is large, and the power factor is low. The motor itself does not get slower or worse, but the cables and the transformer do have to cope with all that current.',
        },
      ],
      practice: [
        {
          q: 'You look at an electric motor and its power use with a mechanic. Four terms come up. What does each one tell you?',
          kind: 'match',
          pairs: [
            ['kW', 'How fast you use energy'],
            ['kWh', 'How much energy you use in total'],
            ['Efficiency', 'Useful output divided by input'],
            ['Nameplate', 'Shows the rated shaft power of the motor'],
          ],
          why: 'kW is the speed, kWh the distance: a motor taking 10 kW for 3 hours uses 30 kWh. Beware of the nameplate: it states what the shaft delivers. From the grid the motor takes slightly more, because part becomes heat. How much more is told by the efficiency.',
        },
      ],
      situation: {
        scene: 'You’re at a plant. In an energy meeting someone says: “Our three compressors are 75 kW each, so that’s 225 kW times 8,760 hours: almost 2 million kWh a year.”',
        ask: 'What do you ask?',
        model: 'Is 75 kW the nameplate rating at the shaft, or measured electrical input? Do all three run all year, and at full load? Compressors load and unload; the real energy depends on the hours at each load. Can we put a meter on the compressor room for two weeks? That gives real kWh, and it shows the base load at weekends.',
        rubric: [
          'Separates nameplate kW from measured electrical input',
          'Questions the hours and the load assumption',
          'Proposes measuring kWh over a period',
        ],
      },
      sayIt: 'Explain to a controller in 60 seconds the difference between kW and kWh, and why both matter on the bill.',
      terms: [
        { term: 'kW', def: 'Kilowatt, 1,000 W: power, the rate of using energy.' },
        { term: 'kWh', def: 'Kilowatt-hour: energy, power × time; what the energy bill charges.' },
        { term: 'Efficiency', def: 'Useful output divided by input; losses along a chain multiply.' },
        { term: 'Three-phase', def: 'The industrial supply: three alternating voltages, in Europe 400 V between phases at 50 Hz.' },
        { term: 'Power factor', def: 'Cos φ: the share of the current that does useful work; low on lightly loaded motors.' },
        { term: 'Nameplate', def: 'Here you read, on the motor itself, for which power, voltage, current and speed it was made, and how efficient it is (IE class).' },
      ],
    },
    {
      id: 'eng.power.energy',
      gist: 'Start with the load profile (base load, peaks) and kWh per product; reduce demand first and buy new equipment only after that.',
      title: 'Energy in the plant: base load, peaks and kWh per product',
      pre: [
        {
          q: 'A plant measures 900 kW during production and 350 kW on a Sunday with no production at all. What does the 350 kW mainly show?',
          options: ['A fault in the main electricity meter', 'The power the plant has contracted', 'The monthly peak the grid operator charges for', 'What keeps running: partly needed, partly wasted'],
          answer: 'What keeps running: partly needed, partly wasted',
          why: 'This is called the base load. Part of it has to run, such as cooling, IT and security. The rest is often compressors, fans and machines that nobody switched off. The monthly peak is the highest quarter-hour, and here that falls during production.',
        },
      ],
      parts: [
        {
          id: 'profile',
          model: { id: 'eng.power.energy.profile', after: 0 },
          title: 'The load profile',
          teach: [
            'Start with the load profile: electricity use per 15 minutes over a few weeks, from the connection’s meter or the plant’s own meters. Three things stand out: the base load, the power drawn when nothing is produced; the peaks; and how use moves with output.\n\nThe base load is often surprisingly high, and part of it is avoidable: compressors feeding leaks, extraction fans, heaters and idling machines.',
          ],
          why: [
            'A meter that reads every quarter hour records how the load moves through the day and the week. What stays when nothing is being made is the base load; what sticks out above it are the peaks.',
          ],
          simpler: [
            'Walk around a house at midnight: the fridge hums, the router glows and the TV is on standby. That steady use is the base load. A meter that reads often enough shows it, and also when the oven or hairdryer adds a peak on top.',
          ],
          ask: ['r0'],
        },
        {
          id: 'peak',
          title: 'Peak power and kWh',
          teach: [
            'Energy (kWh) and peak power (kW) are paid differently. In the Netherlands, larger connections pay the grid operator, the company that runs the local cables, for the contracted transport capacity: the maximum kW agreed for the connection. They also pay for the monthly peak, the highest quarter-hour of each month.\n\nOne careless quarter-hour, every big machine starting at once on Monday morning, can set that charge for the whole month.',
          ],
          why: [
            'The grid operator builds cables and transformers for the highest power you can ask for, not the average. So you pay for the highest quarter hour and the agreed maximum, even if you draw far less otherwise.',
          ],
          simpler: [
            'A pizzeria needs enough ovens for the busiest Saturday night, even if Tuesday is quiet. Whoever switches on all the ovens at the busiest moment decides how many ovens must be there. So the owner charges for the peak, not for the average.',
          ],
          ask: ['r4'],
        },
        {
          id: 'congestion',
          title: 'Grid congestion',
          teach: [
            'Grid congestion means the local grid is full: the operator cannot transport more power at busy times. In many Dutch regions extra kW may simply not be available for years.\n\nStaggered start-ups, a battery, or switching big loads in turn can keep a plant within its contracted capacity. Grid operators now also offer some customers flexible contracts: capacity only at certain hours, at a lower tariff.',
          ],
          why: [
            'A cable and a transformer can only carry a fixed maximum current before they overheat. If an area already hits that limit at peak times, nothing more fits, however much energy is available in total.',
          ],
          simpler: [
            'On a busy railway line no more trains fit in rush hour, however much the operator wants to run. Outside rush hour there is room. In the same way the grid is not empty but full at busy hours, and whoever can move to quiet hours can still use it.',
          ],
          ask: ['r2'],
        },
        {
          id: 'intensity',
          title: 'kWh per product',
          teach: [
            'Measure energy intensity: energy per product, in kWh per tonne, per part or per m³. It turns energy from overhead into a process number that teams can steer.\n\nCompare shifts, products and lines; the spread between the best and worst runs usually shows the first savings. A sharp question: “Why did the night shift use 20% more per tonne?”',
          ],
          why: [
            'Total consumption rises and falls with output, so it says nothing about how efficiently people work. Dividing by what was made removes the volume difference and shows how much energy one product costs.',
          ],
          simpler: [
            'A bus that burns a lot of fuel is not necessarily wasteful or efficient: it may simply have driven far or full. Only when you divide the fuel by the number of passengers can you compare buses. In the same way you divide a line’s consumption by what was made.',
          ],
          ask: ['r1'],
        },
        {
          id: 'order',
          model: { id: 'eng.power.energy.order', after: 0 },
          title: 'The order of attack',
          teach: [
            'The usual order: switch off what isn’t needed (idling, weekends), fix leaks and losses (compressed air, steam), turn down what runs too high (pressure, temperature, speed), recover heat, and only then buy new equipment.\n\nElectrifying heat with heat pumps, which lift low-temperature heat to a useful temperature, or electric boilers is the big transition topic, and experts argue about the pace: it cuts CO₂ but adds kW the grid may not have. Shrinking the demand first makes the new unit, and the connection it needs, smaller.',
          ],
          why: [
            'Each measure shrinks what the next one needs. What you switch off or seal does not have to be bought, cooled or connected. If you start by buying, you size for a load that was partly waste.',
          ],
          simpler: [
            'Whoever moves to a smaller house clears out the attic first and throws away what nobody uses. Only then do you know how big the new house must be. The same goes for a plant: first switch off what is not needed and close the leaks, and only then see which new installation is still required.',
          ],
          example: {
            kind: 'worked',
            text: 'A plant draws 1,200 kW in production, two shifts five days a week: 80 hours. The other 88 hours of the week it still draws 400 kW with nothing produced. That is about 96,000 kWh in production hours against 35,200 kWh with no production: 27% of all energy is used while nothing is made.\n\nA walk-round at night finds compressors, extraction and two ovens on standby. If half of that 400 kW can be switched off, that saves about 880,000 kWh a year over 50 weeks, roughly €132,000 at €0.15 per kWh, before any investment.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “Before we talk about a heat pump, look at Sunday. Four hundred kW and nobody in the building.”',
      recall: [
        {
          q: 'A plant still runs on a sizeable base load at the weekend, when nothing is made. Where do you find the quickest clue to where it comes from?',
          options: ['In the contracted transport capacity of the connection', 'In the monthly peak of last month’s highest quarter-hour of use', 'On a walk-round outside production hours, to see what is on', 'In last month’s kWh per tonne'],
          answer: 'On a walk-round outside production hours, to see what is on',
          why: 'Base load is often avoidable: compressors feeding leaks, extraction and machines on standby. A walk-round outside production hours shows it within an hour.',
        },
        {
          q: 'A plant used clearly less electricity this month than last month, and a colleague calls it a saving. How do you respond?',
          options: ['Agree, if the working days were the same', 'You ask how much was made that month', 'You ask what power cost that month', 'You ask how high the peak power was'],
          answer: 'You ask how much was made that month',
          hint: 'Think about what a total depends on besides efficiency.',
          why: 'A total follows the volume: with fewer products, less energy is used even when each product costs as much as before. Divide by what was made and compare that figure. Even with the same number of working days, less may have been made. The price and the peak answer another question.',
        },
        {
          q: 'A Dutch plant wants to install a large electric boiler. In its region the power grid is full (grid congestion). What do you ask first?',
          options: ['Whether its steam is cheaper than from a gas boiler', 'Whether it fits within the agreed capacity', 'How many kWh it will use in a year', 'How much CO₂ it will save the plant'],
          answer: 'Whether it fits within the agreed capacity',
          why: 'The plant has agreed a maximum number of kW with the grid operator. If the grid is full, it will not get more for the time being, however cheap the steam is. If the boiler does not fit, ask whether it can run in hours when there is room.',
        },
        {
          q: 'A plant asks for a quote on a bigger, efficient compressor. What do you want to know first?',
          options: ['Whether the new compressor fits in the room', 'How much air you need once the leaks are sealed', 'Which supplier offers the best service contracts', 'How long the warranty on the new machine runs'],
          answer: 'How much air you need once the leaks are sealed',
          why: 'Part of the air leaks away or goes to machines that can be switched off. If you buy on today’s use, the compressor is too large as soon as that is solved. You may not even need a new one then. Warranty, space and service come after that.',
        },
        {
          q: 'Contracted transport capacity is the power a plant agrees with the grid operator in advance. Which statements about its peak power (kW) and its energy use (kWh) are right? Select all that apply.',
          kind: 'all',
          options: ['The peak charge is about the highest quarter-hour of the month, not about the yearly average', 'Solar panels on the roof lower the contracted transport capacity by themselves', 'One careless quarter-hour with many machines at once can set the charge for the whole month', 'The grid operator bills kWh, and the power in kW plays no part in it', 'The contracted transport capacity adjusts itself to the month’s use'],
          answers: ['The peak charge is about the highest quarter-hour of the month, not about the yearly average', 'One careless quarter-hour with many machines at once can set the charge for the whole month'],
          why: 'Compare it with water: you pay for the litres (kWh) and separately for how far the tap was open at the busiest moment (kW). If everything starts at seven o’clock, that one quarter of an hour counts all month. So starting machines one by one helps, even with the same kWh. The contract itself does not change along.',
        },
      ],
      practice: [
        {
          q: 'A plant wants to use less energy and asks you to investigate. In what order do you go about it?',
          kind: 'order',
          items: ['Collect the use per quarter hour over a few weeks', 'Name the base load and the peaks in that data', 'Walk round at night and switch off what that base load does not need', 'Check whether any investment is still needed after that'],
          why: 'Without readings you do not know where to look. The base load shows how much keeps running when nothing happens; a round at night tells you which equipment that is. Switching off costs almost nothing. If you buy a new installation earlier, it is too large for what remains.',
        },
      ],
      situation: {
        scene: 'You’re at a food client. They want to replace their gas boiler with a 2 MW heat pump to cut CO₂. The grid operator says no extra transport capacity is available until 2030.',
        ask: 'What do you ask?',
        model: 'What is our current contracted capacity and how close is our real peak to it: is there room if we shave peaks or shift loads? How much heat do we really need after fixing losses and recovering heat from the chillers (cooling machines) and compressors? Could a smaller heat pump plus heat storage run when the grid has room, with the gas boiler as backup? And has the grid operator offered a flexible or time-bound contract?',
        rubric: [
          'Asks for contracted capacity versus the real peak profile',
          'Reduces the heat demand first: losses and heat recovery',
          'Explores flexible options: smaller unit, storage, flexible grid contract',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why a load profile is the first step in any energy project.',
      terms: [
        { term: 'Load profile', def: 'Power use over time, usually per 15 minutes, showing base load and peaks.' },
        { term: 'Base load', def: 'Power drawn when nothing is produced.' },
        { term: 'Contracted transport capacity', def: 'The maximum kW the grid operator has agreed to transport for a connection.' },
        { term: 'Monthly peak', def: 'The highest quarter-hour of power in a month; larger Dutch connections pay for it.' },
        { term: 'Grid congestion', def: 'The local grid is full: no extra transport capacity at busy times, sometimes for years.' },
        { term: 'Energy intensity', def: 'Energy per unit of product, such as kWh per tonne.' },
      ],
    },
    {
      id: 'eng.power.reactive',
      gist: 'Cables and transformers carry kVA, not kW; a low power factor costs capacity, and a capacitor bank near VFDs must be detuned.',
      title: 'Power factor and reactive power',
      pre: [
        {
          q: 'Only 80% of a motor’s current does work: its power factor is 0.8. Another motor delivers just as much, with a power factor of 1.0. How much current flows in the cables of the first, compared with the second?',
          options: ['The same current', '20% less current', '25% more current', '80% more current'],
          answer: '25% more current',
          why: 'Of every 10 amps only 8 do work. To deliver just as much anyway, it takes 1 / 0.8 = 1.25 times the current. That extra 25% brings nothing, but it does make cables and transformer warmer.',
        },
      ],
      parts: [
        {
          id: 'triangle',
          model: { id: 'eng.power.reactive.triangle', after: 0 },
          title: 'Three kinds of power',
          teach: [
            'Three kinds of power sit behind one meter. Active power, in kW, does the work. Reactive power, in kvar (kilovolt-ampere reactive), only flows back and forth to build the magnetic fields of motors and transformers. Apparent power, in kVA, is what cables and transformers must carry.\n\nThey form a right-angled triangle: kVA² = kW² + kvar². The power factor is kW / kVA. At 0.8, 100 kW needs 125 kVA, of which 75 kvar is reactive.',
          ],
          why: [
            'Reactive and working current are a quarter cycle out of step, so they do not simply add but form a right-angled triangle. The cable feels the longest side, the kVA, though only one side does work.',
          ],
          simpler: [
            'Someone pulls a sledge up at an angle on a rope. Only the part of the force along the ground moves the sledge, but the rope has to carry the whole slanted force. The real power does the work, and the cable carries the apparent power.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'causes',
          title: 'Where a low factor comes from',
          teach: [
            'Low power factor comes from lightly loaded induction motors, transformers running almost empty, welding sets and older lighting. A standard VFD draws little reactive current at 50 Hz, but its pulsed current lowers the total power factor through harmonics, distorted waves (the next level of the drives topic).\n\nWhat you see: a plant where the kVA on the main meter is well above the kW, and a transformer that runs warm while the kW look modest.',
          ],
          why: [
            'A lightly loaded motor still needs its full magnetic field, so the reactive current stays about the same while the useful part shrinks. The share of reactive current is therefore larger for lightly loaded motors and nearly empty transformers.',
          ],
          simpler: [
            'A cinema keeps the lights and the projector on however many visitors there are. In a full hall that fixed part vanishes against the ticket sales; with almost nobody it suddenly is most of the consumption. Magnetising a lightly loaded motor works the same way.',
          ],
          ask: ['r4'],
        },
        {
          id: 'code',
          title: 'Grid code and capacity',
          teach: [
            'In the Netherlands the grid code (in the Electricity System Code 2026, a translated name, article 2.19) expects a connection to keep its power factor between 0.85 inductive and 1.0, unless the connection agreement says otherwise. Outside that band, grid operators bill the extra reactive energy per kvarh: Stedin’s 2025 tariff sheet, for example, listed €0.017 per kvarh.\n\nCheck your own operator’s sheet. Often the bigger cost is hidden: kVA eats transformer and cable capacity, and in a congested area that headroom is scarce.',
          ],
          why: [
            'The grid delivers kW, and reactive current takes cable capacity and heating room without delivering anything. So the grid operator limits the reactive current a connection draws, and charges for the excess.',
          ],
          simpler: [
            'A warehouse with shelves full of empty boxes: nothing useful fits in any more, although the boxes weigh nothing. Reactive current is such an empty box: it takes up room on the cable and transformer without any work coming with it. That is why the operator watches it.',
          ],
          ask: ['r1'],
        },
        {
          id: 'bank',
          title: 'The capacitor bank',
          teach: [
            'The usual fix is a capacitor bank: capacitors that supply the reactive current locally, so the grid does not have to. An automatic bank switches steps in and out as the load changes; a fixed capacitor at one large motor is the simple option.\n\nSize it from the tangent of the angle (tan φ): kvar needed = kW × (tan φ now − tan φ target). Don’t overcompensate: a capacitive power factor falls outside that band, raises the voltage and can be billed too.',
          ],
          why: [
            'A capacitor supplies the reactive current a motor would otherwise take from the grid: the two work against each other. With the bank at the load, that current no longer has to pass through the cables.',
          ],
          simpler: [
            'People who throw a ball to each other across a whole hall need nothing flying through the hall if they stand side by side. The motor and the capacitor throw the reactive current to each other, and putting them together keeps that current out of the cables.',
          ],
          ask: ['r2'],
        },
        {
          id: 'detune',
          title: 'Capacitors and drives',
          teach: [
            'Capacitors and drives clash. The capacitors and the transformer form a resonant circuit, and if its frequency sits near the 5th harmonic (250 Hz) of many drives, currents build up: fuses blow and capacitors bulge.\n\nA detuned capacitor bank has a reactor, a coil, in series with each step, tuning it below 250 Hz, often to about 189 Hz. A sharp question before anyone buys: which harmonics are on our supply, and is the bank detuned?',
          ],
          why: [
            'A capacitor and the transformer form a swing with its own frequency: the current swells if something pushes exactly at that frequency. A reactor in series lowers that frequency below the harmonics of the drives.',
          ],
          simpler: [
            'A wine glass has a note at which it vibrates. If someone sings exactly that note, it shakes harder and harder until it breaks. The bank and the transformer have such a note, and the drives sing along with their harmonic. The reactor shifts the bank’s note.',
          ],
          example: {
            kind: 'faded',
            text: 'A plastics plant draws 600 kW on average at a power factor of 0.78; its 1,000 kVA transformer runs warm and a new line is planned. The grid operator bills reactive energy. The target is 0.95. The transformer now carries about 769 kVA; at 0.95 that would be about 632 kVA, so about 138 kVA of headroom for the new line. That takes a bank of about 280 kvar. Half the load is VFDs.',
            ask: 'What kind of bank do you specify, and what do you do first?',
            reveal: 'A detuned bank of about 300 kvar in automatic steps: with half the load on drives a plain bank is too risky, because it can resonate with the harmonics.\n\nFirst comes a week of power-quality measurements, to see which harmonics are on the supply. The gain is not only the saving on reactive charges but mainly the 138 kVA of transformer headroom for the new line.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What electricians say: “Don’t just bolt a cap bank on. With all those drives it’ll resonate on the fifth. Detuned, and measure first.”',
      recall: [
        {
          q: 'A transformer can handle 1,000 kVA. The meter shows only 640 kW, and yet it gets very warm. The kW meter counts just the current that does work. What explains the heat best?',
          options: ['A lot of current also flows that does no work, and that counts too', 'The kW meter lags behind, so the real power is higher', 'The transformer turns current without work into extra kW', 'A transformer is meant to get very warm above 60% of its rating'],
          answer: 'A lot of current also flows that does no work, and that counts too',
          why: 'Motors also need current for their magnetic field: reactive current. It delivers no kW, but it does flow through the transformer and heats it. All the current together counts in kVA, and that is where its limit lies. If there is a lot of kVA against few kW, the power factor is low.',
        },
        {
          q: 'In a plant a good part of the current does no work: the power factor is low. It costs little on the bill. Why can it still matter when the grid in the area is full?',
          options: ['That current does take up room in the cables and transformer', 'That current makes a kWh dearer at the energy supplier', 'That current makes the motors in the plant turn more slowly', 'That current stops the meter from recording the monthly peak'],
          answer: 'That current does take up room in the cables and transformer',
          why: 'A cable gets warm from all current, including current that does no work. So that takes up room you need for a new machine. If the grid is full, you get no extra power. Capacitors can supply that current on the spot, and then room is freed up.',
        },
        {
          q: 'Motors also draw current that does no work. Capacitors can supply it on the spot, so that it need not come through the grid cables. What must you know to decide how large the capacitors should be?',
          options: ['The speed of the motors and their number of poles', 'The number of motors and the age of the transformer', 'The voltage of the grid and the length of the cables', 'The power in kW, and the power factor now and later'],
          answer: 'The power in kW, and the power factor now and later',
          why: 'The more kW is running and the further the power factor has to rise, the more capacitors you need. The supplier works that out in kvar. Do not ask for a factor of exactly 1: if motors then switch off, the capacitors supply too much and the voltage can rise.',
        },
        {
          q: 'In a plant with many variable speed drives, the fuses of the capacitors keep blowing. Those drives draw their current in jolts. That sends extra, faster current vibrations through the network (harmonics). What is the most likely cause?',
          options: ['The capacitors are too small for the consumption of the plant', 'The motors on the drives draw too much current when starting', 'The capacitors supply too much and send current back to the grid', 'The capacitors amplify the vibrations, so that too much current flows'],
          answer: 'The capacitors amplify the vibrations, so that too much current flows',
          why: 'It works like a swing: push in the right rhythm and it goes higher and higher. Capacitors and transformer together also have such a rhythm (resonance). Coils in front of the capacitors shift that rhythm. Bigger fuses solve nothing and are dangerous. Motors on a drive actually start gently.',
        },
        {
          q: 'The power factor says what share of the current really does work. What makes it low in a plant? Select all that apply.',
          kind: 'all',
          options: ['A thicker cable to the main distribution board', 'Lightly loaded induction motors', 'Transformers running almost empty', 'A high efficiency of the motors', 'Welding sets', 'Older lighting'],
          answers: ['Lightly loaded induction motors', 'Transformers running almost empty', 'Welding sets', 'Older lighting'],
          why: 'Motors, transformers and welding sets need current for their magnetic field, and that does no work. If they do little, like a motor with a light load, that is the largest part. A thicker cable changes nothing about it, and a high efficiency is about something else: loss as heat.',
        },
      ],
      practice: [
        {
          q: 'Three people in a plant each want to know something different about the power. Which unit on the meter do they look at?',
          kind: 'match',
          pairs: [['A production manager: how much power do our machines really use?', 'kW'], ['An electrician: how much power moves back and forth between the grid and the motors without doing any work?', 'kvar'], ['A designer: how heavy must the cable and the transformer be?', 'kVA']],
          why: 'Think of a glass of beer: the beer is kW, the foam kvar and the whole glass kVA. You pay mainly for the beer, but the glass must be large enough for both. The more beer in the glass, the higher the power factor. (You cannot simply add them up: it is a triangle.)',
        },
      ],
      situation: {
        scene: 'At a food plant the purchasing manager shows you an energy bill with a “reactive energy” line of €1,400 a month. A supplier has offered a 400 kvar capacitor bank, and he wants to sign this week.',
        ask: 'What do you ask before he signs?',
        model: 'What does the meter data say: kW, kvar and power factor per quarter-hour, not one monthly figure? Which loads cause it, and how many drives are on site? With drives, the bank must be detuned, and a week of power quality measurements tells us the size and the harmonics. Is 400 kvar sized to reach about 0.95 without going capacitive? And does it free transformer capacity we need anyway?',
        rubric: [
          'Asks for interval data on kW, kvar and power factor rather than one bill',
          'Raises harmonics from drives and the need for a detuned bank',
          'Checks the sizing against a target power factor and the transformer headroom',
        ],
      },
      sayIt: 'Explain to a plant controller in 60 seconds what reactive power is, why the grid operator bills it, and what a capacitor bank does.',
      terms: [
        { term: 'Active power', def: 'The part of the power that does work, in kW.' },
        { term: 'Reactive power', def: 'Power that flows back and forth to build magnetic fields, in kvar; it does no work but loads the cables.' },
        { term: 'Apparent power', def: 'What cables and transformers carry, in kVA: kVA² = kW² + kvar².' },
        { term: 'Capacitor bank', def: 'Capacitors that supply reactive current locally, often in automatic steps, to raise the power factor.' },
        { term: 'Detuned capacitor bank', def: 'A capacitor bank with a reactor in series with each step, tuned below the 5th harmonic so it cannot resonate with drives.' },
      ],
    },
    {
      id: 'eng.power.baseline',
      gist: 'The saving is what the baseline (fixed part plus production) predicts minus actual use; kWh per ton misleads when there is a base load.',
      title: 'Energy baselines and proving savings',
      pre: [
        {
          q: 'After a compressor project, a plant’s energy use fell 10% this year. Its output fell 12% in the same year. What can you say about the project’s saving?',
          options: ['Nothing yet: correct for the lower output', 'The project saved 10% of the plant’s energy', 'The project saved 22% of the plant’s energy', 'The project raised energy use by about 2%'],
          answer: 'Nothing yet: correct for the lower output',
          why: 'Energy moves with output; without a baseline that corrects for volume, the 10% says nothing about the project.',
        },
      ],
      parts: [
        {
          id: 'iso',
          title: 'ISO 50001',
          teach: [
            'ISO 50001 is the standard for an energy management system: the same plan-do-check-act loop as ISO 9001, applied to energy. It starts with an energy review that finds the significant energy uses, the few users that dominate, such as compressors, ovens and chillers (cooling machines).\n\nFor each it sets indicators, a baseline, targets and action plans. The certificate on the wall says the loop exists; it does not prove that energy went down.',
          ],
          why: [
            'A standard gives energy a fixed routine: measure, set targets, act and check, again and again. By naming the biggest users first, you put effort where most of the kWh are rather than a little everywhere.',
          ],
          simpler: [
            'Whoever wants to get their own money under control first writes down where it goes. Usually a few big items, like rent and the car, decide almost everything. You set a target for those and check every month whether it works. An energy system does that with kWh.',
          ],
          ask: ['r4'],
        },
        {
          id: 'model',
          title: 'A model, not kWh per tonne',
          teach: [
            'The kWh per tonne from the energy lesson misleads when a plant has a base load. In a slow month the base load is spread over fewer tonnes, so kWh per tonne rises although nobody worked worse.\n\nAn EnPI (energy performance indicator) built as a model does better: energy = fixed part + slope × output (the straight line from Pumps, flow and heat), fitted by regression on, say, 12 months. ISO 50006 gives guidance. Add outdoor temperature as degree days where heating or cooling matters.',
          ],
          why: [
            'Part of the use continues when nothing is made, and part grows with every tonne added. A straight line with a fixed part and a slope follows that better than one average per tonne.',
          ],
          simpler: [
            'A taxi ride costs a fixed starting fee plus an amount per kilometre. If you divide the bill by the kilometres, a short ride looks expensive although the taxi did nothing wrong. A plant works the same way: a fixed part plus a part that grows with the work.',
          ],
          ask: ['r1'],
        },
        {
          id: 'baseline',
          model: { id: 'eng.power.baseline.baseline', after: 0 },
          title: 'The energy baseline',
          teach: [
            'The energy baseline is that model for a reference period. For each later month it predicts the energy the plant would have used under that month’s conditions. The saving is the predicted energy minus the actual: avoided energy.\n\nIt only works if the model fits. Practitioners check how well it explains the reference data, and many want an R² (the share of the variation the model explains) of roughly 0.75 or more before trusting it.',
          ],
          why: [
            'The model learns how the plant behaved at a given output and weather. What it predicts for a later month is what would have been used without the change; the difference with the meter is the saving.',
          ],
          simpler: [
            'Someone thinks new running shoes are faster. You do not compare with a time from long ago, but with what that person would have run in the old shoes in this weather and this wind. That difference is the gain of the new shoes.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'mv',
          title: 'Measurement and verification',
          teach: [
            'Measurement and verification (M&V) is the method for proving a saving. The IPMVP protocol gives four options: A measures the key parameter and estimates the rest; B measures everything at the project, with its own submeter; C uses the whole-site meter; D uses a calibrated simulation.\n\nOption C only works when the saving stands out from the meter’s normal noise, often quoted as above about 10% of site use. When the plant changes, add a line, the baseline gets a documented adjustment.',
          ],
          why: [
            'A saving is the difference between two large numbers, and measurement noise sits on both. A small difference vanishes in that noise, so you measure closer to the project; the main meter is enough only for a clear saving.',
          ],
          simpler: [
            'To find out what a passenger weighs, you cannot weigh a whole ferry with and without that person: the waves and the cargo swing more than the weight. A scale just for that person gives the answer. That is how you measure a small project with its own submeter.',
          ],
          ask: ['r2'],
        },
        {
          id: 'traps',
          title: 'Traps in claimed savings',
          teach: [
            'Expert traps: two projects claiming the same kWh, a saving taken from the supplier’s brochure instead of a meter, and savings eaten by more use later.\n\nThe Dutch energy-saving obligation, explained in Pumps, flow and heat, asks for the same rigour: measures that pay back within five years, reported every four years. A move to seven years from 2027 has been proposed, so check RVO (the Netherlands Enterprise Agency). A sharp question: “Against which baseline, corrected for what, measured by which meter?”',
          ],
          why: [
            'A saving counts only once and only if a meter can show it. A brochure measures in a lab, a second project can claim the same kWh, and lower use can vanish when more starts running later.',
          ],
          simpler: [
            'An advert for lawn feed promises greener grass. Whether that is true, you only see by comparing a patch of lawn with it and a patch without, while weather and watering stay the same. So ask of every saving how and against what it was measured.',
          ],
          example: {
            kind: 'faded',
            text: 'A dairy fitted a heat recovery system. Its baseline, fitted on the year before, predicts about 276,000 kWh for a month of 1,400 tonnes. The plant used 255,000 kWh: a saving of 21,000 kWh, about 7.6%. Energy per tonne was about 184 kWh in the reference year and is now about 182 kWh, less than 1% better.',
            ask: 'What does this say about the project, and which figure do you use to prove it?',
            reveal: 'The baseline shows a real saving of about 7.6%. Energy per tonne hides most of it, because the base load is spread over fewer tonnes.\n\nSo use the saving according to the baseline, predicted minus actual, and show that the model explains the reference data well.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What energy managers say: “kWh per tonne went up, so the board thinks we failed. Run it against the baseline and we saved eight percent.”',
      recall: [
        {
          q: 'A plant got more efficient cooling. In May it used 640 MWh, more than the 600 in April. The baseline estimates the use without the new cooling. For May, with that month’s output and weather, that was 700 MWh. What did the cooling save in May?',
          options: [
            '60 MWh: 700 was expected and 640 was used',
            'Nothing: the use went up by 40 MWh',
            '100 MWh: the prediction was that much above April',
            'Unknown: for that you need May of last year',
          ],
          answer: '60 MWh: 700 was expected and 640 was used',
          why: 'The saving is the prediction minus the real use: 700 minus 640. More was made in May than in April, so without the new cooling the use would have been higher still. That is why April says little, and May of last year too: output was different again then. Do ask whether nothing else changed in May.',
        },
        {
          q: 'In a month with low output the energy use per tonne rose. The settings, the number of starts and the weather were the same as the month before. What is the most likely reason?',
          options: ['The line started up more often, and that costs energy', 'The plant used more heating, because it was colder', 'The fixed energy use was spread over fewer tonnes', 'The machines were set wrongly for a low output'],
          answer: 'The fixed energy use was spread over fewer tonnes',
          why: 'A plant also uses energy when little comes out: lighting, ventilation, compressors. That fixed part, the base load, stays while the tonnes drop. So per tonne it rises by itself. More starts or colder weather can explain it too, but those were the same here.',
        },
        {
          q: 'You want to prove what a new compressor saves. It has a meter of its own that measures all its electricity before and after the project. A protocol for such proof (IPMVP) has four ways. Which one do you use here?',
          options: ['Option A: measure one thing at the project and estimate the rest', 'Option B: measure everything that counts at the project itself', 'Option C: follow the use of the whole plant on the main meter', 'Option D: imitate the energy use with a computer model'],
          answer: 'Option B: measure everything that counts at the project itself',
          why: 'The meter hangs on the project and you need not estimate anything. On the main meter a busy month or a new line can hide your saving. A meter of its own does cost money. If the saving is small and something runs very evenly, one measurement with an estimate can be enough.',
        },
        {
          q: 'A supplier promises 12% energy savings from a new control system in his brochure. You want to know whether that figure says anything about your plant. What is the best first question?',
          options: ['How many plants in our sector already have this system?', 'What was the 12% compared with, and at what output?', 'What do you pay back if the 12% is not reached?', 'How soon does the system pay back at 12% savings?'],
          answer: 'What was the 12% compared with, and at what output?',
          why: 'Twelve percent less than what? If the plant in the brochure also made less at the time, its use fell by itself. Only when you know the starting point (the baseline) can you apply the 12% to yours. A guarantee is a good question for the contract, but that needs a clear starting point too.',
        },
        {
          q: 'ISO 50001 is a standard for companies that want to work on their energy use in a planned way. What belongs to it? Select all that apply.',
          kind: 'all',
          options: ['A study that finds the biggest energy users', 'A guarantee that energy use falls once the certificate is on the wall', 'For the big users a measure, a starting point and a target', 'Action plans, and checking again and again whether they helped'],
          answers: ['A study that finds the biggest energy users', 'For the big users a measure, a starting point and a target', 'Action plans, and checking again and again whether they helped'],
          why: 'ISO 50001 is a way of working: find the large users, agree for each how you measure and what the target is, do something and see whether it helped. Then you start again. The certificate says that you work this way. Whether use really falls, you only see in the measurements.',
        },
      ],
      practice: [
        {
          q: 'A plant has carried out a savings project. In what order do you prove what it saved in a month?',
          kind: 'order',
          items: ['Use a period before the project to record how energy use and output relate: the baseline', 'Measure energy use and output in the month after the project', 'Let the baseline predict from that output what would have been used without the project', 'Subtract the measured use from that prediction'],
          why: 'The baseline must date from before the project, or the saving is already in it. The prediction needs the production of the new month, so you measure that first. That way you compare fairly: not with last month, but with what this month would have cost without the project.',
        },
      ],
      situation: {
        scene: 'At a packaging plant the energy team reports a 15% saving from a lighting and compressor programme. Output rose 5% and the winter was mild. The plant manager wants to use the number in the yearly report.',
        ask: 'What do you ask before the number goes into the report?',
        model: 'How was the 15% worked out: from the site meter, or from the projects’ design figures? Is there a baseline that corrects for output and for degree days, and how well does it fit the reference year? A mild winter lowers heating use whatever we did. Are any savings counted twice between lighting and compressors? Let’s state the saving against the baseline, with its method, so it survives an audit.',
        rubric: [
          'Asks whether the saving is measured or taken from design figures',
          'Corrects for output and weather with a baseline that fits',
          'Checks double counting and asks for the method to be stated',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why kWh per tonne can mislead and how an energy baseline proves a saving.',
      terms: [
        { term: 'ISO 50001', def: 'The standard for an energy management system: energy review, indicators, baseline, targets and a plan-do-check-act loop.' },
        { term: 'Significant energy use', def: 'One of the few users that account for most of a site’s energy, such as compressors or ovens.' },
        { term: 'EnPI', def: 'Energy performance indicator: a ratio or model that tracks energy performance, ideally corrected for output and weather.' },
        { term: 'Energy baseline', def: 'A model of energy use in a reference period, used to predict what the plant would have used later; the gap is the saving.' },
        { term: 'Measurement and verification', def: 'The method for proving an energy saving with measurements; IPMVP gives four options A to D. Short: M&V.' },
      ],
    },
    // Topic: Electric motors
    {
      id: 'eng.power.motors',
      gist: 'An induction motor runs slightly slower than synchronous speed, 120 × frequency / poles; the difference is called slip, usually 1 to 5%.',
      film: 'eng.power.motors',
      title: 'Induction motors',
      pre: [
        {
          q: 'In an electric motor a magnetic field goes round and pulls the shaft along. The field goes round 1,500 times a minute, the shaft just 1,460 times. Why is that?',
          options: ['The shaft must lag, or the field does not pull it along', 'The motor is worn and needs to be checked some time', 'The grid delivers slightly too little voltage to the motor', 'The shaft was in fact made too heavy for this motor'],
          answer: 'The shaft must lag, or the field does not pull it along',
          why: 'If they turned equally fast, no current would flow in the rotating part and nothing would pull it along. That difference is called slip and belongs to such a motor. With a lighter load it gets smaller.',
        },
      ],
      parts: [
        {
          id: 'field',
          title: 'Rotating field and synchronous speed',
          teach: [
            'The three-phase induction motor (also called asynchronous or squirrel-cage motor) drives most pumps, fans, conveyors and compressors: robust, cheap, little maintenance. The stator, the fixed outer part with copper windings, makes a rotating magnetic field.\n\nThe rotor, the turning part inside on the shaft, is dragged along by that field. Its speed is set by the grid frequency and the number of poles: the magnetic poles the windings form, 2, 4, 6 or more.',
            'Synchronous speed, the speed of the rotating field, = 120 × frequency / number of poles. At 50 Hz: 2 poles give 3,000 rpm, 4 poles 1,500, 8 poles 750.',
          ],
          why: [
            'Three coils in the stator peak in turn, so the magnetic field goes round. The rotor wants to follow that field, so the field drags it along, and it cannot turn exactly in step.',
            'With every cycle of the grid the field moves a fixed step over the poles. With more poles a full turn takes more steps, so the field turns slower; hence the division by the number of poles.',
          ],
          simpler: [
            'Turn a strong magnet under a wooden table and a metal bolt on top turns with it. The magnet is the rotating field of the stator, the bolt is the rotor being dragged along. In a motor the rotating field does not come from a magnet, but from the windings.',
            'Someone walks in a circle over tiles and keeps taking steps at the same pace. If the circle has many tiles, one round takes long. More poles are more tiles, so the field takes longer to come round.',
          ],
          film: true,
          ask: ['r0'],
        },
        {
          id: 'slip',
          title: 'Slip',
          teach: [
            'The rotor always runs a little slower than the synchronous speed: that difference is the slip, typically 1 to 5%. Without slip the field would not cut through the rotor, and no current and no torque would be made. A 4-pole motor turns at about 1,450 to 1,480 rpm; more load means a little more slip.',
          ],
          why: [
            'Only a rotor that moves relative to the field sees a changing field and so gets current. If it turned exactly in step, the torque would vanish; more load needs more current and so more difference.',
          ],
          simpler: [
            'A paddle in a river is only pushed if the water moves faster than the paddle. If the paddle drifts along at exactly the water’s speed, it feels no push. If it has to drag a heavier load, it lags further behind and the water pushes harder.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'torque',
          model: { id: 'eng.power.motors.torque', after: 0 },
          title: 'Torque and power',
          teach: [
            'Torque and power are linked by speed: power (kW) = torque (Nm) × speed (rpm) / 9,550. A 15 kW motor at 1,460 rpm delivers about 98 Nm. A gearbox lowers the speed and raises the torque by the same ratio, minus its losses.\n\nA motor that runs clearly slower than its nameplate speed is carrying more than its rated load.',
          ],
          why: [
            'Power is force times speed, and for a rotating shaft that is torque times speed. A gearbox swaps one for the other: if the output shaft turns slower, it can push harder, because no power can be added. How much torque a motor gives depends on its speed: the starting torque from standstill, a highest value on the way up and nothing at synchronous speed.',
          ],
          simpler: [
            'With a crowbar you lift a heavy crate with little force, but your hand moves a long way while the crate rises only a little. In the same way the gearbox swaps speed for force: the shaft turns slower and pushes harder.',
          ],
          ask: ['r2'],
        },
        {
          id: 'ie',
          title: 'Efficiency classes',
          teach: [
            'Efficiency classes run from IE1 to IE5 (IEC 60034-30-1); the IE class is on the nameplate. EU Regulation 2019/1781 requires at least IE3 for most new motors from 0.75 to 1,000 kW (since July 2021), and IE4 for most 75 to 200 kW motors (since July 2023).\n\nA higher class pays most on motors that run many hours: 1% of 75 kW over 6,000 hours is 4,500 kWh a year. The next level shows when.',
          ],
          why: [
            'A motor with a higher efficiency loses less in its windings, its core steel and its fan. That comes from more copper, better steel and less friction, and every loss that disappears is heat that is no longer paid for.',
          ],
          simpler: [
            'An old bulb mostly makes heat and little light, while an LED lamp loses far less as heat for the same light. A motor of a higher class is the LED lamp: less heat in copper and steel. It counts most when it burns for many hours.',
          ],
          example: {
            kind: 'worked',
            text: 'A fan motor: 4 poles, 50 Hz, 30 kW, nameplate 1,470 rpm. That gives a slip of 2% and a rated torque of about 195 Nm.\n\nIt is an old IE1 motor at about 90% efficiency, running 6,000 hours a year at 25 kW shaft output and taking about 27.8 kW for it. A new IE3 motor at about 93.6% takes about 26.7 kW.\n\nThe saving is about 1.1 kW: about 6,400 kWh and €960 a year at €0.15. Worth doing when the old motor fails; rarely worth replacing a healthy one for that alone.',
          },
          ask: ['r4'],
        },
        {
          id: 'wear',
          title: 'How motors fail',
          teach: [
            'Most motor failures are bearings and winding insulation. The insulation class gives the highest temperature the winding insulation is made for: class F, the most common, is 155 °C. Heat kills insulation: as a rule of thumb, every 10 °C above its rating roughly halves winding life.\n\nYou hear bearing trouble as a rumble or whine and feel heat on the housing. Experts argue whether rewinding a burnt-out motor pays, or a new IE3 is cheaper over its life. Ask about temperature, vibration and starts per hour.',
          ],
          why: [
            'Insulation is a plastic layer that breaks down chemically faster at higher temperature, and every step up speeds that up. Bearings wear because the lubricating film disappears or gets dirty, which gives noise and vibration first and heat later.',
          ],
          simpler: [
            'Fruit goes off faster in a warm kitchen than in a cool cellar: heat speeds up the breakdown. The insulation in a motor ages like that. A bearing is like a hinge without oil: first it squeaks, and then it gets warm.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “That’s a four-pole, so 1,500 synchronous, 1,470 on the plate. If it’s turning 1,420 it’s probably overloaded.”',
      recall: [
        {
          q: 'In a motor a magnetic field goes round and the shaft follows. With each grid cycle it moves from one magnetic pole to the next pole of the same kind. Motor A has 2 poles, motor B 8. Which turns faster on the same grid?',
          options: ['Motor B, because more poles pull the shaft along harder', 'Neither, because they get the same frequency', 'That depends on the voltage: more voltage is faster', 'Motor A, because its field makes a full turn per cycle'],
          answer: 'Motor A, because its field makes a full turn per cycle',
          hint: 'Think about what changes inside the motor when you add poles.',
          why: 'With 2 poles the next pole of the same kind is a full turn away, with 8 poles only a quarter turn. At 50 Hz that gives a field of 3,000 against 750 turns per minute. So more poles means slower, but with more torque at the same power.',
        },
        {
          q: 'In a motor a magnetic field goes round, and the shaft lags slightly behind it. That difference is called slip. The motor now gets a heavier load. What happens to the slip?',
          options: ['It gets smaller, because the shaft gets closer to the magnetic field', 'It stays the same, because it depends on the number of magnetic poles', 'It gets larger, because for more force the shaft has to lag more', 'It becomes zero, because the shaft keeps pace with the magnetic field'],
          answer: 'It gets larger, because for more force the shaft has to lag more',
          why: 'A heavier load slows the shaft. So the magnetic field moves past the shaft faster, and that generates more current in it. The extra current gives the extra force. In this way the motor settles by itself at a slightly lower speed: from 1,480 to 1,460 rpm, for example.',
        },
        {
          q: 'A 10 : 1 gearbox sits behind a motor that delivers 11 kW at its shaft. What happens at the output shaft of the gearbox?',
          options: ['The speed falls to about a tenth and the torque rises about ten times', 'The speed falls to a tenth and the torque stays the same', 'Both the speed and the torque fall to about a tenth', 'The speed falls to a tenth and the power rises about ten times'],
          answer: 'The speed falls to about a tenth and the torque rises about ten times',
          why: 'Think of a bicycle in its lowest gear: your wheel turns more slowly, but you do get up the hill. A gearbox swaps speed for torque, the turning force. It makes no extra power; a little is even lost as heat. So ten times slower gives almost ten times more torque.',
        },
        {
          q: 'A motor runs 10 °C hotter than its insulation rating allows, continuously. Using the common rule of thumb, what happens to the life of its winding insulation?',
          options: ['No effect', 'It roughly halves', 'It roughly doubles', 'It drops by about 10%'],
          answer: 'It roughly halves',
          why: 'Heat makes the insulation around the copper wires old and brittle sooner. The motor does not fail at once, but it does break down much earlier. If it is 20 °C too hot, only a quarter is left. So look for the cause: overload, dirt on the cooling or a room that is too warm.',
        },
        {
          q: 'Electric motors have a class from IE1 to IE5, which says how efficient they are. You help a factory choose new motors. What is true? Select all that apply.',
          kind: 'all',
          options: ['IE1 is the most efficient and IE5 the least', 'The class is on the plate on the motor', 'A motor with a higher class turns faster', 'A higher class pays mainly on motors that run many hours', 'In the EU you may still buy most new motors in IE1'],
          answers: ['The class is on the plate on the motor', 'A higher class pays mainly on motors that run many hours'],
          why: 'The higher the number after IE, the less electricity is lost as heat: so IE5 is the most efficient. That difference counts for every running hour, so a motor that runs day and night pays back a higher class sooner. In the EU most new motors must be at least IE3. The class says nothing about speed.',
        },
      ],
      practice: [
        {
          q: 'A mechanic takes an electric motor apart and explains why it turns. He uses four technical terms. What does each mean?',
          kind: 'match',
          pairs: [
            ['Stator', 'The fixed outer part with the windings'],
            ['Rotor', 'The turning part on the shaft'],
            ['Synchronous speed', 'The speed of the rotating magnetic field'],
            ['Slip', 'How much slower the rotor turns than the magnetic field'],
          ],
          why: 'The stator stands still and makes a magnetic field that goes round. The rotor is pulled along but cannot quite keep up: if it turned just as fast, no current would flow in it and the pull would vanish. That is why a motor says 1,460 instead of 1,500 turns per minute.',
        },
      ],
      situation: {
        scene: 'You’re at a distribution centre. After a line speed-up, conveyor motors burn out every few months. Maintenance buys the same motors again.',
        ask: 'What do you ask?',
        model: 'What load do the motors carry now compared with their rating: current measured against the nameplate? Did the speed-up change the gearbox ratio or the load per motor? How hot do they run, and do they start and stop much more often now? Each start heats a motor a lot. Same motor, more load and more starts gives the same failure, faster.',
        rubric: [
          'Asks for measured current or load against the nameplate',
          'Links the speed-up to load, gearing and starts per hour',
          'Raises motor temperature as the failure driver',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds how an induction motor’s speed is set and why it slips.',
      terms: [
        { term: 'Induction motor', def: 'The standard three-phase motor; its rotor is dragged along by a rotating magnetic field.' },
        { term: 'Rotor', def: 'The turning part of a motor, on the shaft, inside the fixed stator.' },
        { term: 'Synchronous speed', def: '120 × frequency / number of poles; 1,500 rpm for 4 poles at 50 Hz.' },
        { term: 'Slip', def: 'How much slower the rotor turns than the field, typically 1 to 5%.' },
        { term: 'IE class', def: 'Motor efficiency class from IE1 to IE5; IE3 is the EU minimum for most new motors.' },
        { term: 'Insulation class', def: 'The highest temperature the winding insulation is made for; class F is 155 °C.' },
      ],
    },
    {
      id: 'eng.power.sizing',
      gist: 'Measure motor load; below about 40% a smaller motor is a candidate at replacement, and a higher IE class pays off at many hours.',
      title: 'Motor load, sizing and when a better motor pays',
      pre: [
        {
          q: 'A 55 kW motor delivers 22 kW at its shaft, according to the measurement. What percentage of its rated power is that?',
          options: ['22%', '55%', '33%', '40%'],
          answer: '40%',
          why: 'You compare what it does with what it can do: 22 out of 55 is 40%. So it uses less than half of its strength. When it is replaced you can then often choose a smaller one. Do first check whether it has to deliver more at other moments, for example when starting.',
        },
      ],
      parts: [
        {
          id: 'load',
          title: 'Measuring the motor load',
          teach: [
            'Motor load is the actual shaft output divided by the rated output on the nameplate. A power analyser that measures kW is best. A clamp meter, the tong-shaped meter you close around one cable, gives a quick current, but current does not fall in step with load: even unloaded a motor draws its magnetising current.\n\nThe slip gives a rough check: measured slip divided by the nameplate slip is roughly the load.',
          ],
          why: [
            'A motor always draws its magnetising current, even when the shaft does almost nothing. So the current falls much less than the load, and says something useful only at high load. Only measured kW gives the real load.',
          ],
          simpler: [
            'An escalator runs and uses power even when nobody is on it. If you only look at the current, it seems more heavily loaded than it is. Only when you measure the work actually done do you see the load.',
          ],
          ask: ['r4'],
        },
        {
          id: 'oversize',
          title: 'Oversizing',
          teach: [
            'Oversizing is common. The designer adds a margin, the machine builder rounds up to the next frame, and purchasing buys the size on the shelf. Many motors run at half load or less.\n\nEfficiency stays almost flat from about 50% to 100% load and drops below about 40%; the power factor falls faster. A motor below about 40% load is a candidate for a smaller one when it is replaced, not a reason to rip out a working motor.',
          ],
          why: [
            'Everyone involved rounds up to be safe, and those margins pile up. A motor is most efficient at high load; at low load the fixed losses stay the same, so efficiency and power factor drop.',
          ],
          simpler: [
            'Whoever buys a coat a size too big to be safe can still wear it, but it does not fit well. An oversized motor runs the same way: it does its job, but in a state where it is not at its best.',
          ],
          ask: ['r0'],
        },
        {
          id: 'ie',
          title: 'A higher IE class',
          teach: [
            'The EU rules from the induction motor lesson set the floor: IE3 for most motors, IE4 for most 75 to 200 kW. Going one class higher than the rule pays where hours are high.\n\nThe IEC 60034-30-1 tables show the gain shrinking with size: for a 37 kW 4-pole motor, IE2 is 92.7%, IE3 93.9% and IE4 95.2%. A point or two sounds small, but on a motor running 7,000 hours a year it is thousands of kWh.',
          ],
          why: [
            'The last loss is the hardest to remove, so each class gives a smaller step in efficiency than the one before. A point of efficiency counts heavily over many running hours, because it saves kW every hour again.',
          ],
          simpler: [
            'A thin layer of insulation in a bare loft saves a lot of heating, a thick layer on top saves much less. In the same way the step from an old to a new motor class pays a lot and the step above it less. Only with many heating hours does each layer pay off.',
          ],
          ask: ['r1'],
        },
        {
          id: 'payback',
          title: 'Payback time',
          teach: [
            'Payback time is the extra investment divided by the yearly cash saving. The kW saved = shaft power × (1 / old efficiency − 1 / new efficiency).\n\nAt failure only the price difference between the classes counts, which makes the better motor easy to justify. One catch: a premium motor slips less and so turns slightly faster. On a fan or centrifugal pump that extra speed raises the power drawn, which can eat the saving unless the drive trims the speed or the pump gets a smaller impeller.',
          ],
          why: [
            'A more expensive motor earns back its extra price from the energy it takes in less every hour. The more kW saved and the more hours, the faster that goes. With a broken motor only the class difference counts.',
          ],
          simpler: [
            'You buy a more efficient fridge that costs more, and each year it saves on the power bill. After some years you have the extra amount back. If you have to replace the fridge anyway because the old one broke, only the price difference counts.',
          ],
          example: {
            kind: 'worked',
            text: 'A cooling-water pump motor: 37 kW, 4-pole, measured at 30 kW shaft load, 7,000 hours a year. It is an old IE2 motor at 92.7% and it has just failed.\n\nElectrical input: IE2 about 32.4 kW, IE3 about 31.9 kW and IE4 about 31.5 kW. IE4 against IE3 saves about 0.44 kW: over 3,000 kWh and roughly €460 a year at €0.15.\n\nIf the IE4 motor costs €900 more than the IE3, that is paid back in about 2 years. At a failure that is an easy choice; for a healthy motor the whole price would count.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'system',
          title: 'Look at the system',
          teach: [
            'Experts warn that the motor is often the smallest part of the loss. The machine it drives, the throttle valve and the transmission matter more: worn V-belts lose grip, and toothed belts or a direct coupling lose less.\n\nThe usual failure is a motor-by-motor exercise that ignores the system. A sharp question: “What does this motor drive, how many hours does it run, and at what load?”',
          ],
          why: [
            'The motor itself loses only a small part; what a throttle valve or a poor transmission wastes is often far more. A more efficient motor on a poor system therefore changes little on the bill.',
          ],
          simpler: [
            'A kink in a garden hose decides how much water comes out, not how strong the pump is. If you fit a more efficient pump to a hose with a kink, you gain little. So first look where the energy goes: the valve, the belt or the pump, not only the motor.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “It’s a fifty-five on a twenty-two kilowatt job. Next time it fails we put a thirty-seven in, IE4.”',
      recall: [
        {
          q: 'A motor that is too big can be replaced by a smaller one. Which of these motors is the strongest candidate for that?',
          options: ['A 30 kW motor measured delivering 9 kW at the shaft', 'A 30 kW motor measured delivering 24 kW at the shaft', 'A 30 kW motor measured delivering 30 kW at the shaft', 'A 30 kW motor that runs 500 h a year'],
          answer: 'A 30 kW motor measured delivering 9 kW at the shaft',
          why: 'It uses only 30% of what it can do. Such a motor costs more to buy than needed, and below about 40% load the efficiency drops. A motor that runs few hours may well be too big, but you only know that once you measure the load, and the saving is then small.',
        },
        {
          q: 'An IE4 motor saves a little over one kW on paper against an IE3 motor. What does the yearly saving then still mainly depend on?',
          options: ['On the speed on the nameplate and the grid frequency', 'On the running hours and the load the motor runs at', 'On the length of the cable to the motor', 'On the voltage the motor is connected to'],
          answer: 'On the running hours and the load the motor runs at',
          why: 'One kW less saves one kWh for each hour it runs. At 500 hours a year you hardly notice, at 8,000 hours it is sixteen times as much. If it runs at low load, the gain in kW is smaller too. So first ask about the hours and the load, and only then about the price.',
        },
        {
          q: 'A new premium motor on a fan saved less than the efficiency gain promised. What is the most likely reason?',
          options: ['Its higher IE class lowers the power factor', 'It needs a bigger cable and a bigger fuse', 'It turns faster, so the fan draws more', 'It runs on a lower supply voltage than before'],
          answer: 'It turns faster, so the fan draws more',
          why: 'A more efficient motor lags less behind its magnetic field and so often turns a few rpm faster. A fan is sensitive to that: turning slightly faster costs much more power at once. So the motor is more efficient, but the fan asks for more. A different pulley or a drive brings the speed back down.',
        },
        {
          q: 'A pump delivers too much water, and a valve holds part of it back. The department wants to replace the working motor by a more efficient one (IE4). What is the best question?',
          options: ['Which brand of IE4 motor has the lowest purchase price in this size and from this dealer', 'How many years the old motor will last without extra maintenance', 'Whether the motor needs a higher insulation class at that load than the old one', 'How many hours the pump runs and how much energy is lost in the valve'],
          answer: 'How many hours the pump runs and how much energy is lost in the valve',
          why: 'A more efficient motor saves a few percent. But this pump makes pressure that the valve takes away again at once, and that often costs much more. Running the pump slower may then bring more than a new motor. The running hours say how heavily the loss counts.',
        },
        {
          q: 'You want to know how heavily a motor is loaded. What does each of these four ways give you?',
          kind: 'match',
          pairs: [
            ['Power analyser', 'Shows how many kW it really takes in now'],
            ['Clamp meter', 'Is quick, but at light load the reading stays fairly high'],
            ['Measuring the speed', 'Gives a rough estimate: the heavier the load, the slower'],
            ['Nameplate', 'Says what it is rated to deliver, not what it does now'],
          ],
          why: 'A motor always draws current for its magnetic field, even without load. So a clamp meter makes a light load look heavier than it is. The speed drops by only a few turns, so a small measuring error weighs heavily. If you want to replace a motor based on the result, measure kW.',
        },
      ],
      practice: [
        {
          q: 'Water pumps were given more efficient motors, which by nature turn slightly faster. More water flows now than is needed, and that eats up the saving. Some pumps have a speed drive, others do not. What helps? Select all that apply.',
          kind: 'all',
          options: ['With a drive: let the pump start more gently', 'With a drive: let the pump run slightly slower', 'With a drive: install a larger drive', 'Without a drive: have the pump wheel made slightly smaller', 'Without a drive: have a larger pump wheel fitted'],
          answers: ['With a drive: let the pump run slightly slower', 'Without a drive: have the pump wheel made slightly smaller'],
          why: 'You have to get back to the old amount of water. That can be done with fewer turns, or with a smaller wheel that moves less per turn. Running just a little faster already takes much more power, so this pays off. A gentle start saves only seconds, and a larger wheel makes it worse.',
        },
      ],
      situation: {
        scene: 'At a beverage plant the energy coordinator proposes replacing all 140 motors above 4 kW with IE4 motors in one project, “to save 5% on motor energy”.',
        ask: 'What do you ask?',
        model: 'Which of these motors run many hours, and at what measured load? A motor on a pump that runs 7,000 hours is a different case from one on a mixer that runs 500. Healthy motors rarely pay back on efficiency alone, so could we set a rule: replace with IE4, and a smaller size where the load is low, when each motor fails? And where are the bigger losses: throttling valves, belts, pumps far from their best point?',
        rubric: [
          'Asks for hours and measured load per motor before deciding',
          'Proposes a replace-at-failure rule, including downsizing',
          'Looks at system losses beyond the motor itself',
        ],
      },
      sayIt: 'Explain to a maintenance manager in 60 seconds how to tell whether a motor is oversized and when a higher IE class pays.',
      terms: [
        { term: 'Motor load', def: 'The actual shaft output divided by the rated output on the nameplate.' },
        { term: 'Clamp meter', def: 'A tong-shaped meter closed around one cable that shows its current without disconnecting it.' },
        { term: 'Oversizing', def: 'Fitting a motor much larger than the load needs, through stacked safety margins; it runs at low load.' },
        { term: 'Payback time', def: 'Investment divided by yearly cash saving.' },
      ],
    },
    {
      id: 'eng.power.protect',
      gist: 'Motor failures sit mostly in bearings and windings; an overload relay trips on sustained overcurrent; a small voltage unbalance gives a much larger current unbalance.',
      title: 'Motor protection and why motors fail',
      pre: [
        {
          q: 'The overload relay must switch a motor off when too much current flows for too long. It is set to 30 A, but the nameplate of the motor says 22 A. What is the risk?',
          options: ['The motor will trip as soon as it starts', 'The relay contacts will burn out soon', 'It can overheat, and the relay won’t trip', 'The motor will run more slowly than rated'],
          answer: 'It can overheat, and the relay won’t trip',
          why: 'The relay watches the current, like a guard who only steps in at 30 A. But the motor already gets too hot if more than 22 A flows for long. The relay simply lets everything in between go on. The insulation of the winding then slowly burns. So set the relay to the current on the nameplate.',
        },
      ],
      parts: [
        {
          id: 'failures',
          title: 'What motors fail on',
          teach: [
            'Surveys by IEEE and EPRI put bearings behind roughly 40% of motor failures and stator windings behind roughly 30 to 35%; rotors and the rest share the remainder.\n\nThe causes behind those numbers: heat, dirt and water, misalignment, bad lubrication, poor supply voltage and too many starts. Bearings are watched with vibration analysis, thermography and ultrasound, explained in Maintenance; how insulation ages is in Reliability and asset strategy. This lesson covers the electrical side.',
          ],
          why: [
            'A motor is moving parts on bearings and a winding that has to withstand heat. What is stressed most fails first: bearings through lubrication and alignment, windings through heat, dirt and water.',
          ],
          simpler: [
            'In a washing machine it is usually the drum bearing and the heater that fail, not the casing. That is where the work and the heat are. In a motor those are the bearings and the windings: one turns, the other gets hot.',
          ],
          ask: ['r4'],
        },
        {
          id: 'relay',
          title: 'The overload relay',
          teach: [
            'The overload relay protects the motor against too much current for too long. It is set to the rated current on the nameplate. Its trip class says how fast it acts: class 10 trips within 10 seconds at 7.2 times the set current (IEC 60947-4-1). Heavy starts, a big fan or a crusher, need class 20 or 30.\n\nA motor protective circuit breaker combines overload and short-circuit protection in one device. Resetting a trip again and again without finding the cause only hides the problem.',
          ],
          why: [
            'A motor may draw a lot of current briefly but not for long: the winding heats up quickly and cools slowly. The relay adds that up: a large overcurrent trips it fast, a small one only after a long time.',
          ],
          simpler: [
            'You may put a pan on high heat briefly, but leave it there long and it burns. The relay is the kitchen timer that remembers: at a very high heat it goes off quickly, at a slightly too high heat only after a long time.',
          ],
          ask: ['r1'],
        },
        {
          id: 'unbalance',
          title: 'Voltage unbalance',
          teach: [
            'Voltage unbalance is a difference between the three phase voltages. A small voltage unbalance causes a much larger current unbalance, often quoted as 6 to 10 times, and extra heating of roughly 2 × (unbalance in %)² percent, a NEMA rule of thumb: 3% unbalance, about 18% more heating.\n\nAbove 1% NEMA advises derating. Losing one phase is worse: the motor may keep running on two and overheat. Electronic relays and thermistors, temperature sensors in the winding, catch what a simple relay misses.',
          ],
          why: [
            'To the counter-rotating part of the voltage a motor is almost a short circuit, so a small unbalance gives large currents that do not turn with the rotor. Those currents give no torque but plenty of heat.',
          ],
          simpler: [
            'A few people carry a sofa and one of them pulls sideways or lifts higher. The others have to work against it, together it takes more force, and the muscles get warm. A small tilt in the voltage gives such a large opposing current.',
          ],
          ask: ['r0'],
        },
        {
          id: 'megger',
          title: 'Testing insulation resistance',
          teach: [
            'The insulation resistance test measures the resistance from the winding to the motor frame with a DC test voltage, typically 500 V for motors under 1 kV (IEEE 43). The meter is often just called a megger. IEEE 43 recommends at least 5 MΩ for most modern low-voltage windings.\n\nThe polarization index, the 10-minute reading divided by the 1-minute reading, should be 2 or more for modern insulation. A falling trend matters more than one value; a damp motor after months in store reads low.',
          ],
          why: [
            'Dry, clean insulation lets almost no current through; moisture, dirt and ageing make small paths to the frame. The meter puts a high DC voltage on the winding and reads the leakage: the lower the resistance, the more paths.',
          ],
          simpler: [
            'A roof that is dry keeps the water out. To find out whether a roof leaks, you spray water on it and see whether it drips inside. The megger puts voltage on the insulation and sees how much current seeps through anyway.',
          ],
          example: {
            kind: 'faded',
            text: 'A 45 kW conveyor motor trips about twice a week. The overload relay is set to 80 A; the nameplate says 81 A. Measured at full load: phase voltages 400, 396 and 389 V, a voltage unbalance of about 1.5%; phase currents 78, 84 and 71 A, a current unbalance of about 8.6%. Insulation resistance 1,000 MΩ, polarization index 2.6.',
            ask: 'Where do you look for the cause of the trips, and what is fine?',
            reveal: 'The current unbalance is almost six times the voltage unbalance. The 84 A phase runs 5% above the 80 A setting hour after hour, and unbalance heats the winding more than the currents suggest; many electronic relays also trip on current unbalance itself. That explains the trips.\n\nThe relay setting and insulation are fine; look for a loose terminal or a weak contact on the low phase, then upstream at the supply.',
          },
          ask: ['r2'],
        },
        {
          id: 'starts',
          title: 'Starts and trips',
          teach: [
            'Starts heat a motor: during a direct start it draws 6 to 8 times rated current, so each start counts like minutes of full load. The maker gives a maximum number of starts per hour.\n\nOn a VFD at low speed with full torque, the motor’s own fan, on the shaft, cools far less; level 4 of the drives topic shows the fix. A sharp question after any trip: what tripped, how often, and was the cause found before the reset?',
          ],
          why: [
            'At start the current is a multiple of normal, and the heating of the winding grows with the current squared. A start is therefore a short, heavy blow of heat that the motor must cool off between starts.',
          ],
          simpler: [
            'A weightlifter who lifts a heavy clean and jerk does it easily. If you keep lifting again and again without rest, the lifter overheats. Starting is such a lift: heavy and hot, and between starts the motor must cool down.',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What electricians say: “Megger’s fine, relay’s set right. One phase is six volts down and the current’s all over the place. Check the terminals.”',
      recall: [
        {
          q: 'A motor draws clearly different currents in its three phases, while the relay is set to the nameplate current. What is the first step?',
          options: ['Choose a motor one frame size larger so it runs cooler', 'Set the overload relay one trip class higher so it trips later', 'Grease the bearings and then restart the motor under load', 'Measure the phase voltages: a small unbalance gives a big current unbalance'],
          answer: 'Measure the phase voltages: a small unbalance gives a big current unbalance',
          why: 'A small voltage unbalance gives a much larger current unbalance and extra heating. First check whether the unbalance is in the supply before touching the relay.',
        },
        {
          q: 'An overload relay switches a motor off if it draws too much current for too long. The relay says “class 10”. The motor jams and draws over seven times the set current. What does class 10 then tell you?',
          options: ['That the relay switches off at 10% too much current', 'That the motor may start ten times per hour', 'That the relay waits ten minutes before switching off', 'That the relay switches off within ten seconds'],
          answer: 'That the relay switches off within ten seconds',
          why: 'The class is the longest time in seconds at 7.2 times the set current. That gives a normal start just enough time, while a jammed motor stops in time. If a machine starts heavily and slowly, such as a large fan, class 20 is sometimes needed. The motor must be able to take that.',
        },
        {
          q: 'A motor that stood for months in a damp store is about to be installed. What should be done first?',
          options: ['Measure whether the winding insulation is still good', 'Run it at full load for an hour to dry it out', 'Set its overload relay about 20% higher', 'Grease the bearings and start it straight away'],
          answer: 'Measure whether the winding insulation is still good',
          why: 'Moisture weakens the insulation around the copper wires. If you then switch the power on, it can short-circuit and the motor burns out. So a skilled person first measures the insulation resistance, with a megger. If the value is too low, the winding is dried first.',
        },
        {
          q: 'A motor trips at its third start within an hour. Half an hour later it runs normally again. The line stops and starts a lot today. What do you do?',
          options: ['Set the protection higher, so that it stays on at a start', 'Look up how many starts an hour it can take, and stay below', 'Reset it after a trip, because it runs well after that', 'Have the cables checked, as three starts should be no problem'],
          answer: 'Look up how many starts an hour it can take, and stay below',
          why: 'On a direct start a motor briefly draws 6 to 8 times its normal current. That heat must be gone before the next start. So the protection is doing its job here. If you set it higher or keep resetting, the motor gets too hot and can burn out.',
        },
        {
          q: 'A motor maintainer looks for the cause of recurring motor failures in the plant. Which causes are common? Select all that apply.',
          kind: 'all',
          options: ['A grid frequency that is too low at the motor', 'Poor lubrication of the bearings', 'A supply cable that is too thick to the motor', 'A poor supply voltage', 'Too many starts per hour'],
          answers: ['Poor lubrication of the bearings', 'A poor supply voltage', 'Too many starts per hour'],
          why: 'Failures sit mostly in bearings and windings. The causes are heat, dirt and water, misalignment, poor lubrication, a poor supply and too many starts.',
        },
      ],
      practice: [
        {
          q: 'The protection has tripped a motor. In what order do you go to work?',
          kind: 'order',
          items: ['Establish which protection tripped and how often', 'Measure voltages, currents and insulation where that trip points', 'Work out the cause from those readings and remove it', 'Reset the relay and start the motor again'],
          why: 'Resetting a trip again and again without finding the cause only hides the problem. A skilled person does the measuring, and insulation is measured with the power off.',
        },
      ],
      situation: {
        scene: 'At a paper plant a 132 kW pump motor has tripped four times this month. Each time the night shift resets the overload and restarts. The maintenance manager now wants to set the relay 15% higher “to stop the nuisance trips”.',
        ask: 'What do you ask?',
        model: 'What exactly tripped each time, overload or something else, and at what current? Raising the setting removes the protection, not the cause. Can we log the three phase currents and voltages for a week to check unbalance and load? Has the pump’s duty changed, so the motor now really works harder? And when was the insulation last tested? Until we know, the trip is doing its job.',
        rubric: [
          'Resists raising the setting and asks what tripped and at what current',
          'Proposes logging phase currents and voltages for unbalance and load',
          'Checks process changes and the insulation condition',
        ],
      },
      sayIt: 'Explain to a production supervisor in 60 seconds why you don’t keep resetting a motor trip, and what you check instead.',
      terms: [
        { term: 'Overload relay', def: 'A device, set to the nameplate rated current, that trips the motor on too much current for too long.' },
        { term: 'Trip class', def: 'The longest time an overload relay takes to trip at 7.2 times its set current: class 10 is 10 seconds.' },
        { term: 'Voltage unbalance', def: 'The largest deviation of a phase voltage from the average of the three, as a percentage of that average.' },
        { term: 'Insulation resistance test', def: 'A DC test of the resistance between a winding and the frame, typically at 500 V for low-voltage motors.' },
        { term: 'Polarization index', def: 'The 10-minute insulation reading divided by the 1-minute reading; 2 or more for modern insulation.' },
      ],
    },
    {
      id: 'eng.power.motorpolicy',
      gist: 'For a motor that runs a lot, energy dominates life-cycle cost; decide repair or replace in advance, based on a motor inventory.',
      title: 'A motor repair-or-replace policy',
      pre: [
        {
          lintOk: 'With a new motor the bill for connecting it stands out; over 15 years electricity is far more.',
          q: 'A motor runs most of the year for 15 years. Which cost is usually the biggest over its life?',
          options: ['The electricity it uses', 'Its purchase price', 'Repairs and rewinds', 'Installation and cabling'],
          answer: 'The electricity it uses',
          why: 'You buy a motor once, but you pay for electricity every hour it runs. Over 15 years, with many running hours, that is often 90% or more of everything it costs. So when buying, do not just look at the price: a slightly dearer, more efficient motor can turn out much cheaper.',
        },
      ],
      parts: [
        {
          id: 'lcc',
          model: { id: 'eng.power.motorpolicy.lcc', after: 0 },
          title: 'Life-cycle cost',
          teach: [
            'Life-cycle cost is all costs of an asset over its life (Reliability and asset strategy shows how to discount them). For a motor that runs most of the year, energy dominates: often quoted at 90% or more.\n\nA 75 kW motor at full load, 95% efficient, 6,000 hours a year draws about 474,000 kWh, roughly €71,000 a year at €0.15. The motor itself costs a few thousand euros.',
          ],
          why: [
            'A motor uses energy every hour it runs, and over a long life that adds up to far more than the purchase price. So consumption dominates the cost, and a few percent of efficiency weighs more than the price.',
          ],
          simpler: [
            'A cheap printer is often expensive to run: over the years the ink costs far more than the machine. For a motor, the electricity is the ink. The purchase is small compared with the energy it takes in during its life.',
          ],
          ask: ['r0'],
        },
        {
          id: 'inventory',
          title: 'The motor inventory',
          teach: [
            'A motor inventory is the list of the plant’s motors, say all above 7.5 kW: power, IE class, hours, measured load, criticality, age and repair history. Sort it by kWh per year and the few motors that matter stand out.\n\nWithout it, every failure is decided in a hurry on a Friday night, and the answer is whatever is on the shelf or quickest to repair.',
          ],
          why: [
            'A motor’s consumption follows from its power, hours and load. Put that data for all motors side by side, and a few large, long-running motors decide most of the kWh.',
          ],
          simpler: [
            'A supermarket sorts its products by turnover and sees that a handful of articles give most of the turnover. It pays extra attention to those with every order. Sort motors by kWh in the same way: the few rows at the top are where to start.',
          ],
          ask: ['r1'],
        },
        {
          id: 'policy',
          title: 'Repair or replace',
          teach: [
            'A repair-or-replace policy decides in advance. A typical one: small motors are always replaced, with IE3 or IE4; larger ones are rewound when the repair costs well under the price of a new motor, a threshold often set around half, and the energy loss is small; otherwise replace, with IE4 where hours are high.\n\nThe policy also names who decides, and which motors get an energy check before the choice.',
          ],
          why: [
            'At the moment of a failure there is a rush and little time to calculate. A rule that has already weighed repair cost, energy saving and running hours gives the answer that is cheapest straight away.',
          ],
          simpler: [
            'In a fire there is no time to look for an exit, which is why an escape plan hangs on the wall. A repair-or-replace policy is like that: you weigh the choice beforehand, calmly, so that in the middle of a failure you only have to follow the rule.',
          ],
          example: {
            kind: 'faded',
            text: 'A 90 kW fan motor has burnt out. It runs 7,000 hours a year at 75 kW shaft load. A rewind costs €4,500 and the shop expects 94.2% efficiency afterwards: the motor then takes about 79.6 kW. A new IE4 motor costs €9,000 and is 96.1% efficient, the IE4 minimum for its size: it takes about 78.0 kW. That is a difference of about 11,000 kWh and roughly €1,650 a year at €0.15 per kWh.',
            ask: 'Is the payback time of the extra €4,500 acceptable, and what do you do with the old motor?',
            reveal: 'The extra €4,500 pays back in about 2.7 years, on a motor that will run 15 years or more. So replace, and keep the old motor as a rewound spare if it is critical.',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'rewind',
          title: 'Rewinding',
          teach: [
            'Rewinding means replacing the burnt winding of a motor with new copper. Done to good practice, following IEC 60034-23 and the EASA/AEMT findings, it keeps the efficiency close to the original. Poor practice, such as burning out the old winding at an uncontrolled high temperature, can damage the steel core and cost a point of efficiency or more.\n\nSo pick a rewind shop that tests the core and reports the losses before and after.',
          ],
          why: [
            'When the old winding is burnt out, the core can get so hot that the insulation between the laminations burns. Then more small currents can flow in the iron, and those give lasting extra loss.',
          ],
          simpler: [
            'Burning paint off a wooden door with a heat gun works, but stay too long in one spot and the wood underneath chars. Burning out old copper can damage the core in the same way, and the motor runs worse for good afterwards.',
          ],
          ask: ['r2'],
        },
        {
          id: 'standard',
          title: 'Standardising and spares',
          teach: [
            'Standardise sizes and mountings so one spare covers several motors, and hold spares for the critical ones; how many is a stocking question for Reliability and asset strategy. Large motors can take weeks or months to arrive.\n\nExperts warn that purchasing often buys on price alone, and that a good policy dies without an owner. A sharp question: “When a 90 kW motor burns out tonight, who decides rewind or replace, and on what rule?”',
          ],
          why: [
            'A spare motor can only step in if its size, shaft and mounting fit. The fewer types there are, the more motors a spare covers, and a critical motor with a long lead time must be on the shelf already.',
          ],
          simpler: [
            'If all appliances in the house run on the same kind of battery, one box is enough for the remote, the clock and the toys. If every appliance is different, you need a bit of everything in the house. One spare motor covers more machines in the same way.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Rewind’s half the price, but it’s a ninety running all year. The IE4 pays the difference back in under three years. Replace it, and write the rule down so we don’t argue next time.”',
      recall: [
        {
          q: 'Four motors have failed at the same time. For which one does an IE4 motor, an extra efficient type, pay off most?',
          options: ['A 4 kW motor running 1,000 hours a year', 'A 110 kW motor running 6,500 hours a year', 'A 90 kW standby motor that runs 200 hours a year', 'A 15 kW motor running 2,000 hours a year'],
          answer: 'A 110 kW motor running 6,500 hours a year',
          why: 'An efficient motor saves a few percent of what it uses. So that is most with the motor that uses most: large and almost always on. The spare motor is large too, but runs only 200 hours. With the small one of 4 kW there is little to save.',
        },
        {
          q: 'A plant only decides whether to repair or replace when a motor fails. Why does a list of all motors with that choice made in advance work better?',
          options: ['Because a burnt-out motor has to be rewound in most cases', 'Because the supplier gives a discount on a new motor at a failure', 'Because a rewound motor has a higher efficiency than a new one', 'Because otherwise, in a hurry, you take whatever happens to be ready'],
          answer: 'Because otherwise, in a hurry, you take whatever happens to be ready',
          why: 'When production is down, whatever is quick wins. That may be an old motor that uses too much power for years. With a list you know beforehand which motors run a lot and so deserve an efficient successor, and you can have it ready in time.',
        },
        {
          q: 'An old motor, long out of warranty, needs new copper wire. A cheap shop burns out the old winding at a high temperature that it does not control. The motor simply runs afterwards. Why can this still become expensive?',
          options: ['The new winding was weakened by the burning out', 'The motor loses the warranty of its manufacturer', 'The motor takes more power, as the iron is damaged', 'The motor runs slower, as the copper is thinner'],
          answer: 'The motor takes more power, as the iron is damaged',
          why: 'Inside a motor are thin metal sheets with an insulating layer between them. If that gets too hot, the layer can disappear and extra currents run through the metal. The motor then uses more for years. The new winding only goes in after the burning. Ask whether the shop controls and records the temperature.',
        },
        {
          q: 'A large fan motor has burnt out. It runs almost all year. A spare motor is in place now, so there is no rush. A rewind costs almost half of a new, efficient motor. What weighs most in the choice?',
          options: ['Which motor of the two can be delivered fastest', 'What the difference in power costs per year', 'What the old motor cost when it was bought', 'How much lower the bill for the rewind is'],
          answer: 'What the difference in power costs per year',
          why: 'For a motor that runs so many hours, electricity is by far the largest cost. A small difference in efficiency then adds up every year and can outgrow what you save on the repair. Delivery time weighs most if the line stands still. What the old motor once cost no longer changes anything.',
        },
        {
          q: 'A plant wants shorter downtime at a motor failure. Which measures help? Select all that apply.',
          kind: 'all',
          options: ['Standardise sizes and mountings so that one spare motor covers several', 'Sell the spares for critical motors to save stock costs', 'Hold spares for the critical motors', 'Go mainly by the lowest price when buying', 'Allow for lead times of weeks or months on large motors'],
          answers: ['Standardise sizes and mountings so that one spare motor covers several', 'Hold spares for the critical motors', 'Allow for lead times of weeks or months on large motors'],
          why: 'Downtime is long mainly when the new motor still has to arrive, and with large motors that can take months. If there is a spare, it is a job of hours. If motors have the same size and mounting, one spare covers several. Selling spares saves a little and costs a lot when something fails.',
        },
      ],
      practice: [
        {
          q: 'A plant records in advance what it does when an electric motor burns out. That plan uses four terms. What does each mean?',
          kind: 'match',
          pairs: [
            ['Life-cycle cost', 'All costs over the life; for motors energy dominates'],
            ['Motor inventory', 'List with the power, hours, load and importance of each motor'],
            ['Rewinding', 'Replacing the winding with new copper'],
            ['Repair-or-replace policy', 'A decision rule set in advance'],
          ],
          why: 'When a motor fails, there is a rush. If it is on the list, you know at once how many hours it runs. The decision rule then says whether rewinding still pays. That rule looks at the life-cycle cost: with many running hours an expensive, efficient motor is often cheaper than a cheap repair.',
        },
      ],
      situation: {
        scene: 'At a cement plant the maintenance team rewinds every failed motor, whatever its size, because “rewinding is cheaper”. Some motors have been rewound four or five times. Nobody knows how many motors the plant has.',
        ask: 'What do you propose?',
        model: 'First a motor inventory of the larger motors: power, hours, load, IE class and rewind history, sorted by kWh. Then a written policy with purchasing: below a set size always replace with IE3 or IE4; above it, compare rewind against a new IE4 on the energy over the coming years, not only the repair price. Rewind only at shops that test the core. And standard spares for the critical motors.',
        rubric: [
          'Starts with a motor inventory sorted by energy use',
          'Proposes a written rule that compares energy cost, not only repair price',
          'Covers rewind quality and spares for critical motors',
        ],
      },
      sayIt: 'Explain to a purchasing manager in 60 seconds why the cheapest repair is often the most expensive motor.',
      terms: [
        { term: 'Life-cycle cost', def: 'All costs of an asset over its life: purchase, energy, operation, maintenance, downtime and disposal. Short: LCC.' },
        { term: 'Motor inventory', def: 'The list of a plant’s motors with power, IE class, hours, load, criticality and repair history.' },
        { term: 'Repair-or-replace policy', def: 'A written rule, set in advance, that decides whether a failed motor is rewound or replaced, and with what.' },
        { term: 'Rewinding', def: 'Replacing a motor’s burnt winding with new copper; done well it keeps the efficiency close to the original.' },
      ],
    },
    // Topic: Starting and drives
    {
      id: 'eng.power.drives',
      gist: 'Choose the drive for the job: direct on line, soft starter, VFD or servo; a soft starter limits inrush current but gives less starting torque.',
      film: 'eng.power.drives',
      title: 'Starting and controlling motors',
      pre: [
        {
          q: 'A motor is switched straight onto the grid (direct on line). What current does it draw for the first moments of the start?',
          options: ['Well below its rated current, at first', 'About its rated current, from the start', 'About 100 times its rated current', 'About 6 to 8 times its rated current'],
          answer: 'About 6 to 8 times its rated current',
          why: 'As long as the motor stands still, little holds the current back. Only as it speeds up does the current drop to normal. That often takes just a few seconds, but the grid notices: lights may dim briefly. With a soft starter the voltage ramps up gently and the peak is smaller.',
        },
      ],
      parts: [
        {
          id: 'dol',
          title: 'Direct on line',
          teach: [
            'Direct on line (DOL): a contactor, an electrically operated heavy-duty switch, connects the motor straight to the grid. Simple and cheap, but the starting current is 6 to 8 times the rated current, the current on the nameplate, and the full torque hits the mechanics as a jolt.\n\nFine for small motors. For big ones it can dip the plant voltage and wear belts, couplings and gearboxes.',
          ],
          why: [
            'To the grid, a stationary rotor looks like a short-circuited transformer, so a huge current flows until the motor speeds up. The torque also builds up in full at once, and that gives the jerk.',
          ],
          simpler: [
            'A dog that suddenly bolts from standstill with the lead tight gives a jerk to your arm and shoulder. A motor starting direct on line takes off like that: a large current and a hard jerk on the machine, in an instant.',
          ],
          film: true,
          ask: ['r0'],
        },
        {
          id: 'soft',
          title: 'Soft starter and star-delta',
          teach: [
            'A soft starter ramps up the motor voltage over a few seconds, cutting the inrush current, the surge at switch-on, and the jolt. It does not change the running speed, and it gives less starting torque, so a machine that must start under heavy load may stall.\n\nA star-delta starter is the older, cheaper way: it starts the motor with its windings in star, at about a third of the DOL current and torque, then switches to delta for running. It suits motors that start without much load.',
          ],
          why: [
            'A soft starter lets the voltage rise slowly. With less voltage less current flows, but the torque falls with the square of the voltage, so a heavy machine has a harder time getting going.',
          ],
          simpler: [
            'A heavy merry-go-round does not get going in one push; you push gently first and run along. Push too gently while it is full of children and it will not move. A soft starter is like that: gentle on the grid, but weak for a heavy start.',
          ],
          ask: ['r3'],
        },
        {
          id: 'vfd',
          title: 'The VFD',
          teach: [
            'A variable frequency drive (VFD, also called inverter or frequency converter) changes the frequency, and so the speed, smoothly. It also starts the motor gently, with full torque from low speed and the current kept near rated.\n\nUses: matching pump and fan speed to demand, conveyor speed, process control. On a centrifugal pump (the common type with a spinning impeller) or fan, power falls with roughly the cube of speed (the affinity laws): at 80% speed about half the power, though real savings are smaller.',
          ],
          why: [
            'The speed of the rotating field is proportional to the frequency, so a drive that changes the frequency changes the speed. It lowers the voltage along with it, so the field and with it the torque stay up.',
          ],
          simpler: [
            'The variable frequency drive is the conductor of an orchestra: it sets the beat and the motor plays along. If it conducts slower, the motor turns slower. It also makes sure the motor does not jerk at the start, and that it can still push from a low tempo.',
          ],
          example: {
            kind: 'worked',
            text: 'The 90 kW motor of a crusher, a machine that breaks up stone or scrap, starts direct on line. Its rated current is about 160 A at 400 V, so the start draws roughly 1,000 to 1,300 A for a few seconds. Each start dips the voltage in the plant: lights flicker and two VFDs elsewhere trip, switch themselves off, on undervoltage.\n\nA soft starter would cut the inrush to about 3 to 4 times rated, but the crusher often has to start full of material, and a soft starter’s reduced torque may stall it. A VFD limits the current to about rated while giving full torque from standstill. The more expensive device is the one that fits here.',
          },
          ask: ['r1'],
        },
        {
          id: 'side',
          title: 'Side effects of drives',
          teach: [
            'A VFD has side effects. Its electronics draw current in pulses, which puts harmonics, distorted waves, on the plant supply. Its fast switching creates electrical noise and can push current through the motor bearings, pitting them.\n\nShielded cables, filters and good earthing handle this, if they are designed in. A common failure: a VFD fitted but left at 50 Hz, full speed, all year, so it only adds a few percent of losses.',
          ],
          why: [
            'A drive turns the grid voltage into DC and switches it back in fast pulses. The input draws current in pieces, and the steep voltage edges leak away through the motor as interference and bearing current.',
          ],
          simpler: [
            'A hammer drill strikes in fast pulses: you feel the vibration through the whole wall and the neighbours hear it too. In the same way the fast switching of a drive shakes the supply and the motor.',
          ],
          ask: ['r4'],
        },
        {
          id: 'servo',
          title: 'Servo and the right choice',
          teach: [
            'A servo drive controls position and speed precisely, with an encoder, a sensor on the motor shaft, feeding back the actual position many times a second: robots, pick-and-place, cut-to-length, packaging machines. It is about motion accuracy, not energy saving.\n\nAsk what the drive must do: just start, run at variable speed, or position to a tenth of a millimetre. That answer picks DOL, soft starter, VFD or servo.',
          ],
          why: [
            'A servo keeps measuring where the shaft is and compares it with where it should be. The difference corrects the motor, many times a second, so it stops exactly on the spot; an ordinary drive only follows the speed.',
          ],
          simpler: [
            'A cook who tastes the soup again and again and adds seasoning gets the flavour right better than a cook who measures only at the start and walks away. A servo keeps measuring the position of the shaft and corrects, while an ordinary drive only sets the speed.',
          ],
          ask: ['r2', 'c0'],
        },
      ],
      said: 'What engineers say: “Every time that crusher starts DOL the whole hall dips. Soft starter won’t pull it loaded; it needs a drive.”',
      recall: [
        {
          q: 'The motor of a conveyor is switched straight onto the mains, with no control in between. The belt and the couplings wear out quickly. How can the start explain that?',
          options: ['The motor puts its full force on the belt at once', 'The motor runs slower than the mains, so the belt slips', 'The motor has little force at the start, so the belt scrubs', 'The motor runs too fast at first, so the belt stretches'],
          answer: 'The motor puts its full force on the belt at once',
          hint: 'Think about what the motor does to the machine in the first second.',
          why: 'Without control the belt gets the whole starting torque (the turning force at the start) in one blow. The motor does not overshoot: it stays just below its top speed. And the force at the start is high, not low.',
        },
        {
          q: 'A motor drives a mixer. For one recipe it has to turn slowly for hours, for another fast. Which device do you put between the grid and the motor?',
          options: ['A switch that turns the motor off if it gets too hot', 'A soft starter, which gets the motor going gently', 'A variable speed drive, which can set any speed', 'A star-delta starter, which limits the current at the start'],
          answer: 'A variable speed drive, which can set any speed',
          why: 'An ordinary motor follows the grid, so it runs at about the same speed at all times. A variable speed drive makes a different frequency itself. A soft starter and a star-delta starter only help with starting; after that the motor runs at full speed.',
        },
        {
          q: 'A packaging machine must stop a product at an exact position, to a tenth of a millimetre, many times a minute. Which kind of drive fits?',
          options: ['A direct-on-line motor with a position brake', 'A soft starter with a stop ramp', 'A servo with position feedback', 'A star-delta starter and a timer'],
          answer: 'A servo with position feedback',
          why: 'A servo keeps measuring where the shaft is and corrects at once if it is too far or too short. The other three do not know where the product is. A brake does stop the motor, but with a heavier product or a worn brake it stops in a slightly different place each time.',
        },
        {
          q: 'A large fan always runs at full speed. Starting it direct on line dips the plant voltage. Which device is the simplest and cheapest that solves the dip?',
          options: ['A soft starter', 'A servo drive', 'A bigger contactor', 'A larger motor'],
          answer: 'A soft starter',
          why: 'A fan starts with little load and needs no speed control, so a soft starter limits the inrush at low cost.',
        },
        {
          q: 'With a variable frequency drive you can choose the speed of a motor. Which side effects can such a drive have? Select all that apply.',
          kind: 'all',
          options: ['It raises the starting current to 6 to 8 times the rated current', 'It draws its current in bursts and so pollutes the power supply', 'Fast switching can drive current through the motor bearings, which then get pitted', 'With a drive, screened cables and filters are no longer needed', 'It saves as much on a constant torque load as on a fan'],
          answers: ['It draws its current in bursts and so pollutes the power supply', 'Fast switching can drive current through the motor bearings, which then get pitted'],
          why: 'The bursts of current give harmonics: extra waves that heat cables and transformers. A grounding ring or an insulated bearing helps against bearing currents. Screened cables and sometimes filters do belong with it. Starting is gentle, without a high inrush. And on a conveyor you save much less than on a fan.',
        },
      ],
      practice: [
        {
          q: 'You can connect an electric motor in four ways, from simple to expensive. What do you get with each way?',
          kind: 'match',
          pairs: [
            ['Straight onto the grid', 'Cheap, but at the start a jolt of 6 to 8 times the normal current'],
            ['With a soft starter', 'A gentle start, then simply full speed'],
            ['With a variable speed drive', 'Any speed you want, also for hours on end'],
            ['As a servo motor', 'Stopping in exactly the right place, thanks to a sensor on the shaft'],
          ],
          why: 'Do not choose more than you need. A small pump can go straight on the grid. If the start gives a jolt or a voltage dip, a soft starter is enough. If the speed must change during the work, you need a variable speed drive. And only when position counts to the millimetre does a costly servo pay off.',
        },
      ],
      situation: {
        scene: 'You’re at a food client. A machine builder proposes VFDs on all 25 conveyor motors of a new line, “for flexibility”, adding €40,000 to the quote.',
        ask: 'What do you ask?',
        model: 'Which conveyors actually need to change speed in operation, for example to balance the line or for different products, and which run at one fixed speed? For the fixed ones, a direct start or a soft starter may do. What about the harmonics of 25 drives on our supply, and who maintains them? Can the quote show the drives as an option per conveyor?',
        rubric: [
          'Asks which conveyors really need variable speed',
          'Suggests simpler starting for fixed-speed conveyors',
          'Raises side effects and maintenance, and asks for an itemised option',
        ],
      },
      sayIt: 'Explain to a project manager in 60 seconds the difference between a soft starter, a VFD and a servo drive.',
      terms: [
        { term: 'Direct on line (DOL)', def: 'Switching a motor straight onto the grid; 6 to 8 times rated current at start.' },
        { term: 'Contactor', def: 'An electrically operated heavy-duty switch that connects a motor to the supply.' },
        { term: 'Soft starter', def: 'Ramps up the voltage to cut inrush current and jolt; does not change running speed.' },
        { term: 'Star-delta starter', def: 'Starts a motor in star at about a third of the DOL current and torque, then switches to delta.' },
        { term: 'VFD', def: 'Variable frequency drive: changes the motor speed by changing the supply frequency.' },
        { term: 'Servo drive', def: 'A drive with position feedback from an encoder that controls position and speed precisely.' },
      ],
    },
    {
      id: 'eng.power.vfd',
      gist: 'A VFD saves on a centrifugal pump or fan, where power falls with roughly the cube of speed, but hardly at constant torque.',
      title: 'VFDs and energy: where they save',
      pre: [
        {
          lintOk: 'A quarter is the right factor for the pressure; mixing up the pump laws is what this question tests.',
          q: 'A pump runs at half its speed, set by a variable frequency drive. Roughly what happens to its flow?',
          options: ['It stays the same', 'It drops to about half', 'It drops to about a quarter', 'It drops to about an eighth'],
          answer: 'It drops to about half',
          why: 'With each turn the impeller moves about the same amount of water. So if it runs half as fast, about half as much comes out. A quarter and an eighth belong here too, but for something else: the pressure drops to a quarter and the power to an eighth. That is why running slower saves so much.',
        },
      ],
      parts: [
        {
          id: 'loadtype',
          title: 'Variable or constant torque',
          teach: [
            'Whether a VFD saves energy depends on the load. A variable torque load, a centrifugal pump or fan, needs much less torque at low speed, so its power falls steeply with speed.\n\nA constant torque load, a conveyor, a positive displacement pump, a mixer or a screw compressor, needs about the same torque at every speed; its power falls only in proportion to speed. Slowing it saves little unless the work itself shrinks.',
          ],
          why: [
            'For a pump or fan the resistance grows with the square of the flow, so at low speed far less torque is needed. A belt or mixer must overcome the same friction or mass at every speed.',
          ],
          simpler: [
            'A full wheelbarrow takes about the same force however slowly you walk. Walking into the wind gets much heavier the faster you go. A belt or mixer is the wheelbarrow, a fan or pump is the wind: walking slowly, the wind asks much less.',
          ],
          ask: ['r1'],
        },
        {
          id: 'affinity',
          title: 'The affinity laws',
          teach: [
            'For a centrifugal pump or fan, the affinity laws say: flow scales with speed, head with speed squared, and power with speed cubed. At 80% speed you get 80% flow, 64% head and about 51% power.\n\nHead is the pressure the pump makes, expressed as metres of liquid. Pumps that must lift liquid or push against a fixed pressure save less; Pumps, flow and heat explains this static head and shows the pump curves.',
          ],
          why: [
            'The flow follows the speed. The pressure follows the square, because it comes from the speed of the fluid at the impeller’s edge. Power is flow times pressure, so the cube.',
          ],
          simpler: [
            'A handheld fan on a warm day: wave it slowly and you feel little wind and it takes hardly any effort. Wave it faster and more air comes, and your arm has to work much harder, far more than the difference in speed suggests.',
          ],
          ask: ['r0'],
        },
        {
          id: 'throttle',
          title: 'Throttling or speed control',
          teach: [
            'The alternative to a VFD is throttling: closing a valve, or a damper on a fan, to cut the flow while the motor keeps full speed. The valve burns the extra head as loss.\n\nA savings estimate needs a load profile: how many hours a year at each flow. Count drive losses of about 3%, and remember that the cube law is optimistic: at low speed motor and pump efficiencies drop too.',
          ],
          why: [
            'Throttling keeps the pump at full speed and lets the valve take away the excess pressure, so the valve burns that energy as heat. A drive makes the pump itself produce less pressure, so less energy goes in.',
          ],
          simpler: [
            'Whoever drives slower with one foot on the gas and one on the brake works against themselves and the brakes get hot. Giving less gas does the same job with far less energy. Throttling is the brake, a drive is giving less gas.',
          ],
          example: {
            kind: 'worked',
            text: 'A ventilation fan draws 45 kW at full flow. It runs 3,000 hours a year at full flow and 3,000 hours at 70% flow, set with a damper. With the damper it still takes about 85% of full power at 70% flow: about 38 kW. With a VFD it would take about 16 kW there, including drive losses. That is a difference of about 67,000 kWh a year.\n\nAt full flow the drive adds 3% losses: about 4,000 kWh. The net saving is about 63,000 kWh, roughly €9,450 a year at €0.15. A €12,000 drive pays back in about 1.3 years.',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'constant',
          title: 'Constant torque: other gains',
          teach: [
            'On constant torque loads a VFD earns its place differently: gentle starts, speed matched to the line, less mechanical wear, fewer jams. Those are real gains, but not energy.\n\nOn compressed air, a variable-speed compressor follows the demand instead of running unloaded; level 3 of the fluid power topic covers that. Experts argue over minimum speeds: set too high, the drive saves almost nothing; set too low, a pump can stop delivering.',
          ],
          why: [
            'With constant torque the motor must deliver the same force at every speed, so power falls only in proportion to speed. The gain is then a gentler start and a speed that fits the line.',
          ],
          simpler: [
            'Kneading dough takes the same force per stroke at any pace, so kneading slower saves you little. But you can start gently and match your pace to the colleague next to you. That saves jolts and wear, but not energy.',
          ],
          ask: ['r4'],
        },
        {
          id: 'mistakes',
          title: 'The usual mistakes',
          teach: [
            'The common failures: a drive left at 50 Hz all year; a bypass switched on during a fault and never switched back; a pressure setpoint set high “to be safe”; and the old throttle valve still half closed in front of the pump.\n\nPayback time on a fan or pump with varying flow is often quoted at a few years or less, but only with a measured load profile. A sharp question: “Show me the speed trend for a normal week.”',
          ],
          why: [
            'A drive saves only if it actually lowers the speed; at full speed or in bypass everything runs as before the purchase, plus its own loss. A half-closed valve eats the gain again.',
          ],
          simpler: [
            'A gym membership only works if you go. A drive that stays at full speed all year is such a membership: it costs money and you notice nothing. So check that it is actually used.',
          ],
          ask: ['r2'],
        },
      ],
      said: 'What engineers say: “That fan’s on a damper half the day. Put a drive on it and take the damper out. On the conveyor a drive won’t save you a thing.”',
      recall: [
        {
          q: 'A fan goes from full speed to 60% speed. According to the rules of thumb for fans (the affinity laws), roughly what happens to its power?',
          hint: 'Less speed means less flow and less pressure at the same time. What does that do to power, which needs both?',
          options: ['It falls to 60%, in proportion to the speed', 'It falls to about 36%, with the square of the speed', 'It falls to about 22%, with the cube of the speed', 'It stays the same, although the flow does fall'],
          answer: 'It falls to about 22%, with the cube of the speed',
          why: 'The power of a fan falls with the cube of the speed: at 60% speed a little over a fifth is left.',
        },
        {
          q: 'A variable speed drive lets a motor run slower when less is needed. A factory can buy one. On which of these machines does it usually save the most power?',
          options: ['A conveyor that is full day and night', 'A pump that has to keep giving the same amount', 'A fan that often has to give less air', 'A mixer that has to run at one fixed speed'],
          answer: 'A fan that often has to give less air',
          why: 'A fan asks for much less at a lower speed: at 80% only about half the power. The other three have to do the same thing all the time. So they cannot slow down, and then a drive has little to gain.',
        },
        {
          q: 'Two years ago a pump got a drive that can let it run slower when less water is needed. Yet the electricity bill has not gone down. What do you check first?',
          options: ['Whether the pump still runs at full speed all the time', 'Whether the motor is of an efficient class', 'Whether the inside of the pump has worn down', 'Whether the cable to the drive is well shielded'],
          answer: 'Whether the pump still runs at full speed all the time',
          why: 'A drive only saves when it makes the pump run slower. Sometimes it is left at full speed after fitting and the old valve simply keeps controlling. Then the pump uses just as much, and the loss of the drive comes on top. Look at the speed over the last few weeks.',
        },
        {
          q: 'For half the year a fan has to deliver just 70% of its air. That can be done with a damper in the duct or a variable-speed drive on the motor. Why does the damper cost much more power?',
          hint: 'Both give the same 70% flow. Ask how each one gets there, and what the motor is doing meanwhile.',
          options: ['With the damper the motor runs on at full speed', 'The damper makes the motor run heavier than normal', 'The drive uses no power itself, the damper does', 'The damper lets less air through than the drive'],
          answer: 'With the damper the motor runs on at full speed',
          why: 'With a damper the motor simply runs on at full speed, and the extra pressure is lost in the damper. A drive does not even make that pressure: it lets the fan run slower. The power then falls with the cube: at 70% speed about a third is left.',
        },
        {
          q: 'Some machines ask the same force of the motor whether they turn slowly or fast (constant torque). Others turn much more easily when slow. Which belong to the first group? Select all that apply.',
          kind: 'all',
          options: ['A centrifugal pump, which flings water away', 'A conveyor, which moves boxes', 'A positive displacement pump, which pushes fixed portions', 'A fan, which blows air through a hall at speed', 'A mixer, which kneads thick dough', 'A screw compressor, which compresses air'],
          answers: ['A conveyor, which moves boxes', 'A positive displacement pump, which pushes fixed portions', 'A mixer, which kneads thick dough', 'A screw compressor, which compresses air'],
          why: 'A box on a belt is just as heavy slowly as fast. Water and air that you fling away give far less resistance at low speed. That is why a speed drive saves so much on a fan or a centrifugal pump, and much less on a conveyor.',
        },
      ],
      practice: [
        {
          q: 'A fan always runs flat out, while less air is often needed. You estimate whether a drive that lets it run slower pays for itself. Put the steps in order.',
          kind: 'order',
          items: ['Measure for how many hours a year much, average and little air is needed', 'Look up the power for those three situations, with and without the drive', 'Subtract from that difference what the drive uses itself, about 3%', 'Divide the purchase price by the yearly saving that is left'],
          why: 'A drive saves only in the hours when less water or air is needed, so you must know those hours first. Then you compare what a valve and a drive cost at those moments. The drive also uses something itself; leave that out and the payback time looks too good.',
        },
      ],
      situation: {
        scene: 'At a chemicals plant the energy team wants VFDs on 30 motors. The list mixes cooling-water pumps, extraction fans, conveyors and two screw compressors. The budget allows ten.',
        ask: 'How do you help them choose the ten?',
        model: 'Start with the variable torque loads, pumps and fans, whose flow varies or that are throttled now: ask for the valve or damper positions and running hours. Conveyors save little energy from a drive. For the compressors, check whether one already has variable speed and how often they run unloaded. Then rank by measured kWh saving and payback, and for pumps check how much of the head is static.',
        rubric: [
          'Separates variable torque from constant torque loads',
          'Asks for throttle positions, hours and a load profile',
          'Ranks by measured savings and flags static head on pumps',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why a VFD saves a lot on a fan and almost nothing on a conveyor.',
      terms: [
        { term: 'Variable torque load', def: 'A load such as a centrifugal pump or fan whose torque falls with speed, so its power falls steeply when slowed.' },
        { term: 'Constant torque load', def: 'A load such as a conveyor or positive displacement pump that needs about the same torque at every speed.' },
        { term: 'Affinity laws', def: 'Flow scales with speed, head with speed squared, power with speed cubed.' },
        { term: 'Throttling', def: 'Closing a valve to reduce flow; the pump keeps full speed and the valve burns the extra head.' },
      ],
    },
    {
      id: 'eng.power.harmonics',
      gist: 'Ordinary VFDs draw current in pulses and put harmonics on the grid; measure voltage THD at the main board before you buy filters.',
      title: 'Harmonics and other side effects of drives',
      pre: [
        {
          q: 'The current from the grid goes back and forth 50 times per second, as a neat wave. Equipment such as variable speed drives distorts that wave. Electricians then say there are harmonics on the network. What are those?',
          hint: 'The word comes from music: think of the overtones that sit above a basic note.',
          options: ['Short drops in the voltage when a large motor starts', 'Extra waves that go, for example, 5 or 7 times as fast as 50 Hz', 'A slow drift of the 50 Hz to slightly more or less', 'Energy that a drive gives back to the grid when braking'],
          answer: 'Extra waves that go, for example, 5 or 7 times as fast as 50 Hz',
          why: 'You can see a distorted wave as the neat wave with faster ripples on top, for example at 250 or 350 Hz. They do no useful work, but they do make cables and transformers warmer. The name comes from music, where overtones sound along above a base note.',
        },
      ],
      parts: [
        {
          id: 'source',
          model: { id: 'eng.power.harmonics.source', after: 0 },
          title: 'Where harmonics come from',
          teach: [
            'A standard drive starts with a six-pulse diode rectifier, which turns AC into DC. It draws current in short pulses instead of a smooth wave. That current contains harmonics: the 5th at 250 Hz, the 7th at 350 Hz, then the 11th and 13th.\n\nTHD (total harmonic distortion) puts them in one number: the harmonic part as a percentage of the 50 Hz part. A six-pulse drive with a choke typically draws current at roughly 30 to 45% THD; without one, far more.',
          ],
          why: [
            'A diode bridge conducts only when the grid voltage exceeds the DC link voltage, so the current comes in short bursts near the peaks. Such a distorted wave consists of sine waves at multiples of 50 Hz: the harmonics.',
          ],
          simpler: [
            'A tuning fork gives one pure note. A sharp clap of the hands sounds messy, because many notes are in it at once. In the same way a current in short bursts holds, next to the ordinary rhythm, higher tones: the harmonics.',
          ],
          ask: ['r0'],
        },
        {
          id: 'effects',
          title: 'What they do on the grid',
          teach: [
            'Harmonic currents flowing through the transformer distort the voltage for every user on it. Transformers and cables run hotter, sensitive controls trip, and capacitor banks can resonate, as the power factor lesson showed.\n\nVoltage limits: EN 61000-2-4 sets a compatibility level of 8% voltage THD for industrial networks (class 2), and IEEE 519 also allows 8% at 1 kV or below, with 5% for any single harmonic.',
          ],
          why: [
            'Harmonic currents have higher frequencies, and over the impedance of cables and transformer they cause voltage drops at those frequencies. Together these distort the voltage for everyone on the same grid, and higher frequencies heat more through eddy currents.',
          ],
          simpler: [
            'Someone drumming in the middle of a square makes everyone on the square listen, even those who have nothing to do with it. A drive that distorts the voltage bothers everything on the same transformer in the same way.',
          ],
          ask: ['r2'],
        },
        {
          id: 'ieee',
          title: 'IEEE 519 and the fixes',
          teach: [
            'IEEE 519 judges the plant at the point of common coupling (PCC): where the plant meets the grid operator’s network, not at each drive. Its current limits depend on how strong the grid is there; a weak connection gets the tightest: 5% of the plant’s maximum demand current.\n\nCures in rising price: a line reactor or DC choke, a coil that smooths the current; 12- or 18-pulse rectifiers; passive or active filters; and an active front end (AFE), a drive input built from transistors, typically under about 5% current THD.',
          ],
          why: [
            'Other customers only see what arrives at the common connection point, not what happens in your plant, so that is where it is measured. The weaker the grid, the more distortion the same current causes, hence the strictest limit.',
          ],
          simpler: [
            'A factory that discharges waste water is checked at the pipe where it enters the river, not at every tap in the building. The standard measures where the plant touches the grid in the same way. A small stream is polluted sooner than a wide river, like a weak grid.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'cable',
          title: 'Cable spikes and bearing currents',
          teach: [
            'Fast switching causes two more problems. With long motor cables the voltage peaks at the motor terminals can almost double, stressing the winding insulation.\n\nAnd bearing currents: currents that find their way to earth through the motor bearings, sparking across the grease film until the races show a washboard pattern called fluting. Fixes: an insulated bearing at the non-drive end, a shaft grounding ring, symmetrical shielded cable and correct earthing, as IEC TS 60034-25 on drive-fed motors describes.',
          ],
          why: [
            'Cable and motor do not match electrically, so the fast voltage pulse bounces back at the motor and adds up: the peak almost doubles. The steep edges also drive a small current through the bearings.',
          ],
          simpler: [
            'Waves that hit a harbour wall splash higher than on open sea. In the same way the voltage pulse runs over a long cable into the motor terminals, and the peak there becomes higher than at the start of the cable.',
          ],
          ask: ['r3'],
        },
        {
          id: 'measure',
          title: 'Measure before you buy filters',
          teach: [
            'Experts say measure before you buy filters. A power quality analyser at the main switchboard for a week shows the real voltage THD; harmonics from many drives partly cancel, and filters sized on nameplate power are often too big.\n\nThe usual failure: drives added one project at a time until the voltage distortion crosses the limit and something unrelated starts to trip. A sharp question: “What is the voltage THD at our main board now, and what will the new line add?”',
          ],
          why: [
            'Harmonics of different drives are not exactly in phase, so they partly cancel each other. The total is often smaller than the sum of the nameplates, and only a measurement shows how much really remains.',
          ],
          simpler: [
            'Singers in a choir do not come in exactly together: their voices reinforce and weaken each other. So the sound is not the sum of all voices apart. Only when you measure in the hall do you know how loud it really is.',
          ],
          example: {
            kind: 'faded',
            text: 'A plant has a 1,600 kVA transformer feeding 900 kW of six-pulse drives. A week of measurements shows 6.8% voltage THD at the main switchboard. A new line will add 600 kW of drives; a rough estimate puts the voltage THD at about 11%, above the 8% compatibility level. The 400 kvar capacitor bank is not detuned and has blown fuses twice this year.',
            ask: 'What do you specify for the new line and for the bank, and what do you do after start-up?',
            reveal: 'Real distortion depends on cancellation and the grid, so it needs a study, but the direction is clear.\n\nSpecify low-harmonic drives (AFE or an active filter) for the new line, replace or detune the capacitor bank (reactors tuned below the 5th harmonic), and measure again after start-up.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What electricians say: “We’re at seven percent THD on the main board already. Another line of six-pulse drives and we’re over. Those need an active front end.”',
      recall: [
        {
          q: 'A variable speed drive does not draw a neat wave from the grid, but bursts of current. How badly the wave is distorted is given as a percentage: the THD. For this drive a meter shows 40%. What does that mean?',
          hint: 'A THD compares one part of the current with another. Which two parts, and what would a clean wave score?',
          options: ['The wave is almost neat, because 60% of the current is fine', 'The distortion is large: it is 40% of the neat 50 Hz current', 'The drive loses 40% of the current it takes in as heat', 'The drive uses 40% of its current to make the motor turn'],
          answer: 'The distortion is large: it is 40% of the neat 50 Hz current',
          why: 'A pure wave has a THD of 0%. At 40% a good deal of extra current flows along with the neat current; it brings nothing but does heat cables and transformer. It is not an efficiency: a drive with such a THD can still pass on about 97% of the energy.',
        },
        {
          q: 'The drives in a plant distort the current (harmonics). Other companies on the same grid can suffer from that. The standard IEEE 519 therefore sets limits. At which point do you check whether the plant meets them?',
          options: ['At the input of the drive that draws the most current', 'Where the plant is connected to the public grid', 'At the motor that is furthest from the switchboard', 'Inside a drive, where the current is converted'],
          answer: 'Where the plant is connected to the public grid',
          why: 'That place is called the point of common coupling: from there you share the grid with others. Close to one drive the distortion is always larger, but on the way it is diluted by all the other consumption. That does not mean everything inside is fine; measure there too if something gets warm.',
        },
        {
          q: 'Drives send extra current vibrations into the network, mainly at 250 Hz: five times the 50 Hz of the grid. The capacitors of a plant happen to amplify exactly those vibrations of 250 Hz. Why is that dangerous?',
          options: ['The current through the capacitors then rises far too high', 'The capacitors then draw their full power from the grid', 'The drives then start using more reactive current than normal', 'The drives then start switching faster, which wrecks the insulation'],
          answer: 'The current through the capacitors then rises far too high',
          why: 'A small vibration grows into a large current, like a swing that you push in the right rhythm: resonance. Fuses blow and capacitors can swell. Have a specialist put coils in front of the capacitors; their rhythm is then no longer near 250 Hz.',
        },
        {
          q: 'A motor is fed by a variable speed drive. Its bearing shows a pattern of ridges, like a washboard. That is because small currents run from the shaft through the bearing. What removes the cause?',
          options: ['Greasing the bearing twice as often with the same grease', 'Making the drive switch faster, so that the motor runs more quietly', 'Choosing a motor that is one size larger, with larger bearings', 'A bearing that blocks current, or a ring that carries it away'],
          answer: 'A bearing that blocks current, or a ring that carries it away',
          why: 'The currents burn pits into the metal, and those grow into ridges (fluting). An insulated bearing blocks most of the current; a grounding ring on the shaft gives it an easier way out. A new ordinary bearing fails in the same way. Faster switching gives such currents more often.',
        },
        {
          q: 'The drives in a plant distort the current (harmonics). A supplier wants to sell expensive filters for that. What is it wise for the plant to do before it buys? Select all that apply.',
          kind: 'all',
          options: ['Measure for a week at the main switchboard', 'Record how distorted the voltage is there now', 'Order filters for the combined power of the drives', 'Ask how much distortion a planned new line will add', 'Install extra capacitors to bring the distortion down'],
          answers: ['Measure for a week at the main switchboard', 'Record how distorted the voltage is there now', 'Ask how much distortion a planned new line will add'],
          why: 'It may not be so bad: the distortion of different drives partly cancels out, so adding it up gives filters that are too large. With a measurement beforehand you can also prove later that a filter helps. Capacitors do not make the wave neater and can even amplify the vibrations.',
        },
      ],
      practice: [
        {
          q: 'A report on the power quality of a plant contains four technical terms. What does each mean?',
          kind: 'match',
          pairs: [
            ['THD', 'How strongly the wave is distorted, in percent'],
            ['Point of common coupling', 'The place where the plant joins the public grid'],
            ['Active front end', 'A drive input that draws an almost neat wave'],
            ['Fluting', 'Ridges in a bearing caused by small currents'],
          ],
          why: 'This is how you read such a report: if the THD at the point of common coupling is too high, others can suffer. An active front end tackles that at the source, but costs more than an ordinary drive. Fluting is a different problem: it arises between the drive and the motor.',
        },
      ],
      situation: {
        scene: 'At a meat-processing plant, PLCs and scales reset at random since a new freezer line with twelve drives went live. The machine builder says the drives meet their CE requirements and the problem is “the plant’s grid”.',
        ask: 'What do you ask?',
        model: 'Can we put a power quality analyser on the main board and the freezer line’s feeder for a week, before and with the line running? What voltage THD do we see against the 8% level, and which harmonics? Are the drives’ cables shielded and earthed as their manual says, and is there a capacitor bank that might resonate? CE covers the drive alone; the installation is shared. Then agree the fix, choke, filter or AFE, on data.',
        rubric: [
          'Proposes measuring voltage THD and harmonics at the main board and feeder',
          'Checks installation: shielded cables, earthing, capacitor bank resonance',
          'Separates the drive’s CE compliance from the installation and decides on data',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds what harmonics are, why drives make them, and why they can upset equipment elsewhere in the plant.',
      terms: [
        { term: 'Harmonics', def: 'Currents or voltages at whole multiples of 50 Hz, such as 250 and 350 Hz, that distort the wave; drives are a main source.' },
        { term: 'THD', def: 'Total harmonic distortion: the harmonic part of a current or voltage as a percentage of the 50 Hz part.' },
        { term: 'Point of common coupling', def: 'Where a plant connects to the grid operator’s network; IEEE 519 judges distortion there. Short: PCC.' },
        { term: 'Line reactor', def: 'A coil in front of a drive, or a DC choke inside it, that smooths the current and lowers harmonics.' },
        { term: 'Active front end', def: 'A drive input built from transistors instead of diodes; it draws a near-sinusoidal current and can feed energy back. Short: AFE.' },
        { term: 'Bearing currents', def: 'Currents from a drive that pass through the motor bearings to earth and damage the races.' },
      ],
    },
    {
      id: 'eng.power.drivesystem',
      gist: 'Specify a drive system on torque and duty, not only kW; also consider regenerated energy, STO (not an isolation) and the EMC category.',
      title: 'Specifying a drive system',
      pre: [
        {
          q: 'A conveyor motor on a variable speed drive runs for hours at 25% speed and full torque. It overheats. What is the most likely cause?',
          options: ['The drive feeds it too high a voltage', 'Harmonics heat the rotor bars too much', 'Its fan, on the shaft, cools far less', 'The overload relay is set far too low'],
          answer: 'Its fan, on the shaft, cools far less',
          why: 'A standard motor cools itself with a fan on its own shaft. At a quarter of the speed that fan blows very little. Full torque still takes the full current, so the heat keeps coming. A separate fan with its own small motor solves that.',
        },
      ],
      parts: [
        {
          id: 'standard',
          title: 'Standards and drive efficiency',
          teach: [
            'IEC 61800 is the standard family for adjustable speed drives. Part 9-2 gives efficiency classes for the drive alone, IE0 to IE2, and IES classes for the motor and drive together, IES0 to IES2.\n\nThe EU motor regulation (EU) 2019/1781 has required drives from 0.12 to 1,000 kW to meet IE2 since July 2021. Ask suppliers for losses at the operating points the machine will really see, not only at full load.',
          ],
          why: [
            'A drive loses a fixed part (switching, cooling) and a part that grows with the current. At part load the fixed part weighs more, so efficiency at full load says little about real use.',
          ],
          simpler: [
            'Heating a swimming pool costs a lot even when only a few people swim: per swimmer it is then far more expensive than in a busy pool. A drive is like that: its fixed loss weighs heavily when there is little work to do.',
          ],
          ask: ['r3'],
        },
        {
          id: 'sizing',
          title: 'Choosing a drive on torque',
          teach: [
            'Size a drive on torque and duty, not on kW alone. What load type is it, how much overload must it carry, often about 110% for a minute in normal duty and 150% in heavy duty, over what speed range, and for how long at low speed?\n\nA motor running long at low speed and full torque needs a separately powered cooling fan. With long cables or high voltages, specify motor insulation suited to drives (IEC TS 60034-25 gives guidance) or a filter at the drive.',
          ],
          why: [
            'The drive must be able to deliver the motor’s current without overheating. A heavy start or short overload needs far more current than the rated one, so you choose on the current the job demands.',
          ],
          simpler: [
            'A bridge with a weight limit is chosen for the heaviest vehicle that will cross it, not for the average. You choose a drive on the heaviest current the work needs in the same way, not only on the kW on the plate.',
          ],
          ask: ['r2'],
        },
        {
          id: 'regen',
          title: 'Braking and regeneration',
          teach: [
            'When the load drives the motor, a hoist lowering or a heavy flywheel slowing down, the energy flows back into the drive. A braking resistor turns it into heat. A regenerative drive, usually an active front end, feeds it back to the plant supply.\n\nRegeneration pays where braking is frequent and large: hoists, cranes, test benches, long downhill conveyors. For a fan that coasts down once a day, a resistor is fine.',
          ],
          why: [
            'A lowering load or a slowing flywheel drives the motor, which then acts as a generator. The energy flows into the DC link, where the voltage rises. A resistor burns it off, a regenerative front end returns it.',
          ],
          simpler: [
            'A crane lowers a load and the load pulls the cable and the motor along. Instead of letting the brake get hot, you can use the motor as a dynamo to make current. A resistor is the brake that turns it into heat; regenerating is the dynamo that sends the current back.',
          ],
          ask: ['r1'],
        },
        {
          id: 'sto',
          title: 'STO is not isolation',
          teach: [
            'Safe torque off (STO, IEC 61800-5-2) cuts the power that makes torque, so the motor cannot drive the machine. Machine builders use it in safety functions rated to ISO 13849 or IEC 62061.\n\nSTO is not isolation: the drive stays connected and its DC link capacitors stay charged for minutes after switch-off; the label gives the waiting time. For work on the motor or drive you still lock out and prove dead, as Safety on the floor and in the substation describes under NEN 3140.',
          ],
          why: [
            'The motor gets torque from current in its windings, and switches in the drive control that current. STO safely blocks their control signals, so no rotating field can arise. The input and the DC link stay live.',
          ],
          simpler: [
            'If you switch a lamp off at the switch, it gives no light, but the wires in the wall are still live. Whoever replaces the fitting turns the circuit off. STO is that light switch: the motor gets no force, but the drive itself is still under voltage.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'emc',
          title: 'EMC category and spares',
          teach: [
            'The EMC category in IEC 61800-3 says where a drive may be used: C1 in homes, C2 also near homes and offices, if a professional installs it, C3 on industrial networks, C4 for large special systems. A C3 drive on a supply shared with offices can cause trouble.\n\nFor the plant: standardise on a few drive models for spares and skills, and keep parameter backups. A sharp question: “When this drive dies at 3 a.m., who has the parameters and a spare?”',
          ],
          why: [
            'A drive switches fast and so sends out high-frequency interference through cables and air. An office or home with sensitive equipment tolerates less of it than a factory, so the allowed interference depends on where the drive stands.',
          ],
          simpler: [
            'A nightclub may play louder music on an industrial estate than in a residential area, where people want to sleep. In the same way the place decides how much interference a drive may give: it is about the neighbours who could suffer from it.',
          ],
          example: {
            kind: 'faded',
            text: 'A machine builder quotes a new palletising cell with 12 drives. All are sized for heavy duty at 150%, including three fans. A 15 kW hoist lowers loads about 40% of its 4,000 running hours, with braking resistors specified: that burns at most about 24,000 kWh a year, roughly €3,600. STO is not mentioned. One motor sits 120 m from its drive.',
            ask: 'What do you ask about in the quote?',
            reveal: 'Enough for a quote for a regenerative drive on the hoist; in practice it is less because of losses and partial loads.\n\nAsk also: normal duty for the fans; how the safety functions use STO and which ISO 13849 level they reach; a filter or inverter-rated insulation for the 120 m cable; the drive models, spares and parameter backups.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Heavy duty on a fan? That’s just a bigger drive for nothing. Put the money in a regen unit on the hoist and an output filter on that long run.”',
      recall: [
        {
          q: 'STO (safe torque off) is a safety function inside a drive. What does the drive do when a machine builder’s circuit calls on STO?',
          hint: 'Ask what a drive can change with its own electronics, without any extra switch or brake.',
          options: ['It isolates the motor so that work can start', 'It brakes the motor with full torque', 'It discharges the capacitors in the DC link', 'It switches off the power that makes torque'],
          answer: 'It switches off the power that makes torque',
          why: 'STO stops the drive from making torque; it is not isolation, and the drive stays live.',
        },
        {
          q: 'A hoist lowers heavy loads all day. The load going down then pushes the motor round, which keeps producing a lot of energy. Which choice suits that energy?',
          options: ['A braking resistor, which turns the energy into heat', 'A drive that feeds the energy back into the grid', 'A soft starter, which lowers the load more gently', 'A heavier motor, which absorbs the energy itself'],
          answer: 'A drive that feeds the energy back into the grid',
          why: 'A motor that is pushed round produces electricity, like a bicycle dynamo. If that happens all day, it is a waste to burn it off: the drive sends it to the plant grid. If a machine brakes only once a day, a resistor is cheaper and good enough. A soft starter only helps with starting and stopping.',
        },
        {
          q: 'A machine builder chooses heavy-duty drives everywhere, which can take 150% current for a while. Also for cooling water pumps, which start light and are rarely overloaded. What do you ask him?',
          options: ['Whether a lighter, cheaper version is enough for the pumps', 'Whether the drives of the pumps can also run at 60 Hz', 'Whether the pumps can get an even more efficient motor', 'Whether the cables to the drives are thick enough'],
          answer: 'Whether a lighter, cheaper version is enough for the pumps',
          why: 'The extra reserve is meant for machines that are hard to get moving, such as a full conveyor or a mixer. A pump hardly ever uses it, so you pay for nothing. The lighter version is called normal duty. Do check that the drive can handle the full current of the motor.',
        },
        {
          q: 'You are buying a variable speed drive for a pump that runs gently for most of the year. The supplier gives one efficiency: 97%, measured at full power. Why is that too little information?',
          options: ['The pump rarely runs at full power, and below that the efficiency differs', 'Different brands achieve the same at full power, so comparing does not help', 'At full power a drive loses nothing, so 97% cannot be right', 'The efficiency of a drive cannot be measured apart from the motor'],
          answer: 'The pump rarely runs at full power, and below that the efficiency differs',
          why: 'Part of the loss in a drive stays the same, however little it does. At a low load that weighs more heavily. So ask for the losses at the points where your pump really runs. The standard IEC 61800-9-2 lays down how a manufacturer states them.',
        },
        {
          q: 'A variable speed drive can disturb other equipment, such as a radio or a sensor. That is why there are four categories, from C1 (disturbs least) to C4. Where does each category belong?',
          kind: 'match',
          pairs: [
            ['C1', 'In homes, where anyone may connect it'],
            ['C2', 'In residential areas and offices, if a professional installs it'],
            ['C3', 'In a plant with its own power network'],
            ['C4', 'In very large or special installations'],
          ],
          why: 'The closer to ordinary users, the stricter the demand. In a plant, equipment can take more disturbance and homes do not share the supply. If an office does hang on the same network as a C3 drive, the equipment there can suffer. So ask what else is on the supply.',
        },
      ],
      practice: [
        {
          q: 'A machine was stopped with STO (safe torque off), so the drive makes no more torque. Now a fitter has to work on the motor. Which steps belong to that? Select all that apply.',
          kind: 'all',
          options: ['Lock out the drive and verify the absence of voltage', 'Treat the STO stop as isolation', 'Wait until the capacitors in the drive are empty, as the label says', 'Start as soon as the motor has stopped', 'Remember that the drive itself stays live'],
          answers: ['Lock out the drive and verify the absence of voltage', 'Wait until the capacitors in the drive are empty, as the label says', 'Remember that the drive itself stays live'],
          why: 'STO only takes the torque away. The drive stays connected to the grid, and the capacitors in the DC link hold a dangerous voltage for minutes more. A motor standing still says nothing about that. So lock out, wait the time on the label and measure that the voltage is really gone.',
        },
      ],
      situation: {
        scene: 'At a steel service centre the project team is about to sign a €2 million order for a new cut-to-length line. The drive specification is one line: “drives to manufacturer’s standard”.',
        ask: 'What do you want in the specification before signing?',
        model: 'Duty and overload per axis, so nothing is oversized; efficiency class IE2 as the law requires, with losses at the real operating points; braking: resistors or regeneration for the decoilers and stacker, with the energy estimated; STO and the safety levels it serves; EMC category and cable lengths with any filters; and a short list of drive models, spares and parameter backups handed over at acceptance.',
        rubric: [
          'Asks for duty, overload and efficiency at real operating points',
          'Covers braking energy and the regeneration choice',
          'Includes STO and safety levels, EMC and cables, spares and parameter backups',
        ],
      },
      sayIt: 'Explain to a project manager in 60 seconds what belongs in a drive specification beyond “manufacturer’s standard”.',
      terms: [
        { term: 'IES class', def: 'Efficiency class of a motor and drive together (IES0 to IES2), from IEC 61800-9-2.' },
        { term: 'Braking resistor', def: 'A resistor that turns the energy a load sends back into the drive into heat.' },
        { term: 'Regenerative drive', def: 'A drive that feeds braking energy back to the plant supply instead of burning it.' },
        { term: 'Safe torque off', def: 'A function in a motor drive that stops the motor from producing any turning force. The voltage is still there: to work on the motor safely you still have to isolate it.' },
        { term: 'EMC category', def: 'The class in IEC 61800-3, C1 to C4, that says where a drive may be used without disturbing other equipment.' },
      ],
    },
    // Topic: Compressed air and hydraulics
    {
      id: 'eng.power.air',
      gist: 'Compressed air is the most expensive utility: without a leak programme often 20 to 30% escapes, and every extra bar costs roughly 7% more energy.',
      film: 'eng.power.air',
      title: 'Compressed air: the expensive utility',
      pre: [
        {
          q: 'A compressor uses 100 euros of electricity. It makes compressed air for tools and cylinders. How many euros of useful work come out of that, roughly?',
          options: ['About 10 euros', 'About 40 euros', 'About 70 euros', 'About 90 euros'],
          answer: 'About 10 euros',
          why: 'Air gets hot when you compress it, as in a bicycle pump, and you usually lose that heat. On the way more is lost through leaks and pressure drops. So a leak or an open blow gun is expensive: you blow away air that you paid ten times as much electricity for.',
        },
      ],
      parts: [
        {
          id: 'cost',
          title: 'Why compressed air is costly',
          teach: [
            'Compressed air is clean and handy, which is why it is everywhere: cylinders, blow-offs (air nozzles that blow parts clean or dry), tools, valves. It is also the most expensive way to deliver energy in a plant.\n\nA compressor squeezes outside air to around 7 bar above atmospheric pressure. Most of its electricity becomes heat; only around 10% does useful work at the point of use. Heat recovery, using that heat for hot water or space heating, wins part of it back. Never blow air at skin or clothes.',
          ],
          why: [
            'When air is compressed, almost all the energy put in becomes heat, because compressing heats the air and that heat is lost before the air is used. Of what remains, some leaks or is lost on the way.',
          ],
          simpler: [
            'Pump up a bicycle tyre and the pump gets warm from compressing the air. That heat is energy you put into the air and do not get back. A compressor does the same, but much bigger, which is why compressed air is so expensive.',
          ],
          film: true,
          ask: ['r4'],
        },
        {
          id: 'leaks',
          title: 'Finding leaks: the weekend test',
          teach: [
            'Leaks are the big loss. In plants without a leak programme, often 20 to 30% of the compressor output escapes through couplings, hoses and valves.\n\nA leak test shows it: at a weekend, with production stopped, check how much of the time the compressor still runs loaded, actually compressing. That share of its output is mostly leaks. Ultrasonic detectors hear the hiss you can’t; tagging and fixing leaks is a classic quick win.',
          ],
          why: [
            'A leak lets air escape that is already compressed, and the compressor has to keep topping it up to hold the pressure. With no use it keeps running; the more leaks, the longer it stays loaded.',
          ],
          simpler: [
            'An air mattress with a leak has to be topped up again and again, and you only notice when nobody is lying on it. To find out whether it leaks, leave nobody on it and see whether it sags. A weekend test on a compressor works the same way.',
          ],
          ask: ['r0', 'r2'],
        },
        {
          id: 'pressure',
          title: 'Pressure costs energy',
          teach: [
            'Pressure costs energy. The network pressure is the pressure the compressors keep in the pipes. Each extra bar costs roughly 7% more compressor energy (estimates run from about 6 to 8%), and it makes every leak bigger.\n\nMany plants run at 7 or 8 bar because one machine needs it. Solve that machine locally (a booster, a small extra compressor for that machine; a bigger supply line; a local tank) and lower the whole network.',
          ],
          why: [
            'A compressor has to work against a higher pressure, and compressing costs more energy the higher the pressure. A higher pressure also pushes harder through every leak, so the loss rises with the pressure.',
          ],
          simpler: [
            'Blowing up a balloon is easy at the start, but the last air takes the most effort. And the tighter it is, the harder it hisses when you prick it. A higher network pressure costs more energy and leaks harder in the same way.',
          ],
          example: {
            kind: 'worked',
            text: 'A weekend test: production stopped, nothing should use air. The 75 kW compressor delivers 10 m³ of air per minute when loaded and runs loaded 40% of the time. So leaks are about 4 m³ per minute, and they run all year, 8,760 hours: 75 kW × 40% × 8,760 hours is about 263,000 kWh, roughly €39,000 a year at €0.15 per kWh, and we have not even counted the power it draws running unloaded. A leak survey and repair round typically costs a few thousand euros.\n\nThe leaks first. They cost about €39,000 a year and the repair a few thousand euros, so it pays back quickly.\n\nThen lower the pressure by 1 bar and save roughly another 7%.',
          },
          ask: ['r1', 'r3', 'c0'],
        },
        {
          id: 'quality',
          title: 'Clean and dry air',
          teach: [
            'Air must be clean and dry: water and oil damage valves and cylinders. A dryer after the compressor takes the water out, or condensate, water that condenses out of the air, collects in the pipes; filters take out oil and dust.\n\nAn FRL unit (filter, regulator, lubricator) sits before each machine: it filters again, sets the pressure the machine needs, and adds an oil mist where components ask for it. Many modern components run without the lubricator.',
          ],
          why: [
            'Compressed air picks up moisture and oil at the compressor, and water condenses when it cools in the pipe. A dryer cools the air first and separates the water, so it can no longer drop out in the pipe.',
          ],
          simpler: [
            'A cold glass in a warm room mists up on the outside: the warm air cools and gives up water. Warm compressed air in a cold pipe does the same. So take the water out first, before the air reaches the pipe.',
          ],
          ask: ['r5'],
        },
        {
          id: 'misuse',
          title: 'Misuse of air',
          teach: [
            'Inappropriate use is the third loss: open blow-offs, cooling with air, making vacuum with air, where an electric fan, blower or vacuum pump would use a fraction of the energy. Match them: a blower for the blow-off, a fan for the cooling, a vacuum pump for the vacuum.\n\nExperts argue about the best first step: more efficient compressors with variable speed, or less demand. Cutting demand is usually cheaper. The sharp question on a walk: “What is this air used for, and what could do it without compressed air?”',
          ],
          why: [
            'Compressed air is made at a high price: much of the energy is lost as heat, so a jet of it is the costliest kind of wind. A blower or fan moves air directly, and a vacuum pump just sucks.',
          ],
          simpler: [
            'You can fly to the supermarket by helicopter. It works, but a bicycle does it for a fraction of the energy. Using compressed air to blow, cool or make vacuum is that helicopter: a more efficient tool does the same job.',
          ],
          ask: ['r6'],
        },
      ],
      said: 'What engineers say: “Saturday, nothing running, and the compressor still loads forty percent of the time. That’s our leak bill.”',
      recall: [
        {
          q: 'Production is stopped, but the compressor still runs loaded regularly. What does that tell you?',
          options: ['The compressor is set to too high a pressure for this plant', 'The dryer asks for extra air at the weekend', 'Air is escaping through leaks, because nobody is using it', 'The compressor is too small for the plant'],
          answer: 'Air is escaping through leaks, because nobody is using it',
          why: 'If nothing uses air, what the compressor still delivers equals what leaks away. The more often it runs loaded, the bigger the leak.',
        },
        {
          q: 'In a plant’s compressed air system the pressure is lowered from 8 to 6 bar. What happens, roughly, to the compressor’s energy use?',
          hint: 'Think about which way the compressor work goes, and what happens to a hole in a pipe at lower pressure.',
          options: ['It drops by about 14%, and the leaks get smaller too', 'It stays the same, because the compressor delivers the same volume', 'It rises, because the compressor has to run longer', 'It drops a few percent, but the leaks stay the same size'],
          answer: 'It drops by about 14%, and the leaks get smaller too',
          why: 'Each bar costs roughly 7% compressor energy; two bar lower is therefore about 14% less, and at lower pressure less leaks away.',
        },
        {
          q: 'A plant wants to locate leaks in a hall. Which tool fits best?',
          options: ['A clamp meter around the compressor cable', 'An ultrasonic detector that hears the hissing', 'A dew point meter in the main pipe', 'A vibration meter on the compressor bearings'],
          answer: 'An ultrasonic detector that hears the hissing',
          why: 'An ultrasonic detector hears the hiss of air escaping from a leak, even in a noisy hall. Then you tag each leak and repair it.',
        },
        {
          q: 'A compressed air system runs at 8 bar. One machine needs 7.5 bar, everything else 6 bar. What is the best approach?',
          options: ['Keep the whole network at 8 bar, to be safe', 'Boost the pressure at that machine, lower the rest', 'Set the network to 7.5 bar, as that machine needs', 'Add a second compressor so 8 bar holds'],
          answer: 'Boost the pressure at that machine, lower the rest',
          why: 'The higher the pressure, the more electricity the compressor needs, and the more blows away through leaks. Now the whole plant pays that for one machine. A small booster at that machine, or a thicker pipe to it, solves it on the spot. Then the rest can go to about 6 bar.',
        },
        {
          q: 'Compressed air is clean and handy. Why does an energy specialist still look at it critically?',
          options: ['The air is too dirty for the cylinders and tools to use', 'It needs much more room than electric drives in the same plant', 'It is the costliest way to deliver energy in a plant', 'Cylinders wear faster on it than on oil'],
          answer: 'It is the costliest way to deliver energy in a plant',
          why: 'A compressor turns most of its electricity into heat, and on the way air leaks away too. Of ten euros of electricity, about one euro does useful work. Because there is a connection everywhere, compressed air also gets used where a fan or an electric motor could do it far more cheaply.',
        },
        {
          q: 'Condensed water collects in the pipes and damages valves and cylinders. What helps most?',
          options: ['A bigger compressor that delivers more air', 'A higher network pressure so the water blows away', 'A filter before the compressor on the intake', 'A dryer that takes the moisture out of the air'],
          answer: 'A dryer that takes the moisture out of the air',
          why: 'Air always contains moisture. In the compressor it gets hot and holds on to it, but in cool pipes it settles as water. A dryer takes it out before the air enters the network. A filter on the intake stops only dust, and more pressure actually gives condensation sooner.',
        },
        {
          q: 'Match each misuse of compressed air with the more efficient alternative.',
          kind: 'match',
          pairs: [
            ['Cooling with compressed air', 'A fan that blows room air past the hot part'],
            ['An open blow pipe', 'A blower: it delivers a lot of air at low pressure'],
            ['Making a vacuum with compressed air', 'A vacuum pump'],
          ],
          why: 'Compressed air is first squeezed with a lot of electricity and then released again. For cooling or blowing you do not need that high pressure: a fan or blower moves the air directly. And making a vacuum with compressed air is a detour; a vacuum pump simply does the suction itself.',
        },
      ],
      practice: [
        {
          q: 'A plant wants to spend less electricity on compressed air. In what order do you tackle it?',
          kind: 'order',
          items: ['Run a weekend test to measure the leakage', 'Repair the leaks that the test brought to light', 'Lower the network pressure by a bar, now the leaks are closed'],
          why: 'Without measuring you do not know whether leaks are the biggest problem, and you cannot prove anything afterwards. Leaks lower the pressure at the far end of the network. If you reduce the pressure before that, machines there stop. Once the leaks are sealed, there is room to go down a bar.',
        },
      ],
      situation: {
        scene: 'You’re at a plastics plant. Every afternoon the air pressure drops and machines stop. The maintenance manager wants to buy a third compressor for €60,000.',
        ask: 'What do you ask?',
        model: 'What does the compressor room deliver at a weekend with production stopped: how much is leakage? What uses the extra air in the afternoon: a shift with more machines, blow-offs, cleaning with air guns? Is the pressure dropping at the compressors or only at the far end of the network, which would point to undersized pipes or clogged filters? A leak round and a pipe check may solve it for a fraction of €60,000.',
        rubric: [
          'Asks for the leak level, for example from a weekend test',
          'Asks what drives the afternoon demand and checks inappropriate use',
          'Separates supply shortage from pressure drop in the network',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why compressed air is so expensive and where to look first.',
      terms: [
        { term: 'Heat recovery', def: 'Using the compressor’s waste heat for hot water or space heating.' },
        { term: 'Leak test', def: 'Measuring compressor load with production stopped to estimate how much air leaks away.' },
        { term: 'Network pressure', def: 'The pressure the compressors keep in the pipes; each extra bar costs roughly 7% more energy.' },
        { term: 'Dryer', def: 'Takes water out of the air after the compressor, so condensate doesn’t collect in the pipes.' },
        { term: 'FRL unit', def: 'Filter, regulator and lubricator before a machine, to deliver clean air at the right pressure.' },
        { term: 'Inappropriate use', def: 'Using compressed air where a cheaper source would do, such as open blow-offs or air cooling.' },
      ],
    },
    {
      id: 'eng.power.hydraulics',
      gist: 'In hydraulics force is pressure × piston area and speed is flow / area; also depressurise the accumulator for maintenance.',
      film: 'eng.power.hydraulics',
      title: 'Hydraulics',
      pre: [
        {
          q: 'A hydraulic cylinder has a piston area of 5,027 mm² (80 mm bore) and works at 150 bar. 1 bar = 0.1 N/mm². Roughly what force does it push with?',
          options: ['0.75 kN', '7.5 kN', '75 kN', '750 kN'],
          answer: '75 kN',
          why: '150 bar = 15 N/mm²; 15 × 5,027 = 75,405 N, about 75 kN.',
        },
      ],
      parts: [
        {
          id: 'force',
          title: 'The force of pressure',
          teach: [
            'Hydraulics uses oil under high pressure, typically 100 to 350 bar, to make large forces in a small space: presses, injection moulding machines, excavators, lifting tables.\n\nForce = pressure × piston area. 1 bar is 0.1 N/mm², so 200 bar on a piston of 100 mm bore, the inside diameter of the cylinder (area 7,854 mm²), gives about 157 kN, the weight of 16 tonnes.',
          ],
          why: [
            'Oil can hardly be compressed and pushes equally hard in all directions on every surface. A larger piston area therefore gets the same pressure on more area, and the total force is pressure times area.',
          ],
          simpler: [
            'Connect a small and a large syringe and push on the small one: the large one pushes with much more force, because the same pressure acts on a larger area. That is how a cylinder with a large piston area makes a large force.',
          ],
          film: true,
          ask: ['r0'],
        },
        {
          id: 'pump',
          title: 'Pump, valves and speed',
          teach: [
            'A hydraulic pump (gear, vane or piston type) makes the flow, the litres per minute; the load makes the pressure. Valves steer the oil. A directional valve chooses where the oil goes: out or back. A pressure relief valve caps the pressure by opening to the tank above a set value. Flow control valves set the speed.\n\nCylinder speed = flow / piston area. A worn pump or a leaking valve loses flow, and the cylinder slows down.',
          ],
          why: [
            'A pump moves a fixed volume of oil per revolution and cannot choose how much pressure that needs. The oil runs against whatever the load holds back, and only there does pressure build up, until the relief valve opens.',
          ],
          simpler: [
            'A crowd pushes against a door. Everyone keeps pushing equally, but the pressure on the door depends on how heavy the door is. If the door is open, everyone just flows through. The pump is the crowd, the load is the door.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'accumulator',
          title: 'The accumulator',
          teach: [
            'An accumulator is a vessel with a gas-filled bladder or piston that stores oil under pressure, to supply fast movements or hold pressure during a power cut. It stays pressurised after the pump stops.\n\nSo making a machine safe for maintenance includes bleeding off the accumulator, and supporting or lowering any raised load. Check that the gauge reads zero before opening anything.',
          ],
          why: [
            'Gas can be compressed and oil cannot. When the pump pushes oil into the vessel, the gas is squeezed like a spring, and the pressure stays. That is how the vessel keeps energy, even when the pump is at rest.',
          ],
          simpler: [
            'A wind-up toy monkey keeps its energy in the spring until you let go. An accumulator keeps its energy in compressed gas. Even when the room is empty the spring is still wound, so you keep your hands off the mechanism until it has run down.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'dirt',
          title: 'Dirt in the oil',
          teach: [
            'Contamination is the main enemy: most hydraulic failures trace back to dirt, water or air in the oil. Cleanliness is coded to ISO 4406 with three numbers such as 18/16/13: particle counts per millilitre above 4, 6 and 14 micrometres. One step lower roughly halves the count, so lower is cleaner.\n\nGood practice: filters chosen for a target code, sealed breathers (the air vents on the tank), oil analysis, and never topping up from an open drum.',
          ],
          why: [
            'Between the sliding parts of a hydraulic system sits only a film of oil a few micrometres thick. Particles of that size grind there like an abrasive, and water and air thin or foam the oil, so the film breaks.',
          ],
          simpler: [
            'A grain of sand in a door lock: the key still turns, but each time the grain wears the lock down a little further. A dust particle between the moving parts of a pump or valve grinds in the same way, again and again.',
          ],
          ask: ['r4'],
        },
        {
          id: 'heat',
          title: 'Heat and oil life',
          teach: [
            'Heat is the second enemy. Every pressure drop across a valve turns into heat. Oil kept above about 60 °C ages fast and seals harden; a common rule of thumb says oil life roughly halves for each 10 °C hotter.\n\nLeaks are a safety issue: a pinhole jet can inject oil under the skin, even at modest pressure. That injection injury looks like a small prick but can cost a finger or a hand: treat it as a medical emergency. Never feel for leaks by hand; use cardboard.',
          ],
          why: [
            'A valve that drops pressure makes the oil shoot through a narrow gap and that becomes heat; hot oil is thinner, leaks more and ages faster. A fine jet under high pressure is fast enough to pierce the skin.',
          ],
          simpler: [
            'Rub your hands together quickly and they get warm. Oil gets warm in the same way when it is forced through a narrow valve. The hotter the oil, the thinner it becomes and the faster the seals and the oil itself wear out.',
          ],
          example: {
            kind: 'worked',
            text: 'A press cylinder of 125 mm bore should extend fast, fed by a pump of 60 litres per minute. That piston area is about 12,272 mm², or 0.01227 m², and 60 litres per minute is 0.001 m³ per second. So the cylinder should reach about 81 mm/s. Measured: 60 mm/s, and the oil is 70 °C.\n\nAbout a quarter of the flow is not reaching the cylinder. Likely causes: a worn pump leaking internally, or a relief valve that opens too early.\n\nBoth turn the lost flow into heat, which explains the hot oil.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “The cylinder’s slow and the oil’s hot. That flow is going somewhere: worn pump or a relief valve bypassing.”',
      recall: [
        {
          q: 'An excavator lifts with cylinders into which oil is pressed. The machine must be able to lift heavier stones. What makes a cylinder stronger?',
          options: ['A pump that delivers more litres of oil per minute', 'A larger tank, so that more oil is available', 'A longer cylinder, which can extend more', 'More pressure in the oil, or a wider piston'],
          answer: 'More pressure in the oil, or a wider piston',
          why: 'The oil pushes on every bit of the piston. More pressure is pushing harder, a larger piston is more room to push on. That is how a small jack lifts a car. How much oil the pump delivers per minute only decides how fast the cylinder moves, not how strong it is.',
        },
        {
          q: 'A press is pushed down by a cylinder into which oil flows. The press moves too slowly. What does that speed mainly depend on?',
          options: ['How much oil flows in per minute, and how wide the cylinder is', 'How high the pressure of the oil in the cylinder may get at most', 'How thick and syrupy the oil in the tank of the machine is', 'How heavy the part is that the cylinder has to move'],
          answer: 'How much oil flows in per minute, and how wide the cylinder is',
          why: 'See the cylinder as a bucket you fill: the further the tap is open, the faster the level rises, and in a wide bucket it goes more slowly. The piston moves the same way. A heavier load asks for more pressure, but the oil needs just as much room, so the speed stays almost the same.',
        },
        {
          lintOk: 'Thick oil and high pressure are often linked in people’s minds; the load sets the pressure.',
          q: 'The pump of a hydraulic machine pushes oil to a cylinder that lifts a load. What does the pressure of the oil depend on?',
          options: ['How large the pump is and how fast it turns', 'How heavy the load is, until a valve opens', 'How much oil is in the tank of the machine', 'How thick the oil is that you chose'],
          answer: 'How heavy the load is, until a valve opens',
          why: 'The pump delivers only flow. Pressure appears only when something holds the oil back: the heavier the load, the harder the pump has to push. If it gets too much, the relief valve opens and the oil runs back to the tank. A larger pump makes the cylinder faster, not stronger.',
        },
        {
          q: 'A hydraulic machine has an accumulator: a vessel that stores oil under pressure. Before maintenance, the pump is switched off and locked out. What else must be done?',
          hint: 'Switching off the pump stops new oil. Think about what the vessel named in the question was built to do.',
          options: ['That is enough: the system is now safe', 'Let the pressure out of the accumulator', 'Drain the oil from the tank first', 'Replace the filters of the accumulator'],
          answer: 'Let the pressure out of the accumulator',
          why: 'An accumulator holds oil under pressure after the pump stops and can move parts or spray oil. Raised loads must also be supported or lowered.',
        },
        {
          q: 'A lab measures how clean the oil in a machine is. It gives a code, for example 18/16/13. What do you need to know about it? Select all that apply.',
          kind: 'all',
          options: ['The higher the numbers, the cleaner the oil', 'The three numbers are about coarse, medium and fine particles', 'One point lower means about half as many particles', 'The code also shows how thick and syrupy the oil is', 'Dirt in the oil is one of the biggest causes of failures'],
          answers: ['The three numbers are about coarse, medium and fine particles', 'One point lower means about half as many particles', 'Dirt in the oil is one of the biggest causes of failures'],
          why: 'Dirty oil works like sandpaper: the particles wear the pump and make valves stick. The code counts them in three sizes: larger than 4, 6 and 14 micrometres. So lower is cleaner. How thick the oil is, is not in it.',
        },
        {
          q: 'The oil in a hydraulic machine is getting too warm: from 60 to 80 °C. A rule of thumb says that oil lasts only half as long for each 10 °C extra. Roughly what is left of its life?',
          options: ['Double, because warm hydraulic oil is thinner and lubricates better', 'The same, because 80 °C is not yet warm for hydraulic oil', 'A quarter, because the life halves twice', 'Half, because the oil has become warmer'],
          answer: 'A quarter, because the life halves twice',
          why: 'The oil is 20 °C warmer: from 60 to 70 °C is the first halving, from 70 to 80 °C the second. Warm oil ages faster, turns acidic and leaves deposits in the valves. So find out where the heat comes from, a dirty cooler for example, before you simply change the oil more often.',
        },
      ],
      practice: [
        {
          q: 'Put the steps for safe maintenance on a hydraulic machine in the right order.',
          kind: 'order',
          items: ['Switch off the pump and lock it out', 'Support raised loads and bleed off the accumulator', 'Verify that the pressure gauge reads zero', 'Start the work'],
          why: 'With the pump off the machine is not yet safe. A raised load can come down, so you support that first. Then you drain the accumulator, a vessel with oil under pressure. Next you check the gauge: it must read zero before you loosen a line.',
        },
      ],
      situation: {
        scene: 'You’re at a metal-forming client. The hydraulic presses need new valves every few months, and maintenance has started buying a more expensive valve brand.',
        ask: 'What do you ask?',
        model: 'What is the oil cleanliness: is there an ISO 4406 target and an oil analysis? How is oil topped up, and are the breathers sealed? What temperature does the oil run at? Most valve failures come from dirty or hot oil, so a better valve in dirty oil fails the same way. Can we send an oil sample and check the filters before buying more valves?',
        rubric: [
          'Asks for oil cleanliness data and a target code',
          'Asks about contamination routes: topping up, breathers, filters',
          'Raises oil temperature and proposes an oil analysis before changing brands',
        ],
      },
      sayIt: 'Explain to an operations manager in 60 seconds how hydraulics makes force, and what usually kills a hydraulic system.',
      terms: [
        { term: 'Directional valve', def: 'A valve that chooses where the oil goes, for example to extend or retract a cylinder.' },
        { term: 'Pressure relief valve', def: 'A valve that caps the system pressure by opening to the tank above a set value.' },
        { term: 'Cylinder speed', def: 'Oil flow divided by piston area.' },
        { term: 'Accumulator', def: 'A vessel that stores oil under gas pressure; it stays pressurised after the pump stops.' },
        { term: 'ISO 4406', def: 'The code for oil cleanliness, three numbers such as 18/16/13; lower is cleaner.' },
        { term: 'Injection injury', def: 'Oil forced under the skin by a fine high-pressure jet; always a medical emergency.' },
      ],
    },
    {
      id: 'eng.power.airsystem',
      gist: 'Measure a compressed air system\'s specific power (kW per m³/min); unloaded running wastes energy, and drying drier than needed costs energy every hour.',
      title: 'Compressed air: compressors, controls and air quality',
      pre: [
        {
          q: 'All day a plant asks for half of the air that one compressor can deliver. Which setup usually wastes the most energy?',
          options: ['One fixed-speed compressor, which keeps running along empty', 'One well-sized compressor that adapts its speed to the demand', 'A small fixed compressor plus one that adapts its speed', 'A compressor with adjustable speed and a central controller'],
          answer: 'One fixed-speed compressor, which keeps running along empty',
          why: 'At a fixed speed a compressor cannot work at half rate. So it compresses air for a while and then runs along empty for a while: unloaded. It then still draws about a quarter to a third of its power without delivering air. If the speed adapts, most of that disappears.',
        },
      ],
      parts: [
        {
          id: 'specific',
          title: 'Specific power',
          teach: [
            'Specific power is the electrical power per unit of air delivered: kW per m³/min of free air at a stated pressure. A good screw compressor at about 7 bar needs roughly 6 to 7 kW per m³/min (US DOE material often assumes about 18 kW per 100 cfm, the same thing). Whole systems are often far worse.\n\nAt 6.5 kW per m³/min one cubic metre costs 6.5 / 60 = about 0.11 kWh, under €0.02 at €0.15. Small per m³, but plants use millions.',
          ],
          why: [
            'A compressor uses a certain number of kW to bring a given volume of air to a given pressure. Dividing by the air delivered gives the energy per cubic metre, and that number makes machines and whole systems comparable.',
          ],
          simpler: [
            'Knowing how much power a coffee machine uses in a day does not tell you if it is efficient. Only per cup can you compare machines. Specific power is such a price per cup, but per cubic metre of air.',
          ],
          ask: ['r3'],
        },
        {
          id: 'unloaded',
          title: 'Unloaded running',
          teach: [
            'Unloaded running is a fixed-speed compressor turning without compressing, waiting for the pressure to drop. It still draws roughly 25 to 35% of its full-load power. A compressor that runs half its hours unloaded wastes a lot.\n\nA VSD compressor, one with a variable speed drive, follows the demand instead. The usual best setup: fixed-speed units running fully loaded for the base, one VSD compressor trimming on top, and a master controller that sequences them.',
          ],
          why: [
            'A fixed-speed compressor lets its motor keep running and only opens a valve so that it compresses no air. The motor then turns against friction, so a good part of the power stays on while no air is delivered.',
          ],
          simpler: [
            'In an office where nobody works any more but the lights and computers stay on, a good part of the daytime use carries on. A compressor running unloaded is that office: no air comes out, but the motor keeps running. A controlled compressor switches the lights off when nobody is there.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'receiver',
          title: 'The air receiver',
          teach: [
            'An air receiver is a storage tank after the compressors. It absorbs short peaks, lets the compressors run longer, calmer cycles and keeps the pressure steady.\n\nPressure drop is the other system loss: dryers, filters and thin pipes each take some. DOE guidance says the drop from compressor to point of use should be well under 10% of the compressor pressure. Measure at the compressor and at the far end at the same time.',
          ],
          why: [
            'A vessel of air under pressure works as a buffer: peaks in demand come from the vessel instead of straight from the compressor. So it has to start and stop less often, and the pressure in the pipe stays steadier.',
          ],
          simpler: [
            'A pantry means you do not have to go to the shop for every meal. An air receiver catches peaks in the same way, so the compressor does not have to switch on and off for every short demand and the pressure in the pipe stays calm.',
          ],
          ask: ['r4'],
        },
        {
          id: 'quality',
          title: 'Air quality and dryers',
          teach: [
            'ISO 8573-1 classes air quality with three numbers: solid particles, water and oil, written like 1.4.1. Water class 4 means a pressure dew point of +3 °C, typical of a refrigeration dryer; class 2 means −40 °C, which needs a desiccant dryer that uses part of the air to regenerate itself.\n\nSpecify what each user needs. Drying the whole plant to −40 °C for one sensitive machine costs energy every hour of the year.',
          ],
          why: [
            'Drier air has to be cooled further or have its moisture taken out by a desiccant, and the lower the dew point, the more work that costs. An adsorption dryer also loses air to regenerate the desiccant.',
          ],
          simpler: [
            'Wringing out a wet sponge: most of the water comes out easily, the last bits take more and more force. Air with an ever lower dew point costs ever more energy in the same way. So do not wring everything bone dry when only one machine needs it.',
          ],
          ask: ['r2'],
        },
        {
          id: 'heat',
          title: 'Heat recovery',
          teach: [
            'Most of a compressor’s input becomes heat. Where an air-cooled screw compressor’s warm air heats a space, DOE’s fact sheet calls recovery of 80 to 90% of that heat common; heating water typically recovers 50 to 60%.\n\nISO 11011 describes how to assess a compressed air system. Experts agree on measuring first: log power, flow and pressure for one or two weeks to get the demand profile. A sharp question: “What is our specific power, and how many hours does each compressor run unloaded?”',
          ],
          why: [
            'The motor and the compressing turn almost all the energy taken in back into heat. Warm air can go straight into a room; for water a heat exchanger has to sit in between, and that always leaves something behind.',
          ],
          simpler: [
            'A baker does not let the heat of the oven blow away but warms the shop with it. The compressor makes such heat, and you can use it to warm a room or water, instead of blowing it out into the open air.',
          ],
          example: {
            kind: 'faded',
            text: 'A compressor room has two fixed-speed 90 kW screw compressors in load/unload. Two weeks of logging: demand averages 14 m³ per minute, and the two together draw 140 kW on average. That is 10 kW per m³/min. A well-run system with a VSD trim compressor reaches about 7 kW per m³/min, so 98 kW for the same air. They run about 8,000 hours a year. That is 42 kW less: about 336,000 kWh, roughly €50,000 a year at €0.15 per kWh.',
            ask: 'What do you do first: choose the trim compressor or tackle the leaks, and why?',
            reveal: 'Fix the leaks first. Then that 14 m³/min shrinks, and you size the trim compressor on what is left.\n\nOtherwise you buy a machine for air that is no longer needed.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “Ten kilowatts per cube. Half that room is running unloaded. Fix the leaks, then one VSD on trim and a controller.”',
      recall: [
        {
          q: 'Specific power is the kW needed to make 1 m³ of compressed air per minute. A compressor room as a whole measures 12; a good screw compressor at 7 bar achieves 6 to 7. What most likely causes the gap?',
          options: ['Unloaded running, leaks and poor control cost a lot of power', 'As a whole room, screw compressors simply reach about 12', 'The electricity price in the compressor room is high', 'The kW per m³/min of a room cannot be compared with that of a compressor'],
          answer: 'Unloaded running, leaks and poor control cost a lot of power',
          why: 'A whole room is often well above the value of the compressor itself. The difference sits in unloaded running, leaks, pressure and control; the electricity price plays no part in kW per m³/min.',
        },
        {
          q: 'At night hardly anyone asks for air. A fixed-speed compressor still runs on unloaded: the motor turns, but no air comes out. What does it draw in that time?',
          options: ['Almost nothing, since the compressor pumps no air', 'About its full-load power', 'About a quarter to a third of full load', 'About 5% of its full-load power'],
          answer: 'About a quarter to a third of full load',
          why: 'Even without delivering air, the motor has to turn itself and the screws. That takes roughly 25 to 35% of full power. So running on for a night costs real money. Ask whether it can switch itself off when no air is needed for a long time.',
        },
        {
          q: 'The packaging line complains about moisture in the compressed air. So an engineer wants a dryer for the whole plant that makes the air extremely dry. Such a dryer uses air itself too. What do you ask first?',
          options: ['How much air the dryer itself uses per hour', 'What the moisture costs the packaging line per year', 'Whether there is a more economical make of dryer', 'Which machines really need air that dry'],
          answer: 'Which machines really need air that dry',
          why: 'Extremely dry air costs energy every hour. If one line needs it, a small dryer at that line is enough, and the rest gets normally dried air. The consumption and the make only matter once you know how much air has to be that dry.',
        },
        {
          q: 'System A needs 6 kW to make 1 m³ of compressed air per minute, system B 9 kW. The electricity price is the same. What is right?',
          options: ['System B costs about 9% more per m³ of air', 'System B costs about half as much again per m³ of air', 'Both cost the same, they deliver the same air', 'System A costs more, because it is built more efficiently'],
          answer: 'System B costs about half as much again per m³ of air',
          why: 'This figure, kW per m³ of air per minute, is a kind of fuel use per kilometre. System B needs 3 kW more on top of 6: half as much again. So at the same electricity price the same air costs half as much more too. That lets you compare systems fairly, even if they differ in size.',
        },
        {
          q: 'A factory puts a large vessel behind its compressors in which compressed air is kept. What does it gain? Select all that apply.',
          kind: 'all',
          options: ['The air comes out of the vessel completely dry', 'If a machine briefly needs a lot of air, the vessel supplies it', 'If the compressor fails, the factory can run on for hours', 'The compressors have to switch on and off less often', 'The pressure in the pipes varies less'],
          answers: ['If a machine briefly needs a lot of air, the vessel supplies it', 'The compressors have to switch on and off less often', 'The pressure in the pipes varies less'],
          why: 'See the receiver as a small stock. If a machine briefly asks for a lot of air, it comes from the receiver and no extra compressor has to start. The pressure stays calmer. But the receiver makes no air itself: if the compressor fails, it is soon empty. And drying is the dryer’s job.',
        },
        {
          q: 'A compressor mainly makes heat. If you blow that warm air into a hall, you use about 80 to 90% of it. A plant would rather heat water with it, through a heat exchanger. How much is then usually usable?',
          options: ['Hardly any, about 10 to 20%: air is too cold for water', 'Less, about 50 to 60%: the extra step costs heat', 'The same, about 80 to 90%: the heat comes from the same air', 'More, about 100%: water takes up heat better than air'],
          answer: 'Less, about 50 to 60%: the extra step costs heat',
          why: 'The heat first has to pass from the air through a wall into the water. Part of it stays in the air and blows away. Still, water can be the better choice: a hall needs no heating in summer, while rinsing water may be needed all year.',
        },
      ],
      practice: [
        {
          q: 'A plant wants to renew its compressor room and make it more efficient. In what order do you tackle it?',
          kind: 'order',
          items: ['Measure air demand and power over a few weeks', 'Fix the leaks that show up in that measurement', 'Choose a variable-speed compressor for the demand that is left without those leaks', 'Use the running hours of that new set-up to work out whether heat recovery pays'],
          why: 'First measure what you have, then shrink the demand, and only then choose the machine. How much heat can be recovered depends on the hours the new set-up runs.',
        },
      ],
      situation: {
        scene: 'At an automotive supplier the compressor room is due for renewal. The vendor proposes three new 110 kW VSD compressors “for redundancy and savings”, based on the nameplates of the old ones.',
        ask: 'What do you ask?',
        model: 'Can we log flow, power and pressure for two weeks first, to see the real demand profile, weekends included? How much of the demand is leakage we can fix before sizing anything? Three VSD units fighting each other save little; a base load unit plus one VSD trim compressor with a master controller may fit better. What specific power does the vendor guarantee at our pressure, and is heat recovery in the offer?',
        rubric: [
          'Asks for a measured demand profile before sizing',
          'Reduces leaks and demand first',
          'Questions the control setup and asks for guaranteed specific power and heat recovery',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds what specific power is and why a compressor running unloaded is wasting money.',
      terms: [
        { term: 'Specific power', def: 'Electrical power per unit of air delivered, in kW per m³/min of free air at a stated pressure.' },
        { term: 'Unloaded running', def: 'A fixed-speed compressor turning without compressing; it still draws roughly 25 to 35% of full-load power.' },
        { term: 'VSD compressor', def: 'A compressor with a variable speed drive that matches its output to the demand.' },
        { term: 'Air receiver', def: 'A storage tank in the compressed air system that absorbs peaks and steadies the pressure.' },
        { term: 'ISO 8573-1', def: 'The standard that classes compressed air quality by particles, water and oil, written like 1.4.1.' },
      ],
    },
    {
      id: 'eng.power.fluidsafety',
      gist: 'In hydraulics and pneumatics stored energy must be gone or blocked after isolation: discharge accumulators, hold loads, prove zero pressure.',
      title: 'Fluid power: safe by design, and choosing the actuator',
      pre: [
        {
          q: 'A compressed-air machine is off: the power is cut and the main air valve is closed. Yet a cylinder without a spring still holds a clamp firmly shut. What is the likely reason?',
          options: ['The control system still operates the valve of the clamp', 'The compressor still feeds air to the clamp', 'The air in the cylinder is trapped and keeps pushing', 'A spring holds the clamp shut once the air pressure is gone'],
          answer: 'The air in the cylinder is trapped and keeps pushing',
          why: 'The valve stops new air, but the air in the cylinder cannot get out and keeps pushing, as in a pumped-up tyre. If you loosen a hose, the clamp can move suddenly and injure someone. So first secure what can move, vent, and check that the pressure is gone.',
        },
      ],
      parts: [
        {
          id: 'rules',
          title: 'Standards for fluid power',
          teach: [
            'ISO 4413 (hydraulics) and ISO 4414 (pneumatics) give the general rules and safety requirements for fluid power systems. Machine builders use them to meet the EU machinery rules: the Machinery Directive, which the Machinery Regulation (EU) 2023/1230 replaces from 20 January 2027.\n\nThe core ideas: no unexpected movement, a way to isolate and release every source of pressure, components rated for the highest pressure, and protection against hose failure.',
          ],
          why: [
            'A fluid power drive holds energy in oil or air under pressure, which can move if a hose bursts or a valve sticks. The rules force every source to be separable and drainable.',
          ],
          simpler: [
            'A trampoline has a net around it because jumping sometimes goes wrong. A fluid power machine has such rules because a hose can burst or a valve can stick. The protection has to be there before it goes wrong, not after.',
          ],
          ask: ['r4'],
        },
        {
          id: 'stored',
          title: 'Stored energy',
          teach: [
            'Stored energy is what remains after isolation. In fluid power: accumulators, which ISO 4413 expects to discharge automatically or be safely isolated at shutdown; pressure trapped in cylinders behind check valves or closed valves; loads held up by pressure; springs.\n\nA load-holding valve on a cylinder keeps a raised load from dropping if a hose bursts. Locking out and proving zero follows Safety on the floor and in the substation: gauges at zero, loads blocked, then a try.',
          ],
          why: [
            'When the pump or compressor stops, oil or air stays under pressure in cylinders, vessels and pipes and a load can stay up. Only when the pressure is released and every load is supported can nothing move any more.',
          ],
          simpler: [
            'A shaken bottle of cola: the cap is on, but the pressure is there. Unscrew the cap without thinking and it sprays. A cylinder or vessel holds pressure after switch-off in the same way, until someone releases it.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'dump',
          title: 'Dump valve and soft start',
          teach: [
            'Pneumatic machines need a dump valve: a lockable valve that cuts the supply and vents the air downstream. After a stop, a soft-start valve builds the pressure up slowly, so cylinders that moved during the stop don’t slam to their end positions on restart.\n\nWhat you see on a good machine: one lockable dump valve per machine, clearly marked, and a pressure gauge after it.',
          ],
          why: [
            'A shut-off valve separates the source and a vent lets the air behind it escape, so no pressure stays in the machine. A sudden supply at restart slams displaced cylinders to their end; building up slowly prevents that.',
          ],
          simpler: [
            'You let a bouncy castle deflate first, with the blower off and the opening open, and it settles gently. Blow it up again slowly, otherwise it springs up suddenly. The dump valve and the soft-start valve work in the same way.',
          ],
          ask: ['r5'],
        },
        {
          id: 'whip',
          title: 'Hose whip',
          teach: [
            'A hose whip is the violent lashing of a pressurised hose that bursts or pulls out of its fitting. Restraints, shields and correct routing guard against it.\n\nHoses age even when they look fine. The German DGUV rule 113-020 advises replacing hydraulic hose assemblies after at most six years of use unless the maker says otherwise. Inspect for chafing, kinks, bulges and leaks at the crimped ends; never feel for leaks by hand.',
          ],
          why: [
            'Fluid leaving the hose at high speed pushes it the other way, so a loose end whips around. Guards and a good mounting hold it in place. Ageing makes the rubber brittle, even when it looks fine.',
          ],
          simpler: [
            'A firefighter holds a fire hose firmly because the jet pushes back. If the firefighter lets go, the hose whips around. A burst hydraulic hose does the same, which is why it is clamped well and sometimes sits behind a shield.',
          ],
          ask: ['r2'],
        },
        {
          id: 'choice',
          title: 'Choosing the actuator',
          teach: [
            'Choosing the actuator: pneumatics is cheap to buy and simple, but runs on the most expensive energy in the plant. Electric actuators cost more but use far less energy for frequent, precise moves. Hydraulics wins for very high forces.\n\nHydraulic power units with a fixed pump often run all shift for short bursts of work; variable-speed pump drives are often reported to cut that energy by a third or more. A sharp question: “What does this motion need: force, speed, positions or holding?”',
          ],
          why: [
            'Air is compressible and has to be compressed first, which turns a lot of energy into heat. An electric actuator turns current straight into movement. Oil is not compressible and reaches high pressure, so hydraulics has the greatest force density.',
          ],
          simpler: [
            'You choose your tool for the job. For a small screw you grab a handy screwdriver, for a wall a drill, and for a thick tree a chainsaw. Pneumatics is the screwdriver: handy, but expensive if you use it all day.',
          ],
          example: {
            kind: 'faded',
            text: 'A double-acting pneumatic cylinder, 50 mm bore and 200 mm stroke, works at 6 bar gauge, 20 cycles a minute, 4,000 hours a year. It uses about 26,000 m³ of free air a year. At 0.11 kWh per m³ and €0.15 per kWh that is about 2,900 kWh, roughly €430 a year, not counting leaks.',
            ask: 'What does this mean for a line with 40 of these cylinders?',
            reveal: 'That is about €17,000 a year in air, not counting leaks.\n\nAn electric actuator for the busiest cylinders is worth a look.',
          },
          ask: ['r1', 'r3'],
        },
      ],
      said: 'What engineers say: “Isolator off isn’t enough. Dump the air, block the ram, check the gauge reads zero, then try it. And that hose is nine years old.”',
      recall: [
        {
          q: 'The heavy ram of a hydraulic press hangs raised on oil pressure. The pump is switched off and locked out. A technician has to work under the ram. What has to happen first, and in what order?',
          options: ['Release the pressure, prove zero and then block the ram', 'Block the ram, then release the pressure and prove zero', 'Close the control valve of the press, then measure leaks', 'Latch the emergency stop of the press, then try to start'],
          answer: 'Block the ram, then release the pressure and prove zero',
          why: 'The ram hangs on oil. If you release the pressure first, it comes down and can crush someone: the block is too late. So first a sturdy block or pin, then release the pressure, check for zero and try to start. A valve can leak, and an emergency stop holds nothing up.',
        },
        {
          q: 'A packaging line does thousands of fast, precise strokes a day with pneumatic cylinders and small loads. What is most worth looking at?',
          options: ['Whether electric actuators can do it with much less energy', 'Whether hydraulics at 200 bar would be cheaper to run and maintain', 'Whether the cylinders can be given a larger bore', 'Whether the compressor can deliver a higher pressure'],
          answer: 'Whether electric actuators can do it with much less energy',
          why: 'Pneumatics runs on the most expensive energy in the plant. For frequent, precise movements electric actuators use much less energy; hydraulics wins only at very large forces.',
        },
        {
          q: 'A hydraulic cylinder holds a load up. The hose to the cylinder bursts. What stops the load from dropping?',
          options: ['A valve in the hose, which makes the oil flow more slowly', 'A thicker hose, which can let more oil through at once', 'A pressure gauge on the cylinder, which shows the pressure', 'A valve on the cylinder, which stays shut until you signal it'],
          answer: 'A valve on the cylinder, which stays shut until you signal it',
          why: 'The valve sits on the cylinder itself, so before the hose that bursts. Without a control signal it stays shut and the oil cannot get out. This is called a load-holding valve. A valve in the hose only slows things down. Even with such a valve, never go under a load that is not blocked.',
        },
        {
          q: 'A compressed-air cylinder at 6 bar holds 1 litre. There are no leaks. Yet the compressor has to draw in about 7 litres of outside air for each filling. Why is that?',
          options: ['The cylinder is filled on two sides in one stroke', 'The dryer and filters keep a large part of the outside air', 'The air in the cylinder is strongly compressed', 'The air expands from the heat of the compressor'],
          answer: 'The air in the cylinder is strongly compressed',
          why: 'At 6 bar the same space holds about seven times as much air as outside. The compressor first has to draw in and compress all that air, and after the stroke you blow it away. That is why a small cylinder that moves often is a big user. Drying costs something too, but not nearly as much.',
        },
        {
          q: 'A builder makes a machine that moves with oil and with compressed air. For safety he needs three documents. What is each about?',
          kind: 'match',
          pairs: [
            ['ISO 4413', 'Safe use of oil under pressure'],
            ['ISO 4414', 'Safe use of compressed air'],
            ['Regulation (EU) 2023/1230', 'The law for whole machines, which applies from 20 January 2027'],
          ],
          why: 'Oil under high pressure can squirt through the skin. Compressed air expands and can make parts shoot out unexpectedly. So each has a standard of its own. The regulation is the law; with the standards the builder shows that he meets it. It replaces the old Machinery Directive.',
        },
        {
          q: 'You must be able to work safely on a compressed-air machine and start it safely afterwards. On the air supply sit a dump valve and a soft-start valve. What do these two do? Select all that apply.',
          kind: 'all',
          options: ['The soft-start valve puts full pressure on the machine at once', 'The dump valve can be locked with a padlock', 'The dump valve lets the air behind it escape', 'The soft-start valve replaces the lock during maintenance', 'The soft-start valve stops cylinders slamming to their end position on restart'],
          answers: ['The dump valve can be locked with a padlock', 'The dump valve lets the air behind it escape', 'The soft-start valve stops cylinders slamming to their end position on restart'],
          why: 'The dump valve shuts the supply and lets the air behind it escape. After a stop the soft-start valve builds pressure slowly, so cylinders that moved do not slam. Do not rely on that soft-start valve instead of a lock during maintenance: air can then reach the machine while you work on it, and that is dangerous.',
        },
      ],
      practice: [
        {
          q: 'A technician has switched off and locked the power and the pump of a hydraulic press. He wants to start work on it. Which energy can still be in it now? Select all that apply.',
          kind: 'all',
          options: ['The oil level in the tank of the press', 'A pressure vessel (accumulator) that is still under pressure', 'Pressure trapped in a cylinder', 'A load that stays up through pressure', 'A spring under tension'],
          answers: ['A pressure vessel (accumulator) that is still under pressure', 'Pressure trapped in a cylinder', 'A load that stays up through pressure', 'A spring under tension'],
          why: 'Switching off does not remove stored energy. A pressure vessel, trapped pressure, a raised load and a tensioned spring can suddenly move. That is dangerous. So support the load first, only then release the pressure, and check that everything is at zero before you start. The oil level is not energy.',
        },
      ],
      situation: {
        scene: 'At a furniture plant an operator was hit by a pneumatic clamp that moved when he reset a jam. The machine was stopped with the emergency stop, and the main air valve was closed. Management asks you to join the investigation.',
        ask: 'What do you look at?',
        model: 'Where could air stay trapped after the main valve closed: between valves and cylinders, in a local tank? Is there a lockable dump valve that vents the machine, and a soft-start valve? Did the jam-clearing procedure require locking out and proving zero, as ISO 4414 and our lockout rules expect, or did it rely on the emergency stop? Then fix the design and the procedure, not only retrain the operator.',
        rubric: [
          'Looks for trapped air and stored energy after the supply was closed',
          'Checks for a lockable dump valve and soft start as ISO 4414 expects',
          'Questions the procedure and the reliance on the emergency stop, and fixes design before blame',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds why closing the air or oil supply does not make a machine safe, and what does.',
      terms: [
        { term: 'ISO 4413', def: 'The standard with general rules and safety requirements for hydraulic systems and their components.' },
        { term: 'ISO 4414', def: 'The standard with general rules and safety requirements for pneumatic systems and their components.' },
        { term: 'Stored energy', def: 'Energy left after isolation, such as pressure, springs, charged electronics or a raised load.' },
        { term: 'Load-holding valve', def: 'A valve mounted on a cylinder that keeps a load in place if a hose fails, opening only on a control signal.' },
        { term: 'Dump valve', def: 'A lockable valve that cuts the air supply to a machine and vents the air downstream.' },
        { term: 'Hose whip', def: 'The violent lashing of a pressurised hose that bursts or pulls out of its fitting.' },
      ],
    },
  ],
};
