// eng.maintenance (EN): Maintenance as 4 topics × 4 levels: strategies, TPM, planning and spares, measuring maintenance.
export default {
  lessons: [
    // Topic: Maintenance strategies
    {
      id: 'eng.maintenance.strategies',
      gist: 'Choose the strategy per asset by what a failure costs; running to failure is fine when failure is cheap, safe and quick to fix.',
      title: 'Four maintenance strategies',
      pre: [
        {
          q: 'On the bottleneck (the step that limits the plant’s output), a cooling pump’s vibration has crept up for months. If its bearing fails, the line stands for days, and the spare takes six weeks to arrive. What is the sensible approach?',
          options: ['Run it until it fails and then react', 'Replace the pump on a fixed date yearly', 'Watch the vibration trend and plan the repair in time', 'Keep running without measuring the vibration'],
          answer: 'Watch the vibration trend and plan the repair in time',
          why: 'The failure is costly and gives warning, so you measure and plan the repair into a stop. Waiting loses days of output, and a replacement by calendar may throw away a pump that is fine.',
        },
      ],
      parts: [
        {
          id: 'reactive',
          title: 'Run to failure',
          teach: [
            'Corrective maintenance, also called run-to-failure or breakdown maintenance: you fix a machine only when it breaks. That is fine when failure is cheap, safe and not on the bottleneck, the slowest step that sets the output of the whole line. Think of a light fitting, or a small motor with a spare on the shelf.\n\nAs a default it’s expensive: an unplanned repair is often quoted at three to five times the cost of the same repair planned, through rush parts, overtime and lost output.',
          ],
          why: ['An unplanned repair costs extra because everything is done in a rush: parts are bought at once, people work overtime, and output is lost while the machine stands. When a failure is cheap and harmless, those extras stay small.'],
          simpler: ['Think of the bulb in a torch you rarely use. You do not check it every week. When it fails you put in a new bulb, which costs little and bothers nobody. Waiting for failure makes sense when failing costs almost nothing.'],
          ask: ['r2'],
        },
        {
          id: 'preventive',
          title: 'Fixed intervals',
          teach: [
            'Preventive maintenance is time- or usage-based: you service or replace at a fixed interval, whatever the condition. Gearbox oil every 4,000 running hours, filters every month, V-belts (rubber drive belts) every year.\n\nIt works for parts that clearly wear out with use. It wastes money when good parts are thrown away, and it carries a risk: every time you open a machine you can bring in a fault, such as dirt or a badly fitted seal.',
          ],
          why: ['A fixed interval does not look at the machine, so you replace on a guess about wear. That works for parts that wear at a steady pace, but it also means opening machines that did not need it.'],
          simpler: ['Think of descaling a kettle on a set date, whatever its state. The kettle stays healthy, but sometimes there was no scale to remove, and every time you take it apart you risk a seal that does not sit right afterwards.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'condition',
          title: 'Measure, then forecast',
          teach: [
            'Condition-based maintenance: you measure the condition and act when it crosses a threshold, a limit agreed in advance. Typical measurements are the vibration level of a bearing, a temperature, or wear particles in the oil.\n\nOn the floor this looks like a technician walking a monthly route with a handheld meter, or wireless sensors on the bearing housings sending a value every hour. You only open the machine when the numbers say so.',
            'Predictive maintenance goes one step further: you use the trend to forecast when the threshold will be crossed, and plan the repair into a planned stop, a moment when the line is down anyway.\n\nIt costs sensors, software and analysis time, so it pays on critical, expensive assets: a press main drive, a bottleneck gearbox, a power transformer. Experts warn about the hype: sensors on everything produce alarms nobody reads. The value lies in someone acting on the trend.',
          ],
          why: [
            'A measurement shows the real state of the part, so you no longer have to guess its wear. The threshold turns that reading into a decision to act.',
            'A trend is a measurement repeated over time. Extending it forward shows when the limit will be hit, which gives you time to order parts and use a stop that was planned anyway.',
          ],
          simpler: [
            'Think of a car tyre. You do not swap it on a fixed date. You look at the tread from time to time and replace the tyre when it is worn past the mark. The measurement decides, not the calendar.',
            'Think of a rain forecast on a weather app. It sees where the rain cloud is heading and tells you when it will reach you, so you leave early or take a coat instead of getting soaked on the road.',
          ],
          pictures: [
            {
              id: 'eng.maintenance.strategies.four',
              alt: 'Table of the four maintenance strategies and when each fits: corrective when failure is cheap and safe, preventive for parts that wear, condition-based over a threshold, predictive for critical assets.',
            },
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'choose',
          title: 'Choose per asset',
          teach: [
            'You choose a strategy per asset and per failure mode, the specific way something fails (a worn bearing, a burnt winding). This logic is called RCM (reliability-centred maintenance); it grew out of aviation in the 1960s and 1970s: for each failure mode you ask what the failure costs and which task, if any, is worth doing.\n\nGood plants are often quoted at 85% or more of their maintenance hours as planned work. A sharp question: what share of last month’s hours was planned, and which assets ate the unplanned hours?',
          ],
          why: ['Failures differ in cost and in warning signs, so no single strategy fits every machine. Matching the effort to each asset and failure mode spends money where a failure hurts.'],
          simpler: ['Think of the upkeep of a house. The smoke detector gets a push on its test button, the roof gets a look after a storm, and a chipped tile is simply replaced when someone notices. Each part gets the care that fits what its failure would cost.'],
          example: {
            kind: 'worked',
            text: 'A stamping plant has two candidates. First, the main gearbox of the bottleneck press: €60,000 new, 10 weeks delivery. Running it to failure would stop the plant for weeks: unacceptable.\n\nA preventive overhaul (taking it apart and rebuilding it) every 2 years costs €25,000 and opens a healthy gearbox. A monthly vibration route (a technician measuring each machine on a fixed round, €3,000 a year) plus quarterly oil analysis (€400 a year) spots bearing damage months early; a bearing swap in a planned weekend costs €4,000. Choice: condition-based.\n\nSecond, the conveyor motors on the packing line: €400, spares in stock, 15 minutes to swap. Choice: run to failure.',
          },
          model: { id: 'eng.maintenance.strategies.choose', after: 0 },
          ask: ['r0'],
        },
      ],
      said: 'What engineers say: “That gearbox is on the bottleneck with ten weeks delivery. We’re not running that to failure, put it on the vibration route.”',
      recall: [
        {
          q: 'Last month a team worked 1,200 hours, of which 300 were unplanned breakdown work. How big was the planned share, compared with the 85% often quoted for good plants?',
          options: ['Higher: about 95% of the hours were planned', 'Lower: about 75% of the hours were planned', 'The same: about 85% of the hours were planned', 'It cannot be compared without the cost of the jobs'],
          answer: 'Lower: about 75% of the hours were planned',
          why: '(1,200 − 300) / 1,200 = 75% planned, ten points under the 85% often quoted for good plants.',
        },
        {
          q: 'A plant wants to replace some parts at fixed times, before they fail. For which part does that work best?',
          options: ['A PLC input card (electronics in the machine’s control cabinet)', 'A V-belt that wears and stretches steadily', 'A frequency inverter (the electronic box that sets a motor’s speed)', 'A light curtain (a row of light beams that stops the machine when someone reaches in)'],
          answer: 'A V-belt that wears and stretches steadily',
          why: 'A belt stretches and wears a little each day, so you know roughly when it is worn out. Electronics mostly fail out of the blue. A new box can fail tomorrow, so replacing it on time does not help.',
        },
        {
          q: 'A plant lets some parts simply run until they break. For which part is that a sensible choice?',
          options: ['The drive of the machine the whole line waits for', 'The brake of a machine that people stand under', 'A lamp in the corridor that you replace in five minutes', 'A gearbox with a delivery time of six months'],
          answer: 'A lamp in the corridor that you replace in five minutes',
          why: 'With such a lamp, preventing it costs more than the failure itself, and nobody is in danger. With the brake someone can get hurt. With the drive and the gearbox one failure costs hours to months of production. There you want to be ahead of the failure.',
        },
        {
          q: 'A sensor measures the vibration of a pump each day. Approach 1 repairs as soon as the vibration goes over a limit. Approach 2, predictive maintenance, does something extra with the same readings. What?',
          hint: 'You have a whole series of readings. What can you do with them, besides seeing whether the limit has been reached?',
          options: ['Work out roughly when the limit will be reached', 'Nothing extra: they are two names for the same thing', 'Have engineers take the readings', 'Replace the pump on a fixed date'],
          answer: 'Work out roughly when the limit will be reached',
          why: 'If the vibration rises a little each week, you can extend the line: in six weeks it will be there. So you plan the repair in a quiet week. Approach 1 is called condition-based maintenance; there you only find out once the limit is reached.',
        },
      ],
      practice: [
        {
          q: 'A plant replaces parts on a fixed date, worn or not. What are the drawbacks? Select all that apply.',
          kind: 'all',
          options: ['Sensors are needed to follow the bearings', 'You throw away parts that are still good', 'You act when the machine has already broken down', 'Opening the machine can bring in dirt or a fitting error'],
          answers: ['You throw away parts that are still good', 'Opening the machine can bring in dirt or a fitting error'],
          why: 'The calendar does not know how worn something is, so you often replace too early. And each time you open a machine, something can go wrong. Sensors belong to maintenance based on condition. Waiting until it breaks is the very opposite of a fixed date.',
        },
        {
          q: 'When do you start work on a machine? Maintenance knows four ways to decide that. For each way, what is the sign to begin?',
          kind: 'match',
          pairs: [
            ['Corrective', 'The machine is broken'],
            ['Preventive', 'It is the planned date, or the running hours are reached'],
            ['Condition-based', 'A reading goes over the agreed limit'],
            ['Predictive', 'A calculation says it will go wrong in a few weeks'],
          ],
          why: 'Waiting until something breaks is fine for a cheap lamp. A fixed date is simple, but you replace good parts too. Measuring prevents that, and with a forecast you can also pick a quiet moment. The worse a failure, the more that pays.',
        },
      ],
      situation: {
        scene: 'You’re at a food plant. The maintenance manager wants to put wireless vibration sensors on all 140 motors, at €900 per sensor (€126,000) plus a software subscription. “Predictive is the future,” he says.',
        ask: 'What do you ask before the budget goes to the plant manager?',
        model: 'Which of these 140 motors would actually hurt us if they failed: which are on the bottleneck, or have no spare? What caused our downtime last year, and how much of it was motors at all? I’d rather start with the 15 most critical assets, prove the value there, and leave the cheap motors with spares on run-to-failure.',
        rubric: ['Asks for criticality: which assets really matter if they fail', 'Asks what actually caused downtime last year', 'Proposes starting small on critical assets and proving the value'],
      },
      sayIt: 'Explain to a plant manager in 60 seconds the four maintenance strategies and why you don’t pick one for the whole plant.',
      terms: [
        {
          term: 'Corrective maintenance',
          def: 'Run-to-failure: deliberately fixing only after a breakdown. Broader (EN 13306): any repair after a fault has been recognised.',
        },
        {
          term: 'Preventive maintenance',
          def: 'Servicing or replacing at fixed time or usage intervals, whatever the condition.',
        },
        {
          term: 'Condition-based maintenance',
          def: 'Acting when a measured condition crosses a threshold.',
        },
        {
          term: 'Predictive maintenance',
          def: 'Using the trend of a measurement to forecast when the threshold will be crossed, and planning the repair.',
        },
        {
          term: 'RCM',
          def: 'Reliability-centred maintenance: choosing a task per failure mode based on its consequences.',
        },
      ],
    },
    {
      id: 'eng.maintenance.failure',
      gist: 'Only about 11% of components wear with age; replacing a randomly failing part on schedule does not reduce failures and can raise them.',
      title: 'How equipment really fails',
      pre: [
        {
          q: 'People often think: the older a part, the more often it fails. At United Airlines it turned out in 1978 that this is not true for by far most aircraft parts. What share did fail more often because of age?',
          options: ['About 85–95%', 'About 10–20%', 'About 60%', 'About 40%'],
          answer: 'About 10–20%',
          why: 'Only about 11% really wore out over the years. The rest failed at a random moment, or shortly after fitting. So replacing such parts by age does not help. The study is by Nowlan and Heap.',
        },
      ],
      parts: [
        {
          id: 'bathtub',
          title: 'The bathtub curve',
          teach: [
            'The textbook picture is the bathtub curve: a graph of failure rate against age. First many failures (infant mortality: failures soon after installation, from assembly errors or bad parts), then a long flat period of random failures, then rising wear-out as the part gets old.\n\nThe textbook suggests all equipment looks like this. It doesn’t.',
          ],
          why: ['A new part can hide defects or be fitted badly, so early failures are common; after that, chance and wear take over. Plotting the failure rate against age shows these three phases as a bath-shaped curve.'],
          simpler: ['Think of a new pair of shoes. In the early days a bad seam or a loose sole shows up. Then they last a long time without trouble, until the soles finally wear thin. A life has early trouble, a calm stretch and a worn-out end.'],
          model: { id: 'eng.maintenance.failure.bathtub', after: 0 },
          ask: ['r4'],
        },
        {
          id: 'patterns',
          title: 'Six failure patterns',
          teach: [
            'Nowlan and Heap (United Airlines, 1978) found six patterns. Only about 11% of components showed wear-out with age. The other 89% did not: for about 68% most failures came early in life, after installation or overhaul, and then the chance stayed constant; most of the rest had a constant chance throughout, whatever their age.\n\nWhat wears with age is what rubs, cuts or carries load: tyres, brake pads, cutting tools, belts, liners. Electronics, hydraulics and complex assemblies mostly fail at random.',
          ],
          why: ['Parts that rub, cut or carry load lose material at a steady pace, so age predicts their end. Electronics and complex assemblies fail from sudden causes, so an old one is no likelier to fail than a young one.'],
          simpler: ['Think of a pencil and a ceramic mug. A pencil gets shorter with every line you write, so its age tells you when it will be finished. A mug can crack on any day, new or old, from a knock, so its age says little.'],
          model: { id: 'eng.maintenance.failure.patterns', after: 0 },
          ask: ['r3', 'c0'],
        },
        {
          id: 'induced',
          title: 'Failures caused by the work',
          teach: [
            'The consequence: replacing a randomly failing part on a schedule does not reduce failures. It can increase them, because every intervention risks infant mortality: a seal fitted wrongly, dirt in the hydraulics, a misaligned coupling (the two shafts not exactly in line).\n\nEngineers call this maintenance-induced failure. You see it in the data as a cluster of breakdowns in the first days or weeks after a service.',
          ],
          why: ['Every time a machine is opened there is a new chance of a fitting error or dirt getting in. If the part had no wear pattern to begin with, replacing it mostly adds that risk instead of removing one.'],
          simpler: ['Think of a watch that ran fine and is opened anyway. Dust can get in, or a small part can be pressed back crookedly. A watch that worked can end up worse than it was before you touched it.'],
          ask: ['r2'],
        },
        {
          id: 'weibull',
          title: 'Weibull: reading the shape',
          teach: [
            'Engineers check the pattern with a Weibull analysis: a statistical fit on the ages at which parts failed. The key output is the Weibull β (beta), the shape factor.\n\nβ below 1: early failures; fix installation and quality. β around 1: random; use condition monitoring or design it out. β above 1, and especially above 3: wear-out; time-based replacement makes sense, with the interval taken from the data.',
          ],
          why: ['Weibull fits a curve to the ages at which parts failed. Its shape factor tells you whether the failure chance falls, stays level or rises with age, and so whether age is of any use for planning.'],
          simpler: ['Think of when people walk out of a cinema during a film. If many leave in the first minutes, something was wrong from the start. A steady trickle all through has no particular cause. A rush near the end is the natural finish. The shape factor reads failure ages in the same way.'],
          pictures: [
            {
              id: 'eng.maintenance.failure.beta',
              alt: 'Table: a Weibull β below, around and above 1 means early failure, random failure or wear-out, each with its own approach.',
            },
          ],
          model: { id: 'eng.maintenance.failure.weibull', after: 0 },
          ask: ['r1'],
        },
        {
          id: 'thin',
          title: 'Thin data and a sharp question',
          teach: [
            'Experts argue whether airline results hold in a factory; later studies in navies and industry found a similar picture.\n\nThe practical trap is thin data: a Weibull fit needs failure ages, and many CMMS histories (the maintenance database) don’t record them. With fewer than about 5 to 10 failures the β is shaky. A sharp question: when did each failure happen, counted from the last time the part was replaced?',
          ],
          why: ['The fit needs failure ages, and each failure counted from the last replacement is one data point. With little data the curve can swing from one extreme to another.'],
          simpler: ['Think of tossing a coin. With little data you cannot tell a fair coin from a rigged coin, because the result swings from run to run. Only with many tosses does a steady picture appear.'],
          example: {
            kind: 'worked',
            text: 'A packaging plant replaces the bearings in all 24 servo axes (the motor-driven moving parts of its machines) every 12 months: 24 × €750 = €18,000 a year. Before the programme there were 6 bearing failures a year. After it there were 9, and 5 of those happened within two weeks after a replacement.\n\nA Weibull fit on the old data gives β = 1.0: random failure, not wear-out. The plant stops the yearly swap, puts the 6 critical axes on a monthly vibration check, and trains the technicians on bearing fitting. Next year: 3 failures.',
          },
          ask: ['r0'],
        },
      ],
      said: 'What engineers say: “Half of our breakdowns come in the week after the preventive service. We’re not preventing failures, we’re causing them.”',
      recall: [
        {
          q: 'In the 1970s, aviation found that many parts do not fail because of their age. A food plant manager says that means nothing for factories and keeps the fixed replacement intervals. What is the best reply?',
          options: ['The percentages carry over as they are, so drop the fixed intervals right away', 'Agreed: aviation says little about plants, so the intervals stay as they are', 'Later research in industry found a similar picture, so test that on your data', 'Research in food plants is needed first, so no interval changes until it exists'],
          answer: 'Later research in industry found a similar picture, so test that on your data',
          hint: 'Think about what could settle it for this plant.',
          why: 'Studies in navies and industry later found a similar picture, so the aircraft result cannot simply be dismissed or copied. The plant’s own failure ages are what settle it.',
        },
        {
          q: 'Your bearings fail after 8,000 hours on average. The failure data give a shape factor of 3.5; above 1 means that the chance of failure rises with age. Which approach fits?',
          options: ['Fit them better, because most bearings fail young', 'Run them until they fail, because age says nothing', 'Replace them at about 5,000 hours, before most of them fail', 'Replace them at 8,000 hours, because that is the average'],
          answer: 'Replace them at about 5,000 hours, before most of them fail',
          why: 'At 3.5 it is clearly wear, so replacing in time makes sense. If you wait for the average, about half have already failed. How much earlier exactly, you get from the data. Below 1 it is the new ones that fail, often because of fitting mistakes. This calculation is called a Weibull analysis.',
        },
        {
          q: 'A machine was running well. As planned, it was opened up and got a new bearing. Two days later it stops. What is the most likely cause?',
          hint: 'Before the maintenance it went well. What has changed since then?',
          options: ['The bearing was fitted askew or dirt got in', 'The new bearing has worn out from age', 'The machine is measured too often', 'The operators run the machine too slowly'],
          answer: 'The bearing was fitted askew or dirt got in',
          why: 'Only one thing has changed: someone worked on it. Each time you open a machine there is a chance of a mistake. So leave a machine that runs well closed if you can. Failures shortly after a start or after maintenance are called infant mortality.',
        },
        {
          q: 'A plant has a hundred identical circuit boards in its machines. New ones fail as often as old ones: it is chance. The manager wants to replace them every year from now on. What do you say?',
          options: ['Do it even more often, then fewer will fail', 'It does not help: a new one fails just as easily', 'No need: you notice well beforehand that one is failing', 'Do it just before the end of their life'],
          answer: 'It does not help: a new one fails just as easily',
          why: 'You take out a good board and put back one with exactly the same chance. That costs money and brings nothing. Replacing by age only works if a part wears. Here you are better off keeping a spare in stock.',
        },
        {
          q: 'For many parts you can draw how often they fail, from new to old. The line starts high, becomes low and flat, and rises again at the end. Which causes go with those three stretches, from young to old?',
          kind: 'order',
          items: ['Mistakes in making or fitting', 'Chance: now and then one fails', 'Wear from long use'],
          why: 'A fitting mistake usually shows up soon. A part that survives that first period can last for years and at most fails by chance. Until the material wears out. The line looks like a bathtub and is therefore called the bathtub curve.',
        },
      ],
      practice: [
        {
          q: 'You are making a maintenance plan. Some parts you want to replace after a fixed number of hours, just before they are worn out. For which parts does that make sense? Select all that apply.',
          kind: 'all',
          options: ['The brake pads of a forklift', 'The electronics in a controller', 'The cutting tools of a lathe', 'The drive belt of a fan'],
          answers: ['The brake pads of a forklift', 'The cutting tools of a lathe', 'The drive belt of a fan'],
          why: 'What rubs or cuts wears a little per hour, so its age tells you when it is worn out. A circuit board usually fails at a random moment, old or new. If you replace it on schedule, you swap a good one for a new one that may just as well fail tomorrow.',
        },
      ],
      situation: {
        scene: 'You’re at a water company. Their maintenance plan overhauls (strips and rebuilds) every pump every two years. Pump failures have not gone down in five years, and the overhaul budget is €400,000 a year.',
        ask: 'What do you ask the asset manager?',
        model: 'When do the failures happen relative to the last overhaul: early, at random, or near the end of the two years? If they cluster just after an overhaul, we’re introducing faults. If they’re spread evenly, the two-year interval isn’t buying us anything. Can we put the failure dates next to the overhaul dates for the last five years?',
        rubric: ['Asks when failures happen relative to the last overhaul', 'Names the possibility of maintenance-induced failures', 'Proposes analysing failure history against intervention dates'],
      },
      sayIt: 'Explain to a maintenance manager in 60 seconds why replacing parts on a schedule doesn’t always reduce breakdowns.',
      terms: [
        {
          term: 'Bathtub curve',
          def: 'Early failures, then a flat random period, then wear-out; true for only some equipment.',
        },
        {
          term: 'Infant mortality',
          def: 'Early failures caused by defects, installation or maintenance errors, with a falling failure rate (beta below 1).',
        },
        { term: 'Random failure', def: 'Failure with about the same chance at any age.' },
        {
          term: 'Wear-out',
          def: 'Failures that cluster around an age, with a rising failure rate (beta above 1); only here can fixed replacement help.',
        },
        {
          term: 'Maintenance-induced failure',
          def: 'A failure caused by the maintenance work itself, such as a badly fitted seal.',
        },
        {
          term: 'Weibull β',
          def: 'Shape factor: below 1 early failure, about 1 random, above 1 wear-out.',
        },
      ],
    },
    {
      id: 'eng.maintenance.condition',
      gist: 'The P-F interval runs from a measurable developing fault to functional failure; set the inspection interval shorter, usually half, or you miss the window.',
      film: 'eng.maintenance.condition',
      figure: 'eng.maintenance.pf',
      title: 'Condition monitoring',
      pre: [
        {
          lintOk: 'The last warning sign, on purpose next to touch and sound: the question ranks four ways to notice by how early they are.',
          q: 'The ball bearing of a pump has its first small pit. What usually notices that earliest?',
          options: ['A hand that feels whether the housing is warm', 'A technician who hears a new noise', 'A sensor that measures the vibration', 'An operator who sees smoke rise'],
          answer: 'A sensor that measures the vibration',
          why: 'A small pit in the bearing gives a tap with each turn. A sensor feels that weeks to months before you hear it. Heat comes only when there is much friction, and smoke when it is too late.',
        },
      ],
      parts: [
        {
          id: 'pf',
          title: 'The P-F interval',
          teach: [
            'The P-F interval is the key idea of condition monitoring. P is the point where a developing failure becomes detectable; F is the functional failure, when the machine no longer does its job.\n\nYour inspection interval must be shorter than the P-F interval, usually half of it, or you will miss the window. With a P-F interval of 10 weeks you measure at least every 5 weeks.',
            'Each method sees the same defect at its own moment. In the figure, a motor bearing’s typical order is: ultrasound 12 weeks before F, vibration 10, oil analysis 6, thermography 4, a hand on the housing 1.\n\nSo the P-F interval depends on the method. With vibration (10 weeks) and a route every 12 weeks, an inspection falls inside the window about 10 / 12 = 83% of the time. One bearing in six still breaks down.',
          ],
          why: [
            'A fault grows from its first measurable sign to a failure, and the machine does not drop out at once. The time in between is your window, so you must look inside it.',
            'A failing bearing changes in turn: first sound above hearing, then vibration, then wear particles in the oil, then heat. Each method sees its own change, so each sees the defect at another distance from failure.',
          ],
          simpler: [
            'Think of a river rising after heavy rain. From the moment the water starts to climb until it floods the road there is a window of hours. If you look at the water level less often than that window lasts, you can miss it.',
            'Think of a bad tooth. An X-ray at the dentist sees the problem long before it hurts, a cold drink warns you later, and heavy pain comes at the end. Each way of checking notices the same problem at its own moment.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'vibration',
          title: 'Vibration, heat and oil',
          teach: [
            'Vibration analysis: a sensor on the bearing housings. It finds imbalance, misalignment, looseness, bearing damage and gear wear, each at its own frequency in the spectrum (the vibration split out by frequency). Levels are in mm/s RMS, a kind of average vibration speed.\n\nFor a medium-sized machine (15 to 300 kW) on a rigid base, ISO 10816-3 (now ISO 20816-3) sets 2.8 mm/s as the limit for long-term running, a warning, and 4.5 mm/s as the level where damage becomes likely: act.',
            'Thermography: an infrared camera shows hot spots: loose electrical connections, overloaded cables, unbalanced phases, blocked coolers. Cabinets must be scanned under load, at least 40% of normal current. A connection over 15 °C hotter than the same one on the other phases needs action soon.\n\nOil analysis: a lab tests a sample from a gearbox or hydraulic unit for wear metals (iron, copper), particles, water and viscosity. On slow gearboxes it often sees wear before vibration does.',
          ],
          why: [
            'A healthy machine shakes smoothly. A damaged bearing, loose bolt or bent shaft adds pulses at a rate tied to the shaft speed and the faulty part, so splitting the shaking by frequency points at the cause.',
            'A loose connection has more electrical resistance, so it turns more current into heat than its neighbours. Wear in a gearbox sheds metal into the oil, so a sample records what has been grinding.',
          ],
          simpler: [
            'Think of an orchestra. When an instrument plays out of tune, you can pick out its note among all the others. Splitting vibration by frequency lets you pick out the note of the part that is failing.',
            'Think of a plug that fits badly in a socket. It gets warm where the contact is poor, and a heat camera shows that. Oil works like the dust in a vacuum cleaner bag: what you find in it tells you what has been wearing away.',
          ],
          film: true,
          ask: ['r1'],
        },
        {
          id: 'ultrasound',
          title: 'Ultrasound and sharp questions',
          teach: [
            'Ultrasound: a detector listens at 20 to 100 kHz, far above human hearing. It finds compressed-air leaks, under-greased bearings and partial discharge (small sparks inside insulation) in medium-voltage switchgear.\n\nOne 3 mm air leak at 7 bar wastes about 4 kW of compressor power: €2,000 to €5,000 a year around the clock, at 6 to 14 cents per kWh. A sharp question: who reads the measurements, and how many alarms last month led to a work order?',
          ],
          why: ['Escaping air, a dry bearing and electrical sparks all hiss or crackle at a very high pitch. Ultrasound travels in a narrow beam, so a detector can find the source even in a noisy hall.'],
          simpler: ['Think of a dog whistle. You hear nothing, but a dog does. An ultrasound detector hears the high hiss of a leaking air line far above our hearing, even when the hall is loud.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'trend',
          title: 'A rising pump',
          example: {
            kind: 'faded',
            text: 'Monthly vibration route, cooling-water pump on the bottleneck: January 1.8 mm/s, February 1.9, March 2.6, April 3.4, with a bearing defect frequency showing in the spectrum. The action level is 4.5 mm/s. A new bearing costs €350 and has one week delivery; the next planned stop is in mid-May.',
            ask: 'How fast is the level rising, roughly when will it pass 4.5 mm/s, and what do you do now?',
            reveal: 'From February to April it rose 1.5 mm/s in two months: about 0.8 a month. (4.5 − 3.4) / 0.8 = 1.4 months, so in about six weeks.\n\nThe planner orders the bearing now and books four hours in the mid-May stop. Compare a breakdown: the pump seizes on a Friday night and the line stands for most of the weekend. If the trend speeds up, shorten the route for this pump to every two weeks.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “It went from 1.9 to 3.4 in two months and you can see the outer race frequency. Order the bearing, we swap it in the May stop.”',
      recall: [
        {
          q: 'A cooling-water pump still runs and sounds normal, but gives too little water for the process, so the product runs warm. Has the pump failed yet?',
          options: ['Not yet, because the pump simply keeps on turning', 'It is just starting to, as a sign now shows', 'It cannot be told yet, as the pump’s fault is unproven', 'Yes, it has failed: it no longer does its job'],
          answer: 'Yes, it has failed: it no longer does its job',
          hint: 'Ask what the process needs from this pump.',
          why: 'The failure is there as soon as the machine no longer does its job, even if it still runs. On the P-F line that point is called F. Before it, at P, the starting fault could already have been measured.',
        },
        {
          q: 'In an electrical cabinet a wire is slightly loose. When current flows, that spot gets hot. How does an authorised technician best find it, before things go wrong?',
          options: ['With a sample of the oil', 'With a thermal camera, while the installation runs', 'With a vibration meter on the cabinet', 'With the naked eye, once the power is off'],
          answer: 'With a thermal camera, while the installation runs',
          why: 'The heat is only there when current flows. Then the loose spot lights up in the picture. With the power off everything is cold and the wire often looks normal. This method is called thermography. Only people trained for it may work near live parts.',
        },
        {
          q: 'In a noisy hall compressed air is leaking away somewhere. Such a leak hisses, but at a pitch people can hardly hear. What do you use to find the leak most easily?',
          options: ['A thermal camera', 'A sample of the oil', 'A meter for vibrations in the machine', 'A device that hears very high tones'],
          answer: 'A device that hears very high tones',
          why: 'The noise of the hall is mostly low tones, the hissing is very high. The device listens above the noise and so points to the spot. This is called ultrasound. Compressed air is expensive to make, so closing a leak soon pays for itself. So the leak does whistle, just not for your ears.',
        },
        {
          q: 'Oil samples from a slow gearbox show wear metal rising for three months, while its vibration is still normal. What does that suggest?',
          options: ['The vibration reading is right, so the oil result is a mistake', 'Wear has started: plan an inspection and watch the trend', 'Nothing yet: act when the vibration passes 4.5 mm/s', 'The gearbox must be replaced at once'],
          answer: 'Wear has started: plan an inspection and watch the trend',
          why: 'On slow gearboxes oil often sees wear before vibration does, so rising wear metal is an early sign you can plan around.',
        },
      ],
      practice: [
        {
          q: 'A technician can look into a machine in four ways without opening it. Which problem does each way find best?',
          kind: 'match',
          pairs: [
            ['Vibration analysis', 'A rotating part that is damaged or not in line'],
            ['Thermography', 'A loose wire in a cabinet, which gets hot'],
            ['Oil analysis', 'Gears that are wearing down'],
            ['Ultrasound', 'Air escaping from a pipe somewhere'],
          ],
          why: 'Look at what the problem gives off. Something that turns out of line vibrates. A poor contact gets warm. Wearing gears leave metal particles in the oil. And escaping air hisses at a very high pitch, which an ultrasound meter can hear.',
        },
        {
          q: 'A bearing in a motor slowly fails: first a small scratch, then metal flakes off, and in the end it gets hot. What notices the problem first, and what last? Put them in order.',
          kind: 'order',
          items: ['A device that hears very high tones', 'A sensor that measures vibrations', 'An oil sample in which you look for metal', 'A thermal camera', 'Your hand on the motor housing'],
          why: 'A scratch first makes a very high sound and then starts to vibrate. Only when metal comes loose do you find it in the oil. Heat comes late: a camera sees it before your hand feels it. The sooner you know, the more calmly you plan the repair.',
        },
      ],
      situation: {
        scene: 'You’re at a plant after a fire in a low-voltage distribution cabinet (the cabinet that splits the power to the machines). The plant manager says: “We did a thermography scan last year, nothing was found.”',
        ask: 'What do you ask about that scan?',
        model: 'Was the scan done under normal load, or during a quiet period or a stop? A loose connection only heats up when current flows. Were the cabinet doors opened so the camera could see the connections? And who looked at the images and set the action limits?',
        rubric: ['Asks whether the scan was done under load', 'Asks whether the connections were actually visible to the camera', 'Asks who interpreted the results and with what criteria'],
      },
      sayIt: 'Explain to a technician in 60 seconds what the P-F interval is and why it decides how often you measure.',
      terms: [
        {
          term: 'P-F interval',
          def: 'Time between the first detectable sign of failure (P) and the failure itself (F).',
        },
        {
          term: 'Vibration analysis',
          def: 'Measuring vibration to find imbalance, misalignment, looseness and bearing or gear damage.',
        },
        {
          term: 'Thermography',
          def: 'Infrared imaging to find hot spots, mostly electrical.',
        },
        {
          term: 'Oil analysis',
          def: 'Lab test of an oil sample for wear metals, particles, water and viscosity.',
        },
        {
          term: 'Ultrasound',
          def: 'Listening above human hearing (20–100 kHz) for air leaks, dry bearings and electrical discharge.',
        },
      ],
    },
    {
      id: 'eng.maintenance.pmreview',
      gist: 'Review your PM plan task by task: which failure mode does the task address? Keep it, drop it, change its interval or convert it.',
      title: 'Reviewing a PM plan',
      pre: [
        {
          q: 'The maintenance plan says: “Inspect gearbox, monthly.” One technician looks at the oil, the other listens to the bearings, and both write down “good”. Which change helps the most?',
          options: ['Stating in the task how often and how long to inspect it', 'Stating in the task which fixed technician does the box', 'Stating in the task which parts to go past and tick off', 'Stating in the task what to measure and at which value to act'],
          answer: 'Stating in the task what to measure and at which value to act',
          why: 'Now each technician decides for himself what “inspect” means, and nobody can see whether “good” is right. State which defect you look for, what you measure and which limit applies. A list of parts looks similar, but then everyone still ticks off on his own judgement. Without a limit, a fixed technician has just his feeling too.',
        },
      ],
      parts: [
        {
          id: 'review',
          title: 'Review the plan you have',
          teach: [
            'PM optimisation (PMO) reviews the PM plan you already have, task by task. The first question per task: which failure mode does this prevent or detect?\n\nMost plans grew from the OEM manuals (OEM: original equipment manufacturer, the machine builder) plus a task added after every incident. OEM intervals are written for an average customer and protect the builder too. Reviews often find tasks that address no credible failure mode, or that duplicate another task.',
          ],
          why: ['Most PM plans grow by addition: a task from the manual, a task after each incident, and nobody asks what it prevents. Asking which failure mode a task addresses exposes tasks that prevent nothing or repeat another.'],
          simpler: ['Think of a drawer full of old cables and chargers. Many were bought for a particular device and then forgotten. If you pick up each cable and ask which device it belongs to, you see which ones can go.'],
          ask: ['r0'],
        },
        {
          id: 'outcomes',
          title: 'Keep, delete, change, convert',
          teach: [
            'Each task gets one of four outcomes: keep, delete, change the interval, or convert. Converting means a time-based replacement becomes a condition check, or a simple check moves to the operators’ CILT round.\n\nThe interval follows from how the part fails: a condition check at about half the P-F interval (the time from a detectable fault to failure), a fixed replacement only for wear-out. Protective devices that fail unseen need a test, not an inspection: a failure-finding task.',
          ],
          why: ['How a part fails decides which check can catch it: wear shows up over time, a hidden fault needs a test. So the right interval follows the failure, not the habit.'],
          simpler: ['Think of the subscriptions on your phone. You look at each and keep some, cancel others, move some to a cheaper plan, or swap them for an app that does the job better.'],
          model: { id: 'eng.maintenance.pmreview.outcomes', after: 0 },
          ask: ['r1'],
        },
        {
          id: 'goodtask',
          title: 'A task you can judge',
          teach: [
            'A good task is specific: what to measure, where, with which tool, and the acceptance criterion, the value that tells you whether the result is good. “Measure vibration on both motor bearings, act above 4.5 mm/s” is a task. “Inspect pump” is not.\n\nWatch the find rate: the share of executions that found something to fix. A wear check that found nothing in 50 runs may be too frequent. A test on a safety device may rightly find nothing for years.',
          ],
          why: ['A task that names what to measure, where, with which tool and which value is bad can be done the same way by anyone and judged afterwards. The find rate shows whether it ever catches anything.'],
          simpler: ['Think of the instruction “make the room tidy” against “put the books on the shelf above the desk”. The tidy instruction can be done in many ways and nobody can tell whether it worked. The shelf instruction you can check at a glance.'],
          ask: ['r4'],
        },
        {
          id: 'pmo',
          title: 'PMO or full RCM',
          teach: [
            'PMO and full RCM differ in where they start. RCM starts from the functions of the asset and works down to failure modes, the route the standard SAE JA1011 sets out; thorough but slow. PMO starts from the tasks you have: faster, but it can miss failure modes nobody ever wrote a task for.\n\nMany plants use RCM for the few class A assets, or for a new line, and PMO for the rest.',
          ],
          why: ['RCM works top-down from what the asset must do, so it finds failure modes nobody thought of, but it takes long. PMO works bottom-up from existing tasks, so it is quick but can miss what no task covers.'],
          simpler: ['Think of proofreading a long report. You can read every page word by word, which takes long but misses nothing, or you can reread only the chapters you already know are weak, which is quick but may leave a typo in a chapter you trusted.'],
          ask: ['r3'],
        },
        {
          id: 'statutory',
          title: 'Tasks that must stay',
          teach: [
            'Some tasks can never go: a statutory inspection, a check the law requires, such as on lifting gear or pressure vessels. Warranty conditions can also bind you for a while.\n\nDeleting tasks feels risky, and nobody gets blamed for doing too much PM. So write down per task why it changed, and watch breakdowns on those assets for a few months. A sharp question: which failure mode does this task address, and what did its last ten executions find?',
          ],
          why: ['Some tasks exist because of the law or a warranty, so a low find rate says nothing about their value. Writing down why each task changed makes a mistake visible before it gets expensive.'],
          simpler: ['Think of the fire extinguisher on a corridor wall. It may hang for years without being used, yet the rules require it, and nobody takes it down because it has never put out a fire.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'example',
          title: 'A packaging line review',
          example: {
            kind: 'faded',
            text: 'A packaging line has 420 PM tasks taking 1,600 hours a year. The review finds 90 tasks (380 hours) that address no failure mode or duplicate another task. Another 60 tasks (300 hours) replace randomly failing parts on a fixed schedule; turning them into condition checks would take 100 hours a year. 30 tasks are statutory inspections.',
            ask: 'How many hours a year does the review free, what share of the plan is that, and what happens to the 30 statutory tasks?',
            reveal: 'Deleted: 380 hours. Converted: 300 − 100 = 200 hours saved. Total 580 hours, 580 / 1,600 = 36% of the plan.\n\nThe 30 statutory inspections stay, whatever their find rate. The freed hours go first to the PMs that were slipping and to root cause work on the worst assets, not straight out of the budget.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Half these tasks came from the manual in 2009 and nobody ever asked what they prevent.”',
      recall: [
        {
          q: 'A plant has 250 preventive jobs. You find 40 that prevent or detect no fault at all, and 15 that duplicate another job. About what share can go?',
          options: ['About 6%', 'About 16%', 'About 22%', 'About 55%'],
          answer: 'About 22%',
          why: '(40 + 15) / 250 = 22%: both groups can go. The 55 is a number of tasks, not a percentage.',
        },
        {
          q: 'A preventive job of 2 hours is planned every month on each of 30 pumps. After a review of the plan that becomes every quarter. How do the hours for this job change?',
          options: ['The hours stay the same, just spread differently', 'The hours are cut by a quarter', 'The hours are cut by half', 'The hours are cut by two thirds'],
          answer: 'The hours are cut by two thirds',
          why: 'Twelve runs a year become four, so two thirds of the hours are freed: 480 of the 720 hours.',
        },
        {
          lintOk: 'A fixed yearly swap sounds like something to leave alone; the lesson puts such a replacement up for review.',
          q: 'A plant is cleaning up its list of preventive jobs. These four jobs have found nothing in recent years. Which one stays on the list all the same?',
          options: ['The yearly inspection of the hoisting crane', 'The monthly wear check from the manual', 'The yearly swap of a cooling fan', 'The inspection thought up after a major breakdown'],
          answer: 'The yearly inspection of the hoisting crane',
          why: 'The law requires the inspection of a hoisting crane, so there is nothing to choose. For the other three you may ask: has this job ever found or prevented anything? If not, it can go or be done less often.',
        },
        {
          q: 'Finding out how each machine can fail (RCM) is thorough, but slow. Going through the existing task list is faster, but misses defects without a task. You have hours for one thorough study. Where do you use them?',
          options: ['On the machines with the longest task list in the plan', 'On the machines with the oldest task list in the plan', 'On the new line, for which no tasks are written yet', 'On the line where operators report the most small stops'],
          answer: 'On the new line, for which no tasks are written yet',
          why: 'Without a task list there is nothing to go through, so there you have to start with functions and defects. A long or old list is quicker to go through task by task. RCM also pays for the few machines where failure hurts most, but many small stops do not prove that yet.',
        },
        {
          lintOk: 'Written like a real line from a PM plan; it lacks a place, a tool and a limit, which is what the question tests.',
          q: 'Two technicians check the same machine and report very different things. The tasks in the maintenance plan are often vague. Which tasks are clear enough to leave as they are? Select all that apply.',
          kind: 'all',
          options: ['Check the pump for leaks and vibration, report oddities', 'Measure vibration on both motor bearings, act above 4.5 mm/s', 'Check the gearbox oil for wear at 500-hour intervals', 'Measure bearing temperature with a thermal camera on both motor ends, act above 80 °C', 'Measure the belt tension of the conveyor and adjust if needed'],
          answers: ['Measure vibration on both motor bearings, act above 4.5 mm/s', 'Measure bearing temperature with a thermal camera on both motor ends, act above 80 °C'],
          why: 'A good task names what to measure, where, and the value at which you have to act. Then everyone does the same. “At 500-hour intervals” says when to look, but not how much wear is too much. “If needed” and “oddities” mean something different to every technician.',
        },
        {
          q: 'You removed ninety preventive tasks that had no defect behind them, and recorded the reason per task. One extra failure on those machines is manageable. The manager fears that a wrong one is among them. What do you propose?',
          options: [
            'Tracking the failures on those machines for a few months',
            'Having the tasks done half as often for the time being',
            'Asking the machine builder to approve the removal afterwards',
            'Moving the tasks into the round of the operators',
          ],
          answer: 'Tracking the failures on those machines for a few months',
          why: 'If a wrong one is among them, you see it in the failures, and with the recorded reason you can put the task straight back. That works here, because an extra failure is manageable; where people are in danger you do not wait. Half as often sounds careful, but a task without a defect finds nothing then either.',
        },
      ],
      practice: [
        {
          q: 'You go through a plant’s list of preventive jobs. What do you do with each kind of task?',
          kind: 'match',
          pairs: [
            ['A task that prevents or detects no fault at all', 'Delete it'],
            ['A fixed replacement of a part that fails equally often at any age', 'Convert it to a condition check'],
            ['A wear check that found nothing in many runs', 'Change the interval'],
            ['A task with a clear purpose that keeps finding faults', 'Keep it'],
          ],
          why: 'A task with no fault to prevent or detect has no job. Fixed replacement does not help a part that fails at random, a condition check does. A check that never finds anything may come too often. A task that works stays.',
        },
      ],
      situation: {
        scene: 'At a beverage plant the maintenance manager shows you a PM plan of 1,100 tasks. PM compliance is 61%, and he wants two extra technicians to “catch up”.',
        ask: 'What do you propose before hiring?',
        model: 'Before we add people, let’s check whether all 1,100 tasks earn their hours. Can we take the bottleneck line first and review its tasks with a technician: which failure mode each one addresses, what its last runs found, and whether it should stay, go, change interval or become a condition check? Statutory tasks stay. Then we see how many hours are left to catch up.',
        rubric: ['Questions whether the tasks themselves are worth doing before adding people', 'Proposes a task-by-task review linked to failure modes, starting on a critical line', 'Keeps statutory inspections and checks the effect afterwards'],
      },
      sayIt: 'Explain to a maintenance manager in 60 seconds what a PM optimisation review does and why it can free hours without more breakdowns.',
      terms: [
        {
          term: 'PM optimisation',
          def: 'Reviewing an existing PM plan task by task: keep, delete, change the interval or convert, based on the failure mode each task addresses. Short: PMO.',
        },
        {
          term: 'OEM',
          def: 'Original equipment manufacturer: the builder of the machine, whose manual gives the first maintenance intervals.',
        },
        {
          term: 'Acceptance criterion',
          def: 'The value or condition that tells you whether a task’s result is good or needs action.',
        },
        {
          term: 'Find rate',
          def: 'The share of a task’s executions that found something to fix.',
        },
        {
          term: 'Statutory inspection',
          def: 'An inspection the law requires, such as on lifting gear or pressure vessels; it cannot be dropped in a review.',
        },
      ],
    },
    // Topic: TPM and autonomous maintenance
    {
      id: 'eng.maintenance.tpm',
      gist: 'In TPM operators own the basic care (CILT) so mechanics can do skilled work; if tags hang for months, autonomous maintenance dies.',
      title: 'TPM and autonomous maintenance',
      pre: [
        {
          q: 'A machine has to be cleaned, checked and lubricated daily. A plant chooses TPM, a Japanese approach to prevent breakdowns. Who does that approach give this work to?',
          options: ['The operator, who stands beside it all day long', 'The technician, who repairs the machine when it breaks', 'A fixed lubrication crew, who go round the machines', 'The team leader, who is responsible for the machines'],
          answer: 'The operator, who stands beside it all day long',
          why: 'The operator is the first to notice a leak, a strange noise or a loose bolt. The technician teaches the operator how to check and lubricate, and keeps time for harder work. This is called autonomous maintenance. The operator cleans and lubricates when the machine stands still and cannot start unexpectedly.',
        },
      ],
      parts: [
        {
          id: 'idea',
          title: 'What TPM is',
          teach: [
            'TPM (Total Productive Maintenance) came from Japan in the 1970s (Seiichi Nakajima, Japan Institute of Plant Maintenance). The goal: zero breakdowns, zero defects, zero accidents, by making equipment care everyone’s job and not only maintenance’s.\n\nProgress is measured with OEE (overall equipment effectiveness): availability × performance × quality, roughly the share of planned time that makes good product at full speed. 85% is the famous world-class figure, and honest measurement often lands far lower.',
          ],
          why: ['Breakdowns, defects and accidents all start at the machine, so the people who work at it every day see the first signs. Making care everyone’s job moves the effort to where problems begin.'],
          simpler: ['Think of a campsite where every camper keeps their own pitch tidy. The warden does not have to chase after everybody, and the site stays in order with far less effort.'],
          ask: ['r4'],
        },
        {
          id: 'pillars',
          title: 'Operators and CILT',
          teach: [
            'Most plants use eight pillars, including autonomous maintenance, planned maintenance, focused improvement, quality maintenance and training.\n\nAutonomous maintenance (AM): operators own basic care. They clean, inspect, lubricate and tighten (CILT), and spot and tag abnormalities. Cleaning is inspection: on a clean machine you see the oil leak, the loose bolt, the crack.',
          ],
          why: ['An operator is at the machine all day and notices what changes, while a technician only visits now and then. Cleaning, inspecting, lubricating and tightening are simple enough to hand over, and cleaning forces a close look at every surface.'],
          simpler: ['Think of a pilot who walks around the aeroplane before every flight, looking at the wheels, the wings and the fuel. The workshop sees the plane only at the big check. The pilot notices a loose or leaking part in time.'],
          model: { id: 'eng.maintenance.tpm.pillars', after: 0 },
          ask: ['r2'],
        },
        {
          id: 'clean',
          title: 'The initial clean and tags',
          teach: [
            'It starts with an initial clean: the team cleans the machine top to bottom, and every abnormality gets a tag, a coloured label that says what is wrong and who fixes it.\n\nPlanned maintenance is the other half: with routine work moved to operators, technicians spend time on skilled work: condition monitoring, root cause of repeat failures, improving MTBF. A typical split: operators do 5 to 10 minutes of checks per shift; technicians fix what they find.',
          ],
          why: ['Dirt hides leaks, cracks and loose parts, so a thorough clean reveals many small faults together. A tag turns each into a job with an owner. With routine work gone from their day, technicians keep time for harder problems.'],
          simpler: ['Think of wiping the dust off a piano. Under it you find a loose key and a crack in the lid. Writing each find on a list with a name next to it turns the mess into jobs that get done.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'people',
          title: 'The people side',
          teach: [
            'The people side decides it. Operators hear “extra work, not my job”. Technicians fear losing their role, or don’t trust operators with their machine.\n\nIt works when technicians train operators, checks are visual (match marks painted across bolt and nut, min/max marks on oil glasses, green zones on gauges), and tags are fixed fast. When tags hang for months, AM dies.',
          ],
          why: ['Operators fear extra work and technicians fear losing their role or their machine, so the change only holds when both sides gain. Visual checks make the work quick, and fast fixes of the tags show operators that reporting pays.'],
          simpler: ['Think of a suggestion box at work. When the notes disappear and nothing happens, people stop writing them. When the notes are answered quickly, people keep writing.'],
          ask: ['r3'],
        },
        {
          id: 'steps',
          title: 'Rolling it out in steps',
          teach: [
            'AM is usually rolled out in seven steps, from initial clean to operators managing their own standards. Many plants stall at step 2 or 3, after the cleaning, when the sources of dirt and leaks must actually be fixed.\n\nExperts argue whether TPM is a programme or just good habits; a programme with banners and no fixed tags fails either way. A sharp question: how many tags were hung last quarter, and what share is closed?',
          ],
          why: ['Fixing the sources of dirt and leaks needs engineering and money, not just cloths, so the rollout slows right after the clean. A route in steps keeps the effort going until the habit belongs to the team.'],
          simpler: ['Think of learning a language. You begin with single words, then short sentences, and only after many months a real conversation. Skipping ahead does not work, and stopping early leaves you with little.'],
          example: {
            kind: 'worked',
            text: 'Pilot on one injection moulding machine (a machine that shoots molten plastic into a mould). The initial clean takes one shift and the team hangs 37 tags: 12 oil leaks, 9 loose bolts, 6 missing guards, 10 other. Operators fix 21 themselves in the first week; 16 go to maintenance, with a promise to close them within 4 weeks.\n\nA daily CILT checklist of 8 points takes 7 minutes at shift start. After three months, breakdowns drop from 9 to 4 a month, and hydraulic oil top-ups fall from 60 litres to 15 litres a month.',
          },
          ask: ['r5', 'r0'],
        },
      ],
      said: 'What engineers say: “If the operators clean it every day, they see the leak in week one. We find it when the pump runs dry.”',
      recall: [
        {
          q: 'A machine used to stop ten times a month. Now that operators take better care of it, it is six times. How do you estimate how much standstill that saves per month?',
          options: ['The number of solved defects times the hours of cleaning', 'The number of trained operators times the time per round', 'Four breakdowns times the average hours per breakdown', 'Six breakdowns times the average hours per breakdown'],
          answer: 'Four breakdowns times the average hours per breakdown',
          why: 'You save the breakdowns that no longer happen: ten minus six is four. If a breakdown takes three hours on average, that is twelve hours a month. That way you show what the extra care brings, instead of how much effort goes into it.',
        },
        {
          q: 'An operator does a short daily round of his machine to keep it in good condition. It is work for which you do not have to be a technician. Which four tasks belong to it?',
          options: ['Checking the machine, reporting, logging and tracking', 'Cleaning, inspecting, lubricating and tightening', 'Locking out, lubricating, troubleshooting and repairing the machine', 'Cleaning, isolating, locking and testing'],
          answer: 'Cleaning, inspecting, lubricating and tightening',
          why: 'Dirt, too little grease and loose bolts are often the start of a breakdown, and an operator sees his machine daily. The round is called CILT: clean, inspect, lubricate, tighten. Troubleshooting and repairs remain for the technician.',
        },
        {
          q: 'An operator wipes his machine clean every day with a cloth, by hand and with attention. A colleague calls that “cleaning is inspection”. What does he mean?',
          options: ['A clean machine impresses customers', 'Dirt is the cause of most breakdowns', 'This way a technician no longer has to clean it', 'You spot a leak or a loose bolt this way'],
          answer: 'You spot a leak or a loose bolt this way',
          why: 'If you go over everything with the cloth, you feel and see at once what is different from yesterday. A small leak does not stand out on a dirty machine. That way you find a problem while it is still cheap to solve.',
        },
        {
          q: 'Operators have made a good start on looking after their own machine. What most often kills that afterwards?',
          options: ['Reports left untouched for months', 'Too many operators taking part', 'Checklists that are too short', 'Too many visual controls at the line'],
          answer: 'Reports left untouched for months',
          why: 'Operators hang a tag on the machine for each fault they find. When nothing happens with it for months, reporting seems pointless and they stop. So deal with reports quickly, above all at the start, the small ones too.',
        },
        {
          q: 'TPM is an approach in which operators and technicians care for the machines together. The aim: they run well, safely and without loss. What belongs to that aim? Select all that apply.',
          kind: 'all',
          options: ['No machines that stop unexpectedly', 'No more overtime on the machines', 'No bad products from the machines', 'No more spare parts for the machines', 'No accidents at the machines'],
          answers: ['No machines that stop unexpectedly', 'No bad products from the machines', 'No accidents at the machines'],
          why: 'Stops, bad products and accidents often come from the same source: a machine that is not cared for well. Without spare parts a repair takes longer. Less overtime can be a result, but is not an aim of the approach.',
        },
        {
          q: 'Many plants let operators take on the care of their own machine step by step. Often it stops at the moment when engineering and money are needed, instead of cloths and time. Which moment is that?',
          options: ['When the team cleans the machine for the first time', 'When the checklists have to be printed', 'When operators write down their own way of working', 'When leaks and other sources of dirt must go'],
          answer: 'When leaks and other sources of dirt must go',
          why: 'Cleaning and writing things down the team can do itself. For a new seal or a cover it needs a technician and money. If that help does not come, the machine is soon dirty again and the team gives up. So arrange that help beforehand.',
        },
      ],
      practice: [
        {
          q: 'Operators start looking after their own machine (autonomous maintenance). Put the first steps in the right order.',
          kind: 'order',
          items: ['The team cleans the machine thoroughly', 'Each fault that shows up gets its own tag with a name on it', 'The person named on the tag fixes it and removes the tag'],
          why: 'Under the dirt you cannot see the defects, so you start by cleaning. With a tag no defect is forgotten, and with a name on it someone feels responsible. If you only remove the tag when it is done, the machine shows what is still open.',
        },
      ],
      situation: {
        scene: 'You’re at a client starting TPM. In the kick-off the maintenance team leader says: “Operators can’t touch the machines. They’ll break them, and then it’s our problem again.”',
        ask: 'How do you respond?',
        model: 'That’s a fair worry, so let’s design it with you in charge: you decide which checks operators do, you train them, and anything beyond the checklist stays with your team. What would you want them to spot for you every shift? And can we agree how fast your team closes the tags they hang, because that’s what makes it work?',
        rubric: ['Takes the concern seriously instead of overruling it', 'Gives maintenance ownership of what operators do and of training', 'Raises the need for fast follow-up on tags'],
      },
      sayIt: 'Explain to an operator in 60 seconds what autonomous maintenance means for their daily work and what they get out of it.',
      terms: [
        {
          term: 'TPM',
          def: 'Total Productive Maintenance: everyone owns equipment care, aiming for zero breakdowns.',
        },
        {
          term: 'OEE',
          def: 'Overall equipment effectiveness: availability × performance × quality.',
        },
        {
          term: 'Autonomous maintenance',
          def: 'Operators doing basic care and spotting abnormalities.',
        },
        { term: 'CILT', def: 'Clean, Inspect, Lubricate, Tighten.' },
        {
          term: 'Tag',
          def: 'A label hung on an abnormality so it gets fixed and tracked.',
        },
      ],
    },
    {
      id: 'eng.maintenance.cilt',
      gist: 'A CILT standard turns basic care into concrete checks where a deviation shows in seconds, with the right lubricant and the right amount.',
      title: 'Writing a CILT standard',
      pre: [
        {
          q: 'A machine carries a list of what the operator checks on it every day. Which line can the operator carry out without asking anyone anything?',
          options: ['Check the gearbox regularly and report any problems you find', 'Gearbox oil between the min and max marks, daily, 1 minute', 'Make sure the gearbox has enough clean oil in it', 'Gearbox: inspect according to the machine manual'],
          answer: 'Gearbox oil between the min and max marks, daily, 1 minute',
          why: 'The operator looks at the oil level and knows at once whether it is right: between the two marks. He also knows how often to look and how long it takes. Words like “sufficient” and “regularly” mean something else to everyone.',
        },
      ],
      parts: [
        {
          id: 'standard',
          title: 'What a CILT standard says',
          teach: [
            'A CILT standard is the one-page sheet at the machine that turns “take care of it” into concrete checks. Per point: what to check, where (a photo with a number), the method and tool, what good looks like, how often, how long, and who.\n\nOperators write it with the technicians who know the machine. A standard written in the office and stuck on the guard is rarely read.',
          ],
          why: ['A vague instruction like “take care of it” leaves each person to decide what it means. A sheet that names the check, the place, the method and the limit makes the result the same for everyone.'],
          simpler: ['Think of a knitting pattern with the number of stitches, the steps and a photo of the finished jumper. Anyone can knit the same jumper, instead of guessing from a vague “make something warm”.'],
          model: { id: 'eng.maintenance.cilt.standard', after: 0 },
          ask: ['r4'],
        },
        {
          id: 'visual',
          title: 'See it in a second',
          teach: [
            'Make abnormal visible from a metre or two, in seconds. A match mark is a paint line across nut and bolt: if the lines no longer meet, the nut has turned. A sight glass, the little window on a gearbox or tank, gets min and max marks. Gauges get a green zone.\n\nThis kind of visual control also lets a new operator do the round on day one.',
          ],
          why: ['A check that needs a tool or a trained eye gets skipped. A line, a mark or a coloured zone turns normal into something you can see in a second, so anyone can tell when something has changed.'],
          simpler: ['Think of an aquarium thermometer with a green band. You do not read a number. You see at a glance that the needle has left the band and the water is too warm or too cold.'],
          model: { id: 'eng.maintenance.cilt.visual', after: 0 },
          ask: ['r2'],
        },
        {
          id: 'lube',
          title: 'The right grease, the right amount',
          teach: [
            'Lubrication needs the right lubricant, in the right amount, at the right time and place. Too much grease is as bad as too little: an over-filled bearing runs hot and pushes out its seals. Mixing two incompatible greases can ruin both.\n\nSo each grease point gets a colour tag for its lubricant and an amount in strokes of the grease gun. Weigh what one stroke gives; guns differ.',
          ],
          why: ['Grease keeps metal surfaces apart, but too much causes friction and heat in the bearing and pushes out its seals. A different grease can react with the old one, so type and amount matter.'],
          simpler: ['Think of watering a plant. Too little and it dries out. Too much and the roots rot while the water runs over the edge of the pot. The right amount from the right can keeps the plant healthy.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'round',
          title: 'A short round with one-point lessons',
          teach: [
            'Teach each check with a one-point lesson: one sheet on one topic, mostly photos, taught in 5 to 10 minutes at the machine. “How to read the hydraulic filter indicator” is one lesson.\n\nKeep the total small. Spread weekly and monthly points over the shifts and add them to the daily ones; many plants aim for about 10 minutes per shift. A longer round gets skipped when the line is behind.',
          ],
          why: ['A lesson with a picture, practised at the machine, sticks far better than a document handed over. A short round survives a busy shift, while a long one is dropped when the line falls behind.'],
          simpler: ['Think of the single-page map handed out at a museum: mostly pictures, readable in a minute. People use it, while a thick guidebook stays in the bag.'],
          ask: ['r0'],
        },
        {
          id: 'whipping',
          title: 'Ticking without looking',
          teach: [
            'The typical failure is pencil whipping: ticking the checklist without looking. You see it when every box says OK for months while technicians keep finding leaks.\n\nAnother is points that are hard to reach: behind a guard, under the machine. Operators skip them, and they should; the fix is a longer grease line or an inspection window, not more pressure. A sharp question: show me the last abnormality this checklist found.',
          ],
          why: ['Ticking a box is easier than checking, and nothing on paper shows the difference until a leak turns up that the list called fine. Points that are hard to reach make skipping reasonable, so the fix is access, not pressure.'],
          simpler: ['Think of a manager who signs expense forms without reading them. The signature looks fine every day, yet nobody learns anything. A form that needs a long walk to a back office gets skipped, and a closer drop box helps more than scolding.'],
          example: {
            kind: 'worked',
            text: 'CILT standard for an injection moulding machine, three shifts, five days: 15 shifts a week. Daily points: 8 checks, 7 minutes per shift. Weekly points: 4 checks taking 20 minutes in total, done once a week.\n\nSpread over the week: 20 / 15 = 1.3 minutes per shift. Total: 7 + 1.3 = 8.3 minutes per shift, under the 10-minute aim.\n\nGrease: the clamp unit’s bearing needs 6 grams a month. The team weighs ten strokes of the gun: 15 grams, so 1.5 grams per stroke. 6 / 1.5 = 4 strokes a month, written on the colour tag at the nipple.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What operators say: “Before the match marks I had to put a spanner on every bolt. Now I see a loose one walking past.”',
      recall: [
        {
          q: 'For operators the daily checks take 6 minutes per shift and a weekly round takes 25 minutes. How do you keep the time per shift short?',
          options: ['Do the weekly round on Monday morning in one go', 'Drop the daily points once the weekly round is done', 'Spread the weekly points over the shifts of the week', 'Let the operators decide per shift what to check'],
          answer: 'Spread the weekly points over the shifts of the week',
          why: 'Spreading the weekly points adds only a little to each shift, which keeps the round near the aim of about 10 minutes. A long round gets skipped when the line is behind.',
        },
        {
          q: 'One grease gun gives more grease per stroke than another. You note on the maintenance sheet how much grease a bearing needs. How do you write that amount down?',
          options: ['As a feeling: until grease pushes out of the seal', 'As strokes, after weighing one stroke of that gun', 'As the volume of the nipple on the bearing', 'As the same number of strokes whatever the gun is'],
          answer: 'As strokes, after weighing one stroke of that gun',
          why: 'Too much grease is as bad as too little, and grease guns differ. So weigh what one stroke of this gun gives and convert the amount into strokes. Then everyone gives the bearing the same.',
        },
        {
          q: 'Some nuts and bolts have a thin stripe of paint across them, half on the nut and half on the bolt. What is it for?',
          hint: 'Think of an operator’s daily round: what would they want to check on a bolt without any tools?',
          options: ['It shows the torque the nut was tightened to', 'It marks which bolts belong to which machine', 'It shows which technician fitted the bolt', 'It shows at a glance if the nut has turned'],
          answer: 'It shows at a glance if the nut has turned',
          why: 'After tightening, the technician draws the stripe across both in one go. If the two halves no longer meet, the nut has started to turn and may be coming loose. How hard it was tightened you cannot see from it.',
        },
        {
          q: 'Every box on a line’s daily check sheet has said OK for four months, yet technicians keep finding oil leaks there. What is the likely problem?',
          options: ['Checks are being ticked without looking', 'The checklist has far too few points on it', 'The oil used on the line is of poor quality', 'The technicians are reporting leaks too often'],
          answer: 'Checks are being ticked without looking',
          why: 'That is pencil whipping. Ask why: a round that is too long, hard-to-reach points, or nothing happening with what operators report.',
        },
        {
          q: 'Operators get a list of daily checks at their machine. What belongs on one line of that list? Select all that apply.',
          kind: 'all',
          options: ['How often it failed last year', 'What good looks like', 'How often and how long', 'What the last round found'],
          answers: ['What good looks like', 'How often and how long'],
          why: 'A CILT line names what to check and where, the method, what good looks like, how often, how long and who. A deviation goes on a tag, a breakdown in the maintenance system.',
        },
      ],
      practice: [
        {
          q: 'An operator walks past his machine in the morning. Thanks to four aids he sees in a few seconds whether all is well. What does each aid tell him?',
          kind: 'match',
          pairs: [
            ['Match mark', 'Whether a nut has come loose'],
            ['Min and max marks on a sight glass', 'Whether there is enough oil in it'],
            ['Green zone on a gauge', 'Whether the pressure or temperature is normal'],
            ['Colour tag on a grease point', 'Which grease to use here'],
          ],
          why: 'A line drawn across breaks when the nut turns. Between two marks you can easily see enough oil. A needle outside the green stands out at once. And with a colour you do not grab the wrong grease by accident. So nobody has to look anything up.',
        },
      ],
      situation: {
        scene: 'At a packaging plant the CILT checklist on line 2 has 46 points and should take 35 minutes per shift. The team leader says operators “just don’t do it”.',
        ask: 'What do you look at with the team?',
        model: 'Thirty-five minutes per shift is a lot; I’m not surprised it gets skipped. Can we walk the list with two operators and a technician: which points really catch something, which can move to weekly, which a match mark or a sight-glass mark would make a two-second glance? And which are hard to reach, so we fix the access instead? Then teach the remaining checks with one-point lessons.',
        rubric: ['Sees the length of the round as the likely cause, not the operators', 'Proposes cutting, re-timing and visual controls with operators and a technician', 'Fixes hard-to-reach points and trains with one-point lessons'],
      },
      sayIt: 'Explain to a team leader in 60 seconds what makes a CILT standard work on the floor.',
      terms: [
        {
          term: 'CILT standard',
          def: 'One sheet at the machine listing each check: what, where, method, what good looks like, how often, how long and who.',
        },
        {
          term: 'Match mark',
          def: 'A paint line across nut and bolt that shows at a glance whether the nut has turned.',
        },
        {
          term: 'Sight glass',
          def: 'A small window on a gearbox, tank or reservoir to see the oil level, marked with min and max.',
        },
        {
          term: 'One-point lesson',
          def: 'A single sheet on one topic, mostly pictures, taught in a few minutes at the machine.',
        },
        { term: 'Pencil whipping', def: 'Ticking a checklist without doing the checks.' },
      ],
    },
    {
      id: 'eng.maintenance.amsteps',
      gist: 'Autonomous maintenance runs in seven steps; a team moves on only after a step audit, and step 2 tackles the sources of dirt.',
      title: 'The seven AM steps and the step audit',
      pre: [
        {
          lintOk: 'Teaching operators maintenance is often read as doing overhauls; this step is about understanding and checking.',
          q: 'Operators clean their machine themselves and do a daily check. They sometimes see oil lying there, but do not understand where it comes from or how bad that is. What is the best thing for them to learn now?',
          options: ['How to rebuild the gearbox themselves', 'How to set up a new product', 'How the oil, air and drives of the machine work', 'How to book spare parts in the computer'],
          answer: 'How the oil, air and drives of the machine work',
          why: 'Someone who knows how the machine works sees what a stain means and can report it well. Rebuilding remains work for a technician. In the seven steps of autonomous maintenance, where operators care for their own machine, this is step 4: general inspection.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'The seven steps',
          teach: [
            'JIPM, the Japan Institute of Plant Maintenance, describes autonomous maintenance in seven steps; names vary a little by source. 1 Initial cleaning. 2 Countermeasures for sources of contamination and hard-to-access areas. 3 Initial cleaning and lubrication standards. 4 General inspection: operators learn the machine’s systems. 5 Autonomous inspection. 6 Standardisation. 7 Autonomous management.\n\nSome trainers add a step 0: understanding the machine’s functions and safety risks first.',
          ],
          why: ['A big change holds better in small, ordered steps. Each step builds on the one before: cleaning shows the faults, then the sources get fixed, then standards are set, then the skill to inspect is built.'],
          simpler: ['Think of climbing a ladder. You cannot reach the top rung without standing on the rungs below, and each rung only carries you once the rung under it holds.'],
          model: { id: 'eng.maintenance.amsteps.steps', after: 0 },
          ask: ['r4'],
        },
        {
          id: 'sources',
          title: 'Step 2: fix the sources',
          teach: [
            'Step 2 is where many stall. A source of contamination is where the dirt comes from: leaking seals, flying chips, spilled product. A hard-to-access area is a spot that is difficult to clean, check or grease.\n\nThe yardstick is cleaning time per shift. Guards, seals, chip shields and extended grease lines should cut it sharply. If cleaning still takes as long as in step 1, the sources are still there.',
          ],
          why: ['Cleaning treats the symptom. If dirt keeps coming from a leaking seal, the machine is dirty again by the next shift. Only fixing the source, or making a hard spot reachable, makes cleaning shorter.'],
          simpler: ['Think of mopping a floor under a dripping tap. You can mop every day and the puddle returns. Only mending the tap makes the mopping shorter.'],
          ask: ['r1', 'r2'],
        },
        {
          id: 'audit',
          title: 'The step audit',
          teach: [
            'A team moves to the next step only after a step audit: a check against written criteria by the supervisor, then a manager or the TPM office. Typical criteria: tags closed, cleaning time down, the standard in use, operators able to explain their checks.\n\nThe audit stops progress by calendar. It also shows management what is blocking the team.',
          ],
          why: ['Without written criteria, progress follows the calendar and a team can move on with work undone. An audit by someone outside the team turns each step into a result that can be checked.'],
          simpler: ['Think of a judo belt exam. You do not get the next belt because months have passed, but because an examiner checks your technique against a list.'],
          ask: ['r3'],
        },
        {
          id: 'tags',
          title: 'Tags as a flow',
          teach: [
            'Track tags as a flow. The tag closure rate is the share of tags hung in a period that is now closed. Also watch the age of the oldest open tag, and split by who must act: operators or maintenance; many plants use a different tag colour for each.\n\nSort closed tags by type. Many oil-leak tags point to step 2 work: fix the source, not the leak every week.',
          ],
          why: ['A tag is a promise to fix something. How many are closed, and how old the oldest open one is, show whether promises are kept. Sorting by type shows the causes that repeat behind many tags.'],
          simpler: ['Think of a to-do list on a noticeboard. The number of items crossed off shows progress, but the oldest item still open shows what is being avoided.'],
          ask: ['r0', 'c0'],
        },
        {
          id: 'model',
          title: 'Wide or deep',
          teach: [
            'Experts argue about wide or deep. Wide: step 1 on every machine in a blitz. Deep: one model machine, a pilot where the team goes through steps 1 to 3 properly first, then copies what worked. JIPM-style programmes favour the model machine.\n\nSeveral months per step is common. The usual failure is a plant-wide clean, then nothing. A sharp question: which step is each line on, who audited it, and what blocked the last failed audit?',
          ],
          why: ['A blitz on all machines spreads the team thin, and the hard work of fixing sources never gets finished. A model machine lets a team do every step properly and shows what works before it is copied.'],
          simpler: ['Think of learning to dance. You can try a little of every style, or practise a waltz until it flows and then use what you learned for the other dances.'],
          example: {
            kind: 'faded',
            text: 'Model machine, end of step 2. Three shifts, five days: 15 shifts a week. Cleaning took 45 minutes per shift after step 1; after covers, new seals and a chip shield it takes 18 minutes. In three months the team hung 60 tags and closed 42; the oldest open tag is 11 weeks old. The step 3 audit criteria say at least 85% of tags closed and none older than 6 weeks.',
            ask: 'What is the tag closure rate, how many cleaning hours a week has step 2 freed, and does the team pass the audit?',
            reveal: 'Closure rate: 42 / 60 = 70%. Cleaning saved: (45 − 18) × 15 = 405 minutes, 6.75 hours a week.\n\nThe cleaning result is strong, but the team does not pass: 70% is under 85%, and an 11-week-old tag breaks the 6-week rule. The audit report names the open maintenance tags and who owns them; the team stays on step 2 until they close.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What a TPM coordinator says: “They cleaned beautifully in step 1. Then the leaks came back, because nobody fixed the seals.”',
      recall: [
        {
          q: 'Operators hang a tag on the machine for every fault. The board says: 90% closed, target met. Yet an operator says: “I have stopped hanging them, it is no use.” What do you find out first?',
          options: ['Whether he knows how to fill in such a tag properly', 'Whether the board is updated often enough', 'How long the tags that are still open have been hanging', 'Whether the target of 90% was not set too low'],
          answer: 'How long the tags that are still open have been hanging',
          why: 'A rate counts how many tags are closed, not how long the rest wait. If the oldest has hung there for fourteen weeks, you see why he stops. He already knows how to fill in a tag. A higher target still says nothing about waiting time. So put the oldest open tag on the board too.',
        },
        {
          q: 'Operators have looked after their own machine for a few months. At first cleaning took a lot of time per shift, now much less, and the machine stays just as clean. What does that show?',
          options: ['The operators now clean less carefully than before', 'The sources of dirt and leaks have been tackled', 'The machine now runs fewer shifts', 'The step audit has been skipped'],
          answer: 'The sources of dirt and leaks have been tackled',
          why: 'If cleaning still took as long, the sources would still be there. A big drop means guards, seals and shields are doing their job.',
        },
        {
          q: 'Operators have cleaned their machine from top to bottom. A week later it is dirty again in the same places. What is the best next step?',
          options: ['Find out where the dirt comes from, and put that right', 'Make a rota, so that the machine is clean weekly', 'Agree on a standard for clean, and check against it', 'Hire a cleaning crew, so that the operators can run it'],
          answer: 'Find out where the dirt comes from, and put that right',
          why: 'As long as the leak or the dust keeps coming, you are mopping with the tap running. A rota or a standard is useful once there is less to clean, and comes after this. In autonomous maintenance, where operators care for their own machine, this is step 2.',
        },
        {
          q: 'Operators learn in steps to care for their own machine. A team wants to move on to the next step. How do you decide whether it is ready?',
          options: ['You see whether the planned months are over', 'You let the plant manager pick a date', 'You see whether the team has done the course', 'You test at the machine whether it meets the criteria'],
          answer: 'You test at the machine whether it meets the criteria',
          why: 'A date or a course does not tell you whether the machine is really clean and the checks are being done. Criteria written down beforehand do show that. That way a team does not build on something that is not there yet. Such a test is called a step audit.',
        },
        {
          q: 'Operators who look after their own machine have already cleaned it and written their first standards. Put the later steps of their programme in the right order.',
          kind: 'order',
          items: ['Learn how the systems of the machine work', 'Use that knowledge to inspect the whole machine themselves', 'Set those inspections down as a fixed way of working for the workplace', 'Run and improve that way of working as a team'],
          why: 'You can only inspect well once you know how the machine works. By inspecting yourself you notice which checks are needed, and then you write those down. Only when that way of working is in place can the team improve it without help.',
        },
        {
          q: 'Operators are to start looking after machines themselves. For this a plant cleaned all 30 machines in one month, and then nothing more happened. What went wrong?',
          options: ['It first went deep on one machine and wide afterwards', 'It went wide at once instead of deep on one machine first', 'It copied a model machine to the other machines', 'It judged the steps with an audit that was far too strict'],
          answer: 'It went wide at once instead of deep on one machine first',
          why: 'A plant-wide clean with no model machine and no steps behind it is the usual failure: going wide before going deep.',
        },
      ],
      practice: [
        {
          q: 'Operators are starting to look after their own machine, and new words appear on the team board. What does each mean?',
          kind: 'match',
          pairs: [
            ['Source of contamination', 'Where the dirt comes from'],
            ['Hard-to-access area', 'A spot that is difficult to clean, check or grease'],
            ['Step audit', 'A check against written criteria before the next step'],
            ['Tag closure rate', 'The share of tags hung that is now closed'],
          ],
          why: 'Cleaning helps only briefly if you do not tackle the source. If a spot is hard to reach, everyone skips it. With a test you know whether a team can really move on. And the percentage says whether reported defects are also being solved.',
        },
      ],
      situation: {
        scene: 'A food plant started TPM a year ago. All 30 machines did an initial clean in one month. Since then the tag board shows 410 open tags, the oldest from last spring. Management asks you why “TPM stopped working”.',
        ask: 'What do you recommend?',
        model: 'I think we went wide before we went deep. I’d stop hanging new tags plant-wide for now, pick one model machine on the bottleneck, and take it properly through steps 2 and 3, with a weekly tag review and a step audit. Meanwhile maintenance and operators split the 410 tags, close the safety ones first and set a target for the oldest. Then we copy what worked to the next machines.',
        rubric: ['Names the wide-before-deep pattern and the open tags as the cause', 'Proposes a model machine with step audits and a weekly tag review', 'Gives a plan for the open tags, safety first, before rolling out further'],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why autonomous maintenance goes in steps with audits instead of a single big clean.',
      terms: [
        {
          term: 'Source of contamination',
          def: 'Where dirt, oil, chips or product come from, such as a leaking seal; step 2 removes these.',
        },
        {
          term: 'Hard-to-access area',
          def: 'A spot that is difficult to clean, check or grease; step 2 makes it reachable.',
        },
        {
          term: 'Step audit',
          def: 'A check against written criteria before an AM team may move to the next step.',
        },
        {
          term: 'Tag closure rate',
          def: 'The share of tags hung in a period that has since been closed.',
        },
        {
          term: 'Model machine',
          def: 'One pilot machine taken properly through the first AM steps, so the rest of the plant can copy what worked.',
        },
      ],
    },
    {
      id: 'eng.maintenance.pillars',
      gist: 'TPM starts with losses, not tools: every pillar gets a loss target in hours or euros, because counting activities says nothing about results.',
      title: 'TPM as a programme: pillars and losses',
      pre: [
        {
          q: 'A team in a plant guards the condition of a machine, such as temperature and play. It is called the quality maintenance team. Which loss does it mainly want to prevent?',
          hint: 'The name holds two words: quality and maintenance. Look for the loss where those two meet.',
          options: ['Bad products because the machine is out of condition', 'Losses caused by a poor design of the packaging', 'Errors in the paperwork of the quality department', 'Standstill because the machine gets too little grease'],
          answer: 'Bad products because the machine is out of condition',
          why: 'A machine can run normally and still make bad products, for example when it gets too warm. If you know at which condition everything goes well, you keep it there. This team is one of the eight pillars of TPM, an approach to machine care.',
        },
      ],
      parts: [
        {
          id: 'pillars',
          title: 'Eight pillars',
          teach: [
            'JIPM lists eight pillars: autonomous maintenance, focused improvement, planned maintenance, quality maintenance, education and training, early equipment management, office TPM and safety, health and environment. 5S, a tidy and ordered workplace, is often drawn as the foundation.\n\nNakajima’s books in the 1980s spread TPM outside Japan. Nippondenso, a Toyota supplier, is often named among the first plants to win the Japanese PM Prize for TPM, around 1971; JIPM still runs TPM awards.',
          ],
          why: ['Each pillar covers a different side of the machine’s life, from daily care to design and training. A tidy workplace beneath them makes problems visible, so every pillar has something solid to build on.'],
          simpler: ['Think of a table. The tabletop only stays level when all the legs are there and stand on a flat floor, so the legs and the floor under them matter more than the top.'],
          model: { id: 'eng.maintenance.pillars.pillars', after: 0 },
          ask: ['r4'],
        },
        {
          id: 'losses',
          title: 'Start from losses',
          teach: [
            'TPM starts from losses, not from tools. At machine level these are the six big losses; they are the losses that OEE counts. JIPM later widened the list to 16 major losses: 8 equipment losses, 5 losses of people’s time and 3 of resources (energy, tooling and material yield).\n\nA loss tree breaks the total loss down by line, machine and loss type, so each pillar gets a loss with hours or euros on it.',
          ],
          why: ['Tools only show what people did. A loss counted in hours or euros shows what the machine failed to deliver, so effort goes to the biggest gap and progress can be checked later.'],
          simpler: ['Think of a bucket with holes. Before pouring in more water, you look at where it runs out and how fast. That way you plug the biggest hole and not some tiny crack.'],
          model: { id: 'eng.maintenance.pillars.losses', after: 0 },
          ask: ['r0', 'r1'],
        },
        {
          id: 'improve',
          title: 'Three pillars at work',
          teach: [
            'Focused improvement means small teams attacking one specific loss with root cause tools, such as a changeover or a repeat jam. Quality maintenance finds the machine conditions behind defects (a worn guide, a drifting temperature) and puts them on a check.\n\nEarly equipment management feeds lessons from today’s machines into new ones: easy to clean, easy to inspect, easy to change over, before the purchase order is signed.',
          ],
          why: ['A small team with a clear loss can dig down to the real cause instead of treating symptoms. Fixing the conditions behind defects, and designing ease of cleaning into new machines, stops the same loss from coming back.'],
          simpler: ['Think of a magnifying glass in the sun. Spread out, the light only warms the paper, but focused on a small spot it burns through.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'programme',
          title: 'Plan and model line',
          teach: [
            'A programme needs a master plan for several years, a pillar owner per pillar (usually a manager), a model line where all pillars work together first, and a steering group that reviews losses monthly. Expect years, not months, to an award level.\n\nWorld Class Manufacturing, developed in the 2000s at Fiat with Hajime Yamashina, grew from TPM and links every loss to cost; it calls that cost deployment.',
          ],
          why: ['Pillars rely on changed habits, not on a purchase, and habits change slowly. A master plan, an owner per pillar and a model line give the programme direction, while a monthly review keeps the losses in sight.'],
          simpler: ['Think of building up to a long-distance run. The distance grows over many months, with a rest and a check on progress each week, and the full distance is never run in the opening week.'],
          ask: ['r5'],
        },
        {
          id: 'pitfalls',
          title: 'Typical failures',
          teach: [
            'Experts argue whether TPM should run as its own programme or as part of one lean system. Either way the failure modes repeat: all eight pillars launched at once, pillar teams with meetings but no loss target, and AM without maintenance support behind it.\n\nA sharp question: which loss, in hours or euros, is each pillar attacking this year, and how much has it moved?',
          ],
          why: ['Starting everything at once spreads attention thin, and without a loss target nobody can tell whether a meeting changed anything. Without maintenance behind them, operators find faults that nobody fixes, so the effort fades.'],
          simpler: ['Think of tipping out a jigsaw box and starting on every part of the picture at the same time. Without the picture on the lid to aim at, you end up with many loose heaps and no finished corner.'],
          example: {
            kind: 'faded',
            text: 'The bottleneck filler of a dairy plant has 6,000 planned hours a year. The loss tree for last year shows: breakdowns 420 hours, changeovers 510 hours, small stops and slow running 600 hours, and quality losses (scrap and rework) 150 hours.',
            ask: 'What share of planned time is lost in total, and which pillar should lead on each loss?',
            reveal: 'Total: 420 + 510 + 600 + 150 = 1,680 hours, 1,680 / 6,000 = 28% of planned time.\n\nSmall stops and slow running (600 h): focused improvement, with AM for the jams that dirt and wear cause. Changeovers (510 h): focused improvement with a quick-changeover team (SMED, a method to shorten changeovers). Breakdowns (420 h): planned maintenance with AM. Quality (150 h): quality maintenance. Each loss then gets an owner.',
          },
          ask: ['r3', 'r6', 'c1'],
        },
      ],
      said: 'What a plant manager says: “We had eight pillar boards and nobody could tell me which loss had gone down.”',
      recall: [
        {
          q: 'A line loses 28 percent of its time. The improvement team does not know where to start and draws a loss tree: a diagram that splits the total further and further. What does the finished tree tell the team?',
          hint: 'A tree starts at the total and keeps branching. What do you hold at the end of a branch?',
          options: ['What causes the biggest loss', 'Which action removes the most loss', 'Which kind of loss costs the most hours', 'How much loss is normal for such a line'],
          answer: 'Which kind of loss costs the most hours',
          why: 'The tree splits the total by line, machine and kind of loss, with hours attached. That lets the team choose where to start. What causes that loss is not in it: the team finds that out next, and only then can it choose an action.',
        },
        {
          q: 'TPM, an approach to better machine care, first had six losses, all of them machine losses. Later there were sixteen, because a plant loses in more places. Which loss was not yet on the short list?',
          options: ['A line that runs slowly at first after a changeover', 'Operators who search and wait for an hour per shift', 'A machine that keeps stopping for half a minute', 'A machine that makes rejected parts during start-up'],
          answer: 'Operators who search and wait for an hour per shift',
          why: 'The first six are about time and pieces that a machine loses: breakdowns, changeovers, short stops, running too slowly and rejects. Searching and waiting lose people\'s hours, even when all machines are running. The long list also counts resources such as energy, material and tools.',
        },
        {
          q: 'TPM splits the work over eight teams called pillars. Which pillar makes sure new machines are easy to clean, inspect and change over?',
          options: ['Safety, health and environment', 'Quality maintenance', 'Office TPM (TPM in the office)', 'Early equipment management'],
          answer: 'Early equipment management',
          why: 'At the design stage it is still easy to change something: an extra hatch, a grease point on the outside. Later that costs far more. So this team takes the annoyances of the old machines along when a new one is bought.',
        },
        {
          q: 'A plant has worked with TPM for two years: eight teams tackle the losses on machines. The teams meet faithfully and everybody has been trained. Management asks whether it really helps. Which figure do you ask for per team?',
          options: ['How many defects were reported this year', 'How many hours of loss were removed this year', 'How many improvement actions were finished this year', 'How many points the team scored in the TPM audit'],
          answer: 'How many hours of loss were removed this year',
          why: 'TPM is there to make losses smaller, so see whether they get smaller, in hours or euros. Finished actions and a high audit score show that a team works well by the method. That is nice, but the machine may be stopping just as often as two years ago.',
        },
        {
          q: 'A plant wants to take better care of its machines with eight teams. It starts with 5S: tidying up, giving everything a fixed place and keeping it clean. Why is that a good start for those teams?',
          options: ['They then know which losses are the biggest', 'The teams get points for it in a competition', 'They see faults and find their things at once', 'They get a training budget with it'],
          answer: 'They see faults and find their things at once',
          why: 'In a messy, dirty hall a leak or a loose bolt does not stand out. In a tidy place it does. That is why 5S is often drawn as the floor under the programme. That programme is called TPM and the eight teams are called pillars.',
        },
        {
          q: 'Last year a plant started TPM, a programme for better machine care, on all lines at once. All teams got stuck on the same mistakes. Now the manager starts on one line with much loss. What is his main reason?',
          options: ['This line has the most to gain, and that pays for the rest', 'Management gets used to the audits there, before the rest follows', 'There is time for training there, before the rest follows', 'The teams learn there what works, before the rest follows'],
          answer: 'The teams learn there what works, before the rest follows',
          why: 'Last year each line made the same mistakes anew. On one so-called model line you make them once and the rest takes over what works. There is a gain to be had there too, but money was not the problem last year: the teams got stuck on mistakes they could not learn from each other.',
        },
        {
          q: 'Operators hang tags on the defects they find. In month one there were eighty, of which maintenance fixed ten. This month there are fifteen, while you still see many defects without a tag. What is probably going on?',
          options: ['The operators have found most of the defects by now', 'The operators now fix most of the defects themselves', 'The operators no longer believe that reporting helps', 'The operators do not recognise a defect well enough yet'],
          answer: 'The operators no longer believe that reporting helps',
          why: 'In month one they found eighty, so they can recognise them. But seventy were left, and then reporting makes little sense. Fewer tags would be good news if the defects were gone too, and you still see them. So first arrange hours in maintenance to clear the tags.',
        },
      ],
      practice: [
        {
          q: 'A plant has different teams improve its machines. Three of those teams have a difficult name. What does each team do?',
          kind: 'match',
          pairs: [
            ['Focused improvement', 'Picks one big loss and works it away'],
            ['Quality maintenance', 'Keeps the machine in a condition where it makes good products'],
            ['Early equipment management', 'Makes sure new machines are easy to maintain'],
          ],
          why: 'Picking one loss works better than doing a bit everywhere. You prevent bad products by keeping the machine in good condition. And what you learn from old machines you take along when you buy new ones. In TPM these teams are called pillars.',
        },
        {
          q: 'A plant wants to improve the care of its machines with eight teams, each with its own subject. What belongs to a good start? Select all that apply.',
          kind: 'all',
          options: ['A plan that runs over several years', 'Someone responsible per team', 'Having the eight teams start in the same month', 'One line where the teams try it out first', 'Letting teams find out for themselves what their target is'],
          answers: ['A plan that runs over several years', 'Someone responsible per team', 'One line where the teams try it out first'],
          why: 'This takes years, and a plant cannot cope with starting everything at once. On one line you learn what works and others see the result. A team without a clear target meets a lot and changes little. This programme is called TPM, the teams are called pillars.',
        },
      ],
      situation: {
        scene: 'A new plant manager wants to “roll out TPM” across a 400-person plant within one year, with all eight pillars starting in January. She asks you to help write the plan.',
        ask: 'What do you advise?',
        model: 'I’d start from the losses: a loss tree for the bottleneck line, so we know where the hours go. Then two or three pillars where the losses are, likely autonomous and planned maintenance plus focused improvement, on one model line with pillar owners and targets in hours. The other pillars follow when the model line works. And I’d plan in years, not one year.',
        rubric: ['Starts from a loss tree rather than from the eight pillars', 'Proposes a few pillars on a model line, each with an owner and a loss target', 'Sets a realistic multi-year horizon'],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why a TPM programme starts from losses and a model line, not from eight pillars at once.',
      terms: [
        {
          term: 'Eight pillars',
          def: 'JIPM’s structure of TPM: autonomous maintenance, focused improvement, planned maintenance, quality maintenance, education and training, early equipment management, office TPM, and safety, health and environment.',
        },
        {
          term: 'Focused improvement',
          def: 'Small teams attacking one specific loss with root cause tools.',
        },
        {
          term: 'Quality maintenance',
          def: 'Setting and checking the machine conditions under which defects cannot occur.',
        },
        {
          term: 'Early equipment management',
          def: 'Using lessons from current machines so new ones are easy to clean, inspect, change over and maintain.',
        },
        {
          term: 'Loss tree',
          def: 'A breakdown of total losses by line, machine and loss type, so each improvement effort has a target.',
        },
      ],
    },
    // Topic: Planning, scheduling and spare parts
    {
      id: 'eng.maintenance.cmms',
      gist: 'A backlog of two to four weeks is healthy and 90% PM compliance is a common aim; without real feedback failure history is nearly useless.',
      title: 'CMMS, work orders and backlog',
      pre: [
        {
          q: 'A plant has 8 technicians working 40-hour weeks and a maintenance backlog (approved work not yet done) of 3,200 hours. Is that healthy?',
          options: ['Yes, about 2 weeks of work', 'Yes, about 4 weeks of work', 'Can’t say without the OEE', 'No, about 10 weeks of work'],
          answer: 'No, about 10 weeks of work',
          why: '3,200 / (8 × 40) = 10 weeks. Two to four weeks usually counts as healthy: enough to plan ahead, and short enough that nothing is left for long. At ten weeks a postponed job can turn into a breakdown.',
        },
      ],
      parts: [
        {
          id: 'register',
          title: 'The CMMS and its register',
          teach: [
            'A CMMS (computerised maintenance management system) is the maintenance database: SAP PM, Maximo, and in the Netherlands often Ultimo.\n\nIt holds the asset register (every machine in a hierarchy: plant, line, machine, component), work orders, preventive plans, spare parts and history. The data is only as good as what technicians type in.',
          ],
          why: ['A system holding jobs and history is only as reliable as its entries. The hierarchy shows where each part sits in the plant, and the history helps only if technicians fill it in properly.'],
          simpler: ['Think of a library catalogue. Every book has its own number and place on the shelf, and the catalogue only helps when each new book is entered correctly. A sloppy entry makes the book hard to find.'],
          ask: ['r4'],
        },
        {
          id: 'flow',
          title: 'The work order flow',
          teach: [
            'Work order flow: notification (someone reports a problem), approved, planned (tasks, parts, hours), scheduled (a date), executed, completed with feedback (what was found, what was done, time spent), closed.\n\nBreakdown orders are often created after the fact. Feedback like “fixed” or “repaired” makes root cause analysis impossible. Good plants use failure codes: what failed, why, and what was done, picked from a short list.\n\n“Fixed” as feedback is like “good” when you ask how the holiday was: polite, and you still know nothing.',
          ],
          why: ['Each stage shows who is waiting on whom and where jobs get stuck. Feedback and failure codes turn a closed job into data, so repeat failures and their causes show up instead of vanishing behind the word fixed.'],
          simpler: ['Think of tracking a parcel. Each stage is logged, from handed in to delivered, and a note at the end about what happened shows where parcels go astray again and again.'],
          model: { id: 'eng.maintenance.cmms.flow', after: 0 },
          ask: ['r3', 'c0', 'c1'],
        },
        {
          id: 'criticality',
          title: 'Criticality ranking',
          teach: [
            'Criticality ranking scores each asset on safety, quality, output impact (is it the bottleneck?), cost and redundancy (is there a second machine?), usually into A, B and C. A gets condition monitoring and critical spares; C runs to failure. The score is a ranking tool: it shows where care and spares do the most good.\n\nStock a €12,000 gearbox with 14 weeks delivery if it sits on the bottleneck. Many stores hold millions in parts, and often a large share has not moved in years.',
          ],
          why: ['Care and spares cost money, so they go where a failure hurts most: safety, quality, output and no second machine. Scoring asset by asset replaces the loudest voice with a ranking that can be compared.'],
          simpler: ['Think of triage in an emergency room. The nurse sorts arrivals by how serious the condition is and how fast it gets worse, so the scarce doctors go to the cases where waiting does the most harm.'],
          model: { id: 'eng.maintenance.cmms.criticality', after: 0 },
          ask: ['r2'],
        },
        {
          id: 'backlog',
          title: 'Backlog and PM compliance',
          teach: [
            'Backlog: approved work not yet done, in hours. Divide by the crew’s hours per week to get weeks.\n\nTwo to four weeks is healthy. Under two: you may not be finding the work. Over six: work is piling up and preventive jobs are slipping.\n\nPair it with PM compliance: the share of PM (preventive maintenance) jobs done on time. Plants often aim for 90% or more.',
          ],
          why: ['Dividing by the crew’s weekly hours turns a pile of hours into the time the crew would need to clear it. PM compliance adds the other half: whether the planned preventive jobs are actually getting done.'],
          simpler: ['Think of a laundry basket. A basket that is always empty means some clothes are not being collected, while a basket that overflows means the washing cannot keep up.'],
          model: { id: 'eng.maintenance.cmms.backlog', after: 0 },
          ask: ['r0', 'r1'],
        },
        {
          id: 'struggling',
          title: 'A struggling plant',
          teach: [
            'What you see in a struggling plant: a backlog that grows every month, PM compliance under 70%, and breakdown work above 30% of hours.\n\nExperts argue about tolerance windows: is a monthly job done 10 days late still “on time”? Some plants quietly widen the window and the score jumps. A sharp question: show me the PM jobs that were cancelled or postponed last month, and who decided.',
          ],
          why: ['Breakdowns eat the hours that preventive work needs, so more breakdowns follow in a loop. Widening the tolerance window raises the score without more work done, which is why asking for the postponed jobs tells more.'],
          simpler: ['Think of bailing out a rowing boat. While water keeps coming in, all your time goes on scooping and the leak is never found. Only mending the leak ends the bailing.'],
          example: {
            kind: 'worked',
            text: 'CMMS report for a bakery, last quarter. Six technicians × 40 hours = 240 hours a week. Backlog 1,150 hours, so 1,150 / 240 = 4.8 weeks. PM compliance 68%.\n\nBreakdown work is 42% of all hours. One asset, the oven conveyor, takes 31% of breakdown hours.\n\nReading: the team is firefighting, PMs slip because breakdowns eat the hours, and the backlog grows. Two actions: a root cause team on the oven conveyor, and four protected PM hours per technician per week.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Our backlog is eight weeks and PM compliance is sixty percent. We’re not maintaining, we’re just repairing.”',
      recall: [
        {
          q: 'The maintenance backlog, the approved work still to be done, has dropped to well under two weeks of work for the crew. What may that mean?',
          options: ['Work is piling up and preventive jobs are slipping', 'The machines in the plant are now in good health', 'The crew may not be finding all the work that needs doing', 'The maintenance system has stopped counting approved work'],
          answer: 'The crew may not be finding all the work that needs doing',
          why: 'A very small backlog can mean the crew runs out of known work, not that nothing needs doing. Work that is never found is never written down.',
        },
        {
          q: 'A planner reports the maintenance backlog: the hours of all approved work still to be done. Which item in the maintenance system should be left out of that sum?',
          options: ['A pump overhaul that is held up until its spare parts arrive', 'A leak an operator reported this morning, not yet reviewed', 'A bearing swap that is booked into the shutdown next week', 'A preventive job that has now run past the date it was due'],
          answer: 'A leak an operator reported this morning, not yet reviewed',
          hint: 'Think about where each item stands in the work order flow.',
          why: 'A report nobody has reviewed is not approved work yet, so it stays out until it is approved. A job waiting for parts, one booked into a shutdown and an overdue preventive job are approved and still to do, so they count.',
        },
        {
          q: 'A plant gives each machine a letter for how bad it is when it fails. A is the worst. Which machine probably gets an A?',
          options: ['The coffee machine in the canteen of the plant', 'A conveyor with two motors ready on the shelf', 'The press everything goes through; new parts take 14 weeks', 'The spare forklift that stands in the despatch area'],
          answer: 'The press everything goes through; new parts take 14 weeks',
          why: 'If the press fails, the whole plant is down for weeks. On the conveyor you quickly swap a motor, and without the other two you can carry on. Machines with an A get the most care. This ranking is called criticality.',
        },
        {
          q: 'A pump has been repaired four times this year. A team wants to know why it keeps failing and looks up the old jobs in the maintenance system. What makes those records almost useless?',
          options: ['It says “fixed” four times, without what was wrong', 'It also holds jobs on other machines', 'The machines are grouped per line in a diagram', 'The jobs are in order of date'],
          answer: 'It says “fixed” four times, without what was wrong',
          why: '“Fixed” does not tell you whether it was the same bearing four times. Two sentences are enough: what did you find, and what did you do? A diagram and a date help the search.',
        },
        {
          q: 'A plant is putting all its machines into a new maintenance system. Later it wants to look up what one motor has cost, but also what a whole line has cost. How does it enter the machines?',
          hint: 'What must the system know to add up from one motor to a whole line?',
          options: ['In one list, in order of purchase date', 'In layers: plant, line, machine, part', 'By the technician who last repaired the machine', 'By supplier, with the spare parts in between'],
          answer: 'In layers: plant, line, machine, part',
          why: 'The motor belongs to a machine and the machine to a line. If you book a job on the motor, it counts for the line by itself. In one long list you have to work that out yourself each time. Such a system is called a CMMS.',
        },
        {
          q: 'A preventive job could be 3 days late and still count as on time. A plant makes that 10 days, and the share on time jumps. What does that show?',
          options: ['Technicians are now doing the jobs much faster', 'The backlog of approved work has been cleared', 'The plant has fewer preventive jobs in its plans', 'The score rose without any more work being done'],
          answer: 'The score rose without any more work being done',
          why: 'A wider window counts late jobs as on time, so the score improves while the same work is done.',
        },
      ],
      practice: [
        {
          q: 'An operator has reported a leak to maintenance. Put what happens to that report next in the right order.',
          kind: 'order',
          items: ['Someone decides that the job has to be done', 'The planner works out which parts and hours the job needs', 'With those hours the job gets a date in the schedule', 'On that date the technician carries out the job', 'Afterwards the technician writes down what was wrong and what was done'],
          why: 'Without a decision nobody puts time into it. You can only pick a date once you know how many hours and parts are needed; otherwise the technician stands waiting. The note afterwards helps if the same leak comes back.',
        },
        {
          q: 'A technician finishes a job and fills in the feedback on the work order. Which of these belong in it? Select all that apply.',
          kind: 'all',
          options: ['How the technician rates the planner', 'What was found on the machine', 'The price of the machine when new', 'What was done to fix it', 'The name of the CMMS supplier'],
          answers: ['What was found on the machine', 'What was done to fix it'],
          why: 'In half a year another technician may be standing at the same machine. They want to know: what was it then, and what helped? If the same failure keeps returning, you see that too only if it was written down.',
        },
      ],
      situation: {
        scene: 'You need downtime data for a project at a metal plant. In the CMMS, 70% of last year’s breakdown orders say only “repaired” or “OK”.',
        ask: 'What do you do?',
        model: 'I won’t try to analyse the whole year. I’ll sit with the planner, take the three assets with the most breakdown hours, and walk through those orders with the technicians who did them, because they usually remember. Then I’d propose a simple set of failure codes: what failed, why, what was done, so next quarter the data works for us.',
        rubric: ['Narrows the scope to the few assets that matter most', 'Uses technicians’ knowledge to fill the gaps', 'Proposes a simple fix for future data quality'],
      },
      sayIt: 'Explain to a plant manager in 60 seconds what the maintenance backlog says and when it is a cause for worry.',
      terms: [
        {
          term: 'CMMS',
          def: 'Maintenance database with assets, work orders, PM plans, spares and history.',
        },
        {
          term: 'Asset register',
          def: 'The list of every machine and component in a hierarchy, each with its own number.',
        },
        {
          term: 'Work order',
          def: 'A job with tasks, parts, hours and feedback, tracked from request to close.',
        },
        {
          term: 'Criticality',
          def: 'How much the failure of an asset matters: consequence combined with likelihood.',
        },
        {
          term: 'Backlog',
          def: 'Approved maintenance work not yet done, often shown in weeks of crew time.',
        },
        {
          term: 'PM compliance',
          def: 'Share of scheduled preventive maintenance tasks completed on time.',
        },
      ],
    },
    {
      id: 'eng.maintenance.planning',
      gist: 'Fill the available hours with prepared jobs; according to Palmer, schedule compliance above 90% points to a schedule that asks too little.',
      title: 'Planning and scheduling the work',
      pre: [
        {
          q: 'A job is neatly in the weekly schedule, with a technician assigned. On the day itself the part turns out to be missing. What went wrong here?',
          options: ['The job was planned, but not scheduled', 'The job was a breakdown, and you do not plan those', 'The job was scheduled by week, it should be by year', 'The job was scheduled, but not planned'],
          answer: 'The job was scheduled, but not planned',
          why: 'They are two tasks. Planning settles how: the steps, parts, tools and permits. Scheduling settles when and who. Skip the first and the technician arrives on time at a job that cannot start.',
        },
      ],
      parts: [
        {
          id: 'prepare',
          title: 'Planning prepares the job',
          teach: [
            'Planning prepares a job before anyone picks up a spanner. The result is a job plan: the steps, the parts and their numbers, special tools, permits and safety steps, the crafts needed and the estimated hours.\n\nThe planner, a dedicated person in the maintenance team, builds job plans and reuses them: a pump seal swap done every year should not be prepared from scratch every year.',
          ],
          why: ['A job without preparation stops the moment a part, permit or tool turns out to be missing. Preparing it once, and keeping the plan for next time, moves that searching out of the technician’s working hours.'],
          simpler: ['Think of a packing list for a holiday. Writing down what you need before you leave means you do not stand at the suitcase hunting for a passport. A list from the previous holiday can be reused.'],
          ask: ['r4'],
        },
        {
          id: 'wrench',
          title: 'Wrench time and the planner',
          teach: [
            'Without a plan a technician walks to the store, waits for a permit, finds the wrong part and walks back. That is where wrench time, the hands-on share of a shift, leaks away.\n\nDoc Palmer’s Maintenance Planning and Scheduling Handbook is often quoted for about one planner per 20 to 30 technicians, a rule of thumb that assumes many simple jobs. Pull the planner into today’s breakdowns and nobody prepares next week.',
          ],
          why: ['Time spent fetching, waiting and searching is not time on the machine. A planner who removes those gaps raises wrench time, but only if the planner stays away from the day’s breakdowns.'],
          simpler: ['Think of a trip to the DIY store halfway through a repair. Each missing screw means a drive there and back, and the repair itself only moves forward while your hands are on it.'],
          ask: ['r2'],
        },
        {
          id: 'schedule',
          title: 'The weekly schedule',
          teach: [
            'Scheduling decides when and who. Each week, start from the forecast hours per craft: the crew’s hours minus leave, training and meetings. Fill them with planned jobs in order of priority: the weekly schedule.\n\nPalmer argues for loading the full forecast hours. Break-in work, an urgent job that pushes into the schedule, will displace some jobs; that is expected, and those jobs roll to next week.',
          ],
          why: ['Starting from the hours people can really work, not the contract hours, keeps the schedule honest. Loading to that number and letting urgent work displace some jobs keeps the crew busy without hiding the overflow.'],
          simpler: ['Think of a train timetable. The railway company knows how many trains and drivers there are, fills the slots with planned services, and expects some delays to push trains into later slots.'],
          ask: ['r0'],
        },
        {
          id: 'compliance',
          title: 'Schedule compliance',
          teach: [
            'Schedule compliance is the share of scheduled hours, or jobs, actually done as scheduled. A target above 90% is often quoted as best in class.\n\nPalmer sees it differently for a fully loaded schedule: he expects most plants to land between about 40% and 90%, and reads a score above 90% as a sign the crew got too little work. So read the score next to the hours that were loaded.',
          ],
          why: ['Compliance only means something next to how full the schedule was. A near-perfect score on a light schedule says little, while a lower score on a full schedule with break-ins can be a healthy sign.'],
          simpler: ['Think of a revision plan for an exam. A plan packed with sessions will see some slip when something comes up, while a plan where every session is always done was probably too light.'],
          ask: ['r1', 'r3'],
        },
        {
          id: 'daily',
          title: 'Day to day',
          teach: [
            'Day to day, the supervisor turns the week into daily assignments, and urgent work enters through a short list of priority codes, such as “now”, “within 24 hours” and “this week”.\n\nThe failure modes: everything is priority 1, the planner spends the day chasing parts, a schedule is made and then ignored. A sharp question: what share of last week’s scheduled hours was done, and what broke in?',
          ],
          why: ['Priority codes only help when they separate urgent from routine, and they can only do that when few jobs get the top code. A schedule that is ignored, or a planner who chases parts, undoes the preparation.'],
          simpler: ['Think of a highlighter pen. If you mark every line on a page, the colour no longer tells you what matters, and you must read everything again.'],
          example: {
            kind: 'worked',
            text: 'Six technicians × 40 hours = 240 hours. Next week: leave 16 hours, training 8 hours, the daily meeting 2 hours per technician (12 hours). Forecast hours: 240 − 16 − 8 − 12 = 204 hours.\n\nThe planner loads 204 hours of planned jobs, most urgent first. During the week 38 hours of break-in work arrive, so some low-priority jobs roll over. On Friday, 160 of the 204 scheduled hours are done as scheduled.\n\nSchedule compliance: 160 / 204 = 78%. For a fully loaded week with that much break-in work, a reasonable result; the rolled-over jobs head next week’s schedule.',
          },
          ask: ['r5', 'c1', 'c0'],
        },
      ],
      said: 'What a planner says: “If I’m in the plant chasing a breakdown, nobody is preparing next week. Then next week is all breakdowns too.”',
      recall: [
        {
          q: 'A planner starts next week’s schedule from the crew’s gross hours. Which hours are taken off to get the forecast hours?',
          options: ['Break-in work and overtime', 'Leave, training and meetings', 'Hours of jobs that were done last week', 'The hours of the planner and the supervisor'],
          answer: 'Leave, training and meetings',
          why: 'Forecast hours are the crew’s hours minus leave, training and meetings. Break-in work is not taken off in advance; it displaces jobs during the week.',
        },
        {
          q: 'A crew had planned its whole week full. Breakdowns came in between that could not wait. At the end 70% of the planned work is done. Is that bad?',
          options: ['Yes, the crew did not work hard enough', 'Yes, more than 90% should have been done', 'You cannot know: the system has counted the work wrongly', 'No, with such a full week and urgent work it is normal'],
          answer: 'No, with such a full week and urgent work it is normal',
          why: 'Time for a breakdown comes off other work. A crew that reaches almost 100% each week has probably planned too little. So look not just at the figure, but also at how much urgent work there was. If you can reduce that, the figure rises by itself.',
        },
        {
          q: 'There is usually one planner, who prepares the jobs, for a set number of technicians. A plant with mostly long, complex jobs asks whether that number fits it. What do you answer?',
          options: ['It needs fewer planners, as long jobs are prepared a single time', 'More planners per technician, as complex jobs take longer to prepare', 'Plant size alone sets the ratio, whatever the jobs are', 'Planners help mainly with the day’s breakdown work'],
          answer: 'More planners per technician, as complex jobs take longer to prepare',
          why: 'The common ratio assumes many simple jobs. Complex work takes longer to prepare, so each planner can serve fewer technicians.',
        },
        {
          q: 'A maintenance crew gets 98% of each week’s schedule done, but the pile of approved work keeps growing. What is the most likely explanation?',
          options: ['The technicians are working far too slowly', 'The maintenance system calculates that percentage wrongly', 'The schedule asks too little of the team', 'Break-in work has been removed completely'],
          answer: 'The schedule asks too little of the team',
          why: 'Plan little and you finish almost everything. The score then looks good, but more work comes in than goes out. Schedule as much work as there are hours available. The score may well drop a little then.',
        },
        {
          q: 'A pump seal swap is done every year, and each year a technician prepares it from scratch. What should the planner do?',
          options: ['Build a job plan once and reuse it each year', 'Leave the preparation to the technician each time', 'Mark the job as break-in work', 'Move the job to the next shutdown'],
          answer: 'Build a job plan once and reuse it each year',
          why: 'A job plan holds the steps, parts, tools and hours, so a repeat job needs little new preparation.',
        },
        {
          q: 'Whoever requests a maintenance job gives it a priority, and 1 is the highest. In one plant everybody puts 1. What does that do to the urgent work?',
          options: ['The planner gets room to load more hours in the week', 'Break-in work disappears from the weekly schedule', 'More of the schedule gets done without any extra work', 'The top code stops separating real emergencies from routine'],
          answer: 'The top code stops separating real emergencies from routine',
          why: 'Priority codes only help when few jobs get the top code. If all requests carry it, the code no longer separates urgent from routine.',
        },
      ],
      practice: [
        {
          q: 'A planner turns a requested job into work for a particular day. Put the planner’s steps in the right order.',
          kind: 'order',
          items: ['Work out which steps, parts and hours the job needs', 'Check whether those hours still fit in the crew’s free time next week', 'Put the job that fits into the weekly schedule by priority', 'Split that weekly schedule into assignments for each day'],
          why: 'The job is prepared first, so you know how many hours it needs. You set those against the hours the crew has, after leave, training and meetings. What fits goes into the week by priority, and the supervisor turns that into daily work.',
        },
        {
          q: 'You spend a week beside the planner of a maintenance crew. What does each term you hear there mean?',
          kind: 'match',
          pairs: [
            ['Job plan', 'The preparation of a job: steps, parts, tools, hours'],
            ['Weekly schedule', 'Planned jobs loaded to the forecast hours'],
            ['Break-in work', 'Urgent work that displaces planned jobs'],
            ['Schedule compliance', 'The share of scheduled hours done as scheduled'],
          ],
          why: 'A well-prepared job goes smoothly, because everything is ready. You fill the crew’s hours for a week with such jobs. If urgent work then comes in between, something moves back. The last figure shows how much of the plan was left.',
        },
      ],
      situation: {
        scene: 'At a chemicals plant the only planner spends most of the day fetching parts for breakdowns. Technicians start most jobs without a job plan, and the maintenance manager says planning “doesn’t work here, we’re too reactive”.',
        ask: 'What do you suggest?',
        model: 'I think it’s the other way round: we’re reactive partly because nobody plans. Can we protect the planner from breakdowns for a few weeks, let the supervisor handle those, and have the planner prepare next week’s top jobs with parts kitted? Then we load a weekly schedule to the forecast hours and track schedule compliance and break-ins. If it works, we look at whether one planner is enough for this crew.',
        rubric: ['Separates the planner from breakdown work', 'Proposes job plans and a weekly schedule loaded to forecast hours', 'Measures schedule compliance and break-ins, and checks the planner ratio'],
      },
      sayIt: 'Explain to a maintenance manager in 60 seconds the difference between planning and scheduling and why the planner must stay out of breakdowns.',
      terms: [
        {
          term: 'Job plan',
          def: 'The preparation of a job: steps, parts, tools, permits, safety steps, crafts and estimated hours.',
        },
        {
          term: 'Planner',
          def: 'The person who prepares maintenance jobs and builds the weekly schedule; not the one who fixes breakdowns.',
        },
        {
          term: 'Weekly schedule',
          def: 'The planned jobs for next week, loaded to the forecast hours per craft in order of priority.',
        },
        {
          term: 'Break-in work',
          def: 'Urgent work that pushes into the weekly schedule and displaces planned jobs.',
        },
        {
          term: 'Schedule compliance',
          def: 'The share of scheduled hours or jobs done as scheduled.',
        },
      ],
    },
    {
      id: 'eng.maintenance.stores',
      gist: 'Spares only work if you can find them and trust them: a parts list per asset, kitting, a good service level and accurate stock.',
      title: 'Spare parts, kitting and the storeroom',
      pre: [
        {
          q: 'During a job technicians keep walking back to the store for a part they were missing. The manager wants to prevent that with “kitting”. What will the store then do?',
          hint: 'Think of a flat-pack kit: what has already been done before you start screwing it together?',
          options: ['Buy parts in larger quantities from now on', 'Give the technicians their own toolbox', 'Put the parts of one machine together in a crate', 'Set out everything for one job together beforehand'],
          answer: 'Set out everything for one job together beforehand',
          why: 'The technician picks up one bag or crate and has everything at hand. If something is missing, you notice before the job and not while the machine lies open. A crate per machine helps less: you still have to search in it.',
        },
      ],
      parts: [
        {
          id: 'list',
          title: 'A parts list per asset',
          teach: [
            'Which parts to stock, and how many, is a risk decision: stock what costs most when it is missing, and little of the rest. This lesson is the maintenance side: finding, issuing and trusting the parts.\n\nIt starts with a spare parts list per asset in the CMMS, also called the asset BOM (bill of materials): every spare that fits this machine, with its part number. Without one, the planner searches catalogues, and the same part ends up under three numbers.',
          ],
          why: ['A machine has many parts that look alike, so a part number is only reliable when it is linked to the asset. The list ends catalogue searches and stops the same part from being created under several numbers.'],
          simpler: ['Think of a key rack with a labelled hook for every key. Without labels you try keys until a key fits, and copies end up with different names.'],
          ask: ['r2'],
        },
        {
          id: 'kitting',
          title: 'Kitting',
          teach: [
            'Kitting: for a planned job the planner reserves the parts, and the store picks them into a kit, a box or bag labelled with the work order, before the job starts. The kit waits at a fixed spot or goes to the machine.\n\nKitting takes the walk to the store and the search out of the job. Before a shutdown it is essential, because hundreds of jobs start on the same morning.',
          ],
          why: ['Fetching and searching happen before the real work but eat the technician’s time. Moving that work to the store before the job starts keeps hands on the machine, which matters most when many jobs start on the same morning.'],
          simpler: ['Think of a flat-pack furniture box. Every screw and panel is together in the pack, so you build without hunting around the house for the missing parts.'],
          ask: ['r4', 'c0'],
        },
        {
          id: 'service',
          title: 'Service level',
          teach: [
            'The service level of the store is the share of requests for stocked parts filled straight from the shelf. A miss means a waiting technician, a longer MTTR or a rush order. Many plants aim for the mid to high 90s for stocked items; that is a rule of thumb, set per criticality.\n\nCheap consumables such as cable ties and standard bolts often sit in free-issue bins at the point of use, without booking.',
          ],
          why: ['A part missing from the shelf costs waiting time, a longer repair or a rush order. The share of requests filled straight away measures how often that happens, and cheap items can skip booking to stay quick.'],
          simpler: ['Think of a vending machine. What counts is the share of choices that come out straight away, and an empty slot sends the customer away or waiting for a refill.'],
          ask: ['r0'],
        },
        {
          id: 'accuracy',
          title: 'Inventory accuracy',
          teach: [
            'All of this needs inventory accuracy: the share of locations where the count on the shelf matches the system. If parts leave without booking, the system thinks they are there, the reorder never fires, and the shelf is empty on the night it matters.\n\nCycle counting checks a few locations every day instead of one big count a year, and fixes the causes of each mismatch.',
          ],
          why: ['The system orders from what it believes is on the shelf. When bookings are missed, that belief drifts from the truth, and counting a few locations each day finds the drift and its cause before it empties a shelf.'],
          simpler: ['Think of a bank balance. If some payments are never entered in the app, the screen shows money that is not there, and the bill bounces on the day it matters.'],
          ask: ['r1'],
        },
        {
          id: 'trust',
          title: 'Trust in the store',
          teach: [
            'Experts argue about open stores (fast, based on trust) against closed stores (a storekeeper, accurate). Open stores only work with simple booking, such as scanning.\n\nA telling sign is squirrel stores: private stashes of parts in lockers and toolboxes. They show the store is not trusted. A sharp question: if this asset fails tonight, can the night shift find the right part, under the right number, in 15 minutes?',
          ],
          why: ['Private stashes appear when the store has been empty or slow, and they spoil the stock counts in turn. Trust returns when the right part is found fast under the right number, which the night shift question tests.'],
          simpler: ['Think of a stationery cupboard that is often empty. People start keeping their own pens in their drawers, which shows they do not trust the cupboard and makes the real stock harder to count.'],
          example: {
            kind: 'faded',
            text: 'A plant’s store received 1,200 requests for stocked parts last quarter; 1,104 were filled straight from the shelf. On the 300 planned jobs a month, technicians spend on average 25 minutes per job fetching parts. A kitting pilot is expected to cut that to 5 minutes per job.',
            ask: 'What is the store’s service level, and how many technician hours a month would kitting free?',
            reveal: 'Service level: 1,104 / 1,200 = 92%, below the mid-90s many plants aim for; check which parts missed and whether they are critical.\n\nKitting: (25 − 5) × 300 = 6,000 minutes = 100 hours a month, more than half a technician. Those hours only turn into wrench time if the planner kits the jobs a day ahead.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What a technician says: “The system says there are two seals. There aren’t. There never are.”',
      recall: [
        {
          q: 'A technician on a breakdown asks the store for a stocked part and the shelf is empty. What does this miss most likely cause?',
          options: ['A drop in the number of preventive jobs', 'A wait for the part, a longer repair time or a rush order', 'A higher stock count in the system', 'A cheaper price for the stocked part from the supplier'],
          answer: 'A wait for the part, a longer repair time or a rush order',
          why: 'The technician cannot go on and the machine stands still longer, or someone pays extra for a rush. That is why a store measures its service level: how often a requested part comes straight from the shelf.',
        },
        {
          q: 'A store’s system reorders filters as soon as five are left. At night technicians often take a few, without booking that. What goes wrong?',
          options: ['The system orders too early, and the shelf overflows', 'The shelf runs empty, while the system orders nothing', 'The system blocks the next issue of filters', 'The system orders double to make up the difference'],
          answer: 'The shelf runs empty, while the system orders nothing',
          why: 'The system orders from what it believes is on the shelf. Unbooked parts leave a gap between the system and the shelf, and the shelf runs empty when it matters.',
        },
        {
          q: 'A planner prepares a job on a pump and opens the spare parts list of that pump in the maintenance system. What does that list give?',
          options: ['A lower price on spare parts', 'An automatic order for the part after a breakdown', 'Proof that the parts are on the shelf', 'The right part numbers for that machine'],
          answer: 'The right part numbers for that machine',
          why: 'It links every fitting spare to the asset, so nobody searches catalogues or creates duplicate numbers.',
        },
        {
          q: 'You find technicians keeping private stashes of spare parts in their lockers. What does that tell you first?',
          options: ['The technicians are stealing parts', 'They don’t trust the store', 'The store holds too much stock overall', 'They’d rather not walk to the store for one little bolt'],
          answer: 'They don’t trust the store',
          why: 'Squirrel stores grow when the store is often empty or slow; they also make the inventory less accurate. Walking distance is solved in the open, with booked stock close to the work; hiding parts in a locker points to distrust.',
        },
        {
          lintOk: 'Preparing a job also covers permits, so it seems part of the kit; kitting is about parts.',
          q: 'From now on the store lays out all the parts for a job beforehand, in one labelled bag. The jobs themselves stay the same. What does that gain?',
          options: ['The technician no longer has to walk and search', 'The plant needs to keep fewer parts in stock', 'The store has less work on a job', 'The planner need not look up any part numbers'],
          answer: 'The technician no longer has to walk and search',
          why: 'Technicians often lose a lot of time during a job on fetching and searching. That now happens beforehand, so they can start at once. The work does not disappear: the store packs the bag, and the planner still looks up the part numbers. Nor does the stock get any smaller.',
        },
      ],
      practice: [
        {
          q: 'A technician has to repair a pump on Thursday. He wants everything in one crate by then, so he does not have to search. In what order is that arranged?',
          kind: 'order',
          items: ['The planner reserves the parts for the job', 'The store puts those parts in a crate with the job number', 'The crate goes to the pump or to a fixed spot', 'The technician takes the crate and starts'],
          why: 'Without a reservation someone else may take the parts first. The store only knows from that reservation what has to go in the crate. And with the number on it the technician knows which crate is his. Setting out parts per job like this is called kitting.',
        },
        {
          q: 'You visit the spare parts store of a plant. What does each term you hear there mean?',
          kind: 'match',
          pairs: [
            ['Spare parts list', 'The spares that fit one asset, with part numbers'],
            ['Service level', 'The share of requests filled straight from the shelf'],
            ['Inventory accuracy', 'The share of locations where the count matches the system'],
            ['Cycle counting', 'Counting a few locations every day'],
          ],
          why: 'The list gives you the right number. Whether the part is actually there is what the service level says. If the computer does not match the shelf, nothing is reordered in time. By counting a few locations each day you weed out such errors.',
        },
      ],
      situation: {
        scene: 'At a paper mill, breakdown repairs often wait hours for parts, although the store holds €4 million in stock. The store manager says: “We have everything; maintenance just books the wrong numbers.”',
        ask: 'How do you find out where it goes wrong?',
        model: 'Let’s follow the last ten parts-related delays: was the part not in the system, in the system but not on the shelf, or on the shelf under another number? That tells us whether it is the asset parts lists, inventory accuracy or booking. Meanwhile, for the critical assets, can we check the parts lists and cycle-count their spares first?',
        rubric: ['Traces real delays instead of taking either side’s word', 'Separates missing parts lists, inaccurate stock and wrong bookings', 'Starts the fix on the critical assets'],
      },
      sayIt: 'Explain to a store manager in 60 seconds why kitting, a spare parts list per asset and inventory accuracy matter to maintenance.',
      terms: [
        {
          term: 'Spare parts list',
          def: 'The list of spares that fit one asset, with part numbers, kept in the CMMS; also called the asset BOM.',
        },
        {
          term: 'Kitting',
          def: 'Collecting the reserved parts for a work order into one labelled kit before the job starts.',
        },
        {
          term: 'Service level',
          def: 'The share of requests for stocked parts filled straight from the shelf.',
        },
        {
          term: 'Inventory accuracy',
          def: 'The share of storage locations where the physical count matches the system.',
        },
        {
          term: 'Cycle counting',
          def: 'Counting a few storage locations every day instead of one full count a year.',
        },
      ],
    },
    {
      id: 'eng.maintenance.shutdown',
      gist: 'Freeze the scope on a fixed date and plan a contingency for discovery work; the critical path sets the end date.',
      title: 'Planned shutdowns',
      pre: [
        {
          q: 'A plant is down for two weeks in October for major maintenance. From June no job may simply be added to the list. Why so early?',
          options: ['You arrange parts, permits and contractors on a fixed list', 'Technicians can then no longer take leave during the stop', 'The maintenance budget can then no longer rise that year', 'Production then knows months ahead when the line restarts'],
          answer: 'You arrange parts, permits and contractors on a fixed list',
          why: 'Some parts take months to arrive, and a contractor has to know how many people to send. That only works if the list no longer moves. If a job does come up later, someone decides on it separately. Planners call this freezing the scope.',
        },
      ],
      parts: [
        {
          id: 'scope',
          title: 'What a shutdown is',
          teach: [
            'A shutdown, also called a turnaround or outage, stops a line or a whole plant for days or weeks to do work that cannot be done while running: internal inspections, big overhauls, statutory inspections and project tie-ins.\n\nIt runs in phases: collect and challenge the scope, plan, prepare, execute, start up, and close out with lessons learned. The cost is lost output plus labour, contractors and parts, so every hour counts.',
          ],
          why: ['Output is lost while a line stands still, so work that can only be done in a stop is gathered into one planned window. Phases force the job list to be challenged and prepared before the line stops.'],
          simpler: ['Think of a shop closed for refurbishment. Every day shut costs the takings and the builders’ wages, so the work is planned to the hour.'],
          model: { id: 'eng.maintenance.shutdown.scope', after: 0 },
          ask: ['r4', 'c0'],
        },
        {
          id: 'freeze',
          title: 'The scope freeze',
          teach: [
            'Every job on the list is challenged: must it be done during the stop, or can it be done running? Then comes the scope freeze, a fixed date after which the list is closed and late jobs need a change procedure with sign-off.\n\nScope growth is the work added after the freeze. AP-Networks, a benchmarking firm, keeps a database of over 1,350 turnarounds, mostly in process industry; summaries of it quote scope growth from freeze to execution of 19% on average and 7% for the best quarter.',
          ],
          why: ['Parts with long delivery times, contractors and permits are arranged against a job list. If that list keeps changing, the arrangements no longer match the work, so late jobs need a sign-off.'],
          simpler: ['Think of the guest list of a wedding that closes on a set date. The food and chairs are ordered against that list, and a guest added later means scrambling.'],
          ask: ['r0'],
        },
        {
          id: 'growth',
          title: 'Discovery and critical path',
          teach: [
            'Two kinds of growth. Emergent work: equipment that breaks between the freeze and the stop. Discovery work: what you only find once equipment is opened, such as a cracked shaft. You cannot freeze discovery away, so you plan a contingency for it.\n\nThe duration follows the critical path: the longest chain of dependent work, which sets the end date. A delay on a critical path job delays the restart; elsewhere it may not.',
          ],
          why: ['Some growth cannot be frozen away: emergent work breaks beforehand and discovery work hides until equipment is opened. A contingency covers it, and the longest chain of dependent jobs sets the end date.'],
          simpler: ['Think of a tailor altering an old coat. Some moth holes only show once the lining is opened, so the quote leaves room for surprises.'],
          model: { id: 'eng.maintenance.shutdown.growth', after: 0 },
          ask: ['r1', 'r2'],
        },
        {
          id: 'execution',
          title: 'Execution and start-up',
          teach: [
            'Execution is dense: shifts around the clock, many contractors, many permits and lockouts (isolating the energy sources before work). Daily progress meetings track critical path jobs.\n\nStart-up is a risk of its own: after so much opening and refitting, infant mortality shows up as leaks and misalignment. A punch list, the open points still to finish or check, is walked before the restart.',
          ],
          why: ['Many crews, permits and isolations run at the same time, so daily tracking of critical path jobs keeps delays visible. Opening and refitting also brings faults of its own, which a punch list catches before full load.'],
          simpler: ['Think of the opening night of a play after the set was rebuilt. A large crew works around the clock, and before the curtain goes up someone walks through with a list of what is still to be checked.'],
          ask: ['r3'],
        },
        {
          id: 'failures',
          title: 'Why shutdowns go wrong',
          teach: [
            'Experts argue about frequency: fewer, longer stops against more, shorter ones. Inspection based on risk can stretch intervals, but stretching them blindly moves failures into production time.\n\nThe usual failure modes: late materials, scope growth through the back door, contractors waiting for permits, and a rough start-up. A sharp question: what was frozen when, and what was added after?',
          ],
          why: ['Each failure mode weakens the link between plan and result: late materials and late jobs break the preparation, and a stretched interval hides risk. Asking what was frozen when, and what came later, shows which link broke.'],
          simpler: ['Think of a conference where more and more sessions are added after the programme was fixed. The room bookings and the catering no longer fit, and nobody can say which change caused the delay.'],
          example: {
            kind: 'faded',
            text: 'A five-day line shutdown has a frozen scope of 2,400 job hours and a contingency for discovery work of 10% (240 hours). After the freeze, 300 hours of jobs are added: some breakdowns before the stop, some “while we’re at it” requests. During the stop, opened equipment shows 240 hours of discovery work.',
            ask: 'What is the total scope growth, how does it compare with the AP-Networks figures, and which part should not have happened?',
            reveal: 'Growth: (300 + 240) / 2,400 = 22.5%, above the 19% average and far above the best quarter’s 7%.\n\nThe 240 discovery hours exactly used the 10% contingency; that is what it was for. The 300 added hours are the problem: the real breakdowns were unavoidable, but the “while we’re at it” jobs should have gone through the change procedure. Lesson: report growth by source.',
          },
          ask: ['r5', 'c1'],
        },
      ],
      said: 'What a shutdown manager says: “The freeze was in March. By the stop we had two hundred jobs nobody had planned parts for.”',
      recall: [
        {
          q: 'The job list for a planned shutdown is closed. Still, more jobs come in, a few of them really needed. The reserve hours are for damage that shows once machines are opened. What do you do with the late jobs?',
          hint: 'The list is closed, yet a job may really be needed. How do you let it in without everything slipping through?',
          options: ['Pay for them from the reserve hours as long as there are any', 'Have them judged one by one and signed off as a change', 'Let them in if they take less than half a day of work', 'Move them along to the next planned shutdown'],
          answer: 'Have them judged one by one and signed off as a change',
          why: 'One by one you weigh whether the job really has to be done now, and whether parts, permits and people can still be arranged. Letting small jobs in unseen seems innocent, but that is just how the list grows. If the reserve is used up, you have nothing left when a machine turns out to be broken inside.',
        },
        {
          q: 'In a planned shutdown two chains of jobs run side by side. Chain A takes six days with four technicians, chain B four days with thirty technicians. In B a job runs a day late. What happens to the restart?',
          options: ['It moves by a day, because the delay simply carries through', 'It moves by a day, because most of the work is in chain B', 'It stays put, because thirty people can catch up a day', 'It stays put, because chain A still takes longer'],
          answer: 'It stays put, because chain A still takes longer',
          why: 'The longest chain, the critical path, sets the end date. Chain B has two days of slack, so nothing moves even without catching up. If chain A had been a day late, the restart would have moved, even though just four people work there.',
        },
        {
          q: 'A plant is down for a week for major maintenance. Technicians open a machine and see a cracked shaft. Nobody could have known beforehand. How could the planner have allowed for this?',
          options: ['By refusing no requests after the job list was closed', 'By repairing broken machines before the stop', 'By keeping some hours and money in reserve', 'By having the statutory inspections done earlier'],
          answer: 'By keeping some hours and money in reserve',
          why: 'You do not know what you will find, but you do know that you will find something when you open up machines. With a reserve you can replace the shaft without the plant starting up late. Such work is called discovery work.',
        },
        {
          q: 'In the first days after a big shutdown the line has several leaks and two bearing failures. What is the most likely cause?',
          options: ['The equipment was simply worn out before the stop', 'Production is running the line too fast after the stop', 'The shutdown was planned too long in advance', 'Faults brought in while refitting during the shutdown'],
          answer: 'Faults brought in while refitting during the shutdown',
          why: 'In a big shutdown a lot is opened and closed again. A crooked gasket or a badly fitted bearing then shows in the first days. So go through all open points before the start and start up step by step, and you find some of them earlier.',
        },
        {
          q: 'A plant is down for major maintenance. The director asks why each hour is so expensive. What is the best answer?',
          options: ['The parts are then bought in one go', 'The line earns nothing and extra people are at work', 'The plant’s own technicians work overtime during the stop', 'The first products after the restart are often scrap'],
          answer: 'The line earns nothing and extra people are at work',
          why: 'You pay on two sides: no money comes in, and contractors and technicians cost money by the hour. Overtime and start-up scrap are often there too, but are a small part. Parts cost the same however long the stop lasts. If he asks only about wages, overtime is the right answer.',
        },
        {
          q: 'Each year a plant stops for a week to open up and check its machines. To save money, that becomes once every two years. Nobody has looked into whether that is possible. What will probably happen?',
          options: ['The plant starts up more smoothly after the stop', 'The stop itself takes less time than before', 'More breaks down while the plant is running', 'The list of jobs for the stop gets shorter'],
          answer: 'More breaks down while the plant is running',
          why: 'A crack you would have found in the stop now grows for another year. It then breaks at a moment when you want to produce, and that costs far more. Waiting longer is sometimes possible, but first check the risk per machine.',
        },
      ],
      practice: [
        {
          q: 'A plant is going to stop for a week of major maintenance. Put the phases in the right order.',
          kind: 'order',
          items: ['Collect all the jobs and strike those that are not needed', 'Put the remaining jobs into a time schedule', 'Arrange parts, permits and contractors for that schedule', 'Do the jobs while the plant stands still', 'Get the plant running again'],
          why: 'First it is settled which jobs go in, then comes the time schedule (planning), then everything for it is arranged (preparing). After execution and start-up you close with the lessons learned.',
        },
        {
          q: 'You help prepare a planned stop of the plant for major maintenance (a shutdown). What does each term you hear in the meetings mean?',
          kind: 'match',
          pairs: [
            ['Scope freeze', 'The date after which the job list is closed'],
            ['Scope growth', 'Work added after the freeze'],
            ['Discovery work', 'Work found only once equipment is opened'],
            ['Critical path', 'The longest chain of dependent work'],
          ],
          why: 'As long as the list is open, you cannot fix parts and people. Jobs added after that make the standstill longer. Surprises when opening up are part of it, so you keep time in reserve. And if the longest chain overruns, the plant starts up later.',
        },
      ],
      situation: {
        scene: 'At a steel plant the yearly shutdown overran by three days last year. The plant manager wants this year’s shutdown planned “with 20% extra time, to be safe”.',
        ask: 'What do you ask before agreeing?',
        model: 'Where did last year’s three days come from: work added after the freeze, discovery work, late parts or a slow start-up? If it was added work, a firmer freeze and change procedure help more than extra days. Discovery work needs a contingency sized from last year’s findings, and only critical path delays move the end. Can we take last year’s job list and mark each overrun by cause?',
        rubric: ['Asks for the causes of last year’s overrun before adding time', 'Separates added work, discovery work and start-up problems', 'Links extra time to the critical path and a contingency sized from data'],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why a shutdown overruns and what a scope freeze and the critical path have to do with it.',
      terms: [
        {
          term: 'Scope freeze',
          def: 'The date after which the shutdown job list is closed; later jobs need a change procedure.',
        },
        {
          term: 'Scope growth',
          def: 'Work added after the scope freeze, as a share of the frozen scope.',
        },
        {
          term: 'Discovery work',
          def: 'Work found only once equipment is opened during the shutdown.',
        },
        {
          term: 'Critical path',
          def: 'The longest chain of dependent work; it sets the end date.',
        },
        {
          term: 'Punch list',
          def: 'The open points still to finish or check before a restart.',
        },
      ],
    },
    // Topic: Measuring maintenance
    {
      id: 'eng.maintenance.metrics',
      gist: 'MTBF is run time divided by failures, MTTR is repair time divided by failures; availability is MTBF / (MTBF + MTTR).',
      title: 'MTBF, MTTR and availability',
      pre: [
        {
          q: 'A machine runs 500 hours, not counting repair time, and has 5 breakdowns with 10 hours of repair in total. What is the MTBF (mean time between failures: running hours per breakdown)?',
          options: ['500 hours', '50 hours', '98 hours', '100 hours'],
          answer: '100 hours',
          why: 'MTBF = running time / number of failures = 500 / 5 = 100 hours. The repair hours give the MTTR instead: 10 / 5 = 2 hours.',
        },
      ],
      parts: [
        {
          id: 'defs',
          title: 'MTBF and MTTR',
          teach: [
            'MTBF (mean time between failures) = total running time / number of failures. It measures reliability: how often the machine breaks. A press that runs 480 hours with 12 breakdowns has an MTBF of 40 hours.\n\nMTTR (mean time to repair) = total repair time / number of failures. It measures maintainability: how fast you get the machine running again.',
          ],
          why: ['Dividing time by the number of failures turns a long log into a typical gap between failures or a typical repair. Reliability and maintainability become separate numbers, so a team sees which of the two to improve.'],
          simpler: ['Think of an office printer that jams now and then. The printing time divided by the jams says how long it usually runs between jams, and the average time to clear a jam is the other measure.'],
          model: { id: 'eng.maintenance.metrics.defs', after: 0 },
          ask: ['r0'],
        },
        {
          id: 'repair',
          title: 'What MTTR contains',
          teach: [
            'MTTR covers everything from stop to restart: noticing, calling the technician, walking there, diagnosis, finding the part, the repair itself, testing and restarting.\n\nWrench time, the minutes a technician actually works on the machine with tools, is often the smallest piece; commonly quoted figures put it at about 25 to 35% of a crew’s day, and plants differ widely. Waiting for people, permits and parts is the biggest piece. That’s where the quick wins are.',
          ],
          why: ['Repair time is more than the repair itself: the clock runs while people notice, call, walk, wait and test. Most of it is usually waiting, so shortening the wait often beats working faster.'],
          simpler: ['Think of an ambulance call. Of the whole time from the call until the patient is treated, only a small part is the treatment itself; the rest is driving, finding the address and getting in.'],
          model: { id: 'eng.maintenance.metrics.repair', after: 0 },
          ask: ['r2', 'c0'],
        },
        {
          id: 'avail',
          title: 'Availability',
          teach: [
            'Availability follows from the two: MTBF / (MTBF + MTTR), the share of time the machine can run. With an MTBF of 40 hours and an MTTR of 2 hours, availability is 40 / 42 = 95.2%.\n\nYou raise it by making breakdowns rarer (MTBF up) or shorter (MTTR down). Note: the availability inside OEE (a measure of lost line time) also counts changeovers and waiting for material, so it is usually lower.',
          ],
          why: ['A machine loses availability both by failing often and by taking long to recover. The formula compares running time with running time plus repair time, and OEE adds more kinds of lost time.'],
          simpler: ['Think of a swimming pool that is open on paper all day but closes now and then for cleaning and a broken pump. The share of the day that people can really swim is its availability.'],
          ask: ['r1'],
        },
        {
          id: 'stoplist',
          title: 'The stop list',
          teach: [
            'Everything starts from the stop list: the log of every stop with start time, duration and reason, from the machine’s control system or written by operators.\n\nAlways ask for the definitions. Does a 3-minute jam count as a failure, or only stops over 10 minutes? Is running time counted in production hours or calendar hours? Including micro-stops, short jams of seconds to minutes, can turn an MTBF of 40 hours into one of 2.',
          ],
          why: ['Without a log of stops there is nothing to divide. The numbers swing with the definition of a failure, so the definitions decide what the result means and must be asked for.'],
          simpler: ['Think of a lab notebook in which every experiment is written down with a time and a reason, so later you can count and compare, but only if everyone writes down the same kind of event.'],
          ask: ['r4'],
        },
        {
          id: 'caveats',
          title: 'Averages and gaming',
          teach: [
            'MTBF is not a lifetime: an MTBF of 10,000 hours does not mean each part lasts 10,000 hours. It is an average across many parts and failures. For parts you throw away rather than repair, engineers say MTTF (mean time to failure).\n\nA common failure mode is gaming: a long breakdown booked as “planned”, or one stop split in two. A sharp question: show me the five longest stops last month, and how the clock was run for each.',
          ],
          why: ['An average hides the spread: some parts fail early and others last far longer. Numbers also invite gaming, so checking how the longest stops were booked shows whether the figures can be trusted.'],
          simpler: ['Think of the average age of the people in a town. It says nothing about the person you meet next: some are children, some are very old.'],
          example: {
            kind: 'worked',
            text: 'A filling machine, four weeks, two shifts of 8 hours, five days a week: 4 × 5 × 16 = 320 planned hours. The stop list shows 8 breakdowns over 10 minutes: 0.5, 1.5, 3, 0.75, 2, 0.25, 4 and 0.5 hours, total 12.5 hours.\n\nRunning time 320 − 12.5 = 307.5 hours. MTBF = 307.5 / 8 = 38.4 hours. MTTR = 12.5 / 8 = 1.56 hours. Availability = 38.4 / (38.4 + 1.56) = 96.1%.\n\nThe two longest stops, 3 and 4 hours, were both waiting for a spare part: 7 of the 12.5 hours, 56% of the downtime.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What engineers say: “The MTTR looks bad, but the repair itself is twenty minutes. The rest is waiting for the part from the stores on the other site.”',
      recall: [
        {
          q: 'A machine stood still for four hours because of one breakdown. The shift leader writes it down as two breakdowns of two hours. Which figure looks better than it is because of that?',
          options: ['The average length of a breakdown', 'The average time between two breakdowns', 'The share of time the machine runs', 'No figure: it is still four hours of standstill'],
          answer: 'The average length of a breakdown',
          hint: 'Work out each figure with one breakdown of four hours, and then with two of two hours.',
          why: 'The average length, the MTTR, drops from four to two hours, while nobody repaired any faster. The time between breakdowns, the MTBF, gets worse instead: there are more of them. And the running time stays the same. So look at the list itself too.',
        },
        {
          q: 'Two departments measure what percentage of the time a machine runs. Maintenance counts breakdowns as standstill and gets 95%. Production counts all standstill and gets 85%. How is that possible?',
          hint: 'A machine can also stand still without being broken. When?',
          options: ['Maintenance measures breakdowns as too short', 'Production also counts changeovers and waiting for material', 'Production leaves out breakdowns of less than an hour', 'Maintenance counts the nights as running time'],
          answer: 'Production also counts changeovers and waiting for material',
          why: 'A machine that is being changed over is not broken, but it makes nothing either. So both figures can be right. Maintenance uses MTBF and MTTR, production the availability from the OEE. So always say which standstill you count.',
        },
        {
          q: 'A breakdown of a machine takes four hours on average: a quarter of an hour before the technician arrives, three hours to fetch the part and three quarters of an hour to repair. What shortens the standstill per breakdown most?',
          options: ['Training the technicians, so that they repair faster', 'Running the machine more gently, so that it wears less', 'Keeping parts that often fail next to the machine', 'Replacing parts that wear more often, at fixed times'],
          answer: 'Keeping parts that often fail next to the machine',
          why: 'The fetching almost disappears, so of the four hours about one is left. Repairing faster can save three quarters of an hour at most. Running more gently or replacing more often may give fewer breakdowns, but each breakdown then still takes just as long. The average length is called the MTTR.',
        },
        {
          q: 'A supplier says about his bearings: “on average 10,000 running hours between two failures”. Four colleagues draw a conclusion from that. Who is wrong?',
          options: ['“There are bearings that last less than 10,000 hours”', '“A bearing with 20,000 hours would be more reliable”', '“I want to know what he counts as a failure”', '“So we need do nothing for the first 10,000 hours”'],
          answer: '“So we need do nothing for the first 10,000 hours”',
          why: 'It is an average, not a guarantee. Some bearings fail after 500 hours and others after 30,000. Whoever counts on it is stopped unexpectedly. This average is called the MTBF.',
        },
        {
          q: 'Two plants have the same machine. One reports an average of 40 hours between failures, the other 2 hours. The second also counts each hiccup of a few seconds as a failure. What do you conclude?',
          options: ['The first plant maintains the machine better', 'You cannot tell, because they do not count the same way', 'The real number lies roughly in between', 'The second plant must repair faster'],
          answer: 'You cannot tell, because they do not count the same way',
          why: 'If the first plant counted the hiccups too, it might also end up at 2 hours. So first agree on what a failure is, and then compare again. The average time between failures is called the MTBF.',
        },
      ],
      practice: [
        {
          q: 'A machine stops at night and works again two hours later. Where does that time go? Put the pieces in the order in which they happen.',
          kind: 'order',
          items: ['The operator notices that the machine has stopped', 'The operator calls a technician, who comes over', 'The technician finds out what is broken', 'The technician fetches the part that is needed', 'The technician fits the part and tests'],
          why: 'You only know which part you need once you know what is broken. The repair itself is just the last piece. Often you gain more from calling sooner or keeping parts close by. The average time from stop to running again is called the MTTR.',
        },
        {
          q: 'You read a report on how often machines break down and how long that lasts. What does each term in it mean?',
          kind: 'match',
          pairs: [
            ['MTBF', 'Running time divided by the number of failures'],
            ['MTTR', 'Repair time divided by the number of failures'],
            ['MTTF', 'Used for parts that are thrown away, not repaired'],
            ['Stop list', 'The log of every stop with start, duration and reason'],
          ],
          why: 'How often something fails and how long it then takes are two separate problems. You solve the first with better maintenance, the second with faster repairs. Both numbers come from the stop list, so if nobody fills that in well, they are wrong.',
        },
      ],
      situation: {
        scene: 'You’re at a packaging client. The maintenance KPI board (the board with the key performance figures) shows an MTTR of 45 minutes, nicely green. The operators tell you the line is often down for hours.',
        ask: 'What do you ask?',
        model: 'When does the MTTR clock start: when the machine stops, or when the technician arrives? And when does it stop: repair done, or line running good product again? If it starts at arrival, the waiting time is invisible. Can we take last month’s stop list and time five breakdowns from stop to good product?',
        rubric: ['Asks when the MTTR clock starts and stops', 'Points out that waiting time may be hidden', 'Proposes checking a few real breakdowns end to end'],
      },
      sayIt: 'Explain to a production manager in 60 seconds what MTBF and MTTR are and how they give availability.',
      terms: [
        {
          term: 'MTBF',
          def: 'Mean time between failures: running time divided by number of failures.',
        },
        {
          term: 'MTTR',
          def: 'Mean time to repair: from stop to running again, divided by number of failures.',
        },
        {
          term: 'Availability',
          def: 'MTBF / (MTBF + MTTR): the share of time the asset can run. The availability in OEE also counts changeovers, so it is usually lower.',
        },
        {
          term: 'Stop list',
          def: 'The log of every stop with start, duration and reason.',
        },
        {
          term: 'Wrench time',
          def: 'Share of a technician’s shift spent on actual hands-on work.',
        },
      ],
    },
    {
      id: 'eng.maintenance.workmix',
      gist: 'Split maintenance hours into planned and unplanned work, and within that watch the reactive share: immediate corrective hours divided by all hours.',
      title: 'Where maintenance hours go',
      pre: [
        {
          q: 'A pump leaks. A technician sees the leak and puts the pump right again. Maintenance has its own name for each kind of work. What is this work called?',
          options: ['Preventive: work to stay ahead of a breakdown', 'Corrective: repairing something that is already wrong', 'Condition-based: work after a reading that is too high', 'Predictive: work at a forecast moment'],
          answer: 'Corrective: repairing something that is already wrong',
          why: 'The leak was already there, so the technician corrects. The other three happen before anything is broken: on a fixed date, after a reading or at a forecast moment. The European standard EN 13306 divides the work this way too.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Preventive and corrective',
          teach: [
            'EN 13306, the European standard for maintenance terms, splits all work into preventive maintenance, done before a failure to lower its chance, and corrective maintenance, done after a fault has been recognised.\n\nCorrective work comes in two kinds. Immediate corrective maintenance is done straight away, because the fault cannot wait. Deferred corrective maintenance is postponed to a later moment: the guard noticed on Monday and fixed on Thursday.',
          ],
          why: ['The standard splits work by when it is done relative to a fault, so everyone uses the same words. Splitting corrective work by urgency separates the repair that cannot wait from the one that can.'],
          simpler: ['Think of a lift in an office building. A service visit before it breaks is a kind of work, and a repair after it gets stuck is another. After it gets stuck, the engineer fixes it at once, or it stays out of order until the weekend.'],
          model: { id: 'eng.maintenance.workmix.kinds', after: 0 },
          ask: ['r6'],
        },
        {
          id: 'planned',
          title: 'Planned against unplanned',
          teach: [
            'Planned work is a different axis: work prepared by a planner before it starts, with a job plan and parts. A deferred corrective repair can be planned work; a preventive job started without preparation is not.\n\nSo “reactive” is not the same as “corrective”. The useful split for a consultant is planned against unplanned hours, and within that, how much was immediate.',
          ],
          why: ['Preparation is a separate question from timing. Work can be corrective and still prepared, or preventive and still not prepared, so planned against unplanned hours shows how much firefighting is hidden.'],
          simpler: ['Think of a cracked window. You can book a glazier for next week, who measures the pane and brings it on the day, or you can tape a plastic sheet over it in a hurry tonight. Both are repairs, but only the first is prepared work.'],
          model: { id: 'eng.maintenance.workmix.planned', after: 0 },
          ask: ['r2', 'r4'],
        },
        {
          id: 'reactive',
          title: 'The reactive share',
          teach: [
            'In the CMMS each work order type, the category on the work order such as PM, condition-based, corrective or project, makes this visible.\n\nThe reactive share, here immediate corrective hours divided by all maintenance hours, is the warning light; some plants count the work that breaks into the weekly schedule instead. Practitioners often call under about 10 to 15% strong; above 30%, as in a struggling plant, the team is firefighting. Overtime rises with it.',
          ],
          why: ['Work order types make the split visible in the CMMS. A large reactive share means hours go to whatever breaks, so preventive jobs slip and overtime climbs, which is why it works as a warning light.'],
          simpler: ['Think of a fire station. If the crew is out on callouts most of the day, there is no time for the fire-safety visits that would prevent fires.'],
          ask: ['r0', 'c0'],
        },
        {
          id: 'sampling',
          title: 'Work sampling',
          teach: [
            'Hours in the CMMS show what work was done, not how the time went. For that, plants run a work sampling study: an observer notes at random moments what each technician is doing: hands-on work, travel, waiting for parts, waiting for a permit, instructions, breaks.\n\nThe hands-on share is the wrench time. Announce the study beforehand and keep names out: it measures the system, not the people.',
          ],
          why: ['Booked hours say what work was done, not what the day looked like. Random observations catch waiting, travel and searching in proportion to how long they take, which a work order never records.'],
          simpler: ['Think of a camera that photographs a park bench at random moments. The share of photos with somebody sitting on it shows how much the bench is used, without anyone watching it all day.'],
          ask: ['r1', 'r3'],
        },
        {
          id: 'gaming',
          title: 'When numbers mislead',
          teach: [
            'The common failure modes: an emergency booked as PM, so the reactive share looks better; small jobs done without a work order, so they vanish; and “planned” that only means someone typed a date.\n\nA sharp question: if I take 20 work orders marked as planned, how many had a job plan and kitted parts before the start?',
          ],
          why: ['Each trick moves hours into a more flattering box: an emergency booked as PM, a small job with no order, a date typed to count as planned. Checking a sample against real preparation shows how much the number is worth.'],
          simpler: ['Think of a football league table. If a goal is booked for the wrong team, the table looks different from reality although the match was the same.'],
          example: {
            kind: 'worked',
            text: 'A month of maintenance hours at a food plant, 1,600 hours in total: PM 480, condition-based tasks 160, deferred corrective 400 (of which 360 with a job plan and parts), immediate corrective 520, improvement projects 40.\n\nPlanned work: 480 + 160 + 360 + 40 = 1,040 hours, 1,040 / 1,600 = 65%. Reactive share: 520 / 1,600 = 32.5%. Preventive and condition-based together: 640 / 1,600 = 40%.\n\nReading: well short of the 85% planned that is often quoted for good plants, and a third of all hours is firefighting.',
          },
          ask: ['r5', 'c1'],
        },
      ],
      said: 'What a maintenance supervisor says: “On paper half our work is planned. In reality planned means somebody put a date on it.”',
      recall: [
        {
          q: 'A plant manager suspects that his maintenance team is mostly firefighting and never gets round to normal work. He wants one number to follow that. Which number shows it best?',
          options: ['What share of the hours goes to routine checks', 'What share of the hours goes to urgent repairs', 'How many jobs were finished in a month', 'How many hours were worked by contractors'],
          answer: 'What share of the hours goes to urgent repairs',
          why: 'An urgent repair cannot wait and pushes other work aside. If it takes more than about 30% of the hours, the team is firefighting. Many finished jobs says little: they may all be breakdowns. This number is called the reactive share.',
        },
        {
          q: 'You note at random moments what each technician is doing: hands-on work, walking, waiting. A manager asks for the crew’s “wrench time”. Which figure from your notes do you give?',
          options: ['The hands-on observations out of all observations', 'The observations of waiting out of the hands-on ones', 'The hours booked on work orders out of the paid hours', 'The number of technicians seen working at once'],
          answer: 'The hands-on observations out of all observations',
          why: 'Work sampling notes at random moments what each technician is doing. The hands-on share of all observations is the wrench time.',
        },
        {
          q: 'On Monday a technician sees a pump leaking slightly. Waiting a little does no harm. He prepares the repair and does it on Thursday. How do you book this work?',
          options: ['As repair of a fault, postponed and prepared', 'As urgent repair of a fault, without preparation', 'As work to prevent a fault, from the yearly plan', 'As work after a measurement, without preparation'],
          answer: 'As repair of a fault, postponed and prepared',
          why: 'Something was already wrong, so you are no longer preventing: you are repairing. But it was not urgent, and the parts were ready. That saves a lot of time. The official name is deferred corrective maintenance, and it counts as planned work.',
        },
        {
          q: 'You will note at random moments what technicians are doing, to see where their time goes. Why do you announce this beforehand and write down no names?',
          options: ['The law forbids naming anyone in a study', 'Technicians would not be paid during the study', 'You measure the system, so people should not act differently', 'The maintenance system cannot store names with the observations'],
          answer: 'You measure the system, so people should not act differently',
          why: 'Such a study (work sampling) should show how much time goes to waiting for parts, permits and walking. Fear of being judged changes behaviour and costs trust.',
        },
        {
          q: 'The maintenance plan says for Tuesday: grease the bearings. The technician starts on time, but first has to find out which grease is needed and then go and get it. Does this job count as planned work?',
          options: ['Yes, because the job was in the plan in time', 'No, because nothing was ready for it beforehand', 'Yes, because greasing prevents a breakdown', 'No, because the job now takes longer than expected'],
          answer: 'No, because nothing was ready for it beforehand',
          why: 'Planned work is more than a date: the steps are worked out and the parts are ready before it starts. This job is preventive, because it prevents a breakdown, but not planned. The other way round, a repair that has been prepared can be planned work.',
        },
        {
          q: 'A machine fails and is repaired urgently. In the system someone books the hours as “planned maintenance”. The manager uses the figures to see whether his team is mostly firefighting. What does he see now?',
          options: ['The team seems to do worse than it really does', 'It looks as if the technicians work faster', 'The figures are still right, as the work was done', 'The team seems to do better than it really does'],
          answer: 'The team seems to do better than it really does',
          why: 'The urgency has vanished from the figures, while the breakdown did happen. If this happens often, the team seems to work calmly and nobody steps in. So book work by why it was needed, even if that makes the figure uglier.',
        },
        {
          q: 'A chain breaks, a conveyor stops and so does the line behind it. The crew drops everything and repairs the chain. What does maintenance call this kind of work?',
          options: ['Deferred repair: it can wait a few days', 'Preventive work: it happens before the failure', 'Immediate repair: the fault is there and cannot wait', 'Work based on a reading that got too high'],
          answer: 'Immediate repair: the fault is there and cannot wait',
          why: 'The chain is already broken, so it cannot be prevented any more. And the line is down, so it cannot wait either. The official name in the standard EN 13306 is immediate corrective maintenance. The more hours go there, the more hectic the team’s work.',
        },
      ],
      practice: [
        {
          q: 'A maintenance team is firefighting when it is busy almost entirely with breakdowns that cannot wait. Which things point to that? Select all that apply.',
          kind: 'all',
          options: [
            'Over a third of the hours go to urgent repairs',
            'The routine checks are done on time',
            'There is more overtime when there is more urgent work',
            'More hours go to improvements',
            'Someone has time to prepare next week’s work',
          ],
          answers: ['Over a third of the hours go to urgent repairs', 'There is more overtime when there is more urgent work'],
          why: 'Urgent work cannot be planned, so it fills first the day and then the evening. Above about 30% of the hours, normal work gets squeezed, and then even more breakdowns follow. Time for checks, improvements and preparation is a good sign.',
        },
        {
          q: 'You discuss with a maintenance team how it divides and measures its work. What does each term mean?',
          kind: 'match',
          pairs: [
            ['Immediate corrective', 'Repair done straight away because the fault cannot wait'],
            ['Deferred corrective', 'Repair of a recognised fault, postponed to a later moment'],
            ['Planned work', 'Work prepared with a job plan and parts before it starts'],
            ['Work sampling', 'Observing technicians at random moments'],
          ],
          why: 'Urgent work costs the most, because nothing is ready. If a repair can wait, you prepare it and it still becomes planned work. The random observations show how much time technicians lose to walking and waiting, and so what preparing brings.',
        },
      ],
      situation: {
        scene: 'At a plastics plant the monthly report says 70% of maintenance hours are planned. You notice most breakdown orders are created at the end of the shift and many are booked as PM.',
        ask: 'How do you test the 70%?',
        model: 'I’d take a sample of 20 orders marked planned from last month and check with the planner: was there a job plan and were parts kitted before the start? And for a week, could we note every breakdown at the line and compare it with what gets booked? If many emergencies are booked as PM, we fix the work order types first; otherwise we’re steering by a number that isn’t real.',
        rubric: ['Tests “planned” against real preparation in a sample of orders', 'Compares breakdowns seen on the floor with what is booked', 'Fixes the work order types before using the number'],
      },
      sayIt: 'Explain to a plant manager in 60 seconds the difference between corrective, reactive and planned work, and which number tells you the team is firefighting.',
      terms: [
        {
          term: 'Immediate corrective maintenance',
          def: 'Corrective work done straight away after a fault is recognised, because it cannot wait (EN 13306).',
        },
        {
          term: 'Deferred corrective maintenance',
          def: 'Corrective work postponed to a later moment after the fault is recognised (EN 13306).',
        },
        {
          term: 'Planned work',
          def: 'Work prepared by a planner, with a job plan and parts, before it starts.',
        },
        {
          term: 'Work order type',
          def: 'The category on a work order, such as PM, condition-based, corrective or project.',
        },
        {
          term: 'Work sampling',
          def: 'Observing technicians at random moments to see how their time is spent.',
        },
      ],
    },
    {
      id: 'eng.maintenance.kpiset',
      gist: 'Choose a small set of leading and lagging KPIs, fix the definition, such as the PM compliance grace period, and do not change it quietly.',
      title: 'A maintenance KPI set that holds',
      pre: [
        {
          q: 'A performance board is going to show the share of preventive jobs done on time. What do you have to agree on first?',
          options: ['Which colour the jobs will get on that board', 'Which technician is blamed when jobs run late', 'How late a job may be and still count as on time', 'Whether this share replaces the OEE figure on the board'],
          answer: 'How late a job may be and still count as on time',
          why: 'If a job that is three days late still counts as on time, the share is much higher than when one day is already late. The work is the same. So without a fixed agreement you cannot compare months and departments.',
        },
      ],
      parts: [
        {
          id: 'standards',
          title: 'Do not invent KPIs',
          teach: [
            'You don’t have to invent maintenance KPIs. EN 15341 is the European standard for maintenance key performance indicators; its 2007 edition grouped them as economic, technical and organisational; the current edition (2019, amended in 2022) groups them by maintenance sub-function, such as maintenance management, maintenance engineering, and health, safety and environment. SMRP, the US maintenance professionals’ society, publishes its own metrics with formulas.\n\nThe two have been aligned for many indicators. Copy their definitions and note which you used.',
          ],
          why: ['Two plants can only be compared if they count the same way. Ready-made definitions from a standard remove the argument about how to calculate, and noting the source tells readers which rules were used.'],
          simpler: ['Think of the standard paper size of offices. Every folder and envelope is made for the same sheet, so a document fits anywhere without anyone measuring it. Shared definitions do the same for numbers.'],
          ask: ['r4'],
        },
        {
          id: 'set',
          title: 'A small, balanced set',
          teach: [
            'Keep the set small and balanced. Leading indicators that move first: PM compliance, schedule compliance, planned work share, backlog in weeks. Lagging indicators that show the result: MTBF on the critical assets, downtime, maintenance cost.\n\nEach KPI needs a definition card that writes down the formula, window, source, owner and trigger.',
          ],
          why: ['Measures that move first let a team steer, while measures that show the result prove whether steering worked. A small set of both, each with a card, keeps attention on what matters.'],
          simpler: ['Think of a hiker. The compass shows which way you are heading now, while the step counter shows how far you have come. A good set of measures needs both kinds.'],
          model: { id: 'eng.maintenance.kpiset.set', after: 0 },
          ask: ['r2', 'c1'],
        },
        {
          id: 'window',
          title: 'The window decides',
          teach: [
            'The window shows why. SMRP’s PM compliance metric, as secondary sources describe it, lets a plant choose: done by the due date, or by the due date plus 20% of the interval, capped at 28 days. SMRP material also mentions a stricter “10% rule”: within 10% of the interval. That allowed lateness is the grace period.\n\nFor a monthly PM of 30 days that is 3 days against 6. Pick one, write it on the card, and don’t change it quietly.',
          ],
          why: ['Allowed lateness decides which jobs count as on time, so the same work gives a different score. That is why the window belongs on the card and a change must be marked.'],
          simpler: ['Think of a restaurant that counts a guest as on time even when the guest arrives a little late. If it widens that allowance, the share of guests on time rises, and nobody has arrived any earlier.'],
          ask: ['r0', 'r1'],
        },
        {
          id: 'lag',
          title: 'Time lag and guard pairs',
          teach: [
            'Expect a time lag: PM compliance can rise this quarter while MTBF only follows months later, as the failures the PMs prevent stop coming.\n\nPair numbers that guard each other. PM compliance with the find rate of the PMs, so PMs are not closed unread. Planned work share with the reactive share, so emergencies are not booked as planned.',
          ],
          why: ['Prevention shows up as failures that never happen, which takes time to notice. Pairing numbers stops one from being improved at the cost of the other, such as PMs closed unread.'],
          simpler: ['Think of starting a gym routine. The effort is felt straight away, while the change in the body only shows after weeks.'],
          ask: ['r5'],
        },
        {
          id: 'badactors',
          title: 'Averages and too many KPIs',
          teach: [
            'Experts argue about plant-wide MTBF. Averaging a pump, a robot and a conveyor hides the bad actors, the few assets that cause most of the downtime; per critical asset it says much more.\n\nThe usual failure: a board of 15 KPIs nobody acts on. A sharp question for every number on the board: what decision does it drive, and who changes what when it turns red?',
          ],
          why: ['An average across unlike assets hides the few that cause most downtime. A board of many numbers dilutes attention, so every KPI must answer which decision it drives.'],
          simpler: ['Think of the average grade of a class. It can look fine while a pupil is failing, and only the individual report shows who needs help.'],
          example: {
            kind: 'faded',
            text: 'At a client 200 monthly PMs (interval 30 days) were due last month. 150 were done within 3 days of their due date, 20 more between 4 and 6 days late, and 30 later or not at all.',
            ask: 'What is the PM compliance under the 10% window, and under the 20% window with its 28-day cap?',
            reveal: '10% of 30 days = 3 days: 150 / 200 = 75%. 20% of 30 = 6 days, well under the cap: (150 + 20) / 200 = 85%.\n\nThe same work scores 10 points apart. Choose one window, write it on the KPI definition card, and if the plant switches, mark the break on the chart so nobody reads it as improvement.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What a reliability engineer says: “Our PM compliance went from 72 to 91 percent in a month. Then I found out they had changed the window.”',
      recall: [
        {
          q: 'A preventive job counts as on time within a window around its date. A plant widens that window from 10% to 20% of the interval, and the share of jobs on time jumps. What should it do with its chart?',
          options: ['Keep the old line so the jump looks like improvement', 'Mark the break so nobody reads the jump as improvement', 'Drop the chart because the window has changed', 'Send the new score for the jobs straight to the plant manager'],
          answer: 'Mark the break so nobody reads the jump as improvement',
          why: 'The same work scores higher under a wider window. Marking the break on the chart keeps a change of definition from being read as better performance.',
        },
        {
          q: 'A yearly maintenance job still counts as on time up to its due date plus 20% of the interval, with a maximum of 28 days. What does that maximum do?',
          options: ['It stops a long interval from getting a very long margin', 'It makes the yearly job count as late after a single day', 'It takes the job out of the on-time figure for that year', 'It switches the rule over to a stricter margin of 10%'],
          answer: 'It stops a long interval from getting a very long margin',
          why: 'Twenty percent of a long interval would be a very long wait. The cap keeps the allowed lateness at 28 days.',
        },
        {
          q: 'A manager wants a figure on his board that warns early, before more breakdowns come. Which figure fits that?',
          options: ['The average time between failures', 'The share of the planned work that was done', 'The number of hours machines stopped unexpectedly', 'The cost of maintenance over the whole year'],
          answer: 'The share of the planned work that was done',
          why: 'If planned work is left undone, you only notice it in the machines after months. This figure already drops in the first week, so you can still step in. The other three tell you what has already happened. This figure is called schedule compliance.',
        },
        {
          q: 'A plant reports one figure for all its machines: an average of 50 hours between two failures. Two of the forty machines fail almost daily. Why is that one figure of little help?',
          options: ['It does not show which machines are the problem', 'Such a figure applies to electrical machines', 'The European standard does not allow such a figure', 'The figure for a whole plant is too high to believe'],
          answer: 'It does not show which machines are the problem',
          why: 'The good machines hide the two bad ones, and that is just where most of the standstill is. With a figure per machine you know where to start. The average time between failures is called the MTBF.',
        },
        {
          q: 'A group wants to compare the maintenance of its plants with figures. Each plant now calculates in its own way. Where can the group best get the agreements from?',
          options: ['From the computer system of the largest plant', 'From a list that the group director draws up', 'From an existing standard, stating which one it is', 'From the maintenance manuals of the machines'],
          answer: 'From an existing standard, stating which one it is',
          why: 'Well-considered definitions already exist, such as the European standard EN 15341 and those of the American society SMRP. Inventing your own takes time, and then you cannot compare with other companies. As there are several, you state which one you use.',
        },
        {
          q: 'For two months now a plant has done far more preventive jobs on time. The running time between failures on its key machines has not changed yet. What is the most likely reading?',
          options: ['The share done on time must have been calculated wrongly', 'The effect comes later: breakdowns only drop after months', 'Running time between failures is no useful measure here', 'The preventive work prevents nothing at all on those machines'],
          answer: 'The effect comes later: breakdowns only drop after months',
          why: 'The share done on time leads, and the running time between failures (MTBF) lags. What preventive work prevents only stops coming after a while.',
        },
      ],
      practice: [
        {
          q: 'A client wants to compare their maintenance figures with those of other plants. What does each term that comes up mean?',
          kind: 'match',
          pairs: [
            ['EN 15341', 'European standard with agreements on maintenance figures'],
            ['SMRP', 'American society that also describes such figures'],
            ['Grace period', 'How late a job may be and still count as done on time'],
            ['Time lag', 'The time before better maintenance shows in fewer breakdowns'],
          ],
          why: 'You can only compare if everyone counts the same way; that is what the standard and the society are for. If a job may be three days late in one plant and ten in another, the difference says nothing. And do not judge too soon: results come later.',
        },
        {
          q: 'Some figures show what maintenance has achieved. Others show whether the work is on schedule, before you notice any effect. Which show the result? Select all that apply.',
          kind: 'all',
          options: ['The average time between failures of the key machines', 'How many planned checks were done on time', 'How many hours the machines stood still', 'How many weeks of work are still waiting', 'How much money maintenance cost this year'],
          answers: ['The average time between failures of the key machines', 'How many hours the machines stood still', 'How much money maintenance cost this year'],
          why: 'Breakdowns, standstill and cost only show once it has happened: they lag. Checks on time and waiting work change earlier, so with those you can still steer. A good board has some of both.',
        },
      ],
      situation: {
        scene: 'Two plants of one group report PM compliance of 93% and 74%. The group director wants the weaker plant to “learn from the best”.',
        ask: 'What do you check first?',
        model: 'Before anyone travels, I’d check that both use the same definition: which window counts as on time, whether cancelled PMs drop out of the count, and whether it is jobs or hours. If one plant uses due date plus 20% and the other 10%, the gap may be mostly definition. Then I’d propose one KPI definition card for the group, based on EN 15341 or SMRP, and mark the break on both charts.',
        rubric: ['Checks window, cancelled PMs and the unit before comparing', 'Recognises the gap may be definition rather than performance', 'Proposes one shared definition from a standard, with a marked break'],
      },
      sayIt: 'Explain to a group director in 60 seconds why maintenance KPIs from two plants are only comparable with one written definition.',
      terms: [
        {
          term: 'EN 15341',
          def: 'The European standard for maintenance key performance indicators, with definitions and formulas.',
        },
        {
          term: 'SMRP',
          def: 'Society for Maintenance & Reliability Professionals: a US body that publishes maintenance metrics with formulas.',
        },
        {
          term: 'Grace period',
          def: 'How late a PM may be done and still count as on time, such as 10% of its interval.',
        },
        {
          term: 'Time lag',
          def: 'The delay between a change in a leading measure and its effect on a lagging one.',
        },
      ],
    },
    {
      id: 'eng.maintenance.cost',
      gist: 'Divide maintenance cost by replacement asset value (RAV) to compare; a business case counts lost margin only if the output is really lost.',
      title: 'Maintenance cost and the business case',
      pre: [
        {
          q: 'You want to compare whether two plants spend a lot or a little on maintenance. One has many more machines than the other. By which amount do you divide the maintenance cost to compare fairly?',
          hint: 'Which amount grows when there are more machines, and does not drop as they get older?',
          options: ['What the plant would fetch if you sold it now', 'What the machines are still worth in the books', 'What it would cost now to buy the machines new', 'What is spent on parts per year'],
          answer: 'What it would cost now to buy the machines new',
          why: 'That amount says how much there is to maintain. In the books an old machine is worth almost nothing any more, while it needs just as much care. The price of everything new is called the replacement asset value (RAV).',
        },
      ],
      parts: [
        {
          id: 'rav',
          title: 'Cost against RAV',
          teach: [
            'Maintenance cost is usually own labour, materials and spares, and contractors. To compare plants, divide it by the replacement asset value (RAV): what it would cost today to replace the plant’s assets with new ones.\n\nSMRP defines this metric. Best-in-class is often quoted below about 3% a year, and many plants spend more; it differs by industry, and you can only compare when RAV and cost are defined the same way.',
          ],
          why: ['Plants of different size cannot be compared on cost alone. Dividing by what it would cost to replace the assets makes the amount to maintain the common base, but only when both figures are defined the same way.'],
          simpler: ['Think of insuring a laptop on a new-for-old policy. The sum covered is what a new one costs today, not what you paid years ago and not what the old one would sell for.'],
          ask: ['r0'],
        },
        {
          id: 'unreliability',
          title: 'Cost of unreliability',
          teach: [
            'Low maintenance cost is not a goal in itself. Cut PMs this year and the breakdowns come next year, at the price gap between planned and unplanned work.\n\nThe other side is the cost of unreliability: lost margin when the bottleneck stops, plus rush parts, overtime and scrap. Lost bottleneck hours times the margin per hour turn OEE points into money; life-cycle cost adds up what an asset costs over its whole life.',
          ],
          why: ['Cutting preventive work saves money now and moves the cost to later breakdowns, which come with lost margin, rush parts and overtime. Looking at maintenance cost alone hides that trade.'],
          simpler: ['Think of skipping the service on a boiler to save money, then paying for an emergency repair in the middle of winter.'],
          ask: ['r5', 'c1'],
        },
        {
          id: 'business',
          title: 'The business case',
          teach: [
            'A business case for a maintenance improvement lists the yearly gains against the yearly cost. Gains: fewer bottleneck hours lost times the margin per hour, less overtime, fewer rush orders. Cost: people, sensors, training, contractor support.\n\nLost margin only counts if the output is really lost: on the bottleneck of a plant that sells everything it makes. Elsewhere the real saving may only be overtime.',
          ],
          why: ['A case compares yearly gains with yearly costs, so only gains that truly arrive may count. Margin is only a gain where output is really lost, otherwise the real saving is smaller.'],
          simpler: ['Think of buying solar panels. The yearly savings count against the yearly cost, but they are savings only if that electricity would really have been bought.'],
          ask: ['r1', 'r2'],
        },
        {
          id: 'capex',
          title: 'Capex and opex',
          teach: [
            'Where the money is booked matters too. Capex is capital expenditure: money for assets used for years, written off over time. Opex is operating expenditure: day-to-day costs in the year they occur.\n\nBooking a motor replacement as capex makes the maintenance budget look smaller, without anything getting better. Check the rules before comparing plants.',
          ],
          why: ['The same repair can land in different books, and the maintenance budget changes with it. Without the booking rules, two plants that do identical work can show very different cost figures.'],
          simpler: ['Think of buying a coffee machine against buying coffee out every day. The machine is spread over its years of use, while the café bill falls on the day you pay it.'],
          ask: ['r4'],
        },
        {
          id: 'benchmarks',
          title: 'Benchmarks as a question',
          teach: [
            'Experts argue about benchmarks: plants differ in age, product and how hard they run, so a cost percentage is a starting question, not a verdict.\n\nThe usual failure: a cost cut with no view of what stops. A sharp question: if we cut 10% of the maintenance budget, which tasks stop, and what happens to downtime a year later?',
          ],
          why: ['Age, product and running hours differ between plants, so a percentage cannot say who is doing well. A cost cut without a view of what stops only moves the bill to a later year.'],
          simpler: ['Think of comparing the water bills of farms. Size, the animals kept and rainfall differ, so a bill is a starting question, not a verdict.'],
          example: {
            kind: 'faded',
            text: 'A plant has an RAV of €80 million and spends €3.2 million a year on maintenance: labour €1.4 million, materials €1.1 million, contractors €0.7 million. The bottleneck loses 220 hours a year to breakdowns, at €1,500 margin per hour; the plant sells everything it makes. A reliability programme would cost €250,000 a year, cut bottleneck breakdowns by 40% and save €60,000 a year in rush orders.',
            ask: 'What is maintenance cost as a share of RAV, and what is the programme’s yearly net benefit?',
            reveal: 'Cost: 3.2 / 80 = 4% of RAV, above the often-quoted best-in-class level, but plants differ.\n\nProgramme: 40% × 220 = 88 hours × €1,500 = €132,000, plus €60,000 = €192,000 a year, against €250,000. Net: minus €58,000. On these numbers it does not pay. Look for gains left out (overtime, scrap) or a smaller first scope on the worst assets, and say so honestly.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What a finance controller says: “Every year maintenance asks for more. Show me which downtime goes away, in hours, and what an hour is worth.”',
      recall: [
        {
          q: 'Two plants spend the same on maintenance. Buying everything new would cost twice as much for one as for the other. You express maintenance cost as a percentage of that new price. What do you see?',
          options: ['The plant with the higher new price has the lower percentage', 'The plant with the higher new price has the higher percentage', 'The two percentages come out the same', 'The percentages of the two plants cannot be compared'],
          answer: 'The plant with the higher new price has the lower percentage',
          why: 'The percentage is maintenance cost divided by the new price, the replacement asset value (RAV). With the same cost, a higher value gives a smaller percentage. That lets you compare plants of different sizes.',
        },
        {
          q: 'You work out whether a programme against breakdowns pays for itself. One of these items costs money, the rest bring money in. Which costs money?',
          options: ['Less overtime for the crew', 'Fewer rush orders for parts', 'Less downtime on the busiest machine', 'Sensors and training for the team'],
          answer: 'Sensors and training for the team',
          why: 'You pay for sensors and training up front, before there is one breakdown less. The other three come only once the programme works. Keep those two moments apart in your calculation, or the director will expect a profit in the first month.',
        },
        {
          q: 'A machine that normally has time to spare stands still for half a day. On Saturday an extra shift still finishes the orders, and the customer gets everything on time. You write a business case to prevent such breakdowns. How do you count the lost margin?',
          options: ['For the hours stopped, at the full margin per hour', 'Once the machine has been down a full shift or longer', 'Not at all: the output only comes later, at overtime cost', 'By filling in the cost of the repair in its place'],
          answer: 'Not at all: the output only comes later, at overtime cost',
          why: 'If the output can be made up elsewhere or later, the real cost is overtime, not margin. Margin counts only where output is truly lost.',
        },
        {
          q: 'A plant cuts 15% from its maintenance budget and costs drop at once. What do you look at over the next year to see what it really does?',
          options: ['Whether costs stay at the lower level', 'On-time preventive jobs and breakdown hours', 'Whether the spare parts stock value also falls', 'Whether the maintenance budget can be cut by another 15%'],
          answer: 'On-time preventive jobs and breakdown hours',
          why: 'A bearing that no longer gets grease often fails months later. So at first you just see the saving. That is why you watch whether preventive jobs are still done on time and whether breakdown hours rise. Those breakdowns often cost more than you saved.',
        },
        {
          q: 'A plant replaces a few motors each year. It used to pay for them from the maintenance budget. Now it books them as an investment and spreads the cost over ten years. What happens to the maintenance budget?',
          options: ['It drops, because the motors fail less often', 'It rises, because the plant is now worth more', 'It stays the same, because as many motors are bought', 'It looks lower, but the work is the same'],
          answer: 'It looks lower, but the work is the same',
          why: 'The motors still cost as much, but sit in another pot. Anyone who sees just the budget thinks maintenance has become cheaper. So ask how things are booked before you compare plants. An investment is called capex, day-to-day costs opex.',
        },
        {
          q: 'A plant skipped preventive maintenance for a year. There were no more failures than usual, and the count is right. A few pumps do vibrate more. The director says: “It was wasted money.” What do you answer?',
          options: ['“True, and if more failures come, we will start again.”', '“Not yet: wear often shows up as a failure later on.”', '“Not yet: the failures were surely not reported well.”', '“True, but set the money aside for repairs later on.”'],
          answer: '“Not yet: wear often shows up as a failure later on.”',
          why: 'The pumps already show it: wear goes on, even if nothing has broken yet. If you start again when the failures come, you are too late and also pay for lost margin, rush parts and overtime. Setting money aside pays for the repair, but does not prevent the downtime.',
        },
      ],
      practice: [
        {
          q: 'These terms come up in a talk with the finance department about maintenance. What does each mean?',
          kind: 'match',
          pairs: [
            ['RAV', 'What it would cost today to replace the assets with new ones'],
            ['Cost of unreliability', 'Lost margin, rush parts, overtime and scrap'],
            ['Capex', 'Money for assets used for years, written off over time'],
            ['Opex', 'Day-to-day costs, booked in the year they occur'],
          ],
          why: 'The repair itself is often the smallest amount: standstill and urgency cost more. For the finance department it also matters how you book something. You pay for a new machine over years, for a repair at once. And with the price as new you compare plants of different sizes.',
        },
        {
          q: 'A machine that often breaks down costs more than its repairs. A finance controller asks what else comes on top. What do you list? Select all that apply.',
          kind: 'all',
          options: ['Lost margin when the bottleneck stops', 'The price of new machines', 'Rush parts and overtime', 'The yearly insurance of the plant', 'The yearly licence of the maintenance system'],
          answers: ['Lost margin when the bottleneck stops', 'Rush parts and overtime'],
          why: 'Ask of each cost: would it have been there without a failure too? The insurance and the licence would, you pay those anyway. Lost sales, rush freight, extra hours and scrap would not. Together they often cost much more than the repair itself.',
        },
      ],
      situation: {
        scene: 'At a packaging group, finance wants each plant at “2% of RAV” next year, because a benchmark report said so. One plant manager tells you that means cutting a third of the maintenance budget.',
        ask: 'How do you advise the group?',
        model: 'I’d first check that the benchmark uses the same RAV and cost definition, including how replacements are split between capex and opex. Then per plant: what would stop if we cut, and what would that cost in bottleneck hours a year later? I’d rather set targets on the causes, such as planned work and the bad actors, and let cost follow, with the percentage as a question rather than a verdict.',
        rubric: ['Checks that RAV, cost and capex/opex are defined the same way', 'Asks what stops and what it costs in downtime later', 'Proposes targets on the drivers, with the benchmark as a starting question'],
      },
      sayIt: 'Explain to a finance controller in 60 seconds why a lower maintenance cost is not automatically better, and how you would build a business case instead.',
      terms: [
        {
          term: 'Replacement asset value',
          def: 'What it would cost today to replace a plant’s assets with new ones; the base for comparing maintenance cost. Short: RAV.',
        },
        {
          term: 'Cost of unreliability',
          def: 'What failures cost beyond the repair: lost margin on the bottleneck, rush parts, overtime and scrap.',
        },
        {
          term: 'Capex',
          def: 'Capital expenditure: money spent on assets used for years, such as machines and buildings.',
        },
        {
          term: 'Opex',
          def: 'Operating expenditure: day-to-day costs, booked in the year they occur.',
        },
      ],
    },
  ],
};
