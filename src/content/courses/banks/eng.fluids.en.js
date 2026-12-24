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
      q: 'A plant pumps sandy rinse water through a long line to a treatment tank. To save energy, the operators turn the pump down with a speed drive to about a quarter of the old flow. Within weeks the line clogs with sand. What most likely happened?',
      options: [
        'The flow turned laminar at the lower flow, so the water became thick and could no longer carry the sand along',
        'The velocity rose at the lower flow, and the sand scoured the wall until the line jammed completely',
        'The velocity fell below the level that keeps sand moving, so the sand settled on the bottom of the pipe',
        'The friction drop rose at the lower flow, so the pump could no longer push the sand along with the water'
      ],
      answer: 'The velocity fell below the level that keeps sand moving, so the sand settled on the bottom of the pipe',
      why: 'A quarter of the flow gives a quarter of the velocity, for instance 0.3 instead of 1.3 m/s. Sand keeps moving from roughly 1 m/s, so now it sinks to the bottom. The water does not get thicker, and the friction drop falls when the flow falls. Set a minimum speed or choose a smaller line.'
    },
    {
      id: 'b2',
      topic: 'pipes',
      level: 1,
      source: {
        lesson: 'eng.fluids.flow',
        quote: 'In practice every bend, valve and filter adds its own pressure drop; engineers count each as a length of straight pipe that loses the same.'
      },
      q: 'A project engineer says the new 15 m transfer line “will hardly lose any pressure, because it is so short”. The drawing shows 9 elbows, 3 valves, a strainer and a flow meter. What is the best response?',
      options: [
        'Ask for the fittings to be counted too: a bend, valve or filter loses as much as a stretch of straight pipe, so they can dominate',
        'Agree: fittings lose very little next to straight pipe and are left out in practice, so the length of the line decides the pressure drop',
        'Agree if the flow is turbulent, because in turbulent flow the fittings stop adding to the pressure drop of the line',
        'Ask for the pump curve instead: in a short line the pump runs at its shut-off head, so friction does not matter'
      ],
      answer: 'Ask for the fittings to be counted too: a bend, valve or filter loses as much as a stretch of straight pipe, so they can dominate',
      why: 'Every bend, valve and filter adds its own loss, which engineers count as a length of straight pipe. Here 9 elbows, 3 valves, a strainer and a meter can easily be worth more pipe than the 15 m itself. Turbulent flow does not remove these losses, and a pump does not sit at shut-off just because the line is short. Ask for the total pressure drop with the fittings included before the pump is chosen.'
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
      q: 'Glucose syrup flows calmly and in layers (laminar) through a DN50 line, at a Reynolds number of about 900. As a result the syrup hardly mixes. The plant wants turbulent flow, with eddies. Which changes raise the Reynolds number, with the other conditions equal? Tick all that apply.',
      options: [
        'Warming the syrup so that it gets thinner',
        'Pumping more syrup per hour through the same line',
        'Pumping the same flow through a wider DN80 line',
        'Cooling the syrup to save heating energy',
        'Making the line shorter'
      ],
      answers: [
        'Warming the syrup so that it gets thinner',
        'Pumping more syrup per hour through the same line'
      ],
      why: 'The Reynolds number rises with the velocity and the diameter, and falls when the liquid is thicker. Warm syrup is thinner, and more flow gives more velocity. In a wider line the velocity falls more than the diameter grows, so the number falls. The length does not count.'
    },
    {
      id: 'b4',
      topic: 'pipes',
      level: 2,
      source: {
        lesson: 'eng.fluids.friction',
        quote: 'In laminar flow it is simply 64 / Reynolds number.'
      },
      q: 'A heavy fuel oil line runs without trouble in summer. In winter the plant switches off the heat tracing on the line to save energy, and the pump trips on high pressure although the flow is the same. Which explanation is right?',
      options: [
        'Cold oil is denser, so the flow turns more turbulent and the pressure drop rises with the square of the velocity of the oil',
        'The cold pipe shrinks enough to narrow the bore, and that on its own explains the higher pressure',
        'The viscosity of the oil does not enter the friction loss, so the cause must lie in the motor of the pump',
        'Cold oil is much thicker, and in laminar flow friction rises with the viscosity, so the pressure climbs'
      ],
      answer: 'Cold oil is much thicker, and in laminar flow friction rises with the viscosity, so the pressure climbs',
      why: 'Heavy fuel oil is thick, so at normal speeds it flows laminar, and there the friction rises in proportion to the viscosity (f = 64 / Reynolds number). Cold oil can be many times thicker than warm oil, so the same flow needs many times the pressure. Its density changes only a few percent, steel shrinks a negligible amount, and the viscosity does enter the loss. The fix is to restore the tracing or to lower the flow.'
    },
    {
      id: 'b5',
      topic: 'pipes',
      level: 2,
      source: {
        lesson: 'eng.fluids.friction',
        quote: 'Roughness is the height of the bumps on the inside wall.'
      },
      q: 'The pump of a new stainless line cannot reach the design flow. The inside of the welds turned out rough and crusty because no shielding gas was used when welding. Why do these welds cost flow?',
      options: ['The welds make the liquid more viscous at the wall, so the friction factor and the pressure loss go up', 'The welds raise the wall roughness and with it the friction factor, so the same flow loses more pressure', 'The welds raise the wall roughness, but the pressure lost at a weld comes back just after it, so check the pump', 'The welds raise the wall roughness, but that counts in laminar flow and not in turbulent flow, so look at the bends'],
      answer: 'The welds raise the wall roughness and with it the friction factor, so the same flow loses more pressure',
      why: 'Roughness is the height of the bumps on the inside wall. At the same bore, a higher roughness raises the friction factor, so the same flow loses more pressure. Drawn stainless is among the smoothest pipes there is; rough welds undo that, and in a food line they also hold product, which is a hygiene problem. Pressure lost to friction does not come back further on.',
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
      q: 'An engineer collects three complaints about lines in a plant. Match each complaint to its most likely cause.',
      pairs: [
        [
          'The same pump delivers a little less every year, with nothing changed in the line',
          'Rust and scale have made the wall rougher and the bore narrower'
        ],
        [
          'A short unit on a frame with many elbows and valves loses far more pressure than its length suggests',
          'The fittings add their own losses, each worth a stretch of straight pipe'
        ],
        [
          'After a maintenance stop the flow is lower and the drop over one filter has tripled',
          'The filter element is clogged or fitted wrongly and now acts as a restriction'
        ]
      ],
      why: 'A slow decline over years is the classic sign of scale and rust: the wall gets rougher and the bore narrower, and nobody notices until a new user is added. A compact skid with many fittings loses much of its pressure in the fittings, which engineers count as lengths of straight pipe. A sudden change after maintenance points at the part that was touched: a filter that loses several times its datasheet value is clogged or fitted wrongly.'
    },
    {
      id: 'b7',
      topic: 'pipes',
      level: 3,
      source: {
        lesson: 'eng.fluids.valves',
        quote: 'Against surges: close valves slowly, well beyond the time the wave needs to run up and down the line, and fit surge vessels on long lines.'
      },
      q: 'A long water line has a motor-driven valve at the end (with an actuator). For years that valve closed in about 30 seconds. With a new actuator it closes in 2 seconds. Since then the supports of the line shake and a flange leaks after every stop. Which explanation is right?',
      options: [
        'A faster closing valve passes more water while it is closing, so the pressure in the line goes up with the extra flow that passes',
        'Closing much faster than the pressure wave needs to run up and down the line gives the full surge, which hits supports and flanges',
        'The new actuator is the wrong size and leaves the valve not fully shut, so the leaking flange is a separate problem',
        'The supports were loose already and were noticed now, because the closing time of a valve does not change the pressure in a line itself'
      ],
      answer: 'Closing much faster than the pressure wave needs to run up and down the line gives the full surge, which hits supports and flanges',
      why: 'A closing valve sends a pressure wave through the line. When it closes slowly, that wave fades. In 2 seconds the valve is shut before the wave has gone up and down this long line, and then the full surge lands on supports and flanges. Make the actuator close more slowly, or fit a vessel that absorbs the surge.'
    },
    {
      id: 'b8',
      topic: 'pipes',
      level: 3,
      source: {
        lesson: 'eng.fluids.valves',
        quote: 'Experts argue about the final element: a valve gives fast, fine control; a speed drive (next topic) wastes less.'
      },
      q: 'A pump brings water to a tank that stands 40 m higher. Mostly less water is needed, and then a control valve throttles the flow. A supplier wants to run the pump slower with a speed drive instead. He says the power falls with the cube of the speed. What is the best view?',
      options: [
        'A drive saves part of the valve loss, but less than promised, since the pump must still get the water 40 m up to the tank',
        'A drive saves nothing, since a pump that brings water to a tank must run at full speed, however little water is needed',
        'A drive saves what the supplier promises, since without a valve no loss is left, however high the tank stands',
        'Keep the valve: it gives finer control than a drive and burns no extra energy at part flow'
      ],
      answer: 'A drive saves part of the valve loss, but less than promised, since the pump must still get the water 40 m up to the tank',
      why: 'The supplier’s rule holds for a system with only friction. Here the pump must always make enough pressure for 40 m of height. So the speed can only come down a little before no water arrives any more. A drive does win back part of what the valve wastes. Ask for a calculation that includes the height.'
    },
    {
      id: 'b9',
      topic: 'pipes',
      level: 4,
      source: {
        lesson: 'eng.fluids.sizing',
        quote: 'They mostly flow laminar, where friction rises roughly in proportion to velocity, not with its square.'
      },
      q: 'A designer sizes a new line for a paint that gets thinner when stirred (shear-thinning), with the design velocities for water, 1 to 3 m/s, and picks a pump on the pressure drop expected for water. The paint will flow slowly and in layers at the planned flow. What do you ask?',
      options: [
        'Ask for a rougher pipe wall, so that the paint mixes better and the flow turns turbulent at once',
        'Ask how the paint flows (its rheology) and for a pump for thick products, since the water rules do not hold for laminar flow',
        'Ask for the density of the paint, since the density alone sets the friction of a thick product',
        'Ask for nothing: the water rules are on the safe side, because a thicker liquid loses less pressure than water does in a pipe'
      ],
      answer: 'Ask how the paint flows (its rheology) and for a pump for thick products, since the water rules do not hold for laminar flow',
      why: 'Water flows turbulent, and the usual rules of thumb are made for that. Paint flows laminar and gets thinner the faster it flows, so its thickness is not one number. You need measured data for the paint and usually a positive displacement pump. A rougher wall does not make thick paint turbulent, and a thicker liquid loses more pressure, not less.'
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
      q: 'A pipe is the bottleneck of a plant that needs about a quarter more water. The pump is at its maximum. Fitting a wider pipe costs ten days of production, worth far more than the pipe itself. A second pipe of the same size can be laid next to it while the plant runs. What is the best choice?',
      options: [
        'Replace the pipe by a wider one: the friction then falls the most and the pump needs the least energy for years',
        'Lay the second pipe next to it: the water splits over two pipes, so the friction falls sharply and no production is lost',
        'Keep the pipe and fit a stronger pump: it needs no pipework, and the extra friction takes little power',
        'Keep the pipe and raise the flow in steps: the friction then rises just in step with the flow'
      ],
      answer: 'Lay the second pipe next to it: the water splits over two pipes, so the friction falls sharply and no production is lost',
      close: 'Replace the pipe by a wider one: the friction then falls the most and the pump needs the least energy for years',
      why: 'With two equal pipes, half of the water goes through each. The pressure drop then falls to less than half, even with a quarter more water. A wider pipe works too, and wins when the plant is down anyway. A stronger pump pays for the high friction for years.'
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
      q: 'A centrifugal pump supplies a cooling circuit. Match each change to what it does to the flow and to the pressure at the pump discharge.',
      pairs: [
        [
          'A valve downstream of the pump is closed further',
          'The flow falls and the discharge pressure rises'
        ],
        [
          'A second branch to a new user is opened',
          'The flow rises and the discharge pressure falls'
        ],
        [
          'The impeller is worn down after years of service',
          'The flow falls and the discharge pressure falls too'
        ]
      ],
      why: 'Closing a valve steepens the system curve, so the duty point moves up the pump curve: less flow at a higher head. Opening a branch flattens the system curve: more flow at a lower head. A worn impeller lowers the pump curve itself, so the flow and the head both fall. A pump that shows less flow and less pressure is the suspect; less flow with more pressure points at the pipework.'
    },
    {
      id: 'b12',
      topic: 'pumps',
      level: 1,
      source: {
        lesson: 'eng.fluids.pumps',
        quote: 'A positive displacement pump (gear, lobe, screw, piston, diaphragm) pushes a fixed volume per turn, so its flow barely changes with pressure.'
      },
      q: 'A reactor needs 40 litres per hour of a concentrated additive. The reactor pressure varies between 6 and 10 bar during the batch, and the dose must stay within a few percent. Which pump fits?',
      options: [
        'A centrifugal pump of 1 m³ per hour with a throttle valve in the discharge to set the dose',
        'A centrifugal pump with a trimmed impeller, which lowers its flow to about 40 litres per hour',
        'A diaphragm dosing pump with a relief valve, because its flow hardly changes with the pressure',
        'Two small centrifugal pumps in parallel, so that the flow stays steady when the pressure varies'
      ],
      answer: 'A diaphragm dosing pump with a relief valve, because its flow hardly changes with the pressure',
      why: 'A positive displacement pump, here a diaphragm pump, moves a fixed volume per stroke, so its flow hardly depends on the pressure it works against; that suits dosing, small flows and high pressure. The flow of a centrifugal pump falls as the pressure against it rises, so a change from 6 to 10 bar would shift the dose by far more than a few percent. The relief valve is needed because a blocked line would otherwise push the pressure up until something breaks.'
    },
    {
      id: 'b13',
      topic: 'pumps',
      level: 1,
      source: {
        lesson: 'eng.fluids.pumps',
        quote: 'Hydraulic power = density × g × flow × head; the motor must supply that divided by the pump efficiency.'
      },
      q: 'A centrifugal pump takes 20 kW at the shaft pumping water. The plant wants to pump a brine that is 1.25 times as dense as water, at the same flow and speed. What power does the pump take on the brine, if the efficiency stays the same?',
      options: ['16 kW', '20 kW', '25 kW', '31 kW'],
      answer: '25 kW',
      why: 'A centrifugal pump gives the same head in metres with any thin liquid at the same speed, so the hydraulic power = density × g × flow × head rises in proportion to the density. 20 kW × 1.25 = 25 kW. The discharge pressure rises by the same factor, so check the motor and the pipe class before changing the liquid.',
      hint: 'Start from the formula for hydraulic power and check which of its terms change.'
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
      q: 'A speed drive lowers the speed of a pump by 10%. Match each system to what happens to the flow.',
      pairs: [
        [
          'A closed cooling loop with no height difference',
          'The flow falls about 10%, in step with the speed'
        ],
        [
          'A line that brings water to a tank 30 m higher, with some friction',
          'The flow falls by clearly more than 10%, since the pump must still reach the height'
        ],
        [
          'A pump that pushes into a pressure vessel, at almost the highest pressure it can make at full speed',
          'The flow can fall to almost nothing, since the pump barely reaches the pressure any more'
        ]
      ],
      why: 'With only friction, the flow follows the speed. If the water must also go up, a fixed part of the pressure is spent on that height. The pressure of the pump falls with the square of the speed, so less is left for the flow. Against a high pressure in a vessel, a little less speed can already stop the flow.'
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
      q: 'A site considers speed drives for six machines. Which are good candidates? Tick all that apply.',
      options: [
        'A 75 kW chilled water pump in a closed loop with no height difference, 8,000 hours a year, flow between 40 and 100%',
        'A 30 kW boiler feed pump that pushes into a drum at 25 bar at an almost constant flow',
        'A 45 kW cooling water pump in a friction-dominated circuit, throttled to about 60% flow most of the year',
        'A 90 kW fire water pump that is run for a test of 20 hours a year',
        'A 37 kW ventilation fan in a duct system, at 50% airflow at night and 100% by day',
        'A 22 kW pump that lifts water 50 m to a header tank, at a flow between 80 and 100%'
      ],
      answers: [
        'A 75 kW chilled water pump in a closed loop with no height difference, 8,000 hours a year, flow between 40 and 100%',
        'A 45 kW cooling water pump in a friction-dominated circuit, throttled to about 60% flow most of the year',
        'A 37 kW ventilation fan in a duct system, at 50% airflow at night and 100% by day'
      ],
      why: 'A drive pays when the system is mostly friction and the machine runs many hours at a lower flow: the chilled water pump, the cooling water pump and the fan. The boiler pump delivers a constant flow against a high pressure. The fire pump hardly runs. The pump to the high tank mainly has to reach the height.'
    },
    {
      id: 'b16',
      topic: 'pumps',
      level: 2,
      source: {
        lesson: 'eng.fluids.speed',
        quote: 'Costs: the drive itself, about 3% drive losses, harmonics (distortion of the mains voltage that can heat transformers and upset other equipment), and bearing currents: small currents through the motor bearings that pit them.'
      },
      q: 'A plant fits speed drives to three large pumps. A month later the transformer that feeds them runs hotter than before, although the pumps use less energy. Sensitive controllers on the same supply also have faults. What is the most likely cause, and what do you do?',
      options: [
        'The pumps run slower, so the transformer gets less cooling: fit a larger fan in its room',
        'The drives distort the current, and that heats the transformer: measure the distortion and fit reactors or filters',
        'The pumps draw more current at low speed than before: remove the drives and start the pumps directly on the supply again',
        'The drives get warm themselves, and that heat reaches the transformer: move the drives to another cabinet'
      ],
      answer: 'The drives distort the current, and that heats the transformer: measure the distortion and fit reactors or filters',
      why: 'A speed drive takes current in pulses and so distorts the current on the supply; that distortion is called harmonics. It gives extra loss in the transformer and disturbs sensitive controllers, even when the energy use falls. Reactors or filters make the current smoother. The heat of a drive itself stays in its cabinet.'
    },
    {
      id: 'b17',
      topic: 'pumps',
      level: 3,
      source: {
        lesson: 'eng.fluids.cavitation',
        quote: 'Running above design flow raises NPSHr.'
      },
      q: 'A cooling water pump runs quietly today. The pressure at its inlet is just a little higher than needed to prevent vapour bubbles. Production wants 30% more water through the same pump and the same suction line. What do you ask the process engineer first?',
      options: [
        'Whether the discharge pipe is wide enough for the new flow, since cavitation starts on the discharge side of a pump',
        'Whether the motor has spare power, since the size of the motor decides if a pump cavitates',
        'Nothing yet: a pump that is quiet today keeps its margin when the flow is raised, so there is no check',
        'Whether the inlet pressure is still enough, since at more flow the pump needs more and the line gives less'
      ],
      answer: 'Whether the inlet pressure is still enough, since at more flow the pump needs more and the line gives less',
      why: 'More flow eats into the margin from two sides. The pump needs more pressure at its inlet (NPSHr), and the suction line loses more through friction, so less is left (NPSHa). Check it at the lowest tank level and on the hottest day. Vapour bubbles form at the inlet, not on the discharge side.'
    },
    {
      id: 'b18',
      topic: 'pumps',
      level: 3,
      source: {
        lesson: 'eng.fluids.cavitation',
        quote: 'NPSHa (available) comes from the installation: the pressure on the liquid surface as head, plus the liquid height above the pump inlet, minus friction in the suction line (the pipe from tank to pump), minus the vapour pressure as head.'
      },
      q: 'A transfer pump draws water that is boiling in a vessel under vacuum, and it cavitates: vapour bubbles form in the pump. The surface pressure on the liquid equals its vapour pressure. Operators want to cure it with one change. Which change does the job?',
      options: [
        'Draw a deeper vacuum on the vessel, so that the liquid boils at a lower temperature',
        'Fit a larger impeller, since more pressure on the discharge side also gives more on the suction side',
        'Close the suction valve a little, so that the pump needs less inlet pressure at a lower flow and runs quieter',
        'Place the pump lower, so that a taller column of liquid stands above its inlet'
      ],
      answer: 'Place the pump lower, so that a taller column of liquid stands above its inlet',
      why: 'The liquid is boiling, so a little less pressure already gives vapour bubbles. Only the height of liquid above the inlet gives extra pressure. Placing the pump lower makes that height larger. A deeper vacuum makes the liquid boil cooler, but it still boils. A half-closed suction valve costs pressure at the inlet.'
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
      q: 'A cooling pump in a friction-only circuit runs about a quarter above the flow the plant needs. The need is constant for the rest of the life of the site, with no seasonal variation. A speed drive costs about ten times as much as trimming the impeller. What is the best choice?',
      options: [
        'Close the discharge valve until the flow is right: it costs nothing and the power falls in step with the flow',
        'Fit a speed drive at the right speed: the same flow at about the same power, and it can follow any later change in demand',
        'Trim the impeller to fit the need: the power falls about as much as with a drive, at a fraction of the cost, and the demand does not vary',
        'Trim the impeller to half its diameter, since a smaller wheel saves more power'
      ],
      answer: 'Trim the impeller to fit the need: the power falls about as much as with a drive, at a fraction of the cost, and the demand does not vary',
      close: 'Fit a speed drive at the right speed: the same flow at about the same power, and it can follow any later change in demand',
      why: 'In a friction-only circuit, trimming the impeller or slowing the pump by the same amount gives about the same power. The drive adds about 3% loss and costs about ten times as much. The demand never changes, so that does not pay back. If the demand varied all year, the drive would win. Throttling burns the surplus in the valve.'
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
      q: 'A pump house for cooling water wastes energy. Put the five measures in the best order. Each measure builds on the one before: first remove the waste in the system, and only then adapt the pumps.',
      items: [
        'Close the open bypass, so that no more water goes round for nothing',
        'Now that only useful water flows: clean the clogged strainer and open half-closed valves',
        'Now that the resistance is low: measure which pumps are too big and trim their impellers',
        'On the pump with the fitting impeller, fit a speed drive for the varying demand',
        'Now that the speed fits as well: replace the worn rings of the pump that keeps running'
      ],
      why: 'First stop what does nothing useful, then remove the resistance. Only then do you know how much the pumps really have to deliver and which impeller fits. A drive then follows the varying demand. Repairing wear comes last, on the pump that stays. A drive on a pump with a clogged strainer saves less than promised.'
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
      q: 'To save space around a steam line, a maintenance crew presses the mineral wool flat under a thin cover. A few weeks later the cover feels much hotter than before. Which explanation is right?',
      options: [
        'Wool insulates by trapping still air; pressed flat it holds little air, so it conducts more heat and the surface gets hotter',
        'Pressing the wool packs more material into the layer, so it should insulate better and the hotter cover must have another cause',
        'A thinner layer has a cooler surface, so the cover is hotter because the steam must have got hotter',
        'Mineral wool insulates better when it is damp, so pressing it dry made it worse'
      ],
      answer: 'Wool insulates by trapping still air; pressed flat it holds little air, so it conducts more heat and the surface gets hotter',
      why: 'Insulation works because it traps still air in the fibres. Pressing the wool flat removes most of that air, so the layer conducts heat much better, the surface runs hotter and more heat is lost. Wet wool is worse, not better. Insulation must keep its thickness and its dry, open structure; if space is short, choose a thinner material with a lower conductivity instead of squeezing wool.'
    },
    {
      id: 'b22',
      topic: 'heat',
      level: 1,
      source: {
        lesson: 'eng.fluids.transfer',
        quote: 'Wet insulation insulates badly, and water trapped under cladding causes corrosion under insulation.'
      },
      q: 'A chilled water line at 6 °C runs through a warm, humid production hall. A contractor wants to insulate it with open mineral wool and a plain aluminium cover with unsealed joints, as on the 150 °C steam line next to it. Why will that fail on the chilled line?',
      options: [
        'Humid air condenses on the cold pipe and soaks the wool; wet insulation insulates badly and the pipe corrodes underneath',
        'Mineral wool conducts more heat when it is cold, so a much thicker layer would be needed than on the steam line next to it',
        'The aluminium cover conducts the heat of the hall into the pipe, so no cover may be used on a cold line',
        'The temperature difference is small, so insulation on a cold pipe has no effect on the heat gain'
      ],
      answer: 'Humid air condenses on the cold pipe and soaks the wool; wet insulation insulates badly and the pipe corrodes underneath',
      why: 'On a cold line the vapour pressure pushes humid air through open joints towards the cold pipe, where it condenses. Wet mineral wool conducts heat far better than dry wool, the line sweats and corrosion under the insulation starts. Cold lines therefore get closed-cell insulation, such as cellular glass or elastomeric foam, with a vapour-tight cover and sealed joints. A 150 °C line has the opposite problem: the vapour flows outwards and escapes.'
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
      q: 'A 120 °C hot water line runs through a production hall at head height. Which are real benefits of insulating it? Tick all that apply.',
      options: [
        'Less heat is lost, so less fuel is burned to keep the water hot',
        'The outside of the line stays cool enough to protect people from burns',
        'The water arrives at the users closer to its set temperature',
        'The pipe wall gets stronger, so it can carry a higher pressure',
        'Corrosion under the insulation stops, because the pipe is covered'
      ],
      answers: [
        'Less heat is lost, so less fuel is burned to keep the water hot',
        'The outside of the line stays cool enough to protect people from burns',
        'The water arrives at the users closer to its set temperature'
      ],
      why: 'Insulation holds back heat, so less fuel is needed, the water arrives hotter at the users and the outside of the pipe stays at a safe temperature; that is why insulation is also part of safety. It does nothing for the strength of the pipe wall, and it does not stop corrosion: water trapped under cladding even causes corrosion under insulation, so the cladding must be kept tight.'
    },
    {
      id: 'b24',
      topic: 'heat',
      level: 2,
      source: {
        lesson: 'eng.fluids.heat',
        quote: 'It follows from either stream: Q = m × cp × ΔT (mass flow × specific heat × temperature change).'
      },
      q: 'An energy report calculates how much steam is needed to warm thermal oil. The meter gives the oil in m³ per hour. The report uses 1,000 kg per m³, as for water. The heater turns out to use less steam than the report says. What is the likely cause?',
      options: [
        'The steam gives more heat than the report assumes, since condensing steam releases extra heat once the oil is hot',
        'The heater is oversized, so part of the steam leaves through the condensate line without giving heat',
        'The oil is lighter than water, so fewer kilograms pass and less heat is needed than the report assumes',
        'The temperature rise does not matter, since the heat depends on the temperature at which the oil comes in'
      ],
      answer: 'The oil is lighter than water, so fewer kilograms pass and less heat is needed than the report assumes',
      why: 'The heat needed is the number of kilograms times the specific heat times the temperature rise. Thermal oil weighs about 850 kg per m³, not 1,000. So the report counts too many kilograms and comes out too high. With water this step goes unnoticed, because 1 m³ is about 1,000 kg there.'
    },
    {
      id: 'b25',
      topic: 'heat',
      level: 2,
      source: {
        lesson: 'eng.fluids.heat',
        quote: 'If an exchanger stops reaching its temperature, ask what changed: higher flow, fouling on the wall (deposits that lower U), a warmer cooling medium, or air or condensate (condensed steam) blocking part of the area.'
      },
      q: 'A product cooler normally cools 4,000 kg per hour of product from 70 to 30 °C and warms its cooling water from 15 to 28 °C. Today the product leaves at 35 °C and the cooling water leaves at 33 °C. Product flow, product inlet temperature and cooling water inlet temperature (15 °C) are unchanged. Where do you look first?',
      options: [
        'At fouling on the plates: a lower heat transfer value (U) explains why the product leaves warmer',
        'At the product pump: a lower product flow would explain the warmer product',
        'At the cooling water temperature: a warmer inlet would explain the warmer outlet',
        'At the cooling water supply: it warms more although it takes less heat, so its flow has dropped'
      ],
      answer: 'At the cooling water supply: it warms more although it takes less heat, so its flow has dropped',
      why: 'The product gives up less heat (it cools 35 degrees instead of 40), yet the water warms more (18 degrees instead of 13). That is only possible if less water flows, about two thirds of normal. Think of a clogged strainer or a half-closed valve. With fouled plates the water would warm less.'
    },
    {
      id: 'b26',
      topic: 'heat',
      level: 2,
      source: {
        lesson: 'eng.fluids.heat',
        quote: 'A plate heat exchanger is a stack of thin corrugated plates with rubber gaskets: compact, efficient, easy to open and clean; common in food and building services, but limited in pressure and sensitive to particles.'
      },
      q: 'A dairy needs a heat exchanger for a clean, low-pressure product that can be opened quickly for cleaning and inspection. What is the usual choice, and why?',
      options: ['A shell and tube exchanger, because its bundle slides out, so each surface is seen sooner than with plates', 'A shell and tube exchanger, because it is built stronger, which matters more for food than quick opening', 'A plate exchanger, because it is compact and efficient, and a smaller unit is also quicker to see inside', 'A plate exchanger, because its gasketed plates come apart, so that each surface can be reached and checked'],
      answer: 'A plate exchanger, because its gasketed plates come apart, so that each surface can be reached and checked',
      why: 'A plate exchanger is a stack of thin plates with gaskets: compact, efficient and easy to open and clean, which suits food. It is limited in pressure and sensitive to particles; for high pressure, high temperature or a dirty stream, a shell and tube exchanger is the usual choice.',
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
      q: 'A supplier offers a plate exchanger for a milk cooler. He includes no extra area for fouling: “Clean plates pass on the heat so well that a thin film of deposit does not matter.” What do you answer?',
      options: [
        'Accept: on plates that pass on the heat so well, no deposit will stay, so extra area is not needed',
        'Ask for extra area: the better clean plates pass on the heat, the more the same deposit counts',
        'Accept: the same deposit costs a good and a poor exchanger an equal share of their heat transfer',
        'Ask for a larger flow: fouling slows the flow through the plates, and the heat transfer does not change'
      ],
      answer: 'Ask for extra area: the better clean plates pass on the heat, the more the same deposit counts',
      why: 'A film of deposit adds a fixed resistance to the heat. Clean plates have little resistance of their own, so the same film weighs heavily there: the heat transfer can fall by a quarter or more. That is why designers often add 10 to 25% extra area. Milk does leave deposits.'
    },
    {
      id: 'b28',
      topic: 'heat',
      level: 3,
      source: {
        lesson: 'eng.fluids.lmtd',
        quote: 'A tight approach shrinks the LMTD, so the area must grow.'
      },
      q: 'A heat recovery exchanger can be bought with few, more or many plates. More plates recover more heat. The step from few to more pays back in 2 years, the step from more to many in 10 years. The plant wants each step to pay back within 5 years. What is the best choice?',
      options: [
        'Few plates: that is the cheapest, and extra plates are not worth their price, not even the first ones',
        'Many plates: that recovers the most heat, and the exchanger will run for at least 15 years',
        'The middle size: the first step pays back in time, the last step does not',
        'No exchanger: one of the two steps does not meet the limit of 5 years'
      ],
      answer: 'The middle size: the first step pays back in time, the last step does not',
      why: 'Judge each step on its own. The first pays back in 2 years, so it is allowed. The last takes 10 years and drops out, even if the exchanger lasts 15 years. Each next step costs more plates for less extra heat. Choosing few plates leaves a good step unused.'
    },
    {
      id: 'b29',
      topic: 'heat',
      level: 4,
      source: { lesson: 'eng.fluids.recovery', quote: 'In batch plants the timing rarely fits, so thermal storage, such as a hot water buffer tank, bridges the gap.' },
      kind: 'order',
      q: 'A batch plant wants to recover waste heat between its process steps. Put the steps in the order in which they are taken.',
      items: ['List the hot streams that need cooling and the cold streams that need heating', 'Match the streams that fit in temperature', 'Check at what times each matched stream is available', 'Add thermal storage where the times do not fit', 'After start-up, check that each recovery exchanger is in service and what temperature it reaches'],
      why: 'You cannot match streams before you know them. A match needs the right temperatures and also the right moment; in batch plants the timing rarely fits, and storage such as a hot water buffer tank bridges the gap. The last check is for the typical failure: a recovery exchanger that is bypassed while everyone thinks it works.',
    },
    {
      id: 'b30',
      topic: 'heat',
      level: 4,
      source: {
        lesson: 'eng.fluids.recovery',
        quote: 'When one stops, the other must still run on steam or cooling water.'
      },
      q: 'In a new line the hot product warms the cold feed through a heat exchanger. Of the 200 kW the feed needs, 160 kW comes that way. A 40 kW steam heater does the rest, and a small cooler cools the product further. The exchanger must regularly go out of service for cleaning. What do you advise?',
      options: [
        'Make heater and cooler big enough for the whole job and lay a pipe around the exchanger, so that production can go on',
        'Keep the 40 kW heater: the feed then comes in colder and the process runs slower until the exchanger is back',
        'Keep the design and clean the exchanger in the weekend, since outside cleaning an exchanger does not fail',
        'Choose a 100 kW heater, half of what the feed needs, and leave the cooler as it is'
      ],
      answer: 'Make heater and cooler big enough for the whole job and lay a pipe around the exchanger, so that production can go on',
      why: 'Without the exchanger the feed is 160 kW short and the product stays 160 kW too warm. A 40 kW heater and a small cooler cannot make product then. An exchanger also fails without warning, through a leak or a fault, so cleaning in the weekend does not solve it.'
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
      q: 'A steam trap lets water out of a steam line and holds the steam back. During a plant walk an energy coach sees three things in the steam system. Match each observation to what it most likely is.',
      pairs: [
        [
          'A white, lazy plume from the vent of the condensate tank whenever the heater runs',
          'Flash steam: hot condensate boils off a little as its pressure drops'
        ],
        [
          'A clear, fast jet right at the outlet of a trap, turning white a few centimetres further on',
          'Live steam passing a trap that has failed open'
        ],
        [
          'A heater that heats badly, with bangs in the line and a trap that is cold',
          'A trap stuck closed: the heater floods and slugs of water cause water hammer'
        ]
      ],
      why: 'Hot water that goes to a lower pressure boils off a little: a lazy white plume, normal at a vent. Live steam is invisible until it cools, so a jet that starts out clear points to a trap that stands open. If the trap is stuck closed, the water stays in the heater: poor heating, bangs and a cold trap.'
    },
    {
      id: 'b32',
      topic: 'utilities',
      level: 1,
      source: {
        lesson: 'eng.fluids.steam',
        quote: 'Condensing 1 kg at about 7 bar(g) releases around 2,050 kJ, at a fixed temperature of about 170 °C.'
      },
      q: 'A food plant heats a product to 95 °C with steam at 3 bar(g), which condenses at about 144 °C. A project proposes to use 90 °C water from a heat recovery loop instead, because that heat is free. What is the problem?',
      options: [
        'Hot water carries more heat per kilogram than condensing steam, so the heater would have to be made smaller and cheaper',
        'Hot water loops need a steam trap at the heater, so the project saves no equipment and no maintenance',
        'Water loops are harder to control than steam, so the product would be heated unevenly and the batch would spoil',
        'The water is colder than the target, so it cannot reach 95 °C; it can preheat, and steam must give the last degrees'
      ],
      answer: 'The water is colder than the target, so it cannot reach 95 °C; it can preheat, and steam must give the last degrees',
      why: 'Heat flows from hot to cold. So water at 90 °C cannot get a product to 95 °C. It can preheat, and that is a good use of free heat; the last degrees need steam. Steam also carries far more heat per kilogram than water, not less.'
    },
    {
      id: 'b33',
      topic: 'utilities',
      level: 1,
      source: {
        lesson: 'eng.fluids.steam',
        quote: 'That makes steam compact to distribute and easy to control: the steam pressure sets the heating temperature.'
      },
      q: 'A heater warms fruit puree, which burns onto the wall above 125 °C. Assume the wall is as hot as the condensing steam. Saturated steam can be set at 0.5, 1, 1.5 or 2 bar(g), with saturation temperatures of 111, 120, 127 and 134 °C. The plant wants the fastest heating without burning. Which steam pressure do you set?',
      options: [
        '0.5 bar(g) at 111 °C, the safest setting, with enough heat for the puree',
        '1 bar(g) at 120 °C, the hottest steam that keeps the wall below 125 °C',
        '1.5 bar(g) at 127 °C, because a wall 2 °C above the limit will not burn the puree',
        '2 bar(g) at 134 °C, because a higher pressure gives more heat per kg of steam'
      ],
      answer: '1 bar(g) at 120 °C, the hottest steam that keeps the wall below 125 °C',
      why: 'The steam pressure sets the heating temperature. Heating speed grows with the temperature difference between steam and product, so you want the highest steam temperature that stays under the limit of 125 °C: 1 bar(g), 120 °C. At 0.5 bar(g) the heater works but slower. At 1.5 and 2 bar(g) the wall passes the burning limit and the puree scorches onto it, which fouls the heater and costs a cleaning stop.'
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
      q: 'On the hottest design day the air is 35 °C. The wet bulb temperature, read by a wet thermometer in moving air, is 22 °C. A process needs cooling water of 28 °C. Which options can deliver it on that day? Tick all that apply.',
      options: [
        'An open cooling tower that cools to a few degrees above the wet bulb',
        'A dry cooler with finned coils and a very large surface',
        'A water-cooled chiller set to 28 °C',
        'A dry cooler with finned coils and a bigger fan',
        'A dry cooler in series with a plate exchanger'
      ],
      answers: [
        'An open cooling tower that cools to a few degrees above the wet bulb',
        'A water-cooled chiller set to 28 °C'
      ],
      why: 'A dry cooler cannot go below the air temperature of 35 °C, however large it is, with whatever fan or exchanger. An open tower cools towards the wet bulb of 22 °C, a few degrees above it, so 28 °C is within reach. A chiller can make any temperature at the price of electricity, so it delivers 28 °C too, but where a tower reaches the temperature, the chiller is the wasteful choice.'
    },
    {
      id: 'b35',
      topic: 'utilities',
      level: 2,
      source: {
        lesson: 'eng.fluids.cooling',
        quote: 'A chiller’s COP, coefficient of performance, is cold delivered per unit of electricity, often around 3 to 6 for water-cooled machines.'
      },
      q: 'A new water-cooled chiller delivers the cold the process needs. Its cooling tower was sized for the same number of kilowatts as the cold load, and on the first hot summer days the tower cannot hold the cooling water temperature. Which explanation is right?',
      options: [
        'The tower must reject the cold plus the electricity the chiller used, which ends up as heat, so it was too small',
        'The tower has to reject just the electricity of the chiller, since the cold goes to the process, so it was sized on the wrong figure',
        'An efficient chiller adds no heat of its own, so a tower sized on the cold load should have been enough',
        'A tower loses capacity when the process runs on chilled water, since the chiller makes the outside air more humid'
      ],
      answer: 'The tower must reject the cold plus the electricity the chiller used, which ends up as heat, so it was too small',
      why: 'A chiller takes heat out of the process and adds the electricity of its compressor. Both arrive at the tower as heat. That is often about a quarter more than the cold load. A tower sized on the cold alone is therefore too small, and you notice it on the first hot days.'
    },
    {
      id: 'b36',
      topic: 'utilities',
      level: 2,
      source: {
        lesson: 'eng.fluids.cooling',
        quote: 'A dry cooler blows air over finned coils and can never get below the air temperature.'
      },
      q: 'A process needs 8 °C chilled water all year, made by a chiller. A supplier proposes a dry cooler with a plate exchanger for free cooling in winter. What do you ask the utilities engineer first?',
      options: [
        'How many hours a year the outside air is a few degrees colder than 8 °C, since the dry cooler can carry the load then',
        'What the wet-bulb temperature is in winter, since a dry cooler cools towards the wet bulb of the air',
        'How large the dry cooler is, since a large enough surface lets it cool below the air temperature',
        'Whether the chiller can be removed, since free cooling covers the load in summer too, when the outside air is at its warmest'
      ],
      answer: 'How many hours a year the outside air is a few degrees colder than 8 °C, since the dry cooler can carry the load then',
      why: 'A dry cooler never gets colder than the outside air. For water at 8 °C it must be a few degrees colder outside. The number of hours when that is so decides the saving; for the rest of the year the chiller is still needed. The wet bulb matters for a cooling tower that evaporates water, not for a dry cooler.'
    },
    {
      id: 'b37',
      topic: 'utilities',
      level: 3,
      source: {
        lesson: 'eng.fluids.steamloss',
        quote: 'Dutch plants now also weigh e-boilers and heat pumps against gas; the gas and power prices decide.'
      },
      q: 'A supplier proposes an electric boiler to replace a gas-fired steam boiler: “99% efficient against 88%, so it must be cheaper to run.” What is the best response?',
      options: [
        'Reject it: electricity cannot reach the temperature that is needed to make steam in a boiler',
        'Compare the cost per unit of heat in the steam: electricity usually costs more per unit of energy than gas',
        'Efficiency decides: a boiler that wastes 1% makes steam cheaper than one that wastes 12%, whatever the price of the energy',
        'Accept it if the e-boiler lasts longer, since gas and electricity cost about the same per kWh of energy'
      ],
      answer: 'Compare the cost per unit of heat in the steam: electricity usually costs more per unit of energy than gas',
      why: 'The cost of heat is the energy price divided by the efficiency. 99% instead of 88% saves about 11% of the energy. Per unit of energy, electricity is usually dearer than gas by much more than that. So the electric boiler mainly pays in hours with cheap power, or when gas gets dearer. It can make steam perfectly well.'
    },
    {
      id: 'b38',
      topic: 'utilities',
      level: 3,
      source: {
        lesson: 'eng.fluids.steamloss',
        quote: 'A boiler that cycles on and off at low load wastes too: each restart purges the hot furnace with cold air, and casing losses stay the same at any load.'
      },
      q: 'In summer a plant needs only a small part of the capacity of its two equal steam boilers. Operators prefer to run both at low load, “so that neither works hard”. A manager asks whether that is a good habit. What is the right assessment?',
      options: [
        'Yes: a boiler wears less at low load, and the fuel use follows the steam made, so the fuel use is the same whichever way the load is shared',
        'Yes: a boiler is most efficient at its lowest load, so two boilers at low load burn less fuel than one',
        'It depends on the size of the boilers, since the efficiency of a boiler does not change with its load',
        'No, it costs fuel: heat loss and the air purge at each restart weigh heavily at low load, so one boiler burns less'
      ],
      answer: 'No, it costs fuel: heat loss and the air purge at each restart weigh heavily at low load, so one boiler burns less',
      why: 'At low load a boiler loses as much heat through its casing as at high load. At low load it also keeps switching on and off, and at each restart cold air purges the hot furnace. Two boilers have those losses twice. Run one, keep the other as standby and rotate them.'
    },
    {
      id: 'b39',
      topic: 'utilities',
      level: 4,
      source: {
        lesson: 'eng.fluids.audit',
        quote: 'Avoid double counting between projects that claim the same kWh.'
      },
      q: 'A compressor house uses 1,000,000 kWh a year. Project A repairs leaks and is written up as saving 20%. Project B fits a speed-controlled compressor and is written up as saving 15%, also on today’s use. The energy manager adds them and reports a saving of 35%. What is the best view?',
      options: [
        'Too high: project B saves 15% of what is left after project A, so the real total is below the two claims added',
        'Right: both claims are a percentage of the same yearly use, so they can simply be added up to a total saving of 35%',
        'Too low: the two projects strengthen one another, so the combined saving is more than the 35% that was reported',
        'Right, once both projects have run for a full year, since then the claims have been confirmed by the bills'
      ],
      answer: 'Too high: project B saves 15% of what is left after project A, so the real total is below the two claims added',
      why: 'After project A the use is still 800,000 kWh. Project B saves 15% of that: 120,000 kWh, not 150,000. Together that is 320,000 kWh, so 32% and not 35%. Calculate the second project from the situation after the first, or the report promises more than the bill will show. Waiting a year does not change that.'
    },
    {
      id: 'b40',
      topic: 'utilities',
      level: 4,
      source: {
        lesson: 'eng.fluids.audit',
        quote: 'Fix leaks before sizing a new compressor or boiler, or you buy capacity for losses.'
      },
      q: 'A dairy is choosing a new steam boiler. A survey finds failed steam traps, which let steam escape, and pipes without insulation. Together they waste a large part of the steam. The repairs pay back within a year. There is a choice between a large boiler, for today’s peak, and a smaller one. What is the best plan?',
      options: [
        'Order the large boiler now and repair the traps later: the savings then show up as lower fuel use',
        'Repair the traps now but still order the large boiler, so that a later rise in production is covered',
        'Repair traps and insulation first, measure the new peak and choose the boiler on that, with some margin',
        'Order the smaller boiler now and repair the traps later: it then fits what the plant needs'
      ],
      answer: 'Repair traps and insulation first, measure the new peak and choose the boiler on that, with some margin',
      why: 'Today’s peak also contains the steam that is lost. After the repairs the real demand is lower, and you only know it when you measure again. A boiler for the old peak is too big and runs inefficiently at low load. Ordering the smaller one now is a gamble: it falls short of steam until the repairs are done.'
    },
  ],
};
