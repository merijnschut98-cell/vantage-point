// eng.flow (EN): Capacity and flow, in 4 topics × 4 levels: takt and line balance, bottleneck and capacity, OEE and losses, changeover and batch size.
export default {
  lessons: [
    {
      id: 'eng.flow.takt',
      gist: 'Takt is the pace the customer asks for, cycle time what the line really does; if cycle time is above takt, you miss demand.',
      title: 'Takt, cycle and lead time',
      pre: [
        {
          q: 'A steel bracket gets 4 minutes of actual processing (cutting, bending, welding). How long does it typically spend in the factory, from raw steel to shipping?',
          options: ['About 4 minutes', 'About an hour', 'Several days', 'About one shift'],
          answer: 'Several days',
          why: 'Most of that time is waiting: in queues and in small stocks between the steps. Processing is often under 1% of the total.',
        },
      ],
      parts: [
        {
          id: 'takt',
          title: 'Takt: the customer’s pace',
          teach: [
            'Takt time is the pace the customer asks for: available time divided by customer demand. The word comes from the German Takt, the beat in music.\n\nAvailable time is the shift minus planned breaks and meetings, but not minus breakdowns: those are losses the line has to absorb. With a shift of 7.5 net hours (27,000 seconds) and a demand of 450 units, takt is 60 seconds: one good unit every minute.',
          ],
          why: [
            'Customers buy at their own pace, and the factory cannot force that pace. Dividing the available time by demand turns that pace into seconds per product.',
          ],
          simpler: [
            'Think of the supermarket checkout on a Saturday. The queue sets how fast scanning has to go, not the scanner itself. If the cashier cannot match that pace, the queue grows. The shoppers set the beat, the till follows.',
          ],
          ask: ['r0'],
        },
        {
          id: 'demand',
          title: 'Takt follows demand',
          teach: [
            'Takt is set by demand, not by the machine. When the customer orders 20% less, takt gets longer. When sales lands a big order, takt gets shorter and every station must keep up.\n\nAvailable time and demand belong together: if either changes, takt changes.',
          ],
          why: [
            'The available time of a shift is fixed, the number of customers is not. More customers in the same time leave fewer seconds per product, fewer customers leave more.',
          ],
          simpler: [
            'Think of the delivery riders of the local pizzeria. On a quiet Tuesday the orders trickle in and there is time to spare. On Friday evening they pour in and every pizza has to leave faster. The orders set the pace, not the oven.',
          ],
          ask: ['r1'],
        },
        {
          id: 'cycle',
          title: 'Cycle time against takt',
          teach: [
            'Cycle time is what the line really does: the time between two good parts coming off a station, or off the end of the line. You measure it with a stopwatch, or read it from the machine’s part counter.\n\nIf cycle time is above takt, you fall further behind with every part and need overtime, an extra shift or another machine.',
            'Engineers usually plan cycle time at 85 to 90% of takt, so there is room for stops and scrap (parts that have to be thrown away). At a 60-second takt that means designing the line for 51 to 54 seconds, not for 60.',
          ],
          why: [
            'Takt is what the customer wants, cycle time what the line can do. If the line is slower than the wish, a little more backlog builds with every part, and it adds up.',
            'On paper a line never stops. Planning exactly at takt leaves no room to absorb a breakdown or a rejected part.',
          ],
          simpler: [
            'Think of bailing out a leaking rowing boat. If you scoop out the water more slowly than it comes in, the water in the boat rises with every minute. It never drains by itself: only a faster scoop or a second pair of hands catches up.',
            'Think of the trip to the station. Leaving exactly on time means missing the train at the slightest hiccup: a red light, a flat tyre. Leaving with some margin still gets you onto the platform.',
          ],
          ask: ['r3'],
        },
        {
          id: 'lead',
          title: 'Lead time: the waiting',
          teach: [
            'Lead time is the calendar time one part spends from raw material to shipping, waiting included. A part with 4 minutes of processing often has a lead time of 3 to 10 days, because it sits in buffers (small stocks between two steps), in the warehouse and in queues.\n\nSo processing is often under 1% of lead time. A long lead time is almost always a waiting problem, not a machine-speed problem.',
          ],
          why: [
            'A product is worked on only briefly and spends the rest of the time waiting for the next step. The calendar counts that waiting, the machine time does not.',
          ],
          simpler: [
            'Think of a parcel travelling through sorting centres and depots. It is scanned and loaded in moments, and then lies waiting until the next van leaves. The journey takes days, the actual handling of the parcel almost nothing.',
          ],
          model: { id: 'eng.flow.takt.lead', after: 0 },
          ask: ['r2', 'c0'],
        },
        {
          id: 'which',
          title: 'Which cycle time do you mean?',
          teach: [
            '“Cycle time” means different things to different people: the machine cycle (only while the machine is cutting or moving), the operator’s cycle, or the interval between good parts leaving the line. Always ask which one.\n\nA robot cycle of 38 seconds can still give a good part only every 45 seconds once loading, short stops and rejects (parts that fail the check) are counted. Sharp question: “Is that the machine cycle, or the time between good parts?”',
          ],
          why: [
            'The machine only counts the time it is busy. Everything around it, such as loading or a stop, is not in that number but still costs time between two good parts.',
          ],
          simpler: [
            'Think of the printer whose box promises a high page speed. That is the speed of the paper feed. Refilling paper, a jammed sheet and a smudged print mean far less usable output in practice.',
          ],
          example: {
            kind: 'worked',
            text: 'A packaging line must ship 2,400 boxes a week: 5 days, one 8-hour shift a day. Planned breaks are 2 × 15 minutes, plus a 10-minute start-of-shift meeting.\n\nAvailable time per day: 480 − 40 = 440 minutes = 26,400 seconds. Demand per day: 2,400 / 5 = 480 boxes. Takt = 26,400 / 480 = 55 seconds per box.\n\nThe line makes a box every 52 seconds: it keeps up, but with only 3 seconds (about 5%) margin, so a few jams (a box stuck in the machine) per shift put it behind. Lead time is 3 days, because finished boxes wait in the warehouse.',
          },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'What engineers say: “We’re running 52 seconds against a 55-second takt, so one bad hour and we’re behind for the day.”',
      recall: [
        {
          q: 'A shift lasts 8 hours, with 40 minutes of breaks and meetings. Breakdowns usually cost another half hour. Which time do you divide by customer demand to get the takt?',
          options: ['The full 8 hours', '8 hours minus breaks and meetings', 'What is left after breaks, meetings and breakdowns', 'The hours in which good products came out'],
          answer: '8 hours minus breaks and meetings',
          hint: 'Which stops are planned, and which are surprises?',
          why: 'Breaks and meetings are planned, so nobody expects production in that time. Breakdowns are losses the line has to absorb. If you subtract those too, the takt gets shorter than the customer asks and you hide the problem in your sum.',
        },
        {
          q: 'The customer orders 20% less. You work as many hours as before. What happens to the time available per product, the takt?',
          options: ['It gets shorter: there is less to do', 'It stays the same: the machine sets the time', 'It gets longer: the same hours for fewer parts', 'It changes once the machine gets faster'],
          answer: 'It gets longer: the same hours for fewer parts',
          why: 'Takt is the available time divided by what the customer asks for. Fewer parts in the same hours gives more time per part. The machine itself does not get faster or slower because of that.',
        },
        {
          q: 'A customer asks how long a part is on its way in your plant: from the steel that comes in to the box that goes out of the door. Which time do you look up for him?',
          options: ['The cycle time', 'The lead time', 'The takt time', 'The processing time'],
          answer: 'The lead time',
          why: 'Between the steel and the box a part mostly lies waiting, and only the lead time counts that: often days. The processing time is the few minutes of work on it. Cycle time and takt say how often one is finished or should be, not how long one part is on its way.',
        },
        {
          q: 'The customer needs a product every 60 seconds. One workstation takes 70 seconds. What does that mean?',
          options: ['The workstation falls behind: it needs less work or more help', 'It is good enough: a 10-second difference goes unnoticed', 'From now on the customer gets one product per 70 seconds', 'The machine at this workstation has to be repaired'],
          answer: 'The workstation falls behind: it needs less work or more help',
          why: 'With each product the backlog grows by 10 seconds. After an hour that is more than eight minutes. So you divide the work differently or add someone. The 60 seconds is called the takt, the 70 the cycle time.',
        },
        {
          q: 'A machine is busy with one product for 30 seconds. Yet the counter only counts a good product every 36 seconds on average. What can explain that difference? Select all that apply.',
          kind: 'all',
          options: ['Loading and unloading the part', 'The customer wants the products sooner', 'Bad products, which the counter skips', 'The customer orders more this week', 'Short hiccups between two products'],
          answers: ['Loading and unloading the part', 'Bad products, which the counter skips', 'Short hiccups between two products'],
          why: 'Those 30 seconds are the processing itself, the machine cycle. Loading, hiccups and bad products take time as well, and that shows on the counter. What the customer wants does not change how fast the machine works.',
        },
      ],
      practice: [
        {
          q: 'A part is in the factory for four days, while it is worked on for only a few minutes. What happens in each place?',
          kind: 'match',
          pairs: [['Machine', 'Here the part is really worked on for a few minutes'], ['Buffer', 'A small stock lies between two steps'], ['Queue', 'Parts stand waiting in front of a busy machine'], ['Warehouse', 'Finished products wait for shipment']],
          why: 'Only the minutes on the machine are work. Buffers, queues and the warehouse are waiting, and together they make lead time days long.',
        },
        {
          q: 'You want to know whether a station on the line meets takt, the pace the customer asks for. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Agree which cycle time you mean',
            'Measure that cycle time at the station',
            'Hold the measured time against takt',
            'Take work away if the station proves too slow',
          ],
          why: 'Cycle time means something different to everyone, so first agree which one you measure: here the time between two good parts. Then you hold the result against takt. Only if the station turns out slower do you know that work has to go.',
        },
      ],
      situation: {
        scene: 'You’re on a plant walk at an automotive supplier (a company that makes parts for car makers). The production manager says “our takt is 40 seconds”. The screen at the robot cell (a robot with its own fenced work area) shows a cycle time of 38 seconds.',
        ask: 'What do you ask to know whether this cell really keeps up?',
        model: 'Is the 40 seconds based on current demand and on net time after breaks? And is the 38 seconds the robot cycle, or the real time between good parts leaving the cell, including loading and rejects? If it’s the robot only, the real interval may already be over takt, and with 2 seconds (5%) margin there is little room anyway.',
        rubric: [
          'Asks how takt was calculated (demand and net available time)',
          'Separates machine cycle from the real interval between good parts',
          'Notices the margin of 2 seconds (5%) is thin',
        ],
      },
      sayIt: 'Explain the difference between takt, cycle time and lead time to a new planner in 60 seconds.',
      terms: [
        { term: 'Takt time', def: 'Net available time divided by customer demand: the pace you need.' },
        { term: 'Cycle time', def: 'The real time between two good parts off a station or line.' },
        { term: 'Lead time', def: 'Total calendar time one part spends in the process, waiting included.' },
        { term: 'Available time', def: 'Shift time minus planned breaks and meetings; breakdowns are not subtracted.' },
        { term: 'Buffer', def: 'A small stock of parts between two steps, so one step can keep going when the other stops.' },
      ],
    },
    {
      id: 'eng.flow.balance',
      gist: 'Divide the work so every station sits just under takt, because the line runs at the pace of its slowest station.',
      title: 'Line balancing',
      pre: [
        {
          q: 'An assembly line has 160 seconds of work per product and a takt of 60 seconds. What is the minimum number of stations (workplaces along the line)?',
          options: ['2', '3', '4', '5'],
          answer: '3',
          why: '160 / 60 = 2.7, rounded up to 3. Most people guess 4 out of habit.',
        },
      ],
      parts: [
        {
          id: 'stations',
          title: 'Dividing work over stations',
          teach: [
            'Line balancing divides the work on one product over the stations of a line, so that every station sits just under takt. Work content is the sum of all task times for one product: on an assembly line every screw, every cable and every check.\n\nMinimum number of stations = work content / takt, rounded up. 300 seconds of work at a 60-second takt needs at least 5 stations.',
          ],
          why: [
            'Each station can only do as much work per product as fits in takt. If there is more work than one station can take, it has to be spread over more stations.',
          ],
          simpler: [
            'Think of the relay race on the running track. The whole course is cut into stretches of equal length, so that no runner has far more to do than the rest. When the stretches fit, the team keeps moving smoothly.',
          ],
          ask: ['r0'],
        },
        {
          id: 'slowest',
          title: 'The slowest station counts',
          teach: [
            'A line runs at the pace of its slowest station. Stations of 50, 30, 45 and 40 seconds give a line cycle of 50 seconds.\n\nThe others wait every cycle. That waiting is called balance loss: the share of paid time in which operators cannot do anything. Here the other stations wait 35 of the 200 seconds together: just over a sixth of your operators’ time.',
          ],
          why: [
            'A product can only move to the next station when the current one is done. The slowest station therefore sets how fast products flow, and the faster stations wait for it.',
          ],
          simpler: [
            'Think of the road where everybody follows the tractor. However strong the cars behind it are, the whole queue crawls at the tractor’s pace. Driving faster ahead of it or behind it achieves nothing.',
          ],
          ask: ['r1'],
        },
        {
          id: 'spread',
          title: 'One slow station hits everyone',
          teach: [
            'One slow station hits everyone. If it is over takt, the whole line misses demand, WIP (work in progress) builds up before the station and the stations after it run dry.\n\nSpread matters too: a station averaging 55 seconds against a 60-second takt but swinging between 45 and 75 seconds will regularly hold up the line. The average does not say enough: ask for the spread, reduce it, or put a buffer (small stock) behind the station.',
          ],
          why: [
            'Every slow cycle makes the stations after it wait. You cannot win those seconds back with a fast cycle, because a station cannot work on a product that is not there yet.',
          ],
          simpler: [
            'Think of the bus that arrives on time on average but is often well behind schedule. Anyone who has to change buses regularly misses the connection. The average sounds fine, the outliers decide how the journey goes.',
          ],
          ask: ['r2'],
        },
        {
          id: 'shift',
          title: 'Moving work, and the order',
          teach: [
            'Fixes: move work elements (small, separate tasks) from the slow station to stations with slack, split a task, add a second operator, or automate.\n\nAssembly order (precedence) limits what can move: some tasks must come before others, and you do not fit the screw before the bracket. Engineers first draw a precedence diagram, boxes with arrows, before they start shifting tasks.',
          ],
          why: [
            'A task is a separate piece of work. Taking such a piece from an overloaded station and giving it to a station with room lowers the first and fills the second. But some pieces can only come after others.',
          ],
          simpler: [
            'Think of movers passing boxes up the stairs. If some movers have stacks piled up while the next stands waiting, you move some boxes over. The work stays the same, it is just divided differently.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'yamazumi',
          title: 'The Yamazumi and outdated times',
          teach: [
            'The standard picture is a Yamazumi (Japanese for “piled up”): a stacked bar per station, each block one task, with the takt line through it. At a glance you see which bar sticks out.\n\nA typical mistake: balancing on old standard times while the real times on the floor are different. Sharp question: “When were these task times last measured on the line, and by whom?”',
          ],
          why: [
            'A bar per station puts all the times side by side on the same scale. If one task time no longer matches reality, the whole stack is wrong, and so is everything built on it.',
          ],
          simpler: [
            'Think of towers of building blocks side by side, with a line marked on the wall. You see straight away which tower sticks out above it. But if the blocks do not match what was really built, the line points at the wrong tower.',
          ],
          example: {
            kind: 'worked',
            text: 'An assembly line for e-bike motors with a takt of 72 seconds. Stations: 65, 80, 50 and 70 seconds, 265 in total. Station 2 is above takt, so the line cycle is 80 seconds: 3,600 / 80 = 45 motors per hour instead of the 50 needed.\n\nMinimum number of stations: 265 / 72 = 3.7, so 4 is enough. Move 12 seconds of cable laying from station 2 to station 3: 65, 68, 62, 70. The slowest is now 70 seconds, under takt: the line makes the 50 motors per hour and the waiting has become much shorter.',
          },
          model: { id: 'eng.flow.balance.yamazumi', after: 0 },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'What engineers say: “Station two is over takt, look at the Yamazumi. Can we move the cable laying to three?”',
      recall: [
        {
          q: 'You are setting up a line. One product takes 280 seconds of work, and one has to be finished every 60 seconds. How do you work out how many workstations you need at least?',
          options: ['Divide the longest task by 60, and round up', 'Divide the 280 by 60, and round up', 'Divide the number of tasks by the number of people', 'Divide 60 seconds by the 280, and round up'],
          answer: 'Divide the 280 by 60, and round up',
          why: 'At most 60 seconds of work fits on each workstation. 280 / 60 is 4.7, and since you cannot build 0.7 of a workstation, it becomes five. The 280 seconds is called the work content, the 60 seconds the takt.',
        },
        {
          q: 'A line has four stations. They do 40, 55, 50 and 35 seconds of work per product. What happens at the three faster stations?',
          options: ['They run at their own pace, so the line averages 45 seconds a product', 'They wait every cycle for the 55-second station: paid time without output', 'They pass their spare seconds on, so the 55-second station catches up', 'They build a stock of finished products that the line ships at the end'],
          answer: 'They wait every cycle for the 55-second station: paid time without output',
          why: 'A product can only move on when the slowest station is done. The faster stations wait every cycle, and that paid waiting is called balance loss.',
        },
        {
          q: 'Every 60 seconds a product has to move on along the line. One workstation takes 50 seconds on average, but sometimes 35 and sometimes 80. What does that mean for the line?',
          options: ['Nothing: the average is 10 seconds under the 60', 'Give the whole line 80 seconds per product', 'The line often stalls: even out the times or add a buffer', 'The operator should simply pay better attention here'],
          answer: 'The line often stalls: even out the times or add a buffer',
          why: 'If it takes 80 seconds once, the workstations after it stand waiting. That time does not come back when the next one takes 35. So find out why the times differ so much. The 60 seconds is called the takt: the pace the customer asks for.',
        },
        {
          q: 'On a line, workstation 1 is overloaded and workstation 4 has time to spare. So a colleague wants to move screwing down the motor to workstation 4. At workstation 2 the cover goes over it. What is the problem?',
          options: ['The screws must be tight before the cover goes on', 'The product gets more work because of the move', 'The customer decides what happens at which workstation', 'Workstation 4 then gets too little work to do'],
          answer: 'The screws must be tight before the cover goes on',
          why: 'Once the cover is on, nobody can reach the screws. Some tasks simply have to come before others. That is why you first draw which task waits for which, and only then move work around.',
        },
        {
          q: 'The work on a line was divided using task times from three years ago. Now work piles up at station 3. The shift lead asks for an extra operator there. What is the best first step?',
          options: ['Give the extra operator, so the line keeps running today', 'Time how long the tasks at the stations take now', 'Move one task from station 3 to station 4', 'Lengthen the takt, so that station 3 can keep up again'],
          answer: 'Time how long the tasks at the stations take now',
          why: 'The old times may no longer be right. As long as you do not know the real times, you cannot tell what is too much at station 3, or whether station 4 has room. An extra operator may ease the pressure, but costs money and hides the cause. A longer takt means fewer products.',
        },
      ],
      practice: [
        {
          q: 'One station on a line takes longer over its tasks than takt, the pace the customer asks for. What can you do? Select all that apply.',
          kind: 'all',
          options: [
            'Split a task over two stations',
            'Lengthen takt until the station makes it',
            'Move work elements to a station with slack',
            'Make the fastest station even faster',
            'Stop the slow station more often',
          ],
          answers: [
            'Split a task over two stations',
            'Move work elements to a station with slack',
          ],
          why: 'You lower the load of the slow station by moving or splitting work. Takt comes from the customer, speeding up a station that is not the constraint gains nothing, and stopping lowers output.',
        },
        {
          q: 'You are going to share out the work on a line over the stations again. Which word do you use for what?',
          kind: 'match',
          pairs: [
            ['Line balancing', 'Dividing work so every station is under takt'],
            ['Work content', 'The total time of all tasks for one product'],
            ['Work element', 'A small, separate task that can move between stations'],
            ['Yamazumi', 'Stacked bars per station with the takt line'],
          ],
          why: 'All the work per product is a fixed number of seconds. You cut that into small tasks, so you can move them around. On the Yamazumi you see at once which bar sticks out above the takt line and which still has room.',
        },
      ],
      situation: {
        scene: 'You’re at an assembly line for heat pumps that doesn’t make its daily target. The supervisor wants a seventh operator.',
        ask: 'What do you ask before agreeing to an extra person?',
        model: 'Can we see the cycle time per station against takt, in a Yamazumi? If one station is over takt and others have slack, we may fix it by moving work, without an extra person. If total work content divided by takt already needs 7 stations, then yes, we need that operator.',
        rubric: [
          'Asks for cycle time per station against takt',
          'Checks the minimum number of stations: work content divided by takt',
          'Considers rebalancing before adding people',
        ],
      },
      sayIt: 'Explain to a supervisor in 60 seconds why one slow station limits the whole line.',
      terms: [
        { term: 'Line balancing', def: 'Dividing work over stations so each sits just under takt.' },
        { term: 'Work content', def: 'The total time of all tasks for one product.' },
        { term: 'Balance loss', def: 'The time operators wait because the slowest station sets the pace.' },
        { term: 'Assembly order', def: 'The required order of tasks: what must happen before what.' },
        { term: 'Yamazumi', def: 'Stacked bar chart of the work per station, with the takt line.' },
      ],
    },
    {
      id: 'eng.flow.precedence',
      gist: 'A precedence diagram shows which tasks you are free to move; the RPW method fills stations with the heaviest tasks first.',
      title: 'Balancing with precedence and variation',
      pre: [
        {
          q: 'You are sharing out the work of an assembly line over its stations. Some tasks must come before others. Which task do you usually place on station 1 first?',
          options: ['The task with the shortest task time', 'The task with the most work after it', 'The task with the most expensive tool', 'The task that causes the most defects at final inspection'],
          answer: 'The task with the most work after it',
          why: 'A task with a lot of work waiting behind it blocks the rest if you place it late. That is the idea behind the positional weight.',
        },
      ],
      parts: [
        {
          id: 'diagram',
          title: 'The precedence diagram',
          teach: [
            'A precedence diagram draws each work element as a box with its task time, and an arrow for “must come before”. The bracket must be fixed before the motor can go on; that is an arrow from bracket to motor.\n\nTasks with no arrow between them may go in any order, or on different stations at the same time. The fewer arrows, the more freedom you have to balance.',
          ],
          why: [
            'Some tasks need the result of another task. An arrow records which task must be done before the next can start, so nobody plans a task that cannot happen yet.',
          ],
          simpler: [
            'Think of house building. The roof tiles can only go on the roof beams, and those only on the walls. You draw such an order with arrows. Tasks with no arrow between them, like painting the garden gates, you do whenever it suits.',
          ],
          model: { id: 'eng.flow.precedence.diagram', after: 0 },
          ask: ['r4'],
        },
        {
          id: 'rpw',
          title: 'Positional weight and RPW',
          teach: [
            'The positional weight of a task is its own time plus the time of all tasks that must come after it. The RPW method (ranked positional weight) by Helgeson and Birnie, from 1961, uses that weight.\n\nSort the tasks from heavy to light. Fill station 1 with the heaviest tasks whose predecessors are already placed, until it is full. Then station 2. It is a rule of thumb: fast and usually good, but not guaranteed to give the best split.',
          ],
          why: [
            'A task with a lot of work behind it holds that work back until it is done. Place it early, and room remains later for loose tasks that can move freely.',
          ],
          simpler: [
            'Think of loading the car boot for the holidays. If you load the big suitcases early, you keep room for the loose bags. Start with the small things, and the big ones no longer fit. Same idea: the heaviest work goes up front.',
          ],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'planned',
          title: 'Planning with margin',
          teach: [
            '“Full” is not the takt itself. You plan on a planned cycle time of about 85 to 90% of takt (the pace the customer asks for), so there is room for small stops.\n\nVariation counts too: a task that sometimes takes 10 and sometimes 25 seconds does not go on a station that is already at its limit. Such a station gets more margin, or a small buffer after it. The minimum number of stations is then the work content divided by the planned cycle time, still rounded up.',
          ],
          why: [
            'Every station sometimes has a longer cycle because of a stop or a slow task. If it is always filled to the brim, it cannot absorb those swings and the whole line jams.',
          ],
          simpler: [
            'Think of a diary with appointments packed tightly together. If an appointment runs over, the whole day shifts. Leaving a little air between appointments absorbs that and keeps you on schedule.',
          ],
          ask: ['r2'],
        },
        {
          id: 'zones',
          title: 'Zones and other limits',
          teach: [
            'Precedence is not the only limit. A zone constraint says where a task must happen: work on the underside of a cabinet at the station with the tilter, or all tightening torques at the station with the torque wrench (a wrench that stops at a set force).\n\nSafety and the length of the line also limit what can move. A balance that only looks at the arrows often falls over on the floor.',
          ],
          why: [
            'Some tasks need something that stands in only one place: a tilter, a torque wrench or safe room. Such a task can only happen there, however much time is left elsewhere.',
          ],
          simpler: [
            'Think of kitchen drawers. The pans belong by the stove, the knives by the chopping board. However freely you plan, some jobs can only happen where the tools are kept.',
          ],
          ask: ['r5'],
        },
        {
          id: 'walk',
          title: 'Walking, reaching and software',
          teach: [
            'The best-known mistake: a balance that adds up on paper, with task times that leave out walking and reaching. An operator who walks 4 metres to a rack per product easily loses 3 to 5 seconds.\n\nExperts differ on software: for lines with dozens of tasks an optimisation program pays off; for a small line a whiteboard with a Yamazumi (a stacked bar per station) is enough. Sharp question: “Are walking and reaching times in these task times?”',
          ],
          why: [
            'A stopwatch measures the work done with the hands. Walking and reaching happen between two tasks and often stay outside the measurement, yet they cost seconds with every product.',
          ],
          simpler: [
            'Think of the washing machine in the cellar. The programme lasts only as long as the drum turns, but going down the stairs and back up takes time too. The plan only shows the programme, so the day looks roomier than it is.',
          ],
          example: {
            kind: 'faded',
            text: 'A small assembly with six tasks and a planned cycle time of 50 seconds per station. A 20 s (first); B 25 s and C 15 s (both after A); D 30 s (after B); E 20 s (after C); F 25 s (after D and E). Work content 135 s, so at least 135 / 50 = 2.7, rounded up 3 stations.\n\nWeights: F = 25. A = everything = 135. B = 25 + 30 + 25 = 80. C = 15 + 20 + 25 = 60.',
            ask: 'What are the weights of D and E? Then fill the stations in order of weight, with at most 50 seconds per station.',
            reveal: 'D = 30 + 25 = 55, E = 20 + 25 = 45. Order: A, B, C, D, E, F.\n\nStation 1: A + B = 45 s (adding C makes 60, too much). Station 2: C + D = 45 s (adding E makes 65). Station 3: E + F = 45 s. Three stations of 45 seconds: the line runs at 45 s, zero balance loss, and 5 seconds of margin per station.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What engineers say: “On paper we have zero balance loss, but station three walks to the rack every cycle. That metre of walking isn’t in there anywhere.”',
      recall: [
        {
          q: 'A team divides tasks over the workstations of a line. It wants to place first the tasks that a lot of other work is waiting for. So it gives each task a number. Which number fits that aim?',
          hint: 'Look for a number that gets high when a lot of work waits for the task.',
          options: ['The time of the longest task that comes after it', 'The number of tasks that must be done first', 'Its own time divided by the time per workstation', 'Its own time plus the time of what comes after'],
          answer: 'Its own time plus the time of what comes after',
          why: 'A short task can be important if a lot hangs behind it: if it is late, everything after it is late too. That is why you count all the work that waits for it. That number is called the positional weight, and the method RPW.',
        },
        {
          q: 'RPW is a calculation rule for sharing tasks over a line. Every task gets a figure, its positional weight, and the highest goes first. Why that order?',
          options: ['They have the longest single task time on the whole line', 'The quality standard says they belong on the first station of the line', 'Much work hangs behind them; placing them late blocks the rest', 'That way the first station stays the least loaded one of the line'],
          answer: 'Much work hangs behind them; placing them late blocks the rest',
          why: 'The weight counts the work waiting on the task. Place such a task late, and all that work can only go late too.',
        },
        {
          q: 'You plan slightly less work per station than there is time, to leave room for small stops. All the work for one product, divided by that planned time, is 5.6. How many stations do you need at least?',
          options: ['5, because the room for small stops absorbs that 0.6', '5, if the operators divide the work cleverly between them', '6, because with 5 each station gets more work than planned', '7, because in real life tasks do not divide neatly'],
          answer: '6, because with 5 each station gets more work than planned',
          why: 'You round a minimum up. The extra room is there for small stops; fill it with work and the line jams at every hitch. Dividing cleverly does not make the work less. A seventh station may turn out to be needed later, because tasks do not always fit, but that is not the minimum.',
        },
        {
          q: 'On paper a station has 44 seconds of work, and 48 is the limit. Yet the operator keeps running short of time. He takes his parts from a rack 6 metres away. What do you check first?',
          options: ['What is and is not counted in those 44 seconds', 'Whether he works as fast as the operators beside him', 'Whether the limit of 48 seconds was not set too tight', 'Whether a task can move to a neighbouring station'],
          answer: 'What is and is not counted in those 44 seconds',
          why: 'A balance on paper often forgets the walking and reaching. 6 metres there and 6 metres back easily costs more than the 4 seconds that are left. So measure the real time first. Moving a task may be needed afterwards, but for now you do not know how much has to go.',
        },
        {
          q: 'On an assembly line a cable and a fan must go in before the cover is closed. In the precedence diagram no arrow links the cable and the fan, not even through other tasks. The station that does both has too much work. What may you do?',
          options: ['Move the cable to a station after the cover', 'Give the fan to another station, before the cover', 'Nothing, because the cable must go in before the fan', 'Close the cover earlier, so there is more time'],
          answer: 'Give the fan to another station, before the cover',
          why: 'With no arrow no order is agreed, so the cable and the fan need not stay together. Both do have an arrow to the cover: that one always comes last.',
        },
        {
          q: 'You divide the tasks over a line and only watch the order: which task must come before which. It works on paper, but on the floor you cannot set the line up like that. What else should you have watched? Select all that apply.',
          kind: 'all',
          options: ['Whether a task is tied to one place, for example by a big machine', 'The operators’ break times', 'Whether tasks can safely happen side by side', 'How many operators would like to work on the line', 'How many metres of space there are on the floor'],
          answers: ['Whether a task is tied to one place, for example by a big machine', 'Whether tasks can safely happen side by side', 'How many metres of space there are on the floor'],
          why: 'Besides the order, three things count: the place where a task must happen (a zone), safety and floor space, because a line cannot get longer than the hall allows. Breaks are already in the available time and the number of operators follows from the split, not the other way round.',
        },
      ],
      practice: [
        {
          q: 'You share tasks over the stations of a new line with RPW, a calculation rule that looks at how much work hangs on each task. Put the steps in a sensible order.',
          kind: 'order',
          items: [
            'Work out the positional weight of each task',
            'Sort the tasks from heavy to light',
            'Fill station 1 with the heaviest tasks whose predecessors are placed',
            'Move on to station 2 once station 1 is full',
          ],
          why: 'You can only sort once each task has a weight. The heaviest go first, because the most work is waiting for them. You only start on station 2 when nothing more fits on station 1, or you leave time unused there.',
        },
        {
          q: 'You are going to share assembly tasks over the stations of a line. Which explanation goes with which word?',
          kind: 'match',
          pairs: [
            ['Precedence diagram', 'Boxes with tasks and arrows for what must come before what'],
            ['Positional weight', 'Own task time plus the tasks that come after'],
            ['RPW method', 'Sorting tasks by weight and filling the stations that way'],
            ['Zone constraint', 'A limit on where a task may happen'],
          ],
          why: 'The diagram shows what waits for what. From that you work out the weight: how much work hangs behind a task? The RPW method places the heaviest first. A zone keeps a task in its place, for example at a fixed crane.',
        },
      ],
      situation: {
        scene: 'You are a junior Lean consultant at a maker of switchgear cabinets (steel cabinets full of electrical components). A new cabinet model is coming onto the line. The engineer shows an Excel balance with zero percent balance loss and says: “Done, this works.”',
        ask: 'What do you check before the new balance goes to the floor?',
        model: 'Nice balance. I would like to check three things. Is the precedence right, and are there zones: work that can only happen at the station with the tilter or the torque wrench? Are walking and reaching times in the task times, and were they measured on the line? And which tasks vary a lot? I don’t want those on a station that is already close to 48 seconds.',
        rubric: [
          'Checks precedence and zone constraints, not just the sum',
          'Asks whether walking and reaching times were measured and included',
          'Looks at variation per task, not just averages',
        ],
      },
      sayIt: 'Explain to a new process engineer in 60 seconds how you balance a line with positional weights, and where it goes wrong.',
      terms: [
        { term: 'Precedence diagram', def: 'Boxes for the tasks with their times, and arrows for what must happen before what.' },
        { term: 'Positional weight', def: 'The time of a task plus the time of all tasks that must come after it.' },
        { term: 'RPW method', def: 'Ranked positional weight: sort tasks by weight and fill the stations that way. A rule of thumb from 1961.' },
        { term: 'Planned cycle time', def: 'The time you fill a station to: usually 85 to 90% of takt, for margin.' },
        { term: 'Zone constraint', def: 'A limit on where a task may happen, because of tools, the side of the product or safety.' },
      ],
    },
    {
      id: 'eng.flow.staffing',
      gist: 'When demand changes, takt changes and so does the number of people: work content divided by takt, with standard work per demand level.',
      title: 'Staffing as demand changes',
      pre: [
        {
          q: 'A product takes 300 seconds of manual work. The customer wants more: a product now has to be finished every 50 seconds, before it was every 60. How many people do you need at least?',
          options: ['5 people, same as before', '4 people', '7 people', '6 people'],
          answer: '6 people',
          why: 'In 50 seconds one person does 50 seconds of work. So for 300 seconds you need 300 / 50 = 6 people. Before that it was 300 / 60 = 5. The time per product the customer gives you is called the takt.',
        },
      ],
      parts: [
        {
          id: 'operators',
          title: 'Operators follow takt',
          teach: [
            'When demand changes, takt changes, and the line has to follow. On a manual line where each operator staffs one station: number of operators = work content / takt, rounded up.\n\nExample: 300 seconds of work per product. At a takt of 55 seconds that is 300 / 55 = 5.5, so 6 people. If demand drops to a takt of 75 seconds, it is 300 / 75 = 4. If you fill stations to a planned cycle time below takt, divide by that time instead.',
          ],
          why: [
            'Each open station needs one operator and can only do as much work per product as fits in takt. More work per product or a shorter takt needs more stations, and so more people.',
          ],
          simpler: [
            'Think of the swimming pool with lane swimming. Every open lane needs supervision. When more swimmers arrive, more lanes open and more staff are needed. With few swimmers, lanes close.',
          ],
          ask: ['r0'],
        },
        {
          id: 'levels',
          title: 'Balances per demand level',
          teach: [
            'Good plants balance in advance for three or four demand levels: a line with 4, 5 or 6 operators. Each level has its own standard work: the fixed order and time of the tasks per station.\n\nThat takes people who can work several stations. A skills matrix shows per operator which stations they have mastered. Anyone stuck on one station makes every rebalance harder.',
          ],
          why: [
            'Working out a new balance takes days and demand does not wait. If the balance is ready and everyone knows their tasks, you switch over without hunting for who can do what.',
          ],
          simpler: [
            'Think of laying out clothes for different weather: sunny, rainy, freezing. In the morning you choose in seconds and do not have to search. Everything sits in fixed places in the wardrobe.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'mixed',
          title: 'Variants mixed together',
          teach: [
            'On a mixed-model line, variants with different work content run mixed together. You then balance on the weighted work content: the average, weighted by the volumes. 70% of 200 seconds plus 30% of 300 seconds is 230 seconds.\n\nBut if five heavy variants come in a row, a station is over takt five times and the backlog builds. A good sequence, heavy and light in turn, keeps the line in step.',
          ],
          why: [
            'A heavy variant takes longer at every station. A light variant after it gives room to catch up, but several heavy ones in a row leave no room, so the backlog grows.',
          ],
          simpler: [
            'Think of cycling through hilly country. If steep climbs come back to back, your legs are empty and you fall behind. If steep and flat stretches alternate, you recover in between and keep going.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'money',
          title: 'What waiting costs',
          teach: [
            'What the manager weighs: balance loss is money. With 6 operators and 10% balance loss you pay 0.6 FTE to wait (FTE: one full-time job).\n\nIf the sum comes out at 5.2 people, you choose between 6 people with waiting time, or 5 with overtime and a better balance. Overtime carries a premium that varies by collective labour agreement; ask HR for your own figure before you calculate.',
          ],
          why: [
            'A staffed station costs wages by the hour, even when there is nothing to do for a moment. Waiting time is therefore pay without output, and overtime has to be weighed against that loss.',
          ],
          simpler: [
            'Think of the gym membership you pay for but do not use. The monthly bill runs on whether you train or not. The pay of waiting operators runs on in the same way, without anything coming out.',
          ],
          ask: ['r4'],
        },
        {
          id: 'plan',
          title: 'Heijunka and the trap',
          teach: [
            'Experts differ on how to deal with fluctuating demand. Lean says: level demand first with heijunka (planning about the same mix and quantity each day), so the line doesn’t have to change every week. Finance wants as few people per part as possible.\n\nThe trap: staffing up only once the backlog is there, with agency workers who don’t know the stations. Sharp question: “At what demand level do we go from 5 to 6 people, and is that balance ready?”',
          ],
          why: [
            'If demand swings from day to day, the staffing has to swing with it. Levelling flattens demand, so the same staffing and balance keep fitting for longer.',
          ],
          simpler: [
            'Think of studying for an exam. Learning a bit every day keeps the same rhythm each evening. Saving it all for the night before means suddenly working far more hours. An even load is easiest for everyone.',
          ],
          example: {
            kind: 'faded',
            text: 'A line has 240 seconds of work per product. There are three demand scenarios with a takt of 60, 50 and 40 seconds; the line is balanced on the takt itself each time.\n\nAt a takt of 60: 240 / 60 = 4 operators.',
            ask: 'How many operators do you need at a takt of 50 and at 40 seconds? And what does that say about the balance at 50?',
            reveal: 'At 50: 240 / 50 = 4.8, so 5 operators. The fifth is only partly busy, so there is some waiting time. At 40: 240 / 40 = 6 operators.\n\nThree balances, three sets of standard work, and a skills matrix that shows who can do which station.',
          },
          ask: ['r5', 'c1'],
        },
      ],
      said: 'What engineers say: “We already have the five-person balance ready. If demand picks up in March, we switch within a day.”',
      recall: [
        {
          q: 'One product takes 330 seconds of work and one has to be finished every 60 seconds. You give each workstation 54 seconds of work, so there is some slack. Why do you then need more people than 330 divided by 60?',
          options: ['People work more slowly as the shift goes on', 'The product needs more work as soon as you add slack', 'Less work fits on a station, so stations are added', 'The customer then wants the product sooner'],
          answer: 'Less work fits on a station, so stations are added',
          why: '330 divided by 54 is just over 6, so seven workstations instead of six. That slack is no luxury: nobody works at exactly the same speed each time. All the work per product is called the work content, the 60 seconds the takt.',
        },
        {
          q: 'One line builds variant A (200 seconds of work) and variant B (300 seconds) mixed together. To set the number of people you use the weighted work content, an average of the two. What do you need to know for that?',
          hint: 'A takes less time than B. Suppose you make almost only B: what do you need to know before you take an average?',
          options: ['The plain average of 200 and 300 seconds, since the line builds both', 'The expected share of each variant in the volume, since that is the weight', 'The work content of B alone, since the longest variant sets the pace', 'The order in which the variants run, since the sequence sets the weight'],
          answer: 'The expected share of each variant in the volume, since that is the weight',
          why: 'Weighted work content is the average weighted by volumes, so you need each variant’s share. A plain average ignores the volumes and B alone gives too many people if A is most of the volume; the order only matters later, for the backlog.',
        },
        {
          q: 'Light and heavy variants run mixed on one line. On average the work fits within takt, the pace the customer asks for. Yet the line jams on five heavy ones in a row. Why?',
          options: ['Takt gets longer as soon as a heavy variant comes', 'They put some stations over takt; in a row it piles up', 'The average is no longer right as soon as the mix changes', 'Operators work more slowly on heavy variants, and that is nowhere in the balance'],
          answer: 'They put some stations over takt; in a row it piles up',
          why: 'One heavy variant is absorbed by the light ones after it. Five in a row are not: the sequence has to mix heavy and light.',
        },
        {
          q: 'For three months the customer orders 25% less of what your assembly line makes. What is usually the best first step?',
          options: ['Keep the same staffing and use the spare hours to build stock', 'Run the line faster than takt', 'Switch to a split of the work made earlier for fewer operators', 'Automate a station to save people'],
          answer: 'Switch to a split of the work made earlier for fewer operators',
          why: 'With less demand each product may take longer and fewer people are needed. If a split of the work with standard work is ready for that number, switching is quickly done.',
        },
        {
          q: 'A calculation gives 4.3 operators for a line. What choice does the manager have in practice?',
          options: ['Five with waiting time, or four with overtime and a better balance', 'Four people, and let the backlog grow with no measure taken', 'Four and a bit people, because operators can be shared out', 'Five people, with takt shortened so that the fifth is fully busy'],
          answer: 'Five with waiting time, or four with overtime and a better balance',
          why: 'You cannot hire part of an operator. Five gives waiting time, four needs overtime or a better balance, and you weigh those two against each other. Takt comes from demand, so you cannot shorten it to fill a person.',
        },
        {
          q: 'A line has to make 500 parts one week and 900 the next, so it needs a different number of people each time. A colleague wants to take away the swing itself with heijunka. What does he propose?',
          hint: 'Three of the plans help you cope with changing weeks. What changes about the weeks themselves?',
          options: ['Preparing a split of work for both numbers in advance', 'Trading overtime in one week for time off in the other', 'Training operators so that they can run more stations', 'Spreading the orders to about 700 parts per week'],
          answer: 'Spreading the orders to about 700 parts per week',
          why: 'Heijunka evens out the demand on the line, so you can run with the same people and the same split of work. You do need a small stock to absorb differences. A prepared split or broadly trained people are good if demand keeps swinging, but then the swing itself stays.',
        },
      ],
      practice: [
        {
          q: 'You are setting up a line that builds several variants of one product. What does each of these words mean?',
          kind: 'match',
          pairs: [
            ['Standard work', 'The fixed order and time of tasks at a station'],
            ['Skills matrix', 'Overview of which operator has mastered which stations'],
            ['Mixed-model line', 'A line where variants run mixed together'],
            ['Weighted work content', 'The average work, weighted by the volumes'],
          ],
          why: 'Light and heavy versions each need a different amount of work. With the weighted average you decide how many people are needed. With standard work everyone does the tasks the same way, and the skills matrix shows who can fill in where.',
        },
        {
          q: 'In spring the customer asks 30% more of your line. For different numbers of people a split of the work is already prepared. How do you go about it, step by step?',
          kind: 'order',
          items: [
            'Work out how much time there will be per product',
            'Divide the work per product by that time: so many people',
            'Take the split of work prepared for that number',
            'For each workstation in that split, find someone who can do it',
          ],
          why: 'More demand means less time per product: the takt gets shorter. From that follows how many people you need. Only then do you know which split to take, and which workstations to staff. Who can do what is in the skills matrix.',
        },
      ],
      situation: {
        scene: 'You’re at a maker of office coffee machines. Sales expects 30% more demand in spring. The production manager therefore wants to hire two agency workers “to be safe”.',
        ask: 'What do you ask before people are hired?',
        model: 'What does takt become with that 30% extra, and what is the work content? Then we know how many operators it really takes, maybe one, maybe two. Is that balance already ready, with standard work per station? And who can do which station according to the skills matrix? You put new people on the easiest stations, so experienced operators can take over the hard ones.',
        rubric: [
          'Works out the number of operators from work content and new takt',
          'Asks for a ready-made balance with standard work',
          'Brings in the skills matrix and the training time of new people',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds how you let the staffing of a line move with demand.',
      terms: [
        { term: 'Standard work', def: 'The fixed order and time of the tasks at a station.' },
        { term: 'Skills matrix', def: 'An overview of which operator has mastered which stations.' },
        { term: 'Mixed-model line', def: 'A line where variants with different work content run mixed together.' },
        { term: 'Weighted work content', def: 'The average work content, weighted by the volumes per variant.' },
        { term: 'Heijunka', def: 'Levelling: planning about the same mix and quantity each day.' },
      ],
    },
    {
      id: 'eng.flow.bottleneck',
      gist: 'The slowest step sets the output of the whole line; you spot it by the work in progress piling up in front of it.',
      figure: 'eng.flow.line',
      title: 'The bottleneck sets the output',
      pre: [
        {
          q: 'Four stations in a row take 35, 48, 60 and 42 seconds. The 35-second station is made 10 seconds faster. What happens to the output of the line?',
          options: ['Output rises, because one station is faster', 'Output rises a little, because the average station time goes down', 'Output falls, because the faster station now waits longer', 'Nothing; the 60-second station still sets the pace'],
          answer: 'Nothing; the 60-second station still sets the pace',
          hint: 'Which station sets the pace of the whole line?',
          why: 'The line makes one product per 60 seconds, the pace of its slowest station. A faster station just waits more; only speeding up the 60-second station raises output.',
        },
      ],
      parts: [
        {
          id: 'neck',
          title: 'The slowest step',
          teach: [
            'A line never produces faster than its slowest step: the bottleneck, also called the constraint. Think of the neck of a bottle: however wide the bottle, the flow out runs at the pace of the neck.\n\nStations of 40, 55 and 45 seconds per product give one product per 55 seconds, about 65 per hour. Making the 40-second station faster gains nothing; it just waits more.',
          ],
          why: [
            'Every product has to pass all the steps, and each step hands it on only as fast as it works itself. The slowest step therefore sets how many get through per hour.',
          ],
          simpler: [
            'Think of the lock in a canal. However many boats are waiting, and however fast they sail afterwards, the lock lets them through in turn. The lock decides how many boats pass per hour.',
          ],
          ask: ['r0'],
        },
        {
          id: 'spot',
          title: 'How to spot it',
          teach: [
            'How to spot it: WIP (work in progress: parts started but not finished) piles up in front of it. The station after it is starved: waiting for input. A station before it may be blocked: finished, but with nowhere to put the part. The bottleneck itself almost never stops.\n\nCareful: a big pile can be left over from yesterday’s breakdown. The real tell is which machine runs all the time.',
          ],
          why: [
            'More arrives in front of the bottleneck than it can handle, so a queue grows there. Behind it, less arrives than the next step could handle, so that step waits. The bottleneck itself always has work and keeps running.',
          ],
          simpler: [
            'Think of the roller coaster at the theme park. There is a long queue at the entrance and a quiet path behind it. The cars themselves run all day. That is how you see where the limit sits.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'protect',
          title: 'Protect the bottleneck',
          teach: [
            'An hour lost on the bottleneck is an hour lost for the whole plant. An hour gained anywhere else is a mirage.\n\nSo protect it: a small buffer in front, breaks covered so it keeps running, a quality check before it so it never works on scrap, and maintenance planned around it. This is the core of the Theory of Constraints, from Eliyahu Goldratt’s business novel The Goal (1984).',
          ],
          why: [
            'Every minute the bottleneck stands still is a minute of output that nobody can win back. Other steps have spare capacity and make up a lost minute later.',
          ],
          simpler: [
            'Think of the card reader at the market stall. When it stops, the whole queue stops and buyers walk away. So you keep it free of unnecessary use and make sure it never runs out of receipt paper.',
          ],
          ask: ['r4'],
        },
        {
          id: 'little',
          title: 'Little’s law',
          teach: [
            'Little’s law links stock and time: lead time = WIP / throughput. Throughput is good output per hour: the rate at which finished parts leave.\n\nWith 300 parts in the system and an output of 60 per hour, lead time is 5 hours. Cut WIP to 120 and lead time drops to 2 hours, without any machine going faster. The law holds on average, for a process that is not growing or shrinking its stock.',
          ],
          why: [
            'In a stable process, as much leaves per hour as enters. With the same outflow, a part takes longer to reach its turn when more parts are in the process.',
          ],
          simpler: [
            'Think of the rain barrel with the tap open. When the barrel holds a lot of water, a drop stays in it for a long time. When it holds little, the water is out quickly. At the same flow, the amount decides how long it stays.',
          ],
          ask: ['r1'],
        },
        {
          id: 'shift',
          title: 'The bottleneck moves',
          teach: [
            'Bottlenecks move. Fix one and the second slowest takes over. A different product mix can also move it, because some products take much longer on one machine than on another.\n\nExperts differ on the remedy: Theory of Constraints says run everything at the pace of that one bottleneck; lean (the Toyota way of removing waste) says make the flow even. Either way: find it first. Ask the shift leader: “Which machine must never stand still?”',
          ],
          why: [
            'Remove the narrowest step and the next narrowest becomes the new limit. Output only rises up to the pace of that new step, and with a different mix the limit can sit somewhere else again.',
          ],
          simpler: [
            'Think of the drain of the sink with narrow stretches. Clear the worst blockage and the next narrow stretch turns out to be the new brake. The water runs faster, but never faster than that stretch allows.',
          ],
          example: {
            kind: 'worked',
            text: 'A machining cell: saw 30 seconds, CNC (a computer-controlled milling machine) 90 seconds, deburring (removing sharp edges) 45 seconds, washing 40 seconds per part. Output = 3,600 / 90 = 40 parts per hour, set by the CNC.\n\nThere are 480 parts in the cell, 360 of them waiting before the CNC. Little’s law: 480 / 40 = 12 hours lead time.\n\nBuying a faster deburring station: zero gain. Adding a second CNC: the CNC step now delivers a part every 45 seconds, deburring becomes the bottleneck at 45 seconds, and output goes to 80 per hour, exactly double.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “Leave the washer alone, the CNC is the bottleneck. Every minute it stands still is lost for good.”',
      recall: [
        {
          q: 'A product passes four stations in a row. Each station takes, per product: 35, 48, 60 and 42 seconds. How many parts per hour does the line make, if there are no stops?',
          options: ['75 parts per hour', '103 parts per hour', '60 parts per hour', '86 parts per hour'],
          answer: '60 parts per hour',
          hint: 'Find the slowest station first. How many seconds are in an hour?',
          why: 'The 60-second station is the bottleneck: 3,600 / 60 = 60 parts per hour.',
        },
        {
          q: 'A plant makes enough parts per day, but an order takes three weeks to finish. Half-finished products are waiting everywhere. There is no money for faster machines. What do you advise?',
          options: ['Plan the busiest machine even fuller than now', 'Start new orders earlier, so they are finished earlier', 'Start less work at a time at the same output', 'Put extra stock in front of the stations'],
          answer: 'Start less work at a time at the same output',
          why: 'It is like a queue at the till: with fewer people in the queue it is your turn sooner, even if the till works just as fast. Starting earlier only makes the queue longer. This link is called Little’s law.',
        },
        {
          q: 'You walk through a plant looking for the place that decides how much comes out per day. Which sign points to that place most reliably?',
          options: ['The most expensive machine', 'The station with the most operators', 'The station with the most breakdown reports in the maintenance system', 'The station that never waits for work and where work piles up'],
          answer: 'The station that never waits for work and where work piles up',
          why: 'Work piles up where it cannot leave fast enough. The stations after it are waiting for work instead. That is how you find the bottleneck with your eyes. An expensive machine or many breakdowns do not yet mean that the rest has to wait for it.',
        },
        {
          q: 'The slowest machine of a line decides how much comes out. You put a second, identical machine next to it. Does twice as much now come out of the line?',
          options: ['Yes, because the slowest machine is now twice as fast', 'That depends: now the next slowest decides', 'No, as much comes out as before', 'That depends: there must first be more stock on the line'],
          answer: 'That depends: now the next slowest decides',
          why: 'The line speeds up until another machine cannot keep up. If that one can handle 20% more than the old slowest, you gain 20%. So before buying, see how much room the rest has. The bottleneck has then moved.',
        },
        {
          q: 'One machine is the slowest in the plant. If it stands still for an hour, the whole plant loses an hour. Which measures help to keep it running well? Select all that apply.',
          kind: 'all',
          options: ['Keeping a small stock of work right in front of it', 'Making the machine before it run faster', 'Having a colleague run it during the break', 'Taking out bad parts before they reach it', 'Planning its maintenance when there is no production'],
          answers: ['Keeping a small stock of work right in front of it', 'Having a colleague run it during the break', 'Taking out bad parts before they reach it', 'Planning its maintenance when there is no production'],
          why: 'This way the machine, the bottleneck, always has work and spends its time on good parts. Making the machine before it faster does not help: there is then just more work waiting.',
        },
      ],
      practice: [
        {
          q: 'You walk along a production line with an engineer and he uses these words. What does he mean by each one?',
          kind: 'match',
          pairs: [
            ['Bottleneck', 'The slowest step, which sets the output'],
            ['WIP', 'Products that are started but not finished'],
            ['Starved', 'A station waiting for input'],
            ['Blocked', 'A station that has nowhere to put its product'],
          ],
          why: 'The bottleneck sets the output, WIP piles up in front of it, the station after it is starved and a station before it can be blocked.',
        },
      ],
      situation: {
        scene: 'You are at a food-industry client. The team wants to buy a faster labelling machine for €80,000, “because that is where it always goes wrong”.',
        ask: 'What do you ask before they sign the order?',
        model: 'Which station runs all the time and has a queue in front of it? If the labeller waits for product half the time, a faster one adds not a single part. Can we pull a week of output and downtime data per station, and work out how many extra parts per hour the €80,000 really delivers?',
        rubric: [
          'Asks where the WIP piles up and which station is never starved',
          'Ties the investment to extra throughput, not to local speed',
          'Asks for data: downtime logging and cycle times per station',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why speeding up a non-bottleneck does not raise the output.',
      terms: [
        { term: 'Bottleneck', def: 'The slowest step, which sets the output of the whole line. Also called constraint.' },
        { term: 'WIP', def: 'Work in progress: products that are started but not finished.' },
        { term: 'Throughput', def: 'Good output per unit of time, for example parts per hour leaving the line. As money, in Theory of Constraints accounting: sales minus totally variable costs.' },
        { term: 'Little’s law', def: 'Lead time = WIP / throughput, on average.' },
        { term: 'Starved', def: 'A station that stands still because no input arrives.' },
        { term: 'Blocked', def: 'A station that stands still because it cannot get rid of its finished product.' },
      ],
    },
    {
      id: 'eng.flow.capacity',
      gist: 'Plan on realistic capacity, available time over cycle time times OEE, not on the nameplate figure.',
      title: 'Capacity and utilisation',
      pre: [
        {
          q: 'A machine is busy 80% of the time, so it has 20% slack to absorb peaks. Now it becomes 95% busy: only 5% slack. Roughly what happens to the waiting time in the queue in front of it?',
          options: ['It gets about 15% longer', 'It gets roughly twice as long', 'It gets almost five times as long', 'The waiting time stays almost the same'],
          answer: 'It gets almost five times as long',
          why: 'Work does not come in evenly. With 20% slack a queue empties quickly, with 5% hardly at all. From 20 to 5% is a quarter of the slack, so the queue gets four to five times as long. Just like on a full motorway.',
        },
      ],
      parts: [
        {
          id: 'paper',
          title: 'Paper and practice',
          teach: [
            'Capacity is what a machine or line can make in a period, after losses: available time / cycle time, corrected for OEE (the share of planned time that really yields good parts at full speed).\n\nOne shift of 7.5 net hours at a 60-second cycle is 450 parts on paper; at 75% OEE it is about 340. Plan on the realistic number, not on nameplate capacity: the maker’s rated figure, as printed on the plate on the machine.',
          ],
          why: [
            'Stops, slow running and scrap take part of the paper hours away. What remains is the part that really yields good parts, and that is all you can promise.',
          ],
          simpler: [
            'Think of the fuel use a car brochure promises. In real traffic, with red lights and rain, you rarely reach it. Whoever plans refuelling on the brochure figure ends up stranded at the roadside sooner or later.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'shifts',
          title: 'The shift model',
          teach: [
            'The shift model sets the hours: 1, 2 or 3 shifts a day, 5 or 7 days a week. Going from two to three shifts adds 50% hours, but costs night premiums (extra pay for night work), is harder to staff and leaves less time for maintenance.\n\nA plant running 24/7 has no quiet moment left to repair or improve anything.',
          ],
          why: [
            'More running hours mean fewer hours when the machine is free for maintenance and improvement. Part of the gain in hours is eaten by extra cost and wear.',
          ],
          simpler: [
            'Think of hiking all day without stopping. You get further, but shoes, legs and mood wear out. Only when you plan the rest can you walk the same route again tomorrow.',
          ],
          ask: ['r4'],
        },
        {
          id: 'load',
          title: 'Load and queues',
          teach: [
            'Utilisation = busy time / available time. Load = demand in hours / effective capacity in hours. Managers love 100% on both.\n\nBut arrivals and process times vary, and queue time grows roughly with u / (1 − u), where u is utilisation. At 50% that factor is 1, at 75% it is 3, at 95% it is 19. Queues explode in the last 10 to 15%.',
            'That factor comes from queueing theory (Kingman’s formula, an approximation for a single server with fluctuating arrivals), which adds that waiting also grows with how much arrivals and process times vary.',
          ],
          why: [
            'A nearly full machine has no spare room to clear a chance rush. Every peak in arrivals stays behind as a queue, and it grows faster and faster as the machine fills up.',
            'Fluctuations make rushes pile up suddenly. The fuller the machine, the longer each pile-up lingers before it is cleared.',
          ],
          simpler: [
            'Think of the motorway in rush hour. When it is nearly full, a car that brakes briefly causes a jam that lasts. When it is quiet, the same braking dissolves quickly.',
            null,
          ],
          ask: ['r1'],
        },
        {
          id: 'reserve',
          title: 'Plan with spare capacity',
          teach: [
            'So plan the bottleneck at around 80 to 85% load after OEE, with room for breakdowns and rush orders. Non-bottlenecks need even more spare capacity, so they can catch up after a disruption and keep the bottleneck fed. A plant planned to 100% has long lead times and permanent firefighting.',
          ],
          why: [
            'Spare capacity is the room to make up for a disruption without the bottleneck stopping. Without it, every delay stays and keeps adding up.',
          ],
          simpler: [
            'Think of a train timetable with some slack. After a short delay the driver makes up the time at the next station. When everything is planned tight, the whole day runs behind.',
          ],
          ask: ['r3'],
        },
        {
          id: 'variation',
          title: 'Variation and finance',
          teach: [
            'Reducing variation (fewer breakdowns, steadier arrivals) is what lets you run a higher load safely.\n\nFinance often sees spare capacity as waste; flow experts see it as the price of short lead times. Both sides need the same numbers. The question that gets you taken seriously: what is the planned load on the bottleneck, in hours, after OEE, and not against nameplate hours?',
          ],
          why: [
            'A queue comes from fluctuation, not from the average busyness. Less fluctuation means less spare capacity needed for the same waiting time.',
          ],
          simpler: [
            'Think of the library desk. When borrowers arrive evenly, a small staff copes. When the whole school class walks in together, a queue forms immediately, even if the rest of the day is quiet.',
          ],
          example: {
            kind: 'worked',
            text: 'A CNC bottleneck must make 1,200 parts a week at 4 minutes each: 80 hours of demand. Two shifts × 5 days × 7.5 net hours = 75 hours.\n\nAt 70% OEE that is just over 50 effective hours: the load is about 150%. Not feasible.\n\nThree shifts give over 110 hours; at 70% OEE about 79 hours, still above 100%. Three shifts and OEE raised to 80% give 90 hours: load 89%. Workable, but only just, so lead times will still be long.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'What engineers say: “The planner shows 98% load on the five-axis mill. That’s not efficiency, that’s a queue waiting to happen.”',
      recall: [
        {
          q: 'The maker says a machine can do 1,000 parts a day. A planner wants to promise a customer when the order will be ready. Which number does he use?',
          hint: 'Suppose you promise an order for Friday based on this figure. What can go wrong at the machine before then?',
          options: ['The 1,000 parts the maker mentions', 'The best day the machine ever had', 'The good parts it really makes on average', 'The average of the 1,000 and the order'],
          answer: 'The good parts it really makes on average',
          why: 'The maker’s figure knows no breakdowns, hiccups or rejects. Those come anyway, so with 1,000 you promise too much. How much of the planned time really ends up as good parts is called the OEE.',
        },
        {
          q: 'A machine is busy 80% of the time. Work is added and now it is 90%. So the room to absorb peaks goes from 20% to 10%. What happens to the waiting time in the queue in front of it?',
          options: ['It gets about 10% longer', 'It stays about the same', 'It gets shorter, because the machine is busier', 'It gets about twice as long'],
          answer: 'It gets about twice as long',
          why: 'With half the room it takes at least twice as long before a peak is cleared. That is why a queue does not grow neatly with how busy it is, but much faster. So do not plan a machine full to the last minute.',
        },
        {
          q: 'One machine holds up the whole plant. It runs almost full and the queue in front of it grows. What makes it safer to plan it that full?',
          options: ['Releasing work earlier, so the queue does not run empty', 'Planning against the nameplate hours instead', 'Taking on rush orders to fill the quiet gaps', 'Making breakdowns rarer and arrivals steadier'],
          answer: 'Making breakdowns rarer and arrivals steadier',
          why: 'The queue comes from fluctuation: breakdowns and work that arrives in peaks. The less they fluctuate, the shorter the queue at the same load.',
        },
        {
          q: 'In a plant the slowest machine decides how much comes out. The machines before it can handle more than it can. A manager calls that waste and wants to make them just as tight. Why is that extra room still useful?',
          options: ['After a breakdown they can catch up the backlog', 'Running slowly saves energy and wear', 'Idle time there lowers the cost per part', 'The customer demands that room in the order'],
          answer: 'After a breakdown they can catch up the backlog',
          why: 'A breakdown happens everywhere now and then. If a machine cannot go a little faster afterwards, it never makes up the lost time. Then the slowest machine, the bottleneck, gets no more work and the whole plant loses output.',
        },
        {
          q: 'A plant moves its lines from five to seven days a week to gain hours. A year later the breakdowns have risen. What is the most likely link?',
          options: ['Weekend operators make more mistakes than weekday operators', 'No quiet moment is left to maintain the machines properly', 'The extra hours lower the ideal cycle time of the machines', 'More shifts make the OEE definition stricter on breakdowns'],
          answer: 'No quiet moment is left to maintain the machines properly',
          why: 'More running hours leave fewer quiet moments for maintenance. A plant that runs around the clock has no time left to repair or improve, so wear catches up.',
        },
      ],
      practice: [
        {
          q: 'You want to know how many good parts per week you can really count on from a machine. Put the steps in the right order.',
          kind: 'order',
          items: ['Look up in the shift plan how much time there is', 'Divide that time by the cycle time: the number on paper', 'Take the losses off that paper number, using OEE', 'Plan on what is then left'],
          why: 'The time in the shift plan divided by the cycle time gives the number on paper. OEE is the share of planned time that really yields good parts at full speed. What is left after that correction is what you can promise the customer.',
        },
        {
          q: 'A planner checks whether a machine can handle next week’s work and uses these words. What does each word mean?',
          kind: 'match',
          pairs: [
            ['Utilisation', 'What percentage of the time the machine is busy'],
            ['Load', 'How many hours of work the orders ask, against the real hours'],
            ['Nameplate', 'What the machine can do according to its maker'],
            ['Shift model', 'How the working hours are spread over days and shifts'],
          ],
          why: 'The orders decide the work, the shift plan decides the hours. If there is more work than real hours, the machine will not cope. Do not use the nameplate for that: it knows no breakdowns. And utilisation close to 100% gives long queues.',
        },
      ],
      situation: {
        scene: 'You’re in a sales and operations meeting (S&OP: where sales and production agree what to promise) at a sheet metal client. Sales wants to accept a large order. The planner says: “We have capacity, the laser cutter is at 85%, so 15% is free.”',
        ask: 'What do you ask before the order is accepted?',
        model: 'Is that 85% against nameplate hours or after OEE? If it’s nameplate, the real load may already be over 100%. And how long is the queue in front of the laser today? Near 100% lead times explode, so let’s work out what delivery time we can honestly promise, or what an extra shift would add.',
        rubric: [
          'Checks the basis: nameplate hours versus effective hours after OEE',
          'Points out that queues and lead times explode near 100%',
          'Turns it into options: delivery promise, extra shift or OEE gain',
        ],
      },
      sayIt: 'Explain to a sales manager in 60 seconds why 100% utilisation is not the goal.',
      terms: [
        { term: 'Capacity', def: 'What a resource can make in a period, after losses.' },
        { term: 'Nameplate capacity', def: 'The maker’s rated output, before any losses; never plan on it.' },
        { term: 'Shift model', def: 'How hours are organised: 1, 2 or 3 shifts, 5 or 7 days.' },
        { term: 'Utilisation', def: 'Busy time divided by available time.' },
        { term: 'Load', def: 'Demand in hours divided by effective capacity in hours.' },
      ],
    },
    {
      id: 'eng.flow.toc',
      gist: 'The five focusing steps: find the bottleneck, exploit it, subordinate the rest, elevate its capacity, and start again.',
      title: 'The five focusing steps and drum-buffer-rope',
      pre: [
        {
          q: 'One machine decides how much the whole plant can make: the bottleneck. It stands still for an hour every day during breaks. According to the Theory of Constraints, what is the first step?',
          options: ['Cover the breaks so it keeps running', 'Order a second machine', 'Run the machine before the bottleneck faster', 'Put more stock at the start of the line'],
          answer: 'Cover the breaks so it keeps running',
          why: 'An hour of standstill at the bottleneck is an hour lost for the whole plant. Covering the breaks costs little and can start tomorrow. That is called exploiting: first get everything out of what you have. A second machine comes later. And speeding up the machine before it gives a bigger pile.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'The five focusing steps',
          teach: [
            'Eli Goldratt’s Theory of Constraints (TOC) gives a fixed approach: the five focusing steps, from The Goal (1984).\n\n1. Identify the bottleneck (the slowest step). 2. Exploit it: get the most out of it. 3. Subordinate everything else to that decision. 4. Elevate its capacity, with investment. 5. If it is no longer the bottleneck, start again, and don’t let old rules hold you back.',
          ],
          why: [
            'Each step builds on the previous one. Only when you know where the constraint is does exploiting make sense, and only when that is used up does it pay to spend money.',
          ],
          simpler: [
            'Think of the bicycle chain and its weakest link. That is where the chain breaks, so that is where you begin. You clean and tighten that link, and only if that is not enough do you buy new parts.',
          ],
          model: { id: 'eng.flow.toc.steps', after: 0 },
          ask: ['r0', 'c0'],
        },
        {
          id: 'exploit',
          title: 'Exploit without money',
          teach: [
            'To exploit is to get more good output from the bottleneck without spending money. Cover breaks so it keeps running. Put a quality check before it, so it never works on a part that is scrapped later. Prepare changeovers while it is still running.\n\nWorked figure: a bottleneck of 40 parts per hour that stands still for an hour a day in breaks. Covering the breaks yields 40 parts a day, free.',
          ],
          why: [
            'The bottleneck sets the output of the whole plant, so every minute gained there counts in full. A gain that costs nothing, like covering breaks, is extra output straight away.',
          ],
          simpler: [
            'Think of the garden hose with kinks. Before you buy a new pump, you take the kinks out. That costs nothing and gives more water straight away.',
          ],
          ask: ['r1'],
        },
        {
          id: 'subordinate',
          title: 'Drum, buffer and rope',
          teach: [
            'To subordinate means: the rest of the plant works for the bottleneck. So don’t send more work onto the floor than it can handle.\n\nDrum-buffer-rope (DBR) arranges that. The drum is the pace of the bottleneck. The time buffer is work that is ready a few hours ahead of the bottleneck, so a breakdown upstream doesn’t starve it. The rope is the signal that releases new work at the start only when the bottleneck has room for it.',
          ],
          why: [
            'If the rest works faster than the bottleneck, work only piles up in front of it. The rope keeps that pile small and the buffer absorbs disturbances earlier in the line.',
          ],
          simpler: [
            'Think of the carnival parade. The float at the front sets the pace and the rest walks behind it at the same speed. New groups join only when there is room in the parade.',
          ],
          model: { id: 'eng.flow.toc.subordinate', after: 0 },
          ask: ['r2', 'c1'],
        },
        {
          id: 'elevate',
          title: 'Elevate and policy',
          teach: [
            'Only at step 4, elevate, do you spend money: an extra shift, a second machine, subcontracting. After that the bottleneck often moves, and you start again at step 1.\n\nThe bottleneck is not always a machine. It can be the market (you can make more than you sell), or a rule: “we always run full batches” or “every machine must be busy”. Such a policy constraint costs nothing to lift, except a discussion.',
          ],
          why: [
            'After elevating, the old bottleneck is faster, so the next step sets the output. A rule can also cap the output without any machine being at fault, and lifting it takes mostly persuasion.',
          ],
          simpler: [
            'Think of the sign that has stood on the grass for years though the reason is long gone. Taking the sign away costs nothing, but it only happens when someone raises it.',
          ],
          ask: ['r4'],
        },
        {
          id: 'fault',
          title: 'The best-known mistake',
          teach: [
            'The best-known mistake: each department is judged on its own utilisation. Then everyone releases as much work as possible, WIP (work in progress) piles up and lead time grows, while nothing more goes out of the door.\n\nLean and TOC differ in emphasis, not in goal: lean evens out flow everywhere, TOC starts at that one step. Sharp question: “How do we decide when an order may go onto the floor?”',
          ],
          why: [
            'Anyone judged on their own utilisation releases work even when the bottleneck cannot take it. That work waits on the floor, so lead time rises while the output stays the same.',
          ],
          simpler: [
            'Think of the town hall where every clerk is praised for the number of files passed on. The pile in front of the official who signs grows every day, and residents wait longer for an answer than before.',
          ],
          example: {
            kind: 'faded',
            text: 'A welding robot is the bottleneck: 30 parts per hour, two shifts of 7.5 net hours. Each shift it stands still for 30 minutes during the break, and it also loses 20 minutes waiting for parts.\n\nCovering breaks together yields 1 extra hour a day: 30 parts.',
            ask: 'How many parts a day does it yield if it never waits for parts again, for example with a time buffer in front of it? And how many together with covering the breaks?',
            reveal: 'Waiting: 40 minutes a day, which is two thirds of an hour; two thirds × 30 = 20 parts. Together 30 + 20 = 50 extra parts a day, without a single euro of investment.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “As long as the welding robot stands still during the break, there’s no point talking about a second robot.”',
      recall: [
        {
          q: 'One machine is the slowest and holds up the whole plant. The director wants to buy a second one next to it. What do you try first, before you spend that money?',
          hint: 'An extra machine costs a lot of money and time. What costs almost nothing and still gives output?',
          options: ['Run the rest of the machines at full load', 'Put more stock at the start of the line', 'Ask the customer to wait longer', 'Use it better and tune the rest to it'],
          answer: 'Use it better and tune the rest to it',
          why: 'Running through breaks and no bad parts on that machine: that costs almost nothing. The approach became known through the novel The Goal. There Herbie, the slowest, holds up a hike. With him in front and a lighter backpack, the group stays together and gets there sooner.',
        },
        {
          q: 'The slowest machine in a plant stands still while its operator has a break. From now on a colleague from a quiet workstation takes over. What does that bring?',
          options: ['More output from that one machine, nothing else', 'More output from the whole plant, without buying anything', 'Nothing, because the other machines stay just as fast', 'More stock in front of the machine, and so more crowding'],
          answer: 'More output from the whole plant, without buying anything',
          why: 'The other machines can already handle more than this one. They wait for it, so what it makes extra really comes out. The stock in front of it gets smaller instead. Such a machine is called the bottleneck.',
        },
        {
          q: 'A plant puts new work on the floor every morning, however full it is in front of the slowest machine. The queue there grows. They say they use drum-buffer-rope, a way of managing work around that machine. What is missing?',
          options: ['A second machine placed right next to the bottleneck', 'A signal that releases work when the bottleneck has room', 'A bigger stock of parts just before the bottleneck', 'A pace that follows from the customer’s order book'],
          answer: 'A signal that releases work when the bottleneck has room',
          why: 'The rope ties release at the start to the pace of the drum. The stock before the bottleneck is the buffer.',
        },
        {
          q: 'The slowest machine in a plant sometimes works on parts that already have a defect. That is why 3% of its work is scrapped afterwards. You can already see that defect before this machine. Where do you check?',
          options: ['After this machine, because the part is worth more then', 'At the end of the line, because people look there anyway', 'Where checking is cheapest, because a bad part stays bad', 'Before this machine, because its time is the most precious'],
          answer: 'Before this machine, because its time is the most precious',
          why: 'The other machines have time to spare, this one does not. Each minute on a bad part is gone, and the whole plant then delivers less. If you take the defect out earlier, it only works on parts you can sell.',
        },
        {
          q: 'A plant runs full batches, even when customers want smaller orders, and output falls behind. What kind of constraint is that?',
          options: ['A machine constraint: a second machine is needed', 'A market constraint: there is too little demand', 'A policy constraint: a rule, which costs little to lift', 'A people constraint: there are too few operators for the orders'],
          answer: 'A policy constraint: a rule, which costs little to lift',
          why: 'There are machines and people enough, and the customer wants to order. Only the plant’s own rule “always full batches” holds up small orders. You can change such a rule without buying anything, but you do have to talk it through.',
        },
      ],
      practice: [
        {
          q: 'In a bakery everything is faster than the oven. The baker wants to make more bread and only spend money if she really has to. Put her steps in the right order.',
          kind: 'order',
          items: ['See that dough is always waiting for the oven', 'Let the oven bake during the break as well', 'Make no more dough than the oven can bake without a break', 'Buy a second oven, because the first is really full', 'Notice that packing is now too slow, and start there'],
          why: 'First you get out of the oven what is already in it, which costs nothing. Then you match the dough to it, or only the pile grows. Only when that is not enough do you buy something. After that another step is often the slowest. These are the five focusing steps.',
        },
        {
          q: 'In a plant the welding robot is the slowest machine. The work around it is arranged with drum-buffer-rope. Which word belongs to which situation?',
          kind: 'match',
          pairs: [
            ['Drum', 'The robot welds 12 parts an hour, so the plant plans 12'],
            ['Time buffer', 'Three hours of welding work always lie ready for the robot'],
            ['Rope', 'The saw only gets steel when the robot has room again'],
            ['Exploit', 'A colleague loads the robot during the break as well'],
          ],
          why: 'The robot decides how much is possible, so its pace holds for everyone. The work that lies ready covers a breakdown at the saw. Without a signal to the saw, the pile before the robot grows. Running through the break is not planning, but getting more out of what you have.',
        },
      ],
      situation: {
        scene: 'You are on a gemba walk (a walk across the shop floor to see for yourself) at a sheet metal company. The powder coating line is the bottleneck. Yet planning releases all of the week’s orders at once on Monday, and there are carts of half-finished parts everywhere.',
        ask: 'What do you propose to the planner and the production manager?',
        model: 'The coating line sets what we can deliver per day, so let’s release work at its pace. Release new orders at the start only when there is room in front of the coating line, and keep a buffer of a few hours’ work there. Then WIP shrinks, lead times get shorter, and we see sooner what is stuck. Shall we track how often that buffer runs nearly empty?',
        rubric: [
          'Ties order release to the pace of the bottleneck',
          'Proposes a time buffer in front of the bottleneck',
          'Expects less WIP and shorter lead time, and wants to measure it',
        ],
      },
      sayIt: 'Explain to a planner in 60 seconds the five focusing steps and drum-buffer-rope.',
      terms: [
        { term: 'Five focusing steps', def: 'Identify, exploit, subordinate, elevate, start again: the Theory of Constraints approach.' },
        { term: 'Exploit', def: 'Get more good output from the bottleneck without investment.' },
        { term: 'Subordinate', def: 'Let the rest of the plant work at the pace and in the interest of the bottleneck.' },
        { term: 'Drum-buffer-rope', def: 'Planning at the bottleneck’s pace, with a buffer in front of it and a signal that controls release.' },
        { term: 'Time buffer', def: 'Work that is ready a few hours ahead of the bottleneck, so a breakdown upstream doesn’t stop it.' },
      ],
    },
    {
      id: 'eng.flow.throughput',
      gist: 'An hour lost on the bottleneck costs the whole plant that hour of throughput; an hour lost elsewhere is often worth nothing.',
      title: 'What an hour on the bottleneck is worth',
      pre: [
        {
          q: 'The slowest machine in a plant is completely full. Product A brings in €50 per part and needs 5 minutes there. Product B brings in €30 and needs 2 minutes. You can sell more of both than you make. Which product goes first?',
          options: ['A, because one part of A brings in €20 more', 'A, because the machine has to make fewer parts of it', 'B, because in an hour you earn more with it', 'You need the cost price per part to know that'],
          answer: 'B, because in an hour you earn more with it',
          why: 'A: €50 / 5 = €10 per minute. B: €30 / 2 = €15 per minute. The minutes on this machine, the bottleneck, have run out. One part of A brings in more, but in the same time you could have made more than two of B.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Three figures',
          teach: [
            'Throughput accounting, from the Theory of Constraints, works with three figures. Throughput (T) here is money: sales minus totally variable costs, the costs that go with each part sold, such as material, bought-in parts and freight.\n\nOperating expense is everything you pay anyway: wages, rent, depreciation. Investment is the money tied up in stock and machines. Profit = T minus operating expense.',
          ],
          why: [
            'Only costs that grow with each part sold belong to that part. You pay the rest anyway, so it does not change with one order more or less.',
          ],
          simpler: [
            'Think of the stall at the market. What you keep after paying for the crates of fruit you sold is what the sale earns. You pay the rent of the pitch anyway, even if you sell nothing.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'value',
          title: 'Worth per hour',
          teach: [
            'With that you see what an hour on the bottleneck is worth. If it makes 20 parts per hour and each part brings €45 of throughput, an hour of downtime costs the whole plant €900, if you can’t make it up.\n\nAn hour of downtime on a machine with plenty of spare capacity costs almost nothing, as long as the bottleneck keeps running. That difference decides where maintenance, overtime and the best people should go.',
          ],
          why: [
            'The bottleneck decides what the plant sells. Every hour it stands still is output truly lost, while a machine with spare capacity makes up the loss itself later.',
          ],
          simpler: [
            'Think of the bridge to the island. When the bridge is closed, the whole island stands still. When the cycle path in the village is closed, hardly anyone notices.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'mix',
          title: 'Product mix',
          teach: [
            'Product mix: if the bottleneck is full of sold orders, rank products by throughput per constraint minute, not by margin per part.\n\nA product with €60 of throughput that needs 6 minutes on the bottleneck yields €10 per minute. A product with €40 and 2 minutes yields €20. The second one deserves the bottleneck time, even though the first looks more profitable per part.',
          ],
          why: [
            'Bottleneck time is scarce, so what counts is what each minute of it earns. A product that earns a lot per part but needs many minutes leaves less in total.',
          ],
          simpler: [
            'Think of a small vegetable garden with full beds. A pumpkin fetches the most per piece, but a single plant fills a whole bed. Herbs fetch less per bunch, yet a bed holds many of them. Counted per bed, the herbs earn more.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'limit',
          title: 'When it works',
          teach: [
            'For an investment in bottleneck capacity you calculate: extra throughput per year minus extra operating expense, against the amount you invest. A classic cost price, in which fixed costs are spread over all machine hours, weighs every hour the same and can mislead.\n\nControllers and TOC people differ on this. The cost price is still needed for the annual accounts; throughput accounting is a tool for short-term decisions.',
            'It only works if the bottleneck really is full of work that has been sold. If the market is the constraint, an extra bottleneck hour yields nothing; then it is about selling.\n\nTypical mistake: turning down an order because the cost price is above the price, while it runs on machines with spare capacity and does bring in throughput. Sharp question: “Is the bottleneck full of sold orders, and what does an extra hour there bring in?”',
          ],
          why: [
            'The cost price spreads fixed costs over all hours, including hours that are paid for anyway. For choosing between orders only what an order adds or costs extra counts.',
            'Extra bottleneck time only pays if customers exist who buy the extra output. With too little demand, extra capacity changes nothing about sales.',
          ],
          simpler: [
            'Think of the household budget. You spread the fixed costs over the months, but when you ask whether to eat out this weekend, you look at what it costs extra now.',
            'Think of the ice cream seller on the beach in rainy weather. A faster ice cream machine does not help when there are no customers.',
          ],
          example: {
            kind: 'faded',
            text: 'A laser cutter is the bottleneck at a sheet metal shop. Product A: price €120, material €70, so T = €50, and 5 minutes on the laser: €10 per laser minute. Product B: price €90, material €60, so T = €30, and 2 minutes on the laser.\n\nThe laser is full for the coming month with orders for both, more than it can handle.',
            ask: 'What does B yield per laser minute, which product gets priority, and what is a laser hour worth then?',
            reveal: 'B: €30 / 2 = €15 per laser minute, so B goes first. An hour full of B is 60 × €15 = €900 of throughput; with A it is 60 × €10 = €600.\n\nThat €900 an hour is also what an hour of breakdown on the laser costs the plant.',
          },
          ask: ['r2'],
        },
      ],
      said: 'What engineers say: “On cost price that order looks loss-making, but it doesn’t touch the laser. It runs on the press brake, and that has room.”',
      recall: [
        {
          q: 'The bottleneck, the machine that sets the pace of the plant, is full of sold orders. Product P brings in more per part, but product Q takes far less time per part on that machine. What do you rank them by?',
          options: ['By price minus material, per minute on the bottleneck', 'By price minus material, per part sold', 'By margin after wages, per minute on bottleneck and rest', 'By price minus the full cost price, per part sold'],
          answer: 'By price minus material, per minute on the bottleneck',
          why: 'The minutes on the bottleneck are scarce, so you want to earn as much as possible per minute. That way Q can come above P. Price minus material is called throughput. Ranking per part is right if there is machine time left and you can only sell a limited number of parts.',
        },
        {
          q: 'The slowest machine in the plant stands still for an hour. Customers are waiting for the products. How do you work out what that hour costs the plant?',
          options: ['The hourly rate of the machine, for one hour', 'The cost price per part times the missed parts', 'The price minus the material, times the missed parts', 'The profit on the parts that were made that day'],
          answer: 'The price minus the material, times the missed parts',
          why: 'The missed parts are not made up anywhere, so you lose the whole selling price. Only the material you did not have to buy. Wages and rent you pay anyway. Price minus material is called throughput, and the slowest machine the bottleneck.',
        },
        {
          q: 'A customer offers less than the cost price, but more than the material and freight cost. The order fits on machines with plenty to spare and does not pass the bottleneck, the machine that sets the pace. What do you advise?',
          options: ['Turn it down, because it pays too little towards rent and wages', 'Turn it down, because it takes time you could sell otherwise', 'Accept it, because it brings in more than it costs extra', 'Accept it, because the cost price falls by itself with volume'],
          answer: 'Accept it, because it brings in more than it costs extra',
          why: 'You pay rent and wages anyway, with or without this order. What is left above material and freight you would otherwise miss. Turning it down is right if the order takes time on a full bottleneck, because then it pushes out better work. As a standard price it does not work: rent and wages have to be paid.',
        },
        {
          q: 'A machine with a lot of time to spare stands still for an hour. The slowest machine in the plant just keeps running, because there is still enough work for it. How much revenue does the plant miss?',
          options: ['As much as if the slowest had stood still for an hour', 'The hourly rate of the machine that stood still', 'About half of an hour on the slowest', 'Almost nothing, because as much comes out'],
          answer: 'Almost nothing, because as much comes out',
          why: 'How much comes out depends on the slowest machine, and that one does not notice. The other makes up the hour later. If the standstill lasts so long that the work in front of the slowest runs out, it does cost money.',
        },
        {
          q: 'In the Theory of Constraints throughput is the money that one extra part sold brings in. A product sells for €200. Material and freight cost €140. For wages and rent the plant counts €20 per part. What is the throughput per part?',
          hint: 'Which costs do you have only because you sell this one part? You pay wages and rent anyway.',
          options: ['€200', '€60', '€180', '€40'],
          answer: '€60',
          why: 'Of the €200, €140 goes straight to material and freight, so €60 is left. You do not deduct wages and rent here, because you pay them even if you do not sell this part. Taking off that €20 gives €40: that is the profit by the usual cost price.',
        },
      ],
      practice: [
        {
          q: 'The Theory of Constraints, an approach built around the bottleneck, looks at money differently from ordinary costing. What does each of these terms mean?',
          kind: 'match',
          pairs: [
            ['Throughput', 'Sales minus totally variable costs'],
            ['Operating expense', 'What you pay anyway, such as wages and rent'],
            ['Investment', 'Money tied up in stock and machines'],
            ['Cost price', 'Material plus a share of the fixed costs'],
          ],
          why: 'You pay wages and rent even if an order does not go ahead. So this approach looks at what an order brings in extra: the price minus the material. The usual cost price spreads the fixed costs over the parts, and can then make a good order look expensive.',
        },
        {
          q: 'The slowest machine is full, so you cannot make every order. You want to know which product gets priority to earn as much as possible. In what order do you go about it?',
          kind: 'order',
          items: ['Per product, take the material cost off the price', 'Divide what is left by the minutes on that machine', 'Put the products in order of that amount per minute', 'Plan the products at the top of that list first'],
          why: 'The minutes on this machine are scarce, so you want to know what one minute brings in. For that you first need what one part brings in. That amount is called the throughput. Only with a ranking do you know what goes first.',
        },
      ],
      situation: {
        scene: 'You are in a meeting with the controller and the plant manager of a maker of steel staircases. The press brake (the press that bends sheet) is the bottleneck and is full for months. The controller wants to push product A “because it has the best margin per part”.',
        ask: 'How do you bring throughput per constraint minute into the conversation, without undermining the controller?',
        model: 'The margin per part is right, and it is still needed for the annual accounts. But as long as the press brake is full, its time is the scarce resource. Can we take each product’s throughput, so price minus material, and divide it by its minutes on the press brake? If B yields more per press-brake minute, we earn more by giving B priority, even though its margin per part is lower.',
        rubric: [
          'Acknowledges the cost price and the controller’s role',
          'Works out throughput per minute on the bottleneck',
          'Links the product mix to the full bottleneck',
        ],
      },
      sayIt: 'Explain to a controller in 60 seconds what an hour on the bottleneck is worth, and why that differs from the hourly rate.',
      terms: [
        { term: 'Throughput accounting', def: 'Working with throughput (sales minus totally variable costs), operating expense and investment.' },
        { term: 'Totally variable costs', def: 'Costs that go with each part sold, such as material, bought-in parts and freight.' },
        { term: 'Operating expense', def: 'Costs you pay anyway: wages, rent, depreciation.' },
        { term: 'Throughput per constraint minute', def: 'A product’s throughput divided by the minutes it needs on the bottleneck.' },
        { term: 'Cost price', def: 'Material plus a share of all fixed costs, spread over the parts or machine hours.' },
      ],
    },
    {
      id: 'eng.flow.oee',
      gist: 'OEE is availability times performance times quality, and you lose each of the three to two of the six big losses.',
      title: 'OEE and the six big losses',
      pre: [
        {
          q: 'A machine scores 90% on availability (share of planned time it runs), 90% on performance (share of full speed) and 90% on quality (share of good parts). What is its OEE, the overall score?',
          options: ['90%', '81%', '270%', '73%'],
          answer: '73%',
          why: 'Each loss comes on top of the one before: of the 90% running time you get 90% of the speed, and 90% of that is good. 0.9 × 0.9 × 0.9 = 0.73. Three good figures still add up to more than a quarter lost.',
        },
      ],
      parts: [
        {
          id: 'score',
          title: 'One figure for the machine',
          teach: [
            'OEE (overall equipment effectiveness) asks: of the time a machine was planned to run, how much went into good parts at full speed? It is three percentages multiplied: availability × performance × quality.\n\nMultiply, never average: 90% × 90% × 90% is 73%, not 90%. A quick check that skips the three parts: OEE = good parts × ideal cycle time / planned production time.',
          ],
          why: [
            'Each loss takes a share from what the previous step left over. That is why you multiply: the losses stack on each other and an average would hide them.',
          ],
          simpler: [
            'Think of the water pipe with leaking joints. Each joint lets some of the remaining water escape. What comes out of the tap is what is left after all the leaks.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'three',
          title: 'Availability, performance, quality',
          teach: [
            'Availability = run time / planned production time. You lose it to breakdowns and changeovers (switching the machine to another product).\n\nPerformance = ideal cycle time × parts made / run time. The ideal cycle time is the fastest proven time per part. You lose performance to slow running and small stops.\n\nQuality = good parts / parts made. You lose it to scrap and rework (fixing a bad part).',
          ],
          why: [
            'Each part measures a different kind of loss: the machine stands still, runs too slowly, or makes parts that are not good. Splitting them shows where to look.',
          ],
          simpler: [
            'Think of the car trip to the campsite. You lose time to traffic jams and breakdowns, to driving slower than allowed, and to the wrong turn. Those are very different kinds of loss.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'six',
          title: 'The six big losses',
          teach: [
            'The six big losses come from Seiichi Nakajima’s TPM (total productive maintenance). Availability: breakdowns, and setups and adjustments. Performance: small stops (jams under about 5 minutes) and reduced speed. Quality: start-up rejects and production rejects.\n\nSmall stops are the hidden one: nobody fills in a form for a 40-second jam, but 30 of them per shift is 20 minutes, 4% of an 8-hour shift.',
          ],
          why: [
            'A short stop looks too small to write down, but they happen often. Added up, they take away as much time as a single big breakdown.',
          ],
          simpler: [
            'Think of the dripping tap. Each drop seems like nothing, but by the end of the day the bucket is full. That is how small stops add up in the end.',
          ],
          model: { id: 'eng.flow.oee.six', after: 0 },
          ask: ['r4'],
        },
        {
          id: 'good',
          title: 'What is a good OEE?',
          teach: [
            'What is good? You often hear 85% called “world class”. That figure comes from Nakajima’s TPM literature and fits roughly 90% × 95% × 99%. Treat it as a reference point, not a norm: there is no fixed specification of what world class means. Honest measurement in discrete manufacturing (making separate items, not liquids) usually lands well below it: around 60% is common, and lower is no exception.',
            'A plant reporting 90% is usually flattering the sum: leaving changeovers out of planned time, or using a slow “ideal” cycle time. And 100% would mean no stop, every part at ideal speed, zero scrap. It never happens.',
          ],
          why: [
            'The figure depends on what you count and which ideal cycle time you pick. Without the same rules, two OEE figures cannot be compared.',
            'Every choice that keeps losses outside planned time or makes the ideal cycle slower lifts the figure without anything improving.',
          ],
          simpler: [
            'Think of the weight on the bathroom scale. Weigh after breakfast with clothes on and you read a different number than without. The figure only holds when everyone measures the same way.',
            null,
          ],
          ask: ['r5'],
        },
        {
          id: 'use',
          title: 'How to use OEE',
          teach: [
            'Experts argue whether OEE should be a target at all. Raise it on a non-bottleneck and you only make more WIP; push people on one number and they bend the definitions.\n\nUse it as a map of where time goes, on the bottleneck first. The questions that get you taken seriously: OEE of which machine, against which ideal cycle time, and what is left out of planned time?',
          ],
          why: [
            'On a non-bottleneck, a higher OEE brings no extra sales, only stock. Anyone judged on the figure adjusts the definition instead of the process.',
          ],
          simpler: [
            'Think of the step counter on the wrist. The figure does not make anyone fitter, but it shows on which days you sat still. Only when you react to that does it help.',
          ],
          example: {
            kind: 'worked',
            text: 'Shift of 480 minutes with a 30-minute break: planned time 450 minutes. Breakdowns and changeovers together cost 75 minutes: run time 375 minutes. Availability = 375 / 450 = 83%.\n\nIdeal cycle 30 seconds, 600 parts made: 300 ideal minutes. Performance = 300 / 375 = 80%. Of 600 parts, 570 are good: quality = 95%.\n\nOEE = 0.83 × 0.80 × 0.95 = about 63%.\n\nWhere did the time go? Availability lost 75 minutes, performance also 75 minutes (small stops and slow running), quality only 15 minutes. So there are two big levers, not one.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'What engineers say: “Availability looks fine, it’s the small stops killing our performance rate. Nobody logs a 30-second jam.”',
      recall: [
        {
          q: 'A machine runs 80% of the time, at 90% of its speed, and 95% of the products are good. What do you know about the OEE, which combines these three?',
          options: ['It is below the lowest, so below 80%', 'It is the average, about 88%', 'The three measures together give something between 80% and 95%', 'It equals the lowest of the three measures'],
          answer: 'It is below the lowest, so below 80%',
          hint: 'Multiply, never average. What does a number do when you multiply it by a fraction below one?',
          why: 'You multiply the three, so each loss comes on top of the one before. Of the time 80% is left, of that 90%, and of that again 95%. That brings you to just over 68%: lower than the weakest of the three.',
        },
        {
          q: 'A machine was planned for 400 minutes and made 600 good parts. At top speed one part takes half a minute. You want one score for all losses together: standstill, slowness and bad parts. What do you divide by the 400 minutes?',
          options: ['The time the machine was really running', 'The time the machine stood still', 'The time 600 good parts take at top speed', 'The time the parts made really took'],
          answer: 'The time 600 good parts take at top speed',
          why: 'At top speed 600 good parts take 300 minutes. That is 75% of the 400. So the other 100 minutes were lost one way or another. This score is called the OEE. Taking only the running time leaves slowness and bad parts out of sight.',
        },
        {
          q: 'A client proudly says his machine scores 92% on OEE: good parts, compared with what was possible in the planned time. That is unusually high. What is the best first question?',
          options: ['Which machine is your best, and how do we get the rest there?', 'What does the machine need to get to 100%?', 'Which time is left out, and which top speed do you use?', 'Which breakdowns still cost the last eight per cent?'],
          answer: 'Which time is left out, and which top speed do you use?',
          why: 'If you leave out changeovers, or set the top speed too low, the score rises by itself. So first find out how it was measured. Asking about the last breakdowns makes sense once the figure turns out to be right.',
        },
        {
          q: 'A machine can lose output in three ways: it stands still, it runs slower than it can, or it makes bad parts. Which loss belongs to the second group, “slower than it can”?',
          hint: 'For each loss, ask: does the machine stand still for long, is the part bad, or does simply less come out?',
          options: ['Very short hiccups and a lower speed', 'Changing over to another product', 'Bad parts during start-up', 'A two-hour breakdown of the filling machine'],
          answer: 'Very short hiccups and a lower speed',
          why: 'Nobody writes down a hiccup of a few seconds as a stop. You only notice because fewer parts come out. That is why it counts as a speed loss: performance. Changeovers and breakdowns are called availability, bad parts quality. Together they make up the OEE.',
        },
        {
          q: 'A machine can lose output in three ways: it stands still for a while, it runs slower than it can, or it makes bad parts. Which losses belong to the first group, “it stands still for a while”? Select all that apply.',
          kind: 'all',
          options: ['Breakdowns that last an hour or more', 'Bad parts at start-up', 'Changing over and setting up again', 'Hiccups of a few seconds', 'Running at a lower speed'],
          answers: ['Breakdowns that last an hour or more', 'Changing over and setting up again'],
          why: 'You write down a breakdown or changeover as a stop; that group is called availability. Nobody writes down hiccups of a few seconds, so together with a low speed they count as performance. Bad parts at start-up belong to quality.',
        },
        {
          q: 'OEE is a score for how well a machine runs. You often hear that 85% is “world class”. Where does that figure come from, and how do you treat it?',
          options: ['From books on TPM; a reference point, not a norm', 'From a legal standard for manufacturing', 'From a limit above which a machine is rejected', 'From the average of manufacturing'],
          answer: 'From books on TPM; a reference point, not a norm',
          why: 'The figure comes from Nakajima, the man behind TPM, an approach to maintenance. There is no fixed agreement on what world class is, so hold your own measurement against it without making it a demand.',
        },
      ],
      practice: [
        {
          q: 'OEE is a score for how well a machine runs. These words come with that score. What does each one mean?',
          kind: 'match',
          pairs: [
            ['Availability', 'Run time divided by planned production time'],
            ['Performance', 'Ideal cycle time × parts made, divided by run time'],
            ['Quality', 'Good parts divided by parts made'],
            ['Rework', 'Fixing a bad part after all'],
          ],
          why: 'Each part catches a different loss: standing still, running too slowly and making bad parts. A repaired part does not count as good the first time. It cost the machine or a person extra time, so it belongs to the quality loss.',
        },
        {
          q: 'After a shift you work out the OEE of a machine, the score for good parts at full speed. Put the steps in the right order.',
          kind: 'order',
          items: ['Take the downtime off the planned time: that is the run time', 'Find how many parts were possible in that run time', 'Divide the parts made by that number: that is performance', 'Multiply that performance by availability and quality'],
          why: 'Performance compares what was made with what was possible in the run time. So you need the run time first and then the possible number. Availability is run time divided by planned time, quality is good parts divided by parts made.',
        },
      ],
      situation: {
        scene: 'You’re in the daily start-of-shift meeting at a food plant. OEE on line 3 dropped from 68% to 61% this week. The shift lead says: “The machine is just old.”',
        ask: 'How do you move the conversation from opinion to cause?',
        model: 'Which of the three dropped: availability, performance or quality? If it’s performance, we look at small stops and speed; if it’s availability, which breakdowns or changeovers. Can we put this week’s stop log (the list of stops with their reasons) next to last week’s, by reason?',
        rubric: [
          'Splits OEE into availability, performance and quality',
          'Asks for loss data by reason, this week versus last',
          'Does not accept a vague cause without data',
        ],
      },
      sayIt: 'Explain to a new team lead in 60 seconds what OEE is and why 100% is not the target.',
      terms: [
        { term: 'OEE', def: 'Overall equipment effectiveness: availability × performance × quality.' },
        { term: 'Availability', def: 'Run time divided by planned production time; lost to breakdowns and changeovers.' },
        { term: 'Performance', def: 'In OEE: ideal cycle time × parts made, divided by run time; lost to small stops and slow running.' },
        { term: 'Ideal cycle time', def: 'The fastest proven time per part; the yardstick for performance.' },
        { term: 'Small stops', def: 'Short jams and stoppages, usually under 5 minutes and rarely logged.' },
        { term: 'Six big losses', def: 'Breakdowns, setups, small stops, reduced speed, start-up rejects, production rejects.' },
      ],
    },
    {
      id: 'eng.flow.downtime',
      gist: 'Log every stop with a short, fixed list of reason codes, and use a Pareto to tackle the few causes that cost the most time.',
      title: 'Logging downtime and the Pareto',
      pre: [
        {
          q: 'A line has 60 short jams of 1 minute this week and 1 breakdown of 40 minutes. Which costs the most time?',
          options: ['The 40-minute breakdown', 'The jams together', 'They cost the same', 'You need the OEE of the line first'],
          answer: 'The jams together',
          why: '60 × 1 minute = 60 minutes, more than the single 40-minute breakdown. That is why you sort by minutes, not by feel.',
        },
      ],
      parts: [
        {
          id: 'log',
          title: 'Logging downtime',
          teach: [
            'OEE tells you how much time you lose, not why. For that you need a downtime log: for every stop the start time, the duration, the machine and a reason code.\n\nThat happens on a form, a tablet at the line, or automatically: the machine’s controller (the PLC, a small industrial computer) reports the stop, and the operator only picks the reason.',
          ],
          why: [
            'Without a cause per stop you know how much time is gone, but not where to start. When the controller records the time, the operator only has to pick the cause.',
          ],
          simpler: [
            'Think of the captain’s logbook. At every stop in port the captain writes down the time, how long it lasted and why. Only with that list can you see which stops come back most often.',
          ],
          ask: ['r4'],
        },
        {
          id: 'codes',
          title: 'Reason codes',
          teach: [
            'A reason code is a fixed choice from a short list, such as “labeller breakdown”, “waiting for material” or “changeover”. A common guideline is about 10 to 20 codes per machine, in the operators’ own words, grouped by the six big losses.\n\nToo many codes and everyone picks “other”. Rule of thumb: if more than about 10% of downtime is booked as other, the code list is not working.',
          ],
          why: [
            'With a long list, searching takes longer than the stop lasts, so people pick the quickest button. A short list in their own words lets a stop be logged in seconds.',
          ],
          simpler: [
            'Think of the pigeonholes at the office. When there are too many, everyone drops the letters in miscellaneous. When there are few and clearly named, everyone knows where a letter belongs.',
          ],
          ask: ['r3'],
        },
        {
          id: 'pareto',
          title: 'The Pareto in minutes',
          teach: [
            'A Pareto chart puts the causes in order of minutes lost, the biggest on the left, with a line showing the cumulative percentage. Usually a handful of causes cost most of the time; the familiar 80/20 rule is a rule of thumb, not a law.\n\nSort by minutes, not by count. Sixty one-minute jams weigh more than one forty-minute breakdown.',
          ],
          why: [
            'What costs output is lost time, not the number of times. So the sum of minutes per cause decides what you tackle first.',
          ],
          simpler: [
            'Think of the roof with several leaks. You fix first the leak that lets in the most water, not the leak that drips most often. A leak that pours in during every shower can let in far more than a frequent drip.',
          ],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'micro',
          title: 'Finding micro-stops',
          teach: [
            'Micro-stops (short jams of less than a few minutes) are rarely written down. You can still find them: work out how many parts the run time should have produced at ideal speed, and compare that with the counter.\n\nExample: 400 minutes of run time at an ideal cycle time of 20 seconds is 1,200 parts. The counter says 1,020: the 180 missing parts are 60 minutes of micro-stops and slow running.',
          ],
          why: [
            'A short stop is too short to note down, but it does leave fewer parts. The gap between expected and counted parts is therefore a measurement of what nobody wrote down.',
          ],
          simpler: [
            'Think of the electricity use at home. You cannot see which appliance leaks power, but the meter shows more is used than you expected. That gap is your trail.',
          ],
          ask: ['r2'],
        },
        {
          id: 'rhythm',
          title: 'The weekly rhythm',
          teach: [
            'The rhythm makes the difference. An hourly board next to the line shows per hour the plan, the actual count and a short reason when it falls behind. In the start-of-shift meeting you discuss yesterday’s biggest causes, with an owner per action.\n\nSharp question: “Which three causes cost the most minutes last week, and who is working on them?”',
          ],
          why: [
            'A shortfall that shows per hour can still be corrected the same shift. An owner per action makes sure a cause really gets tackled.',
          ],
          simpler: [
            'Think of the scoreboard in the sports hall. You see the score during the game and can still change your approach. A result in the newspaper afterwards no longer helps with that.',
          ],
          example: {
            kind: 'worked',
            text: 'A week of downtime on a filling line: changeovers 400 minutes (12 times), labeller breakdowns 310 minutes (14 times), waiting for material 220 minutes (9 times), jams 180 minutes (about 270 stops of 40 seconds, worked out from the counter), other 90 minutes. Total 1,200 minutes.\n\nPareto: changeovers 33%, labeller 26%, material 18%, jams 15%, other 7.5%. The top two together are 59%, the top three 77.5%.\n\nOther is under 10%: the codes are usable. Two actions have the biggest leverage: a SMED round on the changeovers, and the labeller breakdowns.',
          },
          ask: ['r5', 'c1'],
        },
      ],
      said: 'What engineers say: “Nobody logs those jams, but the counter doesn’t lie: we’re missing an hour’s worth of parts every shift.”',
      recall: [
        {
          q: 'A machine stood still this week: 6 times 50 minutes for changeovers, 20 times 12 minutes for breakdowns and 4 times 30 minutes waiting for material. What cost the most production?',
          options: ['The breakdowns, because the machine stopped most often', 'The changeovers, because together they took longest', 'The waiting, because the operators stand still as well', 'The breakdowns, because they come as a surprise'],
          answer: 'The changeovers, because together they took longest',
          why: 'In a lost minute you make nothing, however often it happens. Changeovers cost 300 minutes, breakdowns 240 and waiting 120. In a Pareto chart, with bars from large to small, changeovers therefore stand on the left. That breakdowns come unexpectedly is annoying, but costs no extra minutes.',
        },
        {
          q: 'A Pareto chart puts causes in order from large to small. You want to see which cause of downtime costs the most production. What do you sort by?',
          hint: 'A stop of an hour and a stop of two minutes do not weigh the same. So what do you want to see?',
          options: ['The number of stops per cause', 'The date of the first report', 'The machine with the most operators', 'The minutes lost per cause'],
          answer: 'The minutes lost per cause',
          why: 'Lost time is what costs output. Many short stops can cost more time than one long one.',
        },
        {
          q: 'A machine ran 300 minutes at an ideal cycle time of 30 seconds per part, and the counter says 500 parts. At ideal speed those parts would have needed less than 300 minutes. Where did the difference go?',
          options: ['Planned breaks, which were already left out of the run time of 300 minutes', 'Changeovers and breakdowns, which the machine controller logs as stops', 'Micro-stops and slow running that were never written on the downtime list', 'Waiting for material, which the operators book on the downtime list'],
          answer: 'Micro-stops and slow running that were never written on the downtime list',
          why: 'Run time minus the time the parts needed at ideal speed (500 × 30 s = 250 minutes) is the speed loss: 50 minutes of short stops and slow running. They are too short to be logged as downtime, so they stay hidden.',
        },
        {
          q: 'In the downtime log, “other” is the biggest item, with 30% of the minutes. What do you do first?',
          options: ['Review and shorten the code list with the operators', 'Leave other out of the Pareto', 'Ask the operators to pick “other” less often', 'Buy a more expensive logging system that guesses the cause itself'],
          answer: 'Review and shorten the code list with the operators',
          why: 'If 30% is booked as other, the codes don’t match what really happens. Leaving it out hides the biggest item. If you only ask for less “other”, the minutes move to a wrong code.',
        },
        {
          q: 'A machine stops now and then. Later you want to see which cause costs the most time. What do you record at minimum for every stop?',
          options: ['The cause in free text; the rest follows from the plan', 'The start time, the duration, the machine and a reason code', 'The operator’s name and the cause in free text', 'The total length of the shift and the OEE'],
          answer: 'The start time, the duration, the machine and a reason code',
          why: 'With a fixed code and the duration you can add up the minutes per cause. In free text everyone writes something else, and then there is nothing to add up. The operator’s name says nothing about the cause.',
        },
        {
          q: 'A crew fills in a board every hour. From nine to ten it says: plan 100, made 60. The team leader wants to be able to step in today. What does he miss most on that board?',
          hint: 'You walk past the board and have ten seconds. What must you see to still be able to do something today?',
          options: ['The score of the line over this month', 'What made them 40 short in that hour', 'Who was working on the line that hour', 'How many were made in that hour yesterday'],
          answer: 'What made them 40 short in that hour',
          why: 'If it says “belt jams”, you can still fix that at ten o’clock. A monthly figure comes too late, and yesterday does not tell you what is going wrong now. Names make people afraid, and then the board soon stops being true. Such a board is called an hourly board.',
        },
      ],
      practice: [
        {
          q: 'You have a list of all the stops of a machine. You want to turn it into a chart that shows which cause costs the most time. In what order do you work?',
          kind: 'order',
          items: ['Add up the lost minutes per cause', 'Sort those totals, from many to few minutes', 'Draw the bars in that order, the biggest on the left', 'Draw a line above the bars that adds them up'],
          why: 'Without totals there is nothing to sort, and without an order you do not know where each bar goes. The line adds up the bars from left to right. It shows that a few causes cost most of the time. This is a Pareto chart.',
        },
        {
          q: 'You and a team are going to track why a machine stands still. What does each of these words mean?',
          kind: 'match',
          pairs: [
            ['Reason code', 'A fixed choice from a short list for a stop'],
            ['Pareto chart', 'Causes in order of minutes lost'],
            ['Micro-stop', 'A short jam that nobody writes down'],
            ['Hourly board', 'Plan, actual count and reason per hour'],
          ],
          why: 'With fixed causes you can add things up: in free text everyone writes something different. The chart then shows what costs the most minutes. Short jams are not on the list, so you only see them on the board, when there are fewer parts than planned.',
        },
      ],
      situation: {
        scene: 'At a dairy plant you get an Excel file with three months of downtime from the filling line. There are 60 reason codes, and “other” is the biggest at 30%. The team leader says: “See, it’s a bit of everything.”',
        ask: 'How do you turn this data into something the team can act on?',
        model: 'With 30% on other we don’t really know where the time goes. Shall we bring the codes down to about fifteen with two operators, in their own words? Then we log for two weeks again, make a Pareto by minutes, and tackle the top two. Meanwhile I can work out from the counter how much time is in micro-stops.',
        rubric: [
          'Sees that 30% on other means the codes are not working',
          'Proposes a short code list, together with the operators',
          'Makes a Pareto by minutes and picks the biggest causes',
        ],
      },
      sayIt: 'Explain to a team leader in 60 seconds how a downtime log and a Pareto help you find the biggest losses.',
      terms: [
        { term: 'Downtime log', def: 'A list of all stops with time, duration, machine and cause.' },
        { term: 'Reason code', def: 'A fixed choice from a short list to give a stop a cause.' },
        { term: 'Pareto chart', def: 'Causes in order of lost time, the biggest first, with the cumulative percentage.' },
        { term: 'Micro-stop', def: 'A short jam of under a few minutes that nobody writes down; you find it from the counter.' },
        { term: 'Hourly board', def: 'A board at the line with the plan, the actual count and the reason for any shortfall, per hour.' },
      ],
    },
    {
      id: 'eng.flow.teep',
      gist: 'OEE depends on what you count; fix one definition, and use TEEP to see the time outside the plan as well.',
      title: 'Defining OEE honestly, and TEEP',
      pre: [
        {
          q: 'Two plants have the same machine. The OEE shows how much good output it makes in planned time: 78% in plant A, 62% in plant B. The director wants B to learn from A. What do you check first?',
          options: ['What each of them counts as planned time', 'Which stops in plant B cost the most time', 'What the operators in plant A do differently', 'Whether 78% is within reach for plant B'],
          answer: 'What each of them counts as planned time',
          why: 'Perhaps plant A leaves changeovers out of the planned time and B counts them. Then A looks better, while the machines run equally well. So first compare the way of counting. After that it makes sense to look at stops and operators.',
        },
      ],
      parts: [
        {
          id: 'choices',
          title: 'The choices in OEE',
          teach: [
            'OEE (availability × performance × quality) depends on choices. The biggest: what counts in planned production time? Almost everyone leaves out breaks and “no orders”. Some plants put changeovers and planned maintenance inside, others outside.\n\nNeither is wrong, as long as you choose and stick to it. Write down an OEE definition: what falls inside and outside planned time, and which ideal cycle time applies per product.',
          ],
          why: [
            'The percentage is a ratio, and what you count in the denominator changes the outcome. Only with the same rules can two figures be compared.',
          ],
          simpler: [
            'Think of people comparing their monthly spending. When some count the rent and others do not, the rent-counters look far less thrifty. Only with the same rules is the comparison fair.',
          ],
          ask: ['r4'],
        },
        {
          id: 'ideal',
          title: 'The ideal cycle time',
          teach: [
            'The ideal cycle time is the second choice. Do you take the maker’s design speed, or the fastest time you have ever reached? A standard that is too slow makes performance look better than it is.\n\nA performance above 100% is the proof: the machine runs faster than its own “ideal” time. Then the fault is in the standard, not in the machine.',
          ],
          why: [
            'Performance is the actual speed divided by the ideal one. If the ideal is set too low, the result comes out too high, even above 100%, which cannot be.',
          ],
          simpler: [
            'Think of the sign with the maximum speed. When it shows nonsense, for instance a very low limit, everyone seems to drive too fast. Then the sign is wrong, not the drivers.',
          ],
          ask: ['r2'],
        },
        {
          id: 'teep',
          title: 'TEEP: the whole calendar',
          teach: [
            'TEEP (total effective equipment performance) looks at all the time in the calendar: TEEP = OEE × calendar utilisation. Calendar utilisation is planned time divided by all time; a week has 168 hours.\n\nExample from oee.com: 80 planned hours out of 168 is 47.6%. At 65% OEE the TEEP is 31%. TEEP shows how much capacity is still in nights and weekends, before you buy a machine.',
          ],
          why: [
            'OEE only looks at the hours you planned. TEEP sets next to it the hours in which the machine was not scheduled, so you see what stays unused.',
          ],
          simpler: [
            'Think of the shop that is closed in the evening and on Sundays. Even when the till is busy during opening hours, the rest of the week stays unused. You only see that when you look at the whole week.',
          ],
          model: { id: 'eng.flow.teep.teep', after: 0 },
          ask: ['r0', 'c0'],
        },
        {
          id: 'line',
          title: 'OEE of a line',
          teach: [
            'On a line with several machines in a row you don’t average the individual OEEs. You measure line OEE: the good output at the end of the line against the ideal cycle time of the bottleneck (the slowest machine).\n\nComparing plants is only fair with the same definition. Otherwise the plant that defines most cleverly wins, not the one that runs best.',
          ],
          why: [
            'The line only delivers what comes out at the end, and its pace is capped by the bottleneck. An average of separate machines says nothing about that.',
          ],
          simpler: [
            'Think of the baggage belt at the airport. What comes out at the end of the belt counts, not how busy each station was along the way. That is how you measure the line, at its end.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'shuffle',
          title: 'The quiet shift',
          teach: [
            'Experts argue whether changeovers belong inside planned time. Inside is stricter: OEE is lower, but every minute of SMED gain (faster changeover) shows. Outside looks better, but then changeovers hide.\n\nThe typical mistake is a quiet shift: leaving changeovers out for a month and OEE “improves” by 8 points. Sharp question: “Are changeovers inside or outside planned time, and since when?”',
          ],
          why: [
            'Take time out of the denominator and the result rises without a single part more. Improvement seems to exist, while nothing about the process has changed.',
          ],
          simpler: [
            'Think of the school report. Whoever drops the weak subjects from the average sees the grade rise without learning anything. The grade is higher, the knowledge is not.',
          ],
          example: {
            kind: 'faded',
            text: 'A packing machine runs two shifts, five days a week: 75 planned hours after breaks. A week has 168 hours. OEE is 60%.\n\nCalendar utilisation = 75 / 168 = 45%.',
            ask: 'What is the TEEP, and how many fully productive hours (good parts at ideal speed) does the machine reach per week?',
            reveal: 'TEEP = 0.60 × 0.45 = 27%. Fully productive: 0.60 × 75 = 45 hours, and 45 / 168 is also about 27%.\n\nSo for three quarters of the week the machine is not making good parts at full speed. There is capacity in a third shift (more calendar utilisation) and in a better OEE. Only when both are used up is a second machine on the table.',
          },
          ask: ['r1'],
        },
      ],
      said: 'What engineers say: “That 78% looks nice, but they leave changeovers outside planned time. By our definition they’re at 64%.”',
      recall: [
        {
          q: 'A machine runs very well by day, but stands still at night and at weekends. Its usual score, the OEE, looks at the planned hours and is high. A second score, the TEEP, looks at all hours. What extra does that show?',
          hint: 'A week has 168 hours. Which of those appear in one measure and not in the other?',
          options: ['How many bad parts it makes by day', 'How much more it could do in the empty hours', 'How fast it runs compared with its top speed', 'How long the changeovers take by day'],
          answer: 'How much more it could do in the empty hours',
          why: 'Bad parts, speed and changeovers are already in the usual score. The second also counts the 100 or more hours a week when nobody works. Useful before you buy a new machine: perhaps an extra shift is enough.',
        },
        {
          q: 'The OEE says how much good output a machine makes in its planned time. From now on a plant no longer counts changeovers as planned time. The OEE jumps from 62 to 74 percent. What do you tell the proud manager?',
          options: ['“Nice. Measure for another month to see whether it lasts.”', '“Fair enough: during a changeover the machine makes nothing.”', '“No extra part comes out, and changeover loss is now hidden.”', '“That cannot be: this should make the OEE go down.”'],
          answer: '“No extra part comes out, and changeover loss is now hidden.”',
          why: 'Not one more part comes out. You divide by less time, so the figure gets higher. If someone changes the machine over faster, that no longer shows either. A pretty figure then hides exactly where there is something to gain.',
        },
        {
          q: 'According to the standard sheet one part takes at least 12 seconds, so 1,500 parts can come out in 300 minutes. The counter says 1,650. What is the most likely explanation?',
          options: ['The crew was so good that other lines should copy it', 'The customer asks for less, so the line may go faster', 'The operators ran the machine too fast', 'The 12 seconds is wrong, so measure that time again'],
          answer: 'The 12 seconds is wrong, so measure that time again',
          why: 'Making more than is possible does not exist. So the sheet is too generous or outdated. All scores calculated with it, such as the OEE, then look too good. So first correct the standard, and only then draw conclusions about the crew.',
        },
        {
          q: 'Five machines stand in a row in one line. You want one score for the whole line: how much good output does it make of what was possible? What do you use?',
          options: ['The average of the five separate scores', 'What comes out good and the pace of the slowest', 'The score of the first machine, which feeds the rest', 'The lowest score of the five machines'],
          answer: 'What comes out good and the pace of the slowest',
          why: 'The customer only gets what comes out good at the end. And more than the slowest machine can handle can never come out. An average also counts machines with time to spare, so it says little about the line. This score is called the line OEE.',
        },
        {
          q: 'Three plants want to compare the score of their machines: how much good output do they make, compared with what was possible in the planned time? Which agreements must they make first? Select all that apply.',
          kind: 'all',
          options: ['Who passes on the figures per plant', 'Which hours count as planned time', 'How much profit a machine must make', 'Whether changeovers and breaks fall outside that time', 'What the fastest possible time per product is'],
          answers: ['Which hours count as planned time', 'Whether changeovers and breaks fall outside that time', 'What the fastest possible time per product is'],
          why: 'The score divides what was made well by what was possible. What was possible depends on the time and the speed you use. If everyone chooses those differently, you compare apples with oranges. The score is called OEE.',
        },
      ],
      practice: [
        {
          q: 'A plant wants to know how well it uses its machines. Four colleagues each ask a different question. Which measure gives the answer?',
          kind: 'match',
          pairs: [
            ['TEEP', '“Can we make more at night, or do we need another machine?”'],
            ['Calendar utilisation', '“What share of the week is this machine on the schedule?”'],
            ['Line OEE', '“How much good output comes from the whole row of machines?”'],
            ['Ideal cycle time', '“How fast can one part be made if all goes well?”'],
          ],
          why: 'TEEP looks at all hours, so also at nights and weekends where there is still room. Calendar utilisation only says what is planned, not how well it runs. For a row of machines, what counts is what comes out good at the end. And the fastest time per part is the yardstick for speed.',
        },
        {
          q: 'TEEP shows what a machine achieves out of all hours in the week, nights and weekend included. You want to know it before you buy a machine. Put the steps in the right order.',
          kind: 'order',
          items: ['Look up in the shift plan how many hours a week are planned', 'Divide those hours by 168: that is the calendar utilisation', 'Multiply that calendar utilisation by the OEE: that is the TEEP', 'See from the TEEP whether extra hours save a new machine'],
          why: 'A week has 168 hours. Calendar utilisation is the share of them that is planned, and OEE says what the machine achieves in that time. Together they give the TEEP. If it is low, there is still capacity in nights and weekends.',
        },
      ],
      situation: {
        scene: 'You are doing a benchmark for the operations director of a group with two plants. The Netherlands reports 78% OEE on the packing lines, Poland 62%. The director wants to send the Polish team to the Netherlands for a week to learn.',
        ask: 'What do you ask before the trip is booked?',
        model: 'Good idea to learn from each other, but first I want to be sure we measure the same thing. Are changeovers inside planned time at both? Which ideal cycle time do they use per product, the design speed or something slower? And do they measure at the end of the line or per machine? If I recalculate both with one definition, we’ll know whether the gap is real.',
        rubric: [
          'Asks what falls inside and outside planned time',
          'Asks which ideal cycle time both plants use',
          'Proposes recalculating both with one definition',
        ],
      },
      sayIt: 'Explain to a director in 60 seconds why two OEE figures can’t be compared without the same definition, and what TEEP adds.',
      terms: [
        { term: 'OEE definition', def: 'The fixed rules: what falls inside and outside planned time, and which ideal cycle time applies.' },
        { term: 'TEEP', def: 'Total effective equipment performance: OEE × calendar utilisation, measured against all time.' },
        { term: 'Calendar utilisation', def: 'Planned production time divided by all time; a week has 168 hours.' },
        { term: 'Line OEE', def: 'The OEE of a whole line: good output at the end against the ideal cycle time of the bottleneck.' },
      ],
    },
    {
      id: 'eng.flow.oeecase',
      gist: 'One OEE point is planned time times ideal rate times one percent; on the bottleneck that is hidden capacity you can put in euros.',
      title: 'From OEE points to capacity and money',
      pre: [
        {
          q: 'A machine is planned for 100 hours a week and can make 30 parts an hour at full speed. Part of that is lost. How many good parts per week do you gain if you win back 1% of that maximum?',
          options: ['3 parts per week', '300 parts per week', '100 parts per week', '30 parts per week'],
          answer: '30 parts per week',
          why: '100 hours times 30 parts is at most 3,000 parts per week. One per cent of that is 30. That is how you turn a score into something you can sell. Such a step of one per cent is called an OEE point.',
        },
      ],
      parts: [
        {
          id: 'point',
          title: 'What is an OEE point worth?',
          teach: [
            'One OEE point is one percentage point of OEE. What it is worth: planned time × ideal speed × 1%.\n\nExample: a machine with 75 planned hours per week and an ideal speed of 60 parts per hour could in theory make 4,500 parts. One OEE point is then 45 good parts per week. If the machine is the bottleneck and each part brings €20 of throughput (price minus material), that is €900 per week.',
          ],
          why: [
            'A percent of the theoretical maximum is what you gain when OEE rises a point. The larger the planned time and the speed, the more a point is worth.',
          ],
          simpler: [
            'Think of the savings interest. A percentage point extra interest is a lot of money on a large balance and little on a small balance. So the balance decides what that point is worth.',
          ],
          ask: ['r4'],
        },
        {
          id: 'invest',
          title: 'OEE against investment',
          teach: [
            'Put it next to an investment. From 60% to 70% OEE is 70 / 60 = 1.17: almost 17% more output, roughly a sixth of a machine.\n\nThat is hidden capacity: output you already pay for but don’t get. A new machine often costs a considerable sum, plus space and people. OEE points are not free, but the first ones are usually cheaper than steel.',
          ],
          why: [
            'You pay for the hours, the staff and the energy anyway, even when the machine runs poorly. A higher OEE gets more output out of what is already paid for.',
          ],
          simpler: [
            'Think of insulating the house before you buy solar panels. You win back the energy you already pay for and lose through the gaps. Only then does new generation pay off.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'money',
          title: 'Where is the money?',
          teach: [
            'Watch where the money is. Only on the bottleneck, with sold orders, do OEE points become extra sales. On a machine with spare capacity, a higher OEE means fewer hours needed: less overtime, or one shift fewer.\n\nThat is money too, but in costs, not in sales. Anyone who mixes up the two promises management sales that never come.',
          ],
          why: [
            'Extra sales need the plant to sell more, and that is only possible when the bottleneck makes more. Elsewhere a faster machine just stands idle sooner.',
          ],
          simpler: [
            'Think of dental practices. When the waiting room is full, working faster brings extra patients. When the waiting room is empty, it only means finishing earlier.',
          ],
          ask: ['r0', 'r2'],
        },
        {
          id: 'where',
          title: 'Where to start, and the game',
          teach: [
            'Where do you start? A loss tree splits the lost time from planned time down to the causes: first availability, performance and quality, then per cause from the Pareto. Take the biggest branch: changeovers with SMED, breakdowns with maintenance, micro-stops with small technical fixes.\n\nSet a target against your own baseline: the OEE measured before you start, with a fixed definition. The familiar “world class” figure of 85% is a reference point from the TPM literature, not a norm for every machine.',
            'An OEE target for people soon becomes a game with definitions: changeovers outside planned time, a slower ideal cycle time. The figure rises, output doesn’t.\n\nThat is why good managers look at good parts and the biggest loss branch, not just the percentage. Sharp question: “What is one OEE point on this machine worth, in parts and in euros, and is it the bottleneck?”',
          ],
          why: [
            'The biggest branch holds the most lost time, so improving there pays most. Your own baseline with a fixed definition makes sure a gain is a real gain.',
            'Anyone judged on a percentage can also raise it by changing the definition. Good parts are harder to bend.',
          ],
          simpler: [
            'Think of clearing the attic. You begin at the biggest pile, because that wins the most space, and you know beforehand how full everything stood.',
            'Think of the game console that awards points for the number of moves. Players start counting moves instead of winning. The scoreboard rises, the game does not get better.',
          ],
          example: {
            kind: 'faded',
            text: 'A press is the bottleneck: 120 planned hours per week, ideal speed 50 parts per hour. In theory 6,000 parts per week. OEE is 55%, so 3,300 good parts. Each part brings €12 of throughput and everything is sold.\n\nThe team aims for 65% OEE, mainly through faster changeovers and fewer breakdowns.',
            ask: 'How many extra parts per week is that, by what percentage does output rise, and what does it bring in per week?',
            reveal: '10 points × 60 parts per point = 600 extra parts per week; 600 / 3,300 = 18%. Throughput: 600 × €12 = €7,200 per week.\n\nPut that next to a second press. And check first whether the customers really want those 600 parts.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What engineers say: “Ten OEE points on the press is a sixth of a machine. You can’t buy that for the price of a SMED workshop and a maintenance plan.”',
      recall: [
        {
          q: 'Thanks to fewer hiccups a machine has been able to make 32 more good parts a week for months. A colleague multiplies that by the selling price and calls it extra revenue. What do you check first?',
          options: ['Whether the selling price has stayed the same this year', 'Whether orders in the plant were waiting for this machine', 'Whether the hiccups might come back again', 'Whether the material cost has already been deducted'],
          answer: 'Whether orders in the plant were waiting for this machine',
          why: 'Only if this machine held up the rest and orders were waiting do you sell the extra parts. Otherwise you make the same orders in fewer hours: that saves cost, but is not revenue. You deduct material to know what the extra revenue really earns. That is the step after this.',
        },
        {
          q: 'Of everything a machine could make in its planned time, 50% used to come out as good parts. Now it is 60%, in the same time. How many more good parts is that?',
          options: ['About a fifth more', 'About 10% more', 'About 60% more', 'As many good parts as before'],
          answer: 'About a fifth more',
          why: 'Say 1,000 parts are possible. First you got 500, now 600. That is 100 more on top of 500: a fifth, so 20%. The figure rose by 10 points, but the number of parts rose faster. This figure is called the OEE.',
        },
        {
          q: 'A machine has time to spare: it can easily handle what the customer asks. Thanks to fewer breakdowns it now makes more good parts per hour. The customer orders no more than before. What does the improvement bring?',
          options: ['Fewer hours: the same orders are done sooner', 'More sales: more parts are sold', 'Nothing: this machine already had enough time', 'A higher price: the parts are better'],
          answer: 'Fewer hours: the same orders are done sooner',
          why: 'Making more is pointless if nobody buys it. But the work is finished sooner, and you can use those hours for maintenance, another product or fewer shifts. If this machine had been the slowest and customers were waiting, it would have brought more sales.',
        },
        {
          q: 'The OEE is a score for how much good output a machine makes in its planned time. In a plant the machines and products differ a lot, and so do the causes of lost time. Which target for next year is the best?',
          options: ['The machines together go to 85%, because that counts as world class', 'The machines each go up five points, so that it is fair', 'The machines each tackle their biggest loss, from their own score', 'The machines go to the score of the best machine in the plant'],
          answer: 'The machines each tackle their biggest loss, from their own score',
          why: 'A machine that is changed over often cannot reach the same as one that makes the same thing for weeks. So start from its own score and its biggest loss. Five points more seems fair, but is easy for one and out of reach for another. One score for all only fits equal machines and products.',
        },
        {
          q: 'Suppose the OEE of a machine, its score in per cent, goes up by one point. What decides how many extra good parts per week that yields?',
          options: ['The cost price of the machine', 'Planned time × ideal speed × 1%', 'The number of operators making the parts per week', 'The OEE of the best machine in the plant'],
          answer: 'Planned time × ideal speed × 1%',
          why: 'Planned time times ideal speed is the most the machine can make. One OEE point is 1% of that. If it can make 10,000 in a week, a point brings 100 extra good parts.',
        },
      ],
      practice: [
        {
          q: 'A machine reaches 55% of what it could do in its planned time: its OEE. You are explaining to a director what can be gained. What does each term mean?',
          kind: 'match',
          pairs: [
            ['OEE point', 'A step from 55 to 56%'],
            ['Hidden capacity', 'What more the machine can do without buying anything'],
            ['Loss tree', 'A diagram that splits lost time down to its causes'],
            ['Baseline', 'The 55% of today, to compare with later'],
          ],
          why: 'You start with today’s score, or you cannot show later what was gained. The diagram shows where the time goes. And with steps of one point you convert to parts, so that a director sees what it is worth.',
        },
        {
          q: 'You know where a machine loses its time: on changeovers, on breakdowns and on short hiccups. Now you pick an approach per loss that makes the loss itself smaller. Which pairs are right? Select all that apply.',
          kind: 'all',
          options: ['Changeovers: prepare more while the machine runs', 'Breakdowns: stop counting them in the figure', 'Breakdowns: better maintenance, on time', 'Changeovers: buy a second machine', 'Short hiccups: small technical changes'],
          answers: ['Changeovers: prepare more while the machine runs', 'Breakdowns: better maintenance, on time', 'Short hiccups: small technical changes'],
          why: 'Another figure on paper does not remove a breakdown. A second machine costs a lot of money while the first still wastes time. The other three tackle the cause. Preparing while running is part of SMED, an approach for faster changeovers.',
        },
      ],
      situation: {
        scene: 'The plant director of a plastics processor wants to buy a second injection moulding machine for €350,000. The current machine is the bottleneck and runs at 58% OEE. He asks you, as a junior consultant, to check the business case.',
        ask: 'What do you put next to that investment?',
        model: 'May I first work out what the OEE points on this machine are worth? Each point is planned time times ideal speed times 1%, and because it is the bottleneck, that becomes sales. From 58% to 68% is about 17% more output. If the loss tree shows that changeovers and breakdowns are the biggest branches, a SMED round and a maintenance plan may be cheaper. And then we’ll know better whether that second machine is needed.',
        rubric: [
          'Works out what an OEE point brings in parts and money',
          'Compares the OEE gain with the capacity of an extra machine',
          'Uses the loss tree to choose where to start',
        ],
      },
      sayIt: 'Explain to a plant director in 60 seconds how you turn OEE points into capacity and money, and when a new machine is still needed.',
      terms: [
        { term: 'OEE point', def: 'One percentage point of OEE; worth planned time × ideal speed × 1%.' },
        { term: 'Hidden capacity', def: 'Output you already pay for in hours and machines, but lose to stops, slowness and scrap.' },
        { term: 'Loss tree', def: 'A tree that splits lost time from availability, performance and quality down to the causes.' },
        { term: 'Baseline', def: 'The value measured before you start improving, with a fixed definition.' },
      ],
    },
    {
      id: 'eng.flow.changeover',
      gist: 'Changeover runs from the last good A to the first good B; SMED does as much of it as possible while the machine runs.',
      title: 'Changeover and SMED',
      pre: [
        {
          q: 'A changeover (switching a machine from one product to the next) takes 60 minutes. How much of that can typically be cut just by doing preparation while the machine still runs, with no investment?',
          options: ['Often 30 to 50%', 'About 70 to 80%', 'About 5%', 'Nearly the entire time'],
          answer: 'Often 30 to 50%',
          why: 'Fetching tools, moulds and paperwork during the stop is common, and easy to move to before the stop.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'What counts as changeover',
          teach: [
            'A changeover, also called a setup, is switching a machine from product A to product B: other tools, other settings, other material. Changeover time runs from the last good part of A to the first good part of B at full speed.\n\nSo it includes the trial runs and adjustments at the end, and that is where much of the hidden time sits. On a press or moulding machine it easily takes an hour or more.',
          ],
          why: [
            'The machine only earns again when good parts come out at full speed. Everything before that, including trial parts and adjusting, is still changeover.',
          ],
          simpler: [
            'Think of the pit stop in motor racing. The time runs from the moment the car stops until the car is back at full speed. Measuring only the tyre change would look far too good.',
          ],
          ask: ['r2'],
        },
        {
          id: 'internal',
          title: 'Internal and external work',
          teach: [
            'Internal work can only be done with the machine stopped: swapping the die (the shaped tool that forms the part; in plastics it is called a mould). External work can be done while the machine still runs: fetching the next die, preheating it, preparing tools and paperwork.\n\nIn most plants a big part of the stop is external work done at the wrong moment: people walking to find a crane, a clamp or the setting sheet (the sheet with the right machine settings for each product).',
          ],
          why: [
            'External work does not need the stopped machine, so it can be done beforehand. Every minute of it that still falls inside the stop lengthens the standstill for no reason.',
          ],
          simpler: [
            'Think of the dinner with guests. Laying the table can be done while the guests are still on their way. Serving the food can only start when they are there. Doing everything at the door keeps everyone waiting.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'smed',
          title: 'SMED in steps',
          teach: [
            'SMED (single-minute exchange of die) aims for changeovers under 10 minutes, a single digit of minutes. Shigeo Shingo worked out the approach from the 1950s on, in plants such as Mazda and Toyota.\n\nThe steps: film a changeover and list every step; mark each step internal or external; move external work out of the stop; convert internal to external (preheat moulds, preset tools away from the machine); then streamline what is left, for example quick clamps instead of bolts.',
          ],
          why: [
            'Each step removes a different kind of time from the standstill. First make visible what happens, then move work to before the stop, and only then make the remaining work faster.',
          ],
          simpler: [
            'Think of the refit of a shop at night. Everything that can be done beforehand is done during the day, so the shop is closed as briefly as possible. Only then do you speed up the work in the night itself.',
          ],
          model: { id: 'eng.flow.changeover.smed', after: 0 },
          ask: ['r1', 'c0'],
        },
        {
          id: 'adjust',
          title: 'Adjusting: the biggest drain',
          teach: [
            'Adjustment is the killer: trial and tweak is often half of a changeover.\n\nThe engineering fix is fixed locators (stops the tool slides against), pins, standard die heights and setting sheets, so the setting is right the first time. Needing to adjust is a sign the setting isn’t defined. Sharp question on the floor: “How many trial parts before the first good one, and why?”',
          ],
          why: [
            'When the good setting is not fixed, you have to search for it with trial parts. A fixed locator or pin fixes the setting, so searching is no longer needed.',
          ],
          simpler: [
            'Think of tuning the radio station. Turning, listening and turning back takes time. With the knob that clicks onto the station, you are on it straight away.',
          ],
          ask: ['r4'],
        },
        {
          id: 'batch',
          title: 'Changeover and batch size',
          teach: [
            'Then the batch size trade-off. Batch size is how many parts you make between two changeovers. Average stock is roughly half a batch. With long changeovers, planners run big batches to lose less time, and stock and lead time grow.\n\nHalve the changeover and you can halve the batch at the same lost time, halving stock. Or keep the batch and gain capacity, which only pays off at the bottleneck (the slowest step).',
          ],
          why: [
            'Each batch costs changeover time, so with long changeovers you prefer many parts per run. When changeovers get shorter you can switch more often and less stock sits around.',
          ],
          simpler: [
            'Think of the grocery shopping. When the shop is close, you buy little per visit. When the shop is far away, you buy a big stock all together. The shorter the trip, the smaller the stock at home.',
          ],
          example: {
            kind: 'worked',
            text: 'Injection moulding (pressing molten plastic into a mould), mould change 90 minutes. The video shows: 25 minutes fetching mould, crane and tools; 15 minutes connecting cooling water; 20 minutes heating the mould; 30 minutes of trial shots (test parts until they are right).\n\nFetching everything beforehand removes 25 minutes. Preheating the mould on a separate heating station removes 20. Quick couplings (click-on hose connectors) take the water from 15 to 5 minutes.\n\nNew changeover: 5 + 30 = 35 minutes. With 4 changeovers a day that frees 4 × 55 = 220 minutes per day.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “Half our changeover is waiting for the forklift with the next mould. That’s external work done internally.”',
      recall: [
        {
          q: 'You are changing a press over from one product to another. SMED, an approach for doing that faster, splits the work into internal and external work. Which of these jobs is external?',
          options: ['Unbolting the old die', 'Preheating the next die on a separate station', 'Trial shots until the first parts come out good again', 'Swapping the clamping plates'],
          answer: 'Preheating the next die on a separate station',
          why: 'External work can be done while the machine is still making the previous product, such as preheating on a separate station. Unbolting, swapping clamping plates and trial shots need a press that is out of production: that is internal work.',
        },
        {
          q: 'A team wants to change a machine over faster. It has filmed a 50-minute changeover and put each action on a list. What is the best next step?',
          options: ['Replace bolts with quick clamps', 'Ask the people to work faster', 'Check for each action whether the machine must stand still for it', 'Leave the changeover to the next shift from now on'],
          answer: 'Check for each action whether the machine must stand still for it',
          hint: 'Which step costs nothing and shows where the gain is?',
          why: 'What can be done while the machine runs, you take out of the standstill: free gain. For that you first need to know which actions those are. Quick clamps are good too, but cost money and come later. If the machine must stop it is internal work, otherwise external.',
        },
        {
          q: 'A machine makes product A and is changed over to product B. Which time counts as the changeover time?',
          hint: 'Suppose you only count the time to swap the tool. Which lost time would you miss then?',
          options: ['The time it takes to swap the tooling itself', 'From the last good A to the first good B at full speed', 'The time until the machine runs again, even without good parts', 'The time in which the operator has tools in his hands'],
          answer: 'From the last good A to the first good B at full speed',
          why: 'Trial runs and adjusting at the end are included, because only after them does the machine make good parts at full speed again.',
        },
        {
          q: 'A machine is changed over in turn for two products. That changeover now takes half as long. Why can the stock in the warehouse then come down?',
          options: ['You need fewer operators for the changeover', 'The machine runs faster when it is working', 'There are fewer bad parts per batch', 'You can switch more often and make less each time'],
          answer: 'You can switch more often and make less each time',
          why: 'Of the product whose turn it is not, there must be enough in stock until next time. If you switch more often, that is sooner and less has to be kept. It does not cost more time, because each switch has become shorter.',
        },
        {
          q: 'A crew changes a machine over to another product. The right settings are not written down anywhere. What then usually takes the most time?',
          options: ['Fetching the tools from the cabinet', 'Connecting hoses and cables', 'Trial and tweak until it is right', 'Cleaning the machine'],
          answer: 'Trial and tweak until it is right',
          why: 'Without a fixed setting the crew makes a test piece, measures it, adjusts something and starts again. That is often half of the changeover. Record the right setting and much of that falls away. Fetching tools takes time too, but usually less.',
        },
      ],
      practice: [
        {
          q: 'A machine stands still while a team changes it over for another product. Which ideas make that standstill shorter? Select all that apply.',
          kind: 'all',
          options: ['Laying out the tools before the machine stops', 'Running bigger batches, so you change over less often', 'Adapting a job so it can be done while the machine runs', 'An extra trial run at the end, to be safe', 'Using quick clamps instead of bolts'],
          answers: ['Laying out the tools before the machine stops', 'Adapting a job so it can be done while the machine runs', 'Using quick clamps instead of bolts'],
          why: 'Anything that can be done while the machine is still running, you take out of the standstill. What is left you make faster. This approach is called SMED. With bigger batches you change over less often, but one changeover still takes just as long.',
        },
        {
          q: 'A team is going to shorten the time it takes to change a machine over to another product. What does each of these words mean?',
          kind: 'match',
          pairs: [
            ['Internal work', 'Can only be done with the machine stopped'],
            ['External work', 'Can be done while the machine still runs'],
            ['Setting sheet', 'Sheet with the right settings per product'],
            ['Fixed locator', 'What the tool slides against'],
          ],
          why: 'The more internal work you turn into external work, the shorter the machine stands still. The setting sheet and the fixed locator help with what is left: you do not have to search for the right position, so you need fewer trial parts.',
        },
      ],
      situation: {
        scene: 'You’re at a packaging plant. Planning wants bigger batches because changeovers take 2 hours. Sales complains about long delivery times, and the warehouse is full.',
        ask: 'What do you propose before the batch size goes up?',
        model: 'Before we lock in bigger batches, can we film one changeover and split it into internal and external work? If we get 2 hours down to 1, we can run twice as many smaller batches for the same lost time: less stock and shorter delivery times. And is this line the bottleneck? If not, extra changeovers there cost almost nothing.',
        rubric: [
          'Proposes measuring a real changeover and splitting internal from external',
          'Links changeover time to batch size, stock and lead time',
          'Checks whether the line is the bottleneck',
        ],
      },
      sayIt: 'Explain SMED and the batch size trade-off to a planner in 60 seconds.',
      terms: [
        { term: 'Changeover', def: 'Switching a machine to another product; timed from the last good part of A to the first good part of B at full speed.' },
        { term: 'Internal work', def: 'Changeover work that needs the machine stopped.' },
        { term: 'External work', def: 'Changeover work that can be done while the machine still runs.' },
        { term: 'Die', def: 'The shaped tool that forms the part; in plastics called a mould.' },
        { term: 'SMED', def: 'Single-minute exchange of die: a method to cut changeover time, ideally to under 10 minutes.' },
        { term: 'Batch size', def: 'The number of parts made between two changeovers.' },
      ],
    },
    {
      id: 'eng.flow.smed',
      gist: 'A SMED workshop films one whole changeover, splits every step into internal and external, and moves the external work before the stop.',
      title: 'A SMED workshop on the floor',
      pre: [
        {
          q: 'One person took 30 minutes to change over a machine. From now on two people do it together, so the machine stands still for less time. How much working time does that cost the two of them together?',
          options: ['Half, because they share the work', 'Double, because there are two people', 'About the same, or a little more', 'Almost nothing, because the machine stops for less time'],
          answer: 'About the same, or a little more',
          why: 'Two people for 15 minutes is also 30 minutes together, plus some consulting. So the work does not get less. The gain is that the machine runs again sooner, and on a busy machine that is worth much more.',
        },
      ],
      parts: [
        {
          id: 'pick',
          title: 'Choose and film',
          teach: [
            'A SMED workshop starts with a choice: the machine where changeovers cost most, usually the bottleneck or the machine with the most changeovers. The team: the operator, the setter (who rebuilds the machine), someone from maintenance and a facilitator.\n\nYou film one whole changeover, from the last good product to the first good product of the next order. Film the process, not the person, and say so out loud beforehand. People underestimate their own searching and walking; the video shows every step.',
          ],
          why: [
            'On the bottleneck or the machine with the most changeovers, every minute gained pays most. Film the process and not the person, and the talk is about the method, not about blame.',
          ],
          simpler: [
            'Think of the football coach who replays the match video. The coach starts with the phase where most goals were conceded, and looks at how the team played, not at who was to blame.',
          ],
          ask: ['r3'],
        },
        {
          id: 'analyse',
          title: 'Watch together and draw',
          teach: [
            'Then you watch the video together. In a changeover analysis you write down every step with its start and end time, and whether it is internal (machine must stop) or external (can happen while it runs). The external steps are the ones you can move to before the stop.\n\nAlso draw the walking route on a floor plan: a spaghetti diagram. A setter who walks 400 metres for one changeover is no exception; every line on the drawing is time without the machine running.',
          ],
          why: [
            'Whoever does the work barely notices their own searching and walking time. Putting every step with its time and every route on paper makes visible what stays invisible otherwise.',
          ],
          simpler: [
            'Think of the GPS track of the bike ride. On the map you see where you took a detour, though you did not notice it while cycling. Only then do you know where time was lost.',
          ],
          ask: ['r1'],
        },
        {
          id: 'quick',
          title: 'Quick gain: external beforehand',
          teach: [
            'The quick gains come from moving external work to before the stop. A checklist of what must be ready. A changeover cart with all tools, clamps and the setting sheet in fixed places. The next die already at the machine.\n\nParallel working, two people at once on the internal work, shortens the downtime but not the labour hours. Do it on the bottleneck, where every minute of downtime costs output.',
          ],
          why: [
            'Work that can be done beforehand does not need to stop the machine. Parallel working splits the internal work, but that needs coordination, so the downtime falls by less than half.',
          ],
          simpler: [
            'Think of the scene change in the theatre. The next props are already waiting behind the curtain and all tools lie in fixed places. Then the change is over in no time.',
          ],
          ask: ['r0'],
        },
        {
          id: 'standard',
          title: 'Fix the standard',
          teach: [
            'Capture the new way of working in a standard changeover sheet: the steps in order, who does what, and the target time. Measure the next changeovers and put the time on the board at the line.\n\nIn a first round, 30 to 50% shorter is a commonly reported result, with no investment. After that it gets more technical: quick clamps, fixed stops, presetting away from the machine.',
          ],
          why: [
            'Without written steps everyone falls back on their own habits. A measured target time on the board shows straight away when the changeover takes longer again.',
          ],
          simpler: [
            'Think of the pilot’s checklist before take-off. Every step is in order, so nobody has to rely on memory. Whoever deviates is seen straight away.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'trap',
          title: 'Trap and resistance',
          teach: [
            'The best-known trap: the workshop gain fades within a few months, because nobody owns the standard and the changeover cart goes empty.\n\nResistance is normal too. A setter with twenty years of changeovers can feel the camera is there to prove they are too slow. Let the setter point out the waste in the video. Sharp question: “Who owns the standard changeover sheet, and when do we measure the next five changeovers?”',
          ],
          why: [
            'A new way of working only survives if someone guards and maintains it. Whoever spots the waste themselves does not feel judged and so helps with the improvement.',
          ],
          simpler: [
            'Think of the shared fridge at work. After a big clean-up it stays tidy for a while, but without someone who owns it the old mess is back within weeks. With a fixed person and a fixed day, it stays clean.',
          ],
          example: {
            kind: 'worked',
            text: 'A press brake (a press that bends sheet) has a 48-minute changeover. The video shows: 12 minutes looking for and fetching tools, 4 minutes loading the program, 16 minutes changing tools, 16 minutes test bending and measuring.\n\nThe searching moves to before the stop with a changeover cart: 12 minutes external. Loading the program can happen while the previous order is still running: 4 minutes external. With a fixed angle measurement and the right settings from last time, test bending drops from 16 to 12 minutes.\n\nNew changeover: 16 + 12 = 28 minutes, 20 minutes (42%) shorter. At 3 changeovers a day that is an hour a day back.',
          },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'What engineers say: “For twelve minutes of the changeover he was walking around with a clamp in his hand. With the changeover cart that’s gone.”',
      recall: [
        {
          q: 'A machine stands still for 30 minutes while one person changes it over. From now on two people do it together. They do have to consult for a few minutes. How long does the machine then stand still?',
          options: ['Shorter, but more than 15 minutes, because of the consulting', '15 minutes, because two people split the work', 'Again 30 minutes, because the work is the same', 'Longer than 30 minutes, because consulting costs more than it brings'],
          answer: 'Shorter, but more than 15 minutes, because of the consulting',
          why: 'You split the work itself: 15 minutes each. If consulting takes 4 minutes, the machine stands still for 19 minutes. That is a lot shorter, but not half. So do not count on a neat halving when you add people.',
        },
        {
          q: 'A team writes down what happens while a machine stands still to be changed over. Part of that work could also be done while it is still running, such as fetching tools. What do you do with that part?',
          options: ['Delete that part, because it is superfluous', 'Have two people do that part together during the stop', 'Do that part beforehand, so the stop gets shorter', 'Do that part at the end of the stop, if there is time left'],
          answer: 'Do that part beforehand, so the stop gets shorter',
          why: 'The machine does not have to wait for this work, so you take it out of the standstill. This is called external work. Same with a hockey substitution: you stand ready at the halfway line, mouthguard in and stick in hand. Anyone still looking for their shin pads is too late.',
        },
        {
          q: 'A team has made a machine changeover a good deal shorter. What makes sure that gain lasts?',
          options: ['A second workshop in a year’s time', 'Keeping the video safe as training for new people', 'A bonus for fast changeovers', 'A fixed method with an owner and a measured time'],
          answer: 'A fixed method with an owner and a measured time',
          why: 'Without a fixed method everyone goes back to their own way after a while. The measured time shows that it is getting slower, and the owner then does something about it. A bonus rewards haste, and a video alone keeps nobody on track.',
        },
        {
          q: 'You want to make a machine changeover shorter. Why do you film it, instead of asking the setter how it goes?',
          options: ['So you can assess the setter later', 'People underestimate searching and walking; the video shows every step', 'The customer requires a video of every changeover at every single audit', 'A video is quicker than a conversation'],
          answer: 'People underestimate searching and walking; the video shows every step',
          why: 'Someone who is busy does not notice walking to the cupboard three times. On the video you can play back every step and write down the time. Film the work and not the person: whoever feels judged works differently from normal.',
        },
        {
          q: 'A team brought a machine changeover from 48 to 28 minutes, with a fixed way of working and a cart of tools. Which signs warn that it is about to get slower again? Select all that apply.',
          kind: 'all',
          options: ['Nobody is responsible for the fixed way of working', 'Someone in the team thinks of a next improvement', 'Tools go missing from the cart', 'The things for the next changeover are laid out beforehand', 'The changeover times are no longer written down'],
          answers: ['Nobody is responsible for the fixed way of working', 'Tools go missing from the cart', 'The changeover times are no longer written down'],
          why: 'Without measuring, nobody notices when it becomes 30 or 35 minutes. Without someone watching over it, the cart stays empty and everyone starts searching again. New ideas and things laid out ready show that the way of working is alive.',
        },
      ],
      practice: [
        {
          q: 'A team now prepares the changeover of a machine better. Without spending money it already takes 40% less time. What is usually the next step to make it even shorter?',
          options: ['Filming the same changeover again with another team', 'Engineering: quick clamps and fixed positions', 'Giving a bonus for the fastest changeover', 'Running longer batches, so you change over less often'],
          answer: 'Engineering: quick clamps and fixed positions',
          why: 'What could be prepared is now prepared. The rest really has to be done on the stopped machine, so you make that work itself faster. Longer batches do not make a changeover shorter, and a bonus invites mistakes.',
        },
        {
          q: 'You are helping a team shorten a machine changeover. What do they mean by each of these aids?',
          kind: 'match',
          pairs: [
            ['Changeover analysis', 'Every step with its time, internal or external'],
            ['Spaghetti diagram', 'The walking route on a floor plan'],
            ['Changeover cart', 'Tools and setting sheet in fixed places'],
            ['Standard changeover sheet', 'Steps, who does what and the target time'],
          ],
          why: 'The analysis shows which steps take time, and the drawing how much someone walks. The cart puts an end to searching. Without a written way of working, everyone is back to their own way after a month.',
        },
      ],
      situation: {
        scene: 'You are facilitating your first SMED workshop at a maker of plastic packaging. The experienced setter says: “I already do it as fast as I can, and I don’t want to be filmed.”',
        ask: 'What do you say to bring him on board?',
        model: 'I understand, and I believe you work fast. We are not filming to judge you, but the changeover: the searching, the walking, the waiting for the forklift. You know best where it pinches. May I suggest that you pause the video later and point out what could be better? Whatever we agree, we write down together, and you own it.',
        rubric: [
          'Takes the concern seriously and acknowledges his skill',
          'Explains that it is about the process, not the person',
          'Gives him an active role and ownership of the standard',
        ],
      },
      sayIt: 'Explain to a setter in 60 seconds how a SMED workshop works and what is in it for him.',
      terms: [
        { term: 'Changeover analysis', def: 'Every step of a changeover with its time, marked as internal or external.' },
        { term: 'Spaghetti diagram', def: 'A person’s walking route, drawn on a floor plan.' },
        { term: 'Changeover cart', def: 'A cart with all tools and material for a changeover in fixed places.' },
        { term: 'Parallel working', def: 'Two people at once on the internal work: shorter downtime, not fewer labour hours.' },
        { term: 'Standard changeover sheet', def: 'The fixed steps, division of tasks and target time of a changeover.' },
      ],
    },
    {
      id: 'eng.flow.batch',
      gist: 'The right batch size weighs setup cost against holding cost; the EOQ formula gives a starting point, shorter changeovers make small batches cheap.',
      title: 'The right batch size',
      pre: [
        {
          q: 'How many parts do you make in a row? The best batch follows the square root of the changeover cost. One changeover now costs half as much, and the square root of 0.5 is about 0.7. What happens to the best batch?',
          options: ['The batch gets half as big', 'The batch gets about 30% smaller', 'The batch gets twice as big', 'The batch stays the same size'],
          answer: 'The batch gets about 30% smaller',
          why: 'The new batch is 0.7 times the old one, so 30% smaller. You need to spread the changeover over fewer parts, because it is cheaper. Because of the square root, the batch does come down less quickly than the cost.',
        },
      ],
      parts: [
        {
          id: 'costs',
          title: 'Two costs pull against each other',
          teach: [
            'With batch size (the number of parts between two changeovers) two costs pull against each other. Setup cost: what each changeover costs in hours, start-up scrap and lost output. Big batches mean fewer changeovers.\n\nHolding cost: what a part in stock costs per year in tied-up money, space, insurance and the risk of it becoming obsolete. Often quoted: 20 to 30% of the stock value per year, but ask the controller for your own figure.',
          ],
          why: [
            'A big batch spreads the setup cost over many parts, but leaves more stock lying around. A small batch keeps stock low, but pays for changeovers more often.',
          ],
          simpler: [
            'Think of the firewood supply by the stove. Every trip to the forest costs time, so you fetch a lot at a time. But a big pile takes up space and can get wet.',
          ],
          ask: ['r4'],
        },
        {
          id: 'eoq',
          title: 'The classic formula',
          teach: [
            'The classic formula is the EOQ (economic order quantity), from Ford Harris in 1913. It weighs the setup cost per changeover against the holding cost per part per year, for a given annual demand.\n\nThe best batch grows with the square root of the setup cost, not in proportion: halve the setup cost and the best batch gets about 30% smaller. When the machine makes its own batch, a variant (economic production quantity) gives a slightly bigger batch.',
          ],
          why: [
            'With higher setup costs a bigger batch pays, but the holding costs grow with the batch. That is why the best point moves less than the costs themselves.',
          ],
          simpler: [
            'Think of supplying the mountain hut by helicopter. When each flight is expensive, you order a lot per trip. When the flight gets cheaper, you order smaller loads, though not exactly in proportion.',
          ],
          model: { id: 'eng.flow.batch.eoq', after: 0 },
          ask: ['r0'],
        },
        {
          id: 'stock',
          title: 'Cycle stock and spare capacity',
          teach: [
            'The average stock from making in batches is called cycle stock: about half a batch. A batch of 1,000 gives about 500 parts sitting on the shelf on average.\n\nThe formula assumes even demand, and setup costs that are real money. On a machine with plenty of spare capacity, a changeover only costs the setter’s hour and some start-up scrap: no lost output. Then the right batch is small too.',
          ],
          why: [
            'Right after making, the stock is full and just before the next batch it is nearly empty. The average sits roughly in the middle, so a smaller batch means less stock.',
          ],
          simpler: [
            'Think of the coffee supply at the office. Right after the delivery the cupboard is full, just before the next delivery nearly empty. On average it sits between full and empty.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'bottleneck',
          title: 'On the bottleneck: the budget',
          teach: [
            'On the bottleneck (the slowest step) it is the other way round: every changeover minute costs output for the whole plant. There you first work with a changeover time budget: available time minus production time is the time left for changeovers.\n\n80 hours available, 68 hours of production: a 12-hour budget. At 45 minutes per changeover, 16 fit per week. With 8 products, each product runs twice a week.',
          ],
          why: [
            'On the bottleneck every minute of standstill comes off the output, so money is not the yardstick. You first look at how much time is left and divide it over the changeovers.',
          ],
          simpler: [
            'Think of the weekly budget of free time. What remains after work and sleep is the time you can use for travelling. You plan the trips within that.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'lean',
          title: 'Lean versus EOQ',
          teach: [
            'Lean and the EOQ start from different places. The EOQ takes setup cost as given; lean says: make the changeover shorter with SMED, and the right batch gets smaller by itself.\n\nThe typical mistake: a batch size set years ago in the ERP system (the software for planning and stock) and never reviewed. Sharp question: “Which changeover time and holding cost are in that batch size, and is this the bottleneck?”',
          ],
          why: [
            'The EOQ asks you to accept the setup cost. Lean changes it, so the trade-off comes out quite differently. An old batch size in the system ignores that.',
          ],
          simpler: [
            'Think of the thermostat schedule set years ago that nobody has reviewed. It keeps heating while the residents have long lived differently.',
          ],
          example: {
            kind: 'faded',
            text: 'A machine has 75 hours per week available. This week’s demand needs 63 hours of production. A changeover takes 40 minutes. Six products run on it.\n\nChangeover time budget = 75 − 63 = 12 hours = 720 minutes; 720 / 40 = 18 changeovers per week.',
            ask: 'How often per week can each product run, if each comes round equally often? And what are the batch and the cycle stock of a product with a demand of 1,200 parts per week?',
            reveal: '18 / 6 = 3 times per week per product. Batch: 1,200 / 3 = 400 parts; cycle stock about half, 200 parts.\n\nWith SMED from 40 to 20 minutes, 36 changeovers fit: each product 6 times a week, batches of 200, cycle stock 100. Or you keep the batches and gain 6 hours of capacity, but that only pays on the bottleneck.',
          },
          ask: ['r5', 'c1'],
        },
      ],
      said: 'What engineers say: “That batch of 5,000 has been there since the ERP system went live. The changeover time has halved since then.”',
      recall: [
        {
          q: 'How many parts do you make in a row? A formula weighs the cost of changing over against that of stock. The best batch grows with the square root of the changeover cost. Changing over now costs only a quarter. What becomes the best batch?',
          options: ['A quarter of the old batch, as the batch follows the cost one to one', 'As big as now, as the cost of stock has not changed', 'Half the old batch, as the square root of a quarter is a half', 'Bigger than now, as cheap changeovers make long batches attractive'],
          answer: 'Half the old batch, as the square root of a quarter is a half',
          why: 'You make big batches to spread the changeover over many parts. If changing over costs little, that is less necessary. The batch gets smaller and there is less stock. So faster changeovers bring in money this way too. The formula is called EOQ.',
        },
        {
          q: 'On a busy machine a fixed amount of time per week is left for changing it over. One changeover is going to take half as long. What happens to the number of changeovers you can do?',
          options: ['The number stays the same', 'The number roughly doubles', 'The number halves too', 'The number drops by about 30%'],
          answer: 'The number roughly doubles',
          why: 'The time budget stays the same. If a changeover takes half as long, about twice as many fit in.',
        },
        {
          q: 'You make a product in batches of 1,000 parts. The customer takes the same number each day. When the stock is almost gone, you make a new batch. How much is in the warehouse on average?',
          options: ['About 250 parts', 'About 500 parts', 'About 1,000 parts', 'Almost nothing'],
          answer: 'About 500 parts',
          why: 'Right after making them there are 1,000 and just before the next batch almost none. On average that is half. If you make smaller batches, that average comes down too. This stock is called the cycle stock.',
        },
        {
          q: 'A machine has a lot of time to spare. A planner works out what one changeover costs, to choose how big a batch should be. Which costs really count here?',
          options: ['The sales you miss while the machine stands still', 'No cost: a changeover is free on a machine with time to spare', 'The full hourly rate of the machine during the changeover', 'The hours of the setter and the bad parts at start-up'],
          answer: 'The hours of the setter and the bad parts at start-up',
          why: 'This machine simply makes up the standstill later, so you sell nothing less because of it. Changing over is therefore cheaper here than it seems. So you can make smaller batches and keep less stock. On a full machine the missed sales do count.',
        },
        {
          q: 'You choose how many parts you make before you change a machine over. With a bigger batch one cost falls and the other rises. Which two are those?',
          options: ['Material falls, wages rise', 'Changeovers fall, stock rises', 'Transport falls, energy rises', 'Stock falls, changeovers rise'],
          answer: 'Changeovers fall, stock rises',
          why: 'With big batches you change over little, but there is a lot of stock that costs money and space. With small batches it is the other way round. So you look for the size where the two together are lowest. Material costs about the same per part, whatever the batch size.',
        },
        {
          q: 'A plant can change machines over much faster than before. Yet stock stays high. Which mistake do you then often find in the batch sizes in the planning system?',
          options: ['The batch size is recalculated weekly', 'The batch size was set years ago and never reviewed', 'The batch size is set differently per machine', 'The batch size weighs holding cost too heavily'],
          answer: 'The batch size was set years ago and never reviewed',
          why: 'A shorter changeover time calls for a smaller batch. As long as the old value is in the system, the plant keeps making big batches, and stock and lead time stay needlessly high.',
        },
      ],
      practice: [
        {
          q: 'You want to know how often per week you can change a busy machine over, and for which products. Put the steps in the right order.',
          kind: 'order',
          items: ['Take all the hours the machine has per week', 'Subtract the hours it has to produce', 'Divide the hours left by the time of one changeover', 'Spread that number of times over the products'],
          why: 'Producing comes first: the customer is waiting for the parts. The hours left after that you can spend on changeovers. Only when you know how often that fits can you choose which product comes round more often.',
        },
        {
          q: 'A planner is choosing how big a batch of one product will be and uses these terms. What does each one mean?',
          kind: 'match',
          pairs: [
            ['Setup cost', 'Hours, start-up scrap and lost output per changeover'],
            ['Holding cost', 'Tied-up money, space, insurance and obsolescence'],
            ['Cycle stock', 'About half a batch on average in stock'],
            ['EOQ', 'Classic formula for the best batch'],
          ],
          why: 'Big batches mean few changeovers but a lot of stock. Small batches mean the opposite. The EOQ looks for the batch at which those two costs together are lowest. On average there is half a batch, because the stock slowly runs down.',
        },
      ],
      situation: {
        scene: 'You are at a biscuit factory. The warehouse is full and sales complains that some flavours are still out of stock. The planner runs every flavour in batches of 5,000 boxes, “because that’s what the system says”.',
        ask: 'What do you ask to put the batch size up for discussion?',
        model: 'Do we know where that 5,000 comes from, and with which changeover time and holding cost it was once calculated? If changeovers have got shorter since then, the right batch is smaller. Is this line the bottleneck? If not, an extra changeover mainly costs the setter’s hour. Then we can run each flavour more often, with less stock and fewer empty slots.',
        rubric: [
          'Asks which changeover time and holding cost are in the batch size',
          'Checks whether the line is the bottleneck',
          'Links smaller batches to less stock and better availability',
        ],
      },
      sayIt: 'Explain to a planner in 60 seconds how setup cost and holding cost set the batch size, and why that is different on the bottleneck.',
      terms: [
        { term: 'Setup cost', def: 'What one changeover costs: hours, start-up scrap and, on the bottleneck, lost output.' },
        { term: 'Holding cost', def: 'What a part in stock costs per year: tied-up money, space, insurance and obsolescence.' },
        { term: 'EOQ', def: 'Economic order quantity: the batch with the lowest total cost, √(2 × D × S / H).' },
        { term: 'Cycle stock', def: 'The average stock from making in batches: about half a batch.' },
        { term: 'Changeover time budget', def: 'Available time minus production time: the time left for changeovers.' },
      ],
    },
    {
      id: 'eng.flow.wheel',
      gist: 'A product wheel runs products in a fixed order; the length of one round is the EPEI, and it sets batch size and stock.',
      title: 'Product wheel and changeover sequence',
      pre: [
        {
          q: 'A machine makes white, yellow and black plastic. Which order usually costs the least cleaning time?',
          options: ['Black, yellow, white', 'Yellow, black, white', 'White, yellow, black', 'The order makes no difference'],
          answer: 'White, yellow, black',
          why: 'From light to dark a trace of the previous colour disappears in the next. From black to white everything must be cleaned thoroughly.',
        },
      ],
      parts: [
        {
          id: 'epei',
          title: 'EPEI: the interval',
          teach: [
            'EPEI (every part every interval; the Lean Enterprise Institute writes EPEx) is how often each product comes round on a machine. If a machine runs all its products in 2 days, the EPEI is 2 days.\n\nA shorter EPEI means smaller batches, less stock and faster response. But it costs more changeovers. Long changeover times and many products make the EPEI long by themselves.',
          ],
          why: [
            'If you come round more often, each batch has to cover less, so batches and stock shrink. Every visit means a changeover, so the changeover time limits how short it can get.',
          ],
          simpler: [
            'Think of the postman’s round. The shorter the round, the more often each street gets mail. But the postman then has to go into the district and back more often.',
          ],
          ask: ['r4'],
        },
        {
          id: 'wheel',
          title: 'The product wheel',
          teach: [
            'A product wheel is a fixed sequence that is repeated over and over on a machine that makes several products. Peter King describes it in The Product Wheel Handbook. The length of one turn is the EPEI.\n\nHigh runners come round every turn. Slow movers run every second or fourth turn, with a bit more stock to bridge the gap. That keeps the changeovers within the changeover time budget (the time left beside production).',
          ],
          why: [
            'A fixed sequence makes changeovers predictable and lets stock match the fixed gap. Slow movers do not need every turn, because their demand is small enough for their stock to last longer.',
          ],
          simpler: [
            'Think of the fixed route of the refuse lorry. General waste is collected weekly, old paper every other week. That way the route fits in the day and everything stays covered.',
          ],
          model: { id: 'eng.flow.wheel.wheel', after: 0 },
          ask: ['r3'],
        },
        {
          id: 'matrix',
          title: 'The changeover matrix',
          teach: [
            'Often the changeover time depends on the order: a sequence-dependent changeover. A changeover matrix puts the time from each product to each other product in a table.\n\nLight to dark, allergen-free to allergen (substances people are allergic to), thin to thick: short. The other way round: long cleaning. The wheel’s sequence follows the short route through the matrix.',
          ],
          why: [
            'A trace of the previous product has to disappear before the next one starts. The bigger the difference between two products, the more cleaning, so the order sets the total changeover time.',
          ],
          simpler: [
            'Think of painting the rooms. Start with light, then dark: the brush hardly needs cleaning. The other way round the roller must be cleaned thoroughly, or the dark paint shows through.',
          ],
          model: { id: 'eng.flow.wheel.matrix', after: 0 },
          ask: ['r2', 'c0'],
        },
        {
          id: 'length',
          title: 'The length of the wheel',
          teach: [
            'You choose the wheel’s length with two figures. The changeover time budget sets how many turns fit per week. The stock you want to hold sets how long a turn may take: each batch must cover demand until the next turn.\n\nReserve some time per turn for breakdowns and rush orders, or the whole wheel slips every time. The idea is close to heijunka (levelling: planning the same mix every period).',
          ],
          why: [
            'The time for changeovers says how many turns you can run. The stock you may hold says how long a turn may last. Together they fix the length.',
          ],
          simpler: [
            'Think of the baker with a single oven who bakes several kinds of bread in turn. Every switch costs heating time, which caps how many rounds fit in a day. Every loaf on the shelf has to last until its next bake, and the shelf space caps how long a round may last.',
          ],
          ask: ['r1', 'r0'],
        },
        {
          id: 'trap',
          title: 'Planners and lean',
          teach: [
            'Planners and lean people differ on this. A fixed wheel gives calm, smaller batches and predictable changeovers. Planning to customer orders through the ERP system feels more flexible, but gives random sequences and long cleanings.\n\nThe trap: every rush order breaks the wheel, until nothing is left of it. Agree when a rush may break in. Sharp question: “What is our EPEI now, and what would it be with the changeover time after SMED?”',
          ],
          why: [
            'A wheel only works if the sequence holds. If every rush order breaks the sequence, the long cleanings and varying batches come back.',
          ],
          simpler: [
            'Think of the cleaning rota in a student house. When anyone may swap at will, nothing is left of it within weeks. A clear rule on when a swap is allowed keeps the rota standing.',
          ],
          example: {
            kind: 'faded',
            text: 'A compounding line (a machine that mixes plastic with colourant) makes white, yellow and black. Changeover matrix in minutes: white to yellow 10, yellow to black 15, black to white 60 (thorough cleaning), white to black 20, black to yellow 50, yellow to white 40.\n\nWheel 1: white, yellow, black, and back to white: 10 + 15 + 60 = 85 minutes of changeover per turn.',
            ask: 'How many minutes does wheel 2 cost: white, black, yellow, and back to white? Which wheel do you choose?',
            reveal: 'Wheel 2: 20 + 50 + 40 = 110 minutes per turn. Wheel 1 is 25 minutes per turn shorter.\n\nThe big item is still black to white (60 minutes); that is the next SMED opportunity, for example a separate cleaning kit or a fixed cleaning procedure.',
          },
          ask: ['r5', 'c1'],
        },
      ],
      said: 'What engineers say: “We plan by due date now, so we go from black to white three times a week. With a wheel it’s once.”',
      recall: [
        {
          q: 'A machine makes ten products in a fixed order that repeats, a product wheel. All the hours for changeovers are used up, and there will be no more. Management wants each product to get its turn more often. What helps?',
          options: ['Making the batches longer, so less time disappears into changeovers', 'Making the changeovers shorter, so more turns fit into the week', 'Raising the stock, so a product can wait longer for its turn', 'Dropping the order, so a product comes when the customer orders it'],
          answer: 'Making the changeovers shorter, so more turns fit into the week',
          why: 'The wheel turns as often as the changeover hours allow. If one changeover takes less time, more of them fit into the same hours and each product comes round more often. The time between two turns is called the EPEI. Longer batches are right if you want to make more, but they slow the wheel down.',
        },
        {
          q: 'A machine makes ten products in a fixed order and then starts again at the first. Which two things together decide how long such a turn may take?',
          options: ['The hours for maintenance and the lead time of the material', 'The hours for changeovers and the stock you want to keep', 'The hours per shift and the operators at the machine', 'The hours until delivery and the distance to customers'],
          answer: 'The hours for changeovers and the stock you want to keep',
          why: 'A short turn means changing over often, and there are only so many hours for that. A long turn means a lot of stock of each product until it comes round again. You choose between those. Such a fixed turn is called a product wheel. Maintenance and shifts decide how many hours there are, not how you divide them.',
        },
        {
          q: 'A line fills mild, hot and extra hot sauce every week. At every change you clean the line. Nobody tastes a trace of mild in hot, but they do taste a trace of hot in mild. Which fixed order takes the least cleaning time?',
          options: ['Mild, extra hot, hot, and then mild again', 'Extra hot, hot, mild, and then extra hot again', 'Mild, hot, extra hot, and then mild again', 'The order makes no difference: three changes a week'],
          answer: 'Mild, hot, extra hot, and then mild again',
          why: 'From mild to hotter a short clean is enough. Now you go back only once a week, from extra hot to mild. In the other orders you go back to a milder one twice, and that means two long cleans.',
        },
        {
          q: 'A machine makes six colours of paint every week in a fixed order. The plant sells only 40 tins of purple a week, and changing over to purple takes two hours. Customers do want to get purple right away. How do you plan purple?',
          options: ['Every other week 80 tins, with a bit more stock', '40 tins a week, just like the other colours', 'Once a year 2,000 tins, and put them in storage', 'Change over once a customer asks for purple'],
          answer: 'Every other week 80 tins, with a bit more stock',
          why: 'That way you lose the two hours only half as often, and there is enough for the week in between. Every week is possible too, but costs much changeover time for few tins. A year of stock ties up money and space, and making to order leaves the customer waiting.',
        },
        {
          q: 'EPEI is the time in which a machine makes each of its products once. You make that time shorter, with the same customer demand. What happens?',
          options: ['You get smaller batches, less stock and fewer changeovers', 'You get smaller batches, less stock, and you change over more often', 'Stock rises, as you change over more often and make smaller batches', 'You get bigger batches and fewer changeovers, with less stock'],
          answer: 'You get smaller batches, less stock, and you change over more often',
          why: 'When each product comes round more often, a batch only has to last a short while until the next time. So you make fewer and store fewer. The price is that you change over more often. That is why you shorten the changeover first, otherwise production time is lost.',
        },
        {
          q: 'A planner wants to drop the fixed order of products on a machine and plan purely on customers’ due dates, to be more flexible. What does the plant usually get?',
          options: ['Smaller batches, with less stock and fewer changeovers in total', 'Random sequences, with more long cleanings between products', 'The same changeover time, spread in a different order', 'A shorter round of the products, because orders run on their due dates'],
          answer: 'Random sequences, with more long cleanings between products',
          why: 'Due dates take no account of cleaning, so a dark colour comes before a light one and the long cleanings come back. A fixed order, a product wheel, keeps the short changes together.',
        },
      ],
      practice: [
        {
          q: 'One machine makes ten different products in turn. The planner uses these words for it. What does each word mean?',
          kind: 'match',
          pairs: [
            ['EPEI', 'The time until all products have been made once'],
            ['Product wheel', 'The fixed order in which the products come back'],
            ['High runner', 'A product that sells a lot and is made each turn'],
            ['Changeover matrix', 'A table of the changeover time from each product to each other'],
          ],
          why: 'With the table you choose an order with little changeover time: the wheel. From that follows how long a turn takes, the EPEI. The shorter it is, the less stock you need. Products that sell little sometimes skip a turn.',
        },
        {
          q: 'You are designing a product wheel: the fixed order in which a machine makes its products again and again. Put the steps in the right order.',
          kind: 'order',
          items: ['Choose the order with the least changeover work', 'Work out how many such turns fit in a week', 'Make each batch big enough to last until the next turn', 'Put those batches in the schedule, with time free for breakdowns'],
          why: 'The order decides how much changeover time one turn costs. That tells you how often the wheel can go round per week, and so how long each batch has to last. The free time in the schedule keeps one breakdown from pushing back the whole wheel.',
        },
      ],
      situation: {
        scene: 'You are at a paint factory. The planner plans by due date, so the colours come round in random order. Cleaning takes a quarter of the time on the mixing line, and orders are still late.',
        ask: 'What do you propose, and how do you bring the planner on board?',
        model: 'Can we build a changeover matrix together: how long does cleaning take from each colour to each other? Then we see which order is shortest, from light to dark. With a fixed wheel of, say, a week, every big colour comes round every turn and the small ones every other turn, with some stock. We agree when a rush order may break the wheel, so you can still step in.',
        rubric: [
          'Proposes a changeover matrix to choose the sequence',
          'Proposes a fixed product wheel with high runners and slow movers',
          'Takes the planner into account by agreeing rush rules',
        ],
      },
      sayIt: 'Explain to a planner in 60 seconds what a product wheel is, and how EPEI and changeover sequence fit together.',
      terms: [
        { term: 'EPEI', def: 'Every part every interval: how often each product comes round on a machine.' },
        { term: 'Product wheel', def: 'A fixed, repeated sequence of products on a shared machine.' },
        { term: 'Sequence-dependent changeover', def: 'A changeover whose time depends on which product comes before and after.' },
        { term: 'Changeover matrix', def: 'A table with the changeover time from each product to each other product.' },
      ],
    },
  ],
};
