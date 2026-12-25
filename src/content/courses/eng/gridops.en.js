// eng.gridops (EN): grid operations and asset management at a regional grid operator, as four topics × four levels: from request to connection, field work, outages and asset risk, congestion management in operations.
export default {
  lessons: [
    // ── Topic 1: From request to connection ──
    {
      id: 'eng.gridops.request',
      gist: 'After a complete request comes a quote (small consumers: 10 working days); large connections get 26 weeks if simple, 52 if medium, plus regional waiting.',
      title: 'Requesting a connection: offer and terms',
      pre: [
        {
          q: 'A hair salon requests a 3 × 50 A connection, a steelworks a 10 kV connection on medium voltage. What mainly decides which rules and terms apply?',
          options: ['Whether the connection is in a city or in the countryside', 'The customer’s annual use in kWh', 'Connection size: up to or above 3 × 80 A', 'The sector the customer operates in'],
          answer: 'Connection size: up to or above 3 × 80 A',
          why: 'Up to and including 3 × 80 A is small consumption, with its own terms; above that the customer is a large consumer, with other terms and often a capacity question first.',
        },
      ],
      parts: [
        {
          id: 'size',
          title: 'Small and large consumers',
          teach: [
            'A connection starts with a request to the regional grid operator, such as Liander, Stedin or Enexis. The first split is size. Small consumption goes up to and including 3 × 80 A and hangs on the LV cable in the street (low voltage, 400/230 V).\n\nAnyone asking for more is a large consumer: an own cable from the secondary substation or an MV connection (medium voltage, 10 or 20 kV).',
          ],
          why: [
            'LV cables in the street share their limited capacity between many connections. A large customer would swallow the room of the neighbours, so it gets its own cable from the secondary substation or a connection on MV.',
          ],
          simpler: [
            'Think of a block of flats with a shared lift. Ordinary residents with their shopping fit in easily. A company that wants to move heavy machines gets its own goods lift, otherwise it keeps the lift busy for everyone. The street cable and a large customer work the same way.',
          ],
          ask: ['r4'],
        },
        {
          id: 'offer',
          title: 'Quote and realisation',
          teach: [
            'After a complete request the operator sends a connection offer: what is built, what it costs and when. For small consumption the ACM’s code says it must arrive within 10 working days.\n\nThe customer accepts and pays, and then realisation starts: design, work preparation and execution. An incomplete request goes back, and then the clock starts again.',
          ],
          why: [
            'For an offer the operator first has to make a design and a price, and that only works with all the customer’s details. If something is missing, that work cannot start and the request goes back.',
          ],
          simpler: [
            'A builder who has to price an extension needs the measurements and the wishes before anything else. Without a drawing there is nothing to calculate, so the builder asks again. Only when everything is on the table does the price get written down. Then come agreement, payment and the real work.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'term',
          title: 'The connection period',
          teach: [
            'The connection term is the time the operator has to deliver. Until 21 February 2025 the Electricity Act set a fixed term of 18 weeks; it was dropped because, according to the European Court, the regulator must set such terms, not the legislator. The Energy Act, in force since 1 January 2026, also asks only for a reasonable term.\n\nFor small consumption the ACM is working on concrete terms; in disputes it took 18 to 22 weeks as a starting point.',
          ],
          why: [
            'A fixed term in the law applies to every job, while a cable across a meadow is far less work than a cable under a busy street. A regulator can weigh terms per type of job and adjust them.',
          ],
          simpler: [
            'A removal firm cannot promise every customer the same time. A studio is emptied quickly, a house full of cupboards takes far more work. So you agree that the job is done in a reasonable time, and someone who knows the trade decides what is reasonable for each kind of move.',
          ],
          ask: ['r2'],
        },
        {
          id: 'large',
          title: 'Periods for large connections',
          teach: [
            'For large connections the ACM decided terms in March 2024; they apply since 1 January 2025, now in the Electricity System Code (earlier the Grid Code). After a complexity analysis: 26 weeks for simple jobs, 52 for medium ones; complex ones get a custom term the operator must justify.\n\nA regional waiting time may come on top, set per quarter and region from the stock of work: at most 40 weeks in 2025, falling two weeks a year to 20 at the end of 2034.',
          ],
          why: [
            'The region is waiting on work that is already there: the bigger the stock, the longer a new job waits before it starts. So a waiting time that differs per quarter and region comes on top of the working time.',
          ],
          simpler: [
            'At the dentist a filling takes less time than a crown, so each treatment has its own duration. On top of that you sometimes wait for an appointment, because the diary is full. The fuller the diary, the longer that wait. Large connections work the same way: the length of the work, then the waiting on top.',
          ],
          ask: ['r0'],
        },
        {
          id: 'capacity',
          title: 'Waiting for work or capacity',
          teach: [
            'Keep two things apart: the connection, the physical piece of cable and meter, and transport capacity, the right to take or feed in power. If there is no transport capacity, the customer goes on the queue and the term moves until there is room.\n\nAsk in every conversation: “Is this customer waiting for work, or for capacity?” The answer decides who can solve it.',
          ],
          why: [
            'Laying a cable and a meter is work at one place. Transport capacity is room in the whole grid behind it: if too much demand or feed-in is already on it, a new customer does not fit.',
          ],
          simpler: [
            'A door to a cinema screen exists, but that does not get you inside. If the screen is full, you stay outside. The door is the connection, the free seats are the transport capacity. The door can be built; the seats depend on the room.',
          ],
          example: {
            kind: 'worked',
            text: 'A dairy plant near Tilburg requests a 2 MVA MV connection. There is transport capacity at the substation. Enexis rates the job as medium: a new 1.5 km MV cable with a permit under a provincial road. That gives 52 weeks.\n\nThe regional waiting time this quarter is 16 weeks, because the crews in that region are fully booked. Together that is a latest term of 68 weeks, just over a year and a quarter.\n\nThe bakery round the corner, at 3 × 63 A, falls under small consumption: an offer within 10 working days, and a reasonable term for which the ACM took 18 to 22 weeks as a starting point.',
          },
          ask: ['r3', 'r5'],
        },
      ],
      said: 'What engineers say: “The offer’s out, but that customer isn’t waiting for our work. He’s waiting for transport capacity, and that only comes after the reinforcement.”',
      recall: [
        {
          q: 'A large connection is rated as simple and there is transport capacity. What is the latest period for the customer?',
          options: ['52 weeks, plus the regional waiting time of that quarter', '26 weeks, with the regional waiting time already included', 'A reasonable period, without a set number of weeks', '26 weeks, plus the regional waiting time of that quarter'],
          answer: '26 weeks, plus the regional waiting time of that quarter',
          why: 'Simple jobs get 26 weeks; the regional waiting time of that quarter comes on top. Medium jobs get 52 weeks, complex ones a tailored period.',
        },
        {
          q: 'Within what time must an operator send an offer for a small-consumption connection, after a complete request?',
          options: ['Within 18 weeks of the request', 'Within 10 working days', 'Within a reasonable term, with no limit', 'Within 26 weeks of the request'],
          answer: 'Within 10 working days',
          why: 'The ACM’s code gives 10 working days for the offer; the 18 weeks was about the whole connection and was taken out of the law in 2025.',
        },
        {
          q: 'What changed about the connection term on 21 February 2025?',
          hint: 'Think about how different a house and a large factory are, and what that means for one rule for both.',
          options: ['The 18 weeks became 26 weeks for small and 52 for large consumption', 'The term stayed 18 weeks, but the ACM may now deviate from it', 'The fixed 18 weeks went; a reasonable term applies', 'The Energy Act took over the term and made it 12 weeks'],
          answer: 'The fixed 18 weeks went; a reasonable term applies',
          why: 'According to the European Court the regulator should set terms; the statutory 18 weeks went, and the ACM is working out what replaces it.',
        },
        {
          q: 'A large consumer has a signed offer, but there is no transport capacity in its area. What happens to its connection term?',
          hint: 'Separate two things: the cable to the site and the right to use power over it. What does the term wait for here?',
          options: ['It moves until transport capacity is available', 'The operator is fined once the connection term of 52 weeks has passed', 'The connection term lapses and the customer has to apply again', 'It stays 26 weeks, as the code sets for simple jobs'],
          answer: 'It moves until transport capacity is available',
          why: 'Without transport the connection need not be ready earlier than the transport; the customer is on the queue.',
        },
        {
          q: 'Which of these customers falls under small consumption, with the periods that go with it?',
          hint: 'Look at two things in each option: the size of the fuse and where the cable comes from.',
          options: ['A factory with its own cable from the secondary substation', 'A shop with 3 × 80 A on the LV cable in the street', 'A data centre with a 10 kV MV connection', 'An industrial estate with its own substation'],
          answer: 'A shop with 3 × 80 A on the LV cable in the street',
          why: 'Small consumption goes up to and including 3 × 80 A and hangs on the LV cable in the street. A cable of its own from the secondary substation or an MV connection is large consumption.',
        },
        {
          q: 'A customer wants a connection and reads the grid operator’s information. Which explanation goes with which term?',
          kind: 'match',
          pairs: [
            ['Small consumption', 'Up to and including 3 × 80 A, on the LV cable in the street'],
            ['Large consumer', 'Above 3 × 80 A, with its own cable or on MV'],
            ['Quote', 'Offer saying what is coming, what it costs and when'],
            ['Regional waiting time', 'Extra time on top of the period for large connections, set per quarter and region'],
          ],
          why: 'Size, 3 × 80 A, splits small from large consumption. The quote is the offer, and the regional waiting time comes on top of the period for large connections only.',
        },
      ],
      practice: [
        {
          q: 'A customer wants a new connection. Put what happens in order, from first to last.',
          kind: 'order',
          items: [
            'The customer submits a complete request',
            'The grid operator sends a quote',
            'The customer accepts and pays',
            'Realisation starts: design, work preparation and execution',
          ],
          why: 'The quote only follows a complete request, and realisation only starts after acceptance and payment. An incomplete request goes back and the clock starts again.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator, at the table with the connections team. An account manager complains: “Customers call in anger, we’re missing our terms.”',
        ask: 'What do you ask first?',
        model: 'Which customers are we talking about: small or large consumption? And are they waiting for our work or for transport capacity? For those waiting for work, I want to see which term we promised, with which waiting time, and where the weeks go. For those waiting for capacity, the question is when the reinforcement is ready, and whether we say so honestly.',
        rubric: [
          'Splits small and large consumption',
          'Separates waiting for work from waiting for transport capacity',
          'Asks which term and waiting time were promised',
        ],
      },
      sayIt: 'Explain to a new colleague in 60 seconds which terms apply to a small and a large connection, and why “waiting for capacity” is something else.',
      terms: [
        { term: 'Small consumption', def: 'Connections up to 3 × 80 A, on the LV cable in the street.' },
        { term: 'Large consumer', def: 'A customer with a connection above 3 × 80 A; in congested areas these wait for capacity.' },
        { term: 'Connection offer', def: 'The operator’s proposal after a complete request: what is built, what it costs and when.' },
        { term: 'Connection term', def: 'The time an operator has to deliver a connection: by law a “reasonable term”; the fixed 18 weeks was dropped in 2025.' },
        { term: 'Regional waiting time', def: 'Extra time on top of the connection term for large consumption, set per quarter and region from the stock of work; at most 40 weeks in 2025, falling to 20 by the end of 2034.' },
      ],
    },
    {
      id: 'eng.gridops.chain',
      gist: 'Lead time is calendar time from request to working connection; look at the waiting, not only at the work.',
      title: 'From request to commissioning',
      pre: [
        {
          q: 'For a typical grid reinforcement or new MV connection, what share of the total lead time (calendar time from request to working connection) is actual work in the field?',
          options: ['About a third of the lead time', 'Roughly half, the rest is waiting', 'About a quarter of the lead time', 'Usually under 10%'],
          answer: 'Usually under 10%',
          why: 'Most of the lead time is waiting: for preparation, permits, materials and switching.',
        },
      ],
      parts: [
        {
          id: 'chain',
          title: 'The chain and the lead time',
          teach: [
            'The chain: request, offer and contract, work preparation (design, site survey, switching plan), permits (consent from the municipality, and a KLIC notification before any digging, which tells you where other cables and pipes lie), materials, crew planning (own staff or contractor), execution, commissioning, and finally as-built and administrative close.\n\nEach step is often another team and another system, and every handover loses information.',
            'Lead time is the calendar time from request to working connection. For a reinforcement it is often months to years, while the field work takes days.\n\nThe term the operator has is a ceiling: a reasonable term for small consumption, 26 or 52 weeks plus regional waiting time for large consumption. The question here is why the chain runs so close to it.',
          ],
          why: [
            'Each team works in its own system and passes the job on as a message or a file. What does not fit in that message drops out at every handover, and the next team has to find it out again.',
            'Between two steps a job often sits still in a queue, because the next team has other work first. Those pauses add up to months, while the real work on site is done in days.',
          ],
          simpler: [
            'Think of the whispering game: a sentence goes from child to child by whispering. At the end hardly anything is left of it. A job that passes through many teams works the same way. Each team passes on what it understood, and a bit disappears every time.',
            'A parcel from the web shop to your door spends little time on the van. Most of the time it lies still in a depot or sorting centre, waiting. A connection works the same way. The field work is the short drive, and the rest of the months is waiting between the steps.',
          ],
          ask: ['r4'],
        },
        {
          id: 'wait',
          title: 'Where the flow breaks',
          teach: [
            'Where flow breaks: queues before work preparation, permits that take weeks to months, long delivery times for transformers and MV switchgear, waiting for a switching slot, rework when data or designs change.\n\nLook at waiting, not just working. Follow ten orders end to end and write down for each step how long it waited and how long it was worked on. Steps often run one after another that could run in parallel.',
          ],
          why: [
            'Steps that follow each other add up their waiting. Steps that do not depend on each other can run at the same time, and then only the longest decides the total time.',
          ],
          simpler: [
            'When you cook pasta with sauce, you do not start the sauce only when the pasta is done. You put both on the heat together, and the meal is ready when the slowest part is ready. A permit and materials work the same way: run them side by side, not in a row.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'ready',
          title: 'The readiness check',
          teach: [
            'Release a job to execution only when everything is ready: design, permit, material, switching plan and crew. A simple readiness check stops crews arriving at jobs that cannot be done.\n\nIt feels slower at first; it makes the weekly schedule reliable. Experts argue about how strict to be: a job 90% ready tempts everyone. Ask: “What share of jobs passes the check on its first try?”',
          ],
          why: [
            'A crew that arrives without a permit or materials cannot start, and its day is lost. The job slips, and the jobs planned after it move with it. A check beforehand stops that chain.',
          ],
          simpler: [
            'A pilot goes through a checklist before every flight and takes off only when everything is ticked off. It feels slow, but finding a missing part in the air is far worse. A job works the same way: tick off that everything is ready before the crew is sent.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'commission',
          title: 'Commissioning and as-built records',
          teach: [
            'Commissioning closes the loop: tests such as an insulation test and a phase check (are the three phases in the right order?), protection settings, switching back in via the plan, and the as-built drawings into the GIS (the map-based register of the grid).\n\nSkip that last step and the next job starts on wrong data. A common failure: the job is “done” for the crew but stays open for months in the administration.',
          ],
          why: [
            'A job is only done when tests prove that everything works and the drawings show what is really there. Otherwise the next designer relies on the old map, and that costs time on site again.',
          ],
          simpler: [
            'A library only takes a returned book off the list when it is scanned in. If that step is skipped, the computer still shows the book with the borrower, and the next visitor searches in vain. A job in the administration stays open while the crew finished long ago in the same way.',
          ],
          example: {
            kind: 'worked',
            text: 'You followed ten reinforcement orders. Average lead time: 34 weeks. Of that, 8 weeks waiting for work preparation, 3 weeks of preparation, 9 weeks for the permit (applied for after the design is finished), 13 weeks for materials (ordered after the permit is granted) and 1 week of execution.\n\nPermit and materials run in series: 22 weeks together. Apply for the permit and order long-lead materials as soon as the design is fixed, and they run in parallel. Lead time becomes 25 weeks, without anyone working faster.\n\nThe risk: material ordered for jobs that get cancelled; standard materials limit that, because they can go to another job. Next, the 8-week queue before preparation: are too many jobs started at once?',
          },
          ask: ['r2'],
        },
      ],
      said: 'What engineers say: “The design’s been ready since March. We’re waiting on the municipality, and then the transformer has a 30-week delivery time.”',
      recall: [
        {
          q: 'For a reinforcement the permit takes 6 weeks and the materials 14 weeks. Both can start as soon as the design is fixed. How many weeks after that can the work begin at the earliest?',
          options: ['About 6 weeks, the quicker of the two sets the pace', 'About 14 weeks, the longest step sets the pace', 'About 20 weeks, the times add up', 'About 10 weeks, the average of the two'],
          answer: 'About 14 weeks, the longest step sets the pace',
          why: 'Steps that run side by side cost only the time of the longest one. Only when they come one after the other do they add up.',
        },
        {
          q: 'A job on the grid only enters the weekly schedule when design, permit, material and switching plan are ready: the readiness check. What do you prevent with that?',
          hint: 'The name says something is checked for being ready. Ask what, and who suffers if it is not.',
          options: ['Crews standing at a job that cannot be done yet', 'Customers asking for new connections too often', 'A permit from the municipality being needed', 'A colleague checking the switching plan once more'],
          answer: 'Crews standing at a job that cannot be done yet',
          why: 'If one thing is missing, the crew drives for nothing and a day is lost. An announced interruption is then called off too. So you solve what is not ready before the crew sets off.',
        },
        {
          q: 'After a job the crew draws in the map system (GIS) how the cable really lies: the as-built record. One crew skips that. Which problem does it cause later?',
          hint: 'As-built means recording what was really done. Who relies on that record later?',
          options: ['The customer is not billed for the connection', 'The protection settings are lost from the relay', 'The next job starts with a map that is wrong', 'The crew is not paid for the hours worked'],
          answer: 'The next job starts with a map that is wrong',
          why: 'The next designer and digging crew trust that map. If the cable lies somewhere else than drawn, the design is wrong or an excavator hits it.',
        },
        {
          q: 'You want to know why connection orders take so long, and you follow ten of them through every step. What do you note at each step?',
          options: ['Cost and deviation from budget of the step', 'Who did the step and when it was finished', 'End date and whether the step finished on time', 'How long it waited and how long it was worked on'],
          answer: 'How long it waited and how long it was worked on',
          why: 'Lead time is mostly waiting; you only see that if you measure it per step.',
        },
        {
          q: 'A grid operator makes a new connection. Put the main steps in order.',
          kind: 'order',
          items: [
            'Quote and contract',
            'Work preparation: design, site visit and switching plan',
            'Permits and materials',
            'Execution by the crew',
            'Commissioning and as-built records',
          ],
          why: 'Without a contract nobody makes costs, and without a design you do not know which permit and material you need. The crew only comes when those are there. The as-built record closes the job, because only then do you know how it really lies.',
        },
      ],
      practice: [
        {
          q: 'Which things must be ready before a job is released for execution? Select all that apply.',
          kind: 'all',
          options: ['The design', 'The as-built drawing of this job', 'The materials', 'The commissioning of the connection', 'The approved switching plan'],
          answers: ['The design', 'The materials', 'The approved switching plan'],
          why: 'Design, permit, materials, switching plan and crew must be ready. The as-built drawing and the commissioning only come after execution.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. The head of a regional unit says: “Our lead time for MV reinforcements is 40 weeks, we need 25. My people already work overtime.”',
        ask: 'What do you propose to find out where the time goes?',
        model: 'If people already work hard, the time is probably in the waiting. I’d propose to follow ten recent orders from request to commissioning with your team, and write down per step the waiting time and working time. Then we look at which steps run in sequence but could run in parallel, and how many jobs are started at once.',
        rubric: [
          'Points out that lead time is mostly waiting, not working harder',
          'Proposes tracing real orders end to end with the team',
          'Looks at sequential steps and the number of jobs started',
        ],
      },
      sayIt: 'Explain to a new consultant in 60 seconds the steps from a customer’s request to a working connection, and where it usually stalls.',
      terms: [
        { term: 'Work preparation', def: 'Permits, maps, materials and planning before execution.' },
        { term: 'KLIC notification', def: 'Mandatory notification before digging, to get the location of cables and pipes.' },
        { term: 'Lead time', def: 'Calendar time from request to working connection, waiting included.' },
        { term: 'Readiness check', def: 'Check that design, permit, material, switching plan and crew are all ready before a job is planned.' },
        { term: 'Commissioning', def: 'Testing and switching a new or repaired part into service.' },
      ],
    },
    {
      id: 'eng.gridops.data',
      gist: 'Every error in the grid records costs days; close a job only when the as-built drawings are processed.',
      title: 'Asset data and digital twins',
      pre: [
        {
          q: 'Which part of a grid operator’s network is least measured?',
          options: ['The substations from high to medium voltage', 'The MV cables (medium voltage) from the substation', 'The connections of large companies', 'The low-voltage cables in the street'],
          answer: 'The low-voltage cables in the street',
          why: 'A substation has meters everywhere, because a fault there hits a whole town. In the street, measuring was not needed for a long time: the grid had room enough. With heat pumps and solar panels that has changed, and that is where you know least.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Three kinds of data',
          teach: [
            'Three kinds of data. Registration: what is where, kept in the GIS, the map-based register of cable routes, cable types, joints (the connections between cable lengths), stations and connections. Condition data: inspections, partial-discharge measurements (tiny sparks inside ageing insulation), oil analysis of transformers, failure history. Load: measurements in substations, more and more in MV and LV stations, and smart-meter data.\n\nRegistration feeds design, condition feeds replacement, load feeds capacity decisions.',
          ],
          why: [
            'Each kind of data answers a different question: what is where, how healthy is it, how heavily is it used. For a design, a replacement and an expansion you therefore need a different kind each time.',
          ],
          simpler: [
            'A car has several kinds of data. The plate and the model say which car it is, the roadworthiness test says what shape it is in, and the odometer says how heavily it is used. For the question which tyres to fit you need other data than for the question when to replace it.',
          ],
          ask: ['r4'],
        },
        {
          id: 'errors',
          title: 'What a GIS error costs',
          teach: [
            'Registration was built over decades, partly from paper drawings. Typical errors: unknown cable type, an unregistered joint, a wrong route, a house on the wrong LV cable.\n\nThen the designer has to check on site, the dig crew finds surprises, and the switching plan gets rewritten. Each surprise costs days, and planners learn to add slack to every job. You hear it as: “GIS says paper-insulated, the crew found XLPE”: the register shows the older oil-and-paper cable, the ground holds the newer plastic-insulated type.',
          ],
          why: [
            'Planners trust the map and design on it. If a cable type or route is wrong, it only shows when the crew starts digging, and then the design and switching plan have to be redone.',
          ],
          simpler: [
            'A navigation app with an old map happily sends you down a street that has long been closed. You only find out when you are standing there, and then you have to look for another route. A crew finds out when digging that the cable lies differently from what the register says.',
          ],
          ask: ['r1'],
        },
        {
          id: 'asbuilt',
          title: 'The as-built loop',
          teach: [
            'The loop that makes it worse: after each job, the crew hands in as-built drawings, showing what was really laid. If those come late or incomplete, the GIS gets worse with every job, and the as-built backlog becomes a hidden queue.\n\nFix it at the source: make as-built simple, with photos and an app, and close a job only when its drawings are processed. Ask: “How many weeks of as-built work are waiting?”',
          ],
          why: [
            'Every job that does not reach the register leaves a difference between map and grid. The next job builds on that difference, so the deviations pile up.',
          ],
          simpler: [
            'A gardener plants bulbs and never writes down where. In autumn the gardener digs a new bed and loses the bulbs, or finds them only when the spade is in. Every time nothing is written down, the map of the garden gets worse. A backlog of as-built drawings grows the same way.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'twin',
          title: 'Digital twin and topology',
          teach: [
            'A digital twin is a connected computer model of the grid, topology plus asset data plus measured load, that lets you calculate loads and simulate switching or new connections. Topology means what is connected to what: which house on which cable, which cable to which station.\n\nA twin is only as good as its topology. One built on LV connections that are 85% right gives wrong congestion answers for whole streets.',
          ],
          why: [
            'A model calculates how current spreads over the connections. If a connection is wrong in it, the model puts the load on the wrong cable and the answer for the whole street is off.',
          ],
          simpler: [
            'On a metro map the lines connect to each other. If an interchange is drawn wrong, the route planner sends travellers over a link that does not exist. Every advice via that interchange is then wrong. A digital twin is only as good as the connections in it.',
          ],
          ask: ['r2'],
        },
        {
          id: 'clean',
          title: 'Clean up or repair',
          teach: [
            'Experts argue whether to clean data in one big project or fix it where it hurts. Big cleanups decay again unless the inflow is fixed.\n\nSmart meters could show which house sits on which cable, but privacy rules limit how operators may use their data, so it is often used per street or station. Ask: “How complete is the topology, and how do you know?”',
          ],
          why: [
            'Errors keep coming in as long as the source makes them, for example an as-built record entered wrongly. A clean-up removes the old errors, but new ones flow straight back in.',
          ],
          simpler: [
            'Anyone who mops a wet floor while the tap is running is soon at it again. The water keeps coming. Turn the tap off, then mop where it hurts. With data, the tap is the place where the errors are made.',
          ],
          example: {
            kind: 'faded',
            text: 'A region prepares 1,000 jobs a year. In 25% of them the work preparer hits a data error that needs an extra site visit: half a day of preparer time and about one week of delay.\n\nManagement proposes a two-year project to clean up all GIS data.',
            ask: 'What would you do next?',
            reveal: 'That is 250 jobs a year: about 125 preparer days, more than half a full-time person, plus 250 job-weeks of delay. That is worth fixing, but not blindly.\n\nTake the last 50 jobs with a data error and sort the errors by type: is it mostly LV topology, cable types, or missing joints? Fix the top one or two first, where they are used. Check the as-built backlog too: if drawings take months to process, any cleanup is undone within a year.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “GIS says paper-insulated, the crew found XLPE and a joint nobody registered. Switching plan’s back to the drawing board.”',
      recall: [
        {
          q: 'A crew replaced a joint and found a different cable type than the GIS showed. What must happen at the end of the job so the next designer is not surprised?',
          options: ['Have a colleague check the switching plan', 'Add the cable to the next inspection round', 'Recalculate the load on this cable', 'Record in the register what was built'],
          answer: 'Record in the register what was built',
          why: 'Without it, every job makes the GIS a little more wrong.',
        },
        {
          q: 'Just before execution a work preparer sees that the GIS shows a different cable type than the one in the ground. What is usually the consequence for the job?',
          options: ['The job is cancelled and the work preparation starts over', 'Design and switching plan must be redone, the job slips', 'The grid operator has to apply for the permit again', 'The cable is replaced as a precaution'],
          answer: 'Design and switching plan must be redone, the job slips',
          why: 'A different cable type or route means another look on site, adjusting the design and the switching plan and rescheduling the crew: that costs days.',
        },
        {
          q: 'A digital twin gives a congestion answer for a whole street that the field crew does not recognise. What is the most likely cause?',
          options: ['The topology or connections in the model are wrong', 'The measurements in the model are a quarter hour old and so unusable', 'The model’s calculation method is less accurate than calculating by hand', 'The model is too detailed and therefore computes unreliably'],
          answer: 'The topology or connections in the model are wrong',
          why: 'If houses sit on the wrong cable in the model, the calculated loads are wrong.',
        },
        {
          q: 'A region has finished a big clean-up project for the GIS. A year later there are as many errors in it again. What is the most likely cause?',
          options: ['The clean-up should have been given more time', 'Paper drawings cannot be repaired', 'Errors keep coming: the source was not fixed', 'Smart meters keep overwriting the map'],
          answer: 'Errors keep coming: the source was not fixed',
          why: 'A clean-up removes the old errors, but as long as the source keeps making errors, new ones arrive. Targeted fixes at the source beat a big cleanup that decays again.',
        },
        {
          q: 'Match each kind of data to what it feeds.',
          kind: 'match',
          pairs: [
            ['Registration in the GIS', 'Feeds the design of a job'],
            ['Condition data', 'Feeds the choice of what to replace'],
            ['Load', 'Feeds decisions on capacity'],
          ],
          why: 'For a design you must know where things lie, for replacement how bad their condition is, and for capacity how much current flows. If one kind of data is missing, that one decision above all becomes guesswork.',
        },
      ],
      practice: [
        {
          q: 'A grid operator’s map system (GIS) shows where each cable lies. After each job it has to be updated. What helps to keep that map correct? Select all that apply.',
          kind: 'all',
          options: ['Letting the drawings wait a quarter and processing them in one go', 'Making as-built records easy, with photos and an app', 'Letting each crew keep a map of its own', 'Closing a job only once the drawings are processed'],
          answers: ['Making as-built records easy, with photos and an app', 'Closing a job only once the drawings are processed'],
          why: 'What is easy gets done, and what is needed to close the job does not stay lying around. After a quarter nobody remembers exactly how it lay. The next designer never sees a crew’s own maps.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator, asked to help speed up work preparation: turning a design into a job crews can build. The preparers say: “Half our time goes into checking data.”',
        ask: 'What do you ask or do first?',
        model: 'I’d ask to go through 20 recent jobs with them: what did they check, what turned out wrong, and how long did it take? Then I’d ask how big the as-built backlog is and who owns correcting the GIS. That tells us whether the problem is old data, new data coming in wrong, or both.',
        rubric: [
          'Turns “half our time” into a sample of real jobs',
          'Asks about the as-built backlog and the inflow of new errors',
          'Asks who owns correcting the data',
        ],
      },
      sayIt: 'Explain to a client manager in 60 seconds why bad network data slows down planning at a grid operator.',
      terms: [
        { term: 'GIS', def: 'The map-based registration of the grid: routes, types, joints, stations and connections.' },
        { term: 'Condition data', def: 'Inspections, measurements and failure history that show an asset’s health.' },
        { term: 'As-built', def: 'Recording what was actually built after a job, so the registration stays right.' },
        { term: 'As-built backlog', def: 'As-built drawings handed in but not yet processed into the GIS: a hidden queue that makes the data worse.' },
        { term: 'Digital twin', def: 'A connected model of the grid and its load, used to calculate and simulate.' },
        { term: 'Topology', def: 'What is connected to what in the grid: which house on which cable, which cable to which station.' },
      ],
    },
    {
      id: 'eng.gridops.promise',
      gist: 'For the work stock, lead time = work stock / throughput; promise a date on measured throughput, not on hope.',
      title: 'Work stock and honest dates',
      pre: [
        {
          q: 'A connections department has 400 orders in progress and finishes 20 a week. Roughly how long does a new order wait, if first come, first served applies?',
          options: ['About 2 weeks', 'About 6 weeks', 'About 20 weeks', 'About 60 weeks'],
          answer: 'About 20 weeks',
          why: 'At 20 finished a week, a stock of 400 orders means a new order waits about 20 weeks: lead time is the work stock divided by what is finished per week.',
        },
      ],
      parts: [
        {
          id: 'queues',
          title: 'Two queues',
          teach: [
            'At a grid operator, customers wait in two different lines. The queue for transport capacity: those waiting until the grid has room. And the work stock: jobs that are allowed but wait for preparation, crews or materials.\n\nThe first you solve with reinforcement and congestion management, the second with flow. Lump them together and you promise dates that make no sense.',
          ],
          why: [
            'The two lines wait for different things: room in the grid, or work by people and materials. A date for one line says nothing about the other, so one combined promise is right for neither.',
          ],
          simpler: [
            'In a restaurant you sometimes wait for a table and sometimes for the food from the kitchen. They are different lines, with a different cause and a different fix: a bigger terrace or more cooks. If you quote a guest any waiting time, it is right for neither.',
          ],
          ask: ['r1'],
        },
        {
          id: 'little',
          title: 'Inflow, throughput and lead time',
          teach: [
            'For the work stock, Little’s law holds: average lead time = work stock / throughput, the number of orders finished per week.\n\nThe lesson for planning: as long as the inflow, the number of new orders per week, is larger than the throughput, the stock grows and so does the lead time. Working harder helps for a while; the ratio between inflow and throughput decides.',
          ],
          why: [
            'The work in the house leaves at the pace orders are finished. If more come in than go out, the pile grows, and every new order stands behind more work.',
          ],
          simpler: [
            'Think of a bathtub with a drain. If more water runs in than runs out in the same time, the level rises. A new drop then waits longer before it is gone. The tub is the work stock, the tap is the inflow and the drain is the throughput.',
          ],
          ask: ['r0', 'r2'],
        },
        {
          id: 'date',
          title: 'An honest date',
          teach: [
            'You promise a date on measured throughput, not on hope. Look at how long similar orders really took over the last quarters and name a date you meet in about eight cases out of ten. Delivery reliability, the share of promised dates that are met, tells customers more than a quick promise.\n\nThe regional waiting time in the Electricity System Code works the same way: set per quarter from the stock of work in that region.',
          ],
          why: [
            'Real lead times from the past already contain the waiting and the rework that will also happen now. A date based on the best day leaves those delays out and is therefore often missed.',
          ],
          simpler: [
            'Ask a colleague how long the trip to the office takes, and they may quote the time of an empty road. More reliable is the time it takes on most days, with the traffic included. For an order, too, you name the duration you usually achieve, not the best.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'failure',
          title: 'Failure demand',
          teach: [
            'Failure demand is demand that arises because something went wrong earlier: “Where is my connection?”, an incomplete request that comes back, a date that has to be reset. In many connection departments it is a large part of the calls and emails.\n\nEvery bit of failure demand takes time that does not go to real orders. An honest date and a status the customer can see themselves remove much of it.',
          ],
          why: [
            'An unclear status or a missed date makes customers call. Those conversations cost the same people time as the orders themselves, so the orders go slower and even more questions come in.',
          ],
          simpler: [
            'At a swimming pool that does not post its opening hours, visitors keep asking the desk when it opens. The attendant spends the whole day answering and never gets to the real work. Put the hours on the door and the question itself disappears. A clear status removes many calls in the same way.',
          ],
          ask: ['r4'],
        },
        {
          id: 'sequence',
          title: 'Order and starting too much',
          teach: [
            'What experts argue about: which order within the work stock? The queue for capacity follows the ACM rules for social prioritisation; within the work stock the operator has more room, but must treat customers equally.\n\nA typical failure: starting too many orders at once to give everyone the feeling something is happening. Ask: “How many orders do we start per week, and how many do we finish?”',
          ],
          why: [
            'Starting is faster than finishing, and every started order eats time from the same crews. With too many orders at once that time is spread over everything and nothing finishes soon.',
          ],
          simpler: [
            'A painter who starts all rooms at the same time puts a coat of paint on every room. At the end of the day no room is finished and you cannot use any of them. If the painter finishes a room completely, you can use it straight away.',
          ],
          example: {
            kind: 'faded',
            text: 'A Stedin region has 1,320 connection orders in its work stock and finishes 60 a week. 70 a week come in. The sales team promises new customers 18 weeks.\n\nDelivery reliability has dropped to 40%, and a quarter of the calls are about “where is my connection?”.',
            ask: 'What would you do next?',
            reveal: 'The lead time is now 22 weeks, so promising 18 weeks is a promise you usually do not keep. And the stock grows by 10 orders a week: over a quarter it reaches 1,450, and then the lead time is about 24 weeks.\n\nStep one: promise on measured lead time, and let the customer see the status. That removes failure demand and gives time back. Step two: raise throughput where the bottleneck is, whether that is work preparation or crews. Step three: do not start more orders than you finish.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “We promise 18 weeks, but the stock says 22. Then they call us again in four months anyway.”',
      recall: [
        {
          q: 'A department keeps its work stock the same, but its throughput doubles after better work preparation. What happens to the average lead time according to Little’s law?',
          options: ['It doubles, because finishing more work takes more time', 'It stays the same, because the stock has not changed', 'It halves, because the same stock is cleared twice as fast', 'It drops by a quarter, because crews learn as they go'],
          answer: 'It halves, because the same stock is cleared twice as fast',
          why: 'Lead time is stock divided by throughput. With the same stock and double the throughput, the lead time halves.',
        },
        {
          q: 'A customer has a signed offer and the connection was assessed as simple, but there is no transport capacity in the area. Which line is it in?',
          options: ['The crews’ work stock for the region', 'The queue for transport capacity', 'The line of customers with an incomplete request', 'The line of requests waiting for an offer'],
          answer: 'The queue for transport capacity',
          why: 'Whoever waits for capacity waits for reinforcement or congestion management; more crews do not help directly.',
        },
        {
          q: 'For months a grid operator has been getting 55 orders a week, while 50 a week are finished. What happens to the lead time of an order?',
          options: ['It stays the same, the crews keep pace', 'It slowly falls as crews learn', 'It gets longer as long as that lasts', 'It goes up once and then stays the same'],
          answer: 'It gets longer as long as that lasts',
          why: 'Every week five more orders are waiting. A new order joins at the back, so it waits longer than the one before. That only stops when as many go out as come in.',
        },
        {
          q: 'An account manager wants to give a customer a date for the connection order. What do you base an honest date on?',
          options: ['The measured lead time of similar orders', 'The old statutory term of 18 weeks', 'The date the customer says it needs', 'Last year’s fastest order'],
          answer: 'The measured lead time of similar orders',
          why: 'Measured throughput says what you really achieve; a date you rarely meet only produces failure demand.',
        },
        {
          q: 'Which of these calls and mails come from something that went wrong earlier? Select all that apply.',
          kind: 'all',
          options: ['A customer applying for a heavier connection', '“Where is my connection?”', 'A customer who wants a connection moved to a new address', 'An incomplete request that comes back', 'A date that has to be given again'],
          answers: ['“Where is my connection?”', 'An incomplete request that comes back', 'A date that has to be given again'],
          why: 'Failure demand arises because something went wrong earlier: a missed date, an incomplete request, a customer who has to chase. A new application or a request to move a connection is normal demand.',
        },
        {
          q: 'Inside the work stock the grid operator chooses the order of jobs. What limits that choice?',
          options: ['It has to follow the ACM rules on prioritising by social importance, as in the queue', 'It has to treat customers equally, but has more room than in the queue', 'It has to do the jobs strictly in order of arrival', 'It may choose freely, including the customer who calls the loudest'],
          answer: 'It has to treat customers equally, but has more room than in the queue',
          why: 'The queue for capacity follows the ACM rules on prioritising by social importance. In the work stock the operator has more room, but it must treat customers equally.',
        },
      ],
      practice: [
        {
          q: 'A customer asks when the connection will be ready. You want to give an honest date and learn from it. Put the steps in order.',
          kind: 'order',
          items: [
            'Look at how long comparable orders really took in past quarters',
            'Give a date you meet in about eight cases out of ten',
            'Until that date, let the customer see the status of the order',
            'Afterwards, measure how many of the promised dates were met',
          ],
          why: 'You base a date on measured lead time, preferably with a status the customer can see themselves. Afterwards you measure delivery reliability, so you learn from it.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. The customer service director wants a campaign: “Connected within 18 weeks!” The work stock is 22 weeks and growing.',
        ask: 'What do you say?',
        model: 'I understand the wish, but with this stock we almost never make 18 weeks, and every missed promise comes back as a call. I’d first bring inflow and throughput into line and base the date on what we measure. What can we finish per week, where is the bottleneck, and can customers see their own status?',
        rubric: [
          'Checks the promise against work stock and throughput',
          'Names failure demand as the result of missed promises',
          'Proposes dates based on measured lead time and tackling the bottleneck',
        ],
      },
      sayIt: 'Explain to an account manager in 60 seconds why a customer waiting for capacity and one in the work stock get a different story, and how you name an honest date.',
      terms: [
        { term: 'Work stock', def: 'Jobs that may be carried out but wait for preparation, crews or materials.' },
        { term: 'Inflow', def: 'The number of new orders per week or quarter.' },
        { term: 'Little’s law', def: 'Lead time = WIP / throughput, on average.' },
        { term: 'Delivery reliability', def: 'The share of promised dates that are met.' },
        { term: 'Failure demand', def: 'Demand that arises because something went wrong earlier, such as “where is my connection?”.' },
      ],
    },

    // ── Topic 2: Field work ──
    {
      id: 'eng.gridops.workload',
      gist: 'When the work exceeds capacity, the question is not whether work waits but which: safety and legal duties come first.',
      title: 'The energy-transition workload',
      pre: [
        {
          q: 'Dutch grid operators are raising investments fast. What usually limits how much work actually gets done?',
          options: ['Money, the budgets are too small', 'Technicians and work preparers', 'Too little demand from customers', 'Approval of plans by the regulator ACM'],
          answer: 'Technicians and work preparers',
          why: 'Budgets have grown faster than the number of qualified people who can prepare and build the work.',
        },
      ],
      parts: [
        {
          id: 'scale',
          title: 'The task and the people shortage',
          teach: [
            'Heat pumps, electric cars, solar panels and electrifying industry mean many neighbourhoods and MV feeders (cable routes from a substation) need reinforcement: a heavier cable, an extra transformer or a new station. That comes on top of new connections and replacing old assets.\n\nThe investment plans of late 2025 go up to about 15 billion euros a year, yet over 400 of just over 900 larger projects are already running late. Money is rarely the limit; people are.',
            'Netbeheer Nederland, the sector association, estimates that operators and contractors need about 30,000 extra technicians by 2030; with a scale-up plan (late 2025) they aim to recruit 5,000 extra. Figures differ by source, the direction does not.\n\nMeanwhile many regions have grid congestion: at peak moments the grid would have to carry more than it safely can. Large new or bigger connections then go on a queue for transport capacity until the reinforcement is done.',
          ],
          why: [
            'Every new heat pump or charge point pulls current through the same cables. Cables and stations were built for the old load, so where the total gets too high, more copper has to go into the ground.',
            'Reinforcing can only be done by trained people, and they cannot be grown quickly. As long as the demand for work grows faster than the number of hands, the work falls behind and customers end up in the queue.',
          ],
          simpler: [
            'A school canteen was built for the pupils of the past. If many more children eat there now, it fills up and the queue grows until the canteen is made bigger. A street full of heat pumps and charge points is the same: the cable of back then is too narrow, so a heavier cable goes into the ground.',
            'A bakery that suddenly has to supply far more loaves cannot just add bakers, because baking is not learnt overnight. The oven and the dough are there, but without hands the line at the counter keeps growing. The grid is the same.',
          ],
          ask: ['r4'],
        },
        {
          id: 'priority',
          title: 'Priorities when work does not fit',
          teach: [
            'When work exceeds capacity, the question is not whether work waits but which. Safety and legal duties come first.\n\nFor the queue, the default is first come, first served. With social prioritisation, projects that relieve congestion go first, then safety (such as hospitals, emergency services and defence), then basic needs (such as housing and education). A court annulled the first framework in March 2025; the revised one keeps that order, and since 1 July 2026 there is one queue for small and large consumption.',
          ],
          why: [
            'Without a rule the work goes in order of arrival, and then a small job can block a dangerous fault. A stated rule puts danger and legal duty first and makes the choice explainable.',
          ],
          simpler: [
            'An ambulance with its lights on gets priority, even if another car arrived at the junction earlier. Without such a rule only the order of arrival decides who goes. For a grid operator it works the same way: danger and legal duties come before the rest, which follows in an explainable order.',
          ],
          ask: ['r3', 'r0'],
        },
        {
          id: 'bundling',
          title: 'Bundling in one street',
          teach: [
            'Bundling: open a street once and do everything in it: LV reinforcement, new connections, replacing old cable, sometimes gas mains and municipal works too.\n\nIt saves digging, switching, permits and disruption for residents. The cost is more coordination and a longer run-up to align everyone. A typical failure: one party’s permit is late and the whole bundle waits.',
          ],
          why: [
            'Opening up a street has fixed effort: closing it off, permits, switching and nuisance for residents. If you do all jobs at once, you pay that fixed effort only once instead of again for each job.',
          ],
          simpler: [
            'Anyone who needs groceries does not walk to the shop for each product separately. You make a list and get everything at the same time. The trip itself costs time, so you share it with everything on the list. It pays the same way when you open a street and do all the jobs together.',
          ],
          ask: ['r1'],
        },
        {
          id: 'standard',
          title: 'Standard designs and hands-on time',
          teach: [
            'A standard design is a fixed design for a common case: a standard MV station, standard LV feeder layouts, standard switching plans. Less design per job, faster checks, simpler training, bulk buying.\n\nEngineers push back that every situation is different. The answer: a standard for the 80%, a clear route for exceptions. And watch hands-on time: if 50% of a technician’s day is real work and that rises to 60%, you get 20% more output.',
          ],
          why: [
            'A standard design has already been fully calculated and checked. For every next job nobody has to invent or review the design again, and fitters know what to expect.',
          ],
          simpler: [
            'A cupboard from a flat-pack kit always has the same parts and the same instructions. Whoever has built it makes the next cupboard faster and without thinking. A made-to-measure cupboard is nice, but designing it afresh each time costs a lot of time. A standard for common jobs works the same way.',
          ],
          example: {
            kind: 'worked',
            text: 'A region has 120 technicians with 1,300 productive hours each per year. Next year’s portfolio needs 210,000 hours. The regional director wants to start all congestion projects this year.\n\nThe capacity is 156,000 hours. That is 54,000 hours short, about 26% of the demand.\n\nThe levers: raising hands-on time from 50% to 60% of the day gives 20% more, about 31,000 hours. Bundling and standard designs might save another 10% on reinforcement work. Even then a gap remains, so the director has to choose openly, using the priority rules, which projects start next year, and tell customers honestly. Starting everything means finishing little.',
          },
          ask: ['r2', 'c0'],
        },
      ],
      said: 'What engineers say: “We can’t hire our way out of this alone. If we open that street, we do everything in it in one go.”',
      recall: [
        {
          q: 'A region starts all congestion projects at once, while technician hours fall short. What is the most likely consequence?',
          options: ['The work is finished sooner, because technicians do more at the same time', 'The priority rules lapse, because no choice is needed any more', 'Little gets finished: much has been started, but nothing is done quickly', 'The work gets cheaper through bundling'],
          answer: 'Little gets finished: much has been started, but nothing is done quickly',
          why: 'Starting is not finishing. With too few hours, much stays half done; choosing which projects start next year, using the priority rules, delivers more.',
        },
        {
          q: 'In one street the power cable, the water pipe and the sewer have to be replaced. The parties want to do that in one go. What is the biggest drawback?',
          options: ['Higher costs for technicians, because the work happens at once', 'More coordination and a longer run-up', 'More interruptions for customers', 'More technicians are needed to keep it safe'],
          answer: 'More coordination and a longer run-up',
          why: 'All parties must agree on design, money and date, and the slowest sets the start. A lot stands against that: the street is opened once and residents are bothered once.',
        },
        {
          q: 'Engineers say every situation is different, so standard designs won’t work. What is the best answer?',
          options: ['Standardise the exceptions as well', 'Drop standards in complex urban areas and in the countryside', 'Let regions choose their own standards', 'A standard for the 80%, a route for exceptions'],
          answer: 'A standard for the 80%, a route for exceptions',
          why: 'Most jobs are alike; exceptions get their own path instead of blocking the standard.',
        },
        {
          q: 'A grid operator has more work than its crews can handle. Why does it lay down rules in advance for which work goes first?',
          options: ['So the customer who pushes hardest does not go first', 'Because it reduces the total amount of work in the region', 'So technicians choose their own jobs per week', 'Because customers then stop complaining to the operator'],
          answer: 'So the customer who pushes hardest does not go first',
          why: 'Some work has to wait anyway. Without rules the customer who calls most often goes first, even if other work matters more. With rules you can explain why someone waits. They do not reduce the work, and there will still be complaints.',
        },
        {
          q: 'Which developments call for more reinforcement and new connections on the grid? Select all that apply.',
          kind: 'all',
          options: ['More heat pumps in housing estates', 'A drop in the number of new connections', 'More electric cars and charging hubs', 'Electrification of industry'],
          answers: ['More heat pumps in housing estates', 'More electric cars and charging hubs', 'Electrification of industry'],
          why: 'Heat pumps, electric cars, solar panels and the electrification of industry all call for more grid. A falling number of new connections would shrink the work, but that is not what is happening.',
        },
      ],
      practice: [
        {
          q: 'A grid operator has more work than its technicians can handle. What does each measure deliver?',
          kind: 'match',
          pairs: [
            ['Bundling', 'Digging, switching and permits once'],
            ['Standard design', 'Less design work per job and faster checking'],
            ['More hands-on time (less driving and waiting)', 'More work with the same people'],
            ['Priority rules', 'A choice you can explain of which work has to wait'],
          ],
          why: 'You can shrink the shortfall from two sides. Bundling, a standard design and less waiting make the same work cost fewer hours. What is still left has to wait, and with fixed rules you can explain to a customer why.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. A regional manager tells you: “The board wants all congestion projects started this year. Can you help us plan that?”',
        ask: 'What do you ask?',
        model: 'Happy to help. First: how many technician and preparer hours do these projects need, and how many do we have once outages and connections are covered? Which priority rules apply when it does not fit? And which projects sit in the same areas, so we can bundle them and use standard designs?',
        rubric: [
          'Compares the hours needed with the capacity available',
          'Asks for the priority rules when it does not fit',
          'Looks for bundling and standard designs',
        ],
      },
      sayIt: 'Explain to a friend in 60 seconds why grid operators can’t just connect everyone faster.',
      terms: [
        { term: 'Reinforcement', def: 'Making the grid stronger: a heavier cable, an extra transformer or a new station.' },
        { term: 'Grid congestion', def: 'At peak moments, demand for transport is higher than the grid can safely carry.' },
        { term: 'Queue', def: 'The list of customers waiting for transport capacity, by default first come, first served. Elsewhere also any line of jobs waiting their turn.' },
        { term: 'Social prioritisation', def: 'ACM rules that let operators put socially important projects ahead in the queue.' },
        { term: 'Bundling', def: 'Combining several jobs in one street or outage, so you dig and switch once.' },
        { term: 'Standard design', def: 'A fixed design for a common situation, so jobs need little design work.' },
      ],
    },
    {
      id: 'eng.gridops.switching',
      gist: 'A switching plan is a step-by-step script in fixed order, following the five safety rules: isolate, secure against re-energising, verify dead, earth and short-circuit, screen.',
      title: 'Switching plans',
      pre: [
        {
          q: 'In planned work on the MV grid, what is often the scarcest resource?',
          options: ['Cable and joints from the central store in the region', 'Crews of contractors for the digging work', 'Authorised switching staff and slots', 'Budget for the materials and contractors'],
          answer: 'Authorised switching staff and slots',
          why: 'Crews and materials can be ready while the job waits weeks for a moment when someone authorised can switch that section off and on.',
        },
      ],
      parts: [
        {
          id: 'script',
          title: 'The switching plan as a script',
          teach: [
            'A switching plan is the step-by-step script to take part of the grid out of service, make it safe to work on, and bring it back.\n\nEach step says which switch, in which station, open or close, by whom, in what order, and what to check after. Order matters: the wrong order can drop customers, or make a switch break a current it was not built for. A load-break switch may interrupt normal load current; a disconnector may only open when no current flows.',
          ],
          why: [
            'The switches in a station cannot all do the same: a load-break switch interrupts current, a disconnector does not. That is why the order is on paper beforehand, so nobody has to work out on site what is safe.',
          ],
          simpler: [
            'A ship lock has doors that may only open when the water is level on both sides. Open the wrong door too early and the water rushes through. That is why the order of actions is fixed. A switching plan works the same way: it says which switch may open when.',
          ],
          ask: ['r4'],
        },
        {
          id: 'rules',
          title: 'The five safety rules',
          teach: [
            'Every plan follows the five safety rules (EN 50110): disconnect; secure against reconnection with a lock and a tag; verify absence of voltage with a tested voltage detector; earth and short-circuit; protect against adjacent live parts.\n\nEarthing comes only after the test has proved the part dead. It connects the conductors to earth and to each other, so a mistaken switch-on trips the protection instead of hurting the crew.',
          ],
          why: [
            'Each rule closes off a route by which voltage could come back or a fitter could touch it. Earthing makes a mistake trip the protection instead of hitting someone.',
          ],
          simpler: [
            'Anyone cleaning a kitchen mixer pulls out the plug, puts it where nobody can plug it in, checks that it really is not running, and only then takes out the blade. Every step closes off a way for things to go wrong. The safety rules at the grid work the same way.',
          ],
          ask: ['r0'],
        },
        {
          id: 'roles',
          title: 'Standards and roles: IV and WV',
          teach: [
            'In the Netherlands the work follows NEN 3140 for low voltage and NEN 3840 for high voltage (above 1 kV, so MV too); grid operators add their sector rules, the BEI.\n\nThe IV (person in control of the installation) is responsible for the installation and gives permission for work on it. The WV (person in control of the work) leads the job on site and is responsible for the crew’s safety. Everyone who switches is appointed in writing; see Safety on the floor and in the substation.',
          ],
          why: [
            'Whoever knows the state of the installation gives permission; whoever stands on site guards the crew. By splitting those two tasks, one person checks what the other decides.',
          ],
          simpler: [
            'In a large office the building manager looks after the technical room and hands over the key only when it is safe. The fitter who works inside leads the job and watches the colleagues. That way the manager and the fitter keep each other sharp: the manager looks at the installation, the fitter at the crew.',
          ],
          ask: ['r3'],
        },
        {
          id: 'approval',
          title: 'The approval chain',
          teach: [
            'The approval chain. A work preparer or switching specialist writes the plan; a second qualified person checks it. The control room releases it and puts it in the switching calendar. Customers who lose power are told in advance.\n\nOn the day, the switching technician carries out each step and reports it to the control room, which keeps its live picture of the grid right. A step done but not reported is a classic near miss: the picture no longer matches the grid.',
          ],
          why: [
            'A writer sees their own mistakes badly, so a second person checks. The operations centre releases the plan because it oversees all work on the grid, and reporting back keeps the picture in the centre equal to the grid.',
          ],
          simpler: [
            'On a newspaper desk a journalist writes a piece, but a sub-editor reads it before it goes to the printer. The printer prints only after approval and reports that the paper is printed. That way everyone knows at any moment what is ready, and a mistake slips through less easily.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'bottleneck',
          title: 'Switching as a bottleneck',
          teach: [
            'Why it becomes a bottleneck: few technicians are authorised to switch, the control room can handle only so many planned switching jobs a day, and interruptions must be announced. Crew ready, material on site, no switching slot until week 14.\n\nRemedies: bundle jobs into one outage, standard plans for standard situations, train more switching staff, plan switching slots as seriously as crews. Ask a planner: “When is the switching plan approved, compared with the job date?”',
          ],
          why: [
            'The throughput of a chain is as large as its narrowest step. If only a few people may switch, only so many jobs per day can get through, even with enough crews and materials ready.',
          ],
          simpler: [
            'Pour water out of a bottle with a narrow neck and only a limited stream comes out, however big the bottle. More water in or a stronger arm does not help. Switching is the same: crews and materials are the bottle, the switching slots are the neck.',
          ],
          example: {
            kind: 'worked',
            text: 'A region has 6 switching technicians. For planned work each does 2 switching jobs a day, 4 days a week; the fifth day is fault duty. Next quarter (12 weeks) the planning holds 700 jobs that need a section switched off. Each job needs 2 switching slots: one to switch off, one to switch back on.\n\nThe capacity is 576 switching slots. The demand is 1,400, more than twice as much (2.4 times). The quarter plan cannot happen as written, whatever the crews do.\n\nWith 1,400 switching slots demanded and 576 available, make switching the constraint in the planning, so crews are scheduled to switching slots and not the other way round. Look for jobs on the same sections; each pair that shares one outage saves 2 slots. And decide openly which jobs move to next quarter.',
            split: 'With 1,400 switching slots demanded and 576 available, make switching the constraint',
          },
          ask: ['r2'],
        },
      ],
      said: 'What engineers say: “The crew’s there, the transformer’s there, but there’s no switching slot until week 14.”',
      recall: [
        {
          q: 'A technician is going to work on a cable. He has to isolate it on all sides, secure it against being switched back on, and verify that there is no voltage on it. In which order?',
          hint: 'Walk through it as the person who will touch the cable. Which step only makes sense after another one is done?',
          options: ['First verify, then isolate, then secure', 'First isolate, then secure, then verify', 'First secure, then verify, then isolate', 'First isolate, then verify, then secure'],
          answer: 'First isolate, then secure, then verify',
          why: 'If you measure before the switch is locked, someone can still switch on afterwards and your measurement no longer holds. Test the voltage detector right before and after measuring. Only then earth and short-circuit, and shield nearby parts.',
        },
        {
          q: 'A switching technician carries out a step of the switching plan but does not report it back to the control room. What is the consequence?',
          options: ['The control room’s picture no longer matches the grid', 'The job does not count towards the weekly plan', 'The switching technician has to redo the step under supervision', 'The switching plan has to be approved again'],
          answer: 'The control room’s picture no longer matches the grid',
          why: 'The control room works with its live picture of the grid. A step done but not reported makes that picture differ from reality: a classic near-miss.',
        },
        {
          q: 'A region has ten jobs on the same MV ring and switching technicians are scarce. Why bundle as many jobs as possible into one outage?',
          options: ['Because the operator needs no switching plan for a bundle', 'Because customers need no advance notice for a single outage', 'Because it takes fewer switching actions and interruptions', 'Because the crew then becomes cheaper per hour'],
          answer: 'Because it takes fewer switching actions and interruptions',
          why: 'One switch-off serves several jobs, so the scarce switching capacity goes further and customers lose power once.',
        },
        {
          q: 'Who leads the work on site and is responsible for the crew’s safety?',
          options: ['The operator on duty in the control room', 'The asset manager of the region', 'The installer who works for the customer', 'The person in control of the work (WV)'],
          answer: 'The person in control of the work (WV)',
          why: 'The person in control of the installation (IV) gives permission; the person in control of the work (WV) leads the job itself.',
        },
        {
          q: 'What does each step of a switching plan say? Select all that apply.',
          kind: 'all',
          options: ['What the job costs the customer', 'Which switch, in which station', 'Whether it has to be open or closed', 'What to check afterwards'],
          answers: ['Which switch, in which station', 'Whether it has to be open or closed', 'What to check afterwards'],
          why: 'Each step names the switch and station, open or close, by whom and in what order, and what to check afterwards. The plan holds no customer costs. If the time moves, check again. In 2006 a German 380 kV line went off over three hours early for the cruise ship Norwegian Pearl: more than 15 million European households without power.',
        },
      ],
      practice: [
        {
          q: 'Before a technician switches in the grid, the switching plan passes through several hands. Who does which step?',
          kind: 'match',
          pairs: [
            ['Writing the plan', 'A work preparer or switching specialist'],
            ['Checking the plan', 'A second authorised person'],
            ['Releasing the plan', 'The control room'],
            ['Carrying out and reporting the steps', 'The switching technician'],
          ],
          why: 'Whoever writes a plan often misses their own mistake, so someone else checks it. The control room knows what else is going on in the grid and decides whether it can be done now. The technician reports back, so the picture stays right.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. Planners complain that 18% of planned MV jobs last month were cancelled in the week itself.',
        ask: 'What do you ask to find out whether switching is behind it?',
        model: 'Of those cancelled jobs, how many fell over on the switching plan: not written, not approved, or no switching technician? And when is a plan normally approved, compared with the job date? If plans are written in the last week because design data comes late, I’d look at a rule like “no job in the weekly schedule without an approved switching plan”.',
        rubric: [
          'Asks for the reasons behind the cancellations, split by cause',
          'Asks when switching plans are approved relative to the job date',
          'Suggests a readiness rule before jobs enter the weekly schedule',
        ],
      },
      sayIt: 'Explain to a project manager in 60 seconds what a switching plan is and why it slows down planned work.',
      terms: [
        { term: 'Switching plan', def: 'Step-by-step script to switch part of the grid off, make it safe and switch it back.' },
        { term: 'Five safety rules', def: 'Disconnect, secure against reconnection, verify dead, earth and short-circuit, protect against adjacent live parts: always in this order.' },
        { term: 'Earthing', def: 'Connecting the dead conductors to earth and to each other, only after testing dead, so an accidental switch-on trips the protection.' },
        { term: 'IV', def: 'The person in control of the installation: responsible for its safe operation and gives permission for work on it.' },
        { term: 'WV', def: 'The person in control of the work: leads one specific job on site.' },
        { term: 'Switching slot', def: 'A planned moment when an authorised technician switches a section off or back on.' },
      ],
    },
    {
      id: 'eng.gridops.crews',
      gist: 'Plan field work down to a frozen week, give small consumers at least 3 working days\' notice, and keep a buffer for urgent work.',
      title: 'Planning crews and planned interruptions',
      pre: [
        {
          q: 'How far ahead must a grid operator at least tell a small-consumption customer that the power will go off for planned work?',
          options: ['One day', '3 working days', 'Two weeks', 'No term applies'],
          answer: '3 working days',
          why: 'According to the ACM at least 3 working days for small consumers; large consumers on a distribution grid at least 10 working days.',
        },
      ],
      parts: [
        {
          id: 'layers',
          title: 'Layers and the frozen week',
          teach: [
            'Field work is planned in layers. A year plan with projects and budgets, a quarter plan that shares out capacity and switching slots, a rolling plan of about six weeks, and the weekly schedule: which crew does which job on which day.\n\nA job only enters the weekly schedule once it has passed the readiness check. Then a frozen week applies: next week’s plan only changes for a real emergency, so crews, switching technicians and customers can rely on it.',
          ],
          why: [
            'The coarse layers fix what is needed long in advance: budget, switching slots, materials. The fine layers fill that in per week. By freezing the coming week, customers, switching fitters and crews do not have to remake their arrangements.',
          ],
          simpler: [
            'A theatre fixes the season, then chooses the shows for the coming period and draws up the running order for the coming week shortly before. As soon as that running order is set, the actors, the technicians and the audience know where they stand. Changes are still possible, but only in real need.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'notice',
          title: 'Announced interruptions',
          teach: [
            'A planned interruption is a moment when customers are without power because work is being done. Small consumers must hear of it at least 3 working days ahead according to the ACM, large consumers at least 10 working days. Planned maintenance does not earn customers outage compensation.\n\nIn practice it is a letter or message, sometimes a generator for a care home. If the job moves after that notice, it starts again: a second letter and an angry customer.',
          ],
          why: [
            'Customers need time to shut down a process or arrange a generator. If the job moves, those preparations were for nothing and a new notice has to go out.',
          ],
          simpler: [
            'When the council is going to dig up a street, it puts up signs that cars may not park there. Residents move their car and look for another place. If the work moves, the signs are still there and everyone has to arrange it all again. A postponed interruption wastes everyone’s preparation that way.',
          ],
          ask: ['r2'],
        },
        {
          id: 'breakin',
          title: 'Break-in work and a buffer',
          teach: [
            'Break-in work pushes into the weekly schedule: faults, dangerous situations, a customer who has waited for months and escalates. Some operators keep separate fault crews, others a fixed reserve in every crew.\n\nWithout such a buffer, every fault blows up a planned job, announced interruption included.',
          ],
          why: [
            'A full schedule has no room for a fault: the crew that goes to it is taken off a planned job. That job slides away, together with its notice. A fixed reserve absorbs the fault without that.',
          ],
          simpler: [
            'A family doctor keeps time free in the surgery for patients who must be seen today. If the diary were completely full of appointments, an emergency would push all the others back a place. With free room in it, the appointments stay put.',
          ],
          ask: ['r3'],
        },
        {
          id: 'compliance',
          title: 'Reading schedule compliance',
          teach: [
            'Schedule compliance is the share of scheduled jobs done as scheduled. A high number does not mean everyone worked hard, but that the plan matched what could be done. For every job not done, count the reason: not ready, switching slot dropped, break-in work, weather, customer not home.\n\nWhat experts argue about: who makes the plan. Crew leaders know the work, a central planner sees switching slots and materials. It often works best together, in a short weekly meeting.',
          ],
          why: [
            'The percentage compares plan with result. It is high when the plan matched what the crews could do, not when somebody worked harder. For each missed job the reason shows which link in the planning is under strain.',
          ],
          simpler: [
            'A bus that is always on time does not necessarily drive faster than the others. Its timetable is simply realistic, with room for stops and traffic. A bus with a tight timetable is late even if the driver does their best. So with a late bus, look at the reason, not at the driver.',
          ],
          ask: ['r0'],
        },
        {
          id: 'traps',
          title: 'Typical planning mistakes',
          teach: [
            'A typical failure: loading the schedule to 100% of the hours. Then it breaks at the first fault, and crews learn that the plan is not serious.\n\nAnother failure: counting how many jobs were finished without looking at why the rest failed. Then every problem looks like a crew that is too slow. Ask a crew leader: “Which job last week didn’t happen, and did you know that on Monday?”',
          ],
          why: [
            'Without slack a fault has nowhere to be absorbed and passes straight on into all the jobs after it. That is how a crew learns that the schedule is not real anyway.',
          ],
          simpler: [
            'On a packed motorway a car braking briefly is enough to start a jam that runs for kilometres. There is no room to absorb it. A schedule filled to the last minute works that way: a fault pushes everything along.',
          ],
          example: {
            kind: 'faded',
            text: 'A Liander region scheduled 220 jobs for 30 crews last week. 154 were done as scheduled.\n\nThe other 66: 24 not ready (permit or material missing), 18 because the switching slot was dropped, 14 due to break-in work after faults, 10 because the customer or the site could not be reached. For 31 of the 66 the interruption had already been announced.',
            ask: 'What would you do next?',
            reveal: 'Schedule compliance was 70%. Of the misses, 42 (24 not ready and 18 because of the switching slot), almost two thirds, were already known before the week began: that is readiness and switching, not pace.\n\nSo: enforce that a job only enters the week with permit, material and a confirmed switching slot. For the 14 break-in jobs, a fixed reserve in the plan. And the 31 announced interruptions that moved: customers got a second letter; measure that separately, because it is the most expensive kind of failure.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “The letter to the customers has gone, but the switching slot is out. Now we call all 80 addresses again.”',
      recall: [
        {
          q: 'In a region almost everything in the weekly plan was done as planned: schedule compliance is high. What is the best conclusion for a manager?',
          kind: 'best',
          options: ['That the plan was realistic, not that the crews worked harder', 'That the crews worked harder than the crews in other regions', 'That there was little break-in work and faults stayed away', 'That the customers are happy with the plan of the region'],
          answer: 'That the plan was realistic, not that the crews worked harder',
          close: 'That there was little break-in work and faults stayed away',
          why: 'Schedule compliance says what share of the planned jobs was done as planned. So a high number shows that the plan matched what was possible. Little emergency work may have helped, but you can only conclude that once you also see the fault figures of the region.',
        },
        {
          q: 'The plan for next week is fixed, a “frozen week”. A crew leader sees a better order for the jobs. May the crew leader change the plan?',
          hint: 'Why is a plan frozen at all, and what is lost if every better idea can still change it?',
          options: ['Yes, within the week the crew leader may rearrange what fits', 'Only for a real emergency; otherwise the plan stays as announced', 'No, but jobs may swap days as long as the hours stay the same', 'Yes, if the customer of the job agrees'],
          answer: 'Only for a real emergency; otherwise the plan stays as announced',
          why: 'That way crews, switching technicians and customers can rely on the plan.',
        },
        {
          q: 'An announced planned interruption for small connections moves a week because of break-in work. Why is that extra costly?',
          options: ['The operator gets a fine from the regulator ACM per address', 'Customers then automatically get outage compensation under the law', 'The safety rules for the switching work must be done again', 'Customers must be notified again, and trust drops'],
          answer: 'Customers must be notified again, and trust drops',
          why: 'A new notice, again at least 3 working days ahead for small consumers, and customers who had already adjusted their day.',
        },
        {
          q: 'Faults blow up planned jobs almost every week and the announced interruptions move with them. What helps most?',
          options: ['A fixed reserve or separate fault crews in the plan', 'Loading the weekly schedule to 100% of the hours', 'Finishing the planned jobs first, then handling faults', 'No longer announcing planned interruptions to customers'],
          answer: 'A fixed reserve or separate fault crews in the plan',
          why: 'Break-in work comes anyway; with a buffer it need not blow up a planned job.',
        },
        {
          q: 'A region wants its weekly plan to become reliable. Which habits undermine that? Select all that apply.',
          kind: 'all',
          options: ['Planning a reserve for break-in work', 'Filling the weekly plan to 100% of the hours', 'Putting a job in the weekly plan once the readiness check is passed', 'Counting how many jobs are done, without looking at why the rest was not'],
          answers: ['Filling the weekly plan to 100% of the hours', 'Counting how many jobs are done, without looking at why the rest was not'],
          why: 'A plan of 100% breaks at the first fault, and without the reason for the missed jobs every problem looks like a slow crew. A reserve and a readiness check make the plan reliable.',
        },
      ],
      practice: [
        {
          q: 'A grid operator plans its field work in layers, from far ahead to very detailed. Put the layers in order, from coarse to fine.',
          kind: 'order',
          items: [
            'Annual plan with projects and budgets',
            'Quarterly plan that allocates capacity and switching slots',
            'Rolling plan of about six weeks',
            'Weekly plan: which crew does which job on which day',
          ],
          why: 'Far ahead you know little, so you only plan projects and money. The closer it gets, the more you know for sure: first the switching slots, then six weeks of work, then which crew stands where. The last week only changes in a real emergency: the frozen week.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. The head of field execution says: “Our schedule compliance is 65%. The crews need to work harder.”',
        ask: 'What do you ask?',
        model: 'Why did the other 35% not happen, by reason? If it is mostly jobs that weren’t ready or where the switching slot was dropped, it is the planning, not the pace. How much room do we keep free for break-in work? And how many of the misses were already announced interruptions?',
        rubric: [
          'Asks for the reasons per job not done',
          'Separates readiness and switching problems from crew pace',
          'Asks about a buffer for break-in work and about moved announced interruptions',
        ],
      },
      sayIt: 'Explain to a crew leader in 60 seconds what a frozen week is, and why loading the plan less can make it more reliable.',
      terms: [
        { term: 'Weekly schedule', def: 'The planned jobs for next week, loaded to the forecast hours per craft in order of priority.' },
        { term: 'Frozen week', def: 'The week whose plan only changes for a real emergency.' },
        { term: 'Planned interruption', def: 'An announced moment when customers are without power because work is being done on the grid.' },
        { term: 'Break-in work', def: 'Urgent work that pushes into the weekly schedule and displaces planned jobs.' },
        { term: 'Schedule compliance', def: 'The share of scheduled hours or jobs done as scheduled.' },
      ],
    },
    {
      id: 'eng.gridops.fieldlean',
      gist: 'Wrench time, the hands-on part of the shift, is often around half or less; raising it gives more work with the same people.',
      title: 'Lean in field work',
      pre: [
        {
          q: 'A technician has an 8-hour shift. In field work, what often takes the most time besides the real work?',
          options: ['Travel, waiting and searching for parts', 'Administration such as filling in timesheets and job reports', 'Safety routines such as the last-minute risk analysis and toolbox meetings', 'Meetings and training at the depot'],
          answer: 'Travel, waiting and searching for parts',
          why: 'Field work is spread out: driving between jobs, waiting for a permit or switching slot and missing material eat up the day.',
        },
      ],
      parts: [
        {
          id: 'wrench',
          title: 'Wrench time',
          teach: [
            'Wrench time is the share of a technician’s shift spent on actual hands-on work. In field work it is often around half or less: the rest goes on travel, waiting for a switching technician or the customer, fetching materials, looking for drawings and admin.\n\nWith a shortage of tens of thousands of technicians, every percent gained is a technician you need not find. Going from 45% to 55% hands-on work is 22% more work with the same people.',
          ],
          why: [
            'A shift has limited hours, and only hands-on work produces output. Everything around it, like travelling and waiting, is time that does not turn into output. Every hour you take from that can go to hands-on work.',
          ],
          simpler: [
            'In a hair salon the hairdresser only earns by cutting. Waiting for a customer, rinsing, looking for scissors and chatting all come out of that time. Shorten the waiting and the same hairdresser cuts more people in a day. More hands-on time gives more work with the same people.',
          ],
          ask: ['r0'],
        },
        {
          id: 'sampling',
          title: 'Measuring with work sampling',
          teach: [
            'You measure it with work sampling: noting at random moments what a technician is doing. Do it together with the crew and anonymously; it is about the obstacles, not the people.\n\nExperts argue about this: technicians quickly feel measuring as control, and unions watch closely. It helps when the first result fixes something the technicians themselves were annoyed by, such as waiting at the stores.',
          ],
          why: [
            'A random snapshot lands in an activity with a probability equal to the share of the time that activity lasts. With enough snapshots you get the same split as following a whole shift.',
          ],
          simpler: [
            'Walk into a classroom at random moments and count what the pupils are doing: writing, talking or looking. After enough visits you see how much of the lesson goes where, without anyone having to follow the whole lesson. A work sampling shows where a fitter’s shift goes in the same way.',
          ],
          ask: ['r2'],
        },
        {
          id: 'waste',
          title: 'Waste and remedies',
          teach: [
            'The familiar wastes in the field and their remedies. Travel: bundle jobs by area. Waiting on site: the readiness check and switching slots that are fixed. Missing material: kitting, the parts for a job collected beforehand in one labelled kit, set out overnight by the stores or a logistics partner.\n\nSearching: drawings and the switching plan digital on the tablet. Rework: standard work for the ten most common jobs, such as a house connection or an LV joint.',
          ],
          why: [
            'Each waste has its own cause and so its own remedy. A kit removes the searching and fetching by laying everything ready before the shift starts, so nobody has to go to the warehouse during the job.',
          ],
          simpler: [
            'For a picnic you pack everything into a basket the day before. On the way nobody has to be sent back to the kitchen. Kitting works the same way: the parts for a job are laid ready in advance in a kit, so the fitter does not have to go to the warehouse and back.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'contractors',
          title: 'Contractors and framework contracts',
          teach: [
            'Much of the work is done by contractors, often under a framework agreement: a long-term contract with a contractor for a stream of jobs at agreed terms. Lean only works there if the operator hands over jobs that are ready; a contractor standing at a job that isn’t ready bills hours and loses motivation.\n\nMaking more people multi-skilled helps too: a technician who may switch or do a simple measurement themselves need not wait for a colleague.',
          ],
          why: [
            'A contractor charges per hour and pays the crew even when it waits. If the crew stands still at a job that is not ready, the operator pays for nothing and the crew feels the work cannot go ahead.',
          ],
          simpler: [
            'In a taxi the meter keeps running when the taxi stands waiting. If the driver is waiting at a door that nobody opens, you pay for nothing. A contractor standing at a job that is not ready costs money in the same way, while nothing gets done.',
          ],
          ask: ['r3'],
        },
        {
          id: 'start',
          title: 'The daily start and the LMRA',
          teach: [
            'A short daily start-up per crew, 10 to 15 minutes at the start of the shift: what do we do today, what went wrong yesterday, what do we need? Problems the crew cannot solve go up the same day to the crew leader and the planning. That is how tiered meetings work.\n\nThe last-minute risk assessment at the job stays, whatever is sped up. Safety is not waste.',
          ],
          why: [
            'A short start puts yesterday’s problems and today’s needs on the table while something can still be done about them. What the crew cannot solve goes up the same day to someone with more authority.',
          ],
          simpler: [
            'Before the race a relay team talks about what went wrong last time and what the plan is now. If the coach notices something is missing, such as a baton, it can still be arranged before the starting shot. A short start of the day does that for a crew: problems come up before the work begins.',
          ],
          example: {
            kind: 'faded',
            text: 'An Enexis contractor has 120 technicians, each about 1,600 hours a year on the job. Work sampling shows: 45% hands-on, 20% travel, 15% waiting on site, 10% fetching and searching for material, 10% other.\n\nThe region is considering recruiting 20 extra technicians, which takes years.',
            ask: 'What would you do next?',
            reveal: 'Hands-on time is now about 86,400 hours a year. At 55%, about 19,200 hours come on top, 22% more. That equals about 27 technicians, more than the 20 you are looking for.\n\nWhere is that 10%? Waiting on site (15%) points to readiness and switching slots; material (10%) to kitting. Start with the crews on what annoys them most, measure again after a quarter, and keep recruiting meanwhile.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “We were there at half past seven, but the switching technician came at ten. Two hours of coffee for four men.”',
      recall: [
        {
          q: 'A crew now spends a larger share of the shift on real hands-on work (wrench time), without extra technicians. What does that deliver for the grid operator?',
          options: ['Less work, because technicians then have to work faster', 'The same work, but with more control over the technicians', 'More work with the same people, so fewer recruits are needed', 'More work, but after recruiting extra technicians first'],
          answer: 'More work with the same people, so fewer recruits are needed',
          why: 'Wrench time is the share of the shift in which a technician does real hands-on work. Raising that share gets more work out of the same people: a gain that comes faster than recruiting.',
        },
        {
          q: 'A grid operator has someone note at random moments what technicians are doing. They turn out to lose a lot of time driving between jobs. What helps most?',
          options: ['Longer shifts, so more hours are left over', 'Bundling jobs by area in the planning', 'A faster van for the technicians to drive', 'Dropping the daily start so crews leave earlier'],
          answer: 'Bundling jobs by area in the planning',
          why: 'If the jobs of one day lie close together, the driving itself disappears. A faster van or a longer shift leaves the distance as it is. So the solution is in the planning, not with the technician.',
        },
        {
          q: 'The region wants to note at random moments what technicians are doing, known as work sampling. Technicians see it as being checked up on. How do you go about it?',
          options: ['As a personal assessment per technician for the performance review', 'Secretly, so the crew does not change its behaviour', 'With the crew, anonymously, aimed at obstacles and not at people', 'First at the slowest crews, where the gain is biggest'],
          answer: 'With the crew, anonymously, aimed at obstacles and not at people',
          why: 'The aim is to find obstacles; if it feels like control, you get resistance and no honest data.',
        },
        {
          q: 'Why does Lean at a contractor with a framework agreement only work if the operator takes part?',
          options: ['Because the contractor has to train its technicians through the operator', 'Because the framework agreement leaves no room for a daily start or work sampling', 'Because the contractor would lose its own technicians', 'Because the contractor depends on jobs being handed over ready'],
          answer: 'Because the contractor depends on jobs being handed over ready',
          why: 'Permit, material and switching slot often come from the operator; without that readiness the contractor waits.',
        },
        {
          q: 'What belongs to a good daily start of a crew? Select all that apply.',
          kind: 'all',
          options: ['The crew discusses what will be done today and what went wrong yesterday', 'The last-minute risk analysis lapses once the shift is sped up', 'Problems the crew cannot solve itself go up the same day', 'The meeting lasts half a shift, so the talk can be thorough'],
          answers: ['The crew discusses what will be done today and what went wrong yesterday', 'Problems the crew cannot solve itself go up the same day'],
          why: 'A daily start is short, 10 to 15 minutes, and lets problems rise the same day to the crew leader and the planning. The LMRA stays: safety is not waste.',
        },
      ],
      practice: [
        {
          q: 'In a day technicians lose time on things that are not work on the grid. Which remedy helps against which loss of time?',
          kind: 'match',
          pairs: [
            ['Travel', 'Bundle jobs by area'],
            ['Waiting on site', 'Readiness check and fixed switching slots'],
            ['Material missing', 'Kitting: a kit per job, prepared in advance'],
            ['Searching for drawings', 'Drawings and switching plan digital on the tablet'],
          ],
          why: 'Nearly all these solutions lie in the office and not with the technician. Whoever prepares the job well makes sure the crew can start as soon as it arrives: a short drive, parts complete, switching slot arranged and the drawing at hand.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. The HR director says: “We need 40 extra technicians, and we find ten a year at most.”',
        ask: 'What do you propose?',
        model: 'Recruiting is still needed, but I’d also measure how much of the shift is real hands-on work now, with work sampling done together with a few crews. If waiting on site and searching for material are a quarter of the day together, there is a gain there that comes faster than recruitment. Then we look at readiness, kitting and a daily start-up that moves obstacles up quickly.',
        rubric: [
          'Proposes measuring wrench time, together with the crews',
          'Converts a gain in hands-on work into technicians',
          'Names concrete remedies such as readiness, kitting and a daily start-up',
        ],
      },
      sayIt: 'Explain to a crew leader in 60 seconds what wrench time is, why you measure it and why that isn’t a check on the crew.',
      terms: [
        { term: 'Wrench time', def: 'Share of a technician’s shift spent on actual hands-on work.' },
        { term: 'Work sampling', def: 'Observing technicians at random moments to see how their time is spent.' },
        { term: 'Kitting', def: 'Collecting the reserved parts for a work order into one labelled kit before the job starts.' },
        { term: 'Framework agreement', def: 'A long-term contract with a contractor for a stream of jobs at agreed terms.' },
        { term: 'Daily start-up', def: 'A short meeting per crew at the start of the shift about today’s work and yesterday’s obstacles.' },
      ],
    },

    // ── Topic 3: Outages and asset risk ──
    {
      id: 'eng.gridops.outage',
      gist: 'In an MV fault you isolate the faulty section and switch the rest over, so only customers inside it wait for the repair.',
      film: 'eng.gridops.outage',
      figure: 'eng.gridops.switching',
      title: 'Handling an outage',
      pre: [
        {
          q: 'A cable fault on a medium-voltage (MV) ring trips the feeder breaker: the big switch in the substation at the start of that cable route. For most customers on that feeder, what gets the power back first?',
          options: ['Repairing the cable', 'Tracing the fault with a measuring van', 'Switching around the faulty section', 'Waiting for the breaker to reclose itself'],
          answer: 'Switching around the faulty section',
          why: 'The faulty section is cut out on both sides and the rest is fed from another side; the repair comes later, often the next day.',
        },
      ],
      parts: [
        {
          id: 'detect',
          title: 'Detecting an MV fault',
          film: true,
          teach: [
            'Detection. A fault on the medium-voltage (MV) grid, in the Netherlands mostly 10 or 20 kV cables, shows up as a protection trip in the HV/MV substation, where high voltage (HV) is stepped down to MV. The feeder breaker, the big switch at the start of one outgoing cable route, opens.\n\nThe control room, the team that watches and switches the grid around the clock, sees it within seconds in SCADA, its remote monitoring and control system.',
          ],
          why: [
            'A short circuit makes a huge current flow. The protection in the substation measures it and opens the circuit breaker within a fraction of a second; that position goes over a data link to SCADA.',
          ],
          simpler: [
            'At home the breaker in the meter cupboard trips when there is a short circuit. It happens by itself, because the breaker senses the excessive current. In the substation the protection does the same for a whole cable route, and a message goes straight to the control room.',
          ],
          ask: ['r4'],
        },
        {
          id: 'lv',
          title: 'Low voltage: you notice late',
          teach: [
            'The low-voltage grid in the street (LV, 400/230 V) is barely measured. LV faults are often first noticed when customers call the national outage number, or increasingly through smart-meter and station sensor data.\n\nEvery minute before you know counts in the outage time. Experts argue how far to go with sensors: cheap for one station, expensive across tens of thousands. Ask: “How do we find out about an LV fault today, and how long does that take?”',
          ],
          why: [
            'The street holds many small cables, and measuring equipment on each cable is expensive. Without measuring the grid notices nothing, until a customer calls or a smart meter reports that there is no voltage.',
          ],
          simpler: [
            'A street lamp that fails is not noticed by the council by itself. Only when a resident calls does the manager know. As long as nobody reports it, it stays dark. The low-voltage grid works the same way: without meters on every cable, the report comes from customers or smart meters.',
          ],
          ask: ['r5'],
        },
        {
          id: 'ring',
          title: 'The open ring and the indicators',
          teach: [
            'MV grids are built as rings but run open: one switch in the ring, the normally open point, stays open. That keeps fault currents and protection simple, while leaving a backup route.\n\nWhen a section fails, the control room and the fault technician read the fault indicators: small devices in each MV station that flag whether fault current passed through. The fault lies between the last station that flagged and the first that did not. The technician opens the switches on both sides of that cable section.',
          ],
          why: [
            'A ring gives each station two routes, but with one open switch the current still flows from one side. An indicator trips when fault current passes, so the fault lies beyond the last one that tripped.',
          ],
          simpler: [
            'Along a long water main sit meters that show whether water flows past. If there is a large leak, water flows past all the meters up to the leak and hardly past the meters beyond it. So you find the leak between the last meter with strong flow and the next without. A fault indicator does the same with current.',
          ],
          ask: ['r1'],
        },
        {
          id: 'restore',
          title: 'Restoring by switching',
          teach: [
            'Restore by switching. With the faulty section isolated, the control room recloses the feeder breaker and closes the normally open point, after checking the other side can carry the extra load.\n\nMost customers are back within one to two hours; remote-controlled stations cut that to minutes. Only customers connected inside the isolated section wait for the repair: a measurement van pinpoints the fault, the crew digs, makes one or two joints and tests. That often takes a day, and meanwhile the ring has no backup.',
          ],
          why: [
            'With two open switches around the fault, that section is cut off from the rest. The rest of the ring can then get power from the other side, so only those between the two switches stay without.',
          ],
          simpler: [
            'If a road is closed for repair, signs send the traffic around it. Only those who live inside the closed stretch cannot get away; everyone else arrives as usual. The control centre switches the power around the broken section in the same way, and only customers inside it wait for the repair.',
          ],
          example: {
            kind: 'worked',
            text: 'At 07:40 a feeder breaker trips at a substation. The ring behind it has 12 MV stations (secondary substations, where MV is stepped down to LV) and 1,800 customers. Fault indicators have triggered in stations 1 to 5, not in station 6. Station 12 has a normally open point to a neighbouring ring. The fault technician is on site at 08:15.\n\nThe fault current in the ring passed station 5 but not 6, so the fault is in the cable between 5 and 6. The technician opens the switch in station 5 towards 6, and in station 6 towards 5. The feeder breaker recloses: stations 1 to 5 are back. Then the normally open point in station 12 closes, after checking the neighbouring ring can carry the morning load: stations 6 to 12 are back too.\n\nIf all 1,800 customers were out for an average of 50 minutes, that is 90,000 customer minutes. Nobody waits for the repair, because the fault is in a cable between stations.',
            split: 'The fault current',
          },
          ask: ['r3'],
        },
        {
          id: 'numbers',
          title: 'SAIFI, CAIDI and SAIDI',
          teach: [
            'The numbers. SAIFI is interruptions per customer per year. CAIDI is the average duration of one interruption for the customers affected. SAIDI = SAIFI × CAIDI: average outage minutes per customer per year.\n\nIn 2025 the Dutch SAIDI for unplanned interruptions was 23.4 minutes: 0.316 interruptions of 73.9 minutes on average (Netbeheer Nederland); planned work added 27.2 minutes on top. A pitfall: one long rural feeder can drive a whole region’s SAIDI.',
          ],
          why: [
            'SAIFI and CAIDI are averages over all customers, and minutes without power are a number of times multiplied by a duration. That is why SAIDI is exactly SAIFI times CAIDI: how often and how long, multiplied.',
          ],
          simpler: [
            'The number of rain showers multiplied by the average length of a shower gives the number of minutes you get wet. With power it works the same: how often it fails times how long it lasts on average gives the minutes without power per customer.',
          ],
          ask: ['r0', 'r2', 'c0'],
        },
      ],
      said: 'What engineers say: “Section’s isolated and we’ve closed the open point, everyone’s back on. The crew digs tomorrow, until then that ring has no backup.”',
      recall: [
        {
          q: 'A region fits remote-controlled switches in its MV stations. Cables fail as often as before, but after a fault the control room now has most customers back after about a quarter of an hour instead of more than an hour. What do you expect from the yearly figures?',
          options: ['SAIFI falls, CAIDI stays flat: customers outside the damaged section are no longer cut off', 'SAIFI stays flat, CAIDI stays flat: the damaged cable takes as long to repair as it did before', 'SAIFI stays flat, CAIDI falls: the same customers lose power, but most of them are back sooner', 'SAIFI falls, CAIDI falls: most of them are back so soon that it hardly counts as an outage'],
          answer: 'SAIFI stays flat, CAIDI falls: the same customers lose power, but most of them are back sooner',
          hint: 'Take each figure on its own: what does it count, and does the new equipment change that?',
          why: 'The breaker still trips and the same customers still lose power, so interruptions per customer do not change. Most are back sooner, so the average duration of an interruption falls, and SAIDI with it.',
        },
        {
          q: 'A ring of medium-voltage cables can be fed from two sides, but on a normal day it stands open at one point. Why does the grid operator not just keep it closed?',
          hint: 'Picture the ring closed: what would a relay see during a fault? Then ask why it is still built as a ring.',
          options: ['Open, a fault is easier to protect against, and you keep a backup route', 'A closed ring is not allowed under the law and the grid code', 'A closed ring needs far more cable than an open ring', 'Then the control room cannot see how heavily the ring is loaded'],
          answer: 'Open, a fault is easier to protect against, and you keep a backup route',
          why: 'In a closed ring fault current comes from two sides, and then it is hard to see where the fault is. Open, it comes from one side, so a simple relay is enough. After a fault you close the open point and use the backup route.',
        },
        {
          q: 'CAIDI (average minutes per interruption) goes from 80 to 100 minutes while SAIFI (interruptions per customer per year) stays the same. What happened?',
          hint: 'SAIDI is SAIFI times CAIDI. Work out what that does here, and check each option against it.',
          options: ['There were fewer outages per customer', 'Interruptions took longer on average to restore', 'More customers were hit by a single interruption at once', 'SAIDI stayed the same because SAIFI stayed the same'],
          answer: 'Interruptions took longer on average to restore',
          why: 'CAIDI is duration per interruption; same frequency, longer duration, so SAIDI = SAIFI × CAIDI rises by 25% too.',
        },
        {
          q: 'After a cable fault the damaged section has been isolated and the ring has been switched over. Which customers are now still waiting for the repair?',
          options: ['All customers on the feeder, until the repair is done', 'Customers on the neighbouring ring where the open point was closed', 'Nobody, once the switching is done', 'Only those inside the isolated section'],
          answer: 'Only those inside the isolated section',
          why: 'The broken section lies between two open switches. The stations before it get power from one side of the ring, those after it from the other. Whoever hangs on the section itself has neither and waits for the repair.',
        },
        {
          q: 'Put the events of an MV cable fault in order, first to last.',
          kind: 'order',
          items: [
            'A cable fault in the MV ring',
            'The protection in the substation operates',
            'The circuit breaker of the feeder trips',
            'The control room sees the trip in SCADA',
          ],
          why: 'The relay measures the large current of the short circuit and tells the breaker to open. Only then is there something to see in SCADA. So the operator does not switch off the fault: he sees the result.',
        },
        {
          q: 'How does a grid operator usually hear about an outage on the low-voltage network in a street?',
          options: ['Through SCADA, which continuously measures the LV cables in the street', 'Through customers calling and, more and more, smart meters and sensors', 'Through the protection in the substation, which watches the street', 'Through a crew that checks the district on foot daily'],
          answer: 'Through customers calling and, more and more, smart meters and sensors',
          why: 'The LV network is barely measured. The report often comes from customers calling, and increasingly from smart meters and sensors in secondary substations. The fastest sensor in a street is sometimes someone who has just lost their wifi.',
        },
      ],
      practice: [
        {
          q: 'A grid operator uses three figures to measure how reliable its grid is. What does each figure measure?',
          kind: 'match',
          pairs: [
            ['SAIFI', 'The number of interruptions per customer per year'],
            ['CAIDI', 'The average duration of one interruption for the affected customers'],
            ['SAIDI', 'The average outage minutes per customer per year'],
          ],
          why: 'SAIDI is the other two multiplied: how often times how long. That shows where you can gain something. If SAIFI is high, you must prevent faults. If CAIDI is high, you must give customers their power back faster.',
        },
      ],
      situation: {
        scene: 'You’re at a regional grid operator, in a project to shorten outages. The team wants to hire more fault technicians. The data shows an average restore time of 95 minutes per MV outage: 35 to get a technician on site, 40 to find the faulty section, 20 to switch.',
        ask: 'What do you ask before agreeing more technicians is the answer?',
        model: 'More technicians only shortens the 35 minutes of travel. The 40 minutes of searching is the biggest part, so I’d ask how many stations have fault indicators that the control room can read remotely, and how many can be switched remotely. Which feeders cause most of the customer minutes? Fixing those first might beat hiring.',
        rubric: [
          'Splits the 95 minutes into steps and points at the largest one',
          'Asks about remote indication and remote switching in the stations',
          'Asks which feeders drive most of the customer minutes',
        ],
      },
      sayIt: 'Explain to a new colleague in 60 seconds what happens between an MV cable fault and the last customer getting power back.',
      terms: [
        { term: 'Control room', def: 'The team and room that watch and switch the grid around the clock, using SCADA.' },
        { term: 'Normally open point', def: 'The switch in an MV ring that is kept open; you close it to feed a section from the other side.' },
        { term: 'Fault indicator', def: 'Device that shows or reports whether fault current has passed it.' },
        { term: 'SAIFI', def: 'Number of interruptions per customer per year.' },
        { term: 'CAIDI', def: 'Average duration of one interruption for the customers affected.' },
        { term: 'SAIDI', def: 'Average outage minutes per customer per year: SAIFI × CAIDI.' },
      ],
    },
    {
      id: 'eng.gridops.control',
      gist: 'In a fault, danger comes first, then the number of customers; customer minutes are customers without power times minutes without power.',
      title: 'The control room and the fault service',
      pre: [
        {
          q: 'A household is without power for 3 hours because of a cable fault. Does it get compensation from the grid operator?',
          options: ['Yes, € 35 per household on the cable', 'No, compensation only starts at 4 hours', 'Yes, € 20 per hour spent without power', 'Only after a claim the household files itself'],
          answer: 'No, compensation only starts at 4 hours',
          why: 'The compensation scheme starts at an interruption of 4 hours; below that there is no fixed payment.',
        },
      ],
      parts: [
        {
          id: 'incoming',
          title: 'How an outage comes in',
          teach: [
            'A fault comes in three ways. From the grid itself: SCADA reports a trip in a substation or a remotely monitored station. From customers: the national outage number 0800-9009, free and open day and night, routes the call to the operator for that region. And more and more from smart meters and sensors that report a street without voltage.\n\nDispatch, the desk that takes in reports and sends out technicians, puts them side by side: ten callers from one street are one fault.',
          ],
          why: [
            'The grid, the customer and the smart meter see the same fault from a different side. The control room lays them side by side on a map, so ten callers from one street turn out to be one cable.',
          ],
          simpler: [
            'When a house is on fire, many people call the emergency number. The dispatcher sees that all those calls belong to the same street and sends a fire engine, however many callers there are. A grid control room lays reports from customers, smart meters and SCADA side by side in the same way: it is the same fault.',
          ],
          ask: ['r4'],
        },
        {
          id: 'triage',
          title: 'Triage: what first',
          teach: [
            'Then triage: what first? Danger beats everything: a broken cable lying exposed, fire, a smell of gas. Next comes size: how many customers, and are there vulnerable customers among them, such as a care home.\n\nThe fault service is the group of technicians on call day and night. Response time is the time from report to a technician on site; it depends on distance, traffic and how many faults are running at once.',
          ],
          why: [
            'A bare cable can kill someone now; someone without power has to wait. So danger comes first, then the number of customers and who cannot wait, such as a care home with equipment that needs power.',
          ],
          simpler: [
            'In an emergency department the patient in the greatest danger is seen before the patient who arrived earlier. Someone with a scraped knee waits longer than someone who is not breathing. The control room does the same with faults: danger comes before everything, then the size of the group and who cannot wait.',
          ],
          ask: ['r1'],
        },
        {
          id: 'phases',
          title: 'Phases and customer minutes',
          teach: [
            'A fault has phases: report, response, locating, switching, repair. Restoration time runs from the start of the interruption until the customer has power again; for most customers it ends at switching, for a few only after the repair.\n\nCustomer minutes add everything up: number of customers without power times minutes without power, per group. Measuring the phases separately shows where the minutes go: travel, searching or waiting for material.',
          ],
          why: [
            'Customers get power back at switching, not at the repair. The restoration time is the sum of the phases before it, and each phase has its own cause: travel, searching or waiting for material.',
          ],
          simpler: [
            'Delivering a pizza has steps: taking the order, baking, driving and ringing the bell. If the pizza comes late, you only know why when you track each step separately: was the baker idle, or was the traffic heavy? The control room measures the phases of a fault apart in the same way.',
          ],
          ask: ['r2', 'r0', 'c0'],
        },
        {
          id: 'message',
          title: 'Communicating honestly',
          teach: [
            'Communication counts in how customers experience an outage. Operators put outages on a map on their website, with an expected restoration time. An over-optimistic time that moves three times does more harm than an honest, generous estimate.\n\nAsk in the control room: “How often was the expected restoration time right to within half an hour?” That number says a lot about how well dispatch has the faults in hand.',
          ],
          why: [
            'Customers plan their evening or process around the stated time. An optimistic time that keeps slipping breaks that plan again and again; a generous estimate that holds lets them plan once, properly.',
          ],
          simpler: [
            'A station announcer keeps saying the train is arriving shortly, while the train stays put. Travellers wait, walk away and come back, and trust the announcer less and less. If the announcer says straight away that it will take long, travellers choose another route. An honest restoration time works that way.',
          ],
          ask: ['r5'],
        },
        {
          id: 'compensation',
          title: 'The compensation scheme',
          teach: [
            'The compensation scheme: for an interruption of 4 to 8 hours a small connection (up to 3 × 25 A) gets € 35, plus € 20 for each further 4 hours. Larger small-consumption connections (3 × 35 to 3 × 80 A) get € 195 plus € 100 per 4 hours. Only full 4-hour periods count. The operator pays within 6 months, unasked; planned work and some exceptional situations are excluded (ACM).\n\nSo the difference between 3 h 50 and 4 h 10 is money too.',
          ],
          why: [
            'The scheme counts in full blocks of four hours, not per hour or minute. An interruption just under the limit falls in a lower block than one just above it, and that difference is money straight away.',
          ],
          simpler: [
            'On a staircase you always stand on a step and never between steps. Only when you have fully reached the next step are you higher. The compensation works this way: only when a whole step of hours has passed does the amount rise. Just before or just after the limit therefore makes a difference.',
          ],
          example: {
            kind: 'worked',
            text: 'At 19:10 an LV cable fails in a street in Amersfoort: 60 households without power, all 3 × 25 A. At 19:25 the first calls come in via 0800-9009; smart meters confirm it. The fault technician is on site at 20:05, 40 minutes after the report.\n\nBy 21:25 he has switched 40 households back via another LV cable from the same secondary substation: 135 minutes without power. The other 20 are on the broken section and are back at 01:40, after the repair: 390 minutes, 6.5 hours.\n\nTogether that is 13,200 customer minutes. The 20 households at 6.5 hours fall in the 4 to 8 hour band, with € 35 per household: € 700 in compensation.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “Forty are back via the other cable. The last twenty will be a long night; that goes past four hours, so they get compensation.”',
      recall: [
        {
          q: 'Why do customer minutes say more about an outage than the number of affected customers alone?',
          hint: 'Compare one street dark for a day with a whole town dark for a minute. What do you need to know about each?',
          options: ['They combine the number of customers and the duration', 'They count customers with a care institution more heavily', 'They show how quickly the technician was on site', 'They are the basis for the fixed compensation per customer'],
          answer: 'They combine the number of customers and the duration',
          why: 'Customer minutes are the number of customers without power times the minutes without power. A short outage for many customers then counts as much as a long one for few.',
        },
        {
          q: 'Dispatch gets three reports at once: an outage with 800 customers in a residential area, an outage with 40 customers including a care facility, and a cable lying exposed next to a playground. Which goes first?',
          options: ['The outage with 800 customers in a residential area', 'The outage with 40 customers, including a care facility', 'The cable lying exposed next to the playground', 'The report that came in first'],
          answer: 'The cable lying exposed next to the playground',
          why: 'Danger beats everything; after that the number of customers and vulnerable customers count.',
        },
        {
          q: 'What is the difference between response time and restoration time?',
          hint: 'Follow one outage from the first call to the light coming back. Which moments can you mark on the way?',
          options: ['Response time is for MV faults, restoration time for LV', 'Response ends when a technician arrives, restoration when power is back', 'Both run from the first report until the fault is over', 'Response time runs from the report until the repair has been finished'],
          answer: 'Response ends when a technician arrives, restoration when power is back',
          why: 'The response is one phase; locating, switching and sometimes repair come after it.',
        },
        {
          q: 'A small connection (3 × 25 A) is without power for 13 hours because of a fault. How much compensation does the customer get?',
          options: ['€ 35', '€ 75', '€ 195', '€ 55'],
          answer: '€ 55',
          why: '€ 35 for the first 4 to 8 hours, plus € 20 for the full period from 8 to 12 hours; the 13th hour is not a full 4-hour period. Together € 55.',
        },
        {
          q: 'In which ways does an outage reach the grid operator? Select all that apply.',
          kind: 'all',
          options: ['A trip that SCADA reports', 'Calls to the national fault number 0800-9009', 'A yearly overview of last year’s outages', 'Reports from smart meters and sensors'],
          answers: ['A trip that SCADA reports', 'Calls to the national fault number 0800-9009', 'Reports from smart meters and sensors'],
          why: 'An outage comes in from the grid itself through SCADA, from customers through the fault number and increasingly from smart meters and sensors. A yearly overview comes far too late.',
        },
        {
          q: 'An outage lasts longer than the expected restoration time on the outage map, and that time has already moved three times. What could the control room best have done?',
          kind: 'best',
          options: ['Take the outage off the map until the cause is known', 'Adjust the restoration time whenever the technician reports in', 'Give an honest, generous estimate instead of an optimistic time', 'Call the customers as soon as the technician sets off'],
          answer: 'Give an honest, generous estimate instead of an optimistic time',
          close: 'Adjust the restoration time whenever the technician reports in',
          why: 'The time has already moved three times, and each time customers waited for nothing. One ample, honest estimate would have prevented that. Adjusting after a message from the technician is right when he has found the cause, so that the new time really holds.',
        },
      ],
      practice: [
        {
          q: 'A cable in the neighbourhood fails and customers call to say they have no power. Put what happens next in order.',
          kind: 'order',
          items: [
            'Report',
            'Technician arrives',
            'Locating the fault',
            'Switching',
            'Repairing',
          ],
          why: 'You can only switch around the fault once you know where it is. Repairing comes last, because digging takes hours. By switching first, most customers have power again while the cable is still broken.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. Complaints about outages are rising, while SAIDI stays the same. Customers write: “They said two hours, it became five.”',
        ask: 'What do you look into?',
        model: 'I’d look at how often the expected restoration time on the outage map was right, and how often it moved. Who sets that time, and on what basis? I also want to see the phases separately: response, locating, switching, repair. Perhaps the outage duration hasn’t changed, but the promise has.',
        rubric: [
          'Asks how often the expected restoration time was right',
          'Asks who sets that time and how',
          'Splits the outage into phases to see where the time goes',
        ],
      },
      sayIt: 'Explain to a customer service agent in 60 seconds what happens after a customer calls 0800-9009, and when they get compensation.',
      terms: [
        { term: 'Fault service', def: 'The technicians on call day and night to repair faults.' },
        { term: 'Response time', def: 'The time from report until a technician is on site.' },
        { term: 'Restoration time', def: 'The time from the start of an interruption until the customer has power again.' },
        { term: 'Customer minutes', def: 'Number of customers off × minutes without power.' },
        { term: 'Compensation scheme', def: 'The fixed payment a grid operator makes for an outage of 4 hours or longer.' },
      ],
    },
    {
      id: 'eng.gridops.assets',
      gist: 'Asset management decides what to inspect, repair and replace on risk = failure probability × impact; two identical assets can have a different impact.',
      title: 'Asset management and risk',
      pre: [
        {
          q: 'A 50-year-old paper-insulated MV cable (the older cable type, with oil-soaked paper inside a lead sheath) has no fault history and good test results. What does a risk-based asset manager usually do?',
          options: ['Replace it, it is past its design life', 'Replace it within a year', 'Set an interim measure, such as switching remotely', 'Keep it in service and keep monitoring'],
          answer: 'Keep it in service and keep monitoring',
          why: 'Age alone is a poor trigger; many old paper-insulated cables are very reliable.',
        },
      ],
      parts: [
        {
          id: 'risk',
          title: 'Risk is chance times effect',
          teach: [
            'Asset management means deciding what to inspect, repair and replace across all cables, stations and transformers. Its core is risk = likelihood × consequence.\n\nLikelihood is the chance of failure per year, from failure statistics per asset type, age and condition. Consequence is what happens if it fails, scored on several company values: safety, reliability (customer minutes lost), money, environment, compliance and reputation.',
          ],
          why: [
            'A chance and a consequence both count, because a rare disaster can do more harm than a common small fault. The consequence has more sides than money alone, so it is scored per value.',
          ],
          simpler: [
            'A flat bicycle tyre happens often, but costs you an afternoon. A house fire is rare, but destroys everything. Anyone who only counts how often something happens forgets the consequence. An asset manager therefore looks at both: how likely is it, and how bad is it when it happens.',
          ],
          ask: ['r0'],
        },
        {
          id: 'matrix',
          title: 'The risk matrix and the trade-off',
          teach: [
            'A risk matrix turns this into a score: likelihood classes on one axis, consequence classes on the other, filled in per value. The company decides which cells are acceptable and which need action.\n\nExperts argue about the exchange rate between values: how many customer minutes weigh as much as one safety incident? A good asset manager puts that choice on the table instead of hiding it in the matrix colours.',
          ],
          why: [
            'A matrix sets two scales against each other, chance and consequence, and each cell is the combination of both. Where the colours draw the line lies a choice about how much risk to accept, and somebody has to make it.',
          ],
          simpler: [
            'The weather warning uses colours. The colour depends on how likely the bad weather is and how bad the damage is if it comes. A moderate thunderstorm can be yellow, a heavy storm over a busy city red. A risk matrix at a grid operator does the same with cables and stations.',
          ],
          ask: ['r4'],
        },
        {
          id: 'standard',
          title: 'ISO 55000 and NTA 8120',
          teach: [
            'ISO 55000 in one idea: get the most value from your assets over their whole life by balancing cost, risk and performance, with a clear line from company goals down to each decision about a cable or transformer.\n\nIt is not a technique but a management system: policy, strategy, plans, and learning from every failure. Dutch grid operators work to NTA 8120, the Dutch asset-management standard for electricity and gas grids, which builds on the same ideas.',
          ],
          why: [
            'A management system fixes how decisions are made: the same weighing of cost, risk and performance for every asset, plus looking back after every fault. That makes decisions comparable with each other, and better.',
          ],
          simpler: [
            'A top athlete does not win through a good training, but through a plan for the whole season and by looking back at every match. Each choice fits the plan, and what goes wrong is done differently next time. A management system for assets works that way.',
          ],
          ask: ['r3'],
        },
        {
          id: 'effect',
          title: 'Effect and type problems',
          teach: [
            'Consequence often varies more than likelihood. A 10/0.4 kV transformer feeding 150 houses and an MV cable feeding a hospital and 3,000 customers can have the same failure rate and very different priorities.\n\nSome problems are a type issue: a joint type, a model of switchgear (the cabinet of switches in a station) or a cable batch with a known weakness. It gets a programme across the whole population, with an interim measure meanwhile, such as switching it only remotely so nobody stands in front of it.',
          ],
          why: [
            'The failure chance belongs to the asset, the effect to what hangs on it: a hospital or a few houses. A type problem sits in every unit, so a programme tackles the whole group, with an interim measure meanwhile.',
          ],
          simpler: [
            'A traffic light that fails on a quiet country road is a nuisance, at a busy junction it is dangerous. The same device has the same chance of breaking, but the consequence differs. If a type of light is known for its faults, you replace them all, and meanwhile put a police officer at the dangerous junction.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'replace',
          title: 'Replacing: the trade-off',
          teach: [
            'Replacement decisions compare options: keep running with more inspection, refurbish, replace now, or replace later together with other work in that street.\n\nThe question that gets you taken seriously: “Is this replacement driven by condition, by a type issue, or by capacity?” With the energy transition, much replacement is driven by assets being too small, not too old. That changes what you replace them with.',
          ],
          why: [
            'Each option trades cost now against cost or risk later, and waiting can make the job cheaper if digging is happening anyway. An asset can also be too small without being worn, and then overhauling does not help.',
          ],
          simpler: [
            'A growing family ends up with a fridge that is too small. The fridge is not broken or old, it just no longer fits the shopping. Repairing or inspecting does not solve that; a bigger fridge does. A cable in a street full of heat pumps is sometimes not worn out, but too small.',
          ],
          example: {
            kind: 'faded',
            text: 'There is budget for one replacement this year.\n\nCandidate A: a type of MV switchgear (the cabinet of switches in a station) with a known failure mode, chance of failure 1 in 50 per year; if it fails it can catch fire, and 2,000 customers are out for 3 hours. Candidate B: an LV cable with a chance of 1 in 5 per year; if it fails 40 customers are out for 4 hours.',
            ask: 'What would you do next?',
            reveal: 'Compare expected customer minutes per year, chance times customers times minutes: A comes to about 7,200, B to about 1,900.\n\nA is higher on reliability alone, and it also carries a safety consequence, which weighs heaviest in almost every risk matrix. So A goes first.\n\nBecause it is a type issue, ask how many of the same type are still in the grid, and what interim measures apply to them, such as switching only remotely. For B: keep monitoring and try to bundle it with other work in that street.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “It’s not about age. That switchgear type has a known failure mode, so the whole population is in the replacement programme.”',
      recall: [
        {
          q: 'An asset manager chooses between two cables. One fails often but affects few customers. The other fails rarely but feeds a hospital. What is the best basis to compare them?',
          kind: 'best',
          options: ['The chance of failure per year of both cables, from fault statistics', 'The age of both cables, according to the register', 'The chance of failure times the effect, on several business values', 'The purchase price of a replacement cable per metre'],
          answer: 'The chance of failure times the effect, on several business values',
          close: 'The chance of failure per year of both cables, from fault statistics',
          why: 'Risk is probability of failure times effect, and it is the effect that differs here: a hospital against a few customers. So the cable that rarely fails can still be the bigger risk. The probability of failure alone is enough when a fault would be equally bad on both cables.',
        },
        {
          q: 'Two identical transformers are equally old and have the same test results, but one gets a much higher replacement priority. What explains that best?',
          options: ['They feed different customers, so the consequence of failure differs', 'One is closer to the substation and therefore has a higher failure probability', 'The regulator decides per transformer which priority it gets', 'One costs more to maintain and the maintenance budget decides the ranking'],
          answer: 'They feed different customers, so the consequence of failure differs',
          why: 'Same likelihood, different consequence, different risk.',
        },
        {
          q: 'A specific cable joint type fails often across the region. How is that usually handled?',
          options: ['As a one-off fault, repaired again whenever it fails', 'As a capacity problem, fixed with a heavier cable', 'As a type issue, with a programme for the whole population', 'As a condition problem, with extra inspections of the joints'],
          answer: 'As a type issue, with a programme for the whole population',
          why: 'A known weakness in a type is handled for every unit of that type, not one by one.',
        },
        {
          q: 'A grid operator wants to work to ISO 55000 and asks what that means in practice for its asset managers. What is the core?',
          hint: 'Think of what the organisation wants from its assets, and what that asks of one decision about one asset.',
          options: ['Replace assets at the end of their design life, whatever their state', 'Use a digital twin to back any single decision about assets', 'Inspect assets across the region annually, without exception', 'Balance lifetime cost, risk and performance, linked to goals'],
          answer: 'Balance lifetime cost, risk and performance, linked to goals',
          why: 'It is a management system for getting value from assets, not a replacement rule.',
        },
        {
          q: 'A grid operator decides which cables and stations get attention first. To do so it gives points for how bad it is if something fails. What does it look at then? Select all that apply.',
          kind: 'all',
          options: ['The safety of people and surroundings', 'How many customers lose power for how long', 'How many years the part has been in service', 'Damage to the environment and breaking rules'],
          answers: ['The safety of people and surroundings', 'How many customers lose power for how long', 'Damage to the environment and breaking rules'],
          why: 'Risk is chance times consequence. Age says something about the chance of failure, not about how bad it is: an old cable to three homes has small consequences. Money and reputation also count as consequences.',
        },
        {
          q: 'The energy transition makes many cables and stations too small rather than too old. What does that change about the replacement decision?',
          options: ['You replace them once they are 50 years old', 'Capacity becomes the driver, and you replace them with a heavier version', 'You leave them until they fail, because they are not old', 'You replace them without a risk trade-off, because it has to be done anyway'],
          answer: 'Capacity becomes the driver, and you replace them with a heavier version',
          why: 'With the energy transition much replacement is driven by assets being too small, not too old. That changes what you replace them with and when.',
        },
      ],
      practice: [
        {
          q: 'A grid operator replaces parts of its grid for three reasons. What do you do for each reason?',
          kind: 'match',
          pairs: [
            ['Condition', 'Inspect or replace on the basis of measurements and outages'],
            ['Type problem', 'A programme for the whole population, with an interim measure'],
            ['Capacity', 'Replace with a heavier asset, together with the reinforcement work'],
          ],
          why: 'With wear every part is different, so you look at each one. With a type problem the fault is in the design, so all parts of that type can fail. With capacity the part is still good but too small, and then you would rather dig once.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. The asset manager shows a plan to replace 400 MV stations, selected mainly because they are older than 50 years.',
        ask: 'What do you ask?',
        model: 'How much of this is driven by condition, by type issues, and by capacity? For the age-based part, what do the failure data say about these types after 50 years? And if capacity is the real driver in some areas, can we combine replacement with the reinforcement, so we open those stations only once?',
        rubric: [
          'Separates condition, type issue and capacity as drivers',
          'Asks for failure data instead of accepting age as the reason',
          'Looks for combining replacement with capacity work',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds how a grid operator decides which cable or station to replace first.',
      terms: [
        { term: 'Risk', def: 'Likelihood of failure times its consequence, scored on several company values.' },
        { term: 'Risk matrix', def: 'Grid that scores consequence against likelihood, usually 1 to 5 each, to rank risks.' },
        { term: 'ISO 55000', def: 'Standard for asset management: value from assets by balancing cost, risk and performance.' },
        { term: 'NTA 8120', def: 'The Dutch asset-management standard for electricity and gas grids.' },
        { term: 'Type issue', def: 'A known weakness in a specific asset type, handled across the whole population.' },
        { term: 'Interim measure', def: 'A temporary rule that limits the risk of a weak asset until it is replaced, like remote-only switching.' },
      ],
    },
    {
      id: 'eng.gridops.learn',
      gist: 'Record every fault with a usable cause and look at customer minutes per cause, not only counts; averages hide the worst-served customers.',
      title: 'Learning from outages',
      pre: [
        {
          q: 'A region wants to bring its outage minutes down. What do you look at first?',
          options: ['The customer minutes per cause and per feeder', 'The number of outages per cause, sorted high to low', 'The age of the cables and joints in the region', 'The number of technicians on call in the region'],
          answer: 'The customer minutes per cause and per feeder',
          why: 'Many small outages can cost few minutes, one long feeder very many; the minutes point to where the gain is.',
        },
      ],
      parts: [
        {
          id: 'register',
          title: 'The outage registration',
          teach: [
            'Every interruption is registered: cause, asset affected, number of customers, duration. That outage registration feeds Netbeheer Nederland’s yearly report on the reliability of the grids, and above all the operator’s own analyses.\n\nThe quality depends on what the technician fills in at night. “Cause unknown” for a third of the outages blinds every analysis. Ask: “How many outages have a known cause?”',
          ],
          why: [
            'An analysis can only group by what was recorded. If the cause is missing or unknown in the system, that fault falls into a remainder group and you cannot see which cause costs the minutes.',
          ],
          simpler: [
            'A cash book where every expense is filed under other tells you nothing. You see that the money is gone, but not where it went. Only when you write down what you spend it on can you see where to save. A fault with a known cause is valuable for analysis in the same way.',
          ],
          ask: ['r0'],
        },
        {
          id: 'pareto',
          title: 'Two Paretos: counts and minutes',
          teach: [
            'Make two Paretos: outages per cause, and customer minutes per cause and per feeder. They often tell different stories. Digging damage, an excavator hitting a cable, is the biggest external cause and is frequent, but usually hits one LV cable. A joint failing in an MV ring costs far more minutes.\n\nYou prevent digging damage together with contractors and municipalities: the KLIC notification is mandatory under the WIBON, the Dutch law on information about cables and pipes, but hand-digging near cables does not always happen.',
          ],
          why: [
            'The number of faults counts every fault the same; customer minutes weigh how many customers were hit for how long. A frequent small cause and a rare large cause therefore sit at different places in the list.',
          ],
          simpler: [
            'Scratches on your phone screen happen often and hardly bother you. A cracked screen is rare, but then nothing works. If you only count how often something happens, the scratch wins. If you look at how much trouble it causes, the cracked screen wins.',
          ],
          ask: ['r1'],
        },
        {
          id: 'repeat',
          title: 'Repeat outages and worst-served customers',
          teach: [
            'A repeat failure is the same failure mode on the same asset happening again, a signal that the root cause was not fixed. If you see several failures in joints of one type, it is a type issue for asset management, no longer a repair.\n\nAverages hide the worst-served customers: customers who are often or long without power, usually on one long feeder. A region with a fine SAIDI can have a village that goes dark four times a year.',
          ],
          why: [
            'If the same failure returns at the same place, the cause has not been removed. An average adds up all customers, so a few customers with many faults vanish inside it.',
          ],
          simpler: [
            'A river that is knee-deep on average can still have a deep spot where you drown. The average mixes shallow and deep. Outage minutes are the same: a region can score well while a village keeps losing power.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'planned',
          title: 'Planned and unplanned',
          teach: [
            'Planned outage minutes are now larger than unplanned ones: in 2025 27.2 against 23.4 minutes per customer, in 2024 still 23.3 against 23.9 (Netbeheer Nederland). With more reinforcement and replacement, the planned share rises by itself.\n\nRemedies: bundling into one interruption, using a generator so customers keep power during the work, and switching without interruption where possible. It is a trade-off between cost, work finished sooner, and minutes for customers.',
          ],
          why: [
            'Replacing and reinforcing can only be done with a cable that is temporarily out of service, so more work gives more planned interruptions. Bundling and a generator shorten or hide that outage.',
          ],
          simpler: [
            'To renew a railway, no trains run during the works. The more track is replaced, the more often a stretch is closed. You renew for the future and pay with nuisance now. A replacement bus or work outside rush hour limits the burden.',
          ],
          ask: ['r3'],
        },
        {
          id: 'review',
          title: 'The learning review',
          teach: [
            'After a major outage a learning review helps: what happened, what did people know at that moment, what worked and what did not? Without seeking blame, or you hear only half.\n\nThe outcome belongs in the planning: more remote-controlled stations on the feeders with the most minutes, a programme for a joint type, agreements with a municipality about digging.',
          ],
          why: [
            'People only tell what really happened if they are not afraid of punishment. Without looking for blame you get the whole story, and only with that can you find a cause you can tackle in planning or assets.',
          ],
          simpler: [
            'After a large exercise the fire brigade discusses what happened: what did we see, what did we think, what worked. If the commander points at a culprit, everyone goes quiet. If nobody is blamed, the whole story comes on the table. The outcome then goes into the plan, not into a drawer.',
          ],
          example: {
            kind: 'faded',
            text: 'A region had 400 MV outages last year, together 2.4 million customer minutes. By cause: digging damage 140 outages (20% of the customer minutes), joints 120 outages (45% of the customer minutes), cable ageing 60 outages (15%), other and unknown 80 outages (20%).\n\nThe regional team wants a campaign against digging damage, “because it’s the biggest cause”.',
            ask: 'What would you do next?',
            reveal: 'Digging damage is 35% of the outages, but 20% of the minutes: about 480,000 customer minutes. Joints are 30% of the outages and 45% of the minutes: about 1,080,000. On minutes, the joint wins.\n\nNext question: are they joints of one type or from one period? Then it is a type issue for asset management. Also look at which feeders make the most minutes; remote-controlled stations help fastest there. The digging campaign can go ahead, but it is not the biggest lever. And those 80 “other and unknown”: improve the registration.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Digging damage we get a lot, but that’s one street. Those joints take down a whole ring.”',
      recall: [
        {
          q: 'For a large share of the outages in a region the cause is registered as “unknown”. What is the main consequence for the analysis?',
          options: ['The customer minutes per cause are calculated too high', 'The outages do not count in the annual report of Netbeheer Nederland', 'You cannot see where the minutes come from, so the analysis is blind', 'The technicians get the blame for the unknown outages'],
          answer: 'You cannot see where the minutes come from, so the analysis is blind',
          why: 'What the technician fills in at night decides the quality of every analysis. When the cause is often unknown, you cannot see where the gain is.',
        },
        {
          q: 'Digging damage is the biggest external cause of outages. Why does it not have to be the cause with the most customer minutes?',
          options: ['Digging damage is usually repaired within minutes', 'Customer minutes do not count external damage', 'It usually hits one LV cable, so few customers', 'Digging damage mostly happens in MV rings'],
          answer: 'It usually hits one LV cable, so few customers',
          why: 'Digging damage usually hits one LV cable and so few customers, while a joint that fails in an MV ring costs far more customer minutes. The count of outages alone does not say where the gain is.',
        },
        {
          q: 'In a region customers are without power only briefly on average. Yet in one village the power fails four times a year, each time from a different cause. What does a grid operator call such a group?',
          options: ['Customers with a repeat failure', 'Customers hit by digging damage', 'Customers on a type issue', 'Worst-served customers'],
          answer: 'Worst-served customers',
          why: 'In an average over the whole region one village disappears. So you look separately at the customers who are without power most often or longest, often on one long feeder. A repeat fault is about the same failure on one component.',
        },
        {
          q: 'In 2025 planned outage minutes per customer are larger than unplanned ones. Why are they likely to rise further in the coming years?',
          options: ['Because more reinforcement and replacement is needed', 'Because the ACM will count differently', 'Because there will be more digging damage in the streets', 'Because contractors will more often be late on the job'],
          answer: 'Because more reinforcement and replacement is needed',
          why: 'More work on the grid means more planned interruptions, unless you bundle or use generators.',
        },
        {
          q: 'Put the steps of a learning review after a major outage in order.',
          kind: 'order',
          items: [
            'Reconstruct the timeline with the people involved',
            'Ask what people knew at each moment',
            'Look for what worked and what did not, without seeking blame',
            'Translate the lesson into planning or assets',
          ],
          why: 'If you look for mistakes right away, you judge with hindsight. If you first know what happened and what people could know then, you understand their choices. And without the last step nothing changes.',
        },
      ],
      practice: [
        {
          q: 'A grid operator looks back on a year of outages to see what stands out. Which explanation goes with which term?',
          kind: 'match',
          pairs: [
            ['Repeat outage', 'The same failure mode on the same asset coming back'],
            ['Type problem', 'Several outages in joints or installations of one type'],
            ['Worst-served customers', 'Customers who are without power often or long, usually on one long feeder'],
          ],
          why: 'A repeat outage shows that the root cause was not fixed. Several outages in one type make it a type problem, and a good SAIDI can hide the worst-served customers.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. After a six-hour outage in a city district, the board wants to know “who got this wrong”.',
        ask: 'What do you propose?',
        model: 'I’d propose a learning review instead of a blame question: reconstruct the timeline with the people involved and ask what they knew at each moment. Then look at whether it is a repeat failure or type issue, and what it means for the planning: remote control on that feeder, a joint programme, or other agreements with dispatch.',
        rubric: [
          'Chooses a learning review over seeking blame',
          'Reconstructs the timeline with what people knew then',
          'Turns the lesson into measures in planning or assets',
        ],
      },
      sayIt: 'Explain to a regional manager in 60 seconds why the biggest cause of outages is not always the biggest cause of outage minutes.',
      terms: [
        { term: 'Outage registration', def: 'Recording every interruption with its cause, asset, number of customers and duration.' },
        { term: 'Digging damage', def: 'Damage to a cable from digging work, the biggest external cause of outages.' },
        { term: 'Repeat failure', def: 'The same failure mode on the same asset happening again, a signal that the root cause was not fixed.' },
        { term: 'Worst-served customers', def: 'Customers who are without power much more often or longer than average.' },
        { term: 'Learning review', def: 'A discussion after an incident that looks for what happened and what people knew, without seeking blame.' },
      ],
    },

    // ── Topic 4: Congestion management in operations ──
    {
      id: 'eng.gridops.cmbasics',
      gist: 'Congestion management steers consumption or feed-in at peak moments: redispatch via GOPACS, or a contract where the customer stays under an agreed limit.',
      title: 'Congestion management in operations',
      pre: [
        {
          q: 'An operator expects a transformer in a substation to be overloaded tomorrow between 17:00 and 19:00. What can it still do today?',
          options: ['Have the transformer replaced before tomorrow evening', 'Buy flexibility from a customer in the area', 'Ask the regulator ACM to raise the transformer’s limit for tomorrow', 'Wait: the protection trips the transformer if needed'],
          answer: 'Buy flexibility from a customer in the area',
          why: 'Replacing takes years; for tomorrow the operator buys flexibility, for example via GOPACS or a contract.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'What congestion management is',
          teach: [
            'Congestion management means steering offtake or feed-in at peak moments with contracts or paid flexibility, so more customers fit on a full grid. This lesson is about the daily work.\n\nAt many operators a team sits next to the control room for this. Every day it forecasts tomorrow’s load, per station and per quarter hour, and steps in wherever it goes over the limit.',
          ],
          why: [
            'A cable is heavily loaded in a few hours of the day. If you move the use in those hours elsewhere, the same cable carries more customers, because the peak gets lower without anything being built.',
          ],
          simpler: [
            'After a match a whole stadium wants to leave through the exits at the same time, and it clogs. If part of the crowd leaves later, because they still want a drink or to cheer the team, the same exit is enough. Congestion management spreads the peak in this way, so the same cable can carry more houses.',
          ],
          ask: ['r4'],
        },
        {
          id: 'redispatch',
          title: 'Redispatch through GOPACS',
          teach: [
            'The first tool is redispatch: moving production or demand from inside a congested area to outside it. It runs through GOPACS, the joint platform of TenneT and the regional operators, since 2019.\n\nThe operator puts out a request. A party inside the area offers to take or feed in less, via a trading platform connected to GOPACS, such as ETPA or EPEX SPOT. GOPACS pairs that with an opposite order outside the area, so the national balance stays the same.',
          ],
          why: [
            'In the whole grid production and consumption must be equal at every moment. So if you shift something inside the bottleneck, exactly the opposite must happen outside it, or the national balance goes out of equilibrium.',
          ],
          simpler: [
            'A rucksack hangs heavy to the left because everything is in the left pocket. Move part of it to the right pocket: the rucksack weighs just as much, only the balance changes. Redispatch moves power from inside to outside the bottleneck in the same way.',
          ],
          ask: ['r1'],
        },
        {
          id: 'contract',
          title: 'CSP and capacity contract',
          teach: [
            'The operator pays the price difference between those two orders, the spread. Bids are only allowed through a recognised CSP (congestion service provider): a party that pools customers’ flexible capacity and offers it.\n\nThe second tool is a contract. With the capacity-limiting contract (CBC) a customer is paid to stay below an agreed level when the operator asks, at fixed times or called off a day ahead; the capacity steering contract (CSC) builds on it. That is surer than hoping for bids.',
          ],
          why: [
            'In a contract the volume, limit and call time are fixed in advance, and the compensation is agreed. The operator does not have to hope that someone makes a bid at the right moment.',
          ],
          simpler: [
            'A company keeps a plumber on call for a fixed fee, so the plumber comes when something goes wrong. You pay even when nothing happens, but you know help is there. A bid on a marketplace is cheaper, but nobody guarantees anyone responds. A contract works that way next to redispatch.',
          ],
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'regulated',
          title: 'Regulated payment and the forecast',
          teach: [
            'What if the bids are too expensive? Then, under the rules in the Electricity System Code, the operator may switch to a regulated fee instead of the market price. Netbeheer Nederland calls that non-market congestion management.\n\nA typical failure in practice: a forecast that leans only on last year, while a charging hub and three heat pumps have been added since spring. Ask the team: “How often was yesterday’s forecast right for today?”',
          ],
          why: [
            'If there are few parties in a small area, a bidder can ask a high price, because the operator needs them. A compensation fixed in advance rules out that price pressure.',
          ],
          simpler: [
            'A village has a lone caterer, and the club needs lunch for a party tomorrow. The caterer can ask any price, because the club has no choice. Then the club agrees a fixed price beforehand. A region with few providers of flexibility is the same: the operator then switches to a fixed compensation.',
          ],
          ask: ['r0'],
        },
        {
          id: 'cycle',
          title: 'The daily cycle',
          teach: [
            'The daily cycle: forecast for tomorrow, decide whether there is a shortfall, buy or call off flexibility, watch the load, and afterwards check whether the customer really delivered and settle.\n\nIt is work with deadlines: bids must be in on time, and a contract call-off must go out before an agreed time. A team that runs this smoothly can admit more customers to the same grid.',
          ],
          why: [
            'Each step uses the result of the previous one: without a forecast no shortfall, without a shortfall no purchase. And markets close at fixed times, so a step that is late falls outside the trade.',
          ],
          simpler: [
            'A beach bar looks at the weather forecast the evening before and decides how much staff and stock it needs. During the day the owner checks whether it holds, and afterwards the owner settles up. If the bar orders too late, the wholesaler is closed. The congestion team’s cycle is a chain of time-bound steps.',
          ],
          example: {
            kind: 'worked',
            text: 'A substation at a Liander business park may carry 40 MW. Tomorrow’s forecast: 43 MW between 17:00 and 19:00, from cold weather and a new charging hub. Shortfall: 3 MW, for 2 hours.\n\nThe team puts a request on GOPACS. A cold store in the area offers through its CSP to take 3 MW less; outside the area a party takes 3 MW more, so the national balance stays the same. The price difference is € 80 per MWh.\n\nThat is 6 MWh of redispatch and costs the operator € 480. Tomorrow at 19:15 the team checks whether the cold store really reduced.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “The forecast says 43 on a 40 transformer. We need three megawatts from five to seven, the request is on GOPACS.”',
      recall: [
        {
          q: 'The bids for redispatch in an area are too expensive. What may the grid operator do according to the rules in the System Code?',
          options: ['Refuse the bids and put the customer in the queue', 'Switch to a regulated payment, not the market price', 'Have the transformer replaced within a week', 'Close the GOPACS platform for that area'],
          answer: 'Switch to a regulated payment, not the market price',
          why: 'If the bids are too expensive, the operator may use a regulated payment instead of the market price. Netbeheer Nederland calls this non-market-based congestion management.',
        },
        {
          q: 'Why does GOPACS pair an order inside the congested area with an opposite order outside it?',
          options: ['Because otherwise the customer is not paid', 'So the national balance stays the same', 'Because TenneT demands it as owner of GOPACS', 'So the price for the operator is as low as possible'],
          answer: 'So the national balance stays the same',
          why: 'Less inside and just as much more outside the area: the bottleneck disappears without upsetting the national balance.',
        },
        {
          q: 'A cold store is willing to use less power at busy hours if the grid operator pays for it. It works with a CSP, a congestion service provider. What does that CSP do?',
          hint: 'CSP stands for congestion service provider. Think about who such a provider works for, and what it does in the market.',
          options: ['It pools customers’ flexible capacity and offers it', 'It matches an order inside the area with one outside', 'It approves the bids on behalf of the regulator ACM', 'It forecasts the load per substation for the operator'],
          answer: 'It pools customers’ flexible capacity and offers it',
          why: 'One cold store is often too small or too busy to trade on the market itself. The CSP combines customers and puts their offer on the GOPACS platform. For redispatch such a party in between is required.',
        },
        {
          q: 'At busy hours a grid operator can look for customers who use less in return for payment (redispatch). It can also sign a contract with a customer beforehand. What is the advantage of such a contract?',
          hint: 'It is the day before a cold peak. With redispatch alone, what is the control room still unsure of?',
          options: ['It shifts the use to outside the area', 'It needs no forecast of the busy hours', 'The customer must take part when asked', 'It also applies to homes with a heat pump'],
          answer: 'The customer must take part when asked',
          why: 'With redispatch you hope that enough customers bid that day. With a capacity-limiting contract (CBC) the customer is obliged to stay below the agreed level. So before a cold day you already know what you can count on.',
        },
        {
          q: 'Which description fits congestion management?',
          hint: 'Think about when the grid is actually full, and what could be changed at exactly that time.',
          options: ['Making a transformer heavier so the grid is less full', 'Disconnecting customers from the grid once it gets too busy', 'Building a new substation so that the peak fits in it', 'Steering consumption or feed-in at peaks with flexibility'],
          answer: 'Steering consumption or feed-in at peaks with flexibility',
          why: 'Congestion management steers consumption or feed-in at peak moments with contracts or paid flexibility, so more customers fit on a full grid. Reinforcing is what it bridges.',
        },
        {
          q: 'The congestion team of a grid operator goes through the same round for every day. Put the steps in order.',
          kind: 'order',
          items: [
            'Make the forecast for tomorrow',
            'Decide whether there is a shortfall',
            'Buy or call off flexibility',
            'On the day itself, watch the load: was enough bought?',
            'Afterwards check whether the customer delivered and settle',
          ],
          why: 'Without a forecast you do not know whether there will be a shortfall, and without a shortfall you buy nothing. On the day itself the weather can disappoint, so you keep watching. You only pay when the measurement shows that the customer delivered.',
        },
      ],
      practice: [
        {
          q: 'A substation is about to become too full in the busy hours. How does each of these means work?',
          kind: 'match',
          pairs: [
            ['Redispatch', 'Shifting generation or consumption from inside to outside the congestion area'],
            ['Capacity-limiting contract', 'A customer stays below an agreed limit when called'],
            ['CSP', 'Pools customers’ flexible capacity and offers it'],
            ['Regulated payment', 'A fixed payment instead of the market price when the bids are too expensive'],
          ],
          why: 'With redispatch you look for someone willing to shift at that moment, and that goes through a CSP. With a contract you have that certainty beforehand. The fixed payment is there for when the bids are too expensive. That way the grid operator does not have to pay any price.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. The congestion team is three people and works late every day to get requests out on time. They ask if you can “streamline the process”.',
        ask: 'What do you ask first?',
        model: 'I’d walk through one day with them: how is the forecast made, what deadlines are there, and where does the time go? How often was the forecast right, and how often did they put out a request that turned out not to be needed? And which part of the work is manual, like retyping data, that could be automated?',
        rubric: [
          'Wants to see the daily cycle with its deadlines',
          'Asks about the quality of the forecast',
          'Looks for manual work that can go or be automated',
        ],
      },
      sayIt: 'Explain to a customer service colleague in 60 seconds what happens when the congestion team sees a shortfall for tomorrow.',
      terms: [
        { term: 'Congestion management', def: 'Steering offtake or feed-in at peak moments with contracts or paid flexibility, so more customers fit on a full grid.' },
        { term: 'GOPACS', def: 'The joint platform of the Dutch grid operators for buying flexibility against congestion, mainly as redispatch.' },
        { term: 'Redispatch', def: 'Moving production or demand from inside a congested area to outside it.' },
        { term: 'CSP', def: 'Congestion service provider: a party that pools customers’ flexible capacity and offers it for congestion management.' },
        { term: 'Capacity-limiting contract', def: 'CBC: a customer is paid to stay below an agreed limit when the grid operator asks; the CSC builds on it.' },
      ],
    },
    {
      id: 'eng.gridops.cmstudy',
      gist: 'Before a queue starts, the operator studies whether congestion management can solve the shortfall, first with voluntary flexible capacity and only then with mandatory participation.',
      title: 'The congestion study',
      pre: [
        {
          q: 'More requests come in than a substation can carry. What must the operator do before putting new customers on a queue?',
          options: ['Study whether flexibility can solve it', 'Open the queue straight away, first come first served', 'Refuse the new requests in writing', 'Start building a new substation at once'],
          answer: 'Study whether flexibility can solve it',
          why: 'The code asks for a congestion study first; only if congestion management cannot solve it does the queue follow.',
        },
      ],
      parts: [
        {
          id: 'shortage',
          title: 'Transport scarcity and the study',
          teach: [
            'When demand for transport grows beyond what the grid can carry, the operator first speaks of transport scarcity: the expected peak, including promised capacity and growth, is larger than what the grid can carry.\n\nBefore there is a queue, it runs a congestion study: can congestion management solve the shortfall, and how much room does that free up? It announces the study and asks customers in the area for their flexible capacity.',
          ],
          why: [
            'A grid needs enough room now and later. Promised capacity counts, even if customers do not use it yet, because as soon as they connect their peak is added on the same cable.',
          ],
          simpler: [
            'A hotel that has accepted more bookings than it has rooms only notices when all the guests arrive. The rooms are still empty today, but the bookings already count. The operator counts promised capacity in the expected peak in the same way.',
          ],
          ask: ['r0'],
        },
        {
          id: 'voluntary',
          title: 'Voluntary flexible capacity',
          teach: [
            'Flexible capacity is capacity a customer can shift or reduce on request: a cold store that cools an hour later, a battery, a plant with a gas boiler as back-up. According to Netbeheer Nederland, customers with a connection above 500 kW are asked to offer; they decide how much and at what price.\n\nOnly if there is too little voluntary supply does mandatory participation follow.',
          ],
          why: [
            'The customer knows its own processes and knows best what can be shifted and what that costs. By asking first, the cheapest offer comes up, and only when that falls short is compulsion needed.',
          ],
          simpler: [
            'When the neighbourhood organises a clean-up day, you ask who wants to join. Whoever signs up knows what work suits: raking, lifting or pouring coffee. If too few volunteers come, you assign neighbours. The operator asks for voluntary flexible power and makes it compulsory only afterwards.',
          ],
          ask: ['r4'],
        },
        {
          id: 'mandatory',
          title: 'Mandatory participation',
          teach: [
            'Mandatory participation: in a congested area the operator can oblige customers with a connection from 1 MW to take part; it sets the lower bound itself. Businesses with 60 MW or more of contracted capacity always take part, also outside congested areas. Businesses in vital infrastructure are exempt.\n\nEven when obliged, the customer sets its own price. In principle it offers all its contracted capacity; a consumer that cannot must explain in writing why. After an obligation, parties get a lead time; it is longer for consumers than for producers.',
          ],
          why: [
            'The largest connections have the most shiftable load, so a limit on connection size gets the most power from the fewest customers. Vital companies are exempt because their work must not stop.',
          ],
          simpler: [
            'In a drought a sprinkler ban applies. The rule starts with the large users, because a sports field uses far more than the gardens of individual residents. A hospital may keep using water, because it cannot stop. The operator starts with the largest connections and leaves vital companies free.',
          ],
          ask: ['r1'],
        },
        {
          id: 'outcome',
          title: 'The outcome of the study',
          teach: [
            'The outcome. If congestion management is possible, it frees capacity that the operator hands out through the queue, under the rules for social prioritisation. If not, the report says why, and when the reinforcement will be ready.\n\nIf the prices offered are unreasonably high, customers get a regulated fee: a fixed price set by the rules instead of their own bid.',
          ],
          why: [
            'If congestion management frees room, that room can go to waiting customers in the existing order. If it does not work, customers must know why and until when, so they can plan for themselves.',
          ],
          simpler: [
            'A council with too few parking spaces puts residents on a waiting list. If a new car park frees spaces, they go to those at the top of the list. If it does not work out, everyone is told why and how long they will have to wait.',
          ],
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'reliable',
          title: 'How reliable flex is',
          teach: [
            'What experts argue about: how reliable is offered flexibility? A business that can cut 2 MW on paper may not do so on a cold Tuesday in January with a full order book.\n\nA good study therefore looks not just at the total offered, but at what is certain at the peak moment. Ask the team: “How much of the offered capacity did we actually see delivered last winter?”',
          ],
          why: [
            'Flexibility only works if somebody really uses less at the peak. On a cold day the company’s own demand is at its highest, so the promise on paper is weakest exactly then.',
          ],
          simpler: [
            'A colleague promises to lend you a power bank. On the day you need it, the colleague’s own is flat or needed for their own use. So count only what is certain to be available at the peak moment, and not everything that is possible on paper.',
          ],
          example: {
            kind: 'worked',
            text: 'An Enexis substation may carry 50 MW. With existing customers and promised capacity, Enexis expects a winter peak of 56 MW: 6 MW short, on about 200 hours a year. The queue holds 9 MW of new requests.\n\nIn the congestion study four businesses together offer 10 MW of flexible capacity that is certain at the peak moment. Of that, 6 MW is needed to cover the existing shortfall. That leaves 4 MW.\n\nThose 4 MW go to the queue, in the order set by the prioritisation rules. The other 5 MW keep waiting for the reinforcement or for more flexible capacity.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “The study brought in ten megawatts, six go on the gap we already had. Four we can release.”',
      recall: [
        {
          q: 'A station has room now, but a lot of capacity has been promised to customers who have yet to build. Why can there still be transport scarcity?',
          hint: 'Think of a restaurant with few guests tonight but every table booked. What does the owner tell someone without a booking?',
          options: ['Because the grid operator counts the present load, without growth', 'Because promised capacity and growth count in the expected peak', 'Because promised capacity shows up in the load at construction', 'Because the ACM lowers the station’s limit for the peak'],
          answer: 'Because promised capacity and growth count in the expected peak',
          why: 'Transport scarcity arises when the expected peak, including promised capacity and growth, is larger than what the grid can carry. Looking at today’s load alone misses that.',
        },
        {
          q: 'Which business always takes part in congestion management under the rules, also outside congested areas?',
          options: ['A business with a connection above 500 kW', 'A business with a connection from 1 MW, also in an area without congestion', 'A business with 60 MW or more contracted capacity', 'A business that is part of vital infrastructure'],
          answer: 'A business with 60 MW or more contracted capacity',
          why: 'From 60 MW participation is always mandatory; businesses in vital infrastructure are in fact exempt.',
        },
        {
          q: 'A grid operator studies whether customers on a full station can use less at busy hours, so that new ones fit in. The study shows that this is not possible. What happens to new customers then?',
          options: ['They get a fixed fee for the time they wait', 'They wait; the report says why and until when', 'Their request is refused and they are not told why', 'They move to TenneT with their request'],
          answer: 'They wait; the report says why and until when',
          why: 'If shifting use does not yield enough, only a heavier grid helps, and that takes years. The grid operator must back that up in the report, so customers know where they stand.',
        },
        {
          q: 'In a congestion study customers name their own price for the capacity they can shift. When do they get a fixed fee set by law instead?',
          options: ['When they need to shift for just a few hours a year', 'When they have a connection under 1 MW', 'When their offer arrives after the deadline in the announcement', 'When the prices offered are unreasonably high'],
          answer: 'When the prices offered are unreasonably high',
          why: 'With unreasonably high prices the market no longer works: there are too few offers to choose from. Then a regulated fee applies, a fixed price instead of their own bid.',
        },
        {
          q: 'Which forms of flexible capacity can a customer shift or reduce on call? Select all that apply.',
          kind: 'all',
          options: ['A transformer that the grid operator makes heavier', 'A cold store that cools an hour later', 'A battery that charges or discharges on call', 'A factory with a gas boiler as backup'],
          answers: ['A cold store that cools an hour later', 'A battery that charges or discharges on call', 'A factory with a gas boiler as backup'],
          why: 'Flexible capacity is capacity a customer can shift or reduce on call, such as a cold store, a battery or a factory with a backup boiler. A heavier transformer is reinforcement, not flexibility.',
        },
        {
          q: 'Why does a good congestion study look at what is certain at the peak moment, and not at the total capacity offered?',
          options: ['Because the total capacity offered may not legally be made public', 'Because an offer on paper can fall away on a cold day', 'Because the regulated payment applies to the certain part', 'Because the peak moment decides how much the customer gets per megawatt'],
          answer: 'Because an offer on paper can fall away on a cold day',
          why: 'Offered flexibility is not the same as delivered flexibility. That is why what is certain at the peak moment counts, and you check how much was really delivered last winter.',
        },
      ],
      practice: [
        {
          q: 'A substation gets more applications than it can handle. The grid operator studies whether congestion management can help. Put the steps in order.',
          kind: 'order',
          items: [
            'The study is announced and customers are asked for flexible capacity',
            'Customers with a connection above 500 kW offer voluntarily',
            'If the offer is too small, mandatory participation follows',
            'With the voluntary and mandatory capacity together, the report says whether there is room, and until when',
          ],
          why: 'First the operator announces the study and customers offer voluntarily. Only if the offer is too small does mandatory participation follow, and the report says what comes out.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. A municipality asks angrily why a new business park is on the queue: “Didn’t you buy flexibility?”',
        ask: 'What do you find out before you answer?',
        model: 'I’d take the congestion study: how much flexible capacity was offered, how much is certain at the peak moment, and how much went on the shortfall that already existed? What was left was handed out through the queue in the order of the prioritisation rules. Then I can show the municipality why this park still waits, and when the reinforcement will be ready.',
        rubric: [
          'Uses the congestion study as the source',
          'Separates offered, certain and already used flexible capacity',
          'Refers to the prioritisation rules and the reinforcement date',
        ],
      },
      sayIt: 'Explain to an alderman in 60 seconds what a congestion study is and why it doesn’t always free up room.',
      terms: [
        { term: 'Transport scarcity', def: 'The expected peak, including promised capacity and growth, is larger than what the grid can carry.' },
        { term: 'Congestion study', def: 'The operator’s study of whether congestion management can solve a shortfall, before there is a queue.' },
        { term: 'Flexible capacity', def: 'Capacity a customer can shift or reduce on request.' },
        { term: 'Mandatory participation', def: 'The duty for large customers in a congested area to offer flexible capacity.' },
        { term: 'Regulated fee', def: 'A fixed price set by the rules for flexible capacity when the prices offered are unreasonably high.' },
      ],
    },
    {
      id: 'eng.gridops.cmdesk',
      gist: 'The congestion desk forecasts per station, deploys flexibility and afterwards checks delivery against the baseline.',
      title: 'Running the congestion desk',
      pre: [
        {
          q: 'A customer was asked to take 2 MW less. How does the operator know afterwards whether it did?',
          options: ['It compares the measurement with an expected profile without call-off', 'The customer supplies its own report with its own measurement data', 'It checks whether the customer confirmed the call-off in time', 'It compares the measurement with the forecast for the whole substation'],
          answer: 'It compares the measurement with an expected profile without call-off',
          why: 'That reference profile is called the baseline; delivered is baseline minus measurement.',
        },
      ],
      parts: [
        {
          id: 'forecast',
          title: 'The forecast',
          teach: [
            'The forecast is the start of everything: the expected load per station per quarter hour for tomorrow, from measured quarter-hour values, the weather, the day of the week and what customers have reported.\n\nToo low, and the station is overloaded; too high, and you pay for flexibility you did not need. A good desk measures every day how far off the forecast was, per station, and learns from it.',
          ],
          why: [
            'The expected load follows from what was measured earlier at that station, adjusted for weather, weekday and what customers have declared. A miss passes straight through: too low lets the station overload, too high buys flex that nobody needed.',
          ],
          simpler: [
            'A supermarket orders for the weekend based on what sold in the weeks before and what the weather will be. If the shop orders too little, the shelves are empty. Too much, and it rots. The congestion desk wants a forecast that holds in the same way.',
          ],
          ask: ['r4'],
        },
        {
          id: 'deploy',
          title: 'Deployment: request and call-off',
          teach: [
            'Then the action. Via GOPACS the team puts out a request for a period, an area and a direction. For customers with a capacity contract (CBC or CSC) a call-off follows: the request to stay below the agreed level for a given period, sent before an agreed time.\n\nIntraday the desk can adjust if the forecast shifts. During the peak the control room watches the real load.',
          ],
          why: [
            'The demand on GOPACS fixes period, area and direction, and a call-off applies for an agreed period; that way every party knows what has to happen when. The forecast shifts during the day, so adjusting keeps the plan on course.',
          ],
          simpler: [
            'A thermostat gets a wanted temperature and keeps checking whether the house matches. If it gets colder than expected, the boiler fires up more. The desk sets out a plan in advance and adjusts when the forecast shifts, while the operations centre watches the real load.',
          ],
          ask: ['r5'],
        },
        {
          id: 'baseline',
          title: 'Baseline and delivery rate',
          teach: [
            'Afterwards the check. The baseline is what the customer would have taken or fed in without the call-off. Delivered is baseline minus measurement; the delivery rate is delivered divided by ordered.\n\nA baseline is an estimate, and that is where the argument lies. A customer who takes extra on the days before a call-off gets a higher baseline and seems to deliver more than it did. Operators therefore use fixed rules and look at patterns.',
          ],
          why: [
            'You cannot measure how much was not taken, only what was measured. So delivered is the difference from what you expected without a call-off, and that expected figure is an estimate that somebody can influence.',
          ],
          simpler: [
            'Anyone who wants to know how many kilos a diet has delivered compares the weight with what it would have been without the diet. That weight cannot be weighed, only estimated. If someone eats extra before the start, the loss looks bigger than it is. A baseline works that way in a call-off.',
          ],
          ask: ['r1', 'r0'],
        },
        {
          id: 'incdec',
          title: 'The inc-dec risk',
          teach: [
            'Inc-dec is the risk that a party arranges its plan so that it gets paid to solve a bottleneck it caused itself: first declare a lot of feed-in in a full area, then get money to take it back. Experts and regulators watch for it; you prevent it with rules for bids and by watching for odd patterns.\n\nAnother risk is finding out on the day itself that your flexibility is not there.',
          ],
          why: [
            'The payment depends on solving a bottleneck. If a party can first enlarge that bottleneck with its own plan, it pays to create the problem: whoever causes it gets paid for it as well.',
          ],
          simpler: [
            'A shop sets the price high and then gives a big discount. Customers think they got a bargain, but the price was never that high. Inc-dec works that way: a party creates the problem itself and gets paid for the solution.',
          ],
          ask: ['r2'],
        },
        {
          id: 'link',
          title: 'Field work and KPIs',
          teach: [
            'Congestion management and field work touch each other. A planned interruption for a reinforcement can make a station temporarily weaker, and then more flexibility is needed just then. A good desk therefore sits in the weekly meeting with the planning.\n\nKPIs that matter: how far off the forecast was, the delivery rate, the cost per avoided overload, and how often the station still went over the limit. Ask: “How often did the station go over the limit last month, despite action?”',
          ],
          why: [
            'If a cable or station is temporarily taken out of service for work, the grid can carry less than normal. In those hours more flexibility is needed, so the desk has to know when the work falls.',
          ],
          simpler: [
            'In a theme park a ride is closed for maintenance, and then all visitors walk to the other rides, which get busier. A good park manager knows that in advance and puts extra staff at the others. The desk talks to the planners in the same way about work that makes the grid temporarily weaker.',
          ],
          example: {
            kind: 'faded',
            text: 'Yesterday the Stedin desk called off a customer with a capacity steering contract: 4 MW less from 17:00 to 19:00. The customer’s baseline for those hours was 10 MW. Measured: 7 MW on average.\n\nMeanwhile the station’s forecast turned out 1.5 MW too low, and the transformer briefly reached 102% of its limit.',
            ask: 'What would you do next?',
            reveal: 'Delivered: 3 MW of the 4 ordered, a delivery rate of 75%. With the forecast 1.5 MW too low, the desk was 2.5 MW short in total in the peak: hence the 102%.\n\nTwo tracks. With the customer: why 1 MW less, and is the baseline right? If this happens more often, apply a safety margin to its delivery. For the forecast: which new customers or what weather were missing from it? Record both, and check in a month whether the delivery rate and the forecast error improve.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “He was going to cut four megawatts, it was three. And our forecast was one and a half too low as well.”',
      recall: [
        {
          q: 'A customer had to reduce part of the consumption under the call-off and delivered only half of it. What does the delivery rate tell the desk?',
          options: ['How much the customer earned per megawatt from the call-off', 'How much of the ordered flexibility was really delivered', 'The most flexibility the customer can offer in the area', 'How accurate the forecast for the station was'],
          answer: 'How much of the ordered flexibility was really delivered',
          why: 'The delivery rate is delivered divided by ordered. A customer who delivers only half needs a safety margin on the delivery.',
        },
        {
          q: 'The operator and a customer argue about how much flexibility was really delivered after a call-off. Why does that argument usually centre on the baseline?',
          options: ['Because the baseline is set once a year, centrally', 'Because it is an estimate a customer can influence', 'Because the customer’s meter and the substation’s meter give different values', 'Because it changes per quarter hour and is hard to follow'],
          answer: 'Because it is an estimate a customer can influence',
          why: 'What a customer would have done without the call-off cannot be measured; you estimate it, and whoever takes more on the days before seems to deliver more.',
        },
        {
          q: 'The grid in an area is full. A company first reports that it will feed in a lot there, and then gets money to feed in less after all. What is going on here?',
          options: ['Inc-dec: being paid for a bottleneck you caused yourself', 'An ordinary redispatch bid: the party provides flexibility', 'A baseline error: the party’s baseline was set too low', 'An intraday adjustment of the forecast by the desk'],
          answer: 'Inc-dec: being paid for a bottleneck you caused yourself',
          why: 'First declare a lot in a full area, then get money to take it back; rules and oversight must prevent that.',
        },
        {
          q: 'Why does the congestion desk belong in the weekly meeting with the field-work planning?',
          options: ['The desk directs the field crews daily', 'Field work decides which customers get a capacity contract', 'The planning team makes the daily load forecast for the desk', 'Planned work can make a station weaker for a while'],
          answer: 'Planned work can make a station weaker for a while',
          why: 'Work on the grid sometimes takes capacity away, and then more flexibility is needed on those days.',
        },
        {
          q: 'The congestion desk’s forecast for tomorrow turns out afterwards to have been too low. What is the consequence?',
          options: ['The desk pays for flexibility that was not needed', 'The customers’ baselines become higher', 'The station gets overloaded: too little was bought', 'The customers’ delivery rate drops as a result'],
          answer: 'The station gets overloaded: too little was bought',
          why: 'A forecast that is too low lets the station get overloaded because too little flexibility was bought. A forecast that is too high costs money for flexibility that was not needed.',
        },
        {
          q: 'The forecast shows a shortfall at a station for tomorrow. Which means does the desk have to step in? Select all that apply.',
          kind: 'all',
          options: ['Put a request on GOPACS for a period, an area and a direction', 'A call-off under a capacity contract (CBC or CSC)', 'Temporarily closing the queue for new customers', 'Adjusting intraday when the forecast shifts'],
          answers: ['Put a request on GOPACS for a period, an area and a direction', 'A call-off under a capacity contract (CBC or CSC)', 'Adjusting intraday when the forecast shifts'],
          why: 'Through GOPACS the desk puts out a request, under a capacity contract a call-off follows, and intraday it can adjust. Closing the queue does not solve tomorrow’s shortfall.',
        },
      ],
      practice: [
        {
          q: 'A grid operator pays a customer to draw less for a while and checks it afterwards. Which explanation goes with which concept?',
          kind: 'match',
          pairs: [
            ['Baseline', 'What the customer would have consumed or fed in without a call-off'],
            ['Delivery rate', 'Delivered flexibility divided by ordered flexibility'],
            ['Call-off', 'The request to stay below the agreed limit for a period'],
            ['Inc-dec', 'Being paid for a bottleneck you caused yourself'],
          ],
          why: 'You can only see whether a customer delivered by comparing with what they would otherwise have used. That is also where the danger lies: whoever first uses more on purpose and then cuts back for payment earns from their own bottleneck.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. The cost of congestion management has doubled this year. The controller wants to “turn off the tap”.',
        ask: 'What do you ask?',
        model: 'Where does the doubling come from: more action, higher prices, or a forecast that runs high so we buy too much? What is the delivery rate, and are we paying for delivery we didn’t get? And what does it bring: how many customers have been connected thanks to this action? Turning off the tap may mean those customers go back on the queue.',
        rubric: [
          'Splits the cost rise into volume, price and forecast error',
          'Asks about the delivery rate',
          'Weighs the cost against what the action makes possible',
        ],
      },
      sayIt: 'Explain to a controller in 60 seconds what a baseline is and why you need it to settle congestion management.',
      terms: [
        { term: 'Forecast', def: 'The expected load per station per quarter hour for the coming day.' },
        { term: 'Call-off', def: 'The operator’s request to a customer with a contract to stay below the agreed level for a period.' },
        { term: 'Baseline', def: 'What a customer would have taken or fed in without the call-off; the yardstick for measuring delivery.' },
        { term: 'Delivery rate', def: 'Delivered flexibility divided by ordered flexibility.' },
        { term: 'Inc-dec', def: 'The risk that a party gets paid to solve a bottleneck it caused itself.' },
      ],
    },
    {
      id: 'eng.gridops.cmvalue',
      gist: 'Congestion management is a bridge until the reinforcement is done; flexibility works best for short peaks and less for long winter peaks.',
      title: 'Flexibility or waiting: the trade-off',
      pre: [
        {
          q: 'An operator has handed out all the spare room at a station as flexible, curtailable capacity. On a cold evening a cable in the ring fails. What is the problem?',
          options: ['The flexibility contracts lapse by themselves when a cable fails', 'The cable cannot be repaired while flexibility contracts are running', 'There is no reserve left to take over the load through another route', 'The operator may no longer run the ring open'],
          answer: 'There is no reserve left to take over the load through another route',
          why: 'In an outage another route needs room to take over. If that room was handed out as flex, nothing is left when a cable fails.',
        },
      ],
      parts: [
        {
          id: 'bridge',
          title: 'A bridge until the reinforcement',
          teach: [
            'Congestion management is a bridge, not an end point. The bridging period is the time until the reinforcement is ready; meanwhile flexibility means customers need not wait.\n\nThe gain is released capacity: the capacity the operator can give to customers on the queue thanks to congestion management. A factory that can electrify three years earlier, a housing estate connected sooner. That is what you weigh against the cost.',
          ],
          why: [
            'Flexibility frees room that can already go to waiting customers while the reinforcement is still on its way. Until that is ready it provides a bridge; after that it is no longer needed.',
          ],
          simpler: [
            'If a bridge is being built, the council puts a ferry in service. The ferry carries the traffic in the meantime, costs money per crossing and disappears when the bridge is ready. Congestion management bridges the time until the reinforcement in the same way: customers can already move on, and it costs something.',
          ],
          ask: ['r0'],
        },
        {
          id: 'reliable',
          title: 'How reliable the bridge is',
          teach: [
            'How reliable is the bridge? Flexibility works best for short peaks: a few hours on a sunny summer afternoon. Long winter peaks, hours every evening and days in a row, are harder: a battery is empty after two hours, and a cold store cannot cool later all week.\n\nThat is why operators are careful with what they hand out. New customers often get non-firm capacity: capacity the operator may curtail, for example when the reserve is needed.',
          ],
          why: [
            'A battery holds a fixed amount of energy and a process can only wait for a while. A short peak fits, a long one does not. So the operator may curtail non-firm capacity, which keeps firm capacity certain.',
          ],
          simpler: [
            'A torch with a small battery is fine for a quick trip down to the cellar. If the torch has to burn all night, the battery runs flat. Flexibility works the same way: a short peak is bridged easily, a long winter evening drains the energy, and processes cannot be shifted for hours either.',
          ],
          ask: ['r1'],
        },
        {
          id: 'contract',
          title: 'Smarter contracts: the CSC',
          teach: [
            'In December 2025 the ACM added the capacity steering contract (CSC) to the code: the operator may ask a customer not only to use less, but also to use more in the direction opposite to the congestion, such as a battery that charges when a lot of solar is fed in. It builds on the CBC; conditions change, so check the current code.\n\nIn June 2026 the ACM made binding agreements with seven operators, TenneT included, to use the grid better.',
          ],
          why: [
            'With the capacity steering contract the customer can move in both directions: use less, or use more. In a feed-in bottleneck a battery can take the surplus solar power, which relieves the bottleneck just as well.',
          ],
          simpler: [
            'The manager of a reservoir can hold water back or let it run, depending on what the river needs. Both help. A customer with a CSC can likewise take less or take more, depending on what the grid is struggling with.',
          ],
          ask: ['r2'],
        },
        {
          id: 'reserve',
          title: 'Not too much on flex',
          teach: [
            'A limit experts name: if you hand out too much capacity on flexibility, you stack risk. If a cable fails on a cold evening and the reserve has already been sold (N-1: the grid keeps working if a component fails), you have no buffer left.\n\nSo the trade-off is about three things at once: the cost per released MW, the certainty of the flexibility at the peak moment, and how much reserve the grid keeps.',
          ],
          why: [
            'For an outage there must always be capacity left with which another route can take over. If that reserve has been spent as flex, nothing is left when a cable fails on a busy evening.',
          ],
          simpler: [
            'Your car has a spare wheel for when a tyre goes flat. If you lend it out because you never use it, you are stuck by the road when it happens. A reserve in the grid is for an outage in the same way. If you have already given it to customers, nothing is left when a cable fails.',
          ],
          ask: ['r4'],
        },
        {
          id: 'kpi',
          title: 'Which KPIs count',
          teach: [
            'KPIs for a congestion programme: MW released to the queue, cost per released MW per year, delivery rate, and how often the station went over the limit. Euros spent without MW released is the wrong goal.\n\nA failure you see: congestion management as an excuse to delay a reinforcement, until the flexibility falls short on a winter evening. Ask: “When is the reinforcement ready, and what do we do if the flex stops coping before then?”',
          ],
          why: [
            'Euros spent show what it costs, not what it delivers. Only the MW that can go to the queue, divided by the cost, show whether the programme pays off. The delivery rate shows whether those MW are really there.',
          ],
          simpler: [
            'A gym membership costs a fixed amount, but whether it is worth it depends on how often you go. The amount alone says nothing. Divide the amount by the number of visits and you see what a visit costs you. You test a congestion programme that way: euros per freed megawatt.',
          ],
          example: {
            kind: 'faded',
            text: 'In a Liander area congestion management costs € 1.2 million a year. It releases 12 MW, which go to the queue: a business park and a new housing estate. The reinforcement is ready in four years.\n\nThe flexibility comes mainly from batteries and a cold store. The peak in this area is a winter evening from 17:00 to 21:00.',
            ask: 'What would you do next?',
            reveal: 'The cost per released MW is € 100,000 per year, € 4.8 million over four years. Weigh that against what the park and the estate bring if they can start four years earlier; for many businesses that is worth more.\n\nBut look at certainty: a four-hour peak is long for batteries. How much of the 12 MW is certain on a cold evening? Hand out the uncertain part as non-firm, keep the N-1 reserve out of the sale, and make sure the reinforcement does not slip because “the flex solves it anyway”.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “That flex is gold in summer. But those batteries won’t last a four-hour winter evening; that part we hand out non-firm.”',
      recall: [
        {
          q: 'A director wants to postpone a reinforcement because congestion management works so well. What is the risk in the longer run?',
          options: ['The released capacity disappears, because flexibility is no longer allowed after a year', 'At some point the flexibility no longer covers the peaks, and customers wait after all', 'The grid operator may no longer put new customers in the queue', 'The cost per released MW falls, so the contract lapses'],
          answer: 'At some point the flexibility no longer covers the peaks, and customers wait after all',
          why: 'Congestion management is a bridge, not a destination. If it becomes an excuse to postpone the reinforcement, the flexibility no longer covers the peak on a heavy winter evening and customers wait after all.',
        },
        {
          q: 'An operator wants to help an area through a cold January with flexibility, with hours of high load every evening. Why is that less certain than for a short summer peak?',
          options: ['Batteries run empty and processes cannot shift for hours', 'Solar panels deliver nothing in winter, so the batteries stay empty', 'Flexibility is too costly to bid on GOPACS in winter', 'Fewer customers are connected in winter'],
          answer: 'Batteries run empty and processes cannot shift for hours',
          why: 'A battery delivers a few hours; a peak that lasts for hours every evening asks more than most flex can give.',
        },
        {
          q: 'An operator wants a battery to charge more on a sunny afternoon to relieve a feed-in bottleneck. What makes that possible under the capacity steering contract?',
          hint: 'First work out what would relieve a grid with too much fed into it. Then check each option against that.',
          options: ['The contract also applies to households with solar panels', 'The operator operates the battery remotely without a call-off', 'The contract can also ask for more use, against the congestion', 'The contract replaces the queue for transport capacity'],
          answer: 'The contract can also ask for more use, against the congestion',
          why: 'Where the CBC only limits, the CSC can also ask a customer to charge or take power when that helps the bottleneck.',
        },
        {
          q: 'Which KPI says most about the value of a congestion programme?',
          options: ['The total euros spent on flexibility during this year', 'The number of call-offs sent to customers this year', 'The number of CSPs active in and around the area', 'MW released to the queue, with the cost per MW'],
          answer: 'MW released to the queue, with the cost per MW',
          why: 'The goal is connecting customers sooner; spending without MW released brings nothing.',
        },
        {
          q: 'A grid operator wants to help a full substation by having customers shift in busy hours. Which things does it weigh at the same time? Select all that apply.',
          kind: 'all',
          options: ['The cost per released MW', 'The name of the CSP that supplies the flexibility', 'The certainty of the flexibility at the peak moment', 'How much reserve the grid keeps'],
          answers: ['The cost per released MW', 'The certainty of the flexibility at the peak moment', 'How much reserve the grid keeps'],
          why: 'The trade-off covers three things at once: the cost per released MW, the certainty at the peak moment and the reserve the grid keeps, for example for an N-1 outage.',
        },
      ],
      practice: [
        {
          q: 'A substation is full and the reinforcement is still a few years away. Which explanation goes with which concept?',
          kind: 'match',
          pairs: [
            ['Bridging period', 'The time until the reinforcement is ready'],
            ['Released capacity', 'Capacity that can go to the queue thanks to congestion management'],
            ['Non-firm', 'Capacity the grid operator may curtail'],
            ['CSC (capacity steering contract)', 'Contract that can also ask for more use, against the congestion'],
          ],
          why: 'Until the reinforcement is there, a grid operator can still help customers. If others use less at busy hours, power is freed for the queue. With non-firm a customer connects sooner, in return for sometimes less. A CSC can also ask for more use.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. A director proposes delaying a substation reinforcement by two years: “Congestion management works fine, why build now?”',
        ask: 'What do you ask?',
        model: 'How certain is the flexibility at the hardest moment, a cold winter evening lasting hours? How much of the released capacity was handed out firm, and how much reserve does the grid keep in a fault? And what do two more years of congestion management cost, against the customers who keep waiting if the flex stops coping?',
        rubric: [
          'Asks about the certainty of flexibility in long peaks',
          'Asks about firm and non-firm capacity handed out and the reserve',
          'Weighs the cost of delay against the risk for customers',
        ],
      },
      sayIt: 'Explain to a director in 60 seconds why congestion management is a bridge and not a substitute for reinforcement.',
      terms: [
        { term: 'Bridging period', def: 'The time until a reinforcement is ready, during which congestion management helps customers.' },
        { term: 'Released capacity', def: 'The capacity the operator can give to customers on the queue thanks to congestion management.' },
        { term: 'Non-firm', def: 'Capacity the operator may curtail, for example when the reserve is needed.' },
        { term: 'Capacity steering contract', def: 'CSC: a contract in which a customer lowers or raises its use on call or in fixed blocks for a fee; builds on the CBC.' },
      ],
    },
  ],
};
