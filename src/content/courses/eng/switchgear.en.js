// eng.switchgear (EN): Switchgear and protection, 4 topics × 4 levels: switching devices; MV installations and stations; protection and short circuits; switching safely.
export default {
  lessons: [
    {
      id: 'eng.switchgear.devices',
      gist: 'A circuit breaker can interrupt a short circuit, a load-break switch cannot, and a disconnector may only be operated without current.',
      film: 'eng.switchgear.devices',
      title: 'Breakers, switches, disconnectors and fuses',
      pre: [
        {
          q: 'A digger hits a power cable. Suddenly thousands of amps flow: a short circuit. One device can stop that current safely and simply switch on again after the repair, without a new part. Which device is that?',
          options: ['A disconnector: it makes an open gap between two cables', 'A load-break switch: it switches a cable with normal use', 'A circuit breaker: it is built for heavy currents', 'A fuse: it melts when the current gets too large'],
          answer: 'A circuit breaker: it is built for heavy currents',
          why: 'A fuse stops the short circuit too, but it has melted by then: you have to fit a new one. A disconnector and a load-break switch cannot stop such a large current. The circuit breaker can do it again and again.',
        },
      ],
      parts: [
        {
          id: 'breaker',
          title: 'The circuit breaker',
          teach: [
            'Switchgear is the equipment that switches, protects and isolates parts of the grid. For every device, ask two things: what can it make (switch on), and what can it break (switch off)?\n\nA circuit breaker can switch normal load and also interrupt a short-circuit current; MV breakers are typically rated for 16 to 25 kA. A protection relay watches the current and tells the breaker to open on a fault. Modern MV breakers put out the arc, the spark that bridges the opening contacts, in a vacuum bottle.',
          ],
          why: [
            'In a short circuit an enormous current flows, and opening contacts draw an arc. So the breaker has an arc-quenching tube and a powerful drive. The relay is only the brain: it measures and gives the order.',
          ],
          simpler: [
            'Think of a freight train. The driver sees an obstacle and orders the brakes on, but the brakes must be strong enough for such a heavy train. The relay is the driver who watches and decides. The breaker is the brake that does the heavy work.',
          ],
          film: true,
          ask: ['r5'],
        },
        {
          id: 'faultlevel',
          title: 'The fault level',
          teach: [
            'The fault level is the short-circuit power or current available at a point in the grid: how hard a fault hits there. In a 10 kV grid near a substation it is typically a few hundred MVA, roughly 15 to 20 kA. Every breaker must be rated above the fault level where it sits.\n\nBreakers sit in substations at the start of every medium-voltage (MV) feeder, an outgoing cable that feeds a ring of stations, and in switching stations and large customer stations.',
          ],
          why: [
            'A fault is fed by every source that meets at that point: transformers, generators, motors. The more sources, and the shorter the cable between them, the harder the blow. That is why the fault level differs from place to place.',
          ],
          simpler: [
            'Think of a crowd at an emergency exit. The more people stream towards it from all sides, and the wider the corridors, the harder the pressure at the door. In a fault every source and every short cable pushes in the same way, and the breaker must withstand that.',
          ],
          ask: ['r0'],
        },
        {
          id: 'loadbreak',
          title: 'Load-break switch and fuse',
          teach: [
            'A load-break switch can switch normal load current on and off, and close onto a fault, but it cannot interrupt a short circuit. It is the standard device for the ring cables in secondary substations, the small stations that feed the streets: operators use it to switch sections of the ring in and out.\n\nA fuse interrupts a fault by melting, once; then it must be replaced. The transformer in a secondary substation is often protected by MV fuses combined with a load-break switch.',
          ],
          why: [
            'A load-break switch can quench the arc of a normal current, but a short-circuit arc is far larger. A fuse stops a fault by letting its melting element burn through, and that element is gone afterwards.',
          ],
          simpler: [
            'Think of a shear pin on a ship’s propeller. If the propeller jams, the pin breaks and the engine stays whole, but a new pin must go in afterwards. The fuse is such a pin. The load-break switch is the ordinary switch for daily use, not made for such a blow.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'disconnector',
          title: 'Disconnector and earthing switch',
          teach: [
            'A disconnector may only be operated without current. Its job is to create a safe, reliable gap, so people can work behind it.\n\nAn earthing switch connects a dead section to earth, so that unexpected voltage flows to earth and not through a person. In modern units these functions are often in one switch, with interlocks: it can only go to earth once it is open.\n\nThe interlock does not know whether the cable is dead: voltage can still come from the far end. So always test first.',
          ],
          why: [
            'A disconnector has no arc-quenching system: opened under current, its arc does not go out. An earthing switch gives stray voltage a safe path to ground. An interlock sees only its own switch, not the cable voltage.',
          ],
          simpler: [
            'Think of a drawbridge. You only raise it when no traffic is crossing, and then it stands clearly open. A disconnector works like that: it makes a safe separation when no current flows. The lock only watches the barrier on your side. Is someone coming from the far side? You check that yourself.',
          ],
          ask: ['r1'],
        },
        {
          id: 'capability',
          title: 'Knowing what each device can do',
          teach: [
            'Operating a disconnector under load, or closing a switch onto a fault it cannot handle, can cause an arc flash: a blast of heat, light and pressure that can badly burn the operator (more in Safety on the floor and in the substation). Knowing what each device can do is basic safety, not trivia.\n\nExperts argue about interlocks versus training: interlocks stop most errors, but older installations lack some of them. A sharp question: “What can this switch break, and what stops someone using it wrong?”',
          ],
          why: [
            'In an arc flash the electrical energy is released in a fraction of a second as heat, light and a pressure wave. The more current a device cannot handle, the bigger that blast.',
          ],
          simpler: [
            'Think of a crane with a plate showing its maximum load. Hang more on it than the plate says and the cable snaps and the load falls. Switching devices work like that: knowing what a device can handle is safety, not trivia, because a wrong choice ends in a blast.',
          ],
          example: {
            kind: 'worked',
            text: 'A 10 kV feeder in a substation is protected by a breaker rated 20 kA. The ring passes secondary substation 12, which has two load-break switches for the ring cables and a fuse-switch for its 400 kVA transformer. A digger hits the ring cable: the relay at the substation sees 8 kA and opens the breaker in about 0.3 s.\n\nThe load-break switches in station 12 could not have done that. Once the feeder is dead, a technician opens the load-break switches around the damaged section to isolate it, and the breaker is switched back on.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What engineers say: “You can’t pull that under load, it’s a disconnector. Open the load-break switch first.”',
      recall: [
        {
          q: 'A grid operator buys a circuit breaker: it must stop the current in a short circuit. Close to a large substation a short circuit can be much heavier than far away. Which figure decides how strong the breaker must be, at the least?',
          options: ['The current on a normal day, plus a bit extra', 'The voltage of the high-voltage line to the substation', 'The current that can flow at that spot in a short circuit', 'The time the breaker needs to open'],
          answer: 'The current that can flow at that spot in a short circuit',
          why: 'The breaker has to stop the heaviest short circuit that can occur there. That is called the fault level of that spot. The current on a normal day is much smaller: choose by that and the breaker can fail in a short circuit.',
        },
        {
          q: 'In a switchgear panel sits a disconnector: a switch you must not open while current is flowing. What is it there for, then?',
          hint: 'This switch cannot put out an arc. So what must already have happened before you open it?',
          options: ['To keep a part safely apart where someone is going to work', 'To break the current quickly when there is a short circuit', 'To switch homes off when too much current is flowing', 'To melt when a cable threatens to get too hot'],
          answer: 'To keep a part safely apart where someone is going to work',
          why: 'Another switch stops the current first. Then the disconnector opens and makes a reliable gap. Open it while current flows and an arc forms, a spark that keeps burning, which it cannot put out. That is deadly. After that, always test that there is really no voltage.',
        },
        {
          q: 'In a secondary substation (transformer kiosk) a fuse has stopped a short circuit. The cause has been found and fixed. What has to happen to the fuse before the power can go back on?',
          hint: 'Think about what physically happens inside it when too much current flows.',
          options: ['Nothing: it switches itself back on after a few seconds', 'An employee switches it back on remotely', 'A technician flips the lever of the fuse back up', 'A technician takes it out and fits a new one'],
          answer: 'A technician takes it out and fits a new one',
          why: 'Inside the fuse is a thin metal strip that melts when there is too much current. That stops the short circuit, but the strip is then gone. So there is nothing in it that can switch back on.',
        },
        {
          q: 'A technician wants to switch off a stretch of power cable between two secondary substations (transformer kiosks) for maintenance. Current is flowing to the homes as normal, there is no fault. Which switch is usually in the kiosk for that?',
          options: ['A circuit breaker, which can also stop a short circuit', 'A load-break switch, which can switch normal current', 'A fuse, which melts when there is too much current', 'A disconnector, which may open once the current is off'],
          answer: 'A load-break switch, which can switch normal current',
          why: 'The technician switches while normal current is flowing. A load-break switch can do that and a disconnector cannot. A circuit breaker could too, but it is not needed here: the breaker at the start of the cable, in the large substation, stops short circuits.',
        },
        {
          q: 'In a grid operator’s station there are four devices that can interrupt current or take a cable off the grid. Which device can do what?',
          kind: 'match',
          pairs: [
            ['Circuit breaker', 'Switches normal current and also stops a short circuit, again and again'],
            ['Load-break switch', 'Switches normal current, but cannot stop a short circuit'],
            ['Fuse', 'Stops a short circuit once, by melting itself'],
            ['Disconnector', 'May open once no more current is flowing'],
          ],
          why: 'For each device ask: which current can it stop, and how often? Opening a load-break switch in a short circuit, or a disconnector under current, is dangerous: the arc (a spark that keeps burning) between the contacts does not go out.',
        },
        {
          q: 'A digger hits a power cable. Within a second the circuit breaker of that cable opens in the substation, kilometres away. Nobody is there. What gave the breaker the order?',
          hint: 'Think about how the breaker gets to know that there is a fault in a cable far from its contacts.',
          options: ['A technician who saw the fault on his phone', 'A relay: a small box that watches the current in the cable', 'The large current itself, which pushes the breaker open', 'A fuse in the cable, which melts first'],
          answer: 'A relay: a small box that watches the current in the cable',
          why: 'The relay measures all the time how much current is flowing. If it sees a short circuit, it sends a signal and the breaker opens. A person is too slow for that.',
        },
      ],
      practice: [
        {
          q: 'A digger hits a cable that runs past several secondary substations (transformer kiosks). In what order do things go on, until most homes have power again?',
          kind: 'order',
          items: [
            'The digger hits the cable and a short circuit occurs',
            'The relay, a measuring box in the substation, sees the large current',
            'The circuit breaker at the start of the cable opens',
            'A technician opens and locks the switches on both sides of the damage',
            'The circuit breaker closes again, and the rest have power again',
          ],
          why: 'First the short circuit has to go, then the technician isolates the broken stretch. Switch the power on earlier and you feed the short circuit again. Nobody works on the isolated stretch yet: first it must be proven dead, and then earthed.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator in a project to make fault restoration faster. Someone proposes that technicians “just switch the secondary substation while the fault is still on, to save time”.',
        ask: 'What do you ask?',
        model: 'What can the switches in those stations break? Load-break switches cannot interrupt a short-circuit current, so operating them while a fault is fed would create a dangerous arc. The breaker in the substation has to clear the fault first. Maybe the time can be won elsewhere, for example in finding the faulty section faster.',
        rubric: [
          'Asks what the devices can make and break',
          'Identifies the safety risk of switching a fault with a load-break switch',
          'Redirects the time saving to a safe part of the process',
        ],
      },
      sayIt: 'Explain to a project manager in 60 seconds the difference between a circuit breaker, a load-break switch, a disconnector and a fuse.',
      terms: [
        { term: 'Circuit breaker', def: 'Switches load and interrupts short-circuit currents, again and again, on a relay’s command.' },
        { term: 'Fault level', def: 'The short-circuit power or current available at a point in the network.' },
        { term: 'Load-break switch', def: 'Switches normal load and can close onto a fault, but cannot interrupt a short circuit.' },
        { term: 'Fuse', def: 'Interrupts a fault by melting, once; then it must be replaced.' },
        { term: 'Disconnector', def: 'Operated without current to create a safe gap for work.' },
        { term: 'Earthing switch', def: 'Connects a section to earth after a test has shown it is dead, so returning voltage flows to earth instead of through a person.' },
      ],
    },
    {
      id: 'eng.switchgear.ratings',
      gist: 'Every nameplate rating must be at least the load at that spot, and the fault level can grow after the installation is built.',
      title: 'Reading the nameplate: what switchgear can take',
      pre: [
        {
          q: 'A power grid is called a “10 kV grid” (10,000 volts), but the voltage can be a bit higher now and then. You buy a switchgear panel for it. The rating plate on each panel gives the highest voltage it can take. Which panel do you choose?',
          hint: 'The voltage is never quite constant. How much room do you want above the name of the grid?',
          options: ['A panel for 10 kV: that is the name of the grid', 'A panel for 8 kV: then it wears less', 'A panel for 20 kV: then you are at double', 'A panel for 12 kV: that is the next standard size up'],
          answer: 'A panel for 12 kV: that is the next standard size up',
          why: '10 kV leaves no room when the voltage rises for a moment, and 8 kV is too low. 20 kV is more than needed. That is why 12 kV is the standard size for a 10 kV grid, and 24 kV for a 20 kV grid.',
        },
      ],
      parts: [
        {
          id: 'basics',
          title: 'Voltage and current on the plate',
          teach: [
            'Every switchgear panel has a nameplate: a metal plate with its ratings, the values the manufacturer guarantees and has proven in tests under the IEC 62271 series of standards.\n\nThe rated voltage is the highest network voltage the equipment is built for. It is a standard step above the nominal network voltage: 12 kV for a 10 kV network, 24 kV for 20 kV. The rated current is the current it can carry continuously without overheating, often 400, 630 or 1,250 A.',
          ],
          why: [
            'Current heats the conductors: above a limit the installation gets too hot. Voltage stresses the insulation: above a limit a spark jumps across. Those two limits are the rated values on the plate.',
          ],
          simpler: [
            'Think of a sign in front of a tunnel showing the maximum height and the maximum weight. Whoever ignores the sign gets stuck or damages the tunnel. A nameplate is such a sign: it says how much voltage and current the device can safely handle.',
          ],
          ask: ['r1'],
        },
        {
          id: 'faultvalues',
          title: 'Short-time and peak current',
          teach: [
            'Then the fault values. The short-time withstand current, with its duration, is the fault current the panel can carry while closed without damage: for example 20 kA for 1 s, the standard duration.\n\nThe peak withstand current covers the first peak of a fault, which can be much higher than the steady fault current; the magnetic forces then try to bend busbars and blow contacts open. At 50 Hz the standard sets it at 2.5 times the short-time withstand current: 50 kA for a 20 kA panel.',
          ],
          why: [
            'In the first fraction of a fault the current peaks and strong magnetic forces push on rails and contacts. After that a lower fault current keeps heating. The peak value covers the force, the short-time value the heat.',
          ],
          whyMore: [
            'The force between two conductors grows with the square of the current, so a peak of 2.5 times the steady current gives more than six times the force. The heat depends on current and time, which is why the short-time value comes with a duration.',
          ],
          simpler: [
            'Think of a steel beam. A heavy blow can bend it immediately, and a welding torch can then slowly make it too hot. A fault does both: it begins with a sharp peak that pushes, then the current keeps heating. That is why the plate has a value for each.',
          ],
          ask: ['r0'],
        },
        {
          id: 'making',
          title: 'Making and breaking capacity',
          teach: [
            'A circuit breaker has two more. Its breaking capacity is the largest short-circuit current it can interrupt, usually equal to the short-time value. Its making capacity is the peak current it can close onto without welding its contacts, again 2.5 times.\n\nA load-break switch has a making capacity, because someone may close it onto a fault, but no breaking capacity for faults. That is the same question as for every device, what can it close onto and what can it interrupt, now in numbers on a plate.',
          ],
          why: [
            'If you close onto a fault, current already flows before the contacts touch: they meet with a spark and a large peak current. Without enough making capacity the contacts weld together.',
          ],
          simpler: [
            'Think of a garden gate you have to push shut during a hard storm. The wind pushes back, so hinges and latch must withstand that force. A switch closing onto a fault must likewise withstand the enormous force of the current, or it is damaged.',
          ],
          ask: ['r2'],
        },
        {
          id: 'rule',
          title: 'Every value above the duty',
          teach: [
            'The rule is simple: every rating must be at least what can occur at that spot: the rated current above the load, the fault ratings above the fault level. The grid operator calculates the fault level at each busbar and at each customer connection; large customers get that value when they design their own MV installation.\n\nThe plate often also shows the internal arc classification, for example IAC AFL 20 kA 1 s: tested for an arc inside the panel, safe for authorised people at the front and sides.',
          ],
          why: [
            'A value on the plate only protects if the installation never has to endure more than has been proven. So compare each value with what can occur there: current with load, fault ratings with fault level.',
          ],
          simpler: [
            'Think of a tent for a camping trip. It only helps if it is built for the worst storm you can get at that spot, not for mild weather. The rule works the same way: every value on the plate must be at least as high as what can happen there.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'practice',
          title: 'Nameplates in practice',
          teach: [
            'In practice you read nameplates on panel doors, in tender specifications and in the asset register, the database of all equipment. Typical failure: the ratings were checked once, at installation, and the fault level grew afterwards, through a bigger transformer or a new generator nearby.\n\nExperts argue how much margin to buy: a 25 kA panel costs more, but survives decades of growth. A sharp question: “What fault level was this panel chosen for, and what is it today?”',
          ],
          why: [
            'The fault level comes from the sources in the grid, not from the panel. If the grid grows, that level grows with it and the plate stays the same. What fits today may not fit later.',
          ],
          simpler: [
            'Think of a winter coat that fits exactly. Its wearer keeps growing, the coat does not. After a while it is too tight, although nothing about the coat has changed. A panel fits a fault level the same way: the grid grows, the plate stays put.',
          ],
          example: {
            kind: 'worked',
            text: 'Stedin designs a new secondary substation on a 10 kV ring. The fault level at that spot is 250 MVA, the highest load on the ring cable is 400 A.\n\nRated voltage: 10 kV network, so 12 kV equipment. Rated current: 630 A, above the 400 A. A fault level of 250 MVA gives a fault current of about 14.4 kA, so the short-time withstand current must be at least that; the standard RMU with 16 kA for 1 s fits. The first peak is then about 36 kA, and the plate says 40 kA. All four ratings sit above what can occur there, with some room for growth.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “It’s a 16 kA board on a 14 kA spot. Fine today, but one more transformer and we’re over.”',
      recall: [
        {
          q: 'A switchgear panel can take 25 kA (25,000 amps) for one second in a short circuit. The very first peak is higher than that. Which peak must the panel withstand by the standard, in a 50 Hz grid?',
          options: ['25 kA as well: the panel is tested at that for a second', 'About 35 kA: the top of AC current is 1.4 times as high', 'About 50 kA: the first peak is twice as high', 'About 63 kA: the first peak is 2.5 times as high'],
          answer: 'About 63 kA: the first peak is 2.5 times as high',
          why: 'A short circuit starts with a spike. That is when the magnetic forces push hardest against the metal in the panel. So the standard works with 2.5 times the current that flows after it: 2.5 × 25 is about 63. The 1.4 holds for ordinary alternating current, without that spike.',
        },
        {
          q: 'The rating plate on a switchgear panel says “rated current 630 A”. A colleague thinks this is the current the panel can take in a short circuit. What does the figure really say?',
          hint: 'Think of an ordinary day without a fault. What happens to metal that carries current for hours?',
          options: ['The current the panel can take for one second in a short circuit', 'The current that may flow day and night without it getting too hot', 'The current at which the protection switches the panel off', 'The highest peak at the start of a short circuit'],
          answer: 'The current that may flow day and night without it getting too hot',
          why: '630 A is about normal use: hours of current give heat, and that heat has to get away. In a short circuit far more flows, thousands of amps. The plate has other figures for that.',
        },
        {
          q: 'A technician switches on a switch. What he does not know: there is still a short circuit on the cable behind it. The switch then has to close without its contacts melting together. Which figure on the rating plate is about that?',
          options: ['The making capacity', 'The breaking capacity', 'The rated current', 'The rated voltage'],
          answer: 'The making capacity',
          why: 'Here the blow comes at the moment of switching on. The making capacity says which current the switch can take at that moment. The breaking capacity is about stopping a short circuit: a fuse or a circuit breaker can do that.',
        },
        {
          q: 'A factory’s switchgear panel can take a short circuit of 16 kA. Because of a new transformer nearby, a short circuit there can now reach 18 kA. In normal use nobody notices anything. What is the problem?',
          options: ['No problem: the factory uses as much power as before', 'The protection now also switches off in normal use', 'A heavy short circuit can now destroy the panel', 'The voltage in the factory gets too high for the machines'],
          answer: 'A heavy short circuit can now destroy the panel',
          why: 'The panel was tested up to 16 kA. At 18 kA there is no proof that it stays whole or can stop the current. You notice that at the first heavy short circuit, and then it is too late.',
        },
        {
          q: 'The rating plate on a switchgear panel has four details about what it can take. Which explanation goes with which detail?',
          kind: 'match',
          pairs: [
            ['Rated voltage', 'The highest grid voltage the panel is built for'],
            ['Short-time withstand current', 'The short-circuit current a closed panel lets through for a short time, often 1 s, without damage'],
            ['Breaking capacity', 'The largest short-circuit current the circuit breaker can stop'],
            ['Internal arc classification', 'Tested for an arc inside the panel: authorised people at the front and sides stay safe'],
          ],
          why: 'Mind the difference between letting through and stopping. A closed panel only has to bear the short circuit for a moment, until a circuit breaker stops it. Only that breaker needs a breaking capacity. An arc is a spark that keeps burning.',
        },
      ],
      practice: [
        {
          q: 'In a neighbourhood a short circuit can become heavier than before. You check the rating plate to see if the switchgear panel can take it. Which figures are about short circuits? Select all that apply.',
          kind: 'all',
          options: ['The highest current peak the panel can bear', 'The current that may flow day and night: 630 A', 'The largest current the circuit breaker can stop', 'The current the panel can bear for one second'],
          answers: ['The highest current peak the panel can bear', 'The largest current the circuit breaker can stop', 'The current the panel can bear for one second'],
          why: 'The panel must survive the first peak (peak withstand current) and hold out until the current stops (short-time withstand current). The circuit breaker must be able to stop it (breaking capacity). The 630 A is the rated current, for normal use: you compare that with what the neighbourhood consumes.',
        },
      ],
      situation: {
        scene: 'You’re supporting the project team for an extension at a food factory with its own 10 kV installation. The installer proposes to reuse two spare panels from 1995 “because they’re identical to the rest”. The grid operator has just sent a new, higher fault level for the connection.',
        ask: 'What do you ask?',
        model: 'What do the nameplates of those panels say, especially the short-time withstand current, the peak withstand current and the breaking capacity? And how do they compare with the new fault level from the grid operator? Identical to the rest may also mean the rest is now too light. Can the installer put the ratings next to the new value before we decide?',
        rubric: [
          'Asks for the nameplate fault ratings, not just the type',
          'Compares them with the new fault level from the operator',
          'Notes that the existing panels may be under-rated too',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds what the main numbers on a switchgear nameplate mean and why they must sit above the fault level.',
      terms: [
        { term: 'Rated voltage', def: 'The highest network voltage the equipment is built for: 12 kV for a 10 kV network, 24 kV for 20 kV.' },
        { term: 'Rated current', def: 'The current the equipment can carry continuously without overheating.' },
        { term: 'Short-time withstand current', def: 'The fault current a closed panel can carry for a stated time, often 1 s, without damage.' },
        { term: 'Peak withstand current', def: 'The first peak of a fault the equipment can withstand; at 50 Hz 2.5 times the short-time withstand current.' },
        { term: 'Breaking capacity', def: 'The largest short-circuit current a circuit breaker can interrupt.' },
        { term: 'Making capacity', def: 'The peak fault current a switch or breaker can close onto without damage.' },
      ],
    },
    {
      id: 'eng.switchgear.interruption',
      gist: 'A circuit breaker extinguishes the arc at current zero and must then insulate faster than the recovery voltage rises; breakers also wear out.',
      title: 'How a breaker breaks a current',
      pre: [
        {
          q: 'A circuit breaker has to stop a short circuit. The contacts move apart, but an arc (a spark that keeps burning) forms in between and keeps carrying the current. Alternating current drops to zero 100 times a second. When does the current really stop?',
          options: ['When it passes zero and the arc does not come back', 'As soon as the contacts no longer touch', 'When the protection gives the signal to switch off', 'When the contacts are as far apart as they can be'],
          answer: 'When it passes zero and the arc does not come back',
          why: 'The gap alone is not enough: the arc conducts current. At current zero, the moment the current is zero, the arc gets no energy. The breaker then has to make sure it does not light again.',
        },
      ],
      parts: [
        {
          id: 'arc',
          title: 'Arc, current zero and recovery voltage',
          model: { id: 'eng.switchgear.interruption.arc', after: 0 },
          teach: [
            'When breaker contacts separate under load, the current keeps flowing through an arc: a channel of hot, conducting gas or metal vapour. The breaker cannot simply cut it.\n\nWhat it uses is the current zero: alternating current passes through zero twice per cycle, 100 times a second at 50 Hz. At that moment the arc briefly has no energy. The breaker’s whole job is to make the gap between the contacts insulate again fast enough, so the arc does not re-ignite after the zero.',
            'Right after the zero, the network pushes a voltage back across the open contacts: the transient recovery voltage. It rises in microseconds. If the gap is not yet strong enough, it breaks down and the arc returns for another half cycle.\n\nA vacuum interrupter wins this race well: the arc burns in metal vapour that condenses within microseconds, and the contacts only need to move about a centimetre. SF6 breakers blow cold gas through the arc instead. At MV, vacuum now dominates.',
          ],
          why: [
            'An arc is conducting gas, and heat keeps that gas conducting. But alternating current passes through zero 100 times a second. Then the arc gets no energy any more, and the breaker can let it die out.',
            'After the zero the grid builds up voltage across the open contacts within microseconds. If the gap is then still full of hot, conducting particles, an arc strikes again. In a vacuum those particles settle at once.',
          ],
          whyMore: [
            null,
            'In an SF6 breaker cold gas blows the arc out and the gas captures free electrons. In a vacuum there is almost nothing to ionise: the arc consists only of metal vapour from the contacts and dies as soon as that settles.',
          ],
          simpler: [
            'Think of a ball you throw straight up. At the top it stands still for a moment, and that is when it is easy to catch. Alternating current likewise drops to nothing again and again. Then the arc has no drive left and the breaker can stop it.',
            'Think of a candle you have just blown out. The wick still glows and a puff of wind brings the flame back, unless the wick cools quickly. In a breaker the gap between the contacts must likewise cool fast enough, before the voltage returns and the arc strikes again.',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'dc',
          model: { id: 'eng.switchgear.interruption.dc', after: 0 },
          title: 'The DC component',
          teach: [
            'A fault that starts at an unlucky moment has a DC component: the current is shifted to one side and dies away over tens of milliseconds. Its first peak can reach about 2.5 times the steady fault current (as a meter shows it); the exact factor depends on the network, and IEC 62271 fixes 2.5 for 50 Hz: the factor on the nameplate. The breaker must also interrupt such a shifted current.\n\nFast breakers open while the DC component is still large, so breaker type tests include it.',
          ],
          why: [
            'A cable and a transformer resist a sudden jump in current. If a fault starts mid-wave, the current is shifted to one side. Only when resistance has used up that shift does the wave become symmetrical again.',
          ],
          simpler: [
            'Think of a hammock that you suddenly pull to one side. It does not swing neatly around the middle but hangs crooked in the beginning and only straightens after a while. A fault current can likewise start lopsided, with all the current to one side, and only straightens afterwards.',
          ],
          ask: ['r5'],
        },
        {
          id: 'life',
          title: 'Life classes of breakers',
          teach: [
            'Breakers wear. IEC 62271-100 sets endurance classes. Mechanical endurance: class M1 has been tested for 2,000 operations, M2 for 10,000. Electrical endurance: class E2 can do its full set of short-circuit interruptions without maintenance in between; E1 has a basic level.\n\nSwitching capacitors or long cables is special: the voltage across the contacts can restrike, so there are classes C1 and C2 for that duty, C2 with a very low chance of restrikes.',
          ],
          why: [
            'Every time contacts interrupt or close a current, they wear from the arc and the movement. So a breaker has a limit on its number of operations, and a separate limit for short circuits, which wear harder.',
          ],
          simpler: [
            'Think of a shoe sole. Every step wears it a little, and a step over sharp gravel wears it much more. A breaker is likewise built to survive a certain number of ordinary operations, while heavy fault interruptions wear it down extra.',
          ],
          example: {
            kind: 'faded',
            text: 'An industrial customer installs a large battery behind its 10 kV connection, to cut its peaks. The battery’s MV breaker will connect and disconnect it about once a day, every day, for 30 years. The installer offers a standard breaker with mechanical endurance class M1, “the same as the other panels”.',
            ask: 'Is that breaker suitable, and what do you ask?',
            reveal: 'Daily switching gives about 10,950 operations in 30 years. That is far above the 2,000 of class M1 and even just above the 10,000 of M2. So ask for an M2 breaker and a plan for an overhaul or interrupter replacement during its life, or a device made for frequent switching, such as a vacuum contactor, an electrically operated switch built for frequent switching, if the fault duty allows it.\n\nAlso ask whether the battery’s inverter or filters put capacitors on the line; then class C2 matters too. The other panels switch a few times a year, so “the same” is not the right test.',
          },
          ask: ['r0', 'r3'],
        },
        {
          id: 'practice',
          title: 'Wear and invisible failure',
          teach: [
            'On site you see an operations counter on the breaker and, on older types, a contact wear indicator. A vacuum interrupter can lose its vacuum slowly without any visible sign; then it may not break at all. Specialists check it with a high-voltage test across the open contacts during maintenance.\n\nExperts argue whether counting operations and interrupted fault currents can replace fixed maintenance intervals. A sharp question: “How many operations and fault interruptions has this breaker done, and what is it rated for?”',
          ],
          why: [
            'A vacuum tube is sealed and looks unchanged from the outside, even when air slowly leaks in. Without a vacuum the arc cannot be quenched properly. That is why a high-voltage test measures what you cannot see.',
          ],
          simpler: [
            'Think of a bicycle tyre that slowly loses air. It looks normal from the outside, and you only notice when you ride on it. A vacuum tube can lose its vacuum the same way: you see nothing, until it fails to interrupt the current in a fault.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “That breaker’s M1, it’s made for a couple of thousand operations in its whole life. On a daily duty you want M2 or a contactor.”',
      recall: [
        {
          q: 'A remote spot gets a circuit breaker that often has to stop short circuits. It must handle that work without maintenance in between. The brochure lists several classes. Which one do you look at?',
          options: ['Class M1: how often it can open and close', 'Class E2: how many short circuits it can stop', 'Class C2: how well it switches long cables', 'The rated current: how much may flow day and night'],
          answer: 'Class E2: how many short circuits it can stop',
          why: 'The E stands for electrical: wear from short circuits. E2 means it can do its whole series without maintenance. The M is about the mechanism that opens and closes, the C about long cables and capacitors.',
        },
        {
          q: 'A circuit breaker has just stopped a short circuit: the contacts are open and the arc (a spark that keeps burning) between them is out. At once a voltage builds up across that gap. Why is that the most critical moment?',
          options: ['The voltage can pull the contacts back together', 'The voltage can give the homes on the cable too many volts', 'The voltage can fool the protection', 'The voltage can break through the gap, and then the arc is back'],
          answer: 'The voltage can break through the gap, and then the arc is back',
          why: 'Within microseconds (millionths of a second) the grid pushes a voltage across the open contacts. The gap must insulate well enough by then. If not, the arc strikes again and the short circuit goes on. That voltage is called the transient recovery voltage.',
        },
        {
          lintOk: 'Air-blast is a real way to put out an arc, so it tempts; in a vacuum there is no air to blow.',
          q: 'When a circuit breaker opens under current, an arc (a spark that keeps burning) forms between the contacts. In a tube without air (a vacuum) that arc goes out very quickly, while the contacts move only a centimetre apart. Why is that?',
          options: ['Without air no arc can form between the contacts', 'A jet of air blows away the arc between the contacts', 'The arc is metal vapour, and that is gone in a flash', 'The contacts open faster than the arc can follow'],
          answer: 'The arc is metal vapour, and that is gone in a flash',
          why: 'There is an arc: it burns on metal vaporised from the contacts. When the current passes zero, that vapour settles on the metal within microseconds. Then nothing is left that conducts current.',
        },
        {
          q: 'A circuit breaker opens and closes a few times every day. Class M1 is tested for 2,000 times, so that one is used up after a year or two. You choose M2. What do you get?',
          options: ['A breaker that can stop 2,000 heavy short circuits', 'A breaker that is tested for opening and closing 10,000 times', 'A breaker that lets through twice as much current at a time', 'A breaker that needs no maintenance for life'],
          answer: 'A breaker that is tested for opening and closing 10,000 times',
          why: 'The M stands for mechanical: how often the mechanism can open and close. M2 does five times as many as M1. This class says nothing about how much current it can take or how much maintenance it needs.',
        },
        {
          q: 'An engineer explains what happens when a circuit breaker stops a short circuit. He uses four terms. Which explanation goes with which term?',
          kind: 'match',
          pairs: [
            ['Current zero', 'The moment alternating current is briefly zero, 100 times a second'],
            ['Transient recovery voltage', 'The voltage that comes across the open contacts, just after the arc is out'],
            ['DC component', 'A short-circuit current that is first shifted to one side and then settles'],
            ['Mechanical endurance', 'How many times the breaker has been tested for opening and closing'],
          ],
          why: 'At zero the arc (a spark that keeps burning) between the contacts can go out. After that the rising voltage tries to light it again. A shifted current makes the first peak higher, so harder on the breaker.',
        },
        {
          q: 'Alternating current swings back and forth, equally far to both sides. If a short circuit starts at an unlucky moment, the current is first shifted to one side; after tens of milliseconds that is gone. What does that mean for the circuit breaker?',
          hint: 'Picture a wave that has been pushed up as a whole. How high does the first top get then?',
          options: ['The first peak is higher, and it has to stop a shifted current too', 'The current is smaller, so its job gets easier', 'It has to wait a few seconds until the current is centred again', 'The first peak is over before it opens, so that does not count'],
          answer: 'The first peak is higher, and it has to stop a shifted current too',
          why: 'Because of the shift (the DC component) the first peak can be 2.5 times as high as the current after it. A fast breaker opens while the current is still shifted. That is why it is tested with such a shifted current too.',
        },
      ],
      practice: [
        {
          q: 'A circuit breaker stops a short circuit. It takes a fraction of a second, but four things happen one after another. Put them in order.',
          kind: 'order',
          items: [
            'The contacts move apart and an arc forms between them',
            'The current is briefly zero and the arc goes out',
            'A voltage quickly comes across the open contacts',
            'The gap holds, so the arc does not come back',
          ],
          why: 'As long as the arc (a spark that keeps burning) is there, the current keeps flowing. The arc can go out once the current is zero. Then it is a race: if the gap insulates faster than the voltage rises, the short circuit has been stopped. The voltage in step three is the transient recovery voltage.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. Maintenance wants to stretch the overhaul interval of 300 MV breakers from 8 to 12 years to free up crews. The asset manager asks you to help judge the proposal.',
        ask: 'What do you ask?',
        model: 'What do we know per breaker: type, vacuum or SF6 or oil, number of operations, number and size of fault interruptions, and what earlier overhauls found? Breakers that switch rarely and have few faults may well stretch; those on busy feeders or with a known type issue may not. And how do we detect a vacuum interrupter that has lost its vacuum, if we look less often?',
        rubric: [
          'Asks for operations, fault interruptions and findings per breaker',
          'Separates lightly used breakers from heavily used or weak types',
          'Raises the invisible failure of a vacuum interrupter',
        ],
      },
      sayIt: 'Explain to a colleague in 60 seconds why a breaker needs a current zero to stop a current, and what can go wrong just after it.',
      terms: [
        { term: 'Current zero', def: 'The moment, 100 times a second at 50 Hz, when alternating current passes through zero and an arc can go out.' },
        { term: 'Transient recovery voltage', def: 'The voltage that rises across open breaker contacts just after the current zero.' },
        { term: 'DC component', def: 'The one-sided shift in a fault current that dies away over tens of milliseconds and raises the first peak.' },
        { term: 'Mechanical endurance', def: 'How many operations a breaker is tested for: class M1 2,000, class M2 10,000.' },
        { term: 'Electrical endurance', def: 'How many short-circuit interruptions a breaker can do before maintenance: class E1 basic, class E2 extended.' },
      ],
    },
    {
      id: 'eng.switchgear.faultlevel',
      gist: 'Fault levels can rise while the installation stays the same; recalculate after every nearby network change and compare with the nameplate.',
      title: 'When the fault level outgrows the switchgear',
      pre: [
        {
          q: 'A substation has two transformers of the same size that feed a neighbourhood together. A third is added. In a short circuit every transformer supplies current to the fault. How heavy can a short circuit there become now?',
          options: ['Just as heavy: the voltage in the neighbourhood stays the same', 'Lighter: three transformers share the work', 'About half as heavy again: three supply it instead of two', 'Twice as heavy: an extra transformer counts double'],
          answer: 'About half as heavy again: three supply it instead of two',
          why: 'Three transformers supply one and a half times as much as two: the fault level rises. That holds as long as the high-voltage grid behind them is strong enough. The circuit breakers in the substation must be able to take that heavier short circuit.',
        },
      ],
      parts: [
        {
          id: 'sources',
          title: 'Why the fault level rises',
          model: { id: 'eng.switchgear.faultlevel.sources', after: 0 },
          teach: [
            'Fault levels rise. A bigger or extra transformer, a closed connection between busbars, a gas engine or a large motor nearby: each adds a source that feeds a fault. Inverters of solar parks and batteries add little, typically 1 to 1.5 times their rated current.\n\nThe switchgear does not change with it. A board chosen 30 years ago for 16 kA may now sit on a 20 kA spot. Nothing happens until the first heavy fault: then a breaker fails to interrupt, or a panel is torn open.',
          ],
          why: [
            'Every source connected to the grid pushes along in the fault, and all sources work at the same time. A bigger transformer or a motor nearby therefore adds current, even though nothing changes in the installation itself.',
          ],
          simpler: [
            'Think of people pushing a heavy cart together. Every extra pusher adds force. A fault is pushed along by every source in the same way. The installation is unchanged, but the pushing force grows, and with it the blow the breaker must withstand.',
          ],
          ask: ['r0'],
        },
        {
          id: 'typetest',
          title: 'Type test and short-circuit calculation',
          teach: [
            'Ratings are proven by a type test: a test in a high-power laboratory, such as KEMA Labs in Arnhem, at full fault current. A panel that is not type tested for a value is simply not proven for it, however solid it looks.\n\nSo a fault level study belongs to every change in the grid near the board: the operator recalculates and compares with every nameplate. Many operators keep a list of boards that are close to their limit.',
          ],
          why: [
            'A calculation starts from a model; a test uses the real panel. In the lab a full fault current runs through the panel and it shows whether forces, heat and arc survive. That is the only real proof.',
          ],
          simpler: [
            'Think of a climbing helmet. The maker can calculate on paper that it is strong enough, but only when a heavy weight is dropped on it in a lab do you know for sure that it holds. A type test is that kind of trial, which really proves a panel.',
          ],
          ask: ['r2'],
        },
        {
          id: 'knobs',
          title: 'The levers to limit it',
          teach: [
            'The levers, from cheap to expensive. Busbar splitting: open the bus coupler, the breaker that joins two busbar sections, so each half is fed by fewer transformers; the price is less flexibility when a transformer fails. A transformer with a higher impedance, or a reactor, a coil in series that limits current, but costs losses and voltage.\n\nA fault current limiter: a device that cuts the fault current in the first milliseconds, such as a pyrotechnic limiter or a superconducting one.',
          ],
          why: [
            'A fault current is set by the number of sources and the impedance, the resistance to current, between them. The knobs reduce one of those two, or cut the current off before it reaches its peak.',
          ],
          simpler: [
            'Think of a junction full of traffic. You can close roads, so that less traffic arrives, make a road narrower, so that less fits through, or place a traffic light that stops everything. The knobs lower the fault current in the same ways.',
          ],
          example: {
            kind: 'faded',
            text: 'An HV/MV substation of Liander has two 40 MVA transformers, each with an impedance of 12%, feeding a 10 kV busbar in two halves. The bus coupler is normally open. The 10 kV switchgear is rated 20 kA. The planner wants to close the coupler permanently, so both transformers share the growing load.',
            ask: 'What happens to the fault level, and what do you ask?',
            reveal: 'With a strong HV grid behind it, one transformer limits the fault level to about 333 MVA, roughly 19.2 kA: just under the 20 kA rating. With the coupler closed both feed the fault: about 667 MVA, roughly 38.5 kA, almost double the rating. These are quick estimates: the impedance of the HV grid takes a little off, the voltage factor in the standard adds a little. Either way the margin is gone.\n\nAsk: can the load be shared another way, by moving feeders between halves? If closing is needed, which lever: a fault current limiter in the coupler, or new 31.5 kA switchgear? And who signs off the fault level check before the coupler is closed?',
          },
          ask: ['r1'],
        },
        {
          id: 'retrofit',
          title: 'Replacing and who pays',
          teach: [
            'At the expensive end: replace the switchgear. Sometimes a retrofit is possible: a new breaker truck, the removable part with the interrupter, in the old housing, if a type test covers that combination.\n\nWho pays is a real question. A new customer whose generator raises the fault level may have to pay the measures; the old customer next door whose own board becomes too light is responsible for their own installation. The grid operator informs; the owner decides.',
          ],
          why: [
            'A panel is an assembly of switching tube, rails, enclosure and insulation, and the test applies to that whole combination. If you swap a part, the proof only holds if someone has tested the new combination again.',
          ],
          simpler: [
            'Think of a recipe that was tried out in the kitchen. If you swap an ingredient, you only know whether it still tastes right when someone has tasted it again. A type test likewise applies to the whole combination, not to a single part.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'practice',
          title: 'How far ahead do you plan?',
          teach: [
            'Experts argue about how far to plan ahead: buying 25 kA everywhere gives decades of margin; buying 16 kA saves money now and risks a costly swap later. They also argue about splitting busbars, which lowers the fault level but takes away the backup when one transformer trips.\n\nA sharp question: “Which boards in this area are within 10% of their rating, and which projects will raise the fault level there?”',
          ],
          why: [
            'The fault level grows with every new source, and a panel is only replaced once in decades. A heavier panel now costs more but buys room for that growth; a lighter one saves now and pays later.',
          ],
          simpler: [
            'Think of a suitcase you buy for a trip. A slightly bigger case costs more now, but still fits when you take more later. A tight case saves money now and must be replaced afterwards. With panels that is the trade-off.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Close that coupler and the board’s way over its rating. We either put a limiter in or we replace the board.”',
      recall: [
        {
          q: 'Thirty years ago a switchgear panel was chosen that was strong enough for a short circuit at that spot. Now a larger transformer and a gas engine that generates power arrive nearby. What changes?',
          options: ['A short circuit gets heavier, while the panel stays as strong as it was', 'Nothing changes: the panel decides how heavy a short circuit gets', 'A short circuit gets lighter: more sources share the work', 'A short circuit gets heavier, but the panel then switches off sooner'],
          answer: 'A short circuit gets heavier, while the panel stays as strong as it was',
          why: 'Every source nearby sends current to a short circuit. So more sources make it heavier: the fault level rises. You see nothing on the panel itself, until the first heavy short circuit: then it can burst open.',
        },
        {
          q: 'In a substation two transformers hang on one long metal conductor (the busbar). A short circuit there gets too heavy. The grid operator opens the switch in the middle (the bus coupler), so each transformer feeds its own half. What does that do to a short circuit?',
          options: ['It gets lighter: one transformer is left to feed it', 'It gets heavier: the halves of the busbar are shorter', 'It stays just as heavy: there are still as many transformers', 'It gets lighter: the voltage on the busbar gets lower'],
          answer: 'It gets lighter: one transformer is left to feed it',
          why: 'The transformer of the other half can no longer feed it. This is called busbar splitting. The price is less reserve: if a transformer fails, its half has no power until someone closes the switch again.',
        },
        {
          q: 'A salesman says his switchgear panel can take a short circuit of 20 kA. “Just look how sturdy it is.” You ask for a type test. What is that?',
          hint: 'A brochure and a calculation are paper. How do you know for sure what a real panel does?',
          options: ['A calculation that estimates the short circuit at your spot', 'A check on site, after the panel has been installed', 'A statement from customers who use the same panel', 'A test in a lab in which such a panel really got that current'],
          answer: 'A test in a lab in which such a panel really got that current',
          why: 'Looking sturdy is no proof. In a type test the full short-circuit current goes through a panel of this design. After that you know whether it stays whole and can stop the current.',
        },
        {
          lintOk: 'A regulator deciding between two customers sounds logical; the lesson puts the decision with the owner.',
          q: 'A new company gets gas engines that generate power. Because of that, a short circuit at the factory next door can also become heavier than that factory’s switchgear panel can take. The grid operator has warned the factory. Who has to make sure the panel is safe?',
          options: ['The new company, because it causes the change', 'The factory, because the panel is its own', 'The installer who once built the panel', 'The regulator, who decides case by case'],
          answer: 'The factory, because the panel is its own',
          why: 'Whoever owns it is also responsible for its safety. The grid operator calculates and warns. Who pays the costs is a separate question: the new company may have to contribute.',
        },
        {
          q: 'A short circuit in a substation can become too heavy for the old switchgear panels. Four terms come up in the meeting. Which explanation goes with which term?',
          kind: 'match',
          pairs: [
            ['Type test', 'Testing a design in a lab with the full short-circuit current'],
            ['Busbar splitting', 'Running the station in two halves, so fewer transformers feed a short circuit'],
            ['Fault current limiter', 'A device that throttles a short circuit in the first milliseconds'],
            ['Retrofit', 'Putting a new switch in an old panel, if that combination has been tested'],
          ],
          why: 'Splitting and limiting make the short circuit lighter. A retrofit makes the panel stronger instead. The type test is the proof that a panel, old or new, can really take the current.',
        },
      ],
      practice: [
        {
          q: 'A short circuit in a substation can become too heavy for the switchgear panels. There are four solutions. Put them in order from cheap to expensive.',
          kind: 'order',
          items: [
            'Running the station in two halves by opening one switch',
            'Building in a coil that slows the current',
            'Building in a special device that throttles a short circuit in milliseconds',
            'Replacing all the switchgear panels with stronger ones',
          ],
          why: 'Busbar splitting, the first solution, takes just one action, though you have less reserve afterwards. A reactor (the coil) is an ordinary part, a fault current limiter (the fast device) a special one. Replacing everything costs the most: new panels, work and time.',
        },
      ],
      situation: {
        scene: 'You’re at Enexis in a meeting on a new 20 MW battery and gas-engine site next to an older industrial park. The connection study says the fault level at the park’s substation will rise from 17 to 21 kA. The project lead says: “The protection engineers will sort that out.”',
        ask: 'What do you ask?',
        model: 'Which switchgear on that substation and at the customers behind it is rated below 21 kA? Protection settings don’t fix a board that can’t take the fault. Which measure is planned: splitting the busbar, a limiter, or new switchgear, and in what time? Who informs the customers whose own boards become too light, and who pays what?',
        rubric: [
          'Separates a rating problem from a settings problem',
          'Asks which boards fall below the new fault level, including customers',
          'Asks about the chosen measure, timing and who pays',
        ],
      },
      sayIt: 'Explain to a project manager in 60 seconds why a new generator can make a neighbour’s switchgear unsafe, and what the options are.',
      terms: [
        { term: 'Type test', def: 'A test in a high-power laboratory at full ratings that proves a design.' },
        { term: 'Busbar splitting', def: 'Opening the bus coupler so each busbar half is fed by fewer sources, lowering the fault level.' },
        { term: 'Fault current limiter', def: 'A device that cuts a fault current within the first milliseconds, before it reaches its peak.' },
        { term: 'Retrofit', def: 'Fitting a new breaker in an existing housing, allowed only when a type test covers the combination.' },
      ],
    },
    {
      id: 'eng.switchgear.installations',
      gist: 'SF6 insulates excellently but is a very strong greenhouse gas, so new MV switchgear up to 24 kV may no longer use it from 2026.',
      title: 'MV switchgear and ring main units',
      pre: [
        {
          q: 'Many switchgear panels contain SF6, a gas that holds back current well. If one kilo leaks out, it warms the climate. Roughly how many kilos of CO2 can you compare that with?',
          options: ['About 2 kilos of CO2', 'About 23,000 kilos of CO2', 'About 100 kilos of CO2', '0 kilos: SF6 is not a greenhouse gas'],
          answer: 'About 23,000 kilos of CO2',
          why: 'For the climate one kilo of SF6 weighs as much as over 23 tonnes of CO2. That is why even a small leak counts. Of the gases that industry uses a lot, it is one of the strongest greenhouse gases.',
        },
      ],
      parts: [
        {
          id: 'fields',
          title: 'Panels, AIS and GIS',
          pictures: [{ id: 'eng.switchgear.installations.airgas', alt: "Table with air-insulated switchgear (AIS), large with air, and gas-insulated switchgear (GIS), much more compact with a sealed tank filled with SF6." }],
          teach: [
            'In a substation, the MV switchgear is a row of steel cabinets. Each cabinet is a panel, one per feeder or transformer, with a circuit breaker, measuring transformers that scale current and voltage down, and a protection relay.\n\nOlder air-insulated switchgear (AIS) is large: air between the live parts insulates them, so they need distance. Gas-insulated switchgear (GIS) puts the live parts in a sealed tank filled with SF6, an insulating gas, which makes it much more compact.',
          ],
          why: [
            'Air only holds back voltage over a certain distance; beyond that a spark jumps across. SF6 holds back much more voltage over the same distance. In a closed tank with SF6 the live parts can therefore sit closer together.',
          ],
          simpler: [
            'Think of artworks in a museum. Without protection you have to keep a lot of distance. Behind glass cases everything can stand close together. A gas-insulated installation puts the live parts in such a case, as it were, and is therefore far more compact.',
          ],
          ask: ['r2'],
        },
        {
          id: 'rmu',
          title: 'The RMU in the secondary substation',
          pictures: [{ id: 'eng.switchgear.installations.rmu', alt: "An RMU has two cable panels for the ring and one transformer panel." }],
          teach: [
            'In a secondary substation, the MV part is usually an RMU, a ring main unit: one compact block with two cable panels for the ring and one transformer panel. Many RMUs from recent decades are SF6-insulated.\n\nOlder types are still very common in Dutch stations, such as the Magnefix, which is insulated with solid resin instead of gas. For some older types, operators have extra rules on how and when they may be operated.',
          ],
          why: [
            'A secondary substation has little space and nobody working there daily. One closed unit with all the necessary panels is small, standard and quick to install. That is why the RMU became the standard in the ring.',
          ],
          simpler: [
            'Think of a camping kitchen in a camper van. Everything you need is in one compact unit that you slide into place. An RMU is such a unit: the connections for the ring and for the transformer sit together in one cabinet in a small substation.',
          ],
          ask: ['r1'],
        },
        {
          id: 'sf6',
          title: 'SF6 and the F-gas rule',
          teach: [
            'SF6 insulates and quenches arcs extremely well, but it is the one of the strongest greenhouse gases in common use: about 23,500 times CO2 per kilogram. Under the EU F-gas Regulation (2024/573), new MV switchgear up to 24 kV may no longer be put into service with F-gases such as SF6 from 2026, and up to 52 kV from 2030.\n\nThe alternatives break the arc in a vacuum interrupter, a sealed bottle with a vacuum inside, and insulate with dry air or solid materials.',
          ],
          why: [
            'SF6 is a very stable gas that hardly breaks down in the air and traps a lot of heat. A kilo that escapes therefore acts as a greenhouse gas for centuries, so a few kilos already weigh heavily.',
          ],
          whyMore: [
            'The same property makes SF6 a good insulating gas: its molecules capture free electrons, so a spark or arc cannot build up and dies quickly. The gas also reacts with almost nothing, so it is gentle on the contacts too.',
          ],
          simpler: [
            'Think of a blanket wrapped around you. The thicker it is, the more heat it keeps in. SF6 is an exceptionally thick blanket for the earth, and what escapes stays there for a very long time. That is why a small amount of this gas weighs heavier than its weight suggests.',
          ],
          example: {
            kind: 'worked',
            text: 'A grid operator has 20,000 SF6 RMUs, each with about 1.5 kg of gas: 30 tonnes of SF6. If 0.1% leaks per year, that is 30 kg of gas, with a climate effect of about 705,000 kg CO2 equivalent: roughly 700 tonnes a year.\n\nFrom 2026, new RMUs up to 24 kV must be free of F-gases. The operator updates its standard station design to a vacuum and dry-air RMU, retrains technicians on the new operating steps, and keeps a plan for safely collecting SF6 from units it replaces.',
          },
          ask: ['r0', 'r3'],
        },
        {
          id: 'arc',
          title: 'Mimic diagram and internal arc',
          teach: [
            'On site you see a mimic diagram on the front of the switchgear: a line drawing of the circuit with indicators that show which switch is open, closed or earthed. A pressure gauge shows the gas is still in. Interlocks and padlocks block many wrong operations, but do not test for voltage.\n\nThe main risk is an internal arc, a fault inside the cabinet. Good switchgear is tested for it (internal arc classification), so the blast is vented away from the operator.',
          ],
          why: [
            'In a closed cabinet the arc has nowhere to go: the heat pressurises the gas at lightning speed. Without an outlet the cabinet can burst. A tested installation channels that pressure along a known route, away from the operator.',
          ],
          simpler: [
            'Think of a pressure cooker. The steam cannot escape, so the pressure rises. That is why the cooker has a valve that lets the steam out at a safe spot. A tested installation vents the blast of an internal arc in the same way, away from the operator.',
          ],
          ask: ['r5', 'c0'],
        },
        {
          id: 'practice',
          title: 'An installation stands for decades',
          teach: [
            'Switchgear choices are long-term: an installation stays 30 to 50 years. That makes it a big topic in standardisation, purchasing and safety. Experts argue whether SF6-free units have proven themselves in the field yet; operators reply that the law leaves little room.\n\nA sharp question when someone says “the installation”: “Which type is it?” The answer tells you how it is operated, maintained and replaced.',
          ],
          why: [
            'An installation is expensive to replace and has to last decades. A choice now therefore fixes how it will be operated, maintained and replaced for 30 to 50 years, and that is hard to undo.',
          ],
          simpler: [
            'Think of a tiled floor you have laid. When it is laid it stays there for a very long time, and the tiles and the pattern you choose now decide how you live with it, clean it and repair it later. The type of installation likewise decides how you work with it for years.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “From now on it’s SF6-free for new stations. Same footprint, different operating steps, so we retrain everyone.”',
      recall: [
        {
          q: 'For years grid operators bought switchgear panels with the gas SF6, although it is very bad for the climate. A buyer asks why. What was the advantage?',
          options: ['The gas is lighter than air, so a leak in the panel is harmless to people', 'The gas holds back current far better than air, so it saves space', 'The gas breaks down in the air quickly, so it seemed fine for the climate', 'The gas was required by law in panels, so there was no choice'],
          answer: 'The gas holds back current far better than air, so it saves space',
          why: 'In air, live parts have to be far apart, or the current jumps across. In SF6 they can be much closer together. The gas also puts out an arc (a spark that keeps burning) between the contacts well. Space in a secondary substation (transformer kiosk) is small, so that counted.',
        },
        {
          q: 'A power cable runs past the secondary substations (transformer kiosks) in a neighbourhood: it enters a kiosk and leaves it again. In the kiosk a transformer turns it into 400 volts. Which three switches do you need there at least?',
          hint: 'Follow the current: where does it enter the kiosk, where does it leave, and where does it go to the street?',
          options: ['Three for the street: one per cable to the homes', 'One for the transformer and two for the homes', 'Two for the cable and one for the transformer', 'One for the cable and two for two transformers'],
          answer: 'Two for the cable and one for the transformer',
          why: 'That way you can switch off each part separately. If you work on the transformer, the current simply runs on through the cable to the next kiosk. Such a compact block with three switches is called an RMU (ring main unit).',
        },
        {
          q: 'A grid operator has to build a substation on a tight plot in the city. He can choose switchgear panels with air inside or with an insulating gas. Why does the gas help here?',
          hint: 'Think about what stops live parts from flashing over, and what changes when that material gets better.',
          options: ['The live parts can then sit closer together', 'A switchgear panel then costs less to buy', 'The switches can then stop a heavier short circuit', 'A technician can then open the switchgear panel more easily'],
          answer: 'The live parts can then sit closer together',
          why: 'The gas holds back current better than air, so the panel becomes much smaller. How heavy a short circuit may be depends on the switch. And a sealed tank with gas is actually harder to open.',
        },
        {
          lintOk: 'Oil really was used for both jobs in older switchgear; the SF6-free types of today do it differently.',
          q: 'In switchgear panels the gas SF6 held back the current and sometimes also put out the arc (a spark that keeps burning) when switching. In new panels for the medium-voltage grid that gas is now almost banned. What do manufacturers use instead?',
          options: ['A tank of oil, for both those jobs', 'A higher voltage, so less current flows through the contacts', 'Another strong greenhouse gas, under pressure in a sealed tank', 'A tube without air for the arc, and dry air or plastic around it'],
          answer: 'A tube without air for the arc, and dry air or plastic around it',
          why: 'Each job now has its own solution. In a vacuum interrupter the arc quickly goes out by itself. Dry air or solid material keeps the live parts apart. Neither warms the climate the way SF6 does.',
        },
        {
          q: 'A technician shows you what stands in a secondary substation (transformer kiosk) to switch current. He uses four terms. Which explanation goes with which term?',
          kind: 'match',
          pairs: [
            ['Panel', 'One panel in the row, for one cable or one transformer'],
            ['RMU', 'Small block with three switches: cable in, cable out and transformer'],
            ['SF6', 'Gas that holds back current well, but warms the climate very strongly'],
            ['Vacuum interrupter', 'Sealed tube without air, in which the arc goes out when switching'],
          ],
          why: 'A substation has a whole row of panels side by side. A kiosk has no room for that, so it all sits in one small block. The tube without air now replaces the gas that put out the arc (a spark that keeps burning).',
        },
        {
          q: 'You are standing in front of a closed panel with switches for 10,000 volts. What is the biggest danger to you, and what is a good panel therefore tested for?',
          options: ['The panel gets too hot from high current; tested with a day at full load', 'Gas leaks out of the panel; tested under high pressure', 'An arc forms inside with a blast; tested whether it goes away from you', 'Moisture gets into the panel; tested by spraying water on the doors'],
          answer: 'An arc forms inside with a blast; tested whether it goes away from you',
          why: 'If an arc (a spark that keeps burning) forms inside the panel, the air becomes scorching hot in an instant. Without a way out the door flies off. A tested panel leads the pressure and hot gas away from where you stand. It is on the rating plate as the internal arc classification.',
        },
      ],
      practice: [
        {
          q: 'You stand in front of a switchgear panel with a technician and look at the front. What can you usually see there, without opening anything? Select all that apply.',
          kind: 'all',
          options: ['A drawing with pointers (mimic diagram): is the switch open, closed or connected to earth', 'A map that shows where the cables lie in the street', 'A gauge that shows whether the gas is still in the panel', 'Interlocks that block a wrong action', 'A screen with the temperature inside the panel'],
          answers: ['A drawing with pointers (mimic diagram): is the switch open, closed or connected to earth', 'A gauge that shows whether the gas is still in the panel', 'Interlocks that block a wrong action'],
          why: 'The front shows what position the panel is in and blocks many mistakes. But note: those pointers and interlocks do not know whether a cable is dead. You must always measure that.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator in a project on the roll-out of a new SF6-free RMU. The planning assumes technicians can operate it from day one, “because a switch is a switch”.',
        ask: 'What do you ask?',
        model: 'Are the operating steps the same as on the current RMUs, including earthing and interlocks? If they differ, technicians need training and updated work instructions before the first unit goes live, and mixing two types in one ring adds risk. When is the training planned, and who signs off that the instructions are ready?',
        rubric: [
          'Asks whether operating steps differ from the current type',
          'Links a new type to training and work instructions',
          'Asks who is accountable for readiness before go-live',
        ],
      },
      sayIt: 'Explain to a sustainability manager in 60 seconds why SF6 matters for grid operators and what replaces it.',
      terms: [
        { term: 'Panel', def: 'One cabinet in a switchgear row, for one feeder or transformer.' },
        { term: 'Air-insulated switchgear', def: 'AIS: air between the live parts insulates them; large.' },
        { term: 'Gas-insulated switchgear', def: 'GIS: live parts in a sealed tank of insulating gas; compact.' },
        { term: 'RMU', def: 'Ring main unit: compact MV switchgear in a secondary substation with two ring panels and a transformer panel.' },
        { term: 'SF6', def: 'Insulating gas with a very high greenhouse effect, being phased out in new MV switchgear.' },
        { term: 'Vacuum interrupter', def: 'Sealed bottle with a vacuum in which the contacts open and the arc goes out.' },
      ],
    },
    {
      id: 'eng.switchgear.automation',
      gist: 'Fault indicators and remote-controlled switches at a few key stations per ring can cut outages for most customers from one to two hours to minutes.',
      film: 'eng.switchgear.automation',
      title: 'Distribution automation',
      pre: [
        {
          q: 'A cable breaks and a neighbourhood has no power. In the past a technician drove past the secondary substations (transformer kiosks) to switch: that took one to two hours. Now an operator can switch a few kiosks remotely. How long do most homes wait now?',
          options: ['About a day, because the cable has to be repaired first', 'A few minutes, because nobody has to drive there', 'Just as long, because the technician still has to confirm it', 'Half an hour, because the operator has to go there'],
          answer: 'A few minutes, because nobody has to drive there',
          why: 'The operator isolates the broken stretch and feeds the rest from the other side. The homes on the broken stretch wait longer: someone still has to come out for them.',
        },
      ],
      parts: [
        {
          id: 'remote',
          title: 'Remote operation',
          teach: [
            'Without automation, a technician drives from station to station, reads the indicators and switches by hand: one to two hours without power for most customers.\n\nDistribution automation means remote control and monitoring of the MV grid. Some secondary substations get a remote-controlled switch: a motor-driven load-break switch that the control room can open and close over a communication link. The operator sees where the fault is and switches in minutes.',
          ],
          why: [
            'A switch with a motor can be operated by a signal, without anyone having to go there. The operator sees through the link where the fault is and sends the order within minutes, while a technician first has to drive.',
          ],
          simpler: [
            'Think of a barrier at a car park. Without remote control someone has to walk over to open it. With a button in the office it opens immediately. It saves time at substations the same way: the operator switches from the control room, without a drive.',
          ],
          film: true,
          ask: ['r0'],
        },
        {
          id: 'indicators',
          title: 'Fault indicators',
          teach: [
            'A fault indicator lights up or sends a signal when fault current has passed it. Fault current flows from the source to the fault and no further, so the fault lies between the last indicator that saw it and the first that did not.\n\nIndicators that report to the control room save the drive to read them. Even without remote switching, that alone can save many minutes. How the control room handles the whole outage is in Grid operations and assets.',
          ],
          why: [
            'Fault current flows from the source to the fault and no further. Every indicator along the ring either saw that current or did not. The line between “seen” and “not seen” therefore points to the location of the fault.',
          ],
          simpler: [
            'Think of wet footprints in a corridor. They lead up to the spot where someone stopped. Follow the trail and you see where it ends. Indicators show in the same way how far the fault current came, and so between which stations the fault sits.',
          ],
          ask: ['r1'],
        },
        {
          id: 'selfheal',
          title: 'The self-healing ring',
          teach: [
            'A self-healing ring goes one step further: the system locates the fault, opens the switches around it and closes the open point by itself, often within a minute. It needs reliable communication, accurate network data and well-tested logic, so operators introduce it step by step.\n\nExperts argue about trust: some control rooms want an operator to confirm each step; others let the logic run.',
          ],
          why: [
            'The system follows the same steps as an operator, but as fixed rules and without waiting for a person. From the indicators’ reports it knows where the fault is, so it can operate the right switches directly.',
          ],
          simpler: [
            'Think of an autopilot. It notices by itself that something deviates and corrects immediately, without anyone stepping in. A self-healing ring does that in a fault: it finds the fault, switches around it and restores power. That is why you build it up step by step.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'keystations',
          title: 'Key stations and the business case',
          teach: [
            'Automating every station is too expensive. Operators choose a few key stations per ring, often two or three, where a remote-controlled switch splits the ring into sections.\n\nThat is a business case: cost per station against fewer customer minutes, the number of customers off times the minutes they are off, and less driving. Dutch customers lose power for around 20 to 25 minutes a year on average through unplanned outages (about 23 in 2025: 23.4, Netbeheer Nederland), and the regulator links part of the operators’ income to quality.',
          ],
          why: [
            'Every extra station divides the ring into smaller pieces, but the gain per station keeps shrinking while the cost stays the same. Most customer minutes are already saved with switches in the right places.',
          ],
          simpler: [
            'Think of a long hiking route with benches. The benches in the right places help most, because without them every stretch is far too long. Every extra bench helps less and costs the same. That is how a grid operator picks key stations in the places where they pay off most.',
          ],
          example: {
            kind: 'worked',
            text: 'A ring feeds 1,200 customers. Without automation, all are out for 90 minutes: 108,000 customer minutes in all. With remote switches in two key stations, the control room isolates the faulty section in 3 minutes: 1,000 customers are back after 3 minutes and 200 stay out for 90 minutes.\n\nThat is 3,000 customer minutes for the first group and 18,000 for the rest: 21,000 customer minutes in all, about 80% less, from two upgraded stations.',
          },
          ask: ['r2'],
        },
        {
          id: 'practice',
          title: 'What goes wrong on site',
          teach: [
            'On site you see a small cabinet in the station with a modem, a battery and the motor drive on the switch.\n\nTypical failures: batteries that are flat when needed, communication that drops during storms, network data that do not match reality. A sharp question: “Which rings cause the most customer minutes, and where would one remote switch help most?”',
          ],
          why: [
            'Remote control depends on a chain of parts: communication, power supply and motor. If a single link goes quiet, it does not work, precisely in a storm or fault, when you need it.',
          ],
          simpler: [
            'Think of a smoke detector. It only works if its battery is full, and you only notice it was empty when there is a fire. A remote-controlled station is like that: the battery, the modem and the motor must work at the moment they are needed.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “The fault indicators show it’s between 6 and 7. I’ve switched it out remotely, most of them are back.”',
      recall: [
        {
          q: 'A power cable is broken. Part of the homes were switched back on remotely; the rest still have no power. So a planner wants to call off the technicians. What do you say?',
          options: ['Good idea: most homes have power, so the cable can stay as it is', 'Don’t: the other secondary substations are switched by hand, and the cable needs repair', 'Good idea: the remaining secondary substations can be switched remotely later', 'Don’t: remote switching holds briefly, so the technicians must lock it'],
          answer: 'Don’t: the other secondary substations are switched by hand, and the cable needs repair',
          why: 'Remote switching works only in secondary substations (transformer kiosks) with a motor on the switch. In the others a technician has to do it by hand. And as long as the cable is broken, there is no reserve if something else goes wrong.',
        },
        {
          q: 'A cable with ten transformer kiosks has a short circuit. A lamp in a kiosk lights up if a huge current has passed. In kiosks 1 to 5 it is lit, in 6 to 10 not. Where do you look?',
          options: ['In kiosk 1, where the first lamp is lit', 'In kiosk 10, at the end of the cable', 'In the cable between kiosk 5 and kiosk 6', 'In the cable between kiosk 1 and kiosk 5'],
          answer: 'In the cable between kiosk 5 and kiosk 6',
          why: 'The large current runs from the substation to the short circuit and no further. It passed up to kiosk 5, but not kiosk 6. So the technician does not have to check every kiosk. Such a lamp is called a fault indicator, and such a kiosk a secondary substation.',
        },
        {
          q: 'Twenty secondary substations (transformer kiosks) hang on one power cable. The grid operator makes just three of them suitable for remote switching. Why not all twenty?',
          options: ['The other kiosks would have to get a new cable first', 'Remote switching works best in kiosks far from the substation', 'A fault indicator in the others already does the same job', 'Three well-chosen kiosks already give most of the benefit'],
          answer: 'Three well-chosen kiosks already give most of the benefit',
          why: 'With three switching points you already cut the cable into pieces, so most homes quickly get power again. A fourth or fifth saves less and less time, but costs as much. A fault indicator points to the fault but switches nothing.',
        },
        {
          lintOk: 'Relays and ring logic are easily confused: the logic acts after the protection and does not replace it.',
          q: 'A grid operator has a power cable that “heals” itself after a short circuit. A customer thinks the cable repairs itself. What does the system really do?',
          hint: 'Switching can be done remotely. Can a hole in a cable be closed remotely too?',
          options: ['It isolates the broken stretch and feeds the rest, often within a minute', 'It makes the broken stretch of cable whole again, without a technician', 'It switches off cables that get too hot before they break', 'It calls a technician and sends him to the broken stretch'],
          answer: 'It isolates the broken stretch and feeds the rest, often within a minute',
          why: 'Such a self-healing ring does the switching that an operator would otherwise do: it finds the fault, opens the switches around it and feeds the rest from the other side. A technician still has to repair the cable itself.',
        },
        {
          q: 'A grid operator wants homes to have power back sooner after a cable fault. The plan contains four terms. Which explanation goes with which term?',
          kind: 'match',
          pairs: [
            ['Remote-controlled switch', 'Switch with a motor, which you operate from the control room'],
            ['Fault indicator', 'Lamp or message: a very large current passed here'],
            ['Self-healing ring', 'Cable whose broken stretch is isolated automatically'],
            ['Customer minutes', 'Number of customers without power, times the minutes it lasts'],
          ],
          why: 'The first three make the outage shorter. Customer minutes measure whether that works: 1,000 homes waiting 10 minutes are 10,000 customer minutes.',
        },
      ],
      practice: [
        {
          q: 'A power cable can be fed from two sides; normally one switch in the middle is open: the open point. Now a short circuit occurs. An automatic system solves it. In what order?',
          kind: 'order',
          items: [
            'It finds which stretch the short circuit is in',
            'It opens the switches on both sides of that stretch',
            'It closes the switch in the middle, so the rest get power',
          ],
          why: 'If the system closes the middle switch too early, it feeds the short circuit again and the healthy half goes out too. That is why the broken stretch is taken out first.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. The team wants to install remote switches in 500 secondary substations next year, chosen “where installation is easiest”.',
        ask: 'What do you ask about the selection?',
        model: 'Which rings cause the most customer minutes today, and where in those rings would a switch point split them best? Easy installation is nice, but the benefit sits in rings with many customers, frequent faults and long travel times. Can we rank the candidates on expected customer minutes saved per euro, and then check installability?',
        rubric: [
          'Asks for outage data per ring',
          'Links the choice to customers, fault frequency and travel time',
          'Proposes ranking on benefit per euro before ease of installation',
        ],
      },
      sayIt: 'Explain to a finance manager in 60 seconds why a few remote switches in the MV grid can cut outage time so much.',
      terms: [
        { term: 'Distribution automation', def: 'Remote control and monitoring of the MV grid.' },
        { term: 'Remote-controlled switch', def: 'Motor-driven load-break switch that the control room opens and closes over a communication link.' },
        { term: 'Fault indicator', def: 'Device that shows or reports whether fault current has passed it.' },
        { term: 'Self-healing ring', def: 'A ring that locates, isolates and restores faults automatically.' },
        { term: 'Customer minutes', def: 'Number of customers off × minutes without power.' },
      ],
    },
    {
      id: 'eng.switchgear.substation',
      gist: 'Protection depends on the station battery and an intact trip circuit; if those have failed silently, a fault takes down a whole busbar section.',
      title: 'Inside the substation: busbars, couplers and the battery',
      pre: [
        {
          q: 'Because of a storm a substation itself has no mains power. An hour later a short circuit occurs on a cable. The circuit breaker of that cable still opens by itself. Where does the energy for the signal come from?',
          options: ['From the short circuit: the large current pushes the breaker open', 'From a battery in the station, kept ready for such moments', 'From a technician, who drives to the station with a generator', 'From the solar panels on the homes, which send power back'],
          answer: 'From a battery in the station, kept ready for such moments',
          why: 'Normal power often fails just when there is a fault. That is why the relays (measuring boxes) and the coils that open the breakers (trip coils) run on their own battery. It is always kept charged.',
        },
      ],
      parts: [
        {
          id: 'rails',
          title: 'Busbars and incomers',
          teach: [
            'An HV/MV substation steps high voltage, for example 150 kV, down to 10 or 20 kV for the MV feeders. Its heart on the MV side is the busbar: the thick conductor in a station that all incoming and outgoing circuits connect to.\n\nTransformers feed the busbar through their own breakers, the incomers; every feeder leaves through its own panel. A large station has its busbar in sections, so one fault or one job does not take everything out.',
          ],
          why: [
            'A busbar is a single electrical point: a fault on it hits everything connected to it. Dividing the busbar into sections keeps a fault or a job limited to one section.',
          ],
          simpler: [
            'Think of a power strip with everything plugged into it. If it fails, everything fails. With separate power strips in different rooms a failure only affects part of the appliances. The sections of a busbar likewise limit the consequences of a fault or of maintenance.',
          ],
          ask: ['r5'],
        },
        {
          id: 'couplers',
          title: 'Bus coupler and switching station',
          model: { id: 'eng.switchgear.substation.couplers', after: 0 },
          teach: [
            'Two sections are joined by a bus coupler: a panel with a breaker that connects or separates them. Open, each section has its own transformer, which keeps the fault level down. Closed, both transformers share the load, and if one trips the other carries on.\n\nSome stations have a double busbar: two parallel busbars, so each feeder can be moved from one to the other, for maintenance without an outage. Between substation and ring, some operators have switching stations: MV-only stations with breakers that split long feeders.',
          ],
          why: [
            'With the coupler open, two sections stand apart, each with its own sources. With it closed they are one electrical whole. That shares load and reserve, but also the fault current.',
          ],
          simpler: [
            'Think of two halls with a sliding wall between them. An open bus coupler is the wall closed: each hall has its own audience and sound. A closed coupler is the wall open: the crowd spreads over both halls, but the noise from one hall is then heard in the other.',
          ],
          ask: ['r1'],
        },
        {
          id: 'battery',
          title: 'The station battery',
          teach: [
            'Everything that protects runs on DC from the station battery, often 110 V, with a charger on the AC supply. It feeds the relays, the trip coils that open the breakers, and the remote control link. That way the protection still works when a fault has taken the AC away, which is exactly when it is needed.\n\nThe battery is sized for hours of standing load plus the trip pulses at the end.',
          ],
          why: [
            'A fault can take away the AC voltage, exactly when the protection must work. A battery supplies DC voltage itself, even when the grid is gone. That is why everything that must switch hangs on it.',
          ],
          simpler: [
            'Think of a torch in the drawer for a power cut. It works precisely when the lights go out, because it has its own battery. The station battery is likewise the protection’s own reserve light: relays and trip coils run on it when the AC voltage disappears.',
          ],
          ask: ['r0', 'r2'],
        },
        {
          id: 'tripcircuit',
          model: { id: 'eng.switchgear.substation.tripcircuit', after: 0 },
          title: 'Trip circuit and the failure chain',
          teach: [
            'A breaker only opens if its trip circuit, the wiring from relay to trip coil, is intact. A loose wire or a burnt coil shows nothing in normal service. Trip circuit supervision sends a small current through it all the time and alarms when it is broken.\n\nThe failure chain is quiet: battery flat or trip circuit broken, feeder fault, breaker does not open. Then the backup protection upstream trips the transformer incomer, and a whole busbar section is out instead of one feeder.',
          ],
          why: [
            'A loose wire or burnt-out coil breaks the chain without anything changing. The supervision therefore keeps sending a small current through it, and an alarm follows as soon as that current stops.',
          ],
          simpler: [
            'Think of a string of fairy lights. A loose piece of wire you only notice when you switch it on. With a small test light that keeps running along you see it immediately. Trip circuit supervision works like that: a small current keeps flowing along and raises an alarm when it stops.',
          ],
          example: {
            kind: 'faded',
            text: 'At a 150/10 kV substation, a feeder fault is cleared not by the feeder breaker but after 1.1 s by the transformer incomer: 14 feeders and 9,000 customers are out for 40 minutes. The event log shows a “DC fault” alarm for the station battery that started three weeks earlier and was acknowledged daily in the control room.',
            ask: 'What probably happened, and what do you ask?',
            reveal: 'Likely the battery or its supply was too weak to trip the feeder breaker, so the backup protection on the incomer cleared the fault, later and wider: selectivity lost through the DC system, not the settings.\n\nAsk: why was a DC alarm acknowledged for three weeks without a work order? Who owns DC alarms, and what priority do they get? Are other stations showing the same alarm now? Is trip circuit supervision fitted and connected here? And how did the event count in the outage figures: 360,000 customer minutes from one quiet alarm.',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'practice',
          title: 'Batteries and alarms in practice',
          teach: [
            'On site you see a separate battery room or cabinet, a charger with alarm lights, and relays that show “trip circuit healthy”. Many operators test batteries yearly with a load test.\n\nTypical failures: a charger alarm that has been on for weeks, batteries past their life, a trip circuit alarm switched off because it kept flickering. Experts argue about duplicating batteries and trip coils in MV stations; HV stations usually have two. A sharp question: “When was the station battery last load-tested, and who sees its alarms?”',
          ],
          why: [
            'An alarm from the battery or the trip circuit says the protection no longer works for certain, even if everything looks normal. Leaving the alarm on leaves you without certainty. That is why it needs an owner and a priority.',
          ],
          simpler: [
            'Think of the story of the boy who kept crying “wolf”. Nobody was alarmed any more when a wolf really came. A charger alarm that stays on for weeks works like that: it seems ordinary by now, while it says the protection can no longer be trusted.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “The feeder breaker never got the trip. The station battery was gone, so the incomer took the whole section out.”',
      recall: [
        {
          q: 'In a substation there is a battery that keeps the protection working when normal power fails. A new station gets one too. What must the battery be big enough for?',
          hint: 'Ask what in the station depends on this battery, and in which situation it gets no help from elsewhere.',
          options: ['To give the homes in the neighbourhood power for a few hours', 'To run the protection for hours and then still open breakers', 'To open a breaker once, a few seconds after the failure', 'To start the large transformer again after the outage'],
          answer: 'To run the protection for hours and then still open breakers',
          why: 'An outage can last hours. All that time the relays (measuring boxes) and the remote link use a little power. If a short circuit comes at the end, enough must be left to open circuit breakers. Such a battery cannot feed a neighbourhood.',
        },
        {
          q: 'A substation has two transformers, each for its own half of the neighbourhood. Between the halves sits a switch: the bus coupler. It is now closed, so the halves are connected to each other. What happens if one transformer fails?',
          options: ['Both halves go out, because the coupler passes on the fault', 'One half goes out, because the other transformer has a half of its own', 'The other transformer then also feeds its half of the neighbourhood', 'The station battery takes over the work'],
          answer: 'The other transformer then also feeds its half of the neighbourhood',
          why: 'With the coupler closed the two halves are joined. If one transformer fails, the other carries on, provided it has enough power. With the coupler open, that half does go out. The price of closed: in a short circuit they both supply current, so it gets heavier.',
        },
        {
          q: 'A substation has a battery for when normal power fails. What runs on that battery?',
          hint: 'Which devices have to work at the very moment something goes wrong?',
          options: ['The relays and coils that switch off short circuits', 'The large transformer and the fans that cool it', 'The computers at the grid operator’s office', 'The meters used to bill customers'],
          answer: 'The relays and coils that switch off short circuits',
          why: 'On the battery is whatever must work in a fault: the relays (measuring boxes) that see the short circuit, the trip coils that open the circuit breaker, and the link with the control room. The transformer and the computers need far too much power or have their own supply.',
        },
        {
          q: 'In a short circuit a measuring box (relay) has to open a large breaker through a wire. A tiny current runs through it day and night. One day an alarm goes off, without a short circuit. What is going on?',
          hint: 'The tiny current no longer flows. What could then be wrong with the wire?',
          options: ['The homes use too much power for the breaker', 'The breaker has been used too often and must be replaced', 'A short circuit is coming, and the relay senses it beforehand', 'The wire is loose somewhere, so the breaker would not open'],
          answer: 'The wire is loose somewhere, so the breaker would not open',
          why: 'Otherwise you notice a loose wire when things go wrong: in a short circuit the breaker then stays closed. The tiny current no longer flows, and that sets off the alarm. So you can fix the wire in time. This is called trip circuit supervision.',
        },
        {
          q: 'You walk through a large substation with an engineer. He points out four things. Which explanation goes with which thing?',
          kind: 'match',
          pairs: [
            ['Busbar', 'Thick metal conductor that all cables and transformers connect to'],
            ['Bus coupler', 'Switch that connects or separates two halves of a station'],
            ['Station battery', 'Supply for the protection when normal power fails'],
            ['Trip circuit supervision', 'Tiny current that raises an alarm when the wire to a circuit breaker is loose'],
          ],
          why: 'The first two are about the large current to the neighbourhood. The last two make sure a breaker really opens in a short circuit: there must be energy and the wire must be intact.',
        },
        {
          q: 'In a substation all cables come together on one long metal conductor, the busbar. A large station cuts that busbar into pieces with switches in between. Why?',
          options: ['Then the large station needs fewer transformers than before', 'Then a short circuit on the busbar gets heavier and is seen sooner', 'Then a fault on the busbar does not black out the whole neighbourhood', 'Then the pieces of busbar can get different voltages from the transformers'],
          answer: 'Then a fault on the busbar does not black out the whole neighbourhood',
          why: 'If something goes wrong on one piece, or someone has to work on it, you open the switch and the rest keeps supplying. With one continuous busbar the whole station would be down.',
        },
      ],
      practice: [
        {
          q: 'In a substation a wire to a circuit breaker has come loose unnoticed. Later that ends in a large outage. Put in order what happens.',
          kind: 'order',
          items: [
            'The wire to the breaker comes loose and nobody notices',
            'Weeks later a short circuit occurs on one cable',
            'The breaker of that cable does not open',
            'The protection above it steps in and switches off the transformer',
            'All cables on that transformer are without power',
          ],
          why: 'Without the loose wire one cable would have gone out. Now a breaker higher up had to do it (backup protection), and that one switches off much more. You find such a hidden defect only by testing or monitoring.',
        },
      ],
      situation: {
        scene: 'You’re helping a regional grid operator cut its alarm load in the control room: 4,000 alarms a day. A team lead proposes to suppress all “DC” and “trip circuit” alarms from substations, “because they’re mostly flickering and nobody acts on them anyway”.',
        ask: 'What do you ask?',
        model: 'Those alarms tell us whether the protection can still trip; suppressing them removes the only sign before a fault. Why do they flicker: bad contacts, ageing batteries, a wrong threshold? I’d rather fix the cause per station and route the real ones to a work order with a set priority. Can we pull the list of stations with the most of these alarms?',
        rubric: [
          'Explains what DC and trip circuit alarms protect',
          'Asks for the cause of the flickering instead of suppressing',
          'Proposes a route from alarm to work order with priority',
        ],
      },
      sayIt: 'Explain to a control room manager in 60 seconds why a flat station battery can turn one feeder fault into a whole-station outage.',
      terms: [
        { term: 'Busbar', def: 'The thick conductor in a station that all incoming and outgoing circuits connect to.' },
        { term: 'Bus coupler', def: 'A panel with a breaker that connects or separates two busbar sections.' },
        { term: 'Switching station', def: 'An MV-only station with breakers that splits long feeders, between substation and ring.' },
        { term: 'Station battery', def: 'The DC supply, often 110 V, that keeps relays, trip coils and remote control working without AC.' },
        { term: 'Trip circuit supervision', def: 'A small constant current through the trip circuit that alarms when the circuit is broken.' },
      ],
    },
    {
      id: 'eng.switchgear.sf6',
      gist: 'The F-gas regulation sets a date per voltage for new switchgear without F-gases; what is installed may stay, so you manage a mixed fleet.',
      title: 'Phasing out SF6 across a fleet',
      pre: [
        {
          q: 'It is 2026. For a new 10,000-volt secondary substation (transformer kiosk) a grid operator wants to buy a switchgear panel with SF6, a very strong greenhouse gas. Is that still allowed in Europe?',
          hint: 'Look at the year and think of what Europe wants with strong greenhouse gases.',
          options: ['Yes, if he reports yearly how much gas is inside', 'Yes, until 2030, when the panel ban starts', 'No, and the panels already in place go too', 'No, apart from a few narrow exceptions'],
          answer: 'No, apart from a few narrow exceptions',
          why: 'Since 1 January 2026 a European law bans new panels with such gases up to 24,000 volts. For higher voltages the ban starts later, for example in 2030. Panels already in place may stay. One exception is a panel that was already ordered before 11 March 2024.',
        },
      ],
      parts: [
        {
          id: 'dates',
          title: 'Dates per voltage level',
          teach: [
            'The F-gas Regulation (EU) 2024/573 sets dates by voltage for putting new switchgear with F-gases into service. MV up to 24 kV: from 1 January 2026. Above 24 up to 52 kV: from 1 January 2030. HV from 52 up to 145 kV: from 2028, and above 145 kV (or above 50 kA) from 2032, for gases with a GWP of 1 or more.\n\nGWP, global warming potential, compares a gas with CO2 over 100 years: CO2 is 1, SF6 about 23,500.',
          ],
          why: [
            'The rules follow what is technically possible: good alternatives already exist for lower voltages, but not yet for the highest. That is why the ban date comes later as voltage rises and the device is heavier and harder to replace.',
          ],
          simpler: [
            'Think of the ban on plastic straws. Where a good alternative exists, the ban starts earlier; for heavy uses where no good replacement exists yet, it follows later. The date for SF6 likewise rises with the voltage of the installation.',
          ],
          ask: ['r1', 'r2', 'c1'],
        },
        {
          id: 'exceptions',
          title: 'The narrow exceptions',
          teach: [
            'The exceptions are narrow. Switchgear ordered (contract signed) before 11 March 2024 may still be installed, with proof. Extensions that avoid replacing a whole board, and repairs with the same gas and amount, are allowed.\n\nThe tender exemption: if a tender finds no or only one supplier of a suitable F-gas-free design, an F-gas with a GWP below 1,000 is allowed for two years. The operator informs the ILT, the Dutch environment and transport inspectorate, which must also hear of every new F-gas MV unit up to 24 kV.',
          ],
          why: [
            'A ban with no exceptions would halt orders and projects already under way. The exceptions are narrow and require proof: what was already ordered, and what cannot be had anywhere else. That keeps the rule firm but workable.',
          ],
          simpler: [
            'Think of a hand-in deadline for an assignment. Anyone who was already under way before the deadline, or can prove the material could not be had anywhere, gets an extension. Without proof the deadline simply applies. The exceptions to the ban work like that.',
          ],
          example: {
            kind: 'faded',
            text: 'A project at Enexis builds a new 20 kV ring for a business park in 2027. The supplier of the SF6-free 24 kV RMU quotes 40 weeks delivery. In the warehouse stand 12 SF6 RMUs left over from an older framework contract. The project lead proposes to use those to keep the date.',
            ask: 'May that, and what do you ask?',
            reveal: 'Possibly, but only if those units were ordered before 11 March 2024 and that can be proven, for example with the order and delivery papers; otherwise putting them into service is banned since 2026. If they qualify, putting them into service must still be reported to the ILT.\n\nAsk: when exactly were they ordered, and under which contract? Does using them add another type to the region’s installed base, with its own training? What do 12 extra SF6 units mean for leaks and gas recovery over 40 years? And is the 40-week delivery the real limit, or can the job be phased?',
          },
          ask: ['r4'],
        },
        {
          id: 'installed',
          title: 'What is installed may stay',
          teach: [
            'The installed fleet may stay. But from 1 January 2035 servicing must in principle use recycled SF6: gas recovered from old equipment and cleaned, not newly made gas. So every unit taken out must be emptied by certified technicians, and the gas counted.\n\nFor a grid operator this is a decades-long programme: tens of thousands of SF6 units remain in service, while every new station is SF6-free.',
          ],
          why: [
            'The gas is sealed inside the installation, so what already stands only pollutes when it leaks. Tearing everything out would cost more than it gains. That is why the law mainly regulates maintenance and recovery: that keeps the gas inside.',
          ],
          simpler: [
            'Think of an old refrigerator with coolant gas in it. As long as it stays sealed, the gas does no harm. Only when it is scrapped must someone remove the gas properly. Old SF6 installations are like that: they may stay, but the gas must stay inside and be returned properly.',
          ],
          ask: ['r3'],
        },
        {
          id: 'mixed',
          title: 'A mixed fleet',
          teach: [
            'The transition creates a mixed fleet: SF6, vacuum with dry air, solid-insulated, and old Magnefix in one region, often in one ring. Each type has its own operating steps, spare parts and training. More types means more chances of a wrong step.\n\nAlternatives differ too. Vacuum with dry air is larger at higher voltages; gas mixtures with fluoronitriles have a much lower GWP than SF6, but are still F-gases and so out for new MV up to 24 kV.',
          ],
          why: [
            'Each type has its own parts, operating sequence and safety rules. Whoever manages several types in one region has to remember and support all that difference. That is where the chance of a wrong action comes from.',
          ],
          simpler: [
            'Think of a bunch of keys that look almost the same. The more different keys, the greater the chance you pick the wrong one. A region with many types of installation is like that: each type has its own steps, and a wrong step lies in wait.',
          ],
          ask: ['r5'],
        },
        {
          id: 'register',
          title: 'Order and register',
          teach: [
            'Experts argue about the order of replacement. Some say: only replace SF6 units at end of life, because their leak rate is low. Others say: first the leaking units and types with known issues, because one leak can equal tonnes of CO2.\n\nTypical failure: no reliable register of how much gas is where, so leaks and recovery cannot be checked. A sharp question: “Do we know, per station, how much SF6 is installed and how much we topped up last year?”',
          ],
          why: [
            'You cannot see leaks: the gas is colourless and odourless, and a leak is small. Only a register of what was in and what was topped up shows the difference. Without a register there is nothing to measure against.',
          ],
          simpler: [
            'Think of a society’s cash book. Whoever does not record what goes in and what comes out does not see that money is leaking away. An SF6 leak can only be found if you know per station how much gas should be there and what has been topped up.',
          ],
          ask: ['r0', 'c0'],
        },
      ],
      said: 'What engineers say: “Those units in the warehouse were ordered in 2023, we have the papers. Otherwise they stay there.”',
      recall: [
        {
          q: 'A grid operator has thousands of switchgear panels with the greenhouse gas SF6. Management asks how much leaked away last year. Nobody knows. What do you need to be able to say?',
          options: ['Per panel the type and the date of the last check', 'Per panel the amount of gas and the year it was built', 'Per type the leak percentage that the maker states', 'Per panel the amount of gas and what was topped up'],
          answer: 'Per panel the amount of gas and what was topped up',
          why: 'What you have to top up leaked away earlier. With a list per panel you add that up and also see which panels they are. A percentage from the maker is useful for a first estimate, but misses exactly the few panels that leak a lot.',
        },
        {
          q: 'A grid operator plans a 30,000-volt station. New switchgear panels with strong greenhouse gases have been banned since 2026 up to 24,000 volts. Until when may he still bring them into use at 30,000 volts?',
          options: ['Until 2026, the same date as for lower voltage', 'Until 2030, because for higher voltage it is later', 'Until 2035, the date in the rules for maintenance', 'Without an end date, because the ban stops at 24,000 volts'],
          answer: 'Until 2030, because for higher voltage it is later',
          why: 'For higher voltages manufacturers got more time to make panels without such gases. From 24,000 to 52,000 volts the ban starts on 1 January 2030. In 2035 something else changes: the gas you may use for maintenance.',
        },
        {
          q: 'You compare two switchgear panels with different gases. The brochure gives “GWP 23,500” for one gas and “GWP 1” for the other. What does that figure say?',
          hint: 'Why does Europe want to get rid of such gases? That is what this figure is about.',
          options: ['How long a kilo of gas stays in the air, compared with CO2', 'How well the gas holds back current, compared with air', 'How strongly a kilo of gas warms the climate, compared with CO2', 'How toxic a kilo of gas is to people, compared with CO2'],
          answer: 'How strongly a kilo of gas warms the climate, compared with CO2',
          why: 'CO2 is the yardstick and has GWP 1. A kilo of gas with GWP 23,500 warms the climate over a hundred years as strongly as 23,500 kilos of CO2. How long the gas stays around is part of that, but is not the number itself. How well it insulates is a separate matter.',
        },
        {
          q: 'A grid operator still has thousands of switchgear panels with the greenhouse gas SF6. In 2035 the European rules get stricter. What does that mean for panels that are already there?',
          options: ['They may stay; topping up must in principle be with reused gas', 'They must be gone and replaced before 1 January 2035', 'They may stay in place, but may no longer be switched', 'Nothing changes, because the rules are about new panels'],
          answer: 'They may stay; topping up must in principle be with reused gas',
          why: 'They do not have to go. But making new SF6 for maintenance stops in principle: you use gas that was taken out of old panels and cleaned. So it is smart to start collecting and counting that gas now.',
        },
        {
          q: 'Europe is banning strong greenhouse gases in new switchgear panels step by step. A summary of the rules contains four items. Which explanation goes with which item?',
          kind: 'match',
          pairs: [
            ['Above 24 up to 52 kV', 'New panels with such gases are banned from 1 January 2030'],
            ['GWP', 'How strongly a gas warms the climate, compared with CO2'],
            ['Ordered before 11 March 2024', 'May still be installed, if you can prove the date'],
            ['Tender exemption', 'For two years a weaker greenhouse gas is still allowed, if almost nobody offers a panel without such gas'],
          ],
          why: 'The higher the voltage, the later the ban usually starts. The exceptions are narrow: you have to show that you had already ordered, or that there was no suitable supplier or just one.',
        },
        {
          q: 'In one neighbourhood three kinds of switchgear panel stand side by side: old ones with resin, panels with gas and new ones with a vacuum tube. A technician finds something different in each secondary substation (transformer kiosk). Which risk grows because of that?',
          options: ['That the neighbourhood loses more power in the cables', 'That the new panels start leaking gas', 'That he makes a wrong switching move', 'That a short circuit in the neighbourhood gets heavier'],
          answer: 'That he makes a wrong switching move',
          why: 'Each kind has its own steps for safe switching. Someone used to one can skip or swap a step on another. Spare parts and training differ per kind too.',
        },
      ],
      practice: [
        {
          q: 'A grid operator has 5,000 panels containing the greenhouse gas SF6 and can replace 200 this year. For each it knows type, age, amount of gas and number of top-ups. Which is it best to replace first for the climate?',
          kind: 'best',
          options: ['The oldest panels, because they will start leaking first', 'The panels topped up often, because they already leak', 'The panels with the most gas, because the most can escape', 'The panels of a type that leaks more, because they are next'],
          answer: 'The panels topped up often, because they already leak',
          close: 'The panels of a type that leaks more, because they are next',
          why: 'Topping up means that gas has leaked away, and that goes on as long as the panel stays. A type with known problems is a good second: you start there if no panel has been topped up yet. A tight panel does the climate no harm, even if it is old or holds a lot of gas.',
        },
        {
          q: 'Europe bans strong greenhouse gases in new switchgear panels. Not everything at once: each voltage has its own date. Put the groups from the earliest to the latest date.',
          kind: 'order',
          items: [
            'Up to 24,000 volts: the grid in neighbourhoods',
            'From 52,000 to 145,000 volts: the grid between cities',
            'From 24,000 to 52,000 volts: a small group in between',
            'Above 145,000 volts: the heaviest lines',
          ],
          why: 'The years are 2026, 2028, 2030 and 2032. Watch the second and third: the small middle group comes later than the higher voltage above it. The heaviest panels are the hardest to make without such gases.',
        },
      ],
      situation: {
        scene: 'You’re at Stedin in a steering group on the SF6 programme. Finance proposes to replace SF6 RMUs only at the end of their life, “because the law allows it and early replacement destroys value”.',
        ask: 'What do you ask?',
        model: 'Is that true for every unit? Do we know which units and types leak, and how much we topped up per station? One leaking unit can weigh more in CO2 than hundreds of tight ones, so a risk-based order may beat pure end of life. And what does the mixed fleet cost us in training and errors? Can we rank by leak record, type issues and condition before we choose?',
        rubric: [
          'Asks for leak and top-up data per unit or type',
          'Weighs climate impact and operating risk against book value',
          'Proposes a risk-based order instead of one rule for all',
        ],
      },
      sayIt: 'Explain to a board member in 60 seconds what the F-gas Regulation means for a grid operator’s switchgear over the next ten years.',
      terms: [
        { term: 'F-gas Regulation', def: 'EU Regulation 2024/573 that phases out fluorinated gases, including in new switchgear by voltage level.' },
        { term: 'GWP', def: 'Global warming potential: how strongly a gas warms the climate over 100 years compared with CO2 (CO2 = 1, SF6 about 23,500).' },
        { term: 'Tender exemption', def: 'Temporary permission to use an F-gas with GWP below 1,000 when a tender shows no real F-gas-free supply.' },
        { term: 'Recycled SF6', def: 'SF6 recovered from old equipment and cleaned, required for servicing from 2035.' },
        { term: 'Mixed fleet', def: 'Several switchgear types side by side in one region or ring, each with its own steps, parts and training.' },
      ],
    },
    {
      id: 'eng.switchgear.protection',
      gist: 'Protection is instrument transformers, a relay and a breaker; its settings are an engineering product that must be rechecked when the network changes.',
      film: 'eng.switchgear.protection',
      title: 'Protection relays, CTs and VTs',
      pre: [
        {
          q: 'A relay (a small measuring box) watches a cable carrying hundreds of amps. The relay itself can bear just a few amps. How does it still know how much current flows in the cable?',
          options: ['The current of the cable runs through the relay first', 'The smart meters at the customers send their use to the relay', 'A technician reads the current and types it in', 'A transformer around the cable turns it into a small current'],
          answer: 'A transformer around the cable turns it into a small current',
          why: 'Such a current transformer turns, say, 400 amps into 1 or 5 amps. If twice as much flows through the cable, the relay sees twice as much too. Meters and technicians are too slow for a short circuit.',
        },
      ],
      parts: [
        {
          id: 'chain',
          title: 'Transformers, relay and breaker',
          teach: [
            'A protection system has three parts. Measuring transformers scale the real values down to safe, standard values: a current transformer (CT) of 400/1 A turns 400 A in the cable into 1 A; a voltage transformer (VT) turns 10 kV into about 100 V.\n\nA protection relay compares these values with its settings. When it decides there is a fault, it sends a trip signal, and the circuit breaker opens.',
          ],
          why: [
            'A relay cannot handle hundreds of amperes or tens of thousands of volts, so measuring transformers convert those real values into small, safe signals with a fixed ratio. The relay decides, and the breaker supplies the force.',
          ],
          whyMore: [
            'A current transformer works like a transformer in reverse: the cable is one winding, the relay sits on another with many more turns. That makes the current on the relay side small. It must never be left open, because then the voltage rises dangerously high.',
          ],
          simpler: [
            'Think of a map. A whole city fits on a sheet, because everything is drawn smaller in the same ratio. A measuring transformer does that with current and voltage: the relay sees a small picture of the real value and can safely work with it.',
          ],
          film: true,
          ask: ['r0', 'c0'],
        },
        {
          id: 'overcurrent',
          title: 'Overcurrent in two stages',
          teach: [
            'Overcurrent protection trips when the current stays above a set value for a set time. Usually there are two stages: a lower setting with a delay, for overload and distant faults, and a high setting that trips almost instantly for heavy short circuits close by.\n\nThe lower setting must sit above the highest normal load and below the lowest fault current: the current of a fault at the far end of the feeder.',
          ],
          why: [
            'A cable tolerates a lot of current briefly and little current for long, because the heating depends on current and time. That is why a small overcurrent may wait, and a large short circuit must be cleared immediately.',
          ],
          simpler: [
            'Think of your hand above a hot hob. You can bear a little warmth for a long time, but the hotter it gets, the faster you pull away. The stages of the relay do the same: a small overcurrent may go on for a while, a heavy short circuit must go immediately.',
          ],
          example: {
            kind: 'worked',
            text: 'A 10 kV feeder has a maximum load of 300 A and the smallest fault current at the far end is 2,000 A. The CT is 400/1 A. The engineer sets the first stage at 450 A, 1.5 times the maximum load, with 0.5 s delay: on the relay side of that 400/1 A CT that is 1.125 A.\n\nThe second stage is set at 4,000 A, instantaneous. A fault at the far end (2,000 A) trips on stage one after 0.5 s; a fault near the substation (12,000 A) trips immediately on stage two.',
          },
          ask: ['r1'],
        },
        {
          id: 'earthfault',
          title: 'Earth fault protection and neutral',
          teach: [
            'Earth-fault protection looks at current leaking to earth, measured as the sum of the three phase currents, which is zero when all is well.\n\nHow large that current gets depends on how the network’s star point, the common point of the three windings at the transformer, is earthed. Dutch MV networks differ: some earth it through a resistor, others through a coil, or not at all. With a coil or no earthing the current is small, so relays must be sensitive, often directional: seeing which way it flows.',
          ],
          why: [
            'In a healthy network the three phase currents cancel each other: together they are zero. If current leaks to earth, that sum no longer adds up. How large the leak gets depends on how the star point is earthed.',
          ],
          whyMore: [
            'The earth-fault current closes through the star point and through the capacitance of the cables to earth. With a coil those two largely cancel, so little is left; a resistor instead lets a clear current flow.',
          ],
          simpler: [
            'Think of a tour bus. You count everyone getting on, and at arrival the same number must get off. If the count does not match, someone wandered off along the way. Earth-fault protection measures like that: what the three phases send out must come back through those same phases.',
          ],
          ask: ['r2'],
        },
        {
          id: 'settings',
          title: 'Settings and inverters',
          teach: [
            'Modern relays are digital: they also record events and fault currents, which helps after a trip. Settings are an engineering product with an owner and a version, like a drawing.\n\nA wrong setting causes either unwanted trips or, worse, no trip at all. When the network changes, the settings must be checked. The inverters of a solar or wind park feed some fault current of their own, which can hide part of a fault from a relay upstream.',
          ],
          why: [
            'A relay does exactly what its setting says. A setting that is too strict trips for no reason, one that is too loose misses a real fault. When the network changes, the old settings no longer fit.',
          ],
          simpler: [
            'Think of a motion sensor at a gate. Set too sensitive, it goes off for a cat; set too insensitive, it misses a real intruder. If the surroundings change, for example through a new hedge, you must set it again. A relay works like that.',
          ],
          ask: ['r3'],
        },
        {
          id: 'practice',
          title: 'Relays in the substation',
          teach: [
            'In the substation you see relays with small screens and LEDs in the panel doors, and test sockets where technicians inject current to check a relay. Many operators test relays every few years.\n\nExperts argue about how often digital relays, which check themselves, still need testing. Typical failure: a setting changed on site and never recorded. A sharp question: “Who owns these settings, and when were they last checked against the network?”',
          ],
          why: [
            'A relay sits behind a door and does nothing while all is well. Only testing shows whether it works in a fault. So technicians send current into it through test sockets to prove the chain responds.',
          ],
          simpler: [
            'Think of an evacuation drill in an office. Nobody knows whether the alarm and the routes work until you really try, so you practise on purpose, with a fake alarm. A technician tests a relay in the same way: they feed in a fake fault from outside and watch whether everything responds.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Check the relay settings after that solar park connects. The fault currents on that feeder have changed.”',
      recall: [
        {
          q: 'A relay (a small measuring box) has to keep an eye on the voltage of a 10,000-volt cable. You do not connect it directly, but through a transformer that turns it into 100 volts. Why?',
          hint: 'What would happen to a relay, and to whoever works on it, with 10,000 volts on it?',
          options: ['The relay can measure current but not voltage', 'The relay can take 10,000 volts, but technicians prefer to read 100 volts', 'The voltage swings, and the transformer makes it flat', 'The relay and the technician working on it would not survive 10,000 volts'],
          answer: 'The relay and the technician working on it would not survive 10,000 volts',
          why: 'The relay is built for low voltage, and people work on it. The voltage transformer makes the voltage a hundred times smaller. If the voltage on the cable swings, the 100 volts simply swings along: that is what you want to see.',
        },
        {
          q: 'On the busiest day 300 amps flow through a cable. In the weakest short circuit 900 amps flow. A relay (a small measuring box) must switch the cable off in a short circuit. At which current do you set it?',
          options: ['At 280 amps: then you are there in time', 'At 500 amps: between busy and short circuit', 'At 300 amps: equal to the busiest day', 'At 1,000 amps: then it does not go off for nothing'],
          answer: 'At 500 amps: between busy and short circuit',
          why: 'At 280 or 300 amps the neighbourhood can go dark on a busy day, with nothing broken. At 1,000 amps the relay does not see the weakest short circuit. So you have to be in between. This is called overcurrent protection.',
        },
        {
          q: 'A power cable with three wires is damaged and leaks a little current into the ground. The current in each wire stays far below the limit. How can the protection still notice the leak?',
          options: ['It measures whether there is still voltage between two wires', 'It measures how warm the cable gets on the outside', 'It adds up the three currents and does not get zero', 'It measures the resistance of the ground around the cable'],
          answer: 'It adds up the three currents and does not get zero',
          why: 'When all is well, the three currents cancel out: together they are zero. What leaks into the ground does not come back through the other wires, so the sum no longer adds up. That way this earth fault protection also finds a leak too small to stand out as too much current.',
        },
        {
          q: 'For years a power cable has been fed from one side, the substation. The protection is set for that. Now a solar farm is connected halfway. What has to happen to the protection?',
          options: ['Recalculate the settings, because the farm also supplies current in a short circuit', 'Nothing: the protection looks at the cable and not at what hangs on it', 'Remove it, because the farm has its own protection', 'Replace the circuit breaker with a heavier one, and leave the settings as they are'],
          answer: 'Recalculate the settings, because the farm also supplies current in a short circuit',
          why: 'In a short circuit current now comes from two sides. The substation then supplies a different share than was calculated. The protection may see a short circuit too late, or switch off while its own cable is healthy.',
        },
        {
          q: 'You are learning how a substation protects itself against short circuits. Four terms come up in the explanation. Which explanation goes with which term?',
          kind: 'match',
          pairs: [
            ['Current transformer', 'Turns hundreds of amps into a small current you can measure'],
            ['Voltage transformer', 'Turns thousands of volts into about 100 volts, so you can measure safely'],
            ['Overcurrent protection', 'Switches off when too much current flows for too long'],
            ['Neutral point', 'Point where the three windings of a transformer meet; how it is earthed decides how much current can flow into the ground'],
          ],
          why: 'The first two translate large values into small ones. The third decides what “too much” is, and how long it may last. The neutral point is no protection, but it does decide whether a leak into the ground is large or small, and so how sensitively you must measure.',
        },
      ],
      practice: [
        {
          q: 'A digger hits a cable and suddenly far too much current flows. Within a second the cable has been switched off. Put in order what happens in the substation.',
          kind: 'order',
          items: [
            'A current transformer turns the large current into a small measuring current',
            'The relay, a measuring box, compares it with the limit that was set',
            'The relay sends a signal: switch off',
            'The circuit breaker opens and the current stops',
          ],
          why: 'Measure, compare, give the order, carry it out. If one step fails, the current keeps flowing. That is why a grid operator tests all of them and not just the breaker.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator. After a feeder tripped unexpectedly twice in a month without any visible fault, the planner wants to know “if we can just set the relay a bit higher”.',
        ask: 'What do you ask?',
        model: 'What did the relay record at those trips: which stage, what current, and what was the load at that moment? If load has grown, the setting may be too close to normal load; but raising it blindly could mean a real fault far down the feeder is no longer seen. Who owns the settings, and can they review it against the current minimum fault current?',
        rubric: [
          'Asks for the relay’s recorded event data',
          'Recognises the risk of a setting that no longer sees real faults',
          'Involves the owner of the settings for a proper review',
        ],
      },
      sayIt: 'Explain to a non-technical manager in 60 seconds how a protection relay knows when to trip a breaker.',
      terms: [
        { term: 'Current transformer', def: 'CT: scales high currents down to 1 or 5 A for relays and meters.' },
        { term: 'Voltage transformer', def: 'VT: scales high voltages down to about 100 V.' },
        { term: 'Protection relay', def: 'Device that compares measured current and voltage with its settings and sends the trip signal to the breaker.' },
        { term: 'Overcurrent protection', def: 'Trips when current stays above a set value for a set time.' },
        { term: 'Earth-fault protection', def: 'Trips on current leaking to earth, seen as the sum of the three phase currents.' },
        { term: 'Star point', def: 'The common point of the three windings of a transformer; how it is earthed sets the earth-fault current.' },
      ],
    },
    {
      id: 'eng.switchgear.selectivity',
      gist: 'Selectivity means only the protection closest to the fault trips, so as few customers as possible lose power.',
      film: 'eng.switchgear.selectivity',
      figure: 'eng.switchgear.selectivity',
      title: 'Selectivity',
      pre: [
        {
          q: 'A short circuit occurs in the low-voltage cable under one street. The grid is well designed. What switches off?',
          options: ['Only the fuse of that one cable', 'The secondary substation of the whole neighbourhood', 'All secondary substations on the same grid cable', 'The breaker in the large substation'],
          answer: 'Only the fuse of that one cable',
          why: 'That way only that street is without power. The fuse closest to the fault is the fastest. The other protection devices see the short circuit too, but wait a little longer. That is called selectivity.',
        },
      ],
      parts: [
        {
          id: 'nearest',
          title: 'Only the nearest one trips',
          teach: [
            'Selectivity means that only the protection closest to the fault trips, so as few customers as possible lose power. Everything upstream, closer to the source, stays on.\n\nA fault in a low-voltage (LV) street cable should blow that cable’s fuse in the secondary substation, not the transformer’s MV fuse, and certainly not the feeder breaker in the substation.',
          ],
          why: [
            'A fault current runs through every device between source and fault, so any of them could trip. Only the device right next to the fault keeps the rest of the network on. That device must therefore react.',
          ],
          simpler: [
            'Think of a bush with a diseased branch. You cut away that branch, not the whole bush, so the rest keeps growing. A fault is like that: only the protection closest to the fault may trip, otherwise far too much of the network goes out.',
          ],
          film: true,
          ask: ['r5'],
        },
        {
          id: 'grading',
          title: 'Time grading and the time step',
          teach: [
            'Time grading is the most common method for relays. The relay closest to the fault is set fastest; each relay upstream waits a little longer. In Dutch MV grids, graded relays sit in substations, switching stations and large customer stations; ordinary secondary substations have none.\n\nThe extra delay per step is the grading margin, typically 0.3 to 0.4 s. It covers the breaker’s opening time, the relay’s small run-on after the current stops, and measuring tolerances.',
          ],
          why: [
            'Relays above one another cannot confer, but they can wait. The relay close to the fault is the fastest; every relay above waits just long enough to let the one below do its job.',
          ],
          simpler: [
            'Think of a school where every class has its own teacher. A pupil with a problem goes to their own teacher. Only if that teacher is absent do they walk on to the teacher above. Every relay likewise waits just long enough for the relay below to have done its job.',
          ],
          ask: ['r1'],
        },
        {
          id: 'backup',
          title: 'Backup and its price',
          teach: [
            'Time grading also gives backup protection: if the nearest breaker fails to open, the next one upstream still clears the fault, just later and with more customers off.\n\nThe price is speed: the relay nearest the source waits longest, while faults there carry the highest current. Experts argue how far to push this; relays that talk to each other over a communication link can trip faster without losing selectivity.',
          ],
          why: [
            'A breaker can fail: a relay, battery or mechanism can let you down. If a second relay higher up waits slightly longer, the fault is cleared anyway. The price is that this relay waits longer.',
          ],
          simpler: [
            'Think of a skydiver with a reserve parachute. If the main canopy does not open, they pull the reserve: the landing is later and riskier, but they still reach the ground safely. Backup protection works like that: the next breaker up still does the job, but later.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'fuses',
          title: 'Coordinating fuses',
          teach: [
            'Fuses are graded by size and by their time-current curve: a graph of how fast a fuse or relay trips at each current. For general-purpose LV fuses of the same type, a rule of thumb is that the upstream fuse should be at least about 1.6 times the rating of the downstream one.\n\nBetween a station’s MV fuse and its LV fuses, engineers compare the curves to make sure the LV fuse goes first.',
            'Without selectivity, a small fault becomes a big outage: one bad street cable takes out a whole ring of 2,000 customers. Selectivity can also break when the network changes: a new feed point, a cable section moved to another ring, or larger fuses fitted “because they kept blowing”.\n\nA sharp question after a large outage: “Which device should have cleared this fault, and why didn’t it?”',
          ],
          why: [
            'Two fuses in series get the same fault current. The smaller one melts first, but only if the larger one is clearly heavier. If they are too close, their time curves overlap and both melt.',
            'Every fuse is matched to what its cable can take. A larger one is a fuse that melts later, so the fuse higher up blows first and a larger part of the network goes out.',
          ],
          simpler: [
            'Think of two alarm clocks. If you set them to almost the same time, you do not know which one rings first; you need a clear gap to be sure which goes ahead. Fuses must likewise differ enough, so that the smaller one always blows first.',
            'Think of a weak link in a chain. It breaks first and so protects the rest. Replace it with a stronger one and the chain breaks somewhere else, where the damage is bigger. It works like that with fuses that are made a size bigger again and again.',
          ],
          example: {
            kind: 'worked',
            text: 'A secondary substation feeds six LV cables, each with a 250 A fuse. A technician replaces a fuse that keeps blowing on one cable with a 400 A one. Months later, a fault on that cable does not blow the 400 A fuse fast enough; the MV fuse of the transformer blows first.\n\nResult: all six cables, 180 homes, lose power instead of 30. The fix: back to 250 A on that cable, and find out why it kept blowing, probably an overloaded cable that needs splitting or reinforcing.',
          },
          ask: ['r2', 'r4', 'c0'],
        },
      ],
      said: 'What engineers say: “Someone put a bigger fuse in and now it’s not selective. The transformer fuse goes first.”',
      recall: [
        {
          q: 'Three protection devices sit one after another on a long power cable. The last one switches off at once, the middle one waits a bit, the front one at the substation waits longest. That way as little as possible goes dark. What is the drawback?',
          options: ['Close to the substation, where the current is largest, a short circuit lasts longest', 'Close to the substation the current is small, so that short circuit is not seen', 'If the last device refuses, there is nothing left to stop the short circuit', 'The last device has to wait for the other two, so it takes longer at the end'],
          answer: 'Close to the substation, where the current is largest, a short circuit lasts longest',
          why: 'In a short circuit at the front, just the front device sees it, and that one is set to be slow. So cables and panels there get the heaviest current and the longest time. That is the price of this way of setting, time grading.',
        },
        {
          q: 'At the start of a power cable there is a protection device, and halfway along another one. A short circuit happens beyond the second. How do you set them, so that as few homes as possible lose power?',
          hint: 'Follow the current from the start to the fault. Who loses power if you switch off at each place?',
          options: ['Both at once, because then the danger is gone fastest', 'The one at the start at once, the one halfway a bit later', 'Both a bit later, because the fault often clears by itself', 'The one halfway at once, the one at the start a bit later'],
          answer: 'The one halfway at once, the one at the start a bit later',
          why: 'If the device halfway switches off, the homes before it keep their power. If it refuses, the one at the start still switches off a moment later; usually that is 0.3 to 0.4 seconds. If both go at once, the whole cable goes dark. Waiting is dangerous: a short circuit can cause fire. This is time grading.',
        },
        {
          q: 'In a secondary substation (transformer kiosk) the same fuse keeps blowing. A technician wants to fit a larger one, then the hassle is over. Why is that risky?',
          options: ['The larger fuse blows sooner, so the street goes dark more often', 'A fuse higher up may now blow first, and then more goes dark', 'The larger fuse lowers the voltage in the homes', 'The larger fuse makes a short circuit in the street heavier'],
          answer: 'A fuse higher up may now blow first, and then more goes dark',
          why: 'The fuses are chosen so that the smallest, closest to the fault, goes first. Make that one larger and that order (the selectivity) no longer holds. And you still do not know why it blows: too much use or a damaged cable.',
        },
        {
          q: 'Two protection devices sit one after another on a cable. The second, closer to the substation, waits 0.3 seconds longer. A short circuit occurs and the first one refuses. What happens?',
          options: ['The short circuit goes out by itself, because the current cannot keep growing', 'The first one gets another chance to switch off after 0.3 seconds', 'The second one switches off 0.3 seconds later; more homes do lose power', 'The homes get power through another cable, so they notice nothing'],
          answer: 'The second one switches off 0.3 seconds later; more homes do lose power',
          why: 'The second one sees the same large current and counts down. If it is not gone after 0.3 seconds, it steps in. It sits closer to the substation, so it switches off a larger stretch. That is called backup protection.',
        },
        {
          q: 'In a short circuit a grid operator wants as few homes as possible without power. The design contains four terms. Which explanation goes with which term?',
          kind: 'match',
          pairs: [
            ['Selectivity', 'Goal: the protection closest to the fault switches off, the rest stays on'],
            ['Time step', 'The extra waiting time per device, about 0.3 to 0.4 seconds'],
            ['Backup protection', 'The next device steps in if the first one refuses'],
            ['Time-current characteristic', 'Graph: the larger the current, the faster a fuse switches off'],
          ],
          why: 'The first is what you want. The waiting time brings it about, and also gives a safety net if something refuses. With the graphs side by side you check beforehand whether the right fuse goes first.',
        },
        {
          q: 'At home your toaster is broken. One circuit in the fuse box trips, the rest of the house keeps its power. A grid operator arranges its grid the same way. Why?',
          options: ['Then a short circuit in the cable is less heavy', 'Then a broken cable leaves as few people as possible without power', 'Then the protection devices switch off together and the grid is safe sooner', 'Then in a short circuit the current goes through another cable by itself'],
          answer: 'Then a broken cable leaves as few people as possible without power',
          why: 'The protection close to the fault switches off a small stretch, and everything closer to the substation stays on. That is called selectivity. It does not make the short circuit itself any lighter.',
        },
      ],
      practice: [
        {
          q: 'In a short circuit the fuse closest to the fault should go first. That worked well for years. Which changes can upset that order? Select all that apply.',
          kind: 'all',
          options: ['A blown fuse was replaced by one of the same size', 'Another source now also supplies power to the grid', 'The protection was tested and not adjusted', 'A larger fuse was fitted, because the old one kept blowing', 'An extra earth connection was added at the secondary substation'],
          answers: ['Another source now also supplies power to the grid', 'A larger fuse was fitted, because the old one kept blowing'],
          why: 'Another source changes how much current each device sees in a short circuit. A larger fuse goes later than intended, sometimes later than the one higher up. A fuse of the same size, a test or an earth connection changes nothing about that order.',
        },
      ],
      situation: {
        scene: 'You’re reviewing outage data at a regional grid operator. Several LV faults led to the whole secondary substation going out instead of one street cable. The field team says: “That just happens sometimes.”',
        ask: 'What do you ask?',
        model: 'In those cases, which fuse blew, and were the LV fuses on those cables the standard size? If larger fuses were fitted to stop nuisance blowing, the selectivity with the transformer fuse may be gone. Can we check the fitted fuses against the standard in those stations, and look at why the original fuses blew in the first place?',
        rubric: [
          'Asks which device operated and which fuse sizes are fitted',
          'Links non-standard fuses to loss of selectivity',
          'Asks for the root cause of the original fuse blowing',
        ],
      },
      sayIt: 'Explain to a customer service team lead in 60 seconds why a fault in one street sometimes takes out a whole neighbourhood.',
      terms: [
        { term: 'Selectivity', def: 'Only the protection closest to the fault trips; everything upstream stays on.' },
        { term: 'Time grading', def: 'Upstream relays are set progressively slower than downstream ones.' },
        { term: 'Grading margin', def: 'The extra delay per step, typically 0.3 to 0.4 s.' },
        { term: 'Backup protection', def: 'The next device upstream that clears the fault, later, if the nearest one fails.' },
        { term: 'Time-current curve', def: 'Graph of how fast a fuse or relay trips at each current; used to check selectivity.' },
      ],
    },
    {
      id: 'eng.switchgear.shortcircuit',
      gist: 'The maximum fault current sets the ratings of switchgear and cables; the minimum, at the end of the feeder, checks that protection still trips.',
      title: 'Calculating short-circuit current',
      pre: [
        {
          q: 'An engineer calculates how much current flows in a short circuit: the most there can be, and also the least. In a short circuit at the far end of a long cable it is lowest. What does he need that smallest figure for?',
          options: ['To see whether the protection still notices such a fault', 'To calculate how much heat the transformer loses in a short circuit', 'To choose how strong the switchgear panel must be', 'To set the voltage in the homes correctly'],
          answer: 'To see whether the protection still notices such a fault',
          why: 'The protection switches off once a set limit is passed. If the weakest short circuit (the minimum fault current) stays below it, the current simply keeps flowing. For the strength of panels and cables you use the largest figure instead.',
        },
      ],
      parts: [
        {
          id: 'ohm',
          title: 'Ohm’s law for a fault',
          teach: [
            'How big is a fault current? The international method is IEC 60909. Its core is Ohm’s law: the initial short-circuit current, the fault current in the first cycles, equals the source voltage divided by everything between the source and the fault.\n\nIn formula: current = c × U / (1.73 × Z), with U the network voltage and Z the short-circuit impedance, the total opposition to current of grid, transformer and cable up to the fault, in ohms.',
          ],
          why: [
            'A fault current is a matter of voltage against resistance: the higher the source voltage and the lower the impedance up to the fault, the more current. There is nothing more: every calculation builds on that one law.',
          ],
          simpler: [
            'Think of a sledge on a hill. The steeper the slope, the faster it goes, and the softer the snow, the slower. A fault current is like that: the voltage is the steepness, and everything between source and fault is the soft snow that slows the current.',
          ],
          ask: ['r3'],
        },
        {
          id: 'factor',
          title: 'Maximum and minimum fault current',
          model: { id: 'eng.switchgear.shortcircuit.factor', after: 0 },
          teach: [
            'The voltage factor c covers the fact that the voltage before a fault can be higher or lower than nominal. For MV, IEC 60909 uses c = 1.1 for the maximum fault current and c = 1.0 for the minimum.\n\nThe maximum, with all sources on and c = 1.1, sizes switchgear and cables. The minimum fault current, with the weakest source arrangement and the fault at the far end, checks that protection still trips, often for a two-phase fault: about 87% of the three-phase value.',
          ],
          why: [
            'The voltage in a network is never exactly nominal. For the maximum fault current you assume the highest voltage that can occur, for the minimum the lowest. That is why the factor is larger for the maximum.',
          ],
          simpler: [
            'Think of planning a trip. For the quickest arrival you assume an empty road, for the slowest a busy road. You calculate the fault current the same way: for the highest case all sources and the highest voltage, for the lowest the weakest sources and the lowest voltage.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'impedance',
          title: 'Impedances from the nameplate',
          teach: [
            'The impedances come from the nameplates. A transformer’s impedance is given as a percentage, uk: the share of its rated voltage needed to drive rated current through a short circuit. A 40 MVA transformer with uk = 12% delivers, behind a strong grid at 10 kV, about 333 MVA, roughly 19.2 kA. A higher uk limits the fault level more, but drops more voltage.',
          ],
          why: [
            'A transformer has internal windings that hold back current, and uk measures how much. A higher uk means more opposition, so less fault current. That same opposition also gives more voltage drop under ordinary load.',
          ],
          simpler: [
            'Think of a coffee filter. The denser the paper, the less coffee passes through at a time, even if you pour a lot of water. A transformer with a high uk is such a dense filter: it lets less current through in a fault, but also holds some back in normal use.',
          ],
          ask: ['r0'],
        },
        {
          id: 'sources',
          title: 'Grid, cables and sources',
          teach: [
            'The HV grid behind the transformer adds a small impedance; cables add impedance per kilometre, so the fault current drops along a feeder. Generators and large motors add fault current; inverters add only a little, typically 1 to 1.5 times their rated current.\n\nA real study adds the impedances as complex numbers in software such as Vision or PowerFactory. Adding the plain values by hand gives a quick estimate, good enough to see whether a question is close.',
          ],
          why: [
            'Every kilometre of cable adds opposition, so the fault current gets smaller the further away the fault is. Generators and motors keep spinning for a moment and feed the fault, while inverters cut their own current quickly.',
          ],
          simpler: [
            'Think of the sound of a loudspeaker. The further you stand from it, the softer you hear it; the fault current falls along the feeder in the same way. A spinning generator is an extra loudspeaker joining in, an inverter a small unit that turns itself down.',
          ],
          ask: ['r5', 'c0'],
        },
        {
          id: 'customers',
          title: 'The fault level for customers',
          teach: [
            'Grid operators give customers the fault level at their connection; customers need it to choose their own switchgear and to set their main protection. The value changes as the grid changes, so a value from ten years ago may be wrong.\n\nExperts argue about which source arrangements to count for the minimum: a rare situation can push the minimum so low that settings become hard. A sharp question: “Is this the maximum or the minimum fault current, and with which sources on?”',
          ],
          why: [
            'The value depends on the network at that moment: which sources are on and which couplers are closed. If the network changes, the value changes, so an old figure is a snapshot of the past.',
          ],
          simpler: [
            'Think of a weather forecast from long ago. It was right then, but anyone using it today dresses for the wrong weather. A fault level from the grid operator works like that: it describes the network at that moment, and the network changes.',
          ],
          example: {
            kind: 'faded',
            text: 'A 150/10 kV substation has one 40 MVA transformer, uk 12%. The fault level of the 150 kV grid is 5,000 MVA. A 10 kV feeder runs 8 km, with about 0.16 Ω per km. The switchgear is rated 20 kA; the feeder relay’s first stage is set at 2,000 A.',
            ask: 'What do you conclude about the switchgear and about the protection on this feeder, and what do you ask?',
            reveal: 'In ohms the transformer is 0.3 Ω and the 150 kV grid behind it about 0.022 Ω: together about 0.322 Ω at the busbar. That puts the maximum fault current at about 19.7 kA, close to the 20 kA rating. At the far end of the feeder the cable adds about 1.3 Ω, about 1.60 Ω in all: the minimum fault current there is about 3.6 kA, or about 3.1 kA for a two-phase fault, still comfortably above the 2,000 A stage.\n\nConclusion: protection is fine, but the switchgear has almost no margin. Any extra source on this busbar needs a fault level check first.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “That’s the maximum with c is 1.1. For the settings I need the minimum at the end of the feeder.”',
      recall: [
        {
          q: 'Two transformers of the same size. The rating plate of one says “uk 5%”, that of the other “uk 10%”. The higher that figure, the more it holds back the current in a short circuit. Behind which one is a short circuit heaviest?',
          options: ['Behind the 5% one: about twice as heavy', 'Behind the 10% one: about twice as heavy', 'Behind both equally heavy, because they are the same size', 'Behind the 10% one: slightly heavier'],
          answer: 'Behind the 5% one: about twice as heavy',
          why: 'Uk is the short-circuit impedance. The 5% one holds back half as strongly, so roughly double the current flows. Then why not 10% everywhere? Because that brake also works in normal use: the voltage then drops more at busy times.',
        },
        {
          q: 'Before a new grid is built, a designer calculates how large the current can become in the heaviest short circuit. Which choice does he make with that figure?',
          options: ['From which small current the protection must switch off', 'How many homes may be on one cable', 'How thick the cable must be for a busy day', 'How strong the switchgear panels and cables must be'],
          answer: 'How strong the switchgear panels and cables must be',
          why: 'In the heaviest short circuit the heat and the forces on the metal are greatest, and even then everything has to stay whole. For the limit of the protection you look at the weakest short circuit instead.',
        },
        {
          q: 'A 10,000-volt grid sometimes sits a bit higher, for example at 10,500. A short circuit at that moment is then heavier too. You calculate the heaviest short circuit that can occur. By which figure do you multiply the 10,000 volts under the standard?',
          options: ['By 0.9: 10% lower, because voltage drops in a short circuit', 'By 1.1: 10% higher, to be on the safe side', 'By 1.0: simply the voltage in the name', 'By 2.5: that is how high the first peak of a short circuit is'],
          answer: 'By 1.1: 10% higher, to be on the safe side',
          why: 'For the heaviest case you take the voltage a bit higher than the name says. That way you do not choose a switchgear panel that is just too weak. The 1.1 is called the voltage factor. The 2.5 is something else: it is about the first current peak, not the voltage.',
        },
        {
          q: 'Close to the substation 15,000 amps flow in a short circuit. Ten kilometres further on, on the same cable, it is much less. Why is that?',
          options: ['The protection devices along the way absorb part of the current', 'The homes along the way use part of the current', 'Every kilometre of cable holds back the current a little', 'The substation supplies less when the fault is far away, to save power'],
          answer: 'Every kilometre of cable holds back the current a little',
          why: 'A cable has resistance (impedance), just like a long garden hose. The longer the way, the less current fits through at the same voltage. That also makes a short circuit at the end harder to tell apart from heavy use.',
        },
        {
          q: 'An engineer calculates how heavy a short circuit can become. His report contains four terms. Which explanation goes with which term?',
          kind: 'match',
          pairs: [
            ['IEC 60909', 'International agreement on how to calculate a short circuit'],
            ['Initial short-circuit current', 'The current just after the short circuit starts: the outcome'],
            ['Short-circuit impedance', 'Everything that holds back the current, from the source to the fault'],
            ['Voltage factor', 'Figure that makes the voltage slightly higher, for the heaviest case'],
          ],
          why: 'The sum itself is simple: voltage divided by everything that holds back. The standard makes sure everyone uses the same voltage and the same steps. That way you can compare the outcomes of two firms.',
        },
        {
          q: 'Near a substation two new sources of 5 megawatts arrive: a solar farm, which supplies its power through electronics, and a gas engine with a heavy rotating generator. Which one adds most to a short circuit nearby?',
          options: ['The solar farm, because electronics react faster than an engine', 'Both the same, because they are both 5 megawatts', 'The gas engine, because its generator gives far more than normal', 'Neither of the two, because they supply power and do not use it'],
          answer: 'The gas engine, because its generator gives far more than normal',
          why: 'The electronics of a solar farm (the inverters) let through just a bit more current than normal: 1 to 1.5 times. A rotating generator has no brake and pushes far more current into the cable in a short circuit.',
        },
      ],
      practice: [
        {
          q: 'In a short circuit in a substation current flows to the fault from all sides. Which changes make that short circuit heavier? Select all that apply.',
          kind: 'all',
          options: ['A second transformer starts running beside the first', 'A cable in the neighbourhood gets a kilometre longer', 'A factory with a very large motor arrives nearby', 'A hundred new homes are connected to that cable', 'Two halves of the station are connected to each other'],
          answers: ['A second transformer starts running beside the first', 'A factory with a very large motor arrives nearby', 'Two halves of the station are connected to each other'],
          why: 'Every extra source feeds the fault too: a second transformer, or that of the other half. A large motor keeps turning for a moment in a fault and then briefly works as a generator. Homes do not, and a longer cable holds back the current instead.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturer that is extending its 10 kV installation. The installer’s design uses a fault level from a 2014 letter of the grid operator. Since then, a substation transformer nearby was replaced by a larger one.',
        ask: 'What do you ask?',
        model: 'Can we ask the grid operator for the current fault level at our connection, both maximum and minimum? A larger transformer usually means a higher maximum, which may be above our switchgear rating, and the minimum matters for our main protection settings. Until we have the new values, the design is based on a number that may no longer be true.',
        rubric: [
          'Questions the age of the fault level value',
          'Asks for both maximum and minimum and what each is for',
          'Links a larger transformer to a higher fault level',
        ],
      },
      sayIt: 'Explain to a project engineer in 60 seconds the difference between the maximum and the minimum fault current, and what each is used for.',
      terms: [
        { term: 'IEC 60909', def: 'International standard for calculating short-circuit currents in three-phase AC networks.' },
        { term: 'Initial short-circuit current', def: 'The fault current in the first cycles of a fault, before it dies down.' },
        { term: 'Short-circuit impedance', def: 'The total opposition to current of grid, transformer and cable between the source and the fault, in ohms.' },
        { term: 'Voltage factor', def: 'Factor c in IEC 60909 for the voltage before the fault: for MV 1.1 for the maximum, 1.0 for the minimum.' },
        { term: 'Minimum fault current', def: 'The smallest fault current, at the far end and with the weakest sources; protection must still see it.' },
      ],
    },
    {
      id: 'eng.switchgear.studies',
      gist: 'Generators on MV feeders can cause sympathetic tripping, islanding and sometimes blinding, so redo the protection study when a large generator connects.',
      title: 'Protection in a grid full of solar parks',
      pre: [
        {
          q: 'A power cable runs from the substation to a village and has been protected against short circuits for years. Now a large solar farm arrives near the village. Why must someone look at that protection again?',
          options: ['The farm is a large customer, so the cable gets too full', 'The farm makes the current larger, so the protection is too slow', 'Current can now also flow from the village to the substation', 'The voltage gets lower, so the protection fails'],
          answer: 'Current can now also flow from the village to the substation',
          why: 'On a sunny day the farm supplies more than the village uses. The current then flows back, and the protection was not built for that. It can miss a short circuit, or switch off the cable while nothing is wrong.',
        },
      ],
      parts: [
        {
          id: 'blinding',
          title: 'Blinding and sympathetic tripping',
          model: { id: 'eng.switchgear.studies.blinding', after: 0 },
          teach: [
            'Protection was designed for current flowing one way: from the substation out to the customers. Solar parks, wind turbines and batteries on MV feeders change that. Current can now flow back, and part of a fault current comes from the middle of the feeder.\n\nThat can lead to three things: protection blinding, sympathetic tripping and islanding. They are a reason to redo the protection study when a large generator connects.',
            'Protection blinding: a park between the substation and a fault feeds part of the fault current itself, so the relay in the substation sees less. A fault at the far end may then trip late or not at all. In Dutch cable grids, with ample fault current, that is rare.\n\nSympathetic tripping: a fault on a neighbouring feeder draws current out of the park, backwards through its own feeder. A non-directional relay there trips a healthy feeder. Usual fix: directional overcurrent protection, which trips only for current into the feeder.',
          ],
          why: [
            'A relay only looks at the current that passes through it. If a source sits halfway along the feeder, part of the fault current bypasses the relay or even flows backwards. That is where the problems come from.',
            'A relay sees how much current passes, not where it is going, unless it is directional. Current heading for a fault on another feeder then looks like a fault of its own. Direction supplies the difference.',
          ],
          simpler: [
            'Think of a doorman who only counts the people walking in. If people also come in through a side entrance, or walk back out, the count no longer adds up. Protection normally looks at current in the same way, flowing in one direction only.',
            'Think of a wind gauge that only measures wind force. It says that it is blowing, not from where. With a wind vane added you also know whether the wind comes from the left or the right. A directional relay is such a gauge with a vane: it sees the current and the direction.',
          ],
          example: {
            kind: 'faded',
            text: 'At Liander, a 10 kV feeder with a 12 MW solar park has tripped four times in two months without any fault on it. Each time, at the same moment, there was a cable fault on another feeder of the same substation. The relay on the park’s feeder is a non-directional overcurrent relay from 2004.',
            ask: 'What is probably going on, and what do you ask?',
            reveal: 'Likely sympathetic tripping: during the fault on the other feeder, the park fed current backwards through its own feeder to the busbar and on into the fault, and the non-directional relay tripped. The park and its customers lost supply for a fault elsewhere.\n\nAsk: do the relay records show the current direction and size at those moments? Was a protection study done when the park connected, and did it look at faults on the neighbouring feeders? The usual fix is a directional relay or element on this feeder. And while at it: does the substation relay still see the smallest fault at the far end?',
          },
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'island',
          title: 'Islanding and loss-of-mains',
          teach: [
            'Islanding: the feeder breaker opens, but the park keeps a piece of grid live on its own. That endangers crews who expect it to be dead and can damage equipment when the breaker closes again out of step.\n\nLoss-of-mains protection detects this from voltage and frequency, or from a signal from the substation, and switches the park off within seconds.',
          ],
          why: [
            'A park can keep a piece of network energised by itself, even though the breaker is open. Without the grid to keep in step with, voltage and frequency drift, and that is what the loss-of-mains protection measures.',
          ],
          simpler: [
            'Think of an island cut off at high tide. Its residents may still have light from their own generator, while the rescue crew on the shore thinks everything is dark. A park keeps part of the network energised in the same way while crews think it is dead.',
          ],
          ask: ['r0'],
        },
        {
          id: 'ridethrough',
          title: 'Fault ride-through',
          teach: [
            'The opposite demand is fault ride-through: European grid code rules (NC RfG, in the Netherlands through the System Code Electricity) require larger generators to stay connected during a short voltage dip caused by a fault elsewhere, so a single fault does not throw hundreds of megawatts off the grid.\n\nSo the park must stay on for a dip, but go off for a real island. Getting both right is careful setting work.',
          ],
          why: [
            'In a fault elsewhere the voltage dips briefly over a large area. If all generators then trip together, a lot of power vanishes suddenly and the network is thrown off balance. They must sit out the dip.',
          ],
          simpler: [
            'Think of a rowing crew rocked by a brief wave. If they keep rowing, the boat holds its course. If they all stop at the same moment, the boat stalls and may even tip. A brief voltage dip is the same: the generators must keep rowing.',
          ],
          ask: ['r3'],
        },
        {
          id: 'practice',
          title: 'Inverters and the study',
          teach: [
            'Inverters typically feed only about 1 to 1.5 times their rated current into a fault, far less than a rotating generator. So fault currents shift only a little, but in ways that matter at the margins.\n\nIn practice a connection request for a park includes a protection study; settings change; relays get replaced by directional ones. Experts argue about adaptive protection that changes settings with the situation. A sharp question: “Was the protection study redone for this park, and who checked the neighbouring feeders?”',
          ],
          why: [
            'An inverter supplies little fault current, but its influence lies at the edges: a small difference can make a relay just react or just not. That is why each connection needs a new study rather than a rule of thumb.',
          ],
          simpler: [
            'Think of a balance with a very small weight added. If it is far out of balance, it makes no difference; if it hangs on the edge, it tips because of it. An inverter is like that: small, but for a relay that sits on the edge it does count.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “It’s not a fault on that feeder, it’s sympathetic tripping. That relay needs to be directional now the park’s on it.”',
      recall: [
        {
          q: 'A broken cable is switched off in the substation. Houses are connected to it, and also a solar farm. The owner of the farm says: “Let us stay on, then the houses keep their power.” What do you answer?',
          options: ['“Fine, as long as the houses need no more than you supply.”', '“Fine, if we tell the technicians that the farm is on.”', '“No, technicians count on such a cable having no voltage.”', '“No, too much current would flow back to the substation.”'],
          answer: '“No, technicians count on such a cable having no voltage.”',
          why: 'Such a piece of grid that keeps running on its own is called an island, and it is deadly for anyone who touches the cable. A message to the technicians is not enough. So the protection in the farm switches it off within seconds. Testing for voltage is still always required. Nothing can flow back: the cable is disconnected there.',
        },
        {
          q: 'Halfway along a long cable stands a solar farm. At the far end a short circuit occurs. The protection in the substation does not switch off, although it did before the farm came. How can that be?',
          hint: 'The protection measures just what comes out of the substation. Who else supplies current now?',
          options: ['The farm supplies part of the current, so the substation sees less of it', 'The farm switches off the protection in the substation remotely', 'The farm makes the cable longer, so the short circuit is too far away', 'The farm has drained the battery of the substation'],
          answer: 'The farm supplies part of the current, so the substation sees less of it',
          why: 'The protection measures just what comes out of the substation. If the farm supplies part, that can stay below the set limit. Engineers call this blinding.',
        },
        {
          q: 'Cable A has a short circuit. The solar farm on healthy cable B feeds current back to that fault, and B switches off too. A fault on B must still trip B quickly and surely. How do you solve this?',
          options: ['With protection on B that trips at a higher current', 'With protection on B that also sees the direction', 'With protection on B that waits a little longer', 'With protection on B that trips even faster'],
          answer: 'With protection on B that also sees the direction',
          why: 'The protection saw a lot of current and took it for a fault on B. But that current was flowing out of B, not in. With the direction added, B stays on. Waiting longer can work too, but then a real fault on B burns longer. A higher limit can miss such a fault. That is dangerous.',
        },
        {
          q: 'Two rules apply to a large solar farm. If the voltage dips for a moment, it must stay on. If the link with the grid is gone altogether, it must switch off. Why are those rules opposite?',
          hint: 'What happens if all farms stop at once in a short dip? And if a cut-off piece of grid keeps running?',
          options: ['In a dip the farm stays intact, without a grid it breaks down', 'In a dip power is needed, on a cut-off piece of grid it is not', 'Otherwise the farm earns too little in a short dip', 'In a dip the farm helps, on a cut-off piece of grid it is dangerous'],
          answer: 'In a dip the farm helps, on a cut-off piece of grid it is dangerous',
          why: 'If all farms go off at once in a short dip, the grid suddenly misses a lot of power. Staying on is called fault ride-through. If the link is gone, technicians think the cable is dead, while the farm keeps it live. So the rules protect the grid and the people, not the farm itself.',
        },
        {
          q: 'A solar farm is connected to a power cable. An engineer looks into what can go wrong in a fault. Which explanation goes with which term?',
          kind: 'match',
          pairs: [
            ['Blinding', 'The farm supplies part of the current, so the protection does not notice a short circuit'],
            ['Sympathetic tripping', 'The fault is on the cable next to it, but the farm’s healthy cable goes off too'],
            ['Islanding', 'The cable has been switched off, but the farm keeps voltage on it'],
            ['Loss-of-mains protection', 'Switches off the farm as soon as the link with the grid is gone'],
          ],
          why: 'The first three are problems: not switching off, switching off for nothing, and not really being off. The fourth is the solution to the third problem, so technicians do not find a live cable.',
        },
      ],
      practice: [
        {
          q: 'Cable A and cable B leave a substation. A solar farm hangs on B. A short circuit occurs on A, and yet the healthy cable B goes off too. Put in order how that happens.',
          kind: 'order',
          items: [
            'A short circuit occurs on cable A',
            'The farm on B sends current back to the station, towards the fault',
            'The protection of B sees a lot of current, but not which way it flows',
            'Cable B is switched off, although nothing is wrong with it',
          ],
          why: 'Current goes to the fault, from the farm too. The protection of B thinks the fault is on its own cable. Directional protection also sees the direction, and then B stays on.',
        },
      ],
      situation: {
        scene: 'You’re helping Stedin speed up connections for solar parks. A manager proposes to drop the protection study for parks under 10 MW, “because inverters hardly add fault current anyway”.',
        ask: 'What do you ask?',
        model: 'It’s true that inverters add little fault current, but blinding, sympathetic tripping and islanding don’t need much: they depend on where the park sits and how the neighbouring feeders are protected. Can we see where the studies actually take time? A standard study for standard situations, or a checklist that tells when a full study is needed, may save most of the time without the risk.',
        rubric: [
          'Separates the size of the fault current from the three effects',
          'Asks where the study time actually goes',
          'Proposes standardising instead of skipping the study',
        ],
      },
      sayIt: 'Explain to an asset manager in 60 seconds why connecting a solar park can make healthy feeders trip.',
      terms: [
        { term: 'Protection blinding', def: 'A generator along the feeder supplies part of the fault current, so the substation relay sees too little.' },
        { term: 'Sympathetic tripping', def: 'A healthy feeder trips because a generator on it feeds a fault on a neighbouring feeder.' },
        { term: 'Islanding', def: 'A generator keeps part of the grid live after the feeder breaker has opened.' },
        { term: 'Loss-of-mains protection', def: 'Protection that switches a generator off when it detects it is running in an island.' },
        { term: 'Fault ride-through', def: 'The grid code duty for generators to stay connected during a short voltage dip from a distant fault.' },
      ],
    },
    {
      id: 'eng.switchgear.safety',
      gist: 'De-energised work follows the five safety rules, always in order; whoever skips a step because it is “really off” risks a serious accident.',
      title: 'Working safely: the five rules and NEN 3140',
      pre: [
        {
          q: 'A technician has to work on a 10,000-volt cable. He has switched it off on all sides and locked the switches. What must he still do before he touches the cable?',
          options: ['Nothing: it is switched off and locked, so safe', 'Wait five minutes, so the last current can drain away', 'Test that it is dead, then earth and short-circuit it', 'Call the control room and have them confirm that the cable is off'],
          answer: 'Test that it is dead, then earth and short-circuit it',
          why: 'It may be the wrong cable, or voltage may come from another side. Only testing proves it is dead, with a voltage tester that was checked just before and after. Earthing and short-circuiting protect him if voltage does get onto it later.',
        },
      ],
      parts: [
        {
          id: 'rules',
          model: { id: 'eng.switchgear.safety.rules', after: 0 },
          title: 'The five safety rules',
          teach: [
            'Most work on the grid is done dead: with the part you work on switched off and made safe. For that, the European standard EN 50110 (Dutch edition NEN-EN 50110) sets five safety rules, always in this order.\n\n1. Disconnect completely, on all sides power can come from. 2. Secure against reconnection, with a lock and a tag.\n\n3. Verify that it is dead, with a tester proven on a live source before and after. 4. Earth and short-circuit.\n\n5. Protect against adjacent live parts, with shields or barriers.',
          ],
          why: [
            'Each rule closes a different gap: isolating removes the source, locking keeps it away, testing proves it, earthing catches what still gets in and screening covers what is still live.',
          ],
          simpler: [
            'Think of a diver checking their kit before going into the water: air on, hoses tight, regulator tested, spare ready. Each check catches something different that can go wrong, and none replaces another.',
          ],
          ask: ['r1'],
        },
        {
          id: 'why',
          title: 'What each rule covers',
          teach: [
            'Each rule covers a real failure: switching the wrong panel; someone switching back on; a back-feed, power coming in from the other side, from a generator, solar panels or another ring; induced or leftover voltage; a live part within reach.\n\nEarthing only comes after verifying dead: earthing a part that is still live causes a short circuit and an arc at the worker. Skipping a step because “it’s definitely off” is how serious accidents happen.',
          ],
          why: [
            'Back-feed, induction or trapped charge do not come through the switch you opened. Earthing and short-circuiting give that voltage a path of very low resistance to earth, so it cannot charge the part and the protection trips.',
          ],
          simpler: [
            'A plumber closes the main valve and still opens a pipe to see whether water comes out, because another supply can still fill the line. Only when they have seen that do they start sawing.',
          ],
          ask: ['r3'],
        },
        {
          id: 'standards',
          title: 'The standards and the roles',
          teach: [
            'In the Netherlands, NEN 3140 applies these rules to low-voltage installations, up to 1,000 V AC or 1,500 V DC, and NEN 3840 to higher voltages, so MV and HV. Both build on NEN-EN 50110; grid operators add sector rules on top (BEI, for LV and HV).\n\nThe key roles: the IV, the person in control of the installation, who is responsible for its safe operation and gives permission for work on it; and the WV, the person in control of the work, who leads one job on site.',
          ],
          why: [
            'The standards split by voltage because the danger and the approach differ: on MV and HV a fault is heavier and the work more complex. Both share the basis of EN 50110, so the five rules are the same everywhere.',
          ],
          simpler: [
            'Think of a swimming pool: there are general rules for all pools and on top of those the house rules of each pool. The standard gives the base, and the network operator adds what fits its own work.',
          ],
          ask: ['r0'],
        },
        {
          id: 'skilled',
          title: 'Skilled, instructed and appointed',
          teach: [
            'A VP, a skilled person, has the training and experience to judge the electrical risks; a VOP, an instructed person, has been taught enough for specific tasks. Everyone else is a layperson.\n\nThe employer gives each person a written appointment for a role, specific work and specific installations, after checking their competence. Skill alone does not let you work as a VP; the written appointment does. As a consultant you are a layperson: you enter only with a qualified person and touch nothing.',
          ],
          why: [
            'Skill is a judgement of what someone can do, the appointment records what they may do here. The employer links the two, so nobody works outside what has been assessed.',
          ],
          simpler: [
            'A welder with a good diploma may not yet make every weld on a pressure vessel: the company appoints them for this kind of work, after checking what they can really do. The paper makes the work allowed, not the diploma alone.',
          ],
          ask: ['r2'],
        },
        {
          id: 'practice',
          title: 'Safety on site',
          teach: [
            'On site you see warning signs on the station door, padlocks and tags on switches, earthing sets clamped onto the conductors, and crews in arc-rated clothing.\n\nTypical failures: an appointment that expired, a switching step done from memory, a tester not checked. Experts argue how often appointments should be reassessed; many firms do it every few years. A sharp question: “Who is the IV here, and who is the WV for this job?”',
          ],
          why: [
            'An expired appointment or a skipped check works like a missing link: nothing happens until the situation demands it. That is why on site you look for proof, not for assumptions.',
          ],
          simpler: [
            'A roofer on the edge of a roof clips on their harness before walking. A forgotten hook you only notice in the fall. A skipped step works the same: the gap stays invisible until it goes wrong.',
          ],
          example: {
            kind: 'worked',
            text: 'Work on an MV cable between secondary substations 8 and 9. The control room and the IV prepare a switching plan. A technician opens the switches in both stations (rule 1), locks them and hangs tags (rule 2).\n\nIn both stations, they test that all three cores are dead, proving the tester on a live source before and after (rule 3). They close the earthing switches at both ends (rule 4) and cover nearby live parts in the station (rule 5). Only then does the WV release the cable for the jointing crew. In the trench, before cutting, the crew identifies the right cable and proves it dead again, for example with a remote cable-spiking tool.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What engineers say: “It’s switched off, locked and earthed both sides. You can start, but measure first yourself.”',
      recall: [
        {
          q: 'For safe electrical work the Netherlands uses NEN 3140 up to 1,000 volts AC and NEN 3840 above that. On Monday a technician works on a 400 V street cable, on Tuesday on a 10 kV cable. Which standard applies when?',
          options: ['NEN 3140 on both days', 'NEN 3140 on Monday, NEN 3840 on Tuesday', 'NEN 3840 on Monday, NEN 3140 on Tuesday', 'NEN 3840 on both days'],
          answer: 'NEN 3140 on Monday, NEN 3840 on Tuesday',
          why: '400 volts is below the limit of 1,000 volts. On Tuesday, watch the k: it means a thousand, so 10 kV is 10,000 volts, far above the limit. Above 1,000 volts a mistake is more dangerous and the work more complex, so there is a separate standard. The five safety steps are the same in both.',
        },
        {
          q: 'A technician has switched off a cable and tested it: there is no voltage on it. There is no lock on the switch yet. “You have tested, so you can start work”, says a colleague. What does the technician answer?',
          options: ['“No, because someone can still simply switch it on again.”', '“Yes, because the lock is for when I walk away later.”', '“No, because I must earth the cable before I test it.”', '“Yes, because the three phases showed no voltage.”'],
          answer: '“No, because someone can still simply switch it on again.”',
          why: 'A test holds for that one moment. Without a lock, someone else can close the switch a minute later, and then the test means nothing. So: off, locked, and then test again, with a voltage tester he checks before and after. Only then may he earth, and only after that work.',
        },
        {
          q: 'An experienced technician starts at a new company. He has the right diplomas and fifteen years of experience. Still, he may not yet work on the electrical installation on his own. What is missing?',
          options: ['An extra diploma from the grid operator', 'Five years of experience at this new company', 'An experienced colleague who says he is good at it', 'A letter from his employer stating what he may do'],
          answer: 'A letter from his employer stating what he may do',
          why: 'The employer checks what someone can do and then puts in writing which work he may do, and on which installations. That is called an authorisation. Without that paper his knowledge does not count as permission.',
        },
        {
          q: 'A technician has tested: there is no voltage on the cable. Still he connects all the phases (wires) to each other and to earth before he starts. Why?',
          options: ['Then he no longer has to check the tester after the work', 'If voltage does get onto it, the current does not run through him', 'Then he can see how much current is still in the cable', 'Then the control room can switch the cable on sooner after the work'],
          answer: 'If voltage does get onto it, the current does not run through him',
          why: 'The test holds for that one moment. After that someone can make a mistake, or voltage comes from a generator or solar panels. Because of the earthing a short circuit then occurs and the protection switches the cable off.',
        },
        {
          q: 'A contractor comes to work on a 10,000-volt installation. The safety papers name three roles and one danger. Which explanation goes with which term?',
          kind: 'match',
          pairs: [
            ['IV', 'Is responsible for the whole installation and gives permission for work'],
            ['WV', 'Leads one job on the spot'],
            ['VP', 'Has enough knowledge and experience to judge the danger'],
            ['Back-feed', 'Voltage from another side on a part that has already been switched off'],
          ],
          why: 'The letters are Dutch. The IV (person responsible for the installation) and the WV (person in charge of the work) decide: one about the installation, the other about the job. VP (skilled person) is about what someone can do, and the employer puts that in writing. Back-feed is the reason you still test after switching off.',
        },
      ],
      practice: [
        {
          q: 'Before anyone works on an electrical installation, they make it safe in five steps. The order is always the same. Put the steps right.',
          kind: 'order',
          items: [
            'Switch off, on every side voltage can come from',
            'Lock it, so nobody switches it on again',
            'Test whether there really is no voltage left',
            'Connect all phases to each other and to earth',
            'Screen off what is still live next to it',
          ],
          why: 'The five rules in trade terms: disconnect, secure, prove dead, earth and short-circuit, screen off. Without a lock your test is worth nothing a minute later. Earth without testing and you may short-circuit a live cable, with an arc (a spark that keeps burning) right next to you.',
        },
      ],
      situation: {
        scene: 'You’re leading a productivity project at a regional grid operator. A manager suggests that crews could “save twenty minutes per job by skipping the extra measurement when the control room has already confirmed it’s off”.',
        ask: 'How do you respond?',
        model: 'I would not touch the safety steps: verifying it is dead on site is exactly what protects against a wrong panel or a back-feed that the control room cannot see. Let’s look for the twenty minutes elsewhere, for example in waiting for the switching, travel between stations or preparing the switching plan. Can we ask the crews where they lose time?',
        rubric: [
          'Refuses to trade a safety rule for productivity',
          'Explains why on-site verification matters',
          'Redirects the search for time savings to other steps, with the crews',
        ],
      },
      sayIt: 'Explain to a new consultant in 60 seconds the five safety rules and why each one matters.',
      terms: [
        { term: 'Five safety rules', def: 'Disconnect, secure against reconnection, verify dead, earth and short-circuit, protect against adjacent live parts: always in this order.' },
        { term: 'Back-feed', def: 'Power coming into a disconnected part from another side, such as a generator, solar panels or another ring.' },
        { term: 'NEN 3140', def: 'Dutch standard for safely operating low-voltage electrical installations, built on NEN-EN 50110.' },
        { term: 'IV', def: 'The person in control of the installation: responsible for its safe operation and gives permission for work on it.' },
        { term: 'WV', def: 'The person in control of the work: leads one specific job on site.' },
        { term: 'Written appointment', def: 'The employer’s written designation of a person to a role, such as VP or WV, for specific work and installations.' },
      ],
    },
    {
      id: 'eng.switchgear.earthing',
      gist: 'On MV, prove dead with a pre-checked indicator or detector; earth with an earthing switch or a set rated for the fault level.',
      title: 'Proving dead and earthing on MV',
      pre: [
        {
          q: 'A technician wants to earth a 10,000-volt cable. The switchgear panel has a voltage indicator: a lamp that is lit when there is voltage. The lamp is off. What does he do first?',
          options: ['Earth it at once: no light means no voltage', 'Check that the lamp works, then read all three phases', 'Wait a minute and then look at the lamp once more', 'Ask a colleague whether the lamp was on this morning'],
          answer: 'Check that the lamp works, then read all three phases',
          why: 'A broken lamp is off too. Once it is certain that the indicator works, “off” means something, and then for all three phases (wires). After that he checks the indicator once more. Earthing a live cable can cause an arc (a spark that keeps burning).',
        },
      ],
      parts: [
        {
          id: 'indicator',
          title: 'The voltage detecting system',
          teach: [
            'Rule 3, verify dead, looks different on MV than on LV. You cannot hold a small tester against a 10 kV conductor inside a sealed RMU. So most MV switchgear has a voltage detecting system: built-in capacitive sensors per phase with sockets or lamps on the front, standardised in IEC 61243-5.\n\nThe technician first checks the indicator itself, with a test unit or on a panel known to be live, then reads all three phases of the cable to be earthed. After that they check the indicator again.',
          ],
          why: [
            'A live conductor charges a sensor through a small capacitance, which gives a signal without touching. That only works if the sensor is intact, so you test the indicator beforehand on a known live panel.',
          ],
          simpler: [
            'A sight glass on the side of a tank shows how much is inside, without opening the lid. A voltage detecting system does that for voltage in a closed cabinet. But a broken glass also reads empty, so you check the glass itself.',
          ],
          ask: ['r5'],
        },
        {
          id: 'detector',
          title: 'The voltage detector',
          teach: [
            'Where conductors are open, as in older air-insulated panels or at a cable end, the technician uses a voltage detector: a portable tester on an insulating stick, for the right voltage, proven on a live part just before and after use.\n\nOperators’ rules say which indicator counts as proof. A dark lamp alone does not: it can also mean a failed lamp or sensor.',
          ],
          why: [
            'A tester that stays dark can do so because there is no voltage or because it is broken. By testing it just before and after on a known live source, you prove it worked during the measurement.',
          ],
          simpler: [
            'A fever thermometer that shows nothing says little if you do not know whether it works. You hold it in warm water and only then measure. The same goes for a voltage detector: test it on a known source, and only then on the part.',
          ],
          ask: ['r1'],
        },
        {
          id: 'earthing',
          title: 'Earthing switch and earthing set',
          teach: [
            'Then rule 4. In a modern RMU the earthing switch does it: interlocked with the load-break switch, so it can only close when the cable switch is open. Earthing switches with a making capacity (class E1 or E2 in IEC 62271-102) can close onto a live cable a few times; class E0 cannot.\n\nAt the work location itself, such as an opened cable in a trench, the crew adds an earthing set: portable clamps and cables that connect all three phases to each other and to earth, visible on site.',
          ],
          why: [
            'The earthing switch shorts the cable to earth, so voltage that still gets in finds a path of very low resistance. It can only close when the cable switch is open; the interlock does not see far-end voltage.',
          ],
          simpler: [
            'A lightning rod gives the discharge a thick, short route to the ground, so it does not search through the roof and walls. Earthing does that for unexpected voltage: the current takes the path of least resistance.',
          ],
          ask: ['r2'],
        },
        {
          id: 'rating',
          title: 'Rating of the earthing set',
          teach: [
            'An earthing set must be rated for the fault level at that spot, in kA for a stated time: if someone switches on by mistake, it must carry the fault current until the protection trips, without melting. A set rated below the fault level can burn through exactly when it is needed.\n\nLong cables that run parallel to live ones can carry induced voltage, pushed in by the magnetic field of the live cable. That is why both ends are earthed, and earths stay on until everyone is clear.',
          ],
          why: [
            'In a fault the full fault current flows through the earthing set until the protection trips. That current heats the cables and pulls the clamps apart with great force; if the set is too light, it melts or breaks.',
          ],
          simpler: [
            'A plank someone has to walk over you choose for the heaviest weight that can come onto it, not for an ordinary situation. A plank that is too weak breaks exactly when someone is standing on it.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'practice',
          title: 'Earthing in practice',
          teach: [
            'On site you see technicians plug a tester into the sockets of each phase, earthing sets in labelled bags with their kA rating, and a board in the station listing where earths are applied. Typical failures: an indicator taken as proof without checking it, a set too light for a station near a substation, an earth left on when the cable is switched back in.\n\nA sharp question: “How do you prove this cable is dead here, and is the earthing set rated for the fault level of this station?”',
          ],
          why: [
            'Each question on site checks a link where proof may be missing: does the indicator work, how much current can come here, and is an earth still on. If any of these goes wrong, safety fails invisibly.',
          ],
          simpler: [
            'Before you climb a ladder, you look at the feet, the rungs and whether it is made for your weight. Earthing works the same: you see that the set fits the spot before you trust it.',
          ],
          example: {
            kind: 'worked',
            text: 'A Liander crew must replace a joint in a 10 kV cable between stations 14 and 15. In station 14 the technician opens the cable switch, locks it, plugs the test unit into the voltage indicator sockets to check they work, reads all three phases (no voltage) and then checks the indicator again. Only then does he close the earthing switch. His colleague does the same in station 15.\n\nIn the trench between stations 14 and 15 the jointing crew identifies the cable, spikes it remotely (a tool fired from a distance drives a spike through it, to prove it dead) and fits an earthing set on both sides of the joint. The fault level here is 12 kA; their set is rated 16 kA for 1 s, so it can carry a fault until the protection trips. The WV records both station earths and both work earths, and they come off in reverse order afterwards.',
            split: 'In the trench',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What engineers say: “Indicator checked, three phases dead, earthing switch in. Now your set at the joint, and check it’s the 16 kA one.”',
      recall: [
        {
          q: 'A crew earths a dead cable with an earthing set: heavy clamps and cables. The set can take 6,000 amps. In a short circuit 16,000 amps can flow at that spot. What is wrong?',
          options: ['Nothing: no current flows, because the cable is switched off', 'The set is too light and can burn through if someone switches it on', 'Nothing, as long as the crew fits such a set at both ends of the cable', 'The set is too heavy for this cable, and that slows down the work'],
          answer: 'The set is too light and can burn through if someone switches it on',
          why: 'The set is there for the moment things go wrong. It then has to carry the full short-circuit current until the protection switches off. If it melts sooner, the crew has lost its protection.',
        },
        {
          q: 'On a switchgear panel a lamp (the voltage indicator) is lit when there is voltage on the cable. Now it is off. A new colleague says: “Then the cable is dead, go ahead.” Why is that wrong?',
          options: ['The lamp works at 400 volts and not at 10,000 volts', 'The lamp shows whether the cable is earthed', 'The lamp needs a minute after switching off', 'The lamp may be broken, and then it is off too'],
          answer: 'The lamp may be broken, and then it is off too',
          why: 'That is why you check the lamp just before and just after reading, and read all three phases (wires). If it works both times, “off” really means something. Go on to earthing after that.',
        },
        {
          q: 'A cable has been switched off and tested: no voltage. The crew now clamps an earthing set onto it: thick cables that connect all three phases (wires) to each other and to earth. Someone switches the cable on by accident. What happens?',
          hint: 'The current takes the easiest way. Which way is that here?',
          options: ['The current runs through the thick cables and the protection trips', 'An alarm on the clamps warns the crew, so they can get away in time', 'The switch does not close, because the clamps lock it', 'The thick cables keep the current small, so touching does no harm'],
          answer: 'The current runs through the thick cables and the protection trips',
          why: 'The current takes the easy way and not the technician. The short circuit is in fact large, so the protection steps in fast. The crew does stay off the cable until everything has been checked again.',
        },
        {
          q: 'A long cable has been switched off for work. Next to it, for kilometres, lies a cable that stays on. The crew earths the switched-off cable at both ends. Why is that necessary?',
          options: ['Then a short circuit in the cable is shared by two sets, which may then be lighter', 'Then the protection in the substation can see that work on the cable is going on', 'The magnetic field of the cable next to it can create voltage in the dead cable', 'The cable next to it can get hot and has to lose its heat'],
          answer: 'The magnetic field of the cable next to it can create voltage in the dead cable',
          why: 'That way voltage appears on a cable that really has been switched off: induced voltage. Earthing both ends keeps it safe. The earthing stays on until everyone is finished and gone.',
        },
        {
          q: 'A crew is going to work safely on a 10,000-volt cable. The work instruction names three aids and one danger. Which explanation goes with which term?',
          kind: 'match',
          pairs: [
            ['Voltage detecting system', 'Fixed sensors in a closed panel, with lamps or test points at the front'],
            ['Voltage detector', 'Portable tester on a long stick that does not conduct'],
            ['Earthing set', 'Clamps and thick cables that connect all phases to each other and to earth'],
            ['Induced voltage', 'Voltage that a cable next to it creates in a switched-off cable'],
          ],
          why: 'With the first two you prove there is no voltage: the fixed sensors on a closed panel, the stick where you can reach the conductor. You check both before and after testing. The clamps protect you after that.',
        },
        {
          q: 'At home you hold a small tester against a wire to see whether there is voltage. In a 10,000-volt switchgear panel the sensors are built in: the voltage detecting system. Why?',
          options: ['A tester cannot measure 10,000 volts accurately enough', 'The sensors earth the cable by themselves once the voltage is gone', 'The panel is completely closed, so you cannot reach the wires', 'The sensors open the lock when there is voltage'],
          answer: 'The panel is completely closed, so you cannot reach the wires',
          why: 'The panel is closed to protect you, so a hand-held tester cannot reach in. The built-in sensors show for each phase whether there is voltage. Those too you must check before you believe them.',
        },
      ],
      practice: [
        {
          q: 'A 10,000-volt cable between two secondary substations is broken. A crew has to repair it in a trench, where more cables lie that look like it. Put the steps in order, from switching off to a safe start.',
          kind: 'order',
          items: [
            'Open and lock the cable’s switch in both substations',
            'Check in both substations that the voltage indicator (a lamp) works',
            'Read all three phases: no voltage. Then check the indicator once more',
            'Earth the cable in both substations',
            'Find the cable in the trench, shoot a pin through it from a distance, and earth there too',
          ],
          why: 'Voltage can come from both sides, so you make both sides safe. Spiking the cable (the pin) proves this is the right one: if it is live after all, nobody is standing next to it. Then the earthing set goes on at the work spot: clamps that connect the phases to each other and to earth. Work starts after that.',
        },
      ],
      situation: {
        scene: 'You’re helping a contractor that works for several grid operators standardise its tools. The purchasing lead wants one type of earthing set for all crews, “the lightest, because the crews complain about weight”.',
        ask: 'What do you ask?',
        model: 'What fault levels do our crews meet? Near substations it can be 16 to 20 kA, and a set rated below the fault level can melt when it is needed. Maybe two types, a light one for low fault levels and a heavy one marked clearly for stations near substations, with a rule for which to use where. Can we get the fault levels from the operators?',
        rubric: [
          'Links the set rating to the fault level at the work location',
          'Explains what happens with an under-rated set',
          'Proposes a practical rule instead of one set for all',
        ],
      },
      sayIt: 'Explain to a new planner in 60 seconds how a crew proves an MV cable dead and earths it.',
      terms: [
        { term: 'Voltage detecting system', def: 'Built-in capacitive sensors per phase with sockets or lamps on MV switchgear, to check for voltage (IEC 61243-5).' },
        { term: 'Voltage detector', def: 'Portable tester on an insulating stick for a given voltage, proven on a live part before and after use.' },
        { term: 'Earthing set', def: 'Portable clamps and cables that connect all phases to each other and to earth at the work location.' },
        { term: 'Induced voltage', def: 'Voltage pushed into a dead cable by the magnetic field of live cables running next to it.' },
      ],
    },
    {
      id: 'eng.switchgear.bei',
      gist: 'Hazardous switching actions need an appointment; the IV hands the work site to the WV in writing, and re-energising only follows the WV’s handback.',
      title: 'Who may switch: appointments, handover and BEI',
      pre: [
        {
          q: 'A crew of technicians works for grid operator Liander one week and for Stedin the next. They are different companies, and yet the safety rules are almost the same. Why is that?',
          options: ['Liander and Stedin copied one another’s handbook', 'The contractor writes the rules for both', 'The law prescribes how a crew has to switch', 'Shared rules have been agreed: the BEI'],
          answer: 'Shared rules have been agreed: the BEI',
          why: 'The BEI builds on the Dutch safety standards, so a crew does not have to learn something different at each company. That prevents mistakes. Each grid operator can still add something of its own.',
        },
      ],
      parts: [
        {
          id: 'sector',
          title: 'BEI-BHS and BEI-BLS',
          teach: [
            'Dutch grid operators share their sector rules: BEI-BHS for high voltage, which in practice means MV and up, and BEI-BLS for low voltage. They turn NEN 3840 and NEN 3140 into one way of operating and one appointment policy for the whole sector, so a contractor’s crew works the same way at Liander, Stedin or Enexis.\n\nEach operator adds its own supplements on top. TenneT, for example, adds rules for its offshore platforms.',
          ],
          why: [
            'Shared sector rules make working method and appointment the same for all network operators. A contractor then does not have to relearn at each operator what an action means, and errors from confusion decrease.',
          ],
          simpler: [
            'A football league has shared rules of the game for all clubs, with each club having its own house rules. That way a referee can whistle anywhere without having to relearn how the game works.',
          ],
          ask: ['r0'],
        },
        {
          id: 'actions',
          title: 'Operating actions and appointment',
          teach: [
            'Looking is free, switching is not. An operating action that can be dangerous, such as racking out an MV breaker, may only be done by someone trained and appointed for it. Under the grid operators’ own rules, the BEI, that also goes for remote switching. Reading a fault message is not operating.\n\nThe written appointment also says whether the person may switch on their own initiative or only on an order from the IV or WV. How a switching plan is written and approved is in Grid operations and assets.',
          ],
          why: [
            'The appointment follows the danger of the action: whoever racks out a circuit breaker stands close to energy that is released in a fault. At a distance you are safe yourself, but someone else may be working on the grid.',
          ],
          simpler: [
            'A circular saw you use only after training, while anyone may pick up a screwdriver. The difference lies in what happens when someone makes a mistake, not in how often you use the tool.',
          ],
          ask: ['r1'],
        },
        {
          id: 'handover',
          title: 'Handover and handback',
          teach: [
            'The core of safe work is the handover. The IV, or the control room on his behalf, makes the work location safe and hands it to the WV: in writing, naming what is switched off, where the locks and earths are, and where the safe area ends.\n\nAt the end the WV hands back: everyone clear, work earths off, tools out. Only then may the IV switch back on. Two jobs on one section mean two handovers, and switching back waits for both.',
          ],
          why: [
            'A single person responsible at a time prevents two people from thinking the other has it covered. The written handover records what is safe, and the handback proves nobody is left in the area before it is energised again.',
          ],
          simpler: [
            'In a relay the baton passes from hand to hand in a zone: only when the outgoing runner lets go and the new one holds it is the exchange done. The IV hands the work site over in the same way, and back later.',
          ],
          example: {
            kind: 'faded',
            text: 'Stedin plans two jobs on the same 10 kV cable section on one day: a joint repair by crew A and a cable diversion for a new road by crew B, a contractor. The planner proposes one handover to crew A’s WV, “who can let crew B work under it, to save time”.',
            ask: 'What would you check, and what would you propose?',
            reveal: 'One handover for two crews means crew B works on a safe area it never received and that its own WV did not check. If crew A hands back first, the IV could switch on while crew B is still in the trench.\n\nPropose two handovers, one per WV, each with its own locks and work earths, and a rule that the section is only switched back when both have handed back. The time saving can come from one shared switching action: switch off once, earth once in the stations, and hand over twice. Ask the control room whether its form supports two WVs on one section.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'repeat',
          title: 'Repeat-back and the IV role',
          teach: [
            'Instructions by phone or radio follow a repeat-back: the receiver repeats the instruction word for word, the sender confirms, and only then is it carried out and reported done. It catches the wrong station number or the wrong switch before it is too late.\n\nIn a large organisation the IV role is split: per region, per installation type, per shift. NEN 3840 asks that split only where it is needed, because every boundary between two IVs is a place where something can fall between them.',
          ],
          why: [
            'By repeating an order back word for word the receiver shows what they actually heard. The sender hears a garble, such as a wrong station number, immediately and can correct it before anything is switched.',
          ],
          simpler: [
            'A waiter repeats the order at the table, so you hear whether it was written down correctly. A wrong order is caught at the table this way, not only when the plate sits in the kitchen.',
          ],
          ask: ['r3'],
        },
        {
          id: 'practice',
          title: 'Handovers in practice',
          teach: [
            'In practice you see handover forms, more and more in an app, earth registers in the station, and control room staff who insist on the exact repeat-back. Typical failures: a verbal handover only, a second crew starting on a handover meant for the first, a section switched back while a work earth was still on.\n\nExperts argue whether digital handovers make work safer or tempt people to click through. A sharp question: “Show me the handover for this job: what does it say is safe, and who handed it back?”',
          ],
          why: [
            'A form is only safe if it matches the situation on site. That is why for every job you ask for the form: what is on it has been made safe, and what is missing has not.',
          ],
          simpler: [
            'Before a trip you go through a packing list: what is on it is in the bag, and what is missing you notice. A handover form works like that: it forces you to name every point before anyone leaves.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Repeat it back to me: station 23, cable to 24, earthing switch in. Correct, go ahead.”',
      recall: [
        {
          q: 'There are Dutch standards for working safely on electricity. On top of that the grid operators have the BEI. A contractor asks why there are two stacks of paper. What does the BEI add?',
          hint: 'The standards are general. What does a contractor who works for several grid operators want?',
          options: ['The BEI replaces the Dutch standards, which now apply to homes', 'The BEI sets what grid operators pay for the work', 'The BEI turns the standards into one shared way of working', 'The BEI lists the switching steps for a given station'],
          answer: 'The BEI turns the standards into one shared way of working',
          why: 'The standards apply to everyone and leave some room. The grid operators filled that room in together, including who may do what. So the standards still apply, and the steps for one job are in a separate plan.',
        },
        {
          lintOk: 'SF6 sounds dangerous, so even reading the gauge seems a job for an appointed person; nothing is operated.',
          q: 'In a 10,000-volt station you may do some things once you are trained for them and your employer has authorised you in writing, because they can be dangerous. For which of these four does that apply?',
          hint: 'Picture each action as it is carried out. Where is the person, and what happens to them if it goes wrong?',
          options: ['Racking a circuit breaker on wheels out of its panel', 'Reading a fault message on a control panel further away', 'Reading the gauge that shows how much gas is in the panel', 'Looking at the drawing to see whether a switch is open'],
          answer: 'Racking a circuit breaker on wheels out of its panel',
          why: 'When racking it out you are close to live parts. If that goes wrong, you are standing next to an arc (a spark that keeps burning). Reading and looking change nothing. Note: under the BEI rules, grid operators require an authorisation for remote switching too. And you may enter the station only with someone who is authorised there.',
        },
        {
          q: 'A cable has been switched off, locked and earthed. The person responsible for the installation phones the crew leader: “Everything is off, you can start work.” What does the crew leader do?',
          options: ['Start, because the person responsible decides about this', 'Wait until it is on paper what is off and where it is safe', 'Check the locks himself, and start if they are closed', 'Test the cable himself, and start if there is no voltage'],
          answer: 'Wait until it is on paper what is off and where it is safe',
          why: 'One panel further on there may still be voltage. On paper it says what is off, where locks and earths are and where the safe area ends. After a phone call everyone remembers something slightly different. Checking locks or testing is needed too, but starting on that alone is dangerous: you do not know the limit yet.',
        },
        {
          q: 'At a grid operator one person, the IV, is responsible for the safety of an installation. Someone suggests splitting that task between four people. The standard says: do so only where it is really needed. Why?',
          options: ['Four people need more meetings, and that makes the work more expensive', 'An employer may write one letter per installation', 'Four people need four different training courses', 'Between two people a task can be left undone'],
          answer: 'Between two people a task can be left undone',
          why: 'Each sometimes thinks the other is dealing with it. With a switch that has to be opened, that can be deadly. If splitting is needed after all, the line between the tasks must be very clear.',
        },
        {
          q: 'A contractor who works in 10,000-volt stations gets a card with four terms. Which explanation goes with which term?',
          kind: 'match',
          pairs: [
            ['BEI-BHS', 'The safety rules the grid operators share for high voltage'],
            ['Operating action', 'Operating something that can be dangerous, such as racking a circuit breaker out of its panel'],
            ['Handover', 'Passing on in writing what has been made safe, and back again after the work'],
            ['Repeat-back', 'Saying back an order over the phone word for word before you carry it out'],
          ],
          why: 'Repeating catches a wrong substation number before someone operates the wrong switch. The handover does the same for the workplace: everyone knows where it is safe and where it is not.',
        },
      ],
      practice: [
        {
          q: 'A crew repairs a 10,000-volt installation. The IV is the person responsible for the installation, the WV is in charge of the work. Put in order what happens.',
          kind: 'order',
          items: [
            'The IV or the control room has the workplace made safe',
            'The IV passes on in writing to the WV what is safe',
            'The crew does the work',
            'The WV reports: everyone is gone and our earths are off',
            'The IV has the power switched on again',
          ],
          why: 'The power may go on after the WV has reported. Until then the IV cannot be sure that nobody is still at the cable. The earth in the station has to come off first too. If there are two crews, he waits for both.',
        },
      ],
      situation: {
        scene: 'You’re in a lean project at a regional grid operator to shorten switching time. A team lead proposes to drop the repeat-back on the radio for “simple” switching steps, because “it doubles the radio time and everyone knows what they’re doing”.',
        ask: 'How do you respond?',
        model: 'I wouldn’t touch the repeat-back: it is exactly what catches the wrong station or switch on the simple steps, where attention drops. Where does the switching time really go? Often it is waiting for the radio, driving between stations or plans that are not ready. Can we measure a few switching days end to end and look there first?',
        rubric: [
          'Keeps the repeat-back and explains what it catches',
          'Notes that simple steps are where errors slip through',
          'Proposes measuring where the switching time actually goes',
        ],
      },
      sayIt: 'Explain to a new project manager in 60 seconds what a handover between IV and WV is and why it must be written.',
      terms: [
        { term: 'BEI-BHS', def: 'The Dutch grid operators’ shared rules for operating and working on high-voltage installations, MV and up, built on NEN 3840.' },
        { term: 'BEI-BLS', def: 'The Dutch grid operators’ shared rules for operating and working on low-voltage installations, built on NEN 3140.' },
        { term: 'Operating action', def: 'An action on an installation, such as racking out a breaker, that can be dangerous and needs a trained, appointed person.' },
        { term: 'Handover', def: 'The written transfer of a safe work location from IV to WV, and back from WV to IV after the work.' },
        { term: 'Repeat-back', def: 'The receiver repeats a switching instruction word for word and the sender confirms before it is carried out.' },
      ],
    },
    {
      id: 'eng.switchgear.customer',
      gist: 'Beyond the ownership boundary the customer is responsible: it needs an IV, periodic inspection and a main protection that is selective with the grid operator’s.',
      title: 'The customer’s own MV installation',
      pre: [
        {
          lintOk: 'The supplier is the party a customer knows from the bill; the responsibility lies with the owner.',
          q: 'A factory gets power at 10,000 volts. Behind the connection is a room with switchgear panels and a transformer. Who has to make sure that room is safe?',
          options: ['The factory itself, which appoints someone responsible', 'The grid operator, because the room is attached to its grid', 'The installer who once built the room', 'The energy company that supplies the power'],
          answer: 'The factory itself, which appoints someone responsible',
          why: 'What stands behind the connection belongs to the factory, just like the fuse box at your home. If the factory has no knowledge of such voltage, it hires someone. It remains responsible itself. That person is called the IV in Dutch.',
        },
      ],
      parts: [
        {
          id: 'station',
          title: 'Ownership boundary and own IV',
          model: { id: 'eng.switchgear.customer.station', after: 0 },
          teach: [
            'A large customer, such as a factory, hospital or data centre, often has its own MV installation: a customer station with its own switchgear, transformers and cables behind the grid connection. The ownership boundary, set in the connection agreement, divides it: on one side the grid operator’s equipment, on the other the customer’s.\n\nBehind that boundary the customer is owner and responsible. Under NEN 3840 that means an IV for the installation, often an external IV hired from a service company when the firm has no MV expertise itself.',
          ],
          why: [
            'The network operator can only manage what it owns and knows. That is why the connection agreement records where its responsibility ends, and the customer behind it must appoint someone to operate the installation safely.',
          ],
          simpler: [
            'The delivery person stops at the letterbox: what lies inside is yours. The ownership boundary works the same: beyond that line you are the owner and so also the one who must see that it stays safe.',
          ],
          ask: ['r1'],
        },
        {
          id: 'protection',
          title: 'The customer’s main protection',
          teach: [
            'The grid operator sets requirements at the boundary. The most important is the main protection: the customer’s incoming breaker with relays that must trip faster than the operator’s feeder breaker, so a fault in the factory does not take the feeder out. That is selectivity across the boundary.\n\nIf the operator’s relay trips at 0.7 s, and the grading margin is 0.3 s, the customer’s main protection must trip within 0.4 s.',
          ],
          why: [
            'By setting the customer’s main protection faster than the network operator’s relay, a fault in the factory trips before the feeder reacts. The difference in time is the time step.',
          ],
          simpler: [
            'In a shopping centre a short circuit in a shop trips the circuit of that shop, not the circuit of the whole centre. That way the other shops keep their lights on.',
          ],
          ask: ['r0'],
        },
        {
          id: 'inspection',
          title: 'Inspection and state of the art',
          teach: [
            'NEN 3840 asks a periodic inspection: at least once a year a visual check of the switch rooms, and the IV decides whether measurements are needed, such as earth resistance, thermography (heat images) or partial discharge, tiny sparks in insulation.\n\nThe reference is the state of the art: the installation must meet today’s safety level, not the level of the year it was built. Under NEN 3840 a deviation from it is a defect, and the IV judges its risk, from “switch off now” to “accept”.',
          ],
          why: [
            'Insulation, contacts and joints age slowly and invisibly until a fault. Looking and measuring periodically finds the ageing before it becomes a failure, and comparing with today’s state of the art shows what no longer suffices.',
          ],
          simpler: [
            'At a playground the keeper looks periodically for rust, loose bolts and worn hinges, even when nobody complains. Many defects you only see by looking for them on purpose.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'old',
          title: 'Old installations and the grid',
          teach: [
            'Many customer installations are old: oil-filled breakers from the 1970s or 1980s, panels without internal arc classification, relays with settings nobody can find. Maintenance is often skipped because the installation “just works” and shutting it down stops production.\n\nWhen the grid changes, the customer may not notice: a higher fault level, new settings at the operator. The operator informs; the customer must act.',
          ],
          why: [
            'An installation is built for the fault level of that time. If the grid grows, more current flows in a fault than the switches can handle, even if the customer changed nothing.',
          ],
          simpler: [
            'An old barn was built for what came onto the farmyard then: a small tractor. If a much heavier machine arrives later, the floor may not hold it. The building did not change, the load did.',
          ],
          ask: ['r5'],
        },
        {
          id: 'practice',
          title: 'The customer side in practice',
          teach: [
            'In practice you see a locked MV room with the IV’s name on the door, an inspection report with open defects, and an operator’s switching point the factory may not touch. Experts argue about external IVs who visit twice a year: are they really in control?\n\nA sharp question at a factory: “Who is your IV for the MV installation, when was the last inspection, and what is still open from it?”',
          ],
          why: [
            'An external IV only sees what can be seen during a visit. Defects that develop in between, such as a lost setting or a breaker that falls below its rating, go unnoticed until the next fault.',
          ],
          simpler: [
            'A beekeeper looks inside the hives, not only from the outside: the bees can look healthy from outside while a disease sits in the combs. An inspector who drops by now and then therefore mostly sees what is visible.',
          ],
          example: {
            kind: 'faded',
            text: 'A food factory in Brabant has its own 10 kV installation from 1986: oil-filled breakers, relays from the same year, last maintenance twelve years ago. The IV role sits with the technical manager, who has no MV training. Enexis informs the factory that its feeder relay is now set at 0.7 s, with a grading margin of 0.3 s, and that the fault level at the connection has risen to 15 kA. The breakers are rated 12.5 kA.',
            ask: 'What would you put on the factory’s action list, and in what order?',
            reveal: 'First the role: appoint a qualified IV, internal or external, because the current IV cannot judge MV risks. Then the urgent defect: the breakers are rated 12.5 kA on a 15 kA spot, so a heavy fault may not be interrupted; the IV decides on interim measures and plans replacement.\n\nThe main protection must trip within 0.4 s, one time step before the Enexis relay; check the old relay settings against that, or the next fault in the factory takes out the Enexis feeder too. Then an inspection to today’s state of the art, and a maintenance plan with planned shutdowns, agreed with production.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What engineers say: “That’s the customer’s side of the boundary. We tell them the fault level and the setting; they have to act on it.”',
      recall: [
        {
          q: 'A factory and a neighbourhood hang on the same power cable. In a short circuit the grid operator switches that cable off after 1 second. The factory also has its own protection. How fast must that be for a short circuit in the factory?',
          hint: 'Two protection devices see the same fault in the factory. What do the neighbours notice if the wrong one goes first?',
          options: ['Faster than 1 second, so the neighbourhood keeps its power', 'Also 1 second, so both switch off together', 'Slower than 1 second, so the grid operator can step in first', 'It does not matter, because the grid operator switches off anyway'],
          answer: 'Faster than 1 second, so the neighbourhood keeps its power',
          why: 'If the factory’s main protection is faster, the fault is gone before the grid operator has to do anything. Just the factory is then without power. There must be enough time in between, usually at least 0.3 seconds.',
        },
        {
          q: 'In a factory there is a room with 10,000-volt switchgear panels. Part belongs to the grid operator, part to the factory. A panel breaks. How do you know who has to repair it?',
          options: ['See which side of the meter the panel is on', 'See whether the panel is inside or outside the fence', 'See in the contract where the boundary lies', 'See who last operated the panel'],
          answer: 'See in the contract where the boundary lies',
          why: 'The connection agreement states the ownership boundary: up to which point the equipment is the grid operator’s. Everything behind it is the factory’s, even if it stands in the same room. A fence or a meter says nothing about that.',
        },
        {
          q: 'An inspector checks a factory’s switchgear panels. They date from 1978. The factory boss says: “When they were built, they were approved.” What does the inspector test against?',
          options: ['The rules of 1978, as long as the panels were not rebuilt', 'The instructions of the panel maker, if they still exist', 'The demands of the grid operator, which supplies the power', 'The safety level of today, even though they are old'],
          answer: 'The safety level of today, even though they are old',
          why: 'The people who work there now run the risk now. That is why the state of the art counts: what we consider safe today. A difference from that is a defect, and the person responsible judges how big the risk is. The rules of 1978 explain why the panel was built that way, not whether it is safe enough now.',
        },
        {
          q: 'A factory has a room of its own with 10,000-volt switchgear panels. Nothing ever goes wrong, so nobody ever goes there. How often must someone at least go and look, according to the standard?',
          options: ['After a fault in the room', 'Once a year, fault or no fault', 'Once in five years, at an inspection', 'When something in the room is rebuilt'],
          answer: 'Once a year, fault or no fault',
          why: 'Moisture, dust and loose connections show up on a simple round, before they cause a fault. Too much can happen in five years. The person responsible decides whether measurements are needed too, for example with a thermal camera.',
        },
        {
          q: 'A factory with its own 10,000-volt installation talks to the grid operator. The report contains four terms. Which explanation goes with which term?',
          kind: 'match',
          pairs: [
            ['Customer station', 'A large customer’s own room with switchgear panels and transformers'],
            ['Ownership boundary', 'Point where the grid operator’s equipment ends and the customer’s begins'],
            ['Main protection', 'Circuit breaker where the power comes in, set faster than that of the grid operator'],
            ['State of the art', 'What we consider safe today, for an old installation too'],
          ],
          why: 'The boundary decides who has to repair something. The fast main protection keeps a fault in the factory inside the factory. The last one is the yardstick in an inspection.',
        },
        {
          q: 'The high-voltage room of a factory has had the same protection for twenty years. The grid around it has changed, and the settings are no longer right. The grid operator has reported that. Who has to have them adjusted?',
          options: ['The grid operator, because it changed the grid', 'The factory, because that room belongs to it', 'The installer, because he set the protection', 'The regulator, because it checks the settings'],
          answer: 'The factory, because that room belongs to it',
          why: 'The grid operator must let them know, but may not simply touch someone else’s installation. If the factory does nothing, a fault in the factory can leave the neighbours without power too.',
        },
      ],
      practice: [
        {
          q: 'A factory has old 10,000-volt switchgear panels. Nobody is responsible for them, and a few circuit breakers can burst open in a heavy short circuit. Put in order: first who is in charge, then from urgent to less urgent.',
          kind: 'order',
          items: [
            'Appoint someone who knows such installations as the person responsible (IV)',
            'Deal with the circuit breakers that can burst open',
            'Check whether the protection switches off in time',
            'Make a plan for inspection and maintenance in the years after',
          ],
          why: 'Without someone with knowledge nobody can judge the danger. After that, whatever can injure people comes first. The protection decides how long a fault lasts and who loses power with it. The plan keeps it safe after that.',
        },
      ],
      situation: {
        scene: 'You’re at a plastics factory that runs 24/7. The plant manager says: “Our MV room is the grid operator’s business, they come by when something breaks. We have no time to shut down for maintenance.”',
        ask: 'What do you ask?',
        model: 'Where is the ownership boundary in your connection agreement? Behind it the installation is yours, including the duty to have an IV, to inspect and to maintain. Who is your IV now, and when was the last inspection? If shutdowns are the problem, can we plan them with production, for example during a yearly stop, rather than wait until a breaker fails under a fault?',
        rubric: [
          'Clears up who owns which part via the ownership boundary',
          'Names the customer’s duties: IV, inspection, maintenance',
          'Turns the shutdown problem into a planning question',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds what owning an MV installation means for him.',
      terms: [
        { term: 'Customer station', def: 'A large customer’s own MV installation with switchgear and transformers behind the grid connection.' },
        { term: 'Ownership boundary', def: 'The point, set in the connection agreement, where the grid operator’s equipment ends and the customer’s begins.' },
        { term: 'Main protection', def: 'The customer’s incoming breaker and relays, set to trip faster than the grid operator’s feeder protection.' },
        { term: 'Periodic inspection', def: 'The recurring check of an installation under NEN 3840, at least a yearly visual check, plus measurements where the IV decides.' },
        { term: 'State of the art', def: 'Today’s safety level, against which an installation is judged, whatever year it was built.' },
      ],
    },
  ],
};
