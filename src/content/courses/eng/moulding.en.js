// eng.moulding (EN): Injection moulding: the machine, cycle time, materials, defects, process window, tooling.
export default {
  lessons: [
    {
      id: 'eng.moulding.machine',
      gist: 'An injection moulding machine has an injection unit that melts and a clamp unit that holds the mould shut; too little clamp force gives flash.',
      film: 'eng.moulding.machine',
      figure: 'eng.moulding.screw',
      title: 'The moulding machine',
      pre: [
        {
          q: 'A moulding machine is called “a 250-tonne machine”. What do the 250 tonnes refer to?',
          options: ['The weight of the machine', 'The most plastic it can inject at once, in kilos', 'The force that holds the mould shut', 'The pressure with which the plastic is injected'],
          answer: 'The force that holds the mould shut',
          why: 'Machines are sized by clamp force: the force that keeps the two halves of the mould closed against the pressure of the molten plastic.',
        },
      ],
      parts: [
        {
          id: 'halves',
          title: 'Two halves: injecting and clamping',
          teach: [
            'An injection moulding machine, a moulding press for short, makes plastic parts by squirting molten plastic into a steel mould and letting it set. It has two halves.\n\nThe injection unit melts the plastic. Granules, rice-sized plastic pellets, drop from the hopper, a funnel on top, into the barrel: a heated steel tube with heater bands around it. Inside turns the screw, a thick steel auger like the one in a meat grinder, which melts, mixes and pushes the plastic forward.',
            'The clamp unit holds the mould: a steel block with the shape of the part cut into it, split in two halves. One half is bolted to the fixed platen, a thick steel plate. The other sits on the moving platen, which moves along four tie bars, thick steel columns at the corners.\n\nSo the machine is a large, precise press with a heated syringe on one side. Older hydraulic presses hiss and hum; modern all-electric ones mostly whir.',
          ],
          why: [
            'Plastic has to turn liquid first and then set again in a closed mould. The screw and the heater bands melt it in the injection unit, and the mould gives it its shape: two separate jobs.',
            'The melt presses on the mould at high pressure and wants to push the halves apart. That is why the clamp unit is a heavy press with four sturdy columns that keep the moving plate straight and the mould shut.',
          ],
          simpler: [
            'Think of a glue gun. A stick of glue melts inside it, and when you squeeze the trigger the hot glue is pushed out through the tip. A moulding machine does the same with granules, and injects the melt into a steel mould.',
            'Think of a waffle iron. You close it and keep it shut while the batter spreads through the iron. If the batter pushes too hard, it leaks along the edge. The clamp unit keeps the mould closed in the same way.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'shot',
          title: 'One cycle: the shot',
          teach: [
            'One cycle, a shot, has six steps. The mould closes. The screw moves forward like a plunger and pushes the melt, the molten plastic, through the gate, a small opening, into the cavity, the part-shaped hollow (injection). It keeps pushing to pack in extra plastic as the part shrinks (holding pressure), until the gate freezes: the plastic in it sets.\n\nThe part cools while the screw turns back and doses, measures out, the next shot. The mould opens, ejector pins (steel rods) push the part out. Repeat.',
          ],
          why: [
            'Plastic shrinks as it cools, and at the gate it freezes first. Until then the screw keeps pushing in melt to fill the shrinkage; after that nothing can get into or out of the cavity.',
          ],
          simpler: [
            'Think of pouring a candle. The wax is hot and liquid, and as it cools it sinks and leaves a dip around the wick. If you pour in a little more, the surface stays full.',
          ],
          ask: ['r1', 'r2', 'c1'],
        },
        {
          id: 'force',
          title: 'Clamp force and flash',
          teach: [
            'Machines are sized by clamp force in tonnes: the force holding the halves shut. The melt pushes them apart at hundreds of bar; 1 bar is about 1 kg per cm², so 400 bar on 1 cm² is 0.4 tonne.\n\nRule of thumb: typically 0.3 to 0.6 tonne per cm² of projected area, the part’s shadow seen from the press direction, depending on the plastic. Too little force and the mould opens a hair at the parting line, where the halves meet: plastic leaks out as flash, a thin fin.',
          ],
          why: [
            'The melt pushes on every square centimetre of the cavity with hundreds of bar. Together that is a force that pushes the mould halves apart, and only when the clamp force is larger does the parting line stay closed.',
          ],
          simpler: [
            'Think of a pan of steaming soup. A light lid is lifted by the steam and it hisses along the rim. A heavy lid stays shut. Clamp force keeps the mould shut against the pressure from the inside in the same way.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'planning',
          title: 'Which mould on which press',
          teach: [
            'The mould is the expensive, part-specific bit; the machine is generic. One press runs many moulds, so a moulding shop plans with two lists: each press’s tonnage (clamp force) and size, and which moulds fit on which presses. A mould that fits only one press makes that press a bottleneck.\n\nEngineers argue about the match: a press that is too big wastes energy and costs a higher hourly rate, one too small gives flash. A good question: “Which presses is this mould approved for, and why?”',
          ],
          why: [
            'A mould is made for one product and only fits presses of the right size and force. A press runs many moulds, so that list decides where an order can run and where it has to wait.',
          ],
          simpler: [
            'Think of a railway station with platforms. A long train only fits some platforms. If many long trains are waiting, that platform becomes the bottleneck, even when the other platforms are empty.',
          ],
          ask: ['r5'],
        },
        {
          id: 'housing',
          title: 'An ABS housing',
          example: {
            kind: 'worked',
            text: 'A housing has a projected area of 15 × 20 cm = 300 cm². It is ABS, a stiff plastic used for housings, with normal walls, so the engineer uses 0.4 tonne per cm²: 300 × 0.4 = 120 tonnes.\n\nA 2-cavity mould, with two part-shaped hollows so two parts per shot, doubles the area to 600 cm², so 240 tonnes. With a margin of about 10 to 20%, the mould goes on a 280- or 300-tonne press, not on the 200-tonne press that happens to be free.',
          },
          film: true,
          ask: ['r6'],
        },
      ],
      said: 'What engineers say: “That tool is flashing on the 200-tonner. Move it to the 300, it needs the tonnage.” (Tool is shop talk for mould; flashing means it makes flash.)',
      recall: [
        {
          q: 'One mould makes a square picture frame, another a closed square lid with the same outer size, plastic and wall thickness. The frame is just a narrow rim around a big hole. How do the clamp forces they need compare?',
          options: ['The same: the outer size is equal, so both cast the same shadow in the press', 'Less for the frame: it is far lighter, and weight sets the force that is needed', 'More for the frame: the melt also pushes sideways on its extra inner edges', 'Less for the frame: no melt pushes in the opening, where the steel halves meet'],
          answer: 'Less for the frame: no melt pushes in the opening, where the steel halves meet',
          why: 'What counts is the area where melt presses in the press direction. Inside the opening the two steel halves meet, so no melt pushes them apart there, and walls that are pushed sideways do not open the mould.',
        },
        {
          q: 'An injection moulding press shoots molten plastic into a mould. Once the mould is almost full, the holding pressure phase begins. What happens then?',
          hint: 'What does plastic do as it cools in the mould, and what must the screw still do then?',
          options: ['The screw keeps pushing while the part shrinks', 'The mould opens a little to let air out', 'The screw turns back to dose the next shot', 'The ejector pins push the part out'],
          answer: 'The screw keeps pushing while the part shrinks',
          why: 'Plastic shrinks as it cools. Without extra pressure you get dents and the part ends up too small. So the screw pushes in more melt, until the narrow entrance of the cavity (the gate) has frozen shut. After that nothing more can get in.',
        },
        {
          q: 'In an injection moulding press a turning screw melts the plastic for the next part and measures out the amount. When does it do that?',
          options: ['After the last part is ejected', 'While the mould closes again', 'During injection', 'While the part cools'],
          answer: 'While the part cools',
          why: 'The part is sitting in the closed mould to cool then anyway. In that time the screw can already prepare the next portion. So it usually costs no extra time. This measuring out is called dosing.',
        },
        {
          lintOk: 'Burn marks are a defect from the same parting area and venting, a real mix-up with flash.', q: 'Clamp force is the force with which the press holds the two mould halves shut. Which defect do you usually get when it is too low?',
          options: ['Burnt spots at the far end of the part', 'A thin skin of plastic along the edge of the part', 'Small dents in the part above the thick areas', 'Granules that get wet before they melt'],
          answer: 'A thin skin of plastic along the edge of the part',
          why: 'The molten plastic pushes the mould open a fraction and squeezes into the gap between the halves. That thin skin is called flash. Burnt spots come from trapped air, dents from a thick core that shrinks.',
        },
        {
          q: 'The plastic granules are not melting properly and end up as lumps in the part. Which part of the machine do you check?',
          options: ['The clamp unit with the tie bars', 'The injection unit: barrel and screw', 'The ejector pins in the mould', 'The fixed platen with the mould half'],
          answer: 'The injection unit: barrel and screw',
          why: 'The injection unit melts the plastic, with the screw and the heater bands. The clamp unit only holds the mould shut. At first there was only a plunger, as in a syringe (patented by the Hyatt brothers, 1872). The screw that both melts and injects only arrived around the 1950s.',
        },
        {
          q: 'A moulder has six presses. One mould is approved on press 4 and not on the others. Many more orders are coming in for that product. The planner says: “With six presses we will manage.” What do you answer?',
          options: ['“True, another press can take over when it is busy.”', '“True, the orders spread over the presses by themselves.”', '“No, these orders will queue up for press 4.”', '“No, we have to buy a seventh press as well.”'],
          answer: '“No, these orders will queue up for press 4.”',
          why: 'A mould may only run on a press on which it is approved. So the other five can stand still while press 4 overflows: that is the bottleneck. So have the mould approved on a second press in good time. That is much cheaper than a new press.',
        },
        {
          q: 'How much clamp force a part needs depends on its “projected area”: its shadow when you shine a light along the direction the mould opens. A 15 × 20 cm tray becomes 5 mm taller, in that direction. What happens to that area?',
          hint: 'Picture the part under a lamp shining in the opening direction. What does extra height do to the shadow?',
          options: ['It gets bigger, because the walls are now taller too', 'It stays the same: the tray is still 15 × 20 cm', 'It gets smaller, because a taller wall is stiffer', 'It doubles, because the tray has two long walls'],
          answer: 'It stays the same: the tray is still 15 × 20 cm',
          why: 'Only the shadow counts, because that is where the plastic pushes the halves apart. The taller walls are pushed sideways, and that does not open the mould. So its height does not make the tray need more clamp force.',
        },
      ],
      practice: [
        {
          q: 'You are standing at an injection moulding press, which shoots molten plastic into a mould. Which part does which job?',
          kind: 'match',
          pairs: [
            ['Barrel with screw', 'Melts and mixes the plastic'],
            ['Mould', 'Gives the part its shape'],
            ['Tie bars', 'Let the moving plate slide straight'],
            ['Ejector pins', 'Push the cooled part out'],
          ],
          why: 'Follow the plastic: it melts in the barrel, gets its shape in the mould, and the pins push the part out. The tie bars do not touch the plastic. They make sure the two halves of the mould close straight on each other.',
        },
        {
          q: 'An injection moulding press makes a plastic part in a mould. Put the steps in the right order.',
          kind: 'order',
          items: ['The mould closes', 'The screw injects the molten plastic into the cavity', 'The press packs in more plastic until the inlet of the cavity freezes shut', 'The mould opens and the pins eject the part'],
          why: 'In an open mould the plastic runs out, so closing comes first. Packing is only possible once the cavity is full, and makes up for the shrinkage. If the mould opens before the part is stiff, the pins push it out of shape.',
        },
      ],
      situation: {
        scene: 'You’re at a plastics moulder that supplies a car maker. The planner says: “Press 7 is free, we’ll put the new mould on there.”\n\nPress 7 has 150 tonnes of clamp force. The new part is large and flat.',
        ask: 'What do you ask before the mould goes on?',
        model: 'What is the projected area of the part and how much clamp force does the mould need? If a large flat part needs 200 tonnes, it will flash on press 7, and we lose more time sorting parts than we gain by using a free press.\n\nAlso: does the mould physically fit between the tie bars, and is the mould height, the thickness of the closed mould, within what the press can open and close?',
        rubric: [
          'Asks about projected area and required clamp force',
          'Links too little tonnage to flash and scrap',
          'Checks the physical fit of the mould on the press',
        ],
      },
      sayIt: 'Explain to a new account manager in 60 seconds what an injection moulding machine does and why tonnage matters.',
      terms: [
        { term: 'Clamp force', def: 'The force, in tonnes, that keeps the mould shut while the plastic is injected.' },
        { term: 'Projected area', def: 'The area of the part seen from the press direction: its shadow.' },
        { term: 'Holding pressure', def: 'Pressure after filling that packs in extra plastic while the part shrinks, until the gate freezes.' },
        { term: 'Gate', def: 'The small opening through which the plastic enters the cavity.' },
        { term: 'Parting line', def: 'The line on the part where the two mould halves meet; flash appears here.' },
        { term: 'Tie bars', def: 'The four thick columns of the clamp unit along which the moving platen slides; the mould must fit between them.' },
      ],
    },
    {
      id: 'eng.moulding.screw',
      gist: 'The screw melts mainly through friction and meters one shot; too long a residence time in the barrel degrades heat-sensitive plastics.',
      film: 'eng.moulding.screw',
      figure: 'eng.moulding.screw',
      title: 'The screw: melting and dosing',
      pre: [
        {
          q: 'While the part cools in the mould, the screw turns and slides slowly backwards. What is it doing?',
          hint: 'The screw has just given up its plastic. Why would it turn now instead of just sliding back?',
          options: ['Cleaning the barrel and flushing it', 'Releasing the pressure from the mould', 'Melting and dosing the next shot', 'Cooling the plastic down quickly'],
          answer: 'Melting and dosing the next shot',
          why: 'This is dosing: the turning screw melts plastic and collects it in front of its tip, and that melt pushes the screw back.',
        },
      ],
      parts: [
        {
          id: 'zones',
          title: 'Three zones of the screw',
          teach: [
            'The screw does two jobs. Turning, it melts and conveys the plastic; sliding forward like a plunger, it injects. A typical screw is about 20 times as long as it is wide.\n\nIt has three zones. In the feed zone at the back, deep flights, the spiral ridges, pull in cold granules. In the compression zone the channel gets shallower, squeezing and shearing the plastic until it melts. The metering zone at the front makes the melt even in temperature and mix.',
          ],
          why: [
            'Granules first have to be pulled in, then squeezed and kneaded, and only then are they even. Each zone does one step: a deep channel pulls in, a shallower one squeezes and kneads, the last evens out.',
          ],
          simpler: [
            'Think of a soft-serve ice cream machine with a turning auger. The ice cream is pushed forward, squeezed and mixed, and comes out evenly from the nozzle. The three zones of the screw work like that, but with hot plastic.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'melt',
          title: 'Where the heat comes from',
          teach: [
            'Most of the heat comes not from the heater bands but from friction: the screw shears the plastic as it turns. The heater bands mainly keep the barrel at temperature.\n\nDosing works like this: the screw turns, melt collects in front of its tip, and that melt pushes the screw back until it has travelled the set dosing stroke, the distance that equals one shot. Back pressure, the resistance the screw pushes against while it moves back, makes the melt denser and better mixed.',
          ],
          why: [
            'Kneading takes force and that force turns into heat. The plastic is sheared between the screw and the barrel wall, so most of the heat arises in the plastic itself.',
          ],
          simpler: [
            'Think of rubbing your hands hard together in the cold. They get warm from the friction, without anyone heating them. The heat in the plastic comes mostly from the kneading by the screw in the same way.',
          ],
          ask: ['r3'],
        },
        {
          id: 'ring',
          title: 'The check ring and dosing',
          teach: [
            'At the tip sits the check ring, a valve ring that lets melt pass forward while dosing and closes when the screw injects, so nothing flows back. A worn check ring makes the shot size vary: the cushion, the melt left in front of the screw after injection, jumps from shot to shot.\n\nDosing happens while the part cools, so the dosing time must fit inside the cooling time. If it does not, the screw sets the cycle: engineers call the press recovery-limited.',
          ],
          why: [
            'When injecting, the screw pushes like a piston, and without a valve the melt would flow back along the flights. The ring closes under the pressure and holds the shot; a worn ring lets the shot vary.',
          ],
          simpler: [
            'Think of the valve of a bicycle tyre. When you pump, the valve opens for the air. When you stop, it closes and the air stays in the tyre. The check ring lets melt through, but not back.',
          ],
          ask: ['r2'],
        },
        {
          id: 'dwell',
          title: 'Residence time in the barrel',
          teach: [
            'Residence time is how long the plastic stays hot in the barrel before it is injected. Estimate it as the number of shots the barrel holds times the cycle time.\n\nToo long, and heat-sensitive plastics such as flame-retardant PC or PVC degrade: black specks, yellowing, brittle parts. That happens with a small shot on a big barrel, or when the press stands still at full temperature. A good setter lowers the barrel temperatures during a long stop and purges, pushes the old melt out, before restarting.',
          ],
          why: [
            'Plastic that stays hot for long is broken down a little further with every minute. The more shots fit in the barrel, the longer each shot waits, and a press that stands still at temperature makes everything wait.',
          ],
          simpler: [
            'Think of a pot of tea left standing. The longer the leaves sit in the water, the more bitter the tea gets. Heat-sensitive plastic also gets worse the longer it sits hot in the barrel.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'smallshot',
          title: 'Small part, big press',
          example: {
            kind: 'worked',
            text: 'A press has a barrel that holds about 600 g of melt of this plastic. The part plus its runner weighs 150 g and the cycle is 30 seconds. The barrel holds 600 / 150 = 4 shots, so a granule spends about 4 × 30 = 120 seconds, 2 minutes, hot before it is injected.\n\nNow a small 60 g part goes on the same press: 600 / 60 = 10 shots, 10 × 30 = 300 seconds, 5 minutes. If the supplier’s datasheet allows, say, 4 minutes for this grade, that small part belongs on a smaller press.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What setters say: “Dosing takes eleven seconds and cooling ten. The screw is holding up the cycle, not the mould.”',
      recall: [
        {
          q: 'Five shots fit in the barrel and the cycle takes 24 seconds. Roughly how long does the plastic sit in the barrel before it is injected?',
          options: ['About 20 minutes', 'Roughly 24 seconds', 'About 5 seconds', 'About two minutes'],
          answer: 'About two minutes',
          why: 'Five shots times 24 seconds is 120 seconds: the plastic waits until all those shots ahead of it have been injected.',
        },
        {
          q: 'A screw turns in the hot barrel of a press. Between the screw and the wall is a passage for the plastic. Halfway along, that passage gets narrower and narrower. What is that part called?',
          options: ['The feed zone: it takes the cold granules into the barrel', 'The compression zone: it squeezes granules until they melt', 'The metering zone: it makes the molten plastic even', 'The nozzle: it passes the melt on to the mould'],
          answer: 'The compression zone: it squeezes granules until they melt',
          why: 'In a narrow passage the granules rub against each other and the wall, and that friction gives most of the heat. Before it comes the feed zone, where the granules are still hard. After it comes the metering zone, where almost everything has melted.',
        },
        {
          q: 'After each shot the screw melts new plastic for the next one. That takes 14 seconds. Meanwhile the part cools in the mould, which takes 10 seconds. What sets how long the cycle lasts?',
          options: ['The cooling time of the part in the mould', 'The opening and closing of the mould', 'The dosing: the press has to wait for it', 'The speed at which the shot is injected'],
          answer: 'The dosing: the press has to wait for it',
          why: 'The press cannot inject again until the screw has enough plastic ready, so the 4 extra seconds are added to the cycle. Such a press is called recovery-limited.',
        },
        {
          lintOk: 'Dryers heat the granules, so dryer air is a real mix-up about where the melting heat comes from.', q: 'In an injection moulding press, plastic granules are melted in a barrel with a turning screw. Where does most of the heat come from?',
          options: ['Friction from the turning screw', 'The heater bands around the barrel', 'The hot mould at the nozzle', 'The hot air from the material dryer'],
          answer: 'Friction from the turning screw',
          why: 'The screw rubs and kneads the granules against the wall, and that makes them hot. The heater bands mainly hold the barrel at temperature. So if you only turn the bands down, the plastic can still get too hot.',
        },
        {
          q: 'A plastic may sit in the hot barrel of a press for 5 minutes at most, or it starts to break down. A colleague calculates 3, with the press running. He is satisfied. What do you ask him?',
          options: ['“How long does the press sometimes stand still?”', '“Can it be done in 2 minutes, to be safe?”', '“Would a bigger barrel fit on this press?”', '“Is that 5 minutes really such a hard limit?”'],
          answer: '“How long does the press sometimes stand still?”',
          why: 'In a stop of an hour the plastic sits in the heat for an hour, whatever the calculation says. The 3 minutes apply to a running press. In a bigger barrel the plastic stays even longer. So agree on what happens in a stop, such as emptying the barrel or setting it cooler.',
        },
      ],
      practice: [
        {
          q: 'The screw in an injection moulding press feeds plastic, melts it and injects it into the mould. Which part of the screw does what?',
          kind: 'match',
          pairs: [
            ['Feed zone', 'Pulls the cold granules in'],
            ['Compression zone', 'Squeezes and kneads the plastic until it melts'],
            ['Metering zone', 'Evens out the melt'],
            ['Check ring', 'Closes during injection so nothing flows back'],
          ],
          why: 'The granules go from back to front: first they are pulled in, then squeezed and melted, then mixed well. The ring sits at the front. If it is worn, plastic leaks back during injection and not every part gets equally full.',
        },
        {
          q: 'Plastic must not stay hot for too long, or it breaks down. In which cases does it stay longer in the hot barrel of the press? Select all that apply.',
          kind: 'all',
          options: ['The barrel is large and each part uses just a little', 'The press makes more parts per minute than before', 'The press stands still, but the heating stays on', 'Each part uses more plastic from the same barrel', 'The mould opens and closes faster after each part'],
          answers: ['The barrel is large and each part uses just a little', 'The press stands still, but the heating stays on'],
          why: 'If little leaves a large stock each time, each granule has to wait long for its turn. If the press stands still, nothing leaves. The more plastic goes through per minute, the shorter this wait, the residence time, becomes.',
        },
      ],
      situation: {
        scene: 'You’re on a gemba walk at a moulder. A small connector housing runs on a big 300-tonne press “because that one was free”.\n\nThe operator mentions black specks in some parts, especially after the lunch break.',
        ask: 'What do you ask?',
        model: 'How much of the barrel does one shot use, and how long does the plastic stay hot before it is injected? A small shot on a big barrel means a long residence time, and a lunch break at full temperature makes it worse. Black specks fit that picture.\n\nIs there a smaller press this mould is approved for? And what does the setter do during a stop: lower the barrel temperatures and purge before restarting?',
        rubric: [
          'Links the black specks to residence time on an oversized barrel',
          'Asks what happens to the melt during stops',
          'Proposes a better-matched press or a stop procedure',
        ],
      },
      sayIt: 'Explain to a production planner in 60 seconds, from the screw’s point of view, why a mould does not simply run on any free press.',
      terms: [
        { term: 'Feed zone', def: 'The back part of the screw, with deep flights, that pulls in the cold granules.' },
        { term: 'Compression zone', def: 'The middle part of the screw, where the channel gets shallower and squeezes the plastic until it melts.' },
        { term: 'Metering zone', def: 'The front part of the screw, which makes the melt even in temperature and mix.' },
        { term: 'Dosing stroke', def: 'The distance the screw slides back while dosing; it sets how much plastic one shot holds.' },
        { term: 'Residence time', def: 'How long the plastic stays hot in the barrel before it is injected; about shots in the barrel × cycle time.' },
      ],
    },
    {
      id: 'eng.moulding.clamp',
      gist: 'A press must pass four checks: clamp force, shot volume, mould fit and opening stroke; a bigger press is not safer.',
      figure: 'eng.moulding.screw',
      title: 'Choosing the right press',
      pre: [
        {
          q: 'A mould needs 220 tonnes. Two presses are free: 250 t with a barrel for 85 cm³, and 300 t with a barrel for 170 cm³. The shot is 72 cm³. Which press fits better?',
          options: ['The 250 t: closest in tonnage', 'The 300 t: the shot fits the barrel', 'Either: the tonnage is enough to decide', 'Neither: it needs 400 t'],
          answer: 'The 300 t: the shot fits the barrel',
          why: 'On the 250-tonner the shot takes about 85% of the barrel, too much; on the 300-tonner about 42%, right in the sweet spot.',
        },
      ],
      parts: [
        {
          id: 'force',
          title: 'The clamp force of the mould',
          teach: [
            'Before a mould goes on a press, the process engineer checks four things: clamp force, shot volume, physical fit and opening stroke.\n\nClamp force is the projected area of all cavities plus the runner, times the mean cavity pressure: the average pressure of the melt inside the cavity. That is typically about 300 to 600 bar, or 0.3 to 0.6 tonne per cm². Easy-flowing PP sits low; thin walls, long flow paths and glass-filled PA sit high, about 0.65 tonne per cm² or more.',
          ],
          why: [
            'The melt presses in each cavity at a mean pressure, and that acts on the whole projected area. More area or a higher pressure means more force trying to push the mould open, and the press holds against it.',
          ],
          simpler: [
            'Think of a car tyre. The patch that touches the road carries the car: the bigger that patch and the higher the tyre pressure, the more force the tyre can carry. The force in a mould is also pressure times area.',
          ],
          pictures: [
            { id: 'eng.moulding.clamp.checks', alt: 'A table of the four checks before a mould goes on a press, each with its rule of thumb.' },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'volume',
          title: 'The shot and the barrel',
          teach: [
            'Shot volume is the volume of plastic per shot: all parts plus the runner. Divide it by the barrel’s maximum shot volume, which follows from the screw diameter and stroke, and you get the barrel utilisation.\n\nRule of thumb: 20 to 80%, ideally 40 to 60%. Below 20%, the plastic stays too long in the barrel and degrades. Above 80%, the screw cannot melt it evenly in time: unmelted granules, and a cycle limited by dosing. Some engineers keep 65% as their ceiling.',
          ],
          why: [
            'The plastic needs time to melt. A shot that nearly empties the barrel gives the plastic too little time and does not melt evenly; a shot that empties only a small part leaves the rest waiting hot for too long.',
          ],
          simpler: [
            'Think of a washing machine. Packed full, the clothes cannot move and do not come clean. Run with only a sock in it, and you waste water and power. A shot should fill a sensible part of the barrel.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'fit',
          title: 'Does the mould physically fit?',
          model: { id: 'eng.moulding.clamp.fit', after: 0 },
          teach: [
            'Then the mould must physically fit. It must pass between the tie bars, the four columns of the clamp unit. Its mould height, the thickness of the closed mould, must lie between the press’s minimum and maximum.\n\nThe opening stroke, how far the moving platen can travel, must let the part drop out or a robot reach in: a common rule of thumb is twice the part’s depth plus room for the gripper. Deep buckets need presses with a long stroke, not just more tonnes.',
          ],
          why: [
            'A mould is a fixed block of steel that has to go between the tie bars and close between the platens. The press cannot get thicker or thinner, and the platen has to open far enough to free the part.',
          ],
          simpler: [
            'Think of a wardrobe you want to put in an alcove. It has to fit between the walls, not be too tall, and the door must still open. A mould has to fit between the tie bars and within the stroke of the press in the same way.',
          ],
          ask: ['r4', 'c1'],
        },
        {
          id: 'bigger',
          title: 'Bigger is not safer',
          teach: [
            'Bigger is not safer. An oversized press costs a higher hourly rate and more energy, and its large screw doses small shots poorly. Too much clamp force also squeezes the vents shut and wears the parting line.\n\nSo shops set the clamp force to what the mould needs plus a margin of about 10 to 20%, not to the press maximum. A good question at the list of which moulds are approved on which presses: “Which presses pass all four checks, not just the tonnage?”',
          ],
          why: [
            'A big press runs a big screw and a big clamp, even for a small part. That costs more energy per hour, a big screw doses a small shot poorly, and too much force squeezes the vents shut.',
          ],
          simpler: [
            'Think of a lorry delivering a small parcel. It burns a lot of fuel and blocks the road, while a small van would have done. An oversized press also costs more per hour and doses a small shot poorly.',
          ],
          ask: ['r3'],
        },
        {
          id: 'lid',
          title: 'A PP lid on two presses',
          example: {
            kind: 'faded',
            text: 'A PP lid runs in a 2-cavity mould. Projected area is 180 cm² per part plus 20 cm² runner: 380 cm² total. With thin walls, the engineer assumes a mean cavity pressure of 450 bar, about 0.45 tonne per cm². Each part is 45 cm³ and the runner 10 cm³: a shot of 100 cm³.\n\nWith a 15% margin the clamp force comes to about 197 tonnes. Two presses are free, and the mould fits both for height and tie bars. Press A: 200 tonnes, maximum shot volume 120 cm³, so it uses 83% of the barrel. Press B: 250 tonnes, maximum shot volume 250 cm³, so 40%.',
            ask: 'Which press do you choose, and why is tonnage alone not enough?',
            reveal: 'Press B. The tonnage is enough on both presses, but on press A the shot is above 80%: unmelted granules and a cycle that waits for dosing. On press B it is 40%, in the sweet spot. Anyone who looks at tonnage alone picks the wrong one.',
          },
          pictures: [
            { id: 'eng.moulding.clamp.presses', alt: 'A table of press A against press B: clamp force, maximum shot volume and barrel utilisation.' },
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Tonnage is fine on the 200, but the shot is eighty-three percent of the barrel. Put it on the 250.”',
      recall: [
        {
          q: 'A mould changes from easy-flowing PP to glass-filled PA, in exactly the same shape. What happens to the clamp force it needs?',
          options: ['It stays the same: the area is the same', 'It drops, because glass fibre makes the plastic stiffer', 'It rises, because the melt needs more pressure to fill', 'It disappears once the part cools'],
          answer: 'It rises, because the melt needs more pressure to fill',
          why: 'A stiff, glass-filled melt needs more pressure to fill the cavity, and that pressure acts on the same area. So the clamp force rises.',
        },
        {
          q: 'A press can inject at most 100 grams of plastic at a time. Your part uses 30 grams. The rule of thumb: 20 to 80% of the maximum is allowed, 40 to 60% is best. What do you say about this press?',
          options: ['It will do, but a slightly smaller press fits better', 'It is too small, as 30 grams needs a larger press', 'It fits best, as it has plenty of room to spare', 'It will not do, as 30 grams is below the minimum'],
          answer: 'It will do, but a slightly smaller press fits better',
          why: '30 of the 100 grams is 30%: allowed, but not ideal. A lot of plastic waits in the hot barrel and can degrade there. In a smaller barrel each granule gets its turn sooner.',
        },
        {
          q: 'The hot barrel of an injection moulding press holds enough molten plastic for ten parts. So only 10% goes out each time. What is the main risk?',
          options: ['Flash on the parting line', 'The press cannot reach the clamp force of the mould', 'The mould does not fit between the tie bars', 'The plastic breaks down because it stays hot too long'],
          answer: 'The plastic breaks down because it stays hot too long',
          why: 'Each granule has to wait ten parts long for its turn, and it is hot all that time. Plastic that is hot for too long gets weaker and can discolour. Then choose a press with a smaller barrel.',
        },
        {
          q: 'A press has to hold the mould shut with 150 tonnes. A 400-tonne press is free, and the mould fits on it. A colleague calls that the safe choice. Why is that not right?',
          options: ['A 400-tonne press cannot run below 300 tonnes of force', 'It costs more per hour and doses a small shot poorly', 'The mould will then leak plastic along the edge', 'A big press cannot hold a small mould firmly'],
          answer: 'It costs more per hour and doses a small shot poorly',
          why: 'You pay every hour for force you do not use. A big press often has a big barrel too, and that measures small portions less well. If you set the force too high, the edges of the mould wear and the air can no longer get out.',
        },
        {
          q: 'A deep bucket is to run on press 9. That press has enough clamp force, but the robot cannot get the bucket out of the open mould. Which check was skipped beforehand?',
          options: ['The clamp force needed', 'The shot volume', 'The opening stroke', 'The closed mould height'],
          answer: 'The opening stroke',
          why: 'The opening stroke is how far the platen opens. A deep bucket and a robot need a long stroke, even when the tonnage is right.',
        },
        {
          q: 'A closed mould is 450 mm thick. Press X takes moulds from 250 to 400 mm. The force and the barrel of that press are fine. What do you do?',
          options: ['Use press X, because the force is enough', 'Choose a press that takes 450 mm', 'Raise the clamp force until the mould fits', 'Inject less plastic so that it fits'],
          answer: 'Choose a press that takes 450 mm',
          why: 'A mould thicker than the press can take will not go in, however strong the press is. So always look at three things: the force, the barrel and the size.',
        },
      ],
      practice: [
        {
          q: 'How much clamp force you need per cm² of part area varies. What makes you need more? Select all that apply.',
          kind: 'all',
          options: ['Thin walls', 'Easy-flowing PP', 'Long flow paths', 'A small shot in a big barrel', 'Glass-filled nylon (PA)'],
          answers: ['Thin walls', 'Long flow paths', 'Glass-filled nylon (PA)'],
          why: 'Thin walls and long flow paths need more pressure to fill, and glass-filled PA flows stiffly. Easy PP sits low.',
        },
        {
          q: 'An injection press holds a mould shut and injects plastic into it. You check whether a mould fits on a press. What do you work out or measure for each check?',
          kind: 'match',
          pairs: [
            ['Can the press hold the mould shut?', 'Area of the part times the pressure, plus some margin'],
            ['Does the amount of plastic suit the press?', 'How full the barrel is: ideally 40 to 60% of the maximum'],
            ['Does the closed mould fit in?', 'The thickness of the mould, between the press’s smallest and largest size'],
            ['Does the mould open far enough?', 'Whether the part can drop out, or a robot can reach in'],
          ],
          why: 'The plastic pushes the mould open, so the press has to push back harder. An almost empty barrel keeps the plastic hot too long, a full one leaves no room. And a mould that is too thin or too thick cannot be closed properly by the press.',
        },
      ],
      situation: {
        scene: 'You’re in a capacity meeting at a moulder. Press 12, 350 tonnes, is loaded at 95%; press 9, 220 tonnes, at 60%.\n\nThe production manager asks why the big mould 5120 cannot simply move to press 9: “It only needs about 190 tonnes.”',
        ask: 'What do you check before saying yes?',
        model: 'Tonnage is one check of four. Does mould 5120 pass between the tie bars of press 9, is its mould height within the press range, and is the opening stroke enough to get the part out?\n\nAnd what share of press 9’s barrel does the shot use? Above about 80%, we swap a capacity problem for unmelt and a longer cycle. If all four checks pass, we run a trial and add press 9 to the approved list for this mould.',
        rubric: [
          'Checks the physical fit: tie bars, mould height, opening stroke',
          'Checks barrel utilisation, not only tonnage',
          'Proposes a trial and updating which presses the mould is approved on',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds the four checks before a mould may run on another press.',
      terms: [
        { term: 'Cavity pressure', def: 'The pressure of the melt inside the cavity; its average, often 300 to 600 bar, sets the clamp force needed.' },
        { term: 'Shot volume', def: 'The volume of plastic in one shot: all parts plus the runner.' },
        { term: 'Barrel utilisation', def: 'Shot volume as a share of the barrel’s maximum shot volume; aim for 20 to 80%, ideally 40 to 60%.' },
        { term: 'Mould height', def: 'The thickness of the closed mould; it must lie between the press’s minimum and maximum.' },
        { term: 'Opening stroke', def: 'How far the moving platen can open; enough to let the part out or a robot in.' },
      ],
    },
    {
      id: 'eng.moulding.electric',
      gist: 'All-electric presses use less energy per kg than hydraulic ones, but studies differ; measure kWh per kg on your own parts and weigh price too.',
      figure: 'eng.moulding.screw',
      title: 'Hydraulic, electric and special presses',
      pre: [
        {
          q: 'A moulder replaces an old hydraulic press with an all-electric press of the same size. Which benefit is most certain?',
          options: ['Lower energy use per kilo of plastic', 'More clamp force from the same press', 'Cheaper moulds for the press', 'A shorter cooling time in the mould'],
          answer: 'Lower energy use per kilo of plastic',
          why: 'Electric drives only use power when an axis moves; clamp force, mould cost and cooling time depend on the mould and the plastic.',
        },
      ],
      parts: [
        {
          id: 'drives',
          title: 'Hydraulic, electric or hybrid',
          teach: [
            'A hydraulic press drives every movement with oil: a pump, valves and cylinders. It is robust, gives high forces cheaply, and easily drives cylinders in the mould, for example to pull cores.\n\nAn all-electric press uses a servo motor, a precisely controlled electric motor, for every axis. It uses power only when it moves, repeats more precisely, runs quieter and leaks no oil, which is why medical moulders like it. A hybrid machine combines both, typically an electric screw with a hydraulic clamp.',
          ],
          why: [
            'A hydraulic press has a pump push oil through pipes and cylinders, which can leak and heat up. A servo motor on each axis only uses power while it moves and controls that movement accurately, without oil.',
          ],
          simpler: [
            'Think of a lamp with a motion sensor. An ordinary lamp burns all day, while this lamp only burns when someone walks by. An all-electric press also only uses power when an axis moves, while a hydraulic press keeps the pump running.',
          ],
          pictures: [
            { id: 'eng.moulding.electric.types', alt: 'A table of the hydraulic, all-electric and hybrid press and how each drives its movements.' },
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'energy',
          title: 'Energy per kilo of plastic',
          teach: [
            'Energy is compared as specific energy consumption: kWh per kg of plastic processed. Published figures differ, but the gap is large. One US study measured about 0.6 kWh/kg on a hydraulic and 0.16 on an all-electric press; an MIT analysis that included chillers and dryers found about a third less for electric.\n\nModern hydraulic presses with servo-driven pumps close part of that gap. So ask for the measured kWh per kg on your own parts, not the brochure figure.',
          ],
          why: [
            'An ordinary hydraulic pump keeps running and pushes oil around even when little moves, and that loss turns into heat. A servo motor only uses power while it moves, so the difference is mostly in the pauses of the cycle.',
          ],
          simpler: [
            'Think of an induction hob. It only heats the pan, while a gas burner also warms the air around it. Compare both per litre of boiled water and you see the difference. That is how you compare presses per kilo of plastic.',
          ],
          ask: ['r0'],
        },
        {
          id: 'multi',
          title: '2K and overmoulding',
          model: { id: 'eng.moulding.electric.multi', after: 0 },
          teach: [
            'Two-component moulding, 2K on the floor, uses two injection units on one press to mould two plastics into one part: a hard PP grip with a soft TPE layer, a rubbery plastic, for example. Often the mould turns on a rotary table between the two shots. One press replaces two moulds and an assembly step.\n\nInsert moulding places a metal part, such as a threaded brass insert or a contact pin, in the mould and moulds plastic around it, often on a vertical press where the inserts stay put.',
          ],
          why: [
            'The second plastic is injected against the first while that is still warm, and bonds to it. A rotary table or slide brings the first part to the second cavity; in overmoulding the metal part is already in the mould.',
          ],
          simpler: [
            'Think of an ice lolly. The stick lies in the mould first and the juice freezes around it, so the stick stays put. In overmoulding a metal part lies in the mould and the plastic is injected around it.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'invest',
          title: 'More than energy alone',
          teach: [
            'For an investment, a manufacturing engineer weighs more than energy. Electric presses cost more to buy, and for very large presses hydraulic and hybrid designs are still common. 2K and insert moulding remove assembly, but need more complex moulds, automation and longer approvals.\n\nQuestions that make you credible: “What is our measured kWh per kg today?”, “What would better repeatability save us in scrap?” and “Which of our moulds need hydraulic core pulls?”',
          ],
          why: [
            'Each choice moves cost from one line to another. The electric press saves energy every hour it runs but costs more to buy; 2K saves an assembly step but needs a dearer mould and more release work.',
          ],
          simpler: [
            'Think of solar panels on a roof. They cost a lot to buy and then save on electricity. Whether they pay back depends on more than the price of power, such as how much sun really arrives.',
          ],
          ask: ['r1'],
        },
        {
          id: 'payback',
          title: 'Press making 30 kilos an hour',
          example: {
            kind: 'faded',
            text: 'A press makes 30 kg of parts per hour and runs 6,000 hours a year: 180,000 kg. Assume the old hydraulic press uses 0.6 kWh per kg and a new all-electric one 0.3 kWh per kg, a cautious saving next to the published studies. Assume electricity at €0.20 per kWh and €40,000 extra purchase price for the electric press.\n\nThat gives a payback of about 3.7 years on energy alone.',
            ask: 'Is that payback reason enough to buy the electric press, and what else do you ask?',
            reveal: 'Saving: 0.3 kWh per kg × 180,000 kg = 54,000 kWh, × €0.20 = €10,800 a year. Payback: 40,000 / 10,800 ≈ 3.7 years. Respectable but not decisive: precision, scrap and cleanliness often tip the decision. Also ask whether that 0.3 kWh per kg was measured on our own parts, and which moulds need hydraulic core pulls.',
          },
          pictures: [
            { id: 'eng.moulding.electric.payback', alt: 'The energy example in three steps: kWh saved, euros per year and the payback in years.' },
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “The electric pays back on energy in under four years, and the shot weight is rock steady.”',
      recall: [
        {
          q: 'A moulder wants to compare two presses fairly on energy. One makes small caps, the other heavy tubs, so part weights and cycle times differ a lot. Which measure does he use?',
          options: ['The measured kWh per hour that the press runs', 'The measured kWh per part that the press makes', 'The measured kWh per kilo of plastic it processes', 'The measured kW at the heaviest moment of a cycle'],
          answer: 'The measured kWh per kilo of plastic it processes',
          why: 'A press that uses more power per hour or per part may simply process more plastic. Divide by the kilos and that difference disappears. Per part is fine if both presses make the same part. Measure it yourself: the brochure does not know your parts.',
        },
        {
          q: 'A moulder wants to propose a more expensive all-electric press to the management. The press will run few hours. Now much is thrown away because every shot weighs slightly differently. Which question gives the strongest argument?',
          options: ['What do we save on power per year?', 'What do we save on maintenance per year?', 'What do we save on scrap per year?', 'What do we save on set-ups per year?'],
          answer: 'What do we save on scrap per year?',
          why: 'An electric press repeats its movements more precisely, so the weight varies less and less is rejected. That is the big loss here, and you can measure it yourself. Electricity is the strongest argument for a press that runs many hours.',
        },
        {
          lintOk: 'A crate with a lid is the near miss of two-component moulding: two parts, but one material and no joint in the mould.', q: 'A factory wants to combine two materials in one mould. Which part is a typical job for two-component moulding?',
          options: ['A single-colour PP crate with a lid', 'A glass-filled nylon motor bracket', 'A plastic part around a metal pin', 'A toothbrush with a soft grip'],
          answer: 'A toothbrush with a soft grip',
          why: '2K moulds two plastics into one part in one press, here hard and soft. Plastic around a metal pin is overmoulding, and glass fibre is already in the granule.',
        },
        {
          q: 'A factory moulds medical parts in a clean room. It chooses an all-electric press there and not a hydraulic one. What is the best reason for that?',
          options: ['The press is cheaper to buy and to install', 'The motors use no oil and repeat each movement', 'The press holds the mould shut with more force', 'The press uses less power and makes less noise'],
          answer: 'The motors use no oil and repeat each movement',
          why: 'A hydraulic press moves with oil under pressure, and that can leak. You do not want that in a clean room. An electric press also stops in the same place every time. Less power and noise is true too, but that is pleasant in any plant. It is more expensive to buy.',
        },
        {
          q: 'The energy payback of an electric press is 3.7 years at 6,000 running hours a year. What happens if the press only runs 3,000 hours a year?',
          options: ['The payback becomes about twice as long', 'The payback stays the same, because the extra price does not change', 'The payback becomes shorter, because the press uses less', 'The payback becomes about half as long'],
          answer: 'The payback becomes about twice as long',
          why: 'With half the running hours the yearly saving is also half, while the extra price stays the same. So the payback becomes about twice as long.',
        },
      ],
      practice: [
        {
          q: 'A plant compares four types of injection moulding press. What belongs to which press?',
          kind: 'match',
          pairs: [
            ['Hydraulic press', 'Oil, pumps and valves: cheap high force'],
            ['All-electric press', 'A servo motor per axis, power only while moving'],
            ['Hybrid press', 'Electric screw with a hydraulic clamp'],
            ['2K press', 'Two injection units for two plastics in one part'],
          ],
          why: 'The first three differ in what makes them move: oil, electric motors or both. Oil gives high force cheaply, but the pump also draws power when nothing moves. The 2K press is about something else: two plastics in one part.',
        },
        {
          q: 'In overmoulding a metal part gets a jacket of plastic, like the handle of a screwdriver. Put the steps in the right order.',
          kind: 'order',
          items: ['Place the metal part in the open mould', 'Close the mould', 'Inject the plastic around the metal part', 'Take out the cooled part'],
          why: 'The metal can only go in while the mould is open. You can only inject once it is shut, or the plastic runs out. And you can only take the part out when the plastic around the metal is hard.',
        },
      ],
      situation: {
        scene: 'You’re in an investment meeting at a moulder. The plant manager wants to replace three old hydraulic 150-tonne presses with all-electric ones.\n\nThe business case only shows the energy saving from the supplier’s brochure.',
        ask: 'What do you ask to make the case solid?',
        model: 'What is our measured kWh per kg on these three presses today, on the moulds they really run? Brochure savings assume a different part and cycle.\n\nAnd what else changes: does better repeatability lower our scrap, do any of these moulds need hydraulic core pulls, and what is the extra purchase price? Then we show a payback on energy and scrap together, not on a brochure number.',
        rubric: [
          'Asks for measured kWh per kg, not brochure figures',
          'Adds scrap and precision to the energy case',
          'Checks mould needs such as hydraulic core pulls before deciding',
        ],
      },
      sayIt: 'Explain to a finance director in 60 seconds when an all-electric press is worth its higher price.',
      terms: [
        { term: 'All-electric press', def: 'A moulding press that drives every axis with electric servo motors instead of hydraulics.' },
        { term: 'Servo motor', def: 'An electric motor with precise control of position and speed.' },
        { term: 'Hybrid machine', def: 'A press that combines electric and hydraulic drives, for example an electric screw and a hydraulic clamp.' },
        { term: 'Specific energy consumption', def: 'Energy used per kilo of plastic processed, in kWh/kg; the fair way to compare presses.' },
        { term: 'Two-component moulding', def: 'Moulding two plastics into one part on one press with two injection units (2K).' },
        { term: 'Insert moulding', def: 'Moulding plastic around a metal part placed in the mould, such as a threaded insert or a contact.' },
      ],
    },
    {
      id: 'eng.moulding.cycle',
      gist: 'Cooling is often 50 to 80% of the cycle and grows with the square of wall thickness; cavities and cycle time set the hourly output.',
      film: 'eng.moulding.cycle',
      figure: 'eng.moulding.cycle',
      title: 'Cycle time and output',
      pre: [
        {
          q: 'A part has a 30-second moulding cycle. Roughly how many of those seconds is the plastic flowing into the mould?',
          options: ['About 20 seconds', 'About 15 seconds, half the cycle', 'About 10 seconds', 'One or two seconds'],
          answer: 'One or two seconds',
          why: 'Filling is fast; most of the cycle is waiting for the part to cool enough to be pushed out.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'What happens in a cycle',
          teach: [
            'Cycle time is the time from one mould close to the next. A typical 30-second cycle: mould close 2 s, injection 1.5 s, holding 6 s, cooling 15 s, mould open 2 s, eject and remove 3.5 s.\n\nCooling is often 50 to 80% of the cycle. The plastic has to become stiff enough that the part keeps its shape when the ejector pins push it out. On the floor you hear it: a short hiss of injection, then a long silence.',
          ],
          why: [
            'Filling and opening are quick, but the plastic has to stiffen before the pins push it out. Heat only leaves the part slowly through the cold steel, so cooling is the biggest part of the cycle.',
          ],
          simpler: [
            'Think of painting a door. The painting itself goes fast, but waiting for the paint to dry takes far longer. That waiting decides when you can carry on, and cooling decides the cycle in the same way.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'wall',
          title: 'Cooling time and wall thickness',
          teach: [
            'Cooling time grows with the square of the wall thickness, because plastic conducts heat badly and the heat has to travel out through the wall. A wall twice as thick needs roughly four times the cooling.\n\nThat is why designers fight for thin, even walls, and why one thick boss, a solid stud for a screw, can set the cycle of the whole part. Mould temperature, how warm the steel is kept, matters, and so do cooling channels: holes drilled through the steel that carry water.',
          ],
          why: [
            'Plastic conducts heat poorly, so the heat has to travel through the whole wall to the cold steel. A thicker wall holds more heat and has a longer path, and together those make the time grow with the square.',
          ],
          simpler: [
            'Think of a layer of ice on the pavement. A thin film is gone quickly, but a thick layer stays much longer, because the warmth has to get through the whole layer. A thick wall needs much more cooling time in the same way.',
          ],
          ask: ['r1'],
        },
        {
          id: 'output',
          title: 'Output per hour',
          teach: [
            'Output per hour = 3,600 seconds / cycle time × number of cavities, where a cavity is one part-shaped hollow. A 4-cavity mould at 24 seconds gives 3,600 / 24 × 4 = 600 parts per hour.\n\nMore cavities means more parts per cycle, but a bigger, more expensive mould and a bigger press. If one cavity is damaged, shops often block it off and run on the other three: 25% less output.',
          ],
          why: [
            'Each cycle delivers one shot, and each shot holds one part per cavity. So output follows from how often you shoot and how many cavities you fill each time.',
          ],
          simpler: [
            'Think of a lift that takes several people at a time. How many people reach the top per hour depends on how often the lift runs and how many fit in each trip. The output of a mould works like that.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'commercial',
          title: 'The cycle is a price',
          teach: [
            'Cycle time is a commercial number. The quoted price of a part was calculated with a cycle time. If the real cycle runs 10% slower, the press needs 10% more hours for the same parts, and the margin can disappear.\n\nWhen someone says a mould “runs at 28 seconds”, ask which one: the quoted cycle in the price, the set cycle on the machine, or the average actually achieved over a week.',
          ],
          why: [
            'The price per part is calculated on a number of machine hours per piece. If the real cycle is slower, every part takes more machine time while the price stays the same, and that difference comes out of the margin.',
          ],
          simpler: [
            'Think of a removals company that agrees a fixed price and counts on a number of hours. If the packing goes slower, every move takes more hours while the price stays the same, so the profit shrinks.',
          ],
          ask: ['r3'],
        },
        {
          id: 'hidden',
          title: 'Hidden seconds',
          teach: [
            'The machine does not know when the part is cool enough; cooling time is a fixed number of seconds that the setter, the technician who sets up the press, types in. So setters often add a few safe seconds and never take them out.\n\nOther hidden time: a mould that opens further than needed, a robot arm that waits, or a hot spot, an area of steel the water does not reach. A sharp question: “What limits this cycle, and has anyone tried taking a second off?”',
          ],
          why: [
            'The press does not know the temperature of the part, so cooling time is a number someone types in. A safety margin never causes an alarm, so those seconds stay until someone asks about them.',
          ],
          simpler: [
            'Think of an egg timer you keep setting a little longer to be safe. The egg has been done for ages, but nobody notices, so the timer stays like that. A cooling time stays too long in the same way.',
          ],
          ask: ['r4'],
        },
        {
          id: 'cap',
          title: 'Thinning a bottle cap',
          example: {
            kind: 'worked',
            text: 'A 2-cavity mould for a bottle cap runs at 20 seconds: 3,600 / 20 × 2 = 360 caps per hour. Cooling is 12 of the 20 seconds. The thickest wall is 3 mm. The designer can bring it to 2.4 mm.\n\nCooling scales with thickness squared: (2.4 / 3)² = 0.64, so cooling drops from 12 to about 7.7 seconds and the cycle to about 15.7 seconds. Output rises to 3,600 / 15.7 × 2 ≈ 459 per hour, more than a quarter more, from the same machine.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “We’re cooling-limited. Take a millimetre out of that wall and we gain seconds.” (Cooling-limited: cooling, not the machine, sets the cycle.)',
      recall: [
        {
          q: 'A mould for clothes pegs makes a great many pegs at once in each cycle. A cycle takes half a minute. A buyer says: “So each peg costs half a minute on the press.” What do you tell him?',
          options: ['Right: a peg has to cool for half a minute', 'It is more: the pegs are filled one after another', 'It is less: the pegs from one cycle share that time', 'It is less: cooling does not count as press time'],
          answer: 'It is less: the pegs from one cycle share that time',
          why: 'In one cycle a peg comes out of each cavity of the mould. Together they take half a minute, so per peg it is just a small share. That is why you look at the cycle time and the number of cavities. Cooling does count, because the press is occupied then.',
        },
        {
          q: 'A designer puts a solid boss for a screw in a lid with a thin wall. Which part decides the cooling time of the whole part?',
          hint: 'Heat has to travel from the middle to the steel. Compare that path at each spot in the lid.',
          options: ['The average of the walls', 'The solid boss: the thickest part must be stiff', 'The thin wall: that is where most of the plastic is', 'The tie bars of the press'],
          answer: 'The solid boss: the thickest part must be stiff',
          why: 'The part may only leave when its thickest section is stiff enough. A solid boss cools much more slowly than the thin wall around it.',
        },
        {
          q: 'An injection moulding press repeats the same round: inject the plastic, let it cool, open the mould and eject the part. What usually takes longest?',
          options: ['Injection', 'Mould opening', 'Cooling', 'Ejection'],
          answer: 'Cooling',
          why: 'Plastic gives off its heat slowly, and the part has to be stiff before the pins push it out. That wait often takes 50 to 80% of the cycle. So if you want a press to go faster, look at the cooling first.',
        },
        {
          q: 'The price of a part was worked out with a cycle of 30 seconds, but on the press the cycle takes 36 seconds. Why does that cost the moulder money?',
          options: ['Each part takes more press time, at the same price', 'The longer cycle makes the plastic per part cost more', 'It makes the press use less power each hour', 'The mould wears faster because of it'],
          answer: 'Each part takes more press time, at the same price',
          why: 'Each part occupies the press for 36 seconds instead of 30, while the customer pays for 30.',
        },
        {
          q: 'Years ago a setter lengthened the cooling time of a mould “to be safe”. You want to know whether the press can go faster. Which question gains the most?',
          options: ['Which setter set the cooling time?', 'Can the mould run on a bigger press?', 'Is there a cheaper plastic for this kind of part?', 'What limits this cycle, and was shorter tried?'],
          answer: 'What limits this cycle, and was shorter tried?',
          why: '“To be safe” means nobody measured whether it was needed. Asking what makes the cycle so long shows whether cooling really is the limit, and so where time can be won. Knowing who did it does not gain a second.',
        },
        {
          q: 'A designer wants a thinner wall on a part, from 3 to 2 mm. A colleague says the cooling time becomes two thirds. What do you say?',
          hint: 'Heat travels from the middle to the steel. A thinner wall changes both the path and the amount of heat. What follows?',
          options: ['That is right: the wall is two thirds, so the cooling time too', 'No: cooling time falls with the square, to about 45%', 'No: cooling time does not change with wall thickness', 'No: cooling time falls with the square root, to about 80%'],
          answer: 'No: cooling time falls with the square, to about 45%',
          why: 'Cooling time follows the square of the thickness: (2 / 3)² is about 0.44. A third thinner gives more than a third saved.',
        },
      ],
      practice: [
        {
          q: 'One cycle of an injection moulding press has four phases. What happens in each phase?',
          kind: 'match',
          pairs: [
            ['Injection', 'The melt fills the cavity quickly'],
            ['Holding pressure', 'Packs in melt against the shrinkage'],
            ['Cooling', 'The part becomes stiff enough to leave'],
            ['Ejection', 'Pins push the part out of the mould'],
          ],
          why: 'Plastic shrinks as it cools. That is why the press packs in a little more after filling: the holding pressure. Only when the part is stiff enough may the pins push, or it bends. Cooling usually takes longest.',
        },
        {
          q: 'You want to make more parts per hour with one mould. What helps? Select all that apply.',
          kind: 'all',
          options: ['More cavities in the same mould', 'A thinner wall, with a shorter cooling time', 'A cooling time added on top', 'A shorter cycle time'],
          answers: ['More cavities in the same mould', 'A thinner wall, with a shorter cooling time', 'A shorter cycle time'],
          why: 'Output is shots per hour times cavities. More cavities, a shorter cycle and a thinner wall that needs less cooling raise it; extra cooling time lowers it.',
        },
      ],
      situation: {
        scene: 'You’re at a moulder looking at a capacity problem. The ERP, the planning system, says mould 4411 runs at 22 seconds.\n\nThe operators say it has been running at 26 seconds for months “because of warping”: the parts bend after they come out.',
        ask: 'What do you ask, and why does it matter?',
        model: 'What cycle did we quote this part at, and what is the average real cycle over the last weeks? Four seconds on 22 is 18% more machine time per part, or about 15% less output than planned, so both the capacity plan and the margin are off.\n\nAnd who decided the extra cooling time? Is it fixing the warp, or hiding a cooling problem in the mould, such as a blocked channel?',
        rubric: [
          'Separates quoted, set and actual cycle times',
          'Quantifies the impact: about 15% less output, 18% more machine hours, lower margin',
          'Asks for the root cause instead of accepting extra cooling as permanent',
        ],
      },
      sayIt: 'Explain to a sales colleague in 60 seconds why cooling time and wall thickness decide the price of a plastic part.',
      terms: [
        { term: 'Cycle time', def: 'Time for one full moulding cycle, from mould close to the next mould close.' },
        { term: 'Cavity', def: 'One part-shaped hollow in the mould; a 4-cavity mould makes 4 parts per shot.' },
        { term: 'Cooling time', def: 'Time the part stays in the closed mould to set; grows with the wall thickness squared.' },
        { term: 'Boss', def: 'A solid stud on a part, for example to take a screw; thick, so slow to cool.' },
        { term: 'Cooling channels', def: 'Holes drilled through the mould steel that carry water to take the heat away.' },
      ],
    },
    {
      id: 'eng.moulding.cooling',
      gist: 'Besides wall thickness, mould temperature and turbulent water flow set the cooling; find the true minimum by lowering cooling time stepwise and measuring.',
      film: 'eng.moulding.cooling',
      title: 'Cooling: what the setter can change',
      pre: [
        {
          q: 'A setter lowers the temperature of the mould from 60 to 30 °C, so that the part cools faster. What risk is he taking?',
          options: ['Little: a colder mould gives the same part in less time', 'The plastic burns, as it stays in the mould longer', 'The press cannot hold the mould halves shut as well', 'The part turns dull and keeps stress inside, so it may crack'],
          answer: 'The part turns dull and keeps stress inside, so it may crack',
          why: 'The outside sets at once against the cold steel while the rest is still flowing. The surface gets no time to become smooth, and stress stays locked in the part. So you may pay back the time you win in scrap.',
        },
      ],
      parts: [
        {
          id: 'eject',
          title: 'When the part may leave',
          teach: [
            'A part may leave the mould once its thickest section is stiff enough to be pushed out without deforming. The temperature at which that is true is the ejection temperature, a value the material supplier gives in the datasheet.\n\nThree things decide how fast the part gets there: the wall thickness, which counts squared; the mould temperature, how warm the steel is kept; and how well the water takes the heat away. The setter controls the last two.',
          ],
          why: [
            'The part only becomes stiff when its thickest section is below the ejection temperature. The heat travels through the wall to the cold steel and the water, so wall thickness, steel temperature and water supply decide how fast.',
          ],
          simpler: [
            'Think of a fresh cookie that is soft and bends when you lift it off the tray. You wait until even the thickest cookies are firm enough to pick up. The mould waits in the same way until the thickest part is stiff.',
          ],
          ask: ['r0'],
        },
        {
          id: 'mouldtemp',
          title: 'The mould temperature',
          teach: [
            'The mould temperature is set on a temperature control unit: a box next to the press that heats or cools water, or oil, and pumps it through the cooling channels. Colder steel cools faster, but not for free.\n\nToo cold gives a dull surface, visible flow lines and frozen-in stress. Semi-crystalline plastics such as PA then cannot form all their crystals in the mould, so they keep shrinking for days. That is why datasheets give a mould temperature, for example 80 °C for PA6.',
          ],
          why: [
            'Colder steel removes heat faster, but a wall that is too cold makes the outer layer freeze at once. That gives a dull surface and frozen-in stress, and in PA the crystals have too little time to form.',
          ],
          simpler: [
            'Think of chocolate poured on a cold plate. The outside sets at once and turns dull, and stress stays locked in. Cooling too cold has a price, even though it is fast.',
          ],
          ask: ['r3'],
        },
        {
          id: 'flow',
          title: 'Water that flows well',
          teach: [
            'Water must flow fast enough for turbulent flow: swirling rather than gliding in layers, because swirling water takes heat away much better. Limescale in the channels works like insulation.\n\nA good check: the water should come out only a few degrees warmer than it went in. A big difference means too little flow. Hot spots, places the water does not reach, such as a long core with no channel inside, set the cycle for the whole part.',
          ],
          why: [
            'In water that glides in layers, only the layer along the wall picks up heat. Swirling water mixes cold and warm together, so fresh cold water keeps reaching the wall and it carries away much more heat.',
          ],
          simpler: [
            'Think of a pan of water on the stove. Without stirring, only the bottom layer heats up. With a spoon everything mixes and the heat reaches everywhere. Swirling cooling water carries heat away much better in the same way.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'steps',
          title: 'Cooling time step by step',
          teach: [
            'Setters often add seconds of cooling “to be safe”. The professional way to find the real minimum: lower the cooling time in small steps, for example one second, and measure the critical dimension or the warp of each step after the parts have cooled to room temperature.\n\nThe last step where every part is in spec, plus a small margin, becomes the setting. Then log it with the reason, so nobody adds the seconds back without data.',
          ],
          why: [
            'Without measuring, every extra second is a guess. Lowering step by step finds the limit where the dimension just falls outside tolerance, and a small margin before that is the true minimum.',
          ],
          simpler: [
            'Think of the heating at home. You turn the thermostat lower step by step until it gets too cold, and then pick the last setting that still felt fine. You look for the lowest cooling time the same way.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'minimum',
          title: 'A mould with four cavities',
          example: {
            kind: 'worked',
            text: 'A 4-cavity mould runs a 24-second cycle with 14 seconds of cooling: 3,600 / 24 × 4 = 600 parts per hour. The setter lowers cooling in one-second steps and measures the critical length of each step after 24 hours. At 11 seconds every part is in spec; at 10 seconds the length goes out.\n\nShe sets 11.5 seconds. The cycle becomes 24 − 2.5 = 21.5 seconds and output 3,600 / 21.5 × 4 ≈ 670 parts per hour: about 12% more from the same press and mould.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What setters say: “Water out is eight degrees warmer than water in. That circuit is half blocked; descale it before you touch the cooling time.”',
      recall: [
        {
          lintOk: 'Screw speed and metering stroke are real setter settings, only not the ones that stiffen the part sooner.', q: 'A part may leave the mould as soon as its thickest section is stiff enough. Which two things can the setter change to get there faster?',
          options: ['The wall thickness and the weight of the shot', 'The screw speed and the metering stroke', 'The clamp force and the cavity pressure', 'The mould temperature and the water flow'],
          answer: 'The mould temperature and the water flow',
          why: 'The wall thickness is fixed in the design. The setter controls the mould temperature and the flow of the cooling water.',
        },
        {
          q: 'Warm plastic parts come out of the mould. The setter puts them aside first and only measures them once they are at room temperature. Why?',
          options: ['Warm parts are too soft to measure', 'The measuring machine works well at room temperature', 'They still shrink and distort while cooling', 'The data sheet prescribes room temperature for the dimensions'],
          answer: 'They still shrink and distort while cooling',
          why: 'A warm part has not finished shrinking. The dimension you measure at once does not match the one the customer gets.',
        },
        { q: 'Water flows through a mould to cool the part. It comes out much warmer than it went in. What does that suggest?',
          options: ['Too little flow, from scale or a kink', 'The mould temperature is set too low', 'The cooling works well and carries much heat away', 'The melt temperature is set too high'],
          answer: 'Too little flow, from scale or a kink',
          why: 'With enough flow the water warms only a few degrees. A big rise looks like good cooling, but means the water moves too slowly to get the heat out.',
        },
        {
          q: 'The data sheet for nylon (PA) asks for a fairly warm mould. Why is that?',
          options: ['So that the heater bands last longer', 'Otherwise the part shrinks again later', 'So that the parts take colour better', 'To save energy per part'],
          answer: 'Otherwise the part shrinks again later',
          why: 'PA is semi-crystalline; crystals that do not form in the mould form later, and the part shrinks in stock.',
        },
        {
          q: 'In a trial all parts were still good at 11 seconds of cooling, but not at 10. So you set the cooling time to 11.5 seconds. What do you write on the setup sheet?',
          options: ['The bare number, the rest stays in the setter’s head', 'The value, with its reason and the data from the trial', 'The lowest cooling time at which a part still left the mould', 'The cooling time of the previous mould for the same part'],
          answer: 'The value, with its reason and the data from the trial',
          why: 'With the reason and the measurements recorded, nobody can add the seconds back without data.',
        },
      ],
      practice: [
        {
          q: 'Water through channels in the mould carries away the heat of the part. What does each of these things mean for that cooling?',
          kind: 'match',
          pairs: [
            ['Water leaves much warmer', 'Too little flow'],
            ['A long core with no channel', 'A hot spot that sets the cycle'],
            ['Scale in the channels', 'Insulation that holds heat back'],
            ['Swirling water', 'Carries heat away far better than layered water'],
          ],
          why: 'Water that flows slowly gets hot and then takes up little more heat. Swirling water keeps bringing cool water past the steel. Scale works like a coat that keeps the heat in, and where there is no channel the heat has a long way to go through the steel.',
        },
        {
          q: 'You want to know how briefly a plastic part may cool in the mould without its size going wrong. Put the steps in the right order.',
          kind: 'order',
          items: ['Lower the cooling time by a small step', 'Let the parts from that trial reach room temperature', 'Measure the most important dimension of those cooled parts', 'Record the last cooling time with a good dimension, plus a small margin'],
          why: 'You repeat lowering, cooling and measuring until the dimension just falls outside tolerance; then you record the last good step with a margin.',
        },
      ],
      situation: {
        scene: 'You’re on a gemba walk with the production manager. A mould for a PA6 housing runs with its temperature control unit at 40 °C. The setter says: “Colder is faster, and the parts look fine at the press.”\n\nThe customer has complained about housings that do not fit after a week in stock.',
        ask: 'What do you ask?',
        model: 'What mould temperature does the PA6 datasheet ask for? If it says around 80 °C, we may be stopping the crystals from forming in the mould, so the housings keep shrinking in the warehouse, which fits the complaint.\n\nCan we measure housings at the press, after 24 hours and after a week, at both settings? Then we see whether the seconds we gain cost us parts at the customer.',
        rubric: [
          'Links a cold mould to shrinkage after moulding in PA',
          'Checks the setting against the datasheet',
          'Proposes measuring dimensions over time at both settings',
        ],
      },
      sayIt: 'Explain to an operator in 60 seconds why the cooling time should be found by measuring, not by feel.',
      terms: [
        { term: 'Ejection temperature', def: 'The temperature at which the part is stiff enough to be pushed out without deforming; from the datasheet.' },
        { term: 'Mould temperature', def: 'How warm the mould steel is kept by the water or oil in the cooling channels.' },
        { term: 'Temperature control unit', def: 'The unit next to the press that heats or cools water or oil and pumps it through the mould.' },
        { term: 'Turbulent flow', def: 'Swirling water flow in a channel; it carries heat away much better than slow, layered flow.' },
      ],
    },
    {
      id: 'eng.moulding.cavities',
      gist: 'More cavities raise output but need a costlier mould and larger press; compare on cost per part and watch the fill balance.',
      film: 'eng.moulding.cavities',
      title: 'More cavities or a faster cycle',
      pre: [
        {
          lintOk: 'Clamp force is the press figure a learner may think is needed; the sum only needs cavities and cycle time.', q: 'A 6-cavity mould runs a 36-second cycle; a 4-cavity mould for the same part runs 18 seconds. Which makes more parts per hour?',
          options: ['The 6-cavity mould: it has more cavities', 'You cannot tell without the clamp force', 'They make the same', 'The 4-cavity: 800 against 600 per hour'],
          answer: 'The 4-cavity: 800 against 600 per hour',
          why: '3,600 / 18 × 4 = 800 and 3,600 / 36 × 6 = 600 parts per hour.',
        },
      ],
      parts: [
        {
          id: 'cost',
          title: 'More cavities: output and price',
          teach: [
            'Output can grow in two ways: more cavities per shot, or a shorter cycle. More cavities rarely come free in time: a bigger shot takes longer to dose and fill, and the bigger mould needs a bigger press with a higher hourly rate.\n\nMould cost rises with every cavity, though less than in proportion, because the mould base, the steel frame that holds the cavities, and the design are shared. So the engineer compares options on cost per part over the expected volume, not on output alone.',
          ],
          why: [
            'An extra cavity gives more parts per shot, but the shot gets bigger. It doses and fills for longer, the mould gets bigger and the press heavier, so you work out the gain per part over the whole volume.',
          ],
          simpler: [
            'Think of an ice cube tray with many compartments. More compartments give more cubes at a time, but the tray is bigger and fits the freezer badly. You look at what each cube costs, not just how many come out.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'balance',
          title: 'Fill balance',
          teach: [
            'In a multi-cavity mould every cavity should fill at the same moment with the same pressure: fill balance. A naturally balanced runner gives each cavity the same flow path, for example in an H-pattern, where the runner splits in two and then in two again.\n\nPoor balance shows as different part weights. The cavity that fills first gets packed hard and may flash; the last one may be short or sink. So weigh the parts per cavity: the spread tells you how balanced the mould is.',
          ],
          why: [
            'The melt takes the path of least resistance. If every cavity has the same flow path, they fill together; otherwise one cavity is already full and packed hard while the other is still filling.',
          ],
          simpler: [
            'Think of a garden sprinkler that divides water over several hoses. If the hoses are equally long, water arrives everywhere at the same time. If one hose is longer, it falls behind. Each cavity fills together when the flow paths are equal.',
          ],
          ask: ['r2'],
        },
        {
          id: 'hot',
          title: 'Hot runner and valve gate',
          teach: [
            'A hot runner, the heated manifold that keeps the plastic molten up to the cavities, saves runner material and often cycle time. Each nozzle has its own heater zone, so the setter can trim the balance with temperature.\n\nA valve gate goes further: a needle in each nozzle opens and closes the gate on command. That gives a clean gate mark and control over when each cavity fills.',
          ],
          why: [
            'A hot runner keeps the plastic liquid up to the cavity, so no runner freezes that you have to scrap or melt again. A needle turns the closing of each gate into a command instead of a matter of freezing.',
          ],
          simpler: [
            'Think of a flask with a little tap. The water stays hot until you pour, and the tap opens and closes whenever you want. A hot runner keeps the plastic warm in the same way, and a needle opens the gate on command.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'family',
          title: 'Family mould and risk',
          teach: [
            'A family mould makes different parts in one shot, such as a lid and its base. Handy for a set that is always ordered together, but the parts rarely fill alike, and if one part has a problem or is needed in other numbers, the whole mould suffers.\n\nMore cavities also means more risk in one tool. If one cavity is damaged, the shop blocks it and runs on the rest: an 8-cavity mould that loses one runs at 7/8 of its output.',
          ],
          why: [
            'All cavities share one shot and one cycle, so any problem with one cavity affects the whole mould. Parts of different sizes fill differently, and a cavity that has to be closed off costs part of the output at once.',
          ],
          simpler: [
            'Think of a lunchbox with compartments for different things. If the box is dropped, everything is affected. If one compartment breaks, you cannot use it and the box holds less. A problem with one cavity affects the whole mould in the same way.',
          ],
          ask: ['r0'],
        },
        {
          id: 'twomoulds',
          title: 'Two moulds for caps',
          example: {
            kind: 'faded',
            text: 'A customer needs 2 million caps a year. Option A: a 4-cavity mould at a 20-second cycle, on a press at €60 per hour; mould €80,000. Option B: an 8-cavity mould at 24 seconds, on a bigger press at €75 per hour; mould €140,000. Hour rates and prices are assumptions.\n\nA makes 3,600 / 20 × 4 = 720 caps per hour, so 2,000,000 / 720 ≈ 2,778 press hours: about €166,700 a year. B makes 3,600 / 24 × 8 = 1,200 caps per hour.',
            ask: 'What does B cost in press hours per year, and how long does B’s extra €60,000 of mould take to earn back?',
            reveal: 'B needs 2,000,000 / 1,200 ≈ 1,667 hours × €75 = €125,000 a year: about €41,700 less than A. Payback: 60,000 / 41,700 ≈ 1.4 years, about 17 months. At this volume B wins; at a quarter of the volume, the payback would be almost six years.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Cavity three runs heavy. Take five degrees off that nozzle and weigh again.”',
      recall: [
        {
          q: 'A mould makes eight parts at once, each in its own cavity. One cavity gets damaged and is closed off. What happens to the output per hour?',
          options: ['The output drops to seven eighths', 'The output drops to half', 'The output stays the same, because the cycle is the same', 'The output rises, because the press is less loaded'],
          answer: 'The output drops to seven eighths',
          why: 'The press still runs just as fast, but each time seven parts come out instead of eight. A closed cavity like that does not stand out, because the press does not stop. Yet every part gets more expensive.',
        },
        {
          q: 'For an order you can choose a mould that makes 4 or 8 parts at a time. The one with 8 costs much more but gives more per hour. What do you compare the two on?',
          options: ['On the number of parts that come out per hour', 'On the price you pay for the mould', 'On the cost per part over the whole order', 'On the time the mould needs for one cycle'],
          answer: 'On the cost per part over the whole order',
          why: 'In a small order each part carries a lot of the expensive mould; in a large order the shorter press time wins. Only the cost per part counts both. Choosing on price or on speed shows you half the picture.',
        },
        {
          q: 'A mould makes eight parts at a time. Part 1 keeps getting a thin extra edge, part 8 is not completely full. What is the likely cause?',
          options: ['The pressure on the plastic is set too high', 'The plastic went into the press too wet', 'Cavity 1 fills up earlier than cavity 8', 'Too little plastic goes in per cycle'],
          answer: 'Cavity 1 fills up earlier than cavity 8',
          why: 'The cavity that fills first then gets too much pressure; the last one gets too little. This is called poor fill balance. Too much pressure explains only the edge, too little plastic only the part that is not full. Wet material affects all parts in the same way.',
        },
        {
          q: 'A mould has a hot runner: the plastic stays liquid up to the cavities. A valve gate is added to it. What does that add?',
          options: ['A cold runner as an extra manifold', 'A second injection unit next to the first', 'Extra clamp force for the mould', 'A needle that closes the gate on command'],
          answer: 'A needle that closes the gate on command',
          why: 'The needle gives a clean gate mark and lets the setter control when each cavity fills.',
        },
        {
          q: 'You are having a mould with eight cavities made. On the drawing one straight channel runs past the cavities: the first is close to it, the last far away. Which question to the toolmaker matters most?',
          options: ['Is there room for extra cavities along this channel?', 'Is the last cavity full as quickly as the first?', 'Can the channel be shorter, so there is less waste?', 'Can the cooling time be longer, so the parts stay flat?'],
          answer: 'Is the last cavity full as quickly as the first?',
          why: 'If the first cavity fills much earlier, it gets an extra edge and the last one stays short. That is hard to fix once the mould is built. So the channel often gets a shape in which the way to each cavity is equally long. More cavities only make this problem bigger.',
        },
      ],
      practice: [
        {
          lintOk: 'A worn check ring gives short shots too, so it is the real near miss next to fill balance.', q: 'A mould has several cavities. You want to know whether they fill at the same time and equally. What shows that they do not? Select all that apply.',
          kind: 'all',
          options: ['The parts from all cavities weigh the same', 'Parts from one cavity are heavier than from another', 'The screw gives less in one shot than in the next', 'One cavity overflows and another does not fill', 'The plastic travels equally far to every cavity'],
          answers: ['Parts from one cavity are heavier than from another', 'One cavity overflows and another does not fill'],
          why: 'A cavity that fills earlier gets more plastic and becomes heavier or overflows. The last one falls short. A leaking screw also causes variation, but from shot to shot and in all cavities at once.',
        },
        {
          q: 'A mould makes several parts at once. The plastic goes through channels to the cavities, the empty shapes. What does each of these items do?',
          kind: 'match',
          pairs: [
            ['Hot runner', 'Keeps the plastic liquid right up to the cavities'],
            ['Valve gate', 'Opens and closes the entrance of a cavity with a needle'],
            ['Channels in the shape of an H', 'Gives each cavity a path of the same length'],
            ['Family mould', 'Makes different parts in one go'],
          ],
          why: 'In a hot channel nothing sets, so there is no waste. The needle decides when a cavity may fill. With paths of the same length all cavities fill at the same time. That is harder in a family mould, as each cavity is different there.',
        },
      ],
      situation: {
        scene: 'You’re in a quotation review at a moulder. Sales wants to offer a 16-cavity mould for a new cap “because more cavities is always cheaper per part”.\n\nThe forecast is 600,000 caps a year.',
        ask: 'What do you ask?',
        model: 'At 600,000 a year, how many press hours do we actually save with 16 cavities against, say, 8, and does that saving pay back the extra mould cost within the product’s life?\n\nAnd what risk does 16 bring: fill balance across 16 cavities, a bigger press, a longer approval? Let’s compare cost per part for both options over the expected volume before we quote.',
        rubric: [
          'Ties the number of cavities to the volume',
          'Compares extra mould cost with press hours saved',
          'Names balance and risk of a large multi-cavity mould',
        ],
      },
      sayIt: 'Explain to a sales manager in 60 seconds why more cavities is not always cheaper.',
      terms: [
        { term: 'Fill balance', def: 'Every cavity of a mould filling at the same moment with the same pressure.' },
        { term: 'Valve gate', def: 'A hot-runner nozzle with a needle that opens and closes the gate on command.' },
        { term: 'Family mould', def: 'A mould that makes different parts in one shot, such as a lid and its base.' },
      ],
    },
    {
      id: 'eng.moulding.partcost',
      gist: 'Part cost is material, machine, mould and other costs; for small parts the machine usually dominates, for large heavy ones the material.',
      title: 'What a moulded part costs',
      pre: [
        {
          q: 'A customer wants a small plastic part, such as a clip, to be cheaper. A large press makes it. Where does most of the money usually go with such a small part?',
          options: ['Into the time the press runs for it', 'Into the packaging the part goes in', 'Into the colourant that goes into the plastic', 'Into the power to dry the plastic'],
          answer: 'Into the time the press runs for it',
          why: 'A small part uses little plastic, but every part takes press time, and that time is paid by the hour.',
        },
      ],
      parts: [
        {
          id: 'posts',
          title: 'The four cost items',
          teach: [
            'A moulded part’s cost has four main lines. Material: weight per part times price per kg, plus scrap. Machine: the machine hour rate, what an hour of press time costs including operator, energy, depreciation and floor space, divided by good parts per hour. Mould: its price spread over the parts it makes. And extras: packaging, secondary operations, transport.\n\nThe Cost engineering module explains how an hour rate is built; here we use it.',
          ],
          why: [
            'A part costs material, press time and a share of the mould. Each item grows with something different: weight, time or number of parts, so you work them out separately and add them up.',
          ],
          simpler: [
            'Think of a cup of coffee in a cafe. The beans are the material, the barista and the machine are the press time, and the rent of the shop is the mould. The price of the cup is all the items together.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'size',
          title: 'Light or heavy part',
          teach: [
            'Good parts per hour is where the cycle time hides: 3,600 / cycle × cavities × efficiency. Efficiency covers mould changes, start-up scrap and stops; a planner might assume 85%.\n\nSo for small parts the machine line usually dominates, and every second of cycle shows in the price. For large, heavy parts such as a crate, the material line takes over, and a few grams of wall weigh more than a second of cycle.',
          ],
          why: [
            'Machine cost per part is the hourly rate divided by the good parts per hour. A light part is made many times per hour, so every second counts; for a heavy part the plastic weighs more than the time.',
          ],
          simpler: [
            'Think of a photocopier. For a short note the time on the machine costs most, for a thick book the paper weighs more. In the same way the machine dominates a light part, and the material a heavy part.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'mould',
          title: 'Mould and scrap',
          teach: [
            'Mould amortisation: the moulder spreads the mould cost over an agreed number of parts, or the customer pays for the mould separately and owns it. Both are common, so ask which. If it sits in the part price and volumes fall, the moulder never earns the mould back.\n\nScrap counts twice: lost material and lost press time. A scrap rate of 3% adds about 3% to the whole part cost, not just to the material.',
          ],
          why: [
            'The mould is paid back by the parts made on it, so disappointing volumes leave a gap. Scrap costs the plastic and the time in which it was made, so it counts in two places.',
          ],
          simpler: [
            'Think of the joining fee of a gym. You spread it over all the visits you will make. If you go less often, each visit costs more. A moulder spreads the mould over the parts they expect in the same way.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'questions',
          title: 'Questions that matter',
          teach: [
            'A manufacturing engineer or manager weighs which line moves most for the least effort: a second of cycle, a gram of material, a cheaper grade, or fewer cavities in a cheaper mould.\n\nQuestions that sound credible: “What cycle and efficiency is this price calculated on?”, “Is the mould in the part price or paid separately?” and “At what volume does this quote stop being profitable?”',
          ],
          why: [
            'A part price is a sum of lines, and each line has its own driver: cycle time sets the machine line, yield sets the scrap, volume sets the mould share. Change one assumption and the matching line moves.',
          ],
          simpler: [
            'Think of the price of a group trip, worked out for a certain number of people. If fewer come, the price no longer holds. That is why you ask of every price which assumptions it is based on.',
          ],
          ask: ['r4'],
        },
        {
          id: 'pp',
          title: 'A 40-gram PP part',
          example: {
            kind: 'faded',
            text: 'A 40 g PP part runs in a 4-cavity hot runner mould on a 30-second cycle. Assume: PP at €2.00 per kg, 3% scrap, a machine hourly rate of €60, 85% yield, and a mould of €80,000 spread over 1 million parts.\n\nMaterial comes to about €0.082 per part and the mould to €0.080. About 408 good parts per hour leave the press, so the machine costs about €0.147 per part.',
            ask: 'Which item is the biggest, and what is then the smartest first question to bring the cost down?',
            reveal: 'The total is about €0.31 per part and machine time is about half. A second of cycle is worth more here than a gram of plastic; so first ask what limits the cycle and how the 85% yield is built up.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What a cost engineer says: “On this part a second of cycle is worth half a cent, a gram of plastic two-tenths of a cent. Start with the cycle.”',
      recall: [
        {
          q: 'The quote of an injection moulder shows an hourly rate for the press. Your client asks what he is paying for with it. Which costs are in it?',
          options: ['The plastic and the colourant that go in', 'The purchase of the mould, the form for his part', 'The operator, the power, the press and the space', 'The packaging, the finishing and the transport'],
          answer: 'The operator, the power, the press and the space',
          why: 'The rate covers everything that goes on as long as the press runs, whichever product is on it. Plastic, mould and packaging belong to this one product. So they are separate in the quote.',
        },
        {
          q: 'A moulder paid for a mould himself and charges a fixed share of that cost per part, based on an agreed number. The customer takes far fewer and pays nothing extra. What happens to the mould cost?',
          options: ['He earns it back, at less profit per part', 'He can no longer earn all of it back', 'It falls too, as the mould wears less', 'It moves to the hourly rate of the press'],
          answer: 'He can no longer earn all of it back',
          why: 'Each part sold pays a small piece of the mould. If there are fewer, a piece stays unpaid, and less wear does not bring that money back. If the customer pays for the mould separately beforehand, the moulder does not run this risk.',
        },
        {
          q: 'A plant makes large, heavy plastic crates. Which item is usually the largest part of the cost per crate?',
          options: ['Machine time', 'Packaging', 'Material', 'Mould'],
          answer: 'Material',
          why: 'A heavy crate holds a lot of plastic, and you pay for that by the kilo. With a small part it is the other way round: there the time on the press costs most. So if you want a cheaper crate, look at the weight first.',
        },
        {
          q: 'A plant works out what one rejected moulded part costs. The press simply kept running and the part goes out as waste. Which cost do you add to the lost material?',
          options: ['The time to set up the press again', 'The time to look for the cause at the press', 'The time to grind and dry the material', 'The time the press spent on the part'],
          answer: 'The time the press spent on the part',
          why: 'The press spent as long on the faulty part as on a good one, and it has to do so again for the new part. You count set-up, searching or grinding if the press stopped for it or if you reuse the material. That did not happen here.',
        },
        {
          q: 'A moulder quotes a price per part for a small, light cap. You pay for the mould separately. You want to know whether the biggest cost item in that price is right. What do you ask?',
          options: ['Over how many parts is the mould spread?', 'Which weight and price per kilo is it based on?', 'Which packaging and transport is it based on?', 'Which cycle time and efficiency is it based on?'],
          answer: 'Which cycle time and efficiency is it based on?',
          why: 'For a small part most of the money is in the press time, and that follows from the cycle time and the efficiency. For a heavy part, such as a crate, you first ask about weight and price per kilo. The mould is not in this price, so that question checks nothing.',
        },
        {
          q: 'The price per part of a product now includes a share of the mould. The customer would rather pay for the mould separately and own it. What changes in the piece price?',
          options: ['The mould item drops out of the piece price, the rest stays', 'The machine item drops out, because the mould is paid for', 'The material gets cheaper, because there is less scrap', 'Nothing: a mould belongs in the piece price'],
          answer: 'The mould item drops out of the piece price, the rest stays',
          why: 'If the mould is paid separately, the moulder does not have to spread it over the parts. Material and machine remain.',
        },
      ],
      practice: [
        {
          q: 'The price of a moulded part is made up of four items. Four things change at the supplier, and each makes one item dearer per part. Which item goes with which change?',
          kind: 'match',
          pairs: [
            ['Material', 'Each part gets a few grams heavier, in the same time'],
            ['Machine', 'Each part has to cool longer in the press'],
            ['Mould', 'The client stops after half of the agreed number'],
            ['Other', 'Each part now goes into a bag of its own'],
          ],
          why: 'You pay for plastic by the kilo. You pay for the press by the hour, so longer cooling gives fewer parts an hour and makes each part dearer. You buy the mould once: spread it over fewer parts, and each part carries more. That way you see with which item a supplier has to explain a higher price.',
        },
        {
          q: 'A client orders 200,000 caps. With each stroke (a shot) a press makes several caps at once. The planner wants to know how many hours that takes. In what order does he work it out?',
          kind: 'order',
          items: ['Divide 3,600 by the cycle time: the shots per hour', 'Multiply the shots per hour by the cavities in the mould: caps per hour', 'Take off stops and scrap: the good caps per hour', 'Divide the order by the good caps per hour'],
          why: 'The cycle time says how often the press makes a shot per hour, and each cavity gives one cap per shot. That is the result on paper. Stops and scrap still come off that. If the planner forgets them, he promises a date the press will not make.',
        },
      ],
      situation: {
        scene: 'You’re with the managing director of a moulder. A big customer demands 5% off the price of a high-volume clip from next year.\n\nSales wants to say no.',
        ask: 'What do you look at before answering?',
        model: 'What is the clip’s cost build-up: material, machine time and mould? If machine time is half the cost, two seconds off the cycle may give most of that 5% without touching our margin.\n\nLet’s check the real cycle and efficiency against the calculation, the scrap rate, and whether the mould is already paid off. Then we answer with numbers, perhaps a lower price in exchange for a joint cycle improvement.',
        rubric: [
          'Breaks the price into material, machine time and mould',
          'Looks for cycle and scrap gains before giving up margin',
          'Checks whether the mould is already amortised',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds what the price of a moulded part is made of.',
      terms: [
        { term: 'Machine hour rate', def: 'What an hour of press time costs, including operator, energy, depreciation and floor space.' },
        { term: 'Mould amortisation', def: 'Spreading the mould’s price over the parts it makes, as a cost per part.' },
        { term: 'Scrap rate', def: 'The share of parts made that is rejected; it costs material and press time.' },
      ],
    },
    {
      id: 'eng.moulding.materials',
      gist: 'A mould is made for the shrinkage of one plastic; hygroscopic types such as PA and PC must be dried first, and regrind weakens plastic.',
      figure: 'eng.moulding.dryer',
      title: 'Plastics, drying and regrind',
      pre: [
        {
          q: 'Nylon (PA) granules come straight from an opened bag. What is the main risk if you mould them without drying?',
          options: ['The colour is off', 'The mould gets too hot', 'Nothing, nylon comes dry from the supplier', 'Brittle parts and silver streaks from moisture'],
          answer: 'Brittle parts and silver streaks from moisture',
          why: 'Nylon absorbs moisture from the air; in the hot barrel that water attacks the plastic and turns to steam streaks.',
        },
      ],
      parts: [
        {
          id: 'families',
          title: 'Four common plastics',
          teach: [
            'Moulding plastics are thermoplastics: they melt when heated and set when cooled, again and again, like candle wax. Four cover much of what you see.\n\nPP (polypropylene): cheap, tough, resists chemicals; caps, crates, car interiors. ABS: stiff with a nice surface; housings. PA (polyamide, better known as nylon): strong and heat-resistant, often glass-filled, with short glass fibres mixed in for stiffness; parts under the bonnet. PC (polycarbonate): clear and hard to break; lenses and covers.',
          ],
          why: [
            'The chains of a thermoplastic hold on to each other only loosely. Heat makes them mobile, cooling sets them again, and that can be repeated each time.',
          ],
          simpler: [
            'Think of butter in a pan. It melts, sets again in the fridge, and you can melt it again without anything changing. A thermoplastic behaves like this, which is why the same plastic can be processed again.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'crystals',
          title: 'Amorphous or semi-crystalline',
          teach: [
            'Engineers split plastics into two families. Amorphous plastics such as ABS and PC set like glass, their molecules in a random tangle: they shrink little, about 0.5%, and can be clear.\n\nSemi-crystalline plastics such as PP and PA form tiny ordered crystals as they cool: they shrink more, often 1 to 2%, and less evenly, so they warp more easily. That is why a mould built for ABS does not make the right size part in PP: the steel was cut larger by the shrinkage of the planned plastic.',
          ],
          why: [
            'When crystals form, the chains pack closer than in a tangle. That closer packing is extra shrinkage, and because it does not happen at the same speed everywhere, the part shrinks unevenly.',
          ],
          simpler: [
            'Think of spaghetti. A tangle takes more room than the same spaghetti laid neatly side by side. Crystals are that neat stacking: the chains pack closer, so the part gets smaller. It does not happen at the same speed everywhere, so it can warp.',
          ],
          pictures: [
            { id: 'eng.moulding.materials.plastics', alt: 'Table of the four common plastics PP, ABS, PA and PC and the parts each is used for.' },
          ],
          ask: ['r5'],
        },
        {
          id: 'water',
          title: 'Water in the granules',
          teach: [
            'Some plastics are hygroscopic: they absorb water from the air. PA, PC, PET (the bottle plastic) and PBT (used for plugs and connectors) must be dried first, typically 2 to 4 hours at 80 to 120 °C (PET hotter) in a dryer that blows very dry air through the granules.\n\nShops check that air’s dew point, the temperature at which its moisture would condense; −40 °C means very dry. Wet material gives splay, silver streaks, and worse, weak parts that look fine but break later. PP hardly absorbs water.',
          ],
          why: [
            'Water soaks into the granules and is released in the hot barrel. In PA and PC it also attacks the chains, so a part can look fine and still be more brittle.',
          ],
          simpler: [
            'Think of a salt shaker in a humid kitchen. The salt pulls water from the air and clumps. Some plastic granules do the same, and that water has to go before the granules enter the hot barrel.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'regrind',
          title: 'Regrind weakens plastic',
          model: { id: 'eng.moulding.materials.regrind', after: 0 },
          teach: [
            'Regrind is plastic that is ground up and fed back into the hopper: runners, the plastic channels that fed the cavities, and rejected parts. It saves material, but each pass through the hot barrel shortens the long molecules a little, so the plastic gets weaker.\n\nCustomers often allow a maximum, for example 10 to 25%, and some safety or medical parts none. A grinder next to the press is normal; an unclear mixing ratio is a quality risk.',
          ],
          why: [
            'Each pass through the hot barrel and along the screw cuts some of the long chains. Shorter chains carry less force, so more regrind gives weaker parts.',
          ],
          simpler: [
            'Think of paper made from old paper. With every round the fibres get shorter, so the paper gets weaker. Regrind works like this: the chains get shorter with every pass through the hot barrel.',
          ],
          ask: ['r2'],
        },
        {
          id: 'colour',
          title: 'Colour and changeovers',
          teach: [
            'Colour usually comes from masterbatch: coloured granules mixed in at a few percent. A colour change means purging: pushing new material through the barrel until no old colour shows.\n\nDark to light is slowest; black to white can take an hour and a lot of scrap. Good planners sequence light to dark. What engineers argue about: whether a cheaper version of the plastic from another supplier is “the same”. Ask for a trial and a signed-off change, never a silent swap.',
          ],
          why: [
            'Traces of the previous colour stay in the barrel until new material carries them off. A little light in dark goes unnoticed, a little dark in light does not.',
          ],
          simpler: [
            'Think of a blender you do not rinse well. After beetroot juice a coloured ring stays behind, and you notice it in a light smoothie. In a dark smoothie you see nothing, so you make light smoothies before dark ones.',
          ],
          ask: ['r3'],
        },
        {
          id: 'dryer',
          title: 'A dryer that runs low',
          example: {
            kind: 'worked',
            text: 'A shop moulds a bracket from PA6 with 30% glass fibre: nylon reinforced with short glass fibres. The dryer holds 50 kg and the press uses 12 kg per hour. Drying time is 4 hours, so the dryer must hold at least 4 × 12 = 48 kg to deliver dry material continuously: just enough.\n\nThe night shift lets it run low, then tops it up with 20 kg of fresh, wet granules at once. Those 20 kg are used up within 20 / 12 ≈ 1.7 hours, so none of it dried 4 hours. The next morning, quality finds brittle brackets from the night.',
          },
          pictures: [
            { id: 'eng.moulding.materials.dryer', alt: 'The dryer example in three steps: 4 times 12 is 48 kilos, the night shift lets it run low, 20 kilos last about 1.7 hours.' },
          ],
          ask: ['r0'],
        },
      ],
      said: 'What engineers say: “That’s splay. Check the dew point on the dryer before you touch the process.”',
      recall: [
        {
          q: 'A press switches its nylon job to a mould with many more cavities and now uses far more granules per hour. The dryer keeps its settings and its hopper is kept full. What do you expect?',
          options: ['No risk: the hopper stays full, so a granule gets as much drying time as before', 'No risk: the drying air is as hot and as dry as before, so the result is the same', 'A risk: granules stay in longer as more must be held ready, so they may yellow', 'A risk: granules pass through sooner and may reach the screw before they are dry'],
          answer: 'A risk: granules pass through sooner and may reach the screw before they are dry',
          why: 'Drying time follows from what the dryer holds and what the press uses. Draw more per hour from the same content and each granule spends less time in the dry air.',
        },
        {
          q: 'Plastic arrives as granules. Water in the granules attacks the plastic when it gets hot, so many kinds go into a dryer first. Which kind can usually do without?',
          options: ['Nylon (PA), known from tights and gear wheels', 'Polypropylene (PP), known from tubs and caps', 'Polycarbonate (PC), known from safety glasses', 'PET, known from drinks bottles'],
          answer: 'Polypropylene (PP), known from tubs and caps',
          why: 'It is down to the molecules: those of PP repel water, those of nylon, PC and PET attract it. Only when PP has got wet on the outside do you blow it dry for a while.',
        },
        {
          q: 'Regrind is scrap and rejects ground up and fed back into the press. Why do customers allow only a limited percentage of it?',
          options: ['Regrind is more expensive than new granules', 'Regrind gives the part another colour', 'Each pass through the barrel weakens the plastic', 'Regrind clumps in the hopper and blocks the granule feed'],
          answer: 'Each pass through the barrel weakens the plastic',
          why: 'Heat and the rubbing in the screw shorten the long molecules, which lowers strength.',
        },
        {
          q: 'On one press you run the same plastic in several colours one after another and purge the barrel in between. Which colour sequence costs the least purging time and scrap?',
          options: ['Light to dark', 'Dark to light', 'Alternate light and dark', 'Order does not matter'],
          answer: 'Light to dark',
          why: 'A little light residue disappears in a dark colour; the reverse needs long purging.',
        },
        {
          q: 'An injection moulder grinds up rejected parts and uses the granules again. That works because the plastic is a thermoplastic. What does a thermoplastic do when you heat it?',
          options: ['It does not melt, however hot you make it', 'It gets hard and does not melt after that', 'It melts, and sets again when it cools', 'It gives off water and becomes like new'],
          answer: 'It melts, and sets again when it cools',
          why: 'The long molecules hold on to each other loosely. Heat makes them mobile, cooling sets them again, and that can be done time after time. Plastic that hardens for good cannot be melted again.',
        },
        {
          q: 'Plastic shrinks as it cools, and then a part can warp. You are looking for a kind for a lid that must stay flat. With which kinds is the risk greatest?',
          options: ['With kinds without crystals, such as ABS and PC', 'With kinds that form crystals, such as PP and nylon', 'The risk is equally great with both groups', 'With kinds in a dark colour, because they get hotter'],
          answer: 'With kinds that form crystals, such as PP and nylon',
          why: 'In such plastics the molecules pack closely together in crystals. That gives extra shrinkage. It does not happen at the same speed everywhere in the part, and that makes it warp.',
        },
      ],
      practice: [
        {
          q: 'A designer is looking for a plastic for four products. He can choose from PP, ABS, PA (nylon) and PC. Which goes with what?',
          kind: 'match',
          pairs: [
            ['PP', 'A crate: cheap, and it has to take some knocks'],
            ['ABS', 'The outside of a vacuum cleaner: stiff and nicely smooth'],
            ['PA', 'A part next to the engine: strong, and resistant to heat'],
            ['PC', 'A cover over a lamp: clear and almost unbreakable'],
          ],
          why: 'PP is cheap and tough. ABS gives a nice surface. PA, often with glass fibre in it, stays strong when hot. PC is transparent and hardly breaks. So you choose by what the product has to do, and then take the cheapest that manages it.',
        },
        {
          q: 'Some plastic granules take up water from the air. That gives bad parts, so those granules go into a dryer first. For which kinds is that true? Select all that apply.',
          kind: 'all',
          options: ['PA (nylon, from gear wheels)', 'PP (from tubs and caps)', 'PC (from safety glasses)', 'PBT (from connectors)', 'PET (from drinks bottles)'],
          answers: ['PA (nylon, from gear wheels)', 'PC (from safety glasses)', 'PBT (from connectors)', 'PET (from drinks bottles)'],
          why: 'PA, PC, PBT and PET absorb water from the air. PP hardly absorbs water, so it usually goes into the barrel without drying.',
        },
      ],
      situation: {
        scene: 'You’re at a moulder with a scrap problem on a nylon part. Scrap is high on Monday mornings and after holidays.\n\nThe team thinks it is the mould warming up.',
        ask: 'What do you ask about the material?',
        model: 'What happens to the material over the weekend: does it stay in the dryer, in the hopper, or in an open bag? Nylon is hygroscopic, so granules standing on the press for two days may be wet on Monday.\n\nCan we check the dryer settings and dew point log, and compare the scrap in the first hours with when fresh material was loaded?',
        rubric: [
          'Suspects moisture in hygroscopic material, not only the mould',
          'Asks how material is stored and dried over the weekend',
          'Proposes checking dryer data against the scrap pattern',
        ],
      },
      sayIt: 'Explain to a planner in 60 seconds why drying, regrind and colour order affect quality and lost time.',
      terms: [
        { term: 'Hygroscopic', def: 'Absorbs moisture from the air; must be dried before moulding (PA, PC, PET, PBT).' },
        { term: 'Dew point', def: 'The temperature at which moisture in air would condense; a low dew point (around −40 °C) means very dry dryer air.' },
        { term: 'Splay', def: 'Silver streaks on the surface, often from moisture in the granules.' },
        { term: 'Regrind', def: 'Ground-up runners and rejects mixed back into fresh material.' },
        { term: 'Masterbatch', def: 'Concentrated colour granules mixed in at a few percent.' },
        { term: 'Semi-crystalline', def: 'Plastics such as PP and PA that form tiny crystals on cooling, so they shrink more and warp more easily.' },
      ],
    },
    {
      id: 'eng.moulding.polymers',
      gist: 'Amorphous plastics shrink little and evenly; semi-crystalline ones shrink more, depending on mould temperature, so a material change needs a trial.',
      film: 'eng.moulding.polymers',
      figure: 'eng.moulding.dryer',
      title: 'Amorphous and semi-crystalline plastics',
      pre: [
        {
          q: 'A mould was built for ABS, which shrinks about 0.5%. Someone runs PP, which shrinks about 1.5%, in it. What happens to the part size?',
          options: ['Parts come out about 1% too small', 'Parts come out a little too large', 'The size stays the same', 'The parts do not fill the cavity'],
          answer: 'Parts come out about 1% too small',
          why: 'The cavity was cut 0.5% oversize for ABS; PP shrinks about 1% more, so its parts end up about 1% smaller.',
        },
      ],
      parts: [
        {
          id: 'amorph',
          title: 'Amorphous: softens gradually',
          teach: [
            'Every plastic belongs to one of two families, and the family tells the setter how it behaves. In an amorphous plastic, such as ABS, PC or acrylic (PMMA), the long molecules stay tangled at random.\n\nIt has no sharp melting point. Above its glass transition temperature it slowly softens from hard to rubbery to runny, like warm toffee. For PC that is around 145 °C, which is why PC keeps its shape in boiling water and ABS softens a lot earlier.',
          ],
          why: [
            'The chains lie in a tangle with no fixed place. So there is no moment when everything lets go at once; they come loose gradually as it gets warmer.',
          ],
          simpler: [
            'Think of syrup from the fridge. It does not turn runny all at once but gets thinner slowly as it warms. An amorphous plastic softens gradually in the same way, with no sharp point where it melts.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'crystal',
          title: 'Semi-crystalline: sharp melting point',
          teach: [
            'A semi-crystalline plastic, such as PP, PA or POM, forms tiny ordered crystals as it cools. It has a sharp melting point, about 220 °C for PA6, and sets quickly once it drops below it. So it needs fast injection and a gate that does not freeze too soon.\n\nThe share of the plastic that crystallises is its crystallinity. It decides stiffness, chemical resistance and shrinkage, and it depends on how slowly the part cools: a warmer mould gives more crystals.',
          ],
          why: [
            'Crystals all melt around the same temperature, so there is a sharp melting point. Below it they form quickly, and that blocks a gate that is too cold.',
          ],
          simpler: [
            'Think of bacon fat in a cold pan. It stays liquid while hot, but as soon as the pan cools it sets fast. A semi-crystalline plastic also sets quickly once it drops below its melting point.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'aftershrink',
          title: 'Post-shrinkage and stress cracking',
          teach: [
            'That links mould temperature to dimensions. A semi-crystalline part from a too-cold mould has too few crystals, and they keep forming at room temperature for days or weeks. That post-shrinkage means parts that fit at the press may not fit at the customer.\n\nAmorphous plastics shrink less and more evenly, so they hold tight tolerances more easily and can be clear. Their weak spot is stress cracking: frozen-in stress plus a chemical, such as a cleaning agent, gives fine cracks.',
          ],
          why: [
            'In a cold mould the chains get no time to order themselves. At room temperature they slowly do so anyway, and because they then pack closer, the part keeps shrinking.',
          ],
          simpler: [
            'Think of a jar of honey left in the cupboard for weeks. Crystals form slowly, even when nobody looks. Likewise a part from a cold mould still forms crystals later, and then it keeps shrinking.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'cavity',
          title: 'Cavity bigger than the part',
          teach: [
            'Shrinkage decides the mould. The toolmaker cuts the cavity larger than the part by the planned shrinkage: cavity size is roughly part size × (1 + shrinkage). So a mould is made for one plastic, or one family of similar grades.\n\nRunning PP in a mould cut for ABS gives parts about 1% smaller: on a 100 mm part, a millimetre. That is why a material change needs a trial and measurements, never just a new bag in the hopper.',
          ],
          why: [
            'The plastic shrinks in the mould while it cools. So the cavity has to be bigger than the part, by exactly the amount of the shrinkage.',
          ],
          simpler: [
            'Think of a tailor who cuts a suit roomier because the fabric shrinks in the wash. They cut for the fabric they will use. A mould is made for the shrinkage of one plastic in the same way.',
          ],
          ask: ['r0'],
        },
        {
          id: 'absmould',
          title: 'A PP cavity with ABS',
          example: {
            kind: 'worked',
            text: 'A PP part must be 100.0 mm long, and PP shrinks about 1.5%. The toolmaker cuts the cavity at 100.0 × 1.015 = 101.5 mm, and the PP part comes out at 100.0 mm.\n\nNow the customer wants the same part in ABS, which shrinks about 0.5%. From the same 101.5 mm cavity it comes out at about 101.5 × (1 − 0.005) ≈ 101.0 mm: a millimetre too long. With a tolerance of ±0.2 mm, the cavity must be changed or a new mould made.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “It’s semi-crystalline. Give it a warm mould, or it keeps shrinking in the box.”',
      recall: [
        {
          q: 'A part must be 50 mm long and the plastic shrinks 2%. What is right for the cavity of the mould?',
          options: ['As long as the part itself', 'Longer than 50 mm: it shrinks afterwards', 'Shorter than 50 mm, because the part shrinks', 'The length does not matter for the final size'],
          answer: 'Longer than 50 mm: it shrinks afterwards',
          why: 'The plastic gets smaller while it cools. So the cavity has to be longer than the part: that way the part ends up on size after shrinking.',
        },
        {
          q: 'In some plastics the molecules line up in neat rows as they cool. In others, the amorphous ones, they stay tangled, as in glass. You can often see through those. Which one is amorphous?',
          options: ['PP, a plastic for clothes pegs and bottle caps', 'PA6 (nylon), a plastic for gears', 'PC, a plastic for visors and safety glasses', 'POM, a plastic for zips and small gears'],
          answer: 'PC, a plastic for visors and safety glasses',
          why: 'Rows of molecules scatter light, so PP, nylon and POM are milky by nature. PC does not have those rows and is clear. Amorphous plastic also shrinks less, so it is easier to get the size right.',
        },
        {
          q: 'A plastic lid has the right size when it comes out of the mould. Three days later it is slightly too small. That is called post-shrinkage. What causes it?',
          hint: 'Look at the word part ‘post’: after which moment of the moulding cycle would that be?',
          options: ['The press held the pressure too briefly while making it', 'New crystals are still forming inside the plastic', 'The steel of the mould shrank after the part was made', 'The granules had not been dried long enough beforehand'],
          answer: 'New crystals are still forming inside the plastic',
          why: 'If the plastic cools fast in a cold mould, the molecules get no time to order themselves. They do that afterwards, for days. They pack closer together and the part gets smaller.',
        },
        {
          q: 'You inject molten nylon into a mould. Just below its melting point nylon turns hard all at once; ABS slowly gets thicker. What does that mean for how you inject nylon?',
          options: ['Slowly, so that the nylon does not run out along the edge', 'Slowly, so that there is more time to form crystals', 'As fast as ABS, but with a colder mould', 'Fast, so that the mould is full before the nylon sets'],
          answer: 'Fast, so that the mould is full before the nylon sets',
          why: 'Nylon is liquid just above its melting point and solid just below it. If you fill too slowly, it sets on the way and the mould stays half empty. ABS thickens gradually and gives you more time. A colder mould makes it worse with nylon.',
        },
        {
          q: 'Nylon forms crystals while it cools in the mould. They make the part stronger, but also smaller. The setter makes the mould 20 degrees warmer. What happens to the crystals?',
          options: ['They melt away again while the part sets', 'There are as many, because it is still the same plastic', 'There are more, because the nylon cools more slowly', 'There are fewer, because a warm mould holds them back'],
          answer: 'There are more, because the nylon cools more slowly',
          why: 'Molecules need time to order themselves. In a warmer mould the nylon stays mobile for longer, so more crystals form. In a cold mould it sets before they are done.',
        },
        {
          q: 'A buyer wants to run a cheaper plastic in an existing mould: semi-crystalline instead of amorphous. According to him it is just another bag in the hopper. What do you answer?',
          options: ['Run a trial first: other shrinkage means another size', 'Fine: the mould fixes the size, so the plastic cannot change it', 'Fine, if the mould is set warmer', 'The colour of the plastic has to be checked first'],
          answer: 'Run a trial first: other shrinkage means another size',
          why: 'The cavity was cut for the shrinkage of one plastic. Another plastic shrinks differently, so the part comes out another size and needs a trial and measurements.',
        },
      ],
      practice: [
        {
          q: 'You compare two plastics, PC and PA6, and a warm mould with a cold one. What goes with what?',
          kind: 'match',
          pairs: [
            ['PC', 'Amorphous: softens gradually'],
            ['PA6', 'Semi-crystalline: sharp melting point'],
            ['Warm mould', 'More crystals in the part'],
            ['Cold mould', 'Post-shrinkage days later'],
          ],
          why: 'PC has no crystals (it is amorphous), so it has no sharp melting point. PA6 does have them. In a warm mould those crystals get time to grow. After a cold mould they still grow later, and then the part shrinks afterwards.',
        },
        {
          q: 'A nylon part from a mould that was too cold is rejected by the customer after a few days. Put what happened in the right order.',
          kind: 'order',
          items: ['Too few crystals form while it cools', 'At the press the part still has the right size', 'Later the missing crystals form after all', 'As a result it shrinks and no longer fits'],
          why: 'In cold steel too few crystals form. The part measures right at first, but the crystals still come later, and that post-shrinkage changes its size.',
        },
      ],
      situation: {
        scene: 'You’re in a cost-down workshop at an appliance maker. Purchasing proposes switching a housing from PC to PP.\n\n“PP is half the price per kilo, and the mould can stay.”',
        ask: 'What do you ask the engineers?',
        model: 'Can the mould really stay? PC shrinks about half a percent and PP one to two percent, so parts from the same cavity come out smaller, and PP may warp more.\n\nAnd does PP do the job: stiffness, heat resistance and the look? Before we count the saving, we need a trial with measured dimensions, and the cost of changing the mould in the business case.',
        rubric: [
          'Flags the shrinkage difference and what it means for the mould',
          'Checks the function, not only the price per kilo',
          'Asks for a trial and puts mould changes in the business case',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds why you cannot simply swap one plastic for another in the same mould.',
      terms: [
        { term: 'Amorphous', def: 'A plastic whose molecules stay tangled at random, such as ABS and PC: low, even shrinkage, can be clear.' },
        { term: 'Glass transition temperature', def: 'The temperature above which an amorphous plastic turns from hard to rubbery; about 145 °C for PC.' },
        { term: 'Crystallinity', def: 'The share of a semi-crystalline plastic that has formed crystals; a warmer mould gives more.' },
        { term: 'Post-shrinkage', def: 'Shrinkage that continues for days or weeks after moulding, mostly in semi-crystalline plastics.' },
        { term: 'Stress cracking', def: 'Fine cracks from frozen-in stress combined with a chemical; a weak spot of amorphous plastics.' },
      ],
    },
    {
      id: 'eng.moulding.drying',
      gist: 'Too much residual moisture (typically PC at most 0.02%) makes PC, PET and PBT brittle without showing; measure the moisture and log the dew point.',
      figure: 'eng.moulding.dryer',
      title: 'Drying in detail',
      pre: [
        {
          lintOk: 'Diluting wet granules with regrind is a real shop-floor shortcut.', q: 'A moisture reading shows 0.04% in PC granules. The supplier’s limit for moulding is 0.02%. What do you do?',
          options: ['Mould anyway, the gap is small', 'Mix in regrind to dilute it', 'Heat the barrel to boil the water off', 'Keep drying and check the dryer'],
          answer: 'Keep drying and check the dryer',
          why: 'Above the limit, water damages PC in the melt; the dryer, not the process, must solve it.',
        },
      ],
      parts: [
        {
          id: 'limit',
          title: 'A limit for residual moisture',
          teach: [
            'Each plastic has a residual moisture limit: the most water the granules may still hold when they enter the barrel. Typical supplier figures: PC at most 0.02%, PET at most 0.005% (50 parts per million), PA depending on the grade from about 0.03 to 0.15%.\n\nThese are tiny amounts: 0.02% of a kilo is 0.2 grams of water. You cannot see or feel it, so it has to be measured.',
          ],
          why: [
            'Water does damage even in very small amounts. What you cannot see or feel you can only find with a measurement.',
          ],
          simpler: [
            'Think of a drop of ink in a swimming pool. You see nothing of it, but it is there. A little water in granules cannot be seen or felt either, so you have to measure it.',
          ],
          pictures: [
            { id: 'eng.moulding.drying.limits', alt: 'Table of the residual moisture limits: PC at most 0.02%, PET at most 0.005%, PA from about 0.03 to 0.15%.' },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'damage',
          title: 'Water cuts the chains',
          model: { id: 'eng.moulding.drying.damage', after: 0 },
          teach: [
            'Water does different damage in different plastics. In PC, PET and PBT it causes hydrolysis in the hot melt: the water cuts the long molecules. Parts look perfect but are brittle, and no setting can fix that afterwards.\n\nIn PA a little extra moisture mainly makes the melt runnier and gives splay and variation; well above the limit it cuts molecules too. Over-drying is a risk too: PA dried too long or too hot turns yellow from oxidation, which is why PA dryers run at about 80 °C, not 120.',
          ],
          why: [
            'In the hot melt water cuts the chains of PC, PET and PBT, and shorter chains carry less force. PA turns colour from drying too long or too hot, because it oxidises.',
          ],
          simpler: [
            'Think of a rope whose fibres have been cut through. It still looks normal, but it no longer holds weight. Water cuts the chains in the same way, and a part turns brittle without you seeing it.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'measure',
          title: 'Measuring moisture and checking the dryer',
          teach: [
            'Measuring: a moisture analyser weighs a sample, heats it and weighs it again; the weight loss is the moisture. It is fast and good enough for PA and PC. For limits as low as PET’s, labs use Karl Fischer titration, a chemical method that reacts only to water.\n\nThe dryer is checked on four points: air temperature at the hopper inlet, dew point, airflow, and drying time, how long each granule stays in the drying hopper.',
          ],
          why: [
            'When you heat a sample, the water evaporates and the weight drops. That difference is the moisture, and for very low limits a chemical method that reacts only to water is needed.',
          ],
          simpler: [
            'Think of a wet sponge that you weigh, let dry and weigh again. The weight that is gone was water. A moisture analyser measures the water in a sample of granules in the same way.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'faults',
          title: 'Why a dryer fails',
          teach: [
            'Common faults: the desiccant, the drying agent inside the dryer, is saturated and the dew point creeps up; a clogged filter cuts the airflow; the hopper runs half empty so granules get too little time; or dried granules pick up moisture again in a long conveying line.\n\nSo a process engineer logs dew point and moisture readings, and treats a reading above the limit as a stop, not a judgment call.',
          ],
          why: [
            'A dryer works only with very dry air that flows past the granules for long enough. If one of those three drops out, the granules stay moist while the dryer runs normally.',
          ],
          simpler: [
            'Think of a dehumidifier in a cellar. If its tray is full or its filter blocked, the air stays damp while the device is still switched on. A dryer can likewise be on and still not dry.',
          ],
          ask: ['r4'],
        },
        {
          id: 'sample',
          title: 'A PC lens with a sample',
          example: {
            kind: 'faded',
            text: 'A shop moulds a PC lens, with a limit of 0.02% residual moisture. The setter takes a 20.000 g sample at the hopper outlet and puts it in the moisture analyser. After heating it weighs 19.994 g.\n\nThe loss is 20.000 − 19.994 = 0.006 g, and 0.006 / 20 = 0.03% of the sample.',
            ask: 'May the lens run, and where do you look first?',
            reveal: 'No: 0.03% is above the 0.02% limit. Check the dryer first: dew point, inlet temperature, airflow, and whether the hopper is full enough to give every granule its 2 to 4 hours.',
          },
          pictures: [
            { id: 'eng.moulding.drying.sample', alt: 'The moisture example in three steps: a loss of 0.006 g, 0.03%, above the 0.02% limit.' },
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Dew point has crept up to minus fifteen. Regenerate the desiccant before we run any PC.”',
      recall: [
        {
          q: 'Plastic granules may contain only very little water when they go into the press. Why do you measure that, and not simply look whether they are dry?',
          options: ['Dry and wet granules look different', 'Water is visible on the outside of the granule', 'You trust the moisture the supplier states', 'The water is too little to see or feel'],
          answer: 'The water is too little to see or feel',
          why: 'A limit such as 0.02% is only twenty grams of water per hundred kilos. You cannot see or feel that, so only a measurement shows whether the granules are dry enough.',
        },
        {
          q: 'PET granules may contain almost no water: less than a teaspoon per hundred kilos. An ordinary moisture meter heats the granules and sees how much lighter they get. Why do you send a PET sample to the lab?',
          options: ['The lab dries the granules at the same time', 'The lab sees from the colour how wet they are', 'The lab measures the water itself, even very little', 'The lab weighs a much larger bag of granules'],
          answer: 'The lab measures the water itself, even very little',
          why: 'Heating also drives off other substances, so getting lighter is not precise enough. The lab uses a liquid that reacts with water: the Karl Fischer test. That way you can reliably measure even a few thousandths of a percent of water.',
        },
        {
          q: 'The plastic PC went into the hot barrel too wet. The water attacked the plastic there. Why can no setting save the parts after that?',
          hint: 'Where does plastic get its strength from, and what could hot water do to that?',
          options: ['The colour has changed for good because of the water', 'The long molecules are broken, so it stays brittle', 'The mould has been damaged by the hot water', 'The water attacks the surface and not the core'],
          answer: 'The long molecules are broken, so it stays brittle',
          why: 'PC gets its strength from its long molecules. Hot water breaks them into pieces, and cooling or pressing harder does not mend them. This is called hydrolysis. So the solution lies before the press: dry the granules well.',
        },
        {
          q: 'Nylon granules must dry for hours at about 80 °C. An operator is in a hurry and wants to set the dryer to 110 °C. What can go wrong then?',
          options: ['The granules take up water from the hot air', 'The nylon turns yellow and its quality drops', 'The water in the granules can no longer get out', 'The granules get so dry that they no longer melt'],
          answer: 'The nylon turns yellow and its quality drops',
          why: 'Hot air makes oxygen react with the nylon, and that turns it yellow. Drying too long does the same. So the supplier gives a temperature and a time: stick to them, also in a hurry. Yellow nylon is the colour of impatience.',
        },
        {
          q: 'A dryer makes air dry and blows it through plastic granules. You measure that this air has been getting damper over the past days. What is a likely cause?',
          options: ['The substance that takes water from the air is full', 'The screw in the press is turning too fast', 'The dryer stands too close to the hot moulding press', 'The granules in the hopper are too dark'],
          answer: 'The substance that takes water from the air is full',
          why: 'The drying agent, or desiccant, takes up water like a sponge. When it is full, the water stays in the air and the granules dry badly. You read this from the dew point: the higher that number, the damper the air.',
        },
        {
          q: 'Lenses were moulded an hour ago. A reading now shows that the granules from that batch were too wet. What do you do with the lenses?',
          options: ['Hold them back and test them: they may be brittle', 'Ship them: they look fine and the next batch is dry', 'Heat them to drive the water out again', 'Grind them and feed them into the next batch'],
          answer: 'Hold them back and test them: they may be brittle',
          why: 'Water cuts the chains without showing, so parts from wet granules can look perfect and still be brittle. Until tested, they stay on hold.',
        },
      ],
      practice: [
        {
          q: 'The granules from the dryer of a moulding press turn out to be too wet. Wet granules make brittle parts. Put the steps you then take in the right order.',
          kind: 'order',
          items: ['Stop moulding from this batch', 'With the press stopped, note how wet the granules and the drying air are', 'Check the dryer with those readings in hand', 'Fix what you found there and measure again'],
          why: 'As long as you keep moulding, more brittle parts are made, so stopping comes first. You need the readings to know where to look in the dryer. Measuring again only makes sense once something has been fixed.',
        },
        {
          q: 'A dryer blows hot, dry air through plastic granules in a hopper. What happens with each of these faults?',
          kind: 'match',
          pairs: [
            ['The substance that dries the air is full of water', 'The air reaches the granules damp'],
            ['The air filter is clogged', 'Too little air flows past the granules'],
            ['The hopper is half empty', 'Each granule spends less time in the dry air'],
            ['The pipe to the press is long', 'Dry granules take up moisture again on the way'],
          ],
          why: 'Drying needs dry air, enough air and enough time. A saturated drying agent spoils the first, a clogged filter the second and a half-empty hopper the third. A long pipe then undoes good work.',
        },
      ],
      situation: {
        scene: 'You’re at a moulder after a customer returned brittle PC covers. The parts looked perfect.\n\nThe production manager says: “The dryer was on, set to 120 °C, so the material was dry.”',
        ask: 'What do you ask?',
        model: 'A dryer set to 120 °C is not proof of dry material. What was the dew point that night, was the hopper full enough to give every granule its drying time, and do we have a moisture reading for that batch?\n\nBrittle parts that look fine point to hydrolysis, and settings cannot fix that. Let’s make a moisture reading under the 0.02% limit a release condition for PC.',
        rubric: [
          'Separates the dryer setting from measured moisture',
          'Checks dew point, hopper level and drying time',
          'Proposes a moisture reading as a release condition',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds why “the dryer was on” does not prove the material was dry.',
      terms: [
        { term: 'Residual moisture', def: 'The water still in the granules when they enter the barrel; each plastic has a limit, such as 0.02% for PC.' },
        { term: 'Hydrolysis', def: 'Water cutting the long molecules in the hot melt, in PC, PET and PBT; parts become brittle.' },
        { term: 'Over-drying', def: 'Drying too long or too hot, which can yellow PA through oxidation.' },
        { term: 'Moisture analyser', def: 'An instrument that weighs a sample before and after heating; the weight loss is the moisture.' },
        { term: 'Karl Fischer titration', def: 'A chemical lab test that measures only water; used for very low limits such as PET.' },
        { term: 'Desiccant', def: 'The drying agent in a dryer that takes water from the air; it must be regenerated.' },
      ],
    },
    {
      id: 'eng.moulding.fillers',
      gist: 'Glass fibre stiffens plastic but wears the equipment and causes warpage through fibre orientation; compare materials on price per part, not per kilo.',
      film: 'eng.moulding.fillers',
      figure: 'eng.moulding.dryer',
      title: 'Glass fibre, fillers and recyclate',
      pre: [
        {
          q: 'A factory makes a long part from plain nylon. It switches to nylon with 30% short glass fibres in it. Those fibres end up lying lengthwise. How does the part shrink now?',
          options: ['Less than before, and least along its length', 'More than before, and equally in both directions', 'As much as before, because it is still nylon', 'Less than before, and least across its width'],
          answer: 'Less than before, and least along its length',
          why: 'Glass hardly shrinks and holds the nylon back in the direction in which the fibres lie. Across the fibres the nylon can shrink. That difference can pull the part out of shape.',
        },
      ],
      parts: [
        {
          id: 'glass',
          title: 'Glass fibre: stiff but abrasive',
          teach: [
            'Fillers change a plastic’s properties. Short glass fibres, often 15 to 50% by weight (GF30 means 30%), make PA, PP or PBT much stiffer and stronger, so they can replace metal brackets. Talc and other mineral fillers make PP stiffer and more stable in size, cheaply.\n\nThe price is abrasion: glass fibre wears screws, barrels and moulds like sandpaper. Shops run these grades on hardened barrels and plan mould maintenance more often.',
          ],
          why: [
            'Fibres in the plastic carry part of the load, so the part gets stiffer and stronger. Hard glass fibres also scrape along screw, barrel and mould, and that wears them.',
          ],
          simpler: [
            'Think of loam with straw mixed in. The stalks make the wall stiffer, but a knife goes blunt on it faster. Glass fibre makes plastic stiffer in the same way, but it wears the screw, the barrel and the mould.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'orient',
          title: 'Fibres line up with the flow',
          teach: [
            'Fibres line up with the flow. That fibre orientation makes a glass-filled part shrink much less along the flow than across it: for one PA6 grade with glass fibre, about 0.3% along and 0.7% across. This anisotropic shrinkage, different by direction, is the main cause of warpage in glass-filled parts.\n\nSo the gate position decides how the part warps. A fill simulation, a computer model of how the plastic fills the mould, shows the fibre orientation before the steel is cut.',
          ],
          why: [
            'The flow lays the short fibres along the flow direction. Across it they do not hold the material back, so it shrinks more there and the part warps.',
          ],
          simpler: [
            'Think of a plank. Along the grain it stays nearly the same length, across it moves far more. A glass-filled part also shrinks differently along the flow than across it, and that warps it.',
          ],
          ask: ['r2', 'r0'],
        },
        {
          id: 'recyclate',
          title: 'Recyclate: spread per batch',
          teach: [
            'Recyclate is plastic from used products (post-consumer) or from production waste (post-industrial), cleaned and made into granules again. Customers increasingly ask for a share of it.\n\nThe challenge is variation. The melt flow index (MFI), a standard test of how easily the melt flows, can differ from batch to batch, and so can colour, smell and contamination. A process set on virgin material may drift out of its window. Specify the MFI spread per batch, not just the average.',
          ],
          why: [
            'Each batch of recyclate comes from other sources and has another melt flow index. A process set for one value therefore drifts out of its window.',
          ],
          simpler: [
            'Think of reused tiles from a demolition. One stack differs in thickness and colour from the next. So you look at the difference per stack, not at the average, just as with recyclate.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'choice',
          title: 'Choose on price per part',
          teach: [
            'Material choice is a cost and risk decision. Compare price per part, not per kilo: volume × density × price. A grade that is cheaper per kilo but denser can still cost more per part.\n\nAn expert also weighs stiffness at temperature, warpage, mould wear, supply security and recyclability; glass-filled grades are harder to recycle. A credible question: “What happens to the part and the process if this grade is unavailable for three months?”',
          ],
          why: [
            'A denser grade needs more kilos for the same part. The price per part is therefore volume times density times price per kilo, and that can reverse the order.',
          ],
          simpler: [
            'Think of pasta in a shop. A brand is cheaper per kilo, but you need more of it for a meal. So you count per meal and not per kilo, as you count per part.',
          ],
          ask: ['r1'],
        },
        {
          id: 'bracket',
          title: 'A bracket in PA66 or PP',
          example: {
            kind: 'faded',
            text: 'A 50 cm³ bracket can be made in PA66 GF30 or PP GF30. Assume PA66 GF30 at €4.00 per kg with a density of about 1.36 g/cm³, and PP GF30 at €2.20 per kg with about 1.12 g/cm³ (typical datasheet densities; the prices are assumptions).\n\nPA66 GF30: 50 × 1.36 = 68 g, × €4.00 per kg ≈ €0.272 per part.',
            ask: 'What does the bracket cost in PP GF30, and what must the engineers check before switching?',
            reveal: 'PP GF30: 50 × 1.12 = 56 g, × €2.20 per kg ≈ €0.123 per part, less than half. Before switching: stiffness and creep at the working temperature, because PP softens far earlier than PA, plus warpage, the cavity size for the different shrinkage, and customer approval.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “It warps because the fibres run along the length. Move the gate, or we fight it with the process forever.”',
      recall: [
        {
          q: 'A plastic lid with short glass fibres warps. Under the microscope nearly all the fibres point the same way. What made them lie like that?',
          options: ['The turning screw', 'The shrinkage during cooling', 'Their own weight', 'The flow of the melt'],
          answer: 'The flow of the melt',
          why: 'The melt flows through the cavity and drags the short fibres along, so they point with the flow. The shrinkage only comes afterwards. It is smaller along the fibres than across them, and that is why the lid warps.',
        },
        {
          q: 'Two plastics are both suitable for your product. Plastic A is the cheapest per kilo. Still, the engineer first works out what one part costs. Why?',
          options: ['The weight of a part varies per batch', 'The supplier can still change his price per kilo later', 'A can be heavier, and then more kilos go into one part', 'A part that costs less is usually stronger too'],
          answer: 'A can be heavier, and then more kilos go into one part',
          why: 'You pay per kilo, but you fill a shape. If A is heavier for the same shape, you need more kilos and the part can still turn out dearer. So compare the price per part: volume times density times price per kilo.',
        },
        {
          q: 'A plastic plate with glass fibres in it is flat in the mould, but warps as it cools. What is usually the main cause in plastic with glass fibres?',
          hint: 'Ask what happens to the fibres while the plastic flows into the cavity.',
          options: ['Water in the granules that wants to get out on cooling', 'The press pushed the mould shut too hard', 'The plate shrinks less along the fibres than across them', 'The plate stayed in the mould for too long'],
          answer: 'The plate shrinks less along the fibres than across them',
          why: 'The fibres come to lie in the direction in which the plastic flows and hold back the shrinkage there. Across them the plate does shrink. That difference pulls it out of shape.',
        },
        {
          q: 'You write the requirements for recycled plastic. An average MFI (melt flow index: how easily it flows) is already in them. What do you ask for besides?',
          hint: 'Your press runs on one setting, bag after bag. What could upset that?',
          options: ['The colour of the bags of granules', 'How much the MFI may differ from batch to batch', 'The supplier’s logo next to the average MFI', 'The granule size of the recyclate'],
          answer: 'How much the MFI may differ from batch to batch',
          why: 'Batch-to-batch variation, not the average, pushes a process out of its window.',
        },
        {
          q: 'A moulder makes brackets from plain plastic. The client wants glass fibre in them, because that makes them stiffer. What problem does the moulder get with his machines?',
          options: ['The barrel cools down, because glass holds back the heat', 'The fibres melt and stick to the mould', 'The mould gets too tight, because glass expands a lot in the heat', 'The hard fibres grind down the screw and the mould'],
          answer: 'The hard fibres grind down the screw and the mould',
          why: 'Glass fibres are hard and scrape along the steel like sandpaper. So these grades run on hardened barrels and need mould maintenance more often. The fibres do not melt: glass only softens above 800 °C, and plastic is never processed that hot.',
        },
        {
          q: 'You and an engineer choose a grade of plastic (a variant with its own properties). Which question is about risk and not only about price?',
          options: ['What happens if this grade is unavailable for three months?', 'Which supplier has the lowest price per kilo this month?', 'In which colours and packagings does this grade come?', 'How many kilos of this grade fit in one bag?'],
          answer: 'What happens if this grade is unavailable for three months?',
          why: 'Price per kilo says nothing about supply. A grade that suddenly cannot be had stops the process, so the risk question is about what happens then.',
        },
      ],
      practice: [
        {
          q: 'A manufacturer makes a plastic part and from now on has glass fibre mixed into it. What changes because of that? Select all that apply.',
          kind: 'all',
          options: ['The part becomes stiffer and stronger', 'The part shrinks as much in length as in width', 'The screw and the mould wear faster', 'The part is easier to recycle', 'The part warps, and how depends on where the plastic flows in'],
          answers: ['The part becomes stiffer and stronger', 'The screw and the mould wear faster', 'The part warps, and how depends on where the plastic flows in'],
          why: 'The fibres help carry the load, but grind along the steel. They line up with the flow and hold back shrinkage in that direction. So the part shrinks unevenly and warps, depending on where the plastic comes in.',
        },
        {
          q: 'You read a report on the warping of a glass-fibre part. What do the terms in it mean?',
          kind: 'match',
          pairs: [
            ['Fibre orientation', 'Fibres lie along the flow'],
            ['Anisotropic shrinkage', 'Shrinkage that differs by direction'],
            ['MFI', 'How easily the melt flows'],
            ['Fill simulation', 'Computer model of how plastic fills the mould'],
          ],
          why: 'The terms belong together: fibres line up with the flow, and so the part shrinks more in one direction than in the other (anisotropic). The simulation predicts this beforehand, using how easily the plastic flows (MFI).',
        },
      ],
      situation: {
        scene: 'You’re in a sustainability meeting at a supplier of car interior parts. The customer wants 25% recyclate in a PP trim part from next year.\n\nThe plant manager worries about scrap.',
        ask: 'What do you propose?',
        model: 'Let’s ask the recyclate supplier for the MFI spread per batch and contamination limits, and run a trial at 25% to see whether our process window still holds.\n\nIf batches vary, we may need incoming checks or a tighter specification. And we put the extra testing and any scrap into the price discussion with the customer, so the green target does not quietly eat our margin.',
        rubric: [
          'Asks for batch variation (MFI) and contamination limits',
          'Proposes a trial against the current process window',
          'Puts the cost of testing and scrap in the customer discussion',
        ],
      },
      sayIt: 'Explain to a purchasing manager in 60 seconds why a glass-filled or recycled grade is not just a cheaper or greener version of the same plastic.',
      terms: [
        { term: 'Abrasion', def: 'Wear of screw, barrel and mould by hard fillers such as glass fibre.' },
        { term: 'Fibre orientation', def: 'The direction in which glass fibres line up, mostly along the flow.' },
        { term: 'Anisotropic shrinkage', def: 'Shrinkage that differs by direction, as along and across the fibres; the main cause of warpage in glass-filled parts.' },
        { term: 'Recyclate', def: 'Plastic made from used products or production waste, cleaned and pelletised again.' },
        { term: 'Melt flow index', def: 'A standard test of how easily a melt flows (MFI); its spread between batches matters for recyclate.' },
      ],
    },
    {
      id: 'eng.moulding.defects',
      gist: 'Each defect points to a few causes, and warpage often shows only hours later; first ask which cavity, where, and since when.',
      film: 'eng.moulding.defects',
      figure: 'eng.moulding.part',
      title: 'Defects and their causes',
      pre: [
        {
          q: 'A plastic part has a small dent, right above a thick rib (a stiffening wall) on the inside. This is called a sink mark. How does it form?',
          options: ['The thick section goes on shrinking longer than the rest', 'Plastic runs into a gap in the mould near the rib', 'The mould does not fill completely at the thick rib', 'Two flows of plastic come together at the rib'],
          answer: 'The thick section goes on shrinking longer than the rest',
          why: 'A thick section keeps shrinking after the surface has set, and pulls the surface inwards. Plastic in a gap gives a thin fin (flash), a mould that does not fill gives an incomplete part (short shot), and two flows give a hairline (weld line).',
        },
      ],
      parts: [
        {
          id: 'short',
          title: 'Short shot: not full',
          teach: [
            'Short shot: the part is not completely filled, usually at the end of the flow path, the spot furthest from the gate. Causes: too little plastic dosed, injection pressure or speed too low, plastic or mould too cold, or trapped air.\n\nAir escapes through vents: slots at the parting line, typically 0.01 to 0.05 mm deep depending on the plastic, too thin for plastic but open for air. Vents clog with residue, so a mould that filled last month can short-shot today.',
          ],
          why: [
            'If the plastic freezes too early or the air cannot leave, filling stops before the end of the cavity. That is the point furthest from the gate.',
          ],
          simpler: [
            'Think of filling a mould with pudding. If air is trapped or the pudding thickens too early, the far end stays empty. A short shot stops where the flow path runs furthest.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'flash',
          title: 'Flash: plastic in the wrong place',
          teach: [
            'Flash is the opposite: plastic gets where it should not, as a thin fin at the parting line or around ejector pins. Causes: too much pressure, too little clamp force, plastic too hot and runny, or a worn mould whose halves no longer seal.\n\nFlash starts in gaps not much wider than a vent. That is the balance a toolmaker, the specialist who builds and repairs moulds, keeps: vents open enough for air, tight enough for plastic.',
          ],
          why: [
            'The pressure of the melt pushes the mould halves slightly apart. Thin, hot plastic fits through any gap, so flash appears where the halves close worst.',
          ],
          simpler: [
            'Think of a tube of toothpaste that you squeeze too hard. Where the cap does not seal well, paste comes out along the edge. Flash appears where the mould halves do not seal well in the same way.',
          ],
          ask: ['r0'],
        },
        {
          id: 'sink',
          title: 'Sink marks and voids',
          teach: [
            'A sink mark is a dent above a thick section. The skin sets first; the hot core keeps shrinking and pulls the skin inwards. Causes: too little holding pressure or time, a gate that freezes too early so no more plastic gets in, or a design with thick ribs (stiffening walls) and bosses.\n\nVoids are the same problem inside the part: empty bubbles where the core shrank away from the skin. You cannot see them; an X-ray or a sawn part shows them.',
          ],
          why: [
            'The outside freezes first and the hot core shrinks further afterwards. That core pulls the skin inwards, mostly above a thick section, unless holding pressure still packs in plastic.',
          ],
          simpler: [
            'Think of an apple that dries out. The inside shrinks and pulls the skin inwards, so wrinkles and dents appear. A part sinks above a thick section where the core is still shrinking.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'warp',
          title: 'Warpage shows up later',
          teach: [
            'Warpage: the part bends after ejection because it shrinks unevenly. Causes: uneven wall thickness, one mould half hotter than the other, glass fibres lined up in one direction, or ejecting too hot.\n\nWarpage often shows up hours later, as the part cools to room temperature. So it can pass inspection at the machine and fail at the customer. Good shops measure warp-sensitive parts after a fixed waiting time, for example 24 hours.',
          ],
          why: [
            'If one part shrinks more than another, the part bends to take up the difference. The shrinking goes on after ejection, so you often see it only later.',
          ],
          simpler: [
            'Think of a piece of cardboard that you wet on one side. That side changes more than the other, and the cardboard bends to take up the difference. A part bends with uneven shrinkage in the same way.',
          ],
          ask: ['r2'],
        },
        {
          id: 'burn',
          title: 'Burn marks and weld lines',
          teach: [
            'Burn marks: black or brown spots at the end of the flow path. Trapped air is compressed so fast that it heats up and scorches the plastic. A weld line is a thin line where two flow fronts, the leading edges of the flowing plastic, meet, for example behind a hole: a weak and sometimes visible spot.\n\nEach defect points at a few causes. Before touching settings, good engineers ask: which cavity, where on the part, and since when?',
          ],
          why: [
            'Air that has nowhere to go is compressed quickly by the incoming plastic. Compressed air gets hot and scorches the plastic. A weld line is weak because the fronts cool on the way.',
          ],
          simpler: [
            'Think of a fire piston: a small tube in which you compress air quickly. The air gets so hot that a bit of tinder catches fire. Trapped air scorches the plastic at the end of the flow path in the same way.',
          ],
          ask: ['r1'],
        },
        {
          id: 'crate',
          title: 'Flash on a crate corner',
          example: {
            kind: 'worked',
            text: 'A PP crate starts flashing at one corner after 80,000 shots. The setter, the technician who sets up and adjusts the press, raises clamp force from 180 to 220 tonnes and the flash stops. Two weeks later it is back, worse.\n\nThe real cause: the parting line at that corner is worn, so the halves no longer seal there. More clamp force only hid the problem and adds wear. The fix: take the mould out, repair the parting line in the toolroom, the in-house mould repair shop, and run it again at 180 tonnes.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “It’s short-shotting at the end of fill. Before you crank up pressure, check the vents.” (Short-shotting: making short shots; end of fill: the last spot the plastic reaches.)',
      recall: [
        {
          q: 'In injection moulding a machine presses molten plastic into a mould made of two halves. The clamp force holds those halves together. For this large part that force is too small. What do you see on the part?',
          options: ['Small dents above the thick sections', 'A piece of plastic missing at the far end', 'Brown, burnt spots along the edge', 'A thin rim of plastic along the seam'],
          answer: 'A thin rim of plastic along the seam',
          why: 'The plastic pushes hard against both halves. If the clamp force is too small, they open a crack and plastic runs into it. That rim is called flash. If a piece is missing instead, the mould did not fill, for example because of too little pressure.',
        },
        {
          q: 'A plastic part has burn marks, always at the spot that fills last in the mould. What is the most likely cause?',
          options: ['Wet plastic with water in it', 'A holding time that is set too long', 'A clamp force that is set too high', 'Air that cannot leave via the vents'],
          answer: 'Air that cannot leave via the vents',
          why: 'The plastic pushes the air ahead of it. If the air cannot get out at the end, it is squeezed so hard that it becomes very hot and scorches the plastic. So check whether the slits for the air are blocked.',
        },
        {
          q: 'A plastic part is straight when it is checked at the press. At the customer it turns out to be warped. How can that be?',
          options: ['Inspectors are not trained well enough', 'Parts keep shrinking and bending for hours after moulding', 'The customer measures with a different gauge than the factory does', 'Warpage is more common in cold weather'],
          answer: 'Parts keep shrinking and bending for hours after moulding',
          why: 'A part that has just left the mould is still warm. As it cools it shrinks further, and not equally everywhere. So check it only once it has cooled, or you approve something that is still changing.',
        },
        {
          q: 'A moulded part has small dents above the thick areas. The core still shrinks there when the outside is already hard. Which change helps most?',
          options: ['Holding the mould shut with less force', 'Opening the mould sooner after cooling', 'Packing in plastic for longer or harder', 'Mixing more ground scrap into the granules'],
          answer: 'Packing in plastic for longer or harder',
          why: 'The shrinking core leaves room. If you pack in plastic while the entrance is still open, that room fills up and the outside is not pulled in. The packing is called holding pressure, the dent a sink mark.',
        },
        {
          q: 'Last month the parts came out of a mould nicely filled. Now a bit is always missing, at the far end of the shape. The settings have not changed. What is a likely cause?',
          options: ['The plastic has become too hot and too thin', 'The mould is being held shut too weakly', 'The air can no longer get out of the mould well', 'The part cools down in the mould for too long'],
          answer: 'The air can no longer get out of the mould well',
          why: 'When the plastic comes in, the air has to get out, through very narrow slits in the steel. Those slowly clog up. The air then holds the plastic back, mostly at the end. A part that is not full is called a short shot. Hotter, thinner plastic fills the shape better, not worse.',
        },
        {
          q: 'Behind a hole in a part the plastic flows round both sides and meets again. What does that leave?',
          options: ['A weld line, a weak spot', 'A void inside the part wall', 'Jetting near the gate', 'Flash around the hole'],
          answer: 'A weld line, a weak spot',
          why: 'Where two flow fronts meet they have cooled on the way, so they join weakly. The result is a weld line behind the hole.',
        },
      ],
      practice: [
        {
          q: 'A press injects hot plastic into a mould, a steel form of two halves. Four parts are rejected. What does the setter try for each defect?',
          kind: 'match',
          pairs: [
            ['The part is not completely full: the plastic froze too early', 'Making the plastic or the mould warmer'],
            ['There is a thin film along the edge', 'Holding the mould shut with more force'],
            ['There is a dent above a thick area', 'Packing in plastic for longer'],
            ['There is a small black scorch mark', 'Cleaning the slits that let air out'],
          ],
          why: 'Warm plastic flows further before it freezes. The thin film (flash) runs out through a gap. The dent (sink mark) forms because the core shrinks; packing in plastic makes up for that. And air that cannot get out becomes so hot that it scorches the plastic. Change one thing at a time, then you see what helped.',
        },
        {
          q: 'A plastic tray has dents, right above the thick areas. The client wants to know how they form. Put in the right order what happens in the mould, the steel form.',
          kind: 'order',
          items: ['The outside freezes against the cold mould', 'Inside that solid skin the hot core shrinks', 'The shrinking core pulls the skin inwards', 'A dent stays visible above the thick part'],
          why: 'The outside touches the cold steel and is hard first. Inside it is still hot then, and what cools gets smaller. The hard skin is attached to that core and gets pulled inwards. A thin area cools almost equally fast throughout, so you do not see it there.',
        },
      ],
      situation: {
        scene: 'You’re in a problem-solving meeting at a moulder. Flash has appeared on a mould that ran fine for a year.\n\nThe shift lead says: “We raised the clamp force, it’s solved.”',
        ask: 'What do you ask?',
        model: 'Good that we stopped the scrap, but what changed on a mould that ran fine for a year? If nothing changed in the material or settings, the parting line may be worn, and more clamp force will make that worse over time.\n\nHow many shots has the mould made since its last maintenance, and can the toolroom have a look at that corner?',
        rubric: [
          'Separates the quick fix from the root cause',
          'Asks what changed after a long stable period',
          'Mentions mould wear and maintenance as a likely cause',
        ],
      },
      sayIt: 'Explain to a quality engineer from another industry in 60 seconds the five most common moulding defects and one cause of each.',
      terms: [
        { term: 'Short shot', def: 'A part that is not completely filled.' },
        { term: 'Vents', def: 'Very shallow slots in the mould, typically 0.01 to 0.05 mm deep, that let air out but not plastic.' },
        { term: 'Flash', def: 'Thin excess plastic at the parting line or around pins.' },
        { term: 'Sink mark', def: 'A dent in the surface above a thick section.' },
        { term: 'Warpage', def: 'Bending of the part from uneven shrinkage.' },
        { term: 'Weld line', def: 'A thin line where two flow fronts meet; weaker and sometimes visible.' },
      ],
    },
    {
      id: 'eng.moulding.diagnose',
      gist: 'Find the cause with four questions: which cavity, where on the part, every shot or occasionally, since when; then change one thing at a time.',
      figure: 'eng.moulding.part',
      title: 'Finding the cause of a defect',
      pre: [
        {
          q: 'A mould makes four parts at a time, each in its own cavity. Of today’s 400 parts, 100 are not completely full. What do you find out first?',
          options: ['Whether the material was really dry enough', 'Whether the screw feeds enough plastic', 'Whether those 100 come from the same cavity', 'Whether the plastic was really hot enough'],
          answer: 'Whether those 100 come from the same cavity',
          why: 'If they keep coming from one cavity, the cause is in the mould, at that cavity. The material, the screw and the temperature are the same for all four; they only come into play if the fault is in all cavities. So one question beforehand saves a lot of searching.',
        },
      ],
      parts: [
        {
          id: 'questions',
          title: 'Four questions first',
          teach: [
            'Look before you touch. Four questions narrow it down: which cavity, where on the part, every shot or now and then, and since when?\n\nOne cavity only points at the mould: that cavity’s gate, vent or cooling channel. All cavities point at the process or the material. Now and then points at something unstable: wet material, a swinging temperature, a leaking check ring. “Since when” you match with the log: a new batch, a mould change, maintenance.',
          ],
          why: [
            'Each question rules out part of the process. What differs in one cavity cannot lie in something that all cavities share.',
          ],
          simpler: [
            'Think of lamps in a corridor. If one lamp goes out, the fault is in that lamp. If all the lamps flicker, the fault is in the power. A defect in one cavity points to the mould, and in all cavities to the process.',
          ],
          pictures: [
            { id: 'eng.moulding.diagnose.pattern', alt: 'A table: one cavity points at the mould, all cavities at the process or the material, now and then at something unstable.' },
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'fillstudy',
          title: 'Making a fill study',
          model: { id: 'eng.moulding.diagnose.fillstudy', after: 0 },
          teach: [
            'A short shot tells you most when you make it on purpose. In a fill study, the setter doses less and adds plastic in steps, for example to 50, 70, 90 and 95 % full, keeping one part per step.\n\nIn a row, the parts show how the flow front, the leading edge of the plastic, travels through the cavity: where it hesitates, where two flows meet in a weld line, and where air gets trapped.',
          ],
          why: [
            'By dosing less, the filling stops earlier. One part per step shows how the plastic fills the cavity.',
          ],
          simpler: [
            'Think of water running into a sandbox. With a photo after every moment you see which side it reaches soonest and where it hangs back. A fill study shows how the plastic fills the cavity.',
          ],
          ask: ['r4'],
        },
        {
          id: 'shapes',
          title: 'Defects that show their cause',
          teach: [
            'Some defects show their cause in their shape. Jetting is a snake-like line near the gate: plastic squirts from a small gate into open space and folds over itself. The fix is a slower start of injection or a gate that points at a wall.\n\nSink that is worst far from the gate means holding pressure does not reach that far. Burn marks at the very end of fill mean the air there has nowhere to go.',
          ],
          why: [
            'The shape of a defect tells how the plastic flowed. A little snake shows the plastic spurted loose into the cavity, and a sink mark far away shows the holding pressure does not reach that far.',
          ],
          simpler: [
            'Think of mayonnaise from a squeeze bottle with a small hole. It comes out as a little snake that folds over itself. Jetting shows that plastic sprays out of a small gate into empty space.',
          ],
          pictures: [
            { id: 'eng.moulding.diagnose.shape', alt: 'A table of three defects that show their cause in their shape: jetting, sink and burn marks.' },
          ],
          ask: ['r5'],
        },
        {
          id: 'onechange',
          title: 'Change one thing at a time',
          teach: [
            'Then change one thing at a time, and wait until the process is stable again. After a change in speed or pressure that takes about ten shots. After a temperature change it takes much longer, often 20 to 30 minutes, because the steel heats slowly.\n\nLabel the parts of each step, write the change in the log, and put it back if it did not help. Three changes at once may fix the part, but nobody learns what the cause was.',
          ],
          why: [
            'A change only works once the whole system has taken it over. Steel warms slowly, so a temperature change needs much more time than a pressure change.',
          ],
          simpler: [
            'Think of tuning a radio. If you turn all the knobs at once, you do not know which one did it right. One knob at a time, waiting until the sound settles, shows what works.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'limit',
          title: 'A boundary sample',
          teach: [
            'Defects also cause arguments about what is still acceptable. A boundary sample settles that: a part on the limit, for example a weld line just visible at arm’s length, signed by quality and kept at the machine.\n\nOperators compare against the boundary sample instead of judging each part on their own, and the same part gets the same verdict on every shift.',
          ],
          why: [
            'Without a shared limit everyone judges by their own eye. A kept sample on the limit makes the judgement the same for every shift.',
          ],
          simpler: [
            'Think of a photo on a menu of how a dish should look. Every cook then makes it the same way. A boundary sample gives every shift the same measure of good and bad.',
          ],
          ask: ['r3'],
        },
        {
          id: 'lid',
          title: 'A lid with short shots',
          example: {
            kind: 'worked',
            text: 'A PP lid runs in a four-cavity mould. About one shot in 20 has a short shot, always in cavity 2. So 1 in 20 shots is 5 % of shots, and with one bad part in four per shot that is 5 % / 4 = 1.25 % of all parts.\n\nOne cavity and now and then: the cause is in the mould and unstable. The hot-runner nozzle of cavity 2 reads between 225 and 245 °C while it is set to 240 °C: its temperature sensor is loose. The night shift had raised injection pressure by 10 %, which now flashes cavity 1. Fix the sensor, undo the pressure change.',
          },
          ask: ['r0'],
        },
      ],
      said: 'What engineers say: “Which cavity, and since when? Nobody touches the settings until we know.”',
      recall: [
        {
          q: 'A mould makes eight parts per shot. In about one shot in ten, the part from one cavity is not full. How much of all parts is scrap, compared with that 10% of shots?',
          options: ['Much lower: only one of the eight parts per shot is bad', 'As high as the percentage of shots, since shots count', 'Higher, because the cavities affect each other directly', 'Not to be found without knowing which cavity'],
          answer: 'Much lower: only one of the eight parts per shot is bad',
          why: 'A bad shot contains only one bad part. The share of all parts is therefore a fraction of the share of shots.',
        },
        {
          q: 'Since eight this morning not one cavity of the mould fills completely. The logbook says: Monday mould cleaned, today seven o’clock a new bag of plastic into the dryer. What do you look at first?',
          options: ['The air vents of the cavities, which may be blocked now', 'The moisture and the type of the plastic', 'The force with which the mould is held shut', 'The pins that push the part out of the mould'],
          answer: 'The moisture and the type of the plastic',
          why: 'All cavities suffer at the same time, and it began shortly after the new bag. After the cleaning things went well for days, and a blocked vent usually affects one cavity. So put the moment of a fault next to the logbook: what changed just before it?',
        },
        {
          q: 'The setter raises the mould temperature by 10 °C. When can the setter judge the effect?',
          options: ['After the next shot, since the mould temperature shows at once', 'After about three shots, as with a pressure change', 'When the steel is at temperature, after 20 to 30 minutes', 'The next day, when the setter is back'],
          answer: 'When the steel is at temperature, after 20 to 30 minutes',
          why: 'Steel heats slowly; parts made before the mould is stable say nothing about the new setting.',
        },
        {
          q: 'Next to a press hangs a part with a small scratch and a label: “boundary sample”. What do operators use it for?',
          hint: 'Look at the word boundary. A boundary between what, and who needs it on every shift?',
          options: ['To see what the first part of the order was like', 'To see what is only just good enough to ship', 'To see what maintenance has to look at', 'To see what a perfect part looks like'],
          answer: 'To see what is only just good enough to ship',
          why: 'With a scratch everyone has an opinion. With a real example next to it, every crew accepts and rejects the same. A perfect part is of little use then: it does not say how much deviation is still allowed.',
        },
        {
          q: 'In a fill study you deliberately fill the mould only partly, in steps, and keep a part from each step. What do those parts show in a row?',
          hint: 'Think of a comic strip: each panel is a moment. What do you follow from panel to panel?',
          options: ['How moist the material was', 'How much the plastic costs per part made', 'How fast the cooling works', 'How the flow front moves in the cavity'],
          answer: 'How the flow front moves in the cavity',
          why: 'Each part stops at a different moment of filling. Together they show where the plastic hesitates and where air stays trapped.',
        },
        {
          q: 'The plastic enters the cavity on one side. A thick part has a dent, and it is deepest on the other side, far from that entrance. What is probably going on?',
          options: ['The parts are cooling for longer than needed', 'The mould is held shut too weakly near the entrance', 'The granules were too wet when they melted', 'The packing pressure does not reach the far end'],
          answer: 'The packing pressure does not reach the far end',
          why: 'A thick core shrinks, and packing has to fill that room. Far from the entrance the plastic may already be too stiff to pass on the pressure, so the dent is deepest there. Wet material tends to give streaks rather than a dent.',
        },
      ],
      practice: [
        {
          q: 'You are looking for the cause of scrap at a moulding press. What does each answer to your questions point to?',
          kind: 'match',
          pairs: [
            ['It is in one cavity', 'The mould: gate, vent or cooling'],
            ['It is in all cavities', 'The process or the material'],
            ['It happens now and then', 'Something unstable, such as moisture or a leaking check ring'],
            ['It started at a certain moment', 'The logbook: batch, changeover or maintenance'],
          ],
          why: 'What only one cavity has, such as its own entrance, can only spoil one cavity. Plastic and settings are shared by all. If the defect comes and goes, something is fluctuating. If it has a beginning, something changed then, and that is in the log.',
        },
        {
          q: 'A part is not right and you want to try whether another setting helps. Put the steps in the right order.',
          kind: 'order',
          items: ['Change one setting', 'Wait until the process is stable after that change', 'Label and log the parts from that stable process', 'Undo it if those parts are no better'],
          why: 'If you change two things, you do not know which one helped. If you judge too early, you measure the transition and not the new setting. And if you do not undo a failed attempt, you search on from a worse point.',
        },
      ],
      situation: {
        scene: 'On a gemba walk an operator shows you a box of parts with short shots. The setter has just changed injection speed, melt temperature and holding pressure in one go, and the parts look good again.\n\nThe shift lead is pleased.',
        ask: 'What do you ask?',
        model: 'Good that the parts are good again. Which cavity had the short shots, and since when? If it was one cavity, the cause is probably in the mould and three setting changes only cover it up.\n\nCan we write the three changes in the log, and tomorrow put them back one at a time to see which one actually mattered? Then we know what to fix for good.',
        rubric: [
          'Asks which cavity and since when',
          'Points out that three changes at once hide the cause',
          'Proposes changing one thing at a time and logging it',
        ],
      },
      sayIt: 'Explain to a new setter in 60 seconds how to diagnose a defect before touching the settings.',
      terms: [
        { term: 'Flow front', def: 'The leading edge of the plastic as it flows through the cavity.' },
        { term: 'Fill study', def: 'A series of deliberately short shots, filled in steps, that shows how the cavity fills.' },
        { term: 'Jetting', def: 'A snake-like line near the gate where plastic squirted into open space and folded over itself.' },
        { term: 'Boundary sample', def: 'A part on the limit of acceptable, signed by quality and kept at the machine.' },
      ],
    },
    {
      id: 'eng.moulding.warpage',
      gist: 'Warpage is uneven shrinkage from thickness, temperature difference and fibre orientation; the process fixes it only partly, a steel change lasts but costs.',
      film: 'eng.moulding.warpage',
      figure: 'eng.moulding.part',
      title: 'Warpage and dimensional drift',
      pre: [
        {
          q: 'A flat lid comes out of the mould bowed. One half of the mould is at 60 °C and the other at 40 °C. Which way does the lid bend?',
          options: ['Towards the colder half: it cools faster', 'Towards the hotter half: it shrinks more', 'It stays flat: the difference does nothing', 'It twists around its long axis in the mould'],
          answer: 'Towards the hotter half: it shrinks more',
          why: 'The hotter side cools more slowly and shrinks more, so it pulls the lid towards itself.',
        },
      ],
      parts: [
        {
          id: 'sources',
          title: 'Three sources of uneven shrinkage',
          teach: [
            'Warpage is always differential shrinkage: one region of the part shrinks more than another, and the part bends to take up the difference. Three sources cause it.\n\nThickness: thick sections stay hot longer and shrink more. Temperature: the side that cools more slowly shrinks more, so the part bows towards the hotter mould half; about 10 °C between the halves can be enough. Orientation: glass fibres hold back shrinkage along the flow, so the part shrinks two to three times more across it.',
          ],
          why: [
            'A part that shrinks more pulls the product towards itself. Thickness, temperature and fibres each create a different part that shrinks more.',
          ],
          simpler: [
            'Think of the strip in an old thermostat, made of different metals glued together. When it warms, one metal grows more than the other and the strip bends. A part bends in the same way where one section shrinks more than another, through thickness, temperature or fibres.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'corner',
          title: 'The corner effect in boxes',
          teach: [
            'Boxes show the corner effect. The inside corner of the steel core is hard to cool, so heat builds up there. The inside of the corner shrinks more and pulls the walls inwards: a box designed at 90° comes out with walls leaning in.\n\nThe fixes are in the steel: more cooling in the core, for example water led up and down inside it, or the toolmaker opening the angle a little so the part shrinks to 90°.',
          ],
          why: [
            'The core sticks into the inside corner of the box and loses heat badly there. The hottest part shrinks most and pulls the walls towards itself.',
          ],
          simpler: [
            'Think of a tent whose cloth is pulled tight at a corner. The walls pull inwards. The shrinkage at the hottest inside corner pulls the walls of a box inwards in the same way.',
          ],
          ask: ['r1'],
        },
        {
          id: 'shrink',
          title: 'Process shrinkage and conditioning',
          teach: [
            'Mould shrinkage is the difference between the cavity and the part, measured once the part has cooled, typically after 24 hours. Post-shrinkage, the slow shrinking that continues for days or weeks, comes on top, most in semi-crystalline plastics moulded in a cold mould.\n\nPolyamide also takes up water from the air and swells. So parts are measured after conditioning: storing them for a set time in a set climate, for example 23 °C and 50 % humidity, so every measurement starts from the same state.',
          ],
          why: [
            'A part that is still warm or still absorbing water is not on size. Only with a fixed time and a fixed climate does every measurement start the same.',
          ],
          simpler: [
            'Think of a terry towel. Dry it is stiff, wet it swells. To compare its size you measure it in the same state each time. You measure polyamide only after conditioning in the same way.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'choice',
          title: 'Adjust the process or the steel',
          teach: [
            'The process engineer decides what to fix in the process and what in steel. Process levers, such as equal mould temperatures or more holding pressure, cost cycle time and only go so far. Steel changes, such as better cooling or another gate position, are permanent but cost money and a week.\n\nCommon practice: stabilise the process, measure conditioned parts on a fixture, then correct the steel once. New cavities are built steel-safe: off in the direction where correcting means removing steel.',
          ],
          why: [
            'A process change works against the shrinkage and costs cycle time. A steel change alters the cause itself, but takes money and time.',
          ],
          simpler: [
            'Think of a dress that does not fit. You can let out the seams, which is quick but limited, or cut a new pattern, which is lasting but costs more. You choose between the process and the steel in the same way.',
          ],
          ask: ['r3'],
        },
        {
          id: 'cover',
          title: 'A glass-filled cover',
          example: {
            kind: 'faded',
            text: 'A cover of PA6 with 30 % glass fibre measures 200 × 100 mm, gated at one short end, so the fibres lie along the 200 mm. Assume shrinkage of about 0.3 % along the flow and 0.7 % across it, typical datasheet values for such a grade.\n\nThe mould maker used one average factor, 0.5 %, for both: steel 200 × 1.005 = 201.0 mm and 100 × 1.005 = 100.5 mm. Along the flow the part becomes 201.0 × (1 − 0.003) = 200.4 mm: 0.4 mm too long.',
            ask: 'How wide does the part become, and which steel sizes would have hit 200 × 100 mm?',
            reveal: 'Across the flow: 100.5 × (1 − 0.007) = 99.8 mm, 0.2 mm too narrow. Steel sized per direction would have been 200 × 1.003 = 200.6 mm and 100 × 1.007 = 100.7 mm. That is why mould makers ask for shrinkage per direction.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Don’t cut steel on this morning’s parts. Condition them, measure them on the fixture, and then we correct once.”',
      recall: [
        {
          q: 'A plate of glass-fibre plastic warps: it shrinks much more in width than in length. The plate has the same thickness everywhere, and both mould halves are equally warm. What is probably behind it?',
          options: ['Most of the fibres lie along the length of the plate', 'Most of the fibres lie across the width of the plate', 'The plate comes out of the mould while still too warm', 'The plate takes up moisture from the air after moulding'],
          answer: 'Most of the fibres lie along the length of the plate',
          why: 'Glass hardly shrinks and holds the plastic along the fibre. Across it nothing holds the shrinkage back. A plate that is too warm shrinks more, but in both directions. The fibres lie the way the plastic flows, so with another entrance in the mould you also change how the plate warps.',
        },
        {
          q: 'A moulded box was designed with straight walls. After ejection the walls lean inwards at the corners. What is the most likely cause?',
          options: ['Too much clamp force on the mould', 'A dosing stroke that is too short', 'Wet material that brings water into the melt', 'Heat building up in the inside corner'],
          answer: 'Heat building up in the inside corner',
          why: 'The hot inside corner shrinks more and pulls the walls in: the corner effect.',
        },
        {
          q: 'Nylon parts first lie for a fixed time in a room with a fixed temperature and humidity. Only then are they measured. Why?',
          options: ['It lets the oil from the press leave the nylon', 'It makes the nylon harder, so it bends less when measured', 'Nylon swells with moisture, and this keeps readings alike', 'It lets the nylon finish shrinking, so its size stays fixed'],
          answer: 'Nylon swells with moisture, and this keeps readings alike',
          why: 'Nylon takes up moisture from the air and gets slightly bigger. Without fixed conditions the same part measures differently on a wet day than on a dry one, and the process seems to vary. This waiting is called conditioning.',
        },
        {
          q: 'A new plastic part comes out of the mould warped. Changing the steel of the mould is expensive and hard to undo. What do you do first?',
          options: ['Change the steel to match the sizes from the first trial', 'Make every shot the same, and only then measure the parts', 'Clamp the mould harder until the part comes out flat', 'Choose another plastic that shrinks less as it cools'],
          answer: 'Make every shot the same, and only then measure the parts',
          why: 'If each part is warped differently, you do not know which deviation to take out of the steel. First a steady process and cooled parts, then measure, then change the steel once. Clamping harder does nothing about the shrinkage.',
        },
        {
          q: 'A cover of glass-filled plastic warps because the fibres lie mostly in one direction. What do you change to tackle that cause itself?',
          options: ['Another gate position on the mould', 'A higher holding pressure on the part', 'A lower temperature of both mould halves', 'A longer drying time for the granules'],
          answer: 'Another gate position on the mould',
          why: 'The fibres follow the flow, and the gate decides how it runs. Another gate position changes the orientation itself, where process settings only work against the shrinkage.',
        },
      ],
      practice: [
        {
          q: 'A part warps when one area shrinks more than another. What happens with each cause?',
          kind: 'match',
          pairs: [
            ['Difference in wall thickness', 'Thick parts shrink more'],
            ['Difference in mould temperature', 'The slower cooling side shrinks more'],
            ['Direction of the fibres', 'Fibres slow the shrinkage along the flow'],
            ['Inside corner (corner effect)', 'Heat builds up in the inside corner of the core'],
          ],
          why: 'A part stays flat if everything shrinks equally. What is thick or cools slowly shrinks more and pulls the rest along. Fibres do the opposite: they hold the shrinkage back. So look for the spot that shrinks differently from its neighbours.',
        },
        {
          q: 'A new part warps and you want the mould changed for it. Put the usual approach in the right order.',
          kind: 'order',
          items: ['Make sure the process does the same every shot', 'Let parts from that process sit for a fixed time', 'Then measure those parts on a fixture', 'Correct the steel once, to those measurements'],
          why: 'If the process varies, each part is warped differently and you measure chance. Warm parts are still shrinking, so you let them lie first. You cannot put milled steel back, so that comes only when the sizes are certain.',
        },
      ],
      situation: {
        scene: 'A customer complains that a glass-filled housing does not fit. In the meeting, the toolmaker wants to send the mould to the toolroom today and correct the cavity, based on parts measured an hour after moulding.\n\nThe production manager looks at you.',
        ask: 'What do you say?',
        model: 'I understand we want to act fast, but parts measured after one hour are still shrinking, and glass-filled parts shrink differently along and across the flow.\n\nCan we first fix the process settings, condition a set of parts for 24 hours and measure them on the customer’s fixture? Then the toolmaker corrects once, on numbers we trust, instead of twice.',
        rubric: [
          'Explains that warm parts are not the final size',
          'Asks for conditioned parts measured on a fixture',
          'Aims for one steel correction instead of trial and error',
        ],
      },
      sayIt: 'Explain to a product designer in 60 seconds why a glass-filled part does not come out the size of the cavity.',
      terms: [
        { term: 'Differential shrinkage', def: 'One region of a part shrinking more than another; the cause of warpage.' },
        { term: 'Corner effect', def: 'Walls of a box leaning inwards because heat builds up in the inside corner of the core.' },
        { term: 'Mould shrinkage', def: 'The difference between cavity size and part size, measured after the part has cooled.' },
        { term: 'Conditioning', def: 'Storing parts for a set time in a set climate before measuring them.' },
      ],
    },
    {
      id: 'eng.moulding.defectdata',
      gist: 'Solving a defect for good needs a root cause proven by data, a known process window and monitoring; a DOE and cavity pressure sensor help.',
      figure: 'eng.moulding.part',
      title: 'Solving defects for good',
      pre: [
        {
          q: 'An engineer tests four settings, each at a low and a high value, in every combination. How many runs is that?',
          options: ['8', '12', '16', '4'],
          answer: '16',
          why: 'Two values for each of four settings: 2 × 2 × 2 × 2 = 16 combinations.',
        },
      ],
      parts: [
        {
          id: 'lasting',
          title: 'A lasting fix',
          teach: [
            'Some defects come back every few months, and each time someone “solves” them with a setting. A defect solved for good has three parts: the root cause proven with data, the process window around it known, and monitoring that catches the defect before the customer does.\n\nThe problem-solving steps themselves, from containment to root cause, are taught in the quality module. This lesson is about the moulding tools that feed them.',
          ],
          why: [
            'A setting that works by chance hides the cause. Only when the cause is proven with data can you be sure the defect will not return.',
          ],
          simpler: [
            'Think of a leaking tap that you repair again and again with a new washer. The leak returns while you do not know the real cause. A defect returns in the same way if only a setting was changed.',
          ],
          pictures: [
            { id: 'eng.moulding.defectdata.solved', alt: 'Three steps of a defect solved for good: proven root cause, known process window, monitoring.' },
          ],
          ask: ['r4'],
        },
        {
          id: 'doe',
          title: 'A DOE: more at once',
          teach: [
            'A DOE, design of experiments, changes several settings at once in a planned pattern. Three settings at two values: 2 × 2 × 2 = 8 runs.\n\nThe main effect of a setting is the average result at its high value minus the average at its low value. An interaction means the effect of one setting depends on another: more holding pressure may cut sink a lot at a low melt temperature and hardly at a high one. One setting at a time misses that.',
          ],
          why: [
            'If you change everything to a plan, you compare each combination with the rest. That also shows whether the effect of one setting depends on another.',
          ],
          simpler: [
            'Think of baking a cake with a short or a long baking time in a hot or a cooler oven. If you try every combination, you also see whether a hot oven only helps when the time is short. A DOE shows how settings affect each other.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'sensor',
          title: 'Measuring pressure in the cavity',
          model: { id: 'eng.moulding.defectdata.sensor', after: 0 },
          teach: [
            'A cavity pressure sensor sits in the mould and measures the plastic pressure inside the cavity, shot after shot. Its curve shows filling, packing and cooling as the part experiences them.\n\nThe machine’s own signals, hydraulic pressure and screw position, are one step removed: a leaking check ring or a cold nozzle can change what reaches the cavity while those signals barely move. A sensor near the end of fill sees a short shot directly, before anyone looks at the part.',
          ],
          why: [
            'The sensor sits where the part is formed. Machine signals are a step further away and miss what changes in between.',
          ],
          simpler: [
            'Think of a core thermometer in a roast. It measures what happens inside, while the knob on the stove does not show that. A cavity pressure sensor measures what the part really feels.',
          ],
          ask: ['r2'],
        },
        {
          id: 'monitor',
          title: 'Limits for process monitoring',
          teach: [
            'Process monitoring compares values from every shot, such as cushion, fill time, peak pressure and cavity pressure, against limits. A shot outside the limits is diverted automatically, for example by a flap under the mould.\n\nThe limits decide whether it works. Too tight, and false alarms make operators switch it off. Too wide, and bad parts get through. Common practice: set the limits from the data of a run known to be good, and review them after the first weeks.',
          ],
          why: [
            'A limit decides what is seen as bad. A limit from the data of a good run keeps real defects in and stray fluctuations out.',
          ],
          simpler: [
            'Think of a smoke alarm set too sensitive. It goes off at every pan, and then you take out the battery. Set too loose, it does not sound at a real fire. So a good limit matters.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'business',
          title: 'What it gives a manager',
          teach: [
            'For a manager this is an investment: sensors in every critical mould, a monitoring system and someone who reads the data. It pays where a bad part is expensive, in medical or safety parts, or with a customer who charges for every complaint.\n\nCredible questions: which signal tells you a part is bad before it leaves the press? What did the DOE show as the biggest factor? How many shots did monitoring divert last month, and were they really bad?',
          ],
          why: [
            'Monitoring has fixed costs per mould, whatever the part is worth. The saving is the scrap and complaints it prevents, and that grows with what one bad part costs.',
          ],
          simpler: [
            'Think of a jeweller who buys an alarm. For expensive jewellery it pays off, for an empty drawer it does not. An expensive monitoring system likewise pays off only when a bad part costs a lot.',
          ],
          ask: ['r1'],
        },
        {
          id: 'dome',
          title: 'Sink marks on a cover',
          example: {
            kind: 'faded',
            text: 'Sink marks on a cover. A DOE with two settings at two values, 4 runs, with the depth of the sink mark in micrometres (µm, a thousandth of a millimetre). Low pressure, short time: 40 µm. High pressure, short time: 30 µm. Low pressure, long time: 24 µm. High pressure, long time: 10 µm.\n\nThe main effect of the pressure is −12 µm: average at high (30 + 10) / 2 = 20 µm, minus average at low (40 + 24) / 2 = 32 µm.',
            ask: 'What is the main effect of the holding time, and which setting is the biggest lever?',
            reveal: 'Long time: (24 + 10) / 2 = 17 µm; short time: (40 + 30) / 2 = 35 µm; main effect −18 µm. The holding time is the bigger lever, so the gate had not frozen yet. Pressure helps slightly more at the long time (−14 against −10 µm): a small interaction.',
          },
          pictures: [
            { id: 'eng.moulding.defectdata.doe', alt: 'A grid of the sink depth in micrometres for low and high pressure against short and long time.' },
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “The DOE says it’s hold time, not pressure. And the sensor at end of fill will tell us before the customer does.”',
      recall: [
        {
          q: 'An engineer wants to know what holding pressure and melt temperature do to sink marks. He can test them one at a time, or change them together in a designed experiment (DOE). What does only the DOE show him?',
          options: ['Whether the effect of pressure depends on temperature', 'Whether a higher pressure gives fewer sink marks', 'Whether a higher temperature gives more sink marks', 'Whether the same setting gives the same result twice'],
          answer: 'Whether the effect of pressure depends on temperature',
          why: 'Perhaps more pressure helps a lot with cool plastic and hardly at all with hot. You only see such an interaction if you change both together. The effect of one setting, or the difference between two equal runs, you also find when testing one at a time.',
        },
        {
          q: 'A system that checks each part during moulding is expensive. On which mould does it pay for itself fastest?',
          options: ['On a mould for a part of a breathing machine', 'On a mould for cups that are easy to sort', 'On a press that often stops with a fault', 'On a mould that runs twice a year'],
          answer: 'On a mould for a part of a breathing machine',
          why: 'If one bad part reaches a patient, the consequences are serious and a recall costs a lot of money. A bad cup costs a few cents. You do not solve faults of the press by checking the parts.',
        },
        {
          q: 'The meters of a press have just been calibrated and show normal values. Still, some parts are not completely full. A pressure sensor in the mould cavity does notice it. How come?',
          hint: 'Where do the machine signals measure, and where is the part made?',
          options: ['It reacts faster than the sensors of the press', 'It measures the pressure where the part is made', 'It keeps measuring while the part is cooling', 'It compares the shot with the previous hundred'],
          answer: 'It measures the pressure where the part is made',
          why: 'The press measures at its own side, before the mould. If something leaks on the way or the nozzle is too cold, less pressure arrives in the cavity while the press sees nothing odd. Measuring during cooling helps with shrinkage, but here it went wrong during filling.',
        },
        {
          q: 'Process monitoring rejects each shot that falls outside set limits. The operators switched it off because it often raised false alarms. What is a better fix?',
          options: ['Leave the monitoring switched off', 'Set new limits from a run that was good', 'Widen the limits until there are no alarms', 'Check the parts by hand'],
          answer: 'Set new limits from a run that was good',
          why: 'A run that was good shows how much the process normally varies. Limits just outside that leave good shots alone and catch the bad ones. If you widen them until it is quiet, bad shots slip through as well.',
        },
        {
          q: 'A moulding defect has come back every few months for years. After a new setting it has now gone. What gives you the most confidence that it will stay away?',
          options: ['A month of production without the defect', 'An approved trial run with the new setting', 'An extra check for this defect at the press', 'A cause that measurements have confirmed'],
          answer: 'A cause that measurements have confirmed',
          why: 'This defect has stayed away for months before, so a good month or trial run may be luck. If you know the cause from measurements, you know what to monitor. An extra check is useful while you are still looking for the cause, but it only catches the defect.',
        },
        {
          q: 'In a designed experiment (DOE) you test a short and a long holding time on a press: how long it keeps pressing. You measure how much the product shrinks. The results give the “main effect” of the holding time. What does that number say?',
          hint: 'An effect is something you notice in the result. What does a process engineer want to know before touching the holding time?',
          options: ['How much the product shrinks at the best holding time', 'Whether the holding time works together with another setting', 'How much the shrinkage differs on average between short and long', 'Which part of the shrinkage comes from the holding time'],
          answer: 'How much the shrinkage differs on average between short and long',
          why: 'The main effect is the average shrinkage at a long holding time minus the average at a short one. If the difference is large, it pays to adjust the holding time. Whether the effect depends on another setting is something else: an interaction.',
        },
      ],
      practice: [
        {
          q: 'An engineer explains to you how a designed experiment with press settings works. What does each term mean?',
          kind: 'match',
          pairs: [
            ['DOE', 'Changing several settings at once to a pattern'],
            ['Main effect', 'Average result at high minus average result at low'],
            ['Interaction', 'The effect of one setting depends on another'],
            ['Run', 'One combination of settings that you run'],
          ],
          why: 'So you run a number of combinations and compare the averages. That shows what one setting does, and also whether two settings together do something you did not see separately. Changing them one by one never shows the latter.',
        },
        {
          q: 'You want a press to sort out bad shots automatically. Put the steps for setting the limits in the right order.',
          kind: 'order',
          items: ['Pick a run you know was good', 'Set the limits from the data of that run', 'Run with those limits for the first weeks', 'Adjust the limits to what you saw in those weeks'],
          why: 'The limits must describe how good shots vary, so you need a good run first. In a few weeks you see which alarms are false and which bad shots slip through. Adjusting without that experience is guessing.',
        },
      ],
      situation: {
        scene: 'In a monthly management review, the plant manager says the sink marks on a customer’s cover were “solved” for the third time this year.\n\nEach time the setter raised holding pressure, and each time the problem came back.',
        ask: 'What do you propose?',
        model: 'Three fixes in one year means we never found the cause. I propose a small DOE on the three settings we suspect, so we know which one really drives sink and how wide our window is.\n\nThen we put a cavity pressure sensor near the thick section and monitor it, so a drifting process is diverted before the customer sees it. What does a complaint cost us now, compared with a sensor?',
        rubric: [
          'Names the repeated fix as a sign of an unknown cause',
          'Proposes a DOE to prove the main factor',
          'Adds monitoring and weighs its cost against complaints',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why a DOE and a cavity pressure sensor beat another round of adjusting settings.',
      terms: [
        { term: 'DOE, design of experiments', def: 'Changing several settings at once in a planned pattern to learn their effects.' },
        { term: 'Main effect', def: 'The average result at a setting’s high value minus the average at its low value.' },
        { term: 'Interaction', def: 'When the effect of one setting depends on the value of another.' },
        { term: 'Cavity pressure sensor', def: 'A sensor in the mould that measures the plastic pressure inside the cavity every shot.' },
        { term: 'Process monitoring', def: 'Checking values from every shot against limits and diverting shots outside them.' },
      ],
    },
    {
      id: 'eng.moulding.setup',
      gist: 'Five groups of settings shape the part: temperatures, injection speed, switchover point, hold pressure and time, cooling time; they interact, so the sheet stays fixed.',
      film: 'eng.moulding.setup',
      figure: 'eng.moulding.window',
      title: 'The five settings',
      pre: [
        { q: 'A press injects hot plastic into a mould and then holds gentle pressure. Now it keeps pushing at full speed for too long: the mould gets too full and a thin film appears at the edge. Which setting do you change?',
          options: ['The cooling time: how long the mould stays shut', 'The switchover point: where the holding starts', 'The injection speed: how fast the mould fills', 'The holding time: how long the press keeps pushing'],
          answer: 'The switchover point: where the holding starts',
          why: 'At the switchover point the press stops filling and starts holding pressure, to make up for shrinkage. Switching too late gives an overfilled mould and a thin film at the edge (flash). The speed says how fast it fills, and the holding time only starts after that.',
        },
      ],
      parts: [
        {
          id: 'groups',
          title: 'Five groups of settings',
          teach: [
            'The screen of a moulding press shows hundreds of values, but five groups of settings decide the part: the temperatures, the injection speed, the switchover point, the holding pressure and time, and the cooling time. Almost everything else supports these five.\n\nThe setter, the technician who sets up and adjusts the press, enters them from the setting sheet: the approved list of settings for one mould on one press. That sheet is the starting point for every run.',
          ],
          why: [
            'The rest of the screen supports five settings that together decide how the cavity fills, packs and cools. A fixed sheet records those five for one mould on one press.',
          ],
          simpler: [
            'Think of a camera with many little dials. The photo depends mainly on shutter time, aperture and sensitivity, and the other dials support those. Five groups of settings decide the part in the same way.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'temps',
          title: 'Melt and mould temperature',
          teach: [
            'Two temperatures matter most. The melt temperature is how hot the plastic is when it leaves the barrel, set with heater zones along the barrel; for PP it is around 230 °C. The mould temperature is how warm water keeps the steel, often 20 to 80 °C.\n\nToo cold, and the plastic sets before the cavity is full. Too hot, and the plastic breaks down, flashes more easily and needs longer to cool.',
          ],
          why: [
            'Plastic only flows when it is hot enough, and loses strength when it gets too hot. The mould temperature decides how fast the plastic freezes against the steel.',
          ],
          simpler: [
            'Think of caramel in a small pan. If it is too cold, it sets before you finish pouring. If it is too hot, it burns. The setter looks for the temperature where plastic flows well in the same way.',
          ],
          ask: ['r4'],
        },
        {
          id: 'speed',
          title: 'Speed and switchover point',
          teach: [
            'The injection speed is how fast the screw pushes forward while it fills the mould, set in millimetres per second. Filling a typical part takes about one or two seconds. Fast filling keeps the plastic hot so it flows further; too fast gives burn marks or jetting.\n\nThe switchover point is the screw position where the machine stops filling on speed and switches to pressure. It is set so the part is about 95 to 98 % full at that moment.',
          ],
          why: [
            'Filling fast keeps the plastic hot for longer, so it flows further. At the switchover point the cavity is almost full, so holding pressure only has to top up the last bit.',
          ],
          simpler: [
            'Think of filling a bathtub. The harder the tap, the faster the bath is full. When it is nearly full, you turn the tap down and top it up gently. The switchover point works like this.',
          ],
          ask: ['r0'],
        },
        {
          id: 'hold',
          title: 'Holding pressure and cooling',
          teach: [
            'Then holding pressure takes over: the screw keeps pushing to pack more plastic in while the part shrinks. The holding time is how long it pushes, until the gate, the narrow entry into the cavity, has frozen and nothing more gets in.\n\nThe cooling time follows: the closed mould keeps the part until it is stiff enough to eject. It is usually the longest step of the cycle.',
          ],
          why: [
            'The plastic shrinks as it cools. Holding pressure packs in plastic until the gate freezes, and only after that can the part become stiff during the cooling time.',
          ],
          simpler: [
            'Think of a mould that you fill with plaster. While it dries and shrinks, you keep adding a little until the pouring hole is blocked. Only then do you wait for the plaster to stiffen. Holding pressure and cooling work like this.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'faults',
          title: 'Faults per setting',
          teach: [
            'Each setting has typical defects. Switch over too late, and the cavity is overpacked and flashes. Too little holding pressure or time, and thick sections sink. Too short a cooling time, and parts warp.\n\nThat is why the setting sheet is fixed: the settings interact, and a quick change to one shifts the others.',
          ],
          why: [
            'Each setting steers a different part of the process. If one is off, the filling, the pressure or the shrinkage shifts, and that gives its own defect.',
          ],
          simpler: [
            'Think of a shower with a hot and a cold tap. Turn one, and the temperature of the other changes too. Settings affect each other in the same way, which is why the sheet stays fixed.',
          ],
          ask: ['r1'],
        },
        {
          id: 'card',
          title: 'The setting sheet of a lid',
          example: {
            kind: 'worked',
            text: 'The setting sheet for a PP lid says: melt temperature 230 °C, mould temperature 40 °C, injection speed 80 mm/s, switchover at 12 mm, holding pressure 400 bar for 4 s, cooling time 10 s.\n\nThe screw starts at its dosing stroke of 60 mm and moves forward. At 12 mm it switches to pressure, so it travels 60 − 12 = 48 mm on speed. At 80 mm/s that takes 48 / 80 = 0.6 s of filling.\n\nAdd 4 s holding, 10 s cooling and about 4 s to open, eject and close, and the cycle is 0.6 + 4 + 10 + 4 = 18.6 s.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Switchover at twelve millimetres, four seconds hold at four hundred bar. Same as the sheet.”',
      recall: [
        {
          q: 'A screw pushes the molten plastic into the mould like a plunger. You set the speed of that push to half. The screw still has to go just as far. What happens to the time the filling takes?',
          options: ['It halves, as the speed is half', 'It stays the same, as the distance is the same', 'It doubles, as the screw takes longer over the distance', 'It depends on how hard the press packs afterwards'],
          answer: 'It doubles, as the screw takes longer over the distance',
          why: 'Same distance, half the speed, so double the time. That is not without danger: the plastic cools for longer on the way and can set before the mould is full. Packing begins only when the filling is done.',
        },
        {
          q: 'A press first fills a mould fast with plastic and then calmly holds the pressure. Now plastic comes out along the edge: the mould was already full, but the press was still pushing at full speed. What do you adjust?',
          options: ['How long the part may cool', 'How warm the mould is', 'When the press goes from filling to holding', 'How long the press keeps holding after filling'],
          answer: 'When the press goes from filling to holding',
          why: 'That moment is called the switchover point. If it comes too late, the press keeps pushing at full speed while the mould is already full. The plastic can then only go outwards, between the two halves. That thin film is called flash.',
        },
        {
          q: 'A setter stops the holding pressure as soon as the gate, the narrow entrance to the cavity, has frozen. Why not keep pushing for longer?',
          hint: 'Ask what holding pressure actually does, and what has to be open for that.',
          options: ['The part would then shrink too much', 'The mould would then open by itself', 'The plastic would then burn in the barrel', 'Nothing more can get in, so it only costs time'],
          answer: 'Nothing more can get in, so it only costs time',
          why: 'Once the entrance is shut, the pressure no longer reaches the part. Pushing longer keeps the press busy for nothing and makes every cycle longer. Stopping before that moment is risky, though: then plastic flows back out.',
        },
        {
          q: 'Beside the press lies a setup sheet for each mould. What is on it?',
          hint: 'It is a sheet that belongs to setting up. Who reads it, and what does that person want to be sure of before starting?',
          options: ['The orders the press has to run this week', 'How the moulding machine is run and serviced', 'The defects the mould has shown up to now', 'The approved settings for that mould and press'],
          answer: 'The approved settings for that mould and press',
          why: 'It is the agreed starting point for every run of that mould. A familiar sight on many floors: each shift turns one knob a little, “because it ran better that way”. Three shifts later the press has had three recipes, and none of them is on the sheet.',
        },
        {
          q: 'A press injects hot plastic into a steel mould that is too cold. What are you likely to see on the parts?',
          options: ['They are not quite full: a corner is missing', 'They have brown spots of burnt plastic', 'They have a thin film of plastic along the edge', 'They stay soft for too long and warp'],
          answer: 'They are not quite full: a corner is missing',
          why: 'Cold steel takes the heat away fast. The plastic then sets against the wall before it has reached the furthest corner. You get a film along the edge sooner when the plastic flows too easily.',
        },
        {
          q: 'A moulded lid has dents above the thick areas: the core still shrinks there when the outside is already hard. Which setting do you look at first?',
          options: ['How hard and how long the press packs in plastic', 'How fast the screw injects the plastic into the cavity', 'How long the lid cools in the closed mould', 'How hard the press holds the mould halves shut'],
          answer: 'How hard and how long the press packs in plastic',
          why: 'The dent appears because the shrinkage is not made up for. Packing, the holding pressure, does exactly that. If it stops too early or is too weak, the core pulls the outside in. Cooling longer adds no plastic.',
        },
      ],
      practice: [
        {
          q: 'A setter shows you four settings of an injection moulding press. What does each setting control?',
          kind: 'match',
          pairs: [
            ['Melt temperature', 'How hot the plastic is when it enters the mould'],
            ['Mould temperature', 'How warm the steel around the part is'],
            ['Switchover point', 'When the press stops filling fast and starts packing'],
            ['Holding time', 'How long the press keeps packing'],
          ],
          why: 'Plastic that is too cold, or cold steel, and the mould does not fill. If the press switches too late, plastic runs out along the edge. If it packs too briefly, the part gets dents. So with a defect you first see which of the four fits it.',
        },
        {
          q: 'An injection moulding press makes a part. Put the steps from filling the mould to cooling in the right order.',
          kind: 'order',
          items: ['Fill the cavity quickly until it is almost full', 'Switch over from injecting to gentle packing', 'Pack until the entrance to the cavity freezes shut', 'Let the filled part cool in the closed mould'],
          why: 'Filling fast comes first, or the plastic sets on the way. When the cavity is almost full, injecting further would force the mould open, so you switch over. Packing makes up for shrinkage as long as the entrance is open. After that only cooling is left.',
        },
      ],
      situation: {
        scene: 'On a gemba walk the production manager points at a press screen full of values.\n\n“Our setters say only they understand this. Which of these numbers actually matter?”',
        ask: 'How do you answer?',
        model: 'Most of those values support five groups: the melt and mould temperature, the injection speed, the switchover point, the holding pressure and time, and the cooling time. Those decide the part.\n\nIs there a setting sheet per mould with those five on it, and do the presses actually run on it? If the values on the screen differ from the sheet, that is the first thing I would look at.',
        rubric: [
          'Names the five groups of settings',
          'Asks for an approved setting sheet per mould',
          'Checks whether the press runs on the sheet',
        ],
      },
      sayIt: 'Explain to a new planner in 60 seconds the five settings that decide a moulded part.',
      terms: [
        { term: 'Setting sheet', def: 'The approved list of settings for one mould on one press.' },
        { term: 'Melt temperature', def: 'How hot the plastic is when it leaves the barrel.' },
        { term: 'Injection speed', def: 'How fast the screw pushes forward while it fills the mould, in mm/s.' },
        { term: 'Switchover point', def: 'The screw position where the machine switches from filling on speed to holding on pressure.' },
        { term: 'Holding time', def: 'How long holding pressure is applied, ideally until the gate has frozen.' },
      ],
    },
    {
      id: 'eng.moulding.process',
      gist: 'The process window is the range where every part is good; set up in its middle and find what has changed before you start tweaking.',
      figure: 'eng.moulding.window',
      title: 'The process window',
      pre: [
        {
          q: 'A press fills the mould fast and then switches over to gentle packing. How full is the mould at that moment, if the process has been set up well?',
          options: ['The mould is half full, so that the air can still get out', 'The mould is full, so that nothing has to be added', 'The mould is almost full, for some 95 to 98%', 'That varies, as the press switches after a fixed time'],
          answer: 'The mould is almost full, for some 95 to 98%',
          why: 'If the press keeps pushing at speed until the mould is full, the pressure shoots up and plastic runs out along the edge. If it stops too early, the plastic sets before the end. So it fills the last bit with a gentle pressure.',
        },
      ],
      parts: [
        {
          id: 'card',
          title: 'Five settings and back pressure',
          teach: [
            'The setting sheet holds about ten settings. Five decide the part: the temperatures, injection speed, the switchover point (when filling stops and holding starts), holding pressure and time, and cooling time. One more matters for the melt: back pressure, the resistance the screw turns against while dosing, which mixes the melt better.\n\nThis level is about how far each setting may move before parts go bad.',
          ],
          why: [
            'Besides the five settings that decide the part, back pressure decides how well the melt mixes. A higher back pressure gives more resistance and so more mixing work during dosing.',
          ],
          simpler: [
            'Think of a pilot’s checklist. A few items decide the flight, and the other items support them. Five settings decide the part in the same way, and back pressure adds to that for the melt.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'window',
          title: 'The process window',
          teach: [
            'The process window is the range of settings within which every part is good, for example melt temperature 220 to 250 °C combined with holding time 4 to 7 seconds. A wide window is robust: material batches and hall temperature vary and parts stay good. A narrow window means small variations give scrap.\n\nEngineers argue about where to sit: in the middle of the window, not at the edge where parts were first good.',
          ],
          why: [
            'Inside the window the part stays good through fluctuations. At the edge a small change in material or temperature already makes the part bad.',
          ],
          simpler: [
            'Think of driving over a bridge. If you drive in the middle of the lane, a gust of wind does nothing. If you drive along the edge, it does. The window is like that: stay in the middle.',
          ],
          pictures: [
            { id: 'eng.moulding.process.window', alt: 'A table: a wide process window is robust, a narrow one gives scrap with small variations.' },
          ],
          ask: ['r1'],
        },
        {
          id: 'scientific',
          title: 'Scientific moulding: filling and packing apart',
          teach: [
            'Scientific moulding, also called decoupled moulding, splits filling from packing: fill about 95 to 98% of the part on speed, then switch to pressure to pack the last bit.\n\nThe engineer sets these with short studies: a viscosity curve, how thick or runny the melt is at each speed, to choose injection speed; a gate freeze study, weighing parts at growing holding times until the weight stops rising, to set holding time. The result is a setting sheet: the approved list of settings for that mould, backed by data.',
          ],
          why: [
            'On speed you fill the cavity almost full, on pressure you top up the shrinkage. So the final weight depends on the pressure and not on small differences in speed or viscosity.',
          ],
          simpler: [
            'Think of pouring a glass of beer. You fill quickly to nearly the brim, then top it up gently until it is exactly full. Scientific moulding fills on speed and lets holding pressure press in the rest.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'tweak',
          title: 'Why just tweaking is risky',
          teach: [
            '“Just tweak it” is risky. Settings interact: a higher temperature makes the melt runnier, which changes the filling, which changes the pressure.\n\nEvery shift that adjusts a few values pushes the process somewhere new, and nobody knows anymore which setting fixes what. After a month, a mould has three versions of “the right settings”, each defended by its own shift.',
          ],
          why: [
            'Each setting affects the others: temperature changes the viscosity, and that changes the filling and the pressure. Anyone who turns one value shifts more than they see.',
          ],
          simpler: [
            'Think of tuning a guitar. Turn one string, and the tension on the others changes too. Settings affect each other in the same way, which is why just tweaking is risky.',
          ],
          ask: ['r2'],
        },
        {
          id: 'cause',
          title: 'The cause behind the tweaking',
          teach: [
            'Good shops lock the approved settings, log every change with a reason, and ask “what changed?” before adjusting.\n\nIf operators must tweak to keep parts good, the cause is upstream: wet material, a blocked cooling channel, or a worn check ring, the valve ring on the screw tip that stops melt flowing backwards. A clue is the cushion: the few millimetres of melt left in front of the screw after injection. If the cushion jumps around, the check ring leaks.',
          ],
          why: [
            'An operator who has to keep tweaking is compensating for something that changes. So look for the source: wet material, a blocked cooling channel or a leaking check ring.',
          ],
          simpler: [
            'Think of a basin that keeps overflowing because the drain is blocked. You can keep turning the tap down a little, but the cause is the drain. You look for the source of the tweaking in the same way.',
          ],
          pictures: [
            { id: 'eng.moulding.process.cushion', alt: 'Two steps: the cushion jumps around, so the check ring leaks.' },
          ],
          ask: ['r3'],
        },
        {
          id: 'lens',
          title: 'A PC lens with 14 changes',
          example: {
            kind: 'worked',
            text: 'A mould for a PC lens makes 3% rejects. The engineer finds 14 changes in the log over 6 weeks, from four people. She resets to the approved setting sheet, runs 30 shots and records each one.\n\nThe switchover position drifts because the check ring on the screw leaks: the cushion varies from 2 to 8 mm. After replacing the check ring, the original settings run at 0.4% rejects. The fix was a €300 part, not the 14 adjustments.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Don’t chase it with settings. If the cushion is jumping around, the check ring is gone.”',
      recall: [
        {
          q: 'A mould has been filled almost completely at speed. Then the press keeps pushing gently on the plastic for a few seconds. This is called holding pressure. What is it for?',
          options: ['It makes the part cool faster', 'It makes the mould open more easily', 'It makes the plastic hotter again', 'It adds plastic while the part shrinks'],
          answer: 'It adds plastic while the part shrinks',
          why: 'Plastic gets smaller as it cools. Without holding pressure material is missing and you get dents or a part that is too small. It works until the narrow entrance of the mould is hard: then nothing more can get in.',
        },
        {
          q: 'A setter says about a part: “This one runs nicely, it has a wide process window.” What does he mean?',
          hint: 'Think of a window: the wider it is, the more room there is. Room for what?',
          options: ['You can see well on the screen how the process runs', 'Many parts fit in the mould at the same time', 'The part is good as long as nobody touches the settings', 'The part stays good, even if the settings vary a little'],
          answer: 'The part stays good, even if the settings vary a little',
          why: 'The process window is the range of settings within which the parts are good. If that range is wide, a slightly warmer day or another batch does not matter. If it is narrow, the same variation already gives scrap.',
        },
        {
          q: 'When a part is not right, an operator quickly turns one of the settings. Why is that risky?',
          options: ['Settings interact, and tweaking hides the cause', 'Operators are not allowed to touch the machine', 'Tweaking voids the warranty on the settings', 'Small adjustments make no difference to the part'],
          answer: 'Settings interact, and tweaking hides the cause',
          why: 'If you set the mould warmer against a dent, the part has to cool longer and its size changes too. So you solve one defect and make the next. Meanwhile a blocked channel or wet material has still not been found.',
        },
        {
          q: 'An operator must keep adjusting settings to make good parts. Where does a good engineer look first?',
          options: ['At the training of the operator', 'At what changed earlier in the process', 'At a bigger machine for the part', 'At the tolerance for good parts on the drawing'],
          answer: 'At what changed earlier in the process',
          why: 'A process that used to run well by itself and no longer does has changed somewhere: another batch, a blocked channel, a worn part. Find that and nobody has to adjust any more. The operator is catching the problem, not causing it.',
        },
        {
          q: 'The screw turns and collects molten plastic for the next part. The colour is not mixing well yet: you see streaks. Which setting helps it mix better?',
          options: ['Keeping the mould shut longer to cool', 'Letting the press switch to packing earlier', 'Letting the screw turn against more resistance', 'Holding the mould shut with more force'],
          answer: 'Letting the screw turn against more resistance',
          why: 'With more resistance the screw moves back more slowly and kneads the plastic for longer. This is called back pressure. Do not overdo it: the plastic gets hotter and glass fibres break. The other three are about the mould, not about the screw.',
        },
        {
          q: 'A mould gives bad parts, and four people have between them changed fourteen settings. Why does the engineer first put everything back to the approved setup sheet?',
          options: ['Then there is a known point to search from', 'Then the mould is good again by itself', 'Then nothing needs to be logged any more', 'Then the operator can keep tweaking'],
          answer: 'Then there is a known point to search from',
          why: 'Fourteen changes by four people hide the cause. First go back to a known point, only then look for what differs.',
        },
      ],
      practice: [
        {
          q: 'A mould gives good parts as long as the temperature and pressure stay within certain limits. That area is called the process window. What goes with each situation?',
          kind: 'match',
          pairs: [
            ['Wide window', 'A warm day or another batch makes little difference'],
            ['Narrow window', 'A small variation already gives scrap'],
            ['Middle of the window', 'The safest place to set the press'],
            ['Edge of the window', 'Still good now, but one nudge and it goes wrong'],
          ],
          why: 'Think of a road: on a wide one you can swerve a bit, on a narrow one you are soon in the ditch. So drive in the middle. If you stop at the first setting that gives a good part, you are often right at the edge.',
        },
        {
          q: 'A mould only gives good parts if operators keep turning the settings. So something in the process keeps changing. What can be behind that? Select all that apply.',
          kind: 'all',
          options: ['A new operator', 'Granules that are wetter one time than the next', 'A cooling channel that is slowly clogging up', 'A worn ring on the screw that sometimes lets plastic back', 'A mould with a new colour'],
          answers: ['Granules that are wetter one time than the next', 'A cooling channel that is slowly clogging up', 'A worn ring on the screw that sometimes lets plastic back'],
          why: 'Moisture changes how easily the plastic flows, a clogged channel lets the mould get warmer, and a leaking ring gives less plastic one time than the next. Adjusting hides that for a while. An operator or a colour does not make a good process restless.',
        },
      ],
      situation: {
        scene: 'You’re facilitating a scrap reduction project at a moulder. Each shift has its own “best” settings for the same mould.\n\nThe night shift says theirs are better.',
        ask: 'What do you propose?',
        model: 'Let’s agree on one approved setting sheet per mould, made by the process engineer with a short study, and lock it. Every change after that gets logged with a reason.\n\nThen, instead of discussing whose settings are best, we look at the log: if a shift has to adjust, something upstream is unstable, such as the material, the cooling or the check ring, and that is what we fix.',
        rubric: [
          'Proposes one documented, approved setting per mould',
          'Introduces a change log with reasons',
          'Turns the shift conflict into a search for the unstable input',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why operators should not freely tweak moulding settings.',
      terms: [
        { term: 'Process window', def: 'The range of settings within which all parts are good.' },
        { term: 'Back pressure', def: 'The resistance the screw turns against while dosing; mixes the melt.' },
        { term: 'Scientific moulding', def: 'Setting up the process with measured studies instead of trial and error.' },
        { term: 'Check ring', def: 'A valve ring on the screw tip that stops melt flowing backwards during injection.' },
        { term: 'Cushion', def: 'The few millimetres of plastic left in front of the screw at the end of injection.' },
      ],
    },
    {
      id: 'eng.moulding.scientific',
      gist: 'Scientific moulding backs settings with studies; the three core ones: viscosity curve for speed, pressure-drop study for pressure reserve, gate-freeze study for hold time.',
      figure: 'eng.moulding.window',
      title: 'Scientific moulding: three studies',
      pre: [
        {
          q: 'After filling, the press keeps packing in plastic for a while. In a test you make that time longer and longer and weigh the parts. From 5 seconds on they get no heavier. Why is that?',
          options: ['The mould has become too cold to keep on filling', 'By then the entrance to the cavity has frozen', 'The screw has worn out from pushing for so long', 'The barrel has no plastic left by then'],
          answer: 'By then the entrance to the cavity has frozen',
          why: 'The narrow entrance, the gate, sets sooner than the part itself. After that nothing more can get in, however long you push. This is how you find the shortest time that is enough.',
        },
      ],
      parts: [
        {
          id: 'order',
          title: 'Studies in a fixed order',
          teach: [
            'Scientific moulding, setting the process with measured studies instead of trial and error, follows a fixed order when a new mould starts or moves to another press. The three core studies: a viscosity curve for the injection speed, a pressure drop study for the pressure reserve, and a gate freeze study for the holding time.\n\nThe point is not the studies themselves. Each setting on the sheet gets a reason on paper, so another engineer or another press can reproduce it.',
          ],
          why: [
            'A reason on paper makes a setting repeatable. Another engineer or another press can then run the same study again.',
          ],
          simpler: [
            'Think of a cook’s recipe notebook, with the reason written next to each adjustment. That way someone else can cook the dish again. Every setting on the sheet gets a reason on paper in the same way.',
          ],
          pictures: [
            { id: 'eng.moulding.scientific.studies', alt: 'A table of the three core studies and what each one sets.' },
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'viscosity',
          title: 'The viscosity curve',
          model: { id: 'eng.moulding.scientific.viscosity', after: 0 },
          teach: [
            'For the viscosity curve, the engineer shoots parts without holding pressure, about 95 % full, at 10 to 12 speeds, noting fill time and peak hydraulic pressure.\n\nRelative viscosity = peak pressure × intensification ratio × fill time. The intensification ratio converts the hydraulic pressure on the screen to plastic pressure at the screw tip; often about 10, or 1 if the screen shows plastic pressure. At low speeds viscosity drops steeply, then the curve flattens. She picks a speed on the flat part, where material changes hardly affect filling.',
          ],
          why: [
            'The melt thins as the speed rises, until the effect flattens out. On the flat part, a small fluctuation in the material hardly changes the filling.',
          ],
          simpler: [
            'Think of ketchup that you tap out of a bottle. It starts slowly, then it suddenly flows, and after that tapping harder changes little. A melt thins with speed in the same way until the curve flattens.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'pressure',
          title: 'The pressure drop study',
          model: { id: 'eng.moulding.scientific.pressure', after: 0 },
          teach: [
            'The pressure drop study measures how much pressure each section takes: nozzle, runner, gate and part, with short shots that stop at each point. If the pressure needed comes close to the maximum the press can give, the process is pressure-limited: the press cannot hold the set speed, and every change in the material shows up as short shots.\n\nA common rule (Kulkarni): the pressure needed should stay below about 80 % of the pressure available.',
          ],
          why: [
            'Each part of the flow path costs pressure, and the press has a maximum. If the process sits near that maximum, it has no reserve for a slightly thicker batch.',
          ],
          simpler: [
            'Think of a fire pump that already runs at its maximum. Add a bend or a kink, and the jet no longer reaches the intended distance. A process without pressure reserve has no slack in the same way.',
          ],
          ask: ['r1'],
        },
        {
          id: 'gate',
          title: 'The gate freeze study',
          model: { id: 'eng.moulding.scientific.gate', after: 0 },
          teach: [
            'For the gate freeze study, the engineer keeps holding pressure fixed and raises holding time in steps of, say, one second, weighing the parts of each cavity. The weight rises, then stays flat: from that point the gate has frozen.\n\nShe sets the holding time a little beyond it, often half a second to a second. Then a window study around holding pressure and melt temperature, and finally shortening the cooling time until the dimensions start to move.',
          ],
          why: [
            'As long as the gate is open, holding pressure presses in plastic and the weight rises. As soon as it freezes, nothing more goes in and the weight levels off.',
          ],
          simpler: [
            'Think of leaves slowly clogging the neck of a funnel while you pour water through it. After each pause you weigh what ended up in the jug underneath. When the weight stops rising, the neck is blocked.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'curve',
          title: 'Choosing a speed',
          example: {
            kind: 'faded',
            text: 'Assume a pressure ratio of 10 and a press that can deliver 2,000 bar of plastic pressure. At 40 mm/s the fill time is 1.60 s at a peak of 80 bar hydraulic: relative viscosity 80 × 10 × 1.60 = 1,280 bar·s. At 80 mm/s: 0.80 s at 110 bar, so 880 bar·s. At 120 mm/s: 0.55 s at 150 bar, so 825 bar·s.\n\nFrom 40 to 80 mm/s the viscosity falls 31%, from 80 to 120 mm/s only 6%. At 150 bar hydraulic the plastic sees 150 × 10 = 1,500 bar, which is 75% of the 2,000 bar.',
            ask: 'Which speed do you choose, and what about the pressure reserve?',
            reveal: 'Above 80 mm/s the curve is flat, so about 100 mm/s is safely on the flat part. At 120 mm/s, 1,500 / 2,000 = 75% is under the 80% rule, so there is enough pressure reserve.',
          },
          pictures: [
            { id: 'eng.moulding.scientific.viscosity', alt: 'A table of the relative viscosity at 40, 80 and 120 millimetres per second.' },
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “We’re on the flat of the curve at ninety millimetres a second, and the gate freezes at three seconds, so we hold three and a half.”',
      recall: [
        {
          q: 'The thicker the plastic flows, the more effort it takes to fill the mould. An engineer injects at different speeds and wants to know how thick the plastic is each time. Which two things does she read off?',
          options: ['How heavy the part is and what it looks like', 'How long it cools and how warm it comes out', 'How warm the mould is and how hard it is held shut', 'How hard the press has to push and how long filling takes'],
          answer: 'How hard the press has to push and how long filling takes',
          why: 'Think of honey from a squeeze bottle: you notice from the squeezing and the time how thick it is. Pressure times time gives a number for the thickness. At higher speed plastic gets thinner, until that hardly changes any more.',
        },
        {
          q: 'To fill the cavities a process needs almost all the pressure the press can give. What can then happen?',
          options: ['The viscosity of the melt drops under the high pressure', 'The press can close faster because of the high pressure', 'The part gets less flash because of the lower pressure', 'A thicker batch can no longer fill the cavity fully'],
          answer: 'A thicker batch can no longer fill the cavity fully',
          why: 'Without pressure reserve a slightly thicker batch gives short shots: parts that are not full. Such a process is called pressure-limited.',
        },
        {
          lintOk: 'Adding time to be safe is the common habit the gate freeze study is meant to end.', q: 'Holding pressure packs plastic into the mould until the entrance freezes shut. You lengthen the holding time and weigh the part: 20.10 g at 1 s, 20.35 g at 2 s, and 20.49 g at 3, 4 and 5 s. Which holding time do you set?',
          options: ['About 1 s: where the weight starts to rise', 'About 2 s: the weight is still rising there', 'About 3.5 to 4 s: just after it stops rising', 'About 8 s: well above it, to be safe'],
          answer: 'About 3.5 to 4 s: just after it stops rising',
          why: 'From 3 seconds on the part gets no heavier: the entrance is shut and nothing more can get in. A small margin covers variation. At 2 seconds the part is still short of plastic, and 8 seconds makes the cycle longer for no gain.',
        },
        {
          q: 'You measure how thick the melt is at many injection speeds. At high speeds it hardly changes any more: the line is flat there. Why pick a speed in that flat part?',
          options: ['It is the highest speed the press can reach', 'There, small material variations matter little', 'It saves energy in the hydraulics of the press', 'Then no holding pressure is needed for the part'],
          answer: 'There, small material variations matter little',
          why: 'If the next batch is slightly thicker or the speed wavers a little, almost nothing changes on the flat part. On the steep part the same variation makes the cavity fill quite differently.',
        },
        {
          q: 'The setup sheet of a mould gives the cooling time, and also the trial it was found with. A year later someone wants to shorten the cooling time. What use is that explanation?',
          options: ['They can repeat the trial and see if shorter really works', 'They no longer have to measure the parts afterwards', 'They can shorten the cooling time without any trial', 'They can see if the press can close faster'],
          answer: 'They can repeat the trial and see if shorter really works',
          why: 'With the trial on the sheet the setting can be checked: they know where the limit was and how it was measured. With a bare number, nobody dares to change it, or someone changes it by guesswork.',
        },
        {
          q: 'Filling a mould at the chosen speed takes 95% of the pressure the press can deliver. So there is hardly any reserve. What is the sensible step?',
          options: ['Find where along the way most pressure is lost and widen that section', 'Leave it as it is, because today’s parts are still filled well', 'Raise the injection speed, so that less pressure is needed', 'Set the mould a little cooler, so that the plastic flows better'],
          answer: 'Find where along the way most pressure is lost and widen that section',
          why: 'A slightly thicker batch needs more pressure than the press can still give, and then the cavity does not fill. A wider channel or entrance saves pressure. Injecting faster needs more pressure, and in a colder mould the plastic sets sooner.',
        },
      ],
      practice: [
        {
          q: 'You set up a new injection mould by running trials. Holding means continuing to press plastic in while the part shrinks. Put the trials in the right order.',
          kind: 'order',
          items: ['Find an injection speed at which the plastic flows steadily', 'Check that the press has pressure to spare at that speed', 'Fill at that speed, and find how long holding adds weight', 'With that holding time, shorten cooling until sizes shift'],
          why: 'The pressure you need depends on the speed, so you choose that first. Only when the cavity fills steadily does the weight tell you anything about the holding time. Cooling comes last: a different holding time changes the sizes you judge it by.',
        },
        {
          q: 'An engineer sets up a new mould with trials instead of by feel. What does she find out with each trial or rule?',
          kind: 'match',
          pairs: [
            ['Filling at ever higher speed', 'At which speed the plastic flows steadily'],
            ['Measuring the pressure at four points on the way', 'Where in the mould most pressure is lost'],
            ['Packing for longer and longer and weighing the part', 'When the entrance of the cavity is shut'],
            ['Using at most 80% of the pressure', 'That there is reserve for a thicker batch'],
          ],
          why: 'If the part gets no heavier, the entrance has frozen shut and packing longer has no point. The trials are called viscosity curve, pressure drop study and gate freeze study. The last one is a rule: if you use all the pressure, nothing is left for a bad day.',
        },
      ],
      situation: {
        scene: 'A mould has moved to a newer press. The old setting sheet gives short shots and flash in turns, and the setters have spent two days adjusting.\n\nThe process engineer is on holiday.',
        ask: 'What do you propose?',
        model: 'Copying the old numbers does not work because a different press has a different screw and a different intensification ratio. Instead of adjusting more, can we redo the three studies on the new press: a viscosity curve for the speed, a pressure check to see we are not pressure-limited, and a gate freeze study for the holding time?\n\nThat is about half a day, and afterwards we have a setting sheet with a reason for every number.',
        rubric: [
          'Explains why settings do not transfer one to one between presses',
          'Names the viscosity curve, pressure drop and gate freeze studies',
          'Weighs half a day of studies against days of adjusting',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds what scientific moulding is and why it saves time.',
      terms: [
        { term: 'Viscosity curve', def: 'A plot of relative viscosity against injection speed, used to choose a robust speed.' },
        { term: 'Intensification ratio', def: 'The factor between the hydraulic pressure on the screen and the plastic pressure at the screw tip.' },
        { term: 'Pressure drop study', def: 'A measurement of how much pressure each section of the flow path takes.' },
        { term: 'Pressure-limited', def: 'A process that needs nearly all the pressure the press can give, so it cannot hold the set speed.' },
        { term: 'Gate freeze study', def: 'Weighing parts at rising holding times to find when the gate freezes.' },
      ],
    },
    {
      id: 'eng.moulding.validation',
      gist: 'Validation proves with recorded evidence that a process keeps making good parts: IQ, OQ and PQ first, then monitoring and revalidation after changes.',
      figure: 'eng.moulding.window',
      title: 'Validating and monitoring a process',
      pre: [
        {
          q: 'A factory moulds parts for medical devices. Not everything about such a part can be checked afterwards. That is why the customer asks about the IQ, OQ and PQ. What is the customer asking about?',
          hint: 'Each Q stands for qualification. What could the I, the O and the P stand for?',
          options: ['Three inspections that show the plastic is good', 'Three classes that show how long the mould lasts', 'Three steps that show the process stays good', 'Three measurements that show the part is good'],
          answer: 'Three steps that show the process stays good',
          why: 'IQ proves that the press is installed properly, OQ that the parts are still good at the most extreme settings, and PQ that it stays that way in real production. So you know beforehand. Measuring the part is enough if you can check everything afterwards.',
        },
      ],
      parts: [
        {
          id: 'meaning',
          title: 'What validation is',
          teach: [
            'Validation means proving with documented evidence that a process consistently makes good parts, before series production starts. It is required where you cannot fully check the result afterwards, as in medical devices; the standard reference is the GHTF guidance on process validation. Automotive uses its own approval route, PPAP, covered in the Moulds topic.\n\nThe effort is real: weeks of runs, measuring and reports. In return, the process is fixed and every later change is a conscious decision.',
          ],
          why: [
            'Where you cannot fully inspect a product afterwards, the process itself has to supply the proof. Recorded proof in advance shows that every part will be good.',
          ],
          simpler: [
            'Think of a swimming certificate. You get it only after proving you can swim, before you may enter deep water. Validation proves in advance in the same way that a process keeps making good parts.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'steps',
          title: 'IQ, OQ and PQ',
          model: { id: 'eng.moulding.validation.steps', after: 0 },
          teach: [
            'IQ/OQ/PQ are the three steps. IQ, installation qualification: the press, mould, dryer and temperature control units are installed to specification and calibrated.\n\nOQ, operational qualification: the process runs at the edges of its window, for example low and high holding pressure and melt temperature, and the parts are still good there. That sets the limits. PQ, performance qualification: under normal production conditions, often three runs with different material batches and shifts, the process stays good.',
          ],
          why: [
            'Each step proves something different. The installation must be right, the process must cope with the edges of its window and it must stay good in production.',
          ],
          simpler: [
            'Think of a stage play. The set is right, then you rehearse the hardest scenes, and then you perform for an audience. IQ, OQ and PQ follow each other in the same way.',
          ],
          ask: ['r2'],
        },
        {
          id: 'monitor',
          title: 'Monitoring after validation',
          teach: [
            'After validation the window is frozen and watched. Part weight is a cheap, strong signal: if filling or packing changes, the weight changes. Weigh a shot every hour and plot it on a control chart (see the quality module) to see drift early. Cpk, the capability index, is how many times three standard deviations fit between the mean and the nearest limit; 1.33 or more is a common target.\n\nA cavity pressure sensor in the mould goes further: it checks every shot of every cavity and diverts bad ones.',
          ],
          why: [
            'A weight changes as soon as filling or packing changes. Control limits around the average show drift before the part becomes bad.',
          ],
          simpler: [
            'Think of weighing yourself on a bathroom scale. If you do it regularly, you see drift early and can steer. Weighing parts at regular times shows a process drifting early in the same way.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'revalid',
          title: 'Revalidation after changes',
          teach: [
            'Revalidation is repeating part or all of the validation after a change. Typical triggers: a major mould repair, a move to another press, a new material supplier or a setting outside the validated window.\n\nA manager weighs that cost against flexibility: a validated mould cannot simply move to a free press. Shops that record cavity pressure curves can show the new press matches the old one, which shortens revalidation. Credible questions: which changes trigger revalidation here, and what do you monitor every shot?',
          ],
          why: [
            'A new press, a repair or another supplier changes what the process does. The earlier proof then no longer holds, so it has to be redone.',
          ],
          simpler: [
            'Think of a fire extinguisher that has to be inspected again after a fall. The old approval no longer counts. A process has to prove itself again after a big change in the same way.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'cap',
          title: 'PQ data of a cap',
          example: {
            kind: 'faded',
            text: 'PQ data of a medical cap: 125 shots weighed, mean part weight 4.820 g, standard deviation 0.006 g, a measure of the spread. In the OQ the parts were still good between 4.780 and 4.860 g.\n\nThe control limits lie at 4.820 ± 3 × 0.006 = 4.820 ± 0.018 g, so 4.802 to 4.838 g, and the Cpk is 0.040 / (3 × 0.006) = 2.2.',
            ask: 'What does that say about the alarm and the margin to the OQ limits?',
            reveal: 'The nearest OQ limit is 0.040 g from the mean. The process sounds the alarm long before parts go bad, and with a Cpk of 2.2 there is plenty of margin.',
          },
          pictures: [
            { id: 'eng.moulding.validation.limits', alt: 'A table of the control limits and the OQ limits of the part weight of a medical cap.' },
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “We validated it on press seven. If it moves, we need at least an OQ on the new press, and the cavity pressure curves have to match.”',
      recall: [
        {
          q: 'Each hour you weigh a part and plot the weight on a chart. The limits lie at the average plus and minus three standard deviations, calculated from your own weights. What does a point outside those limits tell you?',
          options: ['That the part no longer matches the drawing', 'That the press is not good enough for this part', 'That the customer will probably reject these parts', 'That something in the process has probably changed'],
          answer: 'That something in the process has probably changed',
          why: 'As long as nothing changes, the weight almost always falls inside these limits. So a point outside is an early signal, even if the part is still good. Whether the part is good you read from the tolerance on the drawing, which is separate from these limits.',
        },
        {
          q: 'The Cpk says how much room a process has to the reject limit. A moulding process has 1.0, while 1.33 or more is the usual target. What does that mean?',
          options: ['The mould is set too cold for the process', 'The process has plenty of margin to the limit', 'Too little margin: small changes give scrap', 'The weight has not been measured in the PQ'],
          answer: 'Too little margin: small changes give scrap',
          why: 'The Cpk measures the distance to the nearest limit in three standard deviations. At 1.0 the limit is at that distance, with no reserve.',
        },
        {
          q: 'A factory has validated its injection moulding process. The press was installed well and calibrated, and three normal production runs gave good parts. Later the holding pressure drops a little, still within the allowed limit, and yet there is scrap. Which step was probably skipped?',
          options: [
            'IQ, the check of the installation',
            'OQ, the trial at high and low settings',
            'PQ, the trial in normal production',
            'PPAP, the approval in the car industry',
          ],
          answer: 'OQ, the trial at high and low settings',
          why: 'In the OQ you deliberately run at the highest and lowest allowed setting and see whether the parts stay good. If that had been done, it would have shown that the limit was too wide. The IQ and the PQ did take place. PPAP is not one of the three steps.',
        },
        {
          q: 'Trials have proven that a moulding process gives good parts. Which change usually means that proof has to be given again?',
          hint: 'What was the proof made on? Find the change that replaces a big part of that.',
          options: ['A new operator on the night shift', 'Moving the mould to another press', 'Weighing a shot on the hour', 'Cleaning the vents at the change of shift'],
          answer: 'Moving the mould to another press',
          why: 'Another press can change what the process does, so the evidence has to be renewed.',
        },
        {
          q: 'Validation means proving beforehand, with recorded evidence, that a process makes good parts. For which parts is that required in injection moulding?',
          options: ['Parts you cannot inspect afterwards', 'Parts made in large series', 'Parts made in moulds with many cavities', 'Parts made from hygroscopic plastic'],
          answer: 'Parts you cannot inspect afterwards',
          why: 'If a part cannot be fully inspected afterwards, the process has to be proven in advance. That is the case with medical devices.',
        },
        {
          q: 'The last step of a validation (PQ) is a few real production runs. Why do you do them with different material batches and shifts?',
          options: ['To show the process holds under normal variation', 'To set the limits of the process window', 'To check that the press is installed correctly on site', 'To find the cheapest material batch'],
          answer: 'To show the process holds under normal variation',
          why: 'The PQ shows performance in real production, where batches and shifts vary. The edges of the window were tested in the OQ and the installation in the IQ.',
        },
      ],
      practice: [
        {
          q: 'In validating a moulding process you build up the proof in steps. What does each step prove?',
          kind: 'match',
          pairs: [
            ['IQ', 'Press, mould and dryer are installed and calibrated properly'],
            ['OQ', 'The process stays good at the edges of the window'],
            ['PQ', 'The process stays good in real production with more batches'],
            ['Revalidation', 'Proving again after a big change'],
          ],
          why: 'First it must be certain that the equipment is installed properly (IQ), or a trial says nothing. Then you test the limits (OQ), and after that you prove it in real production (PQ). After a big change the old proof no longer holds.',
        },
        {
          q: 'A process has been proven to give good parts. After some changes that has to be done again. After which? Select all that apply.',
          kind: 'all',
          options: ['A new operator', 'A major mould repair', 'A new material supplier', 'Weighing a shot on the hour'],
          answers: ['A major mould repair', 'A new material supplier'],
          why: 'A repair or another supplier changes what the process does. A new operator or the weighing does not.',
        },
      ],
      situation: {
        scene: 'You are helping a medical moulder prepare for a customer audit. The production manager wants to move a validated mould to a free press next week to keep up with demand.\n\n“It’s the same mould and the same settings, what could go wrong?”',
        ask: 'What do you say?',
        model: 'The mould is the same, but the press is not: another screw and another control can change what reaches the cavity. Moving it triggers revalidation, at least an OQ on the new press.\n\nIf we have the cavity pressure curves from the old press, we can show the new one matches and keep it short. Can quality tell us this week what the minimum revalidation is, so the move does not become an audit finding?',
        rubric: [
          'Names the move as a revalidation trigger',
          'Proposes a proportionate revalidation, such as an OQ',
          'Uses cavity pressure data to shorten it',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds what IQ, OQ and PQ prove and why a validated mould cannot simply move press.',
      terms: [
        { term: 'Validation', def: 'Proving with documented evidence that a process consistently makes good parts.' },
        { term: 'IQ/OQ/PQ', def: 'Installation, operational and performance qualification: the three steps of process validation.' },
        { term: 'Part weight', def: 'The weight of a moulded part; a cheap, strong signal of how well it was filled and packed.' },
        { term: 'Revalidation', def: 'Repeating part or all of a validation after a change such as a move to another press.' },
      ],
    },
    {
      id: 'eng.moulding.tooling',
      gist: 'A mould is a big investment: plan preventive maintenance by the shot counter, usually every 50,000 to 100,000 shots, and shorten changes with SMED.',
      film: 'eng.moulding.tooling',
      figure: 'eng.moulding.mould',
      title: 'Moulds, changes and maintenance',
      pre: [
        {
          q: 'A customer orders a new mould for a mid-size technical part. What is a realistic lead time from order to the first trial parts?',
          options: ['About one week', 'About 10 to 16 weeks', 'About two years', 'About two days'],
          answer: 'About 10 to 16 weeks',
          why: 'Design, steel, machining, assembly and first trials usually take about three months or more.',
        },
      ],
      parts: [
        {
          id: 'cost',
          title: 'What a mould is and costs',
          teach: [
            'A mould is a precision tool of hardened steel with cavities, cooling channels, ejector pins and vents, often weighing hundreds of kilos. A simple mould typically costs from about €20,000; a multi-cavity or large car mould easily €100,000 to €300,000.\n\nLead time is typically 10 to 16 weeks, plus trial runs. T1 is the first trial: the first shots from the new mould. After corrections come T2, T3, until the customer approves the parts.',
          ],
          why: [
            'A mould is built from hardened steel with many precise parts. Design, machining and trials are a lot of work, and that explains the price and the lead time.',
          ],
          simpler: [
            'Think of a mould for casting tin soldiers. Every detail of the soldier, even the buttons, has to be carved into the mould, and carving it takes a skilled worker a long time. That is why a mould costs a lot and the first soldier arrives late.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'runners',
          title: 'Cold runner or hot runner',
          teach: [
            'The runner is the channel system that carries plastic from the machine’s nozzle, the tip of the barrel, to the cavities. A cold runner sets with the parts and is ejected as waste or regrind.\n\nA hot runner keeps the plastic molten inside the mould, in a heated manifold: a steel block with channels and heaters. No runner waste and often a shorter cycle, but a dearer mould and more to fail: each heater zone, a separately controlled heater, can burn out, and the manifold can leak.',
          ],
          why: [
            'In a cold runner the plastic freezes with the part and becomes waste. In a heated manifold the plastic stays liquid, but every heated part can fail.',
          ],
          simpler: [
            'Think of a fondue pan over a small burner. The cheese stays liquid while the pan is warm. A spoon of cheese left outside the pan sets and becomes waste. A hot runner and a cold runner work like this.',
          ],
          ask: ['r1'],
        },
        {
          id: 'upkeep',
          title: 'Preventive maintenance by shot counter',
          teach: [
            'Moulds need preventive maintenance, planned before they fail, typically every 50,000 to 100,000 shots depending on mould and plastic: cleaning vents, checking ejector pins, descaling cooling channels (removing limescale) and checking the parting line.\n\nThe shot counter, a counter on the mould that adds one per cycle, tells you when. Skipping maintenance shows up later as flash, short shots and longer cycles. Mould life is planned too: a production mould in hardened steel is often built for a million shots or more.',
          ],
          why: [
            'Wear grows with the number of shots, not with time. The shot counter therefore counts exactly what the mould has been through, and with it you plan the service before a fault arises.',
          ],
          simpler: [
            'Think of a water filter that is replaced after a fixed number of litres. You count litres, not days, and you do not wait until the water tastes bad. The shot counter tells when a mould needs service in the same way.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'changeover',
          title: 'Mould changes and SMED',
          teach: [
            'A mould change typically takes 1 to 2 hours: disconnect water and hot runner, crane the mould out, clamp the new one, heat up, and get the first parts approved.\n\nSMED, single-minute exchange of die (a die is a press tool, here the mould), brings that to 15 to 30 minutes: pre-heat the next mould, use standard clamp plates, so every mould is fixed the same way, and quick couplings for water and power, and do everything possible while the press still runs.',
          ],
          why: [
            'During the change the press stands still. Work that can already be done while the press runs takes time out of the stop, so you move as much as possible outside the change.',
          ],
          simpler: [
            'Think of a restaurant that lays the next table while guests are still eating. That way the room does not have to wait. SMED takes work out of the stop by doing it beforehand.',
          ],
          ask: ['r3'],
        },
        {
          id: 'ownership',
          title: 'Who owns and maintains the mould',
          teach: [
            'Usually the customer pays for the mould and owns it; the moulder keeps and maintains it. That causes an argument engineers know well: who pays for a worn parting line or a broken slide, a sliding steel block in the mould? Maintenance, or the customer as owner?\n\nGood shops agree it in the contract and keep a mould logbook: shots, repairs, spare parts. A sharp question: “Where is this mould in its life, and what is the next big repair?”',
          ],
          why: [
            'Whoever uses a mould loads it; whoever owns it paid for it. Without an agreement it is unclear who pays for a worn part, and that becomes a dispute.',
          ],
          simpler: [
            'Think of a rented drill. Who pays when the bit wears: the renter who uses it, or the owner? That is why you agree it beforehand, as in the contract for a mould.',
          ],
          ask: ['r5'],
        },
        {
          id: 'smed',
          title: 'SMED at forty changes a week',
          example: {
            kind: 'worked',
            text: 'A shop does 40 mould changes a week at 90 minutes each: 60 hours of press time. A SMED project brings them to 30 minutes: 40 × 1 hour = 40 hours saved per week. At a machine rate of €60 per hour, what an hour of press time costs including operator, energy and depreciation, that is €2,400 a week, or about €110,000 a year at 46 weeks.\n\nThe investment: quick couplings and clamp plates for €40,000 and a pre-heating station for €15,000. Payback: €55,000 / €2,400 ≈ 23 weeks, about half a year, and smaller batches become possible.',
          },
          film: true,
          ask: ['r0'],
        },
      ],
      said: 'What engineers say: “The mould is at 120,000 shots and hasn’t seen the toolroom. No wonder it’s flashing.”',
      recall: [
        {
          q: 'Presses stand idle two days a week, because there are too few orders. A project lead wants faster mould changes. As the saving he counts the freed hours times the machine rate. What do you make of that?',
          options: ['Too low: a freed hour is worth the selling price of the parts', 'Right: a press costs money per hour, so freed hours are money', 'Too rosy: freed hours earn money if there is work for them', 'Pointless: fast changes do not help when there is time left'],
          answer: 'Too rosy: freed hours earn money if there is work for them',
          why: 'A freed hour pays off when you make parts in it that you sell, or when it replaces overtime. An empty press earns nothing. Faster changes can still help, because smaller batches become affordable.',
        },
        {
          q: 'In a hot runner the plastic stays liquid all the way into the cavity of the mould. In a cold runner it sets in the channels along with the part. What is the main advantage of a hot runner?',
          options: ['The mould is simpler and therefore cheaper', 'The mould needs less heating', 'You have no waste from the channels', 'The mould no longer has to be cooled'],
          answer: 'You have no waste from the channels',
          why: 'Nothing sets in the channels, so there is nothing to throw away or grind after each shot. The cycle is often shorter too, because no thick channels have to cool. The mould itself is more expensive, because of the heating.',
        },
        {
          q: 'A factory wants to service a mould for plastic parts before it breaks. Sometimes it runs for three weeks non-stop, sometimes it lies on the shelf for a month. What best tells you when maintenance is due?',
          options: ['How old the mould is, in weeks', 'How many parts are being rejected', 'How often it was put in and out of the press', 'The counter that tracks how often it was used'],
          answer: 'The counter that tracks how often it was used',
          why: 'A mould wears each time it closes, fills and opens. One such time is called a shot, and the shot counter counts them. On the shelf it hardly wears, so weeks say little. If you wait until scrap rises, you are too late.',
        },
        {
          q: 'During a mould change the press stands still for two hours. For much of that time everyone waits until the new mould in the press is warm enough. What shortens the stop most?',
          options: ['Bringing the new mould up to temperature outside the press', 'Running the last order on the old mould at a higher speed', 'Using a stronger crane to lift the moulds in and out', 'Moving the change to the night shift of the factory'],
          answer: 'Bringing the new mould up to temperature outside the press',
          why: 'Heating up takes just as long, but meanwhile the press is still making parts for the previous order. That is the idea of SMED: take work out of the stop. A stronger crane saves a few minutes at most.',
        },
        {
          q: 'At the first trial with a new mould the parts are not good yet. What normally happens next?',
          options: ['The mould goes straight into production after the trial', 'The mould is rejected and replaced by a new one', 'The press is adjusted until the part is right', 'Corrections and a new trial, until the customer agrees'],
          answer: 'Corrections and a new trial, until the customer agrees',
          why: 'A first trial shows what is still wrong. Corrections and new trials (T2, T3) follow until the parts are good.',
        },
        {
          q: 'A customer owns an expensive mould, but it runs in the moulder’s factory. What will they argue about first if it is not in the contract?',
          options: ['About who pays for a broken part of the mould', 'About who pays for maintaining the press', 'About who trains the operators of the press', 'About who pays for the power the press uses'],
          answer: 'About who pays for a broken part of the mould',
          why: 'One company owns the mould, the other uses it daily, and it wears out. Without an agreement they point at each other as soon as something breaks, and meanwhile production stands still. The press, the operators and the power belong to the moulder’s factory: there is little doubt about those.',
        },
      ],
      practice: [
        {
          q: 'You are in a meeting about injection moulds and changing them. What does each term mean?',
          kind: 'match',
          pairs: [
            ['Cold runner', 'The plastic in the channels sets too and becomes waste'],
            ['Hot runner', 'The plastic in the channels stays hot and liquid'],
            ['Shot counter', 'Shows when the mould is due for maintenance'],
            ['SMED', 'Changing faster by doing work while the press runs'],
          ],
          why: 'With a cold runner you throw away the set channels at every shot; a hot runner prevents that. The shot counter counts how often the mould has been used, which is what wears it. SMED shortens the stop during a mould change.',
        },
        {
          q: 'A team wants to change a mould faster with SMED: do as much work as possible while the press is still running. Put the steps in the right order.',
          kind: 'order',
          items: ['Film the change and time each step', 'Mark on that film which work can also be done while the press runs', 'From then on do that work, such as pre-heating, before the stop', 'Shorten what is then still left in the stop'],
          why: 'Without the film everyone guesses where the time goes. The film shows which work can be done beforehand. Only when that is out does it pay to speed up the rest. Otherwise you speed up work that does not belong in the stop at all.',
        },
      ],
      situation: {
        scene: 'You’re at a moulder where a customer asks for smaller batches.\n\nThe production manager says: “Impossible, every mould change costs us two hours.”',
        ask: 'How do you respond?',
        model: 'Can we film one mould change and split the steps into what must happen with the press stopped and what could happen before or after? In most shops, pre-heating, bringing the next mould, tools and water hoses can move outside the stop.\n\nIf we bring two hours to 30 minutes, smaller batches become affordable, and we can calculate exactly how many press hours it frees.',
        rubric: [
          'Proposes analysing a real change instead of debating',
          'Separates steps with the press stopped from steps done while it runs (SMED)',
          'Links shorter changes to smaller batches and a quantified gain',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds why a new mould costs so much, takes three months, and still needs maintenance.',
      terms: [
        { term: 'T1', def: 'The first trial run of a new mould; corrections follow in T2, T3.' },
        { term: 'Cold runner', def: 'Runner that sets with the parts and is ejected as waste or regrind.' },
        { term: 'Hot runner', def: 'Heated manifold that keeps the plastic molten up to the cavities.' },
        { term: 'Preventive maintenance', def: 'Maintenance planned before failure, for a mould usually by shot count.' },
        { term: 'Shot counter', def: 'Counter on the mould showing how many cycles it has made.' },
        { term: 'SMED', def: 'Single-minute exchange of die: a method to shorten changeovers by moving work outside the stop.' },
      ],
    },
    {
      id: 'eng.moulding.mouldparts',
      gist: 'The plastic enters the cavity via sprue, runners and gate; every wall in the opening direction needs draft and an undercut usually costs a slide.',
      film: 'eng.moulding.mouldparts',
      figure: 'eng.moulding.mould',
      title: 'Inside a mould',
      pre: [
        {
          q: 'A press injects molten plastic into a mould that makes four parts at once. Which part does the plastic go through first?',
          options: ['Through the narrow entrances of the four shapes', 'Through the cone-shaped channel the press pushes against', 'Through the slits where the air escapes', 'Through the holes of the pins that push the part out'],
          answer: 'Through the cone-shaped channel the press pushes against',
          why: 'That first channel is called the sprue. Then the way splits into channels to the four shapes, and only at the end is the narrow entrance of each shape. The sprue is tapered, so that the set plastic comes out easily.',
        },
      ],
      parts: [
        {
          id: 'halves',
          title: 'Two halves and the plastic’s route',
          teach: [
            'A mould has two halves. The fixed half sits against the machine’s nozzle and usually forms the visible outside of the part. The moving half opens with the clamp and holds the ejectors.\n\nThe plastic’s path: the sprue, a cone-shaped channel, takes it from the nozzle into the mould; runners spread it over the cavities; the gate, the narrow entry into each cavity, lets it in. The gate is narrow on purpose: it freezes first, which ends holding, and leaves only a small mark.',
          ],
          why: [
            'The plastic enters the mould through one inlet and is divided over the cavities. The narrow gate freezes first, and that seals off the cavity.',
          ],
          simpler: [
            'Think of a piggy bank: a hollow shape with one narrow slot as the only way in. Plastic gets into a mould in the same way, through one narrow opening that is the first to freeze shut.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'gates',
          title: 'Gates and cooling',
          teach: [
            'Gates come in types. An edge gate sits on the parting line, where the halves meet: simple, but the runner has to be cut off. A tunnel gate is drilled at an angle below the parting line, so the runner shears off by itself when the part is ejected.\n\nCooling channels run through the plates. Where a drill cannot reach, as in a tall core, water is led up and down inside the core. Vents, very shallow slots, let the air out.',
          ],
          why: [
            'A gate below the parting line is sheared off by the ejection movement. A cooling channel has to sit close to the cavity to carry off heat, even where a drill cannot reach.',
          ],
          simpler: [
            'Think of the parts of a plastic model kit, hanging on their frame by thin little bridges. You snap a part off and a tiny mark is left behind. A tunnel gate lets the runner snap off by itself when the part is ejected, and it leaves only a small mark too.',
          ],
          ask: ['r1'],
        },
        {
          id: 'eject',
          title: 'Ejection and draft angle',
          teach: [
            'When the mould opens, the part stays on the core of the moving half. An ejector pin, a steel pin that pushes the part off, leaves a small round mark, usually on the inside. Large thin parts are pushed off by a whole plate so they do not deform.\n\nEvery wall that runs in the opening direction needs a draft angle: a slight taper, often about 1° per side, so the part releases without scraping. A textured surface needs more.',
          ],
          why: [
            'The part shrinks onto the core and stays stuck there. A draft angle lets the part release instead of scraping, and pins push it off.',
          ],
          simpler: [
            'Think of a bucket for building sandcastles. It is wider at the top than at the bottom, so when you turn it over, the sand slides out without scraping. A draft angle gives the part that same slight taper, so it releases cleanly.',
          ],
          ask: ['r2'],
        },
        {
          id: 'undercut',
          title: 'Undercuts and slides',
          teach: [
            'An undercut is any shape that blocks straight release: a side hole, a snap hook, a thread. A slide is a steel block that moves sideways, driven by an angled pin as the mould opens, and clears the undercut before ejection.\n\nSlides make a part possible, but each one adds cost, moving parts that wear and maintenance. Asking “can the designer avoid this undercut?” is often worth thousands.',
          ],
          why: [
            'A shape that points sideways blocks straight release. A slide moves sideways first and frees the shape, but every slide is extra steel that wears.',
          ],
          simpler: [
            'Think of lifting a mug with a handle out of a tight cardboard sleeve. The handle sticks out sideways and catches, so you have to open the sleeve to the side first. A slide opens the mould to the side in the same way before the part comes out.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'housing',
          title: 'A housing with slides',
          example: {
            kind: 'worked',
            text: 'A two-cavity mould for a housing. Path: nozzle, sprue, a cold runner, then a tunnel gate into each cavity. Each housing has a side clip, so each cavity has a slide.\n\nEach part weighs 18 g and the runner 6 g, so one shot is 2 × 18 + 6 = 42 g. The runner is 6 / 42 = 14 % of all plastic through the press. If the customer allows up to 15 % regrind, ground-up runners and rejects fed back in, it can just go back into the hopper; at a 10 % limit, part of it is waste.\n\nThe toolmaker’s question: could a hot runner, which keeps the plastic molten up to the gate, remove those 6 g per shot?',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “The slide on cavity two is galling again. It needs a new wear plate before it seizes.” (Galling: steel scuffing and tearing on steel.)',
      recall: [
        {
          q: 'The plastic flows into the cavity of a mould through an entrance that is made narrow on purpose. After that the press packs in plastic for a moment. Why is that entrance so narrow?',
          options: ['It sets first and so seals off the part', 'It lets in more plastic per second', 'It gives the middle of the part extra cooling', 'It makes the mould a good deal cheaper'],
          answer: 'It sets first and so seals off the part',
          why: 'A thin bit of plastic cools faster than the part behind it. Once the entrance is shut, nothing can flow back and the press can stop packing. A wide entrance stays open for long and leaves a large mark on the part.',
        },
        {
          q: 'Plastic enters a mould through a small channel. After moulding, the set channel is often still attached to the part. With a tunnel gate it runs at an angle through the steel. What does that gain you?',
          hint: 'Think where this gate sits: below the parting line, angled into the steel. Which job after moulding could that save?',
          options: ['The mould needs no cooling around the small channel', 'The mould is cheaper than one with a straight channel', 'You cannot see on the part where the channel was', 'The channel snaps off by itself when the part is ejected'],
          answer: 'The channel snaps off by itself when the part is ejected',
          why: 'The part is pushed straight out, and the angled channel is cut off against the steel as it goes. So nobody has to trim it by hand. It does leave a small mark.',
        },
        {
          q: 'The walls of a plastic part often slope very slightly. That slope is called a draft angle. What is it for?',
          hint: 'Think of turning out a sandcastle. Why is a bucket wider at the top than at the bottom?',
          options: ['To make the part cool down faster', 'To let the part release without scraping', 'To make the part stronger after ejection', 'To let air escape from the cavity'],
          answer: 'To let the part release without scraping',
          why: 'With straight walls the part rubs along the steel over the full depth as it comes out. That gives scratches, or it gets stuck. If the walls slope, it comes free everywhere after a short distance, like sand from a bucket.',
        },
        {
          q: 'Some moulds have a slide: a block that moves sideways. Which feature of the part makes it necessary?',
          hint: 'The mould opens in one direction. What kind of shape would be in the way then?',
          options: ['A thick wall somewhere in the part', 'A long flow path for the plastic in the cavity', 'An undercut, such as a side hole or snap hook', 'A large flat surface on the part'],
          answer: 'An undercut, such as a side hole or snap hook',
          why: 'An undercut blocks straight release, so a block must move sideways first.',
        },
        {
          q: 'A mould for two housings per shot gets a slide, a block that moves sideways, in each cavity. What do those two slides bring, besides a higher tooling cost?',
          options: ['More moving parts that wear and need maintenance', 'More cooling channels between the two cavities', 'A lower clamp force', 'Less flash at the parting line'],
          answer: 'More moving parts that wear and need maintenance',
          why: 'Every slide is extra steel that moves and wears. Slides make a shape possible, but they add cost and maintenance.',
        },
      ],
      practice: [
        {
          q: 'In a mould, molten plastic gets its shape. Which part of the mould does what?',
          kind: 'match',
          pairs: [
            ['Sprue', 'Brings the plastic into the mould'],
            ['Runners', 'Divide the plastic over the cavities'],
            ['Gate', 'Narrow inlet that freezes first'],
            ['Vent', 'Lets the air out of the cavity'],
          ],
          why: 'The plastic comes in through the sprue, spreads over the runners and enters the cavity through a narrow inlet. Because that inlet is so narrow, it freezes first and closes the cavity off. The air that was in there has to get out too: that is what the vent does.',
        },
        {
          q: 'A mould opens in one direction. Which shapes of a part are then in the way when it comes out? Select all that apply.',
          kind: 'all',
          options: ['A side hole', 'A snap hook', 'A draft angle', 'A thread', 'A runner'],
          answers: ['A side hole', 'A snap hook', 'A thread'],
          why: 'A side hole, a snap hook and a thread stick out sideways from the part, so they need a slide. A draft angle helps instead.',
        },
      ],
      situation: {
        scene: 'In the toolroom a toolmaker shows you a mould on the bench with a worn slide. The production manager, next to you, asks why this mould needs so much more maintenance than the others.',
        ask: 'What do you ask the toolmaker?',
        model: 'How many slides does this mould have compared with the others, and how often does each one need work? Moving parts wear, so a mould with four slides will always need more care than a simple open-close mould.\n\nAre the wear plates and pins on stock, and is the repair interval in the mould logbook? And for the next version of this part: could the designer drop one of these undercuts?',
        rubric: [
          'Links maintenance to the number of moving parts',
          'Asks about spares and recorded repair intervals',
          'Raises avoiding undercuts in the part design',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds the main parts inside a mould and why slides make it dearer.',
      terms: [
        { term: 'Sprue', def: 'The cone-shaped channel that takes the plastic from the machine nozzle into the mould.' },
        { term: 'Tunnel gate', def: 'A gate drilled at an angle below the parting line that shears off by itself at ejection.' },
        { term: 'Ejector pin', def: 'A steel pin that pushes the part off the core when the mould opens.' },
        { term: 'Draft angle', def: 'A slight taper on walls in the opening direction so the part releases.' },
        { term: 'Undercut', def: 'A shape, such as a side hole or snap hook, that blocks straight release from the mould.' },
        { term: 'Slide', def: 'A steel block in the mould that moves sideways to clear an undercut before ejection.' },
      ],
    },
    {
      id: 'eng.moulding.mouldcare',
      gist: 'Turn the shot counter into a maintenance calendar; read the mould log for repeat faults, which may be design problems; shorten changes with SMED.',
      figure: 'eng.moulding.mould',
      title: 'Planning mould maintenance and changes',
      pre: [
        {
          q: 'A mould needs preventive maintenance every 80,000 shots and makes 2,000 shots a day. How often is that?',
          options: ['Every 4 days', 'Every 8 days', 'Every 400 days', 'Every 40 days'],
          answer: 'Every 40 days',
          why: '80,000 divided by 2,000 a day is 40 days. You count in shots and not in weeks, because a mould wears from use: on the shelf the counter does not run. So if it runs in three shifts, its turn comes sooner.',
        },
      ],
      parts: [
        {
          id: 'calendar',
          title: 'A calendar from the shot counter',
          teach: [
            'The shot counter says when a mould is due; the process engineer turns that into a calendar. Shots per day follow from running hours and cycle time, and maintenance is planned for when the mould comes off anyway, at the end of an order.\n\nThere are two levels: short checks in the press every shift or day, such as wiping the parting line, cleaning vents and looking for water leaks, and the full preventive maintenance in the toolroom at the shot interval.',
          ],
          why: [
            'Maintenance on the press costs downtime. If you plan it when the mould is coming off the press anyway, you add no extra downtime.',
          ],
          simpler: [
            'Think of a razor blade that you replace after a fixed number of shaves. You change it at a quiet moment, not in the middle of the morning rush. Mould maintenance is planned at the end of an order in the same way.',
          ],
          pictures: [
            { id: 'eng.moulding.mouldcare.levels', alt: 'A table of the two levels of mould maintenance: short checks in the press and full maintenance in the toolroom.' },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'wear',
          title: 'Wear parts and the logbook',
          teach: [
            'Wear parts are the parts that wear out predictably: ejector pins, slide wear plates, the rubber seals in the cooling circuit, hot-runner heaters and their temperature sensors. Critical ones are kept on stock per mould.\n\nThe mould logbook records every repair, every part replaced and the shot count at that moment. Its value is in the patterns: if the same slide needs work every 30,000 shots, that is a design or material problem, not a maintenance problem.',
          ],
          why: [
            'Wear parts wear out predictably and often fail at the same spot. A recurring pattern shows that the cause is in the design, and more maintenance does not solve that.',
          ],
          simpler: [
            'Think of shoes whose soles wear through at the same spot every time. That is not about polishing but about the shape of the sole. A recurring repair points to the design in the same way.',
          ],
          ask: ['r1'],
        },
        {
          id: 'lastshot',
          title: 'Sending the last shot along',
          teach: [
            'When a mould comes off the press, the last parts and the runner go with it to the toolroom: the last-shot sample. The toolmaker inspects them for flash, marks and wear before the next order, so repairs happen on the bench, not on the press during start-up.\n\nBefore storage, the cooling channels are blown dry and the steel is protected against rust.',
          ],
          why: [
            'The last parts show what the mould has at the end of the run. So you see wear on the bench, while there is still time to repair.',
          ],
          simpler: [
            'Think of a receipt you keep to see later what went wrong. The evidence is there while you can still look back. The last shot shows wear before the next run in the same way.',
          ],
          ask: ['r2'],
        },
        {
          id: 'smed',
          title: 'Internal and external setup',
          teach: [
            'Mould changes are shortened with SMED, the method of moving work outside the stop. Internal setup is work that can only happen while the press is stopped, such as unclamping. External setup can be done while the previous order still runs: pre-heating the next mould, laying out hoses, drying the material.\n\nThe engineer films a change, times each step, moves internal to external, then shortens the rest. The measure: last good part to first good part.',
          ],
          why: [
            'Work that does not need the press need not make the press stand still. What can be external, you move to the time that the previous order is still running.',
          ],
          simpler: [
            'Think of a marathon where drinks are set out along the route while the runners are still on their way. So nobody has to wait. External setup works like this while the press still runs.',
          ],
          pictures: [
            { id: 'eng.moulding.mouldcare.setup', alt: 'A table of internal setup, only with the press stopped, and external setup, while the previous order runs.' },
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'caps',
          title: 'Maintenance of a cap mould',
          example: {
            kind: 'faded',
            text: 'An eight-cavity mould for caps runs a 12 s cycle, 24 hours a day, 5 days a week: 120 hours. Preventive maintenance is due every 100,000 shots and takes the mould out for 8 hours.\n\nThat is 36,000 shots a week, so a service falls due about every three weeks. Over 46 production weeks the mould makes about 1.66 million shots: 16 to 17 services and roughly 130 hours of press time.',
            ask: 'What does that say about the press hours, and which approach wins most of it back?',
            reveal: 'About 130 hours a year is press time that disappears if each service stops the press. Planning them at order changes, or keeping a spare set of wear parts ready, wins most of that back.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “The last shot’s on the bench: flash on cavity six. It goes in for maintenance before the next order.”',
      recall: [
        {
          q: 'A mould for plastic parts is due for maintenance in a few days. The press is now making an order with it that is finished tomorrow. When do you plan the maintenance?',
          options: ['Tomorrow, when the mould comes off anyway', 'Right now, in the middle of the order', 'As soon as something on the mould breaks', 'At the next change of shift'],
          answer: 'Tomorrow, when the mould comes off anyway',
          why: 'For maintenance the mould must come out of the press. Tomorrow that happens anyway, so it costs no extra downtime. If you wait for a defect, the press stops at a moment you do not choose.',
        },
        {
          q: 'The logbook of a mould shows that the same slide (a block that moves sideways) is repaired about every 30,000 shots. What does that suggest?',
          options: ['Maintenance is done too often', 'The operators are careless with the maintenance', 'The shot counter is broken', 'A design or material problem with that slide'],
          answer: 'A design or material problem with that slide',
          why: 'A repeating repair at a fixed interval points at the design, not at the maintenance.',
        },
        {
          q: 'After an order the mould goes to the toolroom, together with parts from the last shot. Why do those parts go along?',
          options: ['For the customer’s archive of the order file', 'To count the shots for the invoice', 'To see what must be repaired before the next order', 'To check the colour of the material'],
          answer: 'To see what must be repaired before the next order',
          why: 'The last parts show flash, marks and wear while there is still time to repair on the bench.',
        },
        {
          q: 'You want to change a mould faster. Work that can already be done while the previous order is still running is called external setup. Which task belongs to it?',
          options: ['Releasing the old mould from the press', 'Laying out the hoses for the next mould', 'Connecting the cooling water to the new mould in the press', 'Testing the settings with the new mould'],
          answer: 'Laying out the hoses for the next mould',
          why: 'You do not need the press to lay things out, so it simply keeps making parts. Releasing, connecting in the press and testing can only be done when the previous order is finished. The more you do beforehand, the shorter the press stands still.',
        },
        {
          q: 'A mould for caps now gets maintenance every 100,000 shots. A planner wants to make that 200,000, to use the press more. What do you ask first?',
          options: ['What the logbook shows about wear', 'What the press hour costs this year', 'How long the next order for the mould runs', 'How many cavities the mould has'],
          answer: 'What the logbook shows about wear',
          why: 'The interval has to follow the wear. The logbook and the last-shot samples show whether the mould still runs clean at the current interval.',
        },
      ],
      practice: [
        {
          q: 'A mould wears with each part it makes and has to go to the workshop now and then. Put the steps in the right order.',
          kind: 'order',
          items: ['See on the counter that the mould is nearly due for maintenance', 'Plan the maintenance for the end of the current order', 'Then take the mould with its last parts to the workshop', 'See from those parts what has worn, and replace that'],
          why: 'The counter says when the mould is due for maintenance, and then you can plan it at the end of an order. The last shot goes along, because it shows what has worn. Only then do you know which parts to replace.',
        },
        {
          q: 'Changing a mould keeps a press standing still for two hours. You want to do as much as possible while it is still working on the previous order. Which tasks can be done then? Select all that apply.',
          kind: 'all',
          options: ['Pre-heating the next mould, beside the press', 'Loosening the clamps of the old mould a little', 'Laying out hoses and tools', 'Drying the plastic for the next order', 'Shutting off the cooling water of the old mould'],
          answers: ['Pre-heating the next mould, beside the press', 'Laying out hoses and tools', 'Drying the plastic for the next order'],
          why: 'What happens beside the press can be done beforehand: that is called external setup. The old mould is still in use. If you loosen its clamps while the press moves, it can come free, and that can kill someone. If you shut off its cooling water, the last parts turn out bad.',
        },
      ],
      situation: {
        scene: 'In a production meeting, the manager complains that moulds keep breaking down mid-run. His proposal: hire two more toolmakers.',
        ask: 'What do you ask before agreeing?',
        model: 'Before we hire: are the breakdowns on moulds that were due for maintenance by their shot counter, or on moulds that were just serviced? And do we keep last-shot samples, so the toolroom repairs before the next run instead of during it?\n\nIf the mould logbooks show the same repairs coming back, we need design fixes and spare wear parts, not more people.',
        rubric: [
          'Checks breakdowns against the shot-based maintenance plan',
          'Asks about last-shot samples and planning repairs off the press',
          'Uses logbook patterns to decide between people and fixes',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds how to plan mould maintenance so it does not stop the press mid-run.',
      terms: [
        { term: 'Wear parts', def: 'Mould parts that wear out predictably, such as ejector pins, seals and slide wear plates.' },
        { term: 'Mould logbook', def: 'The record of every repair, replaced part and shot count of a mould.' },
        { term: 'Last-shot sample', def: 'The last parts and runner of a run, kept with the mould for the toolroom to inspect.' },
        { term: 'Internal setup', def: 'Changeover work that can only happen while the press is stopped.' },
        { term: 'External setup', def: 'Changeover work done while the previous order still runs.' },
      ],
    },
    {
      id: 'eng.moulding.newmould',
      gist: 'A new mould usually takes 10 to 16 weeks to the first trial; costly mistakes arise early, so review the design (DFM) first.',
      figure: 'eng.moulding.mould',
      title: 'A new mould: from design to release',
      pre: [
        {
          q: 'Moulds are divided into SPI classes by how long they last. Which class is meant for a production mould that must run more than a million cycles?',
          options: ['Class 101', 'Class 103', 'Class 104', 'Class 105'],
          answer: 'Class 101',
          why: 'Class 101 is the highest class, built for a million cycles or more.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'Fixed steps and expensive mistakes',
          teach: [
            'A new mould runs through fixed steps: a design review of the part, quotes and mould design, steel ordering and machining, the first trials, corrections, and release by the customer. To the first trial is typically 10 to 16 weeks, plus the correction loops.\n\nThe expensive mistakes are made in the first two weeks: every part change after the steel is cut costs time and money.',
          ],
          why: [
            'Steel is hard to change back. What changes on paper in the first weeks costs little, but after machining you pay for it in time and steel.',
          ],
          simpler: [
            'Think of building a boat. A mistake in the drawing is cheapest to find on paper. When it is in the wood, you have to start again. A mould goes the same way.',
          ],
          pictures: [
            { id: 'eng.moulding.newmould.steps', alt: 'The six steps of a new mould, from design review of the part to release by the customer.' },
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'dfm',
          title: 'DFM and the fill simulation',
          model: { id: 'eng.moulding.newmould.dfm', after: 0 },
          teach: [
            'DFM, design for manufacturing, is the review of the part design with the toolmaker and moulder before steel is cut. They check even walls, ribs of about 40 to 60 % of the wall they stand on to avoid sink, enough draft angle so the part releases, undercuts that may not be needed, and a gate position the customer accepts.\n\nA fill simulation, a computer model of the filling, predicts flow, weld line positions, pressure and warpage before the steel exists.',
          ],
          why: [
            'A design error is easy to see on paper with a toolmaker present. A computer model shows the flow before there is steel.',
          ],
          simpler: [
            'Think of a furniture maker who looks at your design before the wood is sawn. The maker sees where it cannot be made, and says so while it is still on paper. A DFM review works like this.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'spi',
          title: 'The SPI class',
          teach: [
            'The SPI class sets the expected mould life, and with it the steel and build quality. Class 101: a million cycles or more, hardened steel throughout. Class 102: up to a million. Class 103: under 500,000. Class 104: under 100,000. Class 105: a prototype mould of about 500 cycles.\n\nA higher class costs more, but a mould that wears out halfway through the product life has to be built twice.',
          ],
          why: [
            'The class decides the steel and the build quality and with it how many cycles the mould can take. A mould that wears out too early has to be built again.',
          ],
          simpler: [
            'Think of hiking boots and trainers. The boots cost more but last for years. The trainers cost less and have to be replaced sooner. An SPI class goes with a life in the same way.',
          ],
          pictures: [
            { id: 'eng.moulding.newmould.spi', alt: 'A table of the SPI classes 101 to 105 and the expected life in cycles of each.' },
          ],
          ask: ['r0'],
        },
        {
          id: 'ppap',
          title: 'T0, T1 and PPAP',
          teach: [
            'T0 is the first shot at the toolmaker, to check that the mould works; T1 is the first trial with parts to be measured. In automotive, the release is PPAP, the production part approval process (AIAG, 4th edition): parts and documents from a significant production run, at least 300 consecutive parts unless the customer agrees otherwise, made with production tooling at production rate.\n\nThe default submission level asks for parts plus the full documentation: measurements, material certificates, capability and the control plan.',
          ],
          why: [
            'A run at production rate with production tooling shows what a trial run does not. A series of consecutive parts shows whether the process is stable.',
          ],
          simpler: [
            'Think of a trial dinner for a wedding: the whole menu, at full speed, with the real staff. Only then do you know whether it works. A PPAP run shows whether the process is stable in the same way.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'manager',
          title: 'What a manager weighs',
          teach: [
            'A manager weighs price, life, lead time and risk. A cheaper mould from far away may need more correction loops, and repairs are far away too.\n\nCredible questions: which SPI class are we quoting, and does its life cover the product’s volume? Who pays for corrections after T1? Is the PPAP run planned at full rate, with the real operators?',
          ],
          why: [
            'A quote covers the steel. Corrections after T1, repairs far away and a short life add cost later, so the cheapest quote can turn out the dearest mould over its life.',
          ],
          simpler: [
            'Think of a cheap flight with expensive extras. You weigh price, time and risk together, not just the ticket. A manager looks at a mould like this.',
          ],
          ask: ['r5'],
        },
        {
          id: 'quotes',
          title: 'Two quotes for a mould',
          example: {
            kind: 'faded',
            text: 'A customer needs 1.5 million parts over the life of the product, from a two-cavity mould: 750,000 shots. Assume quote A, a class 103 mould, costs €45,000 and lasts under 500,000 cycles, so a second mould is needed: €90,000 in all, about 6 cents per part. Quote B, class 101, costs €75,000 and covers the whole life: about 5 cents per part.',
            ask: 'Which quote do you choose, and what else does the other choice avoid?',
            reveal: 'B: €0.050 against €0.060 per part, so €15,000 less over the life. B also avoids a second T1 and PPAP and the risk of a worn-out mould halfway.',
          },
          ask: ['r6'],
        },
      ],
      said: 'What engineers say: “Freeze the design after DFM. Every change once the steel is cut costs us a week and a few thousand euros.”',
      recall: [
        {
          q: 'A mould costs an amount and makes a number of parts over its life. How do you work out the mould cost per part?',
          options: ['Divide the price by the number of cavities', 'Multiply the price by the number of parts', 'Divide the price by the cycle time of the press', 'Divide the price by the number of parts'],
          answer: 'Divide the price by the number of parts',
          why: 'A mould of €50,000 that makes 500,000 parts costs 10 cents per part. If it makes only 50,000, it is one euro. That is why an expensive mould is often no problem for large numbers.',
        },
        {
          q: 'To approve a new mould, a car industry customer asks for a PPAP, with a trial production run. How big must that run be, unless the customer agrees otherwise?',
          options: ['At least 30 parts straight from the toolroom bench', 'At least 300 consecutive parts at production rate', 'One perfect part per cavity', 'A full week of production at the press'],
          answer: 'At least 300 consecutive parts at production rate',
          why: 'The AIAG PPAP manual sets 300 consecutive parts as the default.',
        },
        {
          q: 'A customer wants a new plastic product moulded. Price and numbers are agreed. Before any steel is cut, the mould maker, moulder and customer go through the drawing of the product together. What do they mainly want to know?',
          hint: 'Read the letters: design for manufacturing. Why do it before the steel and not after?',
          options: ['How many parts the mould has to make in its life', 'What about the product will be difficult to mould', 'Who will pay for corrections after the first trial', 'Which documents the customer wants at approval'],
          answer: 'What about the product will be difficult to mould',
          why: 'A wall that is too thick or an edge without a taper takes minutes to change on the drawing. If the mistake is in the steel, it costs weeks. The other points have to be agreed too, but you do not need the product drawing for that. This is called a DFM review: design for manufacturing.',
        },
        {
          q: 'A mould maker lets plastic flow into a designed mould on the computer, before any steel is cut. What does he find out this way?',
          hint: 'Think what can go wrong while plastic fills the cavity and then cools.',
          options: ['How long the mould lasts before the steel wears', 'Where the part gets seams and where it may warp', 'How heavily you may load the part later on', 'How much the weight will vary from part to part'],
          answer: 'Where the part gets seams and where it may warp',
          why: 'The fill simulation works out how the plastic flows and cools. So you see beforehand where two flows form a seam and where the part warps. How much load it can take needs a strength calculation, and how much the weight varies you only measure on the press.',
        },
        {
          q: 'A factory is having a new steel mould made for a plastic part. The project lead wants to know in which stage the mistakes that later turn out expensive are mostly made. Which stage is that usually?',
          options: ['The first day that production runs', 'The trial run at the customer, at full speed', 'The start, before any steel is cut', 'The first maintenance, after a year of running'],
          answer: 'The start, before any steel is cut',
          why: 'On paper you change a design in an hour. Once the mistake is in the steel, the same change costs weeks and a lot of money. So the mistakes that get expensive later are made in those first weeks.',
        },
        {
          q: 'A mould from a maker far away is much cheaper than one from a maker nearby. Both quotes promise the same lifetime, and shipping is included. Which question best shows what it will really cost?',
          options: ['What does the steel he uses cost?', 'What does a second mould from him cost?', 'What does an extra set of spares cost?', 'What does a correction after the trial cost?'],
          answer: 'What does a correction after the trial cost?',
          why: 'After the first trial there are almost always corrections. With a maker far away each round means extra time and cost, so the price advantage can disappear there. Also ask who pays. Spares cost something with both makers, and the steel price is already in the quote.',
        },
        {
          q: 'A mould only has to make 200,000 parts in its whole life. Quote A: class 103 (for under 500,000 cycles), €45,000. Quote B: class 101 (a million cycles or more), €75,000. Which do you pick?',
          options: ['Quote A: its class lasts long enough and costs less', 'Quote B: the highest class is the safe choice here', 'Neither: the mould has to be rebuilt halfway', 'Either: they cost the same per part'],
          answer: 'Quote A: its class lasts long enough and costs less',
          why: 'A class 103 mould is built for under 500,000 cycles, plenty for this volume. The steel of class 101 would be paid for but never used.',
        },
      ],
      practice: [
        {
          q: 'A customer wants a new plastic product made. Put the steps towards an approved mould in the right order.',
          kind: 'order',
          items: ['Check the part design for mouldability', 'Ask for quotes and design the mould', 'Machine the steel for the designed mould', 'Run trials and correct the mould', 'The customer approves the parts'],
          why: 'You solve a mistake in the part design on paper, so checking comes before the mould. Cutting steel needs a mould design. Trials need a mould. And the customer approves parts, so those have to exist first.',
        },
        {
          q: 'A cheap mould wears fast, an expensive one lasts long. So moulds have a class that says how often you can fill and empty them. Which class suits which use?',
          kind: 'match',
          pairs: [
            ['Class 101', 'A million times or more'],
            ['Class 103', 'A few hundred thousand times, under 500,000'],
            ['Class 104', 'A smaller series, under 100,000 times'],
            ['Class 105', 'A trial of about 500 times'],
          ],
          why: 'A mould for a million parts is made of hardened steel and costs a lot. If you need just 500 to try something out, a simple mould is enough. So first ask how many parts it has to make in its whole life.',
        },
      ],
      situation: {
        scene: 'At a kick-off for a new product, purchasing presents the cheapest mould quote: a Class 103 mould from overseas. The product is planned for 5 years at 400,000 parts a year, from a two-cavity mould.',
        ask: 'What do you ask?',
        model: 'Five years at 400,000 is two million parts, a million shots from two cavities. A Class 103 mould is built for under 500,000 cycles, so we would need about two moulds.\n\nCan we compare quotes on cost per part over the full life, including a second mould, extra correction loops and repairs at distance? And who pays for corrections after T1?',
        rubric: [
          'Converts volume over the life into shots and compares with the SPI class',
          'Compares on cost per part over the life, not on price',
          'Asks who pays for corrections after T1',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds why the cheapest mould quote is not always the cheapest mould.',
      terms: [
        { term: 'DFM', def: 'Design for manufacturing: reviewing the part design with toolmaker and moulder before steel is cut.' },
        { term: 'Fill simulation', def: 'A computer model of the filling that predicts flow, weld lines, pressure and warpage.' },
        { term: 'SPI class', def: 'A classification of moulds by expected life, from Class 101 (a million cycles or more) to 105 (prototype).' },
        { term: 'T0', def: 'The first shot of a new mould at the toolmaker, to check that it works.' },
        { term: 'PPAP', def: 'Production part approval process: the automotive release of a part with documents and parts from a production run.' },
      ],
    },
  ],
};
