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
          q: 'A transformer steps 10 kV down to 400 V and runs at full load. How do the currents on its two sides compare?',
          options: ['The 400 V side carries about 25 times the current of the 10 kV side', 'Both sides carry the same current, the voltage differs', 'The 10 kV side carries about 25 times the current of the 400 V side', 'The 400 V side carries about 625 times the current, because the ratio is squared'],
          answer: 'The 400 V side carries about 25 times the current of the 10 kV side',
          hint: 'Power is voltage times current, and hardly any of it disappears between the two sides. Start from that.',
          why: 'Power stays almost the same, so a voltage 25 times lower means a current about 25 times higher: roughly 577 A at 400 V for a 400 kVA unit, against about 23 A at 10 kV.',
        },
        {
          q: 'To get a lower voltage from a large battery bank, a technician connects it straight to the high-voltage winding of a spare transformer. What does the other winding give, a while after switching on?',
          options: ['No voltage: the windings are not wired together, so nothing can get across', 'No voltage: a steady current gives a field that sits still and induces nothing', 'A lower voltage: the turns ratio works just as well on a steady current', 'A lower voltage: the field stays in the core and so keeps feeding the second winding'],
          answer: 'No voltage: a steady current gives a field that sits still and induces nothing',
          hint: 'Think about what has to happen in the core before the second winding gets a voltage.',
          why: 'A winding gets a voltage from a magnetic field that changes. A battery’s current settles to a fixed value, so the other winding gives nothing. Do not try this: the direct current can rise high and heat the winding, and disconnecting it can cause a dangerous voltage spike.',
        },
        {
          q: 'The nameplate of a transformer says its cooling is ONAN. What does that mean?',
          hint: 'Read it as two pairs of letters: the first pair is about what is inside the tank, the second about what is outside.',
          options: ['Oil pumped round, air blown over the fins by fans', 'Oil natural, air natural: no pumps or fans', 'No oil: a dry-type unit cooled by air', 'The code for a tap changer that works under load'],
          answer: 'Oil natural, air natural: no pumps or fans',
          why: 'Warm oil rises and cools in the fins by itself; no pumps, no fans.',
        },
        {
          q: 'A transformer runs at half its rated load. How do its load losses compare with full load?',
          options: ['Unchanged, like the no-load losses', 'Half, in step with the load', 'A quarter of the full-load value', 'Twice as high, from extra heat'],
          answer: 'A quarter of the full-load value',
          why: 'Load losses scale with load squared: 0.5² = 0.25. The no-load losses stay the same.',
        },
        {
          q: 'You are reading the data of a transformer in a distribution substation. Which explanation goes with which term?',
          kind: 'match',
          pairs: [
            ['Dyn5', 'MV side in delta, LV side in star with a neutral'],
            ['No-load losses', 'Lost in the core as long as the transformer is energised'],
            ['Load losses', 'Lost in the windings, growing with the load squared'],
            ['Tap changer', 'Steps the turns ratio, usually 2.5% at a time'],
          ],
          why: 'Dyn5 says how the coils are connected. The no-load losses run all year, the load losses follow the load squared, and the tap changer corrects the voltage in small steps.',
        },
        {
          q: 'Which statements about a 10 kV/400 V distribution transformer are true? Tick all that apply.',
          kind: 'all',
          options: ['The 400 V side carries much more current than the 10 kV side', 'It delivers almost the same power as it takes in', 'Its core stops losing energy as soon as nobody uses power', 'Its core is made of solid copper rather than iron', 'It hums at 100 Hz, twice the grid frequency'],
          answers: ['The 400 V side carries much more current than the 10 kV side', 'It delivers almost the same power as it takes in', 'It hums at 100 Hz, twice the grid frequency'],
          why: 'Power stays almost the same, so the lower voltage carries the larger current, and the hum sits at twice the grid frequency. The core is made of iron and keeps losing energy as long as the transformer is energised, so the core losses do not stop at night either.',
        },
      ],
      practice: [
        {
          q: 'Customers at the end of a long LV cable report low voltage on winter evenings. The station’s off-load tap is in the middle position. What is the best first step?',
          options: ['Measure the far-end winter voltage, then plan one tap step up with notice', 'Move the tap one step now: it is a two-minute job and customers will not notice', 'Replace the transformer by the next larger size, so the voltage rises', 'Ask the customers to use less power on winter evenings'],
          answer: 'Measure the far-end winter voltage, then plan one tap step up with notice',
          why: 'An off-load tap can only be moved with the transformer switched off, so every customer on the station gets a short planned outage. Measure first, so the step up does not cause a summer problem, and plan the work with notice.',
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
          q: 'A new neighbourhood of 180 homes needs about 3 kVA per home at the evening peak, after allowing for the fact that homes do not all peak at once. Which standard transformer fits best?',
          options: ['250 kVA', '630 kVA', '1,000 kVA', '400 kVA'],
          answer: '630 kVA',
          why: '180 × 3 = 540 kVA. A 400 kVA unit would run at 135%; 630 kVA runs at about 86% and leaves some room. 1,000 kVA is more than needed.',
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
          q: 'A station gets a 1,000 kVA transformer instead of a 400 kVA one, both at 400 V. What changes for the LV rack?',
          options: ['Its LV current is about two and a half times higher, so cables and fuses must carry more', 'Nothing, because the rack is chosen on the MV side of the station', 'The LV voltage is two and a half times higher, as the power is larger', 'The rack carries less current, since the power is shared by more street cables'],
          answer: 'Its LV current is about two and a half times higher, so cables and fuses must carry more',
          hint: 'The voltage stays 400 V. Ask what else has to change for more power to get through.',
          why: 'At the same voltage the current follows the power: 1,000 kVA gives about 1,440 A on the LV side, more than twice that of a 400 kVA unit (about 577 A).',
        },
        {
          q: 'The 400 kVA transformer of a station is replaced by a 630 kVA unit, both at 4% short-circuit impedance. What happens to the fault current at its LV terminals?',
          options: ['It stays the same, because uk has not changed', 'It falls, since a larger unit has more impedance', 'It rises on the MV side; the LV rack is unaffected', 'It rises, roughly in proportion to the rating'],
          answer: 'It rises, roughly in proportion to the rating',
          why: 'The fault current is about the rated current divided by uk. At the same 4%, the 630 kVA unit has the higher rated current: about 23 kA at its terminals, and the LV rack must interrupt it.',
        },
        {
          q: 'A transformer is marked Dyn5, the code for how its windings are connected. What does the letter “n” in it tell you?',
          options: ['The MV winding is earthed through a resistor', 'There is a neutral on the low-voltage side', 'The unit has no tap changer on its windings', 'The transformer is filled with natural ester'],
          answer: 'There is a neutral on the low-voltage side',
          why: 'D: MV in delta; y: LV in star; n: the star point is brought out as a neutral, so homes get 230 V; 5: phase shift of 150°.',
        },
        {
          q: 'Why do planners size a station on a peak per home after simultaneity, rather than on the sum of all main fuses?',
          options: ['Because a home does not use more than 1 kVA', 'Because the main fuses are oversized by law', 'Because the transformer can run at 200% for days', 'Because homes do not all peak at the same moment'],
          answer: 'Because homes do not all peak at the same moment',
          why: 'The station sees the combined peak, which is far below the sum of what each home could draw.',
        },
        {
          q: 'Match each part of a secondary substation to its job.',
          kind: 'match',
          pairs: [
            ['Ring main unit', 'Switches the MV ring and feeds the transformer'],
            ['Transformer', 'Steps 10 kV down to 400 V'],
            ['LV rack', 'Holds a fuse for each outgoing street cable'],
            ['Louvres', 'Let air through to cool the kiosk'],
          ],
          why: 'A secondary substation is three parts in a kiosk: MV switchgear, transformer and LV rack. The louvres keep the kiosk from overheating, which is why blocked ones are a typical failure.',
        },
        {
          q: 'Which of these point to a station in trouble? Tick all that apply.',
          kind: 'all',
          options: ['A steady 100 Hz hum from the transformer, day and night', 'Blocked louvres, so the kiosk overheats in summer', 'LV fuses that blow on cold evenings, as the station is too small', 'A grey kiosk with louvres, standing on the street corner'],
          answers: ['Blocked louvres, so the kiosk overheats in summer', 'LV fuses that blow on cold evenings, as the station is too small'],
          why: 'Blocked louvres and a station that is too small are typical failures. The 100 Hz hum and the grey kiosk with louvres are just what a working station looks and sounds like.',
        },
      ],
      practice: [
        {
          q: 'Put the steps of sizing a new station in order.',
          kind: 'order',
          items: [
            'Estimate the peak per home after simultaneity',
            'Multiply by the number of homes',
            'Compare the result with the standard sizes of 400 and 630 kVA',
            'Pick the size that leaves room, then check the fault current at the LV rack',
          ],
          why: 'You size on the combined evening peak, not on the sum of the main fuses. Then you pick a standard unit with some spare room and check that the LV rack can handle the fault current of that size.',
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
          q: 'A 630 kVA transformer runs at about 25% of its rating most of the year. Which losses dominate its yearly energy loss?',
          options: ['The losses in the tap changer', 'The no-load losses in the core', 'The losses in the cooling fans', 'The load losses in the winding'],
          answer: 'The no-load losses in the core',
          why: 'At 25% load the load losses are 0.25² = 6% of their full-load value: about 0.3 kW for a Tier 2 unit, against 0.54 kW of no-load losses all year.',
        },
      ],
      parts: [
        {
          id: 'balance',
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
          q: 'A Tier 2 400 kVA transformer has no-load losses of 0.387 kW. Which statement about its yearly core loss is right?',
          options: ['It is zero in a station that carries no load for weeks', 'It is a few hundred kWh, because the core loses mostly at the evening peak', 'Several thousand kWh, because the core loses energy all year', 'It roughly halves in summer, when the load is lower'],
          answer: 'Several thousand kWh, because the core loses energy all year',
          hint: 'Count the hours in a year, and ask during how many of them this loss runs.',
          why: 'No-load losses run 8,760 hours a year, whatever the load: 0.387 kW gives about 3,390 kWh a year.',
        },
        {
          q: 'The load current of a transformer doubles. What happens to its losses?',
          options: ['No-load losses stay the same, load losses quadruple', 'No-load losses and load losses both double', 'No-load losses double while load losses stay the same', 'Both stay the same, the winding just gets a bit warmer'],
          answer: 'No-load losses stay the same, load losses quadruple',
          why: 'No-load losses run all year whatever the load; load losses grow with the load squared, so at double the current they are four times as large.',
        },
        {
          q: 'A buyer compares two transformers. He also turns the energy they lose into money, and his formula uses an A value for that. What does it stand for?',
          hint: 'The buyer wants one amount to compare two offers. Besides the purchase price, what will each transformer cost him?',
          options: ['The price of one kW of transformer capacity', 'The lifetime value, today, of one kW of no-load loss', 'The yearly maintenance cost of one kW of transformer capacity', 'The penalty a supplier pays per kW above the Ecodesign limit'],
          answer: 'The lifetime value, today, of one kW of no-load loss',
          why: 'A prices a kilowatt lost all year for the whole life, brought back to today; B does the same for load losses, at the average load.',
        },
        {
          q: 'Since July 2021, which limit applies to the losses of a new 630 kVA distribution transformer sold in the EU?',
          options: ['The operator’s own A and B values', 'Tier 1 of the Ecodesign Regulation', 'No limit, but a mandatory efficiency label', 'Tier 2 of the Ecodesign Regulation'],
          answer: 'Tier 2 of the Ecodesign Regulation',
          why: 'Tier 2 of Regulation 548/2014 (amended by 2019/1783) applies from 1 July 2021: for 630 kVA at most 540 W no-load and 4,600 W load losses.',
        },
        {
          q: 'Two suppliers each offer a transformer. You want the one that is cheapest over its whole life. Put the steps in order.',
          kind: 'order',
          items: [
            'Check whether both meet the European loss limits (Tier 2)',
            'For those that do, turn the losses into money, using A and B',
            'Add that amount to the purchase price to get the total cost',
            'Award to the offer with the lowest total cost',
          ],
          why: 'Tier 2 is the floor. Then you price the losses with A and B, add them to the purchase price, and the lowest total cost wins.',
        },
        {
          q: 'A colleague compares offers for transformers. He adds the losses to the price: with A those in the core (no-load), with B those from the load. Which things are then mistakes? Select all that apply.',
          kind: 'all',
          options: ['Awarding on the purchase price, without looking at the losses', 'Pricing the no-load loss over the 8,760 hours of a year', 'Using an A value nobody has updated since energy was cheap', 'Checking whether the winner also wins at a higher or lower energy price', 'Setting B as high as A, so load losses count too much'],
          answers: ['Awarding on the purchase price, without looking at the losses', 'Using an A value nobody has updated since energy was cheap', 'Setting B as high as A, so load losses count too much'],
          why: 'A price-only award, an old A value and a B as high as A are the typical mistakes. Pricing the no-load loss over the whole year is correct, and testing the ranking at a second energy price is good practice.',
        },
      ],
      practice: [
        {
          q: 'A buyer compares transformers and puts a price on every kilowatt lost day and night, the A value. Energy is cheap for a while this year, so he wants to lower A. What is the best answer?',
          options: ['Drop A and award on purchase price, because the energy price moves anyway', 'Lower A, because the losses cost less now and a lower A cuts the total cost', 'Take the expected lifetime price, and test the choice at a high and a low price', 'Give loss under load the same price as A, so the swing averages out'],
          answer: 'Take the expected lifetime price, and test the choice at a high and a low price',
          why: 'A is today’s value of a kilowatt lost for forty years, so one cheap year says little about it. Whoever moves A with this year’s price buys transformers that lose too much for decades. Test the ranking at a high and a low price.',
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
          q: 'On a sunny afternoon, 40 homes with solar panels on one LV cable feed back into the grid. What happens to the voltage at the far end of that cable?',
          options: ['It drops, as on a winter evening', 'It stays at 230 V, held by the transformer', 'It rises, because current flows outwards', 'It swings between phases at 100 Hz'],
          answer: 'It rises, because current flows outwards',
          why: 'Current flowing from the homes back to the station raises the voltage along the cable by current × resistance; the far end gets the highest voltage.',
        },
      ],
      parts: [
        {
          id: 'band',
          title: 'The band and the voltage rise',
          teach: [
            'Customers must get a voltage within the voltage band: 230 V ±10%, so 207 to 253 V (EN 50160). Along an LV cable the voltage changes by current times resistance. On a winter evening, current flows to the homes and the voltage drops towards the end. On a sunny afternoon, inverters push current back and the voltage goes up: voltage rise.\n\nSo distribution transformers are set to send out a bit more than 230 V, often about 240 V at no load.',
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
          q: 'Which two things set how much the voltage changes over a stretch of LV cable?',
          options: ['The number of homes and the type of inverter', 'The transformer rating and the number of taps', 'The age of the cable and the type of insulation', 'The current and the resistance of the stretch'],
          answer: 'The current and the resistance of the stretch',
          hint: 'Picture water in a long, narrow hose: what makes the pressure at the end drop?',
          why: 'The voltage change along a conductor is current times resistance: more current, or a longer and thinner cable, gives a bigger drop or rise.',
        },
        {
          q: 'To stop the summer voltage rise, the off-load tap changer of a station is set one step lower. What is the risk?',
          options: ['On sunny afternoons the voltage rises even higher', 'On winter evenings the cable end may fall below 207 V', 'The no-load losses of the transformer go up by one step', 'The phase shift of the vector group changes by 30°'],
          answer: 'On winter evenings the cable end may fall below 207 V',
          why: 'The tap setting stays fixed all year: lower it for the summer and the winter evening, with its large drop along the cable, can fall below 207 V.',
        },
        {
          q: 'Inverters of solar panels can absorb reactive power: current that swings back and forth without delivering energy. On medium voltage that lowers the voltage well, on a cable in the street hardly at all. Why?',
          options: ['Reactive power cannot flow through a cable as thin as the one in the street', 'A cable in the street has mainly resistance, and reactive power does little with that', 'Inverters cannot absorb reactive power at the low voltage in the street', 'The System Code forbids inverters to absorb reactive power at low voltage'],
          answer: 'A cable in the street has mainly resistance, and reactive power does little with that',
          why: 'Reactive power changes the voltage through reactance: the opposition from the cable’s magnetic field. A thin cable in the street has relatively little of that and a lot of resistance. So you do get extra current and losses, but little effect.',
        },
        {
          q: 'A regulated transformer in a neighbourhood station adjusts the voltage by itself, for all street cables at once. Which problem can it NOT solve on its own?',
          options: ['In summer the voltage in the whole neighbourhood is too high', 'In winter the voltage in the whole neighbourhood is too low', 'On one long cable the voltage is too high, on another too low', 'In the afternoon the voltage is too high, in the evening too low'],
          answer: 'On one long cable the voltage is too high, on another too low',
          why: 'It moves the voltage of all cables together, up or down. Lower it for one cable and it drops even further on the other. A large difference between cables needs a heavier cable or an extra station.',
        },
        {
          q: 'Customers at the end of a long street cable get the wrong voltage. You put four remedies side by side. What does each remedy do?',
          kind: 'match',
          pairs: [
            ['Heavier or extra LV cable', 'Lowers the resistance of the route'],
            ['New station closer to the homes', 'Halves the distance, so shorter cables'],
            ['Regulated transformer', 'Moves the voltage of the whole station automatically'],
            ['Q(U) inverter setting', 'Absorbs reactive power when the voltage rises'],
          ],
          why: 'Each remedy fixes a different part: cable work lowers the resistance, a new station shortens the distance, a regulated transformer moves the whole level, and Q(U) control lets the inverters help.',
        },
        {
          q: 'Which statements about voltage along an LV cable are true? Tick all that apply.',
          kind: 'all',
          options: ['In summer the far end has the lowest voltage of the street', 'The voltage drops towards the end of the cable on a winter evening', 'Feed-in from solar panels raises the voltage along the cable', 'The voltage band at the customer is 230 V ±20%', 'Transformers send out about 230 V at no load, with no margin'],
          answers: ['The voltage drops towards the end of the cable on a winter evening', 'Feed-in from solar panels raises the voltage along the cable'],
          why: 'On a winter evening current flows to the homes and the voltage drops; on a sunny afternoon feed-in raises it. The band is 230 V ±10%, and transformers send out about 240 V at no load to leave room for the drop.',
        },
        {
          q: 'Inverters trip on one street. Which measurement helps most before anyone changes a tap?',
          options: ['The far-end voltage over a whole year, per phase', 'The voltage at the station busbar on one sunny afternoon', 'The nameplate rating of the inverters', 'The yearly energy use of the street'],
          answer: 'The far-end voltage over a whole year, per phase',
          why: 'The tap setting holds all year, so you need the highest and lowest voltage at the far end over a whole year, and on which phase, before you move it.',
        },
      ],
      practice: [
        {
          q: 'On a long low-voltage cable full of solar panels the voltage gets too high. A colleague does not want to reinforce, but to have all inverters absorb reactive power as voltage rises (Q(U) control). What is the best reply?',
          kind: 'best',
          options: ['It damps part of the rise, but on LV cables reactive power helps little; check first', 'Do it now and see after one summer whether the voltage stayed in the band', 'Don’t: inverters are not allowed to absorb reactive power at low voltage', 'Set the station’s tap changer two steps lower instead'],
          answer: 'It damps part of the rise, but on LV cables reactive power helps little; check first',
          close: 'Do it now and see after one summer whether the voltage stayed in the band',
          why: 'LV cables are mostly resistance, so reactive power lowers the voltage there only a little and adds current and losses. On this long, full cable that may not be enough, so check the numbers first. Trying it at once fits when the voltage is only just above the band. Two tap steps lower pushes the winter evening below the band.',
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
          q: 'What mainly determines how fast a transformer ages?',
          options: ['The temperature of its paper insulation', 'Its calendar age, counted in years', 'The number of switching actions it has made', 'The number of years since its last maintenance'],
          answer: 'The temperature of its paper insulation',
          why: 'Heat breaks down the cellulose paper around the windings; hotter means faster ageing.',
        },
      ],
      parts: [
        {
          id: 'paper',
          title: 'Paper, heat and the hot spot',
          teach: [
            'Inside a transformer, the windings are wrapped in paper soaked in oil. That paper is the insulation, the layer that keeps the current in the copper. Heat slowly breaks it down, and it cannot be replaced without rebuilding the windings.\n\nThe hot-spot temperature, the temperature at the hottest point of the winding, sets the pace. Standard paper is designed for a hot spot of 98 °C. As a rule of thumb from IEC 60076-7, every 6 °C above that roughly doubles the ageing rate.',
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
          q: 'On a mild day the oil temperature dial of a heavily loaded station transformer reads well within its limit. A colleague says the paper must be ageing slowly. What is your reply?',
          options: ['Agree: the paper lies in the oil, so it has the same temperature as the dial shows', 'Agree: on a mild day the outside air keeps the winding as cool as the tank wall', 'Disagree: under load the winding is hotter than the oil, and the paper sits on it', 'Disagree: a high load wears the paper by vibration, even when the tank stays cool'],
          answer: 'Disagree: under load the winding is hotter than the oil, and the paper sits on it',
          hint: 'Think about where the paper is and what the dial measures.',
          why: 'The dial shows the oil. The winding under load is hotter than the oil around it, and its hottest point sets how fast the paper ages.',
        },
        {
          q: 'A sample of the oil in a transformer is tested for the gases dissolved in it. Which gas points to arcing?',
          options: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Acetylene'],
          answer: 'Acetylene',
          why: 'Acetylene only forms at very high temperatures, as in an arc. So the oil shows that there is arcing inside, without opening the transformer. The other three gases are also in air and do not point to arcing.',
        },
        {
          q: 'Why is a one-hour peak of 120% usually less harmful than weeks at 120%?',
          options: ['The oil cools faster during short peaks', 'A transformer heats up slowly, over hours', 'Peaks mostly happen at night, when it is cool', 'The tap changer absorbs the extra current'],
          answer: 'A transformer heats up slowly, over hours',
          why: 'Its thermal inertia means a short peak never reaches the full temperature. Compare it with sport: a ten-second sprint is fine, that pace for two full halves is not. A transformer, too, can take more for a short while than for hours.',
        },
        {
          q: 'Why are secondary substation transformers rarely oil-sampled?',
          options: ['Their oil does not age, so sampling is not needed', 'Sampling them is forbidden by the regulator', 'There are tens of thousands, mostly sealed', 'They are dry-type units that hold no oil'],
          answer: 'There are tens of thousands, mostly sealed',
          why: 'Sampling tens of thousands of small, sealed transformers costs more than it yields. The oil does age, so for those, operators watch age, load and failures. For a large primary substation transformer a sample does pay off.',
        },
        {
          q: 'Which of these make a secondary substation run hotter, for longer, than it was designed for? Tick all that apply.',
          kind: 'all',
          options: ['The slow warming of the oil and steel', 'Heat pumps on cold winter evenings', 'Solar panels feeding in on sunny summer afternoons', 'Electric cars charging in the evening', 'A larger transformer fitted in the station'],
          answers: ['Heat pumps on cold winter evenings', 'Solar panels feeding in on sunny summer afternoons', 'Electric cars charging in the evening'],
          why: 'Heat pumps, solar panels and electric cars change the load profile, so stations run hotter for longer on winter evenings and sunny summer afternoons. The slow warming of the oil helps rather than hurts, and a larger transformer would run cooler, not hotter.',
        },
        {
          q: 'An engineer explains how fast a transformer ages and uses four terms. Which explanation goes with which term?',
          kind: 'match',
          pairs: [
            ['Insulation paper', 'Cellulose around the windings that heat slowly breaks down'],
            ['Hot-spot temperature', 'The temperature at the hottest point of the winding'],
            ['Thermal inertia', 'Oil and steel heat up slowly, in hours'],
            ['Load profile', 'The load hour by hour over a day and a year'],
          ],
          why: 'The paper is the part that ages, and the hot spot sets the pace. Thermal inertia explains why a short peak does little harm, and the load profile is what engineers look at instead of the peak alone.',
        },
      ],
      practice: [
        {
          q: 'A grid operator wants to rank 30,000 sealed secondary substation transformers for replacement. Taking oil samples is not practical, but the load of each station has been measured. What is the best basis for the ranking?',
          kind: 'best',
          options: ['Age, hours above rating from measured load, and failures of the type', 'The age of the unit, since the oldest units fail first', 'A visual check of rust and leaks alone, once in a few years', 'The number of smart meters connected to the station'],
          answer: 'Age, hours above rating from measured load, and failures of the type',
          close: 'The age of the unit, since the oldest units fail first',
          why: 'The load has been measured here, so you can see how hard each transformer has really worked. A young one that often ran too hot can be worse off than an old one with an easy life. Ranking on age alone is a stopgap for when you have no measurements and no failure data.',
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
          q: 'A transformer runs at 120% of its rating for two hours on a cold evening and at 60% the rest of the day. What does the international loading guide from IEC say about that?',
          options: ['It can be fine if the hot spot stays within limits', 'No: 100% of the rating is a hard limit, even briefly', 'It is fine, as long as the oil is fresh', 'Units under ten years old may do that'],
          answer: 'It can be fine if the hot spot stays within limits',
          why: 'IEC 60076-7 allows loading above the rating as long as the hot spot, the top oil and the daily ageing stay within limits. A cold evening helps.',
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
          q: 'The hottest point in a transformer (the hot spot) is well above 98 °C for a few hours a day and well below it for the rest. How do you work out how much the paper ages that day?',
          options: ['Read the top-oil temperature at noon and use that for the whole day', 'Take the highest hot spot of the day and use its ageing rate for the whole day', 'Average the two temperatures and ignore how long the hot period lasted', 'Add up the ageing rate times hours per period and compare with 24 normal hours'],
          answer: 'Add up the ageing rate times hours per period and compare with 24 normal hours',
          hint: 'A hot hour and a cool hour do not wear the paper equally. How could you still get one figure for the whole day?',
          why: 'The guide sums rate × hours per period. A short hot period can be paid for by a long cool one, so the day total can end below or above 24 normal hours.',
        },
        {
          q: 'A transformer in a neighbourhood is loaded heavily for a few hours every day, which is normal. The loading guide then limits the hottest point in the winding. What else does it limit?',
          options: ['Nothing else: current and oil temperature are free', 'The age of the unit and the number of tap changes a year', 'The load current, up to 1.5 times rated, and the top-oil temperature', 'The ambient temperature and the humidity of the air in the kiosk'],
          answer: 'The load current, up to 1.5 times rated, and the top-oil temperature',
          hint: 'The guide sets limits on more than one value.',
          why: 'For normal cyclic loading of a distribution transformer the guide limits the current to 1.5 times rated and the top-oil temperature to 105 °C, next to the 120 °C hot spot. For emergency loading the limits are higher.',
        },
        {
          q: 'Why is a long solar peak on a hot summer afternoon often harder on a station than a short winter evening peak of the same size?',
          options: ['Solar current is DC, which heats the windings more', 'Warm air, and a peak long enough to heat the oil', 'The tap changer is in a different position in summer', 'Summer air has more moisture, which speeds up ageing'],
          answer: 'Warm air, and a peak long enough to heat the oil',
          why: 'Warm air cools worse, and a peak of several hours lets the oil reach its full temperature; a short winter peak in cold air does not.',
        },
        {
          q: 'A transformer is loaded so heavily that the hottest point of its winding (the hot spot) goes above 140 °C. Why is that dangerous, even if it is short?',
          options: ['The oil turns thick and stops flowing to the fins', 'The tap changer can jam in its current position', 'The core permanently loses more energy', 'Gas bubbles can form and cause a breakdown'],
          answer: 'Gas bubbles can form and cause a breakdown',
          why: 'The paper around the winding always holds a little moisture. At that heat it turns into gas, and the bubbles insulate badly: a breakdown can follow at once. That is different from ageing, which is slow.',
        },
        {
          q: 'The guide for loading transformers gives four limit values; the hot spot is the hottest point of the winding. What does each value mean?',
          kind: 'match',
          pairs: [
            ['98 °C hot spot', 'Design value at rated load, ageing rate 1'],
            ['120 °C hot spot', 'Limit for normal cyclic loading'],
            ['1.8 times rated current', 'Upper limit for emergency loading'],
            ['140 °C hot spot', 'Gas bubbles can form and cause a breakdown'],
          ],
          why: 'The 98 °C is the design point, 120 °C the normal limit for distribution transformers, 1.8 times rated current the emergency ceiling, and about 140 °C is where bubbles in paper and oil can cause a breakdown at once.',
        },
        {
          q: 'Which statements about transformer rating and loading are true? Tick all that apply.',
          kind: 'all',
          options: ['The nameplate rating is a continuous load at a reference ambient temperature', 'A cold winter evening is the easy case for loading above the rating', 'Any load above the rating ruins the transformer at once', 'The guide lets you exceed the rating while temperature and ageing are tracked', 'The rating already includes the extra heat of a long summer peak'],
          answers: ['The nameplate rating is a continuous load at a reference ambient temperature', 'A cold winter evening is the easy case for loading above the rating', 'The guide lets you exceed the rating while temperature and ageing are tracked'],
          why: 'The rating is a continuous load at a reference temperature, and real load is lower most of the time and the air is often colder. The guide allows going above it while you track temperature and ageing, so an overload is not a sudden failure.',
        },
        {
          q: 'A grid operator wants to calculate how hot a transformer gets inside and how fast it ages because of that. Which data does it need?',
          options: ['Load per quarter hour and air temperature, ideally the oil temperature too', 'The purchase price and the year of manufacture of the transformer', 'The number of customers on the station and their main fuses', 'The vector group and the short-circuit impedance on the nameplate'],
          answer: 'Load per quarter hour and air temperature, ideally the oil temperature too',
          why: 'The heat comes from the load, and the outside air decides how well it can escape. Per quarter hour, because a short peak hardly warms the oil and a long one does. Measuring the oil makes the calculation more accurate.',
        },
      ],
      practice: [
        {
          q: 'A 400 kVA transformer is loaded to 125% on cold evenings. A planner wants to replace it at once. What is the best first question?',
          kind: 'best',
          options: ['How old is the transformer, and when was it last inspected?', 'Which 630 kVA transformer can be delivered fastest, and at what price?', 'Can the tap changer go one step up, so the current drops?', 'How long does the peak last, and how hot does the winding get, over a year?'],
          answer: 'How long does the peak last, and how hot does the winding get, over a year?',
          close: 'How old is the transformer, and when was it last inspected?',
          why: 'It can easily stand a short peak on a cold evening. Whether this peak does harm depends on how long it lasts and how hot the hottest point gets. Age is the right second question: if the peak does harm, an old unit goes first. A tap step changes the voltage, not the load.',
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
          q: 'An oil sample from a 40 MVA substation transformer shows ethylene rising, little acetylene and a bit more carbon monoxide than last year. What is the most likely story?',
          options: ['Arcing in the tap changer’s own compartment', 'Partial discharge from moisture in the oil', 'A normal sample: gases mean nothing', 'Overheating, possibly with paper involved'],
          answer: 'Overheating, possibly with paper involved',
          why: 'Ethylene points to overheating, carbon monoxide to paper; little acetylene argues against arcing.',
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
          q: 'There are gases in the oil of a transformer. Of methane, ethylene and acetylene together, 85% is methane, 13% ethylene and 2% acetylene. The Duval triangle reads the fault type from this. Which type is this?',
          options: ['Partial discharge, zone PD', 'High-energy arcing, zone D2', 'Overheating below 300 °C, zone T1', 'Overheating above 700 °C, zone T3'],
          answer: 'Overheating below 300 °C, zone T1',
          why: 'Mostly methane with little ethylene and almost no acetylene is the zone of low-temperature overheating, T1; arcing would show a large share of acetylene.',
        },
        {
          q: 'Acetylene in a transformer’s oil rises from 2 to 8 ppm over two months. How do you judge that?',
          options: ['As a fast rise in acetylene, so act although the level is low', 'As normal, because 8 ppm is under the alarm level', 'As a sampling error, because levels cannot rise that fast', 'As ageing paper, because acetylene comes from cellulose'],
          answer: 'As a fast rise in acetylene, so act although the level is low',
          hint: 'A single value is a photo, two values make a film. What does this pair tell you about the fault?',
          why: 'The rate of change matters as much as the level: a fourfold rise in two months shows an active fault, and acetylene points to arcing.',
        },
        {
          lintOk: 'Water in oil is a real test on the same oil sample, so it tempts; furans come from the paper.',
          q: 'For a 35-year-old transformer the owner wants to estimate the remaining life from an oil analysis. What does the furan result tell them?',
          options: ['How far the paper has broken down', 'Whether the tap changer is arcing right now', 'How much water the oil can still absorb', 'The fire point of the oil in the tank'],
          answer: 'How far the paper has broken down',
          why: 'Furans form only when cellulose breaks down, so they are a window on the paper and its DP.',
        },
        {
          q: 'A grid operator has the oil of a transformer tested every year for gases that can point to a fault. Why does a rise between two samples often say more than one high value?',
          options: ['Labs often mix up samples of different units', 'Gas levels fall by themselves after sampling', 'A fast rise shows a fault that is active now', 'The standard IEC 60599 forbids using a single sample'],
          answer: 'A fast rise shows a fault that is active now',
          why: 'One transformer naturally has more gas in its oil than another, sometimes from an old fault that has stopped. So one high value can be harmless. If gas is added fast, something is happening now.',
        },
        {
          q: 'Match each gas in the oil to what it points to.',
          kind: 'match',
          pairs: [
            ['Hydrogen', 'Partial discharge, tiny sparks in the insulation'],
            ['Methane and ethane', 'Overheating at a low temperature'],
            ['Ethylene', 'Overheating at a higher temperature'],
            ['Carbon monoxide and dioxide', 'Heated paper'],
          ],
          why: 'Each key gas points to one kind of fault, so the mix of gases tells you what is going on. Acetylene, for arcing, completes the set.',
        },
        {
          q: 'A gas in the oil of a transformer is rising. You find out what is going on and what to do. Put the steps in a sensible order.',
          kind: 'order',
          items: [
            'Compare the values with what is usual and with earlier samples',
            'Use the Duval triangle to find which fault type fits those raised gases',
            'Check whether something recent, such as a nearby short circuit, explains that fault type',
            'With all this, decide on more sampling, continuous monitoring or inspection',
          ],
          why: 'One value says little: you read levels and trend first, then the type of fault, then the history that might explain it, and only then decide what to do.',
        },
      ],
      practice: [
        {
          q: 'A 40-year-old transformer has clean gas values in its oil. But another test (furans) points to a DP of about 250 for the paper; new paper is above 1,000. What do you conclude?',
          options: ['Keep sampling once a year: without rising gases nothing is wrong yet', 'The paper is nearly worn out: plan replacement and limit heavy loading', 'Dry the oil, and the paper will recover by itself over the years', 'Rely on the Duval triangle, because furans say little about remaining life'],
          answer: 'The paper is nearly worn out: plan replacement and limit heavy loading',
          why: 'A DP around 250 is close to the end, around 200, where paper turns brittle. Gases speak about active faults, not about how far the paper has broken down. Drying the oil slows ageing, but does not make the chains in the paper long again.',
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
          q: 'A grid operator has 12,000 distribution transformers and records about 60 failures a year. What is the failure rate per transformer per year?',
          options: ['0.05%', '0.5%', '5%', '20%'],
          answer: '0.5%',
          why: '60 / 12,000 = 0.005, so 0.5% a year.',
        },
      ],
      parts: [
        {
          id: 'index',
          title: 'What a health index does',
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
          q: 'A health index says two units are equally likely to fail soon. One feeds a hospital, the other a few garages. What do you add to decide which goes first?',
          options: ['Nothing: equal scores mean equal priority for both', 'A heavier weight on age, so the older unit goes first', 'The type and the manufacturer of the two units involved', 'The consequence of a failure: who loses power and what it costs'],
          answer: 'The consequence of a failure: who loses power and what it costs',
          hint: 'Both scores are equal. Look at what differs between the two places.',
          why: 'The index ranks how likely units are to fail. The consequence, how many customers or which hospital, is a separate input; together they give risk, and that decides the order.',
        },
        {
          q: 'A grid operator gives each transformer a score from 0 to 100 for its condition. Nobody knows yet how often a transformer with score 80 really fails. How do you turn the score into a probability?',
          options: ['Rounding the score to whole numbers', 'Adding more inputs with smaller weights', 'Comparing the scores with real failures', 'Approval of the index by the regulator'],
          answer: 'Comparing the scores with real failures',
          why: 'You look at how many transformers with score 80 really failed in recent years. That share is the probability; this is called calibrating. Without that comparison you only know that 80 is worse than 60, not by how much.',
        },
        {
          q: 'An old transformer runs hot every evening. A younger one, in another station, is lightly loaded. A colleague suggests a swap. What does that mean?',
          hint: 'The two differ in age and in how hard they work. How could that difference be put to use?',
          options: ['Replacing both units with one larger unit', 'Selling the old unit back to its manufacturer', 'Switching both stations onto one shared ring', 'Exchanging their places, so the old one runs cooler'],
          answer: 'Exchanging their places, so the old one runs cooler',
          why: 'The old unit moves to the light load and ages slowly; the younger one takes the heavy load.',
        },
        {
          q: 'You read a plan for replacing transformers and come across four names. What is what?',
          kind: 'match',
          pairs: [
            ['Health index', 'Score that ranks which units are most likely to fail soon'],
            ['CNAIM', 'British method for health, failure probability and monetised risk'],
            ['NTA 8120', 'Dutch standard for asset management of grid operators'],
            ['Nestor', 'Outage registration the Dutch operators keep together'],
          ],
          why: 'The index ranks units, CNAIM is the common British way to compute it, NTA 8120 frames asset management in the Netherlands, and Nestor gives the fleet-wide failure numbers to calibrate against.',
        },
        {
          q: 'A grid operator gives each transformer a score for how likely it is to fail soon (health index). What can you do with it besides replacing or keeping? Select all that apply.',
          kind: 'all',
          options: ['Ordering a new unit for any transformer with a score above 5', 'Swapping a heavily loaded unit with a lightly loaded one', 'Dropping the load data from the index, because the index already has age', 'Replacing the oldest units first where a street needs reinforcement', 'Refurbishing a large substation transformer: dry the oil, renew gaskets'],
          answers: ['Swapping a heavily loaded unit with a lightly loaded one', 'Replacing the oldest units first where a street needs reinforcement', 'Refurbishing a large substation transformer: dry the oil, renew gaskets'],
          why: 'A swap, replacing the oldest units during reinforcement and refurbishing large units are all uses of the index beyond replace or keep. Ordering on a score without calibration, or dropping the load data, would weaken the index.',
        },
        {
          q: 'A grid operator gives each transformer a score for its condition: the health index. The score has two decimals, but much of the data behind it is missing or wrong. What is the danger?',
          options: ['False precision: the score looks more exact than the data are', 'The ranking puts the youngest transformers first', 'The index cannot be calibrated against real failures', 'The index is rejected by the Dutch asset management standard'],
          answer: 'False precision: the score looks more exact than the data are',
          why: 'Two decimals inspire trust, but for many transformers old load data are missing and failure causes were recorded inconsistently. Then you choose between 7.31 and 7.28 on noise. Rough classes are more honest here.',
        },
      ],
      practice: [
        {
          q: 'A grid operator wants to calibrate its health index, but sees only a few failures a year per transformer type. What is the best source to add?',
          kind: 'best',
          options: ['Adopt the British CNAIM method, along with its British weights', 'Give age more weight, so no failures are needed', 'Ask the manufacturer for a failure probability per type', 'The shared failure figures from Nestor, across the whole Dutch fleet'],
          answer: 'The shared failure figures from Nestor, across the whole Dutch fleet',
          close: 'Adopt the British CNAIM method, along with its British weights',
          why: 'There are too few failures of your own, and Nestor adds up those of all Dutch grid operators: the same kind of grid, enough cases. CNAIM is a sound method for setting up an index when you have none yet, but British weights do not replace your own calibration. Giving age more weight turns it into an age list.',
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
          q: 'In an MV cable network, which component usually causes the most internal failures (not counting digging damage)?',
          options: ['The cable itself in the middle of a length', 'The copper conductor inside the cable', 'The joints connecting cable lengths', 'The cable terminations in the stations'],
          answer: 'The joints connecting cable lengths',
          why: 'Joints are made by hand in the field; workmanship, moisture and ground movement make them the weak spot.',
        },
      ],
      parts: [
        {
          id: 'families',
          title: 'PILC and XLPE cables',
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
          q: 'A long cable route comes on drums of a few hundred metres. What does that mean for the work?',
          options: ['A transition joint wherever a new drum starts, and nothing else', 'One joint per drum, and none needed at the cable ends', 'No joints, because the cable is laid in one piece from the drum', 'One joint between each pair of lengths, a termination at each end'],
          answer: 'One joint between each pair of lengths, a termination at each end',
          hint: 'Count the places where one length ends and the next begins.',
          why: 'Joints sit only between lengths, so a route of N lengths has N − 1 joints, plus a termination at each end. The joints are where most failures start.',
        },
        {
          q: 'A 50-year-old MV cable is dug up and has oil-soaked paper insulation under a lead sheath. What is the lead sheath for?',
          options: ['It keeps moisture out of the oil-soaked paper', 'It protects the cable against excavators and rocks', 'It carries the load current next to the copper', 'It keeps the oil from freezing in cold ground'],
          answer: 'It keeps moisture out of the oil-soaked paper',
          hint: 'Think about where the cable lies for decades, and what the paper inside cannot stand.',
          why: 'Paper in oil insulates well only while it stays dry and sealed, so the lead sheath keeps moisture out. The steel armour is what protects against damage.',
        },
        {
          lintOk: 'Lightning is a well-known cause of faults; for cables in the ground digging wins by far.',
          q: 'What is the most common external cause of cable damage?',
          options: ['Lightning strikes on overhead parts', 'Frost heaving the ground in winter', 'Rodents gnawing through the sheath', 'Digging by excavators and drills'],
          answer: 'Digging by excavators and drills',
          why: 'Excavators hitting cables cause many faults, despite the mandatory request for cable maps before digging.',
        },
        {
          q: 'A transition joint is a connection in the ground between two pieces of cable. Why does it fail more often than an ordinary joint?',
          hint: 'Ask what would make this joint harder to make than an ordinary one. The word transition is your clue.',
          options: ['It carries more current than the other joints', 'It joins an old paper cable to a new plastic cable', 'It is found mostly in old low-voltage networks', 'It is made in a factory and not in the trench'],
          answer: 'It joins an old paper cable to a new plastic cable',
          why: 'Paper with oil and dry plastic each need their own materials and method, and both must meet in one joint. That takes extra skill, in a trench, by hand. A small mistake becomes a fault later.',
        },
        {
          q: 'Match each cable term to what it is.',
          kind: 'match',
          pairs: [
            ['PILC', 'Old MV cable: oil-soaked paper, lead sheath, steel armour'],
            ['XLPE', 'Newer cable with dry, tough plastic insulation'],
            ['Joint', 'Hand-made link between two cable lengths'],
            ['Termination', 'Connects the cable end to switchgear or a transformer'],
          ],
          why: 'PILC is the older paper-and-lead cable, XLPE the newer plastic one. A joint links two lengths in the trench, and a termination ends the cable at the equipment.',
        },
        {
          q: 'Which of these cause cable failures? Tick all that apply.',
          kind: 'all',
          options: ['Digging damage by excavators', 'A joint made in a wet trench under time pressure', 'A tent over the trench while the joint is made', 'Overloading, which heats the cable and speeds up ageing', 'Water treeing in early XLPE cable'],
          answers: ['Digging damage by excavators', 'A joint made in a wet trench under time pressure', 'Overloading, which heats the cable and speeds up ageing', 'Water treeing in early XLPE cable'],
          why: 'Digging damage, poorly made joints, overloading and water treeing all cause failures. A tent over the trench is good practice: it keeps the joint dry.',
        },
        {
          q: 'A joint failed a few years after it was made. Which question gets you furthest?',
          options: ['Who made it, under what conditions, and do we record that?', 'Which supplier delivered the joint kit, and when?', 'How many customers lost power when the joint failed?', 'How long did the cable lie in the ground before the joint failed?'],
          answer: 'Who made it, under what conditions, and do we record that?',
          why: 'Joints are made by hand, often in the rain, so the useful question is who made the joints that failed and under what conditions, and whether that is recorded.',
        },
      ],
      practice: [
        {
          q: 'A contractor wants to finish an MV joint in the rain because the crew is booked elsewhere tomorrow. What is the best response from the work planner?',
          options: ['Carry on, but test the joint extra long afterwards', 'Stop, and cover the trench and make it dry first, even if that costs a day', 'Carry on: a joint is watertight once the heat-shrink sleeves are on', 'Let another fitter finish it, so the crew can leave on time'],
          answer: 'Stop, and cover the trench and make it dry first, even if that costs a day',
          why: 'Moisture in a joint often causes a fault only years later, and a test afterwards usually does not catch it. A day’s delay is cheaper than a fault with a hole, two joints and hours of outage. The heat-shrink sleeves seal the moisture in.',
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
          q: 'An MV cable fails and 2,000 customers lose power. What usually gets most of them back first?',
          options: ['Switching so they are fed from the other side', 'Repairing the damaged section of cable straight away', 'Placing mobile generators in the affected streets', 'Locating the fault with a surge generator first, switching afterwards'],
          answer: 'Switching so they are fed from the other side',
          why: 'Switching takes minutes to an hour or two; repairing the cable takes much longer.',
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
          q: 'A reflectometer sends a pulse into a faulty cable and times the echo. Why is the distance to the fault not simply the speed times the echo time?',
          options: ['The pulse slows down in the joints, so the time overstates the distance', 'The pulse goes to the fault and back, so the distance is half of that', 'The echo comes from the far end of the cable, not from the fault', 'The pulse runs faster in the second half of the cable'],
          answer: 'The pulse goes to the fault and back, so the distance is half of that',
          hint: 'Think of the way the pulse has travelled when the echo arrives.',
          why: 'The echo time covers the way there and back, so you halve it: an echo after 10 microseconds at about 160 m per microsecond puts the fault some 800 m away.',
        },
        {
          q: 'What does a surge generator do in fault location?',
          hint: 'The reflectometer has given a distance. What is still needed to find the exact spot from above the ground?',
          options: ['It switches customers over to the other half of the ring', 'It measures the length of the cable from end to end', 'It makes the fault flash over, so you can hear it', 'It lowers the voltage on the cable until the fault disappears'],
          answer: 'It makes the fault flash over, so you can hear it',
          why: 'High-voltage pulses create a bang at the fault that can be pinpointed with a ground microphone.',
        },
        {
          q: 'In a ring of stations a cable has failed. The customers have power again, from the other side of the ring. The cable is not repaired yet. Why is this a risky time?',
          options: ['With a second fault there is no other side left', 'Customers get too high a voltage from the other side', 'The broken section heats up while it lies open', 'The broken section stays live until the crew arrives'],
          answer: 'With a second fault there is no other side left',
          why: 'A ring can be fed from two sides, and one side is gone now. If something else fails, customers have no power until the repair is done. That is why you do not want to wait too long with the repair.',
        },
        {
          q: 'What is mandatory before mechanical digging in the Netherlands?',
          options: ['A permit from TenneT, the national transmission operator', 'A phone call to the customer’s energy supplier', 'Switching off the cables in the area beforehand', 'A KLIC notification to get cable and pipe maps'],
          answer: 'A KLIC notification to get cable and pipe maps',
          why: 'You report to KLIC where you will dig and get maps of everything that lies in the ground there. That way you do not hit a cable or gas pipe. It does not require switching off, and a permit does not show where things lie.',
        },
        {
          q: 'Put the steps of an MV cable fault in order, from the trip to the repair.',
          kind: 'order',
          items: [
            'The breaker trips the feeder and the control room sees it',
            'Technicians read fault indicators and find the faulty section',
            'They open the switches around the section, then the healthy parts get power again',
            'A reflectometer and a surge generator find the exact spot',
            'The damaged piece is cut out, jointed and tested',
          ],
          why: 'First the feeder trips, then you find the section and restore the healthy parts from both sides, and only then you find the exact spot and repair it.',
        },
        {
          q: 'Match each device to its job in a cable fault.',
          kind: 'match',
          pairs: [
            ['Circuit breaker at the substation', 'Interrupts the short circuit and trips the feeder'],
            ['Fault indicator', 'Shows whether fault current passed it'],
            ['Reflectometer', 'Times an echo to estimate how far the fault is'],
            ['Ground microphone', 'Listens for the bang at the exact spot'],
          ],
          why: 'The breaker clears the fault, indicators narrow down the section, the reflectometer estimates the distance, and the microphone finds the exact spot after the surge generator makes the fault flash over.',
        },
        {
          q: 'A ring of medium-voltage cables supplies the stations in a neighbourhood. At one point the ring always stands open, the normally open point. What is the use of that?',
          hint: 'Picture the ring as a loop that is open in one place. When could it help to move that opening?',
          options: ['The fault indicators can be tested monthly', 'The ring can carry twice the current on a normal day', 'After a fault the healthy part is fed from the other side', 'Customers on the ring get a higher voltage'],
          answer: 'After a fault the healthy part is fed from the other side',
          why: 'Because of the opening each half is fed from one side, so a fault hits only one half. Then you close the open point, and the power for the healthy part comes from the other side.',
        },
      ],
      practice: [
        {
          q: 'After a fault, an MV ring has run without a backup for three days because the repair is waiting for a permit. What is the best step for operations?',
          options: ['Wait: the customers have power again, so there is no hurry', 'Close the ring again through the damaged section, so there is a backup again', 'Give the repair priority and postpone planned work on that ring', 'Send the customers on that ring a letter about possible outages'],
          answer: 'Give the repair priority and postpone planned work on that ring',
          why: 'Without a backup a second fault means a long outage, so the repair deserves priority and extra switching on that ring is better postponed. Customers have power again, but the risk is higher than normal. Switching in a damaged section can cause a new short circuit at once.',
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
          q: 'An operator wants to know which of its old PILC cable sections are closest to failure, without digging. Which measurement gives the most direct information?',
          options: ['A visual check of the cable route from the street', 'Looking up the age of the section in the records', 'Measuring the copper resistance of the conductor', 'A partial-discharge measurement on the cable'],
          answer: 'A partial-discharge measurement on the cable',
          why: 'Partial discharge shows weak spots in the insulation, often long before a breakdown; the others say little about insulation condition.',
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
          q: 'At both ends of a cable sits a sensor that picks up small discharges in the insulation. A pulse reaches end A earlier than end B. What does that tell you?',
          options: ['The source is nearer end B, the last end to hear it', 'The source is nearer end A, the more so the bigger the gap', 'The source is halfway and the gap is a measurement error', 'The pulse is a switching transient, not a discharge'],
          answer: 'The source is nearer end A, the more so the bigger the gap',
          why: 'A discharge sends a pulse both ways, and the end that hears it first is the nearest. A bigger time difference puts the source closer to end A.',
        },
        {
          q: 'Why do operators count cable faults per 100 km per year, split by cable type, joint type and age?',
          options: ['Because the regulator ACM fixes the unit for cable faults at 100 km', 'Because the cable drums are 100 km long', 'So that cable types and fleets of different length compare fairly', 'So that a fault is counted against the nearest station'],
          answer: 'So that cable types and fleets of different length compare fairly',
          hint: 'Ten faults: is that a lot? Ask what you would need to know about two networks before comparing them.',
          why: 'A rate per length and per year compares fleets of different size. Split by type, joint type and age it shows which joint types fail again and again, so you can run a campaign.',
        },
        {
          q: 'A test crew measures how much energy is lost in the insulation of an old cable (tan delta). The value is high. What does that mainly point to?',
          hint: 'Tan delta measures how much energy is lost in the material between conductor and screen. What would raise that loss?',
          options: ['There is one bad joint at a known spot', 'The insulation as a whole is wet or degraded', 'A termination sits badly on the insulation', 'The cable is overloaded and runs too hot'],
          answer: 'The insulation as a whole is wet or degraded',
          why: 'Tan delta gives one number for the insulation over the whole length. If it is wet or degraded, some energy is lost everywhere. One bad joint gets lost in that; you find it with a partial-discharge (PD) measurement.',
        },
        {
          q: 'A grid operator wants to test an old paper cable (PILC): out of service, at a higher voltage than normal. A colleague is not in favour. What argument does he have?',
          options: ['The test can break a weak joint that still works now', 'The test drives out moisture, so you rate the cable too high', 'The test works on plastic cable, but not on paper', 'The test takes longer than repairing a fault itself'],
          answer: 'The test can break a weak joint that still works now',
          why: 'The higher voltage puts extra stress on the insulation. A joint that could have lasted for years may then break down during the test. Supporters say: better now, with a crew present, than later with customers without power.',
        },
        {
          q: 'You want to know what state an old medium-voltage cable is still in. What does each test tell you or do?',
          kind: 'match',
          pairs: [
            ['Partial discharge test', 'Finds and locates single weak spots'],
            ['Tan delta', 'Judges the insulation as a whole'],
            ['VLF test', 'Energises a long cable offline with a small test set'],
            ['Online PD monitoring', 'Listens while the cable is in service'],
          ],
          why: 'PD finds single weak spots and tan delta judges the whole insulation. VLF is the way to energise a long cable offline, and online monitoring listens during service.',
        },
        {
          q: 'A test crew is going to test a medium-voltage cable that has been taken out of service for it. Put the steps in order.',
          kind: 'order',
          items: [
            'Ask the person in control of the installation (IV) for permission',
            'Disconnect the dead, earthed cable from the switchgear in the station (ring main unit)',
            'Tell the control room that the test voltage is about to go on',
            'Put the test voltage on from the test van',
            'Read off what the test says about discharges and the insulation',
          ],
          why: 'Nothing starts without permission from the IV. The call comes just before the test voltage, when nobody is near the cable ends any more. The test itself gives the results. A cable still holds charge afterwards: it is discharged and earthed again before anyone touches it.',
        },
        {
          q: 'An operator measures partial discharge on its old cables once a year. Which of these is a typical mistake in such a programme?',
          options: ['Measuring PD once and filing it, without a trend', 'Testing cables while they are in service', 'Digging up a cable after a warning, to check it', 'Treating a joint type that fails again and again as a campaign'],
          answer: 'Measuring PD once and filing it, without a trend',
          why: 'PD measured once and filed says little: the trend and the follow-up matter. Digging after a warning, and a campaign for a bad joint type, are the right moves.',
        },
      ],
      practice: [
        {
          q: 'The failure figures show that one joint type from 2005 to 2009 fails three times as often as the rest. What is the best approach?',
          kind: 'best',
          options: ['Replace joints of that type whenever one fails', 'Find where that joint type lies and tackle it as one campaign', 'Replace the cables from those years, starting with the oldest', 'Wait until the failure rate of the whole network rises'],
          answer: 'Find where that joint type lies and tackle it as one campaign',
          close: 'Replace joints of that type whenever one fails',
          why: 'This type fails three times as often, so the next fault is a matter of time. In one campaign you choose the order yourself and plan the work. Waiting costs an outage and an emergency job each time. Replacing after a fault is fine for a type that fails no more often than the rest.',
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
          q: 'Two identical 10 kV cables carry the same current. One lies alone in moist clay, the other in dry sand next to three other loaded cables. Which runs hotter?',
          options: ['The one in moist clay, since water makes a cable warmer', 'Both the same: same cable, same current', 'The one in dry sand next to other cables', 'The one in clay, because clay holds heat in'],
          answer: 'The one in dry sand next to other cables',
          why: 'Dry sand conducts heat badly and the neighbours add heat; moist soil carries heat away well.',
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
          q: 'Which of these does NOT lower the current rating of a cable route?',
          options: ['A stretch laid deeper than the rest of the route', 'A district heating pipe laid next to the route', 'The soil around the cable drying out', 'Moist soil with a low thermal resistivity'],
          answer: 'Moist soil with a low thermal resistivity',
          why: 'Moist soil, about 1 K·m/W, carries heat away better than dry sand at 2.5 or more. A heat pipe, drying out and a deeper stretch all lower the rating.',
        },
        {
          q: 'A cable runs at 70% of its rated current. How does its temperature rise above the soil compare with the rise at full rated current?',
          options: ['About 30% of it, because the soil takes up the rest', 'About 70% of it, because the rise follows the current', 'About half, because the rise follows the square of the current', 'The same, because the soil sets the temperature'],
          answer: 'About half, because the rise follows the square of the current',
          hint: 'Recall how the heat made in a conductor depends on the current, then apply that to 70%.',
          why: 'The temperature rise grows with the square of the current, and 0.7 squared is about 0.5, so 70% of the current gives about half the rise.',
        },
        {
          q: 'A heavily loaded cable lies in sand. After a long dry summer it is mainly the soil close around the cable that has dried out. Why is that?',
          hint: 'It is mainly dry close around the cable. What is different there from further away in the sand?',
          options: ['Moisture leaves the cable’s own insulation', 'The warm cable pushes the moisture away', 'Water drains off after the trench is filled', 'Oil from an old PILC cable drives out the water'],
          answer: 'The warm cable pushes the moisture away',
          why: 'The dried soil conducts heat worse, so the cable gets hotter still.',
        },
        {
          q: 'Along a heavily loaded cable a grid operator lays an optical fibre with a measuring system called DTS. What does that give?',
          hint: 'What limits this heavily loaded route, and where along it could that be worst?',
          options: ['A temperature reading every metre', 'A partial-discharge measurement along the route', 'Automatic switching when it overheats', 'A second cable as backup'],
          answer: 'A temperature reading every metre',
          why: 'The hottest spot decides how much current the cable may carry, but you do not know where it is. The fibre measures over the whole length, so you find the real hot spot instead of relying on assumptions.',
        },
        {
          q: 'You want to know how much current a cable route may carry. What does each of these things mean for that?',
          kind: 'match',
          pairs: [
            ['Dry sandy soil', 'Conducts heat badly, so a lower rating'],
            ['Moist soil', 'Carries heat away, so a higher rating'],
            ['Heat pipe or cable alongside', 'Needs a derating factor'],
            ['DTS fibre', 'Shows the temperature every metre'],
          ],
          why: 'Soil and neighbours decide how well the heat leaves the cable. A DTS fibre does not change the rating itself, but it shows the real temperature so you can check the assumptions.',
        },
        {
          q: 'Complete the sentence.',
          kind: 'gap',
          text: 'The ___ metre of a cable sets how much current the whole route may carry.',
          accept: ['weakest'],
          choices: ['weakest', 'oldest', 'newest', 'longest'],
          why: 'The hottest stretch limits the route: one dry stretch, a crossing or a heat pipe lowers the rating of the whole route.',
        },
      ],
      practice: [
        {
          q: 'A customer asks whether a “300 A” cable can carry 300 A on their new route too. What is the best answer?',
          kind: 'best',
          options: ['Yes, as long as the conductor stays below 90 °C', 'Yes, the rating belongs to the cable and is the same everywhere', 'No, in practice a cable carries at most half its table value', 'That depends on how it lies: depth, soil and nearby cables set the rating'],
          answer: 'That depends on how it lies: depth, soil and nearby cables set the rating',
          close: 'Yes, as long as the conductor stays below 90 °C',
          why: 'That 300 A holds for the table’s assumptions, and this is a new route. There, depth, soil and nearby cables decide how well the heat gets away. The 90 °C limit is right, and is the answer to the question how hot the conductor may get, but it does not say whether 300 A stays below it.',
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
          q: 'For a typical new business connection, which phase most often takes the longest?',
          options: ['The digging, cable laying and connecting on site', 'Handling the request and checking the paperwork', 'Work preparation: permits, materials, planning', 'Installing and commissioning the meter'],
          answer: 'Work preparation: permits, materials, planning',
          why: 'The work in the street often takes days; permits, coordination and materials can take months.',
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
          q: 'To save a week, a planner wants to reuse the cable design of the street next door, without visiting this one. What do you expect for the lead time?',
          options: ['Shorter: the drawing is ready sooner, and the crew sorts out surprises on the day', 'Shorter: design is desk work, so a wrong route is quickly drawn again later', 'Longer: an obstacle found late sends the job back to the drawing board for weeks', 'Longer: without a walk along the route, the capacity check has to be done again'],
          answer: 'Longer: an obstacle found late sends the job back to the drawing board for weeks',
          hint: 'When would the planner find out where this street differs, and what happens then?',
          why: 'A design that does not fit the street leads to rework: redrawing, perhaps a new permit and a new slot for the crew. That costs far more than the week saved. The capacity check is about room in the grid, not about what lies in the street.',
        },
        {
          q: 'How does a small connection up to 3 × 80 A usually connect?',
          options: ['Straight onto the MV ring in the street', 'To the LV cable in the street', 'To its own small transformer on site', 'To the TenneT high-voltage grid'],
          answer: 'To the LV cable in the street',
          why: 'A low-voltage cable already lies under the pavement, and it can usually take such a small power as well. An own transformer or a place on the medium-voltage ring is only needed for a much larger demand.',
        },
        {
          q: 'What does a large customer of several hundred kVA or more usually get?',
          options: ['A standard 3 × 25 A house connection, like a home', 'Two or three 3 × 80 A connections side by side', 'A direct connection to the 150 kV grid of TenneT', 'An MV connection with its own station or MV room'],
          answer: 'An MV connection with its own station or MV room',
          why: 'At 400 V that much power means a very large current, and the cables in the street are too thin for it. At medium voltage the current is much smaller. The customer then steps the voltage down in its own station.',
        },
        {
          q: 'Which measure most often shortens connection lead times?',
          options: ['Requesting permits earlier, in parallel with design', 'Hiring more field crews to dig and lay the cable faster', 'Using a thicker cable than the design asks for', 'Asking the customer to accept a later date'],
          answer: 'Requesting permits earlier, in parallel with design',
          why: 'Waiting for permits is often the longest step; doing it in parallel removes weeks.',
        },
        {
          q: 'A company wants a new connection to the power grid. Which steps does that go through? Put them in order.',
          kind: 'order',
          items: [
            'Request',
            'Capacity check',
            'Design',
            'Work preparation',
            'Execution',
          ],
          why: 'First the operator checks whether the grid can handle the requested power; otherwise you design something that may not be connected. The design decides which permits and materials are needed, and only when those are there can the crew start.',
        },
        {
          q: 'A customer is waiting for a large new connection and asks what the terms and numbers of weeks mean. What goes with what?',
          kind: 'match',
          pairs: [
            ['Connection term', 'The time the operator has to deliver'],
            ['Lead time', 'Calendar time from request to a working connection'],
            ['26 weeks', 'ACM term for a simple large connection'],
            ['52 weeks', 'ACM term for a medium large connection'],
          ],
          why: 'The term is what the operator has, the lead time what the customer sees. Large connections have ACM terms of 26 weeks for simple jobs and 52 for medium ones, plus a capped regional wait.',
        },
      ],
      practice: [
        {
          q: 'A customer with a small business connection says the grid operator must legally deliver within 18 weeks. What is the best answer?',
          options: ['That still holds for small connections; large connections now have ACM terms', 'That fixed term was dropped in 2025; now a reasonable term applies', 'That is right: 18 weeks applies to small and large connections', 'The grid operator no longer has any term to meet'],
          answer: 'That fixed term was dropped in 2025; now a reasonable term applies',
          why: 'The fixed legal term of 18 weeks was dropped in February 2025. For small connections the law now asks for a reasonable term; large connections have the ACM terms of 26 and 52 weeks. So there is still a term, just not a fixed one.',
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
          q: 'A grid operator switches from custom-designed secondary substations to a few standard types. What is usually the biggest gain?',
          options: ['Faster design, purchasing and building at volume', 'The station is better tuned to its own location', 'Fewer customers need a new connection', 'Transformers last longer because they run cooler'],
          answer: 'Faster design, purchasing and building at volume',
          why: 'Standard designs remove design hours, allow bulk orders and make the work routine.',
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
          q: 'A row of new workshops gets the catalogue station, although a smaller custom one would cover what the firms use now. They plan to swap gas heating and diesel vans for electric. A finance colleague calls the extra capacity a loss. What is your reply?',
          options: ['Fair: the cheapest design per site also adds up to the most economical programme', 'Fair: capacity that stands idle at the start does not earn itself back afterwards', 'Unfair: one repeated design saves work elsewhere, and this margin may get used', 'Unfair: a larger unit wastes less energy while idle, so it repays its own price'],
          answer: 'Unfair: one repeated design saves work elsewhere, and this margin may get used',
          hint: 'Think about where the work behind a station design goes.',
          why: 'Designing once and repeating it saves engineering hours across the programme, which usually outweighs the extra size on one site. Here the margin may get used as the firms go electric. A larger unit loses more energy while idle, not less.',
        },
        {
          q: 'What is the main downside of standard stations?',
          options: ['They cost more to maintain than custom stations', 'Here and there they are bigger than needed', 'They need more design hours per station', 'They serve fewer customers than a custom station'],
          answer: 'Here and there they are bigger than needed',
          why: 'A standard fits most cases well, but not every case perfectly; some places get more capacity than they need today.',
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
          q: 'A grid operator is moving to standard distribution substations. Which explanation goes with which term?',
          kind: 'match',
          pairs: [
            ['Prefab kiosk', 'Small concrete or steel housing built as a standard type'],
            ['Framework agreement', 'Multi-year contract with fixed specifications and prices'],
            ['Series production', 'Making the same product in large runs'],
            ['Exception process', 'Fixed way to request, approve and record a deviation'],
          ],
          why: 'A standard works through a catalogue of prefab kiosks, framework agreements that give suppliers predictable volumes for series production, and an exception process that keeps deviations under control.',
        },
        {
          q: 'A grid operator builds the same type of secondary substation everywhere instead of designing each one separately. What does that bring? Select all that apply.',
          kind: 'all',
          options: ['Less engineering per job', 'Fewer surprises on site', 'A process for exceptions is no longer needed', 'Technicians who learn one way of working', 'Spare parts that fit in many places'],
          answers: ['Less engineering per job', 'Fewer surprises on site', 'Technicians who learn one way of working', 'Spare parts that fit in many places'],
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
          q: 'A project lead asks for a smaller station than the standard for a cramped city-centre site. What is the best response?',
          options: ['Approve it: city centres are special, so the standard does not apply there', 'Refuse: a standard allows no deviations, whatever the reason', 'Have it requested through the exception process, with the reason', 'Let the fitters work out a fitting solution on site themselves'],
          answer: 'Have it requested through the exception process, with the reason',
          why: 'A cramped site can be a real exception, but it goes through the process: request, approve and record it with the reason. That keeps visible how often the standard does not fit. Without a process every city centre becomes a custom design.',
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
          q: 'In 2026 Enexis picked five suppliers from several countries for its yearly need of about 2,700 distribution transformers. What is the main reason to use several suppliers rather than only the cheapest?',
          options: ['EU law forbids a single supplier for utilities', 'Several suppliers push the price down by themselves', 'No supplier makes the full range of transformers', 'It spreads the risk of late deliveries'],
          answer: 'It spreads the risk of late deliveries',
          why: 'With several factories in several countries, one supplier’s problem does not stop all projects; Enexis named delivery reliability as a reason.',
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
          q: 'Delivery times rise from 30 to 52 weeks while the weekly use stays the same. What happens to the number of units that must be on order?',
          options: ['It falls, because suppliers plan better with a long delivery time', 'It stays the same, because the use per week is unchanged', 'It rises in step with the delivery time: more weeks of use are on order', 'It rises with the square of the delivery time'],
          answer: 'It rises in step with the delivery time: more weeks of use are on order',
          hint: 'Picture the orders as a queue of trucks on the way. You use the same number each week, but each truck drives longer.',
          why: 'Units in the pipeline equal the weekly use times the delivery time, so a longer delivery time means proportionally more units on order, and ordering earlier.',
        },
        {
          q: 'A tender scores offers on price, energy losses, material use and delivery reliability. Why not on price alone?',
          options: ['It stays in the grid for decades, so losses and failures cost more', 'EU law forbids a utilities tender on price alone', 'Suppliers would then quote the same price anyway', 'The lowest price comes from a supplier that cannot deliver'],
          answer: 'It stays in the grid for decades, so losses and failures cost more',
          hint: 'Think of how long a transformer stays in the grid.',
          why: 'A transformer stays in the grid for decades, so its losses and failures cost more than a purchase-price gap, and delivery time decides whether a project goes ahead. That is why award criteria go beyond price.',
        },
        {
          q: 'Which EU rules decide how a Dutch grid operator must tender transformers above the threshold?',
          options: ['The Utilities Directive (2014/25/EU)', 'The Ecodesign Regulation for losses', 'No EU rules: grid operators buy freely', 'The general Public Procurement Directive (2014/24/EU)'],
          answer: 'The Utilities Directive (2014/25/EU)',
          why: 'Grid operators are utilities; above the threshold they must tender under the Utilities Directive. Directive 2014/24/EU is for ordinary public contracts. Ecodesign sets the loss limits, not the procedure.',
        },
        {
          q: 'A grid operator signs a contract to buy transformers for several years. The price moves along with those of copper and steel. Why do they agree on that?',
          options: ['The law forbids a fixed price for metals', 'Metal prices can change a lot in those years', 'It makes the transformers more efficient in use', 'The supplier then has to deliver faster'],
          answer: 'Metal prices can change a lot in those years',
          why: 'With a fixed price the supplier carries all the risk, and adds a hefty margin for it beforehand. If the price moves along (indexing), that is not needed. The buyer then sometimes pays more, sometimes less.',
        },
        {
          q: 'Put the stages of buying distribution transformers in order.',
          kind: 'order',
          items: [
            'Technical specification, aligned between operators',
            'European tender and award on several criteria',
            'Framework agreement and orders in volumes',
            'Factory acceptance test, watched by the buyer',
            'Delivery to site',
          ],
          why: 'The specification comes first and is aligned so suppliers can build in series. The tender awards on more than price, the framework agreement sets the orders, and the factory tests come before the unit leaves.',
        },
        {
          q: 'When buying transformers you hear these terms about testing. Which explanation goes with which term?',
          kind: 'match',
          pairs: [
            ['Routine test', 'Done on each unit in the factory, such as losses and ratio'],
            ['Type test', 'Done once per design, such as the temperature-rise test'],
            ['FAT', 'Routine tests that the buyer witnesses, for a first unit or a sample'],
            ['Losses above the guarantee', 'Can bring a penalty, or rejection above the Ecodesign limits'],
          ],
          why: 'A temperature-rise test is expensive, so you do it once per design. Faults in one unit are found with the routine test. In a FAT the buyer watches, so he sees a problem before the transformer is shipped.',
        },
      ],
      practice: [
        {
          q: 'In a tender, one supplier is 8% cheaper than the rest and can deliver the whole volume. Delivery takes over a year. What is the best choice?',
          kind: 'best',
          options: ['Award to several suppliers, even at a slightly higher price, to spread the risk', 'Award to the cheapest, with a firm penalty clause for late delivery', 'Award to the cheapest supplier, since 8% on thousands of transformers saves millions', 'Re-tender until the suppliers’ prices are closer together, then pick again'],
          answer: 'Award to several suppliers, even at a slightly higher price, to spread the risk',
          close: 'Award to the cheapest, with a firm penalty clause for late delivery',
          why: 'With a delivery time of over a year, one fire or strike at a single supplier holds up hundreds of connections. A penalty gives money back, not transformers. Awarding to the cheapest with a penalty clause is fine for goods that someone else can deliver within weeks.',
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
          q: 'Many Dutch secondary substations were built in the 1960s and 1970s. Why is that a planning problem now, beyond age itself?',
          options: ['Their permits expire in the same years', 'Many reach end of life in the same years', 'Their transformers contain no oil', 'They were built for a different grid voltage'],
          answer: 'Many reach end of life in the same years',
          why: 'A hump in the age profile means a hump in replacements, on top of the build-out for the energy transition.',
        },
      ],
      parts: [
        {
          id: 'waves',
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
          q: 'An operator has thousands of secondary substations built in the 1960s and 1970s. Why is replacing the fleet size divided by the average life each year not enough?',
          options: ['The law forces replacement of a station at 50 years', 'Stations built in the 1960s and 1970s last longer than newer ones', 'The age profile has a hump, so many units come due in the same years', 'New stations wear out sooner, so the average lifetime is falling'],
          answer: 'The age profile has a hump, so many units come due in the same years',
          hint: 'Look at how many assets were installed in each year.',
          why: 'In a steady state you replace the fleet size divided by the average life each year, but the age profile has a big hump from the 1960s and 1970s, so far more units come due in some years than the average.',
        },
        {
          q: 'What usually limits a replacement and build-out programme the most?',
          options: ['The lack of standard designs for stations and connections', 'The speed at which transformers wear out in the field', 'The regulator’s refusal to approve the investments', 'Crews, engineers, permits and switching slots'],
          answer: 'Crews, engineers, permits and switching slots',
          why: 'Capacity is the real limit: crews, engineers, permits and switching slots, not only money. Operators already work with standard stations and connections.',
        },
        {
          q: 'A grid operator wants to make its replacement programme for old stations cheaper by bundling. What is bundling in such a programme?',
          hint: 'List what a job at a station costs besides the transformer itself. How could a programme save on that?',
          options: ['Ordering transformers in bundles of ten', 'Replacing and reinforcing in one single job', 'Replacing the stations of one age group in a single year', 'Spreading an old station’s customers over neighbouring stations'],
          answer: 'Replacing and reinforcing in one single job',
          why: 'Where a street needs reinforcement, the old station is replaced by a bigger one in the same job: one dig, one outage.',
        },
        {
          q: 'For a transformer in or next to a building, a grid operator chooses natural ester instead of mineral oil. Why?',
          hint: 'Look at where this transformer stands. Which risks weigh more there than in a field far from buildings?',
          options: ['It burns less easily and is biodegradable', 'It is cheaper than mineral oil', 'It needs no steel tank around the windings', 'It conducts heat less than mineral oil'],
          answer: 'It burns less easily and is biodegradable',
          why: 'Its fire point is above 300 °C and it breaks down in soil, which lowers fire and pollution risk.',
        },
        {
          q: 'A grid operator has to build many substations and connections in a short time. How does each measure help?',
          kind: 'match',
          pairs: [
            ['Standard stations and connections', 'Less engineering per job'],
            ['Framework agreements', 'Predictable volumes for suppliers'],
            ['Prefab and modular builds', 'Less work in the street'],
            ['Training own technicians', 'More crews to do the work'],
          ],
          why: 'Capacity is the real limit, so each measure attacks one part of it: less engineering, steadier supply, less work on site and more crews.',
        },
        {
          q: 'A grid operator doubts whether to expand its grid faster or to wait for more certainty first. Which statements about the risks are true? Select all that apply.',
          kind: 'all',
          options: ['Fast building with less experienced crews may create later failures', 'Combining jobs removes the need for permits and approvals', 'A replacement wave smooths itself out over the years', 'Waiting for firm requests can leave new congestion', 'Standard designs make training of technicians unnecessary'],
          answers: ['Fast building with less experienced crews may create later failures', 'Waiting for firm requests can leave new congestion'],
          why: 'Building fast with less experienced crews can create tomorrow’s failures, and waiting for firm requests can cause new congestion. Bundling does not remove permits, the wave does not smooth itself, and standards do not replace training.',
        },
      ],
      practice: [
        {
          q: 'When a street is reinforced, a 400 kVA transformer from 2015 comes out for a 630 kVA one. The warehouse already has enough spares of this size. What is the best use for the old one?',
          kind: 'best',
          options: ['Keep it in the warehouse as a spare for transformer faults', 'Send it for recycling: it is already ten years old', 'Sell the transformer back to the manufacturer at the new price', 'Have it checked and placed again elsewhere, where 400 kVA is enough'],
          answer: 'Have it checked and placed again elsewhere, where 400 kVA is enough',
          close: 'Keep it in the warehouse as a spare for transformer faults',
          why: 'A healthy ten-year-old transformer can last decades more, and placing it again saves up to a year of delivery time. The warehouse already has enough spares, so there it would only stand idle. Keeping it as a spare is the best choice when too few of this size are in stock. Recycling throws lifetime away.',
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
