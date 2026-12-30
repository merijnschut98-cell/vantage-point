// eng.lines (EN): Lines and automation, in six topics with four levels each: line design, robots, error-proofing, variants and changeover, control and data, business case.
export default {
  lessons: [
    {
      id: 'eng.lines.linebasics',
      gist: 'The station with the longest cycle time sets the output of the line, and every cycle time must stay at or below takt.',
      figure: 'eng.lines.buffer',
      film: 'eng.lines.linebasics',
      title: 'Reading a line: stations, cycle time and transport',
      pre: [
        {
          hint: 'Follow one product along the line in your head. What happens at the spot where it pauses?',
          q: 'On an assembly line a product pauses six times, each time at a different station. What happens at such a station?',
          options: ['The conveyor takes the product to the next stop', 'A lamp shows whether the line is still running', 'One fixed part of the work on it is done', 'The product waits until the customer needs it'],
          answer: 'One fixed part of the work on it is done',
          why: 'At each station the product gets something added: a screw, a lid, a test. Then it moves on to the next one. The conveyor only carries the product from one station to another.',
        },
      ],
      parts: [
        {
        id: 'follow',
        title: 'Follow one product',
        teach: [
          'An assembly line is a row of stations: workplaces where one fixed part of the work is done, such as fitting a seal or fastening four screws. The product travels from station to station and is complete at the end.\n\nWhen you walk a line, follow one product from start to finish. Count the stations, and at each one ask: what is added here, and is it done by a person or by a machine?',
        ],
        why: [
          'Work is cut into fixed steps so that many products are in progress at once, each at its own station. Following one product shows every step that adds something, and who or what does it.',
        ],
        simpler: [
          'Think of a relay race. Each runner covers a fixed stretch of the track and hands the baton on, and the baton only reaches the finish when every stretch has been run. On a line it works the same way: each station does its own stretch of the work.',
        ],
        film: true,
        ask: ['r4'],
      },
        {
        id: 'slowest',
        title: 'The slowest station',
        teach: [
          'The cycle time of a station is the time it needs for one product, from starting one to being ready for the next. Measure it with a stopwatch over ten products and take the typical value.\n\nThe station with the longest cycle time is the bottleneck: the whole line can go no faster than that station. A line with stations of 30, 40 and 35 seconds makes one product every 40 seconds.',
        ],
        why: [
          'A product can only leave a station when the work there is done, so the slowest station sets the pace for all the others. A stopwatch over several products gives the usual time, not a lucky one.',
        ],
        simpler: [
          'Think of the water in a garden hose. If the hose is kinked somewhere, that narrow spot decides how much water comes out, however far the tap is open. On a line the slowest station is that narrow spot: everything behind it waits.',
        ],
        ask: ['r1', 'r2'],
      },
        {
        id: 'takt',
        title: 'Takt and transport',
        teach: [
          'Takt is the other side: the time available per product to meet customer demand. 480 minutes of working time for 960 products gives 28,800 / 960 = 30 seconds. Every cycle time must stay at or below takt, or the line falls behind.\n\nTransport moves the product on: by hand, over a roller track, on a conveyor (a moving belt or chain), or on pallets: flat carriers that ride on the conveyor and hold the product in place.',
        ],
        why: [
          'The takt comes from what the customer asks for, not from the line, so it is the pace the line has to meet. A station that works slower than that pace delivers products later than the customer needs them.',
        ],
        simpler: [
          'Think of the timetable on a railway platform. Trains leave at the pace the passengers ask for, not at the pace that suits the driver. When loading takes longer than that pace, the crowd on the platform keeps growing.',
        ],
        ask: ['r0'],
      },
        {
        id: 'kinds',
        title: 'Manual or automatic',
        teach: [
          'Stations are manual (a person with hand tools), semi-automatic (a person loads, a machine such as a press or a screwing unit does the work) or fully automatic (a robot or machine does everything).\n\nYou recognise automatic stations by their guarding: fences, or light curtains that stop the machine when someone reaches in. And by a stack light: the lamp column that usually shows green for running, yellow for waiting and red for a fault.',
        ],
        why: [
          'How much a person does decides what you see on the floor. Fences, light curtains and stack lights show where a machine works alone, so you can tell the kind of station from a distance.',
        ],
        simpler: [
          'Think of mowing a lawn. A push mower needs a person pushing all the time. A ride-on mower needs a person to steer while the engine does the work. A robot mower cuts the grass while nobody stands outside. Stations come in these same kinds.',
        ],
        example: {
          kind: 'worked',
          text: 'You walk a line that assembles water pumps. Assume the customer needs 420 pumps per shift, and a shift has 7 hours of working time after breaks.\n\nTakt: 7 × 3,600 = 25,200 seconds / 420 = 60 seconds per pump. You time the four stations: housing 50 seconds (manual), impeller 55 seconds (semi-automatic press), cover 65 seconds (manual, 6 screws), test 45 seconds (automatic).\n\nThe cover station, at 65 seconds, is the bottleneck and it is above takt. The line makes 25,200 / 65 = 387 pumps per shift, 33 short. That is the station to look at first.',
        },
        ask: ['r3', 'c0', 'c1'],
      },
      ],
      said: 'What operators say: “The cover station can’t keep up, the pallets pile up in front of it every morning.” Products piling up in front of a station are the first sign of a bottleneck.',
      recall: [
        {
          q: 'A product must leave the line every 45 seconds to meet the customer’s demand (the takt). The slowest station needs 50 seconds. What happens over a shift?',
          options: ['Not much, because 50 seconds is close enough to the takt', 'The faster stations catch up the difference', 'The takt rises to 50 seconds by itself', 'The line makes fewer products than the customer needs'],
          answer: 'The line makes fewer products than the customer needs',
          why: 'The takt is set by the customer and the cycle time by the station. The slowest station is above takt, so the line falls a little further behind with every product.',
        },
        {
          q: 'A line has stations with cycle times of 38, 52, 45 and 40 seconds. Which station sets the output of the line?',
          options: ['The 38-second station', 'The 45-second station', 'The 52-second station', 'The last station on the line'],
          answer: 'The 52-second station',
          why: 'The slowest station is the bottleneck; the line can make no more than one product every 52 seconds.',
        },
        {
          q: 'Operators speed up the 38-second station of a line whose slowest station takes 52 seconds. What happens to the output of the line?',
          options: ['It rises by the time saved at that station', 'It rises, because the whole line is quicker now', 'It falls, because the stations then get out of step', 'Hardly anything: the 52-second station sets the pace'],
          answer: 'Hardly anything: the 52-second station sets the pace',
          why: 'The slowest station sets the output. Quicker work at another station only makes products wait in front of the 52-second station.',
        },
        {
          q: 'An operator places a part and presses two buttons, and then a press does the work. What kind of station is this?',
          options: ['Manual', 'Semi-automatic', 'Fully automatic', 'A buffer'],
          answer: 'Semi-automatic',
          why: 'The person loads and starts, the machine does the heavy or precise part. So while the operator is away, the station stands still. It is fully automatic only when loading and starting happen by themselves too.',
        },
        {
          q: 'You walk along an assembly line for the first time. What is a sensible way to start?',
          options: ['Count the operators on the shift', 'Follow one product from start to finish, station by station', 'Ask the planner for last year’s output figures of the line', 'Time the test station at the end'],
          answer: 'Follow one product from start to finish, station by station',
          why: 'Following one product shows every step, who or what does it, and where the product waits. Output figures and head counts say little about the flow itself.',
        },
      ],
      practice: [
        {
          q: 'A factory wants to automate, step by step, a station where covers are screwed on. Put the three forms in order, from the least to the most automation.',
          kind: 'order',
          items: ['A person places the cover and drives the screws by hand', 'A person places the cover, a machine drives the screws', 'A robot places the cover, a machine drives the screws'],
          why: 'Look at who places the part and who does the work. By hand, the person does both. Semi-automatic means the machine still waits for a person. Fully automatic means the placing happens by itself too, and the station can keep running when nobody is there for a moment.',
        },
        {
          q: 'You walk along an assembly line with an engineer. What do the words he uses mean?',
          kind: 'match',
          pairs: [
            ['Cycle time', 'The time a station needs for one product'],
            ['Takt', 'The time available per product to meet demand'],
            ['Bottleneck', 'The slowest station, which sets the output'],
            ['Stack light', 'The lamp column that shows running, waiting or fault'],
          ],
          why: 'Cycle time belongs to the station, takt to the customer. The slowest station is the bottleneck, and the stack light tells you the state of a machine at a glance.',
        },
      ],
      situation: {
        scene: 'Your first gemba walk (going to the floor to see the work) at a maker of garden pumps. The production manager says: “The line should make 420 a shift, but we never get past 390.”',
        ask: 'What do you ask first?',
        model: 'What is the cycle time of each station, measured on the floor, and which one is the longest? If one station takes 65 seconds against a takt of 60, that station sets the output and the rest of the line can only wait for it. Is it manual or automatic, and where do the pallets pile up?',
        rubric: [
          'Asks for the measured cycle time per station',
          'Compares the slowest station with takt',
          'Uses where products pile up as a clue to the bottleneck',
        ],
      },
      sayIt: 'Explain to a new colleague in 60 seconds what station, cycle time, takt and bottleneck mean on an assembly line.',
      terms: [
        {
          term: 'Station',
          def: 'A workplace on a line where one fixed part of the work is done.',
        },
        {
          term: 'Cycle time',
          def: 'The time a station needs for one product, from starting one to being ready for the next.',
        },
        {
          term: 'Takt',
          def: 'The time available per product to meet customer demand, such as 60 seconds when 60 an hour are needed.',
        },
        {
          term: 'Bottleneck',
          def: 'The slowest station, which sets the output of the whole line.',
        },
        {
          term: 'Conveyor',
          def: 'A moving belt or chain that carries products or pallets from station to station.',
        },
        {
          term: 'Stack light',
          def: 'The lamp column on a machine, usually green running, yellow waiting, red fault; colours can differ per plant.',
        },
      ],
    },
    {
      id: 'eng.lines.layout',
      gist: 'A buffer absorbs stops but costs space and stock and hides problems; inspect above all before a costly or irreversible step.',
      figure: 'eng.lines.buffer',
      film: 'eng.lines.layout',
      title: 'Line types, buffers and inspection',
      pre: [
        {
          q: 'A line has five stations (workplaces that each do one fixed part of the work) linked without buffers, so there is no room for waiting products between them. One station jams for 2 minutes. What happens to the other four?',
          options: ['They keep running at full speed', 'The station before it stops, the rest keep running', 'They all stop within a cycle or two', 'The station after it stops, the rest keep running'],
          answer: 'They all stop within a cycle or two',
          why: 'Without buffers, the stations before it cannot pass their product on (blocked) and the stations after it get nothing to work on (starved), almost at once. A cycle is the time one station takes per product.',
        },
      ],
      parts: [
        {
        id: 'types',
        title: 'Paced, unpaced and cells',
        teach: [
          'A line is a row of stations, workplaces that each do one fixed part of the work, which a product passes in order.\n\nIn a paced line everything moves at a fixed rhythm, the takt: the time available per product, for example 60 seconds when the customer needs 60 an hour. A conveyor, a moving belt or chain, carries the product on, and every station must finish in time. Car assembly works this way.',
          'In an unpaced line each station passes its product on when it is done, usually on pallets (flat carriers the product rides on) over a conveyor that keeps running, with small queues in between.\n\nA cell is a compact group of machines, often in a U shape, run by one to a few operators who walk with the work. Cells suit lower volumes and many variants (versions of the product); paced lines suit high, steady volumes.',
        ],
        why: [
          'Moving every product on at the takt keeps the flow steady, so the output follows the rhythm directly. The price is that each station has to finish its work in time, every time.',
          'Without a fixed rhythm each station can take the time its work needs, and small queues soak up the differences. A cell keeps the work close together, so operators can walk with the product.',
        ],
        simpler: [
          'Think of an escalator. Everyone steps on at the same rhythm and rides at the same speed, so nobody can linger on a step. A paced line moves products on in the same way, and each station must finish its work before the product has passed.',
          'Think of a pottery studio. Each potter works at their own speed, and unfinished pots wait on a shelf between the wheel, the glazing table and the kiln. A cell is more like a potter who walks round a small studio and does every step in turn.',
        ],
        ask: ['r3'],
      },
        {
        id: 'buffer',
        title: 'Buffers',
        teach: [
          'A buffer is a small queue of products between two stations. When a station stops, the buffer in front of it takes in what keeps coming, and the buffer after it keeps the next station fed.\n\nSize a buffer on the stop you want to ride through: a 3-minute stop at a cycle of 30 seconds (one product every 30 seconds) needs room for 180 / 30 = 6 products. Buffers cost floor space and stock, and they hide problems, so place them on purpose.',
        ],
        why: [
          'A buffer is a stock of waiting products. While a station is stopped, the next one can run only until that stock is gone, so the size follows from the stop length and the pace after it.',
        ],
        simpler: [
          'Think of a water tower. When the pump stops, the town still gets water for as long as the tower holds some. A bigger tower covers a longer stop, but it takes up ground and the water sits there waiting.',
        ],
        ask: ['r0', 'r1'],
      },
        {
        id: 'inspect',
        title: 'Where to inspect',
        teach: [
          'Where to inspect: right after the step that creates the risk, so you learn fast; before an expensive or irreversible step, such as painting or welding a housing shut; and before the bottleneck, the slowest station that sets the output of the whole line, so it never wastes time on a bad part.\n\nAn end-of-line test catches defects too, but late, when all the work is already in.',
        ],
        why: [
          'A bad product gets more expensive with every step that adds value or closes it up, so stopping it early is cheap. Checking right after the risky step also shows quickly which step went wrong.',
        ],
        simpler: [
          'Think of proofreading a letter before the envelope is sealed. When the envelope sits in the postbox, a typing mistake can no longer be fixed. The check belongs just before the step that cannot be undone.',
        ],
        ask: ['r2'],
      },
        {
        id: 'hard',
        title: 'Hard-linked lines',
        teach: [
          'A hard-linked line has stations joined without buffers. On the floor you see one stack light (the coloured lamp column on a machine) go red and the others turn yellow: waiting.\n\nAsk: “what happens here when the station next to it stops?” If the answer is “everything stops”, availabilities (the share of time each station can run) multiply: eight stations at 95% give about 66% for the line. Production wants big buffers for output; improvement people want small ones to expose problems.',
        ],
        why: [
          'Without buffers every station depends on its neighbours at every moment, so a stop spreads along the line at once. The availabilities then multiply, which is why the line ends up well below any single station.',
        ],
        simpler: [
          'Think of fairy lights wired in series. When a bulb dies, the whole string goes dark. A line without buffers behaves the same way: each station is a bulb, and every stop switches the others off as well.',
        ],
        example: {
          kind: 'worked',
          text: 'An unpaced assembly line has four stations, each taking about 40 seconds per product. Station 3 is a press-fit unit: a small press that pushes a bearing (a metal ring that lets a shaft turn smoothly) tightly into a housing.\n\nIt jams several times per shift, about 4 minutes each time. There is room for 1 product between stations. When station 3 jams, stations 1 and 2 stop within a minute or two and station 4 stands idle. The team wants to make stations 1 and 2 faster.\n\nThat does nothing: they are blocked, they cannot pass their product on to station 3.\n\nFirst, buffers around station 3: a 4-minute stop at 40 seconds is 240 / 40 = 6 products, so room for about 6 before and 6 after keeps the others running through a typical jam. Second, attack the jams themselves, because buffers absorb stops, they do not remove them. And check whether station 3 is also the slowest, because then it needs protection most.',
        },
        film: true,
        ask: ['r4', 'c0', 'c1'],
      },
      ],
      said: 'What engineers say: “It’s hard-linked, there’s no buffer. Every hiccup at the press stops the whole line.” Hard-linked means no room for products between the stations.',
      recall: [
        {
          q: 'A glue station stops for about a minute a few times an hour. The weld robot just before it is costly, and the team wants it to keep working during those stops. Which buffer does that?',
          options: ['One that is kept full, between the robot and the glue station', 'One with free places, between the glue station and the next one', 'One with free places, between the robot and the glue station', 'One that is kept full, between the robot and the station before it'],
          answer: 'One with free places, between the robot and the glue station',
          why: 'While the glue station stands still, the robot can only carry on if it has somewhere to put its products: empty places between the two. A full buffer there leaves it blocked, and a buffer elsewhere serves other stations.',
        },
        {
          q: 'Between the stations of a line there are large buffers: places where many products can wait. What is the main downside of that?',
          options: ['They make the stations run slower and stop more often', 'They add stock and waiting, and hide problems', 'They make the line paced and rigid', 'They make inspection impossible'],
          answer: 'They add stock and waiting, and hide problems',
          why: 'A buffer absorbs a short stop: the rest keeps working. But that also means nobody notices that something stands still, and each product waits longer before it is finished. All those products cost money and space too.',
        },
        {
          q: 'Halfway along a line a lid is glued on that can never come off again. Where does a check of the inside bring you the most?',
          options: [
            'At the end of the line, when the product is finished',
            'At the start, before the first station',
            'Just before the station that glues the lid on',
            'Just after the station that glues the lid on',
          ],
          answer: 'Just before the station that glues the lid on',
          why: 'Before the gluing you can still see and repair a fault. After that you have to throw the whole product away, with all the work in it. At the start of the line there is no inside to check yet.',
        },
        {
          hint: 'Picture yourself working on such a line. What makes you finish in time, even if you would like a bit longer?',
          q: 'On a paced line one operator finishes sooner than another. What decides when the products move one station on?',
          options: ['The conveyor, which moves on by itself', 'The operators, once the last one is done', 'The supplier that is the slowest', 'The final test, which releases products'],
          answer: 'The conveyor, which moves on by itself',
          why: 'The conveyor moves on after the same time each round: the takt, the time available per product. Each station must be done by then, whether you work fast or slowly. Anyone who cannot make it needs help or has to stop the line.',
        },
        {
          q: 'Eight stations that each run 95% of the time are linked without any buffer. How does the line as a whole do?',
          options: ['About 95%, because the stations are alike in speed', 'Better than 95%, because the stations help each other', 'It depends on the slowest station', 'Clearly less than 95%, because every stop stops the line'],
          answer: 'Clearly less than 95%, because every stop stops the line',
          why: 'In a hard-linked line one stop stops everything, so the availabilities multiply and the line ends up clearly lower, around two thirds.',
        },
      ],
      practice: [
        {
          q: 'A plant can link the stations of a line in different ways. Which description goes with which type of line?',
          kind: 'match',
          pairs: [
            ['Paced line', 'All products move on at the same time, in a fixed rhythm'],
            ['Unpaced line', 'Each station passes the product on when it is done'],
            ['Cell', 'A compact group of machines where operators walk with the work'],
            ['Hard-linked line', 'Stations without buffers, so one stop stops all'],
          ],
          why: 'A paced line moves as a whole, an unpaced line lets each station keep its own pace with queues in between. A cell keeps the work compact, and without buffers one stop reaches every station.',
        },
        {
          q: 'On some lines each product goes straight to the next station, with no place to wait. Such a line is called hard-linked. You walk along a line. How can you see that it is built this way? Select all that apply.',
          kind: 'all',
          options: ['If one station stops, its neighbours soon stand still too', 'There are long queues of products between the stations', 'One lamp turns red and soon after the others turn yellow', 'A station works on while its neighbour stands still'],
          answers: ['One lamp turns red and soon after the others turn yellow', 'If one station stops, its neighbours soon stand still too'],
          why: 'Without places to wait, the station before cannot pass its product on and the station after gets nothing. The yellow lamps mean: I am not broken, but I am waiting. Queues of products and stations that work on belong to a line with buffers.',
        },
      ],
      situation: {
        scene: 'You’re at a supplier of electric motors. They are designing a new line, and the engineer shows a layout with eight stations linked directly, without buffers, “to keep stock low”.',
        ask: 'What do you ask about the layout?',
        model: 'What availability, the share of time it can run, do you expect per station, and what happens to the line when one stops? With eight hard-linked stations at 95% each, the line ends up around 66%. Which stations have the longest or most frequent stops, and could a small buffer around those protect the rest? And where do we inspect: before the step where the motor is closed up?',
        rubric: [
          'Asks what happens to the line when one station stops',
          'Notes that availabilities multiply in a hard-linked line',
          'Proposes targeted buffers and an inspection point before an irreversible step',
        ],
      },
      sayIt: 'Explain to a project manager in 60 seconds why a few well-placed buffers can raise the output of a line.',
      terms: [
        {
          term: 'Paced line',
          def: 'A line that moves at one fixed rhythm; every station must finish within the takt.',
        },
        {
          term: 'Cell',
          def: 'A compact group of machines that belong together, often U-shaped and run by a few operators who walk with the work. With robots: the workplace of one or more robots and what goes with them, often behind a fence.',
        },
        {
          term: 'Buffer',
          def: 'A small queue of products between stations, so one stop does not stop the others at once.',
        },
        {
          term: 'Hard-linked',
          def: 'Stations joined without buffers, so one stop stops them all.',
        },
      ],
    },
    {
      id: 'eng.lines.buffers',
      gist: 'A buffer needs stop duration divided by cycle time in slots, enough for most stops, and only works if it can refill after a stop.',
      figure: 'eng.lines.buffer',
      film: 'eng.lines.buffers',
      title: 'Sizing buffers: blocking, starving and refilling',
      pre: [
        {
          q: 'Two stations are joined by a buffer with room for 10 products. Both take exactly 30 seconds per product. After a stop of the second station the buffer is full. What happens to the buffer next?',
          options: ['It stays full, because station 1 is no faster than station 2', 'It empties again by itself within a minute', 'The buffer overflows onto the floor', 'The second station speeds up to empty it again'],
          answer: 'It stays full, because station 1 is no faster than station 2',
          why: 'A buffer only fills or empties when one side runs faster than the other. With equal speeds it keeps the level the last stop left behind.',
        },
      ],
      parts: [
        {
        id: 'blocked',
        title: 'Blocked and starved',
        teach: [
          'Two words describe every stop on a line. A station is blocked when it has finished a product but cannot pass it on, because the place after it is full. It is starved when it is ready to work but nothing arrives.\n\nWhen station 3 stops, stations 1 and 2 soon become blocked and station 4 starved. A buffer decouples two stations: each can keep working for a while when the other stops.',
        ],
        why: [
          'A station that cannot pass its product on must stop, and a station that gets nothing has nothing to do. A buffer between them lets each keep working for a while when the other stops.',
        ],
        simpler: [
          'Think of a dishwasher with a rack at each end. When the rack for clean dishes is full, the washing stops, because nowhere is left to put them. When no dirty plates arrive, it simply waits. A buffer is the extra room that delays those problems.',
        ],
        film: true,
        ask: ['r4'],
      },
        {
        id: 'size',
        title: 'How big a buffer',
        teach: [
          'The size follows from the stop you want to ride through: stop length divided by the cycle time of the station that keeps working. A 4-minute stop at a 30-second cycle needs 240 / 30 = 8 places.\n\nDo not size on the longest breakdown. A common choice is a stop length that most stops stay under, as a rule of thumb about 80 to 90% of them, taken from the machine data. A two-hour breakdown needs a repair, not a buffer of 240 products.',
        ],
        why: [
          'The next station keeps running only as long as the buffer holds products, one per cycle. So the places needed are the length of the stop divided by the cycle time of the station that keeps working.',
        ],
        simpler: [
          'Think of a power bank for your phone. How long the phone keeps running when the socket is gone depends on how much the bank holds and how fast the phone draws from it. A longer outage needs a bigger power bank.',
        ],
        ask: ['r0', 'r3'],
      },
        {
        id: 'refill',
        title: 'Refilling a buffer',
        teach: [
          'A buffer only works if it can refill. After a stop, the station before it must run faster than the station after it, or the buffer never recovers. That difference in output rate is the spare capacity.\n\nExample: upstream at 25 seconds makes 144 an hour, downstream at 30 seconds 120 an hour. The buffer fills at 24 an hour, so 12 places take half an hour. A second stop within that half hour is not fully covered.',
        ],
        why: [
          'A buffer only gains products when the station before it makes more than the station after it takes. The gap between those two rates is the speed at which the buffer refills.',
        ],
        simpler: [
          'Think of a bath filling while the drain leaks. If the tap pours in only slightly more than the drain lets out, the water level climbs very slowly. A buffer after a stop recovers at the difference between inflow and outflow.',
        ],
        ask: ['r1'],
      },
        {
        id: 'protect',
        title: 'Protect the bottleneck',
        teach: [
          'Protect the bottleneck first. Every minute it stands still is lost for the whole line, so keep the buffer in front of it full (against starving) and the buffer after it nearly empty (against blocking). A stop at the bottleneck itself is lost whatever the buffers.\n\nThe first places of a buffer give the most; each extra place adds less output but the same floor space and WIP (work in progress, the products inside the line).',
        ],
        why: [
          'Time lost at the bottleneck is lost for the whole line, so it must never wait for a product or for room. The first places of a buffer remove most of the waiting; later places add mostly stock.',
        ],
        simpler: [
          'Think of the narrow gate at a stadium entrance. If the queue before the gate runs dry, the gate stands idle, and every idle moment is lost for the crowd. A full queue before the gate and free space behind it keep the gate busy.',
        ],
        ask: ['r2'],
      },
        {
        id: 'gearbox',
        title: 'The gearbox line',
        example: {
          kind: 'faded',
          text: 'A gearbox line has a press, station B, at 30 seconds per product, with short stops: most last under 3 minutes and they come about every 20 minutes. Station C after it is the bottleneck, a leak tester at 36 seconds.\n\nStep 1, size: to keep C fed through a 3-minute stop of B, the buffer must hold 180 / 36 = 5 products, and it must be full when B stops.',
          ask: 'How long does that buffer take to refill after a stop, and is that fast enough?',
          reveal: 'B makes 3,600 / 30 = 120 an hour, C 3,600 / 36 = 100 an hour. The buffer refills at 20 an hour, so 5 places take 5 / 20 = 0.25 hour: 15 minutes.\n\nA stop every 20 minutes leaves about 17 minutes of running between stops, so the buffer is refilled just in time, with about 2 minutes to spare. If stops start coming every 10 minutes, a bigger buffer does not help much, because it never gets full: then reduce the stops at B.',
        },
        ask: ['r5', 'c0', 'c1'],
      },
      ],
      said: 'What engineers say: “The buffer is there, but it never fills up again before the next stop.” That means the station in front of it has too little spare capacity.',
      recall: [
        {
          q: 'A station before a buffer sometimes stops. The station after it must then keep working. What decides how many products the buffer must hold?',
          options: ['The cycle time before the buffer, doubled', 'The stop length divided by the cycle time after the buffer', 'The shortest stop, because longer ones need other measures', 'The number of stations, one place per station'],
          answer: 'The stop length divided by the cycle time after the buffer',
          why: 'The station after the buffer uses one product per cycle, so the buffer must hold the stop length divided by that cycle time.',
        },
        {
          q: 'Between two stations there is a buffer: a place where products wait. A long stop has emptied it. The station before it works only slightly faster than the station after it. What does that mean for the buffer?',
          options: ['It refills at once, because any difference is enough', 'It does not refill, because the stations must be equally fast to fill it', 'It fills up only slowly, so at a quick second stop there is still little in it', 'The bigger the buffer, the faster it refills'],
          answer: 'It fills up only slowly, so at a quick second stop there is still little in it',
          why: 'Only what the first station makes beyond what the second one uses stays in the buffer. If that difference is small, filling takes long. If the first station stops again soon after, the second quickly runs out of work.',
        },
        {
          q: 'One station is the slowest and decides how much the line makes (the bottleneck). Before and after it there is a buffer: a place where products can wait. How full should they be, so that this station stands still as little as possible?',
          options: ['Nearly empty in front of it and nearly full after it', 'Both buffers full', 'Both buffers empty', 'Full in front of it and nearly empty after it'],
          answer: 'Full in front of it and nearly empty after it',
          why: 'If enough is waiting in front, the station has work when an earlier station stops. If there is room after it, it can pass on its products when a later station stops. A full buffer after it does not help: then it gets stuck.',
        },
        {
          q: 'One station in a line breaks down for about 2 hours at a time. Someone wants to cover that with stock between stations. What do you advise?',
          options: ['Attack the breakdowns, because a buffer cannot cover them', 'Add a buffer that holds 2 hours of products', 'Slow the whole line down to keep up with the breakdowns', 'Take the buffers out of the line altogether'],
          answer: 'Attack the breakdowns, because a buffer cannot cover them',
          why: 'Buffers are for short, frequent stops. Long breakdowns need repair and maintenance, not hours of stock. A buffer sized for a two-hour stop starts to look a lot like a warehouse.',
        },
        {
          q: 'Station 3 stops. Station 2 has finished a product but cannot pass it on, and station 4 is ready to work but gets nothing. What are they called?',
          options: ['Station 2 is starved and station 4 is blocked', 'Station 2 is blocked and station 4 is starved', 'Both are starved', 'Both are blocked'],
          answer: 'Station 2 is blocked and station 4 is starved',
          why: 'A station that cannot pass its product on is blocked; a station that is ready but gets nothing is starved.',
        },
        {
          q: 'In a simulation, output rises clearly when a buffer grows from 2 to 6 places and hardly at all from 6 to 12 places. What does that suggest?',
          options: ['The simulation must be wrong, because the places should add equal amounts of output', 'The buffer has stopped refilling after 6 places', 'The first places do most of the work, extra places mainly add stock', 'The line has lost its bottleneck'],
          answer: 'The first places do most of the work, extra places mainly add stock',
          why: 'The first places give the most. Each extra place adds less output but the same floor space and work in progress.',
        },
      ],
      practice: [
        {
          q: 'At a line you hear words about waiting and stock between stations. What does each mean?',
          kind: 'match',
          pairs: [
            ['Blocked', 'A station has finished a product but cannot pass it on'],
            ['Starved', 'A station is ready to work but nothing arrives'],
            ['Spare capacity', 'How much faster a station can run than the one after it'],
            ['WIP', 'The products inside the line, in stations and buffers'],
          ],
          why: 'Blocked and starved describe the two kinds of waiting, spare capacity is what refills a buffer, and WIP is everything that is inside the line.',
        },
        {
          q: 'Two stations on a line often wait for each other. An engineer wants to make room for a short row of products between them: a buffer. What can you expect from it? Select all that apply.',
          kind: 'all',
          options: ['The cause of the stops disappears', 'One station can keep working for a while when the other stops', 'You no longer notice a breakdown of two hours', 'The buffer fills up when the first station works faster', 'The first few places help most'],
          answers: ['One station can keep working for a while when the other stops', 'The buffer fills up when the first station works faster', 'The first few places help most'],
          why: 'The first places absorb the short stops, and those happen most often. Each further place helps less. The cause of a stop simply stays, and no buffer is big enough for a two-hour breakdown.',
        },
      ],
      situation: {
        scene: 'At a maker of heating boilers the production manager wants to double every buffer on a 7-station line, “because we lose output on stops”. The bottleneck is the burner test.',
        ask: 'What do you ask before agreeing?',
        model: 'Where are the stops that cost output: before the burner test, after it, or at the test itself? A stop at the bottleneck is lost whatever the buffers. Do the stations in front of it have enough spare capacity to refill a bigger buffer? And can we see output against buffer size, because the first places help most and the rest mainly add stock?',
        rubric: [
          'Asks where the stops are relative to the bottleneck',
          'Checks that there is spare capacity to refill a buffer',
          'Asks for output against buffer size before adding places',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds why a bigger buffer does not help unless the station in front of it is faster.',
      terms: [
        {
          term: 'Blocked',
          def: 'A station that has finished a product but cannot pass it on, because the place after it is full.',
        },
        {
          term: 'Starved',
          def: 'A station that is ready to work but gets no product from before it.',
        },
        {
          term: 'Spare capacity',
          def: 'How much faster a station can run than the one after it; what refills a buffer after a stop.',
        },
        {
          term: 'WIP',
          def: 'Work in progress: all products that are inside the line, in stations and buffers.',
        },
      ],
    },
    {
      id: 'eng.lines.simulation',
      gist: 'Work in progress equals output times lead time (Little\'s law); simulate a coupled line for costly decisions and validate the model first.',
      figure: 'eng.lines.buffer',
      title: 'Line simulation, Little’s law and ramp-up',
      pre: [
        {
          hint: 'Imagine the line stops right now and you have to count the WIP. Where would you walk, and where not?',
          q: 'A product that starts on a line now has to wait for all the work still ahead of it. To estimate how long that takes, you count the WIP (work in progress). What do you count?',
          options: ['The products a station is working on right now', 'The products in the stations, buffers and finished-goods store', 'The products waiting in the buffers for a station', 'The products in the stations and in the buffers'],
          answer: 'The products in the stations and in the buffers',
          why: 'WIP is work that has started but is not finished: in a station and in a buffer in between. Leave out the buffers and the line looks faster than it is. The finished-goods store only counts if you want to know all the stock: the work there is done.',
        },
      ],
      parts: [
        {
        id: 'averages',
        title: 'Why averages mislead',
        teach: [
          'A spreadsheet with average cycle times and availabilities gives the capacity of a line if nothing interacts. Real lines interact: a stop here starves a station there, two stops overlap, one robot serves two stations. Averages then promise more than the line makes.\n\nDiscrete-event simulation models every product, stop and repair as an event in time, with its real spread. Tools such as Plant Simulation, FlexSim or Arena run months of production in minutes and show output, buffer levels and blocking per station.',
        ],
        why: [
          'Stops at one station starve or block its neighbours, and stops at different stations can overlap in time. Averages smooth all of that away, so a model that plays each event shows what a spreadsheet cannot.',
        ],
        simpler: [
          'Think of the queue at a ski lift. When a skier falls at the entrance, everyone behind has to wait, and the average speed over the day hides that. Only watching each person shows where the queue stalls.',
        ],
        ask: ['r4'],
      },
        {
        id: 'when',
        title: 'When to simulate',
        teach: [
          'Simulate when the decision is expensive and the line is coupled: a new line, buffer sizes over many stations, mixed variants, robots or AGVs (driverless carts) shared between stations. For one machine or a steady flow, a spreadsheet is enough.\n\nThe model is only as good as its stop data: MTBF, the mean time between failures, and MTTR, the mean time to repair, per station and with their spread. Ask where they come from: machine data from a similar line, or a supplier’s guess.',
        ],
        why: [
          'A simulation costs time and data, so it pays only where stations influence each other and the decision is expensive. The result is only as good as the stop data that goes in, with their spread.',
        ],
        simpler: [
          'Think of a weather model. It is worth running for a storm that crosses many regions, but nobody runs it to decide whether the washing outside will dry. The effort belongs where many things act on each other.',
        ],
        ask: ['r2'],
      },
        {
        id: 'validate',
        title: 'Validate and sanity check',
        teach: [
          'Trust the model only after it reproduces today. Run it on a past month of a similar line and compare its output with what that line really made; if it is far off, the stop data or the logic is wrong.\n\nLittle’s law is the quick sanity check: WIP = throughput × lead time. A line that makes 100 per hour with 50 products inside has a lead time of half an hour. Past the first few places, bigger buffers often raise output a little and lead time a lot.',
        ],
        why: [
          'A model that cannot reproduce a known past gives no reason to trust its prediction. Little’s law holds for any stable line, so it is a quick check that the numbers fit together.',
        ],
        simpler: [
          'Think of a navigation app that must show the route you drove yesterday correctly. Only when it matches what happened do you believe its advice for tomorrow. Little’s law is the quick sum that spots a route that cannot be right.',
        ],
        pictures: [
          {
            id: 'eng.lines.simulation.little',
            alt: 'Little’s law as the quick check on the example: 40 products inside and 112 per hour mean about 21 minutes in the line, close to the planned 20.',
          },
        ],
        ask: ['r3', 'r0'],
      },
        {
        id: 'ramp',
        title: 'Ramp-up',
        teach: [
          'A new line does not start at its target. Ramp-up, the weeks to months from first part to full output, is planned as a curve with weekly targets for output and OEE (the share of the ideal output really made). The simulation gives the end point; the ramp-up curve says when the money comes in.\n\nCredible questions: “Which stop data did you use? Did you validate the model? Where does output flatten as you add buffer places? Which scenario breaks the line?”',
        ],
        why: [
          'A new line has to be tuned, repaired and learned before it runs at its design speed, so output climbs over weeks to months. A curve with weekly targets shows when the money comes in.',
        ],
        simpler: [
          'Think of a marathon training plan. In the early weeks the pace is slow and tiring, and race pace only comes after a long build-up. A new line also needs time before it runs at full pace.',
        ],
        ask: ['r1'],
      },
        {
        id: 'check',
        title: 'The integrator’s model',
        pictures: [
          {
            id: 'eng.lines.simulation.stops',
            alt: 'Table: the model stops exactly 3 minutes every 2 hours, real stops last 30 seconds to 20 minutes and they cluster.',
          },
        ],
        example: {
          kind: 'faded',
          text: 'An integrator presents a simulation of a new seven-station line: 112 products per hour against a target of 105. In the model each station stops for exactly 3 minutes every 2 hours. The buffers hold 4 products each, and the line holds about 40 products in total.\n\nStep 1, Little’s law: with 40 products inside and 112 leaving per hour, a product spends about 21 minutes in the line. That is close to the planned 20 minutes, so the logic looks sane.',
          ask: 'What do you check next before you trust the 112?',
          reveal: 'The stops. Real stops are not exactly 3 minutes every 2 hours: some last 30 seconds, some 20 minutes, and they cluster. Fixed stops make buffers look far more effective than they are.\n\nAsk for stop distributions from machine data of a similar line, a rerun, and a validation of the model against an existing line. If output then drops below 105, discuss buffers or the worst station before the order is placed, not during ramp-up.',
        },
        ask: ['r5', 'c0', 'c1'],
      },
      ],
      said: 'What engineers say: “Garbage in, garbage out: with average stop times every simulation looks great.” They mean the stop data decide the answer.',
      recall: [
        {
          hint: 'Think of a queue at a till: how many people are in it is tied to two other things. Which ones?',
          q: 'There are 60 unfinished products on a line. Every minute one product is completed. About how long does a new product take to get through the line?',
          options: ['About 60 minutes, as there are 60 ahead of it', 'About 1 minute, as that is how often one is finished', 'That depends on the number of stations on the line', 'That depends on how many products are rejected'],
          answer: 'About 60 minutes, as there are 60 ahead of it',
          why: 'It is like a queue at the till: the longer the queue, the longer you wait. This is called Little’s law: products in the line = output times time in the line. To deliver faster at the same output, put less work on the line.',
        },
        {
          hint: 'The plan already has a target for output. What can a second figure tell that the count alone cannot?',
          q: 'A new line is being started up. For each week there is a target for the number of products and for OEE, a percentage. What does that percentage show?',
          options: ['The share of the planned time that the line runs', 'The share of the ideal output that the line really makes', 'The share of the products that are right first time', 'The share of the weekly target that the line reaches'],
          answer: 'The share of the ideal output that the line really makes',
          why: 'OEE compares the real output with what the line would have made in the ideal case. Running time and good products are part of it, but each is only one piece. The weekly target is no yardstick: during start-up it is lower on purpose.',
        },
        {
          lintOk: 'A takt sum is the neighbouring calculation a learner may confuse with a simulation; a spreadsheet is enough for it.', q: 'A factory can simulate one of four plans in advance: replay every product and every stop on a computer. For all four there already is a spreadsheet with averages. For which plan does the simulation add most?',
          options: ['The plan with the highest price: a stand-alone robot cell', 'The plan with the largest volume: one machine, one product', 'The plan with the most variants: stations that share robots', 'The plan with the shortest takt: one manual station'],
          answer: 'The plan with the most variants: stations that share robots',
          why: 'If stations share a robot, a stop here makes something wait over there. Averages do not show that; a simulation does. A high price is a good reason to simulate when stations influence each other; for a stand-alone cell the spreadsheet is enough.',
        },
        {
          q: 'A supplier has rebuilt your new line in a computer model, with stop data from your own machines. According to the model the line reaches the promised number. What do you ask first, to know whether the model is right?',
          options: ['Work out what extra buffer places bring', 'Run a week with many more breakdowns', 'Show which station sets the output', 'Let it replay a month of an existing line'],
          answer: 'Let it replay a month of an existing line',
          why: 'If the model matches what an existing line really made, the data and the logic are right. Only then do the other questions mean something. You run buffers, breakdowns and the slowest station to improve the line, and that takes a model that is right.',
        },
        {
          q: 'A coupled line has been running for a year. A spreadsheet with the measured averages of every station says 100 products an hour, but the line makes fewer. What is the most likely explanation?',
          options: ['A stop at one station makes its neighbours wait too', 'The supplier quoted cycle times that were too good', 'The line is still in its start-up phase and learning', 'The slowest station was left out of the spreadsheet'],
          answer: 'A stop at one station makes its neighbours wait too',
          why: 'If one station stops, the next gets nothing and the one before cannot pass anything on. An average per station does not show that. Optimistic figures or a start-up phase explain such a gap on a new line, but here the figures were measured and the line has run for a year.',
        },
        {
          q: 'In a computer model of a line you enter for each station how long it runs between two failures and how long a repair takes. Which station stops often but is soon working again?',
          options: ['Long time between failures and long repair time', 'Short time between failures and short repair time', 'Long time between failures and short repair time', 'Short time between failures and long repair time'],
          answer: 'Short time between failures and short repair time',
          why: 'Often means a short MTBF, the time between failures. Quickly fixed means a short MTTR, the repair time.',
        },
      ],
      practice: [
        {
          q: 'A computer model has to predict what a new line will make. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Collect stop data per station, with their spread',
            'With that data, replay a past month of a similar line',
            'Compare the result with what that line really made',
            'Test buffers and scenarios with the proven model',
          ],
          why: 'The data come first, then the model is run on a known past and compared with what really happened. Only a model that passes that check is used to predict.',
        },
        {
          q: 'An engineer builds a computer model of a line with stops. What do the words she uses mean?',
          kind: 'match',
          pairs: [
            ['Discrete-event simulation', 'A model that plays every product, stop and repair as an event'],
            ['MTBF', 'The average running time between two stops'],
            ['MTTR', 'The average length of a stop'],
            ['Little’s law', 'WIP equals throughput times lead time'],
          ],
          why: 'A simulation plays events, MTBF and MTTR describe the stops it needs, and Little’s law is the quick check on the result.',
        },
      ],
      situation: {
        scene: 'At a supplier of car seats the operations director has a simulation from the integrator: the new line makes 8% more than needed. The investment decision is next week.',
        ask: 'What do you ask about the simulation?',
        model: 'Which stop data went in: real MTBF and MTTR with their spread from a similar line, or supplier averages? Has the model been checked against an existing line? What happens to output if stops last 50% longer? And which ramp-up curve is in the business case, because the 8% only counts at full speed.',
        rubric: [
          'Asks where the stop data come from and whether they have spread',
          'Asks for validation against a real line',
          'Asks for a stress scenario and the ramp-up curve',
        ],
      },
      sayIt: 'Explain to an operations director in 60 seconds what a line simulation can and cannot tell him.',
      terms: [
        {
          term: 'Discrete-event simulation',
          def: 'A computer model that plays every product, stop and repair as an event in time, to predict a line’s output.',
        },
        {
          term: 'MTBF',
          def: 'Mean time between failures: the average running time between two stops.',
        },
        {
          term: 'MTTR',
          def: 'Mean time to repair: the average length of a stop.',
        },
        {
          term: 'Little’s law',
          def: 'WIP = throughput × lead time; true for any stable line or queue.',
        },
      ],
    },
    {
      id: 'eng.lines.robotbasics',
      gist: 'A robot arm usually has six axes; the tool on the wrist decides the job, and every taught position is a position of the TCP.',
      figure: 'eng.lines.robotcell',
      film: 'eng.lines.robotbasics',
      title: 'What a robot is: axes, gripper and teach pendant',
      pre: [
        {
          q: 'An industrial robot arm has six joints that each turn. What are those joints called?',
          options: ['Stations', 'Grippers', 'Axes', 'Pallets'],
          answer: 'Axes',
          why: 'Each joint turns around its own axis, like your wrist and your elbow. With six axes the arm can reach almost any point and also hold its hand there in almost any position. With fewer axes it can handle fewer positions.',
        },
      ],
      parts: [
        {
        id: 'axes',
        title: 'Axes and controller',
        teach: [
          'An industrial robot is an arm on a fixed base, bolted to the floor. Its joints each turn, driven by an electric servo motor (a motor that moves to an exact position and holds it), and each joint is called an axis. Most robots on a line have six: the base turns, the shoulder and elbow lift, and three wrist axes turn and tilt the hand.\n\nNext to it stands the controller: a cabinet with the computer and the drives that move the arm.',
        ],
        why: [
          'Each joint turns by its own motor, and the angles of all joints together decide where the hand ends up. More joints mean the hand can approach a point from more directions.',
        ],
        simpler: [
          'Think of an adjustable desk lamp. Its joints at the base, the middle and the head turn independently, and together they let the light reach over the whole desk at any angle. The robot arm works like that lamp, with motors in the joints instead of springs.',
        ],
        film: true,
        ask: ['r4'],
      },
        {
        id: 'tool',
        title: 'The tool makes the job',
        teach: [
          'The robot does nothing useful until a tool is mounted on its wrist. For handling that is a gripper: two or three fingers that close on the part, usually driven by compressed air, or suction cups that hold a flat part by vacuum. For welding it is a welding torch; for gluing, a glue nozzle.\n\nThe same robot can load a machine today and weld tomorrow: the tool makes the job.',
        ],
        why: [
          'The arm only positions a point in space; what happens there depends on what is mounted on the wrist. Swapping the tool changes the job without changing the arm.',
        ],
        simpler: [
          'Think of a power drill with a case of bits. The drill itself only spins, and the bit decides whether you drill, screw or sand. A robot wrist works like that: the arm moves, and the mounted tool does the real work.',
        ],
        ask: ['r3'],
      },
        {
        id: 'tcp',
        title: 'The tool centre point',
        teach: [
          'A robot program is a list of positions of one point: the tool centre point, or TCP, the working tip of the tool. For a gripper that is the point between the fingers; for a welding torch, the tip of the wire.\n\nIf the tool gets bent in a collision, the real tip moves and every position is off by the same amount. That is why a setter checks the TCP after a crash.',
        ],
        why: [
          'The program stores where the tip should be, not where the tool is mounted. If the tool bends, the tip sits somewhere else while the stored positions stay the same, so everything shifts alike.',
        ],
        simpler: [
          'Think of writing with a pen whose tip got bent. Your hand follows the same lines, but the ink lands a little beside where you meant. Every letter is off in the same direction, until you correct for the new tip.',
        ],
        ask: ['r1'],
      },
        {
        id: 'pendant',
        title: 'The teach pendant',
        teach: [
          'Positions are taught with the teach pendant: a heavy tablet on a cable with keys or a joystick, an emergency stop and an enabling switch on the back. The robot only moves while that switch is held in its middle position; let go or squeeze hard, and it stops.\n\nIn the usual manual mode, at reduced speed, the tool moves at most 250 mm per second. In automatic mode, with nobody inside the cell, the robot runs at full speed.',
        ],
        why: [
          'The enabling switch needs a held, middle grip, so a person who lets go or panics stops the robot automatically. Reduced speed in manual mode gives a person next to the arm time to react.',
        ],
        simpler: [
          'Think of a hedge trimmer with a safety trigger. It cuts only while the trigger is held at the right spot, and letting go stops the blades. The pendant switch gives the same protection to the setter standing next to the robot.',
        ],
        ask: ['r2', 'r0', 'c1'],
      },
        {
        id: 'teach',
        title: 'Teaching a new place',
        example: {
          kind: 'worked',
          text: 'A setter must teach a new place position, 1.5 metres from where the robot now stands. In manual mode the tool moves at most 250 mm per second, the limit set by the robot safety standards (ISO 10218).\n\nThe move takes at least 1,500 / 250 = 6 seconds, and in practice longer, because the setter jogs in small steps and checks the position by eye. In automatic mode the same move takes well under a second.\n\nThat is why teaching a new product can take hours, while the program then runs a cycle in seconds.',
        },
        ask: ['r5', 'c0'],
      },
      ],
      said: 'What setters say: “Grab the pendant and touch up point 20, the TCP is a few millimetres off since the crash.” Touching up means correcting a taught position.',
      recall: [
        {
          q: 'Manual mode of the robot is slow and limited. What is the reason?',
          options: ['The motors deliver less power in manual mode than in automatic', 'The program is longer and slower in manual mode', 'Manual mode saves energy in the cell', 'A setter stands close to the robot, so the movement is slow'],
          answer: 'A setter stands close to the robot, so the movement is slow',
          why: 'In manual mode a person stands next to the robot; a low speed gives time to react.',
        },
        {
          hint: 'Picture a robot welding along an edge or picking something up. Which small spot has to arrive in exactly the right place?',
          q: 'A robot is told to go to a certain point. Which part of the robot then ends up exactly on that point?',
          options: ['The tip of the tool, such as the welding torch', 'The middle of the base on which the arm stands', 'The joint where the arm bends in the middle', 'The wrist to which the tool is attached'],
          answer: 'The tip of the tool, such as the welding torch',
          why: 'That point is called the TCP, the tool centre point. If you fit a longer gripper to the arm, you have to set the TCP again. Otherwise the robot thinks its hand is still in the old place and just misses everywhere.',
        },
        {
          hint: 'A setter is close to the robot, gets a fright and lets go of the switch. As its maker, what would you want then?',
          q: 'A setter stands by a robot and moves it slowly with a handheld unit. To do that he keeps a safety switch half pressed. He gets a fright and lets go of the switch. What does the robot do?',
          options: ['It moves on slowly to the end of its movement', 'It stops at once and stays where it is', 'It goes back slowly to its start position', 'It switches over to automatic mode'],
          answer: 'It stops at once and stays where it is',
          why: 'This switch proves that someone is steering on purpose. If the setter gets a fright or falls, he lets go and the arm must stop at once. If the robot kept going, it could hit someone who is already in trouble.',
        },
        {
          q: 'The same robot model welds in one cell and loads a machine in another. What makes the difference?',
          options: ['The number of axes', 'The number of robots in the cell', 'The tool on the wrist', 'The controller cabinet'],
          answer: 'The tool on the wrist',
          why: 'The arm itself can just move. Fit a welding torch and it welds; with a gripper it picks up parts. That is why the question “what is on the wrist?” is more useful than “which brand of robot is it?”',
        },
        {
          q: 'A robot arm stands still. The screen says that a drive has failed: the part that feeds power to a motor in the arm. Where does the technician have to be?',
          options: ['At the gripper, on the wrist of the arm', 'At the hand tablet, on the long cable', 'At the fence, in the switch that stops the robot', 'At the controller cabinet, next to the arm'],
          answer: 'At the controller cabinet, next to the arm',
          why: 'The cabinet holds the drives and the computer that runs the program. The motors themselves are in the arm. Before touching anything, the technician switches the power off and locks the switch. Then he waits as long as the manual says, because dangerous voltage remains for a while, and measures that it is gone.',
        },
        {
          q: 'A robot crashes and its tool gets bent. Since then every taught position is slightly off. What does the setter check?',
          options: ['The working point of the tool (TCP), which moved too', 'The emergency stop on the pendant and the cable of the tool', 'The position of the robot base on the cell floor', 'The servo motor of the axis in the robot base'],
          answer: 'The working point of the tool (TCP), which moved too',
          why: 'The working tip now sits somewhere else; every taught position is a position of the TCP, so everything shifts alike.',
        },
      ],
      practice: [
        {
          q: 'At a robot cell the setter explains the parts of the robot to you. What is what?',
          kind: 'match',
          pairs: [
            ['Axis', 'A turning joint of the robot'],
            ['Gripper', 'The hand on the wrist that holds the product'],
            ['TCP', 'The working tip of the tool'],
            ['Teach pendant', 'The handheld tablet on a cable used to teach positions'],
          ],
          why: 'An axis is a joint, the gripper the hand on the wrist, the TCP the point the program refers to, and the pendant the device for teaching positions.',
        },
        {
          q: 'A setter stands inside the robot cell and moves the robot with a handheld unit. It has a safety switch with three positions: released, half pressed and pressed hard. What is right? Select all that apply.',
          kind: 'all',
          options: ['With the handheld unit the robot moves slower than normal', 'If he lets go of the switch, the robot finishes its move first', 'If he squeezes the switch hard, the robot goes faster', 'The robot moves as long as the switch is half pressed', 'The handheld unit itself needs no emergency stop'],
          answers: ['The robot moves as long as the switch is half pressed', 'With the handheld unit the robot moves slower than normal'],
          why: 'Someone who gets a fright lets go or squeezes hard. Either way the robot stops at once, which is why it moves only in the middle position. Moving slowly gives the setter time to get away. The handheld unit has an emergency stop too.',
        },
      ],
      situation: {
        scene: 'On a gemba walk at a metal products company you stop at a robot cell that loads a lathe. The setter is inside the fence with the teach pendant, and the robot crawls towards the chuck.',
        ask: 'What do you ask the setter?',
        model: 'What are you teaching now, and why does it go so slowly? I understand it moves at reduced speed in manual mode, for your safety. How long does it take to teach a new product, and which points need touching up after a collision? That tells me what a new product costs in setup time.',
        rubric: [
          'Asks what is being taught and why it is slow',
          'Links the low speed to manual mode and safety',
          'Asks how long teaching a new product takes',
        ],
      },
      sayIt: 'Explain to a colleague in 60 seconds what axes, a gripper, the TCP and the teach pendant are.',
      terms: [
        {
          term: 'Axis',
          def: 'One movement with its own motor: on a robot one turning joint (most industrial robots have six), on a machine a drive that moves something to a set position.',
        },
        {
          term: 'Gripper',
          def: 'The hand on the robot’s wrist that holds the part: fingers or suction cups.',
        },
        {
          term: 'Tool centre point',
          def: 'The working tip of the tool, whose positions make up the robot program (TCP).',
        },
        {
          term: 'Teach pendant',
          def: 'The handheld tablet on a cable used to move the robot and teach positions.',
        },
        {
          term: 'Enabling switch',
          def: 'A three-position switch on the pendant; the robot only moves while it is held in the middle.',
        },
      ],
    },
    {
      id: 'eng.lines.robots',
      gist: 'Payload is gripper plus product, the real cycle is longer than the movement time in the datasheet, and even a cobot needs a risk assessment.',
      figure: 'eng.lines.robotcell',
      film: 'eng.lines.robots',
      title: 'Robots: types, reach and safety',
      pre: [
        {
          q: 'A robot is rated for 12 kg payload (the weight it may carry at its wrist). Its gripper, the hand that holds the part, weighs 3 kg. What is the heaviest part it can handle at full speed?',
          options: ['12 kg, the full rating of the robot', 'At most 9 kg, less if the weight sits off-centre', '15 kg, because the gripper does not count', 'Heavier parts, at a lower speed than full speed'],
          answer: 'At most 9 kg, less if the weight sits off-centre',
          why: 'Payload includes the gripper; a load whose weight sits further from the wrist lowers what the robot can carry.',
        },
      ],
      parts: [
        {
        id: 'types',
        title: 'Robot types',
        teach: [
          'An articulated robot has six axes: six joints that each turn, like a human arm with shoulder, elbow and wrist. It reaches almost any point at any angle within its range, typically 0.7 to 3 metres, and carries from a few kilos to over a tonne.\n\nTypical jobs: welding, palletising (stacking boxes on a pallet) and machine tending, which means loading and unloading a machine.',
          'A SCARA robot has four axes and moves very fast in a horizontal plane, like an arm swinging over a table, with one up-and-down motion at the end: picking and placing or screwing small parts. A delta robot hangs above a conveyor on three thin arms and picks light products, such as biscuits, very fast.\n\nA cobot, a collaborative robot, is built to work next to people: it limits force and speed and stops on contact. Most carry 3 to 20 kg, a few about 30 kg.',
        ],
        why: [
          'More turning joints give more ways to reach a point, so an articulated arm suits varied jobs such as welding and stacking. Reach and load rating show how big a job it can handle.',
          'Each robot type trades freedom of movement for speed: fewer axes in a fixed plane move faster. A cobot gives up speed and force to be safe near people.',
        ],
        simpler: [
          'Think of a harbour crane that swivels, lifts and extends its boom. A container can be placed almost anywhere within its reach, from nearly any side. An articulated robot arm does the same in a smaller space and with lighter loads.',
          'Think of the arm of a record player. It swings over the record in a flat plane and only dips down at the end, which is quick and precise but cannot reach round corners. A SCARA robot moves like that arm.',
        ],
        film: true,
        ask: ['r1', 'c0'],
      },
        {
        id: 'payload',
        title: 'Payload',
        teach: [
          'Payload is everything hanging on the flange, the round mounting plate at the end of the wrist: the gripper, also called end-of-arm tooling, plus the part. The rating assumes the weight sits close to the flange. The payload diagram in the datasheet (the maker’s technical spec sheet) shows how the allowed weight drops as the load sits further out.\n\nA 4 kg gripper on a 10 kg robot leaves at most 6 kg for the part, and less if the part hangs off-centre.',
        ],
        why: [
          'The rating assumes the load sits close to the flange. The further out the weight sits, the more it pulls at the arm, so the allowed weight drops.',
        ],
        simpler: [
          'Think of holding a fishing rod. A small fish near your hand is easy to lift, but the same fish at the far end of a long line pulls much harder on your wrist. A robot load works the same: the further out, the less it can carry.',
        ],
        ask: ['r0', 'c1'],
      },
        {
        id: 'cycle',
        title: 'The real cycle',
        teach: [
          'Datasheet speeds are peak values. A real cycle adds speeding up and slowing down, a slow last approach to place accurately, typically 0.2 to 0.5 seconds each time the gripper opens or closes, and waiting for the machine or conveyor.\n\nOn the floor you hear it: a fast swoosh, a pause while it places, the click of the gripper. When engineers say the robot is “waiting on the door”, the machine, not the robot, sets the pace.',
        ],
        why: [
          'The datasheet gives the pure motion time at peak speed. Real cycles add everything around it: accelerating, careful placing, gripper actions and waiting, so the total is clearly longer.',
        ],
        simpler: [
          'Think of a sprinter with an impressive top speed. A race also includes the crouch at the start, the push off and the slowing down after the line, so the time on the clock is longer than top speed suggests.',
        ],
        ask: ['r3'],
      },
        {
        id: 'guard',
        title: 'Guarding and cobots',
        teach: [
          'Industrial robots work behind guarding: fences with interlocked doors (opening one stops the robot), light curtains (beams that stop it when broken) or area scanners (a laser that slows or stops it when someone walks into a zone). Every cell needs a risk assessment, a written check of how it could hurt someone, and CE marking: the European declaration that it meets the safety rules.\n\n“Collaborative” describes the application, not the robot: a cobot holding a knife is not safe. Standards: ISO 10218-1 (robots) and -2 (cells).',
        ],
        why: [
          'A robot can hurt someone before they notice it moving, so a guard must stop it or keep people away. A risk assessment is the written check that the chosen guard fits the actual job.',
        ],
        simpler: [
          'Think of a zoo enclosure with a gate for the keeper. Whether it is safe depends on the animal, the fence and the way the keeper enters, not just on how tame the animal is. A robot cell is judged the same way, as a whole.',
        ],
        example: {
          kind: 'worked',
          text: 'A team wants a robot to take 6 kg castings (metal parts made by pouring liquid metal into a mould) out of a machine. The integrator, the company that would build the whole cell, proposes a 10 kg robot.\n\nThe gripper with fingers and sensors weighs 4 kg, and because of the casting’s shape its weight sits 150 mm from the flange. The target cycle is 12 seconds; the datasheet says the motion takes 4 seconds.\n\nCheck the weight first. Gripper plus part is 10 kg: 100% of the rating, with the load off-centre, so the robot will have to slow down or be overloaded. Ask for the payload diagram, and consider a 20 kg class robot or a lighter gripper.\n\nThen build the real cycle: 4 seconds of motion plus two gripper actions, the approach, slow placing and waiting for the machine door, often 7 to 9 seconds in all. Check that against the 12 seconds, and against the machine cycle the robot really has to keep up with.',
          split: 'Check the weight',
        },
        ask: ['r2'],
      },
      ],
      said: 'What engineers say: “The robot can do it on paper, but with that gripper you’re at the edge of the payload curve.” The payload curve shows how much weight is allowed at each distance from the wrist.',
      recall: [
        {
          q: 'A robot has to pick up a product of 7 kg with a gripper of 5 kg. The brochure gives for each robot how much weight its wrist can take. Which robot do you choose?',
          options: [
            'A robot for 20 kg, so that some room is left',
            'A robot for 7 kg, as that is what the product weighs',
            'A robot for 5 kg, as that is what the gripper weighs',
            'A robot for 12 kg, as it is then used well',
          ],
          answer: 'A robot for 20 kg, so that some room is left',
          why: 'Everything hangs on the wrist together: 7 plus 5 is 12 kg. If you are right at the limit, nothing is left when the product gets slightly heavier or sticks out further. This weight is called the payload.',
        },
        {
          q: 'A robot has to pick up small parts very fast and put them down a little further on, at the same height. Which type of robot fits that best?',
          options: ['A 6-axis heavy-duty robot', 'A gantry robot hanging over the cell', 'A cobot on a mobile cart', 'A SCARA robot'],
          answer: 'A SCARA robot',
          why: 'A SCARA robot has four axes and swings its arm flat from side to side, a bit like a door. That makes it very fast in the horizontal plane. A heavy six-axis robot can reach more positions, but that is not needed here.',
        },
        {
          q: 'A company brings in a cobot: a robot built to work next to people. What does the company still have to do?',
          options: [
            'Very little, because cobots are safe by design',
            'Put up a full fence with interlocked doors',
            'Assess the risks of the whole workplace',
            'Have a second operator watch the robot',
          ],
          answer: 'Assess the risks of the whole workplace',
          why: 'The arm is set to be gentle, but what it holds may not be: with a sharp knife or a heavy product someone can still get hurt. So look at the tool, the product, the speed and the task together.',
        },
        {
          q: 'The datasheet of a robot says how long a movement takes. In reality a full cycle usually takes longer. What causes that?',
          options: ['Robots slow down with age', 'Gripper actions, accurate placing and waiting', 'The datasheet uses a heavier part', 'Robots run at half speed in practice because of wear'],
          answer: 'Gripper actions, accurate placing and waiting',
          why: 'The datasheet only counts the movement of the arm. In a real cycle the gripper also opens and closes, the robot puts the product down slowly and accurately, and it often waits for a machine. So calculate with the whole cycle.',
        },
      ],
      practice: [
        {
          q: 'A plant looks at four kinds of robots. What is each kind good at?',
          kind: 'match',
          pairs: [
            ['Six-axis robot', 'Reaches almost anywhere, at almost any angle'],
            ['SCARA robot', 'Very fast in a flat plane, such as placing something on a board'],
            ['Delta robot', 'Hangs above a belt and quickly picks light products'],
            ['Cobot', 'Works next to people, with limits on force and speed'],
          ],
          why: 'The six-axis arm is versatile, the SCARA is quick in the plane, the delta is light and fast above a belt, and the cobot limits itself for the safety of people.',
        },
        {
          q: 'A robot may carry just a certain weight on its wrist: the payload. A team is choosing a robot for a heavy product. What is right? Select all that apply.',
          kind: 'all',
          options: ['You do not have to count the weight of the gripper', 'The gripper and the product count together as weight', 'If the product sticks out far, the robot can carry less', 'The brochure shows how much weight is allowed at which distance', 'With a heavier gripper the robot can handle a heavier product'],
          answers: ['The gripper and the product count together as weight', 'If the product sticks out far, the robot can carry less', 'The brochure shows how much weight is allowed at which distance'],
          why: 'Try holding a full bucket with your arm stretched out: far away it feels much heavier. The same goes for the wrist of a robot. And each kilo that the gripper weighs is a kilo the robot cannot spend on the product.',
        },
      ],
      situation: {
        scene: 'You’re at a metal products company. The operations manager has seen a cobot, a robot built to work next to people, at a trade fair and wants one at the packing station, “without a fence, so it’s cheap and quick”. The boxes weigh 18 kg.',
        ask: 'What do you ask?',
        model: 'What do box plus gripper weigh against the cobot’s payload, and how fast must it run to keep up? At 18 kg plus a gripper you are above most cobots, and a heavy load moving next to people may not pass the risk assessment without guarding. Can we first list the cycle and weight requirements, and then see whether a cobot or a guarded industrial robot fits?',
        rubric: [
          'Checks the payload including the gripper',
          'Questions the “no fence” idea through a risk assessment',
          'Starts from cycle and weight requirements, not from a robot type',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds the difference between an industrial robot and a cobot, and when each fits.',
      terms: [
        {
          term: 'Payload',
          def: 'The weight a robot may carry at its wrist, including the gripper.',
        },
        {
          term: 'Flange',
          def: 'The round mounting plate at the end of the robot’s wrist, where the gripper is bolted on.',
        },
        {
          term: 'End-of-arm tooling',
          def: 'The gripper or tool on the robot’s flange.',
        },
        {
          term: 'SCARA robot',
          def: 'A four-axis robot that moves very fast in a horizontal plane, for pick-and-place and screwing.',
        },
        {
          term: 'Cobot',
          def: 'A robot built to work near people, with limits on force and speed.',
        },
        {
          term: 'Area scanner',
          def: 'A laser sensor that slows or stops the robot when someone enters a zone on the floor.',
        },
      ],
    },
    {
      id: 'eng.lines.robotcell',
      gist: 'The machine usually sets the pace of a robot cell, and the safety distance of a light curtain depends on the measured stopping time.',
      figure: 'eng.lines.robotcell',
      film: 'eng.lines.robotcell',
      title: 'Designing a robot cell: cycle, feeding and safety distance',
      pre: [
        {
          q: 'A light curtain stops a robot when a hand breaks its beams. Why can it not be mounted right next to the danger point?',
          options: ['Light curtains do not work close to metal or moving parts', 'The fence would have to be higher around the robot', 'The robot needs time to stop, and the hand keeps moving', 'Light curtains are not allowed near robots'],
          answer: 'The robot needs time to stop, and the hand keeps moving',
          why: 'The distance must be large enough that the robot stands still before the hand arrives.',
        },
      ],
      parts: [
        {
        id: 'cycle',
        title: 'Design around the cycle',
        teach: [
          'A cell is designed around its cycle. List every move: pick, travel, place, gripper open and close, waiting for the machine door. Usually the machine, not the robot, sets the pace, so the question is how long the machine stands idle while the robot swaps parts.\n\nA double gripper, two grippers on one wrist, takes the finished part out and puts the new one in during a single visit. That can cut the machine’s idle time sharply.',
        ],
        why: [
          'Every move and wait adds to the cycle, and the slowest part sets the pace. In many cells that is the machine, so time saved on the robot adds little unless the machine’s idle time shrinks.',
        ],
        simpler: [
          'Think of a pit stop in motor racing. The race stays on hold until the wheels are changed, so a crew that works in parallel saves far more than a driver who accelerates a bit faster afterwards.',
        ],
        film: true,
        ask: ['r4'],
      },
        {
        id: 'swap',
        title: 'Swapping at the machine',
        example: {
          kind: 'faded',
          text: 'A robot loads and unloads a lathe whose cycle is 40 seconds. With a single gripper the robot opens the door, takes the finished part out, puts it on the outfeed, picks a raw part and loads it. The lathe stands idle for 20 seconds each time: 60 seconds in all, so the cell makes 3,600 / 60 = 60 parts per hour.\n\nWith a double gripper the robot arrives holding a raw part, swaps in one visit, and the lathe stands idle for 8 seconds.',
          ask: 'What is the new cycle, and the output per hour?',
          reveal: '40 + 8 = 48 seconds per part, so 3,600 / 48 = 75 parts per hour: 25% more from the same lathe.\n\nThe robot now does the outfeed and the next pick while the lathe cuts, so check that those moves fit in the 40 seconds. Then check the payload: two grippers plus a part on the flange weigh more than one gripper.',
        },
        ask: ['r1'],
      },
        {
        id: 'feeding',
        title: 'Feeding and gripper',
        teach: [
          'Part feeding is often harder than the robot. The robot must find each part in a known position: in trays or drawers, on a conveyor with a stop, or from a vibratory bowl feeder that shakes small parts into one orientation. Loose parts in a box need a camera, which costs time and money.\n\nThe gripper is designed per part: finger shape, grip force, a sensor that confirms the part is held. Ask how many finger sets the range needs.',
        ],
        why: [
          'A robot cannot see where a part lies unless something presents it in a known place. Trays, stops and feeders do that cheaply, whereas a camera adds cost and time.',
        ],
        simpler: [
          'Think of a coin counting machine. Loose coins drop in as a heap, but the machine shakes them onto a track where they roll out neatly in line. After that, counting is easy. A bowl feeder prepares parts for a robot in the same way.',
        ],
        ask: ['r3', 'c0'],
      },
        {
        id: 'distance',
        title: 'Safety distance',
        teach: [
          'Guarding needs a safety distance: a hand reaching through a light curtain keeps moving while the robot brakes. ISO 13855 gives the minimum: S = K × T + C.\n\nT is the total stopping time in seconds, from beam broken to robot standing still, measured. K is the approach speed of a hand: 2,000 mm per second. C adds a margin for fingers reaching through: 8 × (d − 14) mm, with d the resolution, the smallest object the curtain always sees (this C holds up to 40 mm).',
          'If S comes out above 500 mm, calculate again with K = 1,600 mm per second, but never below 500 mm. A 14 mm curtain has C = 0; a 30 mm curtain adds 128 mm.\n\nThe stopping time grows with speed and payload, so measure it on the real robot with its real gripper. Robot controllers also offer safety-rated zones, limits on where the arm may go that are checked by certified safety software, which allows a smaller cell.',
        ],
        why: [
          'A hand keeps moving while the robot brakes, so the guard must sit far enough away for the robot to stand still first. A longer stopping time and a coarser curtain push that distance up.',
          'The calculation has a floor, so a short stopping time cannot shrink the cell without limit. Safety-rated zones restrict the arm in software, which lets a cell be smaller where distance is the problem.',
        ],
        simpler: [
          'Think of a sled that slides on after you stop pushing. It cannot stop instantly, so anything on its path needs enough room, and a heavier or faster sled needs more. The same logic sets how far a light curtain hangs from the danger.',
          'Think of cones marking road works. A minimum gap to the traffic stays in place however slowly it moves. Where space is short, a barrier that blocks part of the lane lets the cones stand closer, much like a software limit on the arm.',
        ],
        ask: ['r0', 'r2', 'c1'],
      },
      ],
      said: 'What engineers say: “The robot is waiting on the door, so a faster robot buys you nothing. Put a double gripper on it.” A double gripper swaps the parts in one visit.',
      recall: [
        {
          q: 'A light curtain stands at a safety distance of 428 mm, calculated with a stopping time of 0.15 s. After a heavier gripper is fitted, the measured stopping time T goes up. The curtain stays where it is. What does that mean for the safety distance?',
          options: ['It stays the same, because the curtain resolution sets the distance', 'It gets smaller, because a heavier gripper brakes the arm harder', 'The distance applies to presses, not to robots', 'It is too small now: the hand moves further while the robot stops'],
          answer: 'It is too small now: the hand moves further while the robot stops',
          why: 'The hand keeps moving as long as the robot has not come to a stop. If stopping takes longer, the hand gets further. So the curtain must be further away. After each new gripper, measure the stopping time and work out the distance again before the robot runs.',
        },
        {
          q: 'You design a robot cell and write out where the time of one cycle goes. What do you put in that overview?',
          options: ['Every move, gripper action and the wait for the machine', 'The travel time of the arm between points, from the datasheet', 'The purchase price of the robot and the gripper', 'The number of axes and the colour of the robot'],
          answer: 'Every move, gripper action and the wait for the machine',
          why: 'Writing out the full cycle shows that waiting for the machine is often the biggest part.',
        },
        {
          q: 'A light curtain stops a robot when someone gets too close. The robot does not stand still at once. Why do you measure that stopping time on the real cell, and not take the figure from the datasheet?',
          options: ['Because the datasheet gives a longer stopping time than a robot really has', 'Because the stopping time grows with your gripper, load and speed', 'Because the standard for light curtains sets one fixed stopping time', 'Because a light curtain reacts more slowly as the years go by'],
          answer: 'Because the stopping time grows with your gripper, load and speed',
          why: 'A heavier or faster arm needs more time to brake, and meanwhile a hand keeps moving. If you calculate with too short a time, the curtain hangs too close and someone can get hurt.',
        },
        {
          q: 'Small parts arrive loose in a box. What is the usual way to present them to a robot without a camera?',
          options: ['A faster robot with a longer reach and a bigger gripper', 'A heavier gripper with more fingers', 'A vibratory bowl feeder that orients them', 'A light curtain in front of the box'],
          answer: 'A vibratory bowl feeder that orients them',
          why: 'The bowl feeder shakes the parts into one orientation, so the robot finds each in a known position.',
        },
        {
          q: 'The robot waits at the machine door every cycle. Why does a faster robot hardly raise the output?',
          options: ['The robot makes more mistakes at higher speed', 'The gripper gets heavier at higher speed', 'The light curtain would have to hang closer', 'The machine sets the pace, so the wait stays'],
          answer: 'The machine sets the pace, so the wait stays',
          why: 'When the machine sets the pace, a faster arm only shortens the motion, not the machine’s stand-still.',
        },
      ],
      practice: [
        {
          q: 'You visit a cell where a robot puts small parts into a machine. What does each of these things do or mean?',
          kind: 'match',
          pairs: [
            ['Double gripper', 'Takes the finished part and puts the new one in at once'],
            ['Bowl feeder', 'Shakes loose parts until they lie the right way round'],
            ['Light curtain', 'Notices a hand and makes the robot stop'],
            ['Stopping time', 'Runs from the stop signal until the robot really stands still'],
          ],
          why: 'With two grippers the robot only has to go to the machine once. The bowl feeder makes sure each part lies the same way. The stopping time decides how far the light curtain must be from the robot: longer braking means more distance.',
        },
        {
          q: 'A light curtain stops a robot when someone steps through it. The factory wants to put it as close as is safe. How do you decide that distance? Select all that apply.',
          kind: 'all',
          options: ['Measure the stopping time with the real gripper on the robot', 'Put a finer curtain, which also sees fingers, further away', 'Use the stopping time from the datasheet instead of measuring', 'Put the curtain further away if the robot stops more slowly', 'Allow more stopping time at high speed or with a heavy load'],
          answers: ['Put the curtain further away if the robot stops more slowly', 'Allow more stopping time at high speed or with a heavy load', 'Measure the stopping time with the real gripper on the robot'],
          why: 'If the curtain is too close, the robot hits you before it stands still. That can kill. So what counts is how long your robot really needs, with its own gripper, load and speed; the datasheet does not know those. A finer curtain already notices a finger and may therefore stand closer.',
        },
      ],
      situation: {
        scene: 'At a machining company the plant manager shows a quotation for a robot cell that loads two CNC machines. The integrator promises 30% more output, but the drawing shows a single gripper and parts arriving loose in a box.',
        ask: 'What do you ask the integrator?',
        model: 'Can you break the cycle down: how long does each machine stand idle per part while the robot swaps? Would a double gripper cut that? How do the loose parts get into a known position? And which stopping time did you use for the safety distance, measured or from the datasheet?',
        rubric: [
          'Asks for the cycle breakdown and the machine idle time',
          'Asks how the parts are presented in a known position',
          'Asks about the safety distance and a measured stopping time',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why the robot is often not what sets the pace of a robot cell.',
      terms: [
        {
          term: 'Double gripper',
          def: 'Two grippers on one wrist, so the robot can take out the finished part and load a new one in one visit.',
        },
        {
          term: 'Vibratory bowl feeder',
          def: 'A bowl that shakes small parts up a spiral track so they come out in one orientation.',
        },
        {
          term: 'Light curtain',
          def: 'A row of light beams that stops the machine when a hand or body breaks them.',
        },
        {
          term: 'Safety distance',
          def: 'The minimum distance between a protective device and the danger point, from ISO 13855: S = K × T + C.',
        },
        {
          term: 'Stopping time',
          def: 'The time from a protective device being triggered to the robot standing still.',
        },
      ],
    },
    {
      id: 'eng.lines.vision',
      gist: 'Believe a bin-picking demo only with pick rate and cycle on your own parts, and work out a cobot\'s cycle at its permitted speed.',
      figure: 'eng.lines.robotcell',
      title: 'Vision, offline programming and when a cobot fits',
      pre: [
        {
          hint: 'Suppose the cobot does run into someone. What decides whether that person gets hurt?',
          q: 'A cobot works next to people without a fence. What usually limits its speed?',
          options: ['How hard it may hit a person in a collision', 'How fast its camera recognises a person next to it', 'How heavy the product in its gripper may be', 'How fast the people next to it can work'],
          answer: 'How hard it may hit a person in a collision',
          why: 'Without a fence the cobot can always hit someone. For each body region there is a limit to how hard that may be. The faster the arm, the harder the blow, so it usually moves slowly. A camera or a light product does not take that limit away.',
        },
      ],
      parts: [
        {
        id: 'vision',
        title: 'Vision and bin picking',
        teach: [
          'Vision lets a robot handle parts that are not in a fixed position. A 2D camera above a conveyor finds flat parts and tells the robot where to pick, even while the belt moves. 3D vision looks into a box of loose parts and picks one: bin picking.\n\nBin picking sounds like the end of all feeding problems, but parts tangle, lie in corners or hide under others. Ask for the pick success rate and cycle measured on your own parts, including the last ones.',
        ],
        why: [
          'A camera tells the robot where the part really is, so the part need not sit in a fixed place. Parts that tangle or hide still cause misses, which is why results on your own parts matter.',
        ],
        simpler: [
          'Think of a baggage belt at an airport. Cases arrive at random angles, and a camera must find each case before it can be handled. Some cases lie under others, which makes the stragglers the hardest to pick up.',
        ],
        ask: ['r4'],
      },
        {
        id: 'offline',
        title: 'Offline programming',
        teach: [
          'Offline programming means writing and testing the robot program in a 3D model of the cell on a PC, with software such as ABB RobotStudio or FANUC ROBOGUIDE, while the real cell keeps producing. It checks reach, collisions and cycle time before anything is built.\n\nThe real cell never matches the model exactly, so the setter still touches up key points on site. Done well, it cuts the time the cell stands still for a new product a lot.',
        ],
        why: [
          'Testing in a model finds reach problems and collisions before anything is built, while the real cell keeps producing. The model is never exact, so a short touch-up on site remains.',
        ],
        simpler: [
          'Think of a flight simulator. Pilots practise routes and find mistakes on a screen long before sitting in a real aircraft, and the planes keep flying meanwhile. The simulator is not the real sky, so a short check on the real thing stays necessary.',
        ],
        ask: ['r3', 'c0'],
      },
        {
        id: 'collab',
        title: 'Collaborative modes',
        teach: [
          'Collaborative describes the application: people and robot share space. There are four ways: a monitored stop when someone enters; hand guiding; speed and separation monitoring, where a scanner slows the robot as people come closer; and power and force limiting, where contact is allowed but kept below limits per body region from ISO/TS 15066, much of which is carried into the 2025 revision of ISO 10218.\n\nStaying below those limits usually means slow moves and light, rounded tools.',
        ],
        why: [
          'Sharing space with people means limiting what the robot can do to a body, either by keeping it away or by limiting force. The four modes differ in how they get that protection.',
        ],
        simpler: [
          'Think of partners sharing a dance floor. They can keep apart, slow down when close, lead each other by the hand or touch lightly where it causes no harm. Cobot modes are the same ideas, with sensors and limits instead of feeling.',
        ],
        pictures: [
          {
            id: 'eng.lines.vision.modes',
            alt: 'The collaborative modes: a monitored stop, speed and separation monitoring, and power and force limiting.',
          },
        ],
        ask: ['r1'],
      },
        {
        id: 'fit',
        title: 'When a cobot fits',
        teach: [
          'A cobot fits light parts, moderate speed, frequent product changes and work beside a person: screwing, gluing, tending a machine on one or two shifts. It fits less when takt is short, loads are heavy or the tool is sharp; then an industrial robot with a fence or a scanner is often cheaper per part.\n\nCredible questions: “Which collaborative mode do you use? What speed did the risk assessment allow? What is the cycle at that speed?”',
        ],
        why: [
          'A cobot’s limits on speed and force suit light, varied work next to a person. When takt is short or loads heavy, those limits cost more than a guarded robot does.',
        ],
        simpler: [
          'Think of a hand screwdriver and a sledgehammer. The screwdriver is gentle and handy for small, changing jobs at the bench, while the sledgehammer is right where force and speed are needed. A cobot is the screwdriver of robots.',
        ],
        ask: ['r0', 'c1'],
      },
        {
        id: 'takt',
        title: 'A cobot against takt',
        pictures: [
          {
            id: 'eng.lines.vision.takt',
            alt: 'The cobot at half speed: a 12-second motion plus 4 seconds is 16 seconds, against a takt of 14.',
          },
        ],
        example: {
          kind: 'faded',
          text: 'A packing station needs one box every 14 seconds (takt). An integrator proposes a cobot without guarding. At full speed the motion takes 6 seconds, and the rest of the cycle (gripping, placing, scanning the label) 4 seconds.\n\nAssume the risk assessment allows power and force limiting only at half speed here, because people pass within reach.\n\nStep 1: at half speed the motion takes 12 seconds, so the cycle is 12 + 4 = 16 seconds.',
          ask: 'Does it meet takt, and what would you propose?',
          reveal: 'No: 16 seconds against a takt of 14.\n\nTwo options. Speed and separation monitoring: a scanner lets the robot run at full speed, a 10-second cycle, while nobody is near, and slows it only when someone comes close. Or an industrial robot behind a fence, if people rarely need to be there. Ask how often people actually enter the zone; that decides which is cheaper.',
        },
        ask: ['r2'],
      },
      ],
      said: 'What engineers say: “A cobot is a robot with a speed limit. If you need the takt, scan the zone or fence it.”',
      recall: [
        {
          q: 'A cobot is going to work next to people. The line needs a product every 30 seconds. The salesman says: “By the datasheet the arm makes that move in 12 seconds, so easily in time.” What do you ask him?',
          options: ['Whether those 12 seconds still hold after a year of use', 'How long one whole product takes at the speed next to people', 'Whether the arm can move a bit faster on busy days', 'How long the slowest other machine in the line needs'],
          answer: 'How long one whole product takes at the speed next to people',
          why: 'The datasheet gives the full speed, and that is not allowed next to people. And moving is only a part: gripping, placing and waiting also fill the 30 seconds. If you forget that, you buy a cobot that holds up the line.',
        },
        {
          q: 'A cobot can work safely next to people in several ways. In which way does it slow down as someone comes closer?',
          options: ['Hand guiding of the arm by the operator', 'Power and force limiting', 'Speed and separation monitoring', 'Offline programming'],
          answer: 'Speed and separation monitoring',
          why: 'A scanner measures the distance and the robot slows or stops as people approach.',
        },
        {
          q: 'In a demo a robot smoothly picks loose parts out of a full bin. Your parts weigh the same but hook together, and the bin must be empty before a new one comes. Which test do you ask for?',
          options: ['How often it misses in a whole shift with the demo parts', 'How fast it picks the first twenty from a full bin of yours', 'How it picks your parts when they lie loose on a belt', 'How often it misses in a bin of yours, until it is empty'],
          answer: 'How often it misses in a bin of yours, until it is empty',
          why: 'Your parts can hook together, and the last ones lie in the corners. On top of a full bin you do not notice that, so the first twenty say too little. That short test is enough if a bin need not be emptied. Taking parts from a bin is called bin picking.',
        },
        {
          q: 'A factory often gets new products. From now on the programmer writes the robot program on a PC, in a 3D model of the cell, and no longer at the robot itself. What does that mainly save?',
          options: ['The time the real cell stands still for programming', 'The time a setter spends correcting points in the cell', 'The time it takes to write the program itself', 'The time the robot will later need per product'],
          answer: 'The time the real cell stands still for programming',
          why: 'While the programmer writes and tests on the PC, the cell keeps producing. The writing itself still takes time. The correcting stays too: the real cell always differs a little from the model, so a setter still adjusts a few points on site.',
        },
        {
          q: 'Flat parts lie in changing places on a belt, so the robot often misses them. The belt may not stop. What do you add?',
          options: ['A stop that holds a part still in a fixed place', 'A 2D camera above the belt that passes on the position', 'A 3D camera that searches for loose parts in depth', 'A sensor along the belt that announces a part'],
          answer: 'A 2D camera above the belt that passes on the position',
          why: 'The robot has to know where the part lies while the belt runs: a 2D camera tells it. A mechanical stop is simpler and works well if parts may stand still for a moment. A sensor is enough if they lie in the same place each time, and 3D is for a full bin.',
        },
      ],
      practice: [
        {
          q: 'A supplier proposes a robot cell with cameras. What do the words in his pitch mean?',
          kind: 'match',
          pairs: [
            ['Vision', 'Cameras and software that find parts'],
            ['Bin picking', 'Picking loose parts from a box with 3D vision'],
            ['Offline programming', 'Building the program in a model on a PC'],
            ['Cobot', 'A robot for work next to people, with limits on force and speed'],
          ],
          why: 'Vision is the seeing, bin picking the gripping based on it. Offline programming saves downtime, because the real cell keeps running. A cobot is about working next to people, and that is why it moves more slowly.',
        },
        {
          q: 'A cobot is a robot built to work next to people, so it moves gently and has little force. Which work at a packing station suits a cobot better than an ordinary robot? Select all that apply.',
          kind: 'all',
          options: ['Stacking heavy boxes at a high pace', 'Work on products that change often', 'Moving light parts at a gentle pace', 'Cutting with a sharp knife right next to a colleague', 'Screwing or gluing next to a colleague'],
          answers: ['Work on products that change often', 'Moving light parts at a gentle pace', 'Screwing or gluing next to a colleague'],
          why: 'A cobot can handle gentle, light work next to people, and it is quick to set up for something else. For heavy, fast work it lacks force and pace. A sharp knife stays dangerous however gently the arm moves: that needs guarding.',
        },
      ],
      situation: {
        scene: 'At a food packaging company the operations manager wants a cobot to replace a manual packing step, “because they need no fence and they’re flexible”. The line runs three shifts at a takt of 10 seconds.',
        ask: 'What do you ask?',
        model: 'Which collaborative mode do you have in mind, and what speed will the risk assessment allow next to people? At that speed, does the cycle stay under 10 seconds? If not, a scanner that only slows the robot when someone is near, or a guarded industrial robot, may fit better. And how often does the product change, because that is where a cobot earns its keep.',
        rubric: [
          'Asks which collaborative mode and which speed is allowed',
          'Checks the cycle at that speed against takt',
          'Weighs a scanner or a guarded robot, and how often the product changes',
        ],
      },
      sayIt: 'Explain to an operations manager in 60 seconds when a cobot is the right choice and when it is not.',
      terms: [
        {
          term: 'Vision',
          def: 'Cameras plus software that find, check or measure parts, so a robot can work with parts that are not in a fixed position.',
        },
        {
          term: 'Bin picking',
          def: 'A robot picking loose, randomly lying parts from a box, guided by 3D vision.',
        },
        {
          term: 'Offline programming',
          def: 'Writing and testing a robot program in a 3D model on a PC while the real cell keeps producing.',
        },
        {
          term: 'Speed and separation monitoring',
          def: 'A collaborative mode where a scanner slows or stops the robot as a person comes closer.',
        },
        {
          term: 'Power and force limiting',
          def: 'A collaborative mode where contact is allowed but force and pressure stay below limits per body region (ISO/TS 15066).',
        },
      ],
    },
    {
      id: 'eng.lines.errors',
      gist: 'Poka-yoke catches a mistake before it becomes a defect; a stop is stronger than a warning.',
      figure: 'eng.lines.pokayoke',
      film: 'eng.lines.errors',
      title: 'Why people make mistakes, and poka-yoke',
      pre: [
        {
          q: 'An experienced operator fits the wrong bracket on one product in a few thousand. What is the most likely cause?',
          options: ['The operator does not care about the bracket', 'The operator needs weekly training on brackets to tell them apart', 'Two brackets look almost the same and lie side by side', 'The line runs too slowly for the brackets'],
          answer: 'Two brackets look almost the same and lie side by side',
          why: 'Most mistakes come from the situation: lookalike parts, interruptions, unclear signals, not from carelessness.',
        },
      ],
      parts: [
        {
        id: 'why',
        title: 'Why mistakes happen',
        teach: [
          'Everyone makes mistakes: you forget a step after an interruption, grab the part that looks almost the same, misread a number, fit a part upside down. On a line that repeats a task hundreds of times a day, even a tiny chance per product turns into faulty products every week, counted in ppm (parts per million).\n\nSo the question is not “who did it?” but “why could it happen?”. Blaming people makes them hide mistakes; fixing the process removes them.',
        ],
        why: [
          'A tiny chance per product becomes a steady stream of faults when the task repeats hundreds of times a day. Because the cause usually sits in the situation, fixing the process works better than blaming people.',
        ],
        simpler: [
          'Think of following a knitting pattern. After an interruption you lose your place and drop a stitch, however skilled you are. A pattern with the rows ticked off prevents the slip better than telling yourself to concentrate.',
        ],
        film: true,
        ask: ['r0', 'r3'],
      },
        {
        id: 'shingo',
        title: 'Mistake versus defect',
        teach: [
          'Shigeo Shingo, the Japanese engineer who worked with Toyota on its production system, separated the mistake from the defect. A mistake is the human action: picking the wrong bracket. A defect is the faulty product that results. Mistakes will happen; defects need not, if the mistake is caught before the product moves on.\n\nHis answer was poka-yoke, Japanese for avoiding inadvertent errors: simple devices that make a mistake impossible or catch it at once.',
        ],
        why: [
          'A mistake is an action and a defect is its result, so they can be separated in time. If the mistake is caught before the product moves on, no defect is ever made.',
        ],
        simpler: [
          'Think of a typo in a manuscript. While the text is still on the editor’s desk, the typo is a slip you fix with a pencil. After the book is printed, the same slip is a defective copy in all the boxes.',
        ],
        ask: ['r1', 'c0'],
      },
        {
        id: 'strength',
        title: 'Warning or stop',
        teach: [
          'Poka-yoke works at two strengths. A warning signals the mistake with a light or a buzzer, and the operator must react. A stop halts the process: the press does not close, the pallet does not move on.\n\nA stop is stronger, because a warning can be missed in a noisy hall or ignored after the hundredth false alarm. Use a warning only where a stop is impossible or the consequence is small.',
        ],
        why: [
          'A warning relies on a person noticing and acting, which fails in noise or after many false alarms. A stop depends on nobody, so the mistake cannot reach the next step.',
        ],
        simpler: [
          'Think of a smoke alarm and a sprinkler. The alarm helps only when somebody hears it and acts, while the sprinkler starts by itself and limits the damage. A stop in a process works like the sprinkler.',
        ],
        ask: ['r2', 'c1'],
      },
        {
        id: 'see',
        model: { id: 'eng.lines.errors.see', after: 0 },
        title: 'Poka-yoke in practice',
        teach: [
          'Once you know it, you see poka-yoke everywhere. A plug that only fits one way. A part with a notch and a holder with a matching pin. Pick-to-light: a lamp lights up at the right bin, and a sensor checks that the operator’s hand went into that bin.\n\nAt home: a car that only starts with the brake pressed, or a diesel nozzle too wide for the filler neck of a petrol car.',
        ],
        why: [
          'A device built into the part or the station removes the chance to err, so the result no longer depends on attention. The same shapes appear in everyday objects that guard against wrong use.',
        ],
        simpler: [
          'Think of a memory card with a cut corner. It slides in only the right way round, so signs or training are not needed. The shape does the checking.',
        ],
        example: {
          kind: 'worked',
          text: 'A line builds two versions of a heater: one with a 6 mm bracket, one with an 8 mm bracket. The brackets look alike and lie in bins next to each other. About 1 in 5,000 heaters gets the wrong one: 1,000,000 / 5,000 = 200 ppm (parts per million).\n\nOption 1, a warning: a sign above the bins. Better than nothing, but people stop reading signs.\n\nOption 2, pick-to-light with a stop: the system knows which version comes next, lights the right bin, checks that the hand went in there, and holds the pallet if not. Option 2 attacks the cause, the mix-up between two lookalike parts.',
        },
        ask: ['r4'],
      },
      ],
      said: 'What engineers say: “Don’t retrain, poka-yoke it. If it can go wrong, sooner or later it will.”',
      recall: [
        {
          q: 'An experienced operator fits a bracket 400 times a day. One time in a thousand it goes wrong. The team leader thinks that is too little to act on. What do you answer?',
          options: ['“True, with his experience that chance drops to zero by itself”', '“Operators get sloppy at the end of the shift, so watch out then”', '“The more brackets, the bigger the chance per bracket gets”', '“Together that is about two faulty products a week”'],
          answer: '“Together that is about two faulty products a week”',
          why: 'In a working week he fits 2,000 brackets. The chance per time does not grow; the number of times does the work. Paying more attention or more experience never makes the chance zero. So change something at the station, so that the bracket does not fit the wrong way.',
        },
        {
          hint: 'Think of someone picking the wrong screw, and of the pump that then comes off the line. Which word fits which?',
          q: 'Someone on the line picks the wrong screw. Later a leaking pump comes off the line. What is the mistake here and what the defect?',
          options: ['Picking the screw is the mistake, the leaking pump the defect', 'They are both defects, because something went wrong twice', 'The pump is the mistake, because the machine let it through', 'It is not a defect yet, because the customer does not have it'],
          answer: 'Picking the screw is the mistake, the leaking pump the defect',
          why: 'If you catch the mistake in time, there is no defect. That was Shingo’s point. He first called his devices baka-yoke, something like idiot-proof. Until an employee burst into tears over it, as he tells it. It has been poka-yoke ever since.',
        },
        {
          q: 'At a station a part is sometimes laid crooked in the press. You want such a mistake to give no more bad products. Which measure is the strongest?',
          options: ['A sign at the press that shows how it should be', 'A press that closes when the part lies right, not before', 'A buzzer that sounds when the part lies crooked', 'An extra line about the press in the work instruction'],
          answer: 'A press that closes when the part lies right, not before',
          why: 'This press leaves no choice: if the part lies crooked, nothing happens. A sign, buzzer or line helps if someone pays attention, and after hours of the same work nobody does that perfectly. Such a device is called a poka-yoke.',
        },
        {
          q: 'An operator fitted the wrong part. What is the best first question?',
          options: ['Who made the mistake?', 'How do we punish them for it?', 'Why could the mistake happen here?', 'Can we add an inspector to the line?'],
          answer: 'Why could the mistake happen here?',
          why: 'If two parts looked alike, or the wrong one lay in front, the next operator will make the same mistake. If you ask who is to blame, that cause stays where it is and people will tell you less next time.',
        },
        {
          q: 'A buzzer sounds when the wrong part is picked, but the press still closes. What is the weakness?',
          options: ['The buzzer makes the press run slower', 'The buzzer needs a second operator on the line to listen', 'The press closes too fast for a buzzer', 'In a noisy hall or after false alarms the warning gets missed'],
          answer: 'In a noisy hall or after false alarms the warning gets missed',
          why: 'A buzzer works only if someone hears it and pays attention. Meanwhile the press simply presses the wrong part in. Better is a press that does not close while the wrong part is in it.',
        },
      ],
      practice: [
        {
          q: 'A customer complains about faulty products and an engineer explains how to prevent errors. What does each term mean?',
          kind: 'match',
          pairs: [
            ['Mistake', 'The human action that goes wrong'],
            ['Defect', 'The faulty product that results'],
            ['Poka-yoke', 'A device that makes a mistake impossible or catches it at once'],
            ['ppm', 'Defective products per million made'],
          ],
          why: 'The mistake is the action, the defect the result. Poka-yoke sits between the two, and ppm measures how many defects get made.',
        },
        {
          q: 'On an assembly line someone sometimes picks the wrong part or places it the wrong way round. Which aids make such a mistake impossible or stop the work? Select all that apply.',
          kind: 'all',
          options: ['A pallet that does not move on after a wrong pick', 'A sign above the bins', 'A plug that fits in one orientation', 'A buzzer when the wrong part is picked', 'A holder with a notch and a matching pin'],
          answers: ['A plug that fits in one orientation', 'A holder with a notch and a matching pin', 'A pallet that does not move on after a wrong pick'],
          why: 'The plug, the notch with a pin and the pallet that stays put work physically. A sign and a buzzer only warn and can be missed.',
        },
      ],
      situation: {
        scene: 'At a maker of heating products the quality manager tells you: “Another complaint about a wrong bracket. I’m sending the operator back to training.”',
        ask: 'What do you ask?',
        model: 'Why could the wrong bracket be picked at all? Do the two brackets look alike, and do they lie next to each other? Training helps for a while, but after a few weeks the same mix-up comes back. Could we make it impossible, with a pin or a different hole pattern, or at least hold the pallet with pick-to-light when the wrong bin is used?',
        rubric: [
          'Asks why the mistake was possible instead of who made it',
          'Notes that training alone does not stop repeat mistakes',
          'Proposes a poka-yoke that stops the process, not only a warning',
        ],
      },
      sayIt: 'Explain to a supervisor in 60 seconds the difference between a mistake and a defect, and what poka-yoke does.',
      terms: [
        {
          term: 'Mistake',
          def: 'The human action that goes wrong, such as picking the wrong part.',
        },
        {
          term: 'Defect',
          def: 'A faulty product, the result of a mistake that was not caught.',
        },
        {
          term: 'Poka-yoke',
          def: 'Error-proofing: making a mistake impossible, or catching it at once and stopping.',
        },
        {
          term: 'Pick-to-light',
          def: 'A lamp at the right bin shows which part to take; a sensor checks the hand went there.',
        },
        {
          term: 'ppm',
          def: 'Parts per million: how many products in a million are faulty.',
        },
      ],
    },
    {
      id: 'eng.lines.pokayoke',
      gist: 'Prevention beats detection and detection beats final inspection; a sensor only counts if an interlock in the PLC blocks the next step.',
      figure: 'eng.lines.pokayoke',
      film: 'eng.lines.pokayoke',
      title: 'Error-proofing with sensors and fixtures',
      pre: [
        {
          q: 'Trained inspectors look at parts by eye to spot a missing clip. Roughly what share of the faulty parts do they catch by the common rule of thumb?',
          options: ['Around 80 to 90%', 'Close to 100%', 'Below 10%', 'About 50%'],
          answer: 'Around 80 to 90%',
          why: 'Visual inspection misses a real share of defects, especially rare ones in repetitive work.',
        },
      ],
      parts: [
        {
        id: 'levels',
        title: 'Prevent, detect, inspect',
        teach: [
          'Error-proofing, in Japanese poka-yoke, has two levels. Prevention makes the error impossible: a fixture (a holder that positions the part) with a pin, so the part only fits one way round, or a connector (plug) that only goes in one way. Detection notices the error at once and stops the process: a sensor sees the clip is missing and blocks the next step.\n\nPrevention beats detection; detection beats inspection at the end.',
        ],
        why: [
          'Preventing removes the cause, detecting only reacts to the error and inspecting at the end reacts last. The earlier the step, the less work and cost the error causes.',
        ],
        simpler: [
          'Think of a gate at the top of the stairs. A gate that a toddler cannot open prevents the fall, while a bell that rings when the child is already on the stairs only detects it. Counting bruises afterwards is the weakest protection.',
        ],
        film: true,
        ask: ['r1'],
      },
        {
        id: 'sensors',
        title: 'Common sensors',
        teach: [
          'Common sensors: an inductive sensor detects metal within a few millimetres without touching it; a photoelectric sensor sends a light beam and notices when something breaks it; a vision camera checks presence, position, colour or a label.\n\nA torque-controlled screwdriver checks each screw: the torque (the twisting force) and the angle it turned. Each sends a signal to the PLC, the programmable logic controller: the small industrial computer that runs the machine.',
        ],
        why: [
          'Each sensor type reads a different physical property, so the right one depends on what differs between good and bad. They all deliver only a signal; the PLC decides what to do with it.',
        ],
        simpler: [
          'Think of a smartwatch with its sensors for heartbeat, steps and light. Each reads a different property of your wrist and passes a signal to the little computer inside. The computer, not the sensor, decides what to do with the values.',
        ],
        ask: ['r4'],
      },
        {
        id: 'interlock',
        title: 'The interlock',
        teach: [
          'The interlock makes it work: a rule in the PLC that only allows the next step when all checks are OK. The press does not move until both part sensors confirm; the pallet is not released until all six screws are OK.\n\nWithout an interlock, a sensor is just a lamp that people learn to ignore.',
        ],
        why: [
          'A signal nobody has to obey is only information. An interlock makes the next step wait for the checks, so a missed signal cannot slip through.',
        ],
        simpler: [
          'Think of a washing machine with a lid lock. The drum cannot start until the lid is closed and the latch confirms it. A warning lamp would only ask you to close the lid, while the lock makes it happen.',
        ],
        ask: ['r2', 'c0'],
      },
        {
        id: 'inspect',
        title: 'Why not just inspect',
        teach: [
          'Why not just inspect? People checking by eye catch, by a common rule of thumb, about 80 to 90% of defects, fewer for rare ones in boring work. A process making 400 ppm (parts per million) defective, with 85% caught, still sends 60 ppm to the customer.\n\nOn the floor, look for a sensor holder that is bent away, tape over a sensor or a bypass key (a key switch that turns the check off) on the panel: signs that a check is being dodged.',
        ],
        why: [
          'People looking at repetitive work lose attention, so rare defects slip past in a real share of cases. What a check misses grows with how many defects were made in the first place.',
        ],
        simpler: [
          'Think of a spot-the-difference puzzle. Even with plenty of time, a small change in a big picture is easy to overlook, and a tired eye misses more. Looking at a product by eye is the same hunt, hour after hour.',
        ],
        ask: ['r0', 'c1'],
      },
        {
        id: 'false',
        title: 'False rejects',
        teach: [
          'Watch false rejects: good parts that a check turns down. A camera that rejects 3% good parts makes operators angry, and soon someone finds the bypass key.\n\nEngineers argue about how tight to set a check: too loose lets defects through, too tight gives false rejects. Ask how often each check is bypassed and how often it gives false alarms; that tells you whether it really works.',
        ],
        why: [
          'A check that rejects good parts costs trust, and people who lose trust start looking for a way around it. Setting the window means balancing missed defects against false alarms.',
        ],
        simpler: [
          'Think of a festival entrance scanner that beeps at belt buckles. The queue grows, staff and visitors get irritated, and the sensitivity needs setting better, so buckles pass and knives do not.',
        ],
        example: {
          kind: 'worked',
          text: 'At one station, operators fasten 8 screws in a housing (the outer casing of the product) with a plain hand-held screwdriver. About 1 in 2,000 housings leaves with a missing screw. Final inspection catches about 85% of these.\n\nThe customer has complained three times this quarter, and the quality manager wants to add a second inspector.\n\nA second inspector catches part of what the first misses, but still not everything, and costs money every shift.\n\nPrevent the missing screw instead. Go to the source: a torque-controlled screwdriver that counts the screws and checks torque and angle, linked to the PLC with an interlock, so the housing is only released when all 8 screws are OK. Show the screw order on a screen so the operator sees which screw is next. Then track bypasses and false alarms for the first weeks.',
          split: 'Prevent the missing screw instead.',
        },
        ask: ['r3'],
      },
      ],
      said: 'What engineers say: “Don’t add an inspector, interlock it. No eight OKs, no release.” Interlock it means: the machine will not let the part go until the check is OK.',
      recall: [
        {
          q: 'In a short trial where a third of the products lacked the washer, an inspector spotted every one. On the line the washer is missing about once a month. A planner wants to rely on this check. What is your reply?',
          options: ['Agree: the trial showed that this inspector can tell when the washer is missing', 'Agree: the trial has now trained the inspector\'s eye for this particular fault', 'Disagree: attention holds up far worse for a fault that turns up this seldom', 'Disagree: after such a trial the inspector is likely to reject good products'],
          answer: 'Disagree: attention holds up far worse for a fault that turns up this seldom',
          why: 'A trial full of faults keeps the inspector sharp. On the line the fault hardly ever turns up, attention drifts, and more of them slip past.',
        },
        {
          q: 'A plant wants fewer errors in assembly. Some aids only see an error once it has been made. Which aid makes sure the error cannot even be made?',
          options: [
            'A fixture that only accepts the part in the correct orientation',
            'A camera that rejects parts with a missing label',
            'An inspector at the end of the line',
            'A screwdriver that alarms when the torque is too low at the end',
          ],
          answer: 'A fixture that only accepts the part in the correct orientation',
          why: 'The part fits the fixture in only one way, so placing it wrongly simply does not work. A camera, an alarm or an inspector only notices the error once it is there. Then you still have to reject or repair the product.',
        },
        {
          q: 'A sensor sees that a part sits wrong. What is needed to really prevent the error?',
          options: [
            'A loud alarm next to the press',
            'A red lamp on the machine panel',
            'A pricier sensor with a higher accuracy and range',
            'A rule in the controller that blocks the next step',
          ],
          answer: 'A rule in the controller that blocks the next step',
          why: 'Without blocking the next step, the signal can be ignored. Such a blocking rule is called an interlock.',
        },
        {
          q: 'A camera on a line should stop faulty products, but it also rejects many good ones. What do the operators usually do after a while?',
          options: ['They make the products with more care', 'They look for a way to get around the camera', 'They run the line faster', 'They check the products again themselves'],
          answer: 'They look for a way to get around the camera',
          why: 'Each false reject costs them time and brings nothing, so they stop believing the camera. They switch it off or simply put a rejected product back on. Then a really faulty product slips through too. So set the camera up properly first.',
        },
        {
          hint: 'Think of your own body: your eyes see something, but what makes your hand stop? Look for the same split in the station.',
          q: 'An assembly station has sensors that look whether the parts sit right. What do they do with what they see?',
          options: ['They stop the machine by themselves without a controller', 'They send a signal to the PLC, which decides', 'They store the data until the end of the shift', 'They adjust the screw order on the screen'],
          answer: 'They send a signal to the PLC, which decides',
          why: 'A sensor only delivers a signal; the PLC decides what happens with it, for example blocking the next step.',
        },
      ],
      practice: [
        {
          q: 'At an assembly station a part must sit right before the press closes. What does each of these aids do?',
          kind: 'match',
          pairs: [
            ['Fixture', 'A holder that lets the part fit in one way only'],
            ['Inductive sensor', 'Sees metal without touching it'],
            ['Photoelectric sensor', 'Notices when a light beam is broken'],
            ['Interlock', 'A PLC rule that blocks the next step until the checks are OK'],
          ],
          why: 'A fixture prevents, the sensors detect, and the interlock makes sure a detection actually forces something to happen.',
        },
        {
          q: 'A machine uses sensors to check whether each part is in place. You suspect that people get around that check so they can keep working. What shows you that? Select all that apply.',
          kind: 'all',
          options: ['A screen that shows the screw order', 'A sensor holder bent away from the part', 'Tape over a sensor', 'A key switch that is set to ‘bypass’', 'A freshly cleaned sensor'],
          answers: ['A sensor holder bent away from the part', 'Tape over a sensor', 'A key switch that is set to ‘bypass’'],
          why: 'With tape or a bent holder the sensor no longer really sees the part, and a bypass key switches the check off. Then ask why first: often the check rejects good products.',
        },
      ],
      situation: {
        scene: 'You’re at an electronics assembler. A camera checks at one station that a connector (plug) is fitted. The team says it works, but complaints about missing connectors continue. On the panel you notice a key switch marked “bypass”, which switches the check off.',
        ask: 'What do you ask?',
        model: 'How often is the bypass used, and who decides when? If the camera rejects good parts, people will use the bypass, and then parts go through unchecked. Can we see the false reject rate and a log of bypass use? And if bypassing is sometimes needed, make it require a team leader and mark those parts for an extra check.',
        rubric: [
          'Asks about bypass use and the false reject rate',
          'Links false alarms to people bypassing the check',
          'Proposes controlling the bypass and tracing the parts made in bypass',
        ],
      },
      sayIt: 'Explain to a quality manager in 60 seconds why an interlocked sensor beats an extra inspector.',
      terms: [
        {
          term: 'Fixture',
          def: 'A holder that positions and clamps the part, so it can only go in one way.',
        },
        {
          term: 'Inductive sensor',
          def: 'A sensor that detects metal at a few millimetres without touching it.',
        },
        {
          term: 'Photoelectric sensor',
          def: 'A sensor that sends a light beam and switches when something breaks or reflects it.',
        },
        {
          term: 'PLC',
          def: 'Programmable logic controller: the small industrial computer that runs a machine’s sequence.',
        },
        {
          term: 'Interlock',
          def: 'A block that holds the next step until all is OK: a rule in the PLC, or a switch on a guard door that stops the dangerous motion when the door opens.',
        },
        {
          term: 'False reject',
          def: 'A good part turned down by a check.',
        },
      ],
    },
    {
      id: 'eng.lines.sensors',
      gist: 'Choose a sensor by what physically separates good from bad, and validate it with reference parts for every failure mode, including the borderline.',
      figure: 'eng.lines.pokayoke',
      title: 'Choosing and validating sensors for error-proofing',
      pre: [
        {
          q: 'A sensor must check that a plastic cap sits on a glass bottle. Which sensor is the wrong choice?',
          options: ['A camera that looks at the cap', 'A photoelectric sensor that ignores the background', 'An inductive sensor', 'A capacitive sensor'],
          answer: 'An inductive sensor',
          why: 'An inductive sensor sees only metal, so it is blind to both a plastic cap and a glass bottle.',
        },
      ],
      parts: [
        {
        id: 'start',
        title: 'Start from the defect',
        teach: [
          'Start from the defect, not from the catalogue: what is physically different between a good and a bad product? Metal present or not, plastic present or not, a height, a colour, a force.\n\nAn inductive sensor sees only metal, within a few millimetres; its rated range is for steel and is clearly shorter for aluminium, brass or copper. A capacitive sensor also sees plastic, wood or liquid, even through a plastic wall, but it reacts to moisture and dirt too.',
        ],
        why: [
          'What a sensor can see follows from its physics: inductive reads metal, capacitive reads any material that changes the electric field. So the physical difference between good and bad parts picks the type.',
        ],
        simpler: [
          'Think of a metal detector on a beach. It beeps for a coin or a ring, but a plastic toy in the sand stays silent however close you hold it. What you look for must change something the detector can sense.',
        ],
        ask: ['r0', 'r1'],
      },
        {
        id: 'light',
        title: 'Light and cameras',
        teach: [
          'A photoelectric sensor works with light. Through-beam, with sender and receiver facing each other, is usually the most reliable. A diffuse sensor sees light reflected by the part itself; with background suppression it ignores anything beyond a set distance, so a shiny bracket behind the clip does not fool it.\n\nA camera checks presence, position, colour and codes in one picture, but needs steady lighting and a part in a known place. Lighting decides more than the camera.',
        ],
        why: [
          'A beam between sender and receiver is hard to fool because the signal is a clean on-off. Reflected light and pictures depend on the surface, the background and the lighting, so they need more care.',
        ],
        simpler: [
          'Think of a garden light with a motion sensor. It reacts to anything warm that moves, so a cat and a burglar look alike unless the sensor is aimed and set with care. Sensors that read reflections need the same careful setting.',
        ],
        pictures: [
          {
            id: 'eng.lines.sensors.table',
            alt: 'Which sensor sees what: inductive only metal, capacitive also plastic, photoelectric light, camera several features.',
          },
        ],
        ask: ['r4'],
      },
        {
        id: 'force',
        title: 'Force and torque curves',
        teach: [
          'For pressing and screwing, force-displacement monitoring records the force over the stroke and compares the curve with windows set from good parts. A missing bearing, a wrong part or a cracked housing each give a different curve. Screwing uses torque and angle the same way.\n\nThe press and the screwdriver then judge the joint itself, not just whether a part is there.',
        ],
        why: [
          'The curve over the stroke holds more than presence: it shows how the joint came about. A different failure changes the shape, so the monitor judges the joint itself.',
        ],
        simpler: [
          'Think of tapping a watermelon at the market. The sound tells you about the inside, not just that a melon is there. A dull thud and a hollow ring are different curves, as different faults give different force curves.',
        ],
        ask: ['r2', 'c0'],
      },
        {
        id: 'validate',
        title: 'Validating a check',
        teach: [
          'A sensor is not proven until it is validated. Build reference parts: good ones, and one bad part for each failure mode (each way the part can be wrong), including the borderline case, such as a clip half pushed in. Run each one many times, in different positions and with the line running, and record that every bad part is rejected and every good one accepted.\n\nOnly then does the check go into the control plan, the list of checks per process step.',
        ],
        why: [
          'A sensor that seems to work on a few parts can still miss a failure mode or fail in another position. Running each bad case many times is the way to know the margin.',
        ],
        simpler: [
          'Think of checking a bathroom scale with known weights. You do not trust the scale after a quick look: you put on light, medium and heavy weights, and a weight near the limit. Only then do you know where it can be trusted.',
        ],
        ask: ['r3', 'c1'],
      },
        {
        id: 'proof',
        title: 'Proving the clip check',
        pictures: [
          {
            id: 'eng.lines.sensors.validate',
            alt: 'Proving a sensor: build reference parts, run them often, record the rejections, then into the control plan.',
          },
        ],
        example: {
          kind: 'faded',
          text: 'A plastic clip must be present on a steel bracket. The team fits an inductive sensor aimed at the clip position. In the trial it reports “present” on every part, including parts without a clip.\n\nStep 1, why: the inductive sensor sees metal only. It does not see the plastic clip at all; it sees the steel bracket behind it, which is always there.',
          ask: 'Which sensor would you choose, and how do you prove it works?',
          reveal: 'Choose a sensor that sees the clip itself: a diffuse photoelectric sensor with background suppression set just in front of the bracket, or a camera if the clip must also sit at the right angle.\n\nThen validate with reference parts: 5 good, 5 without a clip and 5 with the clip half seated, each run several times. Accept the check only when all 10 bad parts are rejected every time and the 5 good ones pass.',
        },
        ask: ['r5'],
      },
      ],
      said: 'What engineers say: “That sensor isn’t checking the clip, it’s checking the bracket.” A sensor that always says OK is the most dangerous kind.',
      recall: [
        {
          q: 'An inductive sensor with a range rated for steel is moved to check an aluminium part. What happens to its sensing range?',
          options: ['It gets longer, because aluminium is lighter than steel', 'It stays the same, since aluminium is a metal too', 'It switches over to seeing plastic parts', 'It becomes clearly shorter than the range for steel'],
          answer: 'It becomes clearly shorter than the range for steel',
          why: 'The rated range holds for steel; on aluminium, brass or copper the sensing range is clearly shorter.',
        },
        {
          q: 'A sensor has to feel through the wall of a white plastic bottle whether there is liquid in it. Which kind can do that?',
          options: ['A capacitive sensor: it reacts to almost any material', 'An inductive sensor: it reacts to metal close by', 'A photoelectric sensor: it sees a light beam being broken', 'A torque sensor: it feels how tight a screw is'],
          answer: 'A capacitive sensor: it reacts to almost any material',
          why: 'Water affects such a sensor much more than the thin wall, so it notices the difference between full and empty. You know it from a phone screen, which reacts to your finger. You do have to adjust it to the bottle.',
        },
        {
          hint: 'Go through the pressing from start to end. What does the sensor see, and what not?',
          q: 'A press pushes a bearing into a housing. A sensor sees whether both parts are there. Yet now and then a housing cracks during pressing, and nobody notices. What do you add?',
          options: ['A second sensor, in case the first one misses the bearing', 'A measurement of the force the press needs along the way', 'A camera that inspects the loose parts before they go in', 'A higher press force, so that the bearing surely goes in well'],
          answer: 'A measurement of the force the press needs along the way',
          why: 'If the housing cracks, the press suddenly needs less force than normal at that point. The measurement shows that. A sensor or camera beforehand only sees that the parts are there and whole. More force causes more cracks. This measurement is called force-displacement monitoring.',
        },
        {
          q: 'A sensor has to check that a clip is pushed in properly. Before relying on it, you run the same sample parts past it again and again. Which parts do you take?',
          options: ['A hundred good parts, to see that it rejects nothing wrongly', 'Good parts and parts without a clip, at least ten times', 'Good parts, parts without a clip and parts with a half-fixed clip', 'A hundred parts just as they normally come off the line'],
          answer: 'Good parts, parts without a clip and parts with a half-fixed clip',
          why: 'Almost any sensor sees a missing clip. The half-fixed clip is the hard case, and that is the one that comes loose later. On the normal line such a fault may not come by in a hundred parts. So test each way in which it can go wrong, next to good parts.',
        },
        {
          q: 'A sensor that sends out light and picks up the reflection must see a plastic clip. A shiny steel bracket sits behind it. What helps to ignore the bracket?',
          options: ['A brighter lamp that is mounted above the bracket', 'A second bracket behind the first', 'A longer cable between the sensor and the PLC in the cabinet', 'Background suppression set just in front of the bracket'],
          answer: 'Background suppression set just in front of the bracket',
          why: 'Background suppression ignores everything beyond a set distance, so the bracket behind the clip does not count.',
        },
        {
          q: 'You test the check on a clip with sample parts: good ones, parts without a clip and one with a half pushed-in clip. Why that last one?',
          options: ['It shows whether the check rejects the borderline case', 'It makes the clip test run faster', 'A half pushed-in clip simply counts as a good part', 'The sensor needs a warm-up part'],
          answer: 'It shows whether the check rejects the borderline case',
          why: 'The borderline case is the hardest to see; only if that is rejected too is the check really proven.',
        },
      ],
      practice: [
        {
          q: 'A machine has to know whether parts are there and are fixed properly. An engineer names four ways to measure that. What does each do?',
          kind: 'match',
          pairs: [
            ['Inductive sensor', 'Senses metal from very close by'],
            ['Capacitive sensor', 'Also senses plastic, wood or liquid'],
            ['Through-beam', 'Notices something breaking the light beam between two boxes'],
            ['Force-displacement', 'Measures how much force pressing in takes at each point'],
          ],
          why: 'So choose by what you want to know. You find a metal ring inductively, a plastic cap capacitively. Something passing on a belt breaks a light beam. Whether a part is really fixed properly only shows in the force while it is pressed in.',
        },
        {
          q: 'A sensor has to take bad products off a line. Before you rely on it, you want to prove that it does so properly. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Make samples: good products and a bad one for each defect',
            'Run those samples past it many times while the line is running',
            'Write down whether the sensor rejected all the bad ones and passed all the good',
            'Put the sensor in the plan of standard checks',
          ],
          why: 'Without samples whose outcome you know, you cannot tell whether the sensor is right. Once could be luck, so you repeat it with the line running. Only with that result on paper may the line rely on the sensor.',
        },
      ],
      situation: {
        scene: 'At an automotive supplier the engineer calls a new camera check for a connector “finished”: it passed the first 200 production parts.',
        ask: 'What do you ask?',
        model: 'How many of those 200 were bad? If none, we only know it accepts good parts. Did you test reference parts for each failure mode, including a connector that is half plugged in, many times and in different positions? And what happens to the lighting when the hall door opens in the afternoon?',
        rubric: [
          'Notes that good parts alone do not prove a check',
          'Asks for reference parts per failure mode, including borderline cases',
          'Asks about conditions that change, such as lighting',
        ],
      },
      sayIt: 'Explain to a quality engineer in 60 seconds how you choose a sensor for an error-proofing check and how you prove it works.',
      terms: [
        {
          term: 'Capacitive sensor',
          def: 'A sensor that detects almost any material, also plastic or liquid, by its effect on an electric field.',
        },
        {
          term: 'Background suppression',
          def: 'A setting of a diffuse light sensor that ignores everything beyond a set distance.',
        },
        {
          term: 'Force-displacement monitoring',
          def: 'Recording the force over the stroke of a press and checking the curve against windows from good parts.',
        },
        {
          term: 'Reference part',
          def: 'A known good or known bad part used to prove that a check accepts and rejects correctly.',
        },
      ],
    },
    {
      id: 'eng.lines.detection',
      gist: 'Escapes are defects made times the share that is missed; a red rabbit proves every shift that a check still works.',
      figure: 'eng.lines.pokayoke',
      title: 'Error-proofing as a strategy: PFMEA, escapes and daily checks',
      pre: [
        {
          hint: 'Ppm only says how often. What matters is where you count: follow a faulty part and note where it can be caught.',
          q: 'A factory checks all its products, but sometimes something slips through. Such defects are called escapes. The factory reports “escapes: 5 ppm”. What does that mean?',
          options: ['Of each million products 5 are made with a fault', 'Of each million products 5 bad ones reach the customer', 'Of each million products 5 are rejected by the check', 'Of each million faulty products the check misses 5'],
          answer: 'Of each million products 5 bad ones reach the customer',
          why: 'Ppm means parts per million: per million products made. An escape is a defect that reaches the customer, so what the check rejects does not count. How many defects the check misses is useful too, but that is counted per faulty product and does not yet say what the customer notices.',
        },
      ],
      parts: [
        {
        id: 'pfmea',
        title: 'Where to spend the effort',
        teach: [
          'A plant has dozens of possible mistakes and money for a few poka-yokes. The PFMEA, the process failure mode and effects analysis, decides where. Each failure mode, a way the step can go wrong, is scored 1 to 10 for severity, occurrence and detection. Since the AIAG-VDA handbook of 2019, an action priority table (high, medium, low) replaces the old product of the three, the RPN (risk priority number).\n\nSeverity comes first: a safety or legal failure needs prevention or automatic detection, however rare it is.',
        ],
        why: [
          'Severity decides first, because a safety or legal failure cannot be paid back later. Occurrence and detection then show where an action removes the most risk.',
        ],
        simpler: [
          'Think of triage at a busy emergency room. The most serious injuries go ahead whatever the queue looks like, and only then does it matter how likely or how easy to spot the others are. A PFMEA sorts mistakes the same way.',
        ],
        ask: ['r2'],
      },
        {
        id: 'order',
        title: 'Order of preference',
        teach: [
          'Detection is scored backwards: 10 means nothing will find it; low numbers mean a proven automatic check that stops the product. A visual check by people scores high; a validated sensor with an interlock scores low. Prevention, which removes the cause, lowers the occurrence score instead.\n\nThe order of preference: make the mistake impossible; detect it at the station and stop; detect it later; inspect last.',
        ],
        why: [
          'Each later stage lets the defect travel further and cost more, while removing the cause stops it for good. So the order runs from impossible, via stopped at the station, to found later, to inspected at the end.',
        ],
        simpler: [
          'Think of flood defences. The best protection keeps the river out with a high dyke, next comes a pump that removes the water straight away, and sandbags stacked when the water is already in the street are the weakest defence.',
        ],
        pictures: [
          {
            id: 'eng.lines.detection.order',
            alt: 'The order of preference: make it impossible, detect at the station and stop, detect later, inspect last.',
          },
        ],
        ask: ['r4', 'c0'],
      },
        {
        id: 'escapes',
        model: { id: 'eng.lines.detection.escapes', after: 0 },
        title: 'Escapes and the red rabbit',
        teach: [
          'Measure the result in escapes: defects that reach the customer, in ppm. Escapes = defects made × share missed. 1,000 ppm made with 99.9% caught gives 1 ppm out; with 85% caught by eye, 150 ppm.\n\nA check only counts while it still works. A red rabbit is a known bad reference part, often painted red, run through the check at the start of every shift. If the check accepts it, the check has failed.',
        ],
        why: [
          'Escapes grow with what is made and with what a check misses, so an automatic check beats an eye check. A check can stop working unnoticed, so it has to be proven again each shift.',
        ],
        simpler: [
          'Think of a fire drill. Nobody assumes the alarm works because it worked before, so at set moments the test button is pressed and somebody listens for the bell. A red rabbit is that test button for a check.',
        ],
        ask: ['r0', 'r3', 'c1'],
      },
        {
        id: 'reaction',
        title: 'The reaction plan',
        teach: [
          'Then the reaction plan starts: stop, repair the check and verify it again, and contain everything made since the last successful check, because none of it was really checked. IATF 16949, the automotive quality standard, requires such a plan for error-proofing devices.\n\nQuestions for a quality engineer: “Which failure modes have poka-yoke? When were they last verified, with what result? How often are they bypassed?”',
        ],
        why: [
          'When a check is found broken, everything made since it was last proven was made unchecked. The plan therefore stops production, repairs the check, proves it again and sets aside what was made meanwhile.',
        ],
        simpler: [
          'Think of a food recall. When a factory finds the oven thermometer was wrong, all batches since the thermometer was still known to be right are pulled from the shelves, even if most were fine. The recall is as big as the stretch without proof.',
        ],
        pictures: [
          {
            id: 'eng.lines.detection.reaction',
            alt: 'The reaction plan: stop, repair and verify the check again, contain everything since the last good check.',
          },
        ],
        ask: ['r1'],
      },
        {
        id: 'rabbit',
        title: 'A red rabbit fails',
        example: {
          kind: 'faded',
          text: 'A press-fit station checks with force-displacement monitoring that a bearing is fully seated. A red rabbit, a part with a missing bearing, is run at the start of each 8-hour shift. The line makes 60 parts per hour.\n\nAt the 14:00 check the station accepts the red rabbit. The 06:00 check was fine.\n\nStep 1: every part since 06:00 is suspect: that is 480 parts.',
          ask: 'What do you do with those parts, and with the check?',
          reveal: 'Quarantine the 480 parts, including any in the warehouse or on the way to the customer, and check them another way, for example by measuring the press-in depth. Repair the monitoring, run the red rabbit again and release the station only when it is rejected. Then find out why it failed.\n\nFor a safety-critical feature, ask whether once per shift is often enough: the check interval is also the size of every recall.',
        },
        ask: ['r5'],
      },
      ],
      said: 'What quality engineers say: “Did the red rabbit run this morning?” If nobody knows, the poka-yoke may not be checking anything.',
      recall: [
        {
          hint: 'Take a round number, such as 100 faults last month, and work out what reaches the customer.',
          q: 'Because of a worn fixture, a line makes twice as many faulty products this month as last month. The check still catches 90 percent of them. What does the customer get now, compared with last month?',
          options: ['Just as many faulty products, because the check works just as well as before', 'Ten percent more faulty products, because that share slips through', 'Twice as many faulty products, because the same share slips through', 'Four times as many faulty products, as the missed share doubles too'],
          answer: 'Twice as many faulty products, because the same share slips through',
          why: 'Out of every ten faults, one slips through. If there were 100 last month, the customer got 10. Now there are 200 and he gets 20. A check holds back a fixed share, not a fixed number. If you want fewer faults at the customer, replace the fixture as well. Faults that reach the customer are called escapes.',
        },
        {
          q: 'At the end of a shift a check passes a deliberately bad part (red rabbit). Nobody knows how long it has been failing. The fault can still be measured. What do you do with parts since the last good test?',
          options: ['Measure a sample and release the rest if it is good', 'Set aside the parts of the last hour and measure them again', 'Reject them and scrap them, because they are suspect', 'Set them aside and have them measured again one by one'],
          answer: 'Set them aside and have them measured again one by one',
          why: 'The check may have been broken since the last test, so those parts were not really checked. Measuring the last hour is enough if you know when it failed. A sample can miss a rare fault, and scrapping is only needed if the fault can no longer be found.',
        },
        {
          q: 'In a PFMEA a team estimates for each possible defect how severe it is, how often it occurs and how well you find it. Those three scores used to be multiplied. Since the 2019 handbook, how does the team decide what to tackle first?',
          options: ['With a table that gives high, medium or low (action priority)', 'With a figure for the room left to the reject limit (Cpk)', 'With the share of ideal output the line achieves (OEE)', 'With the time per product the customer asks for (takt)'],
          answer: 'With a table that gives high, medium or low (action priority)',
          why: 'With multiplying, a life-threatening but rare defect could get the same number as a harmless frequent one. In the AIAG-VDA table severity weighs most, so a dangerous defect like that does not end up at the bottom of the list.',
        },
        {
          q: 'A camera takes bad products off the line. At the start of each shift you want to know whether it still does. What do you send past it?',
          options: ['A product that you know is good', 'A product that you know is bad', 'The first product off the line that day', 'A product the customer once approved'],
          answer: 'A product that you know is bad',
          why: 'If the camera takes out the bad product, it works. If it passes, the products since the last test were not properly checked either. A part made bad on purpose like this is called a red rabbit. A good part just proves that good parts get through.',
        },
        {
          q: 'In a PFMEA (a risk analysis of a process) a possible error scores 10 for detection. What does that score say?',
          options: ['A validated sensor with an interlock stops the product in time', 'The error happens very rarely', 'Nothing in the process will find it before the customer does', 'The error gets the lowest priority in the table'],
          answer: 'Nothing in the process will find it before the customer does',
          why: 'Detection is scored backwards: 10 means nothing will find it, 1 a proven automatic check.',
        },
        {
          lintOk: 'Delivery time is a real business priority, the near miss against "severity comes first".', q: 'A team has money for one automatic check. For four possible errors they have estimated how often they occur and what the effect is. Which error gets the check?',
          options: ['Scratched cover: happens daily and causes a lot of rework', 'Wrong label: happens weekly and delays the delivery', 'Stiff lid: happens monthly and leads to complaints', 'Loose brake bolt: happens rarely and can cause injury'],
          answer: 'Loose brake bolt: happens rarely and can cause injury',
          why: 'A scratch or a late delivery can be put right afterwards; an injury cannot. So how serious the effect is decides first here, even though the error is rare. The scratch may cost the most money and comes first as soon as no error on the list endangers people.',
        },
      ],
      practice: [
        {
          q: 'An operator can place a part wrongly. There are four ways to deal with that. Put them from strong to weak.',
          kind: 'order',
          items: ['Make the mistake impossible', 'Catch the error at the station and stop', 'Catch the error only at a later station', 'Inspect the products at the end'],
          why: 'If the mistake cannot happen, there is no bad product. If you stop at once, there is just one. If you notice further on, more work has gone in and more have been made. At the end, some also slip through the check.',
        },
        {
          q: 'A quality engineer explains how well his line stops defects. What does he mean by each term?',
          kind: 'match',
          pairs: [
            ['Detection score 10', 'No check in the plant would find this defect'],
            ['Prevention', 'Making sure a defect is made less often or not at all'],
            ['Red rabbit', 'A part made bad on purpose to test the check itself'],
            ['Escapes', 'Bad products that no check finds and the customer gets'],
          ],
          why: 'For detection, 10 is the worst score, not the best. Prevention tackles the making of the defect; a check only catches it afterwards. The red rabbit shows whether that check still works. What slips through anyway are the escapes.',
        },
      ],
      situation: {
        scene: 'At an automotive supplier you join the weekly quality meeting. A customer found a part with a missing clip, although the station has a camera check. Nobody can say when the check was last verified.',
        ask: 'What do you ask?',
        model: 'Is there a red rabbit for this check, and is it run every shift and recorded? If the check failed, which parts since the last good verification are at risk, and are they contained? And what does the PFMEA say about this failure mode: is detection scored as if the check always works?',
        rubric: [
          'Asks whether and how often the check is verified with a known bad part',
          'Asks for containment back to the last good verification',
          'Links the PFMEA detection score to whether the check is verified',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why a poka-yoke must be verified every shift, and what happens when it fails.',
      terms: [
        {
          term: 'PFMEA',
          def: 'Process failure mode and effects analysis: scoring what can go wrong in each process step, to decide where to act.',
        },
        {
          term: 'Action priority',
          def: 'The AIAG-VDA table that turns severity, occurrence and detection into high, medium or low priority.',
        },
        {
          term: 'Escape',
          def: 'A defect that slips past every check and reaches the customer.',
        },
        {
          term: 'Red rabbit',
          def: 'A known bad part, often painted red, run through a check each shift to prove it still rejects.',
        },
        {
          term: 'Reaction plan',
          def: 'What to do when a check fails: stop, repair, verify, and contain everything since the last good check.',
        },
      ],
    },
    {
      id: 'eng.lines.variants',
      gist: 'Changeover runs from the last good product to the first good product at full speed; larger batches cost less changeover time but more stock.',
      figure: 'eng.lines.mixed',
      title: 'Several products on one line: variants and what they cost',
      pre: [
        {
          q: 'A line builds two versions of the same pump: one with a pressure sensor, one without. What do engineers call these versions?',
          options: ['Variants', 'Batches', 'Stations', 'Buffers'],
          answer: 'Variants',
          why: 'The two pumps are the same product and differ in one part: the pressure sensor. Those are called variants. A batch is something else: a number of products you make one after the other.',
        },
      ],
      parts: [
        {
        id: 'what',
        title: 'What a variant is',
        teach: [
          'A variant is a version of the same product that differs in a few parts or steps: another colour, a bigger motor, a different plug for the UK. Customers want that choice.\n\nBuilding all variants on one line saves floor space and investment compared with a line per variant. A mixed-model line goes one step further: it builds the variants in a mixed order, product by product.',
        ],
        why: [
          'Variants share most parts and steps, so one line can serve them all and save floor space and investment. The price is that every difference has to be handled somewhere on the line.',
        ],
        simpler: [
          'Think of an ice cream stand with many flavours. All of them use the same cones, scoops and freezer, so nobody builds a separate stand per flavour. Only the tub that gets scooped differs.',
        ],
        ask: ['r4'],
      },
        {
        id: 'ways',
        title: 'Batches, mixed and changeover',
        teach: [
          'There are two ways to run variants. In batches: a run of one variant, then a switch to the next. Or mixed, with no switch at all, which only works when the stations need no new parts or settings per variant.\n\nA changeover is the switch between two variants: from the last good product of one to the first good product of the next at full speed. Swapping parts, tools and settings all fall inside it, and the line makes nothing meanwhile.',
        ],
        why: [
          'Batches limit switching but make products wait; mixing avoids switching but needs stations that adapt by themselves. A changeover counts until products are good at full speed, not until the machine restarts.',
        ],
        simpler: [
          'Think of laundry day. You can wash the whites in a batch and then the colours, with a short switch between loads, or mix everything together if no dye runs. Switching costs time, mixing costs risk.',
        ],
        pictures: [
          {
            id: 'eng.lines.variants.ways',
            alt: 'In batches or mixed: a run of one variant and then a switch, or no switch at all when the stations allow it.',
          },
        ],
        ask: ['r1', 'r0', 'c0'],
      },
        {
        id: 'batch',
        title: 'Batch size',
        teach: [
          'The batch size is the number of products of one variant made between two changeovers. Big batches lose less time to changeovers, but they build up stock, and a customer who wants another variant waits longer.\n\nThat trade-off sits at the centre of line planning: every changeover costs output and every extra batch of stock costs money.',
        ],
        why: [
          'Each changeover wastes the same time whatever the batch, so bigger batches spread it over more products. Larger batches also tie up money in stock and keep customers waiting for other variants.',
        ],
        simpler: [
          'Think of bulk buying at a wholesale club. Fewer trips mean less time driving and queueing, but the cupboards fill with a year’s supply and your money sits on the shelf. Big batches trade time for stock in the same way.',
        ],
        ask: ['r2', 'c1'],
      },
        {
        id: 'cost',
        title: 'What variants cost',
        teach: [
          'Variants cost more than changeovers. More different parts at the line, more chances to fit the wrong one, more work instructions, and stations whose work differs per variant, so they are harder to balance.\n\nOn a gemba walk, ask three things: how many variants run here, how often do you switch, and what changes at a switch? Screens showing the next variant and colour-coded bins tell you the line lives with many variants.',
        ],
        why: [
          'Every extra variant adds part numbers, instructions and stations whose work differs. Each of these adds a chance of error and makes balancing harder, even when changeovers are cheap.',
        ],
        simpler: [
          'Think of a restaurant menu with many dishes. More dishes mean more ingredients in stock, more recipes to remember and more orders that get mixed up at the pass. The extra choice pleases guests but makes the work harder.',
        ],
        ask: ['r3'],
      },
        {
        id: 'coffee',
        title: 'The colour changes',
        pictures: [
          {
            id: 'eng.lines.variants.batches',
            alt: 'Four switches per shift cost 80 minutes and leave 340 machines, two cost 40 minutes and leave 380.',
          },
        ],
        example: {
          kind: 'worked',
          text: 'A line assembles coffee machines in four colours. Assume a shift of 7 hours of working time (420 minutes) and a bottleneck cycle time of 60 seconds, so the line makes one machine per minute when it runs.\n\nToday it switches colour 4 times per shift, and each changeover takes 20 minutes, so 80 minutes without output. The line makes 340 machines instead of 420, almost a fifth fewer.\n\nWith 2 switches per shift (bigger batches), the loss is 40 minutes and the output 380. The price: each colour waits longer, so there is more stock of finished machines.',
        },
        ask: ['r5'],
      },
      ],
      said: 'What operators say: “Six changeovers today, there goes our output.” A changeover, in this sense, is any switch to another variant.',
      recall: [
        {
          q: 'A line stands still for part of a shift because of changeovers. What does that mean for the output of the shift?',
          options: ['It stays the same, because buffers cover the changeover minutes', 'It falls, because the line makes nothing during a changeover', 'It rises, because the stations rest', 'It falls once there is more than one changeover per shift'],
          answer: 'It falls, because the line makes nothing during a changeover',
          why: 'If the line stands still for 30 minutes, you miss all the products of those 30 minutes. That holds for a single changeover too. A buffer helps for a few minutes at most, because it runs empty.',
        },
        {
          hint: 'Look from the side of the output, not from the side of the mechanic. Which moments count there?',
          q: 'A line switches to another version of the product, and you time how long that changeover takes. From when to when does your stopwatch run?',
          options: ['From stopping the line until you press start again at the panel', 'From loosening the old tools until the new ones are fixed in place and checked', 'From the last good product of one variant to the first good one of the next', 'From the release of the order to the shipment of the product'],
          answer: 'From the last good product of one variant to the first good one of the next',
          why: 'After the swap the line often makes a few trial products first and gets adjusted. All that time no good product comes off, so that time counts. If you stop the clock at the start button, the changeover looks shorter than it is.',
        },
        {
          q: 'A line builds different product versions in turn. From now on it makes more pieces of each version in a row. What happens?',
          options: ['The line has to change over more often per week', 'There is less stock, because there are fewer changeovers', 'The customer gets the different versions sooner', 'Less time goes to changeovers, but there is more stock'],
          answer: 'Less time goes to changeovers, but there is more stock',
          why: 'You switch less often, so that saves time. But of each version you now make enough to last until its next turn, and that lies waiting. A customer who wants a different version just then waits longer. Same with a big pot of soup: you cook less often, but on Thursday someone wants pasta.',
        },
        {
          q: 'A line makes four versions of a product and changes over four times a shift, fifteen minutes each time. Together that costs an hour. Which plan makes that loss smaller?',
          options: ['Making orders of the same version one after another', 'Running the line faster in between the changeovers', 'Putting an extra operator at the slowest station', 'Making bigger buffers between the stations'],
          answer: 'Making orders of the same version one after another',
          why: 'The loss is how often you change over, times how long it takes. If you put the same versions one after another, you change over less often. Making the changeover itself shorter works too. Running faster may win back output, but the changeovers still cost an hour.',
        },
        {
          q: 'A factory makes a pump in four versions. It can set up four lines, or one line that the versions go over in turn. What is the biggest advantage of one line?',
          options: ['Changeovers are no longer needed', 'Less space and fewer machines are needed', 'Fewer kinds of parts lie along the line', 'The line may take longer over a pump'],
          answer: 'Less space and fewer machines are needed',
          why: 'Four lines ask for four times the floor and four times the machines, and they often stand still. One line shares that. There is a price: you have to change over, there are in fact more kinds of parts along the line, and the chance that someone picks the wrong one gets bigger.',
        },
        {
          q: 'You walk along a line. At each station a screen shows which version is coming next, and the parts bins each have their own colour. What does that tell you about the line?',
          options: ['One fixed product comes by, without differences', 'A long run of one version is being made', 'All sorts of versions come by, mixed together', 'No people work on this line any more'],
          answer: 'All sorts of versions come by, mixed together',
          why: 'With one fixed product nobody needs to know what comes next. If the version changes from product to product, an operator easily takes the wrong part. The screen and the colours help him choose the right one.',
        },
      ],
      practice: [
        {
          q: 'A line builds several versions of the same product. What does each term mean there?',
          kind: 'match',
          pairs: [
            ['Variant', 'A version of the same product that differs in a few parts or steps'],
            ['Mixed-model line', 'Builds variants in a mixed order, product by product'],
            ['Changeover', 'From the last good product of one variant to the first good one of the next'],
            ['Batch size', 'Number of products of one variant between two changeovers'],
          ],
          why: 'The more products of one variant you make in a row, the less often you change over, but the more lies in stock. On a mixed-model line a batch is sometimes just one piece. That is possible only if a changeover takes almost no time.',
        },
        {
          q: 'A line goes from blue to red bottles. The last good blue bottle is done and the changeover begins. What belongs to it? Select all that apply.',
          kind: 'all',
          options: ['Running trial bottles until the first good red one', 'Making the schedule for next week', 'Sending the blue bottles to the customer', 'Swapping tools and parts', 'Adjusting settings after the swap'],
          answers: ['Swapping tools and parts', 'Adjusting settings after the swap', 'Running trial bottles until the first good red one'],
          why: 'A changeover runs from the last good product of one kind to the first good one of the next. So the trying and adjusting count too, because in that time you make nothing you can sell. Planning and shipping can simply happen while the line runs.',
        },
      ],
      situation: {
        scene: 'Your first gemba walk at a maker of espresso machines. The production manager sighs: “Sales keeps adding colours and versions, and the line never makes its numbers.”',
        ask: 'What do you ask?',
        model: 'How many variants run on this line now, and how often do you switch per shift? What changes at a switch, and how long does a changeover take, from the last good machine to the first good one? Then we know how much output the variants really cost, and whether bigger batches or shorter changeovers help most.',
        rubric: [
          'Asks how many variants there are and how often the line switches',
          'Asks what changes and how long a changeover takes',
          'Links the variants to lost output instead of blaming sales',
        ],
      },
      sayIt: 'Explain to a new colleague in 60 seconds what variants cost an assembly line.',
      terms: [
        {
          term: 'Variant',
          def: 'A version of the same product that differs in a few parts or steps.',
        },
        {
          term: 'Mixed-model line',
          def: 'A line that builds several variants of a product in a mixed order.',
        },
        {
          term: 'Changeover',
          def: 'The switch to another variant, from the last good product of one to the first good product of the next.',
        },
        {
          term: 'Batch size',
          def: 'The number of products of one variant made between two changeovers.',
        },
      ],
    },
    {
      id: 'eng.lines.linechange',
      gist: 'Automated changeover has a software half, the recipe, and a hardware half, the format parts; SMED moves external work out of the stop.',
      figure: 'eng.lines.mixed',
      film: 'eng.lines.linechange',
      title: 'Changeover on an automated line: recipes, change parts and SMED',
      pre: [
        {
          hint: 'Follow the standstill from the last good old product to the first good new one. Which part is hardest to plan beforehand?',
          q: 'An automated packing line changes from small to large boxes and stands still for three quarters of an hour. You want to know where most of the time goes. Which part often takes the longest?',
          options: ['Selecting the new variant on the screen and confirming the order', 'Unscrewing and swapping the change parts', 'Running the old variant off the line', 'Adjusting and running trial products until a good one'],
          answer: 'Adjusting and running trial products until a good one',
          why: 'Trial and tweak often takes a large share of a changeover, because the settings are not right first time.',
        },
      ],
      parts: [
        {
        id: 'recipe',
        title: 'The recipe',
        teach: [
          'A changeover on an automated line has a software half and a hardware half. The software half is the recipe: a stored set of settings per variant in the PLC, the machine’s control computer. Speeds, positions, robot programs and camera checks all sit in it.\n\nThe operator picks the variant and the machine loads it. A wrong recipe is a classic error, so good lines tie the recipe to the order, for example by scanning the order barcode.',
        ],
        why: [
          'A recipe stores all settings per variant, so changing variants is loading a set instead of adjusting each setting by hand. The risk moves to loading the wrong one, so tying it to the order makes it safe.',
        ],
        simpler: [
          'Think of a thermostat with stored programs for weekdays and weekends. Choosing the program sets all the temperatures together, but the wrong day’s program heats an empty room. Linking the choice to the calendar prevents that.',
        ],
        film: true,
        ask: ['r1', 'r4'],
      },
        {
        id: 'parts',
        title: 'Change parts',
        teach: [
          'The hardware half is the change parts: parts that differ per variant, such as gripper fingers, guide rails, nests in a fixture or the star wheels of a bottling line. Each one is unbolted, swapped and adjusted.\n\nGood change parts are numbered or colour-coded per variant, sit on fixed locating pins so they are right without adjusting, use quick-release clamps instead of bolts, and wait on a cart next to the line.',
        ],
        why: [
          'Parts that differ per variant must be swapped, and each swap risks mistakes and adjusting. Marking, fixed pins and quick clamps make the swap quick and the position right without trial and error.',
        ],
        simpler: [
          'Think of an electric toothbrush with swappable heads. Each head clicks on in the right place, has a colour per user and needs no adjusting. Change parts on a line should work like those heads.',
        ],
        ask: ['r3', 'c0'],
      },
        {
        id: 'smed',
        title: 'SMED',
        teach: [
          'SMED, single-minute exchange of die, is the method to shorten changeovers to under 10 minutes (Shingo). First separate internal work, which can only be done with the line stopped, from external work, which can be done while it still runs: fetching the change parts cart, presetting, checking the next order’s material.\n\nMove the external work out of the stop, turn internal work into external where you can, then streamline what is left. The module eng.flow teaches the method itself.',
        ],
        why: [
          'Work done while the line runs costs no output, so every minute moved from inside the stop to outside it is saved. Doing that before streamlining gives the biggest gain for the least money.',
        ],
        simpler: [
          'Think of a stage change between acts of a play. The new set is built and the props laid out in the wings while the actors still play, so the curtain stays down only for the final switch. SMED does the same for a line.',
        ],
        ask: ['r0', 'r2', 'c1'],
      },
        {
        id: 'servo',
        title: 'Servo axes',
        teach: [
          'Automation can remove change parts altogether. A servo axis, a motor-driven axis that moves to a position stored in the recipe, sets a guide width or a gripper stroke by itself.\n\nThat costs more up front and pays off when changeovers are frequent. Then a changeover becomes loading a recipe plus a first-product check, a few minutes instead of an hour.',
        ],
        why: [
          'A servo axis moves to a stored position, so the recipe replaces the manual adjustment of a change part. It costs more to build, so it pays back where changeovers happen often.',
        ],
        simpler: [
          'Think of a car seat with memory buttons. A press of a button moves the seat to the stored position and nobody turns a lever. A seat that is never adjusted would not justify the motors, but a seat shared by many drivers does.',
        ],
        example: {
          kind: 'worked',
          text: 'A packaging line changeover takes 50 minutes. You film one and split it: 15 minutes looking for change parts and tools, 20 minutes swapping 6 change parts held by bolts, and 15 minutes adjusting and running trial boxes.\n\nStep 1: looking for parts is external work. Put the parts on a cart before the stop: 50 − 15 = 35 minutes.\n\nStep 2: locating pins and quick-release clamps cut the swap from 20 to 10 minutes, and because the parts now sit right first time, adjusting drops from 15 to 5. The changeover is 10 + 5 = 15 minutes.\n\nWith 2 changeovers per shift, the line gains 2 × 35 = 70 minutes of running time per shift.',
        },
        ask: ['r5'],
      },
      ],
      said: 'What setters say: “Recipe loaded, change parts in, first box good, we’re running.” That is a changeover done right.',
      recall: [
        {
          q: 'You filmed a changeover of a packaging line and look at it with SMED, a method for faster changeovers. What are you after?',
          options: ['A shorter stop, with preparation done beforehand', 'Bigger batches so there are fewer changeovers', 'Fewer variants on the line', 'More variants on the line'],
          answer: 'A shorter stop, with preparation done beforehand',
          why: 'SMED shortens the stop by doing in advance whatever can be done while the line runs.',
        },
        {
          hint: 'Think of cooking: what has to be the same every time for a dish to come out the same? Translate that to a machine.',
          q: 'A line fills small and large bottles. On the screen the operator picks the recipe “large”. What does the line receive then?',
          options: ['The work instruction for the operator at the machine', 'The stored machine settings for that bottle', 'The bill of materials for the large bottle', 'The order list of the day for the line'],
          answer: 'The stored machine settings for that bottle',
          why: 'A recipe holds for example the speed, the positions and the checks for one product version. The operator picks the version, and the controller (PLC) loads everything at once. That way nobody has to type in settings.',
        },
        {
          q: 'A line stands still when it changes to another product. To shorten that stop, you look for work that can be done while the line is still running. Which task is that?',
          options: ['Unbolting an old part from the line', 'Setting a guide rail to the right width', 'Putting the cart with the new parts ready', 'Making trial products of the new type'],
          answer: 'Putting the cart with the new parts ready',
          why: 'Putting the cart ready does not touch the machine, so the line simply works on. For unbolting, adjusting and trial runs you need the line itself, so it has to stop or be free. Work that can be done beforehand is called external work.',
        },
        {
          q: 'Change parts are the parts of a line that you swap for each product version. Why put them on fixed locating pins?',
          options: ['They are cheaper to buy', 'They make the recipe unnecessary', 'They let the line run faster, with fewer stops during the shift', 'They sit right first time, so less adjusting'],
          answer: 'They sit right first time, so less adjusting',
          why: 'A locating pin fits in a hole, so the part can sit in just one place. Otherwise you have to shift it, make a trial product and shift it again. That adjusting often takes the most time in a changeover.',
        },
        {
          q: 'A recipe is the set of machine settings for one product version. Picking the wrong one is a classic mistake. How do good lines prevent it?',
          options: ['By tying the recipe to the order, for example with a barcode', 'By hanging the recipe on paper next to the operator screen', 'By having the operators remember the recipe', 'By choosing the recipe after the trial products'],
          answer: 'By tying the recipe to the order, for example with a barcode',
          why: 'When the recipe hangs on the order, the machine picks the right one itself and the human choice drops out.',
        },
        {
          q: 'On a packaging line a motor sets the guides (the rails the product runs between) to the right width by itself. That costs more than adjusting by hand. On which line does it pay back fastest?',
          options: ['A line that changes once a month, by hand in four hours', 'A line that changes three times a day, by hand in half an hour', 'A line that changes eight times a day, by hand in five seconds', 'A line that changes once a week, by hand in one hour'],
          answer: 'A line that changes three times a day, by hand in half an hour',
          why: 'Count the time you lose by hand. Three times half an hour a day is over seven hours in a working week. The other lines lose a few hours a month or an hour a week at most. So changing often only counts if each change also takes time. Such a motor is called a servo axis.',
        },
      ],
      practice: [
        {
          q: 'A line switches from one product version to another. What does each term mean in that changeover?',
          kind: 'match',
          pairs: [
            ['Recipe', 'A stored set of settings per variant in the PLC'],
            ['Change parts', 'Parts that differ per variant, such as gripper fingers'],
            ['Internal work', 'Can only be done with the line stopped'],
            ['External work', 'Can be done while the line still runs'],
          ],
          why: 'The recipe is the software half, the change parts the hardware half, and SMED turns on internal and external work.',
        },
        {
          q: 'A line has to change products faster. With SMED you sort the work: external work can be done while the line runs, internal work only when it stands still. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Decide for each task whether it is internal or external',
            'From now on do the external tasks before the stop',
            'Change tasks that are still internal so they too can be done before the stop',
            'Speed up the tasks that are then still in the stop',
          ],
          why: 'Without sorting you do not know what can leave the stop. Moving external work costs almost nothing, so that comes before converting internal work. Speeding up comes last, or you spend time on tasks that will soon no longer be in the stop.',
        },
      ],
      situation: {
        scene: 'At a food packer the operators say a changeover takes “about an hour”. The engineering manager wants to buy a new, faster packaging machine to make up the lost output.',
        ask: 'What do you propose before the purchase?',
        model: 'Can we film one changeover and split every step into internal and external work? How much of the hour is looking for parts and how much is adjusting? Are the change parts marked per variant and on a cart, and is the recipe tied to the order? If we halve the changeover, we may win the output without a new machine.',
        rubric: [
          'Proposes filming and splitting a changeover into internal and external work',
          'Asks about adjusting, change parts and the recipe',
          'Compares a shorter changeover with buying capacity',
        ],
      },
      sayIt: 'Explain to an operator in 60 seconds what SMED means on an automated line.',
      terms: [
        {
          term: 'Recipe',
          def: 'A stored set of machine settings per variant, loaded by the PLC at a changeover.',
        },
        {
          term: 'Change part',
          def: 'A machine part that differs per variant and is swapped at a changeover.',
        },
        {
          term: 'SMED',
          def: 'Single-minute exchange of die: a method to bring changeovers under 10 minutes.',
        },
        {
          term: 'Internal work',
          def: 'Changeover work that can only be done with the line stopped.',
        },
        {
          term: 'External work',
          def: 'Changeover work that can be done while the line still runs.',
        },
      ],
    },
    {
      id: 'eng.lines.mixed',
      gist: 'You balance a mixed-model line on the weighted average, but the heaviest variant and the sequence decide whether a station really keeps up.',
      figure: 'eng.lines.mixed',
      film: 'eng.lines.mixed',
      title: 'Mixed-model lines',
      pre: [
        {
          q: 'A station has a takt (time available per product) of 60 seconds. Model A takes 50 seconds there, model B 70 seconds. Half the products are A, half B. Can the station keep up?',
          options: ['No, because model B is too slow for the takt', 'Yes, whatever the order', 'Yes, as long as two Bs never come in a row', 'No, unless B is built on another line'],
          answer: 'Yes, as long as two Bs never come in a row',
          why: 'On average it is 60 seconds, but two Bs in a row put the operator 20 seconds behind, and no A comes in between to win it back.',
        },
      ],
      parts: [
        {
        id: 'what',
        title: 'Variants on one takt',
        teach: [
          'A mixed-model line builds several variants, versions of the product such as a heat pump with or without an extra module, on one line in a mixed order.\n\nEach variant has a different work content per station: the seconds of work that station does on that product. The line runs on one takt, so some cycles run over and some under.',
        ],
        why: [
          'Variants differ in the work they need at each station, but the line moves at the same pace for all. So some cycles overrun the takt and others have time to spare.',
        ],
        simpler: [
          'Think of lunch counters where plain and richly filled rolls are served at the same pace. Plain rolls leave time over, rich ones run late, and the queue shows the difference.',
        ],
        film: true,
        ask: ['r4'],
      },
        {
        id: 'balance',
        title: 'Balancing on the average',
        teach: [
          'Balancing means dividing the work over the stations so each has about the same amount, just under takt. On a mixed line you balance on the weighted average, where each variant counts by its share of the mix. That is not enough: check the longest variant at each station too.\n\nIf it is far over takt, the operator on a paced line drifts into the next station’s stretch of line. One fix: move variant work to a sub-assembly, a side station that builds a module to fit in one go.',
        ],
        why: [
          'The weighted average tells you whether the station fits on paper, but the operator lives through separate cycles. A heavy variant can exceed takt even when the average fits.',
        ],
        simpler: [
          'Think of a hike with an average pace that looks fine. The flat stretches go quickly, but a steep climb can still make you late at the hut. The average hides the stretches that hurt.',
        ],
        ask: ['r0', 'r1', 'c1'],
      },
        {
        id: 'sums',
        title: 'Sums per cycle',
        teach: [
          'Do the sums per cycle. A variant 40 seconds over takt puts the operator 40 seconds behind; one 20 seconds under gives 20 back. Two heavy ones in a row put you 80 seconds behind and need four light ones to recover.\n\nThat is why the order matters as much as the mix. A floater, an extra operator who jumps in wherever a heavy cycle runs over, absorbs the peaks.',
        ],
        why: [
          'Time over takt adds up and time under takt pays back, so heavy cycles in a row dig a hole that light ones fill slowly. A floater fills the hole directly.',
        ],
        simpler: [
          'Think of a savings account with withdrawals and deposits. Large withdrawals in a row empty it faster than small deposits can refill it, so help from outside is needed. A floater is that deposit from outside.',
        ],
        ask: ['r5'],
      },
        {
        id: 'rules',
        title: 'Sequencing rules',
        teach: [
          'Sequencing rules spread heavy variants: “never two Bs in a row” or “at most 1 in 3 with option X”. The planner builds the order with these rules, so the line sees a predictable mix every hour.\n\nEngineers and planners argue here: planning wants to batch variants, building the same ones together, for material or testing reasons, the line wants them spread. A changed customer mix can turn a well-balanced line into one that is always behind.',
        ],
        why: [
          'A rule that spreads heavy variants gives the operator light cycles to recover in. Planning and the line often want different orders, so the rule is where they meet.',
        ],
        simpler: [
          'Think of a wedding seating plan. Guests who are hard to seat near each other get spread over the tables, so no table ends up with all the difficult chats. Sequencing rules spread heavy variants through the day the same way.',
        ],
        ask: ['r2', 'c0'],
      },
        {
        id: 'supply',
        title: 'Parts supply',
        teach: [
          'More variants also means more parts at the line. With ten variants of one component there is no room for ten boxes, so lines use kits (a tray with exactly the parts for one product) or sequenced supply: parts arrive in the same order as the products on the line.\n\nOn the floor you see a screen at each station showing the next variant. The sharp question: “balanced at which mix?”',
        ],
        why: [
          'A line cannot hold boxes for every variant of every component, so parts have to arrive in the build order. Kits and sequenced supply bring only what the next product needs.',
        ],
        simpler: [
          'Think of a meal kit box. It holds exactly what the dish needs, nothing more, so the counter stays clear however many recipes you rotate through. Kits at a line work the same way.',
        ],
        example: {
          kind: 'faded',
          text: 'A heat pump line (a heat pump heats a house with warmth taken from outside air) has a takt of 120 seconds. At station 5, variant S takes 100 seconds, M 120 and L 160. The mix is 50% S, 30% M and 20% L.\n\nThe weighted average is 0.5 × 100 + 0.3 × 120 + 0.2 × 160 = 118 seconds, so on paper the station fits. In practice the operator calls for help several times per shift, usually when planning releases L units in batches.',
          ask: 'What would you do next?',
          reveal: 'The average fits, but L is 40 seconds over takt. Two Ls in a row put the operator 80 seconds behind, which one S cannot recover: it gives back only 20.\n\nFirst, a sequencing rule: every L is followed by at least two S units, which win back 40 seconds. Then ask planning why they release L in batches; maybe a material or test reason. Longer term, move part of the L-only work to a sub-assembly, so L comes closer to takt.',
        },
        ask: ['r3'],
      },
      ],
      said: 'What engineers say: “The balance is fine on average. It’s the back-to-back L’s that kill us.” Back-to-back means two heavy variants directly after each other.',
      recall: [
        {
          q: 'A station builds model A, with little work, and model B, with a lot. Most products are A. Where does the weighted average of the work lie?',
          why: 'In a weighted average every product counts. More light A’s come past than heavy B’s, so the A’s pull the average to their side. You end up exactly in the middle only if there are as many of each. And above B is impossible: an average always lies between the lowest and the highest value.',
          options: [
            'Between the two, closer to A because A is the larger share',
            'At B, because the heaviest model decides',
            'In the middle of the two, because both models count just as much',
            'Above B, because the models add up',
          ],
          answer: 'Between the two, closer to A because A is the larger share',
        },
        {
          q: 'A line makes a product every 60 seconds, light and heavy versions mixed. An engineer divides the work so that each station averages 55 seconds. Why is that not enough?',
          options: [
            'The average differs by day of the week',
            'The average leaves out the operator at the station',
            'A heavy version can take longer than 60 at a station',
            'The average is too close to the 60 seconds',
          ],
          answer: 'A heavy version can take longer than 60 at a station',
          why: 'An operator never builds an average product. If the heavy version takes him 75 seconds he overruns, even though the average is right. So you also look at the heaviest version per station and at the order.',
        },
        {
          hint: 'Look at what happens at a station when several products with a lot of extra work arrive close together.',
          q: 'On a line the rule is that at most 1 in 3 products may have option X, which takes extra assembly work. What is that rule for?',
          options: [
            'It spreads heavy work so stations can recover',
            'It reduces the number of variants on the line in the mix',
            'It makes the takt shorter for the stations',
            'It removes the need for balancing the work',
          ],
          answer: 'It spreads heavy work so stations can recover',
          why: 'Light cycles after a heavy one give the operator time to catch up.',
        },
        {
          q: 'A line builds ten variants of one component. How are those parts usually supplied to the line?',
          options: [
            'Ten big boxes at the line, a box per variant',
            'On request of the variant, from a central store',
            'By the operator walking to the warehouse',
            'In kits or in the same order as the products',
          ],
          answer: 'In kits or in the same order as the products',
          why: 'There is no room for all variants at the line, so supply follows the build order.',
        },
        {
          q: 'Light and heavy versions of a product come down one line mixed together. The rhythm is fixed: one product every 60 seconds. What does an operator notice?',
          options: ['The heavy and the light version take him the same time at his station', 'The rhythm adapts to the version on the line', 'He can simply count on the average time for the heavy version', 'He runs short of time on a heavy version and has some left on a light one'],
          answer: 'He runs short of time on a heavy version and has some left on a light one',
          why: 'The line does not wait for a heavy version. What he falls short there, he has to win back on a light one. If a few heavy ones come in a row, he cannot. The fixed rhythm is called the takt.',
        },
        {
          q: 'A line builds light and heavy versions mixed together. Two heavy ones come in a row, and the operator at one station falls far behind. What helps him to catch up?',
          options: ['An extra operator who jumps in at a heavy cycle', 'A shorter takt for the line and the stations', 'More variants in the mix of the line', 'A screen showing the next variant at the station of the operator'],
          answer: 'An extra operator who jumps in at a heavy cycle',
          why: 'Such an extra operator, a floater, has no fixed station and helps where the work overruns. A shorter takt gives the operator even less time. A screen does tell him what is coming, but takes no work away.',
        },
      ],
      practice: [
        {
          q: 'A line builds light and heavy versions of a product mixed together. What does each term mean there?',
          kind: 'match',
          pairs: [
            ['Weighted average', 'Each variant counts by its share of the mix'],
            ['Floater', 'An extra operator who jumps in on heavy cycles'],
            ['Sequencing rule', 'Spreads heavy variants, such as never two Bs in a row'],
            ['Kit', 'A tray with exactly the parts for one product'],
          ],
          why: 'The weighted average counts the mix, the floater absorbs peaks, the sequencing rule spreads heavy work and the kit brings only what is needed.',
        },
        {
          q: 'A line builds light and heavy versions mixed together. On average the work fits the time per product. Still, one station often runs over. The planner does not understand that. What do you explain? Select all that apply.',
          kind: 'all',
          options: ['If the average fits, it is down to the pace of the operator', 'A version that occurs often counts for more in the average', 'The heaviest version can take too long at that station', 'If the average fits, the order of the versions does not matter', 'Doing extra work beforehand, beside the line, helps with a heavy version'],
          answers: ['A version that occurs often counts for more in the average', 'The heaviest version can take too long at that station', 'Doing extra work beforehand, beside the line, helps with a heavy version'],
          why: 'The average says whether there is enough time in total. But an operator gets the versions one by one: a heavy one can overrun, and three in a row certainly will. So you also look at the heaviest version and the order, and take extra work off the line.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturer of charging stations for electric cars. Sales has won a big order for the premium model, which has more work at three stations. Production says the line is “perfectly balanced”, meaning every station has about the same amount of work.',
        ask: 'What do you ask?',
        model: 'Balanced at which mix? If the premium share goes from 20 to 50%, the average at those three stations goes up, and they may go over takt. Can we recalculate the balance with the new mix, look at the longest variant per station, and agree a sequencing rule with planning before the order starts?',
        rubric: [
          'Asks which mix the balance was based on',
          'Recalculates for the new mix and checks the longest variant',
          'Involves planning in a sequencing rule',
        ],
      },
      sayIt: 'Explain to a planner in 60 seconds why the order of variants matters on a mixed-model line.',
      terms: [
        {
          term: 'Work content',
          def: 'The seconds of work a station does on one product of a given variant.',
        },
        {
          term: 'Sub-assembly',
          def: 'A side station that builds a module, which is then fitted on the main line in one go.',
        },
        {
          term: 'Floater',
          def: 'An extra operator who helps wherever a cycle runs over.',
        },
        {
          term: 'Sequencing rule',
          def: 'A rule that spreads heavy variants through the build order.',
        },
        {
          term: 'Sequenced supply',
          def: 'Parts delivered in the same order as the products on the line.',
        },
      ],
    },
    {
      id: 'eng.lines.sequencing',
      gist: 'Heijunka levels mix and volume in a small repeating pattern, but only works if switching costs little or no changeover time.',
      figure: 'eng.lines.mixed',
      film: 'eng.lines.sequencing',
      title: 'Sequencing and heijunka: levelling the work on a line',
      pre: [
        {
          q: 'A plant builds version A 200 times and version B 100 times a day on one line. It wants to spread the work and the parts as evenly as possible over the day. In which order does it build?',
          options: ['The A in the morning, the B in the afternoon', 'A, A, B, repeated all day', 'B first, then A', 'A new random order each day'],
          answer: 'A, A, B, repeated all day',
          why: 'With two As and one B each time, every hour looks the same, and the total is right: 200 to 100. If you build all the As first, you only need parts for A in the morning, and a lot of finished product lies waiting.',
        },
      ],
      parts: [
        {
        id: 'level',
        title: 'What heijunka is',
        teach: [
          'Heijunka is levelling: building the mix and volume evenly over the day in a small repeating pattern, instead of in big blocks per variant. It is part of the foundation of the Toyota Production System.\n\nThe gains: stations see a steady mix of heavy and light work, sub-assembly and suppliers see steady demand, and the stock of each finished variant stays small. The price: many more switches between variants, so heijunka only works when a switch costs little or no changeover time.',
        ],
        why: [
          'Building in blocks piles up stock and makes heavy work arrive all at once. A small repeating pattern gives every station and supplier a steady rhythm, at the price of many more switches.',
        ],
        simpler: [
          'Think of party playlists. Whole albums of slow songs followed by albums of fast ones empty the floor and then wear everybody out. Alternating short stretches of each keeps the evening level.',
        ],
        film: true,
        ask: ['r2', 'r5'],
      },
        {
        id: 'pattern',
        title: 'Finding the pattern',
        teach: [
          'The pattern is arithmetic: daily demand of 240 A, 120 B and 60 C is a ratio of 4 : 2 : 1, so 7 products such as A B A C A B A, repeated 60 times.\n\nA heijunka box is a board with a slot per time interval; kanban cards in the slots, each releasing one small batch of work, set the pattern. With a sequencing system, software builds the order from the pattern plus station rules such as “never two heavy ones in a row”.',
        ],
        why: [
          'The ratio of daily demand, reduced to the smallest whole numbers, gives the shortest pattern that keeps the mix right. The box or software then repeats it, adding station rules where needed.',
        ],
        simpler: [
          'Think of drummers who repeat short bars during a song. Nobody counts beat after beat: the bar is the smallest pattern with the right mix of loud and soft beats, and repeating it gives the groove.',
        ],
        ask: ['r0', 'r3'],
      },
        {
        id: 'frozen',
        title: 'The frozen sequence',
        teach: [
          'Once the order is fixed, suppliers can deliver in it. That needs a frozen sequence: the last stretch before the line in which the build order no longer changes, often a number of hours set with the suppliers. A rush order pushed into that window breaks sequenced supply and causes missing parts.\n\nLevelling has limits. Where a switch really costs time, such as a colour change in a paint shop, plants group variants into small blocks instead of mixing every product.',
        ],
        why: [
          'Suppliers can deliver in order only if the order stops changing early enough for them to act. A rush order inside that window breaks the chain of parts already on their way.',
        ],
        simpler: [
          'Think of a school timetable. Teachers and classrooms can be planned only if the timetable stops changing before the term starts. A lesson added on the day catches everybody unprepared.',
        ],
        ask: ['r1'],
      },
        {
        id: 'flex',
        title: 'Flexible automation',
        teach: [
          'Flexible automation is automation that handles every variant without a changeover: servo axes set from the recipe, grippers that fit all variants, cameras that find the part. It costs more up front and is what makes a fully mixed sequence possible.\n\nQuestions an operations manager respects: “Can every station build any variant in any order, and at what cost?”, “How long is the frozen sequence, and how often is it broken?” and “Is the weekly plan levelled, or built in blocks?”',
        ],
        why: [
          'If every station can build any variant without changing anything, a switch costs nothing and the mixed pattern becomes possible. That flexibility has to be paid for up front.',
        ],
        simpler: [
          'Think of a multi-tool with pliers, a knife and a screwdriver. You switch between jobs by flipping out other parts, without fetching or adjusting anything. Flexible automation gives stations that kind of quick switching.',
        ],
        example: {
          kind: 'faded',
          text: 'A line welds e-bike frames in one shift of 420 minutes. Daily demand: 180 of A, 120 of B and 60 of C, 360 in total, so the takt is 25,200 / 360 = 70 seconds. At the welding station A takes 60 seconds, B 70 and C 100. The weighted average is exactly 70 seconds. Today planning builds A in the morning, then B, then all the C frames at the end of the day, and the welder works overtime every day.\n\nStep 1: the ratio is 180 : 120 : 60 = 3 : 2 : 1, a pattern of 6 frames.',
          ask: 'Which pattern would you propose, and why does it end the overtime?',
          reveal: 'Pattern A B A C A B, repeated 60 times. Each round holds 3 × 60 + 2 × 70 + 100 = 420 seconds of welding, exactly 6 × 70, so every round ends level. C runs 30 seconds over, and the three A frames before the next C win back 10 seconds each.\n\nIn a block of 60 C frames, the welder falls 60 × 30 = 1,800 seconds, 30 minutes, behind: the daily overtime. The pattern only works if switching between A, B and C needs no changeover, so check that first.',
        },
        ask: ['r4', 'c0', 'c1'],
      },
      ],
      said: 'What planners say: “We freeze the sequence four hours out; after that, nobody touches it.” Freezing means the order can no longer change, so suppliers can deliver in it.',
      recall: [
        {
          q: 'A line has to make 200 of A, 100 of B and 100 of C a day. All day it builds in a short pattern that repeats. Which pattern fits?',
          options: ['A A A B C, and then again', 'A B C, and then again', 'A B A C, and then again', 'A A B B C C, and then again'],
          answer: 'A B A C, and then again',
          why: 'The ratio is 2 : 1 : 1. In A B A C, A appears twice and B and C once, so the mix is right all day. With A B C you make equal numbers of each, and then you fall short of A.',
        },
        {
          q: 'A line fixes its build order five days ahead (a frozen sequence). Sales still wants to slip in a rush order tomorrow. Where does it go wrong first?',
          options: ['With the operators: they do not know the rush order yet', 'With the robots: their program is fixed for five days', 'With the quality checks: they follow the build order', 'With the suppliers: their trucks are already loaded'],
          answer: 'With the suppliers: their trucks are already loaded',
          why: 'A supplier loads his truck in the order the line builds. If you change the order when he is already on the way, the wrong part lies on top at the line and the right one is missing.',
        },
        {
          q: 'A factory makes versions A, B and C mixed all day in a small pattern, instead of in large blocks. This is called heijunka. What must it have in order first?',
          options: ['That switching between versions takes almost no time', 'That a large stock of the versions is ready', 'That customers order the same number of A, B and C', 'That the line gets more time per product than before'],
          answer: 'That switching between versions takes almost no time',
          why: 'In a small pattern you switch at almost each product. If each switch takes ten minutes, the line stands still more than it runs. The stock gets smaller, as each version comes by every day.',
        },
        {
          q: 'A line moves on every minute. At one station a heavy product version takes 70 seconds of work and a light one 50. What does that mean for the order in which you build?',
          options: ['Heavy variants are best built in a row', 'Enough light products must follow each heavy one to win time back', 'Light variants belong in the early part of the day on the line', 'The order no longer matters then'],
          answer: 'Enough light products must follow each heavy one to win time back',
          why: 'After a heavy product the operator is 10 seconds behind. With a light product he makes that up. If a few heavy ones come in a row, he falls further and further behind and the line may have to stop.',
        },
        {
          hint: 'If a machine can handle any variant without losing time, which limit on the build order disappears?',
          q: 'A line with many variants gets machines that can handle any variant straight away. Which build order does that make possible?',
          options: ['Bigger batches per variant', 'A longer frozen sequence of the variants in the shift', 'A fully mixed sequence, product by product', 'Fewer variants in the mix'],
          answer: 'A fully mixed sequence, product by product',
          why: 'You build groups of the same version because switching costs time. If that time disappears, there is no reason left to wait: B can come straight after A. That way you make what the customer wants now, with little stock.',
        },
        {
          hint: 'Write down a day in big blocks, and below it the same numbers in a small, repeating pattern. Walk through both days with one operator.',
          q: 'Until now a line built its product versions in big blocks. The planner switches to heijunka, a different way of planning the build order. The takt stays the same. What do the people at the stations notice?',
          options: ['They have to change versions less often', 'They get more time per product on heavy versions', 'They build a version at its own fixed time of day', 'They get heavy and light work mixed together'],
          answer: 'They get heavy and light work mixed together',
          why: 'Heijunka spreads the versions over the day in a small, repeating pattern. After a heavy product comes a light one, so people can recover. The price is that you change over more often. Fewer changes are the advantage of big blocks, and that counts when changeovers take a lot of time.',
        },
      ],
      practice: [
        {
          q: 'A plant sets the build order of a line with many variants. What does each term mean?',
          kind: 'match',
          pairs: [
            ['Heijunka', 'Spreading mix and volume evenly in a small repeating pattern'],
            ['Heijunka box', 'A board with a slot per time interval and kanban cards'],
            ['Frozen sequence', 'The stretch before the line where the build order no longer changes'],
            ['Flexible automation', 'Builds every variant without a changeover'],
          ],
          why: 'Heijunka is the idea: spread instead of blocks. The board shows which card is due when. Fixing the order for a while lets suppliers deliver on time. And mixing only works if switching takes no time.',
        },
        {
          q: 'A factory no longer makes versions A, B and C in large blocks, but mixed all day long in a small fixed pattern. This is called heijunka. What does that gain? Select all that apply.',
          kind: 'all',
          options: ['There is less finished stock of each version', 'The line has to switch versions less often', 'Heavy and light work alternate at the stations', 'Suppliers get about the same demand every day', 'The factory makes more products in a row of one version'],
          answers: ['Heavy and light work alternate at the stations', 'Suppliers get about the same demand every day', 'There is less finished stock of each version'],
          why: 'Each version comes by every day, so you need no big pile and suppliers see no peaks. The price is that you switch more often, not less. So heijunka only works when switching takes almost no time.',
        },
      ],
      situation: {
        scene: 'At a maker of kitchen appliances the planner builds the week in blocks: Monday and Tuesday the standard oven, Wednesday the steam oven, and so on. The plant manager complains about overtime late in the week and a warehouse full of the wrong models.',
        ask: 'What do you ask?',
        model: 'What does a switch between models cost on the line today: a real changeover or just a recipe? If it is close to zero, could we build a small daily pattern of every model instead of weekly blocks? That spreads the heavy steam-oven work, steadies supplier demand and shrinks the stock of each model. Which stations or suppliers would need to change first?',
        rubric: [
          'Asks what a switch between models costs before proposing levelling',
          'Proposes a small repeating daily pattern instead of weekly blocks',
          'Names the gains: steadier work, steadier supply, less finished stock',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds what heijunka is and what it takes to make it work.',
      terms: [
        {
          term: 'Heijunka',
          def: 'Levelling: building the mix and volume evenly over the day in a small repeating pattern.',
        },
        {
          term: 'Heijunka box',
          def: 'A board with a slot per time interval, in which kanban cards release work in the levelled pattern.',
        },
        {
          term: 'Frozen sequence',
          def: 'The last stretch before the line in which the build order no longer changes.',
        },
        {
          term: 'Flexible automation',
          def: 'Automation that handles every variant without a changeover.',
        },
      ],
    },
    {
      id: 'eng.lines.plc',
      gist: 'A sensor sees, the PLC decides and an actuator acts; when a machine stands still, ask which input the PLC was waiting for.',
      figure: 'eng.lines.plc',
      film: 'eng.lines.plc',
      title: 'PLC, sensors and actuators: how a machine thinks',
      pre: [
        {
          hint: 'The word has to do with action. Which of the four is at the receiving end of a command, not the sending end?',
          lintOk: 'A push button is a part of the machine a person operates, so it is easily taken for something that acts.', q: 'A machine has parts that report something and parts that carry something out. The latter are called actuators. Which of these is an actuator?',
          options: ['A pneumatic cylinder', 'A photoelectric sensor', 'A push button on the machine', 'An inspection camera'],
          answer: 'A pneumatic cylinder',
          why: 'The cylinder pushes something with compressed air: it does what the controller says. A push button, a camera and a sensor do the reverse: they tell the controller what is happening.',
        },
      ],
      parts: [
        {
        id: 'three',
        title: 'Sensor, PLC, actuator',
        teach: [
          'Every automated machine has three parts. A sensor sees something: is a part there, is the door closed, has the pressure been reached? The PLC, the programmable logic controller, is the small industrial computer in the control cabinet that decides what happens next. An actuator acts: a pneumatic cylinder (air pushes a piston out), a motor, a valve, a gripper.\n\nSo a machine works like a person: eyes, a brain and hands.',
        ],
        why: [
          'A machine needs something to sense the situation, something to decide and something to act, so these roles are separate parts. The PLC sits in between and links what is sensed to what happens.',
        ],
        simpler: [
          'Think of an elevator. The buttons and floor sensors see where people want to go, the controller decides which floor comes next, and the motor and brakes do the moving. None of these parts can do the others’ job.',
        ],
        film: true,
        ask: ['r4'],
      },
        {
        id: 'io',
        title: 'Inputs and outputs',
        teach: [
          'Each sensor is wired to an input of the PLC, each actuator to an output: together the I/O. Most inputs are simply on or off, usually at 24 volts: part present, yes or no. Some are analogue and carry a value, such as a pressure or a temperature.\n\nWhen a machine stops, the question is almost always: which input did the PLC wait for, and did it come?',
        ],
        why: [
          'Wiring each sensor and actuator to a numbered input or output makes the program a set of questions about named signals. A stopped machine can then be debugged by asking which input never came.',
        ],
        simpler: [
          'Think of a doorbell. The button sends press or no press, and the bell reacts. If the bell stays silent, you ask whether the button sent its signal, not whether the electricity is wrong everywhere.',
        ],
        ask: ['r1', 'r3'],
      },
        {
        id: 'scan',
        model: { id: 'eng.lines.plc.scan', after: 0 },
        title: 'The scan cycle',
        teach: [
          'The PLC works in a scan cycle: read all inputs, run the program from top to bottom, write all outputs, and start again. One scan typically takes from a few to some tens of milliseconds, fast enough for most machines.\n\nThe program is often written as a ladder diagram, which looks like an electrical drawing with rungs, or as structured text. The standard IEC 61131-3 defines these languages, so programs from different brands look alike, although each brand keeps its own software.',
        ],
        why: [
          'The PLC repeats the same cycle over and over so fast that the machine seems to react at once. Standard languages mean engineers from different brands can read each other’s programs.',
        ],
        simpler: [
          'Think of a lighthouse beam that sweeps round again and again. Between sweeps nothing is seen, but the sweeps follow each other so fast that ships always get a warning in time. A PLC scan works like that sweep.',
        ],
        ask: ['r0', 'c1'],
      },
        {
        id: 'steps',
        title: 'HMI and program steps',
        teach: [
          'The operator talks to the machine through the HMI, the human-machine interface: the touch screen that shows the state, the alarms and the recipes.\n\nThe program runs in steps: wait for part, clamp, check, press, release. If the condition for the next step never comes, the machine waits, which is why a dirty or shifted sensor can stop a whole line. An interlock, a rule in the PLC that blocks the next step until all checks are OK, works the same way.',
        ],
        why: [
          'A program in steps goes on only when the condition of the current step is met. If a sensor never confirms, the machine waits for ever, which is why a dirty sensor can stop a line.',
        ],
        simpler: [
          'Think of flat-pack furniture instructions. You do not start the next step before the part in the current step sits right. If a screw is missing, you wait, and nothing in the instructions moves on by itself.',
        ],
        example: {
          kind: 'worked',
          text: 'A press station stops and the stack light turns yellow. The HMI says: “Step 3: waiting for clamp closed”.\n\nRead it like the PLC. In step 2 it switched on the output “close clamp”, which opens an air valve so a cylinder pushes the clamp. Step 3 waits for the input “clamp closed”, a small sensor on the cylinder. With a scan cycle of 10 milliseconds, the PLC has checked that input 100 times per second; it is not slow, it is waiting.\n\nSo look at the clamp. Is it closed? Then the sensor is the problem: shifted, dirty or a broken cable. Is it open? Then the air or the valve is the problem.',
        },
        ask: ['r2', 'c0'],
      },
      ],
      said: 'What technicians say: “It’s hanging in step 3, it never gets clamp closed.” They read the step number on the HMI before they touch anything.',
      recall: [
        {
          q: 'A colleague says a machine stands still because its controller (PLC) is slow. The PLC runs its program in milliseconds, and the machine is waiting for a sensor signal. What do you answer?',
          options: ['The PLC is too slow for the machine', 'The PLC is not slow: the signal is not there yet', 'The program has to be scanned faster by the PLC', 'The actuator is faster than the scan'],
          answer: 'The PLC is not slow: the signal is not there yet',
          why: 'The scan is fast; the machine waits because the input of the step does not come.',
        },
        {
          q: 'The PLC is the computer that controls a machine. Some components give it information: those are inputs. Others receive a command: those are outputs. Which component is an input?',
          options: ['A valve that opens or closes', 'A motor that drives a belt', 'A sensor that sees the part', 'A lamp in the stack light'],
          answer: 'A sensor that sees the part',
          why: 'The sensor tells the PLC that there is a part. Then the PLC decides and sends a command to the valve, the motor or the lamp. If a machine does nothing, this is a good first question: does the PLC get the signal at all?',
        },
        {
          hint: 'HMI stands for human-machine interface. What can you do while you stand in front of the machine with the cabinet closed?',
          q: 'A machine has a touch screen for the operator: the HMI. What can he do with it?',
          options: ['Connect the wires of the sensors in the cabinet differently', 'Rewrite the program by which the machine works', 'Measure by hand whether a part lies properly', 'See what the machine is doing and choose the right settings'],
          answer: 'See what the machine is doing and choose the right settings',
          why: 'The HMI is the window on the controller: you see faults and choose the recipe, the settings for a product. You do not change the program itself with it. A technician does that on a laptop, so that nobody changes it by accident.',
        },
        {
          lintOk: 'Suspecting a broken PLC is a common first reaction to a machine that stops mid cycle.', q: 'The controller of a machine (the PLC) only takes a step when a sensor reports that it can. In the middle of its work the machine suddenly stops. Which question gets you further fastest?',
          options: ['Which signal is the controller waiting for, and why is it missing?', 'Is the controller worn out, and do we need a new one?', 'Is there a mistake in the program, and who can rewrite it?', 'Is the pace of the line too high, and can it be lowered?'],
          answer: 'Which signal is the controller waiting for, and why is it missing?',
          why: 'The program still worked yesterday, so usually a signal is missing: a part lies crooked, a door is open, a sensor is dirty. Once you know which signal, you know where to look. Replacing the controller does not solve that.',
        },
        {
          q: 'Compare a machine with a person. Which parts are the eyes, the brain and the hands, in that order?',
          options: ['PLC, sensor and HMI (the operator screen)', 'Sensor, PLC and actuator (what moves things)', 'Actuator, HMI and sensor', 'HMI, actuator and PLC'],
          answer: 'Sensor, PLC and actuator (what moves things)',
          why: 'The sensor sees that there is a part, like your eyes. The PLC decides what has to happen, like your brain. The actuator, for example a cylinder, does it, like your hands. The HMI is the screen through which a person looks on.',
        },
      ],
      practice: [
        {
          q: 'An engineer explains how the controller (PLC) of a machine works. What goes with each term?',
          kind: 'match',
          pairs: [
            ['Sensor', 'Wired to an input of the PLC'],
            ['Actuator', 'Wired to an output of the PLC'],
            ['HMI', 'Touch screen with state, alarms and recipes'],
            ['Interlock', 'A rule that blocks the next step until all checks are OK'],
          ],
          why: 'Sensors give inputs, actuators take outputs, the HMI shows it and an interlock holds the next step back.',
        },
        {
          q: 'A part arrives at a station, and the clamp has to close. Put in order what happens, from the moment the part is in place.',
          kind: 'order',
          items: ['The sensor sees the part and gives a signal', 'The PLC reads that signal on an input', 'The program decides that the clamp may close', 'The PLC switches on the output for the clamp', 'The cylinder pushes the clamp shut'],
          why: 'The PLC, the controller, can only decide after reading the signal, and the clamp only moves once the output is on. If the clamp stays open, go through this list: at which step does it stop?',
        },
      ],
      situation: {
        scene: 'On a gemba walk at a maker of electric toothbrushes, a station stops every few minutes. The operator presses reset each time and it runs again. “It does that all day,” she says.',
        ask: 'What do you ask?',
        model: 'What does the HMI say when it stops: which step, and which input is it waiting for? If it is the same sensor every time, it may be dirty, loose or set too sharp. Does anyone log how often this happens? A reset every few minutes is lost output nobody sees.',
        rubric: [
          'Asks which step and which input the machine waits for',
          'Suspects the sensor or actuator behind that input',
          'Asks whether the stops are counted',
        ],
      },
      sayIt: 'Explain to a new colleague in 60 seconds how sensors, a PLC and actuators work together on a machine.',
      terms: [
        {
          term: 'Sensor',
          def: 'A device that detects something, such as a part, a position or a pressure, and reports it to the PLC.',
        },
        {
          term: 'Actuator',
          def: 'A device that makes something move or happen, such as a cylinder, motor or valve.',
        },
        {
          term: 'I/O',
          def: 'Inputs and outputs: the wires from sensors into the PLC and from the PLC to actuators.',
        },
        {
          term: 'Scan cycle',
          def: 'One round of the PLC: read inputs, run the program, write outputs.',
        },
        {
          term: 'HMI',
          def: 'Human-machine interface: the screen where the operator sees states and alarms and chooses recipes.',
        },
        {
          term: 'Ladder diagram',
          def: 'A PLC programming language that looks like an electrical drawing with rungs.',
        },
      ],
    },
    {
      id: 'eng.lines.safety',
      gist: 'An emergency stop is an extra measure and never replaces guarding; the risk assessment sets the required performance level.',
      figure: 'eng.lines.plc',
      title: 'Machine safety: emergency stop, guarding and the rules',
      pre: [
        {
          hint: 'Suppose someone is still inside the machine while another person pulls the button out. What is safe then?',
          q: 'An operator presses an emergency stop and then pulls the button out again. What should the machine do?',
          options: ['Restart by itself where it stopped', 'Restart by itself after 10 seconds without a reset', 'Stay stopped until someone resets and starts it', 'Run on at low speed'],
          answer: 'Stay stopped until someone resets and starts it',
          why: 'Whoever pulls the button out may not see that a colleague is still inside the machine. That is why pulling it out only makes starting possible again. Someone has to look first and then reset and start on purpose. Going on by itself or running slowly can injure that colleague.',
        },
      ],
      parts: [
        {
        id: 'assess',
        title: 'Risk assessment and guarding',
        teach: [
          'Machine safety starts with a risk assessment: who can get hurt, how, how badly and how often? Then the order of measures: design the hazard away, then guard it, then warn and instruct.\n\nGuarding is fixed fences, doors with an interlock (here a safety switch that stops the dangerous motion when the door opens) and light curtains, rows of light beams that stop the machine when a hand breaks them.',
        ],
        why: [
          'Removing the hazard works for good, a guard works while it stays in place, and a warning depends on people. So the order of measures follows how much each one depends on behaviour.',
        ],
        simpler: [
          'Think of a laboratory. Switching to a harmless chemical removes the hazard, a fume cupboard guards against it, and a label saying take care only warns. The label relies on people reading it, the harmless chemical does not.',
        ],
        pictures: [
          {
            id: 'eng.lines.safety.order',
            alt: 'The order of measures: design the hazard away, guard it, warn and instruct.',
          },
        ],
        ask: ['r4', 'c0'],
      },
        {
        id: 'estop',
        title: 'The emergency stop',
        teach: [
          'The emergency stop is the red button on a yellow background. It stops the machine, by cutting power at once or by braking first and then cutting power (stop category 0 or 1 in EN 60204-1), it stays pressed in, and resetting it must not restart anything.\n\nIt is an extra measure for when something goes wrong. It never replaces guarding: a machine that is only safe if someone reaches the button in time is not safe.',
        ],
        why: [
          'An emergency stop is used when the normal protection has failed, so it must work at once and stay put until deliberately reset. A machine that depends on it as its main protection is already unsafe.',
        ],
        simpler: [
          'Think of an airbag in a car. It is there for the moment something goes wrong, not for driving safely. A car that is only safe because of its airbag has been badly designed; good brakes and steering come before it.',
        ],
        ask: ['r2'],
      },
        {
        id: 'pl',
        model: { id: 'eng.lines.safety.pl', after: 0 },
        title: 'Performance levels',
        teach: [
          'A safety function is what the safety system does, such as “door opens, robot stops”. ISO 13849-1 sets how reliable it must be, as a performance level from PL a (lowest) to PL e (highest).\n\nThe risk assessment sets the required level from three questions: how severe is the injury, how often is someone exposed, and can they get out of the way? To reach that level, the safety function runs on a safety relay or safety PLC, built and tested for it, not on the normal PLC.',
        ],
        why: [
          'The more severe, frequent and unavoidable the danger, the more reliable the safety function must be. A performance level turns those answers into a requirement for the hardware and the design.',
        ],
        simpler: [
          'Think of an earthquake building code. A hospital in a quake zone must withstand far more than a garden shed, because the harm is higher and people cannot easily leave. The required strength follows the risk.',
        ],
        example: {
          kind: 'worked',
          text: 'An operator opens the door of a robot cell about 10 times per hour to take out finished parts. The safety function: “door opens, robot stops”. Which performance level does it need?\n\nSeverity: a robot arm can cause serious, lasting injury, so severe. Exposure: we assume 10 times an hour counts as frequent; our reading, not a number from the standard. Avoiding: in this zone the robot moves slowly, so getting out of the way is possible.\n\nIn the risk graph of ISO 13849-1, severe, frequent and possible to avoid gives PL d. A fast robot, hard to avoid, would give PL e. The door switch, the safety relay and the robot’s stop must reach that level together.',
        },
        ask: ['r0', 'c1'],
      },
        {
        id: 'ce',
        title: 'CE marking and the rules',
        teach: [
          'In the EU a machine needs CE marking: the maker declares it meets the safety rules, backed by a risk assessment and a technical file. Today that is the Machinery Directive 2006/42/EC. From 20 January 2027 the Machinery Regulation (EU) 2023/1230 replaces it; machines placed on the market before then under the Directive may stay in use.\n\nWatch out: whoever links machines into a line, or substantially modifies one, can become the maker in law and then owes the CE marking.',
        ],
        why: [
          'CE marking is the maker’s own declaration that the machine meets the rules, so the maker needs the risk assessment and file to back it up. Linking machines or changing one a lot can make you that maker.',
        ],
        simpler: [
          'Think of the rating label on a household appliance. It says the maker takes responsibility for meeting the rules, and the maker must be able to show the tests behind it. Anyone who rebuilds the appliance takes over that responsibility.',
        ],
        ask: ['r1', 'r3'],
      },
      ],
      said: 'What safety engineers say: “Which PL did the risk assessment ask for, and what did you build?” Required and built must match.',
      recall: [
        {
          hint: 'PL stands for performance level. Which notation would carry that abbreviation, and is more reliability further along it or nearer the start?',
          lintOk: 'Machine safety standards come in types A, B and C, so a range of classes A to C is a real mix-up with performance levels.', q: 'A fence with a door switch stops a robot as soon as the door opens. The report says that this protection must reach “PL e”, under ISO 13849-1. The scale runs from a to e. What does that say?',
          options: ['It is the lowest demand: the switch may be simple', 'It is a kind of fence: type e is for robots', 'It is the fifth inspection the fence has to pass', 'It is the highest demand: the switch may hardly ever fail'],
          answer: 'It is the highest demand: the switch may hardly ever fail',
          why: 'PL stands for performance level: how surely a protection must work. If someone can be badly hurt and is often there, the demand is high. There are then often two switches, so the robot also stops if one is broken.',
        },
        {
          lintOk: '2006 is the year of the old Machinery Directive, so it is the date a learner may confuse with the new one.', q: 'A factory orders a new machine, which is placed on the market and delivered in March 2027. The contract says that it meets the old EU Machinery Directive. What is wrong with that?',
          options: ['From 20 January 2027 the new Machinery Regulation applies', 'The Machinery Directive is for machines from outside the EU', 'The Machinery Directive only starts to apply in 2030', 'The Machinery Directive is for robots, not for machines'],
          answer: 'From 20 January 2027 the new Machinery Regulation applies',
          why: 'What counts is the day the machine is placed on the market, not the day of ordering. The directive (2006/42/EC) applies until that date, and then regulation 2023/1230. So put the right rules in the contract, or you get a machine with the wrong papers.',
        },
        {
          q: 'At a press you can get your hand between the moving parts. The boss says: “It has an emergency stop, so it is safe.” Why is that wrong?',
          options: ['An emergency stop may be used once it has had a yearly inspection', 'By the time someone presses, the hand may already be crushed', 'An emergency stop belongs on a robot, on a press it is too slow', 'After an emergency stop the press can start again by itself'],
          answer: 'By the time someone presses, the hand may already be crushed',
          why: 'An emergency stop helps only when something is already going wrong and someone reaches the button in time. So relying on the button is dangerous. First you use a guard to make sure no hand can get in. The emergency stop comes on top, and resetting it must not start anything.',
        },
        {
          q: 'ISO 13849-1 uses a decision tree (the risk graph) to set how reliable a safety function must be. Which questions do you go through in that tree?',
          options: ['How expensive the machine is, how old and how large', 'How many operators there are, how often they train and how long the shift is', 'How severe the injury is, how often someone is exposed and if they can get away', 'Which PLC is fitted, which brand the relays are and what colour the cabinet is'],
          answer: 'How severe the injury is, how often someone is exposed and if they can get away',
          why: 'The worse someone can be hurt, the more often they are near it and the harder it is to get away, the more reliable the protection must be. The price, brand or age of the machine changes nothing about that danger.',
        },
        {
          q: 'A company wants to make a new press safe. What do you establish first?',
          options: ['Which brand of safety relay is cheapest', 'Which colour the guard gets', 'How many operators work on the press', 'Who can get hurt, and how badly'],
          answer: 'Who can get hurt, and how badly',
          why: 'Only when you know what can happen and how bad it is can you choose the right protection. If you start with a brand or a fence, you may protect the wrong spot. This first study is called the risk assessment.',
        },
      ],
      practice: [
        {
          q: 'A machine has a spot where your hand can get trapped. Put these three measures in order, from strong to weak.',
          kind: 'order',
          items: ['Designing the machine so that the spot is no longer there', 'Putting a fixed guard around that spot', 'Sticking on a warning and instructing people'],
          why: 'If the spot is gone, nobody can ever get trapped there. A guard works as long as it stays on. A warning works only when everyone reads it and thinks of it, also when tired and rushed.',
        },
        {
          q: 'The safety report of a machine contains four codes. The stop category says how it stops, the PL (performance level) how reliable the protection must be. What does each code mean?',
          kind: 'match',
          pairs: [
            ['Stop category 0', 'The power is cut at once'],
            ['Stop category 1', 'The machine brakes first, then the power is cut'],
            ['PL a', 'The protection has to meet the lowest demand'],
            ['PL e', 'The protection has to meet the highest demand'],
          ],
          why: 'A heavy arm that moves fast stands still sooner if it can brake first, and that takes power. A small motor can be switched off at once. The worse someone can be hurt, the further the PL moves towards e.',
        },
      ],
      situation: {
        scene: 'At a metal products company an experienced operator shows you, a bit proudly, how he taped down the door switch of a robot cell, “because it costs ten seconds every time I open it”.',
        ask: 'What do you do and ask?',
        model: 'First: this has to be undone now, and I will tell the team leader, because the robot can hit him. Then I want to understand why: how often do you open the door, and for what? A bypass tells us the design does not fit the work. Maybe the parts can come out through a light curtain or a hatch, so nobody needs to open the door.',
        rubric: [
          'Stops the bypass at once and involves the team leader',
          'Asks why and how often the door is opened',
          'Treats the bypass as a design problem to solve',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds what a performance level is and why the 2027 Machinery Regulation matters.',
      terms: [
        {
          term: 'Emergency stop',
          def: 'The red button on a yellow background that stops a machine and stays pressed in until it is deliberately reset.',
        },
        {
          term: 'Safety function',
          def: 'What the safety system does when a risk occurs, such as stopping the robot when the door opens.',
        },
        {
          term: 'Performance level',
          def: 'The reliability of a safety function under ISO 13849-1, from PL a (lowest) to PL e (highest).',
        },
        {
          term: 'CE marking',
          def: 'The maker’s declaration that a machine meets the EU safety rules.',
        },
        {
          term: 'Machinery Regulation',
          def: 'EU Regulation 2023/1230, which replaces the Machinery Directive from 20 January 2027.',
        },
      ],
    },
    {
      id: 'eng.lines.oee_auto',
      gist: 'On automated lines microstops are the hidden loss; only PLC data shows them, and it also shows where the hidden bottleneck is.',
      figure: 'eng.lines.auto',
      film: 'eng.lines.oee_auto',
      title: 'OEE on automated lines',
      pre: [
        {
          q: 'An automatic line makes less than planned. The crew writes down breakdowns from five minutes, maintenance and changeovers. Still, an hour per shift stays unexplained. Where is that hour, most likely?',
          options: ['In jams of half a minute, which are quickly cleared', 'In planned maintenance that took longer than expected', 'In a few long breakdowns that someone did not understand well', 'In changeovers, which take longer for one product than another'],
          answer: 'In jams of half a minute, which are quickly cleared',
          why: 'Maintenance, changeovers and long breakdowns are on the list, even when they overrun. A product that sticks for a moment, the operator taps loose and does not write down. If that costs half a minute and happens 120 times a shift, an hour is gone. Such short stops are called micro-stops.',
        },
      ],
      parts: [
        {
        id: 'oee',
        title: 'OEE and micro-stops',
        teach: [
          'OEE, overall equipment effectiveness, is the share of the ideal output a line really makes: availability (is it running?) × performance (at full speed?) × quality (good parts?).\n\nOn automated lines the big hidden loss is micro-stops: stops of a few seconds to a few minutes, such as a part stuck in a feeder (the device that supplies parts), a sensor misreading, an operator pressing reset. They are rarely written down, yet often cost, as a rough rule of thumb, 10 to 20% of output.',
        ],
        why: [
          'Short stops are reset quickly and rarely written down, so they hide from hand records but add up over a shift. OEE multiplies availability, performance and quality, so each loss lowers the whole.',
        ],
        simpler: [
          'Think of a dripping tap. Each drop is tiny and nobody keeps count, yet the bucket underneath fills up over a day. Micro-stops drain output in the same quiet way.',
        ],
        film: true,
        ask: ['r3'],
      },
        {
        id: 'states',
        title: 'Machine states',
        teach: [
          'Only machine data shows micro-stops: count stops per hour, not just hours of downtime.\n\nThe PLC, the machine’s control computer, can log machine states for each station at every moment: running, faulted (stopped by a fault), starved (waiting for a part from upstream, the stations before it) or blocked (it cannot pass its part downstream, to the stations after it). A station that is often starved waits on something upstream; often blocked, on something downstream.',
        ],
        why: [
          'Only a record of states per station shows where time goes, because it separates a station that is broken from one that is waiting. Starved points upstream and blocked points downstream.',
        ],
        simpler: [
          'Think of a ticket counter with a queue. The clerk sits idle when nobody comes, is stuck when the printer fails, and cannot hand over when the next window is full. Each state points to a different cause.',
        ],
        ask: ['r1', 'c0', 'c1'],
      },
        {
        id: 'bottleneck',
        title: 'The hidden bottleneck',
        teach: [
          'The hidden bottleneck is the station that is running the largest share of time and is rarely starved or blocked. It is not always the one with the slowest cycle on paper: a fast station with many micro-stops can hold up the line.\n\nFind it in the state data, then put the improvement effort and buffer protection there. And look again after each fix, because the bottleneck moves.',
        ],
        why: [
          'The station that is always busy and never waits is the one limiting the whole line. Improving others adds nothing, and after each fix another station may become the limit.',
        ],
        simpler: [
          'Think of a river with a narrow bridge. Traffic before the bridge queues, traffic after it flows freely, and widening roads elsewhere changes nothing. Only widening the bridge helps, and then the next narrow spot shows.',
        ],
        ask: ['r2'],
      },
        {
        id: 'linked',
        title: 'Hard-linked availability',
        teach: [
          'In a hard-linked line, without buffers, availabilities multiply: four machines at 90% give 0.9 to the power 4, about 66%, and five at 95% give about 77%. Buffers win part of that back.\n\nMeasure line OEE at the bottleneck or at the end of the line, against the ideal cycle of the bottleneck: the fastest cycle it is built to run.',
        ],
        why: [
          'Without buffers a stop anywhere stops everything, so availabilities multiply and the line falls well below any machine. Buffers let machines keep going and win part of that back.',
        ],
        simpler: [
          'Think of a chain where each link has a small chance of snapping. The chance that the whole chain survives is lower than that of any link, and longer chains are weaker. Buffers act like extra loops that spare the other links.',
        ],
        ask: ['r0'],
      },
        {
        id: 'robot',
        title: 'A robot is not automatically faster',
        teach: [
          'A robot is not automatically faster. A robot station with a 36-second cycle makes 100 an hour on paper. At 90% availability and 20 micro-stops an hour of 30 seconds each (10 of every 60 minutes lost, so it runs 50/60 = 0.83 of the time), it really makes 100 × 0.9 × 0.83 = 75 an hour, fewer than a person working steadily at 45 seconds per product, who makes 80.\n\nThe sharp question: “how many stops per hour, and how long is each?”',
        ],
        why: [
          'A cycle time on paper ignores stops, so a fast station with many short stops can make less than a steady, slower one. Stops per hour and their length turn the paper figure into the real one.',
        ],
        simpler: [
          'Think of the tortoise and the hare. The hare is far faster on paper, but the naps along the way decide the race. A robot with many short stops loses to a steady worker in the same way.',
        ],
        example: {
          kind: 'faded',
          text: 'A bottling line has six machines in a row. Each machine’s screen shows availability above 90%. Line OEE is 58%. The team plans to replace the filler, the machine that fills the bottles, which is the slowest on paper.\n\nThe order is filler, capper (puts the caps on), labeller. PLC data for a week show: filler running 71%, blocked 22%; capper running 68%, blocked 25%; labeller running 74%, faulted 23%, starved 2%, blocked 1%. The labeller logs about 40 stops an hour, most under a minute.',
          ask: 'What would you do next?',
          reveal: 'The labeller is the real bottleneck: it has the highest running share, almost never waits, and the capper and filler before it are blocked about a quarter of the time. A new filler would only be blocked more, so it adds nothing.\n\nThe labeller loses almost a quarter of its time to 40 micro-stops an hour, so focus there: log the stop reasons for a week, fix the top two, and check whether a bigger buffer before the labeller helps. Then look at the state data again, because the bottleneck may move.',
        },
        ask: ['r4'],
      },
      ],
      said: 'What engineers say: “Look at the states, not the speeds. The labeller never starves, that’s your constraint.” Never starves means it never waits for bottles; the constraint is the machine that limits the line.',
      recall: [
        {
          q: 'OEE says what share of the ideal output a line really achieves. For that, a team counts the parts coming out of the first machine of a long line. That machine often runs ahead of the rest. Can you trust the figure?',
          options: ['Yes, since the parts for the whole line have to pass through that one machine first', 'Yes, since the quickest machine shows what the line as a whole can turn out', 'No, since line OEE should be the average of the scores of the separate machines', 'No, since parts counted there can still queue up or be rejected further on'],
          answer: 'No, since parts counted there can still queue up or be rejected further on',
          why: 'The line has only delivered something when a product is approved at the end. What the first machine makes too many of waits further on or is rejected. So count at the end of the line, or at the slowest station.',
        },
        {
          q: 'On the screen of an automated line one station shows “blocked” almost all the time. What is going on with that station?',
          options: ['It is broken down and waits for the technician', 'It cannot pass its products on to the next station', 'It is waiting for products from the previous station', 'It is being changed over to another product'],
          answer: 'It cannot pass its products on to the next station',
          why: 'Blocked means the place after it is full, so the station holds its product and waits. There is nothing wrong with the station itself. So look for the cause further down the line. If a station waits for the previous one, that is called starved.',
        },
        {
          hint: 'Picture the stations just before and just after the real bottleneck. What are they often doing, and how does the bottleneck differ from them?',
          q: 'A line misses its output and nobody knows why. For each machine you see when it ran or waited. Which pattern points to the hidden bottleneck?',
          options: ['Runs the most and rarely waits for other machines', 'Often waits for parts from the machine before', 'The lowest speed on the datasheet of the supplier', 'The most planned maintenance'],
          answer: 'Runs the most and rarely waits for other machines',
          why: 'The bottleneck is always working; the others wait on it.',
        },
        {
          hint: 'Watch one such stop from start to end in your head. Who notices it, and what happens next?',
          lintOk: 'Assuming short stops are booked under another heading, such as changeovers, is a believable data explanation.', q: 'An automated line shows few stops, but its output stays low. Why are micro-stops often missed?',
          options: [
            'Operators log them as long breakdowns in the stop book',
            'They are counted as changeovers',
            'They are short, reset quickly and rarely logged',
            'They do not affect output',
          ],
          answer: 'They are short, reset quickly and rarely logged',
          why: 'Writing stops down by hand captures long breakdowns, not 30-second jams.',
        },
        {
          q: 'A robot station makes 100 an hour on paper. Which question shows what it really makes?',
          options: ['How many axes does the robot have on the station?', 'How many stops per hour are there, and how long is each stop?', 'What is the brand of the robot in the cell?', 'How fast is the cycle according to the datasheet of the supplier?'],
          answer: 'How many stops per hour are there, and how long is each stop?',
          why: 'The 100 an hour only holds while the station is running. If it stops ten times an hour for a minute, you lose a sixth of your time. The speed in the datasheet says nothing about that.',
        },
      ],
      practice: [
        {
          q: 'A system keeps track of what each station on a line is doing. Four words are on the screen. What does each mean?',
          kind: 'match',
          pairs: [
            ['Running', 'The station is making products'],
            ['Faulted', 'The station itself is broken or jammed'],
            ['Starved', 'The station works, but gets nothing from the previous one'],
            ['Blocked', 'The station works, but cannot pass its product on'],
          ],
          why: 'Only with faulted do you need to go to this station itself. With starved you look before it on the line, with blocked after it. If you send a mechanic to the station that stands still each time, he is often in the wrong place.',
        },
        {
          q: 'An automatic line very often stands still for a few seconds. The shift lead says that costs nothing. You want to show how big the loss is and where it arises. What do you do? Select all that apply.',
          kind: 'all',
          options: ['Estimate the loss as low, because the stops are short', 'Count how often the line stops per hour', 'Look at the data from the controller (PLC)', 'Have the operator write down a reason per stop', 'Check whether parts jam in the feeder'],
          answers: ['Count how often the line stops per hour', 'Look at the data from the controller (PLC)', 'Check whether parts jam in the feeder'],
          why: 'These are micro-stops. A hundred times ten seconds is more than a quarter of an hour. Writing down the reason takes longer than the stop itself, so soon nobody does it. The controller does keep track. So count how often the line stops, and then look where.',
        },
      ],
      situation: {
        scene: 'You’re at a food manufacturer. The engineering manager proposes €400,000 for a faster packaging machine, because line OEE is low. You have not seen any machine state data.',
        ask: 'What do you ask before the investment goes ahead?',
        model: 'Can we pull the PLC states for each machine for two weeks: running, starved, blocked and faulted, and the number of stops per hour? If the packaging machine is often starved or blocked, it is not the bottleneck, and a faster one adds nothing. Let’s first find the machine that is always running, and see whether its micro-stops are the real loss.',
        rubric: [
          'Asks for state data per machine before investing',
          'Uses starved and blocked to judge whether the machine is the bottleneck',
          'Mentions micro-stops as a likely hidden loss',
        ],
      },
      sayIt: 'Explain to a finance director in 60 seconds why the slowest machine on paper is not always what limits an automated line.',
      terms: [
        {
          term: 'OEE',
          def: 'Overall equipment effectiveness: availability × performance × quality, the share of the ideal output really made.',
        },
        {
          term: 'Micro-stop',
          def: 'A short stop of seconds to a few minutes, usually not written down.',
        },
        {
          term: 'Machine states',
          def: 'PLC data showing, over time, whether a station is running, faulted, starved or blocked.',
        },
        {
          term: 'Hidden bottleneck',
          def: 'The station that really limits the line: running most, rarely waiting, often not the slowest on paper.',
        },
      ],
    },
    {
      id: 'eng.lines.stoppages',
      gist: 'Record first-out alarms and put stops in a Pareto, by count and by minutes lost; give every top stop an owner.',
      figure: 'eng.lines.plc',
      title: 'Micro-stops and fault data: from alarm log to action',
      pre: [
        {
          q: 'In a week a machine reports 2,000 faults, from a few seconds to half an hour. You want to give it as much extra running time as possible. Which kind of fault do you tackle first?',
          options: ['The kind that was reported most often that week', 'The kind in which one single stop lasted longest', 'The kind that cost the most time added together', 'The kind that can be solved most quickly'],
          answer: 'The kind that cost the most time added together',
          why: 'A hundred stops of five seconds cost eight minutes; one stop of half an hour costs more. And a thousand short stops cost more again than that long one. So add up the lost time per kind. How often or how long alone says too little; quick to solve only counts when the gain is equal.',
        },
      ],
      parts: [
        {
        id: 'log',
        title: 'The alarm log',
        teach: [
          'Every stop leaves a trace in the PLC: the alarm log, a list with the time, an alarm code, a text and the duration. Raw logs mislead, because one jam can fire five alarms in a row.\n\nThe first-out alarm is the first alarm in such a chain, usually the cause; the rest follow from it. Ask whether the machine records first-out. If not, people chase symptoms, such as “door open”, when the real cause was a feeder jam.',
        ],
        why: [
          'One fault can set off a whole chain of alarms, so the log shows many entries for a single cause. The first alarm in the chain points at the cause; the rest are its echoes.',
        ],
        simpler: [
          'Think of a row of dominoes. When the opening tile falls, the rest follow within seconds, and a camera would show tile after tile clattering. Only that opening fall tells you what started it.',
        ],
        ask: ['r1', 'r4'],
      },
        {
        id: 'pareto',
        title: 'Pareto by count and minutes',
        teach: [
          'Sort the stops in a Pareto chart: bars from largest to smallest. Make it twice. By count, it shows micro-stops (stops of seconds to a few minutes): many, short and often ignored. By lost minutes, it shows the long breakdowns.\n\nA few causes usually take most of the loss. Use a short, fixed list of stop reasons per machine, not free text, or the chart fills up with “other”.',
        ],
        why: [
          'Sorting by count and by minutes answers two questions: what stops most often and what costs most time. A few causes usually dominate both, so the top of the chart is where effort pays.',
        ],
        simpler: [
          'Think of a household budget. Listing expenses from big to small shows quickly that rent and other big items eat most of the money, and the many small items hardly matter. Ordering stops the same way shows where to save.',
        ],
        pictures: [
          {
            id: 'eng.lines.stoppages.pareto',
            alt: 'The same Pareto chart twice: by count it shows micro-stops, by lost minutes the long breakdowns.',
          },
        ],
        ask: ['r2', 'r0'],
      },
        {
        id: 'mes',
        title: 'MES and reasons',
        teach: [
          'An MES, a manufacturing execution system (the software layer above the PLCs), collects states and alarms from every PLC and adds the order, the variant, the shift and the reason the operator gives. It shows line OEE live.\n\nA common trap: asking a reason for every 20-second stop. Operators then pick the first item in the list to get going, and the data is worthless. Common practice: classify short stops automatically from the alarm code, and ask people only about the long ones.',
        ],
        why: [
          'Linking states, alarms, orders and shifts in one place shows the whole line, not one machine. But forcing a reason for every short stop makes people click anything, so short stops should be classified by the alarm code.',
        ],
        simpler: [
          'Think of a departure board at a bus station. It combines every bus into a live overview, but nobody asks drivers to explain each small delay. Automatic data covers the small things, people explain the big ones.',
        ],
        ask: ['r3', 'c0'],
      },
        {
        id: 'routine',
        title: 'From data to action',
        teach: [
          'Data only helps when someone acts on it. A short daily meeting at the line looks at yesterday’s top stops, gives each one an owner, and checks the Pareto again after a fix.\n\nQuestions that sound credible: “Do you log first-out alarms? Where is the cut-off between a micro-stop and a breakdown? Who looks at the top three each morning, and what changed last month?”',
        ],
        why: [
          'A chart without an owner changes nothing, because nobody is asked to act. A daily look at the top stops, with a name per stop and a recheck after the fix, turns data into improvement.',
        ],
        simpler: [
          'Think of a short huddle before a game. The team looks at what went wrong yesterday, gives each problem to a player, and checks next time whether it got better.',
        ],
        pictures: [
          {
            id: 'eng.lines.stoppages.routine',
            alt: 'The daily meeting: yesterday’s top stops, an owner for each, check the Pareto again.',
          },
        ],
        example: {
          kind: 'faded',
          text: 'An assembly line’s alarm log for one week of 10 shifts shows three top alarms. “Part not present in nest”: 1,200 times, 20 seconds each. “Servo fault”: 6 times, 25 minutes each. “Door opened”: 300 times, 30 seconds each.\n\nStep 1, lost time: part not present costs about 400 minutes; servo fault about 150 minutes; door opened also about 150 minutes.',
          ask: 'Which do you attack first, and how?',
          reveal: '“Part not present” is the top by count and by minutes: 120 micro-stops per shift. It is probably a feeder problem, so first check the first-out data: is it the first alarm, or a result of a feeder jam? Then watch the feeder, for example with a slow-motion video.\n\nAsk why the door is opened 300 times: likely to clear those same parts, so it may disappear with the first fix. The servo fault is rare but long; it goes to maintenance as a separate case.',
        },
        ask: ['r5', 'c1'],
      },
      ],
      said: 'What engineers say: “Don’t trust the top alarm, trust the first-out.” The first alarm in a chain is usually the cause.',
      recall: [
        {
          q: 'An alarm fires many times in a week and each stop lasts only 15 seconds. Why can it still cost more than a rare 40-minute breakdown?',
          options: ['A short stop costs more time per occurrence than a long breakdown', 'A rare breakdown does not count in the lost time of the OEE', 'Alarms of short stops are usually first-out alarms', 'Short stops add up to more lost time than a rare breakdown'],
          answer: 'Short stops add up to more lost time than a rare breakdown',
          why: 'Micro-stops repeated often add up to more lost time than a rare, long breakdown.',
        },
        {
          hint: 'Picture a row of falling dominoes. If you want it not to happen again, which stone do you want to know more about?',
          q: 'After one fault the control reports dozens of alarms in a row. A good control system then saves the first-out alarm. Which alarm is that?',
          options: ['The alarm that came first, usually the cause', 'The alarm that stayed on longest, usually the cause', 'The alarm that the operator cleared first', 'The alarm that came last, just before the standstill'],
          answer: 'The alarm that came first, usually the cause',
          why: 'If one product gets stuck, the belt, the next machine and the robot also report that something is wrong. Those alarms follow from the first. The longest or the last alarm seems important but is often such a consequence: solve it and the fault comes back.',
        },
        {
          q: 'You put the stops of a line in a bar chart by lost minutes. At the top is a motor that failed once, for a long time. A colleague also wants one by number of stops. What does that add?',
          options: ['You check that the lost minutes were added up correctly', 'You see the sensor that keeps stopping briefly at the top too', 'You see what costs most production, because often is costly', 'You see which repairs take too long and could be shorter'],
          answer: 'You see the sensor that keeps stopping briefly at the top too',
          why: 'A ten-second hitch that comes a hundred times disappears by minutes, but ranks high by count. It also needs a different solution from the motor. What costs most production is exactly what minutes show. So look at both.',
        },
        {
          q: 'A line stops dozens of times per shift, for half a minute each. A manager wants the operators to tap a reason on the screen after every stop. What will probably come of it?',
          options: ['The OEE rises because stops are registered', 'You get a true picture of the causes of the stops', 'They pick any reason to get going, so the data is unreliable', 'After a few weeks the data gets better, because everyone knows the list'],
          answer: 'They pick any reason to get going, so the data is unreliable',
          why: 'Operators want to get going, so even someone who knows the list well taps the first item. Short stops are better classified automatically from the alarm code.',
        },
        {
          q: 'You are finding out why a line stops so often. The machine stored 300 alarms yesterday. Your colleague wants to write down the most frequent alarm as the cause. Why can that mislead?',
          options: ['The machine does not store big faults as an alarm', 'Alarms reach the list with a delay of a week', 'The list holds the operator’s alarms, not the machine’s', 'One fault can set off a whole row of alarms'],
          answer: 'One fault can set off a whole row of alarms',
          why: 'One jam can give five alarms in a row. The raw list, the alarm log, then shows many lines for a single cause. So check which alarm in such a row came first.',
        },
        {
          q: 'For months a line has recorded why it stops. The figures are right and everyone knows the three biggest stops. Still nothing changes. What helps most now?',
          options: ['An owner for each big stop, and a short daily talk', 'A screen with the biggest stops, updated live', 'A finer list of reasons, filled in every shift', 'A target for the stops, discussed once a month'],
          answer: 'An owner for each big stop, and a short daily talk',
          why: 'The stops are known; there is just nobody who solves them. With one name per stop something happens, and looking daily shows whether it works. A screen helps if people do not know the stops, finer reasons if the figures are too vague. A target does not yet put anyone in charge.',
        },
      ],
      practice: [
        {
          q: 'A team looks into why a line stops so often. What does each term mean?',
          kind: 'match',
          pairs: [
            ['First-out alarm', 'The first alarm in a chain, usually the cause'],
            ['Micro-stop', 'A stop of seconds to a few minutes'],
            ['Pareto chart', 'Bars from largest to smallest'],
            ['MES', 'Collects states and alarms from every PLC'],
          ],
          why: 'The first-out alarm is the cause, micro-stops are the short stops, the Pareto orders them and the MES collects the data.',
        },
        {
          q: 'At a line a team briefly discusses the stops every day. Put the steps in the right order.',
          kind: 'order',
          items: ['List yesterday’s biggest stops', 'Name someone to solve each of those stops', 'After the fix, check that the stop happens less'],
          why: 'You can only hand out work once you know which stops cost most. Without a name nobody does it. And only after the fix do the figures show whether the stop really comes less often, or whether you must try something else.',
        },
      ],
      situation: {
        scene: 'The plant manager of a packaging company proudly shows you the new MES dashboard. The biggest bar in the stop Pareto is “other”, and nobody has looked at the alarm logs since go-live.',
        ask: 'What do you ask?',
        model: 'Why is “other” the biggest reason: do operators have to enter a reason for every short stop? Could we classify the short stops automatically from the alarm codes, using the first-out alarm, and ask people only about the long ones? And who looks at the top three stops each morning, and what has been fixed since go-live?',
        rubric: [
          'Questions how stop reasons are entered',
          'Proposes automatic classification with first-out alarms for short stops',
          'Asks who acts on the data and what changed',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds how you turn alarm data into fewer micro-stops.',
      terms: [
        {
          term: 'Alarm log',
          def: 'The list of every alarm a machine raised, with time, code, text and duration.',
        },
        {
          term: 'First-out alarm',
          def: 'The first alarm in a chain of alarms, usually the real cause.',
        },
        {
          term: 'Pareto chart',
          def: 'A bar chart sorted from largest to smallest, to show which few causes take most of the loss.',
        },
        {
          term: 'MES',
          def: 'Manufacturing execution system: software that collects machine data and links it to orders, shifts and reasons.',
        },
      ],
    },
    {
      id: 'eng.lines.autobasics',
      gist: 'Whether to automate depends on labour, volume, variation and quality: high volume and little variation suit a machine.',
      figure: 'eng.lines.case',
      title: 'Automate or not: labour, volume, variation and quality',
      pre: [
        { q: 'Four departments ask for a robot, but there is money for one. It will be the plant’s first robot. Which job does it best choose?',
          options: ['Moving a heavy machine, once a week', 'Putting the same bottle into a box, all day long', 'Assembling small batches, with 40 variants', 'Judging scratches that operators often disagree about'],
          answer: 'Putting the same bottle into a box, all day long',
          why: 'A robot is good at the same movement, very often. A job of once a week does not pay it back. With 40 versions you keep needing another program. And where people do not agree, a robot does not know either.',
        },
      ],
      parts: [
        {
        id: 'four',
        title: 'Four questions',
        teach: [
          'Automation means a machine does work a person did, from a press with an automatic feed to a full robot cell. Whether it makes sense comes down to four questions: how much labour does it replace, how many products, how much variation, and what does it do for quality?\n\nAsk them in that order on any gemba walk where someone says “we should automate this”.',
        ],
        why: [
          'Four questions in a fixed order stop a talk about robots from jumping to a machine before the case is clear. Starting from labour keeps the talk on money and people, not on technology.',
        ],
        simpler: [
          'Think of an intake talk at the family doctor. Before any treatment is chosen, the doctor goes through the same questions in the same sequence, so nothing gets skipped just because a shiny device already sits in the room.',
        ],
        ask: ['r4', 'c0'],
      },
        {
        id: 'labour',
        title: 'Labour',
        teach: [
          'Labour first. Labour cost is the wage plus the employer’s costs; for an operator in the Netherlands that is roughly €50,000 to €60,000 a year, depending on the sector and the pay agreement. A cell that replaces one operator per shift saves one person on one shift, three people on three shifts.\n\nThere is more than money: heavy, hot or boring work that people do not want, and staff that are hard to find.',
        ],
        why: [
          'Labour saving is the main money in most cases, and it grows with the number of shifts replaced. Heavy, hot or boring work and scarce staff add reasons that are not in the wage.',
        ],
        simpler: [
          'Think of a food truck. The truck costs the same whether it serves lunch only or lunch and dinner, but it earns more the longer its hatch stays open.',
        ],
        ask: ['r0'],
      },
        {
        id: 'volvar',
        title: 'Volume and variation',
        teach: [
          'Then volume and variation. Annual volume is the number of products per year: automation likes many identical products. Variation makes it hard: many variants, parts that arrive in different positions, and soft parts such as cables, foam or fabric.\n\nThe rule of thumb: high volume and little variation, automate; low volume and a lot of variation, leave it to people and help them with good fixtures and instructions.',
        ],
        why: [
          'Many identical products spread the cost of a machine over lots of output, while variation asks a machine to cope with differences it cannot notice. High volume with little variation is where machines win.',
        ],
        simpler: [
          'Think of a printing press. Running off identical posters by the pile is cheap per poster, but a press that must change paper, ink and format for every order loses its advantage.',
        ],
        ask: ['r1', 'r2'],
      },
        {
        id: 'quality',
        model: { id: 'eng.lines.autobasics.quality', after: 0 },
        title: 'Quality and the integrator',
        teach: [
          'Quality: a machine repeats the same motion every time, so quality gets steadier, but only if the incoming parts are steady too.\n\nThe cell itself is usually built by an integrator: the company that designs, builds and programs the complete cell, with a robot from a robot maker plus grippers, guarding, conveyors and software. Ask early who that will be, and who maintains the cell afterwards.',
        ],
        why: [
          'A machine repeats the motion exactly, which steadies quality only when the incoming parts stay steady as well. The integrator turns loose hardware into a working cell, so ask early who builds and maintains it.',
        ],
        simpler: [
          'Think of a rubber stamp. It marks every letter in the same way, yet crooked envelopes still get crooked marks. Steady input matters as much as the stamp.',
        ],
        example: {
          kind: 'worked',
          text: 'At the end of a line, an operator stacks boxes of 12 kg on pallets. Assume 2 shifts, one operator per shift at €55,000 a year, 400 boxes per shift, 220 working days a year and one box size.\n\nLabour: 2 × €55,000 = €110,000 a year. Volume: 400 × 2 × 220 = 176,000 boxes a year, all the same. Variation: none. Ergonomics: 400 × 12 = 4,800 kg lifted per operator per shift.\n\nAll four questions point the same way: a classic job for a palletising robot. Compare a station that builds 30 cable harnesses a day in 40 variants: low volume, high variation and soft parts. Leave that to people.',
        },
        ask: ['r3', 'c1'],
      },
      ],
      said: 'What engineers say: “That stacking job is a textbook palletiser.” Palletising, stacking boxes on pallets, is one of the most common first robot jobs.',
      recall: [
        {
          q: 'A cell replaces one operator per shift. Why does the same cell save three times as much labour cost on three shifts as on one?',
          options: ['The robot works faster in later shifts than in the first shift', 'The operator’s wage rises as shifts are added to the cell', 'Each shift would otherwise need its own operator', 'The integrator charges less per shift when the cell runs longer'],
          answer: 'Each shift would otherwise need its own operator',
          why: 'Each shift would otherwise need its own operator, so the labour saving of the cell grows with the number of shifts.',
        },
        {
          q: 'You want to know how many products a line makes in a year. Which figures do you need for that?',
          options: ['The operator’s wage, the purchase price and the power use', 'The cycle time, the number of variants and the reject rate', 'The weight of the products and the size of the pallet', 'Products per shift, shifts per day and working days per year'],
          answer: 'Products per shift, shifts per day and working days per year',
          why: 'Multiply those three and you have the number per year. That number tells you whether there is enough work for a machine. The cycle time alone is not enough: you do not know yet how many hours the line runs.',
        },
        {
          q: 'A supplier looks at four jobs a robot could do. Which job will be the hardest?',
          options: ['Pushing rubber hoses in 30 sizes onto a pump', 'Screwing two million identical caps a year onto bottles', 'Picking up heavy parts that lie in a fixed place', 'Putting identical crates on a belt, also in the evening and at night'],
          answer: 'Pushing rubber hoses in 30 sizes onto a pump',
          why: 'A robot repeats a fixed movement. A floppy hose lies slightly differently each time, so it misses. And 30 sizes keep asking for another program or another gripper. Heavy, very often or at night is no problem for a robot.',
        },
        {
          hint: 'A robot maker only delivers the arm. What still has to happen before a working cell stands there, and who does it?',
          lintOk: 'Finance is the one easy option beside two real mix-ups, the robot maker and the customer.', q: 'A factory buys a robot arm, but that is not yet a working cell. It hires an integrator. What does that company do?',
          options: ['It makes the robot arm and sells it to the factory', 'It designs, builds and programs the whole cell', 'It writes down which requirements the cell must meet', 'It lends the factory the money for the cell'],
          answer: 'It designs, builds and programs the whole cell',
          why: 'An arm on its own cannot do anything yet: it needs a gripper, a fence, sensors and a program. The integrator makes it all work together. You write down yourself what the cell has to do, or he builds something you do not need.',
        },
        {
          hint: 'Think of home: which chore have you handed over, and to what? Then look at the feed of the press.',
          q: 'A plant replaces the hand loading of a press with an automatic feed. Is that automation?',
          options: ['No, automation needs a robot arm in the cell', 'No, a press is a machine already', 'Yes, a machine now does work a person did', 'It depends on the brand of the press'],
          answer: 'Yes, a machine now does work a person did',
          why: 'It is about who does the work: first a person put the parts in the press, now a machine does. That takes no robot arm. A simple feed is often cheaper and breaks down less.',
        },
      ],
      practice: [
        {
          q: 'You look into whether a machine can take over work from people. You ask four questions, and each builds on the previous one. Put them in the right order.',
          kind: 'order',
          items: [
            'Which work would a machine take over, and from how many people?',
            'How many products a year pass through that work?',
            'How different are those products from each other?',
            'Does a machine also make all those kinds more consistently than a person?',
          ],
          why: 'Without knowing which work the machine takes over, a number of products means nothing. The number decides whether it pays. Then you check whether those products are alike enough, because with many kinds a machine struggles to work consistently.',
        },
        {
          q: 'A plant considers automating a task. What do the words in that talk mean?',
          kind: 'match',
          pairs: [
            ['Automation', 'A machine does work that a person did'],
            ['Labour cost', 'The wage plus the employer’s costs'],
            ['Annual volume', 'The number of products per year'],
            ['Integrator', 'The company that designs, builds and programs the complete cell'],
          ],
          why: 'Labour cost and annual volume together decide whether it pays: a machine must replace enough expensive hours, over enough products. The integrator builds the cell. The robot maker usually supplies only the arm.',
        },
      ],
      situation: {
        scene: 'The owner of a furniture maker has just been to a trade fair. “I saw a robot sanding table tops. We need one of those,” he tells you on the shop floor.',
        ask: 'What do you ask him?',
        model: 'Which task would it take over, and how many people does that task need per shift today? How many table tops a year, and how different are they in size, wood and finish? If the volume is high and the tops are similar, it is worth a closer look; if every order is different, a better fixture may help more. Who would build and maintain it?',
        rubric: ['Asks about the labour the robot would replace', 'Asks about annual volume and variation', 'Asks who would build and maintain the cell'],
      },
      sayIt: 'Explain to a business owner in 60 seconds which four questions decide whether a task is worth automating.',
      terms: [
        {
          term: 'Automation',
          def: 'A machine doing work that a person did before.',
        },
        {
          term: 'Labour cost',
          def: 'What a worker costs the company: wage plus the employer’s costs.',
        },
        {
          term: 'Annual volume',
          def: 'The number of products made per year.',
        },
        {
          term: 'Integrator',
          def: 'The company that designs, builds and programs the complete automated cell.',
        },
      ],
    },
    {
      id: 'eng.lines.payback',
      gist: 'Payback time is investment divided by annual net saving, and the number of shifts weighs most.',
      figure: 'eng.lines.case',
      title: 'Payback time: investment, yearly saving and shifts',
      pre: [
        {
          hint: 'Picture the day the cell is bought: the bank balance drops at once. What does the signer want to know from then on?',
          q: 'A robot cell costs €200,000 and brings in €100,000 every year. The director asks about the payback time. What does he want to know?',
          options: ['How many years the cell lasts', 'What the cell costs per year to run', 'How many operators the cell replaces', 'After how many years the money is back'],
          answer: 'After how many years the money is back',
          why: 'Here that is after two years. The number says nothing about what happens after that. So also ask how long the product will still be made: if that stops after a year and a half, you never get the money back.',
        },
      ],
      parts: [
        {
        id: 'formula',
        title: 'The payback formula',
        teach: [
          'Payback time = investment / yearly net saving. It answers one question: after how many years has the cell earned its cost back? Plants often set a hurdle of a few years; 2 to 3 is a common figure.\n\nThe investment is called capex, capital expenditure: money spent once on equipment. Count all of it: robot, grippers, guarding, conveyors, integration, training and spare parts. The robot itself is often a minority of it.',
        ],
        why: [
          'Payback turns an investment into the question a manager asks: how long until the money is back. Counting every part of the cost keeps the answer honest.',
        ],
        simpler: [
          'Think of buying sewing machines to make curtains for sale. The question is how many months of sales it takes before the purchase price is earned back, counting thread and repairs too.',
        ],
        ask: ['r2'],
      },
        {
        id: 'net',
        title: 'Net saving and running costs',
        teach: [
          'The net saving is what stops going out each year, minus the new running costs. Labour saving = operators per shift × shifts × cost per operator. Running costs are what the cell itself costs each year: maintenance, energy, spare parts and a technician’s time.\n\nForget the running costs and the payback looks better than it is.',
        ],
        why: [
          'Savings only count after the new running costs are taken off, because the cell itself costs money every year. Forgetting them makes the payback look better than it is.',
        ],
        simpler: [
          'Think of solar panels on a roof. The electricity bill drops, but the panels need cleaning and the inverter gets replaced now and then, so the real yearly gain is smaller than the bill suggests.',
        ],
        ask: ['r0', 'c0', 'c1'],
      },
        {
        id: 'shifts',
        title: 'Shifts matter most',
        teach: [
          'Shifts matter most. The same cell on one shift saves one operator, on three shifts three, for almost the same capex. That is why automation pays back much faster in plants that run two or three shifts.\n\nA saving only counts if money really stops going out: someone leaves, a vacancy stays unfilled, or temporary staff or overtime stop. “It frees half an operator” saves nothing until one of those happens.',
        ],
        why: [
          'The same machine is a good or a poor investment depending on the shifts it runs: capex barely changes while the saving grows with each shift. A saving also counts only when money really stops going out.',
        ],
        simpler: [
          'Think of a rental bike. Rented out only in the mornings it hardly repays its price, but rented from dawn to midnight it pays for itself quickly.',
        ],
        example: {
          kind: 'worked',
          text: 'A cell that loads a press costs €280,000 all-in. It replaces one operator per shift at €55,000 a year. Its running costs are €12,000 a year.\n\nOn 2 shifts: 2 × €55,000 − €12,000 = €98,000 a year; €280,000 / €98,000 = 2.9 years. Inside a typical hurdle of 2 to 3 years, just.\n\nOn 3 shifts: 3 × €55,000 − €12,000 = €153,000; payback 1.8 years.\n\nOn 1 shift: €55,000 − €12,000 = €43,000; payback 6.5 years. The same machine is a good or a bad investment depending on the shifts it runs.',
        },
        ask: ['r1', 'r3'],
      },
      ],
      said: 'What controllers say: “Show me the payback on the shifts we actually run.” Controllers are the finance people who check investment cases.',
      recall: [
        {
          q: 'A cell replaces one operator per shift on two shifts, and has running costs. Which calculation gives the net saving per year?',
          options: ['Operator cost times two shifts, minus the running costs', 'Operator cost minus two times the running costs of the cell', 'The investment divided by the operator cost', 'Operator cost plus the running costs'],
          answer: 'Operator cost times two shifts, minus the running costs',
          why: 'The gross labour saving is operators per shift times shifts times cost per operator; the running costs come off it.',
        },
        {
          q: 'The same cell runs on three shifts instead of two, with the same running costs. Why does its payback time get shorter?',
          options: ['The robot works faster in the later shifts', 'The saving grows with the shifts, the investment stays about the same', 'The running costs fall as shifts are added', 'The integrator refunds a part of the investment once the cell has run a year'],
          answer: 'The saving grows with the shifts, the investment stays about the same',
          why: 'In the third shift the cell also does work an operator would otherwise do, so it saves more per year. The cell itself costs the same to buy. So the same amount is earned back sooner. That is why a cell that runs only one shift is often hard to justify.',
        },
        {
          q: 'The plan for a robot cell has two kinds of cost: what you pay once to buy it (capex) and what it costs each year. What belongs to the first kind?',
          options: ['The maintenance by a mechanic', 'The power that the robot uses', 'The gripper and the safety fence', 'The wage of the operator who loads'],
          answer: 'The gripper and the safety fence',
          why: 'You buy the gripper and the fence together with the robot, and they last for years. Together those extras often cost more than the robot itself. Maintenance, power and wages come back each year and are taken off the saving.',
        },
        {
          q: 'Someone says about a new robot cell: “It frees half an operator.” When is that a real saving?',
          options: ['As soon as the investment is made', 'When the robot is brand new', 'When the payback is under 2 years for the cell', 'When a vacancy stays open or overtime stops'],
          answer: 'When a vacancy stays open or overtime stops',
          why: 'You cannot send half an operator home: he simply gets his wage. Less money goes out only when you need not hire someone or overtime stops. Until then you have gained time, which is useful too, but it is not money.',
        },
      ],
      practice: [
        {
          q: 'You help work out whether a robot cell pays for itself. What does each term mean?',
          kind: 'match',
          pairs: [
            ['Payback time', 'The investment divided by the yearly net saving'],
            ['Capex', 'Money spent once on equipment'],
            ['Net saving', 'What stops going out each year, minus new running costs'],
            ['Running costs', 'What the cell itself costs each year in maintenance and energy'],
          ],
          why: 'Payback uses the investment and the net saving; running costs come off the saving.',
        },
        {
          q: 'You want to know after how many years a robot cell has earned its money back. Put the steps in the right order.',
          kind: 'order',
          items: ['Determine what the whole cell costs to buy', 'Work out how much labour cost that purchase saves a year', 'Take the yearly costs of the cell off that saving', 'Divide the purchase by what is left each year'],
          why: 'You can only say what a cell saves once it is clear which cell you are buying. The cell itself costs power and maintenance too, so that comes off first. If you forget it, the cell seems to pay back faster than it really does.',
        },
      ],
      situation: {
        scene: 'The engineering manager of a plastics company shows you a slide: a new cell with a payback of 1.5 years. You know the plant runs mostly on day shift.',
        ask: 'What do you ask?',
        model: 'On how many shifts is the 1.5 years based? If it assumes three shifts and we run one, the labour saving drops to a third, and with the running costs unchanged the payback more than triples. Are the running costs in it, and does the capex include grippers, guarding and integration? And which operators actually leave or stop working overtime?',
        rubric: [
          'Checks the number of shifts behind the saving',
          'Asks for running costs and the full capex',
          'Asks whether the labour saving becomes real money',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds why the same robot cell can pay back in 2 years or in 6.',
      terms: [
        {
          term: 'Payback time',
          def: 'Investment divided by the yearly net saving, in years.',
        },
        {
          term: 'Capex',
          def: 'Capital expenditure: money spent once on equipment, such as a robot cell.',
        },
        {
          term: 'Net saving',
          def: 'What stops going out each year, minus the new running costs.',
        },
        {
          term: 'Running costs',
          def: 'What the equipment itself costs each year: maintenance, energy, spare parts, support.',
        },
      ],
    },
    {
      id: 'eng.lines.business',
      gist: 'A business case counts all costs of the whole cell; do not automate an unstable process, or you automate the problems.',
      figure: 'eng.lines.case',
      title: 'The business case for automation',
      pre: [
        {
          q: 'A director wants a robot cell. The robot itself costs 60,000 euros. A gripper, a fence, conveyors, design and programming come on top. How much does all that usually cost together?',
          options: ['More than the robot, sometimes triple the price', 'Roughly a tenth of the price of the robot', 'Roughly a quarter of the price of the robot', 'Roughly half of the price of the robot'],
          answer: 'More than the robot, sometimes triple the price',
          why: 'The robot is often well under half of the whole cell, sometimes just a quarter. You buy a robot ready-made, but the rest is designed, built and tested for your product. So ask for a price for the whole cell, not for the arm.',
        },
      ],
      parts: [
        {
        id: 'case',
        title: 'The savings in the case',
        teach: [
          'A business case answers one question for the people who sign: does this cell earn its cost back before the product ends? The first test is payback time = investment / yearly net savings; plants often want a few years, commonly 2 to 3.\n\nThe savings are mostly labour: an operator in the Netherlands costs roughly €50,000 to €60,000 a year, depending on sector and pay agreement. Subtract maintenance, energy and support, and compare with the years the product still runs.',
        ],
        why: [
          'A business case sets the yearly saving against the total cost of the cell, so the first step is finding which labour it really replaces. Without that link the payback is only a guess.',
        ],
        simpler: ['Think of buying a flat to rent out. The rent only tells you something when you set it against the full price, the repairs and the empty months.'],
        ask: ['r0'],
      },
        {
        id: 'cost',
        title: 'The whole cost and the ramp-up',
        teach: [
          'The robot is often well under half of the cell cost, sometimes only a quarter. Add grippers, guarding, conveyors, sensors, programming, project management and the integrator: the company that designs, builds and programs the whole cell.\n\nThen ramp-up: a new cell often needs a few months, sometimes half a year or more, to reach its target output, and during that time the people it replaces are still needed.',
        ],
        why: [
          'The robot arm is a small part of the bill: grippers, guarding, integration and programming add the most. Then the start-up months, when the replaced people are still needed, delay the savings.',
        ],
        simpler: [
          'Think of a new greenhouse. The glass and frame are a limited share of the bill; the heating, watering system, wiring and permits add up to far more, and the opening weeks give hardly any harvest.',
        ],
        ask: ['r2'],
      },
        {
        id: 'flex',
        title: 'Flexibility',
        teach: [
          'Flexibility is the hidden risk. If the product has 2 years of life left and payback is 3 years, the cell must be reusable or the case fails.\n\nMany variants, uncertain volumes or frequent design changes make automation harder. Ask what happens to the cell when the product ends, and what it costs to adapt it to the next one.',
        ],
        why: [
          'A cell that cannot move to the next product has only the years left on the current product to pay itself back. Reuse extends those years, which is why it can decide a case.',
        ],
        simpler: [
          'Think of a pop-up shop in a rented unit. When the lease ends soon, the shop must move on to another spot, or the money spent on its fit-out is lost.',
        ],
        ask: ['r3', 'c1'],
      },
        {
        id: 'notauto',
        title: 'When not to automate',
        teach: [
          'When not to automate: when the process is unstable, with lots of scrap (parts that must be thrown away), because you automate the problems; when volume is low and there are many variants; when the task needs judgement or delicate handling; or when a simpler fix, such as a fixture or a better layout, solves most of it.\n\nAn unattended robot cannot react to a problem the way an operator does.',
        ],
        why: [
          'Automating an unstable process multiplies its problems, because a machine cannot judge a bad part the way an operator does. A simpler fix such as a fixture often gives most of the gain for far less money.',
        ],
        simpler: ['Think of speeding up a copier that keeps jamming. The jams only arrive sooner, and nobody stands next to it to clear them.'],
        ask: ['r1'],
      },
        {
        id: 'benefits',
        title: 'Benefits and sharp questions',
        teach: [
          'Automation also brings benefits beyond cost: better ergonomics (no heavy lifting), steadier quality and less dependence on scarce staff. Put them in the case, but say which are hard money, savings that show up in the accounts, and which are not.\n\nEngineers and finance argue about the assumptions. Sharp questions: “what does the quote include?”, “what output per hour did you assume, and is that after micro-stops?” and “who fixes it on the night shift?”',
        ],
        why: [
          'Benefits such as ergonomics, steadier quality and less dependence on scarce staff belong in the case, but only those that show in the accounts are hard money. Say clearly which is which.',
        ],
        simpler: [
          'Think of wall insulation. Lower heating bills show in the accounts, while a more comfortable living room is real but never appears as a saving.',
        ],
        example: {
          kind: 'faded',
          text: 'A cell for loading a CNC machine (a computer-controlled machine that cuts metal) costs €300,000 all-in. It replaces one operator per shift on two shifts, at €55,000 per operator per year. Maintenance and support cost €10,000 a year.\n\nThe part it loads is for a customer programme (the customer’s contract for this part) that ends in 2 years. The machine is unstable today: 6% scrap and frequent tool breakage, meaning the cutting tool snaps.',
          ask: 'What would you do next?',
          reveal: 'Savings: 2 × €55,000 − €10,000 = €100,000 a year, so payback is 3 years, longer than the programme’s remaining 2 years. Ask whether the cell can be reused for the next part, which changes the case.\n\nThen stabilise the process first: a robot loading a machine with 6% scrap and tool breakage will stop all the time, with nobody there to react. Bring scrap and breakage down, then revisit the case with a realistic ramp-up, often 3 to 6 months.',
        },
        ask: ['r4', 'c0'],
      },
      ],
      said: 'What engineers say: “Don’t automate a mess. Get the process stable first, then we talk robots.” Stable means it makes good parts in a predictable way, without frequent scrap or breakdowns.',
      recall: [
        {
          q: 'A new machine earns back its cost in eight years. The product will be made for a very long time yet. So the engineer expects an easy yes from the company. What do you tell her?',
          options: ['Expect pushback: companies want their money back sooner', 'Expect a yes: the money is back before the product ends', 'Expect a yes: the saving runs on for years after that', 'Expect pushback: you know too little about such a long product'],
          answer: 'Expect pushback: companies want their money back sooner',
          why: 'Earning the cost back before the product ends is not enough. Plants often want their money back within a few years: a lot can change in eight, and the same money could go to something that pays off sooner. The long product life does help, but does not take that objection away.',
        },
        {
          q: 'A factory considers a new robot cell. Which situation argues most against automating now?',
          options: ['Operators who fear that the robot will take over their work', 'A tight labour market', 'A cell that costs three times as much as the robot itself', 'An unstable process with high scrap'],
          answer: 'An unstable process with high scrap',
          why: 'Automation multiplies the problems of an unstable process, and no one is there to react. A cell that costs a few times as much as the robot is normal, and you discuss operators’ worries beforehand.',
        },
        {
          q: 'A factory installs a new robot cell. The plan shows the full saving from the first week. Why does that usually disappoint in practice?',
          options: ['The saving starts to count once the cell is paid off', 'Ramp-up takes months and operators are still needed', 'The cell uses a lot of extra power at first', 'The payback is calculated with the wrong formula'],
          answer: 'Ramp-up takes months and operators are still needed',
          why: 'At first a cell often jams and does not reach its target output yet. Operators then step in, so their wages keep running. Count those months in, or you promise a saving that comes later.',
        },
        {
          q: 'The product a robot cell is going to make will be gone before the cell has paid for itself. Which question matters most then?',
          options: ['Can the cell be put to work on something else later?', 'Is the robot the newest model that is on the market?', 'Can the line run at a faster pace?', 'Can we lease the robot instead of buying it?'],
          answer: 'Can the cell be put to work on something else later?',
          why: 'If the product stops earlier, the saving stops too. If the cell can then do other work, it simply keeps earning its money back. Leasing or running faster does not change the fact that the work ends.',
        },
        {
          q: 'A supplier promises that his new robot cell makes 120 parts an hour. In practice a cell like that often stops for a moment. Which question tests his promise best?',
          options: ['How many grippers are there in the cell in this quote?', 'Was that measured in a test, with the short stops included?', 'How many people have worked on preparing this quote?', 'How fast can the robot arm move according to the datasheet?'],
          answer: 'Was that measured in a test, with the short stops included?',
          why: 'A cell that reaches 120 as long as all goes well makes fewer when something jams a few times an hour. Only a test that counts those stops shows what you are buying. The speed of the arm is just part of the story.',
        },
      ],
      practice: [
        {
          q: 'A business case for a robot cell contains these words. What does each mean?',
          kind: 'match',
          pairs: [
            ['Ramp-up', 'The months a new cell needs to reach its target output'],
            ['Scrap', 'Parts that are made wrong and must be thrown away'],
            ['Integrator', 'The company that designs, builds and programs the whole cell'],
            ['Hard money', 'A saving that shows up in the accounts'],
          ],
          why: 'During ramp-up the cell still makes too little and scrap is often high, so the saving comes later than planned. Hard money shows up in the books. Freed-up time that nobody uses does not.',
        },
        {
          q: 'What belongs in an honest business case for a robot cell? Select all that apply.',
          kind: 'all',
          options: ['What happens to the cell when the product ends', 'Full output from the first day without ramp-up', 'The price of the robot, without grippers and guarding', 'Grippers, guarding and integration in the cost', 'The months of ramp-up in which the replaced people are still needed'],
          answers: ['Grippers, guarding and integration in the cost', 'The months of ramp-up in which the replaced people are still needed', 'What happens to the cell when the product ends'],
          why: 'The robot itself is often only a small part of the price, so grippers and guarding belong in it. In the first months a cell does not reach full output yet. And if the product stops, you want to know whether the cell can make something else.',
        },
      ],
      situation: {
        scene: 'You’re at a metalworking supplier. The managing director wants to automate the welding station “because we can’t find welders”. The engineering team has a quote for €450,000 from an integrator and no business case.',
        ask: 'How do you help them decide?',
        model: 'The staff shortage is a real reason, so let’s make it part of the case, next to labour savings, quality and ergonomics. What does the €450,000 include, and what is the ramp-up plan? And how stable are the welding process and the fit-up (how well the parts fit together before welding) today? A robot needs consistent parts. If the parts vary, the first project may be the fixtures and parts, not the robot.',
        rubric: [
          'Takes the staff shortage seriously as part of the case',
          'Asks for the full cost and ramp-up, not just the quote',
          'Checks process and part stability before automating',
        ],
      },
      sayIt: 'Explain to a managing director in 60 seconds what a sound automation business case contains.',
      terms: [
        {
          term: 'Ramp-up',
          def: 'The months a new line or cell needs to reach its target output.',
        },
        {
          term: 'Scrap',
          def: 'Parts that are made wrong and must be thrown away or melted down.',
        },
      ],
    },
    {
      id: 'eng.lines.risk',
      gist: 'NPV discounts each year\'s saving to today; start-up loss, residual value and a sensitivity analysis show what an automation case really rests on.',
      figure: 'eng.lines.case',
      title: 'Risk and value: NPV, ramp-up loss and why automation projects fail',
      pre: [
        {
          q: 'A robot cell is built for one product. According to the plan it pays back in three years. The director calls that safe. Which question touches the weakest point of the plan?',
          options: ['“How many products does the cell make if it also runs at night?”', '“Can we pay the investment in the cell in parts?”', '“How long does the client still want this product?”', '“Is there a robot that makes the product even faster?”'],
          answer: '“How long does the client still want this product?”',
          why: 'Paying back in three years works only if the product also keeps running for three years. If the client stops after two, the saving stops and part of the cell is never paid back. The other questions can improve the result, but do not take away that danger.',
        },
      ],
      parts: [
        {
        id: 'npv',
        title: 'NPV instead of payback',
        teach: [
          'Payback ignores what happens after payback and when the money comes. NPV, net present value, does not. It discounts each year’s cash to today at the discount rate, the return the company requires (often somewhere around 6 to 12%, set by finance), and subtracts the investment. A euro in a later year is worth less today, and the later, the less.\n\nNPV above zero: the project earns more than required. Here we apply that to automation.',
        ],
        why: [
          'Payback ignores when money comes and what happens after payback, while NPV weighs both. A positive NPV means the project earns more than the return the company requires.',
        ],
        simpler: [
          'Think of a lottery prize paid out later. The amount that arrives next month beats the same amount after a long wait, because money in hand can be put to work.',
        ],
        ask: ['r0', 'r1'],
      },
        {
        id: 'numbers',
        title: 'Ramp-up loss and residual value',
        teach: [
          'Two numbers make or break an automation case. The ramp-up loss: in the first months the cell makes less than planned while the people it replaces are still needed, so year 1 often saves far less. Put it in, for example at half the saving.\n\nThe residual value: what the cell is worth at the end. A standard robot can be reused or sold; product-specific grippers and fixtures are often worth nothing.',
        ],
        why: [
          'A new cell makes less than planned at the start while the replaced people are still needed, and product-specific tooling is often worth nothing at the end. Both move the case a lot.',
        ],
        simpler: [
          'Think of a new tram line. At the opening the carriages run nearly empty while the full crew is paid, and when the line closes the special rails find no buyer.',
        ],
        ask: ['r2', 'r4'],
      },
        {
        id: 'fail',
        title: 'Why projects fail',
        teach: [
          'Why automation projects fail, in practice: the process was not stable; the parts varied more than assumed; the cycle time came from a datasheet instead of a test; nobody in-house can maintain or change the programs; or the scope kept growing.\n\nFlexibility has value: a cell that can take the next product extends the years of saving, often more than any other assumption.',
        ],
        why: [
          'Most failures trace back to assumptions nobody tested: a stable process, steady parts, a real cycle time, someone to maintain the cell. Flexibility adds years of saving, often more than any other assumption.',
        ],
        simpler: [
          'Think of a garden shed built from a drawing. If the ground is softer than assumed or nobody brought the right tools, the plan fails long before the shed is finished.',
        ],
        ask: ['r5', 'c1'],
      },
        {
        id: 'sens',
        title: 'Sensitivity analysis',
        teach: [
          'A sensitivity analysis changes one assumption at a time and shows what happens to the NPV: saving 30% lower, ramp-up 6 months longer, product life 2 years shorter. It shows which assumption the case really rests on.\n\nQuestions a director respects: “What is the NPV if the product stops 2 years early? What ramp-up did you assume? What can we reuse, and who maintains it at night?”',
        ],
        why: [
          'Changing one assumption at a time shows which one the case really rests on, so the discussion goes to the number that matters. A director then sees how fragile or robust the plan is.',
        ],
        simpler: [
          'Think of packing a rucksack for a trek. Trying lighter food, less water or less clothing separately shows which choice the weight really depends on.',
        ],
        example: {
          kind: 'faded',
          text: 'A cell costs €300,000. The plan saves €100,000 net a year, but in year 1 ramp-up halves that to €50,000. The product runs 4 years; the grippers and fixture have no residual value. The discount rate is 8%.\n\nStep 1: simple payback is 3.5 years: €250,000 back after 3 years, the last €50,000 in the first half of year 4.',
          ask: 'What is the NPV, and what would change the decision?',
          reveal: 'Discounted to today at 8%, the four years together are worth about €285,000, less than the €300,000 that goes in: an NPV of about −€15,000. The case fails, although a 3.5-year payback sounded acceptable.\n\nIf the cell can be reused for the next product for 2 more years, that adds about €131,000 in today’s money: an NPV of about +€116,000. Reuse decides the case, so design for it and ask the integrator what it costs.',
        },
        ask: ['r3', 'c0'],
      },
      ],
      said: 'What finance directors say: “Payback is a speed, not a value. Show me the NPV with a realistic ramp-up.”',
      recall: [
        {
          q: 'A robot cell will almost certainly bring a saving of €50,000 in a year’s time. Suppose prices stay the same meanwhile. Why is that amount still worth less today than €50,000 you already have?',
          options: ['Because that money will buy you less by then', 'Because the saving may still be disappointing', 'Because the cell itself loses value in that year', 'Because money can earn something in that year'],
          answer: 'Because money can earn something in that year',
          why: 'Money you have now can be put to use for a year, in an account or in another plan. Then you have more. That is why companies count later money back to today; the percentage is called the discount rate. Lost buying power and uncertainty often matter too, but here prices stay equal and the saving is almost certain.',
        },
        {
          q: 'A company wants a 10% return a year on its money. It uses that 10% to count all the income from a robot cell back to today and takes off the purchase. €20,000 is left. What does that say?',
          options: ['The cell earns more than the 10% the company requires', 'The company has its money back within two years', 'The cell reaches its full pace from the first month', 'The cell is still worth €20,000 at the end of the project'],
          answer: 'The cell earns more than the 10% the company requires',
          why: 'Counting back already includes the required 10%. If money is still left, the cell does better than required. A result like that is called a positive NPV. It does not show how fast the money comes back.',
        },
        {
          q: 'A robot cell makes one product for five years, and then that product stops. The plan gives a residual value of €30,000. What does that mean?',
          options: ['The cell saves €30,000 a year in wages', 'The cell is estimated to be worth €30,000 after those five years', 'The cell misses €30,000 of savings during start-up', 'The cell costs €30,000 to take down after those five years'],
          answer: 'The cell is estimated to be worth €30,000 after those five years',
          why: 'A cell is rarely worthless after the project. You can sell a standard robot arm or use it elsewhere. A gripper made for one product is usually worth nothing by then. The residual value counts as income in the last year.',
        },
        {
          hint: 'A case rests on guesses about price, volume and uptime. What would you want to know about those guesses before you sign?', q: 'An analyst has worked out what a robot cell will earn over the years. Then he does a sensitivity analysis. What does that show?',
          options: ['How much the cell will earn, down to the last euro', 'How likely it is that the cell reaches its saving', 'How far the outcome shifts if one estimate is different', 'What the cell saves if several estimates go wrong together'],
          answer: 'How far the outcome shifts if one estimate is different',
          why: 'You change one estimate and leave the rest alone. That shows which one moves the outcome a lot, and that is the one you check with extra care. If you change several at once, you do not know which made the difference. The analysis says nothing about chances.',
        },
        {
          q: 'You work out whether a new robot cell will pay for itself. The price is fixed in the quote, but other figures are estimates. Which two estimates can change the outcome most?',
          options: ['How long the warranty runs and what extending it costs', 'What the robot costs per year in power and maintenance', 'How much room the cell and its cabinet take up in the hall', 'How long start-up takes and what the cell is still worth later'],
          answer: 'How long start-up takes and what the cell is still worth later',
          why: 'As long as the cell does not reach its pace, you miss the saving you are counting on. And if you can reuse the cell after this product, you get part of the money back. Power and maintenance are smaller sums for a robot.',
        },
        {
          q: 'A supplier offers a robot cell. He took the time per product from the robot brochure, not from a test. You use that time to work out what the cell earns. What is the risk?',
          options: ['The cell will make less per hour than you count on', 'The cell will be worth less later than the supplier says', 'The cell will cost more to buy than the quote says', 'The cell will use more power than the brochure says'],
          answer: 'The cell will make less per hour than you count on',
          why: 'In the brochure the arm moves at full speed without waiting. In reality it also has to grip, place precisely and stop now and then. Then there are fewer products and so a smaller saving. Ask for a test with your own parts.',
        },
      ],
      practice: [
        {
          q: 'A controller goes through the risks of an automation plan with you. What does each term mean?',
          kind: 'match',
          pairs: [
            ['NPV', 'All future cash discounted to today, minus the investment'],
            ['Ramp-up loss', 'The saving missed while a new cell runs below plan'],
            ['Residual value', 'What the equipment is still worth at the end of the project'],
            ['Sensitivity analysis', 'Changing one assumption at a time to see how much the result moves'],
          ],
          why: 'The NPV is the outcome. Ramp-up loss makes it lower and residual value higher. The sensitivity analysis shows which of those estimates moves the outcome most, and so which one to look into most carefully.',
        },
        {
          q: 'Before you order a robot cell, you talk to the supplier and the plant. Which answers are a warning that the project may fail? Select all that apply.',
          kind: 'all',
          options: ['“We measured the cycle time with your own parts”', '“That station still has a different problem every week”', '“The holes in the plates are not always in the same place”', '“The cycle time comes from the robot’s datasheet”', '“Making another program is something nobody here can do”', '“The next product can go in the cell too, with a new gripper”'],
          answers: ['“That station still has a different problem every week”', '“The holes in the plates are not always in the same place”', '“The cycle time comes from the robot’s datasheet”', '“Making another program is something nobody here can do”'],
          why: 'A robot does the same thing each time, so an unsteady process or varying parts give stops. A datasheet often promises more than you get. If nobody can change the program, you wait for the supplier at a small fault. Measuring beforehand and a cell you can reuse make the risk smaller.',
        },
      ],
      situation: {
        scene: 'In an investment meeting at an automotive supplier, an integrator presents a welding cell with a strongly positive NPV. You notice it assumes three shifts, 8 years of product life and full savings from month one.',
        ask: 'What do you ask?',
        model: 'Which customer programme is this for, and how many years does it really have? What is the NPV with a realistic ramp-up, say half the saving in year 1, and with the shifts we actually run? What can we reuse when the programme ends, and what is the residual value? Can we see a sensitivity table on those three assumptions?',
        rubric: [
          'Challenges product life, shifts and ramp-up assumptions',
          'Asks about reuse and residual value',
          'Asks for a sensitivity analysis rather than one NPV',
        ],
      },
      sayIt: 'Explain to a finance director in 60 seconds why an automation case needs an NPV with ramp-up and reuse, not only a payback time.',
      terms: [
        {
          term: 'NPV',
          def: 'Net present value: all future cash discounted to today, minus the investment.',
        },
        {
          term: 'Discount rate',
          def: 'The yearly return the company requires, used to value future cash today.',
        },
        {
          term: 'Ramp-up loss',
          def: 'The saving missed while a new cell runs below plan in its first months.',
        },
        {
          term: 'Residual value',
          def: 'What equipment is still worth at the end of the project.',
        },
        {
          term: 'Sensitivity analysis',
          def: 'Changing one assumption at a time to see how much the result moves.',
        },
      ],
    },
  ],
};
