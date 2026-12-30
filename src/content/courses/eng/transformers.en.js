// eng.transformers (EN): Transformers and cables, as 4 topics × 4 levels: the transformer (principle, secondary substation, losses, voltage), loading and condition (ageing, loading, DGA, health index), cables (types, faults, diagnostics, rating), connections and supply (connection process, standardisation, procurement, the replacement wave).
export default {
  lessons: [
    // Topic: The transformer
    {
      id: 'eng.transformers.principle',
      gist: 'A transformer converts voltage through its winding ratio; power stays almost the same, so a lower voltage carries proportionally more current.',
      figure: 'eng.transformers.load',
      film: 'eng.transformers.principle',
      title: 'How a transformer works',
      pre: [
        {
          q: 'A grid operator brings power to the neighbourhood at 10,000 volts. Only there does a transformer turn it into 400 volts. Why not use 400 volts all the way?',
          options: ['At high voltage the current moves faster, so it arrives sooner', 'At high voltage the local transformer makes extra power', 'At 400 volts the cable would need much thicker insulation', 'At high voltage less current is needed, so the cable can be thinner'],
          answer: 'At high voltage less current is needed, so the cable can be thinner',
          why: 'Power is voltage times current. For the same power, about 25 times less current flows at 10,000 volts than at 400 volts. Less current gives less heat, so a thinner cable is enough. The transformer itself makes no power.',
        },
      ],
      parts: [
        {
          id: 'ratio',
          title: 'Windings and the turns ratio',
          film: true,
          teach: [
            'A transformer changes one AC voltage into another. It has two coils of wire, the windings, of copper or aluminium, around an iron core. Alternating current in the first winding makes a changing magnetic field in the core, which induces a voltage in the second winding.\n\nThe turns ratio, the number of turns on one winding divided by the number on the other, sets the voltage ratio. Power stays almost the same, so on a 10 kV/400 V transformer voltage goes down 25 times and current up 25 times.',
          ],
          why: [
            'A changing magnetic field induces the same voltage in every turn of a winding. More turns therefore give more voltage. No extra energy appears, so whatever you gain in voltage, you lose in current.',
          ],
          simpler: [
            'Think of the gears on a bicycle. Pedal on a big front ring with the chain running to a small rear sprocket, and the rear wheel spins fast but you have little force left. The other way round you have plenty of force and it turns slowly. A transformer swaps voltage for current in the same way.',
          ],
          ask: ['r1'],
        },
        {
          id: 'rating',
          title: 'Why kVA, and what current',
          teach: [
            'Transformers are rated in kVA, kilovolt-ampere: voltage times current. A secondary substation, the small station that steps the 10 kV medium-voltage (MV) grid down to 400 V low voltage (LV) for a few streets, has 250, 400 or 630 kVA. A substation transformer from 150 kV to 10 or 20 kV is several tens of MVA.\n\nPower stays the same, so low voltage means large current: 400 kVA is about 577 A at 400 V but only 23 A at 10 kV. Hence thick LV cables.',
          ],
          why: [
            'Voltage heats the core and current heats the windings. That is why the maker states voltage times current, in kVA, and not kW. For the same power, low voltage means more current, so thicker copper.',
          ],
          simpler: [
            'Picture a water main. The same power can come with high pressure through a thin tube, or with low pressure through a wide pipe. The substation lowers the pressure for the residential street. That is why the pipes there, the low-voltage cables, must be much thicker.',
          ],
          ask: ['r0', 'r5'],
        },
        {
          id: 'losses',
          title: 'Losses that never stop',
          teach: [
            'Losses are small but never stop. No-load losses are lost in the iron core as soon as the transformer is energised, day and night, even when nobody uses power. Load losses are lost in the windings and grow with the load squared: at half load, a quarter.\n\nA new 630 kVA unit may lose at most 0.54 kW at no load and 4.6 kW at full load, about 99% efficient. Across thousands of stations that adds up, so EU ecodesign rules cap these losses.',
          ],
          why: [
            'In the core the magnetic field reverses all the time, and every reversal costs a little energy. In the copper, current heats the windings with the square of the current: double the current gives four times the heat.',
          ],
          simpler: [
            'Picture a car idling at a traffic light: the engine burns fuel while you are not driving. That is the no-load loss of the core. As soon as you drive, extra consumption is added, and it climbs faster and faster as you speed up, like the load losses.',
          ],
          ask: ['r3'],
        },
        {
          id: 'nameplate',
          title: 'Oil, cooling and the nameplate',
          teach: [
            'Most distribution transformers hold mineral oil, which insulates and carries heat away. Cooling class ONAN means oil natural, air natural: warm oil rises, cools in the fins and sinks again, without pumps or fans.\n\nOn site you hear a steady 100 Hz hum, twice the grid frequency. Nameplate code Dyn5 means: 10 kV coils in delta (each between two phases), 400 V coils in star (each from a phase to a shared neutral, so 230 V). So the turns ratio per coil is 10,000 / 230 ≈ 43, not 25.',
          ],
          why: [
            'Oil insulates better than air and carries heat away: warm oil is lighter, rises, cools in the fins and sinks again. The hum arises because the iron of the core vibrates with the alternating field, at every reversal.',
          ],
          whyMore: [
            'In a star, each coil sits across the voltage between phase and neutral, 230 V. In a delta, each coil sits across the voltage between two phases, 10 kV. So the ratio per coil differs from the ratio between the line voltages.',
          ],
          simpler: [
            'Picture a pan of soup on a low flame: the warm soup rises in the middle, cools at the edge and sinks again, without you stirring. The oil in a transformer does that by itself, and the fins hand the heat to the air. The hum is the iron vibrating along.',
          ],
          ask: ['r2'],
        },
        {
          id: 'taps',
          title: 'The tap changer',
          teach: [
            'A tap changer switches between taps, extra connection points on the winding, to change the ratio in steps of usually 2.5%, often over five positions. On a secondary substation transformer it may only be moved with the transformer switched off. Substation transformers have an on-load tap changer that regulates the MV voltage automatically, under load.\n\nTypical failures: a tap left in the wrong position for years, overheating from overload, moisture in the oil. A sharp question: “What tap position is it on, and when was that last checked?”',
          ],
          why: [
            'An extra tap changes how many turns take part, so the ratio and the voltage. While switching, the current must neither stop nor short-circuit. A small transformer therefore switches de-energised; a large one uses an expensive on-load switch.',
          ],
          simpler: [
            'Picture a belt with holes: you pick another hole and the size changes a little. In the same way the tap changer picks another point on the winding, and the voltage changes a notch. On an ordinary secondary substation the power must be off for that, on a large substation it happens while everything keeps running.',
          ],
          example: {
            kind: 'worked',
            text: 'A 400 kVA secondary substation in a street full of solar panels. On sunny days, the voltage at the end of the LV cables reaches 252 V, close to the 253 V limit (230 V + 10%), and inverters, the boxes that turn solar DC into AC, start dropping out. The tap changer is in the middle position.\n\nThe engineer moves it one step, 2.5%: the LV voltage drops by about 6 V (2.5% of 230 V), to around 246 V at the end of the cables. To do this, the transformer must be switched off for a few minutes, so all customers on the station get a planned short outage and a letter in advance.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What engineers say: “Put that transformer one tap lower. With all those panels it’s running high in the summer.”',
      recall: [
        {
          q: 'A transformer turns 10,000 volts into 400 volts: 25 times less. The power stays almost the same. What happens to the current?',
          options: ['On the 400-volt side about 25 times more current flows', 'On both sides the same current flows', 'On the 10,000-volt side about 25 times more current flows', 'On the 400-volt side about 625 times more current flows'],
          answer: 'On the 400-volt side about 25 times more current flows',
          hint: 'Power is voltage times current, and hardly any of it disappears between the two sides. Start from that.',
          why: 'Power is voltage times current. If the voltage gets 25 times smaller and the power stays the same, the current must get 25 times bigger. That is why the copper bars on the 400-volt side are much thicker.',
        },
        {
          q: 'A transformer turns 230 volts from the socket into 23 volts. Someone connects a 12-volt battery to it, which gives direct current. What comes out on the other side?',
          options: ['Nothing, because the wires on both sides of it do not connect', 'Nothing, because with direct current the magnetic field stands still', '1.2 volts, because the ratio between the wires stays the same', '1.2 volts, because the iron passes on the current of the battery'],
          answer: 'Nothing, because with direct current the magnetic field stands still',
          hint: 'Think about what has to happen in the core before the second winding gets a voltage.',
          why: 'It takes a changing magnetic field to create a voltage on the other side. Current from the socket goes up and down, a battery does not. The wires do not need to touch. Do not try this, it is dangerous: the current can climb high, and disconnecting can cause a voltage spike.',
        },
        {
          q: 'A transformer says “ONAN”: Oil Natural, Air Natural. That tells you how it is cooled. How does this transformer get rid of its heat?',
          hint: 'It says “natural” twice: once for the oil, once for the air.',
          options: ['Pumps push the oil round and fans blow air', 'Oil and air flow by themselves, without pump or fan', 'There is no oil in it, the air cools the copper directly', 'A pump pushes the warm oil round, the air flows by itself'],
          answer: 'Oil and air flow by themselves, without pump or fan',
          why: '“Natural” here means: it happens by itself. Warm oil rises, cools along the wall and sinks again. There is nothing that can jam, so it suits a transformer that hardly anyone visits.',
        },
        {
          q: 'In the copper wire of a transformer energy is lost as heat. Today it supplies half the current it can handle. How much is lost in the copper, compared with full use?',
          options: ['The same amount', 'Half', 'A quarter', 'Twice as much'],
          answer: 'A quarter',
          why: 'The loss in the copper (the load loss) grows with the current times itself. Half times half is a quarter. It works the other way too: at twice the current the loss is four times as big. That is why a busy transformer gets hot so quickly.',
        },
        {
          q: 'The data sheet of a transformer has four words on it. What do they mean?',
          kind: 'match',
          pairs: [
            ['Dyn5', 'How the copper wires inside are connected to each other'],
            ['No-load loss', 'Energy lost as long as it is switched on, even without customers'],
            ['Load loss', 'Extra energy lost when customers use power'],
            ['Tap changer', 'Lets you set the voltage a small step higher or lower'],
          ],
          why: '“No load” means nobody is using power; the iron core still costs energy then. “Load” is what customers use: the busier, the more heat in the copper. Dyn5 is a code that has to match when you connect two transformers to each other.',
        },
        {
          q: 'In a secondary substation (transformer kiosk) along the street a transformer turns 10,000 volts into 400 volts for the homes. What is true about it? Select all that apply.',
          kind: 'all',
          options: ['On the 400-volt side much more current flows', 'Almost as much power comes out as goes in', 'At night, with no use, it loses no energy', 'Its core is solid copper, not iron', 'It hums softly, even when nothing is wrong'],
          answers: ['On the 400-volt side much more current flows', 'Almost as much power comes out as goes in', 'It hums softly, even when nothing is wrong'],
          why: 'A lower voltage at the same power means more current. The core is iron, because that carries the magnetic field well. That field goes back and forth day and night. That makes it hum, and that is why it loses some energy at night too. That hum is mainly a 100 hertz tone: twice the grid frequency.',
        },
      ],
      practice: [
        {
          q: 'At the end of a long street the voltage is too low on winter evenings. The transformer can go one step higher (with the tap changer), but has to be switched off briefly for that. What do you do first?',
          options: ['Measure how low it gets, then plan the step and warn the customers', 'Set it one step higher today: it is done in no time', 'Install a bigger transformer, because that gives a higher voltage', 'Ask the customers to use less power on winter evenings'],
          answer: 'Measure how low it gets, then plan the step and warn the customers',
          why: 'One step higher also applies in summer, when solar panels already push the voltage up. Without measuring you may swap one problem for another. And because the transformer has to be off, all its customers are briefly without power. You announce that.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. A team leader complains that changing the tap position of secondary substation transformers “takes a whole planning process” for what is a two-minute job.',
        ask: 'What do you ask to understand why?',
        model: 'Does the transformer have to be switched off to change the tap? If so, every customer on the station gets a short outage, which needs announcing and maybe switching part of the load over to another station. Then the real question is how we bundle these jobs, for example with other planned work on the same station, rather than whether the planning is too slow.',
        rubric: [
          'Asks whether the tap change requires switching off',
          'Connects it to customer outages and announcements',
          'Proposes bundling with other planned work',
        ],
      },
      sayIt: 'Explain to a new project member in 60 seconds what a transformer does and why its rating is in kVA.',
      terms: [
        { term: 'Turns ratio', def: 'Number of turns on one winding divided by the number on the other; it sets the voltage ratio.' },
        { term: 'No-load losses', def: 'Iron losses that occur whenever the transformer is energised, even without load.' },
        { term: 'Load losses', def: 'Copper losses that grow with the load squared.' },
        { term: 'ONAN', def: 'Oil natural, air natural: passive cooling of an oil-filled transformer.' },
        { term: 'Tap changer', def: 'Switch that adjusts the turns ratio in small steps (usually 2.5%) to correct the voltage; on distribution transformers only when switched off.' },
        { term: 'On-load tap changer', def: 'Tap changer on a substation transformer that regulates the voltage automatically while under load.' },
      ],
    },
    {
      id: 'eng.transformers.station',
      gist: 'A secondary substation has MV switchgear, a transformer and an LV rack; size it on the diversified evening peak, not the sum of main fuses.',
      title: 'Inside a secondary substation',
      pre: [
        {
          q: 'A new neighbourhood gets 180 homes. On the busiest evening a home uses 3 kVA on average. You can choose from four sizes of transformer. Which fits best?',
          options: ['250 kVA', '630 kVA', '1,000 kVA', '400 kVA'],
          answer: '630 kVA',
          why: '180 times 3 is 540 kVA. A 400 transformer is too small then. The 630 can handle it and leaves some room. The 1,000 can too, but you pay for power that nobody uses.',
        },
      ],
      parts: [
        {
          id: 'kiosk',
          title: 'What is inside the kiosk',
          teach: [
            'A secondary substation is the small building or kiosk where the 10 kV MV ring is stepped down to 400 V for a few streets. Inside are three parts: the MV switchgear, usually a ring main unit with two ring panels and a transformer panel; the transformer; and the LV rack, the frame with a fuse for each outgoing street cable.\n\nDutch operators have tens of thousands of them, mostly 400 or 630 kVA, and more and more 1,000 kVA.',
            'On site you see a grey kiosk with louvres that let air through to cool it, and often a box that measures the load: station monitoring.',
          ],
          why: [
            'The ring main unit switches the MV ring through and feeds the transformer. The LV rack then splits the current into street cables with a fuse each, so a fault in one street leaves the others alone.',
            'A transformer gets warm and has to get rid of that heat. Air flowing through the louvres carries it outside. If the louvres are blocked, the heat stays and the station gets hotter and hotter.',
          ],
          simpler: [
            'Picture a fuse box at home, but for a whole neighbourhood. On the input side the power comes in through a main switch, in the middle sits the transformer that lowers the voltage, and on the output side the power goes through separate fuses to every street.',
            'Picture a room with a heater: shut the windows and doors and it gets warmer and warmer inside, open a window and the warm air drifts out. The louvres are the windows of the kiosk. The little monitoring box shows how hard the station is working.',
          ],
          ask: ['r4'],
        },
        {
          id: 'sizing',
          title: 'Sizing on the evening peak',
          teach: [
            'Sizing starts from the evening peak, not from the sum of all main fuses: homes do not peak together (simultaneity). Planners use a peak per home after that correction, say 1.5 to 2 kVA for a home with a gas boiler, more with a heat pump or electric car.\n\n150 homes at 2 kVA need 300 kVA: 400 kVA fits. With heat pumps the same street at 3.5 kVA needs 525 kVA. That is why standard stations get 630 kVA where 400 would do.',
          ],
          why: [
            'Not all homes peak at the same moment: one is cooking, another is still on its way. The station only feels what runs together at that moment, and that is far below the sum of all the main fuses.',
          ],
          whyMore: [
            'Heat pumps in the same street run together in the cold, and cars charge in the same evening hours. So the peaks line up more and the peak per home rises.',
          ],
          simpler: [
            'A canteen has seats for only part of the staff, because not everyone sits at a table at the same moment. You build it for the busiest moment, not for all employees together. A planner sizes a neighbourhood the same way: the evening peak counts, not all the main fuses added up.',
          ],
          example: {
            kind: 'worked',
            text: 'A new street of 220 homes with heat pumps and charging points is planned. The planner uses about 2.5 kVA per home after simultaneity: 220 × 2.5 = 550 kVA. A 400 kVA unit would run at about 138% on cold evenings; a 630 kVA unit at about 87%, so the standard 630 kVA station is chosen.\n\nRated LV current is about 909 A, spread over six street cables. With uk = 4%, the fault current at the LV rack is about 23 kA, so the rack and fuses are checked for that.',
          },
          ask: ['r3', 'r0', 'c0'],
        },
        {
          id: 'impedance',
          title: 'Short-circuit impedance',
          teach: [
            'The nameplate shows the short-circuit impedance, uk: the voltage, as a share of rated voltage, that drives full-load current through the transformer with its LV side shorted. Typical values are 4% up to 630 kVA and 6% above. It limits the LV fault current to roughly rated current divided by uk: at 4%, about 25 times rated current.\n\nA 630 kVA unit at 4% gives some 23 kA at its terminals, before any cable resistance. The LV rack and fuses must be able to interrupt that.',
          ],
          why: [
            'The windings have an impedance of their own, and in an LV short circuit only that holds the current back. If 4% of the voltage drives the rated current, full voltage gives about 25 times that current.',
          ],
          simpler: [
            'Picture a funnel with a narrow neck: however fast you pour, only as much runs through as the neck allows. The transformer’s own impedance is that neck. If it is wide, a lot of current flows in a short circuit; if it is narrow, the current stays limited.',
          ],
          ask: ['r1'],
        },
        {
          id: 'vector',
          title: 'Vector group and parallel running',
          model: { id: 'eng.transformers.station.vector', after: 0 },
          teach: [
            'The vector group, such as Dyn5, says how the windings are connected: D for the MV side in delta, y for the LV side in star, n for the neutral brought out, 5 for a phase shift of 5 × 30° = 150°. The neutral gives every home 230 V between a phase and neutral. Two transformers can only run in parallel if their vector groups and ratios match. Their short-circuit impedances, uk, must also be close, or they share the load unevenly.',
          ],
          why: [
            'How the windings are connected sets how far the phase turns between MV and LV. Two transformers on one busbar with a different phase shift or ratio have a voltage difference, so current flows between them, even with no load.',
          ],
          simpler: [
            'Picture rowers moving a boat together. If they row in time and with similar strength, they work together. If a rower lags behind or is far stronger than the rest, the strokes work against each other. Transformers in parallel must therefore keep in step and have matching strength.',
          ],
          ask: ['r2'],
        },
        {
          id: 'trouble',
          title: 'Typical trouble and sharp questions',
          teach: [
            'Typical failures: a kiosk too hot in summer because the louvres are blocked, an LV fuse that blows on a cold evening because the station is too small, water in the cable basement. Experts argue whether to go to bigger units everywhere, or to more, smaller stations closer to the homes: shorter LV cables mean less voltage drop.\n\nA sharp question: “What was this station’s peak last winter, as a share of its rating?”',
          ],
          why: [
            'Blocked louvres trap the heat. A fuse melts when more current flows than it can take, and that peak comes on cold evenings. A long LV cable loses more voltage, so nearby small stations help.',
          ],
          simpler: [
            'Picture a power strip with too much plugged in: the fuse trips when it gets too much. A station is such a power strip for a whole neighbourhood, and on a cold evening everyone is plugged in together. If the louvres are blocked, the heat stays too.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Put a 630 in, Dyn5, four percent. The LV rack takes six cables.”',
      recall: [
        {
          q: 'A secondary substation (transformer kiosk) along the street gets a transformer with 2.5 times as much power. The voltage to the homes stays 400 volts. What does that mean for the cables and fuses to the homes?',
          options: ['2.5 times more current can flow, so check that they can handle it', 'Nothing, because those cables depend on the 10,000-volt side', 'The voltage gets 2.5 times higher, so they need thicker insulation', 'Less current flows, because the power is shared over more cables'],
          answer: '2.5 times more current can flow, so check that they can handle it',
          hint: 'The voltage stays 400 V. Ask what else has to change for more power to get through.',
          why: 'Power is voltage times current. The voltage stays the same, so the extra power comes as extra current. A fuse or cable that was big enough for the old transformer may now be too small and get too hot.',
        },
        {
          q: 'A transformer is replaced by a bigger one of the same kind. A short circuit occurs right behind it. How much current flows then, compared with the old transformer?',
          options: ['The same, because the voltage stays 400 volts', 'Less, because a bigger one has more resistance', 'The same, because both are of the same kind', 'More, because a bigger one can supply more'],
          answer: 'More, because a bigger one can supply more',
          why: 'The bigger the transformer, the more current it drives through the fault, if the uk (short-circuit impedance) is the same. From 400 to 630 kVA that is more than one and a half times as much. So check that the fuses and switches can break that higher current.',
        },
        {
          q: 'A transformer for a residential area says “Dyn5”. That is a code for how it is connected inside. The letter n stands for “neutral”. What does that n mean for the homes?',
          options: ['The current to their homes runs through a resistor', 'A neutral wire comes along, so that they get 230 volts', 'The voltage for their street cannot be adjusted', 'The transformer has no connection with their street'],
          answer: 'A neutral wire comes along, so that they get 230 volts',
          why: 'Your socket has a phase and a neutral. Between those two there is 230 volts. Between two phases there is 400 volts. So without a neutral wire from the transformer an ordinary appliance would get the wrong voltage.',
        },
        {
          q: 'A planner decides how big the transformer for a new neighbourhood should be. He does not add up the most that each home may use. Why not?',
          options: ['A home uses less than 1 kVA even on the busiest evening', 'What a home may use is set too high in the law', 'A transformer can supply double for days', 'The homes do not use a lot of power at the same moment'],
          answer: 'The homes do not use a lot of power at the same moment',
          why: 'When you are cooking, your neighbour may be in the shower and nobody is charging a car. So at the busiest moment the neighbourhood uses much less than all the maximums together. This is called diversity. If you calculate with the sum, you buy a transformer that is far too big.',
        },
        {
          q: 'A secondary substation (transformer kiosk) along the street has four parts. What does each part do?',
          kind: 'match',
          pairs: [
            ['Switchgear (RMU)', 'Switches the 10,000-volt cables on and off'],
            ['Transformer', 'Turns 10,000 volts into 400 volts'],
            ['Rack with fuses (LV rack)', 'Protects the cables to the homes, each one separately'],
            ['Ventilation grilles', 'Let the heat out'],
          ],
          why: 'The power follows this route: in through the switchgear, through the transformer, and via the rack to the streets. If one street has a short circuit, that one fuse blows and the rest stays on. The grilles are needed because a transformer gets warm.',
        },
        {
          q: 'You walk past a secondary substation (transformer kiosk) in a residential area. What suggests that something is not right? Select all that apply.',
          kind: 'all',
          options: ['The transformer hums softly and steadily day and night', 'The ventilation grilles have been closed off', 'On cold evenings fuses blow', 'It is a small grey building with grilles in the door'],
          answers: ['The ventilation grilles have been closed off', 'On cold evenings fuses blow'],
          why: 'Without air the transformer cannot get rid of its heat and wears faster. Fuses that blow on cold evenings mean the street asks for more power than the kiosk can handle. Humming is normal: that is the magnetic field.',
        },
      ],
      practice: [
        {
          q: 'A new neighbourhood needs a transformer. How do you work out how big it should be? Put the steps in order.',
          kind: 'order',
          items: [
            'Estimate how much one home adds on the busiest evening',
            'Multiply that by the number of homes',
            'Put the result next to the sizes that are for sale',
            'Choose a size with some room, and check that the fuses can handle it',
          ],
          why: 'You start small, with one home, and work up to the whole neighbourhood. Once you have that number you can choose a size. The fuses come last: a bigger transformer also gives more current in a short circuit.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. A municipality asks why a new neighbourhood of 220 homes gets a 630 kVA station “when your own rule of thumb says 400 kVA is enough for 200 homes”.',
        ask: 'How do you explain it, and what do you check?',
        model: 'The old rule was for homes with gas heating. With heat pumps and charging points the peak per home rises to about 2.5 kVA, so 220 homes come to about 550 kVA. A 400 kVA unit would run well above its rating on cold evenings and age fast. I’d check which peak per home the planner used, whether it comes from measured stations with heat pumps, and whether the standard 630 kVA station fits the plot.',
        rubric: [
          'Links the size to the peak per home after simultaneity',
          'Explains that heat pumps and cars raise that peak',
          'Checks the assumption against measured data',
        ],
      },
      sayIt: 'Explain to a municipal project leader in 60 seconds what is inside a secondary substation and how its size is chosen.',
      terms: [
        { term: 'Secondary substation', def: 'Small station, often a kiosk, that steps the MV ring down to 400 V for a few streets: switchgear, transformer and LV rack.' },
        { term: 'Short-circuit impedance', def: 'uk: the voltage, as a % of rated, that drives full-load current through a shorted transformer; typically 4 to 6%; it limits the LV fault current.' },
        { term: 'Vector group', def: 'Code such as Dyn5 for how the windings are connected and the phase shift between MV and LV.' },
        { term: 'LV rack', def: 'Frame in the station with a fuse for each outgoing LV street cable.' },
      ],
    },
    {
      id: 'eng.transformers.losses',
      gist: 'No-load losses run 8,760 hours a year, so total cost including loss capitalisation can justify a pricier, more efficient core.',
      title: 'Losses, Ecodesign and what a loss is worth',
      pre: [
        {
          q: 'A transformer is on day and night, but usually supplies a quarter of what it can handle. Where is most energy lost over a whole year?',
          options: ['In the switch that adjusts the transformer’s voltage', 'In the iron core of the transformer', 'In the fans that cool the transformer', 'In the copper of the transformer'],
          answer: 'In the iron core of the transformer',
          why: 'The core costs the same day and night (no-load loss). The copper mainly costs energy when it is busy (load loss): at a quarter of the current just a sixteenth of the loss at full power. So in a quiet street it pays to buy an efficient core.',
        },
      ],
      parts: [
        {
          id: 'balance',
          model: { id: 'eng.transformers.losses.balance', after: 0 },
          title: 'No-load against load losses',
          teach: [
            'A transformer has two kinds of loss. No-load losses run 8,760 hours a year whatever the load. Load losses grow with the load squared. Many secondary substation transformers average only 20 to 35% of their rating, so over a year their no-load losses often equal or exceed their load losses.\n\nEfficiency peaks where the two are equal. For a Tier 2 630 kVA unit that is at roughly a third of its rating.',
          ],
          why: [
            'No-load loss is constant and runs all year, load loss grows with the square of the load. At low load that square is small, so the core weighs more. Efficiency is highest where the two are equal.',
          ],
          simpler: [
            'Picture a gym with a fixed membership that you pay even when you do not go. On top you pay extra at every visit, and that rises faster and faster the more you go. Someone who rarely visits mainly pays the membership. The core behaves the same way.',
          ],
          ask: ['r1'],
        },
        {
          id: 'ecodesign',
          title: 'The Ecodesign limits',
          teach: [
            'Because Europe has millions of these units, the EU caps their losses. The Ecodesign Regulation for transformers, (EU) 548/2014, amended by 2019/1783, set limits in two steps: Tier 1 from July 2015 and Tier 2 from July 2021.\n\nFor a 630 kVA distribution transformer up to 24 kV, Tier 2 allows at most 540 W no-load and 4,600 W load losses; Tier 1 allowed 600 W and 6,500 W. The amendment added exceptions, for example where a Tier 2 unit would not fit an existing station at reasonable cost.',
          ],
          why: [
            'Losses run day and night, and across millions of transformers a small difference per unit becomes a lot of energy. A legal limit forces all makers towards a better core and more copper.',
          ],
          simpler: [
            'Picture the ban on incandescent bulbs. A single bulb uses little extra, but all homes together use a lot. So only more efficient models could still be sold. The EU does the same for transformers: a new unit may not lose more than the limit, and that limit later became stricter.',
          ],
          ask: ['r3'],
        },
        {
          id: 'capital',
          title: 'Putting a price on losses',
          teach: [
            'Buyers go beyond the legal limit by putting a price on each kilowatt of loss: loss capitalisation. Offers are compared on total cost = price + A × P0 + B × Pk, with A and B in euros per kW. A is the value today of a kilowatt lost all year for the whole life. B is smaller, because load losses only run in full at full load: roughly A times the average load squared.\n\nPresent value is what an amount in the future is worth today.',
          ],
          why: [
            'A kilowatt of loss costs energy every hour for decades. Convert that now into an amount, A for no-load and B for load, and you can fairly compare a dearer efficient transformer with a cheap one that costs more later.',
          ],
          simpler: [
            'Picture buying a central-heating boiler: the cheapest may burn more gas every winter. A smart buyer adds the gas use of all the years and then compares the total cost. A and B are the price you put on that loss.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'amorphous',
          title: 'What a saved kilowatt is worth',
          teach: [
            'With A at about €10,000 to €14,000 per kW (energy at €0.06 to €0.08 per kWh over 40 years at 4%), saving 300 W of no-load loss is worth €3,000 to €4,000: often more than the extra price of a better core.\n\nAn amorphous core, made of a thin glassy metal ribbon instead of grain-oriented steel, can cut no-load losses by more than half. It costs more, is heavier and somewhat noisier. Experts disagree on how far below Tier 2 it pays to go.',
          ],
          why: [
            'Grain-oriented steel consists of crystal grains, and the field loses energy reversing inside each grain. Amorphous metal has no grains and comes as a thin ribbon, so less energy is lost at every reversal.',
          ],
          whyMore: [
            'The ribbon is so thin and brittle that it is hard to cut and stack. That is why the core is bigger, heavier and a little noisier.',
          ],
          simpler: [
            'Picture a moving box that you slide over a rough floor, against a smooth floor: on the rough floor every step costs more force. An amorphous core is the smooth floor for the magnetic field, so less energy is lost. The material is more brittle and dearer, though.',
          ],
          example: {
            kind: 'faded',
            text: 'Two offers for a 630 kVA unit, both meeting Tier 2, both with 4.6 kW of load losses. Offer X: €14,000, no-load loss 0.54 kW (grain-oriented steel core). Offer Y: €16,500, no-load loss 0.25 kW (amorphous core). The operator uses A = €12,000 per kW and B = €2,000 per kW: then X comes to a total cost of about €29,700 and Y to about €28,700. If the energy price halves, and with it A and B, X comes to about €21,800 and Y to about €22,600.',
            ask: 'Which offer do you pick, and what does that switch tell you about how to back the choice?',
            reveal: 'Today Y wins by about €1,000: the extra €2,500 for the amorphous core is paid back by the lower no-load loss, which counts every hour of the year.\n\nAt half the energy price X wins. So the choice hangs on the energy price over the lifetime: record which price A and B are based on, and test the ranking both ways before you award.',
          },
          ask: ['r0'],
        },
        {
          id: 'tenders',
          title: 'Where tenders go wrong',
          teach: [
            'Typical failures: an award on purchase price alone, an A value nobody has updated since energy was cheap, or B set as high as A, which overvalues load losses. The grid operator buys the energy for its own grid losses, and that cost ends up in the regulated tariffs.\n\nA sharp question: “Which A and B do we use, what energy price and average load are they based on, and when did we last check them?”',
          ],
          why: [
            'The buyer sees the purchase price immediately, but the losses reach the bill only years later. If they do not count, the cheapest wins. An outdated A counts them too lightly, a B as high as A too heavily.',
          ],
          simpler: [
            'Picture a fridge from the sale: low in price, but whoever forgets the power bill of the following years ends up paying more. A tender goes wrong in the same way if the losses do not count, or if the price put on them is out of date.',
          ],
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “On price alone the steel core wins. Put the losses in at our A and B and the amorphous one comes out cheaper.”',
      recall: [
        {
          q: 'The iron core of a transformer loses almost 0.4 kW as long as it is on. A year has 8,760 hours. How much energy does that core cost in a year?',
          options: ['Nothing, if there are no customers on the transformer', 'A few hundred kWh, because the core loses mainly in the evening', 'Over 3,000 kWh, because it goes on day and night', 'About 1,700 kWh, because in summer the core half rests'],
          answer: 'Over 3,000 kWh, because it goes on day and night',
          hint: 'When is a transformer in the street switched off?',
          why: 'The core does not care how much power customers use. So each hour counts: 8,760 times almost 0.4. For one transformer that is manageable, but a grid operator has tens of thousands.',
        },
        {
          q: 'Many heat pumps come to a street. Twice as much current now runs through the transformer. It loses energy in its iron core and in its copper wire. What happens to those losses?',
          options: ['The core stays the same, the copper loses four times as much', 'Core and copper both lose twice as much', 'The core loses twice as much, the copper stays the same', 'Core and copper stay the same, it gets a bit warmer'],
          answer: 'The core stays the same, the copper loses four times as much',
          why: 'The core works on the voltage, and that does not change: that is the no-load loss. In the copper the load loss grows with the current times itself: two times two is four. That heat has to go somewhere, and that is why a busier street is hard on a transformer.',
        },
        {
          q: 'A buyer compares two transformers. One is cheaper, but loses more energy day and night. To compare fairly he uses an “A value”, in euros per kW. What is that?',
          hint: 'He wants one amount per transformer. What comes on top of the purchase price?',
          options: ['What a transformer costs per kW of power', 'What 1 kW of constant loss costs over its whole life', 'What maintenance costs per year per kW of power', 'What the fine is if it loses too much energy'],
          answer: 'What 1 kW of constant loss costs over its whole life',
          why: 'A transformer lasts for decades, so a small loss becomes a large amount. The A value turns it into money, so you can add it to the purchase price. Sometimes the dearer one then turns out to be the cheapest.',
        },
        {
          q: 'A factory wants to sell a new type of transformer in the Netherlands. It is cheap, but loses a lot of energy. Which limit on that loss must it meet?',
          options: ['The limit that the grid operator picks itself', 'The first, milder European requirement (Tier 1)', 'No limit, but an energy label is required', 'The stricter European requirement of 2021 (Tier 2)'],
          answer: 'The stricter European requirement of 2021 (Tier 2)',
          why: 'The EU made the requirement stricter in two steps; “tier” means step. Since July 2021 the second step applies to new transformers. A grid operator may demand more than that, but not less.',
        },
        {
          q: 'Two suppliers offer a transformer. You want the cheapest over its whole life, so including the energy it loses. Put the steps in order.',
          kind: 'order',
          items: [
            'Check that both meet the European limit for loss',
            'Work out what the loss costs over the whole life',
            'Add that amount to the purchase price',
            'Choose the offer with the lowest total',
          ],
          why: 'What does not meet the law drops out at once: no need to calculate it. Then you turn the loss into an amount, because you cannot add kW and euros. It takes the total to show who is really cheaper.',
        },
        {
          q: 'A colleague compares offers for transformers. He wants to include what their energy loss costs: in the core (day and night) and in the copper (when it is busy). Which steps are wrong? Select all that apply.',
          kind: 'all',
          options: ['Choosing on the lowest purchase price after all', 'Calculating the loss of the core over a whole year', 'Calculating with an energy price from years ago', 'Checking that the winner also wins if energy gets dearer', 'Counting loss in the copper as heavily as in the core'],
          answers: ['Choosing on the lowest purchase price after all', 'Calculating with an energy price from years ago', 'Counting loss in the copper as heavily as in the core'],
          why: 'The core loses energy each hour (no-load loss), the copper mainly in the busy hours (load loss). Count them equally and the copper looks too expensive. An old price makes loss look too cheap. And if you choose on purchase price, you pay the difference later for decades.',
        },
      ],
      practice: [
        {
          q: 'A buyer compares transformers that last for decades. He includes what their energy loss costs. Energy happens to be cheap this year, so he wants to calculate with that low price. What do you say?',
          options: ['Calculate with the average price of recent years', 'Fine: this is the one price you know for certain', 'Calculate with an expected, a high and a low price', 'Calculate with the highest price of recent years'],
          answer: 'Calculate with an expected, a high and a low price',
          why: 'He is buying for decades, and nobody knows the future price. With a price that is too low a wasteful transformer looks cheap, and you pay later. One price, even an average or a high one, does not show whether his choice would flip. If the same transformer wins at a high and a low price, you are fine.',
        },
      ],
      situation: {
        scene: 'You’re in a tender evaluation at a regional grid operator for several hundred distribution transformers a year. Purchasing wants to award on price, because “all offers meet Tier 2 anyway”.',
        ask: 'What do you say?',
        model: 'Tier 2 is the floor, not the comparison. Over 40 years the losses can cost more than the unit itself, so we should compare price plus the capitalised losses at our A and B values. Which values do we use, and are they based on today’s energy price and the real average loading? Let’s rank the offers both ways and see whether the winner changes.',
        rubric: [
          'Explains that Tier 2 is a minimum, not a tie',
          'Proposes comparing price plus capitalised losses',
          'Checks the A and B assumptions and tests the ranking',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds why the cheapest transformer is often not the cheapest one to own.',
      terms: [
        { term: 'Ecodesign Regulation', def: 'EU Regulation 548/2014, amended by 2019/1783, that caps the no-load and load losses of new transformers.' },
        { term: 'Tier 2', def: 'The stricter Ecodesign loss limits, in force since July 2021; for 630 kVA at most 540 W no-load and 4,600 W load losses.' },
        { term: 'Loss capitalisation', def: 'Comparing offers on price plus A × no-load loss plus B × load loss, with A and B in euros per kW.' },
        { term: 'Amorphous core', def: 'Transformer core of thin glassy metal ribbon with much lower no-load losses than grain-oriented steel.' },
      ],
    },
    {
      id: 'eng.transformers.voltage',
      gist: 'Voltage must stay within 230 V ±10% while it sags in winter and rises in summer; each remedy solves a different part.',
      title: 'Keeping the voltage in the band',
      pre: [
        {
          q: 'On a sunny afternoon forty homes in a long street send power from their solar panels back. What happens to the voltage at the last home in the street?',
          options: ['It falls, just like on a winter evening', 'It stays the same in the whole street, thanks to the transformer', 'It rises, because the current now runs out of the street', 'It jumps back and forth between too high and too low'],
          answer: 'It rises, because the current now runs out of the street',
          why: 'Current runs from a high to a low voltage. So if the current is to leave the street, the voltage at the homes must be higher than at the transformer. The last home is furthest away and gets the highest. If it gets too much, solar panels switch themselves off.',
        },
      ],
      parts: [
        {
          id: 'band',
          title: 'The band and the voltage rise',
          model: { id: 'eng.transformers.voltage.band', after: 0 },
          teach: [
            'The voltage band is 230 V ±10%, so 207 to 253 V. Each week 95% of the ten-minute averages must be inside it, and none may be above 253 V. Along an LV cable the voltage changes by current times resistance. On a winter evening, current flows to the homes and the voltage drops towards the end. On a sunny afternoon, inverters push current back and the voltage goes up: voltage rise.\n\nSo distribution transformers send out a bit more than 230 V, often about 240 V at no load.',
          ],
          why: [
            'A cable has resistance, so current through it makes voltage drop away: when current runs towards the homes, the voltage sags towards the end. When inverters push current back, it rises instead. The station therefore starts a little high.',
          ],
          simpler: [
            'Picture a long extension lead with a hairdryer at the end: the dryer blows weaker because the lead eats voltage on the way. That is how the voltage sags in a long street on a winter evening. On a sunny afternoon it is reversed: the panels push current back and the voltage at the end rises.',
          ],
          ask: ['r0', 'r5'],
        },
        {
          id: 'taps',
          title: 'Tap steps and regulated units',
          teach: [
            'An off-load tap changer moves that setting in 2.5% steps, about 6 V. When winter drop and summer rise are both large, one fixed setting may no longer fit: lower it for summer and the winter evening falls below 207 V.\n\nA regulated distribution transformer has an on-load tap changer of its own, often with electronic or vacuum switching, and adjusts the LV voltage automatically, several times a day. It costs more and adds parts that can fail. Dutch operators have run pilots and first series.',
          ],
          why: [
            'A tap moves the level of the whole station. The winter sag and the summer rise lie on either side of the band, so a fixed setting just moves one problem onto the other. A regulated transformer keeps adjusting.',
          ],
          simpler: [
            'Picture the volume knob of a radio in a kitchen that is quiet on some days and noisy on others. A fixed setting is never right: set it for the quiet day and it is too soft on the busy day. A regulated transformer turns the knob itself.',
          ],
          ask: ['r1'],
        },
        {
          id: 'inverters',
          title: 'What inverters can do',
          teach: [
            'Inverters can help. With Q(U) control, an inverter absorbs reactive power, the part of AC current that swings back and forth without delivering energy, when the voltage gets high. That lowers the voltage through the reactance of the grid.\n\nThe catch: LV cables are mostly resistance, so reactive power helps much less there than on MV lines, and it adds current and losses. Many inverters simply switch off when the voltage stays above 253 V, which the customer sees as lost yield.',
          ],
          why: [
            'Reactive power moves the voltage through the line’s reactance, not its resistance. An LV cable is mostly resistance, so you need a lot of reactive current for little effect, and that current causes extra losses itself.',
          ],
          simpler: [
            'Picture a door: push close to the hinge and it hardly moves, push at the edge and it swings open easily. On medium-voltage lines reactive power sits at the edge of the door. On LV cables it sits at the hinge: it takes much effort and does little.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'remedies',
          title: 'Competing remedies',
          teach: [
            'The options compete: a heavier or extra LV cable, a new station closer to the homes (shorter cables), a regulated transformer, inverter settings, or batteries. Each fixes a different part. Cable work lowers the resistance; a new station halves the distance; a regulated transformer moves the whole level but cannot fix a big difference between two cables on the same station.\n\nExperts argue whether regulated transformers are a cheap bridge or a costly detour before cable work that comes anyway.',
          ],
          why: [
            'Each remedy acts at a different point: the cable’s resistance, the distance, the level of the station or the feed-in peak. A transformer shifts everything together, so a cable that is too high on its own stays a cable problem.',
          ],
          simpler: [
            'Picture a traffic jam in a city. A wider road is a heavier cable, a new exit near the district is a new station, and a traffic controller who sets the whole city at the same time is the regulated transformer. It does not help if only a single street is full.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'field',
          title: 'Measure before you change a tap',
          model: { id: 'eng.transformers.voltage.tapfit', after: 'example' },
          teach: [
            'Typical failures: a complaint about tripping inverters answered with a tap change that later causes low voltage in winter; measurements only at the station, not at the far end; one phase full of panels while the others are not.\n\nA sharp question: “What are the highest and lowest voltages at the far end, measured over a whole year, and on which phase?”',
          ],
          why: [
            'At the far end of the cable the sag and the rise are largest, and each phase has its own load. Only measuring a whole year per phase shows whether a setting solves the problem or just moves it.',
          ],
          simpler: [
            'Picture a thermostat in the living room: it says nothing about the cold bedroom at the back. If you adjust only on what the living room says, the bedroom stays cold, or another room gets too hot. So measure at the far end of the cable, in all seasons and per phase.',
          ],
          example: {
            kind: 'faded',
            text: 'A 630 kVA station feeds six LV cables. The transformer sends out 240 V with the tap in the middle. On a winter evening the longest cable drops 20 V towards its end; on a sunny June afternoon it rises 14 V. The band is 207 to 253 V; one tap step is about 6 V. The operator expects the winter drop on that cable to grow to 30 V once heat pumps arrive.',
            ask: 'Does one tap step down solve the summer problem now, and does it still work after the heat pumps arrive?',
            reveal: 'Now: in summer the end of the cable reaches 254 V, just above 253 V. One step down gives about 248 V in summer and 214 V in winter: both inside the band, so yes, for now.\n\nWith heat pumps the winter value falls to about 204 V, below 207 V, while stepping back up brings the summer problem back. The fixed tap is stuck between the two limits. Real options: a heavier cable or an extra station for that long cable, or a regulated transformer if the other cables show the same pattern.',
          },
          ask: ['r6'],
        },
      ],
      said: 'What engineers say: “There’s no tap position left that works in both January and June. That cable needs work, or the station needs a regulated transformer.”',
      recall: [
        {
          q: 'On a winter evening the voltage at the end of a long street is lower than at the start. Voltage is lost in the cable on the way. What does the amount depend on?',
          options: ['On the brand of the solar panels and of the cable', 'On the size of the transformer and its number of settings', 'On the age of the cable and its kind of insulation', 'On how much current flows and how much resistance the cable has'],
          answer: 'On how much current flows and how much resistance the cable has',
          hint: 'Think of water in a long, thin hose: why does just a trickle come out at the end?',
          why: 'The busier the street and the longer or thinner the cable, the more is lost on the way. So there are two ways to do something about it: less current through the cable at once, or a thicker or shorter cable.',
        },
        {
          q: 'In a street full of solar panels the voltage is too high in summer. A technician sets the transformer’s tap changer one step lower. That setting stays like that all year. What is the risk?',
          options: ['On sunny afternoons the voltage gets even higher', 'On winter evenings the voltage at the end gets too low', 'The transformer loses more energy without use', 'The voltage in the three phases gets out of step'],
          answer: 'On winter evenings the voltage at the end gets too low',
          why: 'In winter it is the other way round: heat pumps and lamps draw power, and the voltage drops towards the end of the street. If you then start one step lower, it can fall below the limit of 207 volts. So look at summer and winter.',
        },
        {
          q: 'Solar panels can push the voltage down with “reactive power”: current that swings back and forth without delivering energy. On a 10,000-volt cable that works well, on a thin cable in the street hardly. Why?',
          options: ['Such current does not fit through a thin cable, which gets too hot from it', 'A thin cable mainly has resistance, and that current does little against it', 'Solar panels cannot make such current in a street', 'The rules forbid solar panels to make such current in a street'],
          answer: 'A thin cable mainly has resistance, and that current does little against it',
          why: 'Current that swings back and forth affects the voltage through the magnetic field around a cable. In a thin street cable that effect is small compared with the resistance. You do get extra current and heat in the cable, but the voltage hardly drops.',
        },
        {
          q: 'A regulated transformer in a neighbourhood station adjusts the voltage by itself, for all street cables at once. Which problem can it NOT solve on its own?',
          options: ['In summer the voltage in the whole neighbourhood is too high', 'In winter the voltage in the whole neighbourhood is too low', 'On one long cable the voltage is too high, on another too low', 'In the afternoon the voltage is too high, in the evening too low'],
          answer: 'On one long cable the voltage is too high, on another too low',
          why: 'It moves the voltage of all cables together, up or down. Lower it for one cable and it drops even further on the other. A large difference between cables needs a heavier cable or an extra station.',
        },
        {
          q: 'At the end of a long street the voltage is not right. There are four solutions. What does each one do?',
          kind: 'match',
          pairs: [
            ['A thicker cable', 'Gives the current less resistance over the same distance'],
            ['An extra secondary substation closer by', 'Makes the distance shorter that the current must travel'],
            ['A transformer that adjusts itself', 'Sets the voltage higher or lower for all streets at once'],
            ['Solar panels that help steer (Q(U) control)', 'Pushes the voltage down a little when it gets too high'],
          ],
          why: 'The first two tackle the loss on the way: a better path or a shorter path. The third shifts everything at once, so it does not help if one street is too high and the other too low. The fourth costs little, but also does little in a street.',
        },
        {
          q: 'A cable runs from a transformer along a long street with homes and solar panels. What is true about the voltage in that street? Select all that apply.',
          kind: 'all',
          options: ['On a sunny afternoon it is lowest at the end', 'On a winter evening it is lowest at the end', 'Solar panels sending power back push it up', 'It may be 20% higher or lower than 230 volts', 'The transformer starts at 230 volts, without margin'],
          answers: ['On a winter evening it is lowest at the end', 'Solar panels sending power back push it up'],
          why: 'In winter the current runs into the street and voltage is lost on the way. In summer it runs out and the voltage rises instead. The voltage may differ by 10%. To leave room for the loss on the way a transformer starts a bit higher, at about 240 volts.',
        },
        {
          q: 'In a street solar panels switch themselves off because the voltage is too high. A technician wants to set the transformer one step (tap) lower, for the whole year. What should you measure first?',
          options: ['The voltage at the end of the street, for a whole year', 'The voltage at the transformer, on the sunniest day', 'The voltage at the end of the street, on the sunniest day', 'The voltage at the transformer, for a whole year'],
          answer: 'The voltage at the end of the street, for a whole year',
          why: 'The new setting also applies on winter evenings, when the voltage is low instead. So you want to know the highest and the lowest point of the year, where it is worst: at the end of the street. One sunny day is enough to understand the complaint, but not to choose the setting.',
        },
      ],
      practice: [
        {
          q: 'In a street full of solar panels the voltage gets too high. Panels can lower it with “reactive power”. On long medium-voltage lines that works well. A colleague wants it in this street too. What is the best response?',
          kind: 'best',
          options: ['First have someone work out how much it does on this cable', 'Switch it on, and see after one summer whether it was enough', 'First have someone work out how much power the panels supply', 'Rather set the transformer lower, for the whole year'],
          answer: 'First have someone work out how much it does on this cable',
          close: 'Switch it on, and see after one summer whether it was enough',
          why: 'A street cable mainly has resistance, and then reactive power does much less than on a long line. So calculate first, or the voltage may still be too high. Switching it on at once is right if the voltage is just slightly too high. Set the transformer lower all year, and the voltage is too low in winter.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. Twelve households in one street complain that their inverters switch off on sunny days. A team leader proposes lowering the tap at the station, “as we did last year elsewhere”.',
        ask: 'What do you ask before the tap is changed?',
        model: 'What do we know about the voltage at the far end over a whole year, not just on sunny days? If winter evenings already sit near 207 V, lowering the tap moves the problem to January. Are the panels spread over the three phases, or is one phase overloaded? And which cables on this station show the same pattern: if it is one long cable, that cable needs work; if it is all of them, a regulated transformer may be the better fix.',
        rubric: [
          'Asks for year-round voltage data at the far end',
          'Checks the winter low before lowering the tap',
          'Looks at phase balance and whether one cable or the whole station is affected',
        ],
      },
      sayIt: 'Explain to an annoyed solar customer in 60 seconds why their inverter switches off on sunny days and what the grid operator can do.',
      terms: [
        { term: 'Voltage band', def: 'The allowed range at the customer: 230 V ±10% on LV, so 207 to 253 V.' },
        { term: 'Voltage rise', def: 'The voltage at the end of a cable climbs above the substation’s because customers feed in.' },
        { term: 'Regulated distribution transformer', def: 'Distribution transformer with its own on-load tap changer that adjusts the LV voltage automatically.' },
        { term: 'Reactive power', def: 'Power that flows back and forth to build magnetic fields, in kvar; it does no work but loads the cables.' },
        { term: 'Q(U) control', def: 'Inverter setting that absorbs more reactive power as the voltage rises, to hold it down.' },
      ],
    },
    // Topic: Loading, ageing and condition
    {
      id: 'eng.transformers.ageing',
      gist: 'Heat ages the paper: above a hotspot of 98 °C the ageing rate roughly doubles per 6 °C, so look at the whole load profile.',
      title: 'Loading, temperature and ageing',
      pre: [
        {
          lintOk: 'Operations count for switches, so it seems to hold here too; for a transformer heat is what counts.',
          q: 'Two transformers are the same age. One is almost worn out, the other far from it. What usually makes the difference?',
          options: ['How hot the paper inside has become', 'In which year they were put into use', 'How often they were switched on and off', 'How long ago they were last maintained'],
          answer: 'How hot the paper inside has become',
          why: 'Paper keeps the copper wires apart. Heat slowly makes that paper brittle, and that never heals. So a transformer that was hot for years can be worn out while a cool one of the same age is still fine.',
        },
      ],
      parts: [
        {
          id: 'paper',
          model: { id: 'eng.transformers.ageing.paper', after: 0 },
          title: 'Paper, heat and the hot spot',
          teach: [
            'Inside a transformer, the windings are wrapped in paper soaked in oil. That paper is the insulation, the layer that keeps the current in the copper. Heat slowly breaks it down, and it cannot be replaced without rebuilding the windings.\n\nThe hot-spot temperature, the temperature at the hottest point of the winding, sets the pace. Standard paper is designed for a hot spot of 98 °C. As a rule of thumb from IEC 60076-7, every 6 °C above that roughly doubles the ageing rate. Thermally upgraded paper stands 110 °C.',
          ],
          why: [
            'Heat breaks the long cellulose chains in the paper down bit by bit, and broken chains make the paper brittle. Chemical reactions run faster when it is hotter, so the pace climbs ever more steeply with temperature.',
          ],
          simpler: [
            'Picture a piece of fruit lying in the sun: the warmer the spot, the faster it turns brown and soft, and there is no turning back. The paper around the copper windings works that way: the hotter the hottest point, the faster it breaks down, and new paper cannot go in without rebuilding the windings.',
          ],
          ask: ['r0'],
        },
        {
          id: 'inertia',
          title: 'Thermal inertia and the load profile',
          model: { id: 'eng.transformers.ageing.inertia', after: 0 },
          teach: [
            'That is why a cool-running transformer can last 40 to 60 years, while one that runs hot for years can lose decades.\n\nThermal inertia helps: the oil and steel heat up slowly, with a time constant of about three hours, so a one-hour evening peak at 120% does little harm, while weeks at 120% do a lot. Engineers therefore look at the load profile, the load hour by hour over a day and a year, not only at the peak.',
          ],
          why: [
            'Oil and steel have a lot of mass and take up heat slowly, so the temperature follows the load with hours of delay. A short peak is over before the paper really gets hot, a long peak is not.',
          ],
          simpler: [
            'Picture a swimming pool in summer: a warm afternoon hardly changes the water temperature, only weeks of warm weather do. A transformer is the same: short peaks do not heat the oil and steel, long peaks do. That is why an engineer looks at the pattern over time.',
          ],
          ask: ['r2'],
        },
        {
          id: 'profile',
          title: 'New loads, hotter stations',
          teach: [
            'Heat pumps, electric cars and solar panels change that profile. Many secondary substations now run hotter, for longer, than they were designed for: on winter evenings and on sunny summer afternoons.\n\nExperts argue about how far you can push them. Some operators accept regular overloads to buy time until the grid is reinforced; others warn that this eats the remaining life of thousands of units at once, so failures later arrive in a wave.',
          ],
          why: [
            'A heat pump runs in all homes together when it is cold, and solar panels feed back together. So the peaks pile up at the same moment and the transformer stays hot longer and more often.',
          ],
          whyMore: [
            'Many substations were built in the same years and so age at the same pace. If they all run warmer now, they also reach their end in the same years: the wave of failures some warn about.',
          ],
          simpler: [
            'Picture a bridge built for ordinary traffic, while heavier lorries now keep crossing it. The bridge still holds, but the wear goes faster. New heat pumps, charging points and solar panels work on a transformer in a substation the same way.',
          ],
          ask: ['r4'],
        },
        {
          id: 'oil',
          title: 'The oil as a health check',
          teach: [
            'For large substation transformers, the oil is a health check. Dissolved gas analysis (DGA) measures the gases dissolved in an oil sample.\n\nHydrogen points to partial discharge: tiny sparks inside the insulation that do not yet bridge it. Acetylene points to arcing, ethylene to overheating, and carbon monoxide to paper breaking down. The trend over time matters more than one value. Large transformers often have an online DGA monitor that samples every few hours.',
          ],
          why: [
            'Faults in a transformer overheat or discharge the oil and paper, and that breaks them down into gases that dissolve in the oil. Each kind of fault gives its own mixture. The trend shows whether it is getting worse.',
          ],
          simpler: [
            'Picture a kitchen where something is burning: from the smell you can tell whether it is toast, fat or a pan, before there are any flames. An engineer smells the oil the same way: each gas is the smell of a different kind of fault, and a smell that grows stronger is a bad sign.',
          ],
          example: {
            kind: 'worked',
            text: 'A 150/10 kV transformer of 40 MVA shows a rising level of acetylene in its quarterly oil samples: from 0 to 3 to 9 ppm (parts per million) in a year. Acetylene means arcing inside.\n\nThe asset manager orders a sample now and then every week, an online monitor and an inspection of the on-load tap changer: it switches under load, and a leak from its own oil compartment into the main tank is a common source. The outage is planned within six weeks, but if the gas keeps rising, the transformer is switched off at once. Without DGA, the first sign might have been a failure taking out the whole substation.',
          },
          ask: ['r1', 'r5'],
        },
        {
          id: 'sealed',
          title: 'Sealed units and what to ask',
          teach: [
            'Secondary substation transformers are different: there are tens of thousands of them, mostly hermetically sealed (closed airtight, with no opening to take oil from easily), so they are rarely sampled. Operators decide what to replace from age, measured load and failure data. Smart meters and station monitoring now give much better load data than a few years ago.\n\nTypical failure: a replacement list based on age alone. A sharp question: “How many hours a year did this unit run above its rating?”',
          ],
          why: [
            'A sealed tank has no tap for an oil sample, and with tens of thousands of stations sampling is too costly. So the network operator estimates condition from what is already known: age, measured load and earlier failures.',
          ],
          simpler: [
            'A family doctor with a whole village as patients cannot take blood from everybody. So the doctor looks at age, lifestyle and past illnesses to decide who is checked soonest. A network operator likewise decides which sealed transformer is replaced soonest.',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “The DGA shows acetylene trending up. That’s arcing; we need to get inside before it lets go.”',
      recall: [
        {
          q: 'A transformer supplies a lot of current. The thermometer in its oil is well below the limit. “So the paper around the copper wears slowly”, says a colleague. What do you answer?',
          options: ['Right: the paper lies in the oil, so it is just as warm as the oil', 'Right: on a cool day the copper stays as cool as the outside', 'Wrong: the copper is hotter than the oil, and the paper is there', 'Wrong: the paper wears from the vibration, and does so in cool oil too'],
          answer: 'Wrong: the copper is hotter than the oil, and the paper is there',
          hint: 'Think about where the paper is and what the dial measures.',
          why: 'The heat forms in the copper and goes to the oil after that. So it is hottest close to the copper, and that is just where the paper is. The thermometer in the oil does not see that. So ask how hot the hottest point is, the hotspot.',
        },
        {
          q: 'Current jumps across inside a transformer: an arc (a spark that keeps burning). The heat creates gas in the oil. A lab technician can measure that. Which gas gives such an arc away?',
          options: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Acetylene'],
          answer: 'Acetylene',
          why: 'Acetylene forms at extreme heat, as in an arc. That way you know something is wrong inside without opening the transformer. The other three gases are also in ordinary air, so they say nothing about an arc.',
        },
        {
          q: 'A transformer supplies 20% more than it was built for. For one hour that usually does little harm, for weeks on end it does. Why?',
          options: ['The oil cools faster during a short peak', 'It warms up slowly: that takes hours', 'A short peak usually falls in the cool night', 'A switch absorbs the extra current for an hour'],
          answer: 'It warms up slowly: that takes hours',
          why: 'There is a lot of oil and steel in it, and that does not get warm just like that. After an hour it is far from its hottest. Compare it with a sprint: you can keep it up for ten seconds, not for a whole match.',
        },
        {
          q: 'A grid operator regularly has the oil of large transformers tested. Of the small ones in the street hardly ever. Why?',
          options: ['The oil in small transformers does not age', 'The regulator forbids it for small transformers', 'There are tens of thousands, and most are sealed', 'Small transformers contain no oil but air'],
          answer: 'There are tens of thousands, and most are sealed',
          why: 'Visiting tens of thousands and opening a sealed tank costs more than it yields. Their oil does age. So for small transformers the grid operator watches other things: age, how busy they are and which types often fail.',
        },
        {
          q: 'A transformer has been in the same street for thirty years. It now gets warm more often and for longer than before. What can cause that? Select all that apply.',
          kind: 'all',
          options: ['The oil and steel inside warm up slowly', 'The homes got a heat pump, which runs on cold evenings', 'There are solar panels that send a lot back on sunny afternoons', 'Electric cars are charged in the street in the evening', 'A bigger transformer was put in the secondary substation'],
          answers: ['The homes got a heat pump, which runs on cold evenings', 'There are solar panels that send a lot back on sunny afternoons', 'Electric cars are charged in the street in the evening'],
          why: 'Whatever sends extra current through the transformer makes it warmer, even if that current goes the other way, as with solar panels. That oil and steel warm up slowly helps instead. And a bigger transformer has it easier and stays cooler.',
        },
        {
          q: 'An engineer explains why one transformer wears faster than another. What is each word about?',
          kind: 'match',
          pairs: [
            ['Insulation paper', 'The part around the copper that wears from heat'],
            ['Hotspot', 'The hottest place inside, which decides how fast that goes'],
            ['Slow warming', 'The reason a short peak does little harm'],
            ['Load profile', 'How much current it supplies, hour by hour'],
          ],
          why: 'It is all about that paper: when it is used up, so is the transformer. How hot it gets depends on how much current it supplies and for how long. That is why an engineer looks at the whole day, and not at the highest peak.',
        },
      ],
      practice: [
        {
          q: 'A grid operator wants to know which of its 30,000 small transformers must be replaced first. It knows how old they are and how much power they supply. How does it sort them best?',
          kind: 'best',
          options: ['By age, hours above their rating and faults per type', 'By age, because the oldest transformer fails first', 'By rust and leaks that you see on the outside of the transformer', 'By the number of smart meters connected to it'],
          answer: 'By age, hours above their rating and faults per type',
          close: 'By age, because the oldest transformer fails first',
          why: 'A young transformer that often got too hot can be worse off than an old one that had it easy. Here it has been measured how hard they work, so use that. Sorting by age alone is right if you have no measurements and no fault figures.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator in a meeting about replacing secondary substation transformers. The plan is to replace everything older than 45 years. An engineer says: “Some of the 30-year-old ones are in worse shape.”',
        ask: 'What do you ask?',
        model: 'What data do we have per transformer besides age: load measurements, how often they ran above rating, failure history? Ageing depends on temperature, so a heavily loaded 30-year-old unit can be closer to the end than a lightly loaded 45-year-old. Can we rank the list on load and condition, not just on age?',
        rubric: [
          'Questions age as the only criterion',
          'Links ageing to load and temperature',
          'Proposes ranking by load and condition data',
        ],
      },
      sayIt: 'Explain to an asset manager from another sector in 60 seconds what makes a transformer age and how you can see it.',
      terms: [
        { term: 'Hot-spot temperature', def: 'Temperature at the hottest point of the winding, which sets the ageing rate; design value 98 °C for standard paper.' },
        { term: 'Thermal inertia', def: 'A transformer heats up and cools down slowly, over hours, so short peaks do little harm.' },
        { term: 'Load profile', def: 'Power use over time, usually per 15 minutes, showing base load and peaks.' },
        { term: 'DGA', def: 'Dissolved gas analysis: gases in the oil that reveal internal faults.' },
        { term: 'Partial discharge', def: 'Tiny sparks inside insulation that do not yet bridge it; an early sign of damage.' },
      ],
    },
    {
      id: 'eng.transformers.loading',
      gist: 'Loading above nameplate is possible within IEC 60076-7 limits if you track temperature and loss of life; the cool night pays for the hot evening.',
      title: 'How far can you load a transformer?',
      pre: [
        {
          q: 'A transformer says how much it can supply: its rated power. On a cold evening it supplies 20% more for two hours, and much less the rest of the day. Is that allowed?',
          options: ['Yes, if it does not get too hot inside', 'No, above its rated power is not allowed, not even briefly', 'Yes, as long as the oil is fresh', 'Yes, if it is younger than ten years'],
          answer: 'Yes, if it does not get too hot inside',
          why: 'A transformer breaks from heat, not from a number on a rating plate. On a cold evening it gets rid of its heat well, and in two hours it warms up just partly. The international guide allows this, as long as you keep an eye on the temperature.',
        },
      ],
      parts: [
        {
          id: 'rating',
          title: 'Rating and the loading guide',
          teach: [
            'The nameplate rating is a continuous load at a reference ambient temperature, 20 °C on average for IEC transformers, at which the hot spot reaches 98 °C. Real load is never continuous: it follows the load profile, and the air is often colder.\n\nThe loading guide, IEC 60076-7, lets you go above the rating as long as you keep track of temperature and ageing. A cold winter evening is the easy case: cold air cools well, exactly when the heat-pump peak comes.',
          ],
          why: [
            'The nameplate rating is the current at which the winding just reaches its design temperature in a standard ambient. Colder air carries away more heat, so there is room to load more. Real load is also seldom continuous all day.',
          ],
          simpler: [
            'The nameplate is like the pace at which a runner can keep going all day at a standard temperature. When it is cold, the pace can be higher for a while, because the body gets rid of heat more easily. A transformer also seldom runs at full power all day.',
          ],
          ask: ['r5'],
        },
        {
          id: 'rate',
          title: 'The relative ageing rate',
          teach: [
            'The guide uses the relative ageing rate: 1 at a 98 °C hot spot, doubling every 6 °C hotter and halving every 6 °C cooler. Add up rate × hours over a day and you get the loss of life in “normal hours”.\n\nA day with a hot evening and a long cool night can use less than 24 normal hours: the hot evening is paid for by the cool night. A day that stays hot for long uses more than 24.',
          ],
          why: [
            'Paper wears out faster the hotter it is: each 6 °C more doubles the pace, each 6 °C less halves it. So you add up pace times time, and a cool night can make up for a hot evening.',
          ],
          simpler: [
            'Picture a household’s daily budget: an expensive evening is affordable if the rest of the day is thrifty. The network operator adds up the ageing over all the hours the same way. The hot evening costs a lot, the cool night almost nothing, and the total decides whether the day was too heavy.',
          ],
          example: {
            kind: 'worked',
            text: 'A 400 kVA station feeds a street where heat pumps arrived. Monitoring shows 4 hours a day at a 110 °C hot spot on cold evenings and 20 hours at about 80 °C.\n\nAt 110 °C ageing runs about four times as fast as at 98 °C; at 80 °C about an eighth. Together that is over 18 normal hours of life for the day, under 24. The hot spot stays under 120 °C, so the planner leaves the unit in and puts the station on the list for a 630 kVA unit in two years.',
          },
          ask: ['r0'],
        },
        {
          id: 'limits',
          title: 'Limits beyond ageing',
          teach: [
            'There are limits beyond ageing. For distribution transformers the guide gives, for normal cyclic loading, at most 1.5 times rated current, a 120 °C hot spot and a 105 °C top-oil temperature, the temperature of the oil at the top of the tank. For emergency loading, after a fault elsewhere, it allows up to 1.8 times rated current and a 140 °C hot spot, for a limited time.\n\nAbove about 140 °C, gas bubbles can form in the paper and oil and cause a breakdown at once.',
          ],
          why: [
            'At high temperature more happens than slow ageing. From about 140 °C moisture in the paper is released as gas bubbles, which can break the insulation down at once. So hot spot, top oil and current all have limits.',
          ],
          simpler: [
            'Picture a pressure cooker: slow stewing can go on for a long time, but above a certain temperature the steam can suddenly force its way out. So there is a limit on the temperature, even if the food does not suffer yet. The same above a certain hot spot: bubbles form that do damage immediately.',
          ],
          ask: ['r1', 'r3', 'r4'],
        },
        {
          id: 'data',
          title: 'The data you need',
          teach: [
            'To use this you need data: the load per quarter of an hour, the ambient temperature, ideally the top-oil temperature. Station monitoring and smart meters now give this for many secondary substations. A thermal model turns load into hot spot and ageing.\n\nExperts argue about margins: how sure are we of the measured load, of the cooling of a kiosk in a hot summer, of the real state of 40-year-old paper?',
          ],
          why: [
            'A thermal model works out how warm the oil and winding get: the load puts heat in, the surroundings carry it off. Without load per quarter-hour and outside temperature there is nothing to compute; the top oil checks the model.',
          ],
          simpler: [
            'Picture a weather forecast: without temperature, wind and air pressure nobody can predict the weather. In the same way a model for a transformer’s temperature needs the load and the outside temperature, plus a measurement of the oil to check that the model is right.',
          ],
          ask: ['r6'],
        },
        {
          id: 'traps',
          title: 'Typical failures',
          teach: [
            'Typical failures: judging a station by its peak alone; using the rating at 20 °C on a 32 °C summer day in a sunny kiosk; forgetting that a long solar peak in warm air is harder than a short winter peak.\n\nA sharp question: “How many hours last year was the hot spot above 98 °C, and how much life did that use?”',
          ],
          why: [
            'A peak does not say how long it stayed hot. Warm outside air and a kiosk in the sun carry off less heat than the conditions of the nameplate. So the combination of height, duration and air temperature counts.',
          ],
          simpler: [
            'Picture a cup of coffee: in a cold room it cools within minutes, in a warm room it stays hot much longer. The same load therefore does not heat a transformer equally: it depends on the air around it and on how long the load lasts.',
          ],
          ask: ['r2', 'c0'],
        },
      ],
      said: 'What engineers say: “It peaks at 115%, but only for three hours on cold evenings. On ageing it’s fine; watch it in a summer heatwave.”',
      recall: [
        {
          q: 'The hotter a transformer, the faster it wears. Today it was very hot for five hours and cool for nineteen. How do you calculate how much it wore today?',
          options: ['Measure at noon how warm the oil is, and calculate with that', 'Use the hottest moment of the day for the full 24 hours', 'Take the average temperature of the day, and use that', 'Do hot and cool hours separately, and add up the wear'],
          answer: 'Do hot and cool hours separately, and add up the wear',
          hint: 'A hot hour and a cool hour do not wear equally. Can you then lump them together?',
          why: 'With each 6 degrees more, wear goes twice as fast. So five hot hours can cost more than the nineteen cool ones together. An average hides that, and using the hottest moment makes it look far too bad.',
        },
        {
          q: 'A guide says how heavily you may load a transformer for a few hours a day. It must not get too hot inside. What else does the guide set a limit on?',
          options: ['On nothing: if it stays cool inside, the rest is allowed', 'On its age, and how often its voltage has been adjusted', 'On how much current flows, and how hot the oil gets', 'On the temperature outside, and how damp the air is'],
          answer: 'On how much current flows, and how hot the oil gets',
          hint: 'The hottest place is hard to measure. What can you watch more easily?',
          why: 'You cannot see the hottest place (the hotspot), but you can measure the current and the oil. For a daily peak the limit is 1.5 times the normal current and 105 degrees for the oil at the top. In an emergency it may go higher for a while.',
        },
        {
          q: 'A transformer has two peaks of the same height: a long one on hot summer afternoons from solar panels, and a short one on winter evenings. Why is the summer peak harder on it?',
          options: ['Solar panels give direct current, and that heats the copper more', 'The air is warm, and the oil has hours of time to warm up', 'It is on a lower setting in summer, and that costs more energy', 'The air is damp in summer, and that attacks its paper faster'],
          answer: 'The air is warm, and the oil has hours of time to warm up',
          why: 'It has to lose its heat to the outside air, and that is already warm in summer. Also, the sun shines for hours, so the oil reaches its full temperature. A short peak in freezing cold is over before it gets really hot.',
        },
        {
          q: 'Because of a fault a transformer gets far too much to handle. Inside it gets hotter than 140 °C. Why is that dangerous, even if it lasts just a short time?',
          options: ['The oil turns thick and stops flowing round', 'The switch for the voltage gets stuck', 'The iron core loses more energy for good', 'Gas bubbles form, and current jumps through them'],
          answer: 'Gas bubbles form, and current jumps through them',
          why: 'There is always some moisture in the paper. At that heat it turns to gas, and a gas bubble holds back voltage much worse than oil. So a short circuit can occur at once. That is different from wear, which goes slowly.',
        },
        {
          q: 'There are limits to how hot a transformer may get inside and how much current it may supply. What does each value mean?',
          kind: 'match',
          pairs: [
            ['98 °C inside', 'This is what it was built for, day and night'],
            ['120 °C inside', 'The limit for a daily peak of a few hours'],
            ['1.8 times the normal current', 'The limit in an emergency that lasts longer'],
            ['140 °C inside', 'Immediate danger: gas bubbles can form in the oil'],
          ],
          why: 'Think of a rev counter: up to 98 degrees at the hottest place (the hotspot) is the green part. Up to 120 is allowed, but it costs lifetime. In an emergency, when a neighbouring station fails, more current may pass for a while. At 140 a short circuit can occur at once.',
        },
        {
          q: 'A transformer says 400 kVA. What is true about that number? Select all that apply.',
          kind: 'all',
          options: ['This much it may supply day and night at a normal temperature', 'On a cold evening it can go above it for a while', 'If it goes above it, it breaks at once', 'Above it is allowed, if you track how hot it gets', 'It already allows for long hot summer afternoons'],
          answers: ['This much it may supply day and night at a normal temperature', 'On a cold evening it can go above it for a while', 'Above it is allowed, if you track how hot it gets'],
          why: 'The number assumes a steady load at a normal outside temperature. In reality it is sometimes colder and sometimes warmer. So in frost it can do more, in a heatwave less. Too long above it costs lifetime, but it does not suddenly break.',
        },
        {
          q: 'A grid operator wants to calculate how hot a transformer gets inside. There is no thermometer at the hottest place (the hotspot). Which information does it need?',
          options: ['How much current it supplies per quarter-hour, and the air temperature', 'What it cost, and in which year it was built', 'How many customers are connected to it, and how big their fuses are', 'How it is connected inside, and what its rating plate says'],
          answer: 'How much current it supplies per quarter-hour, and the air temperature',
          why: 'The current makes the heat, and the outside air decides how well it can get away. Per quarter-hour, because a short peak hardly warms the oil and a long one does. If you also measure the oil, the calculation gets more accurate.',
        },
      ],
      practice: [
        {
          q: 'On cold evenings a transformer supplies 25% more than it was built for. A planner wants to replace it at once. What is the best first question?',
          kind: 'best',
          options: ['How old is the transformer, and when was it last inspected?', 'Which bigger transformer is available soon, and what does it cost?', 'Can its voltage go one step higher, so that the current drops?', 'How long does that peak last, and how hot does it then get inside?'],
          answer: 'How long does that peak last, and how hot does it then get inside?',
          close: 'How old is the transformer, and when was it last inspected?',
          why: 'It can easily take a short peak on a cold evening. It becomes urgent if the peak lasts long and it gets too hot inside. Age is a good second question: if the peak does harm, an old one goes first. Another tap setting changes the voltage, not how busy it is.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. A planner says 300 secondary substations in a region “are overloaded” because their winter peak exceeds 100% of rating, and wants them all replaced within three years.',
        ask: 'What do you ask?',
        model: 'Overloaded by what measure? A peak above 100% for a few cold hours can be within the loading guide. Can we compute for each station the hours with the hot spot above 98 °C, the daily loss of life and the highest hot spot, from the monitoring data and the ambient temperature? Then we replace first the ones that really age fast or reach the limits, and watch the rest.',
        rubric: [
          'Questions peak above 100% as the only criterion',
          'Asks for hot-spot hours and loss of life from real data',
          'Proposes ranking by ageing and limits, not by peak',
        ],
      },
      sayIt: 'Explain to a manager in 60 seconds why a transformer running at 115% is not always overloaded.',
      terms: [
        { term: 'Relative ageing rate', def: 'Ageing speed compared with a 98 °C hot spot: 1 there, doubling every 6 °C hotter.' },
        { term: 'Loss of life', def: 'The ageing used in a period, in normal hours: the sum of ageing rate × hours.' },
        { term: 'Normal cyclic loading', def: 'A daily load cycle that may exceed the rating as long as daily ageing and the limits (120 °C hot spot) are kept.' },
        { term: 'Emergency loading', def: 'Loading above normal limits after a fault elsewhere, for a limited time, accepting faster ageing.' },
        { term: 'Top-oil temperature', def: 'Temperature of the oil at the top of the tank; easier to measure than the hot spot.' },
      ],
    },
    {
      id: 'eng.transformers.dga',
      gist: 'Key gases point to certain kinds of fault, but one value says little: look at levels, ratios and rate of change.',
      title: 'Reading the oil: DGA and paper tests',
      pre: [
        {
          q: 'Heat in a transformer makes gas in the oil. A spark gives acetylene, a hot spot ethylene. Heated paper around the wires gives carbon monoxide. A lab finds much ethylene, some carbon monoxide, hardly any acetylene. Where do you look?',
          options: ['At a switch that sparks when it changes over', 'At a leak that lets moisture into the oil', 'At the cooling, as the transformer oil is too warm throughout', 'At a bad contact, right next to the wires'],
          answer: 'At a bad contact, right next to the wires',
          why: 'Ethylene points to one spot that gets far too hot, and carbon monoxide says there is paper nearby. Without acetylene a spark is unlikely. If all the oil is a bit too warm, it does not get hot enough for much ethylene. So one gas says little; the combination points to the place.',
        },
      ],
      parts: [
        {
          id: 'gases',
          title: 'Key gases and three checks',
          teach: [
            'A key gas is the gas that points to one kind of fault: hydrogen to partial discharge, methane and ethane to low-temperature overheating, ethylene to hotter overheating, acetylene to arcing, carbon monoxide and carbon dioxide to heated paper.\n\nOne value says little. IEC 60599 and IEEE C57.104 look at three things: levels against typical values for that type of transformer, ratios between gases, and the rate of change, how fast a gas grows between samples.',
          ],
          why: [
            'Each fault heats or discharges the oil at a different temperature, and each temperature breaks the oil molecules into different gases: discharge mostly gives hydrogen, heat ethylene, an arc acetylene. The gas mixture is a fingerprint of the fault.',
          ],
          simpler: [
            'Picture a tracker in the forest: every animal leaves a different trail, and a single footprint says little. What matters is the series of tracks and how fresh they are: that tells you which animal is walking and whether it is coming closer. You read the gases in the oil the same way.',
          ],
          ask: ['r4'],
        },
        {
          id: 'duval',
          model: { id: 'eng.transformers.dga.duval', after: 0 },
          title: 'The Duval triangle',
          teach: [
            'The Duval triangle is the best-known ratio method. Take methane, ethylene and acetylene, express each as a share of their sum, and plot the point in a triangle with zones: PD (partial discharge), D1 and D2 (low- and high-energy arcing), T1, T2 and T3 (overheating below 300 °C, 300 to 700 °C, above 700 °C) and DT (a mix).\n\nExample: 300, 190 and 10 ppm give 60%, 38% and 2%: little acetylene, a moderate share of ethylene: zone T2, overheating from 300 to 700 °C.',
          ],
          why: [
            'The ratio of methane, ethylene and acetylene changes with the fault temperature: low heat releases mostly methane, higher heat more ethylene, an arc acetylene. So the point lands in the zone that fits.',
          ],
          simpler: [
            'Picture mixing paint from several pots: the colour shows how much of each is in it, however much paint there is. The triangle does the same with the gases. Not the amount but the share sets the point, and so the zone of the fault.',
          ],
          ask: ['r0'],
        },
        {
          id: 'paper',
          title: 'Furans and the paper',
          teach: [
            'Oil tells you less about the paper, which cannot be sampled without opening the unit. Furan analysis measures furans, compounds that only form when paper breaks down. They correlate with the degree of polymerisation (DP), the length of the cellulose chains: around 1,000 to 1,200 for new paper, around 200 near end of life, when paper turns brittle and can tear under the forces of a short circuit.\n\nMoisture in the paper speeds up ageing several times and lowers its breakdown strength.',
          ],
          why: [
            'When the cellulose chains in the paper break, furans are released into the oil. The more furans, the shorter the chains, and short chains are weak. So the oil is a window on the paper, which cannot be sampled itself.',
          ],
          simpler: [
            'Picture a rope twisted from long fibres: the more fibres break, the weaker it gets, and the little bits stay behind around it. Furans are those bits in the oil: they show how short the fibres of the paper have become.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'practice',
          title: 'Sampling in practice',
          teach: [
            'In practice, large transformers are sampled once or twice a year, with online monitors on critical units. The lab report gives levels; the asset engineer reads trends together with the history, the load and recent events, such as a nearby short circuit or a tap-changer service.\n\nA common trap: an on-load tap changer whose own oil leaks into the main tank, so normal switching gases look like an internal arc.',
          ],
          why: [
            'A gas level is the sum of what was already there; the change between samples shows what happens now. A leaking tap changer or nearby short circuit gives gases that mimic a fault.',
          ],
          simpler: [
            'Picture the bathroom scale: a single number does not tell you whether you are gaining, only the trend over time does. A gas level says little in the same way, and the change between samples says a lot. Also check what happened just before, because that can explain the number.',
          ],
          ask: ['r3', 'r5'],
        },
        {
          id: 'debate',
          title: 'Thresholds and sharp questions',
          teach: [
            'Experts argue about thresholds: the IEEE and IEC values are generic, and operators with large fleets set their own from statistics. Another debate: when does a rising gas justify taking a 150/10 kV transformer out of service, with all the switching and risk that brings?\n\nA sharp question: “Is this a high level or a fast rise? What changed between the last two samples?”',
          ],
          why: [
            'A limit is an average over many transformers, but each has a normal level of its own. A high level can be stable, a low level that rises fast can be an active fault. Switching off costs work and risk.',
          ],
          simpler: [
            'Picture a guard dog: a dog that barks at every sound is no longer heard, but a dog that never barks is useless. So ask: has it barked this often for a long time, or only since today? Only then decide whether a large transformer must go out of service.',
          ],
          example: {
            kind: 'faded',
            text: 'A 150/20 kV transformer of 63 MVA, 35 years old. Last two samples, six months apart: methane 80 → 120 ppm, ethylene 150 → 260 ppm, acetylene 15 → 20 ppm, carbon monoxide 400 → 450 ppm. The load was normal. Furans are moderate, consistent with a DP of about 500. In the Duval triangle the latest sample is 30% methane, 65% ethylene and 5% acetylene.',
            ask: 'What kind of fault does the triangle point to, how urgent is it, and what would you do next?',
            reveal: 'Mostly ethylene and little acetylene: the hot thermal zone T3, likely a bad contact, a hot connection or circulating current in the core, not arcing. Ethylene grew from 150 to 260 ppm in six months: a real trend.\n\nCarbon monoxide barely moved, so the paper is not clearly involved yet. Next: sample monthly or fit an online monitor, check connections and bushings with thermography, plan an inspection in the next outage window, and limit emergency loading meanwhile.',
          },
          ask: ['r1'],
        },
      ],
      said: 'What engineers say: “It’s T3 in the triangle: hot metal, not an arc. Ethylene up seventy percent in six months, so we sample monthly now.”',
      recall: [
        {
          q: 'A lab compares three gases from the oil of a transformer. Out of every 100 parts, 88 are methane (from moderate heat) and 12 are ethylene (from great heat). There is almost no acetylene (from sparks and arcs). What is wrong inside?',
          options: ['Sparks are jumping at a loose contact', 'There is an arc between the wires', 'Something is getting too warm, but below 300 °C', 'Something is getting red-hot, above 700 °C'],
          answer: 'Something is getting too warm, but below 300 °C',
          why: 'You look at which gas is the biggest part. Here that is the gas of moderate heat, so you look for a place that gets too warm. Above 700 degrees ethylene would be the largest. With sparks or an arc you would find much more acetylene. The method is called the Duval triangle.',
        },
        {
          q: 'Acetylene in the oil of a transformer points to sparks. In two months it rose from 2 to 8 ppm (parts per million). The alarm only goes off at a higher value. What do you do?',
          options: ['Have it measured again within days, and look for the cause', 'Measure again in three months, because the value is still low', 'Have the oil cleaned, so that the acetylene is gone again', 'Set the alarm lower, so that you hear it the next time'],
          answer: 'Have it measured again within days, and look for the cause',
          hint: 'One measurement is a photo, two are a film. What do you see in this film?',
          why: 'If the gas has been at 2 for years, nothing is going on. If it jumps to 8 in two months, something is sparking now, and waiting three months is dangerous. Clean the oil, and the evidence goes, not the spark. A lower alarm is useful, but only after that.',
        },
        {
          lintOk: 'Water in oil is a real test on the same oil sample, so it tempts; furans come from the paper.',
          q: 'A transformer is 35 years old. The owner wants to know how long it can still last. A lab looks for furans in the oil. What do those substances give away?',
          options: ['How far the paper inside has broken down', 'Whether there is an arc in the transformer now', 'How much water the oil can still take up', 'At which temperature the oil catches fire'],
          answer: 'How far the paper inside has broken down',
          why: 'The paper decides how old a transformer can get, but you cannot reach it without opening it. Furans form when paper falls apart, and they end up in the oil. That way you read the state of the paper from a small bottle of oil. An arc is given away by something else: acetylene.',
        },
        {
          q: 'A grid operator has the oil of a transformer tested every year for gases that can point to a fault. Why does a rise between two samples often say more than one high value?',
          options: ['Labs often mix up samples of different units', 'Gas levels fall by themselves after sampling', 'A fast rise shows a fault that is active now', 'The standard IEC 60599 forbids using a single sample'],
          answer: 'A fast rise shows a fault that is active now',
          why: 'One transformer naturally has more gas in its oil than another, sometimes from an old fault that has stopped. So one high value can be harmless. If gas is added fast, something is happening now.',
        },
        {
          q: 'If something goes wrong in a transformer, gas forms in the oil. Which gas it is tells you what is going wrong. What goes with what?',
          kind: 'match',
          pairs: [
            ['Hydrogen', 'Small sparks in the insulation (partial discharges)'],
            ['Methane and ethane', 'Something is getting a bit too warm'],
            ['Ethylene', 'Something is getting much too hot'],
            ['Carbon monoxide and carbon dioxide', 'Paper is being heated'],
          ],
          why: 'The hotter it gets, the more the oil falls apart: first methane and ethane, then ethylene. Paper contains oxygen and carbon, so carbon monoxide and carbon dioxide come from it. A fifth gas, acetylene, goes with an arc, a spark that keeps burning.',
        },
        {
          q: 'There is more gas in the oil of a transformer than last year. That can point to a fault. Put the steps in a sensible order.',
          kind: 'order',
          items: [
            'Compare the measurement with what is normal and with earlier years',
            'Look up which kind of fault fits these gases',
            'Check whether an event can explain that fault, such as a short circuit',
            'Decide whether to measure more often or to look inside',
          ],
          why: 'First know whether anything is going on, then what it is. A short circuit nearby can explain a one-time rise, and then opening it is a waste. If you decide too early, you open a transformer that has nothing wrong with it.',
        },
      ],
      practice: [
        {
          q: 'A transformer is 40 years old. The gas in the oil is normal. Another test gives the paper around the copper a DP value of 250. New paper has more than 1,000, at 200 it is used up. What do you conclude?',
          options: ['Simply keep measuring: without extra gas nothing is going on in the oil', 'The paper is almost used up: plan a new one, and load it lightly', 'Trust the gas in the oil: a test of the paper says little about its age', 'Have the oil dried: then the paper slowly gets strong again by itself'],
          answer: 'The paper is almost used up: plan a new one, and load it lightly',
          why: 'Gas gives away a fault that is happening now, such as an arc. Worn paper often gives no alarm, but it may not survive a heavy short circuit. Paper does not get strong again. A new one takes long to arrive, so start in time. DP (degree of polymerisation) says how long the fibres still are.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. The lab flags a 150/10 kV transformer as “action required” because hydrogen is above the typical value. The asset engineer wants an emergency outage next week; operations says that leaves 20,000 customers on a single feed for two days.',
        ask: 'What do you ask before deciding?',
        model: 'Is hydrogen high, or rising? What do the earlier samples and the other gases show: hydrogen alone with little else points to partial discharge or even stray gassing of the oil, not an urgent arc. Can we take a second sample now, check for a tap-changer leak and fit an online monitor? If the next samples show a fast rise, we plan the outage; if it is stable, we wait for a planned window with less risk.',
        rubric: [
          'Asks for the trend and the other gases, not just one level',
          'Considers explanations like stray gassing or a tap-changer leak',
          'Weighs outage risk against condition risk with a quick resample',
        ],
      },
      sayIt: 'Explain to an operations manager in 60 seconds what DGA can and cannot tell you about a transformer.',
      terms: [
        { term: 'Key gas', def: 'The gas that points to one kind of internal fault, such as acetylene for arcing.' },
        { term: 'Rate of change', def: 'How fast a gas grows between samples, in ppm per month or year; often more telling than the level.' },
        { term: 'Duval triangle', def: 'Diagnosis method that plots the shares of methane, ethylene and acetylene in a triangle with fault zones.' },
        { term: 'Furan analysis', def: 'Oil test for compounds that form only when paper breaks down; a window on the paper’s condition.' },
        { term: 'Degree of polymerisation', def: 'DP: the length of the cellulose chains in paper; about 1,000 to 1,200 new, about 200 at end of life.' },
      ],
    },
    {
      id: 'eng.transformers.health',
      gist: 'A health index says which transformers are likely to fail first, but without calibration it is an opinion with decimals.',
      title: 'A fleet view: health index and replacement choices',
      pre: [
        {
          q: 'A grid operator has 12,000 transformers in residential areas. About 60 fail each year. How big is the chance that a random transformer fails this year?',
          options: ['0.05%: 1 in 2,000', '0.5%: 1 in 200', '5%: 1 in 20', '20%: 1 in 5'],
          answer: '0.5%: 1 in 200',
          why: '60 out of 12,000 is 1 in 200, so 0.5%. That looks like nothing, but it is more than one failure a week. This average is also a yardstick: if one type fails much more often, you know where to look.',
        },
      ],
      parts: [
        {
          id: 'index',
          title: 'What a health index does',
          model: { id: 'eng.transformers.health.index', after: 0 },
          teach: [
            'For a fleet of thousands of secondary substation transformers, nobody can test every unit. A health index, a score for condition, combines what you do know: age, measured loading and loss of life, type and manufacturer, inspection findings such as leaks and rust, and the failure history of the same type.\n\nIt answers one question: which units are most likely to fail soon? The consequence, how many customers or which hospital, is a separate input; together they give risk.',
          ],
          why: [
            'You cannot test every transformer, but age, load, type and inspections are known for all of them, and each says something about how fast a weak spot grows. Weighed together they rank which is likely to fail soonest.',
          ],
          simpler: [
            'Picture a landlord with too many flats to inspect. The landlord looks at the age of the building, the number of complaints and the known faults of that building type, and renovates the likeliest problem flats first. A health index does that for transformers: it weighs what you know into a ranking of which is likely to get problems soonest.',
          ],
          ask: ['r0'],
        },
        {
          id: 'score',
          title: 'Scoring and calibrating',
          teach: [
            'A simple index gives each input a score and a weight. Age 8 out of 10, loading 6 and condition 3, weighted 40%, 30% and 30%, give a score of about 6.\n\nThat number means nothing until you calibrate it: check against real failures whether units with high scores did fail more often. Calibration turns a score into a probability of failure per year. Without it, an index is opinion with decimals.',
          ],
          why: [
            'A score with weights is an agreement on how heavily each input counts, not a measurement. Only when you see how often transformers with a high score really failed do you know whether the weights are right.',
          ],
          simpler: [
            'Picture a final grade at school: tests count more than homework, by agreed weights. That grade only says something if pupils with a high grade later really succeed. You must test the index against real failures in the same way.',
          ],
          ask: ['r2', 'r1'],
        },
        {
          id: 'methods',
          title: 'CNAIM, NTA 8120 and Nestor',
          teach: [
            'In Great Britain all distribution operators use CNAIM, a common methodology set by the regulator Ofgem, to compute health, probability of failure and monetised risk per asset. Dutch operators each have their own methods within their asset management system under NTA 8120, the Dutch asset management standard for grid operators.\n\nThe Dutch outage registration Nestor, kept by the grid operators together, gives fleet-wide failure numbers to calibrate against.',
          ],
          why: [
            'A method fixes how you turn condition, failure probability and consequence into risk, so everyone speaks the same language. Without shared failure data nobody can test their scores, so a national register provides the proof.',
          ],
          simpler: [
            'Picture a system of units: if everybody measures in the same system, you can compare results. A shared method does that for asset health, and a shared failure register is the ruler you hold your scores against.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'choices',
          title: 'Beyond replace or keep',
          teach: [
            'The index drives choices beyond replace or keep. A swap: exchange a heavily loaded unit and a lightly loaded one between two stations, so the old one gets an easy life. Upsizing during reinforcement: where a street needs capacity anyway, replace the oldest units first. Refurbishing: dry or regenerate the oil, replace gaskets.\n\nFor sealed distribution units refurbishing is rare; for large substation transformers it can add years.',
          ],
          why: [
            'The index shows which transformer works hard and which works lightly, so you can shift the load: an old one in a quiet station wears more slowly. Where capacity is needed anyway, replacing solves both.',
          ],
          simpler: [
            'Picture shoes: keep wearing the same shoes and they wear out fast, alternate them and the oldest get less use. In the same way you can move an old transformer to a quiet station. And where something has to be built anyway, you replace the oldest right away.',
          ],
          ask: ['r3', 'r5'],
        },
        {
          id: 'data',
          title: 'Data debates and failures',
          teach: [
            'Experts argue about data: many units have no load data from before smart meters, inspection records are free text, and failure causes are coded inconsistently. A detailed index on bad data gives false precision.\n\nTypical failure: a fine dashboard that ranks units by age with extra steps. A sharp question: “If we took age out of the index, would the ranking still predict last year’s failures?”',
          ],
          why: [
            'An index computes with what is in the file. If the data are estimated, free text or coded differently, the decimals carry no information. A detailed score on poor data looks precise without being so.',
          ],
          simpler: [
            'Picture a photo that you enlarge digitally by a lot: more pixels appear, but no detail is added. An index with many decimals on poor data does the same: it looks sharp without knowing more.',
          ],
          example: {
            kind: 'faded',
            text: 'The budget allows 150 replacements this year from a fleet of 12,000. The index lists 400 units scoring above 7. Of those, 120 sit in streets that need reinforcement within three years anyway; 90 are lightly loaded units of a type with a known gasket problem; the rest are old but lightly loaded, with clean inspection records.',
            ask: 'How would you fill the 150 places, and what would you check about the index first?',
            reveal: 'First check calibration: did units above 7 actually fail more over the past five years? If yes, start with the 120 in reinforcement streets, replaced by bigger units, which solves capacity and condition at once. The 90 with the gasket problem may need a cheaper fix: a gasket campaign, not new transformers.\n\nThat leaves 30 places for the highest-risk old units, ranked by consequence, such as units feeding care homes. The old, lightly loaded, clean units can wait: age alone is weak evidence.',
          },
          ask: ['r6'],
        },
      ],
      said: 'What engineers say: “The index says replace 400. Half of those are just old. Show me the ones that are old, hot and have a history.”',
      recall: [
        {
          q: 'A grid operator gives each transformer a score for its condition: the health index. A colleague thinks the score really only shows the age. How do you check that?',
          options: ['Add more inputs until the scores are spread evenly over the scale', 'Take age out and see whether the ranking still predicts last year’s failures', 'Ask the manufacturer to confirm the score of the transformers in the fleet', 'Check that the weights of the inputs add up to 100% in the sheet'],
          answer: 'Take age out and see whether the ranking still predicts last year’s failures',
          why: 'If the ranking without age still matches the real failures, the other data say something too. If it falls apart, your colleague is right and you might as well sort by age.',
        },
        {
          q: 'Two transformers are in equally poor condition and equally likely to fail soon. The older one feeds 2,000 homes, but a nearby substation can take those over. The other, ten years younger, feeds 300 homes without backup. You can replace one now. Which one?',
          options: ['It does not matter, because they are equally poor', 'The older one, because it feeds the most homes', 'The older one, because it was written off long ago', 'The younger one, because nothing backs it up'],
          answer: 'The younger one, because nothing backs it up',
          hint: 'Both scores are equal. Look at what differs between the two places.',
          why: 'The chance of failure is equal, so the consequence decides. If the older one fails, the nearby substation takes over the 2,000 homes. If the younger one fails, 300 homes have no power until it is replaced. Risk is chance times consequence, and the consequence also depends on whether there is a backup.',
        },
        {
          q: 'A grid operator gives each transformer a score from 0 to 100 for its condition. Higher is worse. It wants to know how likely it is that a transformer with score 80 fails this year. How does it find out?',
          options: ['Divide the score by 100, so 80 becomes a chance of 80%', 'Have the weights in the score checked by technicians', 'Count how many with such a score really failed', 'Have the condition of more transformers measured'],
          answer: 'Count how many with such a score really failed',
          why: 'The share with score 80 that really failed in recent years is the probability. This is called calibrating. Without that comparison you only know that 80 is worse than 60, not by how much. Better weights or more measurements improve the ranking, but do not give a probability yet.',
        },
        {
          q: 'An old transformer gets hot each evening, and heat wears it out. A younger one of the same size, in another street, has it easy. Buying a new one takes a year. What can you do now?',
          hint: 'The two differ in age and in how hard they work. How could that difference be put to use?',
          options: ['Replace the two with one bigger one', 'Sell the old transformer back', 'Put both streets on one transformer', 'Let the two transformers swap places'],
          answer: 'Let the two transformers swap places',
          why: 'The old one then gets the easy work, stays cool and hardly wears any more. The younger one is strong enough for the busy street. That way you buy time without buying anything new. It does mean work twice and a short outage in both streets.',
        },
        {
          q: 'A grid operator writes down which transformers it will replace and why. The plan contains four names. What is what?',
          kind: 'match',
          pairs: [
            ['Health index', 'A score for how bad a transformer’s condition is'],
            ['CNAIM', 'A British method for calculating the condition and risk of grid equipment'],
            ['NTA 8120', 'Dutch agreements on how to manage a power grid'],
            ['Nestor', 'A list of faults at the Dutch grid operators'],
          ],
          why: 'The score says which transformer is in poor condition. The British method and the Dutch agreements say how to go about that properly. Whether the score is right shows once you put it next to real faults, and those are in Nestor.',
        },
        {
          q: 'A grid operator knows which transformers are in the worst condition. It cannot replace them all. What else can it do that is smart? Select all that apply.',
          kind: 'all',
          options: ['Order at once on a bad score, without checking that the score is right', 'Let a busy and a quiet transformer swap places', 'No longer count in the score how busy a transformer is', 'Replace the oldest where the street has to be opened anyway', 'Have a big one refurbished: dry the oil and seal the leaks'],
          answers: ['Let a busy and a quiet transformer swap places', 'Replace the oldest where the street has to be opened anyway', 'Have a big one refurbished: dry the oil and seal the leaks'],
          why: 'Swapping and refurbishing give a transformer extra years. Replacing where the street has to be opened anyway saves digging once. Ordering on a score that nobody has tested is gambling. And leaving out how busy it is makes the score worse, because that is what makes it hot.',
        },
        {
          q: 'Two transformers get a score for their condition, the health index; higher is worse. A gets 7.31 and B 7.28. For both, old load data are missing. There is money to replace one. What do you say?',
          options: ['This difference says nothing: the score is finer than the data', 'A goes first: the difference is small, but A is worse', 'A goes first, if its score is also higher at three decimals', 'Replace neither of them until the data are complete'],
          answer: 'This difference says nothing: the score is finer than the data',
          why: 'Two decimals inspire trust, but with missing data a difference of 0.03 is noise. That is called false precision. Both fall in the same rough class, so choose on something else, such as who loses power. Waiting for complete data can take years.',
        },
      ],
      practice: [
        {
          q: 'A grid operator gives transformers a score for their condition. It wants to test whether bad scores really fail more often, but it has just a few failures per type a year. Which data does it best add?',
          kind: 'best',
          options: ['The British method for scores, with the British numbers', 'Age, and letting that count more heavily', 'The manufacturer’s figures per type, from its own tests', 'The faults of all Dutch grid operators together'],
          answer: 'The faults of all Dutch grid operators together',
          close: 'The British method for scores, with the British numbers',
          why: 'A few failures can be chance. Together the grid operators have enough, in the same kind of grid. The British method is good for setting up a score if you have none yet, but their numbers come from a different grid. Counting age more heavily tests nothing.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. A consultant presents a new health index for 30,000 secondary substations, with a colour per unit. The board is impressed. The index uses 14 inputs, most of them estimated.',
        ask: 'What do you ask?',
        model: 'How was it calibrated: does the ranking predict the failures of the past five years better than age alone? Which of the 14 inputs are measured and which are guesses, and how much does the ranking move if the guesses are wrong? And how will the index change decisions: which replacements, swaps or campaigns would we do differently from today?',
        rubric: [
          'Asks for calibration against past failures and against age alone',
          'Separates measured from estimated inputs and tests sensitivity',
          'Links the index to concrete decisions',
        ],
      },
      sayIt: 'Explain to a board member in 60 seconds what a health index is good for and how it can mislead.',
      terms: [
        { term: 'Health index', def: 'A score of an asset’s condition from age, inspections, tests and history, used to estimate its probability of failure.' },
        { term: 'CNAIM', def: 'Common Network Asset Indices Methodology: the British regulator’s common method for asset health and risk.' },
        { term: 'Calibration', def: 'Checking scores against real failures, so a score maps to a probability of failure.' },
        { term: 'Swap', def: 'Exchanging two units between stations so the older one gets the lighter load.' },
      ],
    },
    // Topic: Cables and cable faults
    {
      id: 'eng.transformers.cables',
      gist: 'In the Netherlands almost all MV and LV power runs underground, in MV mostly as GPLK or XLPE, and hand-made joints are the weak point.',
      title: 'MV and LV cables',
      pre: [
        {
          q: 'Kilometres of power cable lie under the streets. Sometimes one breaks without anyone digging into it. Where is the fault usually?',
          options: ['In the middle of a length of cable', 'In the copper wire of the cable', 'Where two lengths of cable are joined', 'Where the cable enters the secondary substation'],
          answer: 'Where two lengths of cable are joined',
          why: 'A cable comes from a factory, but a technician makes the link between two lengths by hand, in a pit beside the road. A little moisture, a small mistake or sinking ground, and it fails years later. That link is called a joint.',
        },
      ],
      parts: [
        {
          id: 'families',
          title: 'PILC and XLPE cables',
          model: { id: 'eng.transformers.cables.families', after: 0 },
          teach: [
            'In the Netherlands almost all MV and LV power runs through underground cables. Two MV cable families dominate. The older one is PILC: paper-insulated, lead-covered cable, with oil-soaked paper around the conductors, a lead sheath against moisture and steel armour against damage. Much of it has been in the ground for 40 to 60 years and still works well.\n\nSince the 1980s and 1990s, new cables are mostly XLPE: cross-linked polyethylene, a tough plastic insulation that is lighter, dry and easier to work with.',
          ],
          why: [
            'Paper in oil insulates well, but only while it stays dry and sealed, so it needs a lead sheath and steel armour. Plastic takes up no moisture, so that cable can be lighter and easier.',
          ],
          simpler: [
            'Picture a wooden and a plastic bucket: wood must be sealed well or the water soaks in, plastic needs none of that and is lighter. The old cable is the wooden bucket, with a lead sheath as the seal. The new cable is the plastic bucket.',
          ],
          ask: ['r4', 'r1'],
        },
        {
          id: 'joints',
          title: 'Drums, joints and terminations',
          teach: [
            'LV cables went the same way: old networks have paper-insulated cables, newer ones plastic insulation with aluminium conductors.\n\nCable comes on drums of a few hundred metres up to about a kilometre, so a longer route needs joints, hand-made connections that link one cable length to the next. At each end, a termination connects the cable to the switchgear (the switches in the station) or transformer and controls the electric field where the cable’s insulation stops.',
          ],
          why: [
            'A drum holds only a limited length, so a long route consists of pieces joined in the trench. Where the insulation ends, the electric field bunches up, and a joint or termination spreads it out again.',
          ],
          simpler: [
            'Picture a long railway track made of sections: at every weld the care is greatest, because a kink or gap there can make the train jolt. A joint is the weld in a cable: handwork on the spot. At the ends a termination makes the transition to the station.',
          ],
          example: {
            kind: 'worked',
            text: 'A new 10 kV connection needs a 2.4 km cable route. The cable comes on drums of 600 m, so it needs 4 lengths and 3 joints, plus a termination at each end. At the old end, the new XLPE cable meets an existing PILC cable, so one of those joints is a transition joint.\n\nThe work preparer plans a jointer with a valid certificate for transition joints, and a dry, covered trench, because a moist transition joint is a classic failure a few years later.',
          },
          ask: ['r0'],
        },
        {
          id: 'weak',
          title: 'Why joints are the weak spot',
          teach: [
            'Joints are the weak spot. They are made by hand, in a trench, often in the rain. Poor workmanship, moisture and ground settlement that pulls on the cable all lead to failures, sometimes years later.\n\nA transition joint, between old paper cable and new XLPE, is especially sensitive, because oil-soaked paper and dry plastic need different materials. A good MV joint takes a trained jointer several hours.',
          ],
          why: [
            'A cable comes from the factory, under controlled conditions. A joint is made by hand in a trench, where moisture, dirt and haste play a part. A damp spot or sharp edge becomes a weak point that fails years later.',
          ],
          simpler: [
            'Picture bread: the factory baker makes the same loaves in the same conditions, but baking at home is by hand and depends on weather and haste. A cable comes from the factory, the joint is baked at home.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'causes',
          title: 'Other causes of failure',
          teach: [
            'Other causes: digging damage is the most common external cause. Overloading heats a cable and speeds up ageing. Early XLPE cables can suffer from water treeing: tiny tree-shaped channels that grow in the insulation where moisture gets in, until it breaks down.\n\nOn site you see a tent over the trench, a jointer heating shrink sleeves, plastic tubes that shrink tight around the joint, with a torch, and often a test van that checks the cable before it goes back into service.',
          ],
          why: [
            'A cable warms up from the current, and heat ages insulation faster. Where moisture enters plastic, fine channels grow under the electric field and eventually break through. Digging hits the cable from outside.',
          ],
          simpler: [
            'Picture a jumper that was washed too hot and then hung out in the rain: the wool wears and gets holes. A cable wears from heat and moisture in the same way. An excavator is like scissors that suddenly cut straight through.',
          ],
          ask: ['r5', 'r2'],
        },
        {
          id: 'debate',
          title: 'Replace early or run on',
          teach: [
            'Experts argue about replacement: replace old PILC routes before they fail, or run them until the failure data say otherwise? Some operators measure partial discharge, tiny sparks inside the insulation, on cables to decide.\n\nTypical failure: a joint made in a wet trench under time pressure. A sharp question: “Who made the joints that failed, under what conditions, and do we record that?”',
          ],
          why: [
            'An old cable that has lain for years without a fault has insulation that is still good enough, but may have a weak joint. Replacing costs digging and an outage, leaving it costs a chance of failure. Measurements help choose.',
          ],
          simpler: [
            'Picture the roof of an old house: you can replace it before it leaks, which costs a lot while it may last for a long time, or wait until it leaks and suffer damage. A measurement is like checking the attic to see where it gets damp.',
          ],
          ask: ['r6'],
        },
      ],
      said: 'What engineers say: “It’s PILC to XLPE there, so you need a transition joint. Make sure someone qualified does it.”',
      recall: [
        {
          q: 'For a long route three reels of power cable arrive. In the ground it has to become one cable, from station to station. A joint connects two lengths. What do the technicians have to make?',
          options: ['One joint, at the first reel, and nothing else', 'Three joints, and nothing at the ends', 'No joints, because it stays one long piece', 'Two joints, and a termination at both ends'],
          answer: 'Two joints, and a termination at both ends',
          hint: 'Draw three dashes in a row and count the places in between.',
          why: 'Three pieces in a row have two seams, just as three train carriages have two couplings. And at both ends the cable has to be connected to a cabinet, with a termination. So fewer and longer pieces mean fewer weak spots.',
        },
        {
          q: 'Technicians dig up a power cable that is 50 years old. Around the copper wires there is paper with oil, and around that a layer of lead. What is that lead for?',
          options: ['It keeps moisture away from the paper', 'It protects the cable against an excavator', 'It carries current, just like the copper wires', 'It stops the oil freezing in winter'],
          answer: 'It keeps moisture away from the paper',
          hint: 'Think about where the cable lies for decades, and what the paper inside cannot stand.',
          why: 'Paper with oil holds back the voltage very well, but only if it stays dry. Lead lets no water through. If it is torn, moisture gets into the paper and sooner or later a short circuit follows. Against knocks there is steel around it as well.',
        },
        {
          lintOk: 'Lightning is a well-known cause of faults; for cables in the ground digging wins by far.',
          q: 'A power cable under the ground gets damaged from outside. What is usually the cause?',
          options: ['A lightning strike close to the cable', 'Frost that lifts the ground in winter', 'Rats that gnaw through the cable', 'An excavator that hits the cable'],
          answer: 'An excavator that hits the cable',
          why: 'Whoever digs sees the cable when it is too late. That is why a contractor must first request maps of what is in the ground. Yet digging remains the biggest cause from outside. So careful digging yields more than stronger cables.',
        },
        {
          q: 'A transition joint is a connection in the ground between two pieces of cable. Why does it fail more often than an ordinary joint?',
          hint: 'Ask what would make this joint harder to make than an ordinary one. The word transition is your clue.',
          options: ['It carries more current than the other joints', 'It joins an old paper cable to a new plastic cable', 'It is found mostly in old low-voltage networks', 'It is made in a factory and not in the trench'],
          answer: 'It joins an old paper cable to a new plastic cable',
          why: 'Paper with oil and dry plastic each need their own materials and method, and both must meet in one joint. That takes extra skill, in a trench, by hand. A small mistake becomes a fault later.',
        },
        {
          q: 'A technician talks about power cables and uses four technical words. What does he mean by them?',
          kind: 'match',
          pairs: [
            ['PILC', 'An old cable, with paper, oil and lead'],
            ['XLPE', 'A newer cable, with plastic around the copper'],
            ['Joint', 'The connection between two lengths of cable'],
            ['Termination', 'The end, where the cable is connected to a cabinet'],
          ],
          why: 'The first two say what the insulation is made of. That matters when something breaks: a paper cable needs other materials and other hands. The last two are places where work was done by hand, and there it goes wrong more often.',
        },
        {
          q: 'A power cable in the ground has failed. Which of these things can be the cause? Select all that apply.',
          kind: 'all',
          options: ['Someone hit the cable while digging', 'A joint between two cables was made in a hurry, in a wet pit', 'While a joint was made, a tent stood over the pit', 'Too much current ran through it for long, making it hot', 'Moisture got into the plastic of an older cable'],
          answers: ['Someone hit the cable while digging', 'A joint between two cables was made in a hurry, in a wet pit', 'Too much current ran through it for long, making it hot', 'Moisture got into the plastic of an older cable'],
          why: 'Moisture and heat are the great enemies of insulation: they slowly attack it, until the voltage breaks through. A tent keeps the pit dry. Digging damage is different: you often notice that at once.',
        },
        {
          q: 'Technicians make joints between power cables by hand, outside in a pit. One has failed after just three years. You want to stop it happening more often. What do you ask?',
          options: ['Who made it, what was the weather like, and do we record that?', 'Which supplier made the cable, and what did it cost?', 'How many customers were without power, and for how long?', 'How old was the cable on both sides of the joint?'],
          answer: 'Who made it, what was the weather like, and do we record that?',
          why: 'A joint should last for decades, so something probably went wrong when it was made. If you know who, where and in what weather, you can look up other joints from that week. If it is written nowhere, you learn nothing from it.',
        },
      ],
      practice: [
        {
          q: 'A technician is making a joint between two power cables in the rain. He wants to finish it, because tomorrow his crew has to be elsewhere. What do you say?',
          options: ['Carry on, but test the joint extra long afterwards', 'Stop, put a tent over it and dry the pit first', 'Carry on: once the sleeve is around it, it is watertight', 'Have another technician finish it in the rain'],
          answer: 'Stop, put a tent over it and dry the pit first',
          why: 'Water that gets in now will be inside the sleeve and cannot get out. A test today usually does not see that, and in a few years it fails. Then the street has to be opened again. A day of delay is cheaper.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. Failure data show that MV joints made in the last three years fail more often than older ones. A manager wants to switch joint supplier.',
        ask: 'What do you ask before changing supplier?',
        model: 'Do the failures cluster by supplier, or by crew, type of joint and conditions? If many new jointers joined in the same period, or work is done under more time pressure, a new supplier will not help. Can we break down the failed joints by joint type, team, weather and age, and look at a few of the failed joints themselves?',
        rubric: [
          'Asks whether the cause is product, workmanship or conditions',
          'Considers changes in crews and time pressure',
          'Proposes analysing the failure data and the failed joints',
        ],
      },
      sayIt: 'Explain to a project manager in 60 seconds why joints are the weak spot in a cable network.',
      terms: [
        { term: 'PILC', def: 'Paper-insulated, lead-covered cable: the older MV cable with oil-soaked paper, lead sheath and steel armour.' },
        { term: 'XLPE', def: 'Cross-linked polyethylene, the modern plastic cable insulation.' },
        { term: 'Joint', def: 'Connection between two cable lengths, made by hand in the field.' },
        { term: 'Transition joint', def: 'Joint between a paper-insulated cable and an XLPE cable; extra sensitive.' },
        { term: 'Termination', def: 'End piece connecting a cable to switchgear or a transformer.' },
        { term: 'Water treeing', def: 'Tiny tree-shaped channels that grow in moist XLPE insulation until it fails.' },
      ],
    },
    {
      id: 'eng.transformers.faults',
      gist: 'After a cable fault you first restore power to the rest by isolating the faulty section; only then do you pinpoint the exact spot.',
      title: 'Cable faults and repair',
      pre: [
        {
          q: 'A power cable breaks and 2,000 customers are in the dark. Most of them can also get power from another side. What helps them fastest?',
          options: ['Switching over to that other side', 'Repairing the broken spot in the cable', 'Placing generators in their streets', 'First digging up the exact broken spot, then switching over'],
          answer: 'Switching over to that other side',
          why: 'Switching over is a matter of a few switches: that takes minutes to a few hours. Searching, digging and repairing takes much longer. You do not need to know exactly where the cable is broken either, as long as you know in which section.',
        },
      ],
      parts: [
        {
          id: 'rings',
          title: 'Rings and the open point',
          teach: [
            'The MV grid is laid out in rings. Each feeder, an outgoing MV cable from the substation, runs past a string of secondary substations, often 10 to 20, and back. Somewhere in the ring sits a normally open point: a switch left open, so each half is fed from one side only.\n\nWhen a cable fails, the circuit breaker at the substation, the switch that can interrupt a short circuit, switches off the feeder, and everyone on that half loses power. The control room sees it immediately.',
          ],
          why: [
            'A ring gives every station a detour. With an open point the current always comes from one side, so a fault is easy to find. If a cable fails, the breaker trips the feeder, until the open point is closed.',
          ],
          simpler: [
            'Picture a ring road around a city with a barrier that is shut at a single point. Each part is reached from its own side. If a section is closed by an accident, the barrier opens and everybody enters the city from the other side.',
          ],
          ask: ['r6'],
        },
        {
          id: 'switch',
          title: 'Find the section, restore supply',
          teach: [
            'Technicians drive to the stations and read fault indicators, small devices that show whether fault current passed them. The fault lies between the last indicator that saw it and the first that did not.\n\nThey open the switches on both sides of that section. Then the substation breaker goes back in for the stations before the fault, and the normally open point closes for the stations beyond it. Most customers are back within one to two hours.',
          ],
          why: [
            'A fault indicator flips when fault current passes. The fault lies between the last indicator that flipped and the next that did not. Isolate it, and the substation feeds the part before it and the other side the part beyond.',
          ],
          simpler: [
            'Picture a row of dominoes that falls until something stops the row. The last stone that fell and the next that stayed up mark the stretch where it went wrong. Remove that stretch and connect the row from the other side, and the rest is free.',
          ],
          example: {
            kind: 'worked',
            text: 'At 14:10, a 10 kV feeder trips: 1,800 customers off. At 14:40, technicians reach stations 4 and 5; fault indicators show fault current passed station 4 but not station 5. They open the switches between 4 and 5, close the open point, and the control room switches the feeder back on at the substation: everyone is back by 15:30.\n\nThe reflectometer shows the fault 320 m from station 4. The surge generator pinpoints it under a newly paved driveway: digging damage from last week. A crew repairs it the next day with two joints; the ring is complete again by 17:00.',
          },
          ask: ['r4'],
        },
        {
          id: 'locate',
          title: 'Locating the exact spot',
          model: { id: 'eng.transformers.faults.locate', after: 0 },
          teach: [
            'Then the exact spot. First pre-location: a reflectometer sends a pulse into the cable and times the echo that bounces back from the fault. In a typical MV cable the pulse travels about 160 m per microsecond; the echo time covers the way there and back, so you halve it.\n\nThen pinpointing: a surge generator, nicknamed a “thumper”, sends high-voltage pulses that make the fault flash over, spark across, with a bang. A technician walks the route with a ground microphone to find it.',
          ],
          why: [
            'A pulse that hits a fault bounces back like an echo. The distance follows from echo time and speed, divided by two because the pulse goes there and back. A thump makes the fault break down so you hear it.',
          ],
          simpler: [
            'Shout in a tunnel and notice how long it takes before you hear the echo: the longer, the further the wall. The reflectometer does that with a pulse in the cable. The thumper then makes the fault break down with a bang, so you hear on the spot where it is.',
          ],
          ask: ['r0', 'r1', 'r5'],
        },
        {
          id: 'repair',
          title: 'Repair and the risk after it',
          teach: [
            'Repair: dig a hole, cut out the damaged piece, put in a new piece of cable with two joints, test it and switch back. That is often a full working day or more, depending on location, permits and depth.\n\nMeanwhile the ring runs without its backup, so a second fault means a longer outage. LV faults are different: often a fuse in the station, a safety link that melts on overcurrent, blows, or an LV cable burns through.',
          ],
          why: [
            'The damaged piece must come out, and a new piece fits only with joints at both ends. That is digging, so it takes a day or more. Meanwhile the reserve the open point gave is missing.',
          ],
          simpler: [
            'Picture a cracked tile in a long tiled floor: you break the tile out and lay a fresh tile, taking care with the edges. While the work lasts, everybody walks around the hole. If another tile gives way in that time, there is no detour left.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'digging',
          title: 'Digging damage and KLIC',
          teach: [
            'Digging damage is a big share of all faults. Before mechanical digging, Dutch law requires a KLIC notification: the excavator requests maps of all cables and pipes in the area from the national land registry. Still, cables are hit daily, because maps are inaccurate or nobody digs a trial hole by hand first.\n\nA sharp question after an outage: “How many of those minutes went to finding the fault, and how many to driving?”',
          ],
          why: [
            'Excavators hit cables because they cannot see what lies underground: they only have the map, and the map can be wrong. A trial trench by hand shows the cable before the bucket gets next to it.',
          ],
          simpler: [
            'Picture someone who wants to drive a nail into a wall without knowing where the pipes run. A little drawing or a detector helps, but only when you start drilling carefully do you know for sure. The map for excavators works the same way: handy, but not always right.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “Customers are back on, the faulty section is switched out. We’ll thump it tomorrow and get it fixed.”',
      recall: [
        {
          q: 'With a reflectometer a technician sends a pulse through a broken cable. It bounces back at the break. He knows how fast the pulse travels and after how much time the echo comes. Why does he divide his result by two?',
          options: ['The pulse goes half as fast through joints', 'The pulse has gone there and back through the cable', 'The echo comes from the other end of the cable', 'The pulse goes twice as fast on the way back'],
          answer: 'The pulse has gone there and back through the cable',
          hint: 'Think which way the pulse has travelled when the echo arrives.',
          why: 'Just like your echo against a mountainside: your voice goes there and comes back, so the wall is half as far as the time suggests. If you forget that, you dig twice as far away as needed.',
        },
        {
          q: 'Technicians know that a cable is broken about 800 metres away, but not yet under which paving stone to dig. They use a surge generator. What does it do?',
          hint: 'You have a distance. How do you now find the precise spot above ground?',
          options: ['It moves the customers to another cable', 'It measures how long the cable is in total', 'It makes a bang at the broken spot', 'It lowers the voltage until the break is gone'],
          answer: 'It makes a bang at the broken spot',
          why: 'The device sends bursts of high voltage into the cable. At the broken spot a spark jumps, and you hear that bang with a microphone on the ground. That way you know where to dig, and the whole pavement need not be opened.',
        },
        {
          q: 'In a ring of stations a cable has failed. The customers have power again, from the other side of the ring. The cable is not repaired yet. Why is this a risky time?',
          options: ['With a second fault there is no other side left', 'Customers get too high a voltage from the other side', 'The broken section heats up while it lies open', 'The broken section stays live until the crew arrives'],
          answer: 'With a second fault there is no other side left',
          why: 'A ring can be fed from two sides, and one side is gone now. If something else fails, customers have no power until the repair is done. That is why you do not want to wait too long with the repair.',
        },
        {
          q: 'A contractor is going to dig a trench with an excavator. What must he do first in the Netherlands?',
          options: ['Ask the national grid operator for a permit', 'Call the customer’s energy supplier', 'Have the power cables nearby switched off', 'Request maps of the cables and pipes there'],
          answer: 'Request maps of the cables and pipes there',
          why: 'That way he sees where electricity, gas and water lie and hits nothing. The request is called a KLIC notification, and it is required by law. A permit does not tell you where anything lies, and switching off a whole area is not needed.',
        },
        {
          q: 'A power cable under the street breaks. What happens, from the outage to the repair? Put the steps in order.',
          kind: 'order',
          items: [
            'The protection switches the cable off, and the control room sees that',
            'Technicians find between which two secondary substations the fault is',
            'They isolate that section, and the rest gets power again',
            'With measuring equipment they find the precise spot',
            'They dig, take out the broken piece and put in new cable',
          ],
          why: 'The customers come before the cable. If you know between which two secondary substations (transformer kiosks) it is, you can already switch the rest on. After that you take the time to find the spot and dig. The other way round everyone would sit in the dark for hours longer.',
        },
        {
          q: 'A power cable is broken and technicians start searching. What does each device do?',
          kind: 'match',
          pairs: [
            ['Circuit breaker', 'Switches the cable off as soon as there is a short circuit'],
            ['Fault indicator', 'Remembers whether a short-circuit current passed'],
            ['Reflectometer', 'Measures roughly how far away the broken spot is'],
            ['Ground microphone', 'Hears above ground where the broken spot is'],
          ],
          why: 'They work from coarse to fine. The breaker makes it safe, the indicators point out the section, the reflectometer gives a distance and the microphone the spot to dig. For that last one another device has to make the fault bang.',
        },
        {
          q: 'A power cable runs in a ring past the secondary substations (transformer kiosks) of a neighbourhood. At one point, the open point, the ring is always open, so that each half gets power from one side. What good is that in a fault?',
          hint: 'Picture the ring as a loop that is open in one place. When could it help to move that opening?',
          options: ['The open point shows you where in the cable the fault is', 'Twice as much current can go through the other half', 'You close it, and the power then comes from the other side', 'The customers get a higher voltage in the meantime'],
          answer: 'You close it, and the power then comes from the other side',
          why: 'Thanks to the opening a fault takes out just one half. First technicians isolate the broken section. Then they close the open point, and power comes from the other side to the part that is still good. Repairs can follow after that.',
        },
      ],
      practice: [
        {
          q: 'A power cable has been broken for three days. Meanwhile the customers get power from the other side, but there is no backup now. The repair is waiting for a permit. What do you do?',
          options: ['Wait calmly, because the customers have power again', 'Switch the broken cable back on, so that there is backup', 'Give the repair priority, and postpone other work on those cables', 'Send the customers a letter that the power may fail again'],
          answer: 'Give the repair priority, and postpone other work on those cables',
          why: 'If something else breaks now, there is no other side left and the dark lasts long. So you want to repair fast and risk nothing until then. Switching the broken cable on gives a short circuit again at once, and that is dangerous.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator in a project on outage duration. In one region, restoring customers takes on average 95 minutes; in another 40 minutes. The slow region’s manager says: “Our area is bigger.”',
        ask: 'What do you ask?',
        model: 'Let’s split the 95 minutes into steps: time to alarm, to dispatch, travel, finding the faulty section, switching. Where does the gap with the other region sit? If travel is the big part, remote switching or fault indicators in key stations may help more than more crews. If finding the section is slow, it may be missing fault indicators.',
        rubric: [
          'Breaks restoration time into steps',
          'Compares the steps between regions',
          'Links the biggest step to a specific fix such as remote switching or fault indicators',
        ],
      },
      sayIt: 'Explain to a customer service manager in 60 seconds what happens between an MV cable fault and the cable being repaired.',
      terms: [
        { term: 'Feeder', def: 'One outgoing MV cable route from a substation, with the MV stations on it.' },
        { term: 'Normally open point', def: 'The switch in an MV ring that is kept open; you close it to feed a section from the other side.' },
        { term: 'Fault indicator', def: 'Device that shows or reports whether fault current has passed it.' },
        { term: 'Reflectometer', def: 'Instrument that sends a pulse into a cable and times the echo from the fault.' },
        { term: 'Surge generator', def: 'Device that makes the fault flash over so it can be pinpointed.' },
        { term: 'KLIC notification', def: 'Mandatory notification before digging, to get the location of cables and pipes.' },
      ],
    },
    {
      id: 'eng.transformers.diagnostics',
      gist: 'Partial discharge often reveals weak spots months to years before breakdown; PD finds individual weak spots, tan delta judges the whole cable.',
      title: 'Testing cables before they fail',
      pre: [
        {
          lintOk: 'Going by age is what many planners do when they lack data; it says little about one section.',
          q: 'A grid operator wants to know which old power cables are about to fail, without digging them up. What gives the best clue?',
          options: ['Walking along the route above ground and looking', 'Looking up in the records how old they are', 'Measuring how well the copper conducts the current', 'Measuring whether small sparks jump in the insulation'],
          answer: 'Measuring whether small sparks jump in the insulation',
          why: 'A cable usually fails because the insulation gives way, not the copper. Long before it breaks through, sparks already jump in weak spots: partial discharges (PD). It is the cracking of ice before it breaks. Age says little: some old cables are still fine.',
        },
      ],
      parts: [
        {
          id: 'pd',
          title: 'Partial discharge and offline tests',
          teach: [
            'Cable faults are expensive: hours of outage, a dig, two joints. So operators try to find the weak spots first. The main signal is partial discharge (PD), the tiny sparks inside insulation: they reveal voids, moisture or a badly made joint, often months to years before a breakdown.\n\nOffline tests disconnect the cable and energise it from a test van. A VLF test uses a very low frequency, 0.1 Hz, so a small test set can energise a long cable; damped AC is an alternative.',
          ],
          why: [
            'In a void or damp spot in the insulation, small sparks jump across under voltage without breaking it down. Each spark wears the surroundings a little, so it grows towards a breakdown. You can measure them before that point.',
          ],
          simpler: [
            'Picture ice on a ditch that creaks before it breaks. Partial discharge is that creaking of the insulation: it says there is a weak spot somewhere, long before the piece fails. You do not have to dig up the cable to hear it, you only have to listen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'tandelta',
          title: 'Tan delta: the whole insulation',
          teach: [
            'Tan delta, measured during such a test, shows the dielectric losses of the whole insulation: a high or rising value points to moisture or water treeing spread along the cable, rather than one bad spot. PD testing finds and locates single weak spots; tan delta judges the cable as a whole.\n\nOffline tests need an outage and a crew, and a test at raised voltage can push a weak joint over the edge. Experts disagree on how hard to test old PILC.',
          ],
          why: [
            'Good insulation conducts almost no current and hardly warms up. If it is wet or degraded, current leaks and energy is lost as heat. Tan delta measures that loss over the whole length.',
          ],
          simpler: [
            'Picture a raincoat: a new coat keeps the water out, a worn coat lets a little water through everywhere. Tan delta measures that leaking of the whole coat, not of an individual hole. An individual hole you find with another measurement.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'online',
          title: 'Online PD monitoring',
          model: { id: 'eng.transformers.diagnostics.online', after: 0 },
          teach: [
            'Online PD monitoring listens while the cable is in service. Smart Cable Guard, developed by KEMA (now DNV) and used by Dutch grid operators, puts a sensor at each end of a cable circuit. A discharge sends a pulse both ways; from the difference in arrival time the system calculates where it started.\n\nIf the pulse reaches end A first, by a time difference Δt, the source lies (L − v × Δt) / 2 from end A; L is the cable length, v about 160 m per microsecond.',
          ],
          why: [
            'A discharge sends a pulse both ways, at a fixed speed. If the pulse reaches one end sooner than the other, the source is closer to that end, and the time difference says how much closer.',
          ],
          simpler: [
            'Picture a long corridor with a listener at each end. If a plate drops somewhere on the floor, the listener standing closer hears the crash sooner. From the time difference you work out where the plate fell. That is how the monitor finds the source.',
          ],
          example: {
            kind: 'faded',
            text: 'Smart Cable Guard on a 1,800 m 10 kV cable between stations A and B starts reporting PD clusters, growing over three weeks. Pulses reach A 3 microseconds before B, and the system places the source about 660 m from A. The GIS map shows a joint 650 m from A, made in 2008, of a type with five earlier failures in the region.',
            ask: 'What do you make of this report, and what do you do?',
            reveal: 'The source lies roughly 10 m from the 2008 joint, within the accuracy of the system. A growing PD cluster at a joint of a type with a failure history is a strong signal.\n\nPlan a dig and a joint replacement within weeks, with the section switched to the other side of the ring, and find where else this joint type sits for a campaign.',
          },
          ask: ['r0'],
        },
        {
          id: 'rates',
          title: 'Fault rates and joint types',
          teach: [
            'Measurements and outage records give the fault rate: faults per 100 km of cable per year, by cable type, joint type and age. Joints usually dominate. Some joint types from certain years show up again and again: a type issue, handled as a campaign, not one by one.\n\nFor an offline test, the person in control of the installation (IV) first gives permission. Once the cable is dead and earthed, the crew disconnects it from the ring main unit. Just before testing, they call the control room.',
          ],
          why: [
            'Counting per 100 km per year makes cable types and networks of different length comparable. Splitting by joint type shows which type keeps failing. A recurring joint type points to a design or assembly flaw, fixable in all units together.',
          ],
          simpler: [
            'Picture the recall of a toy maker: if the same part from a certain batch keeps breaking, the maker calls back all toys with that part, instead of repairing each unit separately. You tackle a joint type with a flaw as a campaign in the same way.',
          ],
          ask: ['r1', 'r5', 'c0'],
        },
        {
          id: 'traps',
          title: 'Typical failures',
          teach: [
            'Typical failures: PD measured once and filed, without a trend; a warning location that nobody digs up to check; replacing whole routes when one joint type is the problem.\n\nA sharp question: “Of the PD warnings we followed up last year, how many showed real damage when we dug?”',
          ],
          why: [
            'A single PD measurement does not say whether it is growing. Only the trend shows how fast the weak spot worsens. A warning nobody digs up never shows whether the measurement was right, so you never learn which are real.',
          ],
          simpler: [
            'Picture a smoke detector that beeps. If you pull out the battery without looking, you never learn whether there was a fire. A PD warning that nobody digs up stays a guess in the same way: you do not know whether the alarm was right.',
          ],
          ask: ['r6'],
        },
      ],
      said: 'What engineers say: “The monitor puts the PD at 660 metres. There’s a 2008 joint at 650. That’s our candidate; we cut it out before it goes.”',
      recall: [
        {
          q: 'At both ends of a power cable hangs a sensor that hears small sparks in the insulation (partial discharges). A spark arrives at end A sooner than at end B. Where in the cable is it?',
          options: ['Closer to B, because it arrives there last', 'Closer to A, because it has less far to go there', 'In the middle, because the difference is a measuring error', 'Nowhere, because such pulses come from a switch'],
          answer: 'Closer to A, because it has less far to go there',
          why: 'A spark sends a pulse to both sides, equally fast. Whoever hears it first is closest. From the time difference the system works out how many metres it is. That way a crew knows where to dig before the cable fails.',
        },
        {
          q: 'A grid operator does not say: “We had 90 cable faults.” It works out how many there were per 100 kilometres of cable per year. Why?',
          options: ['The regulator has prescribed those 100 kilometres', 'A reel of cable is usually 100 kilometres long', 'That way you can compare a long and a short grid fairly', 'That way you know which station a fault belongs to'],
          answer: 'That way you can compare a long and a short grid fairly',
          hint: 'Ten faults: is that a lot? What else do you need to know?',
          why: '90 faults is a lot in a small grid and few in a large one. Per 100 kilometres you can put them side by side. If you also do that per kind of cable and joint, you see which kind fails more often than the rest.',
        },
        {
          q: 'A crew measures how much energy leaks away in the insulation of an old cable, over the whole length together. It is much more than normal. What does that point to?',
          hint: 'Compare an old raincoat that lets a bit through everywhere with a coat with one hole.',
          options: ['There is one bad joint in the cable', 'The insulation is wet over long stretches', 'The end of the cable is badly fixed to the cabinet', 'Too much energy goes through the copper'],
          answer: 'The insulation is wet over long stretches',
          why: 'Good insulation leaks almost nothing. The measurement gives one number for the whole cable, so one bad spot disappears in it. A high number means it is a little wrong everywhere. The measurement is called tan delta. You look for single spots in another way.',
        },
        {
          q: 'A grid operator wants to test an old power cable by putting more voltage on it than normal. A colleague is against it. What is his best argument?',
          options: ['The test can wreck a weak joint that still works now', 'The test dries the cable, so that it looks better than it is', 'The test works on plastic, but not on paper with oil', 'The test takes longer than the repair of a fault'],
          answer: 'The test can wreck a weak joint that still works now',
          why: 'Extra voltage is extra hard on the insulation. A joint that could have lasted for years may give way now. Supporters turn it round: then rather during a test, with a crew present, than one evening with customers in the dark.',
        },
        {
          q: 'You want to know how good an old power cable still is. There are four kinds of measurement. What does each one do?',
          kind: 'match',
          pairs: [
            ['Measuring partial discharges (PD test)', 'Points out single weak spots'],
            ['Tan delta', 'Gives one verdict on the insulation of the whole cable'],
            ['VLF test', 'Puts voltage on a long cable with a small device'],
            ['Online measuring', 'Listens while the cable simply supplies power'],
          ],
          why: 'Choose what fits your question. If you want to know where to dig, measure partial discharges (small sparks). If you want to know whether the whole cable must go, tan delta fits. For most tests the cable has to be off; online measuring works without anyone losing power.',
        },
        {
          q: 'A power cable has been switched off and earthed. A test crew is going to test it with high voltage. Put the steps in order.',
          kind: 'order',
          items: [
            'Ask permission from the person in charge of the installation',
            'Disconnect the cable from the switchgear',
            'Tell the control room that test voltage is about to go on the cable',
            'Take the earthing off the cable and put the test voltage on',
            'Read off how good the insulation still is',
          ],
          why: 'Without permission nothing starts. The call comes just before the voltage. The earthing comes off once nobody is near the cable ends any more. After the test a cable still holds charge: it is first discharged and earthed again before anyone touches it.',
        },
        {
          q: 'Small sparks in an old power cable (partial discharges) are an early sign of damage. A grid operator measures them. What is a mistake that is often made with that?',
          options: ['Measuring once and filing the result', 'Measuring while the cable supplies power', 'Digging after a warning to take a look', 'Replacing a bad kind of joint everywhere'],
          answer: 'Measuring once and filing the result',
          why: 'One measurement just says how it is today. If you measure more often, you see whether it gets worse and how fast, and then you can step in on time. Digging after a warning is good: that is how you learn which warnings are right.',
        },
      ],
      practice: [
        {
          q: 'One kind of cable joint from 2005 to 2009 fails three times as often as others. Hundreds are still in the ground, and there is not enough money to do them all this year. What is the best approach?',
          kind: 'best',
          options: ['Replace a joint as soon as it fails, with spares in stock', 'Find out where they are, and do the busiest places first', 'First have someone study why this very kind is so weak', 'Replace the cables from those years, starting with the oldest'],
          answer: 'Find out where they are, and do the busiest places first',
          close: 'Replace a joint as soon as it fails, with spares in stock',
          why: 'You already know enough: more will fail. With a plan you choose when, and you start where many customers depend on them. A study does not make the joints in the ground stronger. Replacing when it fails is right for a kind that does not fail more often than others.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. A diagnostics supplier offers to test all 3,000 km of old PILC cable in the region over five years, for €15 million. The asset manager asks whether it is worth it.',
        ask: 'What do you ask?',
        model: 'What will we do with the results: how many warnings do we expect, and do we have crews to act on them? What did earlier tests find when we dug: real damage or false alarms? Where do our faults actually come from, joints of certain types or the cable itself? Could we start with the sections with the most customers and the worst fault rate, and compare the outcome with untested sections before rolling out?',
        rubric: [
          'Asks what decisions follow and whether there is capacity to act',
          'Asks for the track record of earlier tests',
          'Proposes a targeted start based on fault data and consequence',
        ],
      },
      sayIt: 'Explain to a project manager in 60 seconds how operators find weak spots in cables before they fail.',
      terms: [
        { term: 'VLF test', def: 'Offline cable test at very low frequency (0.1 Hz), so a small test set can energise a long cable.' },
        { term: 'Tan delta', def: 'Measure of the dielectric losses of a cable’s insulation as a whole; high means wet or degraded.' },
        { term: 'Online PD monitoring', def: 'Measuring partial discharge while the cable is in service, with sensors that locate the source.' },
        { term: 'Fault rate', def: 'Faults per 100 km of cable per year, by cable type, joint type or age.' },
      ],
    },
    {
      id: 'eng.transformers.rating',
      gist: 'A cable’s current rating is not a property of the cable alone: it depends on depth, soil, neighbouring cables and the load pattern.',
      title: 'How much current a cable can carry',
      pre: [
        {
          q: 'Two identical power cables carry the same current. One lies alone in wet clay, the other in dry sand next to three other busy cables. Which gets warmer?',
          options: ['The one in the clay, because water holds the heat', 'Both equally warm, because the current is the same', 'The one in the dry sand, next to the other cables', 'The one in the clay, because clay seals the cable in'],
          answer: 'The one in the dry sand, next to the other cables',
          why: 'Both make the same heat, but they do not lose it equally well. Dry sand works like a blanket, wet clay carries heat away. And the cables next to it are warm themselves. So the same cable can handle more in one place than in another.',
        },
      ],
      parts: [
        {
          id: 'rating',
          title: 'Rating is more than the cable',
          teach: [
            'A cable’s current rating is the current it can carry continuously without its conductor getting too hot: 90 °C for XLPE, lower for PILC, roughly 65 °C depending on design. The heat made in the conductor, I²R, must flow through the insulation and the soil to the surface.\n\nSo the rating is not a property of the cable alone. It depends on depth, soil, neighbouring cables and the load pattern. IEC 60287 gives the calculation; operators use tables based on it.',
          ],
          why: [
            'The heat arises in the conductor and must pass through insulation and soil to the surface. The current that just brings the conductor to 90 °C therefore depends on how well that path removes heat.',
          ],
          simpler: [
            'Picture a sleeping bag: how warm you get depends not only on your body but also on the bag and the ground, a mat or cold earth. In the same way the current a cable can carry depends on what surrounds the cable.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'square',
          title: 'Temperature rise and soil',
          teach: [
            'Temperature rise grows with the square of the current. If a cable reaches 90 °C at its rating with the soil at 15 °C, the rise is 75 K; at 80% of the current the rise is only 64% of that, about 48 K.\n\nThe soil is usually the biggest thermal resistance. Its soil thermal resistivity, how badly the ground conducts heat, is often taken as about 1 K·m/W for moist ground, while dry sand can reach 2.5 or more.',
          ],
          why: [
            'The heat in the conductor is current squared times resistance. Double the current gives four times the heat, and so four times the temperature rise above the ground. A slightly lower current already gives a lot less temperature.',
          ],
          simpler: [
            'Picture a loudspeaker: the power it draws grows with the square of the signal strength, so turning the signal down a little already takes a lot of power off. Current works the same way: a little less current gives much less heat in the cable, and so a much lower temperature.',
          ],
          ask: ['r1'],
        },
        {
          id: 'drying',
          title: 'Drying out and derating',
          model: { id: 'eng.transformers.rating.drying', after: 0 },
          teach: [
            'Hot cables push moisture away from themselves: drying out. The soil around the cable gets drier, conducts heat worse, and the cable gets hotter still. That is why designs assume a worse soil value close to the cable.\n\nIf the soil dominates, the rating scales roughly with the square root of 1 / thermal resistivity: going from 1.0 to 1.5 K·m/W cuts it by about 18%. Each crossing with another cable or a heat pipe, or a stretch laid deeper, gets a derating factor.',
          ],
          why: [
            'Heat pushes moisture out of the soil near the cable, and dry soil conducts worse. The cable gets hotter at the same current, drying the soil further. So a design assumes a worse value.',
          ],
          simpler: [
            'Picture a hot-water bottle in a wet towel: the moisture carries the heat away. If the towel dries out, it insulates the bottle and the heat can no longer escape. The soil around a hot cable dries out in the same way, and it only gets hotter.',
          ],
          example: {
            kind: 'faded',
            text: 'A 10 kV XLPE cable is rated 300 A in the standard table, which assumes soil at 1.0 K·m/W. For 120 m it runs through a dry sandy embankment next to a district heating pipe; a soil survey finds about 1.5 K·m/W there, and the heat pipe brings a derating factor of 0.9. On that stretch the drier soil brings the table value down to about 245 A, and the heat pipe on top of that to about 220 A. A customer asks for 30 A more on this feeder, which already peaks at 230 A.',
            ask: 'Can the 30 A be connected, and what do you propose?',
            reveal: 'The weakest 120 m sets the route rating at about 220 A, while the feeder already peaks at 230 A: it may already run too hot at peak.\n\nSo no extra 30 A without action. Options: better backfill or a new piece of cable on that stretch, a DTS fibre to check whether the assumptions are too pessimistic, or a non-firm offer to the customer.',
          },
          ask: ['r2', 'r4'],
        },
        {
          id: 'dynamic',
          title: 'Dynamic rating and DTS',
          teach: [
            'A cable also heats and cools slowly, like a transformer, so short peaks are fine. Dynamic rating uses real load and temperature to allow more than the fixed table rating most of the time. DTS, distributed temperature sensing, sends laser light through an optical fibre laid with the cable and measures the temperature every metre along it.\n\nExperts argue: dynamic rating buys capacity cheaply where congestion bites, but needs monitoring, trust in models and a control room that acts when limits come close.',
          ],
          why: [
            'The table value assumes a poor but fixed situation. A cable warms up slowly, so a short peak or a cool day leaves room. With temperature measurements along the cable you see how much room that is.',
          ],
          simpler: [
            'Picture the best-before date on a carton of milk: it assumes ordinary storage. Kept cool the milk lasts longer, left in the sun it turns sooner. Dynamic rating looks at how the cable is actually kept, not only at the printed date.',
          ],
          ask: ['r3'],
        },
        {
          id: 'weak',
          title: 'The weakest metre',
          teach: [
            'Typical failures: a cable that was fine for 30 years fails after a district heating pipe is laid beside it; a crossing nobody modelled; a route under new asphalt where the soil dries out. The weakest metre sets the rating of the whole route.\n\nA sharp question: “Where on this route is the hot spot, and is that based on measurement or on assumption?”',
          ],
          why: [
            'Every metre of the route carries the same current, but not every metre carries the heat away equally well. The spot with the worst heat removal gets too hot first, and that spot sets the limit for the whole route.',
          ],
          simpler: [
            'Picture a hiking group that stays together: the pace is set by the slowest walker, even if the rest could go much faster. In the same way the worst-cooled stretch of a cable route decides how much current the whole route can carry.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “The table says 300 amps, but that stretch by the heat pipe is the real limit. Get a fibre in, or replace those 120 metres.”',
      recall: [
        {
          q: 'A power cable must not get too hot. The better it can lose its heat to the ground, the more current it can handle. What helps it with that?',
          options: ['That it lies deeper in the ground', 'That a district heating pipe lies next to it', 'That the ground around it has dried out', 'That the ground around it is moist'],
          answer: 'That the ground around it is moist',
          why: 'Moist ground carries heat away much better than dry sand. The other three make it worse: a warm neighbour, a thicker layer of ground above, or dry ground that works like a blanket.',
        },
        {
          q: 'The more current, the warmer a cable gets. A cable carries 70% of the current it can handle. How much warmer than the ground does it get, compared with full use?',
          options: ['About 30% of that, because the ground absorbs the rest', 'About 70% of that, because it keeps pace with the current', 'About half of that, because 0.7 times 0.7 is almost 0.5', 'Just as much, because the ground decides how warm the cable gets'],
          answer: 'About half of that, because 0.7 times 0.7 is almost 0.5',
          hint: 'The copper gets warm from the current times itself.',
          why: 'Heat in copper grows with the current times itself. So a little less current saves a lot of heat. That is why it helps so much to relieve a busy cable a bit at peak hours: 30% off, and the warming is halved.',
        },
        {
          q: 'A busy power cable lies in sand. After a long dry summer the ground right around the cable has dried out more than further away. How come?',
          hint: 'It is mainly dry close around the cable. What is different there from further away in the sand?',
          options: ['Moisture leaks from the ground into the cable', 'The warm cable drives the moisture away', 'The water ran off when the trench was filled in', 'Oil from an old cable next to it displaces the water'],
          answer: 'The warm cable drives the moisture away',
          why: 'Just like a wet towel on a radiator: where it is warm, the moisture disappears. Dry sand carries heat away less well, so the cable gets even hotter and dries the ground further. That way a cable can get itself into trouble.',
        },
        {
          q: 'Next to a busy power cable a grid operator lays an optical fibre that measures the temperature metre by metre. Why is one thermometer not enough?',
          hint: 'One place decides what the whole cable can handle. How do you find it?',
          options: ['You do not know beforehand where the cable gets hottest', 'One thermometer does not hear partial discharges', 'One thermometer cannot switch the cable off by itself', 'One thermometer is no backup if the cable breaks'],
          answer: 'You do not know beforehand where the cable gets hottest',
          why: 'The hottest place (the hotspot) decides how much current may go through the whole cable. That place can be a dry stretch of sand, or a crossing with another cable. If you measure in the wrong place, you think all is well. Such a system is called DTS.',
        },
        {
          q: 'You want to know how much current may go through a cable in the ground. What does each of these things mean for that?',
          kind: 'match',
          pairs: [
            ['Dry sand', 'Holds heat, so less current may go through'],
            ['Moist ground', 'Carries heat away, so more current may go through'],
            ['A warm pipe or cable next to it', 'Gives heat itself, so you deduct something'],
            ['An optical fibre that measures temperature (DTS)', 'Changes nothing, but shows how hot it really is'],
          ],
          why: 'It is all about heat: the worse the cable gets rid of it, the less current may go through. A table uses assumptions about the ground. With a measurement you know whether they are right, and sometimes more turns out to be possible.',
        },
        {
          q: 'Fill in the missing word.',
          kind: 'gap',
          text: 'A power cable is like a chain: the ___ metre decides how much current may go through the whole cable.',
          accept: ['weakest'],
          choices: ['weakest', 'oldest', 'newest', 'longest'],
          why: 'The current is the same all along the cable, but the heat is not. One dry stretch, a crossing or a warm pipe next to it is enough: there the copper gets too hot first. The rest of the cable could have handled more.',
        },
      ],
      practice: [
        {
          q: 'A table says that a cable can handle 300 amperes. A customer wants it laid in a new place and asks whether 300 is possible there too. What is the best answer?',
          kind: 'best',
          options: ['Yes, as long as the copper gets no hotter than 90 °C', 'Yes, because the table already assumes the worst ground', 'That depends on the length, the voltage and the customers', 'That depends on the ground, the depth and other cables there'],
          answer: 'That depends on the ground, the depth and other cables there',
          close: 'Yes, as long as the copper gets no hotter than 90 °C',
          why: 'A cable has to lose its heat to the ground. The table assumes a certain ground and depth. If it ends up in dry sand or next to other cables, 300 is too much. The limit of 90 degrees is right, but does not say whether this place manages that at 300 amperes.',
        },
      ],
      situation: {
        scene: 'You’re in a congestion team at a regional grid operator. An engineer proposes dynamic rating with DTS on ten congested MV cable routes to free up 10 to 15% capacity, instead of laying new cables that will take four years.',
        ask: 'What do you ask?',
        model: 'Where is the hot spot on each route, and is it measured or assumed? How much capacity would DTS free in practice, in summer and in winter? Who in the control room acts when a cable approaches its limit, and with what: switching, or curtailing flexible customers? And does this delay the new cables, or bridge the four years until they come?',
        rubric: [
          'Asks for the hot spots and the basis of the current rating',
          'Asks who acts on the measurements and how',
          'Positions dynamic rating as a bridge, not a replacement for reinforcement',
        ],
      },
      sayIt: 'Explain to a congestion manager in 60 seconds why the same cable can carry more current in one place than in another.',
      terms: [
        { term: 'Current rating', def: 'The current a cable can carry continuously without its conductor getting too hot; it depends on soil, depth and neighbours.' },
        { term: 'Soil thermal resistivity', def: 'How badly the ground conducts heat, in K·m/W; about 1 for moist soil, 2.5 or more for dry sand.' },
        { term: 'Drying out', def: 'A hot cable pushing moisture out of the soil around it, so the soil insulates more and the cable gets hotter.' },
        { term: 'Derating factor', def: 'Factor below 1 on the rating for heat from crossings, neighbouring cables or extra depth.' },
        { term: 'Dynamic rating', def: 'Allowing load on real temperature and load data instead of a fixed table rating.' },
        { term: 'DTS', def: 'Distributed temperature sensing: an optical fibre along the cable that measures temperature every metre.' },
      ],
    },
    // Topic: Connections, standards and supply
    {
      id: 'eng.transformers.connections',
      gist: 'A new connection takes five steps, and lead time is mostly waiting, not the work itself, often just one or two days on site.',
      title: 'What a new connection takes',
      pre: [
        {
          q: 'A company asks for a new power connection and waits for months. Which part of the work usually takes longest?',
          options: ['Opening the street and laying the cable', 'Checking the customer’s application and its papers', 'Arranging the permits and the materials', 'Installing the meter, testing and switching on'],
          answer: 'Arranging the permits and the materials',
          why: 'The crew in the street is often done after a few days. But before it may start, municipality, supplier and planning have to be settled, and they wait for each other. So whoever wants to connect faster should not start with the shovel.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'Five steps to a connection',
          teach: [
            'A new connection goes through five steps. Request: the customer applies, for small connections usually online. Capacity check: the operator checks whether the grid has room; in congested areas, where the grid is full, the request may wait in a queue.\n\nDesign: the route, the cable, and whether a new secondary substation or an MV connection is needed. Work preparation: permits, digging maps, materials, crew planning. Execution: digging, laying cable, joints, connecting, the meter and putting it into service.',
          ],
          why: [
            'Each step answers a question the next one needs: can the grid cope, how do you lay the cable, may you dig, is there material. Skipping a step causes errors that are costly later in the work.',
          ],
          simpler: [
            'Picture a renovation: you apply, then check whether it is allowed, then an architect draws it, then you arrange permit and materials, and only after that the contractor comes. Each step gives the next what it needs.',
          ],
          ask: ['r4'],
        },
        {
          id: 'size',
          title: 'Size decides the route',
          teach: [
            'Size decides the route. Small consumption, connections up to 3 × 80 A (three phases of 80 A, about 55 kVA), goes on the LV cable in the street. Larger ones get a heavy LV cable straight from the secondary substation.\n\nAbove roughly a few hundred kVA, the customer usually gets an MV connection with an MV room: a space in or next to the customer’s building with the operator’s MV switchgear. That takes much more design and coordination.',
          ],
          why: [
            'More current needs a thicker cable, and an LV cable in the street shares its capacity with all the neighbours. So large customers get a heavy cable of their own, the largest an MV connection with its own room.',
          ],
          simpler: [
            'Picture a car park: an ordinary car drives through the street to the gate, but a big coach needs a wide access road of its own, and a haulage firm a driveway of its own with a depot. In the same way the connection fits the size of the customer.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'wait',
          title: 'Where the lead time goes',
          teach: [
            'The work itself is short, often one or two days on site. The lead time, the calendar time from request to a working connection, is mostly waiting: for the capacity check, a digging permit from the municipality, materials, or a free crew. Rework, when the design does not match the street, adds weeks.\n\nWork preparation is where much of that lead time sits. One missing permit or a transformer that is not in stock stops the job.',
          ],
          why: [
            'The work in the street is short, but around it everything depends on others: the municipality decides on the permit, the supplier on the material, the planner on the crew. Each dependency is a place where the application sits still.',
          ],
          simpler: [
            'Picture a parcel you order: packing and delivering takes little time, but the parcel mostly waits for the warehouse, the courier and a free slot on the route. A connection is the same: the crew works quickly, the waiting is around it.',
          ],
          example: {
            kind: 'worked',
            text: 'A supermarket requests a connection of 3 × 250 A. Request handling: 2 weeks. Capacity check: 1 week, there is room in the secondary substation.\n\nDesign: 3 weeks, a new LV cable of 180 m from the station. Work preparation: 8 weeks, mainly the municipal permit to dig under a cycle path.\n\nExecution: planned 4 weeks out, 2 days on site. Total: 2 + 1 + 3 + 8 + 4 = 18 weeks, for 2 days of work in the street. Requesting the permit during design would have saved up to 3 weeks.',
          },
          ask: ['r0'],
        },
        {
          id: 'terms',
          title: 'Connection terms',
          teach: [
            'The connection term is the time the operator has to deliver. The fixed term of 18 weeks was dropped in February 2025; the Energy Act, which replaced the Electricity Act 1998 on 1 January 2026, only asks for a “reasonable term”, and congestion can justify more.\n\nLarge connections have ACM terms since 1 January 2025, now in the Electricity System Code (until 21 February 2026 the Grid Code): 26 weeks for simple jobs, 52 for medium ones, plus a capped regional wait; complex ones get a custom term.',
          ],
          why: [
            'A term is an agreement on when the network operator must be done. If the grid is full, a fixed term cannot be met, so the law asks for a reasonable term. Large connections get terms that fit their weight.',
          ],
          simpler: [
            'Picture a busy restaurant: the owner cannot promise that every table is free at a fixed moment. A family with a child gets a table quickly, a large party a long reservation. In the same way the term fits the size of the connection and how busy it is.',
          ],
          ask: ['r5', 'c0'],
        },
        {
          id: 'improve',
          title: 'What to improve first',
          teach: [
            'That makes work preparation a natural target for improvement: standard packages, permits requested during design, and a site check before the crew arrives.\n\nTypical failures: a design made from old maps, a permit requested only when everything else is ready, a crew that finds the route blocked. A sharp question: “Of all the weeks this connection took, in how many was anyone actually working on it?”',
          ],
          why: [
            'Preparation accounts for much of the waiting, so that is where improving pays most. Standard packages cut design work, a permit requested alongside the design lets the waiting run in parallel, and a site check prevents a wasted trip.',
          ],
          simpler: [
            'Picture planning a trip: apply for the visa and book the flight together and the waiting runs side by side, not after each other. And if you check that the road is open before sending anyone out, you avoid a trip for nothing.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “The crew is there two days. It’s the eighteen weeks around it we need to talk about.”',
      recall: [
        {
          q: 'A planner wants to save a week. He copies the drawing for the cable from the street next door, without going to look first. What probably happens to the total time?',
          options: ['Shorter: the drawing is ready, and the crew solves surprises itself', 'Shorter: if the drawing is wrong, a new one is made in no time', 'Longer: if something is in the way, the drawing has to be redone', 'Longer: the grid operator has to check again whether the grid has room'],
          answer: 'Longer: if something is in the way, the drawing has to be redone',
          hint: 'When would the planner find out where this street differs, and what happens then?',
          why: 'Each street is different: a tree, a sewer, another pavement. If the crew finds that out while digging, a new drawing follows, maybe a new permit and a new place in the schedule. That costs weeks. An hour of looking prevents it.',
        },
        {
          q: 'A new house gets power. It will be an ordinary, small connection. What do the technicians usually connect the house to?',
          options: ['To the 10,000-volt cable in the area', 'To the power cable in the street outside the door', 'To its own small transformer beside the house', 'To the high-voltage grid of the pylons'],
          answer: 'To the power cable in the street outside the door',
          why: 'Almost each street already has a 400-volt cable, and a house can usually be added to it. Its own transformer or a place on 10,000 volts is expensive, and needed once someone asks for much more power.',
        },
        {
          q: 'A new factory asks for as much power as a whole neighbourhood. What kind of connection does it usually get?',
          options: ['An ordinary home connection, but with a heavier meter', 'A few ordinary connections side by side', 'Its own line to the national high-voltage grid', 'A 10,000-volt cable and its own transformer'],
          answer: 'A 10,000-volt cable and its own transformer',
          why: 'That much power at 400 volts gives an enormous current, and the cables in the street are too thin for that. At 10,000 volts the current is 25 times smaller. The factory turns it back into 400 volts on its own site.',
        },
        {
          q: 'Companies wait months for a power connection, while the digging takes just a few days. What usually shortens the wait the most?',
          options: ['Applying for permits during the design', 'Hiring more crews that dig and lay cables', 'Laying a thicker cable than is needed', 'Asking the companies for a later date'],
          answer: 'Applying for permits during the design',
          why: 'Most of the time is waiting, and often that is for a permit. If you do two things at once instead of one after the other, you gain weeks. More crews help once there is work ready for them. And agreeing a later date makes nothing faster.',
        },
        {
          q: 'A company wants a new connection to the power grid. What happens in turn? Put the steps in order.',
          kind: 'order',
          items: [
            'The company files an application',
            'The grid operator checks whether the grid has room',
            'A designer draws the connection',
            'Permits, materials and schedule are arranged',
            'The crew digs and connects',
          ],
          why: 'First the operator checks whether the grid can handle the requested power; otherwise you design something that may not be connected. The design decides which permits and materials are needed, and only when those are there can the crew start.',
        },
        {
          q: 'A company is waiting for a large new power connection. The letter from the grid operator contains these words and numbers. What do they mean?',
          kind: 'match',
          pairs: [
            ['Connection period', 'How long the grid operator may take'],
            ['Lead time', 'How long it really takes, from application to power'],
            ['26 weeks', 'The period for a large, simple connection'],
            ['52 weeks', 'The period for a large, more difficult connection'],
          ],
          why: 'The period is a rule, the lead time is reality. If the grid is full, a limited waiting time can come on top. So as a customer ask about both: what is required, and what do you really expect?',
        },
      ],
      practice: [
        {
          q: 'A baker is waiting for an ordinary, small power connection. “By law it must be done within 18 weeks”, he says. What is the best answer?',
          options: ['True: for a small connection that still applies', 'That applied until 2025; now it must be within a reasonable time', 'True: 18 weeks applies to small and large connections', 'Not true: there is no longer any period for grid operators'],
          answer: 'That applied until 2025; now it must be within a reasonable time',
          why: 'The fixed 18 weeks was taken out of the law in February 2025. The grid operator still has to deliver within a reasonable time, so the baker is not empty-handed. For large connections there are separate periods, of 26 and 52 weeks.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. A manager wants to shorten connection lead times and proposes hiring 20 extra field technicians.',
        ask: 'What do you ask?',
        model: 'Where does the lead time actually sit? If a connection takes 20 weeks and the crew is on site for two days, more technicians shorten only the waiting for a crew. Can we take 30 recent jobs and map the weeks per step: request, capacity check, design, work preparation, execution? Then we know whether the bottleneck is in the field or in the office.',
        rubric: [
          'Compares on-site time with total lead time',
          'Proposes mapping weeks per step on real jobs',
          'Checks whether the bottleneck is field capacity or preparation',
        ],
      },
      sayIt: 'Explain to a business customer in 60 seconds why their connection takes months while the work takes two days.',
      terms: [
        { term: 'Capacity check', def: 'Check whether the grid has room for a new connection; in congested areas the request may wait.' },
        { term: 'Work preparation', def: 'Permits, maps, materials and planning before execution.' },
        { term: 'Lead time', def: 'Calendar time from request to working connection, waiting included.' },
        { term: 'Connection term', def: 'The time an operator has to deliver a connection: by law a “reasonable term”; the fixed 18 weeks was dropped in 2025.' },
        { term: 'Small consumption', def: 'Connections up to 3 × 80 A, on the LV cable in the street.' },
        { term: 'MV room', def: 'A room with MV equipment, often in a building or at a large customer.' },
      ],
    },
    {
      id: 'eng.transformers.standard',
      gist: 'Grid operators standardise stations, connections and procurement to do more jobs with less engineering; the price is sometimes oversizing.',
      title: 'Standardisation',
      pre: [
        {
          q: 'A grid operator had each secondary substation (transformer kiosk) designed separately. Now it chooses from a few fixed types. What does that usually gain most?',
          options: ['It can draw, buy and build faster', 'A kiosk fits the place where it goes better', 'Fewer customers need a kiosk', 'The transformers stay cooler and last longer'],
          answer: 'It can draw, buy and build faster',
          why: 'The thinking has been done once. The factory can make a whole series, and after a few times the crew knows just what to do. Such a fixed type fits the place slightly less well. That is the price you pay.',
        },
      ],
      parts: [
        {
          id: 'catalogue',
          title: 'A catalogue instead of a design',
          teach: [
            'With more work than people, Dutch grid operators such as Enexis, Liander and Stedin standardise. A standard secondary substation is a prefab kiosk, a small concrete or steel housing, with fixed MV switchgear, a transformer of 400 or 630 kVA and a standard LV rack, the frame with the fuses for the street cables.\n\nInstead of designing each station, the designer picks a type from a catalogue.',
          ],
          why: [
            'A bespoke design takes hours of drawing and calculating every time, even when the result is almost the same. A catalogue does that work once and afterwards you choose, so design hours, coordination and errors per station fall away.',
          ],
          simpler: [
            'Picture off-the-peg clothing against a made-to-measure suit: having a size made takes hours per piece, a size from the rail fits most people well and is ready immediately. A standard substation is a size from the rail.',
          ],
          ask: ['r6'],
        },
        {
          id: 'sizes',
          title: 'Standard connections',
          teach: [
            'Connections are standardised too: a fixed set of sizes for small connections (3 × 25 A, 3 × 35 A, up to 3 × 80 A) and standard designs for MV customer connections.\n\nThe more jobs follow a standard, the less engineering each one needs and the fewer surprises there are on site. Technicians learn one way of working, and spare parts fit everywhere.',
          ],
          why: [
            'If all connections come from the same set of sizes, the fitter does not have to find out what is installed on every job, and the same material fits everywhere. That saves surprises and part types in the stockroom.',
          ],
          simpler: [
            'Picture a flat-pack kit from a furniture shop: always the same screws and the same instructions, so whoever has built it before builds the next faster, and things go wrong less easily. Standard connections work that way for fitters.',
          ],
          ask: ['r5'],
        },
        {
          id: 'buying',
          title: 'Framework agreements and series',
          teach: [
            'Purchasing changes with it. Operators sign framework agreements: multi-year contracts with fixed specifications and prices, under which they order volumes as needed.\n\nOperators also align specifications with each other, so suppliers can switch to series production: making the same product in large runs. That shortens delivery times and cuts errors. Since about 2021, transformer delivery times have often stretched to a year or more, so predictable volumes matter.',
          ],
          why: [
            'A supplier only invests in a production line when the volume is certain. A framework agreement gives that certainty over years, and equal specifications make series production possible, which shortens the delivery time.',
          ],
          simpler: [
            'Picture a grower who knows that a supermarket will take its strawberries all season: the grower dares to rent extra land and plant more. A framework agreement gives a factory the certainty to produce in series in the same way.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'cost',
          title: 'The price of a standard',
          teach: [
            'The cost is oversizing: a standard is sometimes larger or more expensive than a custom design for one location, for example 630 kVA where 400 would do today. Across hundreds of jobs that is usually worth it, and the spare capacity often gets used once heat pumps and cars arrive.\n\nExperts argue about how few types are enough: too few and you oversize everywhere, too many and the standard stops being one.',
          ],
          why: [
            'A standard is made for most cases, so in some cases the size is too large. That capacity then sits unused, but across hundreds of jobs it costs less than bespoke work, and heat pumps fill the room later.',
          ],
          simpler: [
            'Picture a home from a fixed building series: for some families the kitchen is a bit big, but the builder can put up all the houses cheaply and fast, and a growing family is glad of the space.',
          ],
          example: {
            kind: 'worked',
            text: 'An operator builds 300 new secondary substations a year. A custom design takes about 40 engineering hours; with a standard type it takes about 8 hours to choose and adapt. The saving is about 9,600 hours a year, roughly six full-time designers.\n\nStandard transformers ordered in yearly volumes also arrive faster. The trade-off: in some places a 630 kVA standard station is placed where 400 kVA would have done, which also leaves room for future heat pumps and cars.',
          },
          ask: ['r1', 'r0'],
        },
        {
          id: 'discipline',
          title: 'Discipline and exceptions',
          teach: [
            'The hard part is discipline. Every exception (“this case is special”) brings back design hours and stock problems. A good standard has an exception process: a fixed way to request, approve and record a deviation, with its reason.\n\nA sharp question: “What share of last year’s jobs used the standard without changes?”',
          ],
          why: [
            'Every exception brings bespoke work back: new drawings, a different part in the stockroom, a fitter who has to learn something new. With many exceptions the standard is no longer a standard. A process that records them keeps them scarce.',
          ],
          simpler: [
            'Picture a library rule that books must be back on time: if anyone with a reason may keep a book longer, the rule soon applies to nobody. An exception process keeps the standard standing in the same way: you apply with a reason and it is recorded.',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “Just put a standard 630 in. It’s faster to build, and in five years you’ll need it anyway.”',
      recall: [
        {
          q: 'A new business park gets a standard secondary substation (transformer kiosk). It is bigger than needed now, but the companies want to move off gas and diesel. “A waste of money”, says a colleague. What do you answer?',
          options: ['True: the cheapest kiosk per place is also the cheapest in total', 'True: room that stands empty now is not earned back later', 'Not true: you save drawing work, and that room may still fill up', 'Not true: a bigger transformer loses less energy without customers'],
          answer: 'Not true: you save drawing work, and that room may still fill up',
          hint: 'Think about where the work behind a station design goes.',
          why: 'Drawing once and repeating often saves on each next kiosk. That usually outweighs some extra room in one place. And if the companies start driving and heating on electricity, a small kiosk is soon too small again.',
        },
        {
          q: 'A grid operator builds the same secondary substation (transformer kiosk) everywhere, instead of designing each one separately. That is faster. What is the biggest drawback?',
          options: ['Maintenance gets more expensive because of it', 'In some places it is bigger than needed', 'More design hours are needed per kiosk', 'A kiosk can supply fewer customers with power'],
          answer: 'In some places it is bigger than needed',
          why: 'One size never fits everywhere precisely. So in a quiet street you pay for room that nobody uses. Usually that is worth it, because you save drawing work and time. Maintenance gets easier: the same parts everywhere.',
        },
        {
          q: 'A grid operator buys transformers to a list of requirements, the specification. Why does it agree with other grid operators to use the same list?',
          options: ['Because the law requires a single supplier', 'Because the regulator prescribes identical specifications', 'So suppliers can build in large series, and faster', 'So they can share field technicians and vans'],
          answer: 'So suppliers can build in large series, and faster',
          why: 'If everyone asks for the same, a factory makes one type in large numbers instead of something different for each customer. That is faster and demand is easier to predict. Nobody forces it: it benefits everyone.',
        },
        {
          q: 'A grid operator builds with a few standard stations. After two years almost every station is different again. What is usually the cause?',
          options: ['The catalogue has too few types to choose from', 'The suppliers change their product without notice', 'Bad weather delays the building on site', 'Many exceptions are made, without a process'],
          answer: 'Many exceptions are made, without a process',
          why: 'Each exception seems reasonable by itself, but needs its own design and its own parts. If you must request a deviation with a reason, it stays with the cases where there really is no other way.',
        },
        {
          q: 'A grid operator is going to build the same secondary substations (transformer kiosks) everywhere. The plan contains four words. What do they mean?',
          kind: 'match',
          pairs: [
            ['Prefab kiosk', 'Comes ready-made from the factory'],
            ['Framework agreement', 'A contract for years, with fixed requirements and prices'],
            ['Series production', 'Making the same thing over and over, in large numbers'],
            ['Exception process', 'How you ask to deviate from the standard'],
          ],
          why: 'They hold each other up. With a contract for years a factory dares to make a whole series. And without a rule for exceptions everyone wants something different after all, and then there is no series left.',
        },
        {
          q: 'A grid operator builds the same type of secondary substation everywhere instead of designing each one separately. What does that bring? Select all that apply.',
          kind: 'all',
          options: ['Less drawing work per job', 'Fewer surprises on site', 'A process for exceptions is no longer needed', 'Technicians who learn one way of working', 'Spare parts that fit in many places'],
          answers: ['Less drawing work per job', 'Fewer surprises on site', 'Technicians who learn one way of working', 'Spare parts that fit in many places'],
          why: 'What you have worked out once, you need not do again on the next job: drawing, learning and stocking parts. Still, the type does not fit every place, so a process for exceptions is still needed.',
        },
        {
          q: 'A designer used to draw each new secondary substation himself. Now his company has a standard for them. How does he start on a new station from now on?',
          options: ['He copies the nearest existing station on the map', 'He designs the station himself, but with a standard cable', 'He orders the transformer first and designs afterwards', 'He picks a type from the catalogue and adapts it to the site'],
          answer: 'He picks a type from the catalogue and adapts it to the site',
          why: 'Drawing a station takes far more time than choosing one and adapting it to the site. The thinking is already in the catalogue. Copying an existing station looks the same, but then you also copy the quirks of that site.',
        },
      ],
      practice: [
        {
          q: 'A project manager has to fit a secondary substation (transformer kiosk) into a very tight spot in the city centre. The standard type fits badly there. He asks for a smaller model. What do you do?',
          options: ['Approve: in a city centre the standard does not apply', 'Refuse: you do not deviate from a standard', 'Have him request an exception, with the reason', 'Let the technicians think of something on the spot'],
          answer: 'Have him request an exception, with the reason',
          why: 'Sometimes there really is no other way, and then an exception is fine. But record why. If after a year you see that ten city centres asked for the same, maybe a small standard type should be added. Without those requests you never notice.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator in a project on standardising MV customer connections. Designers say: “Every customer is different, a standard won’t work.”',
        ask: 'How do you respond?',
        model: 'Let’s look at the last 50 MV connections: how many were really different, and how many were variants of three or four types? If 80% fit a few standards, we design those once and spend the designers’ time on the 20% that are truly special. Can we set up a simple exception process, so “this one is different” is a choice with a reason?',
        rubric: [
          'Tests the claim with data on recent jobs',
          'Focuses the standard on the majority of cases',
          'Proposes a clear exception process',
        ],
      },
      sayIt: 'Explain to a designer in 60 seconds why standardising saves time even if each standard is not perfect for every case.',
      terms: [
        { term: 'Standard secondary substation', def: 'A prefab station type with fixed MV switchgear, transformer size and LV rack, picked from a catalogue.' },
        { term: 'Framework agreement', def: 'Multi-year contract with fixed specifications and prices, under which volumes are ordered as needed.' },
        { term: 'Series production', def: 'Making the same product in large runs, which shortens supplier delivery times.' },
        { term: 'Oversizing', def: 'Placing more capacity than a location needs today, the price of a standard.' },
        { term: 'Exception process', def: 'A fixed way to request, approve and record deviations from the standard.' },
      ],
    },
    {
      id: 'eng.transformers.procurement',
      gist: 'Grid operators like Enexis weigh more than price when buying transformers, including losses, supply chain and total cost of ownership, and spread risk across suppliers.',
      title: 'Buying transformers: specification, tender and delivery',
      pre: [
        {
          q: 'A grid operator needs 2,700 transformers a year. It buys them from five factories in different countries, not only from the cheapest. What is the main reason?',
          options: ['The EU forbids buying from one factory', 'With five factories the price goes down by itself', 'One factory cannot make enough types of transformer', 'If one factory has bad luck, the others still deliver'],
          answer: 'If one factory has bad luck, the others still deliver',
          why: 'A fire or strike at your sole supplier stops all your projects at once. Five factories are more work and maybe slightly dearer, but you always have something to build with. Enexis chose this in 2026, for that reason.',
        },
      ],
      parts: [
        {
          id: 'spec',
          title: 'Specification and EU tender',
          teach: [
            'Grid operators buy distribution transformers by the thousand; Enexis alone expects to add about 2,700 a year. The process starts with a technical specification: ratings, voltages, losses, noise, tank, oil, tests and documents, often aligned between Dutch operators so suppliers can build in series.\n\nGrid operators count as utilities, so purchases above the EU threshold go through a European tender under the Utilities Directive (2014/25/EU), which the Dutch Public Procurement Act 2012 puts into national law.',
          ],
          why: [
            'A joint specification makes transformers of different network operators alike, so a factory can build thousands of the same type. A European tender keeps the choice fair: every supplier gets the same chance.',
          ],
          simpler: [
            'Picture neighbours ordering together from a wholesaler: choosing the same items gets a better price and the supplier does not have to stock different kinds. The rules of public purchasing make sure all wholesalers get the same chance.',
          ],
          ask: ['r2'],
        },
        {
          id: 'criteria',
          title: 'Award criteria and multi-sourcing',
          teach: [
            'Award criteria go beyond price. In its 2026 tender Enexis weighed energy losses, sustainability and material use, the supply chain, control and traceability, and total cost of ownership. Of 17 parties that registered, it chose five suppliers in several countries: multi-sourcing, to spread the risk of late or failed deliveries.\n\nThe losses are priced with A and B values, the price per kW of loss; materials and recyclability are a newer criterion.',
          ],
          why: [
            'A transformer stays in the grid for decades, so losses and failures are not in the price, and delivery time decides whether a project goes ahead. A buyer therefore weighs more than price and spreads the delivery risk.',
          ],
          simpler: [
            'Picture organising a big party with food: order everything from the cheapest caterer and it drops out, and you have no food. Order from several caterers and it costs a little more, but a single dropout does not wreck the party.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'fat',
          title: 'Factory tests and the FAT',
          teach: [
            'Before delivery, each unit passes routine tests in the factory under IEC 60076-1: winding resistance, ratio and vector group, short-circuit impedance and load losses, no-load losses and current, and dielectric tests. In a factory acceptance test (FAT) the buyer witnesses such tests, for a first unit or a sample. Type tests, such as the temperature-rise test, are done once per design.\n\nMeasured losses above the guaranteed values can bring a penalty, or rejection if Ecodesign limits are missed.',
          ],
          why: [
            'A fault in a transformer is expensive to find and repair after delivery. At a test in the factory you see for yourself that the measured losses, ratio and vector group are right, before the transformer leaves.',
          ],
          simpler: [
            'Picture ordering a made-to-measure sofa: you go to the workshop to sit on it before it is delivered, because a flaw is hard to fix after delivery. A FAT is that visit to the factory.',
          ],
          ask: ['r5'],
        },
        {
          id: 'delivery',
          title: 'Delivery times',
          teach: [
            'The delivery time, from order to unit on site, rose sharply after 2021: at the 2023–2024 peak often a year or more for distribution transformers, and two to four years for large power transformers. Electrical steel, copper and test-bay capacity were the bottlenecks. Figures move every year, so ask suppliers, not old reports.\n\nIt works as with any spare part: the longer it takes to arrive, the more units sit in the pipeline and the earlier you must order.',
          ],
          why: [
            'A factory builds at a steady pace and has a full order book, so a new order slides in behind the rest. If demand rises or raw materials are scarce, the queue gets longer.',
          ],
          simpler: [
            'Picture a queue for a ride in a theme park: the ride runs at the same speed, so the more people are already standing there, the longer you wait. A factory works the same way: a long queue of orders means a long delivery time, and whoever orders later stands at the back.',
          ],
          example: {
            kind: 'faded',
            text: 'A grid operator installs about 50 distribution transformers a week. The confirmed delivery time is 52 weeks. One of its four suppliers, which normally delivers a quarter of the volume, announces that its factory will deliver nothing for 10 weeks after a fire. The warehouse holds 300 units. To keep up, about 2,600 units are always on order, 52 weeks of use; the gap from the fire is about 125 units.',
            ask: 'Is the stock enough, and what can the operator do?',
            reveal: 'The 300 in stock cover the gap of about 125 but leave little for faults. Options: extra call-offs from the other three suppliers under their framework agreements, delaying non-urgent replacements in favour of new connections, and pooling units across regions. Afterwards, check whether four suppliers and 300 units are enough buffer.',
          },
          ask: ['r0', 'r4'],
        },
        {
          id: 'prices',
          title: 'Price clauses and failures',
          teach: [
            'Price clauses matter too: copper and electrical steel prices move, so contracts often index them. Experts argue between one large contract for low prices and several smaller ones for resilience.\n\nTypical failures: a specification that differs slightly per region, killing series production; no capacity reserved at the supplier; a FAT skipped under time pressure. A sharp question: “How many units are on order now, and what are their confirmed delivery dates?”',
          ],
          why: [
            'A contract of years outlasts stable copper and steel prices. An index clause lets the price move along, so the supplier adds no large margin. A specification that differs by region removes the advantage of large series.',
          ],
          simpler: [
            'Picture an energy contract: a fixed tariff for years means the supplier adds a safety margin for price rises. A tariff that moves with the market price is fairer to buyer and supplier. An index clause for copper and steel works the same way.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “The design’s ready, the crew’s booked, and the transformer is 40 weeks out. We should have called it off last spring.”',
      recall: [
        {
          q: 'A grid operator uses the same number of transformers each week. From now on the factory delivers after 52 weeks instead of 30. How many transformers must it have on order?',
          options: ['Fewer, because with more time the factory can plan better', 'The same, because it uses no more per week', 'More, in the same proportion as the longer delivery time', 'Many more: twice as long is four times as many'],
          answer: 'More, in the same proportion as the longer delivery time',
          hint: 'Think of lorries on the road: you need the same number per week, but each lorry drives for longer.',
          why: 'If you use 10 a week, at 30 weeks 300 must be on their way, and at 52 weeks 520. If you do not do that, you are without for a few months later. So you have to order now for jobs of next year.',
        },
        {
          q: 'A tender scores offers on price, energy losses, material use and delivery reliability. Why not on price alone?',
          options: ['It stays in the grid for decades, so losses and failures cost more', 'EU law forbids a utilities tender on price alone', 'Suppliers would then quote the same price anyway', 'The lowest price comes from a supplier that cannot deliver'],
          answer: 'It stays in the grid for decades, so losses and failures cost more',
          hint: 'Think of how long a transformer stays in the grid.',
          why: 'A transformer stays in the grid for decades, so its losses and failures cost more than a purchase-price gap, and delivery time decides whether a project goes ahead. That is why award criteria go beyond price.',
        },
        {
          q: 'A grid operator wants to buy transformers for millions. Which European rules say how it must go about that?',
          options: ['The separate rules for utilities, such as grid operators', 'The rules on how much energy a transformer may lose', 'There are no rules: a grid operator may decide whom to buy from', 'The rules for municipalities, provinces and ministries'],
          answer: 'The separate rules for utilities, such as grid operators',
          why: 'Customers cannot go to another grid operator, so it has to show openly how it buys. Above a certain amount any European factory may compete. The rules on energy loss are about the device itself, not about the buying.',
        },
        {
          q: 'A grid operator signs a contract to buy transformers for several years. The price moves along with those of copper and steel. Why do they agree on that?',
          options: ['The law forbids a fixed price for metals', 'Metal prices can change a lot in those years', 'It makes the transformers more efficient in use', 'The supplier then has to deliver faster'],
          answer: 'Metal prices can change a lot in those years',
          why: 'With a fixed price the supplier carries all the risk, and adds a hefty margin for it beforehand. If the price moves along (indexing), that is not needed. The buyer then sometimes pays more, sometimes less.',
        },
        {
          q: 'A grid operator buys a large series of transformers. How does that go? Put the steps in order.',
          kind: 'order',
          items: [
            'Write down with other grid operators what they must meet',
            'Let factories bid and choose the best offers',
            'Sign a contract for years and order the first series',
            'See in the factory whether the transformers pass the test',
            'Bring the transformers to the site',
          ],
          why: 'Without a list of requirements a factory does not know what to bid on. And you test in the factory, not in the street: if something is wrong, it is still next to the people who can solve it.',
        },
        {
          q: 'You buy a series of transformers, and the factory tests them. What does each term mean?',
          kind: 'match',
          pairs: [
            ['Routine test', 'A short test of each transformer that leaves the factory'],
            ['Type test', 'A heavy test, once per new design'],
            ['FAT', 'You watch in the factory while they test'],
            ['More loss than promised', 'The factory pays a fine, or you reject it'],
          ],
          why: 'A heavy test takes long and is expensive, so you do not do it for all thousand. You find mistakes in a single one with the short test. FAT stands for Factory Acceptance Test: you see problems before the transformer is with you.',
        },
      ],
      practice: [
        {
          q: 'Without transformers a grid operator cannot connect customers. One factory is 8% cheaper than the rest and can supply everything. The wait is over a year. What is the best choice?',
          kind: 'best',
          options: ['Buying from several factories, even if that is slightly dearer', 'Taking the cheapest, with a high fine for late delivery', 'Taking the cheapest, because 8% saves millions in total', 'Asking for new bids, until the prices are closer together'],
          answer: 'Buying from several factories, even if that is slightly dearer',
          close: 'Taking the cheapest, with a high fine for late delivery',
          why: 'If that one factory drops out, you wait another year and hundreds of customers are stuck. A fine brings money, but no transformers. The cheapest with a fine is right for things that someone else can deliver within a few weeks.',
        },
      ],
      situation: {
        scene: 'You’re in a steering group at a regional grid operator. Connection projects stall because transformers arrive late. A manager proposes moving all orders to the one supplier that currently quotes the shortest delivery time.',
        ask: 'What do you say?',
        model: 'Today’s shortest quote may not hold once all our volume moves there, and a single supplier puts every project at risk if that factory has a problem. Can we compare confirmed and actual delivery dates per supplier, our pipeline against our weekly need, and whether we order early enough? Extra call-offs from the best performers within our framework agreements, and a pooled buffer, may help more than putting everything in one basket.',
        rubric: [
          'Points out the risk of a single supplier',
          'Asks for delivery performance and pipeline against need',
          'Proposes earlier ordering, call-offs and a buffer',
        ],
      },
      sayIt: 'Explain to a project manager in 60 seconds why a transformer can take a year to arrive and what the grid operator does about it.',
      terms: [
        { term: 'Technical specification', def: 'The buyer’s document with ratings, losses, tests and other requirements every offer must meet.' },
        { term: 'Utilities Directive', def: 'EU Directive 2014/25/EU for purchasing by utilities such as grid operators; above a threshold a European tender is required.' },
        { term: 'Factory acceptance test', def: 'FAT: the buyer witnesses tests at the factory before delivery.' },
        { term: 'Multi-sourcing', def: 'Buying the same product from several suppliers to spread delivery risk.' },
        { term: 'Delivery time', def: 'The time from placing an order to having the parts; longer lead times need more stock.' },
      ],
    },
    {
      id: 'eng.transformers.wave',
      gist: 'The replacement wave and the expansion arrive together; spread work by risk rather than age alone, and bundle where one job solves both.',
      title: 'The replacement wave and the build-out',
      pre: [
        {
          q: 'Many secondary substations (transformer kiosks) in the Netherlands were built in the sixties and seventies. Why does that make planning so hard now?',
          options: ['Their permits expire in the same years', 'They need replacing in the same years', 'There is no oil in their transformers', 'They were built for a different voltage'],
          answer: 'They need replacing in the same years',
          why: 'Replacing one old kiosk is no problem, thousands at once is. And that comes on top of the work for heat pumps, charge points and new neighbourhoods, with the same technicians. That is why a grid operator would rather start too early than too late.',
        },
      ],
      parts: [
        {
          id: 'waves',
          model: { id: 'eng.transformers.wave.waves', after: 0 },
          title: 'Two waves at once',
          teach: [
            'Dutch grid operators face two waves at once. The replacement wave: much of the grid was built in the 1960s and 1970s, so the age profile, how many assets were installed in each year, has a big hump that is now 50 to 60 years old. And the build-out: the grid operators’ shared infrastructure outlook of 2023 (II3050) estimated that about 50,000 new transformer stations and 100,000 km of cable are needed by 2050, depending on the scenario.\n\nBoth draw on the same people, transformers and street space.',
          ],
          why: [
            'What was built in the same years ages in the same years, so the age profile has a hump and many substations reach their end together. On top comes the expansion, and both need the same crews and transformers.',
          ],
          simpler: [
            'Picture a town where all the street lamps were put up in the same years: they also fail in the same years. Suddenly there is a lot of work for the fitters, while new districts with lamps are added too. Network operators face those waves together.',
          ],
          ask: ['r0'],
        },
        {
          id: 'bundling',
          title: 'Bundling and reuse',
          teach: [
            'Replacing by age alone would mean thousands of units in the same few years. Health index and loading data spread the work by risk. The biggest lever is bundling: where a street needs reinforcement anyway, replace the oldest station with a bigger standard one, so one job solves both.\n\nIt works the other way too: a transformer removed for upsizing that is still healthy can be reused elsewhere, which can save up to a year of delivery time.',
          ],
          why: [
            'Digging and cutting the power once is cheaper than doing it twice. Where a street is reinforced anyway, a larger station instead of the old costs little extra, and the old station need not be replaced separately.',
          ],
          simpler: [
            'Picture a street that has to be opened up anyway for new sewers: then you lay new cables at the same time, instead of breaking the street open again later. Bundling uses work that happens anyway.',
          ],
          example: {
            kind: 'faded',
            text: 'An operator has 40,000 secondary substations. It plans to replace about 600 a year on condition, and must build about 1,800 new or upsized stations a year for reinforcement and new connections. One crew builds or replaces about three stations a week, over 46 working weeks. Together that is about 2,400 jobs a year; one crew does about 138, so the plan needs roughly 18 crews. A study shows that 30% of the stations due for replacement sit in streets that also need reinforcement within five years.',
            ask: 'What does bundling bring, and what is the harder question behind this plan?',
            reveal: 'Bundling: 30% of the 600 replacements, about 180, can be done as part of reinforcement jobs. That removes about 180 jobs, a little over one crew, and gives those streets a bigger station once instead of twice. The harder question is whether 18 crews exist at all, so standard designs and training count as much as the budget.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'capacity',
          title: 'Capacity is the real limit',
          teach: [
            'Capacity is the real limit: crews, engineers, permits and switching slots, not only money. The regulator ACM has warned that operators will not manage to carry out all planned investments on time.\n\nOperators answer with standard stations and connections, framework agreements, prefab and modular builds, training their own technicians, and digital planning. Social prioritisation is a separate set of rules on which connection requests go first.',
          ],
          why: [
            'Money does not buy fitters, engineers or permits. They come from a limited pool of people and from procedures that take time, so the pace is fixed by what that pool can do. Standards, prefab and training raise that capacity.',
          ],
          simpler: [
            'Picture a ferry: how many passengers can cross depends on the number of ships and the quay, not on how much money you have. More money only helps when more ships and quays come too.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'materials',
          title: 'Ester and refurbishment',
          teach: [
            'Material choices change too. Natural ester, a transformer liquid made from vegetable oils, is biodegradable and has a fire point above 300 °C, so it is safer near buildings, and paper in ester ages more slowly. It costs more and behaves differently in the cold.\n\nRefurbishment of a large substation transformer, drying, new gaskets and oil treatment, can add a decade or more where the paper is still good (check its DP); for sealed distribution units it rarely pays.',
          ],
          why: [
            'Natural ester absorbs moisture from the paper without losing its insulating power, so the paper ages more slowly. The fire point is high, so the oil does not ignite easily, and vegetable oil breaks down in soil.',
          ],
          simpler: [
            'Picture the difference between frying oil that starts smoking at low temperature and frying oil that can get much hotter without burning. Natural ester resembles the oil that gets much hotter: safer next to a building and milder on the soil if anything leaks. It is dearer and thicker in the cold, though.',
          ],
          ask: ['r3'],
        },
        {
          id: 'speed',
          title: 'Speed against quality',
          teach: [
            'Experts argue about speed versus quality: building fast with less experienced crews may create the joint and station failures of 2040. Another debate: build ahead of demand, or wait for firm requests and risk new congestion.\n\nA sharp question: “What share of next year’s replacements is bundled with reinforcement, and what does that number say about our planning?”',
          ],
          why: [
            'Building fast needs more crews and so less experienced people, and faults in a joint or station only show years later. Waiting for firm requests means building too late for new demand. Each choice trades one risk for another.',
          ],
          simpler: [
            'Picture a hedge that you trim in a hurry: it goes quickly, but you only see the crooked parts when the hedge has grown. If you wait with trimming until there are complaints, you are too late. That is the trade-off between haste and care.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Don’t replace that 1972 station like for like. The street needs reinforcing in three years; put the 630 in now.”',
      recall: [
        {
          q: 'A grid operator has thousands of secondary substations (transformer kiosks). By far the most date from the sixties and seventies. A manager wants to replace the same number each year. Why is that probably not enough?',
          options: ['The law requires that a kiosk is replaced after 50 years', 'Kiosks from that time are stronger and last longer than others', 'There will be years in which many are worn out at once', 'New kiosks wear faster, so there are more and more of them'],
          answer: 'There will be years in which many are worn out at once',
          hint: 'Look at how many assets were installed in each year.',
          why: 'The same number each year works if the same number was built each year too. But back then very many were put up in a short time. Those will also be used up in a short time. So you have to speed up now, before the rush begins.',
        },
        {
          q: 'A grid operator wants to replace its old grid and expand it too. The money is there. What usually holds it back most in practice?',
          options: ['It has no fixed designs to work with', 'Its transformers wear too slowly', 'The regulator does not approve its plans', 'It has too few people and permits'],
          answer: 'It has too few people and permits',
          why: 'Money does not buy you an experienced technician, and a permit takes time. Also, a cable can be switched off just at times when customers can spare it. So whatever saves people time helps, such as fixed designs and doing jobs together.',
        },
        {
          q: 'A grid operator replaces old secondary substations (transformer kiosks). For each job the street is opened and the power goes off. Which approach makes that happen least often?',
          hint: 'When is a street open anyway?',
          options: ['Ordering transformers ten at a time', 'Doing it when a thicker cable is coming anyway', 'Replacing kiosks of the same age in one year', 'Spreading the customers over the kiosks nearby'],
          answer: 'Doing it when a thicker cable is coming anyway',
          why: 'Digging once, one outage, one permit. The neighbourhood is bothered once and the crew need not come back. The jargon for this is bundling. Kiosks of the same age are spread all over town, so that saves no street.',
        },
        {
          q: 'A transformer is going into the basement of a block of flats. The grid operator fills it with vegetable oil, not with ordinary mineral oil. Why?',
          hint: 'Look at where this transformer stands. Which risks weigh more there than in a field far from buildings?',
          options: ['It catches fire less easily, and breaks down if it leaks', 'It costs less than mineral oil, and is quicker to get', 'It stays thinner in the cold, and then flows better', 'It dampens the noise of the transformer for the residents'],
          answer: 'It catches fire less easily, and breaks down if it leaks',
          why: 'People live above a basement, so fire counts most. Vegetable oil has a fire point above 300 °C. And if there is a leak after all, the damage to the ground is smaller. It is dearer, though, and behaves differently in the cold. The jargon is natural ester.',
        },
        {
          q: 'A grid operator has to build many secondary substations (transformer kiosks) in a short time, with too few people. What does each measure help with most?',
          kind: 'match',
          pairs: [
            ['Choosing one fixed type of kiosk', 'Less drawing work per job'],
            ['Signing a contract for years', 'The factory knows how many to make'],
            ['Having kiosks made ready to place', 'Less work in the street'],
            ['Training technicians yourself', 'More crews at work'],
          ],
          why: 'None of the four is enough: if you remove one bottleneck, you wait for the next. Fast drawing does not help if the factory does not deliver, and delivery does not help if there is no crew.',
        },
        {
          q: 'A grid operator can build many stations fast now, or wait until customers sign a contract. The board wants to hear the risks of both. What do you tell them? Select all that apply.',
          kind: 'all',
          options: ['Rushed work by new crews can give faults later', 'Doing jobs together makes permits unnecessary', 'If you build many at once now, replacement later is spread by itself', 'If you wait too long, the grid is full and you refuse customers', 'With fixed designs a new crew can work alone right away'],
          answers: ['Rushed work by new crews can give faults later', 'If you wait too long, the grid is full and you refuse customers'],
          why: 'A cable joint made in a hurry by an inexperienced crew can fail after a few years, with a fixed design too. Waiting is not safe either: building takes years, so whoever starts too late has to refuse customers. What you build at once grows old at once. And doing jobs together saves digging, not permission.',
        },
      ],
      practice: [
        {
          q: 'A transformer of ten years old has become too small for its street. Nothing is wrong with it. The warehouse already has enough spares of this size. What is the best thing to do with it?',
          kind: 'best',
          options: ['Keep it as a spare, in case another one fails', 'Throw it away, because it is already ten years old', 'Sell it back to the factory as a new transformer', 'Have it inspected, and place it where it is big enough'],
          answer: 'Have it inspected, and place it where it is big enough',
          close: 'Keep it as a spare, in case another one fails',
          why: 'It can last for decades more, and a new one takes up to a year to arrive. So in a quiet street it is useful at once. Keeping it is right if there are too few spares, but here it would just gather dust.',
        },
      ],
      situation: {
        scene: 'You’re in the planning department of a regional grid operator. The replacement plan lists 3,000 stations for the next five years, chosen by age. The reinforcement plan, made by another team, lists 6,000 stations. Nobody has compared the two lists.',
        ask: 'What do you propose?',
        model: 'Let’s overlay the two lists: where a station is on both, one job with a bigger standard unit replaces two. Then rank the remaining replacements on condition and loading, not age alone, and check the total against the crews and the transformer pipeline we actually have. Can one planner own both lists from now on?',
        rubric: [
          'Proposes overlaying the replacement and reinforcement lists',
          'Ranks remaining replacements on condition and loading',
          'Checks the plan against crews and supply, with one owner',
        ],
      },
      sayIt: 'Explain to a new board member in 60 seconds why Dutch grid operators have to replace and expand at the same time, and what makes it feasible.',
      terms: [
        { term: 'Replacement wave', def: 'Many assets reaching end of life in the same years because they were built in the same period.' },
        { term: 'Age profile', def: 'How many assets were installed in each year; its humps show future replacement peaks.' },
        { term: 'Bundling', def: 'Combining several jobs in one street or outage, so you dig and switch once.' },
        { term: 'Natural ester', def: 'Biodegradable transformer liquid made from vegetable oils, with a fire point above 300 °C.' },
        { term: 'Refurbishment', def: 'Overhauling a transformer, such as drying, new gaskets and oil treatment, to extend its life.' },
      ],
    },
  ],
};
