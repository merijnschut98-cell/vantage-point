// eng.reliability (EN): Reliability and asset strategy as 4 topics × 4 levels: failure and its patterns, FMEA and criticality, RCM and asset strategy, reliability data and decisions.
export default {
  lessons: [
    // Topic: Failure and its patterns
    {
      id: 'eng.reliability.mechanisms',
      gist: 'Failure mode, failure mechanism and root cause are three different things, and the mechanism decides the task: degradation usually warns, overload does not.',
      title: 'How parts physically fail',
      pre: [
        {
          q: 'A pump shaft broke after two years of normal running. The fracture surface shows a smooth band with curved lines, like ripples on a beach, and a small rough zone at one edge. What happened?',
          options: [
            'One sudden overload, such as a jam in the pump housing',
            'A crack grew with each turn, then snapped',
            'Rust slowly ate the shaft away from the outside in',
            'The material of the shaft was chosen too soft',
          ],
          answer: 'A crack grew with each turn, then snapped',
          why: 'That is fatigue: a crack that grows with each load cycle leaves curved lines on the smooth part; the small rough zone is where the last bit of steel tore in one go.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Three words',
          teach: [
            'Three words get mixed up. The failure mode is what you see fail: “the bearing seizes”. The failure mechanism is the physical process behind it: fatigue, wear, corrosion, overload or ageing. The root cause is why that process started: too little grease, a misaligned shaft.\n\nThe right maintenance task depends on the mechanism. A growing crack or wear can be measured; a sudden overload cannot be seen coming.',
          ],
          why: [
            'The visible failure is only the end point of a process that began earlier. If you know only the failure mode, you do not know whether a warning existed, and you choose the task by guesswork.',
          ],
          simpler: [
            'Think of a dripping tap. The dripping is what you see. The hardened rubber ring is the process behind it, and limescale water running through the pipes for years is why it started. Only when you keep those layers apart do you know whether a new ring is enough.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'load',
          title: 'Load against strength',
          model: { id: 'eng.reliability.mechanisms.load', after: 0 },
          teach: [
            'A useful picture: a part fails when the load on it is higher than its strength. An overload is one load far above normal, such as a jam, a short circuit or lightning. It can strike at any age, so it looks random.\n\nWith degradation the strength falls over time through fatigue, wear, corrosion or ageing, until a normal load is enough. Degradation usually gives a warning and depends on age, which is why condition monitoring and planned replacement can work there.',
          ],
          why: [
            'A part breaks only when the load reaches its strength. That can happen through a spike in the load, or because the strength slowly drains away. Only that second process can be followed in time.',
          ],
          simpler: [
            'Think of the rope of a swing. A huge jerk can snap the rope at any moment, however new it is. But a rope that has hung in the weather for years frays and weakens, and you can see it coming if you look.',
          ],
          ask: ['r1'],
        },
        {
          id: 'fatigue',
          title: 'Fatigue and bearings',
          teach: [
            'Fatigue is cracking from repeated loading. A crack starts at a stress raiser: a sharp corner, a keyway (the slot that locks a wheel to a shaft) or a scratch, and grows with every cycle. A shaft at 1,500 rpm sees more than two million cycles a day.\n\nRolling bearings also fail below the surface through fatigue: flakes break out (spalling). Life falls much faster than the load rises (ISO 281, a cube law): at double the load a ball bearing reaches only an eighth of its life.',
          ],
          why: [
            'Stress concentrates at a sharp spot, and with every cycle the steel gives way a tiny bit there. That bit of crack keeps growing until the remaining steel can no longer carry the load.',
          ],
          simpler: [
            'Bend a paper clip gently and it springs back. Keep bending it back and forth and the kink warms up and it snaps at that point, though you never pulled hard. That is how a crack grows at a sharp spot.',
          ],
          ask: ['r0'],
        },
        {
          id: 'wear',
          title: 'Wear, corrosion and insulation',
          teach: [
            'Wear is material removed by rubbing: by hard particles in the oil, or metal on metal when the lubricant film breaks down. Corrosion is chemical attack, such as rust, and runs faster with moisture, salt and chemicals; pitting can hide under paint.\n\nBoth are gradual and measurable: wall thickness, particles in the oil, clearances. That makes them good candidates for an inspection or condition task, as long as someone acts on the measurement.',
            'Electrical equipment fails mostly through insulation ageing: the paper in a transformer or the plastic of a cable slowly loses strength under heat, moisture and electrical stress. For ordinary transformer paper the ageing rate roughly doubles for every 6 °C the hottest spot rises above 98 °C (IEC 60076-7, the loading guide).\n\nGrid operators often see more faults in joints (connections between cable lengths) and terminations than in the cable itself. After every failure ask: “What was the mechanism, and why was the load higher than the strength?”',
          ],
          why: [
            'Friction and chemical attack take away a little material at a time. That loss builds up step by step, so you can measure it before the part fails.',
            'Heat speeds up the chemical breakdown of the paper. Brittle paper holds an electrical load less well, until an ordinary load is enough for a breakdown.',
          ],
          simpler: [
            'Think of the soles of walking boots. Every walk wears off a thin layer and you see the tread slowly flatten. Road salt eats at the leather too. By looking now and then you know when it is time for new ones.',
            'A newspaper left in the sun on a windowsill turns yellow and brittle, and faster on a warm spot. At some point it tears at the lightest touch. That is how insulation paper loses strength, and heat speeds it up.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'case',
          title: 'Cutting bearings open',
          example: {
            kind: 'worked',
            text: 'A chemical plant had six pump-bearing failures in a year. The reliability engineer cut the old bearings open instead of throwing them away.\n\nFour showed spalling in a band on one side of the outer ring: fatigue from extra load caused by misalignment, where the motor and pump shafts do not line up. A laser check on the other pumps found offsets that raised the bearing load by about 25%; for ball bearings that costs nearly half the life.\n\nTwo showed brown, smeared raceways: the lubricant film had broken down from too little grease. Two mechanisms, two fixes: laser alignment after every motor change, and a greasing round with the right amount per bearing. The year after, one bearing failed.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Don’t tell me the bearing failed. Tell me how: spalling, smearing or rust?”',
      recall: [
        {
          q: 'A ball bearing that carries twice the load reaches only an eighth of its life. Because of a misaligned shaft, a bearing carries 50% more load than planned. What happens to its life?',
          options: [
            'About half is lost, in step with the load',
            'Hardly anything, as long as it stays well greased',
            'It gets shorter, but not until the bearing runs hot',
            'About two thirds is lost, so far more than half',
          ],
          answer: 'About two thirds is lost, so far more than half',
          why: 'The life falls with the third power: 1.5 × 1.5 × 1.5 is about 3.4. So less than a third is left. That is why aligning a shaft properly is cheaper than fitting new bearings again and again.',
        },
        {
          q: 'Machine parts fail in different ways. Often you can measure it beforehand, because the part slowly gets worse. What can break a part suddenly at any age, without you seeing it coming?',
          options: [
            'Fatigue cracking of a rotating shaft at a sharp corner',
            'Abrasive wear of a chute liner by the product',
            'Overload from a sudden jam that stalls the machine',
            'Corrosion of a tank wall in a damp room',
          ],
          answer: 'Overload from a sudden jam that stalls the machine',
          why: 'In a jam a part gets more force in one blow than it can take, whether it is new or old. A crack, wear and rust grow slowly, so you can measure those along the way.',
        },
        {
          q: 'The paper insulation in a transformer ages roughly twice as fast for every 6 °C above 98 °C. At its hottest spot it is 110 °C for a long time. How fast does the paper age there, compared with 98 °C?',
          options: [
            'About equally fast',
            'About four times as fast',
            'About twice as fast',
            'About twelve times as fast',
          ],
          answer: 'About four times as fast',
          why: '110 is 12 °C above 98, so two steps of 6 °C. The rate doubles twice: 2 × 2 = 4. Aged paper does not recover, so a hot summer under heavy load costs life for good.',
        },
        {
          q: 'A part can fail in different ways, such as wear or overload. Why does that way of failing matter when you choose a maintenance task?',
          options: [
            'It decides whether you see it coming and whether age counts',
            'It shows which person caused the failure',
            'It decides whether the maker must pay for the failure',
            'It decides how fast the failure must be repaired',
          ],
          answer: 'It decides whether you see it coming and whether age counts',
          why: 'You see wear coming: you can measure it or replace in time. A sudden overload you cannot, and a new part breaks just as easily. There only a change in design or use helps. So the same maintenance for both does not work.',
        },
        {
          q: 'A technician reports: “The bearing is broken, new bearing in.” What is the best follow-up question?',
          options: [
            'What damage do you see on the bearing, and what started it?',
            'How many bearings of this type do we still have in stock?',
            'Would a more expensive brand of bearing fit this pump better?',
            'How fast can the pump be running again?',
          ],
          answer: 'What damage do you see on the bearing, and what started it?',
          why: 'The damage pattern shows the mechanism and with it the cause. Fast replacement or a dearer bearing fights only the symptom, and the failure comes back.',
        },
      ],
      practice: [
        {
          q: 'A bearing in a pump fails, and you want to keep the three layers apart. Which word goes with each example?',
          kind: 'match',
          pairs: [
            ['The bearing seizes', 'Failure mode'],
            ['The lubricant film breaks and metal wears metal', 'Failure mechanism'],
            ['Nobody checks the greasing round', 'Root cause'],
          ],
          why: 'What you see (seized) does not yet tell you how it came about. The broken grease film tells you how the metal failed, and the forgotten greasing round why. If you only solve the first with a new bearing, the failure comes back.',
        },
        {
          q: 'Machines and pipes can fail in all sorts of ways. With which of these can you measure beforehand that it is coming? Select all that apply.',
          kind: 'all',
          options: ['Wear of a gear tooth', 'A lightning strike on an overhead line', 'Corrosion of a pipe', 'A sudden jam in a machine'],
          answers: ['Wear of a gear tooth', 'Corrosion of a pipe'],
          why: 'Wear and corrosion take away material step by step, and you can measure that with wall thickness or particles in the oil. A lightning strike and a jam are single overloads that announce nothing.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. A medium-voltage feeder, one cable route from the substation into a neighbourhood, had three cable faults in a month. The team proposes replacing the whole 4 km cable.',
        ask: 'What do you ask first?',
        model: 'Where exactly did each fault happen: in the cable itself, in a joint where two lengths are connected, or at a termination? What did the failed pieces look like: moisture, poor workmanship, or damage from digging, which is an overload from outside? If the faults are all in joints of one type or from one period, we may replace those joints instead of 4 km of cable.',
        rubric: [
          'Asks where each fault was: cable, joint or termination',
          'Asks for the mechanism, from the failed pieces',
          'Considers a targeted fix before replacing the whole cable',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds the difference between a failure mode, a failure mechanism and a root cause.',
      terms: [
        {
          term: 'Failure mode',
          def: 'The specific event that causes a functional failure, such as a bearing seizing for lack of grease.',
        },
        {
          term: 'Failure mechanism',
          def: 'The physical process behind a failure: fatigue, wear, corrosion, overload or ageing.',
        },
        {
          term: 'Overload',
          def: 'A single load above the part’s strength, such as a jam or a short circuit; it can strike at any age.',
        },
        {
          term: 'Fatigue',
          def: 'Cracking from repeated loading, even well below the load that would break the part at once: a crack grows a little with each cycle until the part breaks.',
        },
        {
          term: 'Corrosion',
          def: 'Chemical attack on a material, such as rust; faster with moisture, salt and chemicals.',
        },
        {
          term: 'Insulation ageing',
          def: 'The slow loss of strength of electrical insulation under heat, moisture and electrical stress.',
        },
      ],
    },
    {
      id: 'eng.reliability.weibull',
      gist: 'A Weibull fit describes with eta and beta how a part fails; a beta below 1, around 1 or above 1 calls for different strategies.',
      title: 'Failure data and Weibull in words',
      pre: [
        {
          q: 'With one type of pump seal, new ones fail more often than ones that have been running for a while. The maintenance lead wants to replace them every 6 months to cut failures. What will probably happen?',
          options: [
            'Fewer failures, because new seals are more reliable than old ones',
            'More failures, because new seals are in their riskiest phase',
            'Just as many failures, because such failures are pure chance',
            'Fewer failures, if you make the interval even shorter',
          ],
          answer: 'More failures, because new seals are in their riskiest phase',
          why: 'A seal that survives the first months does well after that. Every replacement starts the risky first period again. Better find out what goes wrong at assembly or start-up. In a Weibull analysis you see this pattern as a beta below 1.',
        },
      ],
      parts: [
        {
          id: 'data',
          title: 'Life data',
          teach: [
            'Reliability work starts with time-to-failure data: how long did each unit run before it failed, per failure mode, the specific way a part breaks? Also record every suspension: a unit that was removed for another reason or is still running, without failing. Leave those out and the life looks shorter than it is.\n\nA Weibull fit, a curve named after the Swedish engineer Waloddi Weibull, turns that list into two numbers that describe how the part dies.',
          ],
          why: [
            'A unit that is still running has already shown that it lasts at least that long. If it is left out, only the early failures remain and the life comes out too low.',
          ],
          simpler: [
            'Imagine a running race where you want the average finishing time. Count only those who have crossed the line and the time looks shorter than it is, because the slow runners are missing. Someone still on the course tells you something too: they take at least that long.',
          ],
          ask: ['r3'],
        },
        {
          id: 'eta',
          title: 'Eta and beta',
          teach: [
            'The characteristic life, eta, is an age: at that age 63.2% of the units have failed, whatever the pattern. An eta of 12 months on a pump seal means nearly two in three seals are gone within a year.\n\nThe shape parameter, beta (β, also called the shape factor), says how the failure rate changes with age. The failure rate is the chance that a unit that is still running fails in the next month or hour. Below 1, around 1 or above 1: each asks for a different strategy.',
          ],
          why: [
            'Every pattern of failure has a scale in time and a shape. Eta fixes the scale, and that this age goes with 63.2% follows from the mathematics of the distribution itself. Beta fixes the shape.',
          ],
          simpler: [
            'Think of popcorn in the microwave. You can ask after how long most of it has popped, and how the popping runs: a burst of early poppers, a steady crackle, or a wave around a certain moment. How long it takes is the scale; the pattern of the popping is the shape.',
          ],
          ask: ['r0'],
        },
        {
          id: 'shape',
          title: 'Early, random or wear-out',
          teach: [
            'Beta below 1: early failures, also called infant mortality. The failure rate falls with age. Causes: assembly errors, poor commissioning (the first start-up and checks), manufacturing faults and damage from maintenance itself. Fix: better assembly, alignment (shafts in one line), lubrication and start-up; replacing at a fixed interval makes it worse.\n\nBeta around 1: random failure. An old part is as likely to fail as a new one, so a fixed interval buys nothing. Options: condition monitoring (follow vibration or oil to see failure coming), redesign, or run to failure.',
            'Beta above 1: wear-out. Failures cluster around an age, so scheduled replacement can work, but only if the cluster is tight. Wear and fatigue (cracks from repeated loading) often give a beta of about 2 to 4 (a rule of thumb; fatigue of ball bearings is often closer to 1.5).\n\nThe classic aviation study by Nowlan and Heap (United Airlines data, 1978) found pronounced wear-out in only about 6% of the parts. Do not copy that number; the lesson is that wear-out is rarer than people think.',
          ],
          why: [
            'With early failures the fault sits at the start, in assembly or start-up, and replacing everything puts every part back into that risky phase. With random failures age does not change the chance, so a fixed interval does not help.',
            'Wear lowers the strength with time, so parts fail around an age and you can replace at that age. Many parts show no such gradual decline, and then age points to nothing.',
          ],
          simpler: [
            'Think of seedlings in a garden. The weak ones die early, and those that survive stand for years. Digging everything up after a week and replacing it puts the new plants in the same dangerous start. A plant that a storm blows over goes at any age.',
            'Bananas in a fruit bowl turn brown around a certain age. You can plan on that, because ripening is gradual. But not everything works that way: an apple can get a bruise on any day, and age explains nothing.',
          ],
          ask: ['r1', 'c0', 'c1'],
        },
        {
          id: 'trust',
          title: 'How much data is enough',
          teach: [
            'What you meet in practice: a fit on four failures, or one fit on all failures of a gearbox. Below roughly 5 to 10 failures per failure mode, beta is very uncertain, and analysts disagree about how much data is enough.\n\nMixing failure modes is worse: early bearing failures plus late gear wear can come out as a beta around 1 that describes neither. The question that exposes a weak analysis: “On how many failures was this fitted, per failure mode, and are the units that did not fail included?”',
          ],
          why: [
            'With few points a curve fits almost anywhere, so its shape says little. Two patterns mixed together also average out into a shape that looks like neither.',
          ],
          simpler: [
            'Toss a coin only briefly and see heads more often, and you still know nothing about the coin; the real picture comes after many tosses. Throw different coins into a pile and the average describes none of them.',
          ],
          ask: ['r2'],
        },
        {
          id: 'case',
          title: 'The gearboxes',
          example: {
            kind: 'worked',
            text: 'A distribution centre has 40 identical gear reducers on its conveyors (gearboxes that turn the high motor speed into the low belt speed). In three years 14 failed. A first Weibull fit on only those 14 gave beta = 1.1: the 26 that never failed had been left out. The conclusion: “Random failures, so run them to failure.”\n\nThe reliability engineer reads the work orders of the 14 failed reducers and finds two kinds of failure: bearing failures, mostly within four months of an overhaul (a complete refurbishment), and gear-tooth wear on reducers older than six years.\n\nThe engineer splits the data per failure mode and adds the 26 that never failed as suspensions. The bearing failures now give a beta below 1, early failures, so the engineer looks at the overhaul: alignment, bearing fitting, lubricant and start-up check. The tooth wear gives a beta above 1, wear-out, so oil analysis (testing oil for metal particles) or planned replacement around the age where wear starts. One fit on mixed failure modes hid two solvable problems.',
            split: 'The reliability engineer',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Beta’s 0.8 on those seals. Change them more often and you just buy more early failures.”',
      recall: [
        {
          q: 'A supplier says: “Our seals have a characteristic life of 20,000 hours, so you can count on that.” The small print says that 63% have failed by then. How do you read those 20,000 hours?',
          options: [
            'As a midpoint: half of the seals are still running then',
            'As a minimum: no seal should fail before that age',
            'As a late age: most of the seals are already broken',
            'As a start: from then on the first seals fail',
          ],
          answer: 'As a late age: most of the seals are already broken',
          hint: 'Suppose you have a hundred of these seals. How many are still running after 20,000 hours?',
          why: 'At 20,000 hours nearly two in three are already broken. If you plan on that, you mostly get failures. Ask for the age at which just 10% have failed (the B10). In a Weibull analysis the characteristic life is called eta.',
        },
        {
          q: 'From the failures of a part you work out the number beta. Below 1 mainly new parts fail; at 1 age makes no difference. You get 3.5. What does that mean for this part?',
          options: [
            'Age plays no part, so replacing in time does not help',
            'Most of them fail in the first weeks after fitting',
            'Mainly old ones fail, so replacing in time can work',
            'There are too few failures to say anything about age',
          ],
          answer: 'Mainly old ones fail, so replacing in time can work',
          why: 'Well above 1 the chance of failure rises with age, as with wear. The failures then sit close together around one age. Replace just before it and you prevent most of them. At beta 1, replacing by age would gain nothing.',
        },
        {
          q: 'A compressor fails because of valves, seals or the motor. You put all those failures in one pile and see no link with age. What do you do before you choose maintenance?',
          options: [
            'Accept that the compressor fails at random',
            'Let a more complex model loose on the whole pile',
            'First collect another five years of failures',
            'Split the failures by type and look at each apart',
          ],
          answer: 'Split the failures by type and look at each apart',
          why: 'Valves may wear out while seals fail early. In one pile that averages out and looks like chance. Per type you do see a pattern, and each type needs its own maintenance.',
        },
        {
          q: 'You are working out how long a part lasts. Of the fifty, ten have failed; the other forty are still running. Why do you include those forty in the calculation too?',
          options: [
            'Otherwise the part seems to have a shorter life than it has',
            'Then the life comes out a bit lower and so safer',
            'Otherwise the number in the maintenance software is wrong',
            'They show which of the parts are going to fail soon',
          ],
          answer: 'Otherwise the part seems to have a shorter life than it has',
          why: 'If you look only at the ten, you count just the weakest. The forty still running have shown that they last longer, even if you do not know how much longer. In a Weibull analysis they are called suspensions.',
        },
        {
          q: 'You investigate whether a part fails through wear. You have just eight failures. The calculation points to wear. What is a fair conclusion?',
          options: [
            'It looks like wear, but eight failures is little proof',
            'It is wear, so choose a fixed moment to replace now',
            'Add other types of failure, which makes it more reliable',
            'With fewer than a hundred failures the calculation says nothing',
          ],
          answer: 'It looks like wear, but eight failures is little proof',
          why: 'With eight failures one chance outlier can change the result a lot. So say what you see and how little stands behind it. A fixed replacement age is too early, but saying nothing throws away useful information.',
        },
      ],
      practice: [
        {
          q: 'The number beta shows how the chance of failure changes as a part gets older. Below 1 that chance falls, above 1 it rises. Put these types of failure from the lowest beta to the highest.',
          kind: 'order',
          items: ['Early failure through assembly mistakes', 'Random failure, such as a lightning strike', 'Failure through wear'],
          why: 'Assembly mistakes show up early, so a part that survives them runs less risk: beta below 1. Lightning does not pick an age: around 1. With wear the chance grows every year: above 1. Only then does replacing by age help.',
        },
        {
          q: 'The number beta shows how the chance of failure changes as a part gets older. Below 1 that chance falls, above 1 it rises. Which approach suits which value?',
          kind: 'match',
          pairs: [
            ['Beta of 0.7', 'Better assembly and start-up'],
            ['Beta of 1.0', 'Measure the condition, or run until it breaks'],
            ['Beta of 3.0', 'Replace at a fixed age'],
          ],
          why: 'At 0.7 things go wrong early, so you look at assembly and start-up. At 1.0 a new part is no better than an old one, so you look at the condition. At 3.0 failure comes with the years, and you can get ahead of it.',
        },
      ],
      situation: {
        scene: 'You’re at a food plant. The maintenance supervisor proposes replacing all 60 conveyor motor bearings every six months “because they keep failing”. The plant manager asks what you think.',
        ask: 'What do you ask before agreeing?',
        model: 'When do they fail: weeks after a bearing change, or after long service? Can we split the failures by mode, like lubrication, contamination and fitting damage? If many fail soon after replacement, the problem is how we fit and grease them, and changing them more often would make it worse. If they fail after long service and the timing is tight, a fixed interval or vibration monitoring, a sensor that picks up bearing damage weeks ahead, could pay off.',
        rubric: [
          'Asks when in the bearing’s life the failures happen',
          'Asks to split the failures per failure mode',
          'Points out that frequent replacement worsens early failures',
        ],
      },
      sayIt: 'Explain to a maintenance manager in 60 seconds what beta below, around and above 1 means for how you maintain a part.',
      terms: [
        {
          term: 'Failure rate',
          def: 'The chance that a unit still running fails in the next hour or month; it can fall, stay flat or rise with age.',
        },
        {
          term: 'Suspension',
          def: 'A unit that was removed for another reason or is still running without failing; it still counts as data.',
        },
        {
          term: 'Characteristic life',
          def: 'Eta in a Weibull fit: the age by which 63.2% of the units have failed.',
        },
        {
          term: 'Shape parameter',
          def: 'Beta in a Weibull fit: below 1 the failure rate falls with age, around 1 it stays flat, above 1 it rises.',
        },
        {
          term: 'Infant mortality',
          def: 'Early failures caused by defects, installation or maintenance errors, with a falling failure rate (beta below 1).',
        },
        {
          term: 'Wear-out',
          def: 'Failures that cluster around an age, with a rising failure rate (beta above 1); only here can fixed replacement help.',
        },
      ],
    },
    {
      id: 'eng.reliability.rca',
      gist: 'A root cause analysis first keeps the evidence, then seeks the physical, human and latent cause; fixing the latent one stops it on similar assets.',
      title: 'Root cause failure analysis',
      pre: [
        {
          q: 'A gearbox bearing failed for the third time this year. Each time the technicians replaced the bearing and closed the work order as “bearing failed”. What is missing?',
          options: [
            'A bigger bearing of a stronger, more costly type',
            'A faster repair of the bearing at the next failure',
            'A new supplier for the complete gearbox',
            'An analysis of why the bearing keeps failing',
          ],
          answer: 'An analysis of why the bearing keeps failing',
          why: 'Replacing the part fixes the symptom. A repeat failure means the cause is still there, and only an analysis of why it fails will stop the fourth one.',
        },
      ],
      parts: [
        {
          id: 'triggers',
          title: 'When to analyse',
          teach: [
            'Root cause failure analysis (RCFA) is a structured search for why an asset failed, aimed at stopping it happening again. Set triggers so you know when to do one: any safety event, any failure costing more than an agreed amount (say €10,000), any stop of the bottleneck (the slowest step of the line) over four hours, any repeat failure.\n\nWithout triggers, a site analyses everything shallowly or nothing at all. Tools: the 5 whys (keep asking “why?” until you reach the cause) and the fishbone diagram (causes grouped by category).',
          ],
          why: [
            'An analysis costs time and attention, and both are limited. Triggers agreed in advance point the effort at the failures where learning pays most, instead of at whatever happens to catch the eye.',
          ],
          simpler: [
            'Think of checking expense claims. Nobody reviews every receipt. You agree that everything above a set amount, and any suspicious repeat, gets checked. That sends attention to where it matters and not to whatever happens to stand out.',
          ],
          ask: ['r0'],
        },
        {
          id: 'evidence',
          title: 'Keeping the evidence',
          teach: [
            'Preserve the evidence: the failed part is your best witness. Before it reaches the scrap bin, photograph it in place, keep all the pieces, mark which way round they sat, take an oil sample and save the trend data and the control-system log.\n\nCleaning a fracture surface or throwing away the old bearing destroys the story. Many sites keep a quarantine bin in the workshop where failed parts wait, tagged, until the analysis is done.',
          ],
          why: [
            'The fracture surface and its surroundings show how the part failed, but only while they stay untouched. Cleaning or discarding wipes those traces out, and what is left is hearsay.',
          ],
          simpler: [
            'If a vase falls and you sweep up the pieces at once, you can no longer see how it broke. Leave everything where it lies and take photos, and the pieces tell the story themselves.',
          ],
          ask: ['r4'],
        },
        {
          id: 'read',
          title: 'Reading the part',
          teach: [
            'Read the part. Fatigue leaves beach marks: curved lines on a smooth surface, and a rough final fracture. A single overload gives a rough, grainy or twisted surface over the whole fracture. Wear gives polished or grooved tracks; corrosion gives pits and rust.\n\nBearings tell more. A spalling track shifted to one side points to misalignment. Fluting, a washboard pattern of tiny grooves, points to electric current through the bearing, often on motors fed by a variable-speed drive.',
          ],
          why: [
            'Each mechanism damages the metal in its own way. A crack that grows slowly polishes the surface, while a sudden break leaves a rough one. That is why you can read the surface to see what happened.',
          ],
          simpler: [
            'On a beach, footprints show whether someone ran or strolled, and whether they carried something heavy. In the same way the fracture surface of a part tells what happened to it, once you know what to look for.',
          ],
          ask: ['r2'],
        },
        {
          id: 'levels',
          title: 'Physical, human, latent',
          model: { id: 'eng.reliability.rca.levels', after: 0 },
          teach: [
            'The PROACT method of the firm Reliability Center distinguishes three levels. The physical root is the mechanism, such as a fatigue crack at the keyway. The human root is a decision or action, such as fitting a coupling without aligning it. The latent root is the system that allowed it: no alignment tool, no standard, pressure to restart.\n\nFixing the physical root replaces a part. Fixing the latent root stops the failure on every similar asset. A human root is a decision to understand, not someone to blame.',
            'Close the loop: every action gets an owner and a date, and after six to twelve months you check whether the failure came back.\n\nTypical mistakes: an RCFA form after every failure, as paperwork; analyses that stop at “operator error”; actions that only say “retrain”. Teams differ on how many analyses to run, but most prefer a few deep ones to many shallow ones. The sharp question: “Which latent root have we fixed, and on how many similar assets?”',
          ],
          why: [
            'Behind every action sits a system that made it possible or likely. Only when that system changes does the cause disappear for all similar assets and not just for this part.',
            'An action without an owner and a date stays on the shelf, because nobody feels responsible. Only a check afterwards shows whether the cause is really gone or just out of sight.',
          ],
          simpler: [
            'A houseplant hangs limp. Physical: the soil is bone dry. Human: nobody watered it. System: there is no schedule and no reminder, so the plant droops again at the next holiday. Watering alone does not fix it for good.',
            'After a roof repair you wait for the next storm to see whether it still leaks. Without that check you only know that work was done, not that the problem is gone. That is why every agreement gets a name and a date.',
          ],
          ask: ['r1', 'r3', 'c0'],
        },
        {
          id: 'case',
          title: 'The extruder gearbox',
          example: {
            kind: 'faded',
            text: 'At a plastics plant, the bearing on the input shaft of the extruder gearbox (the box that turns the high motor speed into the low screw speed) has failed three times in ten months. Each failure stopped the extruder for 14 hours, at €1,500 of margin an hour: €63,000 in all.\n\nThe last bearing shows spalling in a band on one side of the outer ring. The motor was replaced by a contractor eleven months ago; the work order says “coupling refitted”, with no alignment report. The site has no laser alignment tool; contractors align shafts with a straightedge.',
            ask: 'What are the physical, human and latent roots, and what do you do?',
            reveal: 'Physical root: fatigue spalling from the extra load of misalignment. Human root: the coupling was fitted without precision alignment. Latent root: no alignment standard, no tool and no acceptance check for contractors.\n\nActions: laser-align the gearbox now and record the values; write an alignment standard with a tolerance, and make the alignment report a condition for closing a motor or coupling job; buy or rent a laser tool. Then check the other drives that the same contractor fitted, and look again in twelve months.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Keep that bearing, don’t bin it. I want to see the track before anyone says what caused it.”',
      recall: [
        {
          q: 'A pump fails for the third time this year, with the same damage. Each failure costs € 2,000 and an hour; the line keeps running. The maintenance manager wants another repair. When do you investigate the root cause?',
          options: [
            'Now, because the repair clearly does not remove the cause',
            'Later, when a single failure costs the plant real money',
            'Later, when the pump brings the whole line to a stop',
            'Later, when it fails again and chance has been ruled out',
          ],
          answer: 'Now, because the repair clearly does not remove the cause',
          why: 'Three times the same damage is no longer chance: the fourth is coming too. That is why a repeat failure is on the list of reasons to investigate by itself, next to safety, high cost and long downtime. One of those reasons is enough, even if each failure on its own is small.',
        },
        {
          q: 'PROACT, a method for finding causes, has three kinds of causes. A fitter fits a new seal but does not flush the line, and debris then scores the seal. What kind of cause is the skipped flush?',
          options: [
            'A physical root: the failure mechanism itself',
            'A human root: a decision or action by someone',
            'A latent root: the system behind it that allowed it',
            'Not a root but a symptom',
          ],
          answer: 'A human root: a decision or action by someone',
          why: 'Skipping a step is an action by someone. The physical root is the scored seal; the latent root is what let it happen, such as no checklist or no time to flush.',
        },
        {
          q: 'A variable-speed drive controls the speed of a motor by switching the voltage at lightning speed. A bearing in that motor has a washboard pattern of fine grooves. What does that point to?',
          options: [
            'Far too much grease was pumped into the bearing',
            'The bearing is new and is still running in',
            'Electric current is running through the bearing',
            'Water has got into the grease of the bearing',
          ],
          answer: 'Electric current is running through the bearing',
          why: 'Because of the fast switching, a little current finds its way through the bearing. Each tiny spark melts away a speck of metal, and together they give that washboard pattern (fluting). A new bearing alone does not help; an insulated bearing or a grounding ring on the shaft does.',
        },
        {
          q: 'Last year a plant looked into what caused its failures. Most investigations ended with “operator error” and the action “retrain”. What does that say about those investigations?',
          options: [
            'They were thorough, as a person is usually the final cause',
            'They should have looked for operator errors more often',
            'They mainly needed more evidence from the operator',
            'They did not ask what had made that mistake possible',
          ],
          answer: 'They did not ask what had made that mistake possible',
          why: 'People make a mistake for a reason: haste, an unclear button, no checklist. That reason is called the latent cause. If it stays, the next person makes the same mistake, even after training.',
        },
        {
          q: 'After a failure the broken bearing still lies in the scrap bin next to the machine. The analysis starts tomorrow. What do you do now?',
          options: [
            'Clean the bearing so the fracture surface is easier to see',
            'Keep it tagged and photographed, and secure the machine log',
            'Throw the bearing away and fit a new one',
            'Reading the work order is enough, as the bearing says little',
          ],
          answer: 'Keep it tagged and photographed, and secure the machine log',
          why: 'The bearing shows how it failed: grooves, rust, discolouration. Tomorrow it may be gone with the scrap, and cleaning wipes the traces away. The log shows what happened just before, such as a high temperature.',
        },
        {
          q: 'A bearing has failed and you are going to find out why. In what order do you work?',
          kind: 'order',
          items: ['Keep the broken part and the data of the failure', 'Read from that kept part what damage it shows', 'Look from that damage for the cause: in the part, the action and the organisation', 'Agree an action per cause, with an owner and a date'],
          why: 'If someone throws the bearing away there is nothing left to read. Without looking at the damage a cause is a guess. Keep looking behind the action: why could someone fit the bearing wrongly? An action without that cause may tackle the wrong thing.',
        },
      ],
      practice: [
        {
          q: 'A bearing failed. A cause can be physical (what happened to the material), human (what someone did) or latent (what was missing in the organisation). What kind of cause is each of these?',
          kind: 'match',
          pairs: [
            ['The grease no longer kept the metal apart, so it wore', 'Physical root'],
            ['The fitter topped up the grease by feel', 'Human root'],
            ['There is no tool, and nobody checks the greasing round', 'Latent root'],
          ],
          why: 'Tackle the latent cause above all. A new bearing solves the physical one until the next time, and a talk with the technician helps only him. With proper tools and a check, everyone gets it right.',
        },
      ],
      situation: {
        scene: 'You’re at a food plant. After a bad month, the plant manager wants a root cause analysis on every breakdown, about 60 a month, done by the site’s two reliability engineers.',
        ask: 'What do you propose instead?',
        model: 'Sixty a month would turn into sixty forms and no real causes. Can we set triggers: every safety event, every failure over an agreed cost, bottleneck stops over four hours, and every repeat failure? That gives perhaps four to six a month, done properly: evidence kept, physical, human and latent roots, actions with owners, and a check after six months. The shift teams can do a quick 5 whys on the rest.',
        rubric: [
          'Proposes clear triggers instead of analysing every breakdown',
          'Asks for depth: evidence, latent roots and owned actions',
          'Includes a check that the failure did not come back',
        ],
      },
      sayIt: 'Explain to a maintenance supervisor in 60 seconds why “operator error” is not a root cause, using physical, human and latent roots.',
      terms: [
        {
          term: 'Root cause failure analysis',
          def: 'A structured search for why an asset failed, aimed at stopping it happening again. Short: RCFA.',
        },
        {
          term: 'Beach marks',
          def: 'Curved lines on the smooth part of a fatigue fracture, spreading from where the crack started; each marks a stage in its growth.',
        },
        {
          term: 'Physical root',
          def: 'The physical mechanism of a failure, such as a fatigue crack at a keyway.',
        },
        {
          term: 'Human root',
          def: 'The decision or action that set the failure going, such as fitting a coupling without aligning it.',
        },
        {
          term: 'Latent root',
          def: 'The system behind a human root, such as a missing standard, tool or check, that lets the failure repeat elsewhere.',
        },
      ],
    },
    {
      id: 'eng.reliability.lifedata',
      gist: 'On a Weibull plot, failures get median ranks and suspensions adjust them; report beta with its confidence interval and decide on a B-life, not eta.',
      title: 'Fitting Weibull yourself',
      pre: [
        {
          q: 'A Weibull fit on six seal failures gives a shape (beta) of 2.4. How sure can you be that the seals wear out, with a failure rate that rises with age?',
          options: [
            'Very sure, since 2.4 is already well above 1',
            'Not very: with six failures, beta’s range is wide',
            'No idea: six failures tell you nothing',
            'Fully sure, if the fit’s R² comes out above 0.95',
          ],
          answer: 'Not very: with six failures, beta’s range is wide',
          why: 'Six failures give a rough estimate. The confidence interval on beta can easily reach down towards 1, where failures are random, so wear-out is likely but not proven.',
        },
      ],
      parts: [
        {
          id: 'plot',
          title: 'The Weibull plot',
          teach: [
            'A Weibull plot starts with the failure ages, sorted from short to long. Each failure gets a median rank: the best estimate of the share of units that had failed at that age. Software works it out; the first of five failures gets about 13%.\n\nOn Weibull paper the axes are scaled so that a Weibull is a straight line. The slope is beta; the age where the line crosses 63.2% is eta.',
            'Suspensions, units that are still running or were removed without failing, change the ranks: they push the ranks of later failures down. Hand methods adjust the ranks (Johnson’s method); most software uses maximum likelihood (MLE), which looks for the beta and eta that make the observed data most probable.\n\nWith small samples analysts often choose rank regression, with lots of data MLE, a common rule of thumb. They argue about it; ask which method was used.',
          ],
          why: [
            'A straight line is the easiest shape to judge. By scaling the axes the Weibull relation becomes such a line, and then you read the two numbers straight off the slope and a fixed crossing point.',
            'A unit without a failure shows that life is at least that long, but not how long. The ranks and the fit allow for that, so the survivors do not drop out of the picture.',
          ],
          simpler: [
            'Think of a drawing grid that is stretched on purpose so that a curved line comes out straight. You see the slope at a glance and read off where the line passes a fixed mark. That is how Weibull paper works for failures.',
            'A tomato grower wants to know how long plants need to ripen. Plants that are still green belong in the data anyway: they show that ripening takes longer than their age so far. Software looks for the values under which everything you saw is most probable.',
          ],
          ask: ['r0'],
        },
        {
          id: 'blife',
          title: 'The B life',
          teach: [
            'For decisions a B life is often more useful than eta. The B10 life is the age by which 10% of units have failed. With eta 20,000 hours and beta 2 it comes to about 6,500 hours, roughly a third of eta.\n\nBearing makers quote the L10 life in the same way. Use a B life for a replacement age or a warranty, not eta: at eta nearly two in three units are already gone.',
          ],
          why: [
            'A warranty or replacement age has to protect the first failures, and those sit far before the average age. A percentile like B10 looks at that early part of the distribution.',
          ],
          simpler: [
            'A watch maker offering a guarantee wants to know when the early complaints come, not when most of the watches have broken. The maker therefore looks at the early end of the life and sets the guarantee period there.',
          ],
          ask: ['r1'],
        },
        {
          id: 'interval',
          title: 'Uncertainty and kinks',
          teach: [
            'Every fit has uncertainty, expressed as a confidence interval: the range in which the true value probably lies. With five failures a fitted beta of 2 may just as well lie somewhere between about 1 and 4. Report beta with its interval.\n\nCurved plots are a warning. Points that bend away at the start can point to a failure-free early period, with a three-parameter Weibull, or to mixed failure modes. A kink, two straight lines, means two failure modes. Fix the data before you reach for a more complicated model.',
          ],
          why: [
            'With little data, every sample gives a slightly different picture. An interval shows how far the true value can reasonably differ. A kink means two groups, each with its own shape, are mixed together.',
          ],
          simpler: [
            'An opinion poll among a small group gives a result with a large margin of error: the true result can lie far from it. That is why a margin goes with it. If the poll mixes very different groups, the average describes none of them.',
          ],
          ask: ['r3'],
        },
        {
          id: 'system',
          title: 'Part or system',
          teach: [
            'Weibull describes the life of a single part that is replaced by a new one. A whole machine that is repaired again and again is a repairable system: then check whether the time between failures gets shorter or longer.\n\nA Crow-AMSAA plot draws cumulative failures against cumulative time on log-log axes: a slope below 1 means improving, above 1 getting worse. It answers “is our reliability programme working?”. The sharp question: “Is this a part life or a system trend, and what is the interval on beta?”',
          ],
          why: [
            'A replaced part starts afresh, so its life tells all. A repairable system carries on, so the question is whether failures come more often or less often as time passes.',
          ],
          simpler: [
            'With a central-heating boiler that keeps being repaired, you do not ask how long a component lasts. You ask whether the boiler needs an engineer more and more often or less and less often. That is a trend of the whole appliance.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'case',
          title: 'The seals',
          example: {
            kind: 'faded',
            text: 'Eight identical pumps at a water treatment works. The mechanical seals failed at 2,100, 3,400, 4,000, 5,200 and 6,300 running hours; three pumps are still on their first seal at 6,500 hours (suspensions).\n\nAn MLE fit gives beta of about 2.3 and eta of about 6,900 hours, with a 90% confidence interval on beta of roughly 1.2 to 4.1. The maintenance manager wants to replace every seal at 6,000 hours, “just under eta”.',
            ask: 'Where is the B10 life roughly, how many seals fail before 6,000 hours, and is planned replacement justified?',
            reveal: 'The B10 is around 2,600 hours: by then one seal in ten is already gone. At 6,000 hours about half of the seals have failed, so the planned swap comes too late for most. Replacing at 6,000 hours prevents little.\n\nThe interval on beta reaches down to 1.2, so wear-out is probable but not proven. Before deciding, split the failures per failure mode, check whether early failures came after an overhaul, and compare the cost of a planned swap with a leak check that catches a seal that starts to weep.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Beta 2.3 on five failures? Show me the interval before you show me a replacement interval.”',
      recall: [
        {
          q: 'You plot per age what share of the parts has failed. Weibull paper makes this straight. Beta tells how close together the failures sit, eta is an age at which most have failed. Where do you read them off?',
          options: [
            'Beta at 63.2% failed, eta from how steep the line is',
            'Beta from how steep the line is, eta at 63.2% failed',
            'Beta from how steep the line is, eta at 10% failed',
            'Beta at 10% failed, eta from how steep the line is',
          ],
          answer: 'Beta from how steep the line is, eta at 63.2% failed',
          why: 'A steep line means that everything fails shortly after each other: a high beta. By convention, eta is the age at which 63.2% have failed. At 10% you read off the B10, which you use for a warranty, for example.',
        },
        {
          q: 'A manufacturer chooses the warranty period of a pump. Eta is the age at which about 63% of the pumps have failed, B10 the age at which 10% have. Why does B10 suit better here?',
          options: [
            'Eta is too uncertain to use when data are few',
            'At eta most units are gone already; B10 shows the first failures',
            'A B life need not be fitted and is therefore cheaper',
            'B10 usually falls later than eta and makes the warranty look better',
          ],
          answer: 'At eta most units are gone already; B10 shows the first failures',
          why: 'With a warranty up to eta you would have to compensate nearly two in three pumps. With B10 it is about one in ten, and that you can budget for. For a safety part you choose an even earlier age, such as B1.',
        },
        {
          q: 'You add up all the failures of a group of compressors and plot that total against time (a Crow-AMSAA plot). If failures come at a steady rate, the slope is 1. You find 1.4. What does that say?',
          hint: 'Here the total grows faster than time. What does that mean for the time between two failures?',
          options: [
            'The failures follow each other faster and faster',
            'One part in the compressors is wearing slowly',
            'The effort to reduce failures is working well',
            'There are too few failures to say anything',
          ],
          answer: 'The failures follow each other faster and faster',
          why: 'Above 1 the number of failures grows faster than time, so there is less and less time between them. Below 1 things would be improving. The plot is about the whole group. Which part causes it still has to be found out.',
        },
        {
          q: 'On Weibull paper you plot at which age parts failed. If they wear in the same way, you get one straight line. You see two straight pieces with a kink between them. What do you do first?',
          options: [
            'Choose a model with a curved line that fits better',
            'Leave out the early points, because they look like outliers',
            'Collect failures for another year to get a straighter line',
            'Check per failure what broke, and split them that way',
          ],
          answer: 'Check per failure what broke, and split them that way',
          why: 'A kink points to two ways of failing, for example an assembly error in young parts and wear in old ones. Each group needs its own approach. A curved model can fit when there is one cause, but here it hides the difference. More data only makes the kink clearer.',
        },
        {
          q: 'A plant wants to learn from failures at which age it should best replace seals. Put the steps in order.',
          kind: 'order',
          items: [
            'Collect ages of failed seals and of seals that still work',
            'Work out from them what share fails at each age',
            'See how uncertain that calculation is',
            'With that uncertainty in mind, choose an age to replace',
          ],
          why: 'Include seals that still work, or the life looks too short. From those ages you work out the pattern (the Weibull analysis). With few failures that is uncertain, and then you prefer an earlier age.',
        },
      ],
      practice: [
        {
          q: 'A plant records after how many hours its pumps fail, to predict how the rest will do. What does each word from that analysis mean?',
          kind: 'match',
          pairs: [
            ['Median rank', 'The estimated share of the pumps that has failed by a given age'],
            ['Suspension', 'A pump that is still running or was removed without a failure'],
            ['Confidence interval', 'The range in which the true value probably lies'],
            ['Crow-AMSAA plot', 'A graph that shows whether failures come more or less often'],
          ],
          why: 'The median rank says how high you plot each failure in the graph. Pumps that still run count too: leave them out and your pumps look worse than they are. A wide interval warns of too little data. You use the last graph for machines that you repair and that fail again.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. An analyst presents a Weibull fit on 60 failures of distribution transformers from a fleet of 9,000, and predicts a wave of failures within ten years. Finance wants to raise the replacement budget by 40%.',
        ask: 'What do you ask before the budget moves?',
        model: 'How were the 8,940 transformers that did not fail handled: are they in as suspensions, with their real ages? Are the failure modes mixed, for example lightning and overload together with insulation ageing? What is the confidence interval on beta and eta? And is it really age, or a particular type, batch or loading level? If one type drives it, we target that type instead of the whole fleet.',
        rubric: [
          'Asks how the surviving units were included',
          'Asks whether failure modes were split',
          'Asks for the uncertainty and for type or batch effects',
        ],
      },
      sayIt: 'Explain to a finance manager in 60 seconds why a Weibull result needs its confidence interval and its suspensions before it can drive a budget.',
      terms: [
        {
          term: 'Median rank',
          def: 'The estimated share of units failed by the age of the i-th failure; Bernard: (i − 0.3) ÷ (n + 0.4).',
        },
        {
          term: 'B10 life',
          def: 'The age by which 10% of units are expected to have failed.',
        },
        {
          term: 'Confidence interval',
          def: 'The range within which the true value probably lies, given how much data you have.',
        },
        {
          term: 'Repairable system',
          def: 'An asset that is repaired again and again rather than replaced, such as a whole compressor.',
        },
        {
          term: 'Crow-AMSAA plot',
          def: 'Cumulative failures against cumulative time on log-log axes; a slope below 1 means improving, above 1 getting worse.',
        },
      ],
    },
    // Topic: FMEA and criticality
    {
      id: 'eng.reliability.criticality',
      gist: 'A criticality ranking gives focus and counts only if it changes what people do; the production consequence depends on redundancy, buffer and bottleneck.',
      title: 'Criticality: where to focus',
      pre: [
        {
          q: 'Which asset is most likely to rank as the most critical in a criticality analysis (a ranking of machines by how much their failure would hurt)?',
          options: [
            'The machine with the most breakdowns in the past year',
            'The oldest machine on the whole site, built in 1987',
            'The most expensive machine on site to buy new',
            'The bottleneck with no backup and no buffer behind it',
          ],
          answer: 'The bottleneck with no backup and no buffer behind it',
          why: 'Criticality is about the consequence of failure. The bottleneck is the slowest step that sets the output of the line; with no backup and no buffer (stock that keeps the next step going), its failure stops the whole site.',
        },
      ],
      parts: [
        {
          id: 'ranking',
          title: 'What criticality is',
          teach: [
            'A criticality analysis ranks assets by what happens when they fail, combined with how likely failure is. Criticality is that combination: how much the failure of this machine matters. Scored consequences are usually safety, environment, production, quality and cost.\n\nThe purpose is focus. The ranking decides which assets get a detailed maintenance analysis, condition monitoring (measuring wear while the asset runs), critical spares and the fastest response. A useful ranking puts a small share in the top class, often called A; 10 to 20% is a common rule of thumb.',
          ],
          why: [
            'Without a ranking every machine gets the same care, which spreads time and money too thin. Combining consequence and likelihood puts the few machines whose failure really hurts at the top.',
          ],
          simpler: [
            'In the emergency department not everybody sees a doctor at once. The patient who could suffer the worst outcome goes ahead, even if someone else has waited longer. That sends scarce attention where it matters. A ranking of machines does the same.',
          ],
          ask: ['r3'],
        },
        {
          id: 'matrix',
          title: 'The risk matrix',
          model: { id: 'eng.reliability.criticality.matrix', after: 0 },
          teach: [
            'Most sites use a risk matrix: a grid with consequence on one axis and likelihood on the other. Score the consequence per category from 1 to 5, the likelihood from 1 to 5, and multiply: consequence 5 and likelihood 2 give 10 out of 25.\n\nMany sites take the highest category score as the consequence, not the sum, so that three light effects never outrank one serious safety risk. Practice varies, and risk specialists debate whether you may multiply scores at all; ask how the site does it.',
          ],
          why: [
            'Consequence and likelihood each say something different about risk, and multiplying puts them on one scale. Taking the highest score as the consequence stops many small effects from drowning out one big one.',
          ],
          simpler: [
            'Think of the colour code of a weather warning. A shower is almost certain but harmless; a severe storm is rare but dangerous. The colour combines how likely and how bad, so you do not look at chance or damage alone.',
          ],
          ask: ['r1'],
        },
        {
          id: 'process',
          title: 'The production consequence',
          teach: [
            'Production consequence depends on the process, not the machine. Ask three things. Is there redundancy: a backup or parallel unit that takes over? Is there a buffer, stock between two steps that keeps the next step running, and how long does it last? Is it the bottleneck, the slowest step that sets the output of the whole line?\n\nA mixer with four hours of buffer behind it is less critical than a filler with none. A ranking done from the asset list, without a process view, gets this wrong.',
            'Redundancy is rarely complete. A common cause, such as one power feed or one cooling circuit for both units, can take out the backup at the same moment. And a standby that nobody tests may not start.\n\nTypical failures of the analysis: everyone scores their own machine as critical, a committee guesses scores without data, and the ranking is never updated after the line changes. Calibrate with an anchor asset: one machine everyone agrees is A and one clearly C, scored first, so the rest are judged against them.',
          ],
          why: [
            'Whether a failure hits the output depends on what stands around it. A backup, stock after the step or a slower step absorbs the loss; without those safety nets the failure passes straight through.',
            'A backup only helps if it can fail independently of the main unit, and shared parts and testing decide that. An anchor asset gives everyone the same reference point, so scores become comparable.',
          ],
          simpler: [
            'A rain barrel behind the tap keeps the sprinkler going when the tap is shut for a moment. A spare connection can take over. Without either, the water stops the instant the tap stalls. What stands around it decides how bad an outage is.',
            'Lamps plugged into the same power strip look like each other’s backup. When the strip fails they go out together. And a spare lamp you never switch on may not light when you need it.',
          ],
          ask: ['r0', 'r2', 'c0'],
        },
        {
          id: 'act',
          title: 'Using the ranking',
          teach: [
            'The question that exposes a weak ranking: “If this failed tonight, what exactly happens, and how long until it hurts?” Then ask who owns the ranking and when it was last updated.\n\nA ranking only counts when it changes what people do. A assets get a spares check, a measurement round and a response time; C assets may run to failure. If A and C get the same preventive maintenance, the ranking was paperwork.',
          ],
          why: [
            'A ranking that changes nothing costs time and delivers nothing. Only when the order decides who gets spares, measurements and fast help does it reach the maintenance work.',
          ],
          simpler: [
            'Flu jabs go only to people for whom flu is dangerous. If everyone got the same care, the distinction would be pointless. A ranking should divide care the same way: the top gets extra, the bottom gets nothing special.',
          ],
          ask: ['r4'],
        },
        {
          id: 'case',
          title: 'The soft-drink plant',
          example: {
            kind: 'worked',
            text: 'A beverage plant ran a criticality workshop on 350 assets. Result: 210 in class A, “critical”. That is 60%, so there is no real ranking, and the maintenance manager’s plan to put all 210 on monthly vibration monitoring would spread the budget far too thin. The reliability engineer re-scores with a process view.\n\nIn the re-scoring at the beverage plant, the filler stays A: it is the bottleneck with no backup and stops the site. The parallel labellers drop, because one can carry the full line speed. The air compressor drops for production, because a standby unit stands next to it, but the team adds a test that the standby starts. The pallet wrapper (it wraps film around finished pallets) has a manual workaround and drops to C.\n\nThe filler and the wrapper become the anchor assets for scoring the rest. After re-scoring, 42 assets are A, 12%, and those get monthly vibration monitoring; the C assets run to failure.',
            split: 'In the re-scoring',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “If everything’s critical, nothing is. Which three machines stop the site?”',
      recall: [
        {
          q: 'You give an extruder a score for the consequences of a failure. The shift leader says: “A 5, because then the whole site stops.” A log keeps all stops, with the downtime of the line. What is the best way to set the score?',
          options: [
            'Check the log for how often the extruder stopped over the past twelve months',
            'Keep the 5, since the shift leader has run this line for many years',
            'Check the log for how long the line stood still when the extruder stopped',
            'Let everyone in the room give a score and take the average of those scores',
          ],
          answer: 'Check the log for how long the line stood still when the extruder stopped',
          hint: 'Ask what would show whether the shift leader is right.',
          why: 'The score is about the consequence, and that is how long the line really stood still. How often the extruder stopped is something else: that is the likelihood. Experience and opinions are valuable, but here you have measurements to test them against.',
        },
        {
          q: 'In a criticality analysis an asset gets a consequence score per category, such as safety, environment and production. Why do many sites take the highest of those scores and not the sum?',
          options: [
            'So the scores are finished sooner and cause less discussion',
            'So light effects do not outrank one serious safety risk',
            'Because the risk matrix prescribes it',
            'So production scores weigh more than safety scores',
          ],
          answer: 'So light effects do not outrank one serious safety risk',
          why: 'Suppose safety scores 5 and four other points score 1. Another machine scores 2 everywhere. If you add up, that one looks nearly as bad, although nobody gets hurt there. With the highest score the worst consequence keeps deciding.',
        },
        {
          q: 'You give machines a score for how bad it is for production when they fail. Two identical machines run side by side, and one can handle all the work. What does that do to their score?',
          options: [
            'It doubles, because two machines can now fail',
            'It stays the same, because the machines do not change',
            'It falls, because production carries on after a failure',
            'It lapses, because you cannot score a pair together',
          ],
          answer: 'It falls, because production carries on after a failure',
          why: 'If one fails, the other carries on and production notices nothing. So the consequence of a failure is small. Do watch for things they share, such as power or cooling water: if that fails, both stand still.',
        },
        {
          q: 'A workshop sorts the machines into classes A, B and C, with A the most important. 75% of everything lands in A. What is the biggest problem?',
          options: [
            'You no longer see which machines come first',
            'There are too few machines in class C',
            'The scores for likelihood and consequence are too low',
            'The plant needs more technicians',
          ],
          answer: 'You no longer see which machines come first',
          why: 'A classification helps you choose: which machine gets the technician, the spare part and the money first? If three quarters have priority, nothing has priority. Raise the bar, for example until 10 to 20% falls in A.',
        },
        {
          q: 'A plant ranks its machines by how bad it is if they fail. The most critical ones are in class A. What do those machines get, if the plant really uses the ranking? Select all that apply.',
          kind: 'all',
          options: [
            'Use until they break, without maintenance',
            'A check on spare parts',
            'A fixed measurement round',
            'A fast response time when they fail',
          ],
          answers: ['A check on spare parts', 'A fixed measurement round', 'A fast response time when they fail'],
          why: 'The ranking is there to direct time and money. If an A machine fails it hurts a lot, so you want to follow its wear, have parts ready and send a technician fast. Running until it breaks suits machines where a failure costs little.',
        },
        {
          q: 'A ranking calls a compressor “critical”, with no explanation. Which question shows whether that is right?',
          options: [
            'How old is the compressor, and when was it bought and by whom?',
            'What happens if it fails tonight, and how soon does it hurt?',
            'What does a new one of this type cost, and how long is delivery?',
            'Which department asked for the compressor?',
          ],
          answer: 'What happens if it fails tonight, and how soon does it hurt?',
          why: 'A machine is critical if its failure hurts a lot, and this question brings that out. If there is a spare, some stock or another route, it is not so bad. Age and price say nothing about what stands still tomorrow morning.',
        },
      ],
      practice: [
        {
          q: 'You judge how bad it is for production when a machine fails. What does each term mean?',
          kind: 'match',
          pairs: [
            ['Redundancy', 'A backup or parallel unit that takes over'],
            ['Buffer', 'Stock between two steps that keeps the next one running'],
            ['Bottleneck', 'The slowest step, which sets the output of the line'],
            ['Anchor asset', 'A machine everyone agrees on, scored first'],
          ],
          why: 'A spare or a buffer softens a failure, a bottleneck makes it worse: what you lose there you cannot make up. You score the anchor asset first, so that you can compare the other machines with it.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. The team is ranking secondary substations (the small stations that feed a neighbourhood) for an inspection programme and has given every station the same score, “because they all supply customers”.',
        ask: 'What do you ask?',
        model: 'Can we score consequence by how many customers a station supplies and whether critical customers, like a hospital, hang on it? Does the station sit in a ring, a cable loop that can be switched to feed it from the other side, and how long does that take compared with a station without one? How quickly can a crew get there? That gives us a ranking that tells us where to inspect first.',
        rubric: [
          'Proposes scoring consequence by customers and critical connections',
          'Asks about redundancy, such as switching over in a ring',
          'Considers restore time or access time',
        ],
      },
      sayIt: 'Explain to a maintenance team in 60 seconds why a criticality ranking with 60% class A is useless.',
      terms: [
        {
          term: 'Criticality',
          def: 'How much the failure of an asset matters: consequence combined with likelihood.',
        },
        {
          term: 'Risk matrix',
          def: 'Grid that scores consequence against likelihood, usually 1 to 5 each, to rank risks.',
        },
        {
          term: 'Redundancy',
          def: 'A backup or parallel unit that takes over when one fails, lowering the consequence.',
        },
        {
          term: 'Buffer',
          def: 'A small stock of parts between two steps, so one step can keep going when the other stops.',
        },
        {
          term: 'Bottleneck',
          def: 'The slowest step, which sets the output of the whole line. Also called the constraint.',
        },
        {
          term: 'Anchor asset',
          def: 'An asset everyone agrees on, scored first, so the other scores are calibrated against it.',
        },
      ],
    },
    {
      id: 'eng.reliability.fmeca',
      gist: 'An FMECA lists failure modes per item with effect and cause and adds criticality; usually go down to the maintainable item.',
      title: 'FMEA and FMECA on equipment',
      pre: [
        {
          q: 'In an equipment FMEA, a table of how each part of a machine can fail and what happens then, the team writes “motor fails” as the only line for a conveyor drive. What is wrong with it?',
          hint: 'Suppose you had to choose a maintenance task from this line. What would you still not know?',
          options: [
            'Nothing: the failure mode is there and the cause comes later',
            'Motors belong in a process FMEA, not in an equipment FMEA',
            'It names no part, mechanism or cause, so no task follows',
            'It should get its scores before it is written down',
          ],
          answer: 'It names no part, mechanism or cause, so no task follows',
          why: '“Motor fails” could be a bearing, a winding, a terminal box or a fan. Each has its own cause and its own task, so the line must be split until a task can follow from it.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'FMEA and FMECA',
          teach: [
            'An equipment FMEA (failure mode and effects analysis) breaks an asset into parts or functions and lists, for each part, the failure modes, their effects, causes and current controls. An FMECA adds a criticality score per failure mode, so the team sees which failure modes weigh most.\n\nIEC 60812 (2018) is the international standard for FMEA and FMECA. An equipment FMEA is the core of RCM (reliability-centred maintenance). A process or design FMEA looks at a product or method before launch; this lesson is about installations that already run.',
          ],
          why: [
            'A table makes you look at how each part can fail, instead of talking about the machine in general. The criticality score sorts that list by what weighs most.',
          ],
          simpler: [
            'Before a camping trip you go through each item and ask what could go wrong: the tent leaks, the stove will not light. For each you note what it means and how you would notice. Then you see which items could really spoil the trip.',
          ],
          ask: ['r1'],
        },
        {
          id: 'columns',
          title: 'The columns',
          teach: [
            'The columns: item or function, failure mode, failure effect, failure cause, how you detect it and the current task. Write the failure effect as a story an operator recognises: “line stops within two minutes, alarm on the screen, 40 bottles on the floor.”\n\nSplit the effect into local (what happens at the part) and end effect (what happens to the line, safety and environment). The effect sets the consequence; the failure cause sets the likelihood and points to the task.',
          ],
          why: [
            'Each column answers a different question: what fails, what do you notice, why, and what do you do about it. An effect written as a recognisable story makes it clear to operators and managers at once how bad it is.',
          ],
          simpler: [
            'Someone reporting a leak does not say “pipe defective” but: water is coming out of the wall near the bathroom and the ceiling below is getting wet. A story like that shows at once how serious it is and where to look.',
          ],
          ask: ['r4'],
        },
        {
          id: 'scoring',
          title: 'Scoring',
          model: { id: 'eng.reliability.fmeca.scoring', after: 0 },
          teach: [
            'Scoring varies. Many plants score severity, occurrence and detection from 1 to 10 and multiply them into an RPN, the risk priority number. The AIAG-VDA automotive handbook (2019) replaced the RPN with Action Priority, which looks at severity first.\n\nFor installations many sites prefer to score consequence and likelihood on their own criticality matrix, so the FMECA and the asset ranking speak the same language. Whatever the method, check that a high-severity mode never hides behind a low total.',
          ],
          why: [
            'A score takes the argument out of what feels important. Multiplying can hide a severe but rare failure mode behind a low product, which is why newer methods look at severity first.',
          ],
          simpler: [
            'The yearly average temperature sounds safe, but a night of hard frost can kill the whole blossom. That is why you look at the worst moment separately and not only at the total.',
          ],
          ask: ['r5'],
        },
        {
          id: 'depth',
          title: 'Level of detail and upkeep',
          teach: [
            'Pick the right level of detail. Too coarse, “machine defective”, gives no task; too fine, every bolt, gives 2,000 lines nobody reads. Go down to the maintainable item, where you would plan a task or stock a spare.\n\nA centrifugal pump usually ends up with a few dozen failure modes. Not every one needs a task: a cheap, safe failure may run on, if recorded. Use the failure history, the technicians’ experience and the maker’s data; a template from another site is a start, not an answer.',
            'Typical failures: the FMEA is written once before commissioning and then shelved; it is copied for a different operating context; nobody from maintenance or production was in the room; the cause says “wear” without saying what wears and why.\n\nA living FMECA is updated after every significant failure that was not in it. The sharp question: “Which line in this FMECA led to which task in the maintenance plan, and which of last year’s failures are not in it?”',
          ],
          why: [
            'You plan a task on a part you can replace or check. Look coarser and there is no task; look finer and the list drowns in lines that change nothing.',
            'Installations and use change, and unexpected failures show what the model missed. An FMECA that is never updated describes a machine that no longer exists.',
          ],
          simpler: [
            'On a world map you cannot find the station, and on a map showing every stone you cannot see the route. Pick the scale on which you can still decide where to turn.',
            'An old phone book still lists people who have moved and misses all the new ones. Only if you add each new number does it stay usable.',
          ],
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'case',
          title: 'The vacuum pump',
          example: {
            kind: 'worked',
            text: 'A packaging line uses a rotary vane vacuum pump to hold film in place. The team writes three FMECA lines and scores each on the site’s 1-to-5 matrix, consequence × likelihood.\n\nVanes wear: the vacuum drops slowly, the line slows; consequence 3, likelihood 4 (about every 18 months): score 12. Task: read the vacuum monthly, change vanes at the agreed limit.\n\nExhaust filter clogs: the pump overheats and fails within hours; consequence 4, likelihood 5: score 20. Task: a €150 pressure gauge across the filter and a weekly check.\n\nMotor bearing seizes: sudden stop; consequence 5, likelihood 2: score 10. Task: add to the vibration round.\n\nThe filter gets the first action; it had no task at all.',
          },
          ask: ['r0'],
        },
      ],
      said: 'What engineers say: “If the cause column just says ‘wear’, we haven’t finished. Wear of what, from what?”',
      recall: [
        {
          q: 'In an FMEA each failure mode gets a score for severity, occurrence and detection (low means easy to catch). The three multiply into the RPN. A sensor will now catch one failure mode early. What happens to that line?',
          options: [
            'The RPN falls, because the severity score of the failure mode falls too',
            'The RPN falls through the detection score; severity stays the same',
            'The RPN stays the same, because a sensor changes the cause, not the score',
            'The RPN rises, because the sensor adds a part that can fail',
          ],
          answer: 'The RPN falls through the detection score; severity stays the same',
          why: 'A sensor makes the failure mode easier to detect, so the detection score falls and the RPN with it. What the failure does when it happens, the severity, does not change.',
        },
        {
          q: 'An FMEA is a table of the ways in which a machine can fail and what happens then. What does an FMECA add to it?',
          hint: 'Look at the extra letter C. What do you want to be able to do with a table of eighty lines?',
          options: [
            'A score for how heavily each way counts',
            'An estimate of the cost per machine',
            'A list of the spare parts of the machine',
            'A weekly schedule for the technicians',
          ],
          answer: 'A score for how heavily each way counts',
          why: 'The C stands for criticality. A table soon has dozens of lines, and you cannot tackle them all at once. With a score you put the heaviest at the top and start there.',
        },
        {
          q: 'You make a table of how a machine can fail (an FMEA), to choose maintenance from it. You can write a line for the whole machine, or for every bolt. How far down do you split?',
          options: [
            'Down to the single bolts, rings and seals of the machine',
            'Down to the machine as a whole, so the table stays short',
            'Down to the parts that failed in the past year',
            'Down to the part you check, replace or keep in stock',
          ],
          answer: 'Down to the part you check, replace or keep in stock',
          why: 'You fill in the table to know what to do. At “the machine” you do not know that, and with every bolt you get hundreds of lines nobody uses. If you look only at last year, you miss what may still come.',
        },
        {
          q: 'A team wrote down 32 ways in which a pump can fail. For just a small share of them there is a task in the maintenance plan. What is a good reaction?',
          options: [
            'Write a preventive task for the whole list, then nothing is unmanaged',
            'Choose per way of failing, as sometimes the pump may fail',
            'Delete the lines without a task, as they do not belong there',
            'Wait for failures and add tasks afterwards',
          ],
          answer: 'Choose per way of failing, as sometimes the pump may fail',
          why: 'Some failures are cheap and harmless; there, doing nothing is a fine choice. But write that choice down. Then you know later that the line was not forgotten, and you can review it if the consequences change.',
        },
        {
          q: 'An FMECA is a table of how parts of a machine can fail. What goes in each column?',
          kind: 'match',
          pairs: [
            ['Failure mode', 'How the part fails'],
            ['Failure effect', 'What happens to the line, safety and environment'],
            ['Failure cause', 'Why it happens, which points to the task'],
          ],
          why: 'The three columns together lead to a task. The effect says how bad it is and so whether you act. The cause says what you do: a bearing that seizes through too little grease needs greasing.',
        },
        {
          q: 'A plant writes down how a pump can fail and gives each line a score. It uses the same scoring table with which it ranked its machines by importance before. Why is that handy?',
          options: [
            'A score then means the same in both lists',
            'The standard says that you must use that table',
            'The scores get more accurate than with three figures',
            'The machines then end up with roughly equal scores',
          ],
          answer: 'A score then means the same in both lists',
          why: 'A 4 for production then means the same downtime everywhere. So you can fairly compare a line of the pump with another machine and send the money to the heaviest risk. A standard such as IEC 60812 leaves the scoring table open.',
        },
      ],
      practice: [
        {
          q: 'An FMEA is a table of how a machine can fail, why, and what happens then. Which mistakes are common when a team makes such a table? Select all that apply.',
          kind: 'all',
          options: [
            'The table is updated after a significant failure',
            'The table was copied from a machine that does other work',
            'Nobody from maintenance or production was in the room',
            'The cause says “wear” without saying what wears',
            'The lines go down to the item that you maintain',
          ],
          answers: [
            'The table was copied from a machine that does other work',
            'Nobody from maintenance or production was in the room',
            'The cause says “wear” without saying what wears',
          ],
          why: 'A pump with clean water wears differently from a pump with sand, so a copy is not right. Technicians and operators know what really goes wrong. And with “wear” you still do not know what to do. Updating and enough detail are good practice.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator that will install 400 ring main units of a new type: compact medium-voltage switchgear in neighbourhood stations. The supplier offers its own FMEA, and the team wants to adopt it as it is.',
        ask: 'What do you ask before adopting it?',
        model: 'Was it written for our operating context: damp compact stations, how often we switch, our crews and our network? Which effects does it cover on customers, on the network and on crew safety, for example an internal arc? Can we check it against our failure data from the previous type? I’d like two of our field crew and someone from the control room to review it with the supplier before roll-out.',
        rubric: [
          'Asks whether the FMEA fits the operator’s own operating context',
          'Asks about effects on customers, network and crew safety',
          'Proposes a review with own data and field people',
        ],
      },
      sayIt: 'Explain to an asset manager in 60 seconds what an equipment FMECA is and how it connects to the maintenance plan.',
      terms: [
        {
          term: 'Equipment FMEA',
          def: 'A table per asset of each part’s failure modes, effects, causes and current controls.',
        },
        {
          term: 'FMECA',
          def: 'An FMEA with a criticality rating per failure mode, so the modes can be ranked.',
        },
        {
          term: 'Failure effect',
          def: 'What happens when a failure mode occurs, at the part itself and for the line, safety and environment.',
        },
        {
          term: 'Failure cause',
          def: 'Why a failure mode occurs, such as too little grease or a misaligned shaft; it points to the task.',
        },
        {
          term: 'Maintainable item',
          def: 'The level of an asset at which you would plan a task or stock a spare part.',
        },
        {
          term: 'IEC 60812',
          def: 'The international standard for FMEA and FMECA (2018 edition).',
        },
      ],
    },
    {
      id: 'eng.reliability.redundancy',
      gist: 'In series, availabilities multiply; in parallel, redundancy improves them, but a common-cause failure that hits both units limits the gain.',
      title: 'Redundancy, standby units and common causes',
      pre: [
        {
          q: 'Two cooling-water pumps are each available 95% of the time, and the plant needs only one of them running. If their failures are independent, how much of the time is at least one pump available?',
          options: ['90.25%', '95%', '97.5%', '99.75%'],
          answer: '99.75%',
          why: 'Both are down at the same time only 5% × 5% = 0.25% of the time, so at least one runs 99.75% of the time, if nothing knocks out both at once. The 90.25% is the chance that both run.',
        },
      ],
      parts: [
        {
          id: 'series',
          title: 'In series',
          teach: [
            'Engineers draw a system as a reliability block diagram: blocks in series where every part is needed, side by side where one can take over. In a series system the availabilities multiply: three machines in a row, each 95% available, together manage only about 86%.\n\nThat is why long lines without buffers lose so much time: a buffer (stock between two steps) decouples them. Every extra block in series makes the whole less available than its weakest part.',
          ],
          why: [
            'In series each part has its own chance of standing still, and one stopped part stops everything. All the downtime counts, which is why the whole always sits below the weakest part.',
          ],
          simpler: [
            'A string of fairy lights with the bulbs in a row goes dark completely as soon as something in the row fails. The more bulbs, the greater the chance that the string fails somewhere. The string is therefore less dependable than its weakest bulb.',
          ],
          ask: ['r0'],
        },
        {
          id: 'parallel',
          title: 'Parallel and N-1',
          model: { id: 'eng.reliability.redundancy.parallel', after: 0 },
          teach: [
            'Parallel redundancy: units of which fewer than all are needed, such as two pumps of which one is enough (1-out-of-2). The system stands still only when all of them do. Two pumps of 95% are together 99.75% available, because they are both down at the same time only 5% of 5% of the time. More general is k-out-of-n: for example three of four rectifiers needed.\n\nGrid operators design to N-1: the grid keeps supplying if any one component fails. In Dutch grids that applies mainly at the higher voltage levels.',
          ],
          why: [
            'With parallel units all of them must be down at once to stop the system. That chance is much smaller than the chance that one unit is down, so availability rises considerably.',
          ],
          simpler: [
            'If the lift is out of order you take the stairs. Only when lift and stairs are blocked at the same moment can you not get up. That chance is far smaller than the chance of the lift alone being broken. An alternative route makes the whole far more dependable.',
          ],
          ask: ['r3', 'r4', 'c0'],
        },
        {
          id: 'standby',
          title: 'The standby unit',
          teach: [
            'A standby unit stands idle and must start when needed, so its failure stays hidden until that moment. If it fails at random, it sits defective for half of the test interval on average without anyone knowing. A standby with an MTBF (mean time between failures) of 10 years, tested every six months, is then unavailable about 2.5% of the time.\n\nTesting more often lowers that in proportion, but every test stresses the installation and can leave a valve or setting wrong.',
          ],
          why: [
            'A standby stands idle, so if it breaks nobody notices until it has to start. The longer between two tests, the longer a defective standby stays unnoticed.',
          ],
          simpler: [
            'A smoke alarm in the hallway does nothing for months, until the day it is needed. You only know the battery is flat if you test it. The longer you wait to test, the longer it can sit dead without anyone knowing.',
          ],
          ask: ['r1'],
        },
        {
          id: 'common',
          title: 'Shared causes',
          teach: [
            'A common-cause failure is one event that takes out both units: a shared power supply, one cooling circuit, the same technician making the same mistake on both pumps on the same day, a flooded pump pit.\n\nThe beta factor model says a share beta of a unit’s failures hit all redundant units at once. Even 5% counts: two pumps of 95% then manage about 99.5% instead of 99.75%, because common causes roughly double the downtime.',
            'In practice: spread the maintenance of redundant units over different days and different people, give them separate supplies and cable routes, and test the standby the way it must work later, with an automatic start on pressure drop, not with a start button.\n\nA standby that only ever starts by hand proves little. The sharp question: “Which single event takes them both out, and when did we last prove that the standby starts by itself?”',
          ],
          why: [
            'Redundancy counts on independent failures. A shared cause breaks that assumption, because one event brings down all the units at once. That share of the failures then acts as one block and keeps the availability low.',
            'A standby that was never tested under real conditions is an assumption. Spreading maintenance and supplies removes shared causes, and a real test proves that the standby starts by itself.',
          ],
          simpler: [
            'If you carry all your eggs in the same basket, you lose them together when it drops, however strong each egg is. Spread them over several baskets and carry those in different ways, and a single fall does not take everything.',
            'In an evacuation drill you really walk out of the exit, instead of just checking that the sign hangs on the wall. That is how you find out whether the route works as intended, and not only whether it exists on paper.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'case',
          title: 'Two pumps on one MCC',
          example: {
            kind: 'faded',
            text: 'The cooling-water system of a chemical plant has two pumps, each 98% available; one is enough. Both are fed from one motor control centre (MCC: the cabinet with the motor starters), which is 99.5% available.\n\nThe site’s safety report claims 99.96% availability for the cooling, based on the two pumps alone. Last year both pumps were serviced by the same contractor on the same Saturday.',
            ask: 'What is the real availability, what drives it mainly, and what would you change?',
            reveal: 'The pumps alone do reach 99.96%. With the MCC in series ahead of them the cooling drops to about 99.46%. The unavailability is about 0.54%, more than thirteen times the 0.04% in the report, and almost all of it is that one MCC.\n\nChanges: feed the second pump from a separate MCC or a separate busbar section; test the automatic start of the standby pump; service the two pumps on different days, with a check after each job. Then look for other shared parts, such as one suction line or one cooling-tower basin.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Two pumps on one MCC isn’t redundancy, it’s one failure waiting to look like two.”',
      recall: [
        {
          q: 'A filling line has four stations in a row, with no buffers between them. How does the availability of the line compare with that of the worst station?',
          options: [
            'Equal: the line is only as good as its weakest station',
            'Lower: the downtime of all the stations adds up',
            'Higher: four stations cover for each other',
            'Equal to the average of the four stations',
          ],
          answer: 'Lower: the downtime of all the stations adds up',
          why: 'The line runs only when all four stations run. If the best station stops for an hour, the line stops for that hour too, on top of the hours of the worst one. A buffer between the stations absorbs short stops.',
        },
        {
          q: 'An emergency generator stands idle until the power fails. If it breaks, nobody notices until the next test. From now on you test every six months instead of every year. What happens to the share of the time that it is broken unnoticed?',
          options: [
            'It halves, because a failure stays hidden half as long',
            'It stays the same, because the generator breaks as often',
            'It falls to a quarter, because you test twice as often',
            'It falls to zero, because you find a failure in time',
          ],
          answer: 'It halves, because a failure stays hidden half as long',
          why: 'On average a failure stays hidden for half the time between two tests. With a year that is six months, with half a year three. It is not gone altogether, because something can always break just after a test.',
        },
        {
          q: 'Two pumps are in parallel, so one can always run. Which of these is the biggest threat to that pair?',
          options: [
            'Pumps from two different makers in the pair',
            'Running the two pumps in turns, week by week',
            'One shared power supply feeding both pumps at once',
            'Separate supplies and cable routes for both pumps',
          ],
          answer: 'One shared power supply feeding both pumps at once',
          why: 'A spare only helps if both do not fail at once. If the shared supply fails, they stand still together. Such a shared cause is called a common cause. Two makers, separate cables and running by turns make that chance smaller instead.',
        },
        {
          q: 'A grid operator says its high-voltage grid meets the N-1 criterion. What does that criterion ask of the grid?',
          hint: 'Read the name as a sum: N is everything there is. What situation does that describe, and what must the grid then manage?',
          options: [
            'That one failure a year is the most allowed',
            'That supply continues if one component fails',
            'That one in N customers may lose power',
            'That a cable is repaired within an hour after a fault',
          ],
          answer: 'That supply continues if one component fails',
          why: 'The N stands for all the parts of the grid, the 1 for the one that fails. A cable can always break, so there must be another route for the power. That also lets you switch off a part for maintenance.',
        },
        {
          q: 'Four rectifiers together make direct current for an installation. For the full load three of them are needed. What kind of set-up is that?',
          options: [
            'A 3-out-of-4 set-up: one of them may fail',
            'A series system: the four must work together',
            'A 1-out-of-2 set-up: two of them may fail',
            'A set-up with no reserve: three are needed',
          ],
          answer: 'A 3-out-of-4 set-up: one of them may fail',
          why: 'With k-out-of-n you have n units and k are needed. Here you have four and three are needed, so one may fail. Such a built-in reserve is called redundancy. If two fail, there is too little current.',
        },
        {
          q: 'Two pumps take power from the same cabinet and are serviced on the same day by the same technician. Which question exposes the shared causes most sharply?',
          options: [
            'How old are the pumps?',
            'Which single event takes them both out?',
            'What does an extra pump cost?',
            'How many hours a year do the pumps run?',
          ],
          answer: 'Which single event takes them both out?',
          why: 'Two pumps help only if they do not fail together. This question makes you look for what they share: the cabinet, the maintenance day and the technician, who may make the same mistake on both. Age, price and running hours do not show that.',
        },
      ],
      practice: [
        {
          q: 'A machine is available 95% of the time. You can use it in three ways. Put them in order, from most often down to least often down.',
          kind: 'order',
          items: ['Three of those machines in a row, all three of which must run', 'One machine on its own', 'Two machines side by side, one of which is enough'],
          why: 'In a row the line stops as soon as one of the three fails, so you are only available about 86% of the time. Side by side you stand still only when both are down at once, and that is rare: 99.75% available.',
        },
        {
          q: 'A plant has a standby pump next to the duty pump. Still, both can fail together. Which measure reduces which problem?',
          kind: 'match',
          pairs: [
            ['Separate supplies and cable routes', 'One event that takes out both units'],
            ['Maintenance on different days', 'The same mistake on both units'],
            ['A test with an automatic start', 'A standby that turns out not to start'],
          ],
          why: 'A spare is worth something only if it works and does not fail together with the first. Separate supplies and staggered maintenance keep one mistake from hitting both. And without a test you find out that the spare is broken when you need it.',
        },
      ],
      situation: {
        scene: 'You’re at a food plant. Compressed air comes from two compressors, one as standby. Both are serviced by the same contractor on the same day, and last year the standby did not start when the duty compressor tripped. The site calls the air supply “fully redundant”.',
        ask: 'What do you ask?',
        model: 'What do the two compressors share: the dryer, the air receiver, the power feed, the control panel? Any of those is a common cause. How is the standby tested: does it start by itself when pressure drops, or only by hand? Can we service the two on different days and check each one runs afterwards? Then we can put a real availability number on the air supply.',
        rubric: [
          'Looks for shared items that are common causes',
          'Asks how the standby start is tested',
          'Proposes staggering maintenance and checking after it',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why two pumps do not make a cooling system 99.9% available if they share one power feed.',
      terms: [
        {
          term: 'Reliability block diagram',
          def: 'A drawing of a system as boxes in series, where every part is needed, and in parallel, where one can take over.',
        },
        {
          term: 'Series system',
          def: 'A system in which every part is needed; the availabilities multiply.',
        },
        {
          term: 'Parallel redundancy',
          def: 'Two or more units where fewer are enough, so the system is down only when too many are down at once.',
        },
        {
          term: 'N-1',
          def: 'The grid keeps supplying when any single component fails.',
        },
        {
          term: 'Common-cause failure',
          def: 'One event that takes out several redundant units at once, such as a shared power feed.',
        },
        {
          term: 'Beta factor',
          def: 'The share of a unit’s failures assumed to hit all redundant units at once, often 1 to 10%.',
        },
      ],
    },
    {
      id: 'eng.reliability.riskbased',
      gist: 'Risk in euros is annual probability times consequence: act when the risk removed exceeds the annual cost; safety risk above the limit always comes down.',
      title: 'Risk in euros: risk-based asset decisions',
      pre: [
        {
          q: 'Asset A has a 1% chance a year of failing, with a €2 million consequence. Asset B has a 20% chance a year, with a €50,000 consequence. Which carries more risk, in euros per year?',
          options: [
            'A, at about €20,000 a year',
            'B, at about €10,000 a year',
            'The same: chance and consequence cancel out',
            'You cannot compare money with chance',
          ],
          answer: 'A, at about €20,000 a year',
          why: 'Risk per year = chance per year × consequence: A is 0.01 × €2,000,000 = €20,000; B is 0.20 × €50,000 = €10,000. The rare big failure carries twice the risk.',
        },
      ],
      parts: [
        {
          id: 'money',
          title: 'Risk in euros',
          teach: [
            'Monetised risk turns criticality into money: the probability of failure per year times the consequence in euros gives a risk in euros per year. That lets you compare a rare big failure with a frequent small one, and the risk you remove with what the intervention costs.\n\nConsequences also include safety, environment and customers, not just repair costs. To put euros on those you need a value framework: agreed amounts per consequence, such as a price per lost customer minute. That is where the argument starts.',
          ],
          why: [
            'Probability and consequence are different units, so you can compare them only by putting both into the same currency. Probability times consequence gives, per year, what an asset costs on average in unresolved failures.',
          ],
          simpler: [
            'A fire insurance costs something every year and pays off when probability times damage is high enough. A rare big fire and a frequent small leak land on the same scale this way. You can then compare them with each other and with the premium.',
          ],
          ask: ['r0'],
        },
        {
          id: 'health',
          title: 'Probability from condition',
          teach: [
            'The probability side often comes from a health index: a score of an asset’s condition built from its age, inspections, test results and failure history, used to estimate its probability of failure. For a transformer the oil test for dissolved gases is a typical source.\n\nIn Great Britain the distribution network operators use one shared method, approved by the regulator Ofgem: CNAIM (Common Network Asset Indices Methodology), to work out each asset’s condition and its risk in euros, there in pounds.',
          ],
          why: [
            'An asset that has aged badly or has poor test results fails more often. A score that bundles those signals lets the probability of failure move with the condition, instead of with age alone.',
          ],
          simpler: [
            'At a health check a doctor weighs your age, your blood test and earlier complaints into a risk score. Nobody knows exactly who will fall ill, but the score shows for whom the chance is bigger. A health index does that for machines.',
          ],
          ask: ['r3'],
        },
        {
          id: 'rule',
          title: 'The decision rule',
          teach: [
            'The decision rule: act if the risk you remove per year is larger than the yearly cost of the intervention. Spread the price over the life as an equivalent annual cost, like a mortgage payment.\n\nExample: replacing a cable section costs €300,000 and lasts 40 years; at 4% a year that comes to about €15,000 a year. The consequence of failure stays the same, but replacement lowers the risk from €40,000 to €5,000 a year. Removing €35,000 for €15,000 a year: do it.',
          ],
          why: [
            'An intervention pays off if it removes more risk per year than it costs per year. That is why you convert the price to an amount per year, so both sit on the same time scale.',
          ],
          simpler: [
            'Roof insulation costs a lot now but saves heating costs every year. To know whether it pays, you convert the purchase into an amount per year and set that beside the yearly saving. That way you compare like with like.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'limits',
          title: 'Limits and traps',
          teach: [
            'Some risks you do not trade for money. A safety risk above the company’s tolerance must come down whatever the business case. The British principle ALARP, as low as reasonably practicable, asks you to keep lowering a risk until the cost is grossly disproportionate to the gain.\n\nRisk in euros and the site’s risk matrix should point the same way. Test them on anchor cases everyone knows; if the model ranks a known bad actor low, the model is wrong.',
            'Traps: false precision, such as a probability of 0.37% from a health index full of guesswork; consequence amounts nobody signed for; and a model that simply says “replace everything that is old”.\n\nUse it to rank options and to argue for budget in capex rounds, the decisions on big investments, not as a machine that decides. The sharp question: “Which numbers here are measured, which are estimated, and does the ranking change if the estimates are out by a factor of two?”',
          ],
          why: [
            'A sum of money cannot weigh everything: a safety risk above the limit must come down even if the sum says otherwise. ALARP puts the bar at what is reasonably practicable, not at zero risk.',
            'A model calculates only as well as its input. Estimated numbers that look precise create false certainty, so say which numbers are measured and what happens if they are twice too high or too low.',
          ],
          simpler: [
            'A hard-hat rule on a building site does not depend on a calculation of whether the chance of a fall justifies the cost of the helmet. Some risks take priority, and a calculation must not wipe out that limit.',
            'A wine taster who claims the vintage to the day sounds more certain than the taste can support. A health index does the same when it quotes a probability to a hundredth of a percent while its input is mostly estimated.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'case',
          title: 'Two cable sections',
          model: { id: 'eng.reliability.riskbased.case', after: 'example' },
          example: {
            kind: 'faded',
            text: 'A grid operator can replace one medium-voltage cable section this year. Section X: old paper-insulated cable, expected about 1.2 failures a year, each €25,000 (€15,000 repair plus €10,000 for lost customer minutes at the agreed value). Section Y: similar age, about 0.2 failures a year, €60,000 per failure because a hospital hangs off it, though it sits in a ring that switches over automatically within a minute.\n\nReplacing X costs €500,000, Y €450,000; both last 40 years and cut failures by about 90%. Converted to annual costs that is about €25,000 for X and €22,700 for Y.',
            ask: 'Which section goes first on risk in euros, and what do you check before signing?',
            reveal: 'The risk now is about €30,000 a year for X and €12,000 for Y. Replacing X removes about €27,000 a year, for annual costs of about €25,000: it just pays for itself. For Y it is about €10,800 against €22,700: it does not pay. X first.\n\nCheck: are the failures of X in joints, which are much cheaper to replace? Is the automatic switchover of Y really tested, or is it a hidden failure? And does X still come first if the value per customer minute halves?',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Don’t show me the health index colour. Show me the euros per year it removes, and which number in there is a guess.”',
      recall: [
        {
          q: 'A plant wants to compare the risk of its machines, in euros per year. Which two numbers does it multiply for each machine?',
          hint: 'The result is in euros per year. Look for the two units that together give exactly that.',
          options: [
            'The chance of failure per year and the damage in euros',
            'The age in years and the price of a new one',
            'The number of failures and the cost of the maintenance',
            'The maintenance cost per year and the service life',
          ],
          answer: 'The chance of failure per year and the damage in euros',
          why: 'A machine with a 1% chance a year and €2 million of damage costs €20,000 a year on average. That way you can compare a rare disaster with a small problem that keeps coming back. What the maintenance costs, you set beside it after that.',
        },
        {
          q: 'A grid operator weighs whether to tackle a cable section, working out the risk in euros. Which two numbers does it compare?',
          options: [
            'The risk before the intervention with the price of the intervention',
            'The risk removed per year with the annual cost of the intervention',
            'The remaining risk with the repair cost of one failure',
            'The consequence of one failure with the equivalent annual cost',
          ],
          answer: 'The risk removed per year with the annual cost of the intervention',
          why: 'The intervention does not bring in the whole risk, just the part that disappears. And risk counts per year, while you pay the price at once. So spread that price over the years the intervention works. If the risk removed is higher, it pays off.',
        },
        {
          q: 'A safety risk is just below the company\'s limit. A measure costs €60,000 a year and removes €45,000 a year in risk. The company follows the ALARP principle for safety. What does that mean here?',
          hint: 'The L stands for low and the P for practicable. When may a company stop lowering it further?',
          options: [
            'Do not do it, because the measure costs more than it brings',
            'Do not do it, but weigh the risk again next year',
            'Do it, because a safety risk has to go to zero',
            'Do it, because the costs are not out of proportion',
          ],
          answer: 'Do it, because the costs are not out of proportion',
          why: 'With safety you carry on below the limit too, until the costs are grossly disproportionate. That is not so here, and leaving it means that people stay in danger. An ordinary investment you would not make like this. Above the limit the risk has to come down in any case. ALARP does not ask for zero risk.',
        },
        {
          q: 'For a transformer you have the oil tests and its age. From those you estimated the chance that it fails next year. Now you want the risk, to decide whether it goes first. What do you still find out?',
          hint: 'Risk has two parts. About which part do oil and age say nothing?',
          options: [
            'How fast the oil got worse since the previous oil test',
            'How often transformers of this type fail',
            'How many customers lose power when it fails',
            'How old the other transformers in the grid are',
          ],
          answer: 'How many customers lose power when it fails',
          why: 'Risk is chance times consequence, and you already have the chance. The consequence is missing: how many customers depend on it, for how long, and whether another can take over. The trend in the oil and the failures of this type just improve your estimate of the chance. That is useful if you doubt that chance.',
        },
        {
          q: 'You use risk in euros to decide whether an intervention on an asset pays off. In what order do you work it out?',
          kind: 'order',
          items: [
            'Estimate the risk per year without the intervention',
            'Estimate what part of that risk remains after the intervention',
            'Subtract the two: that is the risk the intervention removes per year',
            'Compare what you remove with the cost of the intervention per year',
          ],
          why: 'First the risk now, then what remains of it. The difference is what the intervention brings in per year. If that is more than its price, turned into an amount per year, it pays off.',
        },
        {
          q: 'An analyst reports a risk of €18,437 a year. That amount rests mainly on estimates. You use it to choose which machine comes first. Which sentence is the most honest?',
          options: [
            '“It is €18,437 a year, so budget that amount”',
            '“It is more than €18,000 a year, so plan for that at least”',
            '“About €18,000; I test whether the order holds at double that”',
            '“This cannot be done in euros, so call it high, medium or low”',
          ],
          answer: '“About €18,000; I test whether the order holds at double that”',
          why: 'An amount to the euro sounds more precise than the estimates are. For your choice it is mainly the order that counts. If this machine stays on top when the amount is twice as high or half as low, you can choose safely.',
        },
      ],
      practice: [
        {
          q: 'A grid operator works out how much risk its cables and transformers carry, in euros. What does each term it uses mean?',
          kind: 'match',
          pairs: [
            ['Health index', 'A score for the condition, used to estimate the chance of failure'],
            ['Value framework', 'Agreed euro amounts per kind of damage, such as a minute without power'],
            ['ALARP', 'Lowering the risk until a next step costs far too much for what it gains'],
            ['Consequence of failure', 'What a failure does: injuries, environment, customers and money'],
          ],
          why: 'Likelihood times consequence gives the risk. The health index helps to estimate the likelihood, the valuation framework turns each consequence into euros. With safety you do not simply go by profit: ALARP asks you to carry on until the cost is truly out of proportion.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturer’s capex committee. There are 25 asset replacement requests worth €8 million against a budget of €3 million. Every engineer says their machine is critical.',
        ask: 'What do you propose?',
        model: 'Can we put every request through one method: risk in euros per year now and after the work, the yearly cost of the work, and then rank by risk removed per euro? Safety risks above our tolerance go first, whatever the numbers. Let’s test the method on two machines we all know, and show how the ranking moves if the estimates are off by a factor of two.',
        rubric: [
          'Proposes one method with risk before and after and the cost',
          'Puts safety risks above tolerance first, outside the ranking',
          'Tests the method on known cases and for sensitivity',
        ],
      },
      sayIt: 'Explain to a capex committee in 60 seconds how risk in euros per year helps choose between replacement requests, and where it can fool you.',
      terms: [
        {
          term: 'Monetised risk',
          def: 'Probability of failure per year times the consequence in euros: risk in euros per year.',
        },
        {
          term: 'Value framework',
          def: 'Agreed euro values for consequences such as safety, environment and customer minutes, so risks can be compared.',
        },
        {
          term: 'Health index',
          def: 'A score of an asset’s condition from age, inspections, tests and history, used to estimate its probability of failure.',
        },
        {
          term: 'Consequence of failure',
          def: 'What a failure does to safety, environment, customers and money; one half of risk, next to the probability.',
        },
        {
          term: 'ALARP',
          def: 'As low as reasonably practicable: reduce a risk until the cost is grossly out of proportion to the gain.',
        },
      ],
    },
    // Topic: RCM and asset strategy
    {
      id: 'eng.reliability.functions',
      gist: 'Start from the function with a number: the standard users need, not what the machine can do; the asset has failed once it misses it.',
      title: 'Functions: what must the asset do?',
      pre: [
        {
          q: 'Before you choose maintenance, you write down for each installation what it must do. That way you know later when it is failing. What do you write down for the compressed-air system of a plant?',
          options: [
            'Make enough compressed air for the whole plant, always',
            'Run reliably, without any breakdowns or unplanned stops',
            'Supply at least 6.5 bar at each machine, up to 900 m³/h',
            'Be a modern, energy-efficient and well-maintained system',
          ],
          answer: 'Supply at least 6.5 bar at each machine, up to 900 m³/h',
          why: 'If you measure 5.8 bar at a machine, you see at once that the system falls short. With “enough”, “reliably” or “modern” everyone can think of something different, and you never know for sure whether something is wrong.',
        },
      ],
      parts: [
        {
          id: 'functions',
          title: 'Primary and secondary functions',
          teach: [
            'Reliability work starts with what the asset must do for its users, not with the asset. A function is a verb, an object and a standard: “supply compressed air at 6.5 to 7 bar, up to 900 m³/h (cubic metres per hour), to the packaging hall.”\n\nThe primary function is the main reason the asset exists. Without a number you cannot tell whether it works; with one, everybody can.',
            'Secondary functions are everything else users expect. Contain: no leaks. Protect: a relief valve that opens, a trip that stops the motor. Control, safety, legal limits on noise or emissions, efficiency.\n\nMany failures with big consequences are failures of secondary functions: a leaking seal on a chemical pump, a relief valve that will not open. A good analysis lists them all, because each can have its own failure modes and its own task.',
          ],
          why: [
            'Maintenance can only aim at something it can measure. A number turns “works” from an opinion into a check, so the failure shows the moment the asset drops below it.',
            'A failure also hits what the asset contains and protects, not only what it produces. So every secondary function belongs on the list, with its own failure modes and its own task.',
          ],
          simpler: [
            'If you order “something nice” at the pizzeria, nobody can say whether the order is right. Name the kind, the size and the time, and anyone can check whether it worked. A function with a number works the same way.',
            'An umbrella exists to keep you dry. You also expect the seams not to leak and the frame not to bend in the wind. Those extra expectations are the secondary functions, and an umbrella that misses them counts as broken.',
          ],
          ask: ['r2'],
        },
        {
          id: 'standard',
          title: 'The performance standard',
          teach: [
            'The performance standard is the level the users need, not what the machine can do. What it can do is its initial capability. A pump that can deliver 150 m³/h where the process needs 120 has a margin; maintenance keeps capability above the standard as the pump wears.\n\nIf capability is below the standard from day one, no maintenance can fix it. That is a design or capacity problem, and calling it a maintenance problem wastes money.',
          ],
          why: [
            'Maintenance can absorb wear, but it cannot make up for too small a capacity. So first find out whether the machine could ever meet the standard.',
          ],
          simpler: [
            'A jumper that was knitted too short is not fixed by washing or ironing. You have to start again with a bigger size. What counts is the length the wearer needs, not the wool that happened to be at home.',
          ],
          ask: ['r0'],
        },
        {
          id: 'failure',
          title: 'The functional failure',
          teach: [
            'A functional failure means the asset no longer meets the standard, even if it still runs. A pump that runs but delivers 90 of the 120 m³/h has failed. Agree with the users what counts as failed; operations decides, not maintenance alone.',
          ],
          why: [
            'Failing is measured against the users’ standard, not against whether the machine runs. Whoever decides when the standard is no longer met decides what counts as a failure, and that is the users.',
          ],
          simpler: [
            'A torch that still lights but shines so weakly that you cannot see the path no longer does its job. What counts as too weak is decided by whoever walks with it, not by whoever buys the batteries.',
          ],
          ask: ['r1'],
        },
        {
          id: 'context',
          title: 'Context and practice',
          teach: [
            'The operating context changes everything: the same pump alone or with a standby, running around the clock or one shift, on clean water or slurry. That is why copying a maintenance plan from another site so often fails.',
            'In practice, teams find standards hard and write “as required”. Ask the operators: what flow, pressure or quality do you need, and what happens below it?\n\nFrom the functions and functional failures you then look for the failure modes and choose tasks. The sharp question here: “At what number do we call this asset failed, and who agreed that?”',
          ],
          why: [
            'Wear and consequences depend on how and where the asset runs. A plan that fits one situation can hold the wrong tasks for another.',
            'Operators know what happens below the limit. Ask for a number and for the consequence beneath it, and you get a standard you can test.',
          ],
          simpler: [
            'The same raincoat is fine for a walk through town and too thin for a night on the moor. What the surroundings ask decides whether the coat is good enough. So never copy gear without checking what it was meant for.',
            'Asking for “enough boxes” before a house move gets you the wrong number. Ask how many books are in the room and what happens when the boxes run out, and you get a number someone can work with.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'case',
          title: 'The compressed-air plant',
          model: { id: 'eng.reliability.functions.case', after: 'example' },
          example: {
            kind: 'worked',
            text: 'A food plant’s machines need at least 6.5 bar to run. The compressor delivers 7.5 bar at its outlet; the dryer, filters and pipes lose 0.6 bar on the way. So the furthest machine sees 6.9 bar: a margin of 0.4 bar.\n\nThe team writes the primary function: “Supply at least 6.5 bar at the furthest machine, up to 900 m³/h.” When a filter clogs and adds 0.5 bar of loss, the machine sees only 6.4 bar: a functional failure, though the compressor runs fine. So filter clogging becomes a failure mode, with a pressure gauge across the filter as its check.\n\nSecondary functions: contain (leaks), deliver dry air (a dew point agreed with quality), protect (relief valve).',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “The compressor’s fine, it’s running. — Yes, but the machines need six and a half bar and they’re getting six. That’s a failure.”',
      recall: [
        {
          q: 'A new pump can at best deliver 100 m³/h, while the process needs 120 m³/h. What kind of problem is that?',
          options: [
            'A maintenance problem: inspect the pump more often',
            'A design or capacity problem: a larger pump is needed',
            'A maintenance problem: a better lubrication routine',
            'An operations problem: run the pump longer per shift',
          ],
          answer: 'A design or capacity problem: a larger pump is needed',
          why: 'If capability is below the performance standard from day one, no maintenance can fix it. Maintenance only keeps capability above the standard as the pump wears.',
        },
        {
          q: 'A pump still runs but delivers 70 m³/h, where the users need 100 m³/h. What is this?',
          options: [
            'No failure, because the pump is still running',
            'A hidden failure that no operator has noticed yet',
            'A failure of a secondary function, not of the primary function',
            'A functional failure: the pump misses the users’ standard',
          ],
          answer: 'A functional failure: the pump misses the users’ standard',
          why: 'Whether a pump fails depends on what the users need, not on whether it runs. It is 30 m³ an hour short, so the process behind it suffers. That way you notice a problem before the pump stops altogether.',
        },
        {
          q: 'The primary function of a machine is the reason you buy it. A secondary function is what else it must be able to do. A pump moves acid. Which of these is a secondary function?',
          hint: 'Pumping is the main job. What else do you expect, precisely because this is acid?',
          options: [
            'Bring 40 m³ of acid an hour to the reactor',
            'Keep the acid inside, without leaking',
            'Run around the clock in three shifts',
            'Have a standby pump that takes over',
          ],
          answer: 'Keep the acid inside, without leaking',
          why: 'You buy the pump to move acid, but the acid must stay inside. So a pump that delivers enough and still leaks is failing too, and that can be more dangerous than too little acid. Running in shifts or a spare beside it describes the situation, not a task of this pump.',
        },
        {
          q: 'Two identical pumps may need very different maintenance, because they run in different situations. What belongs to that situation, the operating context? Select all that apply.',
          kind: 'all',
          options: [
            'The purchase price of the pump',
            'Whether there is a standby pump beside it',
            'Whether the pump runs day and night or one shift',
            'Whether clean water or water with sand goes through it',
          ],
          answers: ['Whether there is a standby pump beside it', 'Whether the pump runs day and night or one shift', 'Whether clean water or water with sand goes through it'],
          why: 'Water with sand wears a pump much faster. If you run day and night, there is no quiet moment for a repair. And without a spare a failure stops everything. The purchase price changes nothing about how the pump wears or what a failure does.',
        },
        {
          q: 'A compressed-air plant still delivers pressure and flow nicely. Which failure does a team miss that looks only at the primary function?',
          options: ['A compressor that stops during the night shift', 'A pressure drop across the pipes to the far hall', 'Noise above the legal limit in the compressor room', 'A filter that slowly clogs and adds pressure loss'],
          answer: 'Noise above the legal limit in the compressor room',
          why: 'The installation has more tasks than supplying pressure: it must also stay within the noise limit, or people get hearing damage. Such an extra demand is called a secondary function. The other failures show up by themselves in the pressure or the amount of air.',
        },
      ],
      practice: [
        {
          q: 'Before you choose maintenance, you write down what a machine must do. What does each term mean?',
          kind: 'match',
          pairs: [
            ['Primary function', 'The main reason the asset exists'],
            ['Secondary function', 'What users also expect, such as containing'],
            ['Performance standard', 'The level the users need'],
            ['Initial capability', 'What a new asset can deliver'],
          ],
          why: 'Compare the last two: what the users need must lie below the capacity, with some room for wear. Do not forget the secondary functions: a pump that delivers enough but leaks is failing too.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. The asset team is writing a maintenance concept for its 10 kV substations. The function sheet says only: “distribute electricity reliably”.',
        ask: 'What do you ask to sharpen it?',
        model: 'What exactly must a station do, with numbers: carry how much load, switch which circuits, clear a fault within how many milliseconds, be operable remotely from the control room? And the secondary functions: keep crews safe if an arc occurs, keep oil or SF6 gas inside, stay within noise limits. Who uses it, the control room and the field crews, and at what point do they call it failed?',
        rubric: [
          'Asks for the primary function with numbers',
          'Lists secondary functions such as safety and containment',
          'Asks the users to agree when the station counts as failed',
        ],
      },
      sayIt: 'Explain to a maintenance team in 60 seconds why a function needs a number, and what a functional failure is.',
      terms: [
        {
          term: 'Primary function',
          def: 'The main reason an asset exists, written as a verb, an object and a standard.',
        },
        {
          term: 'Secondary function',
          def: 'Anything else users expect of the asset, such as containing, protecting, controlling or meeting legal limits.',
        },
        {
          term: 'Performance standard',
          def: 'The level of performance the users need, such as a flow or pressure, against which failure is judged.',
        },
        {
          term: 'Initial capability',
          def: 'What a new asset can deliver; it must be above the performance standard for maintenance to keep it working.',
        },
        {
          term: 'Functional failure',
          def: 'The asset no longer meets the performance standard its users need, even if it still runs.',
        },
        {
          term: 'Operating context',
          def: 'The circumstances an asset works in, such as duty or standby, running hours and medium; it changes consequences and tasks.',
        },
      ],
    },
    {
      id: 'eng.reliability.rcm',
      gist: 'RCM asks seven questions per asset and picks tasks by consequence: hidden failures need a failure-finding task, and every task must be feasible and worthwhile.',
      title: 'Reliability-centred maintenance',
      pre: [
        {
          q: 'RCM is a method to decide step by step what maintenance a machine needs. With which question do you start for a pump?',
          options: [
            'Which parts of this pump fail most often?',
            'What does the manual of the pump maker say about it?',
            'What must this pump do, and how well must it do it?',
            'Which tasks are in the maintenance plan now?',
          ],
          answer: 'What must this pump do, and how well must it do it?',
          why: 'You only know what failing is once you know what the pump must achieve. If it delivers 70 m³ per hour, that is good or bad depending on what is needed. The manual does not know your plant, and the present plan is tested later.',
        },
      ],
      parts: [
        {
          id: 'seven',
          title: 'Seven questions per asset',
          teach: [
            'Reliability-centred maintenance (RCM) is a method to decide which maintenance each asset really needs. It grew out of airline maintenance planning in the 1960s and 70s; the standard SAE JA1011 (1999) sets out what may be called RCM.\n\nIt asks seven questions per asset: what are its functions and standards; how can it fail to deliver them; what causes each failure; what happens then; why does that matter; what task can predict or prevent it; and what if no good task exists?',
          ],
          why: [
            'The questions run from what the asset must do to what you do about it, in a fixed order. So you choose a task only once you know what fails and what it costs.',
          ],
          simpler: [
            'Before each flight a pilot runs through the same questions: what must the aircraft do, what could fail, why, what happens then and what do I do about it. Only when those answers exist does the pilot pick a measure.',
          ],
          ask: ['r5'],
        },
        {
          id: 'start',
          title: 'Start from the function',
          model: { id: 'eng.reliability.rcm.start', after: 0 },
          teach: [
            'Start from the function, with a number. “Pump 120 m³/h (cubic metres per hour) at 4 bar into tank T2” is a function; “pump water” is not. A pump that still runs but gives 90 m³/h has a functional failure: it misses the standard its users need.\n\nEach failure mode must be specific: “bearing seizes from lack of grease”, not “pump fails”. A failure mode that vague cannot be linked to a task.',
          ],
          why: [
            'A task fits a cause, not a general feeling that something is broken. Only when you know what exactly fails and why can you choose a task that stops it.',
          ],
          simpler: [
            'A route planner that says “somewhere to the right” does not help. “At the roundabout with the fountain, turn right” does. In the same way, a precise failure mode gives you something to pick a task for, and a vague report does not.',
          ],
          ask: ['r0'],
        },
        {
          id: 'hidden',
          title: 'Consequences and hidden failures',
          teach: [
            'Consequences drive the choice. First look for a hidden failure: one nobody notices in normal running until the protection is needed, such as a standby pump that will not start or a relief valve (it opens to release overpressure) stuck shut.\n\nThen come safety and environment, then operational consequences (lost output) and non-operational ones (repair cost only). A hidden failure needs a failure-finding task: test the device on an interval to find out whether it still works.',
          ],
          why: [
            'A protective device does its work only when something goes wrong. Until then it looks the same whether it works or not, so only trying it out on a schedule can tell the difference.',
          ],
          simpler: [
            'A fire extinguisher hangs on the wall for years without anyone noticing that its pressure is leaking away. Only when there is a fire does it show. So you walk a round and check that the needle is still in the green.',
          ],
          ask: ['r2'],
        },
        {
          id: 'task',
          title: 'Choosing and running to failure',
          model: { id: 'eng.reliability.rcm.task', after: 1 },
          teach: [
            'A task must be technically possible and worth doing. A condition-based task, such as vibration or oil analysis, needs a P-F interval: the time between the first detectable warning (P, potential failure) and the failure itself (F). A common rule of thumb is to inspect at half the P-F interval.',
            'Scheduled replacement only works with a clear wear-out age. If nothing works: run to failure, or redesign; in classic RCM (Moubray) redesign is compulsory when safety is at stake.',
          ],
          why: [
            'A warning only helps if you have time to react. Measure often enough within the P-F interval and you see the signal before the failure arrives.',
            'A task that prevents nothing or costs too much is not a good task. Without a good task you choose by consequence: run to failure when it only costs money, redesign when it becomes dangerous.',
          ],
          simpler: [
            'A candle sputters before the flame goes out. If you look regularly, you see the sputtering in time to put a new candle ready. Look too rarely, and you only notice when it is dark.',
            'You do not replace a disposable lighter at a set moment; you use it until it is empty and then take a new lighter, because empty is not dangerous. If empty were dangerous, you would have to arrange things differently.',
          ],
          ask: ['r1'],
        },
        {
          id: 'interval',
          title: 'The test interval',
          teach: [
            'For the test interval, Moubray gives a formula for one protective device that fails at random: interval = 2 × MTBF (mean time between failures) × tolerated unavailability, the share of time the plant accepts it would not work. It is an approximation, disputed for systems with backups.',
            'The question that exposes a weak preventive maintenance (PM) plan: “Which failure mode does this task address?” Many plans are copies of the maker’s (OEM) manuals. Full RCM takes real workshop time, so most sites apply it only to critical assets.',
          ],
          why: [
            'The rarer the protective device fails and the more unavailability you accept, the longer you can wait between tests. The formula puts those two side by side.',
            'A task without a failure mode is a habit, not maintenance. Every task must stop something, and full RCM pays off mostly where the consequences are large.',
          ],
          simpler: [
            'A painting hangs on a hook. The more rarely the hook comes loose and the more risk you are willing to take, the less often you need to check that it still holds.',
            'In a diary full of fixed chores, you ask of each chore what it prevents. Chores that prevent nothing, you strike, so that time remains for the chores that do.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'case',
          title: 'The cooling-water system',
          example: {
            kind: 'worked',
            text: 'An RCM workshop on a cooling-water system at a chemical plant. Pump A runs; standby pump B starts automatically when pressure drops. The PM plan has a monthly visual inspection of pump B: “no leaks, no noise, looks fine”. In eight years nobody has tested whether pump B actually starts.\n\nThe facilitator stops the team marking standby pump B as covered. Its failure to start is a hidden failure: nobody notices in normal running, and you find out on the day pump A trips (shuts down on a fault). A visual check sees leaks, not whether the pressure switch, the controls and the motor start the pump.\n\nThe team writes a failure-finding task: drop the pressure and check that pump B starts and delivers flow. Pump B’s MTBF is about 15 years and the plant tolerates 1% unavailability; the formula gives about 0.3 years, so a test every three to four months. Then they ask the same question of every protective device in the system.',
            split: 'The facilitator',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “That’s a hidden failure. You find out the standby doesn’t start on the day you need it.”',
      recall: [
        {
          q: 'In a maintenance analysis you write down how a pump can fail, so that you can choose a task for it. Which line is useful for that?',
          options: [
            'Pump fails during the night shift',
            'Pump has a problem with its bearings again',
            'Pump maintenance is overdue by two months',
            'Bearing seizes from too little grease',
          ],
          answer: 'Bearing seizes from too little grease',
          why: 'This says what fails (the bearing), how (it seizes) and why (too little grease). So you know what to do: grease better. With “pump broken” or “trouble with the bearings” you do not know that yet.',
        },
        {
          q: 'The belt of a fan snaps about once a year. A new one is cheap and fitted in minutes. Meanwhile nothing is lost and nobody is at risk. A company offers fortnightly measurements that show wear in advance. What do you advise?',
          options: [
            'Take it: the wear shows weeks ahead, so the visits will catch it in time',
            'Turn it down: a year of visits costs more than one snapped belt',
            'Take it: preventing a failure costs less than repairing it once it happens',
            'Turn it down: the visits find the wear but do not prevent the failure',
          ],
          answer: 'Turn it down: a year of visits costs more than one snapped belt',
          hint: 'Picture a year with the visits and a year without them.',
          why: 'The measurements work: they find the wear in time. But you pay for 26 visits a year to get ahead of one cheap belt. Prevention pays only if the failure costs more than the task, or if someone is at risk.',
        },
        {
          q: 'A pressure relief valve opens when the pressure gets too high. That has never been needed so far. Which maintenance task fits such a valve?',
          options: [
            'Test at fixed times whether it still opens',
            'Leave it until it fails, and then replace it',
            'Have a technician look at it once a month',
            'Measure the vibration of the valve once a month',
          ],
          answer: 'Test at fixed times whether it still opens',
          why: 'If the valve is stuck, nobody notices until the pressure gets too high and it is too late. You cannot see it from outside either. Only a test at fixed times shows that it opens. RCM calls that a failure-finding test.',
        },
        {
          q: 'You test a standby pump at an interval of 2 × the MTBF × the unavailability you accept. The MTBF is 10 years. What happens to the interval if the plant accepts 4% instead of 2% unavailability?',
          options: [
            'The interval stays the same: the MTBF is unchanged',
            'The interval becomes half as long',
            'The interval becomes twice as long',
            'The interval becomes ten times as long',
          ],
          answer: 'The interval becomes twice as long',
          why: 'The interval follows from 2 × MTBF × unavailability, so it grows in proportion: twice the unavailability gives twice the interval.',
        },
        {
          q: 'When a part fails it only costs the repair, and no inspection or fixed replacement is worth its cost. What does RCM, the method for choosing maintenance, say?',
          options: [
            'Replace the asset at once with a dearer type',
            'Run it to failure and fix it when it breaks',
            'Inspect weekly anyway, to be safe',
            'Plan a yearly replacement of the part',
          ],
          answer: 'Run it to failure and fix it when it breaks',
          why: 'Maintenance must bring in more than it costs. Here it does not, and nobody is at risk, so waiting until it breaks is the cheapest choice. Do keep a part ready if you need it often. With a safety risk you may not choose this.',
        },
        {
          q: 'RCM is a method that decides with seven questions what maintenance a machine needs. Which of these questions belong to it? Select all that apply.',
          kind: 'all',
          options: [
            'Who bought the machine?',
            'How can the machine stop doing its work properly?',
            'What do you notice when that happens?',
            'Which task can predict or prevent that?',
          ],
          answers: ['How can the machine stop doing its work properly?', 'What do you notice when that happens?', 'Which task can predict or prevent that?'],
          why: 'The questions build on each other: what must the machine do, how can that go wrong, why, what do you notice, how bad is it, what can you do, and what if nothing can be done? Who bought it does not change the maintenance.',
        },
      ],
      practice: [
        {
          q: 'For four parts of a plant you choose the maintenance task that fits best. Which situation goes with which task?',
          kind: 'match',
          pairs: [
            ['Test now and then whether it still works', 'A standby pump that never has to run'],
            ['Follow the vibrations', 'Bearing damage visible weeks ahead'],
            ['Replace it at a fixed age', 'A part with a clear wear-out age'],
            ['Change the design', 'A danger that no task makes small enough'],
          ],
          why: 'You only notice a dead standby pump when you test it. Bearing damage announces itself, so you can follow it. With wear at a fixed age you get ahead of the failure. If no task helps against a danger, the design has to change.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. The asset team is writing a new maintenance plan for the medium-voltage (MV) switchgear, the switches and breakers that connect the cables, in 3,000 secondary substations: the small stations that feed a neighbourhood. They have copied the OEM manual intervals into it for every station.',
        ask: 'What do you ask?',
        model: 'For each task, which failure mode does it address, and what happens in the network if that mode occurs? Do our own failure and inspection records support the OEM intervals, or were they written for harsher conditions? Can we do a proper RCM on the station types with the worst consequences first, and keep the rest simple?',
        rubric: [
          'Asks which failure mode each task addresses',
          'Asks whether the intervals are backed by the operator’s own data',
          'Proposes focusing full RCM on the highest-consequence assets',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds what a hidden failure is and why a visual inspection does not cover it.',
      terms: [
        {
          term: 'Hidden failure',
          def: 'A failure nobody notices in normal operation, typically of a protective or standby device.',
        },
        {
          term: 'Failure-finding task',
          def: 'A scheduled test of a protective or standby device to find out whether it still works.',
        },
        {
          term: 'P-F interval',
          def: 'Time between the first detectable sign of failure (P) and the failure itself (F).',
        },
        {
          term: 'Tolerated unavailability',
          def: 'The share of time the plant accepts that a protective device would not work if called on.',
        },
        {
          term: 'Run to failure',
          def: 'Deliberately letting an asset fail and then repairing it, when no task is worth doing and failure costs only repair.',
        },
      ],
    },
    {
      id: 'eng.reliability.program',
      gist: 'A reliability program is a loop of data, analysis, adjustment and measurement; start with usable failure codes and quick wins, such as a bad-actor list.',
      title: 'Building a reliability programme',
      pre: [
        {
          q: 'A plant wants to start a reliability programme: a lasting effort to make machines fail less. What usually stalls it first?',
          options: [
            'Too little software that predicts failures beforehand',
            'Too few sensors fitted on the critical machines',
            'Poor failure data and breakdowns eating all the time',
            'A shortage of budget for new machines',
          ],
          answer: 'Poor failure data and breakdowns eating all the time',
          why: 'If you repair all day, you have no hour left to prevent failures. And without good records nobody knows which failure comes back most. Sensors and software do not solve that: someone needs time for those too. So start small, with the few worst machines.',
        },
      ],
      parts: [
        {
          id: 'cycle',
          title: 'The loop and the data',
          model: { id: 'eng.reliability.program.cycle', after: 0 },
          teach: [
            'A reliability programme is a loop: capture failure data, analyse the worst assets, change the maintenance strategy or the design, and measure the effect.\n\nThe data usually starts in the work orders in the CMMS, the maintenance software: asset, failure mode, cause, downtime. On most sites the codes say “broken” and “repaired”. Fix the failure coding first, and keep the code list short enough, a dozen or two, that technicians actually use it.',
          ],
          why: [
            'Without usable data you do not know which assets are worst, and without measuring you do not know whether a change worked. Only then does the loop close.',
          ],
          simpler: [
            'Someone learning a difficult piece of music records themselves, listens for where it stumbles, changes the fingering and records again to hear whether it sounds better. Such a loop only works if the recording really exists.',
          ],
          ask: ['r1'],
        },
        {
          id: 'roles',
          title: 'Roles and wrench time',
          teach: [
            'Roles matter. A reliability engineer analyses and changes strategy; a planner prepares jobs (parts, tools, permits) so technicians spend their time on the work; supervisors run the schedule; operators do basic care and report early signs.\n\nIf the reliability engineer is pulled into every breakdown, the programme dies. Wrench time, the share of a shift spent on actual hands-on work, is often only 25 to 35% in reactive plants: a rule of thumb from planning handbooks.',
          ],
          why: [
            'Whoever analyses needs time to do so, and whoever repairs should not have to hunt for parts. Keeping the roles apart protects the work the programme needs.',
          ],
          simpler: [
            'In a choir everyone sings, but if the conductor keeps stepping in whenever a singer misses the note, there is no time left to conduct. Roles only work when each person stays with their own task.',
          ],
          ask: ['r0'],
        },
        {
          id: 'wins',
          title: 'Bad actors and repeat failures',
          teach: [
            'Quick wins build support. First, a bad actor list: a bad actor is one of the few assets causing the most downtime or cost, so list the ten worst.\n\nSecond, every repeat failure: the same asset with the same failure mode, three times or more in a year. Each one is worth a root-cause analysis, a structured search for the real cause, such as asking “why” five times. Repeats are cheap to find in the data and tell you where the last fix failed.',
          ],
          why: ['A small share of the assets causes most of the loss, so the first gain is there. A repeat means the cause was not yet removed.'],
          simpler: [
            'A scaffolding hire firm receives complaints. If you tackle the types that draw the most complaints, most of them disappear quickly. And if the same complaint returns, the earlier fix was not the real one.',
          ],
          ask: ['r4'],
        },
        {
          id: 'lube',
          title: 'Lubrication and PM optimisation',
          teach: [
            'Third, lubrication. Wrong grease, too much or too little: SKF, the bearing maker, attributes roughly a third of premature bearing failures to poor lubrication.\n\nFourth, PM optimisation: delete preventive maintenance tasks that address no failure mode, and move the hours to tasks that do. Aim to show money within three months. Sceptics on the floor have seen programmes come and go; a solved bad actor convinces them more than a slide.',
          ],
          why: [
            'A bearing needs the right lubricant in the right amount, or it wears fast. Tasks that prevent nothing take time away from tasks that do.',
          ],
          simpler: [
            'A gate hinge that runs dry starts to squeak and wears quickly; too much grease collects grit. The right lubricant in the right amount prevents a lot of damage; too much does as much harm as too little.',
          ],
          ask: ['r3', 'r6'],
        },
        {
          id: 'measure',
          title: 'Leading and lagging',
          teach: [
            'Measure both kinds of result. A leading indicator shows the work is changing before results do: PM compliance (scheduled preventive tasks done on time), the share of planned work, backlog (work waiting) in weeks. A lagging indicator shows the outcome: MTBF (mean time between failures), downtime, cost.\n\nReactive sites often plan under half their work; strong sites plan most of it (a rough benchmark). The question that exposes a stalling programme: “Who has protected time for this every week, and what did the last three repeat failures teach us?”',
          ],
          why: ['Outcomes such as downtime move only months after a change. Measures of the work itself show earlier whether the programme is on course.'],
          simpler: [
            'Someone trying to lose weight sees more walks and healthier meals long before the scale goes down. Looking only at the scale, they conclude too early that it is not working.',
          ],
          ask: ['r2'],
        },
        {
          id: 'case',
          title: 'The packaging client',
          example: {
            kind: 'faded',
            text: 'A packaging client had 2,000 work orders last year; 70% were breakdowns. In 60% of the work orders the failure-code field says “other”.\n\nThe single reliability engineer spends most days on the floor helping with breakdowns. The plant manager has just seen a demo of an AI predictive maintenance platform, software that predicts failures from sensor data, and wants to buy it to “get ahead of failures”.',
            ask: 'What would you do next?',
            reveal: 'Slow the purchase down without killing the ambition. The platform needs good data and people with time to act on its alerts, and the site has neither yet. Start with the downtime log, which is usually better than the work-order codes: build a top-10 bad-actor list and run a proper root-cause analysis on the top three.\n\nCut the failure-code list to a dozen codes that technicians helped choose. Protect two or three days a week of the reliability engineer’s time and track the share of planned work. Once that runs, pilot condition monitoring on two or three class A assets, where a warning actually changes what people do.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “We’re too busy fixing things to stop them breaking. That’s exactly why we start with the bad-actor list.”',
      recall: [
        {
          q: 'A reactive plant finds that its technicians spend about 30% of a shift on hands-on work. The manager wants to hire two more technicians, saying the team has no hands to spare. What do you answer?',
          options: [
            'Hire them: with that little hands-on time the team is simply too small for the work',
            'Train the team to work faster, so that the hands-on share goes up',
            'Find out where the rest of the shift goes and fix that through planning first',
            'Track the hands-on time per technician, to find out who is slow',
          ],
          answer: 'Find out where the rest of the shift goes and fix that through planning first',
          hint: 'Ask what the figure says about the capacity of the team.',
          why: '25 to 35% hands-on work is normal in a plant that runs from failure to failure. The rest goes on waiting, walking and looking for parts and permits. With more people there is just a bigger team waiting. Planning removes that loss.',
        },
        {
          q: 'Technicians pick the first code in a failure-code list of ninety lines, so the data says little. What is the best first fix?',
          options: [
            'Wait until the data are better before analysing anything',
            'Cut the list to a dozen codes chosen with technicians',
            'Buy software that cleans up the bad data for you',
            'Retrain the technicians on the existing code list',
          ],
          answer: 'Cut the list to a dozen codes chosen with technicians',
          why: 'With ninety codes nobody with dirty hands looks up the right one. From a short list in their own words technicians do choose well, certainly if they helped make it. The old data gets no better, but after a few months you can trust the new.',
        },
        {
          q: 'A plant is working on fewer failures. It wants a figure that shows this very month whether it is on the right track, before the number of failures falls. Which figure fits?',
          hint: 'Which measure can you already see moving this month, before there are fewer failures?',
          options: [
            'The hours of downtime on the line last quarter',
            'The time between failures over this year',
            'The maintenance cost per year for the site',
            'The share of the work that was planned ahead',
          ],
          answer: 'The share of the work that was planned ahead',
          why: 'If you plan more work beforehand, you see it in this figure at once. Less downtime and lower costs follow only months later. That way you can adjust before it is too late. A figure that runs ahead of the result is called a leading indicator.',
        },
        {
          q: 'Every month a technician opens a gearbox to look inside. It is not compulsory, and you find no failure that he prevents with it. He says: “An extra check does no harm.” What do you do?',
          options: [
            'Leave the check in, because he knows this machine best',
            'Drop it, and spend the hours on another failure',
            'Have it done once a quarter, as a safe middle way',
            'Give it to the operators, so it costs no technician',
          ],
          answer: 'Drop it, and spend the hours on another failure',
          why: 'It can do harm: each time it is opened, dirt gets into the gearbox. And the hours bring nothing. Once a quarter or by an operator, it is still a task without a purpose. You keep a task if you can say which failure it prevents.',
        },
        {
          q: 'A plant looks for the deeper cause only with a repeat failure, because studying every failure takes too much time. For which pump does it do that?',
          hint: 'An analysis costs time. Think about what has to be the same, and how often it has to come back.',
          options: [
            'In pump A the same bearing seized three times in one year',
            'Pump B stood still once for a whole week, the longest stop of the year',
            'Pump C had a fault the technician could not fix alone',
            'Pump D had three faults: a bearing, a fuse and a leaking hose',
          ],
          answer: 'In pump A the same bearing seized three times in one year',
          why: 'If the same bearing keeps seizing, the repair did not remove the cause, and the next failure is coming too. Three times a year is a common limit. Pump D also had three, but something different each time. A long stop also deserves a look, but it is not yet a repeat.',
        },
        {
          q: 'A programme to make machines fail less runs as a loop. In what order do you start?',
          kind: 'order',
          items: ['Capture the failure data', 'Find the worst machines in that data and analyse them', 'Change the maintenance approach or the design of what you found', 'Measure whether that change does anything'],
          why: 'Without data you do not know which machine is worst, and without analysis you do not know what to change. You can only measure once the change has run for a while. That measurement is new data again, so the loop starts over.',
        },
        {
          q: 'A plant wants its machines to fail less often, and wants to see a difference within a few months. Which actions do you start with? Select all that apply.',
          kind: 'all',
          options: ['Listing the ten machines with the most problems', 'Adding extra preventive tasks to be safe', 'Taking away the cause of a failure that keeps coming back', 'Fixing the lubrication: the right grease in the right amount'],
          answers: ['Listing the ten machines with the most problems', 'Taking away the cause of a failure that keeps coming back', 'Fixing the lubrication: the right grease in the right amount'],
          why: 'A few machines and a few recurring failures often cause most of the downtime, so that is where you win fastest. Wrong greasing is a well-known cause of bearing damage and cheap to fix. Extra tasks cost hours you do not have.',
        },
      ],
      practice: [],
      situation: {
        scene: 'You’re at a steering committee at a manufacturing client. The maintenance manager reports 95% PM compliance, but breakdown hours have not dropped in a year. The sponsor asks you what is going on.',
        ask: 'What do you ask?',
        model: 'Do our PM tasks address the failure modes behind our biggest downtime? Can we put the top ten downtime causes next to the PM content and see where they match? I’d also like to look at what “done” means on a PM: measured values, or ticked boxes. And how many repeat failures did we have this year, and did any get a root-cause analysis?',
        rubric: [
          'Questions whether PM compliance measures the right tasks',
          'Proposes comparing top downtime causes with PM content',
          'Asks about PM quality or repeat failures',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why a reliability programme starts with a bad-actor list, not a software platform.',
      terms: [
        {
          term: 'Bad actor',
          def: 'One of the few assets that cause the most downtime or maintenance cost.',
        },
        {
          term: 'Wrench time',
          def: 'Share of a technician’s shift spent on actual hands-on work.',
        },
        {
          term: 'PM compliance',
          def: 'Share of scheduled preventive maintenance tasks completed on time.',
        },
        {
          term: 'Repeat failure',
          def: 'The same failure mode on the same asset happening again, a signal that the root cause was not fixed.',
        },
        {
          term: 'Leading indicator',
          def: 'A measure that moves before the results do and shows the work is changing, such as the share of planned work.',
        },
        {
          term: 'Lagging indicator',
          def: 'A measure of the outcome, such as downtime, MTBF or maintenance cost; it moves only after the work has changed.',
        },
      ],
    },
    {
      id: 'eng.reliability.assetmgmt',
      gist: 'Asset management gets value from assets over their whole life; line of sight links objectives to work orders, and ISO 55001 asks for decision criteria.',
      title: 'Asset management and ISO 55001',
      pre: [
        {
          q: 'A company gets a certificate for ISO 55001, the standard for managing machines and installations. What does that certificate show?',
          hint: 'Such a certificate does not test a single machine. What does a management system standard look at?',
          options: [
            'That the machines and installations are in good condition',
            'That it decides about its machines by a fixed system',
            'That its maintenance follows the makers’ manuals',
            'That its machines are listed in maintenance software',
          ],
          answer: 'That it decides about its machines by a fixed system',
          why: 'The standard tests how the company chooses: are there objectives, plans and rules for decisions, and does it learn from them? So a machine can be worn while the certificate is right, if that is a deliberate choice.',
        },
      ],
      parts: [
        {
          id: 'basics',
          title: 'What asset management is',
          teach: [
            'Asset management is what an organisation does to get value from its assets over their whole life: planning, buying, running, maintaining and disposing, balancing cost, risk and performance. It is wider than maintenance.\n\nISO 55000 gives the vocabulary, overview and principles; ISO 55001 the requirements for the management system that a company can be certified to; ISO 55002 the guidance. ISO 55000 and 55001 were revised in 2024; the first editions date from 2014.',
          ],
          why: [
            'An asset costs and delivers across its whole life, not only in maintenance. Whoever sees the whole life can weigh cost, risk and performance against each other.',
          ],
          simpler: [
            'A tree in a city park needs more than pruning. It is planted, cared for and some day felled. Good management looks at that whole life, not only at this year’s pruning round.',
          ],
          ask: ['r4'],
        },
        {
          id: 'sight',
          title: 'Line of sight',
          teach: [
            'The core idea is line of sight: an unbroken chain from the company’s objectives, such as supply security, output or emissions, to asset management objectives, to plans per asset class, down to the work orders.\n\nThe document that makes the translation is the SAMP, the strategic asset management plan; below it sit asset management plans per class, such as pumps or medium-voltage cables. If a task cannot be traced to an objective, or an objective has no plan, the line is broken.',
          ],
          why: [
            'Every task must be traceable to an objective of the organisation. Where that chain breaks, work gets done without a reason or a goal is chased without a plan.',
          ],
          simpler: [
            'On a walking route, every junction has a signpost pointing to the next signpost until you reach the destination. If a signpost is missing, you lose your way. Every work order should likewise point to a goal.',
          ],
          ask: ['r0', 'r6'],
        },
        {
          id: 'criteria',
          title: 'Criteria for decisions',
          model: { id: 'eng.reliability.assetmgmt.criteria', after: 0 },
          teach: [
            'ISO 55001 asks for criteria for decisions about risk, life-cycle cost and performance. Those criteria are built with tools such as criticality, FMECA, RCM, Weibull, spares and life-cycle cost.\n\nA neighbouring standard, IEC 60300-1, covers dependability management: reliability, maintainability (how easily it is repaired) and supportability (spares, tools, people) together, managed from design onwards. Its point: designing reliability in is cheaper than maintaining it in later.',
          ],
          why: [
            'Decisions become comparable when they use the same yardsticks. Reliability early in the design costs less than repairing later, because the design fixes the costs.',
          ],
          simpler: [
            'A balance scale with fixed weights lets you compare parcels fairly. In the same way, fixed yardsticks for risk, cost and performance make decisions comparable, and you do better to fix them before the parcel is chosen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'grid',
          title: 'Grid operators',
          teach: [
            'Grid operators are the textbook case: many assets, long lives, a regulator watching. Dutch operators work to NTA 8120, the Dutch asset-management standard for electricity and gas grids, and several, such as Stedin and Enexis, also hold ISO 55001 certificates.\n\nFewer manufacturers are certified, but the logic is the same: capex decisions (big investments) and maintenance strategy belong in one system, judged by the same criteria.',
          ],
          why: [
            'Many assets with long lives and a regulator force a fixed system. A factory follows the same logic: investment and maintenance are decided together.',
          ],
          simpler: [
            'A water authority looks after dykes over long distances that stand for generations, under the eye of others. A fixed system then pays off, a system in which every decision about maintenance or raising follows the same line.',
          ],
          ask: ['r5'],
        },
        {
          id: 'traps',
          title: 'Pitfalls',
          teach: [
            'Pitfalls: certification as the goal, with binders of procedures while decisions still go to whoever shouts loudest; an asset register too incomplete to support any decision; finance, operations and maintenance each optimising their own budget.\n\nThe sharp question: “Show me one recent replacement decision: which objective, which risk and which life-cycle comparison drove it?”',
          ],
          why: [
            'A system only counts when it changes decisions. Paper and a separate budget per department leave the organisation as a whole with nothing.',
          ],
          simpler: [
            'Someone who gets a driving licence by learning only the theory by heart holds a paper but cannot yet parallel park. A certificate without different decisions is the same: the proof exists, the skill does not.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'case',
          title: 'The packaging group',
          example: {
            kind: 'faded',
            text: 'A packaging group with four plants wants an ISO 55001 certificate within 12 months, “to show the bank”. Each plant manager decides on capex alone; maintenance budgets have been cut 10% a year for three years, and breakdowns are rising.\n\nIn two plants about 30% of the assets are missing from the asset register. There is no common criticality method; each plant ranks differently.',
            ask: 'What do you advise the group board?',
            reveal: 'A certificate in 12 months is possible on paper, but it would not change a single decision. Start with the substance: group objectives turned into a SAMP; one criticality method for all plants; complete asset registers for the critical assets first; one decision rule for replacements, based on risk in euros and life-cycle cost.\n\nPilot it in one plant, then roll out. Also test the budget cuts: what is the cost of unreliability now, compared with three years ago? Certification comes last, as a check that the system works.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “We passed the audit. The binders are beautiful. Nobody has opened them since.”',
      recall: [
        {
          q: 'The management of a grid operator wants fewer outages. The team for pumps and the team for cables each have their own plan, but nobody can say how much each plan contributes to that goal. Which document is missing?',
          hint: 'What stands between the goal of management and the work of the teams now?',
          options: [
            'A register that tracks condition and outages per asset',
            'A calculation that adds up life cycle cost per replacement',
            'A standard that prescribes maintenance per kind of asset',
            'A plan that turns the goal into choices per kind of asset',
          ],
          answer: 'A plan that turns the goal into choices per kind of asset',
          why: '“Fewer outages” does not tell a team what to do. The SAMP, the strategic asset management plan, turns it into choices: how much outage is acceptable, and what does that ask of pumps or cables? A register and a cost calculation help with those choices, but do not make the link with the goal.',
        },
        {
          q: 'A machine is dependable if you can count on it working when you need it. Which three things belong to that, according to the standard IEC 60300?',
          options: [
            'Low cost, good quality and a short delivery time',
            'Few failures, easy repair and support close at hand',
            'A safe machine, many running hours and low cost',
            'Many running hours, a high speed and few rejects',
          ],
          answer: 'Few failures, easy repair and support close at hand',
          why: 'It comes down to three questions: how often does it break, how easily do you get it going again, and are the people, parts and tools there? The standard calls that reliability, maintainability and supportability.',
        },
        {
          q: 'For a third of the work orders nobody can say which company goal they contribute to. Technicians are sure that some of them are needed, but no longer know why. What do you do?',
          options: [
            'Stop the work orders without a known goal, and see what goes wrong',
            'Check per kind of work whether it has a goal, and if not, drop it',
            'Introduce a procedure in which new work orders get a goal',
            'Sample more work orders, so that the share is certain to be right',
          ],
          answer: 'Check per kind of work whether it has a goal, and if not, drop it',
          why: 'Some of the work is needed, and some costs hours for nothing. You see that difference when you look per kind. Stopping at once is dangerous: such an order may be testing a safety device. A procedure for new orders is useful, but leaves the old work as it is.',
        },
        {
          q: 'Finance, operations and maintenance each keep their own budget as low as possible. What does that mean for the company as a whole?',
          options: [
            'It loses, because costs shift to another department',
            'It wins, because better watched budgets give better decisions',
            'It wins, because three low budgets give low costs together',
            'It notices nothing, as long as the three keep to their budget',
          ],
          answer: 'It loses, because costs shift to another department',
          why: 'If maintenance saves on greasing, operations pays later with downtime. On paper maintenance meets its budget, but the company loses. So for a decision, look at the cost of all departments together.',
        },
        {
          q: 'A plant wants a certificate for the way it manages its machines. Which standard does it need for that?',
          options: ['ISO 55000, with the terms and the principles', 'ISO 55001, with the requirements for managing', 'ISO 55002, with guidance on putting it into practice', 'NTA 8120, for operators of power and gas grids'],
          answer: 'ISO 55001, with the requirements for managing',
          why: 'You get a certificate when you meet requirements, and those are in ISO 55001. ISO 55000 explains the terms and ISO 55002 helps with putting it into practice. NTA 8120 does set requirements, but it was made for grid operators.',
        },
        {
          q: 'Asset management is choosing with fixed rules when to maintain or replace installations. Operators of power and gas grids are its best-known example. Why them in particular?',
          options: [
            'Their installations break down more often than those of a plant',
            'Their installations are alike, so one plan is enough',
            'Their installations last long, and a regulator is watching',
            'Their installations are public, so the law chooses for them',
          ],
          answer: 'Their installations last long, and a regulator is watching',
          why: 'A cable stays in the ground for decades, so a choice made now has a long effect. And the regulator asks why a grid operator replaces this and not something else. Without fixed rules it cannot explain that. The law does not choose for it. Plants can use the same approach.',
        },
        {
          q: 'Every job on an asset should trace back to an objective (line of sight). Put that chain from top to bottom.',
          kind: 'order',
          items: ['Company objectives', 'Asset management objectives', 'Plans per asset class', 'Work orders'],
          why: 'Each layer takes its direction from the layer above. Without a company objective you do not know what the machines must deliver, and without a plan a work order is a loose job. That way a technician can explain why the work is needed.',
        },
      ],
      practice: [
        {
          q: 'In asset management, running assets for their value, you meet these terms. What is each of them?',
          kind: 'match',
          pairs: [
            ['SAMP', 'Translates company objectives into asset management objectives and plans'],
            ['ISO 55001', 'The standard with the requirements for an asset management system'],
            ['Line of sight', 'The chain from company objectives down to work orders'],
            ['NTA 8120', 'Dutch standard for asset management of energy grids'],
          ],
          why: 'ISO 55001 asks you to link maintenance to your objectives. The SAMP describes how, and the line of sight is the result: for each work order you can say which objective it serves. NTA 8120 does this for Dutch grid operators.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. The board wants an ISO 55001 audit next year. The asset team proposes rewriting all 140 procedures first.',
        ask: 'What do you suggest?',
        model: 'Before we rewrite procedures, can we take one asset class, say medium-voltage cables, and show the line of sight end to end: which company objective, which risk criteria, which plan, which work orders, and one recent decision with its reasoning? Where that chain breaks is where the real work is. The auditor will want to see decisions following criteria, not more paper.',
        rubric: [
          'Proposes tracing one asset class end to end',
          'Focuses on decisions and criteria rather than documents',
          'Uses the gaps found to set priorities',
        ],
      },
      sayIt: 'Explain to a board member in 60 seconds what ISO 55001 asks for and why a certificate alone proves little.',
      terms: [
        {
          term: 'Asset management',
          def: 'What an organisation does to get value from its assets over their whole life, balancing cost, risk and performance.',
        },
        {
          term: 'ISO 55001',
          def: 'The standard with the requirements for an asset management system; companies can be certified to it (revised 2024).',
        },
        {
          term: 'Line of sight',
          def: 'The unbroken chain from company objectives to asset plans and down to individual work orders.',
        },
        {
          term: 'SAMP',
          def: 'Strategic asset management plan: turns company objectives into asset management objectives and plans.',
        },
        {
          term: 'Dependability',
          def: 'Reliability, maintainability and supportability together, as IEC 60300 treats them.',
        },
        {
          term: 'NTA 8120',
          def: 'The Dutch asset-management standard for electricity and gas grids.',
        },
      ],
    },
    // Topic: Reliability data and decisions
    {
      id: 'eng.reliability.mtbf',
      gist: 'MTBF is not a lifetime but the inverse of the failure rate; at a constant failure rate only about a third of units reach it.',
      title: 'Reliability in numbers: chance, failure rate and MTBF',
      pre: [
        {
          q: 'A grid operator has 2,000 distribution transformers and about 10 fail each year. That gives an MTBF of 200 years per transformer. Does a transformer last 200 years?',
          options: [
            'Yes, that is the average life of one transformer',
            'Yes, as long as the units are properly maintained',
            'No: it means that half of them have failed by 100 years',
            'No: it shows how often failures occur now, not a life',
          ],
          answer: 'No: it shows how often failures occur now, not a life',
          why: 'The MTBF comes from the random failures in today’s fleet. Wear-out at 40 to 60 years is not in those numbers at all.',
        },
      ],
      parts: [
        {
          id: 'reliab',
          title: 'Reliability as a number',
          teach: [
            'Reliability as a number is the chance that an asset still works after a given time under stated conditions, written R(t). R(1 year) = 0.95 means 95 out of 100 units are expected to run a year without failing.\n\nFor one machine you read MTBF and MTTR (mean time to repair) from the stop list. Here the question is what those numbers mean for a whole fleet, and what they do not mean.',
          ],
          why: [
            'A chance per unit can be turned into a number of units in a fleet. That makes a number about time into an expectation for the whole fleet.',
          ],
          simpler: [
            'Of a box of batteries kept in a drawer, most still work after a year. That share is the chance that a battery still works after a year, and with it you can predict how many in a big box are still good.',
          ],
          ask: ['r4'],
        },
        {
          id: 'rate',
          title: 'Failure rate and MTBF',
          teach: [
            'From fleet data you get a failure rate: failures divided by the time all units ran together. 2,000 transformers for one year are 2,000 unit-years; 10 failures give 0.005 per unit-year, 0.5% a year.\n\nMTBF (mean time between failures) is one divided by that rate: 200 years. For parts that are thrown away rather than repaired, such as a bearing or a fuse, engineers say MTTF, mean time to failure.',
          ],
          why: [
            'A fleet runs far more hours than one unit, so you add up the hours of all units. One divided by the failure rate gives the average time between failures.',
          ],
          simpler: [
            'In a city, add up all the hours that all traffic lights were burning and divide the number of breakdowns by it. That tells you how often per hour a light fails, and turning that number round gives the average time between failures.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'notlife',
          title: 'MTBF is not a life',
          teach: [
            'MTBF is not a life. The 200 years describes the random failures of today’s fleet, mostly young and middle-aged; wear-out at 40 to 60 years is not in it.\n\nThe same goes for a data sheet: a hard disk with “1.2 million hours MTBF” will not run for 137 years. It means that, within its rated life, roughly 0.7% of disks fail per year of running.',
          ],
          why: [
            'The MTBF comes from how often the fleet fails now and says nothing about when a single unit wears out. Wear-out comes later and is not in it yet.',
          ],
          simpler: [
            'That in a large forest a branch breaks off somewhere about every week says nothing about how long a branch stays on. It says how often it happens in the whole forest.',
          ],
          ask: ['r5'],
        },
        {
          id: 'const',
          title: 'Constant failure rate',
          model: { id: 'eng.reliability.mtbf.const', after: 0 },
          teach: [
            'If failures are random, you have a constant failure rate (Weibull beta around 1), and R(t) = e^(−t ÷ MTBF). At t = MTBF, R is about 37%: only about a third of units survive to the MTBF.\n\nFor short times R is about 1 − t ÷ MTBF. A pump with an MTBF of 5 years has about an 82% chance of a year without failure. With a constant rate, failure rates of parts in series simply add up.',
          ],
          why: ['With random failure every moment is equally risky, so units also fail early. That is why only a minority reach the MTBF.'],
          simpler: [
            'If you throw a die until a given number comes up, the average number of throws is a fair expectation. Yet many players are still not done at that point.',
          ],
          ask: ['r1'],
        },
        {
          id: 'traps',
          title: 'Pitfalls',
          teach: [
            'Pitfalls: an MTBF from three failures, which is barely more than a guess; mixing calendar hours and running hours; and averaging MTBFs instead of adding failure rates.\n\nThe sharp question for any MTBF: “In which hours, from how many failures, and over which ages?” A supplier’s figure from a handbook prediction can be far from what your site sees.',
          ],
          why: [
            'A figure is only as good as the hours and failures behind it. With few failures or the wrong hours, the average says little about the fleet.',
          ],
          simpler: [
            'A ride in an amusement park is open only in the season. Count breakdowns per calendar hour instead of per running hour and the ride looks more reliable than it is. And a ride with little history says little.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'case',
          title: 'The conveyor drives',
          example: {
            kind: 'worked',
            text: 'A distribution centre has 120 identical conveyor drives, each running 6,000 hours a year. In two years there were 18 drive failures.\n\nThat is 1,440,000 unit-hours and so a failure rate of about 0.0000125 per hour. MTBF is 80,000 running hours, about 13 years of running.\n\nExpected failures per year across the fleet: 9. Chance that one drive runs a year without failing, if failures are random: about 93%.\n\nSo the stores plan for about nine drive failures a year, not “MTBF 13 years, so nothing will fail”.',
          },
          ask: ['r2'],
        },
      ],
      said: 'What engineers say: “MTBF two hundred years? Sure, for the fleet. Tell me how many will fail next winter.”',
      recall: [
        {
          q: 'A site has 500 identical valves and counts the failures in one year. How do you get the failure rate?',
          options: [
            'Divide the failures by the age of the oldest valve',
            'Divide the number of valves by the number of repairs',
            'Divide the failures by the unit-years the valves ran',
            'Divide the unit-years by the cost of the failures',
          ],
          answer: 'Divide the failures by the unit-years the valves ran',
          why: 'Five hundred valves running for a year give 500 running years together. If 5 fail, the rate is 5 in 500: 1% a year. The age of the oldest says nothing about what the other 499 did. Repairs and cost are different questions.',
        },
        {
          q: 'A type of motor fails at random, with a mean time between failures (MTBF) of 10 years. So each year about 1 in 10 of the motors still running fails. Which statement fits best?',
          options: [
            'Most get through the first year; over a third last 10 years',
            'Hardly any motor gets through the first year without failing',
            'Half of the motors last 10 years, as that is the average time',
            'A motor runs for about 10 years and then fails for good',
          ],
          answer: 'Most get through the first year; over a third last 10 years',
          why: 'After one year about 90% are still running. After that some 10% of what is left goes each year, and after 10 years just over a third remain. So an average of 10 years is no promise that a motor lasts that long.',
        },
        {
          q: 'A hundred lamps fail at random. Per month about 10% fail of the lamps still burning then. So the mean time to failure (MTBF) is about 10 months. About how many are still burning after those 10 months?',
          options: ['About 63', 'About 90', 'About 37', 'About 50'],
          answer: 'About 37',
          why: 'After one month there are 90, after two 81, after three 73. That way you end up with just over a third after ten months. The exact value for random failures is 37%. So with an MTBF do not count on half: 63% have failed by then.',
        },
        {
          q: 'A machine stops as soon as one of its two parts fails. For both you know how many failures a year they give on average. How many failures a year do you expect for the machine?',
          options: [
            'The average of the two numbers',
            'The two numbers multiplied together',
            'The lower of the two numbers',
            'The two numbers added together',
          ],
          answer: 'The two numbers added together',
          why: 'Each failure of the one and of the other part stops the machine, so they all count. If one gives 0.2 and the other 0.3 failures a year, the machine stops 0.5 times a year. Such an arrangement is called in series.',
        },
        {
          q: 'The reliability of a type of unit after 1 year, written R(1 year), is 0.95. What does that mean for a big fleet of those units?',
          options: [
            'After a year about 5% of the fleet is expected to have failed',
            'A unit lasts about 0.95 years on average, then wears out',
            'After a year about 95% of the fleet is expected to have failed',
            'After a year 5% of the failure causes have been solved',
          ],
          answer: 'After a year about 5% of the fleet is expected to have failed',
          why: 'The R stands for reliability: the chance that one unit gets through the year without a failure. So with a thousand units, about 950 are still running after a year. This number does not say how long a unit lasts on average.',
        },
        {
          q: 'A maker quotes an MTBF (mean time between failures) of 100 years for a type of cable. Your company has 100 of those cables. What can you expect?',
          options: [
            'That a cable lasts about 100 years',
            'That half have failed after 100 years',
            'That you must replace them after 100 years',
            'That about one cable fails per year',
          ],
          answer: 'That about one cable fails per year',
          why: 'The MTBF comes from the failures of a large group of cables: one failure per 100 cable-years. With 100 cables you run up 100 cable-years every year. How old one cable gets, the figure does not say, because wear is not in it.',
        },
      ],
      practice: [
        {
          q: 'A plant has hundreds of identical valves and counts how many fail each year. From that you want the MTBF: the mean time between two failures of one valve. Put the steps in order.',
          kind: 'order',
          items: ['Add up the running years of all the valves', 'Divide the number of failures by that total of years', 'Divide 1 by that result, the chance of failure per year'],
          why: 'Five hundred valves that each run for a year give 500 unit-years. If 5 fail, the rate is 5 divided by 500: 1% a year. One divided by 1% gives an MTBF of 100 years. Each step needs the number from the step before.',
        },
        {
          q: 'The MTBF is the mean time between failures: the running time divided by the number of failures. What makes such a figure misleading? Select all that apply.',
          kind: 'all',
          options: [
            'Working with a long series of failures',
            'Working with just three failures',
            'Counting calendar hours one time and running hours the next',
            'Averaging the MTBFs of the machines for a whole line',
          ],
          answers: ['Working with just three failures', 'Counting calendar hours one time and running hours the next', 'Averaging the MTBFs of the machines for a whole line'],
          why: 'With three failures chance decides the result. Calendar hours also count the time a machine is switched off. And two machines in a row of 10 years each give a failure every 5 years together, while the average goes on saying 10.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturer buying 40 new servo drives. The supplier quotes an MTBF of 50,000 hours. The buyer says: “So they last almost six years running around the clock. We don’t need spares.”',
        ask: 'What do you say and ask?',
        model: 'MTBF isn’t a life. With 40 drives running 8,760 hours a year, 40 × 8,760 ÷ 50,000 gives about seven failures a year if that figure holds. Is it from field data or a handbook prediction, and at what cabinet temperature? Let’s keep a few spares for the bottleneck machines and track our own failure rate in the first year.',
        rubric: [
          'Explains that MTBF is not a lifetime',
          'Works out the expected failures per year for the fleet',
          'Asks where the figure comes from and under which conditions',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds why an MTBF of 50,000 hours does not mean a part lasts 50,000 hours.',
      terms: [
        {
          term: 'Reliability',
          def: 'The chance that an asset still works after a given time under stated conditions, written R(t).',
        },
        {
          term: 'Unit-years',
          def: 'The total time all units in a fleet ran together, such as 2,000 units for one year.',
        },
        {
          term: 'MTBF',
          def: 'Mean time between failures: running time divided by number of failures.',
        },
        {
          term: 'MTTF',
          def: 'Mean time to failure: the MTBF of parts that are thrown away rather than repaired.',
        },
        {
          term: 'Constant failure rate',
          def: 'A failure rate that does not change with age, as with random failures; then R(t) = e^(−t ÷ MTBF).',
        },
      ],
    },
    {
      id: 'eng.reliability.availability',
      gist: 'Operational availability also counts waiting, often the largest part of downtime; and report how often and how long, not only the percentage.',
      title: 'Availability and where downtime goes',
      pre: [
        {
          q: 'A pump fails about every 2,000 running hours. The repair itself takes 4 hours, but waiting for the technician and the parts adds 20 hours per failure. Which change raises its availability most?',
          options: [
            'Keeping the parts on site and a technician on call',
            'A faster repair method that saves one hour',
            'A new pump with a 10% longer time between failures',
            'An extra inspection round past the pump',
          ],
          answer: 'Keeping the parts on site and a technician on call',
          why: 'Twenty of the 24 hours lost per failure are waiting. Cutting the wait to a few hours saves far more than an hour off the repair or 10% more time between failures.',
        },
      ],
      parts: [
        {
          id: 'split',
          title: 'Two kinds of availability',
          teach: [
            'Availability is MTBF ÷ (MTBF + MTTR): the share of time the asset can run.\n\nTextbooks split it in two. Inherent availability counts only the active repair time, the hands-on work of fixing it: what the design and the repair skills allow. Operational availability counts the whole stop, from failure to running again, which is what an MTTR from a stop list gives you.',
          ],
          why: ['Counting only the hands-on work shows what the design allows. Counting the whole stop shows what the plant really experiences.'],
          simpler: [
            'A visit to the dentist is short in itself. But your absence from work also counts the waiting, the forms and finding a free chair. Only the treatment is inherent; the whole absence is operational.',
          ],
          ask: ['r0'],
        },
        {
          id: 'wait',
          title: 'Where the time goes',
          teach: [
            'The difference is the waiting: noticing the failure, finding a technician, getting a permit and the logistic delay of waiting for parts. Example: with an MTBF of 2,000 hours and 4 hours of active repair, inherent availability is 99.80%.\n\nAdd 20 hours of waiting and the whole stop is 24 hours: operational availability falls to 98.81%. At 8,000 running hours a year that is 4 failures: 96 hours lost instead of 16.',
          ],
          why: [
            'Waiting counts as heavily as repairing, because the machine is down in both cases. With a lot of waiting per failure, the lost time adds up fast.',
          ],
          simpler: [
            'Filling in a passport application takes little time, but waiting for an appointment, the photo and the delivery takes days. The waiting is most of the time until you hold the document.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'lever',
          title: 'Spares and response time',
          model: { id: 'eng.reliability.availability.lever', after: 0 },
          teach: [
            'In many plants waiting is the biggest share of downtime, not the repair. That makes spares and response time reliability levers, just like MTBF: a part on the shelf next to the line, a kit ready for the job, a technician on call for the bottleneck.\n\nHow much of such a part to hold is its own trade-off between cost and risk.',
          ],
          why: [
            'Downtime per failure depends on the repair and on the waiting. Whoever cuts the waiting wins as much time as whoever makes the failure rarer.',
          ],
          simpler: [
            'Someone with a spare key in a key box by the gate stands outside far shorter than someone who has to call a locksmith. Close and ready beats faster fixing.',
          ],
          ask: ['r4'],
        },
        {
          id: 'cost',
          title: 'What downtime costs',
          teach: [
            'Downtime cost per year = failures per year × hours down per failure × cost per hour. The cost per hour is lost margin only where output is really lost, on a bottleneck or a sold-out line; elsewhere it is mostly overtime to catch up.\n\nWith 4 failures of 24 hours at €1,200 an hour, that is €115,200 a year. If the waiting is cut so that the stop falls to 8 hours, it is €38,400: a saving of €76,800 a year.',
          ],
          why: ['Downtime only costs real money when the output cannot be made up. Where it can, the cost lies in the catching up.'],
          simpler: [
            'A hairdresser who is closed for an hour only misses the customers who do not come back. A customer who comes the next day is simply helped later and costs a little extra effort at most.',
          ],
          ask: ['r1'],
        },
        {
          id: 'report',
          title: 'Percentage and pattern',
          teach: [
            'Availability alone can mislead. 99% sounds high, but for an asset that runs all year it is 87.6 hours down. The same 99% from one long stop or fifty short ones hurts differently: short, frequent stops upset quality and start-ups.',
            'Grid operators split outage minutes the same way: in 2024 a Dutch customer was without power for about 24 minutes because of unplanned interruptions, from about 0.34 interruptions of about 70 minutes each (Netbeheer Nederland). Always report how often and how long, not only the percentage.',
          ],
          why: [
            'A percentage hides how the downtime is spread. Many short stops and few long ones give the same figure but a different problem.',
            'Outage time is frequency times duration. Those are different levers, so you report them separately.',
          ],
          simpler: [
            'A train that is on time on most journeys can still be out for a whole day. A traveller notices the difference between being a little late every time and having nothing for a day.',
            'A weather station reports not only the year’s rainfall but also how many showers there were and how long they lasted. A heavy downpour is a different problem from many light showers.',
          ],
          ask: ['r5'],
        },
        {
          id: 'case',
          title: 'The bottleneck filler',
          example: {
            kind: 'worked',
            text: 'A bottleneck filler runs 6,000 hours a year and fails 6 times: MTBF 1,000 hours. Each repair takes 1.5 hours of hands-on work, but the parts come from a central store 2 km away and the technician is often on another line: on average 3.5 hours of waiting. Lost margin: €2,000 per hour.\n\nInherent availability is 99.85%, operational 99.50%. Downtime is 6 stops of 5 hours: 30 hours, or €60,000 a year.\n\nThe team puts a €5,000 kit of critical spares at the line and gives the filler first call on the technician. Waiting falls to 1 hour: 6 stops of 2.5 hours, 15 hours, €30,000 a year. Saving €30,000 a year for a €5,000 kit.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “The repair took an hour. The other four were the walk to the store and the search for the key.”',
      recall: [
        {
          q: 'You want to know what share of the time a machine can really run, counting the waiting after a failure too (operational availability). Which two pieces of data do you need?',
          hint: 'Draw a week as a timeline with blocks of running and blocks of standstill. What changes the look of that line?',
          options: [
            'The time between failures, and how long the repair work takes',
            'The cost per failure, and how often there is a failure',
            'The running hours per week, and the number of good products',
            'The time between failures, and how long each stop lasts',
          ],
          answer: 'The time between failures, and how long each stop lasts',
          why: 'If a machine keeps running for 90 hours and then stands still for 10, it can run 90% of the time. If you count only the repair work, you forget the waiting for a technician or a part, and it looks better than it is. So you improve it with fewer failures and with shorter stops.',
        },
        {
          q: 'A press is not a bottleneck: the line behind it has spare capacity. How do you count the cost per hour of the press’s downtime?',
          options: [
            'As overtime to catch up, not as lost margin',
            'At the full margin per hour, as on a bottleneck',
            'At zero, because downtime of that press costs nothing',
            'At the technician’s hourly rate for the repair',
          ],
          answer: 'As overtime to catch up, not as lost margin',
          why: 'The line behind it can make up the lost hour later, so no sales are lost. You do pay extra hours to catch up. With a bottleneck that is different: what you miss there you cannot make up anywhere, and then the full margin counts.',
        },
        {
          q: 'A machine stood still for 24 hours: 4 hours of repair work, and 20 hours of waiting for a part. The director says: “This design is no good, we will buy another one.” What do you suggest?',
          options: [
            'Agree, because a day of standstill comes from the design',
            'First train the technicians, so that they repair faster',
            'First put the part in stock, as that saves the most time',
            'First plan more maintenance, as then the stop does not count',
          ],
          answer: 'First put the part in stock, as that saves the most time',
          why: '20 of the 24 hours are down to the organisation, not to the machine. Faster repair work can save 4 hours at most. Two figures show this: inherent availability counts only the repair work, operational availability the waiting too. A big gap between them you solve with stock and planning.',
        },
        {
          q: 'Two assets both reach 99% availability over the year. One stopped once for a long time, the other many times for a short time. What is true?',
          options: [
            'The asset with many short stops is the more reliable one',
            'The percentages differ, as the stops are not the same',
            'Both lost the same time, yet the problems differ',
            'The asset with one long stop is the less available one',
          ],
          answer: 'Both lost the same time, yet the problems differ',
          why: 'The same percentage means the same hours lost. One long stop and many short ones are different problems: short stops upset quality and start-ups.',
        },
        {
          q: 'You want a machine to be available more. Why do spare parts and a quick response help just as much as a higher MTBF, the time between failures?',
          options: [
            'They raise the asset’s own MTBF',
            'They shorten the downtime per failure',
            'They shorten the active repair time of the hands-on work',
            'They lower the number of failures per year',
          ],
          answer: 'They shorten the downtime per failure',
          why: 'Lost time is failures times downtime per failure. Cutting the waiting shrinks the second factor, just as a higher MTBF shrinks the first.',
        },
        {
          q: 'Last month a machine was available 95% of the time. Your boss wants to know what went wrong. What do you report besides that percentage? Select all that apply.',
          kind: 'all',
          options: ['What the machine cost when it was bought', 'How often the machine stopped', 'How long a stop lasted', 'How many customers were served'],
          answers: ['How often the machine stopped', 'How long a stop lasted'],
          why: '5% downtime can be one failure of a day and a half, or an hour of trouble every day. Those need very different approaches: keeping a spare part ready, or finding out why it keeps faltering. Price and number of customers say nothing about that.',
        },
      ],
      practice: [
        {
          q: 'A machine stands still after a failure. You want to know how much of that time was real repair and how much was waiting. What does each term measure?',
          kind: 'match',
          pairs: [
            ['Inherent availability', 'The share of time the machine can run, leaving out the waiting'],
            ['Operational availability', 'The share of time the machine can run, with all the waiting included'],
            ['Active repair time', 'The time a technician is really working on the failure'],
            ['Logistic delay', 'The time the job stands still until the parts are there'],
          ],
          why: 'If the two availabilities are almost equal, you wait little and have to improve the machine itself. If the operational one is much lower, the loss is in waiting: for a technician, a part or a permit.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. Outage minutes per customer in one region rose by a third last year. The asset team proposes speeding up cable replacement.',
        ask: 'What do you ask before agreeing?',
        model: 'Did the minutes rise because there were more outages, or because each one lasted longer? If it’s duration, where did the time go: travel to the site, finding the fault, switching customers back on? Remote-controlled switches or more crews on standby might cut minutes faster and cheaper than replacing cable. If it’s more outages, which assets and which mechanisms caused them?',
        rubric: [
          'Splits outage minutes into how often and how long',
          'Asks where the time in each outage goes',
          'Compares faster restoration with replacing assets',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why waiting time, not repair time, often decides availability.',
      terms: [
        {
          term: 'Availability',
          def: 'MTBF / (MTBF + MTTR): the share of time the asset can run. The availability in OEE also counts changeovers, so it is usually lower.',
        },
        {
          term: 'Active repair time',
          def: 'The hands-on time spent fixing a failure, without any waiting.',
        },
        {
          term: 'Inherent availability',
          def: 'Availability counting only active repair time: what the design and repair skills allow.',
        },
        {
          term: 'Operational availability',
          def: 'Availability counting the whole stop, including waiting for people, permits and parts.',
        },
        {
          term: 'Logistic delay',
          def: 'Time lost waiting for spare parts or tools to arrive at the job.',
        },
      ],
    },
    {
      id: 'eng.reliability.spares',
      gist: 'Stock a spare when the expected cost of not having it exceeds the cost of holding it; lead time is the big lever.',
      title: 'Spare parts: stock versus risk',
      pre: [
        {
          q: 'An €80,000 spare gearbox has sat on the shelf for six years without being used. Finance calls it waste. Is it?',
          options: [
            'Yes: six years without use proves the plant does not need it',
            'Yes, unless the OEM’s manual says it must be kept in stock',
            'It depends on the downtime it prevents versus its holding cost',
            'No: critical spares are not waste, whatever they cost to hold',
          ],
          answer: 'It depends on the downtime it prevents versus its holding cost',
          why: 'A spare like this is insurance. Judge it on the downtime it saves while you wait for a new one (the lead time), compared with the yearly cost of keeping it (the holding cost), not on how often it is used.',
        },
      ],
      parts: [
        {
          id: 'groups',
          title: 'Three kinds of spares',
          teach: [
            'Spares fall into three groups. Consumables, such as filters and belts, are used regularly and run on a reorder point: when stock drops to that level, you order again. Repairables, such as motors and pumps, go out to a workshop for overhaul and come back.\n\nAn insurance spare, also called a critical spare, is rarely used, expensive and slow to get, and it protects a critical asset. Judge it on the risk it covers, not on how often it moves.',
          ],
          why: [
            'Each group has its own logic: use drives the ordering, repairables go back and forth, and an insurance spare is judged on risk. So you pick the right rule per part.',
          ],
          simpler: [
            'In a first-aid box you use plasters often and refill them when the box is nearly empty. A defibrillator hangs for years unused but must not be missing. Plasters you manage by use, the defibrillator by risk.',
          ],
          ask: ['r4'],
        },
        {
          id: 'basis',
          title: 'The basic test',
          teach: [
            'The basic test: stock the part if the expected cost of not having it is higher than the cost of holding it.\n\nHolding cost is the yearly cost of keeping it: capital tied up, space, insurance, ageing and obsolescence (the part becoming useless). For spares it is often put at 15 to 25% of the part value per year, a rule of thumb. Expected shortage cost is the chance of failure per year times the downtime cost during the lead time.',
          ],
          why: ['A part on the shelf costs money every year, and not having it costs money with some chance. The test sets those two against each other.'],
          simpler: [
            'A spare pair of glasses in a drawer costs next to nothing, but saves days without sight if the pair breaks. You keep it when being unable to see costs more than the space in the drawer.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'lead',
          title: 'Lead time as a lever',
          teach: [
            'Lead time, from ordering a part until it is on site, is the big lever. A new gearbox may take 16 weeks; a repair shop may rebuild one in two weeks; a sister site may lend one in two days.\n\nShorter lead time lowers the downtime and can make the shelf spare unnecessary. Sharing or lending spares, such as a mobile unit that can serve several regions, cuts the lead time for this reason; in recent years lead times for new transformers have stretched in many countries.',
          ],
          why: ['The shelf spare covers the wait until a new part arrives. If that wait gets shorter, there is less to cover.'],
          simpler: [
            'If you need flowers for tomorrow, you need not keep any when the florist delivers the same day. The shorter the lead time, the less you have to hold yourself.',
          ],
          ask: ['r2'],
        },
        {
          id: 'shelf',
          title: 'Working on the day',
          teach: [
            'A spare on the shelf must work on the day. Motor and gearbox shafts in storage need turning now and then to protect the bearings; rubber seals age; electronics can need firmware or batteries.\n\nThe question that exposes a weak spares policy: “When did we last check that this spare fits and works, and does the CMMS show where it is?” The CMMS is the maintenance software that holds assets, work orders and stock.',
          ],
          why: ['A part that lies for years changes: bearings, rubber and batteries age. Only by testing it do you know it still works on the day.'],
          simpler: [
            'A drill that has lain in the shed for years has a flat battery and stiff seals. Anyone who does not test it now and then finds out only when it is needed.',
          ],
          ask: ['r3'],
        },
        {
          id: 'dead',
          title: 'Dead stock',
          teach: [
            'Common waste sits elsewhere: dead stock. Spares for machines scrapped years ago, the same part stocked under three part numbers, and min/max levels a technician set once and nobody reviewed. Min/max means: reorder when stock hits the minimum, up to the maximum.\n\nA spares review cuts this dead stock first, before touching the insurance spares. Finance and maintenance may argue about the gearbox; nobody argues for parts of a machine that left in 2015.',
          ],
          why: [
            'Dead stock costs money and protects nothing, so cutting it is uncontroversial. It frees space and capital before you make the hard choices.',
          ],
          simpler: [
            'In an attic stand things for appliances long gone, and many things are duplicated. Clearing out starts there, not with the costly emergency supplies.',
          ],
          ask: ['r5', 'c0'],
        },
        {
          id: 'case',
          title: 'The spare gearbox',
          example: {
            kind: 'faded',
            text: 'A plastics plant keeps an €80,000 spare gearbox for its main extruder (the machine that melts and pushes plastic through a die). The extruder runs 24/7 and loses €1,500 of margin per hour when it stops. A new gearbox takes 14 weeks to deliver.\n\nBased on the plant’s history, the gearbox fails about once in 20 years. Holding cost is 20% per year. The finance controller wants to sell the spare to free up working capital, the cash tied up in stock.',
            ask: 'What would you do next?',
            reveal: 'Do the numbers first. Holding cost is 20% of €80,000: €16,000 per year. Without the spare, a failure means 14 weeks of downtime, over 2,300 hours, at €1,500 an hour about €3.5 million.\n\nAt a 5% yearly chance (once in 20 years), the expected shortage cost is about €176,000 per year, eleven times the holding cost. Keep it.\n\nThen test the alternatives that could change the answer: can a repair shop rebuild the gearbox in two weeks, can a sister site share one spare, can the OEM guarantee a shorter lead time? And check that the spare is still in good condition.',
          },
          ask: ['r6'],
        },
      ],
      said: 'What engineers say: “That gearbox is insurance. You don’t judge insurance by how often you claim.”',
      recall: [
        {
          q: 'You are not sure whether to stock an expensive spare part. First you estimate what it costs per year not to have it. How do you work that out?',
          options: [
            'The price of the part times the chance of a failure per year',
            'The cost of keeping it divided by the lead time of the part',
            'The chance of a failure per year times the damage while you wait',
            'The damage per hour of downtime times the 8,760 hours of a year',
          ],
          answer: 'The chance of a failure per year times the damage while you wait',
          why: 'Without a spare a failure stops you until the new part arrives. If the chance of such a failure is 5% a year and the wait costs €400,000, that is €20,000 a year. Compare that with what keeping it costs per year.',
        },
        {
          q: 'A factory wants to keep a gearbox of 80,000 euros on the shelf as a spare. Finance counts 3,000 euros of interest a year and nothing else. Which estimate of the yearly cost is the most complete?',
          options: ['About 4,000 euros: interest and a place on the shelf', 'About 7,000 euros: interest, space and insurance', 'About 40,000 euros: after two years it is worth nothing', 'About 16,000 euros: the value it loses counts as well'],
          answer: 'About 16,000 euros: the value it loses counts as well',
          why: 'A part on the shelf costs interest, space and insurance. It also ages, and may no longer fit when the machine is replaced. Together people often count 15 to 25% of the value a year, a rule of thumb: here 12,000 to 20,000 euros. Put that next to the downtime the gearbox prevents.',
        },
        {
          q: 'A plant keeps an €80,000 spare gearbox, because a new one takes nine months to arrive. Which change lets it do without that spare?',
          options: [
            'Ordering a new gearbox as soon as one is used',
            'Finding a company that delivers one within a few days',
            'Keeping the spare in a store closer to the machine',
            'Having the spare checked and greased once a year',
          ],
          answer: 'Finding a company that delivers one within a few days',
          why: 'The spare is only there to bridge the wait. If someone else can deliver fast, such as a repair shop or a group of plants that share one spare (a pool), there is little downtime left to prevent.',
        },
        {
          q: 'A spare motor has been in the store for four years. What belongs in its care in storage?',
          options: [
            'Turning the shaft now and then to protect the bearings',
            'Nothing: sealed motors do not age while they are stored',
            'Keeping the motor outdoors so it can breathe',
            'Replacing the bearings once a year, even without use',
          ],
          answer: 'Turning the shaft now and then to protect the bearings',
          why: 'Standing still, especially with vibration nearby, can damage bearings; turning spreads the grease and moves the load to a fresh spot. A cheese on a shelf gets turned now and then too.',
        },
        {
          q: 'A factory sends worn motors to a workshop and then puts them back on the shelf. Which group of spares do they belong to?',
          options: ['Consumables: you order new ones as soon as few are left', 'Repairables: one lies ready while the other is away', 'Insurance spares: you rarely need them, but then at once', 'Dead stock: the machine they belong to is gone'],
          answer: 'Repairables: one lies ready while the other is away',
          why: 'You have a worn motor overhauled, often cheaper than buying a new one. So it goes round: from the machine to the workshop and back on the shelf. A consumable, such as a filter, you throw away and order again. An insurance spare is mainly there for a rare, expensive breakdown.',
        },
        {
          q: 'A store often holds dead stock: parts that cost money and space and are no use to anyone any more. Which of these belong to it? Select all that apply.',
          kind: 'all',
          options: [
            'An expensive part kept ready for a critical machine',
            'Spares for a machine scrapped years ago',
            'Duplicate parts, because they were ordered under three numbers',
            'A filter that you reorder when five are left',
          ],
          answers: ['Spares for a machine scrapped years ago', 'Duplicate parts, because they were ordered under three numbers'],
          why: 'You no longer need parts for a scrapped machine. And if the same part is listed under three numbers, you keep buying it while two still lie there. A critical part that stays unused is different: that is insurance against long downtime.',
        },
        {
          q: 'A plant uses about two filters a week. An order arrives after three weeks. When do you order new filters?',
          options: ['When five filters are left on the shelf', 'When two filters are left on the shelf', 'When seven filters are left on the shelf', 'On the first of the month, however many there are'],
          answer: 'When seven filters are left on the shelf',
          why: 'During the delivery time you still use six filters. Add a small margin, so seven. That stock is called the reorder point. If you order at five, you run out in the third week. At two, the shelf is empty after just one week.',
        },
      ],
      practice: [
        {
          q: 'You are deciding which spare parts to keep in stock. What is each of these terms?',
          kind: 'match',
          pairs: [
            ['Insurance spare', 'Rarely used, expensive, protects a critical asset'],
            ['Holding cost', 'What keeping it costs per year: capital, space, ageing'],
            ['Lead time', 'From ordering until the part is on site'],
            ['Min/max', 'Reorder at the minimum, up to the maximum'],
          ],
          why: 'With an insurance spare you weigh two things: what it costs per year to keep, and how much downtime it saves. The longer the lead time, the more it saves. For ordinary parts that are needed often, min/max is enough.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator’s warehouse review. Finance wants to cut stock value by 30% and has listed all items with no movement in three years. The list includes two spare 630 kVA distribution transformers (a common size for a neighbourhood station; kVA is the rating of how much power it can carry).',
        ask: 'What do you ask?',
        model: 'Which items on this list are insurance spares for assets where a failure leaves customers without power? For those, what is the lead time for a new one and is there a pool or mobile unit in another region? Let’s cut the dead stock first: parts for equipment we no longer have and duplicates under different numbers. Then judge the transformers on risk, not on movement.',
        rubric: [
          'Separates insurance spares from dead stock',
          'Asks about lead time and pooling alternatives',
          'Proposes cutting obsolete and duplicate stock first',
        ],
      },
      sayIt: 'Explain to a finance controller in 60 seconds why an €80,000 part that has never been used can be the best money on the shelf.',
      terms: [
        {
          term: 'Insurance spare',
          def: 'A rarely used, expensive spare held to cover the risk of long downtime on a critical asset.',
        },
        {
          term: 'Holding cost',
          def: 'What a part in stock costs per year: tied-up money, space, insurance and obsolescence.',
        },
        {
          term: 'Lead time',
          def: 'The time from placing an order to having the parts; longer lead times need more stock.',
        },
        {
          term: 'Reorder point',
          def: 'The stock level at which you order again, set so new parts arrive before the shelf is empty.',
        },
        {
          term: 'Min/max',
          def: 'Stock levels that trigger a reorder at the minimum, up to the maximum.',
        },
        {
          term: 'Dead stock',
          def: 'Parts that will never be used: for scrapped machines, duplicates under other numbers, or far too many.',
        },
      ],
    },
    {
      id: 'eng.reliability.lcc',
      gist: 'Life-cycle cost adds up everything an asset costs, discounted to today; when repairing or replacing, only future costs count, not sunk cost.',
      title: 'Life-cycle cost and repair or replace',
      pre: [
        {
          q: 'Over the life of an industrial pump that runs most of the year, which cost is usually the largest?',
          options: ['The purchase price', 'Energy', 'Repairs', 'Installation'],
          answer: 'Energy',
          why: 'For pumps, fans and compressors that run a lot, energy usually dwarfs the purchase price (a rule of thumb from pump industry guides; check per case).',
        },
      ],
      parts: [
        {
          id: 'total',
          title: 'All costs over the life',
          teach: [
            'Life-cycle cost (LCC) adds up everything an asset costs over its life: purchase, installation, energy, operation, maintenance, downtime and disposal. The purchase price is only the visible part.\n\nFor pumps, fans and compressors running most of the year, energy is often the biggest cost and the purchase price can be 10% or less. That is a rule of thumb, backed by pump-industry guides such as the Europump and Hydraulic Institute guide on pump life-cycle costs (2001).',
          ],
          why: ['The purchase price is a one-off, but energy and maintenance run on every year. Over a long life that second part often weighs more.'],
          simpler: [
            'A cheap coffee machine costs little to buy, but the beans, the descaling and a broken jug come on top. After years, the purchase is only a small part of the total.',
          ],
          ask: ['r4'],
        },
        {
          id: 'discount',
          title: 'Bringing costs back to today',
          teach: [
            'Compare options over the same time horizon, and bring future costs back to today with a discount rate: the yearly return the company expects on its money. At 8% a year, €1 spent ten years from now has a present value of about €0.46.\n\nWithout discounting, future costs weigh too heavily: options that are cheap now but costly later look worse than they are, and high-investment options look better.',
          ],
          why: [
            'Money you hold now can earn a return. So a later cost is worth less today, and you compare options fairly only when you bring them back to the same day.',
          ],
          simpler: [
            'If someone promises you money you will only get after a long time, you would rather take a slightly smaller amount now: you put it on a savings account and it grows. That is why a later cost is worth less today.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'annual',
          title: 'Annual cost and the rate',
          teach: [
            'Equivalent annual cost turns each option’s total into one yearly figure, like a mortgage payment. That helps when lives differ: a pump that lasts 10 years against one that lasts 15.\n\nWhich rate to use is a classic argument. Finance often uses the company’s cost of capital (what it pays for its money), commonly around 6 to 10%; regulated grid operators work with a rate set by the regulator. A higher rate favours cheap-now options. Ask which rate was used and how the answer moves at two points higher.',
          ],
          why: [
            'An option with a long life costs more in total but also lasts longer. Spreading the total over the years lets you compare what it costs per year.',
          ],
          simpler: [
            'If you compare a short-lived and a long-lived vacuum cleaner, you divide the total of each by the years it lasts. Only then do you see what each costs per year.',
          ],
          ask: ['r6', 'c0'],
        },
        {
          id: 'replace',
          title: 'Repair or replace',
          model: { id: 'eng.reliability.lcc.replace', after: 1 },
          teach: [
            'Repair or replace is not “repair cost versus new price”. Compare the future costs of keeping the old asset (repairs, rising failures, downtime, energy) with the future costs of the new one, including its price.\n\nWhat was spent on the old asset in the past is a sunk cost and does not count. Some firms use “replace when the repair costs over 50 to 60% of new”; that is a crude rule of thumb, not an analysis.',
            'When is an asset due for replacement, even if it still works? The longer you keep it, the less the purchase costs per year, but the more you spend per year on maintenance, failures and energy. The number of years at which those two together are lowest is called the economic life.',
          ],
          why: [
            'What is already spent does not come back, whichever you choose. Only what the options cost differently from now on can steer the decision.',
            'You pay the purchase once, so you spread it over more and more years. Wear does the opposite and makes every next year more expensive. Somewhere in between lies the cheapest point.',
          ],
          simpler: [
            'Someone who has already put a lot of money into repairing an old washing machine looks only at what keeping it and buying a new machine cost from now on. The past does not come back, whichever you choose.',
            'An old bicycle still rides, but every year something is added: a tyre, a chain, new brakes. One day it costs more per year than another bicycle would. It is not broken then, but it is due for replacement.',
          ],
          ask: ['r1'],
        },
        {
          id: 'downtime',
          title: 'The cost of downtime',
          teach: [
            'Downtime cost often decides the case and is the most disputed number. Lost margin only counts if the lost output cannot be made up, typically on a bottleneck. Elsewhere the real cost may be overtime.\n\nThe question that exposes a weak case: “Where does this cost per hour come from, and do we actually lose the sale?” Then check how much the answer moves if the energy price or the failure rate changes.',
          ],
          why: ['An hourly figure for downtime is an assumption about lost sales. Test it, because a small change in it can turn the whole decision.'],
          simpler: [
            'If an auction starts an hour late, everything is still sold, only later: the cost is in overtime. If the auction is cancelled with no catch-up day, the turnover is gone.',
          ],
          ask: ['r2'],
        },
        {
          id: 'case',
          title: 'The old compressor',
          example: {
            kind: 'faded',
            text: 'A 20-year-old 90 kW fixed-speed air compressor needs an airend overhaul (the airend is the pair of screws that compresses the air): quote €18,000. It uses about 500,000 kWh a year at €0.20 per kWh. A new variable-speed (VSD) compressor, whose motor slows down when less air is needed, costs €65,000; the vendor claims 25% energy savings.\n\nMaintenance on the old unit is €8,000 a year and rising; on the new one about €3,000. The maintenance manager wants to repair: “€18k is a lot less than €65k.”',
            ask: 'What would you do next?',
            reveal: 'Compare the future costs, not the two prices. Energy costs about €100,000 a year, so 25% saves €25,000 a year. Maintenance saving: about €5,000 a year. The extra investment is €47,000, so a simple payback time of about 1.6 years.\n\nThat looks strong, but test the claim. VSD savings depend on how much the air demand varies; on a near-constant full load they are small. Log the actual demand for two weeks before deciding.\n\nAlso check leaks first: leaks often waste 20 to 30% of compressed air (a rule of thumb from the US Department of Energy’s compressed-air guidance), and fixing them shrinks the load for either option.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Don’t tell me the repair is cheaper. Tell me what the next ten years cost both ways.”',
      recall: [
        {
          q: 'In ten years you have to replace a large part. You work that amount back to today, at 8% a year. How much does the cost count today, compared with the amount itself?',
          options: [
            'Less than half of the amount',
            'Just as much as the amount itself',
            'More than the amount, because prices rise',
            'About 80% of the amount',
          ],
          answer: 'Less than half of the amount',
          why: 'Money you do not spend yet can earn something for ten years. At 8% a year, €0.46 today grows to about €1. That is why a cost far away weighs much less than one now.',
        },
        {
          q: 'A machine had an overhaul of €120,000 last year. Now it needs another repair of €30,000. You choose between repairing and replacing, and the old machine will no longer fetch anything. How does that €120,000 count?',
          options: [
            'In full, because replacing means the overhaul was for nothing',
            'Spread over the years that the machine can still last',
            'It does not, because you have lost that money either way',
            'In part, because the overhaul has been used for just a year',
          ],
          answer: 'It does not, because you have lost that money either way',
          why: 'Compare what repairing and replacing cost from now on. The €120,000 is equally gone in both cases. Such money is called sunk cost. It feels like a reason to carry on, just because it was so much. If the overhaul let you sell the machine for a good price, that income would count.',
        },
        {
          q: 'You must choose: repair a machine or buy a new one. The calculation says every hour of downtime costs €3,000 in lost sales. The line can make more than customers order now. Which question do you ask first?',
          options: [
            'How long does the new machine last?',
            'How many hours a year is the old machine down?',
            'Is the figure of €3,000 still right next year?',
            'Do we really lose sales when it stops?',
          ],
          answer: 'Do we really lose sales when it stops?',
          why: 'Such a line can make up the lost hour later. Then you lose no sales and may just pay overtime. Even with the right number of downtime hours the sum is then wrong. So first check the figure that decides the result.',
        },
        {
          q: 'You get the costs over the life of two pumps. Pump A counts purchase and maintenance over five years; pump B purchase, maintenance and power over ten years. Pump B looks much more expensive. What do you do?',
          hint: 'For each pump, list what has been counted.',
          options: [
            'Recalculate both over the same years and with the same items',
            'Divide both by their years, so that you compare them per year',
            'Convert both to today\'s value with the same interest rate',
            'Compare both on what the maintenance budget pays',
          ],
          answer: 'Recalculate both over the same years and with the same items',
          why: 'Pump A lacks years and also the power, and for a pump that runs a lot power is often the biggest item. Dividing by the years helps when the items are the same, but then the power is still missing. The same interest rate is needed too, but it does not add costs that are not there.',
        },
        {
          q: 'You compare two machines on life-cycle cost: everything a machine costs you from purchase to scrapping. Which of these count? Select all that apply.',
          kind: 'all',
          options: ['The profit on what the machine makes', 'The energy over all its running years', 'Downtime from failures', 'Disposal at the end of its life'],
          answers: ['The energy over all its running years', 'Downtime from failures', 'Disposal at the end of its life'],
          why: 'A cheap machine that needs a lot of power or often stands still is often the dearest after ten years. So you add up everything it costs. The profit on your products is not a cost, and is usually the same for both machines.',
        },
        {
          q: 'A company buys a new machine as soon as a repair costs more than half the price of a new one. What kind of rule is that?',
          options: [
            'A requirement of the regulator for old machines',
            'A crude rule of thumb, as the later years do not count',
            'An accurate calculation of the costs over the years',
            'A rule that looks at what you spent on it before',
          ],
          answer: 'A crude rule of thumb, as the later years do not count',
          why: 'The rule looks at today’s prices. A new machine may need far less power and maintenance, or the old one may last another ten years after the repair. Use the rule as a start and work out big choices properly.',
        },
        {
          q: 'Repairing costs €10,000 and gives a machine another five years. A new one costs €15,000 and lasts ten years. You convert both to an amount per year, and not to one total. Why?',
          hint: 'What can differ between two options, apart from the price?',
          options: [
            'Then it counts that later money is worth less now',
            'Then you see in which year the new one pays back',
            'Then you can compare two different lifetimes',
            'Then you see what the maintenance budget pays a year',
          ],
          answer: 'Then you can compare two different lifetimes',
          why: 'As a total, repairing looks cheaper, but after five years you have to pay again. Per year (the equivalent annual cost) repairing costs about €2,000 and new about €1,500. That later money is worth less can also be worked into a total: you do not need the yearly amount for that.',
        },
      ],
      practice: [
        {
          q: 'You compare two machines on cost over their whole life. What is each of these terms?',
          kind: 'match',
          pairs: [
            ['Life-cycle cost', 'All the costs of an asset over its life'],
            ['Discount rate', 'The percentage used to bring future money back to today'],
            ['Present value', 'What a future cost is worth today'],
            ['Equivalent annual cost', 'Life-cycle cost turned into a yearly figure'],
          ],
          why: 'An expense in ten years weighs less today, because meanwhile the money can earn something. The discount rate says how much less. Only when everything is converted to today and then to a yearly amount can you compare the two machines fairly.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. The team debates whether to refurbish 40-year-old oil-insulated MV ring main units (compact medium-voltage switchgear in a neighbourhood station) or replace them with new switchgear. The refurbishment quote is a third of the replacement price, and the team leans towards it.',
        ask: 'What do you ask?',
        model: 'What do the next 20 years cost both ways: inspections, maintenance, failure risk and outage hours for customers? Will the OEM still supply parts for the old type? Older designs often lack an internal-arc classification, a test showing the casing protects someone standing in front during an internal short-circuit flash; what does that mean for crew safety? And how many planned outage hours does each option need?',
        rubric: [
          'Asks for the full future costs of both options over the same horizon',
          'Raises spare-part support and safety of the old design',
          'Includes outage or downtime consequences, not just the quotes',
        ],
      },
      sayIt: 'Explain to a maintenance manager in 60 seconds why “the repair is cheaper than new” is the wrong comparison.',
      terms: [
        {
          term: 'Life-cycle cost',
          def: 'All costs of an asset over its life: purchase, energy, operation, maintenance, downtime and disposal. Short: LCC.',
        },
        {
          term: 'Discount rate',
          def: 'The yearly rate used to bring future cash back to today; usually the company’s required rate of return.',
        },
        {
          term: 'Present value',
          def: 'What a future cost is worth today after discounting at a chosen rate.',
        },
        {
          term: 'Equivalent annual cost',
          def: 'An option’s life-cycle cost spread into one yearly figure, so options with different lives compare.',
        },
        {
          term: 'Sunk cost',
          def: 'Money already spent that no decision can bring back; it does not count in future decisions.',
        },
      ],
    },
  ],
};
