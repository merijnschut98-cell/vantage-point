// eng.safety (EN): Safety on the floor and in the substation, in four topics of four levels: risk and controls (RI&E, LMRA, barriers, management of change), isolation and electrical work (lockout, NEN 3140 roles, permits, arc flash), machine safety (guards, ISO 12100, safety functions, the Machinery Regulation) and safety culture (incidents, investigation, indicators, Safety-II).
export default {
  lessons: [
    {
      id: 'eng.safety.risk',
      gist: 'Tackle risk at the source: elimination, substitution and engineering controls come before procedures and PPE, and a risk score ranks but does not prove safety.',
      title: 'Hazard, risk and the hierarchy of controls',
      pre: [
        {
          q: 'What is the difference between a hazard and a risk?',
          hint: 'Think of a hot oven that nobody can reach. What is still there, and what is almost absent?',
          options: ['Nothing: both words mean whatever can hurt you', 'A risk is a hazard that has already caused an accident', 'A hazard is a broken rule; a risk is the fine that follows', 'A hazard can cause harm; risk adds how likely and how bad'],
          answer: 'A hazard can cause harm; risk adds how likely and how bad',
          why: 'The same hazard, such as 400 volts, carries little risk behind a closed cover and a lot during maintenance, with the cover off.',
        },
        {
          q: 'Operators get headaches from a solvent (a liquid that dissolves grease and gives off vapour) used to clean a machine. Which measure is strongest?',
          options: ['Switching to a cleaner that gives off no harmful vapours', 'Respirators (breathing masks) for the operators who clean', 'A sign at the tank warning about the vapours', 'Shorter cleaning shifts, so the exposure to vapours stays brief'],
          answer: 'Switching to a cleaner that gives off no harmful vapours',
          why: 'Substitution, replacing the hazard with something less harmful, removes it at the source. Signs, schedules and masks only work as long as people use them right.',
        },
      ],
      parts: [
        {
          id: 'hazard',
          title: 'Hazard, risk and the RI&E',
          teach: [
            'A hazard is anything that can cause harm: a rotating shaft, 400 volts, a forklift, a solvent (a liquid that dissolves grease and gives off vapour), a ladder. Risk combines how likely harm is with how bad it would be.\n\nThe same hazard can carry little or a lot of risk. 400 volts behind a closed cover that nobody opens carries little; the same 400 volts during maintenance, with the cover off, carries a lot.',
            'Every Dutch employer with staff must have a risk inventory and evaluation, the RI&E, under article 5 of the Arbowet, the Dutch Working Conditions Act. It rates the risks and comes with a plan of action: which measure, who, by when.\n\nMost employers must have it checked by a certified expert (article 14). Firms with at most 25 employees that use a recognised sector RI&E, a ready-made version for their industry, are exempt. As a consultant, ask for it: it shows what the site sees as its main risks.',
          ],
          why: [
            'Harm only happens when a hazard and a person actually meet. So risk depends on how close and how often that happens, not just on how big the hazard is.',
            'A risk nobody wrote down gets no owner and no date. A plan of action with who, what and when turns a list of worries into a list of commitments.',
          ],
          simpler: [
            'Think of a deep ditch beside a field. The ditch is the hazard. With a sturdy fence around it and nobody nearby, the risk is small. Take the fence away and let children play there, and the same hazard becomes a big risk.',
            'Think of a list for renovating a house. It says what can go wrong, such as a leaking roof, and for each item who deals with it and by when. Without those names and dates the list is just paper that nobody acts on.',
          ],
          ask: ['r2'],
        },
        {
          id: 'strategy',
          title: 'The hierarchy of controls',
          teach: [
            'The hierarchy of controls ranks measures, strongest first. Eliminate: remove the hazard. Substitute: use something less hazardous. Engineering control: a physical measure, such as a guard (a cover over moving parts), an interlock (a switch that stops the machine when the guard opens) or extraction (suction that removes fumes). Administrative: procedures, training, signs. Last, PPE: personal protective equipment such as gloves, glasses and masks.\n\nArticle 3 of the Arbowet sets the same order: the source first, then collective measures, then individual ones.',
          ],
          why: ['A measure at the source keeps working when people are tired or rushed. The more a measure depends on behaviour, the more often it fails, which is why procedures and PPE sit at the bottom.'],
          simpler: ['Think of a dripping tap in the bathroom. Turning off the water supply or replacing the tap is strongest. A drip tray helps too. A note on the floor or putting on boots only softens it. The further from the leak, the weaker the fix.'],
          model: { id: 'eng.safety.risk.strategy', after: 0 },
          ask: ['r0', 'c0'],
        },
        {
          id: 'ranking',
          title: 'Ranking risks',
          teach: [
            'Many Dutch sites score risks with the Fine and Kinney method: risk score = probability × exposure (how often people are near the hazard) × effect (how bad the harm would be), each from a fixed table. In many tables, scores above about 400 fall in the top band, “consider stopping the work”; many sites set their own bands.\n\nExperts argue about these scores. They look exact, but two people often score the same task far apart. Use them to rank risks, never as proof that something is safe.',
          ],
          why: ['A score combines probability, exposure and effect into one number, so risks can be set side by side. People chose the table values, so the result is an opinion expressed in numbers.'],
          simpler: ['Think of an emergency room. A nurse quickly judges how serious and how urgent each patient is and puts everyone in order. That order says who is at the front, not who is healthy. A risk score does the same with risks.'],
          ask: ['r3', 'c1'],
        },
        {
          id: 'floor',
          title: 'What you see on the floor',
          teach: [
            'What you see on the floor: guards held open with cable ties, interlocks bypassed with a wire or a spare key to save time, and a sign or a training session where a guard should be. Sites lean on the bottom of the hierarchy because it is cheap and fast to put in place.\n\nA sharp question: “For the top five risks in the RI&E, which measures sit at the top of the hierarchy, and which rely only on people being careful?”',
          ],
          why: ['Measures at the bottom are cheap and quick, but they only work while people remember them every single time. A guard left open protects nobody.'],
          simpler: ['Think of a loose step in a staircase. A note saying watch out is quick to put up, but the step stays loose and everybody must remember it every day. Fixing the step truly removes the problem.'],
          ask: ['r1'],
        },
        {
          id: 'example',
          title: 'Cleaning a mixing tank',
          example: {
            kind: 'worked',
            text: 'A parts manufacturer. Operators clean a mixing tank by hand every day with a solvent, from outside the tank, and complain of headaches.\n\nThe team walks down the hierarchy. Eliminate: could the tank need cleaning less often? Partly: a scraper on the mixer halves the residue, the layer left on the tank wall.\n\nSubstitute: a water-based cleaner works for most residue. Engineering: local extraction, a suction hood at the tank opening. Administrative: a short instruction for the remaining solvent jobs.\n\nPPE: a respirator only for those remaining jobs. Result: the hazard is mostly gone at the source, and the mask is the last line of defence, not the first.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Don’t start with gloves and a sign. Can we get rid of it, or put a guard on it?”',
      recall: [
        {
          q: 'The hierarchy of controls says in which order you choose measures against a hazard. What is that order, from strongest to weakest?',
          hint: 'Strong means it works even when someone is not paying attention. Put the measures in that order.',
          options: [
            'PPE, administrative controls, engineering controls, substitution, elimination',
            'Elimination, substitution, engineering controls, administrative controls, PPE',
            'Engineering controls, elimination, substitution, administrative controls, PPE',
            'Substitution, elimination, engineering controls, administrative controls, PPE',
          ],
          answer: 'Elimination, substitution, engineering controls, administrative controls, PPE',
          why: 'Measures at the source work without anyone having to do the right thing. PPE depends on every person, every time.',
        },
        {
          q: 'Which of these is an engineering control?',
          hint: 'Look for the measure that keeps working when nobody reads a rule or puts anything on.',
          options: ['A training on safe working at the machine', 'A warning sign on the guard of the machine', 'A guard with an interlock that stops the machine', 'Safety glasses worn by everyone near the machine'],
          answer: 'A guard with an interlock that stops the machine',
          why: 'It acts on the machine itself, whatever the operator does. Training and signs are administrative; glasses are PPE.',
        },
        {
          lintOk: 'An inspection or inspectorate report is what a colleague may take the RI&E to be: all options are safety documents or checks.', q: 'What is the RI&E?',
          hint: 'Think of the employer: what must they know about the work, and what do they do with what they find?',
          options: ['The VCA certificate that contractors need at customer sites', 'The required risk assessment, with a plan of action', 'The yearly inspection of machines by an accredited body', 'The report the inspectorate writes after an accident'],
          answer: 'The required risk assessment, with a plan of action',
          why: 'Under article 5 of the Arbowet, every employer with staff must have one, with a plan of who does what by when.',
        },
        {
          q: 'A conveyor is as dangerous as before, but after a layout change people pass it once a shift instead of working beside it for hours. The chance of a mishap during one visit and the injury it would cause stay the same. Which part of the Fine and Kinney score has the change lowered?',
          options: [
            'The probability, since that factor counts how often people are near the conveyor',
            'The exposure, since people now spend far less time at the conveyor',
            'The effect, since a person passing once would be hurt less badly',
            'No part of it, since the conveyor itself has not been changed',
          ],
          answer: 'The exposure, since people now spend far less time at the conveyor',
          hint: 'Look at what stays the same in the story and at what changed.',
          why: 'Exposure is how often people are near the hazard. The story fixes the chance per visit and the injury, so only the number of visits changed. The hazard is still there: the score drops, the risk does not vanish, and the score still only ranks.',
        },
        {
          q: 'In a woodworking shop a lot of sawdust hangs in the sawing area. The director wants to act quickly and considers dust masks for everyone. Which improvement is stronger than those masks?',
          options: ['A sign at the entrance saying dust is harmful', 'A dust awareness training for the sawyers', 'Extraction at the saw that pulls the dust away directly', 'Masks of a better brand with a double filter'],
          answer: 'Extraction at the saw that pulls the dust away directly',
          why: 'Extraction deals with the dust at the source, so it works even if somebody forgets the mask. Sign, training and mask all lean on people.',
        },
      ],
      practice: [
        {
          q: 'You are choosing measures against hazards at work. Which place in the hierarchy of controls, the ranking of measures, does each measure belong to?',
          kind: 'match',
          pairs: [
            ['Scrap the ladder: the job is done from the ground', 'Eliminate'],
            ['Use a less toxic paint', 'Substitute'],
            ['A sound-damping hood over the machine', 'Engineering control'],
            ['Hearing protection for people working close by', 'PPE'],
          ],
          why: 'Removing or weakening the hazard itself ranks highest. A hood works on the source of the noise, hearing protection only on the wearer.',
        },
        {
          q: 'Many companies rank risks with the Fine and Kinney score: likelihood × exposure × consequence. Which statements about it are true? Select all that apply.',
          kind: 'all',
          options: ['A low score proves the task is safe', 'It puts risks in order, so you can tackle the biggest first', 'The bands are the same everywhere', 'Two people can score the same task far apart', 'It replaces the required risk assessment (RI&E)'],
          answers: ['It puts risks in order, so you can tackle the biggest first', 'Two people can score the same task far apart'],
          why: 'The score is a tool for ranking. It proves nothing about safety, the bands differ per site, and it belongs with the RI&E, not instead of it.',
        },
      ],
      situation: {
        scene: 'You’re on a productivity project at a parts manufacturer. A supervisor proposes to take the guard off a press during changeovers, the switch from one product to the next: “It costs five minutes each time, and our operators are careful.”',
        ask: 'How do you respond?',
        model: 'I’d say no to removing the guard: it’s an engineering control, and “being careful” is the weakest kind of measure. The five minutes are real, though, so let’s look at why the guard is slow. Maybe a quick-release guard with an interlock would help, or preparing more of the changeover while the press is still running. I’d bring in the safety advisor and maintenance to look at it with us.',
        rubric: ['Refuses to trade the guard for time', 'Explains why care by people is weaker than a guard', 'Looks for the time saving elsewhere, with the right experts'],
      },
      sayIt: 'Explain the hierarchy of controls to a new colleague in 60 seconds, with one example from a factory.',
      terms: [
        {
          term: 'Hazard',
          def: 'Anything that can cause harm, such as moving parts, electricity, a vehicle or a chemical.',
        },
        {
          term: 'Risk',
          def: 'How likely harm is, combined with how bad it would be.',
        },
        {
          term: 'RI&E',
          def: 'Risk inventory and evaluation: the risk assessment every Dutch employer must have, with a plan of action (Arbowet article 5).',
        },
        {
          term: 'Hierarchy of controls',
          def: 'Elimination, substitution, engineering, administrative, PPE: strongest measure first.',
        },
        {
          term: 'Engineering control',
          def: 'A physical measure on the machine or workplace, such as a guard, an interlock or extraction, that works whatever people do.',
        },
        {
          term: 'PPE',
          def: 'Personal protective equipment, such as gloves, glasses, hearing protection and masks: the last line of defence.',
        },
      ],
    },
    {
      id: 'eng.safety.lmra',
      gist: 'Just before starting, check on site what has changed since the planning; if an answer is no or unclear, you do not start.',
      title: 'The LMRA and stopping work',
      pre: [
        {
          q: 'What is an LMRA?',
          hint: 'The L and the M stand for last minute. Where are you at that moment, and who is there?',
          options: ['A short check by the crew at the job, just before starting', 'A safety round by the team leader at the end of the shift', 'A form the safety manager fills in on Mondays', 'The risk assessment made for a new building'],
          answer: 'A short check by the crew at the job, just before starting',
          why: 'LMRA stands for last-minute risk analysis: the last check that catches what changed since the job was planned.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'What an LMRA is',
          teach: [
            'The LMRA, the last-minute risk analysis, is a short check at the workplace, just before starting, by the people who will do the work. It comes from VCA, the Dutch safety checklist and certificate for any contractor: a firm hired to work on someone else’s site.\n\nPlans and permits are made in an office. The LMRA catches what has changed since: a leaking valve, someone working above you, a different machine than on the work order, the sheet that says which job to do where.',
          ],
          why: ['A plan is made at the office, based on how the place looked before. Only the people standing there just before the start can see what has changed since.'],
          simpler: ['Think of someone about to drive the car off the driveway. Before pulling away they walk round the car: is there a toy, is there a child? It costs hardly any time and it catches what this morning’s plan could not know.'],
          ask: ['r0'],
        },
        {
          id: 'questions',
          title: 'The fixed questions',
          teach: [
            'Typical questions: Do I know what to do and how? What can go wrong here and now? Are the measures from the work order and permit in place?\n\nDo I have the right tools and PPE? Are others around me affected? If an answer is no or unclear, you don’t start.\n\nA good LMRA usually takes one to three minutes and is spoken out loud. Many sites use a pocket card with the questions as a reminder.',
          ],
          why: ['Fixed questions force you past the same points even when you are in a hurry. A no or an unclear answer means a measure is missing or you do not know something, and that is where accidents start.'],
          simpler: ['Think of a pilot with a checklist before take-off. Every line is read out loud, even on a route flown many times. If a line is on red, the plane does not move onto the runway.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'stop',
          title: 'The right to stop',
          teach: [
            'Stop when it is unsafe. Under article 29 of the Arbowet, employees may stop work when, in their reasonable judgement, there is serious danger so immediate that there is no time to wait for the inspectorate.\n\nIf their judgement was reasonable, they keep their pay. They must tell their supervisor right away, and the stop is reported to the Netherlands Labour Authority. Many sites widen this into a stop-work right for everyone, including visitors and contractors. Stopping is not failing; carrying on when unsure is.',
          ],
          why: ['The people doing the work see the danger fastest and can act at once. The right to stop with pay takes away the fear of carrying on while it does not feel safe.'],
          simpler: ['Think of a lifeguard on a beach. On seeing a dangerous current, the red flag goes up, and nobody has to give permission. Even if it turns out to be a false alarm, the lifeguard is not punished for it.'],
          ask: ['r2'],
        },
        {
          id: 'ritual',
          title: 'When the LMRA becomes a ritual',
          teach: [
            'The trap is the LMRA turning into a ticked form. A card signed in two seconds checks nothing.\n\nGood teams name the risks out loud together, and a supervisor sometimes asks: “What did you find?” A stop that is thanked, not punished, is what keeps people stopping.\n\nWhat you hear when it works: “Hang on, that valve wasn’t open this morning.”',
            'Experts argue about the card. Some sites keep it as proof for audits; others drop it, because a signed card can replace the conversation it was meant to trigger. Either way, the test is whether jobs are ever stopped after an LMRA.\n\nWatch time pressure too: crews who are measured or paid per job skip the LMRA first.\n\nA sharp question: “When did someone last stop a job after the LMRA, and what happened to them?”',
          ],
          why: [
            'A check only works if it gets people thinking. A card signed in seconds replaces the conversation, and then a signature sits where the check should be.',
            'People measured per job lose time with every stop and learn that the check costs them. So the LMRA disappears first where the pressure is highest.',
          ],
          simpler: [
            'Think of an alarm clock you snooze out of habit. It goes off every morning, but it never really wakes you up. A card signed in seconds does the same: it happens, but nothing actually gets checked.',
            'Think of a tiler who is paid per square metre. Every minute spent checking whether the floor is level costs earnings, so the tiler soon skips it. The same happens to a check on a job where time is money.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'example',
          title: 'A wet roof',
          example: {
            kind: 'worked',
            text: 'Two maintenance technicians are to replace a motor on a roof fan. The work order says: up the fixed ladder. At the ladder they do their LMRA.\n\nIt has rained, so the roof is wet and slippery. And they hear a contractor welding on the same roof, which was not on their work order. They don’t start.\n\nThey call the contractor’s supervisor and the person who issued the welding permit, agree who works where and when, and check that the roof edge near the fan has a guardrail. They start an hour later, with the welder at the other end of the roof.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Before we start: what’s different here from what’s on the work order?”',
      recall: [
        {
          q: 'An LMRA is a short safety check for a job. Who does it?',
          hint: 'Ask yourself who sees what it really looks like at that moment, and who could get hurt.',
          options: ['The safety manager, at the weekly planning of the jobs', 'The crew doing the job, at the spot, just before', 'The planner, while writing the work order', 'The client, at the handover after the job is finished'],
          answer: 'The crew doing the job, at the spot, just before',
          why: 'Only the crew sees the actual situation at that moment.',
        },
        {
          q: 'Just before a job the crew goes through the questions of the LMRA, a short safety check. The answer to one question is unclear. What do you do?',
          options: ['Start and keep an eye on it', 'Don’t start until it is clear', 'Write it on the card and start', 'Ask a colleague to start first'],
          answer: 'Don’t start until it is clear',
          why: 'An unclear answer is a reason to stop and sort it out, not to take the risk.',
        },
        {
          q: 'What does article 29 of the Arbowet, the Dutch Working Conditions Act, give employees?',
          options: ['Refusing work that falls outside their job description', 'Stopping work in serious, immediate danger, with pay', 'Extra breaks for work under high pressure', 'Pay for the time they spend in safety meetings'],
          answer: 'Stopping work in serious, immediate danger, with pay',
          why: 'It applies when, in their reasonable judgement, the danger is serious and immediate; they must tell their supervisor right away.',
        },
        {
          q: 'A crew does an LMRA, a short safety check at the workplace, before every job. Which sign shows that the check has become a ritual?',
          hint: 'A check is there to make people think. Which sign shows that nobody did?',
          options: ['The crew talks through the risks together, out loud', 'Cards signed in seconds with no talk about risks', 'A supervisor asks the crew what they found', 'Work is sometimes stopped after the LMRA'],
          answer: 'Cards signed in seconds with no talk about risks',
          why: 'A signature without thinking checks nothing. The other three are signs that it works.',
        },
        {
          q: 'A crew is about to replace a pump. During the LMRA somebody sees that the work order names a different pump from the one that stands there. The customer is already waiting. What does the crew do?',
          options: ['Start on the pump that is there and fix the work order later', 'Start and inform the supervisor afterwards', 'Change the work order themselves and carry on at once', 'Do not start and find out with the planner which pump is meant'],
          answer: 'Do not start and find out with the planner which pump is meant',
          why: 'A mismatch between work order and workplace is exactly what the LMRA must catch. An unclear answer means stop and find out, even when the customer is waiting.',
        },
      ],
      practice: [
        {
          q: 'Before you start a job you do an LMRA, a short check at the workplace. Which questions belong in it? Select all that apply.',
          kind: 'all',
          options: ['What does this job cost, and who pays for a new work order?', 'What can go wrong here and now?', 'Have the measures from the work order and the permit been taken?', 'Who made the planning?', 'Do I have the right tools and protective equipment?'],
          answers: ['What can go wrong here and now?', 'Have the measures from the work order and the permit been taken?', 'Do I have the right tools and protective equipment?'],
          why: 'The LMRA is about the situation on the spot: what can go wrong, are the measures taken, and do you have the right tools. Cost and planning do not belong in it.',
        },
        {
          q: 'You look at how stopping work goes in a crew, including at the LMRA (the short safety check before a job). What follows from each situation?',
          kind: 'match',
          pairs: [
            ['An answer to an LMRA question is unclear', 'Do not start until it is clear'],
            ['Serious and immediate danger threatens', 'Stop the work and inform the supervisor'],
            ['A stop is thanked rather than punished', 'People keep stopping'],
            ['Crews are paid per job', 'The LMRA is skipped first'],
          ],
          why: 'If something is unclear, you find out first. Serious danger gives the right to stop work, thanking keeps stopping alive, and time pressure puts the LMRA under strain.',
        },
      ],
      situation: {
        scene: 'At a grid operator, the company that runs the local power network, you are timing how long crews spend per job. You notice one crew skipping the LMRA at the substation door.\n\nThe crew leader winks: “Saves five minutes. You’re measuring us, right?”',
        ask: 'What do you do?',
        model: 'I’d tell him straight away that I don’t want my measuring to make anyone skip the LMRA: it counts as part of the job, and I’ll record it that way. I’d ask him to do it now, before they go in. Afterwards I’d tell my sponsor, the manager who hired me, and adjust how I present the study, so no crew feels that safety steps make them look slow.',
        rubric: ['Asks the crew to do the LMRA before they continue', 'Makes clear the LMRA counts as part of the job', 'Changes the measurement so it doesn’t push people to skip safety steps'],
      },
      sayIt: 'Explain to a new consultant in 60 seconds what an LMRA is and why anyone may stop unsafe work.',
      terms: [
        {
          term: 'LMRA',
          def: 'Last-minute risk analysis: a short spoken check at the workplace by the people doing the job, just before they start.',
        },
        {
          term: 'VCA',
          def: 'The Dutch safety, health and environment checklist and certificate scheme for contractors.',
        },
        {
          term: 'Contractor',
          def: 'A firm, or its worker, hired to do a job on someone else’s site.',
        },
        {
          term: 'Work order',
          def: 'The document that says which job to do, where, and with which measures.',
        },
        {
          term: 'Stop-work right',
          def: 'The right to stop work in serious, immediate danger (Arbowet article 29); many sites extend it to everyone.',
        },
      ],
    },
    {
      id: 'eng.safety.bowtie',
      gist: 'A good barrier is, among other things, independent, testable and owned; a bowtie records, per cause and consequence, which barriers stand in the way.',
      title: 'Barriers, the bow-tie and the Swiss cheese model',
      pre: [
        {
          q: 'A plant lists “operator training” as one of three barriers against a press closing on a hand. What is the main problem?',
          hint: 'Suppose the operator knows everything and still slips. What stops the press then?',
          options: ['It supports a barrier but stops nothing itself', 'Training is too expensive to count as a real barrier', 'Three barriers are far too many for a single risk', 'Barriers have to be physical hardware on the machine'],
          answer: 'It supports a barrier but stops nothing itself',
          why: 'Training helps people run a barrier, such as responding to an alarm. On its own it stops no press. Procedures with a tested response can be barriers, so “hardware only” is wrong too.',
        },
      ],
      parts: [
        {
          id: 'bowtie',
          title: 'Barriers and the bowtie',
          teach: [
            'A barrier is anything that stops a hazard from turning into harm, or limits the harm once it happens: a guard, an interlock, a relief valve, an alarm with a trained response. So far the question was which measure is strongest; now it is whether each barrier really works, and how often it fails.\n\nJames Reason’s Swiss cheese model (1990) pictures barriers as slices of cheese with holes in them. An accident happens when the holes in several slices line up.',
            'A bow-tie draws one risk on one page. In the middle sits the top event: the moment control is lost, such as “ram falls while someone is under it”. On the left are the threats that can cause it, each with its preventive barriers. On the right are the consequences, each with its recovery barriers that limit the harm.\n\nThe method spread through the oil and gas industry in the 1990s; many process plants now use it for their major risks.',
          ],
          why: [
            'A single barrier always has holes: wear, slips, outages. Only when there are several, and their holes do not line up, can a hazard no longer get through.',
            'One sheet with causes on the left and consequences on the right shows where you can prevent an event and where you can only limit the harm. The top event in the middle is the pivot.',
          ],
          simpler: [
            'Think of a stack of curtains in front of a window. Each curtain has a little hole, but light only gets through if the holes sit right behind each other. The more curtains and the further the holes are apart, the darker the room stays.',
            'Think of a canal lock. On the left the boats come sailing in and on the right they sail away. The lock gate in the middle is the moment everything turns on: before the gate you prevent problems, behind it you limit the damage.',
          ],
          ask: ['r0'],
        },
        {
          id: 'barrier',
          title: 'What makes a real barrier',
          teach: [
            'Not every line on a bow-tie is a real barrier. A good barrier is specific to one threat or one consequence, independent of the other barriers, testable, and has an owner. “Training” and “awareness” support barriers; they are rarely barriers on their own.\n\nAn escalation factor is a condition that makes a barrier fail: a bypassed interlock, a sensor out of calibration, a night shift with one person. It gets its own barriers, such as a register of bypasses with an end date.',
          ],
          why: ['A barrier that depends on another one or belongs to nobody fails unnoticed. Being independent, testable and having an owner is what makes a barrier dependable.'],
          simpler: ['Think of a spare key under the flowerpot. If nobody has agreed to keep it up and try it out, you only find out at the locked door that it does not fit. A real barrier has such a person and can be tested.'],
          ask: ['r3', 'c0', 'c1'],
        },
        {
          id: 'numbers',
          title: 'Rough numbers and shared weakness',
          teach: [
            'Rough numbers help to compare. If a threat occurs about twice a year and two independent barriers each fail on about one demand in ten, the top event follows about 2 × 0.1 × 0.1 = 0.02 times a year: once in about 50 years. Process plants formalise this as LOPA, layer of protection analysis.\n\nThe catch is the word independent. Two barriers that share one sensor, one power supply or one tired operator fail together, and the result is far worse than the multiplication suggests.',
          ],
          why: ['Multiplying small failure chances gives a much smaller chance, but only if the barriers do not fail together. One shared part makes the sum too optimistic.'],
          simpler: ['Think of a raincoat and an umbrella. Sometimes you forget the coat, sometimes the umbrella, but you rarely leave them at home together, so you rarely get wet. If they hang on the same hook behind the door, they stay hanging there together on the same day.'],
          ask: ['r1'],
        },
        {
          id: 'field',
          title: 'The bowtie in practice',
          teach: [
            'In good plants you see bow-ties for the top risks and a barrier overview: which barriers are degraded today, and what covers for them.\n\nTypical failures: a bow-tie made once for the audit and never used again, ten barriers per line of which two can be tested, bypasses that stay for months. Experts argue about the numbers: failure rates are often guesses, so use them to compare options, not to prove safety.\n\nA sharp question: “Which barriers on this bow-tie are degraded right now?”',
          ],
          why: ['A bowtie made only for the audit is not kept up and so not believed. Only when somebody regularly asks which barriers are not in order now does the sheet stay in touch with the floor.'],
          simpler: ['Think of a walking map that has not been updated for a long time. Paths have moved and a bridge is gone, but the map claims otherwise. A bowtie that is not kept up gives the same false comfort.'],
          ask: ['r2'],
        },
        {
          id: 'example',
          title: 'Forklift and walkway',
          example: {
            kind: 'faded',
            text: 'A forklift route at a parts manufacturer crosses a walkway that pickers cross about 200 times per shift. Top event: forklift and pedestrian in the same spot. Threats: a blind corner, a distracted driver, pedestrians taking a shortcut.\n\nPreventive barriers on the draft bow-tie: a mirror, a speed limit of 6 km/h, a training. Consequence: someone is hit. Recovery barriers: a blue warning light on the forklift, first aid. The safety advisor says: “Half of these are not barriers.”',
            ask: 'Which items are real barriers, which are support at best, and what is the strongest barrier you could add?',
            reveal: 'The speed limit only counts if it is enforced, for example by a speed limiter on the truck; then it also limits the harm, because lower speed means a softer hit. The mirror helps but depends on someone looking. The training supports barriers; it is not one. The warning light gives a warning before the hit, so it is a weak preventive measure, and first aid only acts after harm. The strongest addition is physical separation: a rail with a gated crossing, so truck and pedestrian can’t be in the same spot at the same time.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What safety engineers say: “Show me the barrier, who owns it and when it was last tested. Otherwise it’s a wish.”',
      recall: [
        {
          q: 'In a bow-tie, what sits in the middle, between the causes on the left and the consequences on the right?',
          hint: 'Left is how it can start, right is what can happen next. Which turning point lies between them?',
          options: ['The full list of people exposed to the risk', 'The worst consequence the risk could have', 'The barrier that the auditor rated strongest', 'The top event: the moment control is lost'],
          answer: 'The top event: the moment control is lost',
          why: 'Threats and preventive barriers sit on the left of it, consequences and recovery barriers on the right.',
        },
        {
          q: 'A cause of an accident occurs regularly, and each barrier, something that stops the accident, fails now and then. You add one more barrier that is truly independent of the rest. What happens to the number of times per year that things go wrong?',
          options: ['It goes wrong just as often, but the harm afterwards gets smaller', 'It goes wrong more often, since an extra barrier adds a part that can fail', 'It goes wrong far less often, since the failure chances are multiplied', 'Nothing changes, as long as the first barrier keeps working well'],
          answer: 'It goes wrong far less often, since the failure chances are multiplied',
          why: 'Only if the barriers are independent do you multiply their failure chances and get a much smaller chance. If they share a sensor, that sum does not hold.',
        },
        {
          q: 'Two “independent” barriers both rely on the same level sensor. What does that mean?',
          options: ['They are stronger, because the sensor is checked twice', 'The sensor counts as a third barrier on the bow-tie', 'One sensor failure can take out both barriers at once', 'Nothing, as long as the sensor is calibrated properly'],
          answer: 'One sensor failure can take out both barriers at once',
          why: 'Shared parts make barriers fail together, so the multiplication of failure chances no longer holds.',
        },
        {
          q: 'A bow-tie draws one risk with the measures (barriers) that should stop an accident or its consequences. Which situation on the floor is an escalation factor in it?',
          hint: 'An escalation factor weakens a barrier itself. In which situation does something that protects you no longer work?',
          options: ['An interlock that has been bypassed for months', 'A pressure relief valve that is tested annually', 'A guard with a tested interlock', 'An alarm with a trained and drilled operator response'],
          answer: 'An interlock that has been bypassed for months',
          why: 'An escalation factor is a condition that makes a barrier fail. The other three are barriers that work.',
        },
        {
          q: 'On the bowtie for overfilling a tank, one barrier reads: “operator watches the level”. Which addition makes it a real barrier?',
          hint: 'Test each addition: does it stop something itself, or does it only support the person watching?',
          options: ['A training on overfilling for the operators, repeated twice a year', 'A second operator who also reads the level and calls out when it gets high', 'A sign at the tank that shows the highest allowed level in large letters', 'A high-level switch that stops the pump, with an owner who tests it'],
          answer: 'A high-level switch that stops the pump, with an owner who tests it',
          why: 'A switch works regardless of the operator’s attention, can be tested and has an owner. Training, a sign and a second pair of eyes still lean on attention.',
        },
      ],
      practice: [
        {
          q: 'A bowtie draws one risk on one sheet. Where does each part sit, or what does it do?',
          kind: 'match',
          pairs: [
            ['Threat', 'On the left, with preventive barriers'],
            ['Top event', 'The middle: control is lost'],
            ['Consequence', 'On the right, with recovery barriers'],
            ['Escalation factor', 'A condition that makes a barrier fail'],
          ],
          why: 'Left of the top event you prevent, right of it you limit. An escalation factor does not sit on the line itself but undermines a barrier on it.',
        },
        {
          q: 'A bowtie draws one risk: threats, consequences and measures in between. When is such a measure a real barrier, and not just support? Select all that apply.',
          kind: 'all',
          options: ['It is in the procedure', 'It targets one threat or one consequence', 'The crew is trained on it', 'It stands apart from the other barriers', 'It can be tested', 'It has an owner'],
          answers: ['It targets one threat or one consequence', 'It stands apart from the other barriers', 'It can be tested', 'It has an owner'],
          why: 'A real barrier stops one threat or limits one consequence, stands apart from the others, can be tested and has an owner. A procedure or training at most supports.',
        },
      ],
      situation: {
        scene: 'At a food plant you are asked to speed up a filling line. The bow-tie for “ammonia leak from the cooling system” shows six barriers. The maintenance lead mentions that two are out of order: a gas detector waiting for a part, and a valve that has been “temporarily” open since spring.',
        ask: 'What do you raise, and with whom?',
        model: 'I’d raise it with the plant manager and the safety advisor today, not in my project report: two of six barriers are degraded, one of them for months. I’d ask what covers for them now, such as a portable detector or extra rounds, and when the part arrives. And I’d suggest a simple register of degraded barriers that the daily meeting reviews, so “temporary” gets an end date.',
        rubric: ['Escalates the degraded barriers promptly to the right people', 'Asks what covers for the missing barriers in the meantime', 'Proposes a routine that keeps degraded barriers visible'],
      },
      sayIt: 'Explain to a plant manager in 60 seconds what a bow-tie shows and why independent barriers matter.',
      terms: [
        {
          term: 'Barrier',
          def: 'Anything that stops a hazard from turning into harm, or limits the harm; it should be specific, independent and testable.',
        },
        {
          term: 'Bow-tie',
          def: 'A one-page picture of one risk: threats and preventive barriers on the left, the top event in the middle, consequences and recovery barriers on the right.',
        },
        {
          term: 'Top event',
          def: 'The moment control over a hazard is lost, in the middle of a bow-tie.',
        },
        {
          term: 'Swiss cheese model',
          def: 'Reason’s picture of barriers as slices with holes; an accident happens when the holes line up.',
        },
        {
          term: 'Escalation factor',
          def: 'A condition that makes a barrier fail, such as a bypass, a sensor out of calibration or a missing person.',
        },
      ],
    },
    {
      id: 'eng.safety.change',
      gist: 'Every improvement changes the risks, so assess a change before it goes live; temporary changes are the most dangerous.',
      title: 'Lean changes and safety: management of change',
      pre: [
        {
          lintOk: 'An external ISO audit is a real check that might spot the blocked exit, only long after the move.', q: 'A Lean team moves a kanban rack to shorten a walking route. It now partly blocks an emergency exit. Which routine should have caught this before the move?',
          options: ['The escape route check that facilities does twice a year', 'The next external ISO audit', 'A management of change screen', 'The daily 5S round of the team leader'],
          answer: 'A management of change screen',
          why: 'A drill, an audit or a 5S round may spot it afterwards. A change screen asks before the move whether layout, traffic or escape routes are affected.',
        },
      ],
      parts: [
        {
          id: 'why',
          title: 'Why every change counts',
          teach: [
            'Every improvement changes the risks. A new layout moves walkways, a faster changeover puts two people at a press at once, a smaller buffer means more forklift runs, and kanban racks can block an escape route. Lean projects create exactly the changes that an RI&E written two years ago did not foresee.\n\nArticle 5 of the Arbowet requires the RI&E to be brought up to date when changed work methods or working conditions give reason to. Management of change, MOC, makes that happen before the change, not after.',
          ],
          why: ['Every improvement shifts how people, vehicles and energy move through the plant. An RI&E from before the change describes a situation that no longer exists.'],
          simpler: ['Think of a cupboard that is pushed to another spot in the house. Now it stands in front of the utility room door and nobody thought you need to pass there every day. Looking beforehand at what the move touches prevents that.'],
          ask: ['r0'],
        },
        {
          id: 'routine',
          title: 'The change routine',
          teach: [
            'A typical routine: describe the change and why; screen it with a short checklist (does it touch energy, layout, traffic, chemicals, guards, staffing, software?); if yes, a risk review with operators, maintenance and the safety advisor; actions; approval; and a pre-startup review, a walk-through just before go-live to check the actions are done.\n\nISO 45001, the international standard for occupational health and safety management systems (2018), asks for a process to manage planned changes. A change to a machine’s control software counts as a change too.',
          ],
          why: ['A short check beforehand costs little, and only changes that touch something get a full review. The start-up review proves that agreed actions are really done, not just written down.'],
          simpler: ['Think of a new kitchen. Beforehand the fitter measures whether everything fits and you discuss the connections. Just before hand-over you walk past taps and cupboards together to see that everything was done as agreed.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'temporary',
          title: 'Temporary changes',
          teach: [
            'Temporary changes are the dangerous ones. A bypass hose, a borrowed pump or a manual workaround “for two weeks” skips the review because it is not meant to last, and then it does.\n\nThe classic case is Flixborough, England, 1974. A temporary pipe was fitted to bypass a reactor taken out for repair, without proper design or review. It failed, the escaping cyclohexane exploded, and 28 people died. Give every temporary change an end date and an owner.',
          ],
          why: ['A temporary fix feels like nothing, so nobody reviews it. As long as the fix works there is no reason to clear it away, and so temporary becomes permanent.'],
          simpler: ['Think of a piece of garden hose with a clamp as an emergency repair. It was meant for a weekend, but it no longer leaks, so it stays for years, until the clamp gives way.'],
          ask: ['r1'],
        },
        {
          id: 'people',
          title: 'People and pitfalls',
          teach: [
            'For a consultant this is practical. Put the change screen in your kaizen template, invite the safety advisor to the workshop that designs the new layout, and plan the pre-startup review into the go-live date.\n\nPeople changes count too. Fewer operators per line, a new shift pattern, or a supervisor role dropped in a leaner organisation can remove a barrier nobody wrote down, such as the experienced person who always checked the lockout.',
            'Typical failures: the MOC form filled in after the change, screening questions answered “no” out of habit, and small changes that add up. Experts argue about the threshold: screen everything and people drown in paperwork; screen too little and the risky change slips through. Many sites use a one-page screen for every change and a full review only when the screen scores.\n\nA sharp question: “Which of our improvements this year went through MOC, and what did the review change?”',
          ],
          why: [
            'A lot of safety sits in people who are never written down as a measure. Remove such a person or shift a task, and the protection disappears without any drawing changing.',
            'A form filled in after the change checks nothing, because the work is already done. A short check for everything and a full review only where needed keeps the burden bearable and attention sharp.',
          ],
          simpler: [
            'Think of the doorman of an office who always notices when somebody comes in without a pass. It is in no handbook. If the doorman goes in a reorganisation, nobody watches the door any more.',
            'Think of a building drawing that is only made after the bricklaying. Then the paper matches the wall, but the mistakes are already built in. A change review afterwards does the same.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'example',
          title: 'Moving two presses',
          example: {
            kind: 'faded',
            text: 'A kaizen team at a parts manufacturer moves two presses closer together to cut walking: 40 metres less per cycle. The change screen asks about energy, layout, traffic, chemicals, guards, staffing and software. The team marks layout and traffic “yes”.',
            ask: 'Which risks should the review look at, and what should the pre-startup review check before the presses run again?',
            reveal: 'Layout: is there still room to open the guards fully and to work on the presses under lockout, are the isolation points still reachable and labelled, is the escape route still clear and wide enough? Traffic: can the forklift that brings coils still turn without crossing the operator’s path? The pre-startup review walks the cell with an operator, maintenance and the safety advisor, tests the interlocks and emergency stops, checks the updated lockout sheets, and only then signs off go-live. The RI&E gets a note that the cell changed.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Before we move anything: has this been through MOC, and when is the pre-startup walk?”',
      recall: [
        {
          lintOk: 'Reporting to the Labour Authority is a real legal duty after serious accidents, easily carried over to changes.', q: 'Under article 5 of the Arbowet, a change in the way of working can oblige an employer to do something. What is it?',
          options: ['A new work instruction for the operators involved', 'A new ISO 45001 certificate', 'A report to the Labour Authority', 'An updated risk assessment (RI&E)'],
          answer: 'An updated risk assessment (RI&E)',
          why: 'The RI&E must keep up with the work. Management of change (MOC) is the routine that makes sure it does, before the change.',
        },
        {
          q: 'Why are temporary changes in a plant especially risky, compared with permanent ones?',
          hint: 'A quick fix feels small and short-lived. What does that feeling do to how carefully people treat it?',
          options: ['They often skip the review, then stay', 'They are usually larger than permanent ones', 'The law forbids temporary changes', 'They are checked more strictly than permanent changes'],
          answer: 'They often skip the review, then stay',
          why: 'Flixborough’s temporary bypass pipe is the classic example. An end date and an owner keep “temporary” honest.',
        },
        {
          q: 'A plant has a fixed routine for assessing changes. One part of it is the pre-startup review. What does that involve?',
          hint: 'Look at the name: just before start-up. What can you still see for yourself then, at the spot?',
          options: ['The approval of the budget before a project starts', 'The kick-off meeting where the kaizen team meets', 'A test run of the new layout with no one present', 'A walk-through checking the actions are done'],
          answer: 'A walk-through checking the actions are done',
          why: 'That walk-through proves just before start-up that the actions from the risk review are done, before people work in the changed situation.',
        },
        {
          q: 'Which change in a leaner organisation can remove a barrier that was never written down?',
          options: ['Dropping the second signature on the work permit', 'Taking the inspection round out of the maintenance plan', 'Dropping the supervisor who checked lockouts', 'Hanging the tools on shadow boards at the line'],
          answer: 'Dropping the supervisor who checked lockouts',
          why: 'People often act as barriers without it being on paper, so nobody misses it when the role goes. A signature or a round is on paper. Put both kinds of change through the change screen first.',
        },
        {
          q: 'A team leader wants to connect a rented pump for a trial with a temporary hose, “just two weeks”. What do you ask for?',
          options: ['Nothing special: after two weeks the hose is gone again anyway', 'A new label on the rented pump with the name of the rental firm', 'Whether the hose has a CE marking and a data sheet from the supplier', 'A short check beforehand, an end date and an owner for the hose'],
          answer: 'A short check beforehand, an end date and an owner for the hose',
          why: 'Temporary changes skip the review and often stay. A check beforehand, an end date and an owner keep “temporary” honest.',
        },
      ],
      practice: [
        {
          q: 'A plant wants to change something on a line and follows its change routine. In what order does that go?',
          kind: 'order',
          items: ['Describe what changes and why', 'Screen that description with a short checklist', 'Discuss the risks the checklist touches with operators, maintenance and safety officer', 'Approve the change, with the actions from that discussion', 'Check just before start-up that those actions are done'],
          why: 'Describing and screening come before the discussion, approval only once the actions are known, and the start-up review proves just before the start that they are done.',
        },
        {
          q: 'Which of these changes in a plant should go through a change screening beforehand?',
          kind: 'all',
          options: ['Replacing a lamp with the same lamp', 'Fewer operators per line', 'A new layout with shorter walking routes', 'A new name sign on the production line', 'A new shift pattern'],
          answers: ['Fewer operators per line', 'A new layout with shorter walking routes', 'A new shift pattern'],
          why: 'Layout, staffing and shift patterns can change risks and invisible barriers. Replacing a lamp with the same one changes nothing about the risk.',
        },
      ],
      situation: {
        scene: 'At a grid operator you lead a project to cut the travel time of repair crews by letting one technician, instead of two, do routine switching in distribution substations. The business case looks good: 18% more jobs per day.',
        ask: 'What do you do before this goes to the board?',
        model: 'I’d put it through MOC first, with the IV, the safety advisor and the crews. The second person on a switching job is often a barrier: they check the switching programme, can call for help and can act after an arc flash. The review may show which jobs one person can do safely and which not, and what has to change, such as remote switching or a check by phone. The 18% only counts for the jobs that pass.',
        rubric: ['Puts the staffing change through MOC with the right roles', 'Recognises the second person as a possible barrier', 'Limits the business case to what passes the review'],
      },
      sayIt: 'Explain to a kaizen team in 60 seconds why every improvement needs a short management of change screen.',
      terms: [
        {
          term: 'Management of change',
          def: 'MOC: the fixed way to request, assess, carry out and record a change.',
        },
        {
          term: 'Pre-startup review',
          def: 'A walk-through just before a change goes live, to check that the actions from the risk review are done.',
        },
        {
          term: 'Temporary change',
          def: 'A change meant to last a short time, such as a bypass or a workaround; it needs an end date, an owner and the same review.',
        },
        {
          term: 'ISO 45001',
          def: 'The international standard (2018) for occupational health and safety management systems; certification is voluntary.',
        },
      ],
    },
    {
      id: 'eng.safety.loto',
      gist: 'Stopping is not isolating: lock out every energy source with your own lock, release stored energy and verify it is all de-energised before you start.',
      title: 'Lockout-tagout: isolating energy',
      pre: [
        {
          q: 'A packaging machine has stopped and its emergency stop (the red mushroom button) is pressed. Can a technician now safely reach in to clear a jam?',
          options: ['Yes: the emergency stop cuts the power to the machine', 'Yes, as long as a colleague keeps watch at the button', 'No: a stop is not isolation; isolate, lock and verify', 'Yes, once the machine has had time to cool down'],
          answer: 'No: a stop is not isolation; isolate, lock and verify',
          why: 'An emergency stop can be reset by someone else or fail, and it does not release stored energy such as air pressure or a raised load.',
        },
      ],
      parts: [
        {
          id: 'stop',
          title: 'Stopping is not isolating',
          teach: [
            'Many serious maintenance injuries happen when a machine starts unexpectedly, or stored energy is released, while someone has their hands inside. Lockout-tagout, LOTO, prevents that: you cut off every energy source, fit your own padlock and hang a tag with your name.\n\nStopping a machine is not isolating it. A stop button, an emergency stop or the PLC (the computer that controls the machine) can be reset, bypassed or fail. The European standard on preventing unexpected start-up is EN ISO 14118.',
          ],
          why: ['A stop button is made to operate a machine, not to secure it: somebody else can reset it, it can be bridged, or it can fail. Only your own physical lock really keeps the energy out of reach.'],
          simpler: ['Think of a toilet door. An occupied sign can be flipped by anybody. If you want to be sure nobody walks in, you lock the door yourself and keep the key. Only a lock that you control gives that certainty.'],
          ask: ['r0'],
        },
        {
          id: 'sources',
          title: 'Every energy source',
          teach: [
            'Think of all energy, not just electricity: electrical, pneumatic (compressed air), hydraulic (oil under pressure), mechanical (springs, flywheels, loads that can fall), thermal (heat), chemical, and pressure in pipes. One machine often has three or four.\n\nEach source has an isolation point: the switch or valve where you cut it off and can fit a lock. A good site has a LOTO procedure for each machine, often one page with a photo of every isolation point.',
          ],
          why: ['A machine can be set moving through several channels at once: power, air, oil, a spring, a heavy weight. As long as a source is on or full, the machine can move.'],
          simpler: ['Think of a bath that is draining. You close the tap, but the water in the boiler and in the pipes stays there and can still come out of the shower. You must know every source, also what has been stored up.'],
          ask: ['r1', 'c1'],
        },
        {
          id: 'steps',
          title: 'The order of lockout',
          teach: [
            'The order: tell the people affected; stop the machine normally; isolate every source at its isolation point; lock it, each person with their own lock and tag. With many people, the isolation keys go into a group lockbox and every worker puts a personal lock on the box.\n\nThen release or block stored energy: bleed air and oil pressure, prop up raised parts. Then verify zero energy: try to start the machine, measure, read the gauges. Only then start work.',
          ],
          why: ['The order makes sure nothing can start while you work. Isolate and lock first, then remove the stored energy, and then prove with a measurement that everything is truly dead.'],
          simpler: ['Think of replacing a lamp in the living room. You tell the household, switch off the group in the meter cupboard and keep the cupboard key in your pocket. You try the switch, and then check the fitting with a voltage tester. Only when it shows dead do you touch it.'],
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'owner',
          title: 'Locks and pitfalls in practice',
          teach: [
            'Only the person who fitted a lock removes it. Before restarting: tools out, guards back, everyone clear.\n\nIf someone went home with their lock still on, it comes off only under a strict written procedure: try to reach them, check the machine is safe, and let a manager decide. Never just cut it off.\n\nFor work on electrical installations themselves, the five safety rules of NEN 3140 and NEN-EN 50110 also apply.',
            'Typical failures: a wrongly labelled switch, so the wrong machine is isolated; a second source nobody listed, such as an air tank; a frequency converter (the motor’s speed control) that holds a dangerous voltage for minutes after switch-off; a tag without a lock.\n\nExperts argue about quick jobs such as clearing jams. Some sites allow a designed safe method instead of full LOTO, but only if the risk assessment shows it protects as well. An emergency stop alone never qualifies. Ask: “Can I see the LOTO procedure for this machine?”',
          ],
          why: [
            'The lock is a personal safeguard: only you know that you are finished and standing safe. If somebody else may take it off, the machine can start while you are still inside.',
            'Mistakes in lockout usually sit in the preparation: a wrong switch, a forgotten source, residual voltage. So you check for yourself that the machine is dead, instead of trusting the label.',
          ],
          simpler: [
            'Think of a locker at the swimming pool with your own key. Since only you have that key, you are sure nobody can get in while you swim. If everybody could open the locker, the lock would be worth nothing.',
            'Think of a power strip with loose labels. If it says coffee maker and the heater is on it anyway, the label is wrong. So you try for yourself that the device is really off before you start working on it.',
          ],
          ask: ['r4'],
        },
        {
          id: 'example',
          title: 'A die change on a press',
          example: {
            kind: 'worked',
            text: 'A die change on a hydraulic press at a parts manufacturer: swapping the tool that shapes the parts. The technician tells the operators and stops the press with the ram, the heavy part that moves down, at the top of its stroke.\n\nHe switches off the main switch and closes the compressed-air valve, and hangs his own lock and tag on both. With the press off and locked for the die change, the technician puts a mechanical safety block under the raised ram so it cannot come down, and only then bleeds the hydraulic accumulator, a tank that stores oil under pressure, until the gauge reads 0 bar.\n\nHe presses the start button: nothing happens. He sets the controls back to off. Only then does he reach in. Afterwards: tools out, guards closed, everyone clear, and he removes his own locks.',
            split: 'With the press off and locked for the die change, the technician puts a mechanical safety block under',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “E-stop is not a lockout. Lock it, bleed it, try it, then go in.”',
      recall: [
        {
          q: 'Why is pressing the emergency stop not enough before reaching into a machine?',
          hint: 'A button tells the machine to stop. What happens to the energy, and who else can reach the button?',
          options: ['It is too slow to stop a machine running at full speed', 'It can be reset or fail, and stored energy stays', 'It does not apply to machines with a second control panel', 'It is enough, as long as the machine is a small one'],
          answer: 'It can be reset or fail, and stored energy stays',
          why: 'Isolation, a personal lock and releasing stored energy are what make the machine safe to work on.',
        },
        {
          q: 'Which of these is stored energy that must be released or blocked during LOTO?',
          hint: 'The power is off and locked. What could still move by itself?',
          options: ['The speed the operator has set on the panel', 'A press ram held up by hydraulic pressure', 'The production schedule loaded in the machine', 'The lighting above the machine in the hall'],
          answer: 'A press ram held up by hydraulic pressure',
          why: 'If the pressure drops or a valve moves, the ram falls. It needs a mechanical block and the pressure bled off.',
        },
        { q: 'You have isolated, locked and tagged the energy sources, and released the stored energy. What is the next step?',
          options: ['Start the work, because the sources are locked', 'Verify zero energy: try a start and read the gauges', 'Give the key of your lock to the team leader', 'Sign the logbook so the next shift knows'],
          answer: 'Verify zero energy: try a start and read the gauges',
          why: 'You prove it is dead instead of assuming it. A wrong switch or a second source shows up here, even with the locks on. You keep the key of your own lock yourself.',
        },
        {
          lintOk: '"The team leader is responsible, so he locks" is the real misconception that personal locks are meant to prevent.', q: 'Four people work on a line that is isolated with a group lockbox. Who puts a personal lock on the lockbox?',
          hint: 'Suppose one of the four is still inside when the others have finished. What has to protect that person?',
          options: ['The team leader, who is responsible for the crew', 'Only the person who isolated the line', 'Each of the four, with their own lock', 'Nobody: the locked lockbox is enough'],
          answer: 'Each of the four, with their own lock',
          why: 'Then the line can’t be restarted until the last person has taken their own lock off.',
        },
        {
          q: 'A technician went home at 2 pm with their lock still on the machine. The crew wants to run again. What is the right route?',
          options: ['Cut the lock off at once, since the supervisor is responsible for the machine and the crew', 'A colleague hangs their own lock over the first lock and then starts the work on the machine', 'The written procedure: try to reach the technician, check the machine, the supervisor decides', 'Switch the machine on again as soon as somebody has found the spare key to that lock'],
          answer: 'The written procedure: try to reach the technician, check the machine, the supervisor decides',
          why: 'Only the owner removes a lock. If they are gone, a strict procedure follows: reach them, check the machine is safe and let a supervisor decide.',
        },
        {
          q: 'A technician locks the main switch of an extruder with their own lock, but leaves the compressed air valve open: “that has nothing to do with the motor”. What is wrong here?',
          options: ['Compressed air is a separate energy source that must also be isolated and locked', 'A lock on the main switch is enough once the motor stands still', 'The air valve can be closed after the job', 'Compressed air is harmless as long as the motor is off'],
          answer: 'Compressed air is a separate energy source that must also be isolated and locked',
          why: 'An air cylinder can move while the motor is stopped. Every source has its own isolation point, and you lock them all.',
        },
      ],
      practice: [
        {
          q: 'Put the steps of lockout in the right order.',
          kind: 'order',
          items: ['Stop the machine normally', 'Isolate every source at its isolation point', 'Lock with your own lock and tag', 'Release or block the stored energy', 'Verify that everything is at zero energy'],
          why: 'Stop normally first, then isolate and lock, then remove the stored energy, and only then prove with a check that it is at zero energy.',
        },
        {
          q: 'Match each energy source to an example.',
          kind: 'match',
          pairs: [
            ['Pneumatic', 'Compressed air in an air receiver'],
            ['Hydraulic', 'Oil under pressure in a vessel'],
            ['Mechanical', 'A compressed spring or a raised load'],
            ['Electrical', 'A cable to the main switch'],
          ],
          why: 'Every source has its own form of stored or supplied energy, and so its own isolation point or block.',
        },
      ],
      situation: {
        scene: 'On a gemba walk (a walk on the shop floor to see the work where it happens) at a food plant, you see a technician press the emergency stop on a conveyor and reach in to pull out a stuck product. “It’s only a second,” he says. This jam happens several times per shift.',
        ask: 'What do you do, as a consultant?',
        model: 'I’d say something right away, calmly: “Please wait, can we stop for a moment?” I wouldn’t touch anything myself. Afterwards I’d raise it with his supervisor as an observation, not a complaint. The real question is why the jam happens so often and why lockout feels too slow, so we look for a fix at the source, like a guide rail or a designed, safe way to clear jams.',
        rubric: ['Speaks up straight away without touching anything', 'Raises it with the supervisor as an observation, not blame', 'Looks for why the jam and the shortcut happen'],
      },
      sayIt: 'Explain to a new consultant in 60 seconds why an emergency stop is not a lockout.',
      terms: [
        {
          term: 'LOTO',
          def: 'Lockout-tagout: isolating every energy source and locking it, with a named tag, so a machine can’t start.',
        },
        {
          term: 'Emergency stop',
          def: 'The red button on a yellow background that stops a machine and stays pressed in until it is deliberately reset.',
        },
        {
          term: 'Isolation point',
          def: 'The switch or valve where an energy source is cut off and locked.',
        },
        {
          term: 'Stored energy',
          def: 'Energy left after isolation, such as pressure, springs, charged electronics or a raised load.',
        },
        {
          term: 'Zero energy',
          def: 'The proven state before work starts: a start attempt does nothing, measurements and gauges read zero.',
        },
        {
          term: 'Group lockbox',
          def: 'A box holding the isolation keys, on which every worker puts a personal lock.',
        },
      ],
    },
    {
      id: 'eng.safety.nen3140',
      gist: 'You cannot see voltage: only someone with a written appointment works on an installation, and as a consultant you are a layperson who touches nothing.',
      title: 'Electrical work: roles and why you don’t touch',
      pre: [
        {
          q: 'During a site visit, an engineer invites you to open a cabinet in a low-voltage installation (up to 1,000 V AC) to look at the wiring. What do you do?',
          options: ['Open it yourself, since the engineer is standing right there', 'Open it, with insulated gloves on', 'Open it once the main switch has been turned off', 'Decline: an appointed person opens it; you watch'],
          answer: 'Decline: an appointed person opens it; you watch',
          why: 'Gloves or a switched-off main switch don’t make you skilled or appointed. Your job is to look and ask, not to touch.',
        },
      ],
      parts: [
        {
          id: 'norms',
          title: 'The standards and why',
          teach: [
            'You can’t see, hear or smell whether a conductor is live. NEN 3140 is the Dutch standard for safely operating and working on low-voltage installations: up to 1,000 V AC (alternating current, as from a wall socket) or 1,500 V DC. NEN 3840 covers high voltage, above that.\n\nBoth build on the European NEN-EN 50110. The legal duty comes from the Arbobesluit, the Working Conditions Decree; following these standards is the accepted way to meet it.',
          ],
          why: ['Electricity gives no warning: a live conductor looks the same as a dead one. That is why a standard sets out who may do what, instead of leaving it to everyone’s judgement.'],
          simpler: ['Think of a calm river with a strong current under the surface. From the bank you cannot see the pull, so a rule keeps people out of the water until somebody who knows the river has checked it. Electricity is like that: nothing shows, so rules decide who may go near.'],
          ask: ['r0'],
        },
        {
          id: 'roles',
          title: 'The four roles',
          teach: [
            'The roles. The IV (in EN 50110, the person in control of the installation) is responsible for its safe operation and gives permission before work starts. The WV (the person in control of the work) leads one specific job on site.\n\nA VP, a skilled person, has the training and experience to judge the electrical risks of the work. A VOP, an instructed person, has been taught enough for specific, defined tasks. Everyone else is a layperson (in EN 50110: an ordinary person).',
          ],
          why: ['A role ties responsibility to a place: who oversees the whole installation, who leads the job and who does the work. So when something is wrong, everybody knows who to go to.'],
          simpler: ['Think of a theatre production. The theatre decides whether a play may run, the director leads the evening on the spot, the lighting technician may work on the lighting rig and an extra stands only on the stage. Everybody has their own task and permission.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'appointment',
          title: 'The written appointment',
          teach: [
            'The written appointment counts. The employer appoints each person in writing, for a role and a scope. Skill alone doesn’t allow you to work on an installation; the written appointment does.\n\nIt states what the person may do, and on which installations. Before any work near an installation, ask: who is the IV here, and who is the WV for this job?',
          ],
          why: ['Skill is hard to judge from the outside. A written appointment records who may do what, so nobody starts on an installation on a feeling or on experience alone.'],
          simpler: ['Think of scuba diving. You may swim well, but without a certificate nobody fills your tank. The certificate says how deep you may go. An appointment does the same for installations: what you can do is separate from what you may do.'],
          ask: ['r2', 'r3'],
        },
        {
          id: 'layperson',
          title: 'You as a layperson',
          teach: [
            'As a consultant you are a layperson. You enter switch rooms and substations only with an appointed person, you stand where they tell you, and you touch nothing: no doors, no switches, no covers, no resetting a tripped breaker (the automatic switch that cuts the power on a fault).\n\nThat isn’t modesty; it is how electrocution and arc flash are avoided. An arc flash is an explosion of burning-hot air when current jumps through the air. Your value is in your questions, not your hands.',
            'In practice you see the names of the IV on the switch room door, locked doors, insulating mats on the floor, and crews in arc-rated clothing.\n\nTypical failures: an appointment that expired or never existed, a VOP doing fault-finding that needs a VP, and a breaker reset without asking why it tripped. Experts argue about how far a VOP may go and how often to retrain; many firms reassess appointments every few years.\n\nA sharp question: “Who is appointed for this, and for which installation?”',
          ],
          why: [
            'A layperson cannot judge the dangers, and voltage or an arc flash can also hit people who touch nothing. Your safety therefore lies in distance and an escort, not in care.',
            'Paper and practice drift apart: appointments lapse, tasks grow, and nobody notices until something goes wrong. That is why you ask, for every job, who is really appointed now.',
          ],
          simpler: [
            'Think of visiting a glassblowing workshop. You stand behind the line the glassblower points to, touch nothing and ask questions when the furnace is closed. You are there to learn, not to blow glass.',
            'Think of a gym pass that expired last year. The pass is still in your wallet and the gate may still open, but you really have no right to it any more. An expired appointment works the same way.',
          ],
          ask: ['r4', 'c1'],
        },
        {
          id: 'example',
          title: 'Shadowing a cable repair',
          example: {
            kind: 'worked',
            text: 'A consultant at a grid operator wants to time a cable repair at a substation, a small building where the medium-voltage grid is switched and transformed down. Before the day, she asks the planner who the WV for the job is and calls him: may she observe, and what does she need?\n\nOn the day, at the substation, the WV briefs the consultant: she stays outside the marked area, wears the helmet and arc-rated clothing he gives her, and touches nothing. The crew disconnects the cable, locks it, tests that it is dead and earths it (connects it to earth, so that if voltage comes back by mistake it flows to earth, not through a person) under a switching programme approved by the IV. She writes down times and asks her questions during the breaks, not while they are switching.',
            split: 'On the day, at the substation, the WV briefs the consultant:',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Who’s the WV on this job? Then I’ll ask him where you can stand.”',
      recall: [
        {
          q: 'Which standard covers the safe operation of high-voltage installations, above 1,000 V AC, in the Netherlands?',
          options: ['NEN 3140', 'NEN 3840', 'NEN 1010', 'VCA'],
          answer: 'NEN 3840',
          why: 'NEN 3140 covers low voltage up to 1,000 V AC; NEN 3840 covers high voltage above it. NEN 1010 is about designing and building low-voltage installations.',
        },
        {
          lintOk: 'The safety manager is who many would name as leading risky work; the roles here are IV and WV.', q: 'Who leads a specific electrical job on site?',
          options: ['The IV, the person in control of the installation', 'The WV, the person in control of the work', 'The VOP, the instructed person', 'The safety manager'],
          answer: 'The WV, the person in control of the work',
          why: 'The IV is responsible for the installation as a whole; the WV leads the work at the place where it happens.',
        },
        {
          lintOk: 'VCA is the safety certificate most contractors hold, so it is easily taken for an electrical appointment.', q: 'A technician is skilled, but has no written appointment from the employer for this installation. May he work on it as a VP, a skilled person?',
          hint: 'Being skilled and holding a role are two things. Who gives the role, and how is it recorded?',
          options: ['Yes: skill and experience are what really count', 'No: he needs the written appointment for it', 'Yes, if a colleague confirms in writing that he is skilled', 'Yes, if he holds a valid VCA safety certificate'],
          answer: 'No: he needs the written appointment for it',
          why: 'The written appointment is what makes him a VP for that work, not his skill alone.',
        },
        {
          q: 'In electrical work someone can be a VP (skilled person) or a VOP (instructed person). What is the difference?',
          hint: 'One is skilled, the other instructed. What do you expect of a tradesperson, and what of someone with only instructions?',
          options: ['A VOP has more experience than a VP and may do more', 'A VP can judge the risks; a VOP does defined tasks', 'They are two names for the same role in another standard', 'A VP works on high voltage, a VOP on low'],
          answer: 'A VP can judge the risks; a VOP does defined tasks',
          why: 'A VOP does a fixed task well; a VP can assess a situation that isn’t standard.',
        },
        {
          q: 'You are at a substation, a small building where power is switched, to record switching times. During the break the switch room is empty and the door is open. What do you do?',
          options: ['Take a quick look inside, nothing is being switched now', 'Walk in with your helmet on to take a few photos', 'Stay outside and ask the work responsible person', 'Close the door of the switch room, so that nobody can go in'],
          answer: 'Stay outside and ask the work responsible person',
          why: 'As a layperson you touch nothing and only go in with an appointed person. Even closing a door is touching: tell the work responsible person that it is open. Your value lies in your questions.',
        },
        {
          q: 'A crew wants to start on a distribution board. The work responsible person (WV), who leads the job, is there. Nobody has asked the installation responsible person (IV) whether the installation is released. What is true?',
          options: ['That is fine: the WV leads the work and that is enough', 'The IV gives permission before work starts, so that question is missing', 'The VOP in the crew can decide for themselves that the installation is free', 'A layperson in the crew can give the permission'],
          answer: 'The IV gives permission before work starts, so that question is missing',
          why: 'The IV is responsible for the installation and gives permission. The WV leads the job on the spot but does not decide whether the installation is released.',
        },
      ],
      practice: [
        {
          q: 'NEN 3140 says who may do what in electrical work, using four roles. What does each role do?',
          kind: 'match',
          pairs: [
            ['IV', 'Responsible for the safe operation of the installation'],
            ['WV', 'Leads a particular job on the spot'],
            ['VP', 'Judges the electrical risks of the work themselves'],
            ['VOP', 'Does defined tasks after instruction'],
          ],
          why: 'IV is the installation responsible, WV the work responsible, VP the skilled person and VOP the instructed person. The IV looks at the installation, the WV at one job, a VP judges for themselves, a VOP works within a defined task.',
        },
        {
          q: 'What may you, as a consultant and layperson, do in a switch room?',
          kind: 'all',
          options: ['Reset a tripped circuit breaker', 'Stand where the appointed person says', 'Walk along with an appointed person', 'Open a cabinet if the main switch is off', 'Ask questions during breaks'],
          answers: ['Stand where the appointed person says', 'Walk along with an appointed person', 'Ask questions during breaks'],
          why: 'A layperson touches nothing: no doors, switches, covers or breakers. Walking along, standing where told and asking questions is fine.',
        },
      ],
      situation: {
        scene: 'At a parts manufacturer, a line stops because a breaker in a distribution board, the cabinet that splits the power over the machines, has tripped. The production manager, in a hurry, says to you: “You’re standing next to it. Just flip it back, everybody does.”',
        ask: 'What do you do?',
        model: 'I wouldn’t touch it. I’d say: “I’m not appointed for that, and a breaker trips for a reason. Who’s the electrician on shift?” Then I’d help find that person fast. Afterwards I could suggest looking at why the breaker trips and who on each shift is appointed to deal with it, so production doesn’t wait so long next time.',
        rubric: ['Refuses to touch the board', 'Points out that a trip has a cause and needs an appointed person', 'Helps get the right person and suggests a structural fix'],
      },
      sayIt: 'Explain to a new consultant in 60 seconds who does what in electrical work under NEN 3140, and what a layperson may do.',
      terms: [
        {
          term: 'IV',
          def: 'The person in control of the installation: responsible for its safe operation and gives permission for work on it.',
        },
        {
          term: 'WV',
          def: 'The person in control of the work: leads one specific job on site.',
        },
        {
          term: 'VP',
          def: 'Skilled person: trained and experienced enough to judge the electrical risks of the work.',
        },
        {
          term: 'VOP',
          def: 'Instructed person: taught enough to do specific, defined electrical tasks safely.',
        },
        {
          term: 'Layperson',
          def: 'Anyone without an electrical appointment: may enter only with an appointed person and touches nothing.',
        },
        {
          term: 'Written appointment',
          def: 'The employer’s written designation of a person to a role, such as VP or WV, for specific work and installations.',
        },
      ],
    },
    {
      id: 'eng.safety.permit',
      gist: 'A work permit records the plan for high-risk, non-routine work; it goes wrong at handover and close-out, and it does not replace the LMRA.',
      title: 'Permit to work',
      pre: [
        {
          lintOk: 'A heavy mould change is risky but routine work: it tests that a permit is for non-routine work.', q: 'Which job most likely needs a written permit to work at a factory?',
          options: ['Welding next to a tank that held a flammable liquid', 'Changing a heavy mould by the standard method', 'Clearing a jam on the conveyor with lock and tag in place', 'Moving a pallet with the reach truck on the fixed route'],
          answer: 'Welding next to a tank that held a flammable liquid',
          why: 'Hot work near flammable residue is non-routine and can cause a fire or explosion, which is exactly what permits are for. A standard changeover and a jam carry risk too, but have a set procedure of their own.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'What a permit to work is',
          teach: [
            'A permit to work is a written system for non-routine, high-risk work. Hot work: welding, grinding, cutting, anything that makes sparks or flame. A confined space: an enclosed space with a narrow way in, such as a tank or a manhole, where the air can turn deadly. Also work at height, opening pipes or vessels that held process fluids, and digging near cables.\n\nIt makes sure the hazards are known, the area is ready, and everyone knows who is in control.',
            'What a permit holds: the exact job and location; the hazards; the isolations, with their lockout references; tests to do, such as a gas test before anyone enters a tank; the PPE; how long it is valid; and signatures.\n\nThe issuer, often from operations, controls the area and confirms it is ready. The holder, usually the crew leader, accepts the permit, briefs the crew and keeps the permit at the job.',
          ],
          why: [
            'Non-routine, high-risk work has no habit that catches mistakes. A permit forces somebody to write down all the hazards beforehand.',
            'A permit records two sides: who is in charge of the area and who does the work. Because both sign, the issuer checks the place and the holder knows the limits.',
          ],
          simpler: [
            'Think of a skating rink on natural ice. For everyday use everybody knows what is fine. For an event at a new spot you need a permit that says where the ice is strong enough and who supervises.',
            'Think of renting a party hall. The owner shows which room is ready and what is not allowed, and the renter signs for the use and goes through the agreements with the guests.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'handover',
          title: 'Handover and closing',
          teach: [
            'Handover and closing are where it goes wrong. At shift change the permit is handed over in person. When the job is done, the holder hands it back, the issuer checks the area, and only then are isolations removed.\n\nOn Piper Alpha, a North Sea oil platform, 167 people died in 1988. A pump was restarted while its safety valve was off for maintenance, the opening closed only by a loose blind flange, a flat cover plate; the permit for that work was not passed on at shift change.',
          ],
          why: ['Information gets lost the moment one person leaves and the next does not yet know everything. A permit that is not handed over in person leaves an open hazard that the new crew cannot see.'],
          simpler: ['Think of a relay race. The baton is placed in the next runner’s hand and not thrown on the ground. If it falls in between, nobody knows who is running the race. A permit should be handed over the same way.'],
          ask: ['r1', 'c1'],
        },
        {
          id: 'watch',
          title: 'Beside the LMRA, fire watch, coordination',
          teach: [
            'A permit doesn’t replace the LMRA: the permit sets the plan, the LMRA checks it on the spot.\n\nAfter hot work, a fire watch, a person who only watches for fire, stays during the job and for a set time after it, because sparks can smoulder unseen and flare up later. The site rule sets how long.\n\nJobs in the same area need coordination. Two permits that each make sense can together create a hazard, like welding next to a tank someone else is opening.',
          ],
          why: ['A permit is a plan on paper, the LMRA is the last check on the spot. Sparks can smoulder unseen, and two permits that are each fine can together create a hazard.'],
          simpler: ['Think of a campfire that has been put out. The flames are gone, but the glow can still sit under the ash. So somebody keeps watching and water goes over it. After hot work, somebody should keep watching for a while too.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'floor',
          title: 'Where it goes wrong in practice',
          teach: [
            'What you see: a permit board or screen in the control room, a short daily permit meeting, a copy of each permit at the job.\n\nTypical failures: signing without walking the area, copied text that doesn’t fit the job, and so many permits that nobody reads them. Experts argue about digital permits: faster and easier to track, but the walk-down can shrink to a click.\n\nA sharp question: “Who walked the area before signing, and which permits are open right now?”',
          ],
          why: ['A signature without a walk-round is a promise without proof. The system fails where signing becomes easier than looking, for example with copied text or a click.'],
          simpler: ['Think of buying a house when you have only seen photos. The deed is signed, but nobody looked at the roof. A permit signed without a walk-round gives the same false comfort.'],
          ask: ['r4'],
        },
        {
          id: 'example',
          title: 'Welding above a power pack',
          example: {
            kind: 'faded',
            text: 'Hot work at a parts manufacturer: welding a bracket to a steel platform above a hydraulic power unit, the pump and oil tank that drive the presses. The issuer from production and the welding crew leader walk the area together.\n\nThe permit lists: flammable material removed or covered within the distance in the site rule; the hydraulic unit covered with a fire blanket; an extinguisher at hand; a fire watch during the work; valid today from 08:00 to 16:00. Both sign. At 14:30 the welding is done and the crew leader wants to hand the permit back.',
            ask: 'What still has to happen before the issuer closes the permit and the isolations on the hydraulic unit come off?',
            reveal: 'The fire watch stays for the set time after the welding stops, because smouldering material can flare up later. The crew leader hands the permit back in person; the issuer walks the area and checks it, including under the platform and around the hydraulic unit. Only then does the issuer close the permit, and only after that are the isolations removed and the unit restarted. If the job ran past 16:00 or into the next shift, the permit would be extended or handed over in person, not just left open.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Is the permit signed, and who’s the issuer if something changes?”',
      recall: [
        {
          q: 'On a permit to work, who confirms that the area is ready for the job?',
          options: ['The holder, usually the crew leader', 'The issuer, often from operations', 'The plant’s safety manager, at the start of the shift', 'Anyone in the crew who signs it'],
          answer: 'The issuer, often from operations',
          why: 'The issuer controls the area and the isolations; the holder accepts the permit and briefs the crew.',
        },
        {
          q: 'At which moments do permit systems in a plant with several shifts most often fail?',
          options: ['When the permit is printed and copied', 'At shift change and at hand-back', 'When the PPE is handed out to the crew', 'During lunch breaks, when the area is empty'],
          answer: 'At shift change and at hand-back',
          why: 'Information gets lost between people. Piper Alpha is the classic example of a permit not passed on at shift change.',
        },
        {
          q: 'Why does a fire watch stay for a set time after hot work ends?',
          options: ['To clean up the area before the next job starts there', 'Because smouldering material can flare up later', 'To fill in and close the permit paperwork', 'Because the welder needs a rest after hot work ends'],
          answer: 'Because smouldering material can flare up later',
          why: 'Sparks can land in hidden places and start a fire some time later.',
        },
        {
          lintOk: 'Wall thickness is a real tank inspection measurement, done for the tank and not for the person entering.', q: 'Which test is typically required on the permit before someone enters a tank?',
          options: ['A wall thickness measurement', 'A gas measurement', 'A vibration measurement', 'A pressure test'],
          answer: 'A gas measurement',
          why: 'A confined space can hold too little oxygen, flammable gas or toxic gas, none of which you can reliably see or smell.',
        },
        {
          q: 'At 7.55 am an issuer signs the welding permit without walking the area: “it is the same job as yesterday”. What is the problem?',
          options: ['Yesterday’s permit may not fit today, and the issuer has not seen the area', 'The issuer must first have the permit countersigned by the safety officer', 'A permit is valid for a day at most, so yesterday’s permit has expired', 'The holder, not the issuer, should have written out the permit text'],
          answer: 'Yesterday’s permit may not fit today, and the issuer has not seen the area',
          why: 'What was safe yesterday can be different today because of other jobs or materials. The walk-round is what gives the signature its value.',
        },
        {
          q: 'Two jobs each have a valid permit: welding in the hall and opening a solvent line in the same hall. What is the risk?',
          options: ['Nothing, because both permits are fine on their own', 'The two permits must be merged on one form', 'The fire watch cannot cover both jobs at once', 'Together they can create a hazard that neither permit mentions'],
          answer: 'Together they can create a hazard that neither permit mentions',
          why: 'Jobs in the same area must be coordinated. Two permits that are each right can together create a new hazard.',
        },
      ],
      practice: [
        {
          q: 'On a work permit, for hot work or entering a tank for example, everyone has a task. What does each role or measure do?',
          kind: 'match',
          pairs: [
            ['Issuer', 'Is in charge of the area and confirms it is ready'],
            ['Holder', 'Accepts the permit and briefs the crew'],
            ['Fire watch', 'Only watches for fire, during and after hot work'],
            ['Gas test', 'Checks the air before anybody enters a tank'],
          ],
          why: 'The issuer is in charge of the place, the holder of the crew. The fire watch and the gas test catch hazards you cannot see.',
        },
        {
          q: 'A job with a work permit is coming to an end. In what order does the closing go?',
          kind: 'order',
          items: ['The work is finished', 'The holder brings the permit back in person', 'The issuer walks the area of that permit', 'The issuer closes the permit, now that the area is in order', 'The isolations (valves shut, power off) are removed, now that the permit is closed'],
          why: 'Only when the area is checked and the permit is closed do the isolations come off. That way nothing is live or under pressure while somebody is still busy.',
        },
      ],
      situation: {
        scene: 'You’re observing a maintenance crew at a parts manufacturer. At 14:50 the crew leader says: “The permit runs out at 15:00, but we’re nearly done. We’ll just finish.”',
        ask: 'What do you say?',
        model: 'It isn’t my call to allow or stop it, but I’d ask him: “Shall we call the issuer to extend it? It’s a two-minute call.” If he goes on anyway, I’d tell his supervisor. A permit that has run out means nobody has confirmed the area is still safe, for instance whether another job has started nearby.',
        rubric: ['Doesn’t accept working on an expired permit', 'Suggests the quick, proper route: the issuer extends it', 'Explains what an expired permit no longer guarantees'],
      },
      sayIt: 'Explain to a new consultant in 60 seconds what a permit to work is and where it most often goes wrong.',
      terms: [
        {
          term: 'Permit to work',
          def: 'Written approval for non-routine, high-risk work, with hazards, isolations, tests, validity and signatures.',
        },
        {
          term: 'Hot work',
          def: 'Welding, grinding or cutting: work that makes sparks or flame and can start a fire.',
        },
        {
          term: 'Confined space',
          def: 'An enclosed space with a narrow way in, such as a tank, where the air can lack oxygen or hold toxic or flammable gas.',
        },
        {
          term: 'Issuer',
          def: 'The person, often from operations, who controls the area, confirms it is ready and closes the permit.',
        },
        {
          term: 'Holder',
          def: 'The person, usually the crew leader, who accepts the permit, briefs the crew and hands it back when done.',
        },
        {
          term: 'Fire watch',
          def: 'A person who watches for fire during hot work and for a set time after it.',
        },
      ],
    },
    {
      id: 'eng.safety.arcflash',
      gist: 'In IEEE 1584, arc flash energy is roughly proportional to arc duration, so faster protection helps; de-energised work comes before arc-rated clothing (PPE).',
      title: 'Arc flash and working near live parts in the station',
      pre: [
        {
          q: 'Which change most reduces the incident energy of a possible arc flash at a panel?',
          options: ['A thicker fire-resistant suit for the operator', 'An insulating mat for the operator', 'A shorter job at the open panel', 'Faster protection that clears a fault sooner'],
          answer: 'Faster protection that clears a fault sooner',
          why: 'A suit protects the person but leaves the energy as it is. A mat helps against shock, and a shorter job only makes an arc less likely. Shorter arcing time means less energy released.',
        },
      ],
      parts: [
        {
          id: 'energy',
          title: 'Incident energy and arc duration',
          teach: [
            'An arc flash is current jumping through the air. In a fraction of a second it releases heat, light, pressure and molten metal. Its danger is measured as incident energy: the heat that reaches a person at a given working distance, in calories per square centimetre (cal/cm²).\n\nAbout 1.2 cal/cm² on bare skin is the usual threshold for the onset of a second-degree burn. Arc flash studies often follow the American IEEE 1584 and NFPA 70E, as part of the risk assessment.',
            'Two things drive incident energy: the fault current that feeds the arc, and how long it lasts until the protection clears it. In the IEEE 1584 model the energy grows roughly in proportion to the arcing time: halve the clearing time and you roughly halve the energy.\n\nThat is why faster protection works so well: an arc-flash relay that sees the light, or a maintenance setting that makes the protection faster while people work. The arc flash boundary is the distance at which the energy drops to 1.2 cal/cm².',
          ],
          why: [
            'An arc flash sends a lot of energy into the room as heat in a fraction of a second. How much a person receives depends on distance, which is why the hazard is measured at working distance.',
            'The arc gives off heat as long as current flows through the air. The faster the protection trips, the less energy is released.',
          ],
          simpler: [
            'Think of a stove that you sit near or further from. Sit close and you feel the heat on your skin and can get burned. Further away you hardly notice. That is why for an arc flash the heat is measured at the place where the worker stands.',
            'Think of sunburn. The longer you lie in the sun, the more radiation you receive. A parasol or going indoors quickly lowers the dose. Fast protection works that way with an arc flash.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'clothing',
          title: 'Clothing is the last line',
          teach: [
            'Arc-rated clothing carries a rating in cal/cm², from fabric tests. It must be at least the calculated incident energy for the task; ordinary cotton or polyester can ignite or melt and make burns worse. Face shields and gloves are rated too.\n\nBut clothing is PPE, the bottom of the hierarchy. Above it: work dead under the five safety rules (isolate, lock out, test dead, earth, shield), switch remotely from outside the room, and use switchgear built to contain an internal arc.',
          ],
          why: ['Clothing absorbs energy at the person, but the arc stays just as violent. Measures that remove the hazard or prevent the arc work for everybody, also for people who wear no suit.'],
          simpler: ['Think of a helmet below a rock face where small stones break off. The helmet catches a stone, but the rockfall goes on. Better is to secure the face with a net. The helmet is what is left when that is not possible.'],
          ask: ['r3', 'c1'],
        },
        {
          id: 'zones',
          title: 'Zones around live parts',
          teach: [
            'NEN-EN 50110 draws zones around live parts. The live working zone is so close that you could touch the live part; entering it counts as live working, done only by specially trained crews with special tools and procedures. Around it lies the vicinity zone: work there needs measures such as screens, distance and supervision by a skilled person. The distances depend on the voltage and are given in the standard.\n\nDutch grid operators add sector rules on top: the BEI, the sector’s rules for operating electrical installations.',
          ],
          why: ['The closer you get to a live part, the greater the chance that you touch it or that an arc forms. That is why there are zones with their own rules, and only trained people may enter the innermost one.'],
          simpler: ['Think of a field with a bull. Only the farmer, who knows the animal, steps inside the fence. Along the outside you keep your distance while somebody keeps watch. The zones around live parts work that way: the innermost for trained crews, the next with distance and supervision.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'labels',
          title: 'Labels in practice',
          teach: [
            'At a grid operator you see labels with the incident energy on switchgear, remote control panels outside the switch room, and crews standing to the side of the door when they operate. Typical failures: a study not redone after protection settings changed, clothing rated below the label, a maintenance setting never switched on. Experts argue how far to trust the calculations: the models carry real uncertainty.\n\nA sharp question: “When were these labels last recalculated, and what changed in the protection since?”',
          ],
          why: ['An arc flash study belongs to the installation as it was at the time of the calculation. If the protection changes, the label no longer holds and a new calculation is needed.'],
          simpler: ['Think of a luggage tag with the weight of your suitcase. If something has been added since, the tag no longer holds. An arc flash label is only as reliable as the calculation behind it, and that must be redone after every change.'],
          ask: ['r4'],
        },
        {
          id: 'example',
          title: 'A maintenance setting',
          example: {
            kind: 'faded',
            text: 'A grid operator plans work in an older 10 kV switch room. The arc flash study gives 16 cal/cm² at the working distance with the normal protection, which clears a fault after 0.8 s. The crews have arc-rated suits of 12 cal/cm². An engineer proposes a maintenance setting that clears in 0.2 s while people are in the room.',
            ask: 'Roughly what incident energy is left with the maintenance setting, is the suit then enough, and what would you still try first?',
            reveal: 'Energy scales roughly with arcing time: 16 × 0.2 ÷ 0.8 = 4 cal/cm², well below the 12 cal/cm² of the suits, though a real study should recalculate it. Still, the suit is the last line. First choices: switch remotely from outside the room, or take the section dead under the five safety rules where the job allows. And the maintenance setting needs a procedure, so it is switched on before the work and back to normal afterwards.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “What’s the incident energy on this panel, and can we switch it from outside?”',
      recall: [
        {
          q: 'A crew works at a switchgear and wants to know how far an arc flash can still cause a burn. What is the arc flash boundary?',
          hint: 'It is a distance, not clothing or a label. What can still just happen to skin at that distance?',
          options: ['Where incident energy falls to about 1.2 cal/cm²', 'The distance at which the protection trips the arc', 'The distance a crew must keep from a dead cable', 'The line on the floor the IV has marked for visitors'],
          answer: 'Where incident energy falls to about 1.2 cal/cm²',
          why: 'Inside that distance an unprotected person could get a second-degree burn from an arc flash.',
        },
        {
          q: 'The heat of an arc flash at a switch cabinet (the incident energy) rises roughly with how long the arc burns. A temporary protection setting for maintenance clears a fault in a quarter of the time. What happens to that heat?',
          options: ['It becomes roughly a quarter of what it was', 'It stays the same, because the current stays the same', 'It becomes roughly four times as large', 'It disappears, because the arcing time is shorter'],
          answer: 'It becomes roughly a quarter of what it was',
          why: 'The energy grows roughly in proportion to arcing time, so a quarter of the time gives roughly a quarter of the energy. A real study checks it.',
        },
        {
          lintOk: 'A short visit with the IV’s permission is the realistic temptation in the live working zone.', q: 'A crew is not trained for live working. What may that crew do in the live working zone, right next to the parts that are live?',
          hint: 'The live working zone lies closest to the parts. What does the name ask of anyone who enters it?',
          options: ['Work there, once they wear arc-rated clothing', 'Work in the live working zone as long as a skilled person is watching', 'Enter it briefly for a check, if the IV agrees', 'Nothing: only trained live-working crews enter'],
          answer: 'Nothing: only trained live-working crews enter',
          why: 'Entering the live working zone is live working itself, which needs special training, tools and procedures.',
        },
        {
          q: 'A company buys arc-rated clothing for the crew at a switch cabinet. Where does that clothing belong in the hierarchy of controls, the ranking of measures?',
          options: ['Engineering control, because it is tested', 'Elimination, because it stops the burn', 'PPE, because it is the last line of defence', 'Administrative, because the crew gets an instruction'],
          answer: 'PPE, because it is the last line of defence',
          why: 'It protects one person and only if worn and rated right. Working dead or switching remotely comes first.',
        },
        {
          q: 'The label on a switchgear panel shows how much heat an arc flash gives there (the incident energy), calculated last year. Since then the protection has been set differently. What is needed?',
          options: ['Nothing: a label is meant to last for years', 'The label is meant for visitors, not for the crew', 'A recalculation, because the label may no longer be right', 'Wear the suit with the highest rating and carry on'],
          answer: 'A recalculation, because the label may no longer be right',
          why: 'The arcing time depends on the protection. If that changes, the incident energy changes and the study must be redone.',
        },
        {
          q: 'A crew has to work in the vicinity zone of a live part. Which measures go with that?',
          hint: 'You touch nothing, but one wrong step is enough. What has to be arranged before you start?',
          options: ['Just work in the zone, as long as you take care to touch nothing', 'Shielding, keeping distance and supervision by a skilled person', 'Wear arc-rated clothing and then start the work as planned', 'Put up a sign and tape that mark the edge of the zone'],
          answer: 'Shielding, keeping distance and supervision by a skilled person',
          why: 'In the vicinity zone, work needs shielding, distance and supervision. Clothing or a sign alone does not protect against contact or an arc.',
        },
      ],
      practice: [
        {
          q: 'Electrical work at a switch cabinet uses a few terms about the arc flash and about distance. What does each mean?',
          kind: 'match',
          pairs: [
            ['Incident energy', 'The heat that reaches a person at working distance'],
            ['Arc flash boundary', 'The distance at which the energy has dropped to 1.2 cal/cm²'],
            ['Live working zone', 'Only specially trained crews work here'],
            ['Vicinity zone', 'Work with shielding, distance and supervision'],
          ],
          why: 'The energy measures the hazard, the arc flash boundary says how far it reaches. The zones regulate who may work where and under what conditions.',
        },
        {
          q: 'A company wants to protect people against an arc flash and buys arc-rated clothing. Which measures are stronger than that clothing? Select all that apply.',
          kind: 'all',
          options: ['A face shield with a higher rating', 'Working dead under the five safety rules', 'Switching remotely from outside the room', 'Gloves with a higher rating', 'Switchgear that contains an internal arc'],
          answers: ['Working dead under the five safety rules', 'Switching remotely from outside the room', 'Switchgear that contains an internal arc'],
          why: 'Those measures remove the hazard or keep people away. A shield or gloves belong with the clothing, so at the bottom.',
        },
      ],
      situation: {
        scene: 'At a grid operator you are asked to cut the length of planned outages for customers. One idea from a team leader: do more switching and small jobs in the MV rooms without taking the section dead, “with our suits on”. The suits are rated 8 cal/cm²; some panels are labelled 25.',
        ask: 'How do you respond?',
        model: 'I’d say the idea can’t go ahead as it stands: on the panels labelled 25 the suits don’t cover the energy, and clothing is the last line anyway. I’d ask the asset and safety engineers what lowers the energy or keeps people away: remote switching, maintenance settings, arc-resistant switchgear. Then we look at which jobs could shorten outages safely, and count the gain only for those.',
        rubric: ['Points out the mismatch between suit rating and label', 'Treats clothing as the last line, not the plan', 'Looks for engineering options with the right specialists'],
      },
      sayIt: 'Explain to a project manager in 60 seconds what incident energy is and why faster protection beats a thicker suit.',
      terms: [
        {
          term: 'Incident energy',
          def: 'The heat an arc flash delivers at a given working distance, in cal/cm².',
        },
        {
          term: 'Arc flash boundary',
          def: 'The distance from a possible arc at which the incident energy drops to about 1.2 cal/cm².',
        },
        {
          term: 'Arc-rated clothing',
          def: 'Clothing tested and rated in cal/cm² against arc flash; PPE, the last line of defence.',
        },
        {
          term: 'Live working',
          def: 'Work in the live working zone, touching or able to touch live parts; only for specially trained crews with special tools and procedures.',
        },
        {
          term: 'Vicinity zone',
          def: 'The zone around the live working zone where work needs measures such as screens, distance or supervision.',
        },
      ],
    },
    {
      id: 'eng.safety.guarding',
      gist: 'Use a fixed guard where nobody needs access and an interlocked guard where people regularly do; defeating a safeguard is not only a discipline issue.',
      title: 'Guards and safety devices on machines',
      pre: [
        {
          q: 'Operators never need to reach into a gearbox area during normal work. Which guard fits best?',
          options: ['A fixed guard that only a tool can remove', 'An interlocked door they can open anytime', 'A sign saying “do not reach in”', 'Two-hand control on the start button'],
          answer: 'A fixed guard that only a tool can remove',
          why: 'Where nobody needs access, a fixed guard is simple, cheap and hard to defeat. A sign is the weakest measure.',
        },
      ],
      parts: [
        {
          id: 'guards',
          title: 'Fixed and interlocked guards',
          teach: [
            'Most machine injuries happen in the danger zone: where parts move, cut, press, pull in or crush. Guarding keeps people out of it, or stops the motion before they get there.\n\nA fixed guard is fastened so that it can only be removed with a tool: a cover, a fence, a mesh panel. Use it where nobody needs to reach in during normal work. It is simple, cheap and hard to defeat, which makes it the first choice.',
            'Where people must reach in regularly, an interlocked guard is used: a door or cover with a safety switch that stops the dangerous motion when it opens, and prevents a restart while open. Some also lock the door shut until the motion has stopped, for machines that run on.\n\nA light curtain, a row of light beams that stops the machine when a hand or body breaks them, protects an opening without a door. It must sit far enough away for the machine to stop in time.',
          ],
          why: [
            'A movement you do not see coming injures in a fraction of a second. A fixed guard makes sure there is nothing to reach, without anyone having to think about it.',
            'Where people have to get in regularly, a fixed cover is in the way and comes off. A switch that stops the movement on opening keeps access free and the protection intact.',
          ],
          simpler: [
            'Think of the fixed mesh around a fan in an office. It is held with screws, you do not just push a finger in, and nobody needs to think about it while the fan runs. That is how a fixed guard works.',
            'Think of a washing machine with a locked door. While the drum turns, the door will not open, and only once the wash has stopped can you reach in. That is how a door with a safety switch works.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'twohand',
          title: 'Two-hand control and the law',
          teach: [
            'Two-hand control makes the operator press two buttons at once, a set distance apart, to start a stroke, so both hands are on the buttons, not in the press. It protects only the person pressing, not a colleague opposite.\n\nThe Arbobesluit (Working Conditions Decree, chapter 7 on work equipment) requires the employer to keep machines safe throughout their use. An interlock or emergency stop does not isolate a machine: for repairs inside, lock it out with your own lock and tag.',
          ],
          why: ['Pressing both buttons keeps both hands of the operator out of the danger zone. A colleague on the other side is not covered, so for them the danger remains.'],
          simpler: ['Think of a toy train that only runs while you press the button on the controller. Your own hand is safe at the controller, but a child standing by the track is not protected by that.'],
          ask: ['r1'],
        },
        {
          id: 'defeat',
          title: 'Defeating safeguards',
          teach: [
            'Defeating means making a safety device not work: a taped switch, a spare actuator stuck in a door switch, a light curtain bridged, a guard left off. In a survey for the German accident insurers (HVBG report, 2006), about 1,000 occupational safety experts estimated that about a third of protective devices on machines were defeated, permanently or now and then.\n\nA defeat almost always tells you something: the guard gets in the way of the work. Fixing that is a design task, not only a discipline task.',
          ],
          why: ['People defeat a safeguard because it gets in the way of the work, not because safety means nothing to them. As long as the reason stays, the defeat returns, however often you warn.'],
          simpler: ['Think of a garden gate that keeps standing open because nobody with a wheelbarrow fits through. A sign saying keep the gate shut does not help. A wider gate that shuts by itself solves it.'],
          ask: ['r2', 'r3', 'c1'],
        },
        {
          id: 'floor',
          title: 'What you see on the floor',
          teach: [
            'What you see: mesh fences, doors with safety switches, light curtains with a column on each side, and on bad days a cable tie on a door or a key left in a switch. Typical failures: a guard that must come off for every changeover, a light curtain moved closer to save floor space, a guard put back with half its bolts.\n\nA sharp question: “How often does this guard have to be opened per shift, and for what?”',
          ],
          why: ['A guard that has to be taken apart at every changeover costs time and so stays off. Asking how often and why it has to open shows where the design works against the job.'],
          simpler: ['Think of a bag whose zip jams every day. A bag hanging open is no good, but with a stubborn zip people give up. Make the zip smooth and it gets closed without thinking. A guard that is hard to refit gets left off the same way, so fix the guard.'],
          ask: ['r4'],
        },
        {
          id: 'example',
          title: 'A packaging machine',
          example: {
            kind: 'worked',
            text: 'A packaging machine at a food plant. Operators clear jams about 12 times per shift by opening a fixed cover held by four bolts; to save time, two bolts are now missing and the cover is lifted off by hand.\n\nThe team walks through the options. Source first: why does it jam? A worn guide causes most jams; replacing it halves them. Then the guard: the cover becomes an interlocked door on hinges, so opening it stops the machine, which can’t restart until the door is shut and reset.\n\nResult: jams drop from 12 to about 6 per shift, each cleared in 20 seconds instead of two minutes, and nobody lifts a cover off a running machine.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “If they keep taking the guard off, the guard is in the way. Let’s fix the reason.”',
      recall: [
        {
          q: 'What does an interlocked guard do?',
          hint: 'It is more than a door: there is a switch on it. What should happen on opening, and after that?',
          options: ['It keeps people away, but the machine keeps running when it opens', 'It warns with a buzzer when someone comes close', 'It stops the motion when opened and blocks restart', 'It asks for a code before the machine can start'],
          answer: 'It stops the motion when opened and blocks restart',
          why: 'The safety switch acts on the machine itself, whatever the operator does.',
        },
        {
          q: 'Who does two-hand control protect?',
          hint: 'Think of where the hands of the person pressing are, and where a colleague’s hands could be.',
          options: ['Everyone standing around the machine', 'The colleague on the far side of the press', 'Only people with the right training', 'Only the operator who presses'],
          answer: 'Only the operator who presses',
          why: 'Both of that person’s hands are on the buttons. Anyone else near the press needs other guarding.',
        },
        {
          lintOk: 'The question asks for a name: resetting after a trip is the neighbouring, permitted action.', q: 'A light curtain keeps tripping, and someone puts a bridge in the cabinet so it no longer stops the machine. What is this called?',
          options: ['Defeating a safety device', 'Making a temporary repair', 'Muting by design', 'Resetting after a trip'],
          answer: 'Defeating a safety device',
          why: 'Muting is a designed, controlled pause of a curtain for a set situation. A bridge in the cabinet is defeat, not a repair: the cause stays, and the machine no longer stops for a hand.',
        },
        {
          q: 'What does a defeated guard usually tell you?',
          options: ['The operators do not care about safety', 'The guard is too old and must be replaced', 'The guard gets in the way of the work', 'The operators do not know how the guard works'],
          answer: 'The guard gets in the way of the work',
          why: 'People defeat guards to get the job done. Fix the reason, and keep the guard.',
        },
        {
          q: 'At every changeover of a machine, operators take a guard off, and somebody wants to warn them all once more. Which question gets you further?',
          options: ['Which operator takes the guard off most often, and on which shift?', 'How often does the guard have to open per shift, and for what?', 'When were the operators last trained on how guards must be used?', 'How many signs and warning labels hang by the machine?'],
          answer: 'How often does the guard have to open per shift, and for what?',
          why: 'Defeating tells you the guard gets in the way of the work. Finding that design problem lets you solve it, which works better than warning again. Until then: guard off means machine off.',
        },
        {
          q: 'After a layout change a light curtain at a press was moved closer to win floor space. What is the risk?',
          options: ['The curtain wears out sooner', 'The press may stop too late after an interruption', 'The machine needs more maintenance', 'The operators have to take a longer route'],
          answer: 'The press may stop too late after an interruption',
          why: 'A light curtain only works if it stands far enough away for the machine to stop in time. Moving it closer can make the protection lapse.',
        },
      ],
      practice: [
        {
          q: 'Match each guard or safeguard to when you choose it or what it does.',
          kind: 'match',
          pairs: [
            ['Fixed guard', 'Where nobody has to go in during normal work'],
            ['Interlocked guard', 'Where people have to go in regularly'],
            ['Light curtain', 'Guards an opening without a door'],
            ['Two-hand control', 'Protects only the person pressing the buttons'],
          ],
          why: 'The choice follows from how often people have to get in. A light curtain guards an opening, two-hand control protects only the operator pressing.',
        },
        {
          q: 'What are examples of defeating a safeguard?',
          kind: 'all',
          options: ['Taping a switch down', 'Placing a light curtain at the calculated distance', 'Poking a spare key into a door switch', 'Testing a door switch as planned', 'Bridging a light curtain'],
          answers: ['Taping a switch down', 'Poking a spare key into a door switch', 'Bridging a light curtain'],
          why: 'Defeating is putting a safeguard out of action. Testing it and placing it at the calculated distance keeps it working.',
        },
      ],
      situation: {
        scene: 'At a metal plant you time changeovers on a press brake, a machine that bends sheet metal. The operator removes a side guard at every changeover, about 8 times a shift, and puts it back with one bolt instead of four. “The other three just slow me down.”',
        ask: 'What do you do and suggest?',
        model: 'I’d tell him and the team leader right away that the guard must be fully fixed before the next run. Then I’d treat the bolts as a changeover problem: why must the guard come off at all, and could the tool change be done from the front? If access is really needed, maintenance and the safety advisor can look at a hinged, interlocked guard. That fixes safety and changeover time together.',
        rubric: ['Has the guard properly refitted before the press runs again', 'Asks why the guard has to come off at all', 'Proposes an interlocked or redesigned guard with the right people'],
      },
      sayIt: 'Explain to an operator in 60 seconds the difference between a fixed guard, an interlocked guard and a light curtain.',
      terms: [
        {
          term: 'Fixed guard',
          def: 'A guard fastened so that it can only be removed with a tool, such as a cover or a fence.',
        },
        {
          term: 'Interlocked guard',
          def: 'A door or cover with a safety switch that stops the dangerous motion when it opens and prevents a restart while open.',
        },
        {
          term: 'Light curtain',
          def: 'A row of light beams that stops the machine when a hand or body breaks them.',
        },
        {
          term: 'Two-hand control',
          def: 'A start that needs two buttons pressed at once, a set distance apart; it protects only the person pressing.',
        },
        {
          term: 'Defeating',
          def: 'Making a safety device not work, such as taping a switch or leaving a guard off.',
        },
      ],
    },
    {
      id: 'eng.safety.machinerisk',
      gist: 'Assess a machine per life phase and per task, and place a safeguard on a measured stopping time, because that time is not fixed.',
      title: 'Risk assessment for machines: ISO 12100 and stopping times',
      pre: [
        {
          q: 'A machine is safe in production, with all guards closed. When are its risks usually highest?',
          options: ['During normal production at full speed', 'At the handover between two shifts', 'In the first week after the machine is installed', 'During setting, cleaning and fault-finding'],
          answer: 'During setting, cleaning and fault-finding',
          why: 'Then guards are open, people are inside, and some energy may still be on.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'ISO 12100 and the three-step method',
          teach: [
            'For machines, the basic standard for risk assessment is ISO 12100 (EN ISO 12100:2010). It sets the steps: define the limits of the machine (what it is for, who uses it, where, and in which phases of its life), identify the hazards, estimate the risk, evaluate whether it is acceptable, and reduce it.\n\nThe same steps work for an existing machine on a site, for example when a Lean change alters how people use it.',
            'The three-step method of ISO 12100 sets the order of risk reduction. First, inherently safe design: remove the hazard or make it smaller, such as lower force, lower speed, no pinch points. Second, safeguarding: guards and safety devices, plus complementary measures such as an emergency stop. Third, information for use: warnings, instructions and training.\n\nIt mirrors the hierarchy of controls. What remains after all three is residual risk, which the instructions must describe.',
          ],
          why: [
            'Without fixed steps everybody assesses differently and something gets left out. The steps force you to decide what the machine is for before you look for hazards.',
            'A hazard you design out is gone for everybody and for good. A guard or warning only works if somebody uses it well, and so stays dependent on behaviour.',
          ],
          simpler: [
            'Think of planning a trip. You decide where you are going and with whom, look for what can go wrong, such as a closed pass or a strike, weigh how bad it is and arrange an alternative.',
            'Think of a playground. Strongest is to build the slide lower, so a fall stays small. Then comes a fence around the edge. A sign saying watch out is weakest. What is left after all those measures is the residual risk.',
          ],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'phases',
          title: 'Life phases and tasks',
          teach: [
            'Phases of life are where risk hides: building, setting, production, cleaning, fault-finding, maintenance, scrapping. A machine that is safe in production can be dangerous during setting or cleaning, with guards open and people inside.\n\nA good assessment asks for each task: who does it, how often, with which guards open, and with which energy still on? Operators know these tasks best; an assessment written only at a desk misses them.',
          ],
          why: ['A machine is not the same in every phase: during setting and cleaning guards are open and people are inside. Operators know those tasks, so with them the assessment is complete.'],
          simpler: ['Think of a lawn mower. Mowing itself is familiar and safe. But freeing the blade from twigs or adjusting it happens with the cover open and hands close by, and that is where the danger is. You only do that with the motor off and the plug out.'],
          ask: ['r4'],
        },
        {
          id: 'stoptime',
          title: 'Stopping time and safety distance',
          teach: [
            'Where a safety device must stop the machine in time, its position follows from the safety distance in ISO 13855, S = K × T + C, where S is the distance, K the approach speed of a hand, T the total stopping time and C an allowance. The point for an assessment: T, the total stopping time, is not fixed.\n\nBrakes wear, loads and speeds change. For a hand moving at the standard’s 2,000 mm/s, every extra 0.1 s of stopping time needs another 200 mm of distance.',
          ],
          why: ['A brake brakes less well over time, so the same machine later needs more distance to stop. A curtain placed on a catalogue figure then protects on paper, not in practice.'],
          simpler: ['Think of a sled on a snowy slope. On fresh snow you stop quickly, but if the track gets slicker, you slide further. The distance that was enough last week does not hold today.'],
          ask: ['r2', 'c1'],
        },
        {
          id: 'measure',
          title: 'Measure, do not assume',
          teach: [
            'Typical failures: a light curtain moved closer after a layout change, while the stopping time grew because the brake wore. Measure the stopping time, don’t take it from the catalogue; many sites check it yearly with a stop-time meter.\n\nExperts argue about scoring methods for machine risk: several graphs and tables exist, and they give different answers. What counts is that the assessment is done per task, with the people who do the work.\n\nA sharp question: “When was this stopping time last measured?”',
          ],
          why: ['A distance that was once right stays right only if the stopping time stays as short. Measuring shows whether it does; a catalogue or an old report does not.'],
          simpler: ['Think of a bathroom scale that is never calibrated. It once showed the right weight, but after years it may be off noticeably. Only weighing again with a certified weight shows it.'],
          ask: ['r3'],
        },
        {
          id: 'example',
          title: 'Light curtain, worn brake',
          example: {
            kind: 'worked',
            text: 'A light curtain with a 14 mm resolution (it detects a finger, so C = 0) guards a small press. At installation the curtain responded in 0.02 s and the press stopped in 0.15 s: together 0.17 s. That needs 340 mm, and that is where the curtain was set.\n\nAt the yearly check maintenance measures a press stop of 0.22 s: the brake has worn. The total stopping time is now 0.24 s, and that needs 480 mm. That is still below 500 mm, so the approach speed stays the same.\n\nThe curtain is now 140 mm too close. The fix is the brake, not a quick move of the curtain: repair it, measure again, and only then run.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What safety engineers say: “Measured stopping time, please. The catalogue doesn’t know about our brake.”',
      recall: [
        {
          q: 'ISO 12100, the standard for safe machinery, reduces risk in three steps. In what order do they come?',
          options: ['Inherently safe design, safeguarding, information for use', 'Safeguarding, information for use, inherently safe design', 'Information for use, inherently safe design, safeguarding', 'Inherently safe design, information for use, safeguarding'],
          answer: 'Inherently safe design, safeguarding, information for use',
          why: 'Design the hazard away first, guard what is left, and only then warn and instruct.',
        },
        {
          q: 'What is residual risk?',
          hint: 'Residual means what is left. Left after what, if you follow the steps of a risk assessment?',
          options: ['The risk before any measure is taken', 'The risk the operator accepts by signing', 'The risk of a machine that is switched off', 'The risk left after the measures'],
          answer: 'The risk left after the measures',
          why: 'No machine is free of risk. What is left must be described in the instructions for use.',
        },
        {
          q: 'A press gets a heavier die and a higher stroke speed. Its brake and the position of its light curtain are left as they were. What does this mean for the distance of the curtain?',
          options: [
            'The distance needs a new check, since the same brake now takes longer to stop the press fully',
            'The distance stays valid, since a brake that was not touched stops the press in the same time',
            'The distance needs a new check, since a heavier die makes the curtain respond more slowly',
            'The distance needs a new check, since the hand now approaches faster than the standard assumes',
          ],
          answer: 'The distance needs a new check, since the same brake now takes longer to stop the press fully',
          hint: 'What did the change do to the machine, and what did it leave alone?',
          why: 'The safety distance follows from the total stopping time, which depends on mass and speed as well as the brake. A heavier, faster press takes longer to stop with the same brake, so the old distance can be too short. The standard’s hand speed is fixed; the curtain’s response time depends on the curtain, not the die.',
        },
        {
          q: 'A light curtain on a press has to sit far enough away for the press to stop before a hand arrives. Why measure the stopping time of this press, rather than take it from the catalogue?',
          options: ['The catalogue gives an average over the machine types of the maker', 'The law requires the supplier to measure it', 'Brakes wear, so the real time can grow', 'The catalogue lists the response time of the sensor, not the stopping time'],
          answer: 'Brakes wear, so the real time can grow',
          why: 'A longer stopping time means the safety device may sit too close for the machine to stop in time.',
        },
        {
          q: 'A safety officer writes the risk assessment of a machine at a desk alone. What are they likely to miss?',
          options: ['Tasks like setting and cleaning, which operators know', 'The year of build and the type of the machine', 'The dimensions of the hall the machine stands in', 'The delivery terms of the machine'],
          answer: 'Tasks like setting and cleaning, which operators know',
          why: 'The risk is in the tasks, above all when guards are open. You only learn that by talking to the people who do the work.',
        },
        {
          q: 'A department wants to move a light curtain at a press closer, because the floor is tight. What is the first question?',
          options: ['Whether the operators are happy with the new spot for the curtain', 'Whether the curtain is not too old to still fit the press', 'What the measured stopping time is and whether the distance still fits', 'Whether the new spot is easy to keep clean and to reach for service'],
          answer: 'What the measured stopping time is and whether the distance still fits',
          why: 'The distance follows from the real stopping time of today. Without measuring, you do not know whether the curtain can still stop the press in time.',
        },
      ],
      practice: [
        {
          q: 'Put the steps of the risk assessment under ISO 12100 in the right order.',
          kind: 'order',
          items: ['Determine the limits of the machine', 'Identify the hazards', 'Estimate the risk', 'Evaluate whether it is acceptable', 'Reduce the risk'],
          why: 'You must know what the machine is for before you can find hazards, estimate the risk, evaluate it and only then reduce it.',
        },
        {
          q: 'ISO 12100, the standard for safe machinery, reduces risk in three steps, and something is left over. What goes with each term?',
          kind: 'match',
          pairs: [
            ['Inherently safe design', 'Designing the hazard out or making it smaller'],
            ['Safeguarding', 'Guards, protective devices and an emergency stop'],
            ['Information for use', 'Warnings, instructions and training'],
            ['Residual risk', 'What is left after all steps'],
          ],
          why: 'The order runs from strong to weak: the hazard itself, then safeguarding, then informing. What remains is described in the instructions.',
        },
      ],
      situation: {
        scene: 'At a parts manufacturer a kaizen team wants to move a light curtain on a press 200 mm closer, to free floor space for a new rack. The team leader asks you to sign off the layout.',
        ask: 'What do you say?',
        model: 'I wouldn’t sign it off yet. The curtain’s position comes from the safety distance: stopping time times approach speed. Moving it closer is only possible if the press also stops faster. I’d ask maintenance to measure the stopping time and the safety advisor to recalculate. If it doesn’t fit, we find the floor space somewhere else, or the press gets a faster brake first.',
        rubric: ['Does not approve moving the safety device without a check', 'Links the position to the measured stopping time', 'Brings in maintenance and the safety advisor, with alternatives'],
      },
      sayIt: 'Explain to a kaizen team in 60 seconds why a light curtain can’t simply be moved closer.',
      terms: [
        {
          term: 'ISO 12100',
          def: 'The basic standard for risk assessment and risk reduction of machines (EN ISO 12100:2010).',
        },
        {
          term: 'Three-step method',
          def: 'ISO 12100’s order of risk reduction: inherently safe design, safeguarding, information for use.',
        },
        {
          term: 'Residual risk',
          def: 'The risk that remains after the measures have been taken.',
        },
        {
          term: 'Phases of life',
          def: 'The stages of a machine’s life, from building and setting to cleaning, maintenance and scrapping; each needs its own look at risk.',
        },
        {
          term: 'Safety distance',
          def: 'The minimum distance between a protective device and the danger point, from ISO 13855: S = K × T + C.',
        },
      ],
    },
    {
      id: 'eng.safety.safetyfunction',
      gist: 'The required PL is not enough: the achieved PL follows from category, MTTFd, diagnostic coverage and measures against common cause failure, and validation proves it.',
      title: 'Safety functions that hold: categories, PL and validation',
      pre: [
        {
          q: 'A door switch on a robot cell is wired to the normal PLC that also runs production. What is the main problem?',
          options: ['The PLC is too slow to read a door switch', 'A door switch belongs on a separate power supply', 'The normal PLC isn’t built and proven for safety', 'Nothing, as long as the PLC itself is tested regularly'],
          answer: 'The normal PLC isn’t built and proven for safety',
          why: 'A safety function runs on a safety relay or safety PLC, designed and tested to fail safe.',
        },
      ],
      parts: [
        {
          id: 'pl',
          title: 'Safety function and PL',
          teach: [
            'A safety function is what the safety system does when a risk occurs, such as “door opens, robot stops”. The risk graph of ISO 13849-1 sets the required performance level, PLr, from PL a to PL e, based on things like the severity of injury. Here the point is proving that what was built reaches it.\n\nEach PL matches a band of probability of a dangerous failure per hour. PL d means between one in ten million and one in a million per hour.',
          ],
          why: ['A band for the chance of a dangerous failure per hour sets one design beside another. The higher the PL, the smaller that chance must be, so the better the function has to stay safe when something fails.'],
          simpler: ['Think of smoke detectors. Some types fail very rarely, others more often. For a hotel dormitory you pick the type that fails least. A performance level shows that difference in a letter.'],
          ask: ['r3'],
        },
        {
          id: 'four',
          title: 'What makes up the PL',
          teach: [
            'The achieved PL comes from four things. The category is the structure: B and 1 are one channel; 2 adds a periodic test; 3 and 4 use two channels, so one fault doesn’t lose the function. MTTFd is the mean time to a dangerous failure of each channel, in years. Diagnostic coverage, DC, is the share of dangerous faults the system detects itself. And measures against common cause failure: one cause taking out both channels.\n\nThe standard combines them in a chart; tools such as SISTEMA do the sums.',
          ],
          why: ['A safety function is as strong as its weakest side: structure, reliability, detecting faults and protection against one cause for everything. Only together do they set the achieved level.'],
          simpler: ['Think of the lock on a front door. How well it protects depends on how sturdy the lock is, how good the hinges are, whether you notice that someone has tried to break in and whether a broken window also opens the door.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'cat3',
          title: 'Category 3 and a door',
          teach: [
            'Category 3 is common for PL d: two channels, and a single fault is detected at or before the next demand wherever reasonably practicable, though some faults can build up unseen. Category 4 detects faults so well that they can’t build up.\n\nA typical door: two switches, one that opens and one that closes when the door opens, wired to a safety relay that checks they agree. If one switch sticks, the relay sees the mismatch and refuses a restart.',
          ],
          why: ['With two channels the function does not disappear when one channel fails, and the relay sees that they disagree. So a single fault is noticed before a second one really breaks the function.'],
          simpler: ['Think of a court case in which witnesses are heard side by side. If they say the same, the case goes on. If the stories differ, the judge knows something is wrong and the case does not continue.'],
          ask: ['r0'],
        },
        {
          id: 'validate',
          title: 'Validation and changes',
          teach: [
            'Validation checks the result, under ISO 13849-2: the safety function does what its specification says, and the PL is reached. It includes fault tests, run deliberately and under control by the validator: pull a wire, bridge a contact, and see that the system goes to a safe state.\n\nIEC 62061 is an alternative standard, with SIL (safety integrity level) instead of PL. Plants meet both; a supplier should say which one they used and show the calculation.',
            'What you see: a safety relay or safety PLC in its own part of the cabinet, and a validation report in the technical file. Typical failures: a safety function changed in software without new validation, two channels run through one cable that can be crushed, a part replaced by a non-safety type.\n\nExperts argue about the reliability data: MTTFd values often come from generic tables, not field data.\n\nA sharp question: “Where is the validation report for this safety function, and did anything change since?”',
          ],
          why: [
            'A calculation says what a design should achieve; only a test shows whether it does. By causing faults you see whether the system really goes to a safe state.',
            'A small change in software or cable route can couple channels again or remove a test. The validation report therefore belongs to the version of the function that runs now.',
          ],
          simpler: [
            'Think of a fire drill at school. On paper the escape route is fine, but only when the bell really rings do you see whether everybody walks the right way. Validation is the drill for a safety function.',
            'Think of travel insurance that was valid for the original trip. If you extend the trip or go to another country, the policy no longer covers what you do. A validation report is valid in the same way for the version that was tested.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'example',
          title: 'A robot cell door',
          example: {
            kind: 'faded',
            text: 'A robot cell door needs PL d, from the risk graph. The integrator built: two door switches, both wired to a safety relay that compares them; MTTFd high on both channels; diagnostic coverage low (about 70%); measures against common cause failure scored as sufficient.',
            ask: 'Which category is this, does it plausibly reach PL d, and what should validation include?',
            reveal: 'Two channels, with the relay detecting a single fault, is category 3. In the ISO 13849-1 chart, category 3 with low DC and high MTTFd reaches PL d, so it meets the required level, provided the common cause measures really hold. Validation under ISO 13849-2 checks the specification, recalculates the PL and tests faults: disconnect one switch, short one channel, and check that the robot stops and won’t restart.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What safety engineers say: “Required PL d, fine. Now show me the achieved PL and the validation report.”',
      recall: [
        {
          q: 'A safety function stops a robot when a door opens, for example. The standard ISO 13849-1 sorts such designs into categories. Which design is category 3, and what does a single fault do to it?',
          options: ['A single channel built from well-tried parts', 'A single channel with a periodic test', 'Two channels; one fault doesn’t lose the function', 'Two channels in which faults cannot build up'],
          answer: 'Two channels; one fault doesn’t lose the function',
          why: 'Category 4 is the one in which faults can’t build up; categories B, 1 and 2 have one channel.',
        },
        {
          q: 'A safety function, such as a gate that stops the machine when opened, has a high diagnostic coverage according to the designer. What is that coverage?',
          hint: 'The word diagnostic is about finding things out. What does the system need to find, and where?',
          options: ['The share of dangerous faults it detects itself', 'The number of safety functions running on one machine', 'The time until a dangerous failure occurs, in years', 'The share of the machine that is covered by guards'],
          answer: 'The share of dangerous faults it detects itself',
          why: 'The time until a dangerous failure is MTTFd; diagnostic coverage is about detecting faults.',
        },
        {
          q: 'A contractor changes the software of a safety function. What must happen before the machine runs again?',
          options: ['A new CE marking for the machine', 'A note in the maintenance logbook for the machine', 'Validation of the changed safety function', 'A test run of the machine under the safety manager’s eyes'],
          answer: 'Validation of the changed safety function',
          why: 'A change can break the function or its PL. Only a new validation shows it still holds.',
        },
        {
          q: 'A safety function gets a performance level (PL, from a to e). Each level matches a probability per hour that the function fails dangerously. Which probability goes with PL d?',
          options: ['Between one in ten thousand and one in a hundred thousand', 'Between one in a hundred thousand and one in a million', 'Below one in a hundred million', 'Between one in ten million and one in a million'],
          answer: 'Between one in ten million and one in a million',
          why: 'PL d is from 10⁻⁷ up to 10⁻⁶ per hour; PL e is the band below that, PL a the highest band.',
        },
        {
          q: 'A designer monitors a door with one switch on a safety relay. The switch fails rarely (high MTTFd). What is still missing for a high safety level?',
          options: ['A second channel with diagnostics against single faults', 'A bigger cabinet for the safety relay and its wiring', 'A second door with a heavier safety lock on it', 'An extra training on safety functions for the crew'],
          answer: 'A second channel with diagnostics against single faults',
          why: 'With one channel a single fault can remove the function, however reliable the part is. Two channels with a check catch that.',
        },
      ],
      practice: [
        {
          q: 'Whether a safety function is reliable enough depends on four things. What does each of these terms mean?',
          kind: 'match',
          pairs: [
            ['Category', 'The structure of the function: channels and tests'],
            ['MTTFd', 'Mean time to a dangerous failure of a channel, in years'],
            ['Diagnostic coverage', 'The share of dangerous faults the system detects'],
            ['Common cause failure', 'One cause that makes several channels fail at the same time'],
          ],
          why: 'Each term is one of the four building blocks of the achieved PL. Together they set how strong the function is.',
        },
        {
          q: 'A safety function, such as “door open, robot stops”, has to be validated: shown to work. Which actions belong to that? Select all that apply.',
          kind: 'all',
          options: ['Copying the supplier’s catalogue data', 'Pulling a wire loose on purpose in the test', 'Running the machine a week without trouble', 'Bridging a contact on purpose in the test', 'Checking that the system goes to a safe state'],
          answers: ['Pulling a wire loose on purpose in the test', 'Bridging a contact on purpose in the test', 'Checking that the system goes to a safe state'],
          why: 'Validation causes faults and watches what the system does. A catalogue or a week without trouble does not prove that the function stays safe at a fault.',
        },
      ],
      situation: {
        scene: 'At a packaging plant the integrator of a new robot cell hands over a thick technical file. The project manager asks you to tick “safety OK” on the handover checklist, since “it has a CE mark”.',
        ask: 'What do you check or ask for first?',
        model: 'I’m not the one to judge the safety design, but I can ask the right questions. For each safety function: what PL was required, what PL was achieved, and where is the validation report with the fault tests? Were the stopping times measured on site? I’d ask our safety engineer to review those pages before anyone ticks the box. A CE mark is the maker’s declaration, not proof that our cell, as installed, was validated.',
        rubric: ['Does not tick the box on the CE mark alone', 'Asks for required and achieved PL and validation per safety function', 'Brings in a qualified engineer to review'],
      },
      sayIt: 'Explain to a project manager in 60 seconds what category, MTTFd and diagnostic coverage say about a safety function.',
      terms: [
        {
          term: 'Safety function',
          def: 'What the safety system does when a risk occurs, such as stopping the robot when the door opens.',
        },
        {
          term: 'Performance level',
          def: 'The reliability of a safety function under ISO 13849-1, from PL a (lowest) to PL e (highest).',
        },
        {
          term: 'Category',
          def: 'The structure of a safety function in ISO 13849-1, from B and 1 (one channel) to 3 and 4 (two channels).',
        },
        {
          term: 'MTTFd',
          def: 'Mean time to dangerous failure of one channel, in years.',
        },
        {
          term: 'Diagnostic coverage',
          def: 'The share of dangerous faults a safety system detects itself.',
        },
        {
          term: 'Validation',
          def: 'Checking under ISO 13849-2, with fault tests, that a safety function does what was specified and reaches its PL.',
        },
      ],
    },
    {
      id: 'eng.safety.modify',
      gist: 'Under the Machinery Regulation, whoever substantially modifies a machine or couples machines into an assembly can become the manufacturer, with all the duties that brings.',
      title: 'Old machines, new lines and the 2027 Machinery Regulation',
      pre: [
        {
          q: 'A plant links two CE-marked machines with a conveyor and one shared control system. What is true?',
          options: ['The two CE marks automatically cover the line', 'The conveyor needs its own CE marking now', 'The line may need its own conformity assessment', 'CE marking stops mattering once machines are in use'],
          answer: 'The line may need its own conformity assessment',
          why: 'Machines linked and controlled to work together can form a new assembly, with its own risks at the links.',
        },
      ],
      parts: [
        {
          id: 'regulation',
          title: 'The Machinery Regulation',
          teach: [
            'New machines placed on the EU market carry CE marking: the maker’s declaration that they meet the EU safety rules. From 20 January 2027 the Machinery Regulation (EU) 2023/1230 replaces the Machinery Directive 2006/42/EC; machines placed on the market before that date under the Directive may stay in use.\n\nA regulation applies directly, with the same text in every member state. It adds explicit rules for software, protection against corruption including cyber attacks, and machines whose behaviour evolves, such as with AI.',
          ],
          why: ['A regulation applies directly, without each member state writing its own law. So the same requirements apply everywhere, including for software and cybersecurity.'],
          simpler: ['Think of a road sign that means the same in every country. A regulation is such an equal rule for everybody, without each country writing its own version. Machines from before the new rule stay under the old one.'],
          ask: ['r0', 'c1'],
        },
        {
          id: 'oldmachines',
          title: 'Old machines in use',
          teach: [
            'Machines already in use fall under other rules. The EU directive on work equipment (2009/104/EC), in Dutch law chapter 7 of the Arbobesluit, requires the employer to keep every machine in use safe, whatever its age. An old press without CE marking must still meet the minimum requirements, often after a retrofit: new guards, a safety relay, two-hand control.\n\nSo the question for an old machine is not “does it have CE?” but “is it safe enough for how we use it now?”',
          ],
          why: ['The employer is responsible for what runs on the floor, even if a machine is old. What counts is not a CE marking but whether the machine is safe for how it is used now.'],
          simpler: ['Think of an old ladder in the shed. Nobody asks whether it still has its original sticker; you check whether the rungs are sound and the feet grip. The law looks at an old machine the same way: is it safe for how you use it now?'],
          ask: ['r2'],
        },
        {
          id: 'substantial',
          title: 'Substantial modification',
          teach: [
            'The Regulation defines a substantial modification: a change, physical or digital, that the maker did not foresee, that creates a new hazard or increases a risk, and that needs new protective measures. Whoever makes it is treated as the manufacturer of the modified machine, with the full duties: risk assessment, technical file, declaration and CE marking.\n\nRaising a robot’s speed, adding a function to a press or rewriting safety software can qualify; replacing a part like for like usually does not.',
          ],
          why: ['Whoever changes a machine in a way the maker did not foresee brings in new hazards the maker never assessed. So the one who does it takes over the maker’s duties for the changed part.'],
          simpler: ['Think of somebody who converts a kitchen cabinet into a step to climb on. The carpenter who made the cabinet never thought of climbing. Whoever turns the cabinet into that now has to make sure it is safe.'],
          ask: ['r1', 'r3'],
        },
        {
          id: 'assembly',
          title: 'Assemblies of machinery',
          teach: [
            'Linking machines into a line can create an assembly of machinery: machines arranged and controlled to work together as a whole. The assembly then needs its own conformity assessment, usually by whoever designs and integrates it: the plant or its integrator.\n\nFor a Lean consultant this matters directly. Connecting two machines with a conveyor, adding a shared emergency stop or a robot between them can turn separate CE-marked machines into a new assembly that needs its own CE marking.',
            'Typical failures: a line rebuilt in-house with nobody taking the role of manufacturer, one supplier’s CE declaration taken as cover for the whole line, and safety software changed by a contractor without a record. Experts and notified bodies still argue where exactly “substantial” begins; expect guidance and case law to sharpen it.\n\nA sharp question: “Who is the manufacturer of this line as it stands today?”',
          ],
          why: [
            'Machines controlled together affect each other at the interfaces, and that risk was in none of the manuals. So the whole needs an assessment of its own.',
            'A supplier’s CE declaration covers what the supplier itself delivered. What the plant builds around it is not in there, so nobody has assessed the whole.',
          ],
          simpler: [
            'Think of loose building bricks clicked together into a bridge. Each brick is sturdy, but whether the bridge holds depends on how they are put together. Whoever builds the bridge has to judge the bridge.',
            'Think of a warranty certificate for a new vacuum cleaner. It covers the appliance, not the wrong hose that was connected later. A supplier’s CE declaration likewise covers only what that supplier made.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'example',
          title: 'Two presses and a robot',
          example: {
            kind: 'faded',
            text: 'A parts manufacturer links two CE-marked presses with a new robot that moves parts between them. One new line PLC controls all three, with one shared emergency-stop circuit. The project starts in 2026; the line goes live in March 2027.',
            ask: 'Which rules apply at go-live, who is the manufacturer, and what must exist before the line runs?',
            reveal: 'At go-live in March 2027 the Machinery Regulation probably applies, because the assembly is put into service after 20 January 2027. The presses and robot now work together under common control, so the line is an assembly of machinery. Whoever integrates it, the plant or the integrator as agreed by contract, becomes its manufacturer: a risk assessment of the whole line including the transfer zones, a technical file, a declaration of conformity and CE marking for the assembly. Settle in the contract who takes that role before the project starts.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What safety engineers say: “The moment we link them, somebody becomes the manufacturer. Let’s decide who, on paper.”',
      recall: [
        {
          q: 'From which date does the Machinery Regulation (EU) 2023/1230 apply in place of the Machinery Directive?',
          options: ['19 July 2023', '20 January 2024', '1 January 2026', '20 January 2027'],
          answer: '20 January 2027',
          why: 'It entered into force in 2023, with a transition until 20 January 2027.',
        },
        {
          q: 'A company substantially rebuilds a machine for its own use. Who counts as the manufacturer of the modified machine afterwards?',
          options: ['Whoever made the modification', 'The original maker, because it applied the CE marking', 'The notified body that assesses the modification', 'The supplier of the parts that were replaced'],
          answer: 'Whoever made the modification',
          why: 'That person or company takes on the full manufacturer’s duties for the modified machine.',
        },
        {
          q: 'An old press from 1990 has no CE marking. What applies to it in a Dutch plant today?',
          options: ['Nothing: an old machine is protected by its age', 'It must get CE marking within one year of the audit', 'It has to be replaced before January 2027', 'The Arbobesluit rules for work equipment'],
          answer: 'The Arbobesluit rules for work equipment',
          why: 'Every machine in use must meet the minimum requirements for work equipment, whatever its age.',
        },
        {
          q: 'A plant adapts a machine. Which change most likely counts as a substantial modification?',
          hint: 'Compare each option: does something dangerous arise that the maker did not foresee?',
          options: ['Raising a robot’s speed so new guards are needed', 'Swapping a worn motor for an identical one from the maker', 'Swapping a wear part for an equivalent part from another brand', 'Adding an extra sensor that logs measurements for reporting'],
          answer: 'Raising a robot’s speed so new guards are needed',
          why: 'It creates a higher risk that needs new protective measures. Like-for-like replacement does not.',
        },
        {
          q: 'A supplier delivers a CE-marked robot with its own controller to an existing line. The plant relies on the supplier’s CE declaration for the whole line. What is the risk?',
          options: ['The CE declaration is valid too briefly for the line', 'The supplier may not carry a CE marking', 'The declaration covers the robot, not the whole line', 'The plant must have the robot inspected again'],
          answer: 'The declaration covers the robot, not the whole line',
          why: 'A declaration covers what the supplier itself made. Coupling to existing machines can form an assembly that needs its own assessment.',
        },
        {
          q: 'A contractor changes the safety software of an existing machine; nothing changes in the hardware. Can this still be a substantial modification?',
          options: ['No: a change counts as soon as something physical, such as metal, changes', 'No, software falls outside the scope of the regulation altogether', 'Yes, but then the contractor must first be CE-marked as a company', 'Yes: a digital change that creates a new hazard or raises a risk counts too'],
          answer: 'Yes: a digital change that creates a new hazard or raises a risk counts too',
          why: 'The regulation speaks of changes, physical or digital. If it counts as substantial, the one doing it becomes the manufacturer of the changed machine.',
        },
      ],
      practice: [
        {
          q: 'You are working out which rules apply to the machines in a plant. What does each of these terms mean?',
          kind: 'match',
          pairs: [
            ['Machinery Regulation (EU) 2023/1230', 'Replaces the Machinery Directive from 20 January 2027'],
            ['Arbobesluit chapter 7', 'Keeps work equipment in use safe, old equipment too'],
            ['Substantial modification', 'Makes the one doing it the manufacturer of the changed machine'],
            ['Assembly of machinery', 'Machines that work together as a whole and need an assessment of their own'],
          ],
          why: 'The regulation is the new rule for new machines, the Arbobesluit covers what already runs, and changing or coupling can make you a manufacturer.',
        },
        {
          q: 'From January 2027 the Machinery Regulation (EU) 2023/1230 applies. Which statements about it are true? Select all that apply.',
          kind: 'all',
          options: [
            'It bans old machines without a CE marking',
            'It applies directly, with the same text across the EU',
            'It is a directive that member states fill in themselves',
            'It adds rules for software and cyber attacks',
            'Machines placed on the market earlier under the directive may stay in use',
          ],
          answers: ['It applies directly, with the same text across the EU', 'It adds rules for software and cyber attacks', 'Machines placed on the market earlier under the directive may stay in use'],
          why: 'A regulation applies directly and adds requirements for software. Machines placed earlier may keep running, but must stay safe as work equipment.',
        },
      ],
      situation: {
        scene: 'At a food plant a supplier offers to raise the speed of a palletising robot by 30% through a software update, “no hardware needed”. Production wants it live before Christmas.',
        ask: 'What do you ask before it goes live?',
        model: 'I’d ask whether the higher speed changes the risk: stopping distances grow, so the light curtain and safety distances may no longer fit. If new protective measures are needed, it can be a substantial modification, and then someone becomes the manufacturer with the full duties. I’d want the supplier and our safety engineer to say in writing who that is, recalculate the distances and validate the safety functions before go-live. Christmas comes after that.',
        rubric: ['Recognises that a software change can alter the risk', 'Raises substantial modification and who becomes the manufacturer', 'Asks for recalculation and validation before go-live'],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why linking or speeding up machines can make the plant the manufacturer.',
      terms: [
        {
          term: 'CE marking',
          def: 'The maker’s declaration that a machine meets the EU safety rules.',
        },
        {
          term: 'Machinery Regulation',
          def: 'EU Regulation 2023/1230, which replaces the Machinery Directive from 20 January 2027.',
        },
        {
          term: 'Work equipment',
          def: 'Any machine, tool or installation used at work; the employer must keep it safe under chapter 7 of the Arbobesluit.',
        },
        {
          term: 'Substantial modification',
          def: 'A change to a machine, physical or digital, not foreseen by the maker, that creates a new hazard or raises a risk and needs new protective measures; whoever makes it becomes the manufacturer.',
        },
        {
          term: 'Assembly of machinery',
          def: 'Machines arranged and controlled to work together as a whole; it needs its own conformity assessment and CE marking.',
        },
      ],
    },
    {
      id: 'eng.safety.incidents',
      gist: 'Report near misses and respond without blame, because punishing reports stops them; look at serious injuries separately, as minor-injury figures say little about them.',
      title: 'Near misses and learning without blame',
      pre: [
        {
          q: 'Heinrich’s 1931 pyramid suggests a fixed ratio between minor and serious accidents. What has later research shown?',
          options: ['The ratio holds everywhere, so fewer cuts mean fewer deaths', 'Minor injuries no longer matter once a site is certified', 'Fewer minor injuries does not mean fewer serious ones', 'Serious accidents are pure chance and cannot be studied'],
          answer: 'Fewer minor injuries does not mean fewer serious ones',
          why: 'Cuts and sprains come from different situations than falls, crushings or explosions. You need to look at the serious ones on their own.',
        },
      ],
      parts: [
        {
          id: 'nearmiss',
          title: 'What a near miss is',
          teach: [
            'A near miss is an event that could have caused harm but didn’t: a pallet falling where, by luck, nobody stood. Reporting near misses gives you lessons for free.\n\nThe Heinrich pyramid (1931): for every serious injury, 29 minor ones and 300 events without injury. Bird later published 1 : 10 : 30 : 600: one serious injury, 10 minor ones, 30 with only property damage, 600 near misses.',
          ],
          why: ['A near miss has the same causes as an accident but costs nobody anything. Reporting it gives you the lesson without the harm.'],
          simpler: ['Think of a roof tile that blows off in a storm and lands next to the pavement. Nobody is hurt, but now you know the tiles are loose. You get the lesson for free, before the next tile does hit somebody.'],
          ask: ['r0'],
        },
        {
          id: 'sif',
          title: 'Serious injury and the limits',
          teach: [
            'The limits: the ratios vary widely, and serious and fatal events often have different causes than cuts and sprains. Safety people call them SIF: serious injuries and fatalities.\n\nBP’s Texas City refinery, where 15 people died in an explosion in 2005, had good figures for personal injuries. So look specifically at what can cause serious harm: released energy, work at height, vehicles, failed isolations.',
          ],
          why: ['Minor and serious injuries come from different situations, such as cutting yourself versus a fall or an explosion. So a low count of cuts says nothing about the risk of deaths, and that needs its own look.'],
          simpler: ['Think of a house where a glass rarely breaks. That says nothing about the gas pipe in the cellar, because a leaking pipe has different causes from a glass slipping out of your hand. That pipe has to be checked separately.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'blame',
          title: 'Learning without blame',
          teach: [
            'Learning without blame. Most incidents involve normal people in a system that made the mistake easy: poor design, time pressure, unclear procedures.\n\nA just culture (James Reason, Sidney Dekker) separates honest mistakes, which you learn from, from reckless behaviour, which has consequences. Punish people for reporting and the reports stop, while the risks stay.',
          ],
          why: ['People who are punished for reporting keep quiet. Then the signals you could have used to improve the system disappear, while the risks stay.'],
          simpler: [
            'Think of a child who spills milk. If the child is scolded, the next puddle gets swept under the cupboard in secret. If the parent says thanks and fetches a cloth, the child reports the next puddle at once. Pouring milk across the room on purpose does bring a consequence.',
          ],
          ask: ['r3'],
        },
        {
          id: 'duty',
          title: 'Reporting duty and counting',
          teach: [
            'Dutch law sets a reporting duty: the employer must report a work accident that causes death, permanent injury or a hospital admission to the Netherlands Labour Authority immediately (Arbowet, article 9).\n\nThe employer also keeps a list of those accidents and of accidents that led to more than three working days of absence. Inside the company: first make the scene safe, also for yourself, help anyone injured, investigate with those involved, fix the system, and share what you learned.',
            'The classic safety number is the lost-time injury: an injury that keeps someone off work after the day it happened. It counts harm after the fact, and it can be gamed by moving injured people to light work.\n\nExperts argue for counting what prevents harm too: near misses reported, actions closed, serious risks fixed.\n\nA sharp question: “Which of our incidents last year could have killed someone, and what did we change after each one?”',
          ],
          why: [
            'The law wants serious accidents to reach the regulator at once, so they can be looked into quickly. A list kept at the company itself keeps the lighter accidents visible too.',
            'A figure that only counts injury after the fact can look better by moving injured people to light work. If you also count what prevents harm, you see the work that gives protection.',
          ],
          simpler: [
            'Think of the logbook of a ship. Every incident goes in it, and after a serious disaster the coastguard is called at once. The lighter incidents stay in the ship’s own book, so the owner can look back later at what happened.',
            'Think of a driving school that only counts how many pupils fail. That measures the damage afterwards. The practice hours and the lessons on right of way, which prevent failing, appear nowhere in the overview.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'example',
          title: 'Forklift at the corner',
          example: {
            kind: 'worked',
            text: 'At a parts manufacturer, a reversing forklift nearly hits a planner at the corner of a warehouse aisle. She reports it. The safety advisor doesn’t ask “who wasn’t paying attention?” but walks the spot with her and the driver.\n\nThey find a blind corner; the racks were moved last month; and the marked walkway takes a long way round, so people take the shortcut. The fixes: a physical barrier, a marked crossing at the corner, a mirror, and the walkway along the shortest route. The planner hears what changed, and the next week two more near misses are reported.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Thanks for reporting it. Let’s go and look at where it happened.”',
      recall: [
        {
          lintOk: 'A breakdown is the other unwanted event people report, easily mixed up with a near miss.', q: 'What is a near miss?',
          hint: 'Look at the word near. What did happen, and what only just did not?',
          options: ['An accident that caused a minor injury, like a cut', 'An event that could have caused harm but didn’t', 'An accident that damaged equipment but hurt nobody', 'A breakdown that stopped production for an hour'],
          answer: 'An event that could have caused harm but didn’t',
          why: 'It carries the same lessons as an accident, without anyone getting hurt. In a near miss things only just ended well; in this lesson damage to equipment counts as harm too.',
        },
        {
          q: 'Why are low minor-injury numbers no proof that serious accidents won’t happen?',
          options: ['Because minor injuries count per department, serious ones per site', 'Because serious accidents often have other causes', 'Because injury figures are not reviewed until a year later', 'Because serious accidents cannot be prevented'],
          answer: 'Because serious accidents often have other causes',
          why: 'The Texas City refinery had good personal injury figures, and still had a major explosion in 2005. Serious risks need their own attention.',
        },
        {
          q: 'Which work accident must an employer in the Netherlands report to the Netherlands Labour Authority immediately?',
          options: ['An accident where the company first aider had to help', 'Death, permanent injury or a hospital admission', 'An accident after which someone is off work for a day or more', 'A fatal accident; reporting the rest is not needed'],
          answer: 'Death, permanent injury or a hospital admission',
          why: 'That is the reporting duty in article 9 of the Arbowet.',
        },
        {
          q: 'A plant says it has a just culture. What does such a culture do with errors?',
          hint: 'Just means fair. Is every mistake the same, or does it matter how someone acted?',
          options: ['It forgives errors so nobody has to feel responsible', 'It learns from honest errors, but acts on recklessness', 'It punishes mistakes to set an example for the crew', 'It hands incidents over to HR, who decide the consequences'],
          answer: 'It learns from honest errors, but acts on recklessness',
          why: 'People keep reporting when honest mistakes aren’t punished, while reckless behaviour is still addressed.',
        },
        {
          q: 'A technician reports that last week a gas cylinder nearly fell off a trolley, in a place where nobody stood. The crew wants to close the report because nothing happened. What is the best response?',
          options: ['Note the report and wait to see whether it happens again', 'Ask the technician why the cylinder was not secured better', 'Walk to the trolley together and look at why the cylinder could fall', 'Send a message about careful handling of gas cylinders'],
          answer: 'Walk to the trolley together and look at why the cylinder could fall',
          why: 'A near miss is a free lesson. Looking at the spot together shows what in the system made the fall possible, without a question of blame.',
        },
      ],
      practice: [
        {
          q: 'You are reading about safety and accidents. What goes with each of these terms?',
          kind: 'match',
          pairs: [
            ['Near miss', 'A pallet falls where nobody stood'],
            ['Heinrich pyramid', 'Fixed ratio from 1931, not a law of nature'],
            ['SIF', 'Serious injuries and fatalities'],
            ['The Texas City refinery (2005)', 'Good injury figures before a major explosion'],
          ],
          why: 'A near miss is a free lesson, the pyramid is a ratio, SIF needs its own attention, and Texas City showed that good injury figures do not say enough.',
        },
        {
          q: 'There has been an incident in the company. In what order do you handle it?',
          kind: 'order',
          items: ['Make the scene safe, also for yourself, and help anyone injured', 'Investigate with those involved what happened', 'Change the system based on what that investigation shows', 'Tell others what has been changed and why'],
          why: 'First make the scene safe (machine off, power off), or more people get hurt; then help the injured at once. You investigate with those who were there, because that shows what has to change in the system. Then you share the lesson.',
        },
      ],
      situation: {
        scene: 'The plant manager of a parts manufacturer wants a big screen at the entrance showing “days without a lost-time injury”, with a team bonus at 100 days. He asks what you think.',
        ask: 'What do you advise?',
        model: 'I’d say I like that he wants safety visible, but a bonus on injury-free days can make people stop reporting, or come to work injured. I’d put on the screen what shows active safety work: near misses reported, actions closed, and progress on the serious risks such as forklifts and lockout. And I’d keep any reward away from the injury count itself.',
        rubric: ['Appreciates the intent to make safety visible', 'Explains how a bonus on injury-free days can hide incidents', 'Proposes measures that show learning and serious risks'],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why near misses matter and why blaming people makes a site less safe.',
      terms: [
        {
          term: 'Near miss',
          def: 'An event that could have hurt someone but didn’t; an early warning you want reported.',
        },
        {
          term: 'Heinrich pyramid',
          def: 'Heinrich’s 1931 ratio of 1 serious to 29 minor injuries to 300 no-injury events; a reason to report near misses, not a law of nature.',
        },
        {
          term: 'SIF',
          def: 'Serious injuries and fatalities: events that need their own analysis, because their causes often differ from minor injuries.',
        },
        {
          term: 'Just culture',
          def: 'Learning from honest mistakes, while reckless behaviour still has consequences.',
        },
        {
          term: 'Reporting duty',
          def: 'Under Arbowet article 9: death, permanent injury or hospital admission must be reported to the Netherlands Labour Authority immediately.',
        },
        {
          term: 'Lost-time injury',
          def: 'A work injury that keeps someone off work after the day it happened; a lagging measure that counts harm afterwards.',
        },
      ],
    },
    {
      id: 'eng.safety.investigate',
      gist: 'Don’t ask who is to blame but why it made sense to those involved; “human error” is where an investigation starts, not where it ends.',
      title: 'Investigating an incident: beyond “human error”',
      pre: [
        {
          q: 'An operator gets his hand caught while clearing a jam. The draft report says: “Cause: human error. Action: retrain.” What is the main weakness?',
          options: ['It gives no date by which the action must be done', 'It names the operator instead of the machine type', 'It was written too quickly after the incident', 'It stops at the person, with the weakest fix'],
          answer: 'It stops at the person, with the weakest fix',
          why: 'Why did reaching in make sense, and why could a hand get caught at all? Retraining sits at the bottom of the hierarchy of controls.',
        },
      ],
      parts: [
        {
          id: 'start',
          title: 'Starting fast',
          teach: [
            'An incident investigation asks what happened, why it made sense to the people at the time, and what in the system has to change. It does not ask who to blame.\n\nStart fast: make the scene safe, also for yourself, help the injured, keep evidence such as photos, machine settings and logbooks, and talk to those involved, ideally within a day, before memories fade. After a serious accident the Netherlands Labour Authority may investigate too; until then, touch the scene as little as possible. Your own investigation runs alongside.',
          ],
          why: ['Anyone who looks for blame after an incident gets silent people. Recording evidence quickly and talking before memories fade keeps the story close to what really happened.'],
          simpler: ['Think of a cellar that has flooded. Whoever takes photos at once of the water level, the wet walls and the drain can show later what happened. Wait a week and everything is cleared up and nobody remembers it well.'],
          ask: ['r4', 'c0'],
        },
        {
          id: 'timeline',
          title: 'Timeline and factors',
          teach: [
            'Build a timeline: what happened, in what order, with what each person saw and knew at each moment. Then look for contributing factors at several levels: the task, the equipment, the work environment and the organisation, such as staffing, planning, pressure and procedures.\n\nThe 5 whys (asking “why?” again and again) and the fishbone diagram, which sorts causes into groups, help here. Stopping at the first “why” usually ends at a person. Keep asking why that person’s action made sense.',
          ],
          why: ['A timeline puts events in order next to what people saw and knew at the time. Only then do you see which task, equipment, surroundings and organisation factors played a part, instead of stopping at the person.'],
          simpler: ['Think of a photo album of a trip. The photos are in the order of the day, with a note on what you saw and thought at the time. Only by paging through the album from the start do you understand why you took a wrong turn that day.'],
          ask: ['r3'],
        },
        {
          id: 'reason',
          title: 'Why it made sense',
          teach: [
            'That question rests on local rationality: people do what makes sense to them, given their goals, knowledge and focus at that moment. Sidney Dekker builds his approach to investigations on it.\n\nThe trap is hindsight bias: once you know the outcome, the warning signs look obvious and the people involved look careless. They didn’t know what you know now. Ask instead: “What did you see, what did you expect, what made this the normal way to work?”',
          ],
          why: ['People act on what seems logical to them at that moment. Anyone who knows the outcome sees the warnings more sharply than those involved did and judges too harshly, so you miss what pushed them that way.'],
          simpler: ['Think of a thriller whose ending you already know. All the clues suddenly look obvious and the characters seem to make foolish choices. But those characters did not know the ending, so their choices simply looked logical at the time.'],
          ask: ['r0', 'r1'],
        },
        {
          id: 'actions',
          title: 'Actions and what goes wrong',
          teach: [
            '“Human error” is where an investigation starts, not where it ends. Actions follow the hierarchy of controls: change the design or the equipment first, procedures and training last. “Retrain the operator” and “remind everyone to be careful” are the weakest actions, and the most common.\n\nClose the loop: each action gets an owner and a date, the people involved hear what changed, and someone checks months later whether the change still works.',
            'Typical failures: the report names a person and a training as the fix, the investigation drags on until nobody remembers, and actions are closed on paper but not on the floor. Experts argue whether a single root cause exists at all; many prefer to name several contributing factors.\n\nA sharp question: “Of the actions from our last ten investigations, how many changed the equipment or the design, and how many were a training or a warning?”',
          ],
          why: [
            'An action that changes the equipment or the design works even when someone is tired or in a hurry. Training and warnings need attention again and again, and are the first to drop away under pressure.',
            'A report that ends at a person changes nothing about the place where the next person stands. An action closed only on paper leaves the situation on the floor the same.',
          ],
          simpler: [
            'Think of a table with a sharp corner in the hallway. A sign saying “watch out” helps for a while, but people forget it when they are in a hurry. Corner guards on the table work even when nobody is thinking about it.',
            'Think of a club that writes down action points after the members’ meeting. If nobody asks next time what came of them, everything sits neatly in the minutes and nothing changes in the clubhouse.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'example',
          title: 'Changing the blade',
          example: {
            kind: 'worked',
            text: 'At a parts manufacturer a technician cuts his hand changing a blade on a slitting machine, which cuts wide coils into strips. First draft report: “Did not wear cut-resistant gloves. Action: retrain.”\n\nThe investigator builds a timeline with him. It was the third changeover that shift; the gloves in the cabinet were the wrong size; changing the blade needs two hands and a hook, missing for weeks; the night shift does it the same way.\n\nContributing factors: a missing tool, wrong gloves, time pressure from three changeovers. Actions: a sheath covering the blade during changes, the hook on a shadow board, gloves in all sizes, a look at why there are three changeovers. Retraining drops off the list.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What safety engineers say: “Don’t ask why he did something stupid. Ask why it made sense to him at that moment.”',
      recall: [
        {
          q: 'In an accident investigation the term local rationality comes up. What does it mean?',
          hint: 'Afterwards the choice looks strange. What did the person know and want at that moment?',
          options: ['People act on what makes sense to them at the time', 'A department sets its own safety rules and targets', 'Rules are adapted to local and national law', 'Investigations are done by local staff on site'],
          answer: 'People act on what makes sense to them at the time',
          why: 'Understanding why an action made sense shows what in the system pushed people that way.',
        },
        {
          q: 'What is hindsight bias in an investigation?',
          hint: 'Mind the word hindsight. Compare what you have on the table now with what the people had then.',
          options: ['Looking at what happened in the last hour', 'Questioning the witnesses in a different order', 'Seeing signs as obvious once you know the outcome', 'Writing the report before the timeline is finished'],
          answer: 'Seeing signs as obvious once you know the outcome',
          why: 'The people involved did not know the outcome. Judging them by what you know now hides the real causes.',
        },
        {
          q: 'A mechanic cut himself while changing a blade. The investigation yields four possible actions. Which is the strongest?',
          options: ['A fixed holder that keeps the blade covered', 'Retraining everyone on the safe method for the task', 'A poster reminding people to be careful', 'A talk with the mechanic about his attention'],
          answer: 'A fixed holder that keeps the blade covered',
          why: 'It changes the equipment, so it works whatever people do. Training and posters are weaker; blame is no fix.',
        },
        {
          lintOk: '"The inspectorate wants a template" is a believable administrative reason for a timeline.', q: 'Why build a timeline before looking for causes?',
          hint: 'A cause has to fit what happened when. What do you need in order to see that?',
          options: ['The inspectorate requires a fixed report template', 'It points to the last event as the cause', 'It shows who left the procedure, and when', 'It shows what people saw and knew, in order'],
          answer: 'It shows what people saw and knew, in order',
          why: 'Causes only make sense against what people knew at each moment, not against what you know now. If you look for who deviated or stop at the last event, you miss why it seemed logical.',
        },
        {
          q: 'After a serious accident the Labour Authority has released the scene. The plant wants to clear up and produce again. What must be arranged first for your own investigation?',
          options: ['The people involved have already signed the draft report', 'The insurer has assessed the size of the damage', 'The Labour Authority has finished its own report', 'Photos, machine settings and logbooks have been recorded'],
          answer: 'Photos, machine settings and logbooks have been recorded',
          why: 'Evidence disappears once the scene is cleared. Your own investigation runs alongside the inspectorate’s, so do not wait for its report. Until the inspector has been, you touch the scene as little as possible.',
        },
        {
          q: 'A cleaner was hit by a closing roller door at night. The draft report says “walked through without looking”. Which question moves the investigation forward?',
          options: ['How often has this cleaner been reminded before to look when walking through?', 'Why was walking under that door the normal route, and why was it closing then?', 'Which sanction fits the injury the cleaner suffered?', 'Who wrote the rule about looking before crossing the door?'],
          answer: 'Why was walking under that door the normal route, and why was it closing then?',
          why: 'The investigation looks for why the action made sense at the time. That points to the route, the door timing and the work pressure in the system, not to a warning or a sanction.',
        },
      ],
      practice: [
        {
          q: 'There has been a serious accident and you are helping to investigate it. In what order does that go?',
          kind: 'order',
          items: ['Make the scene safe, also for yourself, and help the injured', 'Keep the evidence and hear those involved, ideally within a day', 'Put what you saw and heard on a timeline', 'Search that timeline for factors in the task, machine and organisation'],
          why: 'First make the scene safe (machine off, power off), or more people get hurt; then help the injured at once. Then you record evidence and talk to people before memories fade. From that you build a timeline, and it shows which factors played a part.',
        },
        {
          q: 'The investigation of an accident is nearly done. Which points belong to closing it properly? Select all that apply.',
          kind: 'all',
          options: [
            'A poster that reminds people to be careful counts as a strong action',
            'An action gets an owner and a date',
            'The report names the person who did the action as the cause',
            'The people involved hear what has changed',
            'Months later somebody checks whether the change still works',
          ],
          answers: ['An action gets an owner and a date', 'The people involved hear what has changed', 'Months later somebody checks whether the change still works'],
          why: 'The loop is closed with an owner and a date, feedback to those involved and a check later. Posters and a person as the cause are the weakest outcomes.',
        },
      ],
      situation: {
        scene: 'At a grid operator a cable jointer touched a cable he believed was dead. It was live: he had tested the wrong cable, because the switching programme listed the wrong cable number. His gloves saved him. The manager wants a short report “so we can move on”: wrong cable, retrain.',
        ask: 'What do you advise?',
        model: 'I’d say this was a near miss that could have killed someone, so it deserves a proper investigation, not a one-liner. The questions are how a wrong number got into the switching programme and past the checks, and why the cable on site couldn’t be identified for certain. I’d ask the IV, the jointer and the planner to build the timeline together, and look for fixes in the system, such as cable labelling and a second check of the programme.',
        rubric: ['Treats it as a serious near miss, not a closed case', 'Asks how the error got past the system’s checks', 'Proposes a joint timeline and fixes in the system'],
      },
      sayIt: 'Explain to a supervisor in 60 seconds why “human error” is where an investigation starts, not where it ends.',
      terms: [
        {
          term: 'Incident investigation',
          def: 'The structured search for what happened, why it made sense at the time and what in the system must change.',
        },
        {
          term: 'Timeline',
          def: 'The order of events, moment by moment, with what each person saw and knew.',
        },
        {
          term: 'Contributing factor',
          def: 'A condition in the task, equipment, environment or organisation that helped the incident happen.',
        },
        {
          term: 'Local rationality',
          def: 'People do what makes sense to them, given their goals, knowledge and focus at the time.',
        },
        {
          term: 'Hindsight bias',
          def: 'Seeing warning signs as obvious once you know the outcome.',
        },
      ],
    },
    {
      id: 'eng.safety.indicators',
      gist: 'LTIF looks backward and jumps around at small numbers; use leading indicators tied to serious risks, and do not tie a bonus to the LTIF.',
      title: 'Safety indicators: LTIF, leading indicators and Campbell’s law',
      pre: [
        {
          q: 'A site pays a team bonus for every month without a lost-time injury. What is the main risk?',
          options: ['Injuries and near misses stop being reported', 'The bonus ends up costing more than the injuries', 'Teams compete too hard on production', 'The bonus is too small to influence behaviour'],
          answer: 'Injuries and near misses stop being reported',
          why: 'The number improves while the risks stay. The plant loses its early warnings.',
        },
      ],
      parts: [
        {
          id: 'lagging',
          title: 'Lagging figures',
          teach: [
            'The most quoted safety figure is LTIF, the lost-time injury frequency: lost-time injuries per million hours worked. LTIF = lost-time injuries × 1,000,000 ÷ hours worked. US firms often use TRIR, the total recordable incident rate: recordable injuries, those needing more than first aid, with or without time off, × 200,000 ÷ hours worked; 200,000 hours is about 100 full-time people for a year.\n\nBoth are lagging indicators: they measure the result after the fact.',
          ],
          why: ['A figure per hour worked makes plants of different sizes comparable. It only counts what has already happened, so it measures the result and not what you can do about it.'],
          simpler: ['Think of a school report at the end of the year. The marks show how the year went, but you can no longer change anything about it. They do not tell you what to do next month.'],
          ask: ['r0', 'r1'],
        },
        {
          id: 'shaky',
          title: 'Why they are shaky',
          teach: [
            'At plant level these rates are shaky. A site of 250 people works roughly 400,000 hours a year; one injury more or less moves its LTIF by 2.5. Small numbers jump around, so a record year can be luck.\n\nAnd they mostly count minor injuries. So a low LTIF says little about the risk of serious injuries and fatalities, the SIF. Texas City had good figures.',
          ],
          why: ['With few hours and few accidents, the outcome shifts a lot with each accident. So a good year can be luck, and injuries that are minor say little about serious ones.'],
          simpler: ['Think of the weather on a random day. A rainy day in a dry month says nothing about the climate. With few measurements the average jumps all over the place, and a sunny weekend can be pure luck.'],
          ask: ['r4'],
        },
        {
          id: 'leading',
          title: 'Leading indicators',
          teach: [
            'A leading indicator moves before the result and points to what to do. In safety: near misses reported, LMRAs after which work was stopped, safety walks done and what they found, investigation actions closed on time, degraded barriers fixed within a week, interlocks tested.\n\nGood ones are tied to the serious risks and measure quality, not just counts: “interlocks tested and working” beats “toolbox talks held”.',
          ],
          why: ['A leading indicator measures what you do before anything goes wrong, such as tested safeguards. That shows whether the protection against serious risks works, while it still costs nobody anything.'],
          simpler: ['Think of your teeth. The number of cavities only shows when it has gone wrong, but whether you brush daily and clean between your teeth can be seen beforehand. You can act on that before the dentist has to do anything.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'gaming',
          title: 'Campbell’s law at work',
          teach: [
            'Campbell’s law bites hard in safety. Tie a bonus to LTIF and people hide injuries or send the injured back on light work. In a 2012 memo OSHA, the US workplace safety regulator, warned that incentives whose loss would stop a reasonable worker from reporting an injury can be unlawful discrimination under US law.\n\nLeading indicators get gamed too: a near-miss target brings trivial reports, a walk target brings walks without talks. Reward the learning, not the number.',
            'What you see: an LTIF chart at the entrance, a safety cross on the team board (a calendar shaped like a cross, each day green or red), and in better plants a short set of leading indicators reviewed weekly. Experts argue whether to drop LTIF at site level; many keep it for comparison but stop setting targets on it.\n\nA sharp question: “Which of our safety indicators would warn us before someone gets seriously hurt?”',
          ],
          why: [
            'Once a number decides rewards, it is smarter to improve the number than the work. So reports disappear or turn trivial, and the question of what you learn stays unanswered.',
            'A graph at the entrance mostly shows the past. A short set of leading indicators that comes round weekly gives the crew a chance to adjust before the figure gets worse.',
          ],
          simpler: [
            'Think of a call centre where staff are rewarded for short calls. Soon they put the phone down while the customer still has questions. The figure looks wonderful, but the work has got worse.',
            'Think of the dashboard of a motor boat. The fuel gauge shows how much is still to come, the logbook of the previous trip only what has been. Anyone who wants to sail ahead mostly looks at the gauges.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'example',
          title: 'A bonus and falling reports',
          example: {
            kind: 'faded',
            text: 'A plant of 180 people worked 300,000 hours last year and had 3 lost-time injuries. This year, with the same hours, it had 1. Management wants to announce that safety improved by two thirds and pay the safety bonus. Meanwhile near-miss reports fell from 140 to 60.',
            ask: 'The LTIF falls from about 10 to about 3.3. What would you tell management?',
            reveal: 'The difference is three accidents against one. With numbers this small the drop can be chance. The fall in near-miss reports is the warning sign: it may mean people stopped reporting, perhaps because of the bonus. I’d hold the announcement, find out why reporting fell, and move any reward away from injury counts towards leading indicators on the serious risks.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What safety managers say: “LTIF tells me how last year went. I want to know what’s about to go wrong.”',
      recall: [
        {
          q: 'A group report puts two plants in order of their number of lost-time injuries. The large plant scores worse than a small workshop. How should the two be compared fairly?',
          options: [
            'Per hour worked, since that shows for how long people were at risk there',
            'Per opening hour, since a site that opens longer has more chances for harm',
            'Per euro of turnover, since income is what both plants are there to earn',
            'Per plant, since a count of real injuries is a fact and a rate is an estimate',
          ],
          answer: 'Per hour worked, since that shows for how long people were at risk there',
          hint: 'Think about what differs between the two sites besides the injuries.',
          why: 'A rate sets the injuries against the hours people worked, so a large crew and a small one can be compared. The raw count says more about the size of the crew than about how safe the work is. Opening hours and turnover do not measure how long people were exposed.',
        },
        {
          q: 'TRIR and LTIF are two figures for injuries per hour worked. What does the TRIR count differently from the LTIF?',
          hint: 'Look at the letters: the R in TRIR and the LT in LTIF. Which injuries fall under each?',
          options: ['The TRIR counts near misses instead of injuries', 'The TRIR counts injuries per year, the LTIF per quarter', 'The TRIR also counts injuries without lost time', 'The TRIR counts the hours of the crew who got hurt'],
          answer: 'The TRIR also counts injuries without lost time',
          why: 'The TRIR counts recordable injuries that need more than first aid, with or without lost time. The LTIF only counts injuries that cause lost time.',
        },
        {
          q: 'Which is the best leading indicator for the risk of a press crushing someone?',
          options: ['LTIF of the press department', 'Number of toolbox talks held on press safety this year', 'Share of press interlocks tested and working', 'Days since the last injury'],
          answer: 'Share of press interlocks tested and working',
          why: 'It measures whether the barrier against that serious risk works, before anyone gets hurt.',
        },
        {
          q: 'The management team gives site directors a bonus when the number of accidents causing time off per hour worked (the LTIF) falls. What is then most likely to happen?',
          options: ['LTIF becomes a more accurate measure over time', 'Serious accidents will drop faster', 'Sites will report more honestly, because LTIF now counts', 'Injuries get hidden, because that keeps the figure low'],
          answer: 'Injuries get hidden, because that keeps the figure low',
          why: 'The more a number decides rewards, the more it is corrupted and the more it bends the work it watches. This is known as Campbell’s law.',
        },
        {
          q: 'A site has had few accidents causing time off per hour worked for years: a low LTIF. What does that say about the risk of fatal accidents there?',
          options: ['Little, because the LTIF mostly counts minor injuries', 'That risk is small, because the figures are good', 'That risk is as small as at a site with more accidents', 'That risk falls by itself as long as the LTIF keeps falling'],
          answer: 'Little, because the LTIF mostly counts minor injuries',
          why: 'The Texas City refinery had good figures for personal injuries and still suffered a major explosion in 2005. Serious risks need their own indicators.',
        },
        {
          q: 'A department of thirty people had no lost-time injuries for two years. What is the wisest conclusion?',
          options: [
            'The department demonstrably works more safely than the rest of the plant',
            'The department can hand its safety budget to other departments',
            'Zero can be luck here, so also look at what warns in advance',
            'There is no reason to keep having near misses reported there',
          ],
          answer: 'Zero can be luck here, so also look at what warns in advance',
          why: 'Small numbers jump around, so zero says little. Leading indicators, figures that warn in advance, show whether the protection really works.',
        },
      ],
      practice: [
        {
          q: 'Leading indicators are a kind of safety figure for a plant. Which of these are leading ones? Select all that apply.',
          kind: 'all',
          options: ['Lost-time injuries per hour worked in the department', 'Near misses reported', 'Injuries needing more than first aid, per hour worked', 'Safeguards tested and in order', 'Investigation actions closed on time'],
          answers: ['Near misses reported', 'Safeguards tested and in order', 'Investigation actions closed on time'],
          why: 'Leading indicators move before the result and show what you are doing. LTIF and TRIR count the injury afterwards.',
        },
        {
          q: 'A company rewards people on safety figures. Which effect goes with which target or bonus?',
          kind: 'match',
          pairs: [
            ['A bonus for few lost-time injuries', 'Injuries are hidden or put on light work'],
            ['A target on the number of near misses reported', 'Reports of trivial things'],
            ['A target on the number of safety walks', 'Walks without a real talk'],
          ],
          why: 'The more a number decides rewards, the more it gets gamed. Leading indicators get distorted too, so reward the learning.',
        },
      ],
      situation: {
        scene: 'The plant manager of a parts manufacturer asks you to design a safety dashboard for the monthly meeting. His draft has three tiles: LTIF, TRIR and “days without accident”.',
        ask: 'What do you propose?',
        model: 'I’d keep LTIF as one lagging figure, without a target or bonus on it, and drop “days without accident”, which mostly rewards silence. Next to it I’d put three or four leading indicators tied to our serious risks: lockout audits passed, interlocks tested and working, degraded barriers fixed within a week, investigation actions closed on time. Plus one quality check: a sample of near-miss reports and what changed after them.',
        rubric: ['Keeps a lagging figure but without targets or bonus', 'Adds leading indicators tied to the serious risks', 'Measures the quality of learning, not just counts'],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why a low LTIF does not prove the plant is safe.',
      terms: [
        {
          term: 'LTIF',
          def: 'Lost-time injury frequency: lost-time injuries × 1,000,000 ÷ hours worked.',
        },
        {
          term: 'TRIR',
          def: 'Total recordable incident rate: recordable injuries × 200,000 ÷ hours worked; the common US measure.',
        },
        {
          term: 'Lagging indicator',
          def: 'Measures the result after the fact, like on-time delivery last month.',
        },
        {
          term: 'Leading indicator',
          def: 'Moves before the result and points to what to do, like materials ready before the start.',
        },
        {
          term: 'Campbell’s law',
          def: 'The more a number is used for important decisions, the more it is corrupted and the more it distorts the work it monitors (Campbell, 1979).',
        },
      ],
    },
    {
      id: 'eng.safety.culture',
      gist: 'Safety-II studies how normal work usually succeeds, alongside Safety-I; learn from the gap between the procedure and how the job really goes.',
      title: 'Safety culture: Safety-II, work as done and the culture ladder',
      pre: [
        {
          lintOk: 'Looking at careful employees is the behaviour-based view of safety, a real rival to Safety-II.', q: 'Safety-II is a way of looking at safety, from Erik Hollnagel. What does it mainly study?',
          hint: 'Safety-I looks at what goes wrong. What else happens on an ordinary working day that you could study?',
          options: ['The accidents that had the most serious outcome', 'The differences between the procedures of two departments', 'How normal work goes right under varying conditions', 'The personality traits of employees who are careful'],
          answer: 'How normal work goes right under varying conditions',
          why: 'Safety-II looks at everyday work and how people adapt to make it succeed, alongside learning from failures.',
        },
      ],
      parts: [
        {
          id: 'safety2',
          title: 'Safety-I and Safety-II',
          teach: [
            'Traditional safety, which Erik Hollnagel calls Safety-I, defines safety as few things going wrong: count the accidents, find the causes, add barriers and rules. In Safety-I and Safety-II (2014) he adds Safety-II: safety as the ability to succeed under varying conditions, so that as many things as possible go right.\n\nSafety-II studies normal work: how people adapt every day to missing parts, time pressure and odd faults, and mostly succeed. It adds to Safety-I; it does not replace it.',
          ],
          why: ['Learning only from what goes wrong leaves out the many times the work did succeed. If you also look at how people adjust and succeed day by day, you learn what keeps things safe.'],
          simpler: ['Think of a football match. You can count the goals against, but you can also study how the defence usually stops attacks. The ways of looking complete each other, and you do not sack the keeper because the defence plays well.'],
          ask: ['r3'],
        },
        {
          id: 'gap',
          title: 'Work as it really goes',
          teach: [
            'The gap between work-as-imagined, how planners, managers and procedures think the work goes, and work-as-done, how it is really done, is normal. A procedure nobody can follow on a night shift is not a discipline problem; it is a design problem. Skipping a safety step stays unacceptable: find out which risk the step controlled, and fix the step.\n\nLearning teams ask crews how a job really goes, before anything goes wrong. For a Lean consultant this is familiar ground: it is the gemba, applied to safety.',
          ],
          why: ['A procedure describes work as it was imagined, while practice varies with tools, time and disturbances. The gap is therefore normal and often points to a design problem you can solve with the crew.'],
          simpler: ['Think of a lawn with a paved path along the edge and a bare track trodden across the grass. The track shows where people really walk, so the path does not fit their route. Look at the route and fix the design, instead of blaming walkers. If the shortcut crosses a danger, fence that part off first.'],
          ask: ['r0', 'c0'],
        },
        {
          id: 'ladder',
          title: 'The culture ladder',
          teach: [
            'Patrick Hudson’s safety culture ladder, which grew out of the oil and gas industry, has five rungs: pathological (who cares, as long as we’re not caught), reactive (safety matters after an accident), calculative (systems, audits and lots of numbers), proactive (working on problems before they happen) and generative (safety is how we work).\n\nIt is a good conversation tool; the Dutch Safety Culture Ladder certification uses similar rungs. Experts warn it is not a validated measurement: one department can be calculative and the next reactive.',
          ],
          why: ['A ladder with rungs makes the talk about culture concrete: where are we, and what is the next rung? It is not a measurement, because departments can stand on different rungs.'],
          simpler: ['Think of learning a foreign language. You start with no words, then you react to what happens to you, later you explain it with rules, and in the end you think in it. That ladder is handy to talk about, but not a precise test.'],
          ask: ['r1', 'c1'],
        },
        {
          id: 'repair',
          title: 'Repair, trust and leaders',
          teach: [
            'Sidney Dekker contrasts retributive and restorative just culture. Retributive asks: which rule was broken, by whom, and what is the consequence? Restorative asks: who was hurt, what do they need, and whose job is it to meet that need? The people who made the mistake are often among the hurt.\n\nNone of this works without psychological safety, the shared belief that people can admit mistakes and disagree without being punished. You build it by thanking people for bad news instead of punishing it.',
            'ISO 45001 asks top management to lead on safety and to consult and involve workers, which fits all of this; a certificate alone creates no culture. Typical failures: a culture survey every two years with no follow-up, Safety-II used as an excuse to drop barriers, and leaders who say “stop the work” but praise the crew that didn’t.\n\nExperts argue how new Safety-II really is. A sharp question: “What did we learn this month from work that went right?”',
          ],
          why: [
            'Asking who was hurt and what they need keeps those involved in the conversation. Without the feeling that you may say it, people do not report mistakes and you do not see the problems.',
            'A certificate shows that a system exists, but not how people choose under pressure. Leaders who say one thing and reward the opposite teach the floor what really counts.',
          ],
          simpler: [
            'Think of a broken window in the clubhouse. You can ask who kicked the ball, but you can also ask who is now left in the cold and what is needed to repair the window. That question keeps the kicker in the conversation.',
            'Think of a hotel with many stars on the front. The stars say that facilities exist, not whether breakfast was good this morning. If you only look at the sign, you miss what the guests really experience.',
          ],
          ask: ['r2'],
        },
        {
          id: 'example',
          title: 'Fourteen steps, eleven done',
          example: {
            kind: 'faded',
            text: 'At a grid operator the procedure for replacing a fuse in a distribution substation has 14 steps. Crews tell a learning team they do 11: three steps need a tool that only one van carries, so they skip them and compensate with extra care. Nobody has been hurt in years. Management’s first reaction: a campaign on following procedures.',
            ask: 'Which approach would you suggest instead, and what would a restorative response to the gap look like?',
            reveal: 'Treat the gap as information about work-as-done: find out which three steps are skipped, which risk each one controls, and what would make them doable, such as the tool in every van or a redesigned step. Rewrite the procedure with the crews, so the written version matches what can safely be done. No blame for the crews who told you; thank them, because they made the gap visible. A campaign alone would push the gap out of sight.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What safety leaders say: “Tell me how the job really goes. I’d rather know the gap than pretend it isn’t there.”',
      recall: [
        {
          q: 'An auditor reads the procedure and sees the operator work differently. What is work-as-done then?',
          hint: 'Translate the word done. Which of the two things the auditor looks at do you then think of?',
          options: ['How the work is really done on the floor', 'How the procedure says the work should go', 'How the planner estimated the work in hours', 'How the auditor scored the work last year'],
          answer: 'How the work is really done on the floor',
          why: 'Work-as-imagined is the procedure and the plan; the gap between the two is where learning starts.',
        },
        {
          q: 'Hudson’s ladder describes five levels of safety culture in a company. On which rung does a company collect lots of data and audits, without always proving their effect?',
          options: ['Reactive', 'Generative', 'Calculative', 'Pathological'],
          answer: 'Calculative',
          why: 'Reactive acts after accidents; proactive and generative work ahead of problems; pathological doesn’t care.',
        },
        {
          q: 'After an incident with damage, a plant wants to respond in a restorative way (restorative just culture). Which question belongs to that?',
          hint: 'Restorative comes from restoring. What would such a question be aimed at?',
          options: ['Which rule was broken, and by whom?', 'What penalty fits the seriousness of the damage?', 'Which department pays for the damage?', 'Who was hurt, and what do they need?'],
          answer: 'Who was hurt, and what do they need?',
          why: 'Rules broken and sanctions are retributive questions. Restorative looks at harm, needs and obligations.',
        },
        {
          q: 'A manager wants to drop a few barriers, measures that stop an accident. “Safety-II says people adapt anyway.” What is wrong with that?',
          hint: 'People who adapt catch a lot. Ask yourself what happens on the day they cannot.',
          options: ['Safety-II comes on top, and barriers are still needed', 'Nothing: adapting people make barriers unnecessary', 'Safety-II is meant for aviation and hospitals', 'Barriers can be dropped after an ISO audit'],
          answer: 'Safety-II comes on top, and barriers are still needed',
          why: 'Hollnagel presents the two as complementary. Learning from what goes right is no reason to remove protection.',
        },
        {
          q: 'A plant holds an ISO 45001 certificate for safe work. Management says: stop when there is danger. Yet it keeps praising the crew that carries on. What does that say?',
          options: ['The culture is in order, because the certificate exists', 'A certificate alone does not make a culture; practice counts', 'The crews took the call too literally', 'The certificate should be reviewed more often by an auditor'],
          answer: 'A certificate alone does not make a culture; practice counts',
          why: 'Leaders who ask for stopping but praise carrying on teach the crew what really counts. The system on paper does not change that.',
        },
      ],
      practice: [
        {
          q: 'Which statements about the gap between procedure and practice are right?',
          kind: 'all',
          options: ['The gap shows which people work carelessly', 'The gap is normal', 'A procedure nobody can follow on the night shift is a design problem', 'A campaign to follow the procedure closes the gap', 'Learning teams ask crews how a job really goes, before anything goes wrong'],
          answers: ['The gap is normal', 'A procedure nobody can follow on the night shift is a design problem', 'Learning teams ask crews how a job really goes, before anything goes wrong'],
          why: 'Work-as-done normally differs from work-as-imagined. Such a gap is a design problem and a source to learn from, not a reason for punishment or a campaign.',
        },
        {
          q: 'Hudson’s ladder is a model of safety culture in a company. Which attitude or way of working goes with each rung?',
          kind: 'match',
          pairs: [
            ['Pathological', 'Who cares, as long as we are not caught'],
            ['Reactive', 'Safety matters after an accident'],
            ['Calculative', 'Systems, audits and lots of numbers'],
            ['Proactive', 'Working on problems before they happen'],
          ],
          why: 'Each rung has its own attitude: from caring little, through reacting and measuring, to looking ahead. Generative, where safety is how we work, comes above these.',
        },
      ],
      situation: {
        scene: 'You run a Lean programme at a parts manufacturer. On a gemba walk an operator quietly tells you that the official lockout sheet for his machine misses an air tank, and that everyone bleeds it “their own way”. He asks you not to mention his name: last year a colleague got a warning after reporting a problem.',
        ask: 'What do you do?',
        model: 'I’d thank him and keep his name out of it. The missing air tank is a serious gap, so I’d raise it today with the maintenance lead as something I saw on my walk, and ask for the sheet to be checked and fixed before the next lockout. Separately, the fear he describes is the bigger finding: I’d tell the plant manager, without names, that people don’t feel safe to report, and suggest how leaders respond to bad news as a first fix.',
        rubric: ['Protects the reporter and still gets the hazard fixed fast', 'Treats the fear of reporting as a finding in itself', 'Takes it to leadership with a concrete first step'],
      },
      sayIt: 'Explain to a management team in 60 seconds what Safety-II adds to traditional safety, without dropping any barriers.',
      terms: [
        {
          term: 'Safety-II',
          def: 'Hollnagel’s view of safety as the ability to succeed under varying conditions, studying why normal work goes right; it adds to Safety-I.',
        },
        {
          term: 'Work-as-done',
          def: 'How the work is really done, as opposed to work-as-imagined in plans and procedures.',
        },
        {
          term: 'Safety culture ladder',
          def: 'Hudson’s five rungs: pathological, reactive, calculative, proactive, generative; a conversation tool, not a precise measurement.',
        },
        {
          term: 'Restorative just culture',
          def: 'Dekker’s version of just culture that asks who was hurt, what they need and whose job it is to meet that need.',
        },
        {
          term: 'Psychological safety',
          def: 'The shared belief that people can admit mistakes and disagree without being punished for it (Edmondson).',
        },
      ],
    },
  ],
};
