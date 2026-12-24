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
          q: 'Takt is the available time divided by customer demand. Which time counts as available time?',
          options: ['The whole shift, breaks and meetings included', 'The shift minus planned breaks and meetings', 'The shift minus planned breaks, meetings and expected breakdowns', 'The time the machines are actually running'],
          answer: 'The shift minus planned breaks and meetings',
          hint: 'Which stops are planned, and which are surprises?',
          why: 'Breakdowns are losses the line has to absorb; they do not shorten the customer’s pace. Takt uses the shift minus what is planned.',
        },
        {
          q: 'Customer demand drops by 20%; the available time stays the same. What happens to takt?',
          options: ['Takt gets shorter', 'Takt stays the same, it’s set by the machine', 'Takt gets longer', 'Cycle time gets longer automatically'],
          answer: 'Takt gets longer',
          why: 'The same available time divided by fewer units: the customer pulls more slowly.',
        },
        {
          q: 'A plant makes metal parts. For one part, which of these four times is usually by far the longest?',
          options: ['Cycle time', 'Lead time', 'Takt time', 'Machine time'],
          answer: 'Lead time',
          why: 'Lead time includes all the waiting between steps, which dwarfs the processing.',
        },
        {
          q: 'A station has a cycle time of 70 seconds per part against a takt of 60 seconds per part. What does that mean?',
          options: ['It can’t meet demand without extra time or capacity', 'It is fast enough: 10 seconds is within the normal margin of a station', 'Takt should be raised to 70 seconds', 'The station is broken'],
          answer: 'It can’t meet demand without extra time or capacity',
          why: 'Cycle time above takt means the station falls 10 seconds further behind with every part.',
        },
        {
          q: 'A machine has a machine cycle of 30 seconds, but the part counter shows a good part every 36 seconds on average. Which things can explain the difference? Select all that apply.',
          kind: 'all',
          options: ['Loading and unloading the part', 'A shorter takt than yesterday', 'Rejected parts that do not count', 'A higher customer demand this week', 'Short stops between cycles'],
          answers: ['Loading and unloading the part', 'Rejected parts that do not count', 'Short stops between cycles'],
          why: 'The machine cycle only counts cutting or moving. Loading, rejects and short stops cost time between two good parts. Takt and demand do not change the machine.',
        },
      ],
      practice: [
        {
          q: 'Lead time is mostly waiting. Match each place to what happens there.',
          kind: 'match',
          pairs: [['Machine', 'The few minutes the part is actually worked on'], ['Buffer', 'A small stock between two steps'], ['Queue', 'Parts waiting in front of a busy machine'], ['Warehouse', 'Finished parts waiting to be shipped']],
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
          ask: ['r4', 'c1'],
        },
      ],
      said: 'What engineers say: “Station two is over takt, look at the Yamazumi. Can we move the cable laying to three?”',
      recall: [
        {
          q: 'What decides the minimum number of stations a line needs?',
          options: ['The longest task divided by the takt, rounded up', 'The work content divided by the takt, rounded up', 'The number of tasks divided by the number of operators', 'The takt divided by the total work content'],
          answer: 'The work content divided by the takt, rounded up',
          why: 'The work content per product has to be spread over the stations, and each station may use at most the takt. Dividing by the takt and rounding up gives the minimum.',
        },
        {
          q: 'A line has four stations. They do 40, 55, 50 and 35 seconds of work per product. What happens at the three faster stations?',
          options: ['They run at their own pace, so the line averages 45 seconds a product', 'They wait every cycle for the 55-second station: paid time without output', 'They pass their spare seconds on, so the 55-second station catches up', 'They build a stock of finished products that the line ships at the end'],
          answer: 'They wait every cycle for the 55-second station: paid time without output',
          why: 'A product can only move on when the slowest station is done. The faster stations wait every cycle, and that paid waiting is called balance loss.',
        },
        {
          q: 'A station averages 50 seconds against a takt of 60, but swings between 35 and 80 seconds. What follows?',
          options: ['Fine, since the average is 10 seconds under takt and that is what counts', 'Lengthen takt to 80 seconds so this particular station makes it', 'It often holds up the line; reduce the spread or add a buffer', 'That is a matter of the operator paying better attention'],
          answer: 'It often holds up the line; reduce the spread or add a buffer',
          why: 'Every slow cycle holds up the stations after it; an average hides that.',
        },
        {
          q: 'Why can’t you simply move any task to any station?',
          options: ['Order: some tasks must happen before others', 'The work content of the product grows when you move a task', 'The takt of the line does not allow it', 'Balance loss goes up as soon as you move a task'],
          answer: 'Order: some tasks must happen before others',
          why: 'The assembly order decides which work elements can move.',
        },
        {
          q: 'A line is balanced on task times that were set three years ago. On the floor the work now seems to take longer. What is the best first step?',
          options: ['Put an extra operator at the busiest-looking station', 'Measure how long the tasks really take on the floor', 'Lengthen takt a little until the line feels feasible', 'Redraw the precedence diagram with the shift lead'],
          answer: 'Measure how long the tasks really take on the floor',
          why: 'A balance is only as good as its task times. First find out what the tasks really take, and only then move work or add people.',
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
          why: 'Balancing divides the work, work content is the sum of task times, work elements are the pieces you move and the Yamazumi shows it in a picture.',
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
          q: 'RPW is a fixed calculation rule for sharing tasks over a line. It gives every task a positional weight. How do you work out that weight?',
          hint: 'The word positional matters: look at where the task sits in the precedence diagram, not only at how long it takes itself.',
          options: ['The time of the longest single task that must follow it', 'The number of tasks that must come before it on the line', 'Its own time divided by the takt of the whole line', 'Its own time plus the times of all tasks that must follow'],
          answer: 'Its own time plus the times of all tasks that must follow',
          why: 'The weight counts how much work still hangs behind a task, including the task itself. A high weight means a lot of work is waiting on it.',
        },
        {
          q: 'RPW is a calculation rule for sharing tasks over a line. Every task gets a figure, its positional weight, and the highest goes first. Why that order?',
          options: ['They have the longest single task time on the whole line', 'The quality standard says they belong on the first station of the line', 'Much work hangs behind them; placing them late blocks the rest', 'That way the first station stays the least loaded one of the line'],
          answer: 'Much work hangs behind them; placing them late blocks the rest',
          why: 'The weight counts the work waiting on the task. Place such a task late, and all that work can only go late too.',
        },
        {
          q: 'You divide all the work for one product by the time you plan per station. The result is 5.6. How many stations do you need at least?',
          options: ['5 stations: round 5.6 down, and the last bit can be squeezed in', '5 stations: the last 0.6 is covered by the operators working a little faster', '6 stations: with 5 the work does not fit in the planned time per station', '7 stations: a calculated minimum needs a safety station on top'],
          answer: '6 stations: with 5 the work does not fit in the planned time per station',
          why: 'The result is a minimum and you round up: with 5 stations the work does not fit in the planned time. In practice a line may still need one more, because tasks do not divide neatly.',
        },
        {
          q: 'According to the balance a station runs at 44 seconds against a planned cycle time of 48. The operator walks 6 metres to a rack per product, and that walking is not in the task times. What do you do first?',
          options: ['Measure walking and reaching time and add it to the balance', 'Nothing: 4 seconds of margin will easily absorb that bit of walking', 'Lengthen the takt of the whole line', 'Ask for a quote for a robot on this station'],
          answer: 'Measure walking and reaching time and add it to the balance',
          why: '6 metres there and back easily costs more than 4 seconds. First the real time, then decide.',
        },
        {
          q: 'In a diagram of an assembly line every task is a box, and some boxes are linked by arrows. No arrow links task D and task E, not even through other boxes. What does that mean for D and E?',
          options: ['D must come before E, or it will not fit', 'D and E may go in any order or at the same time', 'D and E have to be done at the same station', 'D and E may not sit directly beside one another on the line'],
          answer: 'D and E may go in any order or at the same time',
          why: 'An arrow means “must come before”. With no arrow no order is agreed, so the tasks can go at any moment or on different stations at the same time.',
        },
        {
          q: 'You share out the work over a line and only watch which task must come before which. On the floor it still does not work. What else should you have watched? Select all that apply.',
          kind: 'all',
          options: ['Where a task must happen, because of tools or the side of the product', 'The operators’ break times', 'Whether tasks can safely happen side by side', 'How many operators would like to work on the line', 'How long the line can be on the floor'],
          answers: ['Where a task must happen, because of tools or the side of the product', 'Whether tasks can safely happen side by side', 'How long the line can be on the floor'],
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
          why: 'First the weight of each task, then sort, then fill station 1 and only then move on to station 2.',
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
          why: 'The diagram shows the order, the weight counts the work behind a task, the RPW method uses that weight and a zone constraint fixes the place.',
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
          q: 'A manual line has 300 seconds of work per product. Demand rises so that takt goes from 60 to 50 seconds. How many operators do you need at least, if each operator staffs one station?',
          options: ['5, same as now', '4', '7', '6'],
          answer: '6',
          why: '300 / 50 = 6. At a 60-second takt it was 300 / 60 = 5.',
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
          q: 'Work content is 330 seconds per product and takt is 60 seconds. You fill each station to 90% of takt. Why do you need more operators than 330 divided by 60 suggests?',
          options: ['Operators work more slowly as the shift goes on', 'Work content of the product grows as soon as you build in margin', 'Each station gets less work, so more stations are needed', 'Takt gets shorter as soon as you start filling the stations to 90%'],
          answer: 'Each station gets less work, so more stations are needed',
          why: 'At 90% of takt each station holds less work. The same work therefore spreads over more stations, and each station needs an operator.',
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
          q: 'Customer demand peaks every month, so the line keeps having to run with more or fewer people. A colleague suggests heijunka. What does that approach do?',
          hint: 'Look at where the swings come from. Does the measure deal only with the effect, or with the cause?',
          options: ['It shortens takt so the line just copes with the peak', 'It keeps agency workers ready for every peak in demand', 'It schedules the peaks for the best operators', 'It levels demand, with the same mix and volume each day'],
          answer: 'It levels demand, with the same mix and volume each day',
          why: 'Heijunka spreads demand evenly over the days. Then the same staffing and balance keep fitting and the line does not have to change every week.',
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
          why: 'Standard work fixes the work, the skills matrix shows who can do what, a mixed-model line mixes variants and the weighted work content calculates with that.',
        },
        {
          q: 'In spring the customer asks 30% more of your line. For every staffing level a split of the work is already prepared. Put the steps in a sensible order.',
          kind: 'order',
          items: [
            'Work out the new takt from demand and available time',
            'Divide work content by takt for the number of operators',
            'Take the ready-made balance with standard work',
            'Check in the skills matrix who can do which station',
          ],
          why: 'First the new takt, then the number of operators, then the balance and standard work for it and finally who can staff which station.',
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
          q: 'A plant wants orders finished sooner but has no money for faster machines. It makes enough parts per day. You know Little’s law, a rule about lead time. What do you advise?',
          options: ['Run the bottleneck at a higher utilisation', 'Release work earlier, so it leaves the line sooner', 'Hold less work in progress at the same output', 'Add a buffer of parts in front of the stations'],
          answer: 'Hold less work in progress at the same output',
          why: 'Lead time = WIP / throughput. With the same output, less WIP means a shorter lead time, without any machine going faster. Starting earlier or adding buffers only adds WIP.',
        },
        {
          q: 'Which sign points most reliably to the bottleneck?',
          options: ['The most expensive machine', 'The station with the most operators', 'The station with the most breakdown reports in the maintenance system', 'The station that never waits for input, with a queue in front of it'],
          answer: 'The station that never waits for input, with a queue in front of it',
          why: 'The bottleneck runs all the time; the stations around it wait (starved) or are stuck (blocked).',
        },
        {
          q: 'You put a second CNC next to the CNC that is the bottleneck. Does the output double?',
          options: ['Yes, always', 'Only if the rest keeps up; otherwise the second slowest takes over', 'No, output stays the same, because the bottleneck then just moves', 'Only if WIP goes up'],
          answer: 'Only if the rest keeps up; otherwise the second slowest takes over',
          why: 'The bottleneck moves; output rises up to the pace of the new slowest step.',
        },
        {
          q: 'An hour on the bottleneck is an hour for the whole plant. Which measures protect it? Select all that apply.',
          kind: 'all',
          options: ['A small buffer right in front', 'Making the station before it run faster', 'Covering breaks so it keeps running', 'A quality check before it', 'Planning maintenance around it'],
          answers: ['A small buffer right in front', 'Covering breaks so it keeps running', 'A quality check before it', 'Planning maintenance around it'],
          why: 'A buffer, covered breaks, a check before it and planned maintenance keep the bottleneck running on good work. Making the station before it faster only builds more WIP.',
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
          q: 'A machine’s utilisation (busy time as a share of available time) goes from 80% to 95%. Roughly what happens to the waiting time in the queue in front of it?',
          options: ['It rises by about 15%', 'It gets roughly twice as long', 'It gets about 5 times longer', 'The waiting time barely changes'],
          answer: 'It gets about 5 times longer',
          why: 'Queue time grows with u / (1 − u): 4 at 80%, 19 at 95%, almost 5 times as much.',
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
          q: 'On which capacity do you plan a machine?',
          hint: 'Suppose you promise an order for Friday based on this figure. What can go wrong at the machine before then?',
          options: ['On the nameplate figure from the maker', 'On the best day the machine ever had', 'On its real output in good parts, after losses', 'On the average of the nameplate and the demand'],
          answer: 'On its real output in good parts, after losses',
          why: 'Nameplate capacity ignores stops, slow running and scrap. You plan on what remains after those losses (OEE).',
        },
        {
          q: 'Utilisation goes from 80% to 90%. What happens to waiting time in the queue?',
          options: ['It rises by about 10%', 'It stays about the same', 'It gets shorter, because the machine is busier', 'It roughly doubles or more'],
          answer: 'It roughly doubles or more',
          why: 'u / (1 − u) goes from 4 to 9: more than double.',
        },
        {
          q: 'One machine holds up the whole plant. It runs almost full and the queue in front of it grows. What makes it safer to plan it that full?',
          options: ['Releasing work earlier, so the queue does not run empty', 'Planning against the nameplate hours instead', 'Taking on rush orders to fill the quiet gaps', 'Making breakdowns rarer and arrivals steadier'],
          answer: 'Making breakdowns rarer and arrivals steadier',
          why: 'The queue comes from fluctuation: breakdowns and work that arrives in peaks. The less they fluctuate, the shorter the queue at the same load.',
        },
        {
          q: 'Why should non-bottlenecks have spare capacity?',
          options: ['To catch up after a disruption and keep feeding the bottleneck', 'Running them slowly is cheaper in energy and wear than running fast', 'Because idle time on them lowers the cost per part', 'Because the takt prescribes it for non-bottlenecks'],
          answer: 'To catch up after a disruption and keep feeding the bottleneck',
          why: 'Without spare capacity a non-bottleneck can never recover lost time, and starves the constraint.',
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
          q: 'A planner checks whether a machine can cope with demand and uses these words. What does each one mean?',
          kind: 'match',
          pairs: [
            ['Utilisation', 'Busy time divided by available time'],
            ['Load', 'Demand in hours divided by effective capacity'],
            ['Nameplate', 'The maker’s figure, before losses'],
            ['Shift model', 'How the hours are spread over shifts and days'],
          ],
          why: 'Utilisation measures busy time, load compares demand with effective capacity, the nameplate gives the paper capacity and the shift model sets the hours.',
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
          q: 'A plant’s bottleneck stands still for an hour every day during breaks. According to the Theory of Constraints, what is the first step, even before buying another machine?',
          options: ['Cover the breaks so it keeps running', 'Order a second machine', 'Run the machine before the bottleneck faster', 'Put more stock at the start of the line'],
          answer: 'Cover the breaks so it keeps running',
          why: 'First you get everything out of the bottleneck that needs no investment. That is called exploiting it.',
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
          q: 'One machine is the slowest step and holds up the whole plant. For such a bottleneck there are five fixed steps, the focusing steps. What do you do in that approach before buying an extra machine?',
          hint: 'An extra machine costs a lot of money and time. Which steps cost almost nothing and so come first?',
          options: ['Push utilisation of the whole line as high as possible', 'Build up a lot more stock at the very start of the line', 'Calculate a new takt for the bottleneck', 'Exploit the bottleneck and subordinate the rest to it'],
          answer: 'Exploit the bottleneck and subordinate the rest to it',
          why: 'Exploiting and subordinating (steps 2 and 3) cost little; only at step 4 do you spend money. The approach became known through the novel The Goal. In it the slowest boy on a hike, Herbie, is the bottleneck. With him in front and a lighter backpack, the troop stays together and gets there sooner.',
        },
        {
          q: 'Break time on the bottleneck is lost. What does covering the breaks yield for the plant?',
          options: ['Extra output on that machine, at the cost of a second machine', 'Extra output for the whole plant, without investment', 'Nothing, because the rest of the line stays just as fast', 'More stock in front of the bottleneck, at the cost of extra staff'],
          answer: 'Extra output for the whole plant, without investment',
          why: 'The bottleneck sets the output of the whole plant. Covering breaks costs only organisation, not a machine.',
        },
        {
          q: 'A plant puts new work on the floor every morning, however full it is in front of the slowest machine. The queue there grows. They say they use drum-buffer-rope, a way of managing work around that machine. What is missing?',
          options: ['A second machine placed right next to the bottleneck', 'A signal that releases work when the bottleneck has room', 'A bigger stock of parts just before the bottleneck', 'A pace that follows from the customer’s order book'],
          answer: 'A signal that releases work when the bottleneck has room',
          why: 'The rope ties release at the start to the pace of the drum. The stock before the bottleneck is the buffer.',
        },
        {
          q: 'The bottleneck scraps 3% of what it processes, for a defect you could already see before it. Where do you sort that defect out?',
          options: ['After the bottleneck, where the part is worth more and the check pays off', 'At the end of the line, where the whole output is inspected anyway', 'Wherever it is cheapest to inspect, as scrap costs the same at any step', 'Before the bottleneck, so its time goes to parts that become good products'],
          answer: 'Before the bottleneck, so its time goes to parts that become good products',
          why: 'An hour lost at the bottleneck is an hour lost for the whole plant. Sorting out the defect before it means the bottleneck only works on parts that will sell.',
        },
        {
          q: 'A plant runs full batches, even when customers want smaller orders, and output falls behind. What kind of constraint is that?',
          options: ['A machine constraint: a second machine is needed', 'A market constraint: there is too little demand', 'A policy constraint: a rule, which costs little to lift', 'A people constraint: there are too few operators for the orders'],
          answer: 'A policy constraint: a rule, which costs little to lift',
          why: 'A rule that caps output is a policy constraint. Lifting it costs mostly discussion, not investment.',
        },
      ],
      practice: [
        {
          q: 'One machine is holding up the whole plant. Put the five focusing steps for tackling that in the right order.',
          kind: 'order',
          items: ['Identify the bottleneck', 'Exploit it', 'Subordinate the rest to it', 'Elevate its capacity', 'Start again'],
          why: 'Find it, exploit it without money, subordinate the rest, only then elevate with investment, and then start again.',
        },
        {
          q: 'With drum-buffer-rope you arrange all the work around the slowest machine in the plant. Which explanation goes with which word?',
          kind: 'match',
          pairs: [
            ['Drum', 'The pace of the bottleneck'],
            ['Time buffer', 'Work that is ready in front of the bottleneck'],
            ['Rope', 'The signal that releases new work'],
            ['Exploit', 'More output without investing'],
          ],
          why: 'The drum sets the pace, the buffer protects the bottleneck from upstream breakdowns, the rope controls release and exploiting costs no money.',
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
          q: 'Product A brings in €50 per part and needs 5 minutes on the bottleneck. Product B brings in €30 and needs 2 minutes. The bottleneck is full. Which product earns most per bottleneck minute?',
          options: ['A, because €50 is more than €30', 'They earn the same per minute', 'B, with €15 against €10 per minute', 'That depends on the cost price of the products'],
          answer: 'B, with €15 against €10 per minute',
          why: 'A: €50 / 5 = €10 per minute. B: €30 / 2 = €15 per minute. When the bottleneck is full, money per bottleneck minute is what counts.',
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
          q: 'The bottleneck is full of sold orders. Product P brings more throughput per part (price minus material), but product Q takes far less bottleneck time per part. What do you rank them by?',
          options: ['By throughput per minute on the bottleneck, so Q may come above P', 'By throughput per part, as the higher figure earns the plant more', 'By full cost price, as the product with the lower cost price wins', 'By margin per part, as the highest margin wins'],
          answer: 'By throughput per minute on the bottleneck, so Q may come above P',
          why: 'With a full bottleneck you rank by throughput (price minus material) per constraint minute. A product with less throughput per part but far fewer minutes can earn more per bottleneck hour; the cost price weighs every hour the same.',
        },
        {
          q: 'How do you work out what an hour of breakdown on the bottleneck costs the plant?',
          options: ['The machine’s hourly rate times the length of the breakdown', 'The cost price per part times the number of parts per hour', 'Throughput per part times the parts per hour it would have made', 'The margin per part times the parts made on that day'],
          answer: 'Throughput per part times the parts per hour it would have made',
          why: 'What the plant loses is the throughput of the parts the bottleneck would have made in that hour, not an hourly rate or cost price.',
        },
        {
          q: 'A customer offers less than the cost price: the material plus a share of the fixed costs. The order fits on machines with plenty of spare capacity. What do you do?',
          options: ['Turn it down, because the price does not cover the full cost price', 'Accept it once the customer pays the full cost price', 'Accept it if the price is above the material and the bottleneck stays free', 'Leave it until the cost price of the product has come down'],
          answer: 'Accept it if the price is above the material and the bottleneck stays free',
          why: 'You pay the fixed costs anyway, with or without this order. If the price is above the material and other costs per part, each part brings in money you would otherwise miss. That holds as long as the order takes no time on the bottleneck.',
        },
        {
          q: 'A machine that is not the bottleneck and has plenty of spare capacity stands still for an hour. What does that cost the plant in throughput?',
          options: ['The same as an hour on the bottleneck', 'The full hourly rate the controller charges for that machine', 'About half of a bottleneck hour', 'Almost nothing, as long as the bottleneck keeps running'],
          answer: 'Almost nothing, as long as the bottleneck keeps running',
          why: 'That machine can make up the hour with its spare capacity. Something is only lost if the bottleneck starves because of it.',
        },
        {
          q: 'A product sells for €200 and costs €140 in material and freight. What is the throughput per part?',
          hint: 'Which costs do you have only because you sell this one part? You pay wages and rent anyway.',
          options: ['€200 throughput, the full selling price', '€60, what remains after the variable costs', '€140, the material and freight', 'Less than €60, after deducting part of the wages'],
          answer: '€60, what remains after the variable costs',
          why: 'Throughput is sales minus totally variable costs: €200 minus €140 is €60. Wages belong to operating expense.',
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
          why: 'Throughput is what a sold part earns after variable costs, operating expense is paid anyway, investment is tied up in stock and machines, and the cost price spreads the fixed costs.',
        },
        {
          q: 'The slowest machine is full and you cannot make every order. You want to decide which product gets priority. Put the steps in the right order.',
          kind: 'order',
          items: ['Work out the throughput per product', 'Divide by the minutes on the bottleneck', 'Rank from high to low', 'Give the top products priority'],
          why: 'First the throughput per product, then per bottleneck minute, then rank and give the best priority.',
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
          why: 'You multiply: 0.9 × 0.9 × 0.9 = 0.73.',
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
          q: 'Availability is 80%, performance 90% and quality 95%. Which statement about the OEE is right?',
          options: ['It is lower than all three, below 80%', 'It is the average of the three, about 88%', 'It lies between the availability and the quality, near the middle', 'It equals the weakest of the three, the availability of 80%'],
          answer: 'It is lower than all three, below 80%',
          hint: 'Multiply, never average. What does a number do when you multiply it by a fraction below one?',
          why: 'The three percentages multiply, so every loss compounds on top of the others: 0.80 × 0.90 × 0.95 is 0.684. It ends up below even the weakest factor.',
        },
        {
          q: 'Which quick check gives the OEE without working out the three parts separately?',
          options: ['Parts made × actual cycle time / run time', 'Run time / planned production time', 'Good parts × ideal cycle time / planned time', 'Good parts / parts made, per shift'],
          answer: 'Good parts × ideal cycle time / planned time',
          why: 'Good parts at ideal speed, set against planned time, captures all three losses at once. The other fractions are only performance, availability or quality.',
        },
        {
          q: 'A client reports an OEE of 92% on a packaging line. What is the best first question?',
          options: ['Which line is your best one, and how do we bring the other lines up to it?', 'Can we get it to 100%?', 'What is left out of planned time, and which ideal cycle time do you use?', 'Why isn’t it higher?'],
          answer: 'What is left out of planned time, and which ideal cycle time do you use?',
          why: 'A very high OEE usually comes from leaving losses out of planned time, or from a slow ideal cycle.',
        },
        {
          q: 'OEE, a score for machines, puts every loss under availability, performance or quality. Which of these losses count under performance?',
          hint: 'OEE has three factors. What are the other two besides performance, and which losses already belong there?',
          options: ['Small stops and reduced speed', 'Changeovers', 'Start-up rejects', 'A two-hour stoppage on the filling machine'],
          answer: 'Small stops and reduced speed',
          why: 'Changeovers and breakdowns are availability; rejects are quality.',
        },
        {
          q: 'OEE, a score for machines, puts every loss under availability, performance or quality. Which losses count under availability? Select all that apply.',
          kind: 'all',
          options: ['Breakdowns', 'Start-up rejects', 'Setups and adjustments', 'Small stops', 'Reduced speed'],
          answers: ['Breakdowns', 'Setups and adjustments'],
          why: 'Availability is about time the machine stands still: breakdowns and setups and adjustments. Small stops and speed are performance, start-up rejects are quality.',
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
          why: 'Each part has its own numerator and denominator: time, speed or good parts. Rework is a quality loss.',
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
          q: 'A week of downtime: changeovers 300 minutes (6 times), breakdowns 240 minutes (20 times), waiting for material 120 minutes (4 times). Which cause stands on the left in the Pareto?',
          options: ['Breakdowns, because they happen most often', 'Changeovers, because they cost the most minutes', 'Waiting for material, because it is the easiest to tackle', 'They are level, because they are three causes'],
          answer: 'Changeovers, because they cost the most minutes',
          why: 'A Pareto sorts by minutes lost, not by count. Changeovers have the most minutes, even though breakdowns happen more often.',
        },
        {
          q: 'What do you sort a Pareto chart of downtime by?',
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
          q: 'Which data do you record at minimum for every stop?',
          options: ['The cause in free text; the rest follows from the plan', 'The start time, the duration, the machine and a reason code', 'The operator’s name and the cause in free text', 'The total length of the shift and the OEE'],
          answer: 'The start time, the duration, the machine and a reason code',
          why: 'With start time, duration, machine and reason code you can add up minutes per cause later. Without duration or cause the list cannot be sorted.',
        },
        {
          q: 'What belongs on an hourly board next to the line?',
          hint: 'At shift change you have ten seconds at the board. What has to be on it so something can still be done today?',
          options: ['The OEE of the whole month, per machine and per shift', 'Per hour the plan, the actual count and a short reason when behind', 'The names of the operators who made too little that hour', 'The maintenance schedule for the line for the coming year'],
          answer: 'Per hour the plan, the actual count and a short reason when behind',
          why: 'The hourly board shows in the same shift where it goes wrong, so you can still correct.',
        },
      ],
      practice: [
        {
          q: 'Put the steps of drawing a Pareto chart of downtime in the right order.',
          kind: 'order',
          items: ['Add up the minutes lost per cause', 'Sort the causes from most to fewest minutes', 'Draw the bars, the biggest on the left', 'Draw the line of the cumulative percentage'],
          why: 'First the minutes per cause, then sort them, then the bars with the biggest on the left, and the cumulative line on top shows how few causes hold most of the time.',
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
          why: 'The code gives a stop a cause, the Pareto sorts by minutes, micro-stops are found via the counter and the hourly board shows the position per hour.',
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
          q: 'Two plants in the same group report 78% and 62% OEE on the same machine. What do you check first?',
          options: ['Whether they use the same definition', 'Which plant has the best operators', 'Which machine is the newest', 'Whether 78% is a good score'],
          answer: 'Whether they use the same definition',
          why: 'OEE depends on what you count in planned time and which ideal cycle time you use. With different definitions you compare apples with pears.',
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
          q: 'TEEP and OEE both measure a machine. What does TEEP show that OEE leaves out?',
          hint: 'A week has 168 hours. Which of those appear in one measure and not in the other?',
          options: ['How many parts per hour the machine scraps in its planned time', 'The capacity still in hours outside the plan, such as nights', 'How fast the machine runs compared with its ideal speed', 'How long a changeover takes inside the planned time'],
          answer: 'The capacity still in hours outside the plan, such as nights',
          why: 'OEE looks at the planned hours. TEEP sets all the hours of the calendar next to it, so nights and weekends too.',
        },
        {
          q: 'A plant decides to leave changeovers outside planned time from now on. What is the effect?',
          options: ['The machine makes more good parts per week than before', 'Nothing, because changeovers are not a loss', 'OEE looks higher and SMED gains become invisible', 'TEEP rises as much as OEE'],
          answer: 'OEE looks higher and SMED gains become invisible',
          why: 'Not one more part is made; only the denominator shrinks. And faster changeovers no longer count in the figure.',
        },
        {
          q: 'The standard sheet says 12 seconds per part. The line made 1,650 parts in 300 minutes of run time, so performance comes out above 100%. What does that tell you?',
          options: ['The line is outstanding, so the figure stands and other lines should copy it', 'The parts ran at the line’s true limit, so takt can be shortened', 'The operators run beyond the safe speed of the machine, which is a risk', 'The ideal time on the sheet is too slow, so check the standard first'],
          answer: 'The ideal time on the sheet is too slow, so check the standard first',
          why: 'Performance above 100% means the line beats its ideal cycle time, which cannot be: the ideal time on the sheet is wrong or outdated. Fix the standard before you trust any OEE.',
        },
        {
          q: 'How do you work out the OEE of a line with five machines in a row?',
          options: ['The average of the five separate OEE figures', 'Good output at the end against the bottleneck’s ideal cycle time', 'The OEE of the first machine, because it feeds the rest of the line', 'The lowest OEE of the five machines on the line'],
          answer: 'Good output at the end against the bottleneck’s ideal cycle time',
          why: 'The line delivers what comes out at the end, and its pace is capped by the bottleneck.',
        },
        {
          q: 'Which choices do you fix before OEE figures can be compared? Select all that apply.',
          kind: 'all',
          options: ['Which operator reports the figures', 'What falls inside planned time', 'How much profit the machine makes', 'What falls outside planned time', 'Which ideal cycle time applies per product'],
          answers: ['What falls inside planned time', 'What falls outside planned time', 'Which ideal cycle time applies per product'],
          why: 'A definition fixes what falls inside and outside planned time and which ideal cycle time applies per product. Who reports it or what the machine earns does not change the figure.',
        },
      ],
      practice: [
        {
          q: 'You are using figures to compare how well machines and lines are used. What does each of these terms mean?',
          kind: 'match',
          pairs: [
            ['TEEP', 'OEE × calendar utilisation'],
            ['Calendar utilisation', 'Planned time divided by all time'],
            ['Line OEE', 'Good output at the end against the bottleneck’s ideal time'],
            ['Ideal cycle time', 'The fastest proven time per part, per product'],
          ],
          why: 'TEEP multiplies OEE by calendar utilisation, line OEE looks at the end of the line and the ideal cycle time is the yardstick for performance.',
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
          q: 'A machine has 100 planned hours per week and an ideal speed of 30 parts per hour. How many extra good parts per week does one OEE point (one percentage point of OEE) bring?',
          options: ['3 parts per week', '300 parts per week', '1% of annual sales', '30 parts per week'],
          answer: '30 parts per week',
          why: '100 × 30 = 3,000 parts per week in theory; 1% of that is 30 parts.',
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
          q: 'A machine has 80 planned hours a week and an ideal speed of 40 parts an hour, so one OEE point is worth 32 good parts a week. What do you check before you put euros on those 32 parts?',
          options: ['The OEE of the best machine in the plant, to see how big the gap is', 'Whether the machine is the bottleneck, with sold orders waiting', 'The yearly depreciation of the machine, as the parts must cover it', 'The cost price per part, as the euro value follows from it'],
          answer: 'Whether the machine is the bottleneck, with sold orders waiting',
          why: 'One OEE point is 1% of 80 × 40 = 3,200 ideal parts, so 32 parts. They only bring sales when the machine is the bottleneck and orders are waiting; elsewhere they save hours, which is money in costs, not in sales.',
        },
        {
          q: 'OEE goes from 50% to 60%, with the same planned time. What does that mean for good output?',
          options: ['It rises by about a fifth', 'It rises by about 10%', 'It rises by about 60%', 'It stays the same'],
          answer: 'It rises by about a fifth',
          why: 'Ten percentage points on a base of 50 is relatively about a fifth more. Percentage points and percent are not the same.',
        },
        {
          q: 'On a machine with over 30% spare capacity, OEE rises from 60% to 70%. What does that mainly bring?',
          options: ['Fewer hours needed: overtime or a shift can go', 'More sales, because more parts come out', 'Nothing, because an OEE gain on a non-bottleneck makes no difference', 'Higher quality per part'],
          answer: 'Fewer hours needed: overtime or a shift can go',
          why: 'Without extra demand or a bottleneck, no more parts are sold; you make the same in fewer hours.',
        },
        {
          q: 'A plant wants to set OEE targets for the coming year, for machines with different products and definitions. Which target is usually the wisest?',
          options: ['85% on the machines of the whole plant, because that is world class', 'As close to 100% as possible on the machines, because loss can be avoided', 'An improvement against your own baseline, on the biggest loss branch', 'The sector average, from a recent benchmark report on the machines'],
          answer: 'An improvement against your own baseline, on the biggest loss branch',
          why: 'Every machine and definition is different. A target against your own starting point, aimed at the biggest loss, yields real parts.',
        },
        {
          q: 'Suppose the OEE of a machine, its score in per cent, goes up by one point. What decides how many extra good parts per week that yields?',
          options: ['The cost price of the machine', 'Planned time × ideal speed × 1%', 'The number of operators making the parts per week', 'The OEE of the best machine in the plant'],
          answer: 'Planned time × ideal speed × 1%',
          why: 'One percentage point of what the machine can make in planned time at ideal speed is the value of one OEE point in parts.',
        },
      ],
      practice: [
        {
          q: 'You are explaining to a director what can be gained on a machine with a low OEE, its score in per cent. What does each of these terms mean?',
          kind: 'match',
          pairs: [
            ['OEE point', 'One percentage point of OEE'],
            ['Hidden capacity', 'Output you already pay for but don’t get'],
            ['Loss tree', 'Lost time split down to the causes'],
            ['Baseline', 'The OEE measured before you start'],
          ],
          why: 'An OEE point is a percentage point, hidden capacity is paid-for output you do not get, the loss tree splits the lost time and the baseline is your starting point.',
        },
        {
          q: 'You have broken down where a machine loses time, in a so-called loss tree. Now you pick an approach for each big loss. Which pairs match common practice? Select all that apply.',
          kind: 'all',
          options: ['Changeovers: SMED', 'Breakdowns: a stricter OEE definition', 'Breakdowns: maintenance', 'Changeovers: a second machine', 'Micro-stops: small technical fixes'],
          answers: ['Changeovers: SMED', 'Breakdowns: maintenance', 'Micro-stops: small technical fixes'],
          why: 'Changeovers go down with SMED, breakdowns with maintenance and micro-stops with small technical fixes. A new definition only moves the figure, and a second machine buys capacity before the hidden capacity is used.',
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
          q: 'A team wants to shorten the changeover of a machine with the SMED approach. They have filmed a 50-minute changeover and listed every step. What do they do now?',
          options: ['Fit quick clamps instead of bolts', 'Ask the setters to work faster during the stop', 'Mark each step as internal or external', 'Move the whole changeover to the next shift'],
          answer: 'Mark each step as internal or external',
          hint: 'Look at the order of the SMED steps: what comes right after the list?',
          why: 'After filming and listing comes sorting: which steps need the machine stopped (internal) and which do not (external). Moving and converting steps only works once you know which is which; quick clamps come last.',
        },
        {
          q: 'A machine makes product A and is changed over to product B. Which time counts as the changeover time?',
          hint: 'Suppose you only count the time to swap the tool. Which lost time would you miss then?',
          options: ['The time it takes to swap the tooling itself', 'From the last good A to the first good B at full speed', 'The time until the machine runs again, even without good parts', 'The time in which the operator has tools in his hands'],
          answer: 'From the last good A to the first good B at full speed',
          why: 'Trial runs and adjusting at the end are included, because only after them does the machine make good parts at full speed again.',
        },
        {
          q: 'Why does a shorter changeover cut inventory?',
          options: ['You need fewer operators per changeover and per shift', 'The machine runs faster', 'Batch quality improves by itself', 'You can run smaller batches for the same lost time'],
          answer: 'You can run smaller batches for the same lost time',
          why: 'Average stock is about half a batch; smaller batches mean less stock and a shorter lead time.',
        },
        {
          q: 'What is usually the biggest time drain in a changeover?',
          options: ['Fetching the tools from the cabinet', 'Connecting hoses and cables', 'Adjustment: trial and tweak until it is right', 'Cleaning the machine'],
          answer: 'Adjustment: trial and tweak until it is right',
          why: 'Trial and tweak is often half of a changeover, because the setting is not fixed.',
        },
      ],
      practice: [
        {
          q: 'You want to change a machine over to another product faster. Which steps of the SMED approach make the standstill itself shorter? Select all that apply.',
          kind: 'all',
          options: ['Move external work out of the stop', 'Run bigger batches, so changeovers come less often', 'Convert internal work to external work', 'Add an extra trial run at the end to be safe', 'Streamline what is left, for example with quick clamps'],
          answers: ['Move external work out of the stop', 'Convert internal work to external work', 'Streamline what is left, for example with quick clamps'],
          why: 'SMED moves external work out, converts internal to external and streamlines the rest. Bigger batches avoid changeovers instead of shortening them, and an extra trial run only lengthens the stop.',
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
          why: 'Internal and external differ in whether the machine must stop, the setting sheet fixes the settings and a fixed locator makes the setting right the first time.',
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
          q: 'From now on two people share the internal changeover work that took one person 30 minutes. What happens to the labour hours for that changeover?',
          options: ['They halve, because two people share the work', 'The labour hours double', 'They stay about the same or rise a little', 'The labour hours drop to zero'],
          answer: 'They stay about the same or rise a little',
          why: 'The machine stands still for less time, but the work itself remains. With coordination added it often costs a little more labour.',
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
          q: 'Internal changeover work takes one person 30 minutes. Two people now do it together, with a few minutes of extra coordination each. What do you expect for the time the machine stands still?',
          options: ['It drops, but by less than half, as coordination eats part of the gain', 'It halves, as two people get the same work done in half the time', 'It stays the same, as the work content of the changeover has not changed', 'It rises, as two people coordinating need more time than one working alone'],
          answer: 'It drops, but by less than half, as coordination eats part of the gain',
          why: 'Two people split the work, but coordination is a new task for both. With 4 minutes each, for example, 30 minutes becomes 15 + 4 = 19, not 15. Splitting work rarely halves the time cleanly.',
        },
        {
          q: 'A team has written out a machine changeover step by step. A large part turns out to be external work. What do you do with that part?',
          options: ['Delete that part, because external work is superfluous', 'Have two people do that part together during the stop', 'Do that part before the stop, so the machine stands still less', 'Do that part at the end of the stop, if there is time left'],
          answer: 'Do that part before the stop, so the machine stands still less',
          why: 'External work does not need the stopped machine. Doing it beforehand takes it out of the standstill. Same with a hockey substitution: you wait at the halfway line, mouthguard in and stick in hand. Anyone still looking for their shin pads has turned external work into internal work.',
        },
        {
          q: 'A team has made a machine changeover a good deal shorter. What makes sure that gain lasts?',
          options: ['A second workshop in a year’s time', 'Keeping the video safe as training for new people', 'A bonus for fast changeovers', 'A fixed method with an owner and a measured time'],
          answer: 'A fixed method with an owner and a measured time',
          why: 'Without a fixed method, someone who guards it and a measured time, the gain fades.',
        },
        {
          q: 'Why do you film the changeover instead of asking the setter how it goes?',
          options: ['So you can assess the setter later', 'People underestimate searching and walking; the video shows every step', 'The customer requires a video of every changeover at every single audit', 'A video is quicker than a conversation'],
          answer: 'People underestimate searching and walking; the video shows every step',
          why: 'Whoever does the work barely sees their own searching and walking time. The video with times makes it visible.',
        },
        {
          q: 'A SMED workshop cut a changeover from 48 to 28 minutes. Which signs show the gain is about to fade? Select all that apply.',
          kind: 'all',
          options: ['Nobody is named as owner of the standard sheet', 'The setter suggests a next improvement', 'Tools go missing from the changeover cart', 'The next die waits at the machine before the stop', 'Changeover times no longer go on the board'],
          answers: ['Nobody is named as owner of the standard sheet', 'Tools go missing from the changeover cart', 'Changeover times no longer go on the board'],
          why: 'A gain fades when nobody owns the standard, the cart empties and nobody measures any more. A setter with new ideas and a die ready before the stop are signs the method lives.',
        },
      ],
      practice: [
        {
          q: 'A first SMED round, with no investment, made a changeover 40% shorter. What usually comes next to shorten it further?',
          options: ['A second filming of the same changeover by a new team', 'Technical steps such as quick clamps, stops and presetting', 'A bonus for the setter per changeover that stays under target', 'Longer batches, so that the changeover comes round less often'],
          answer: 'Technical steps such as quick clamps, stops and presetting',
          why: 'After the organisational gains of the first round it gets more technical: quick clamps, fixed stops and presetting away from the machine. Longer batches avoid changeovers instead of shortening them.',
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
          why: 'The analysis puts every step on paper, the spaghetti diagram shows walking routes, the cart keeps everything ready and the standard fixes the method.',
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
          q: 'The cost of one changeover halves. What happens to the batch size that keeps total cost lowest, according to the classic formula?',
          options: ['It halves too', 'It drops by about 30%', 'It doubles', 'The batch size stays the same'],
          answer: 'It drops by about 30%',
          why: 'There is a square root in the formula. Half the setup cost gives √0.5 = 0.71 times the batch: about 30% smaller.',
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
          q: 'The EOQ formula balances the setup cost per changeover against the holding cost per part per year. A SMED project cuts the setup cost per changeover by 75%. What happens to the economic batch size?',
          options: ['It falls by 75% as well, as batch size moves in step with the setup cost', 'It stays the same, as the holding cost per part has not changed', 'It halves, as the batch size follows the square root of the setup cost', 'It rises, as cheaper changeovers make longer production runs attractive'],
          answer: 'It halves, as the batch size follows the square root of the setup cost',
          why: 'The best batch follows the square root of the setup cost. A quarter of the setup cost gives half the batch, because the square root of a quarter is a half. Cheaper changeovers mean smaller batches and less stock.',
        },
        {
          q: 'On a busy machine a fixed amount of time per week is left for changing it over. One changeover is going to take half as long. What happens to the number of changeovers you can do?',
          options: ['The number stays the same', 'The number roughly doubles', 'The number halves too', 'The number drops by about 30%'],
          answer: 'The number roughly doubles',
          why: 'The time budget stays the same. If a changeover takes half as long, about twice as many fit in.',
        },
        {
          q: 'A product is made in batches and demand is steady. How much of a batch sits in stock on average, and what is that called?',
          options: ['A quarter of a batch; this is the safety stock', 'About half a batch; this is the cycle stock', 'The stock left after the last changeover; the buffer', 'Nothing, because stock builds up before a breakdown'],
          answer: 'About half a batch; this is the cycle stock',
          why: 'Right after the batch the stock is full and just before the next one nearly empty, so on average there is about half a batch.',
        },
        {
          q: 'A machine has a lot of spare capacity. How do you look at setup cost there?',
          options: ['As on the bottleneck: every minute costs output', 'Changeovers are free there, so a batch of one', 'You take the machine’s hourly rate times the changeover time', 'Only the setter and start-up scrap count, no lost output'],
          answer: 'Only the setter and start-up scrap count, no lost output',
          why: 'With spare capacity the machine makes up the changeover time. The real costs are the setter’s hours and some scrap, so smaller batches pay.',
        },
        {
          q: 'Which two costs pull against each other when you choose a batch size?',
          options: ['Material cost and wage cost', 'Setup cost and holding cost', 'Transport cost and energy cost', 'Depreciation and sales cost'],
          answer: 'Setup cost and holding cost',
          why: 'Big batches mean lower setup cost but higher holding cost; small batches the other way round.',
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
          q: 'You want to know how often per week you can change a busy machine over to another product. Put the steps in the right order.',
          kind: 'order',
          items: ['Take the available time', 'Subtract the production time', 'Divide the budget by the changeover time', 'Spread the changeovers over the products'],
          why: 'Available time minus production time gives the budget, which you divide by one changeover and spread over the products.',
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
          why: 'Setup cost and holding cost pull against each other, cycle stock follows from the batch and the EOQ weighs both.',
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
          q: 'A machine makes ten products in a fixed repeating order, a product wheel. There are 15 hours a week for changeovers. Management wants each product to get its turn more often. What helps most?',
          options: ['Lengthen the batches, so a turn makes more of the products', 'Shorten the changeover: the same hours then buy more turns of the wheel', 'Add more products to the wheel, so a changeover serves more output', 'Plan by due date instead of the fixed sequence, so products come when ordered'],
          answer: 'Shorten the changeover: the same hours then buy more turns of the wheel',
          why: 'The wheel turns as often as the changeover hours allow. A shorter changeover gives more changeovers in the same hours, so each product comes round more often. The time between two turns is called the EPEI. More products or longer batches slow the wheel down.',
        },
        {
          q: 'A product wheel is a fixed order of products that a machine keeps repeating. Which two things set how long one turn can be?',
          options: ['The cost price and the selling price of the wheel', 'The changeover time budget and the stock you want to hold', 'The number of operators and the number of machines on the wheel', 'The batch size and the changeover time of one product'],
          answer: 'The changeover time budget and the stock you want to hold',
          why: 'The budget sets how many turns fit per week, the wanted stock how long a turn may take.',
        },
        {
          q: 'A plant plans a product wheel on a line with colourants and cleaning between products. Why do you put light before dark in it?',
          options: ['Dark products sell better when they are ready at the end of the week', 'Light colourant is cheaper in large batches', 'Light to dark needs less cleaning than the other way round', 'The machine runs faster on light colours'],
          answer: 'Light to dark needs less cleaning than the other way round',
          why: 'A trace of light disappears in dark. A trace of dark in white is scrap straight away.',
        },
        {
          q: 'A machine makes its products in a fixed repeating order, a product wheel. One product sells only in small numbers. How do you usually plan that product?',
          options: ['Every second or fourth turn, with a bit more stock', 'A batch every turn, however small', 'Never in the wheel; you plan that product separately outside it', 'Only when a rush order comes in for it'],
          answer: 'Every second or fourth turn, with a bit more stock',
          why: 'That way it doesn’t cost a changeover every turn, and a slightly bigger stock covers the longer gap.',
        },
        {
          q: 'EPEI is the time in which a machine makes each of its products once. You make that time shorter. What happens to batches and stock?',
          options: ['Batches get bigger and stock rises, with fewer changeovers', 'Batches get smaller and stock falls, with more changeovers', 'Batches and stock stay the same, just the order changes', 'The changeovers disappear, so the stock disappears too'],
          answer: 'Batches get smaller and stock falls, with more changeovers',
          why: 'Coming round more often means each batch has to cover less time. That costs more changeovers.',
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
          q: 'A machine makes several products in turn. What does each of these planning words mean?',
          kind: 'match',
          pairs: [
            ['EPEI', 'How often each product comes round on the machine'],
            ['Product wheel', 'A fixed sequence that is repeated'],
            ['High runner', 'A product that comes round every turn'],
            ['Changeover matrix', 'Time from each product to each other in a table'],
          ],
          why: 'EPEI is the interval, the wheel the fixed sequence, high runners come every turn and the matrix shows the changeover times per sequence.',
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
