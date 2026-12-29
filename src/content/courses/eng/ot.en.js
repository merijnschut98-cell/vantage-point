// eng.ot (EN): IT/OT on the shop floor, in 4 topics × 4 levels: ISA-95 and Purdue, PLC to ERP, OPC UA and MQTT, IT/OT convergence.
export default {
  "lessons": [
    {
      "id": "eng.ot.levels",
      "gist": "ISA-95 splits systems into five levels from 0 to 4, and the most useful feature for placing one is its timescale.",
      "title": "The five levels of ISA-95",
      "pre": [
        {
          "q": "A planner wants to know which system decides the order in which today’s jobs run on line 3. At which ISA-95 level does that task belong?",
          "options": [
            "Level 1: the sensors and actuators that measure and move at the machine",
            "Level 2: monitoring and operating the machines on the line",
            "Level 3: running production per day, shift and hour",
            "Level 4: business planning per month and per week"
          ],
          "answer": "Level 3: running production per day, shift and hour",
          "why": "The sequence of orders within a day or shift is production control: level 3, usually the MES. ERP at level 4 says which orders must be finished this week, not in which order they run on the line today."
        }
      ],
      "parts": [
        {
          "id": "five",
          "title": "Levels 0 to 2",
          "teach": [
            "ISA-95 is an international standard, also published as IEC 62264, that describes how a plant’s systems fit together, from the machine up to the business system. Its first part appeared in 2000.\n\nYou do not need to read the standard. You need its levels to speak the same language as IT, OT (operational technology, the technology that controls machines) and suppliers. There are five, from 0 to 4.",
            "Level 0 is the physical process: the steel being pressed, the dough rising. Level 1 measures and moves: sensors such as a photo eye, actuators such as a valve or motor.\n\nLevel 2 monitors and controls. This is where the PLC (programmable logic controller) belongs, the industrial computer that runs a machine; some drawings put it at level 1. SCADA (supervisory control and data acquisition) sits here too: the system operators use to watch and run a whole installation on screens. It loops: read inputs, run program, set outputs."
          ],
          "why": [
            "A plant runs hundreds of systems with different jobs and speeds. A shared set of levels gives IT, OT and suppliers the same words for where a job belongs, so they stop talking past each other.",
            "Everything in the plant starts as something physical that gets measured. A controller has to react to that again and again within moments, so it sits next to the machine, while the screens for people sit further up."
          ],
          "simpler": [
            "Think of a football stadium. Some people work on the pitch, some at the gates, some in the ticket office and some on the club board. Each group has its own job and its own speed, and a plan of the stadium shows who does what.",
            "In a greenhouse a thermometer measures the air and a small thermostat opens the window when it gets warm, all day long without asking anyone. The wall display in the owner’s cabin shows how every greenhouse is doing."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "top",
          "title": "Levels 3 and 4",
          "teach": [
            "Level 3 runs production: which order on which line, what was used, made and scrapped. This is usually done by an MES (manufacturing execution system).\n\nLevel 4 is business planning: customer orders, purchasing, stock and cost, in an ERP (enterprise resource planning) system such as SAP or Microsoft Dynamics. The standard is mostly about the boundary between levels 3 and 4: which information goes back and forth there."
          ],
          "why": [
            "Making things needs planning on very different time scales. What to make this quarter is a business question; which job runs on line 3 this shift depends on what happens on the floor right now."
          ],
          "simpler": [
            "Picture a theatre. The board decides which plays are staged this season. The stage manager runs tonight’s show: who enters when and what went wrong. Season plans and tonight’s show are different jobs, done at different speeds."
          ],
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "scale",
          "title": "The timescale",
          "teach": [
            "The most useful distinction is the timescale: how fast decisions are made at that level. The standard gives months, weeks and days for level 4, and days, shifts, hours, minutes and seconds for level 3. Levels 1 and 2 work in seconds and fractions of a second.\n\nA second question helps too: what happens if this system is down for an hour? If the PLC fails, the machine stops. If the ERP fails, the line usually keeps running.",
            "What you see on the floor: the PLC in the control cabinet, the SCADA screen in the control room, an MES terminal next to the line, and the ERP on the planner’s laptop.\n\nTypical mistake: “we take OEE from SAP”. ERP knows what was booked, not what the machine did minute by minute. Sharp question for every data project: “At which level does this number arise, and at which level do we want to use it?”"
          ],
          "why": [
            "The nearer a system sits to the machine, the sooner a delay shows up in the product. A level that decides in fractions of a second cannot wait for a slow system, while a level that plans weeks ahead can.",
            "A booking in the ERP is a total written down after the fact. How a machine behaved minute by minute only exists where the machine is controlled, so a number built from bookings cannot show it."
          ],
          "simpler": [
            "A kettle switches off the moment the water boils, but the energy bill is worked out weeks later. If the kettle’s switch breaks you notice straight away. If the billing office is shut for an hour, nobody at home notices.",
            "A bank statement tells you what was paid during the month. It does not tell you when you stood hesitating at the cash point. For those moments you need the camera at the cash point, not the statement."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "case",
          "model": {
            "id": "eng.ot.levels.case",
            "after": "example"
          },
          "title": "Placing six systems",
          "example": {
            "kind": "worked",
            "text": "A plastics processor has six systems. Place each on a level.\n\nStep 1: the temperature sensor in the mould measures the process: level 1. Step 2: the PLC of the moulding machine and the SCADA screen in the control room: level 2. Step 3: the MES that assigns orders to machines and records scrap: level 3. Step 4: the ERP with customer orders and stock: level 4. Step 5: the quality system for inspection reports works per order and shift: level 3. Step 6: check with the timescale; the sensor works in milliseconds, the ERP in days. It fits."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What the OT engineer says: “That’s a level-3 question. My PLC knows nothing about orders, it only knows the mould is closed.”",
      "recall": [
        {
          "q": "The ISA-95 standard divides the work of a plant into levels: from level 0, the process itself, to level 4, furthest from the machine. Which system belongs at level 4?",
          "options": [
            "The ERP, with customer orders, purchasing and stock",
            "The MES, which spreads orders over lines and shifts",
            "SCADA, on which the control room follows the machines",
            "The PLC, which runs the machine step by step"
          ],
          "answer": "The ERP, with customer orders, purchasing and stock",
          "why": "The ERP plans for the whole company, in days, weeks and months. It notices nothing of a single machine cycle, so it is furthest away. The MES sits one level lower: it spreads out today’s work. SCADA and the PLC work close to the machine."
        },
        {
          "q": "The ISA-95 standard places plant systems on levels, from close to the machine up to the whole company. You get a new system and want to know which level it belongs on. What do you look at first?",
          "options": [
            "Which supplier makes it and how the licence works",
            "Whether it decides about seconds, shifts or weeks",
            "How many users log in to the system daily",
            "Which building and cabinet the server stands in"
          ],
          "answer": "Whether it decides about seconds, shifts or weeks",
          "why": "A system that reacts in seconds controls or monitors a machine: level 1 or 2. If it decides about today’s orders it is level 3, and about weeks and months level 4. The place of the server says nothing: a system can move and still do the same work."
        },
        {
          hint: 'Think of the border between the plant and the office. Which two have to pass something to each other there?',
          "q": "A plant buys a production system and a business system from two suppliers. The ISA-95 standard helps to connect them. What does that standard mainly describe?",
          "options": [
            "How controllers of two brands run the same program",
            "Which firewall belongs between office and plant",
            "How a sensor passes its signal to the controller",
            "What planning and production must pass on to each other"
          ],
          "answer": "What planning and production must pass on to each other",
          "why": "The office says what must be made, the plant reports back what was made. ISA-95 lays down which data belong to that and what they are called. So two suppliers need not invent it themselves. Sensors and firewalls are covered by other standards."
        },
        {
          "q": "The business system (ERP) is down for an hour. What usually happens on the production line?",
          "options": [
            "The machines stop at once, because they get no more instructions",
            "The PLCs switch to half speed until the ERP is back",
            "The line keeps running; bookings are caught up later",
            "The operators wait until the ERP is back, because they do not start without an order"
          ],
          "answer": "The line keeps running; bookings are caught up later",
          "why": "The machine is controlled by the PLC next to it, and that does not need the ERP for it. The orders for this shift are usually already in the MES. What was made in that hour is booked later. If the failure lasts much longer, the orders run out. If a PLC fails, the machine does stop at once."
        },
        {
          "q": "The ISA-95 standard sorts plant systems from level 0 to 4. Levels 1 and 2 are measuring, controlling and monitoring the machines themselves. Which belong there? Select all that apply.",
          "kind": "all",
          "options": [
            "A photo eye that sees a cap on the conveyor",
            "The ERP with customer orders and stock",
            "The PLC that runs the moulding machine",
            "The MES that releases orders per line",
            "The SCADA screen in the control room"
          ],
          "answers": [
            "A photo eye that sees a cap on the conveyor",
            "The PLC that runs the moulding machine",
            "The SCADA screen in the control room"
          ],
          "why": "Sensors are level 1, the PLC and SCADA are level 2. The MES (level 3) and the ERP (level 4) work on orders and plans, not on the machine itself."
        }
      ],
      "practice": [
        {
          "q": "In a plant three kinds of systems make decisions, each at its own pace. Which timescale fits which system?",
          "kind": "match",
          "pairs": [
            [
              "The business system (ERP), level 4",
              "Months, weeks and days"
            ],
            [
              "The production system (MES), level 3",
              "Days, shifts, hours, minutes and seconds"
            ],
            [
              "Sensors and controller (PLC), levels 1 and 2",
              "Seconds and fractions of a second"
            ]
          ],
          "why": "Think of the question each level answers. The ERP: what do we deliver next month? The MES: what does this line make today, and why is it stopped now? The PLC: does this valve have to close now? The closer to the machine, the less time there is to decide."
        }
      ],
      "situation": {
        "scene": "At a dairy plant the IT manager says at a kick-off: “For the OEE project we’ll simply connect the ERP to the machines.” The production manager nods; the OT engineer looks doubtful.",
        "ask": "What do you ask to bring the conversation to the right level?",
        "model": "I first ask which numbers we need and how fast: downtime per minute and per cause, or booked output per order? The first arise at level 2, in the PLCs and SCADA; the ERP at level 4 only gets what is booked per order. Then I propose to collect the machine data at level 2 or 3, and use the ERP only for order and product information.",
        "rubric": [
          "Asks which numbers are needed and on what timescale",
          "Explains at which level those numbers arise",
          "Proposes collecting machine data low and using ERP for context"
        ]
      },
      "sayIt": "Explain the five levels of ISA-95 to a new colleague in 60 seconds, with one example per level from a single plant.",
      "terms": [
        {
          "term": "ISA-95",
          "def": "International standard (IEC 62264) that divides a plant’s systems into levels 0 to 4 and describes the information between MES and ERP."
        },
        {
          "term": "PLC",
          "def": "Programmable logic controller: the industrial computer that runs a machine step by step."
        },
        {
          "term": "SCADA",
          "def": "Supervisory control and data acquisition: a system to monitor and operate a whole installation on screens."
        },
        {
          "term": "MES",
          "def": "Manufacturing execution system: runs orders per line and records consumption, output, scrap and downtime."
        },
        {
          "term": "ERP",
          "def": "Enterprise resource planning: the business system for customer orders, purchasing, stock and cost, such as SAP."
        },
        {
          "term": "Timescale",
          "def": "How fast decisions are made at a level: from fractions of a second in the PLC to months in the ERP."
        }
      ]
    },
    {
      "id": "eng.ot.purdue",
      "gist": "ISA-95 is a functional model of tasks, Purdue mostly a network architecture; level 3 can mean a task or a network zone.",
      "title": "ISA-95 and the Purdue model: two maps of the same plant",
      "pre": [
        {
          "q": "A security adviser says: “The database with machine values must move to level 3.5, between plant and office.” You only know whole levels, from 0 to 4. Which model is he using?",
          "options": [
            "ISA-95, which divides tasks between plant and office",
            "The OSI model, which describes network traffic in seven layers",
            "The V-model, which links design to testing",
            "The Purdue model, which divides the network into shielded parts"
          ],
          "answer": "The Purdue model, which divides the network into shielded parts",
          "why": "He is talking about a place in the network, not about a task. Security people use the Purdue model for that and added level 3.5 to it: an in-between network (DMZ), where the office collects figures without reaching the machines. ISA-95 divides tasks and has no 3.5."
        }
      ],
      "parts": [
        {
          "id": "maps",
          "title": "Two maps, one plant",
          "teach": [
            "Two models draw almost the same picture and are often mixed up.\n\nThe Purdue model comes from the work of Theodore Williams and a working group around Purdue University, published as a book in 1989. It was meant to describe information flows in an automated plant. Security specialists now use it mainly as a network architecture: which system sits in which part of the network, and which traffic may pass between them.",
            "ISA-95 built on Purdue, but it is a functional model: it describes which tasks exist and which information passes between them. An information flow is one such fixed exchange, for example the production schedule from ERP to MES.\n\nSo ISA-95 says nothing about cables or firewalls. An MES running in the cloud still does level-3 work."
          ],
          "why": [
            "Two groups drew a map of the same plant for different reasons: one to describe information, the other to protect networks. That is why the pictures look alike but answer different questions.",
            "A functional model lists only jobs and what they hand to each other. It does not care where a computer stands, so the job keeps its level when the software moves."
          ],
          "simpler": [
            "A city has a road map and a map of its water pipes. They follow the same streets, but the road map tells you where traffic can drive and the pipe map where water can flow. Mixing them up gives wrong answers.",
            "A flat-pack manual says: attach the legs, then fit the shelf. It does not say which room you do it in. Carry the job to the garage and it is still the same step."
          ],
          "ask": [
            "r0",
            "r4"
          ]
        },
        {
          "id": "layers",
          "title": "Layers and the DMZ",
          "teach": [
            "The Purdue model as you see it on security slides usually has six layers. Levels 0 to 3 are the plant, as in ISA-95. Level 4 is the site’s office network, level 5 the enterprise network with the central systems and the connection to the internet.\n\nBetween 3 and 4 sits level 3.5: the industrial DMZ (demilitarized zone), a buffer network between plant and office where traffic is checked. The book of 1989 already had level 5, for companies with several plants, but not the DMZ; practitioners added that later."
          ],
          "why": [
            "Security people needed a way to say which systems may talk to which. Layers by distance from the machine give that, and a buffer between plant and office stops direct contact."
          ],
          "simpler": [
            "A castle has an outer gate, a courtyard and a keep. Visitors from outside get no further than the courtyard, where the guards check everything. The treasure stays deep inside, in the keep."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "meaning",
          "model": {
            "id": "eng.ot.purdue.meaning",
            "after": 1
          },
          "title": "What “level 3” means",
          "teach": [
            "The confusion lies in the words “level 3”. An MES supplier means a task: running orders. A network administrator means a part of the network: the plant network below the DMZ. A cloud MES is functionally level 3, but in the network it sits beyond level 5.\n\nSo always ask: “Do you mean what the system does, or where it sits in the network?” Drawings also differ by source; the numbering is a habit, not a law.",
            "What experts debate: whether the Purdue model still fits as a network architecture now that cloud services and wireless sensors arrive. Most keep the layers as a way of thinking and route new traffic through the DMZ.\n\nTypical mistake: a slide with neat layers while in reality everything hangs in one network. Sharp question: “Show me the drawing, and then the firewall rules that go with it.”"
          ],
          "why": [
            "The same words, level 3, name a job to the supplier and a place to the network administrator. Neither is wrong; the confusion comes from answering a question the other person did not ask.",
            "A drawing only claims that traffic is separated; the rules in the firewalls are what make the claim true. Cloud services and wireless sensors add routes that neat layers do not show."
          ],
          "simpler": [
            "Take the word bridge. A sailor means the deck where the ship is steered, a road engineer means a crossing over a river. Each is right in their own world, so you ask which bridge is meant before you answer.",
            "A seating plan of a concert hall shows emergency stairs, but you only trust them after you have walked them. A neat drawing of layers is the plan; the firewall rules are the walking."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "case",
          "title": "A cloud MES connected",
          "example": {
            "kind": "worked",
            "text": "A cloud MES must send work orders to the lines and get counts back.\n\nStep 1, function (ISA-95): orders and counts are level-3 work. Step 2, network (Purdue): the MES sits beyond level 5, the machines at levels 1 and 2. Step 3: no connection started from outside may reach the plant network. Step 4: a small MES connector at level 3 opens a connection outwards to a relay in the industrial DMZ at level 3.5, which talks to the cloud; orders come in over that connection. Step 5: record both maps in the design."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What the network administrator says: “Functionally it may be level 3, but in my network nothing from outside gets further than 3.5.”",
      "recall": [
        {
          "q": "ISA-95 and the Purdue model both draw a plant in levels, from machine to company. In a meeting, production uses ISA-95 and a security specialist uses Purdue. What is the main difference in how they use them?",
          "options": [
            "ISA-95 divides the tasks, Purdue the network",
            "ISA-95 is the old version, Purdue the new one",
            "ISA-95 is for the office, Purdue for the plant",
            "ISA-95 is about machines, Purdue about software"
          ],
          "answer": "ISA-95 divides the tasks, Purdue the network",
          "why": "With ISA-95 you ask which system does which work, such as spreading orders. With Purdue you ask which part of the network a system sits in and who may reach it. So a production system in the cloud can be at level 3 by task and somewhere else by network."
        },
        {
          hint: 'The question is about the task, not the place. What does an MES do, wherever the server stands?',
          "q": "A production system (MES) runs as a service in the cloud. The ISA-95 standard sorts tasks into levels. At which level does this system belong by its task?",
          "options": [
            "Level 5, because it runs in the cloud",
            "Level 3, because it runs production",
            "Level 3.5, because it sits between plant and office",
            "Level 2, because it processes machine data"
          ],
          "answer": "Level 3, because it runs production",
          "why": "Where the server stands does not change the task. In the network it does sit outside the plant, and that needs a safe route."
        },
        {
          hint: 'Half a level has no work of its own. Which of these is a place to pass through, not a working system?',
          "q": "Security people draw the plant network using the Purdue model: levels 0 to 3 are the plant, levels 4 and 5 are office and company. Level 3.5 was added later. What sits there?",
          "options": [
            "The sensors and motors of the machines in the plant",
            "An in-between network where both sides collect data",
            "The business system (ERP) of the company",
            "The SCADA screens on which the control room follows the plant"
          ],
          "answer": "An in-between network where both sides collect data",
          "why": "The office wants figures from the plant, but an infected office PC must not reach the machines. So you put a copy of the figures in a network in between, the industrial DMZ. Office and plant both talk to the DMZ, not directly to each other."
        },
        {
          "q": "A supplier shows a picture of your network: machines, production systems and office in neatly separated layers (the Purdue model). What do you ask to see whether that separation really exists?",
          "options": [
            "How many systems there are in total in the layers",
            "Which traffic the firewall between the layers blocks",
            "Which supplier made the drawing, and when",
            "Which version of the model they used"
          ],
          "answer": "Which traffic the firewall between the layers blocks",
          "why": "A line on a drawing stops nothing; a firewall does. If they can show which traffic may pass and that the rest is refused, the separation is real. If everything may pass, you have one big network in practice, however neat the picture looks."
        },
        {
          "q": "Security people use the Purdue model as a map of the plant network: it divides the network into parts, from the machines to the office. Which questions does such a map answer? Select all that apply.",
          "kind": "all",
          "options": [
            "Which network zone a system sits in",
            "Which tasks a plant has to do to make an order",
            "Which traffic may pass between two zones",
            "How the production schedule travels from ERP to MES",
            "How many operators the plant needs per shift"
          ],
          "answers": [
            "Which network zone a system sits in",
            "Which traffic may pass between two zones"
          ],
          "why": "A network map shows where something sits and which border traffic must cross, so you use it to decide what the firewall lets through. What has to be done for an order, and which data goes with it, are questions about work. For those you use the ISA-95 standard."
        }
      ],
      "practice": [
        {
          "q": "The Purdue model draws a company’s network in levels. The lower the number, the closer to the machine. What belongs to which level?",
          "kind": "match",
          "pairs": [
            [
              "Levels 0 to 3",
              "The plant itself, with machines and production systems"
            ],
            [
              "Level 4",
              "The office network of that one site"
            ],
            [
              "Level 5",
              "The network of the whole company, with the internet connection"
            ]
          ],
          "why": "The numbers run from the machine outwards: first the plant, then the office next to it, then the whole company and the internet. That helps with security: attacks often come in from outside, so the strictest check belongs between levels 3 and 4."
        }
      ],
      "situation": {
        "scene": "In a project meeting about a new MES the supplier says: “We’re at level 3, so we need access to all the PLCs.” The network administrator replies: “Level 3 is our plant network, and you’re not getting in there from the cloud.” The conversation stalls.",
        "ask": "How do you help the two understand each other?",
        "model": "I say they are both right, but talking about different things. The supplier means the task: the MES runs production, which is level 3 in ISA-95. The network administrator means the place: level 3 for them is the network below the DMZ. Then I propose we draw together which data the MES needs from which machine, and route it through the DMZ at level 3.5.",
        "rubric": [
          "Names the difference between function (ISA-95) and network (Purdue)",
          "Acknowledges both positions",
          "Proposes a concrete route through the DMZ"
        ]
      },
      "sayIt": "Explain in 60 seconds why “level 3” means something different to an MES supplier and to a network administrator.",
      "terms": [
        {
          "term": "Purdue model",
          "def": "Reference model from 1989, now mainly used as a network architecture with layers 0 to 5 and the DMZ at 3.5."
        },
        {
          "term": "Industrial DMZ",
          "def": "Buffer network at level 3.5 between plant and office; both sides talk to it, not to each other."
        },
        {
          "term": "Functional model",
          "def": "A model that describes which tasks exist and which information passes between them, regardless of where systems sit."
        },
        {
          "term": "Information flow",
          "def": "A fixed exchange of data between two tasks, such as the production schedule from ERP to MES."
        },
        {
          "term": "Enterprise network",
          "def": "Level 5 in the Purdue model: the company’s central systems and the connection to the internet."
        }
      ]
    },
    {
      "id": "eng.ot.hierarchy",
      "gist": "Using the ISA-95 equipment hierarchy as a naming convention makes data from all sites comparable; MOM splits level-3 work into production, quality, maintenance and inventory.",
      "title": "The equipment hierarchy and the four operations areas",
      "pre": [
        {
          "q": "Two plants of the same company call the same machine “Press 2” and “P02-TLB”. What is the biggest drawback?",
          "options": [
            "Maintenance orders the wrong spare parts for the machine",
            "The PLCs cannot handle names that contain digits",
            "Data from the two sites is hard to compare",
            "The two plants can no longer run on one ERP"
          ],
          "answer": "Data from the two sites is hard to compare",
          "why": "Without fixed naming, someone has to work out by hand each time which machine is which. That costs time and causes errors in reports."
        }
      ],
      "parts": [
        {
          "id": "ladder",
          "title": "The ladder from company to unit",
          "teach": [
            "ISA-95 also gives a fixed way to divide up a company’s equipment: the equipment hierarchy. From large to small: enterprise, site (one location), area (such as the press shop), work center and work unit.\n\nThe division looks dull, but nearly every data or MES project gets stuck when it is missing.",
            "A work center is a group of equipment that together does one kind of work. The standard names four kinds: a production line (discrete parts), a process cell (batches, such as a mixer), a production unit (continuous process, such as a column) and a storage zone.\n\nA work unit is the smallest piece you collect data on: one press, one oven, one robot."
          ],
          "why": [
            "Every machine must be findable again in reports, plans and data. A fixed ladder from the company down to the single machine gives each piece of equipment exactly one place.",
            "Data is only useful at the size where something can be switched, repaired or measured. The smallest piece you collect data on is that unit; the group around it shows how the pieces work together."
          ],
          "simpler": [
            "On a campsite you find any camper by naming the site, the field, the row and the tent, always in that order. The same steps work for every camper, so nobody gets lost.",
            "In a choir the group performs, and each singer is the smallest part you can hear on its own. If the sound goes wrong you look at the singers; to judge the performance you look at the whole choir."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "mom",
          "title": "The four operations areas",
          "teach": [
            "Part 3 of ISA-95 describes the level-3 tasks as MOM (manufacturing operations management). MOM has four operations areas: production, quality, maintenance and inventory.\n\nThis helps you read an MES proposal. A package that does “everything” is often strong in production and weak in maintenance or quality. Ask per area what is standard and what is custom work."
          ],
          "why": [
            "Level-3 work is too broad to buy or judge as a single lump. Splitting it into four areas lets you check each area on its own, because a package strong in one is often weak in another."
          ],
          "simpler": [
            "A toolbox sold as having every tool may hold a fine hammer and a poor saw. When you buy it you check each tool on its own, not the label on the lid that says complete."
          ],
          "ask": [
            "r1",
            "r4"
          ]
        },
        {
          "id": "names",
          "model": {
            "id": "eng.ot.hierarchy.names",
            "after": 1
          },
          "title": "Names and depth",
          "teach": [
            "In practice the hierarchy becomes a naming convention: a fixed rule for how you name equipment and measurements, for example company/tilburg/pressshop/line3/press2/temperature. Each layer a fixed word, always in the same order.\n\nThose paths come back in the historian, in the MES and in the addresses that MQTT messages are sent under (MQTT is a messaging method for plant data). Choose them well now and you will not have to translate later.",
            "What experts debate: how deep to go. Too coarse (only lines) and you cannot see which machine is down; too fine (every valve) and nobody maintains the list.\n\nTypical mistake: every site invents its own names, and the group report compares apples with pears. Sharp question: “Who maintains the list of names, and what happens when a machine is added?”"
          ],
          "why": [
            "A program can only join data from two sites when the names have the same shape. Fixed layers in a fixed order let software read a path without a person explaining it.",
            "Each extra layer of detail costs someone upkeep, while a missing layer hides where the problem is. The right depth is the one the team will really keep up to date."
          ],
          "simpler": [
            "A phone number starts with a country code, then an area code, then the number itself. Because the parts always come in the same order, any exchange can route a call without asking anyone.",
            "If you sort clothes only into tops and bottoms, a shirt is hard to find. If you sort every sock by colour and week, you give up after a month. The wardrobe that stays tidy has just enough drawers."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "case",
          "model": {
            "id": "eng.ot.hierarchy.case",
            "after": "example"
          },
          "title": "Naming a bakery group",
          "example": {
            "kind": "faded",
            "text": "A bakery group has two sites. In Breda, the area “Bread” has two lines, each with a dough mixer, a proofer and an oven. The group wants to compare energy use per oven.\n\nThe naming convention becomes company/site/area/line/work unit. The mixer on line 1 in Breda is therefore baker/breda/bread/line1/mixer.",
            "ask": "What is the path of the oven on line 2 in Breda, and in which MOM area does comparing energy use per oven to plan maintenance fall?",
            "reveal": "The path is baker/breda/bread/line2/oven: the same layers in the same order, only line and work unit change.\n\nComparing energy use to spot wear and plan maintenance falls in the maintenance area. If you use the same figures to set the cost price per loaf, it becomes a question for production or the ERP. The area depends on the purpose, not on the number."
          },
          "ask": [
            "r2"
          ]
        }
      ],
      "said": "What the data engineer says: “First the list of names, then the dashboards. Otherwise I build a translation table for every site.”",
      "recall": [
        {
          "q": "To compare machines from several plants, you give them an address in layers, following the ISA-95 standard. Put the layers in order, from large to small.",
          "kind": "order",
          "items": [
            "Enterprise: the whole company",
            "Site: one location",
            "Area: one hall or department of that location",
            "Work center: one line in that hall",
            "Work unit: one machine of that line"
          ],
          "why": "Each layer lies inside the one before, like country, city, street and house number. So with a reading from a press you know at once which line, hall and site it belongs to. You can then add up per line or per plant without translating names by hand."
        },
        {
          "lintOk": "These are tasks of the levels below the MES; levels 2 and 3 are often mixed up.",
          "q": "On the floor more has to happen each day than making products. The ISA-95 standard divides that work into four areas. Office work is not included. Which four are they?",
          "options": [
            "Production, quality, maintenance and inventory",
            "Production, purchasing, sales and inventory",
            "Sales, maintenance, inventory and personnel",
            "Production, quality, purchasing and finance"
          ],
          "answer": "Production, quality, maintenance and inventory",
          "why": "A line makes products, someone inspects them, the machine needs maintenance and the material must be there. Those four depend on each other every shift. Purchasing, sales and finance belong to the office. Useful with a supplier: ask per area what their package can do."
        },
        {
          "q": "The ISA-95 standard gives every device an address in layers: enterprise, site, area, work center, work unit. You use it to set up the production system (MES). What do you enter in the last layer, the work unit?",
          "options": [
            "The line on which a product is made from start to finish",
            "The site where the machine stands, with its own name",
            "The order that is running on the machine at the moment",
            "The single machine whose figures you want to track"
          ],
          "answer": "The single machine whose figures you want to track",
          "why": "The work unit is the smallest layer: one press or one oven, for example. That is where you measure stops and quantities. If you enter a whole line, you can see later that the line stopped, but not which machine caused it. The line is one layer up, the work center."
        },
        {
          "q": "A group with three plants agrees that every machine gets its name in the same way everywhere: site, hall, line, machine. What is the main gain?",
          "options": [
            "Maintenance can link the machines to a site again",
            "You can put figures from the three plants side by side",
            "Maintenance no longer needs a system of its own for faults",
            "The plants can buy their spare parts more cheaply from now on"
          ],
          "answer": "You can put figures from the three plants side by side",
          "why": "If every name holds the line and the machine in the same place, a report can find and compare all presses by itself. Without that agreement someone keeps having to work out that “Press 2” here is the same kind of machine as “P02-TLB” there."
        },
        {
          "q": "A supplier says its production system (MES) “does everything”. Which question shows what you really get?",
          "options": [
            "How many other sites already use this package in daily production",
            "Which parts, such as quality, are included and which are custom-built",
            "Which database and operating system the package needs to run on",
            "How many PLC brands the package can read on the plant floor"
          ],
          "answer": "Which parts, such as quality, are included and which are custom-built",
          "why": "Production packages are often strong in tracking orders and weak in quality, maintenance and inventory. So ask per area: is it already in there, or does it still have to be built? Custom work costs extra and must be tested again with each update. How many customers have the package says nothing about that."
        }
      ],
      "practice": [
        {
          "q": "The ISA-95 standard names a group of equipment in a plant after what it makes. What goes together?",
          "kind": "match",
          "pairs": [
            [
              "Production line",
              "Discrete parts, such as pressed lids"
            ],
            [
              "Process cell",
              "Batches, such as in a mixer"
            ],
            [
              "Production unit",
              "A continuous process, such as a column"
            ]
          ],
          "why": "Look at the product. If you can count it, like lids, the place is called a production line. If you make a measured amount in a vessel each time, it is a process cell. If it flows day and night without a start or an end, it is a production unit. With fixed names you can compare plants better."
        }
      ],
      "situation": {
        "scene": "A metals group with three sites wants a shared OEE dashboard. Each site sends an Excel file of machine names: Tilburg uses numbers, Ghent abbreviations, Pilsen Czech names. The IT manager wants to “just start on the interfaces”.",
        "ask": "What do you propose as the first step, and who needs to be involved?",
        "model": "Before we build interfaces, we agree one naming convention based on the ISA-95 hierarchy: company, site, area, line, work unit, with fixed words per layer. Each site puts its machines in that list, with the old name next to it. For that I need an OT engineer and someone from production per site, and one owner who maintains the list when machines are added.",
        "rubric": [
          "Proposes a naming convention based on the hierarchy first",
          "Keeps the old names alongside for the transition",
          "Names an owner who maintains the list"
        ]
      },
      "sayIt": "Explain to a plant manager in 60 seconds why a fixed list of machine names is needed before you build a group dashboard.",
      "terms": [
        {
          "term": "Equipment hierarchy",
          "def": "ISA-95 division of enterprise, site, area and work center down to work unit."
        },
        {
          "term": "Work center",
          "def": "A group of equipment that together does one kind of work, such as a production line or a process cell."
        },
        {
          "term": "Work unit",
          "def": "The smallest piece of equipment you collect data on, such as one press or one oven."
        },
        {
          "term": "MOM",
          "def": "Manufacturing operations management: the level-3 tasks, in four areas: production, quality, maintenance and inventory."
        },
        {
          "term": "Naming convention",
          "def": "A fixed rule for how you name equipment and measurements, with fixed layers in a fixed order."
        }
      ]
    },
    {
      "id": "eng.ot.beyond",
      "gist": "Choose per task where it belongs: milliseconds in the PLC, and an edge layer with site autonomy runs critical tasks locally when the connection drops.",
      "title": "Where the pyramid creaks: cloud, edge and IIoT",
      "pre": [
        {
          "q": "A supplier wants to put all plant software in its cloud, including the system that starts orders. The internet line failed twice last year, for half a day. Security and price are settled. Which question do you ask first now?",
          "options": [
            "Which tasks does the supplier take over from us?",
            "Which tasks move to the cloud first?",
            "Which tasks get a fixed contact person?",
            "Which tasks carry on if the internet fails?"
          ],
          "answer": "Which tasks carry on if the internet fails?",
          "why": "If starting orders depends on the internet, the line stops at every failure. That risk is real here, so that answer decides whether the design is sound. Who does what and what moves first, you ask afterwards: that only counts once the design works."
        }
      ],
      "parts": [
        {
          "id": "drift",
          "title": "IIoT and the cloud MES",
          "teach": [
            "The pyramid assumes a chain: sensor to PLC, PLC to SCADA, SCADA to MES, MES to ERP. Each level talks only to its neighbours.\n\nThat is shifting. IIoT (industrial internet of things) means sensors and devices that send data themselves, often wirelessly and sometimes straight to the cloud. A vibration sensor on a pump then skips SCADA and MES.",
            "MES is moving too. A cloud MES runs as a supplier’s service in a data centre, no longer on a server in the plant. Advantages: no servers of your own, fast updates, one system for all sites.\n\nDisadvantage: the plant depends on the internet line. If an operator cannot start an order without the cloud, the line stops when the provider has an outage."
          ],
          "why": [
            "Cheap wireless sensors can send data straight to a cloud service, so data no longer has to climb through every level in turn. The chain is a habit of older wiring, not a law of nature.",
            "A cloud service runs on the supplier’s servers, which saves you the upkeep. But everything you do with it now travels over a line you do not control."
          ],
          "simpler": [
            "Putting out a fire used to need a chain of people passing buckets from hand to hand. A hose brings water straight to the fire and skips every person in between.",
            "Watching a film by streaming means no shelf of discs and always the newest version. But when the wifi drops the screen goes dark, while a disc keeps playing."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "edge",
          "title": "The edge layer",
          "teach": [
            "The answer that keeps coming back is an edge layer: computers in or near the plant that collect, filter and buffer data before it goes to the cloud, and that run critical tasks locally.\n\nWith it comes site autonomy: how long a site can keep producing without central systems or the internet. A good requirement is concrete, for example: “eight hours of production without the cloud, then catch up on everything.”"
          ],
          "why": [
            "A small computer inside the plant can hold data and keep the key jobs running while the outside link is down. That is how a site keeps working with a cut cable."
          ],
          "simpler": [
            "A lighthouse has its own lamp and its own generator. When the mainland power fails, the light keeps turning and the ships are still guided."
          ],
          "ask": [
            "r2",
            "r3"
          ]
        },
        {
          "id": "place",
          "title": "Where a task belongs",
          "teach": [
            "How to decide where a task belongs. One: what response time is needed? Milliseconds belong in the PLC, never in the cloud. Two: what happens if the connection drops? If the line then stops, the task belongs locally or needs a local fallback: an alternative way of working, such as orders already stored on the edge.\n\nThree: who runs it? A task without an owner on the floor falls over at the first outage.",
            "What experts debate: whether the pyramid is dead. The reasonable middle: the ISA-95 functions remain useful as a map of tasks; the strict chain in the network is loosening.\n\nTypical mistake: a shiny cloud architecture with no answer to “what if the line is down?”. Sharp question for the supplier: “Show me what the operator sees when the internet is gone for a whole shift.”"
          ],
          "why": [
            "A task belongs where its hardest need can be met. Response time decides how close it must sit, the effect of a lost link decides whether a local copy is needed, and an owner decides whether anyone fixes it.",
            "The functions of control, production and planning stay needed even when the wiring changes, so the map of tasks keeps its use. What loosens is the fixed chain between them."
          ],
          "simpler": [
            "At home the umbrella stands by the entrance because you need it in a moment. The winter coat lives in the attic: you rarely need it and can fetch it later. Where a thing is kept follows how fast and how often you need it.",
            "When the telephone replaced the telegraph, the job of getting a message to someone far away stayed. The wires and the devices changed, the job did not."
          ],
          "ask": [
            "r1",
            "c0",
            "c1"
          ]
        },
        {
          "id": "case",
          "model": {
            "id": "eng.ot.beyond.case",
            "after": "example"
          },
          "title": "A packaging cloud MES",
          "example": {
            "kind": "faded",
            "text": "A packaging company chooses a cloud MES. That MES releases orders, sends the recipe (the settings per product) to the machines, records downtime and produces the OEE report. Last year the internet line was down twice for half a day.\n\nThe supplier wants to keep everything in the cloud. The production manager wants no downtime because of the internet.",
            "ask": "Which tasks must be able to continue locally, and which can wait until the connection is back?",
            "reveal": "Locally the site must be able to start orders and send recipes to the machines, and record downtime and counts. You arrange that with an edge layer that already holds the orders for the next shift and buffers the data until the cloud is back.\n\nThe OEE report and the analyses can wait; they are still useful a few hours later. Write the requirement down as site autonomy, for example eight hours without the cloud, and have the supplier prove it in a test."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What the production manager says: “Cloud is fine by me. But if the provider goes down, I still want to pack.”",
      "recall": [
        {
          "q": "Sensors on motors send their temperature to a supplier's cloud. It raises an alarm when a motor gets too warm, hours before it fails. Last night's alarm went off on time, but nobody stepped in. What do you arrange?",
          "options": [
            "That the alarm reaches someone on the night shift",
            "That the internet line gets faster and the alarm comes earlier",
            "That the alarm is shown in the ERP with the current order",
            "That the limit is set lower, so that more time is left"
          ],
          "answer": "That the alarm reaches someone on the night shift",
          "hint": "Follow the alarm from the place where it arises.",
          "why": "The measurement and the alarm worked, but the night shift sees nothing in the supplier's cloud. Somebody on the floor must receive it and know what to do then. A lower limit or a faster line helps when there is too little time, and here there were hours."
        },
        {
          "q": "A valve must close within a few milliseconds when a sensor measures too much pressure. That must also work if the network in the plant fails. Where do you let that task run?",
          "options": [
            "In the cloud, with a second internet line as a backup",
            "In the controller (PLC) that is wired to the sensor",
            "On a computer in the hall that works without internet",
            "On the server on which operators follow the installation"
          ],
          "answer": "In the controller (PLC) that is wired to the sensor",
          "why": "The PLC is wired to sensor and valve and looks many times a second. A computer in the hall is a good place for orders and counts, but reaches the valve through the network. If that fails, the valve stays open while the pressure rises, and that is dangerous."
        },
        {
          hint: 'The plant now leans on one cloud. What new risk does that bring, and how would you put a figure on it?',
          "q": "A company runs all its plants on one central cloud. It wants eight hours of site autonomy per plant. What is it asking for?",
          "options": [
            "That a plant can work on for eight hours without the cloud",
            "That a plant has its own IT staff eight hours a day",
            "That a fault in the cloud is fixed within eight hours",
            "That a plant may manage eight hours of data itself"
          ],
          "answer": "That a plant can work on for eight hours without the cloud",
          "why": "If the connection drops, the line must not stop at once. Those eight hours decide which systems you need in the plant itself, such as a place where orders and recipes are ready. How fast the cloud is repaired is another agreement, with the provider."
        },
        {
          "q": "A plant puts the system for orders and counts in the cloud. The controllers (PLCs) keep running the machines. Still, an extra computer is placed in the hall between the machines and the cloud. What is it mainly for?",
          "options": [
            "Operating valves and motors when the cloud is slow",
            "Comparing the results of the plant with other sites",
            "Holding on to orders and counts when internet fails",
            "Storing measurements of the machines for years for analyses"
          ],
          "answer": "Holding on to orders and counts when internet fails",
          "why": "If the internet fails, the line still has to know which order it is making. That is on this computer, the edge layer, and the counts wait there until the cloud is back. Valves and motors stay with the PLC. Comparing and storing for years is something the cloud does well."
        },
        {
          "q": "A supplier demonstrates a production system in the cloud (cloud MES) with fine dashboards. What do you ask for to test the design best?",
          "options": [
            "A list of the dashboard features, per site and per line",
            "A price per site that holds for the first years of the contract",
            "A demo of what the operator sees with the internet gone for a shift",
            "A reference visit at a plant in the same country that uses the same cloud"
          ],
          "answer": "A demo of what the operator sees with the internet gone for a shift",
          "why": "Dashboards show the good days. The plant lives or dies by what the operator can still do when the line to the cloud is cut."
        }
      ],
      "practice": [
        {
          "q": "For each task you choose where it runs: in the machine controller (PLC), on a computer in the plant (edge) or in the cloud. What decides that choice? Select all that apply.",
          "kind": "all",
          "options": [
            "How fast the task has to respond",
            "What happens to the line when the connection drops",
            "Which brand of cloud the supplier prefers",
            "Who on the floor looks after the task",
            "How many dashboards the task feeds"
          ],
          "answers": [
            "How fast the task has to respond",
            "What happens to the line when the connection drops",
            "Who on the floor looks after the task"
          ],
          "why": "Response time, the effect of a lost connection and a local owner decide where a task belongs. The brand of cloud and the number of dashboards do not."
        },
        {
          "q": "Not every task in a plant belongs in the same place. What belongs where?",
          "kind": "match",
          "pairs": [
            [
              "Stopping a press within milliseconds",
              "The controller (PLC) at the machine"
            ],
            [
              "Keeping orders and recipes available when the internet connection drops",
              "A computer in the plant (edge layer)"
            ],
            [
              "Comparing results of five sites in one report",
              "The cloud platform"
            ]
          ],
          "why": "Stopping a press cannot wait for a message to travel back and forth, so the controller beside it does that. Without internet the line must still know what to make, so orders and recipes are kept in the plant too. A report on five sites is in no hurry and needs all the data together."
        }
      ],
      "situation": {
        "scene": "The CIO of a food group wants to move all MES functions of five sites to one cloud platform, “so we can get rid of all those local servers”. You are there as process consultant. The plant managers are not in the room.",
        "ask": "What do you contribute without shooting the plan down?",
        "model": "One platform for five sites is a good goal. But I want to record per site what must keep running if the connection drops: starting orders, sending recipes to the machines and recording counts. For that we ask for an edge layer and a site-autonomy requirement, for example eight hours. I propose we set that requirement with the plant managers and test it in the tender.",
        "rubric": [
          "Supports the goal of the plan",
          "Names which tasks must keep running locally",
          "Proposes a measurable site-autonomy requirement, set with the plant managers"
        ]
      },
      "sayIt": "Explain to a CIO in 60 seconds which tasks of a cloud MES must be able to keep running locally, and why.",
      "terms": [
        {
          "term": "IIoT",
          "def": "Industrial internet of things: sensors and devices that send data themselves, sometimes straight to the cloud."
        },
        {
          "term": "Cloud MES",
          "def": "An MES that runs as a supplier’s service in a data centre instead of on a server in the plant."
        },
        {
          "term": "Edge layer",
          "def": "Computers in or near the plant that collect, filter and buffer data and run critical tasks locally."
        },
        {
          "term": "Site autonomy",
          "def": "How long a site can keep producing without central systems or the internet."
        },
        {
          "term": "Local fallback",
          "def": "An alternative way of working on site when the connection to central systems drops."
        }
      ]
    },
    {
      "id": "eng.ot.systems",
      "gist": "A production order comes from the ERP with its BOM and routing; if the master data is wrong, everything after it is wrong.",
      "title": "From PLC to ERP: one order through every system",
      "pre": [
        {
          "q": "Where is the bill of materials usually kept: which materials, and how much, go into one product?",
          "options": [
            "In the PLC of the machine that makes the product",
            "In the ERP, as master data for the product",
            "In the SCADA system of the control room",
            "In the historian, as a measurement with a timestamp"
          ],
          "answer": "In the ERP, as master data for the product",
          "why": "The bill of materials belongs to the product and does not change per order. Such fixed data are called master data, and you keep them in one place: usually the ERP, which also orders material with them. The MES gets a copy with each order. If you change only that copy, the two no longer agree."
        }
      ],
      "parts": [
        {
          "id": "five",
          "title": "Five systems, one order",
          "teach": [
            "Five kinds of systems work together on one order. The ERP knows what the customer wants and when. The MES spreads the work over lines and shifts. SCADA monitors the installation. The PLC runs the machine. And the HMI (human-machine interface), the touch screen on the machine, is where the operator sees and operates everything.\n\nThe PLC is the controller that runs the machine and SCADA is the screen system that watches the whole installation. The point here is what they pass to each other.",
            "It starts with a production order in the ERP: make 2,000 caps of type A, ready on Thursday. Two lists belong to that order.\n\nThe bill of materials (BOM) says which materials go into one product and how much: 25 grams of granulate per cap. The routing says which operations, in which order, on which work center and how long: injection moulding on machine 4, 12 seconds per cycle."
          ],
          "why": [
            "One order touches planning, scheduling, supervision, control and operation, and each job needs different information at a different speed. Giving each job its own system lets each be built for what it must do.",
            "A plant must know what goes into a product and how it is made before it can plan. The BOM answers the first, the routing the second, so the ERP can work out material and time for any quantity."
          ],
          "simpler": [
            "In a hospital the booking desk knows who needs treatment and when. The ward planner spreads patients over rooms and shifts. A monitor watches the heartbeats of the whole ward, the pump at a bed gives the medicine, and its small screen is where the nurse reads and presses.",
            "A knitting pattern has a wool list: how much wool goes into a jumper. It also has the steps: which stitches in what order, and how long each part takes. Wool list and steps together tell you what to buy and how much time to plan for any number of jumpers."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "master",
          "title": "Master data",
          "teach": [
            "Bill of materials and routing are master data: fixed information that comes back in many orders, such as part numbers, bills of materials and standard times. It is usually managed in the ERP and sent as a copy to the MES.\n\nIf the master data is wrong, everything after it is wrong. If it says 10 seconds cycle time while the machine manages 12, every shift looks too slow."
          ],
          "why": [
            "Master data is read by every order, so one wrong figure is copied into all of them. The error is not made again and again; it is made once and then repeated in every report."
          ],
          "simpler": [
            "A bathroom scale that is set too high makes everybody who steps on it look heavier than they are, week after week. Nobody’s diet is the problem; the fault sits in the scale and it shows up in every reading."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "whohas",
          "title": "Who keeps what",
          "teach": [
            "Who keeps what differs per company, but usually like this: the ERP has the order, the bill of materials and the stock. The MES has the actual start and stop times, scrap with reasons, and which material batch went into which product. The PLC has the current settings and the counter. SCADA and the historian keep the measurements over time.",
            "What you hear in practice: “that’s in SAP” and “that’s in the machine” about the same number. Both can be true.\n\nTypical mistake: master data is copied once when the MES goes in and never maintained afterwards. Sharp question: “Who changes a cycle time when the machine gets faster, and in which system?”"
          ],
          "why": [
            "Each system sits where its data is created. The order is born in the ERP, the real start times in the MES and the counter in the PLC, so each keeps what it knows from direct contact.",
            "A number can live in two systems with different ages, so two people quote it and differ. A copy made at start-up and then left alone slowly goes out of date, because no one owns the change."
          ],
          "simpler": [
            "In a hotel the front desk holds the bookings and the guests’ names. Housekeeping knows which rooms are really cleaned and ready. The key card holds the code that works right now. Each fact lives where it is created.",
            "A wall thermometer and a weather app each show the outside temperature, and each can be right because the app updated a while ago. Copy the app reading into a notebook and never refresh it, and by next season the notebook is plain wrong."
          ],
          "ask": [
            "r0",
            "r4"
          ]
        },
        {
          "id": "case",
          "title": "One order through the plant",
          "example": {
            "kind": "worked",
            "text": "Follow one order: 2,000 caps, 25 grams of granulate per cap, on moulding machine 4.\n\nStep 1: the ERP creates the production order and calculates the material: 2,000 × 25 g = 50 kg of granulate. Step 2: the MES schedules the order on Tuesday early shift on machine 4. Step 3: the operator starts the order on the HMI; the PLC loads the settings for type A. Step 4: the PLC counts every cycle, SCADA shows progress, the historian stores the temperatures. Step 5: at the end the MES reports 1,960 good and 40 scrap back to the ERP."
          },
          "ask": [
            "r2"
          ]
        }
      ],
      "said": "What the planner says: “In SAP the order is at 2,000. What the machine actually makes of it, I only hear tomorrow from the MES.”",
      "recall": [
        {
          "q": "The production system (MES) and the business system (ERP) each keep their own data. Which of these usually sit in the MES, rather than the ERP? Select all that apply.",
          "kind": "all",
          "options": [
            "The bill of materials of a product",
            "The actual start and stop times",
            "Scrap with the reasons",
            "Which material batch went into which product",
            "The stock of granulate in the warehouse"
          ],
          "answers": [
            "The actual start and stop times",
            "Scrap with the reasons",
            "Which material batch went into which product"
          ],
          "why": "The MES keeps what really happened on the floor: times, scrap and batches. The bill of materials and the stock are kept in the ERP."
        },
        {
          hint: 'Think of route directions for the product through the plant. What has to be in them?',
          "q": "In the system, each product has a “routing”. What does it contain?",
          "options": [
            "Which materials go into the product and how much",
            "Which truck route the product takes to the customer",
            "Which operations, in what order, where and how long",
            "Which operator may run which machine"
          ],
          "answer": "Which operations, in what order, where and how long",
          "why": "The routing is the set of route directions through the plant. For example: first press at work center 3, then print, then pack, with the standard time for each step. The planner uses it to work out when an order is ready. The materials are somewhere else: in the bill of materials."
        },
        {
          "q": "An operator wants to start a machine and see whether there is a fault. Four things in the plant work with data from that machine. Which of them does the operator use?",
          "options": [
            "The HMI, the touch screen on the machine",
            "The MES, which spreads orders over the lines",
            "The historian, which stores old readings",
            "The PLC, the controller inside the cabinet"
          ],
          "answer": "The HMI, the touch screen on the machine",
          "why": "The HMI is the operating screen. The PLC controls the machine, but the operator looks at and taps on the HMI. SCADA monitors the whole installation and the MES distributes the orders."
        },
        {
          "q": "The fixed data of a product says 10 seconds per part. In reality the machine cannot go faster than 12 seconds. What do you see in the reports?",
          "options": [
            "Every shift seems to perform better than it does",
            "The machine is automatically set to run faster",
            "The MES adjusts the master data to the real time automatically",
            "Every shift looks too slow, even when nothing is wrong"
          ],
          "answer": "Every shift looks too slow, even when nothing is wrong",
          "why": "The standard is too tight, so every actual time looks like a loss. Wrong master data distorts every figure after it."
        },
        {
          "q": "A planner quotes a cycle time for a product from SAP, and the operator quotes another from the machine. What is the best step to take?",
          "options": [
            "Find out which system owns the cycle time and who may change it",
            "Delete the SAP number at once and trust the machine from now on",
            "Keep the SAP number, because the ERP is the official record of the plant",
            "Use the average of the two numbers in the reports"
          ],
          "answer": "Find out which system owns the cycle time and who may change it",
          "why": "Two numbers for the same thing mean a copy has drifted. You fix it by finding the owner of the number, not by picking a winner."
        }
      ],
      "practice": [
        {
          "q": "A customer orders 5,000 caps for Friday. Four systems work on that order. Which job does each have?",
          "kind": "match",
          "pairs": [
            [
              "The ERP",
              "Knows what the customer wants and when"
            ],
            [
              "The MES",
              "Spreads the order over lines and shifts"
            ],
            [
              "SCADA",
              "Shows in the control room whether all is well"
            ],
            [
              "The PLC",
              "Makes the machine move"
            ]
          ],
          "why": "The order goes from customer to machine. The ERP knows the agreement with the customer. The MES turns it into work for a line and a shift. The PLC drives the motors and valves, hundreds of times a minute. And with SCADA a person watches and steps in when needed."
        }
      ],
      "situation": {
        "scene": "At a furniture maker the production manager complains that the MES “always” shows 15% performance loss on the saw line, while the operators say they run at full speed.",
        "ask": "What do you investigate first, and with whom?",
        "model": "I first check the master data: which standard time per board is in the routing in the ERP, and does it match what the saw can really do? I compare the routing time with the cycle time the PLC measures, together with the process planner and the OT engineer. If the standard is too tight, we correct the routing and then look at the loss again.",
        "rubric": [
          "Considers wrong master data as a cause",
          "Compares the routing time with the measured cycle time",
          "Involves the owner of the master data and the OT engineer"
        ]
      },
      "sayIt": "In 60 seconds, follow one production order from ERP via MES and PLC back to ERP, and say what each system contributes.",
      "terms": [
        {
          "term": "HMI",
          "def": "Human-machine interface: the operating screen on the machine, where the operator sees and operates."
        },
        {
          "term": "Production order",
          "def": "An instruction in the ERP to make a quantity of a product by a date."
        },
        {
          "term": "Bill of materials",
          "def": "BOM: which materials go into one product and how much."
        },
        {
          "term": "Routing",
          "def": "Which operations a product gets, in which order, on which work center and how long."
        },
        {
          "term": "Master data",
          "def": "Fixed information that comes back in many orders, such as parts, bills of materials and standard times."
        }
      ]
    },
    {
      "id": "eng.ot.orderflow",
      "gist": "Orders go down from ERP to MES, confirmations go up; backflush books material on the confirmed quantity, so scrap must be confirmed too.",
      "title": "Orders down, confirmations up",
      "pre": [
        {
          "q": "The ERP only backflushes an order’s material when the good parts are confirmed. What happens to the material of the scrapped parts?",
          "options": [
            "It is booked automatically and separately as waste",
            "It is still in ERP stock, but it is gone",
            "It is booked twice on the next order",
            "The ERP sends an alarm to the PLC at once"
          ],
          "answer": "It is still in ERP stock, but it is gone",
          "why": "If only good parts count for the booking, the consumption of the scrap is missing. ERP stock is then higher than what is really there."
        }
      ],
      "parts": [
        {
          "id": "flows",
          "title": "Two flows between levels",
          "teach": [
            "ISA-95 describes two main flows between levels 4 and 3. Down goes the production schedule: what must be made. Up goes the production performance: what was really made and used. In short: orders down, confirmations up.\n\nMaster data also goes down, and sometimes a capacity overview goes up.",
            "Down: the ERP sends the production order to the MES. The MES turns it into a work order: the job for one line or machine in one shift, in the right sequence.\n\nAt the start, the MES or the operator sends the recipe to the PLC. A recipe is the set of settings for that product: temperatures, speeds, times. That way nobody has to type them in by hand."
          ],
          "why": [
            "Planning and reporting travel in opposite directions and carry different content. Orders carry intentions and confirmations carry facts, so keeping them apart shows where a mismatch starts.",
            "The ERP thinks in orders and quantities, while a line thinks in shifts and sequence. The work order translates between them, and the recipe saves typing settings that could go wrong."
          ],
          "simpler": [
            "A mountain stream runs downhill while salmon swim up against it. In a plant the plan runs down like the stream, and the report of what really happened swims back up.",
            "A gardener gets a list for today: which gardens, in which order. For each lawn the mower has a setting that says how short to cut. The list is the job for the day and the setting saves guessing."
          ],
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "back",
          "title": "Confirmation and goods receipt",
          "teach": [
            "Up: the PLC counts, the MES collects counts, scrap and downtime. At the end of the order or shift the MES sends a confirmation to the ERP: so many good, so many scrap, so many hours.\n\nThe ERP uses it to book a goods receipt: the good parts go into stock. In SAP this is movement type 101, for example; the consumed material is booked out with 261."
          ],
          "why": [
            "Stock in the ERP is only right if what was made arrives there in a form it can book. The confirmation is the message that carries this, so its content decides what the stock shows."
          ],
          "simpler": [
            "A farmer tells the dairy how many crates of eggs were collected this morning, and the dairy writes that into its stock list. If the farmer forgets the cracked eggs, the list and the crates no longer agree."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "backflush",
          "model": {
            "id": "eng.ot.orderflow.backflush",
            "after": 1
          },
          "title": "Backflush and scrap",
          "teach": [
            "Many companies use backflush: the ERP books the material out automatically from the bill of materials and the confirmed quantity, instead of scanning every bag of granulate. That saves a lot of manual work.\n\nBut backflush calculates with the standard and the confirmed quantity. If scrap is higher than the bill of materials assumes, or only the good quantity counts, the stock is no longer right. In SAP, confirmed scrap is normally included; the gap then comes from scrap that is never confirmed.",
            "What you hear in practice: “stock in SAP is never right”. The cause is often in the confirmation: too late, wrong unit, or scrap that is not included.\n\nSharp question: “How often do we confirm, per part, per shift or per order, and is scrap confirmed too?” Per part is usually too much for the ERP; per week too little for the planner."
          ],
          "why": [
            "Backflush trades accuracy for effort: it books material from a formula instead of from a count. It is therefore only as good as the formula and the quantity fed into it.",
            "Stock errors show up in the ERP but are made at the moment of confirming. So the useful questions are about timing, unit and scrap at that moment, not about recounting the warehouse."
          ],
          "simpler": [
            "A café writes down the milk used from the number of coffees sold. Spilled coffees are never rung up, so the notebook says there is more milk than the jug really holds.",
            "A club’s cash list never matches the money in the tin. The cause is usually in how payments get written down: late, in the wrong currency, or not at all. Counting the tin again does not repair that."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "case",
          "title": "Scrap that was not confirmed",
          "example": {
            "kind": "worked",
            "text": "Order: 1,000 caps, bill of materials 25 grams of granulate per cap. Made: 960 good, 40 scrap.\n\nStep 1: the MES confirms 960 good, but the 40 scrap is left out. Step 2: the ERP books a goods receipt of 960 caps. Step 3: backflush on the confirmed quantity books out 960 × 25 g = 24 kg of granulate. Step 4: really used is 1,000 × 25 g = 25 kg, because the scrap also took material. Step 5: after this order the ERP shows 1 kg of granulate too much. Fix: confirm the scrap too, so backflush calculates with the total quantity, or book the scrap separately as consumption."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What the logistics manager says: “According to SAP we have three bags left. In the warehouse there’s nothing.”",
      "recall": [
        {
          "q": "The business system (ERP) sends a production order to the production system (MES). What does the MES turn it into?",
          "options": [
            "A goods receipt that puts the parts into stock",
            "A recipe with the temperatures and speeds",
            "A confirmation that tells the planner what is done",
            "A work order for one line or machine in one shift"
          ],
          "answer": "A work order for one line or machine in one shift",
          "why": "The production order is the ERP’s total. The MES breaks it into work orders that fit lines, machines and shifts."
        },
        {
          hint: 'The ERP asked for something to be made. What does it want to hear back to update its books?',
          "q": "The ISA-95 standard describes what the business system (ERP) and the production system (MES) send each other. What goes up, from MES to ERP?",
          "options": [
            "The production schedule with this week’s orders",
            "The recipes with the settings of the machines",
            "The performance: what was made and consumed",
            "The bills of materials and routings of new products"
          ],
          "answer": "The performance: what was made and consumed",
          "why": "The ERP sits in the office and cannot see what happens on the line. It sends plans and bills of materials down and waits for an answer: how much was made, rejected and used? With that answer it updates the stock."
        },
        {
          "q": "An order goes from the office system through the production system to the machine controller. What is a recipe there?",
          "options": [
            "The set of machine settings for one product",
            "The list of materials that go into the product",
            "The order in which jobs run on the line",
            "The proof that an order was completed properly"
          ],
          "answer": "The set of machine settings for one product",
          "why": "The recipe goes to the PLC: temperatures, speeds and times. The materials are in the bill of materials."
        },
        {
          hint: 'Nobody at the line counts how much material each part used. Yet stock has to be right. How might the system solve that?',
          "q": "Nobody at the line counts how much material goes into each product. Yet the business system (ERP) takes the consumption off the stock. That is called backflush. How does it get at that consumption?",
          "options": [
            "It asks the supplier how much was delivered that week",
            "It counts what comes out of the machine after a changeover",
            "It weighs what is left in the warehouse at night",
            "It calculates with the bill of materials and the parts reported"
          ],
          "answer": "It calculates with the bill of materials and the parts reported",
          "why": "If the line reports 1,000 caps and the bill of materials says 2 grams per cap, 2 kilos come off. That saves a lot of scanning. But if the bill is wrong, or rejected parts do not count, there is less in reality than the system thinks."
        },
        {
          "q": "The production system (MES) reports to the business system (ERP) how much has been made. What does the ERP do with the good parts?",
          "options": [
            "Books a goods receipt that puts them into stock",
            "Sends a new recipe to the PLC",
            "Creates a work order for the next shift of the line",
            "Changes the bill of materials of the product"
          ],
          "answer": "Books a goods receipt that puts them into stock",
          "why": "This report, the confirmation, gives the ERP the numbers to book. Good parts go into stock as a goods receipt, and the consumed material is booked out."
        }
      ],
      "practice": [
        {
          "q": "A line makes an order of 5,000 parts. How do those parts get into the stock of the business system (ERP)? Put the steps in order.",
          "kind": "order",
          "items": [
            "The machine’s controller (PLC) counts the parts",
            "The production system (MES) collects counts, scrap and downtime",
            "The MES sends a confirmation to the ERP",
            "The ERP books the goods receipt"
          ],
          "why": "Each step needs the one before. Without a count the MES has nothing to collect, and without the collected figures there is nothing to report back. Only after that report does the ERP know how much to add to stock. So a counting error at the bottom ends up in the stock by itself."
        },
        {
          "q": "According to the business system (ERP) there are still 400 kilos of granulate. On the shelf there is almost nothing. You find out how that can be. Which causes are possible? Select all that apply.",
          "kind": "all",
          "options": [
            "The system books off material automatically with an old bill of materials",
            "The recipe went to the machine controller (PLC) at the start",
            "Someone reported the production in the wrong unit",
            "The machine controller (PLC) counts the number of cycles",
            "The orders were planned in a clever sequence"
          ],
          "answers": [
            "The system books off material automatically with an old bill of materials",
            "Someone reported the production in the wrong unit"
          ],
          "why": "Automatic booking (backflush) does not count what was really used, it calculates: reported pieces times the amount in the bill of materials. If that list is old, too much or too little is booked off. If you report boxes where the ERP expects pieces, the stock is wrong as well. Recipes and order sequence are not in that sum."
        }
      ],
      "situation": {
        "scene": "At a printing company the paper stock in the ERP differs 3 to 5% from the physical count every month. The controller wants an extra count each week. The production manager says the machines “just have a lot of make-ready waste”: sheets lost while starting up.",
        "ask": "Which questions do you ask to find the cause?",
        "model": "I want to know how paper is booked out: by backflush from the bill of materials, and if so, on the good or the total quantity? Is the make-ready waste in the bill of materials or in the confirmation? And how often does the MES confirm? I put a week of confirmations next to the real consumption; if the make-ready waste is not booked, we fix it there, not with extra counts.",
        "rubric": [
          "Asks how backflush works and on which quantity",
          "Asks whether make-ready waste and scrap are confirmed",
          "Looks for the cause in the confirmation instead of counting more"
        ]
      },
      "sayIt": "Explain to a controller in 60 seconds how a confirmation from the MES changes the stock in the ERP, and where it goes wrong.",
      "terms": [
        {
          "term": "Work order",
          "def": "The MES job for one line or machine in one shift, derived from the production order."
        },
        {
          "term": "Recipe",
          "def": "The set of machine settings for one product, such as temperatures, speeds and times."
        },
        {
          "term": "Confirmation",
          "def": "Message from MES to ERP with how many good and scrapped parts were made and how long it took."
        },
        {
          "term": "Goods receipt",
          "def": "Booking in the ERP that puts finished parts into stock."
        },
        {
          "term": "Backflush",
          "def": "Booking material out automatically from the bill of materials and the confirmed quantity."
        }
      ]
    },
    {
      "id": "eng.ot.handshake",
      "gist": "A cumulative counter survives a missed reading; the link must recognise rollover and reset, and a handshake prevents lost parts.",
      "title": "The link between machine and MES",
      "pre": [
        {
          "q": "The counter in a machine controller (PLC) counts up to 65,535 and then jumps to 0. At 10:00 it reads 65,000, at 11:00 300. An interface subtracts the first reading from the second and knows nothing of that jump. What comes out?",
          "options": [
            "An output of 835 parts in that hour",
            "A negative output, or an error message",
            "300 parts, because it starts again",
            "Nothing, the PLC reports the rollover to the MES itself"
          ],
          "answer": "A negative output, or an error message",
          "why": "300 − 65,000 is negative. An interface that does not know about rollover reports nonsense or skips the hour."
        }
      ],
      "parts": [
        {
          "id": "counter",
          "title": "Counters, rollover and reset",
          "teach": [
            "A lot goes wrong between PLC and MES in small things. Take the counter. A cumulative counter keeps going up: 10,000, 10,001, 10,002. The MES calculates output as the difference between two readings.\n\nThat is robust: if the MES misses a reading, the difference is still right at the next one. A counter that resets to zero after each reading loses parts when a reading is missed.",
            "A counter has a maximum. A 16-bit counter (16 bits, 2¹⁶ = 65,536 values) counts from 0 to 65,535 and then jumps to 0: the rollover. A signed counter, which also has negative values, jumps from 32,767 to −32,768; the idea is the same. A PLC restart can also reset the counter to 0.\n\nThe interface must recognise both: if the new reading is lower than the previous one, it is a rollover or a reset, not negative output."
          ],
          "why": [
            "A difference between two readings does not depend on how often you read. So a missed reading only delays the answer, it does not lose parts.",
            "A counter is a fixed number of bits, so it has a highest value and then wraps around. A restart or reset also sets it back, so a lower reading has more than one possible cause."
          ],
          "simpler": [
            "A pedometer keeps adding steps all day. Write down the number in the morning and in the evening, and the difference is the day’s walk. If you skip the note at lunchtime, the evening number minus the morning number still gives the right total.",
            "A gas meter has wheels that turn up to the highest digit and then roll back to the start. A bill that simply subtracts the new reading from the old would show negative use at that moment, which is nonsense."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "handshake",
          "title": "The handshake",
          "teach": [
            "For important events a handshake is used: an agreed question and answer. The PLC sets a bit “new part ready” with the data; the MES reads it and sets a bit “received”; only then does the PLC get ready for the next part.\n\nThat way no part is lost if the MES is briefly slow. Without a handshake the next part overwrites the previous one."
          ],
          "why": [
            "The PLC runs on its own rhythm and the MES on another. A confirmation in each direction makes the sender wait until the receiver really has the data before it moves on."
          ],
          "simpler": [
            "In a relay race the runner keeps hold of the baton until the next runner has clearly grabbed it. Only then does the runner let go, so the baton is never dropped between hands."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "time",
          "title": "Source time and quality",
          "teach": [
            "Every value should have a time. A source timestamp is the moment the PLC or sensor captured the value, not the moment it arrived. With delay or buffering (store-and-forward, keeping data and sending it later) the difference can be minutes.\n\nIn addition there should be a quality flag: a marker that says whether the value is good, uncertain or bad, for example because the sensor is broken.",
            "What you hear on the floor: “the MES counts fewer than the machine”. Often a missed reading with a resetting counter, a rollover, or test cycles the PLC counts anyway.\n\nSharp question for the integrator: “What does the interface do on a PLC restart, a rollover and a ten-minute network outage?” A good answer names the rule for each case."
          ],
          "why": [
            "A value is only useful if you know when it was true. The moment of capture stays correct however long the data waits on the way, while the arrival time depends on the network.",
            "Most gaps between machine and MES come from small things in the link, not from big faults. So the sharp question asks what the interface does in each awkward case, not whether it works on a good day."
          ],
          "simpler": [
            "A holiday photo shows the moment it was taken, not the moment you uploaded it from a café days later. A tag such as “blurry” tells you how far to trust it.",
            "A turnstile at a festival counts fewer visitors than the tickets sold. The cause is often a gate that was reset or a visitor who slipped in during the reset, not a lazy turnstile."
          ],
          "ask": [
            "r2",
            "r4",
            "c1"
          ]
        },
        {
          "id": "case",
          "title": "A drop in the reading",
          "example": {
            "kind": "faded",
            "text": "A 16-bit counter (0 to 65,535) on a press. Reading at 08:00: 65,200. At 09:00: 450. At 10:00: 1,650.\n\nFrom 09:00 to 10:00 is simple: 1,650 − 450 = 1,200 strokes. From 08:00 to 09:00 the new reading is lower than the old one: rollover or reset.",
            "ask": "How many strokes did the press make between 08:00 and 09:00 if it was a rollover, and how do you check it was not a restart after all?",
            "reveal": "With a rollover: from 65,200 to 65,535 and then to 0 is 65,536 − 65,200 = 336 steps, plus 450 after: 786 strokes. That is plausible but lower than the next hour’s 1,200, so also look for a stop in that hour.\n\nCheck: look in the alarm log or the historian whether the PLC restarted around that time. With a restart the counter would count from 0 and the strokes before the restart are unknown. A good interface records both cases instead of guessing."
          },
          "ask": [
            "r0"
          ]
        }
      ],
      "said": "What the integrator says: “We read the cumulative counter with a source timestamp. On a drop we flag rollover or reset, we never calculate negative.”",
      "recall": [
        {
          "q": "A counter on a machine keeps going up and starts again at zero only after 65,535. An hour ago it read 9,000, now 12. What is the most likely cause?",
          "options": [
            "The counter was full and started again from zero",
            "The machine ran backwards for a while",
            "The controller restarted or the counter was reset",
            "The customer sent products back"
          ],
          "answer": "The controller restarted or the counter was reset",
          "why": "At 9,000 the counter was far from full, so it did not go round by itself. Someone or something reset it, a restart of the controller for example. The 12 parts since then are right. How many were made just before the restart, you do not know for sure."
        },
        {
          "q": "An interface reads every minute how many parts a machine made. Counter 1 simply keeps running, like a car’s odometer. Counter 2 jumps back to zero after each minute. The connection fails once. Why is counter 1 better then?",
          "options": [
            "The missed parts are still in the next reading",
            "Counter 1 counts faster, because it need not wait",
            "Counter 1 cannot fill up, however long the machine runs",
            "Counter 1 needs less traffic between machine and system"
          ],
          "answer": "The missed parts are still in the next reading",
          "why": "If counter 1 stood at 500 and two minutes later at 540, that is 40 parts, even if you miss the reading in between. Counter 2 has been reset by then, so the parts of the missed minute are gone. A running counter is called cumulative; it too starts from zero again some day."
        },
        {
          "q": "The network is down for ten minutes. After that the production system (MES) still gets the reading of 10:00. At which time does it belong in the graph?",
          "options": [
            "The time at which the MES stored it",
            "The time at which an operator confirmed it",
            "The time at which the sensor captured it",
            "The time at which the network worked again"
          ],
          "answer": "The time at which the sensor captured it",
          "why": "That time is called the source timestamp. If you take the arrival time, the machine seems to have stopped ten minutes later than it really did. The clocks of the controller (PLC) and the MES must then run in step, though."
        },
        {
          "q": "A machine controller (PLC) sends the data of each part made to the production system (MES). It sends the next set once receipt is confirmed. What does such a handshake prevent?",
          "options": [
            "Someone reaching the controller without a password",
            "The MES and the controller updating a counter at once",
            "The machine running faster than the recipe allows",
            "Data being lost when the MES is briefly slow"
          ],
          "answer": "Data being lost when the MES is briefly slow",
          "why": "A handshake works like a receipt. The controller leaves the data in place until the MES says: I have them. Only then come the next ones. Without that answer it overwrites the data while the MES is still busy, and a part is missing from your figures."
        },
        {
          "q": "A sensor sends a value to the production system (MES). It carries a mark: “bad”, so the value cannot be trusted. What should the system do with it?",
          "options": [
            "Keep it, but leave it out of the calculations",
            "Throw it away, so it does not spoil the figures",
            "Replace it with the average of the last values",
            "Count it, and show the mark in the report"
          ],
          "answer": "Keep it, but leave it out of the calculations",
          "why": "Such a mark is called a quality flag: it tells you whether to trust a value. A bad value must not count, not even with a mark in the report, because then the total is wrong. If you throw it away, you can no longer see later that something was wrong with the sensor."
        }
      ],
      "practice": [
        {
          "q": "A machine controller (PLC) passes each finished part to the production system (MES). They agree that no part may get lost. Put the steps in order.",
          "kind": "order",
          "items": [
            "The PLC puts the data of the part ready and reports it",
            "The MES sees that report and reads the data",
            "The MES confirms that it has read the data",
            "The PLC sees the confirmation and puts the next part ready"
          ],
          "why": "The PLC may only overwrite the data once it is certain that the MES has it. If it did not wait for the confirmation, a part would get lost as soon as the MES is slow for a moment. This back-and-forth is called a handshake."
        },
        {
          "q": "An interface takes counts and readings from a machine controller. What does a good interface do in each situation?",
          "kind": "match",
          "pairs": [
            [
              "A counter reading lower than the one before",
              "Treat it as a rollover or reset"
            ],
            [
              "A value from a broken sensor",
              "Give it a quality flag of bad"
            ],
            [
              "A network outage of ten minutes",
              "Buffer the data and send it later with its source time"
            ]
          ],
          "why": "A counter cannot really run backwards, so a lower reading means it started again. A broken sensor still gives a number, but it must not count: hence the flag. And what was measured during an outage you want to see at the moment it happened, not when it arrived."
        }
      ],
      "situation": {
        "scene": "At a car parts maker the MES on line 5 counts 1 to 2% fewer parts than the PLC every week. The integrator says it is “within tolerance”. The quality manager is worried: in a recall every part must be traceable.",
        "ask": "What do you ask the integrator, and what do you propose?",
        "model": "I ask how the interface counts: a cumulative counter or one that resets after each reading? What happens on a rollover, a PLC restart and a network outage? And is there a handshake per part, so the MES confirms every part? For traceability 1 to 2% loss is not acceptable. I propose logging every deviation with its time for a week and putting that next to the alarm log.",
        "rubric": [
          "Asks about the counter type and behaviour on rollover, restart and outage",
          "Asks about a handshake per part for traceability",
          "Proposes logging deviations with a time and explaining them"
        ]
      },
      "sayIt": "Explain to a production manager in 60 seconds why the MES sometimes counts fewer than the machine, and what a good interface does about it.",
      "terms": [
        {
          "term": "Cumulative counter",
          "def": "A counter that keeps going up; output is the difference between two readings."
        },
        {
          "term": "Rollover",
          "def": "A counter reaching its maximum and jumping back to 0, such as a 16-bit counter after 65,535."
        },
        {
          "term": "Handshake",
          "def": "An agreed question and answer between PLC and MES, so that no data is lost."
        },
        {
          "term": "Source timestamp",
          "def": "The moment the PLC or sensor captured a value, not the moment it arrived."
        },
        {
          "term": "Quality flag",
          "def": "A marker on a value that says whether it is good, uncertain or bad."
        }
      ]
    },
    {
      "id": "eng.ot.integration",
      "gist": "A MES-ERP interface needs a system of record, a level of detail, a plan for failures and an owner; reconciliation shows whether it fails silently.",
      "title": "Judging an MES–ERP interface",
      "pre": [
        {
          "lintOk": "Trusting the system closest to the machine is the usual reflex; the lesson shows that each system counts something else.",
          "q": "For the same order the machine controller (PLC) counts 10,240 parts, the production system (MES) 10,160 and the business system (ERP) 9,700. Which system is right?",
          "options": [
            "The PLC, because it is closest to the machine",
            "The ERP, because it is the official record",
            "The MES, because it sits in the middle",
            "All three can be right for their own purpose"
          ],
          "answer": "All three can be right for their own purpose",
          "why": "The PLC counts cycles, the MES good and bad parts, the ERP what has been booked so far. You must explain the differences, not polish them away."
        }
      ],
      "parts": [
        {
          "id": "record",
          "title": "Who leads, how much detail",
          "teach": [
            "Every interface raises the question: which system leads? The system of record for a piece of data is the system where it officially arises and is changed. The others read a copy.\n\nCommon: the ERP leads for parts, bills of materials, routings and orders. The MES for actual times, scrap and which batch went into which product. The PLC for the current settings and counters.",
            "Granularity is the level of detail at which you exchange data: per part, per shift or per order. The ERP usually wants to hear per order or per shift what was made; every part separately makes it slow and cluttered. The MES, on the other hand, does want to know per part or per minute what happens at the PLC.\n\nChoose deliberately per flow, and write down why."
          ],
          "why": [
            "When two systems hold the same fact, one of them has to be allowed to change it. The system where a fact is created is the natural owner, so copies in other systems are read-only.",
            "Detail costs capacity: every extra message has to be sent, stored and checked. The right level is the finest one the receiver can really use, so what each side needs decides it."
          ],
          "simpler": [
            "A population register holds the official address of every resident. The bank, the dentist and the tax office carry a copy. If a copy is wrong you change the register, not the copy.",
            "A marathon gives the newspaper a finishing time and nothing more. The runner’s watch records every step. The newspaper would drown in steps, and the runner would learn nothing from a finishing time alone."
          ],
          "ask": [
            "r1",
            "r2"
          ]
        },
        {
          "id": "failure",
          "title": "Outage, queue and reconciliation",
          "teach": [
            "Also ask what happens in an outage. If the ERP is down, the MES must keep confirmations and send them later, without sending them twice. If the MES is down, the floor needs a paper or local fallback, and someone to enter it afterwards.\n\nMessages that get stuck belong in an error queue: a list where each failed message waits until someone retries or fixes it. Someone must check that list every day.",
            "Reconciliation is regularly comparing the same numbers in two systems and explaining the differences. For example every morning: good parts per order in the MES against the ERP.\n\nA small, explained difference is normal, such as the last shift not yet confirmed. A growing, unexplained difference is an interface failing silently."
          ],
          "why": [
            "Systems go down at times, and a message sent while one is down must be neither lost nor sent twice. So a plan is needed for what is kept, where it waits and who looks at it.",
            "Two systems that should agree can drift apart without any alarm. Comparing the same numbers on a schedule is the only way to see the drift while it is still small."
          ],
          "simpler": [
            "At a station, items left behind go into a lost-property box. If nobody empties the box and looks at what is in it, the owners never get their things back and the pile grows.",
            "At the end of the evening a cinema compares the tickets sold with the people in the seats. A small gap for a late arrival is fine. A gap that grows week after week means something is wrong at the entrance."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "owner",
          "title": "The interface owner",
          "teach": [
            "Every interface needs an interface owner: one person or team responsible for it working, for picking up errors and for agreeing changes. Without an owner, IT points to the MES supplier and the supplier to the SAP partner.\n\nSharp question in every project: “Who does the operator call at three in the morning when the confirmation gets stuck, and who does that person call?”"
          ],
          "why": [
            "When something stops at the border between two systems, each side can say the fault is on the other side. A named owner removes that argument, because someone is answerable for the whole path."
          ],
          "simpler": [
            "An elevator has an emergency button that rings in a control room. If nobody is named to pick up, the people inside wait and each company points at another. A named person on duty ends that."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "case",
          "title": "A week on line 2",
          "example": {
            "kind": "faded",
            "text": "Reconciliation over one week on line 2. The PLC counted 10,240 cycles. The MES recorded 9,980 good and 180 scrap: 10,160 together. The ERP has booked 9,700 good parts.\n\nThe operators run a few test cycles at every shift change. Sunday’s night shift is only confirmed on Monday morning. The error queue holds two messages with 0 parts in total.",
            "ask": "Explain both differences: PLC against MES, and MES against ERP. Which difference calls for action?",
            "reveal": "PLC against MES: 10,240 − 10,160 = 80 cycles. That fits test cycles at the shift changes, which the PLC counts and the MES does not see as product. Check the number of changes times the test cycles per change.\n\nMES against ERP: 9,980 − 9,700 = 280 good parts. That fits Sunday’s night shift not yet confirmed. If it is in the ERP by Monday afternoon, everything is explained. If the difference is still there then, the interface is failing silently and the interface owner must find out why."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What the SAP consultant says: “The ERP calculates with what is confirmed. If the MES sends nothing, I can book nothing.”",
      "recall": [
        {
          "q": "In a plant the production system (MES) reports to the business system (ERP) what has been made. Either system can fail, and messages can get stuck. What belongs in a plan for that? Select all that apply.",
          "kind": "all",
          "options": [
            "The MES sends the parts it makes to the ERP one by one",
            "If the ERP is down, the MES keeps the messages for later",
            "If items in the ERP differ, the MES changes them there",
            "If the MES is down, the floor carries on with paper",
            "Someone checks daily which messages have got stuck"
          ],
          "answers": [
            "If the ERP is down, the MES keeps the messages for later",
            "If the MES is down, the floor carries on with paper",
            "Someone checks daily which messages have got stuck"
          ],
          "why": "That way nothing gets lost and the floor can keep working. The list of stuck messages is called an error queue: if nobody looks at it, the systems drift apart unnoticed. Reporting every part separately gives many more messages that can get stuck. You change item data in one system, usually the ERP. Otherwise nobody knows which are right."
        },
        {
          "q": "The bill of materials (which materials) and the routing (which operations) of a product are stored in more than one system. In which system should you usually make a change, so that the rest follows?",
          "options": [
            "In the ERP, the business system",
            "In the MES, the production system",
            "In the PLC, which carries out the orders",
            "In the historian, with the order’s readings"
          ],
          "answer": "In the ERP, the business system",
          "why": "Purchasing, cost price and planning calculate with this data, and they live in the ERP. The MES gets a copy with the order. If you change only that copy, purchasing still buys from the old bill of materials and nobody knows which one is right."
        },
        {
          hint: 'Ask what the ERP plans and books with. Does it need every single part for that?',
          "lintOk": "An hourly figure is what production steers on, so it tempts; the ERP needs it per order or shift.",
          "q": "The production system (MES) reports to the business system (ERP) what has been made. When does the ERP usually want to hear that?",
          "options": [
            "Per part, straight after the cycle",
            "Per order or per shift of the line",
            "Per hour, for the production meeting",
            "Per quarter, at the quarter-end close"
          ],
          "answer": "Per order or per shift of the line",
          "why": "The ERP deals with stock, planning and money. For that it has to know what was made per order or shift, not every second what comes off the line. Reporting per piece gives thousands of bookings nobody uses. If you wait a quarter, the company plans with stock figures that are wrong."
        },
        {
          "lintOk": "Owner sounds like the person who collects wishes; that is a product owner, not the one who watches the interface.",
          "q": "The production system (MES) and the order system (ERP) exchange messages through an interface. That interface has an owner. What is the owner’s main task?",
          "options": [
            "Writing and testing the interface software personally",
            "Collecting the users’ wishes for the production system",
            "Keeping the interface working and handling errors",
            "Choosing which system is right when the numbers differ"
          ],
          "answer": "Keeping the interface working and handling errors",
          "why": "A connection can stop silently: both systems still work, but the messages do not arrive. Without an owner nobody notices, or IT and the two suppliers point at each other. The owner arranges for someone to fix an error. If the numbers differ, the owner has someone find out why, rather than picking one of them."
        },
        {
          "q": "Every morning you compare the numbers in the production system with those in the business system. Today four lines differ. Which difference do you look into first?",
          "options": [
            "60 pieces, because the night shift has not been confirmed yet",
            "40 pieces, because line 3 confirms the late shift at ten o’clock",
            "25 pieces, as many as were tested at the shift change",
            "12 pieces; it was 4, then 8 yesterday, and nobody knows why"
          ],
          "answer": "12 pieces; it was 4, then 8 yesterday, and nobody knows why",
          "why": "The three larger differences have an explanation: they clear up or are known. A small difference that grows daily and that nobody can explain points to an interface that loses messages without an error. If you wait, your stock and your planning get less and less right."
        }
      ],
      "practice": [
        {
          "q": "Two systems, the production system and the business system, send each other messages day and night. Three things can go wrong. Which agreement catches which problem?",
          "kind": "match",
          "pairs": [
            [
              "Messages stuck between the systems",
              "An error queue that is checked every day"
            ],
            [
              "Numbers drifting apart without a signal",
              "A reconciliation with a limit for action"
            ],
            [
              "Nobody picks up when the link breaks at night",
              "A named interface owner"
            ]
          ],
          "why": "An error queue helps only if someone looks at it, otherwise the messages pile up. Figures can also drift apart without an error message; you see that only when you put them side by side. And if something breaks at night, it must be clear beforehand whom to call."
        }
      ],
      "situation": {
        "scene": "An MES–ERP interface at a cosmetics maker goes live in three weeks. In the steering group you ask who will run the interface after go-live. The IT manager says “the supplier”; the supplier says “we only deliver the software”.",
        "ask": "What do you propose so that the interface does not fail silently after go-live?",
        "model": "I propose we fix three things before go-live. One interface owner inside the company, with the supplier as second line. An error queue that is checked every morning. And a daily reconciliation of good parts per order between MES and ERP, with a threshold above which the owner acts. We put that in the go-live criteria.",
        "rubric": [
          "Names one interface owner with the supplier as second line",
          "Arranges an error queue that is checked daily",
          "Puts a daily reconciliation with an action threshold into the go-live criteria"
        ]
      },
      "sayIt": "Explain to a steering group in 60 seconds which three agreements keep an MES–ERP interface reliable after go-live.",
      "terms": [
        {
          "term": "System of record",
          "def": "The system where a piece of data officially arises and is changed."
        },
        {
          "term": "Granularity",
          "def": "The level of detail of an exchange: per part, per shift or per order."
        },
        {
          "term": "Reconciliation",
          "def": "Regularly comparing the same numbers in two systems and explaining the differences."
        },
        {
          "term": "Interface owner",
          "def": "The person or team responsible for an interface working and for errors being handled."
        }
      ]
    },
    {
      "id": "eng.ot.historian",
      "gist": "A historian stores value, timestamp and quality per tag; a deadband saves storage, but filtering too wide can remove a short spike.",
      "title": "Tags and the historian",
      "pre": [
        {
          "q": "A plant keeps its readings in a special database, the historian. One temperature barely changes all shift, but it is stored every second. What is the result?",
          "options": [
            "The database keeps thousands of almost identical values",
            "The temperature is controlled much more accurately because of it",
            "The database has to back up its data more often",
            "The operator sees the value later on the screen"
          ],
          "answer": "The database keeps thousands of almost identical values",
          "why": "One value per second is 86,400 a day, even when nothing happens. That takes space and makes searching slower, without telling you anything extra. That is why you often set a threshold: a value is kept only when it has changed enough."
        }
      ],
      "parts": [
        {
          "id": "tag",
          "title": "Tags and the historian",
          "teach": [
            "A tag is one named measurement or status from the control system: the temperature of zone 3, the counter of press 2, the status “running”. A mid-sized plant has thousands to tens of thousands of them.\n\nEach stored value of a tag has three parts: the value, the time and a quality (good or not). Without time and quality, a value is worth little in an analysis.",
            "A historian is a database built to store tag values with timestamps for years and return them quickly as a trend. Well-known names are AVEVA PI (formerly OSIsoft PI), Ignition with a historian module, and Canary; such names are examples, not advice.\n\nAn ordinary database can do it too, but it runs into limits at millions of values a day."
          ],
          "why": [
            "Analysis needs to know what was measured, when, and whether to trust it. A tag names the measurement, and the value, time and quality make each stored point usable on its own.",
            "A historian is built for one pattern: values with a time that are written constantly and read back as a curve. A general database is built for many jobs, so it struggles when the volume gets very large."
          ],
          "simpler": [
            "A bird-watcher’s notebook gives each line the name of the bird, the time of the sighting and a note on whether the view was clear or doubtful. A line without the time or the note is worth little later.",
            "A seismograph draws a line on a paper roll that keeps turning for years. You can pull out any day and see its shape at a glance. A box of loose notes would hold the same facts but be slow to search."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "interval",
          "title": "Interval and deadband",
          "teach": [
            "The sample interval is how often a value is read: every second, every ten seconds, every minute. Rule of thumb: choose it by the speed of the process. An oven wall changes in minutes, a pressure spike in milliseconds.\n\nIt adds up fast: 400 tags read every second give about 35 million values a day.",
            "That is why historians do not store everything. A deadband is a threshold: a new value is only kept if it differs from the last stored value by more than a set amount, for example 0.5 °C. This is also called report by exception: only report when something changes.\n\nCompression goes further: the historian keeps only the points needed to redraw the line within an error margin. The best-known algorithm is called swinging door."
          ],
          "why": [
            "Reading too slowly misses what happens fast, and reading too fast fills storage with nothing new. The speed of the process is the fair guide for the interval.",
            "Most readings repeat the one before. A threshold drops the repeats, and a curve fit keeps just enough points to redraw the line, so storage shrinks without losing the shape."
          ],
          "simpler": [
            "A film of a hummingbird needs a flood of pictures to catch each wing beat. A film of a glacier needs a picture a day. You choose by how fast the subject moves.",
            "A hiking app saves your position only when you have moved far enough from the previously saved point. Standing still adds nothing; walking down the path adds points where the path bends."
          ],
          "ask": [
            "r1",
            "r4"
          ]
        },
        {
          "id": "spike",
          "model": {
            "id": "eng.ot.historian.spike",
            "after": 0
          },
          "title": "How hard to compress",
          "teach": [
            "What experts debate: how hard to compress. Too loose and you miss a short spike behind a quality problem; too tight and storage grows fast.\n\nTypical mistake: the supplier’s default settings never reviewed, so an important pressure is stored only once a minute. Sharp question: “Which tags do we need for quality analysis, and with what deadband are they stored?”"
          ],
          "why": [
            "A short spike is a rare event with a large effect. With a loose filter it vanishes and the quality problem leaves no trace; with a tight filter storage grows. What you want to find sets the balance."
          ],
          "simpler": [
            "A museum camera that records only big movements saves a lot of space. If the setting is so high that a quick hand at a display case is ignored, the very moment you needed is missing."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "case",
          "title": "A brewery with 400 tags",
          "example": {
            "kind": "worked",
            "text": "A brewery wants 400 tags from the brewhouse in the historian, read every second.\n\nStep 1: values per day without a filter: about 35 million. Step 2: most tags are temperatures and levels that change slowly. With a deadband, the supplier’s trial leaves about 10%: some 3.5 million a day. Step 3: the three pressure tags of the filtration get no deadband, because a short spike there is exactly what quality wants to see. Step 4: record the interval and deadband per group of tags, with the reason."
          },
          "ask": [
            "r0"
          ]
        }
      ],
      "said": "What the process engineer says: “I want that pressure raw. Compress the tank temperatures by all means, nothing happens fast there anyway.”",
      "recall": [
        {
          "q": "A database of machine readings is filling up: an oven temperature that hardly changes is stored every second. How do you get fewer values into it? Select all that apply.",
          "kind": "all",
          "options": [
            "Store a value only when it differs by more than 0.5 °C",
            "Read the oven twice per second",
            "Leave out points that lie on a straight line",
            "Store with the value whether the sensor worked well",
            "Let the controller report when something changes"
          ],
          "answers": [
            "Store a value only when it differs by more than 0.5 °C",
            "Leave out points that lie on a straight line",
            "Let the controller report when something changes"
          ],
          "why": "Three of these ideas skip what tells you nothing new. They are called deadband (a threshold), compression and report by exception (report only on a change). Reading more often gives more values instead. Storing whether the sensor worked well is useful, but does not save a single value. Every second means noting “still warm” 31 million times a year."
        },
        {
          hint: 'A steady temperature still wobbles a little. What would you rather not do with those small wobbles?',
          "q": "The temperature of an oven keeps wobbling a little. For storage a threshold has been set, a “deadband” of 0.5 °C. What happens to a new reading that is 0.1 °C higher?",
          "options": [
            "It raises an alarm, because the temperature may not differ",
            "It is measured once more half a second later",
            "It makes the controller set the oven a little lower",
            "It is not stored, because the difference is too small"
          ],
          "answer": "It is not stored, because the difference is too small",
          "why": "The last stored value stands until the temperature is more than 0.5 °C away from it. That saves a lot of storage, because most wobbles mean nothing. The drawback: you will not find a small real change later either. The oven itself notices nothing."
        },
        {
          "lintOk": "Minimum, maximum and average appear in every trend; they are calculated and do not belong to one stored value.",
          "q": "A database keeps readings for years, for example the temperature of an oven. Later you want to make a graph and know whether you can trust it. Which three things must then be stored with each reading?",
          "options": [
            "The name of the oven, the unit and the supplier",
            "The lowest, the highest and the average temperature",
            "The temperature, the time and whether the reading was reliable",
            "The order, the product and the operator at that moment"
          ],
          "answer": "The temperature, the time and whether the reading was reliable",
          "why": "Without a time you cannot draw a graph. And without a quality mark you cannot see that 0 °C came from a broken sensor. The name and the unit are needed too, but you record those once, not with each reading."
        },
        {
          "q": "With a deadband you do not store small changes. Why do you often set none, or only a small one, on an important pressure measurement in a quality process?",
          "options": [
            "The standard says pressure tags may never be compressed",
            "A short spike is exactly what you look for in a problem",
            "Otherwise the historian forgets the unit of the tag",
            "Otherwise the PLC can no longer control the pressure well"
          ],
          "answer": "A short spike is exactly what you look for in a problem",
          "why": "Filtering too loosely can remove the brief deviation that explains a quality problem."
        },
        {
          "q": "A factory stores four measurements in a database. For each measurement you set how often it is read. Which one has to be read most often?",
          "options": [
            "The temperature of an oven, because it determines the product",
            "The pressure in a pipe where a valve suddenly slams shut",
            "The level in a large tank, because it must not overflow",
            "The outside temperature, because it changes during the day"
          ],
          "answer": "The pressure in a pipe where a valve suddenly slams shut",
          "why": "Choose the interval by how fast something changes, not by how important it is. A pressure spike lasts milliseconds: read it once a minute and you do not see it. An oven and a large tank change slowly, so with a few readings a minute you miss nothing there."
        }
      ],
      "practice": [
        {
          "q": "You talk with the technical department about storing machine readings. What does each term mean?",
          "kind": "match",
          "pairs": [
            [
              "Tag",
              "One named measurement or status from the control system"
            ],
            [
              "Historian",
              "A database that keeps tag values with timestamps for years"
            ],
            [
              "Sample interval",
              "How often a value is read"
            ],
            [
              "Deadband",
              "How much a value must change before it is stored"
            ]
          ],
          "why": "Take an oven temperature. The tag is the name of that reading, so you can find it again. The sample interval says you look every second, for example. The deadband says you keep only what has changed enough. The historian stores the result, so you can still look back months later."
        }
      ],
      "situation": {
        "scene": "At a pharmaceutical company quality is looking for the cause of a rejected batch. In the historian the filling machine’s pressure is a flat line. The operator is sure there was a pressure dip that night.",
        "ask": "What do you ask the historian administrator?",
        "model": "I ask at what sample interval and with what deadband or compression that pressure tag is stored. If it is stored every minute or with a wide deadband, a dip of a few seconds cannot be in it. Then we check whether the PLC or the SCADA alarm log did catch the dip. And I propose resetting the critical tags of the filling process, with quality deciding which ones those are.",
        "rubric": [
          "Asks about the sample interval, deadband and compression of the tag",
          "Looks for the dip in another source, such as the alarm log",
          "Proposes resetting critical tags together with quality"
        ]
      },
      "sayIt": "Explain to a quality manager in 60 seconds what a historian stores and why a short spike is sometimes missing from it.",
      "terms": [
        {
          "term": "Tag",
          "def": "One named measurement or status from the control system, such as the temperature of zone 3."
        },
        {
          "term": "Historian",
          "def": "A database that stores tag values with timestamps for years and returns them quickly as a trend."
        },
        {
          "term": "Sample interval",
          "def": "How often a value is read, for example every second or every minute."
        },
        {
          "term": "Deadband",
          "def": "A threshold: a new value is only stored if it differs enough from the last stored value."
        },
        {
          "term": "Compression",
          "def": "Keeping only the points needed to redraw the line within an error margin."
        }
      ]
    },
    {
      "id": "eng.ot.opcua",
      "gist": "OPC UA gives machine data meaning through an information model of names, units and relations; a companion specification makes machines of one kind look alike.",
      "title": "OPC UA: machine data with meaning",
      "pre": [
        {
          "q": "For the interface a machine builder supplies a list of memory locations: “register 40001 = counter, register 40002 = status”. What is mainly missing?",
          "options": [
            "A faster network cable from the cabinet to the machine",
            "An encrypted connection between the machine and the MES",
            "Meaning: unit, range and what the codes stand for",
            "A list of the machine’s alarms"
          ],
          "answer": "Meaning: unit, range and what the codes stand for",
          "why": "Bare registers are numbers without explanation. Every interface then has to work out by hand what 3 or 7 means."
        }
      ],
      "parts": [
        {
          "id": "model",
          "title": "Client, server, model",
          "teach": [
            "OPC UA (Open Platform Communications Unified Architecture) is an open standard for reading and writing machine data, also published as IEC 62541. The first parts appeared in 2006. After two years of trying it out, the OPC Foundation released the final version in 2008. Its predecessor, OPC Classic from the 1990s, only worked on Windows; OPC UA works on any platform.\n\nThe default port is 4840: a port is a numbered entry on a computer where a service listens for connections.",
            "OPC UA works with a client and a server. The OPC server runs in the PLC, the machine or a gateway and offers the data. A client, such as the MES or SCADA, connects and asks for what it needs.\n\nThe server shows not a bare list but an information model: a tree of objects with names, units and relations, for example Machine → Injection unit → Temperature zone 1 in °C. A client can browse that tree."
          ],
          "why": [
            "An open standard works across brands and operating systems, so a plant is not tied to one vendor. That is why it replaced OPC Classic, which only ran on Windows.",
            "A client has to know what a number means before it can use it. An information model puts names, units and relations next to the values, so the client can browse instead of guess."
          ],
          "simpler": [
            "A travel adapter fits sockets in every country, where an old plug only fitted at home. You carry an adapter and stop worrying about which country you are in.",
            "A menu in a restaurant has dish names, short descriptions and prices. A list that only says “dish A, dish B” would make every guest guess what arrives at the table."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "safe",
          "title": "Subscriptions and security",
          "teach": [
            "Instead of asking again and again (polling), a client can take a subscription: the server reports by itself when a value changes. That saves network traffic and you miss less.\n\nSecurity is built in: connections can be signed and encrypted, and client and server recognise each other with a certificate, a digital proof of identity. Those certificates expire; that is a known cause of interfaces that suddenly stop."
          ],
          "why": [
            "Asking again and again wastes traffic and still misses changes between two questions. A subscription lets the server speak up only when something changes, and certificates make sure it speaks to the right client."
          ],
          "simpler": [
            "A magazine subscription brings the new issue to you when it appears, so you stop walking to the kiosk to ask. To get it delivered you show a membership card, and the card runs out on a date."
          ],
          "ask": [
            "r2",
            "r3",
            "c0"
          ]
        },
        {
          "id": "companion",
          "model": {
            "id": "eng.ot.opcua.companion",
            "after": 1
          },
          "title": "Agreed models and buying",
          "teach": [
            "An information model per machine only half helps if every builder does it differently. A companion specification is an agreed model for one kind of machine. Examples: EUROMAP 77 for injection moulding machines, umati for machine tools, and PackML for packaging lines.\n\nIf the builder delivers to such a specification, every machine of that kind looks the same to the MES.",
            "What you hear: “the machine has OPC UA” still means little. It can be a full model or a few loose values, secured or not.\n\nTypical mistake: security switched off during commissioning and never switched back on. Sharp question for the machine builder: “Which companion specification do you follow, which values are in it, and does the connection run signed and encrypted?”"
          ],
          "why": [
            "A model per machine only helps if two machines of one kind use the same one. A companion specification is that agreement, so the MES can treat machines of one kind the same.",
            "A claim like “has OPC UA” says little about how much is built in. The useful questions are about which model, which values and how the link is protected."
          ],
          "simpler": [
            "Office paper has an agreed size, so every printer, folder and drawer in any office takes it without fuss. Machines that follow an agreed model fit into any MES in the same way.",
            "A watch labelled waterproof can mean a splash or a deep dive. A garden shed “has a lock”, but nobody says whether the lock is shut. Ask what the label really covers."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "case",
          "title": "Three injection moulding machines",
          "example": {
            "kind": "worked",
            "text": "A plastics processor buys three injection moulding machines from two brands and wants to connect them to the MES.\n\nStep 1: require OPC UA to EUROMAP 77 in the quotation. Step 2: at handover the integrator browses the information model with an OPC UA client and checks that cycle counter, status, order and mould are in it. Step 3: the MES takes a subscription on those values instead of asking every second. Step 4: the connection runs signed and encrypted; the certificates get an expiry date in the maintenance plan. Step 5: the machines of both brands look the same in the MES."
          },
          "ask": [
            "r4",
            "c1"
          ]
        }
      ],
      "said": "What the integrator says: “If the builder supplies EUROMAP 77, I’m done in a day. With loose registers I spend a week puzzling.”",
      "recall": [
        {
          hint: 'Picture a list with nothing but numbers. What else do you need to know before you can use it?',
          "q": "OPC UA is a standard by which machines share data. One part of it is the information model. What does that add to a bare list of values?",
          "options": [
            "A faster connection than plain Ethernet can deliver",
            "Names, units and relations, so meaning",
            "An archive of the values of the past month",
            "An encryption of the values so nobody can read them"
          ],
          "answer": "Names, units and relations, so meaning",
          "why": "The client sees not just 213, but “temperature zone 1 in °C” and where it belongs."
        },
        {
          hint: 'The base standard cannot know what is special about a moulding machine or a robot. What is then still missing?',
          "q": "Machines share data through the OPC UA standard. Yet each builder of injection moulding machines names its values differently. For that there is a “companion specification”. What is it?",
          "options": [
            "An agreement on names and layout for one kind of machine",
            "A second server that runs alongside the first as a spare",
            "A maintenance contract between plant and machine builder",
            "A manual for the operator at the machine"
          ],
          "answer": "An agreement on names and layout for one kind of machine",
          "why": "The base standard settles how data travel, but not what you call the mould temperature. For injection moulding that is in EUROMAP 77. If two builders keep to it, you can read their machines in the same way. So ask for it when buying."
        },
        {
          "q": "A machine and the production system have exchanged data securely for months through OPC UA, a standard for machine data. Today they refuse the connection. Nobody changed anything and the network works. What do you check first?",
          "options": [
            "Whether the machine sends too much data at once",
            "Whether the password of the production system is still right",
            "Whether a digital certificate has expired by now",
            "Whether there is a newer version of OPC UA by now"
          ],
          "answer": "Whether a digital certificate has expired by now",
          "why": "With a certificate the two prove to each other who they are. It is valid until a fixed date, like a passport. After that they refuse the connection, even though nothing changed. So put that date in the maintenance plan. A new version of the standard leaves an existing connection working."
        },
        {
          hint: 'Compare asking every minute whether there is mail with having a doorbell. What difference does it make?',
          "q": "A system gets machine data through OPC UA. It can keep asking (polling) or take a subscription. What is the advantage of a subscription?",
          "options": [
            "The client then needs no certificate or password",
            "The data is then booked into the ERP automatically at once",
            "The machine can then work without a PLC as well",
            "The server reports changes itself, with less traffic"
          ],
          "answer": "The server reports changes itself, with less traffic",
          "why": "If you keep asking, you mostly get the same answer, and when something happens between two questions you hear it later. With a subscription the machine side sends a message only when something changes. Security with certificates is still needed."
        },
        {
          "q": "A new machine must send data to the production system, but the secured connection does not work. The technician switches security off “until tomorrow”, and then it works. What usually goes wrong next?",
          "options": [
            "After that the machine sends wrong quantities",
            "The connection drops out a few times a day",
            "The supplier no longer gives a guarantee on the machine",
            "It stays like that, as it works and nobody looks at it"
          ],
          "answer": "It stays like that, as it works and nobody looks at it",
          "why": "The machine runs, everyone is happy and tomorrow there is other work. So a computer on the network can read along or even change values, and you do not see that on the machine. So put on the handover list that security is back on, and have someone check it."
        }
      ],
      "practice": [
        {
          "q": "The production system fetches the temperature from a machine through the OPC UA standard. A technician mentions four words along the way. What does each mean?",
          "kind": "match",
          "pairs": [
            [
              "Client",
              "The side that asks for data, such as the MES or SCADA"
            ],
            [
              "Server",
              "The side in the PLC, machine or gateway that offers the data"
            ],
            [
              "Information model",
              "A tree of objects with names, units and relations"
            ],
            [
              "Certificate",
              "A digital proof of identity for client and server"
            ]
          ],
          "why": "The MES (client) asks, the machine (server) answers. A bare number such as 213 means nothing; the information model tells you it is the temperature of zone 1 in degrees. The certificate prevents an unknown device from posing as the MES."
        },
        {
          "q": "Machines often share data through the OPC UA standard. What is built into it? Select all that apply.",
          "kind": "all",
          "options": [
            "Signed and encrypted connections",
            "A price list of machine builders",
            "Certificates for client and server",
            "Subscriptions that report changes",
            "An information model with names and units"
          ],
          "answers": [
            "Signed and encrypted connections",
            "Certificates for client and server",
            "Subscriptions that report changes",
            "An information model with names and units"
          ],
          "why": "OPC UA is more than a cable with numbers. The machine does not just send 72, but also that it is a temperature in °C. With certificates both sides know who they are talking to, and the connection is encrypted. With a subscription you only get a message when something changes. Prices have no place in such a standard."
        }
      ],
      "situation": {
        "scene": "A food company is buying a new packaging line. The quotation only says “OPC UA interface present”. In two months the line must be connected to the MES.",
        "ask": "What do you have tightened in the contract before it is signed?",
        "model": "I have it stated that the line delivers OPC UA to PackML or another agreed companion specification, with a list of the values that must at least be in it: status, counters, downtime reasons and order. The connection must work signed and encrypted. And at handover our integrator tests with a client that everything is there, before we make the final payment.",
        "rubric": [
          "Requires a companion specification instead of just “OPC UA”",
          "Fixes a list of minimum values and the security",
          "Links a test at handover to the payment"
        ]
      },
      "sayIt": "Explain to a buyer in 60 seconds why “the machine has OPC UA” in a quotation is not enough.",
      "terms": [
        {
          "term": "OPC UA",
          "def": "Open standard (IEC 62541) for reading and writing machine data, with meaning and security."
        },
        {
          "term": "OPC server",
          "def": "Software in the PLC, machine or gateway that offers the data to clients over OPC UA."
        },
        {
          "term": "Information model",
          "def": "A tree of objects with names, units and relations that gives data its meaning."
        },
        {
          "term": "Subscription",
          "def": "The server reports by itself when a value changes, instead of being asked again and again."
        },
        {
          "term": "Certificate",
          "def": "A digital proof of identity with which client and server recognise each other; it has an expiry date."
        },
        {
          "term": "Companion specification",
          "def": "An agreed OPC UA information model for one kind of machine, such as EUROMAP 77 for injection moulding."
        }
      ]
    },
    {
      "id": "eng.ot.mqtt",
      "gist": "MQTT works with publish/subscribe through a broker, with topics and wildcards; it says nothing about content, so Sparkplug fixes that.",
      "title": "MQTT, the broker and Sparkplug",
      "pre": [
        {
          "q": "With MQTT, machines send their messages to one central point. A dashboard tells that point which messages it wants and then receives them. What is that central point?",
          "options": [
            "The historian, which keeps messages and readings for years",
            "The firewall, which lets messages through or refuses them",
            "The broker, which takes in messages and shares them out",
            "The PLC, which controls the machine’s movements"
          ],
          "answer": "The broker, which takes in messages and shares them out",
          "why": "The broker works like a post office: machines drop off, and whoever has signed up gets a copy. So a machine need not know who is reading, and a new dashboard needs no change to the machine. A historian keeps the values, but does not hand them out."
        }
      ],
      "parts": [
        {
          "id": "pubsub",
          "title": "Publish, subscribe, topics",
          "teach": [
            "MQTT is a lightweight messaging protocol, devised in 1999 by Andy Stanford-Clark (IBM) and Arlen Nipper to monitor oil pipelines over satellite. It is now an OASIS standard and also ISO/IEC 20922.\n\nIt works with publish/subscribe: a sender publishes a message without knowing who reads it, and readers subscribe to what they want. In between sits the broker: the server that receives and forwards messages. Common ports are 1883, and 8883 with encryption.",
            "Each message has a topic: an address with layers separated by slashes, for example company/tilburg/pressshop/press2/status. This is where the ISA-95 naming convention comes back.\n\nA subscription can use a wildcard: + stands for exactly one layer, # for all layers below. company/tilburg/pressshop/+/status gives the status of all presses; company/tilburg/# everything from Tilburg."
          ],
          "why": [
            "When a sender does not know its readers, new readers can be added without touching the sender. The broker in the middle makes that possible, because it keeps the list of who wants what.",
            "A topic is an address with layers, and a wildcard lets one subscription cover a whole branch. That works only when topics follow a fixed naming order, which is why the plant hierarchy returns here."
          ],
          "simpler": [
            "On a notice board in a village hall people pin notes under headings without knowing who reads them. Readers look only under the headings they care about. The board itself holds the notes in between.",
            "A zoo has signposts: Africa, then savannah, then giraffes. A visitor can ask for everything on the way to the savannah or for everything in Africa, without naming each animal."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "qos",
          "title": "QoS, retained and last will",
          "teach": [
            "QoS (quality of service) sets how surely a message arrives. QoS 0: at most once, without acknowledgement. QoS 1: at least once, but sometimes twice. QoS 2: exactly once, with more back and forth.\n\nTwo handy features: with a retained message the broker keeps the latest message sent with that flag on a topic, so a new reader sees the current state at once. A last will reports automatically that a device has gone offline unexpectedly."
          ],
          "why": [
            "More checking costs more effort and time on every message. QoS lets you choose how sure delivery must be per kind of message, and retained and last will cover what a quiet or vanished device cannot say."
          ],
          "simpler": [
            "A text message can be sent without any check, with a read receipt, or followed by a call to confirm it was understood. More checking costs more effort, so you use it only for what matters."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "sparkplug",
          "title": "Sparkplug and trade-offs",
          "teach": [
            "MQTT says nothing about what is inside a message. One machine sends “22.5”, another {\"temp\": 22.5, \"unit\": \"C\"}. That makes integration hard.\n\nSparkplug is a specification from the Eclipse Foundation on top of MQTT, since 2023 also ISO/IEC 20237. It fixes the structure of topics and messages, and has a device report which values it has when it starts up and that it is gone when it drops out.",
            "What experts debate: OPC UA or MQTT. Often it is both: OPC UA close to the machine, where its information model is strong; MQTT to spread data from many sources to many readers. OPC UA itself also has a variant that can publish over MQTT.\n\nTypical mistake: a broker without login and encryption, where anyone on the network can read and write. Sharp question: “Who may publish on which topic?”"
          ],
          "why": [
            "A shared transport does not mean a shared meaning. Without agreed content, every pair of sender and reader must settle the layout by hand, and Sparkplug is that agreement.",
            "Each protocol is strong in a different place. A model close to the machine and a light messaging layer for many readers solve different problems, and an open broker undoes the benefit of both."
          ],
          "simpler": [
            "In an orchestra every player reads the same sheet music, so the group can play together. If each player invented a notation, the music would fall apart even with every instrument tuned.",
            "A shared notebook left on a park bench is easy for anyone to use, and that is the problem. Anyone passing can read it and also write in it, so you must decide who may add what."
          ],
          "ask": [
            "r2",
            "r4",
            "c1"
          ]
        },
        {
          "id": "case",
          "model": {
            "id": "eng.ot.mqtt.case",
            "after": "example"
          },
          "title": "Naming a press shop",
          "example": {
            "kind": "faded",
            "text": "A metals company in Tilburg publishes machine data to a broker. The naming is company/site/area/machine/measurement. The press shop has four presses (press1 to press4); the welding department is called welding. Press 2 publishes its status on company/tilburg/pressshop/press2/status.\n\nAn OEE dashboard needs only the status of each press. A maintenance tool wants everything from the welding department.",
            "ask": "Which two topics with wildcards do you subscribe the dashboard and the maintenance tool to, and which QoS do you choose for a status message that comes again every few seconds?",
            "reveal": "Dashboard: company/tilburg/pressshop/+/status. The + catches press1 to press4, and also a fifth press added later. Maintenance tool: company/tilburg/welding/#, everything under the welding department.\n\nFor a status that comes again every few seconds, QoS 0 or 1 is enough: a missed message is soon made up. Set it as a retained message, so the dashboard sees the current state as soon as it starts. QoS 2 delivers exactly once per hop, sender to broker and broker to reader, but does not tell the sender that the MES really processed the message. For a completion report, add an acknowledgement in the application."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What the OT architect says: “OPC UA at the machine, MQTT to the rest. And no broker without certificates.”",
      "recall": [
        {
          "q": "Machines send messages through MQTT to a central point, the broker. A device loses power and can no longer report anything itself. How does the dashboard still find out that it is gone?",
          "options": [
            "The broker passes on the device’s most recent message once more",
            "The broker sends a message the device had left with it beforehand",
            "The dashboard has subscribed to the messages of the other devices",
            "The device sends its messages with the strictest delivery guarantee"
          ],
          "answer": "The broker sends a message the device had left with it beforehand",
          "why": "When it signs in, the device hands over a message in advance: “I am gone”. If it disappears without signing off, the broker sends it. This is called the last will. The last ordinary message would instead give the impression that everything is still running."
        },
        {
          hint: 'MQTT has two wildcards that behave differently. Look at where this one sits: what comes before it and what comes after it?',
          "q": "Each message from a machine has an address in layers, such as plant/line1/press2/status. A dashboard asks for everything with the address plant/line1/+/status. What does it get?",
          "options": [
            "The status of every machine on line 1",
            "The status of every line in the plant",
            "Every message from line 1, temperatures too",
            "The latest message from press 2"
          ],
          "answer": "The status of every machine on line 1",
          "why": "The + is a wildcard: any single name may stand in that place. If a press is added to line 1, it appears by itself. If you also want everything that lies deeper, you use a #. These addresses are called topics and belong to MQTT."
        },
        {
          "q": "With MQTT, machines send messages through a central point. Two machine builders each lay out their messages differently. What does Sparkplug add to MQTT?",
          "options": [
            "A faster connection over satellite or 4G",
            "A fixed structure for topics, messages and status",
            "Its own historian that keeps the messages for years on end",
            "Encryption, which MQTT itself cannot use"
          ],
          "answer": "A fixed structure for topics, messages and status",
          "why": "MQTT only settles how a message travels, not what it looks like. With Sparkplug both builders use the same addresses and the same format, and their devices report in the same way whether they are on or off. MQTT can already encrypt, and storing is the historian’s job."
        },
        {
          "q": "Machines send a message through MQTT when their status changes. A central point, the broker, passes it on. You switch on a new dashboard, but a machine that has been running for hours sends nothing now. How can the dashboard still show the status at once?",
          "options": [
            "The broker reports that the machine has dropped off unexpectedly",
            "The machine sends its messages without a delivery guarantee",
            "The dashboard subscribes to the whole plant at the same time",
            "The broker keeps the last message and hands it over at once"
          ],
          "answer": "The broker keeps the last message and hands it over at once",
          "why": "If a message is set to ‘retained’, the broker holds on to the latest copy for new readers. Without that setting the screen stays empty until the machine changes status. Subscribing to everything does not help: you would still be waiting for the next message."
        },
        {
          "q": "OPC UA describes exactly what each machine value means. MQTT sends small messages to everyone who is listening. A plant wants to read out machines and then give the figures to ten systems. Which split is logical?",
          "options": [
            "MQTT to read out the machine, OPC UA to spread the figures",
            "OPC UA for both, because a second method makes it needlessly hard",
            "OPC UA to read out the machine, MQTT to spread the figures",
            "OPC UA for the orders, MQTT for the operator’s screen"
          ],
          "answer": "OPC UA to read out the machine, MQTT to spread the figures",
          "why": "At the machine you want to know what a number is: which reading, which unit. OPC UA provides that. After that many systems need the same thing, and MQTT sends one message to all readers. OPC UA for everything is possible, but then each system needs its own connection to the machine."
        }
      ],
      "practice": [
        {
          "q": "MQTT is a way for machines to share messages through a central point, a bit like a newspaper with subscribers. What does each part do?",
          "kind": "match",
          "pairs": [
            [
              "Publisher",
              "Sends a message without knowing who reads it"
            ],
            [
              "Subscriber",
              "Asks for the topics it wants to receive"
            ],
            [
              "Broker",
              "Receives the messages and forwards them"
            ],
            [
              "Topic",
              "The address of a message, with layers separated by slashes"
            ]
          ],
          "why": "A press sends its status as a publisher to the broker, with a topic such as plant/line1/press2/status. The broker looks up who has subscribed to that topic and passes it on. So the press and the dashboard do not need to know each other."
        },
        {
          "q": "Machines send messages through MQTT to a central point, the broker. You want them all to follow the same rules. What does Sparkplug fix for that on top of MQTT? Select all that apply.",
          "kind": "all",
          "options": [
            "The speed of the MQTT connection",
            "The structure of topics",
            "The price of the broker",
            "The structure of messages",
            "A device reporting which values it has at start-up"
          ],
          "answers": [
            "The structure of topics",
            "The structure of messages",
            "A device reporting which values it has at start-up"
          ],
          "why": "MQTT carries messages, but does not say what is in them. One builder then calls a counter ‘count’ and another ‘pieces’, and you have to set up each machine separately. With a fixed layout and a sign-in that lists the values, a system recognises a new machine by itself. Speed and price depend on other choices."
        }
      ],
      "situation": {
        "scene": "At a packaging maker an enthusiastic engineer has put an MQTT broker on an old PC. Twenty machines publish to it and three dashboards read along. There is no login, and the topic names were made up on the spot. The plant manager wants to roll it out to the other sites.",
        "ask": "What do you say without stifling the initiative?",
        "model": "Great that it works; it shows the data is there. Before we roll out, we arrange three things. A fixed topic structure following the ISA-95 hierarchy, or Sparkplug, so that every site does the same. Login and encryption, with agreements on who may publish on which topic. And a broker on managed hardware with an owner, not on an old PC. I involve the engineer as the driver.",
        "rubric": [
          "Values the initiative",
          "Names topic structure and security as conditions for rollout",
          "Arranges managed hardware and an owner, with the engineer as driver"
        ]
      },
      "sayIt": "Explain to a production manager in 60 seconds how MQTT works with a broker and topics, using one machine as an example.",
      "terms": [
        {
          "term": "Publish/subscribe",
          "def": "Senders publish messages without knowing who reads them; readers subscribe to what they want."
        },
        {
          "term": "Broker",
          "def": "The server that receives MQTT messages and forwards them to subscribers."
        },
        {
          "term": "Topic",
          "def": "The address of an MQTT message, with layers, such as company/tilburg/pressshop/press2/status."
        },
        {
          "term": "Wildcard",
          "def": "A placeholder in a subscription: + for one layer, # for all layers below."
        },
        {
          "term": "QoS",
          "def": "Quality of service: 0 at most once, 1 at least once, 2 exactly once."
        },
        {
          "term": "Sparkplug",
          "def": "A specification on top of MQTT (ISO/IEC 20237) that fixes topics, message content and device status."
        }
      ]
    },
    {
      "id": "eng.ot.uns",
      "gist": "A unified namespace is a hub for current state, with no official definition; usually data governance is the hardest part, not the technology.",
      "title": "Unified namespace: promise and limits",
      "pre": [
        {
          "q": "Eight systems in a plant are linked separately. A supplier offers one central hub: “Then all the links disappear.” Orders from the business system (ERP) must not get lost or arrive twice. What is true about this promise?",
          "options": [
            "It is right, because the systems will read from the hub",
            "It is wrong, because the hub is added to the old links",
            "It is partly right, because orders still need their own link",
            "It is partly right, because old systems cannot connect to it"
          ],
          "answer": "It is partly right, because orders still need their own link",
          "why": "For data that many systems want to read, such as whether a machine is running, the hub replaces separate links. An order must arrive exactly once, with a confirmation. A link of its own is better for that. So there will be fewer left, not zero."
        }
      ],
      "parts": [
        {
          "id": "hub",
          "title": "The idea of a hub",
          "teach": [
            "A unified namespace (UNS) is an architecture idea: one central place, usually an MQTT broker, where every system publishes its current data in one shared structure, and where every other system can read it. The structure often follows the ISA-95 hierarchy.\n\nThe term is usually credited to the American consultant Walker Reynolds and became popular after 2020. It is not a standard: there is no official definition, and suppliers mean different things by it.",
            "The idea is a hub: one node that all systems talk to, instead of a point-to-point interface between every pair of systems.\n\nThe difference is large. With 8 systems that all talk to each other there can be 28 separate interfaces, and each new system adds one for every system already there. With a hub each system has one: 8 in total. A new system connects to the hub and can read everything at once."
          ],
          "why": [
            "One shared structure means a new system only needs to learn it once, instead of learning every other system. That is the appeal of a common place for current data.",
            "Direct links grow with every pair of systems, while hub links grow with every system. So the hub stays manageable as the plant adds systems."
          ],
          "simpler": [
            "A shared whiteboard in a team room lets each team write the state of its work in the same layout. Anyone who walks in can read it all, and nobody has to ask each team separately.",
            "An airline hub lets passengers change planes at a central airport instead of needing a direct flight between every pair of towns. New towns only need a route to the hub."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "fit",
          "title": "What fits and what not",
          "teach": [
            "A UNS mainly holds the current state: how things are now. Is press 2 running, which order is on, how many parts. For history you still need a historian or database.\n\nA transaction also fits poorly: an action that must happen exactly once and completely, with acknowledgement, such as an order from ERP to MES or a goods receipt. For that you still need an interface with acknowledgement and error handling."
          ],
          "why": [
            "A hub shares the latest value, and a missed value is replaced at the next update. An action that must happen exactly once cannot be left to that, because nobody would notice a loss."
          ],
          "simpler": [
            "A scoreboard at a sports match shows the score now, and an old score is soon replaced. A signed contract is different: someone must confirm that the signature really arrived."
          ],
          "ask": [
            "r2",
            "c1"
          ]
        },
        {
          "id": "govern",
          "title": "Governance and where to start",
          "teach": [
            "The hard part is not the technology but data governance: the agreements on who publishes which data, in which structure, with which names and units, and who guards that. Without those agreements the broker becomes a junk attic where nobody finds anything.\n\nOn top of that the broker becomes a critical system: if it fails or is hacked, everything is hit. So it needs redundancy and strict access rules.",
            "What experts debate: whether UNS is a real improvement or old ideas in new packaging. The reasonable middle: it is a useful pattern for sharing data, if you start small and manage it well.\n\nTypical mistake: “we are building a UNS” as the goal, without a question it must answer. Sharp question: “Which problem are we solving, and which three systems do we connect first?”"
          ],
          "why": [
            "A shared place works only if everyone follows the same rules for names and units. A hub that everything depends on also becomes a single point of failure, so it needs backup and access control.",
            "A tool without a question to answer tends to grow into a project without an end. A named problem and a short list of first systems keeps the effort measurable."
          ],
          "simpler": [
            "A shared garage where everyone dumps boxes with no labels and no rules soon holds nothing you can find. It takes agreements on labels and shelves to keep it useful.",
            "Buying a drill because everybody praises it, without a hole to make, leaves you with an expensive tool and no result. Name the hole before you buy."
          ],
          "ask": [
            "r3",
            "r0"
          ]
        },
        {
          "id": "case",
          "model": {
            "id": "eng.ot.uns.case",
            "after": "example"
          },
          "title": "Eight systems and a hub",
          "example": {
            "kind": "faded",
            "text": "A plant has 8 systems: ERP, MES, SCADA, historian, quality system, maintenance system (CMMS), an energy monitor and an OEE dashboard. There are now 11 point-to-point interfaces. An integrator proposes a UNS with an MQTT broker as the hub.\n\nPlanning wants orders to go from the ERP to the MES via the UNS. Maintenance wants to read machine statuses from the UNS.",
            "ask": "Which of the two wishes fits a UNS well, which does not, and why?",
            "reveal": "Reading machine statuses fits well: it is current state, many readers want it, and a missed message is made up at the next status update.\n\nOrders from ERP to MES fit poorly: that is a transaction. An order must arrive exactly once, the MES must acknowledge it, and someone must see a failure. That works through an interface with acknowledgement and an error queue; the UNS may then publish which order is running. So the 11 interfaces become fewer, not zero."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "What the architect says: “The UNS shows how things are now. What has to happen, like an order, still goes through an interface with acknowledgement.”",
      "recall": [
        {
          "q": "Eight plant systems get their data from one broker, a server that passes on messages and stores nothing itself. IT wants to manage it like an ordinary test server, without a backup machine. What do you say?",
          "options": [
            "That is fine, because if it breaks no history is lost",
            "That is not fine, because if it fails all eight are hit",
            "That is not fine, because then the plant's history is gone",
            "That is fine, because the machines run on their controllers"
          ],
          "answer": "That is not fine, because if it fails all eight are hit",
          "why": "The machines may keep running, but eight systems no longer see anything. And whoever breaks in there reaches all eight too. That is why a broker gets a backup machine and strict access rules. The history is in another system, the historian, and so is no argument for or against."
        },
        {
          hint: 'Ask yourself: which body would have laid this down, with a number and a text? Do you know one?',
          "q": "A supplier wants one central place for the data of your plant: a “unified namespace”. “That is a standard,” the supplier says. What is true of that?",
          "options": [
            "It has been an official ISO standard since 2016",
            "It is a product of one supplier",
            "It is a part of the ISA-95 standard",
            "It is an idea without an official standard"
          ],
          "answer": "It is an idea without an official standard",
          "why": "No organisation has laid down what does and does not fall under it. So two suppliers can mean something very different. Do not ask whether they have it, but what is in it: which data, which names and who looks after them."
        },
        {
          hint: 'Think of what a scoreboard is for, and what you would rather look up in an archive or a mailbox.',
          "lintOk": "Fast raw values seem to fit the place where all data meets; the lesson keeps them out of the namespace.",
          "q": "A plant sets up a unified namespace: a central place where systems share data with each other. Which data fit in there best?",
          "options": [
            "Whether press 2 is running right now, and on which order",
            "A new order that the production system has to confirm",
            "The temperature of the oven over the past ten years",
            "A delivery that has to be booked one time"
          ],
          "answer": "Whether press 2 is running right now, and on which order",
          "why": "Such a central place shows how things are now, to anyone who wants to know. If someone misses a message, the next one follows by itself. An order or a booking must not get lost or arrive twice and needs a link with confirmation. Ten years of temperature you look up in an archive, the historian."
        },
        {
          "q": "All systems in a plant send their data to one central place. After half a year hardly anybody uses that place: the planner finds three speeds for line 3 and does not know which is right. What is mainly missing?",
          "options": [
            "Agreements on how long the data are kept",
            "Agreements on names, units and who sends what",
            "Agreements on who may look at the data",
            "Agreements on how often the data are refreshed"
          ],
          "answer": "Agreements on names, units and who sends what",
          "why": "The technology works: the data arrive. But nobody agreed which system sends the speed, under which name and in which unit, and nobody watches over that. This is called data governance, and in practice it is the hard part. Refreshing more often gives the same three speeds, just newer."
        },
        {
          "q": "A manager wants all plant data in one central place, a unified namespace. There are quotes from three suppliers. Ask what he will use it for, and he says: “We will see about that later.” What do you start with?",
          "options": [
            "With one supplier and a trial of three months",
            "With one problem and the systems it involves",
            "With one production line and the data it already has",
            "With one list of names for the data"
          ],
          "answer": "With one problem and the systems it involves",
          "why": "“Everything in one place” is never finished. “The planner sees within a minute that line 3 has stopped” can be ticked off. A trial or one line is nicely small too, but without a question you do not know which data count and when it has worked. Agreements on names you make for those first few systems."
        }
      ],
      "practice": [
        {
          "q": "A plant sets up a unified namespace on an MQTT broker: a central place where systems share data. What fits it badly? Select all that apply.",
          "kind": "all",
          "options": [
            "The current status of press 2 in the press shop",
            "An order from the ERP that must reach the MES without duplicates",
            "Which order is running on that press now",
            "Ten years of temperature history from the historian",
            "The number of parts the press has made so far"
          ],
          "answers": [
            "An order from the ERP that must reach the MES without duplicates",
            "Ten years of temperature history from the historian"
          ],
          "why": "Such a place shows how things are now, and the newest message replaces the one before. Ten years of history does not fit in there; that belongs in an archive such as the historian. An order must arrive exactly once, with a confirmation, and this place does not give that by itself."
        },
        {
          "q": "You are discussing how plant systems share data. What does each term mean?",
          "kind": "match",
          "pairs": [
            [
              "Hub",
              "A central node that all systems talk to"
            ],
            [
              "Point-to-point interface",
              "A direct interface between one pair of systems"
            ],
            [
              "Current state",
              "How things are right now"
            ],
            [
              "Transaction",
              "An action that must happen exactly once, with acknowledgement"
            ]
          ],
          "why": "Link ten systems directly to each other and you soon have dozens of interfaces; through a hub each system has one. A hub suits the current state: miss one message and a new one follows shortly. A transaction, such as an order, must not be missed and must not arrive twice."
        }
      ],
      "situation": {
        "scene": "The operations director of a group with four plants comes back from a trade fair: “We’re going to build a unified namespace. All interfaces out, everything through the broker.” The director asks you to make a plan.",
        "ask": "How do you respond, and what do you propose as the first step?",
        "model": "I say a UNS is a good pattern for sharing data, but not a goal in itself. I propose starting with one concrete problem, for example live downtime per machine for production and maintenance, on one site with three systems. We agree the topic structure and a data owner up front. Orders and bookings stay on their current interfaces with acknowledgement. After three months we decide on rollout.",
        "rubric": [
          "Acknowledges the idea and names the limits, such as transactions",
          "Starts small with one concrete problem and a few systems",
          "Fixes topic structure and ownership up front"
        ]
      },
      "sayIt": "Explain to a director in 60 seconds what a unified namespace does and does not solve.",
      "terms": [
        {
          "term": "Unified namespace",
          "def": "Architecture idea: one central place where systems publish and read their current data in a shared structure; not a standard."
        },
        {
          "term": "Hub",
          "def": "One central node that all systems talk to, instead of to each other."
        },
        {
          "term": "Point-to-point interface",
          "def": "A separate interface between two systems; with many systems there are soon a great many."
        },
        {
          "term": "Current state",
          "def": "How things are now, such as which machine is running and which order is on."
        },
        {
          "term": "Transaction",
          "def": "An action that must happen exactly once and completely, with acknowledgement, such as an order or booking."
        },
        {
          "term": "Data governance",
          "def": "Agreements on who publishes which data, in which structure and with which names, and who guards that."
        }
      ]
    },
    {
      "id": "eng.ot.ownership",
      "gist": "Fix per task who does what in a RACI with exactly one A (accountable), especially in grey areas such as the line PC.",
      "title": "Who owns what?",
      "pre": [
        {
          "q": "On the line stands a Windows PC with a machine’s operating software. Who is responsible for the Windows updates on that PC in most plants?",
          "options": [
            "Often nobody: it falls between IT, OT and the builder",
            "IT, because it is simply a Windows PC",
            "The machine builder, because the builder supplied the PC",
            "The operator, because the operator works with it daily"
          ],
          "answer": "Often nobody: it falls between IT, OT and the builder",
          "why": "Such PCs are the classic grey area. Without an agreement nobody patches, or IT patches without asking the builder."
        }
      ],
      "parts": [
        {
          "id": "parties",
          "title": "Convergence and the parties",
          "teach": [
            "IT/OT convergence is the growing together of office IT and the technology on the floor: the same networks, the same kinds of PCs and servers, and data that flows from the machine to the ERP and the cloud. That brings opportunities, but also the question of who is responsible for what.\n\nThe priorities still differ: OT puts availability and safety first, IT often confidentiality of data.",
            "Many parties work on the floor. IT runs the network, servers and office systems. The automation or OT department runs PLCs, SCADA and line PCs. Maintenance keeps the machines running. Production uses it all.\n\nFrom outside come the machine builder (OEM, original equipment manufacturer), who supplies the machine with its controls, and the system integrator: a company that connects systems from different suppliers and often writes the PLC or SCADA software."
          ],
          "why": [
            "Once office IT and plant technology share networks and PCs, a fault in one can reach the other. The old split of responsibility no longer fits, so someone must decide who answers for what.",
            "Each party sees a different part of the line and has different skills and duties. Knowing who does what shows whom to ask when something fails."
          ],
          "simpler": [
            "When rivers join, their water mixes into a wider river. Nothing is wrong with that, but the question of who watches the flood level on the joined stretch suddenly matters.",
            "On a film set the director leads the scenes, the electricians run the lights and the sound crew the microphones. Visiting companies bring their own cameras and connect them to what is already there."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "grey",
          "title": "Grey areas and the RACI",
          "teach": [
            "The hardest part is the grey areas: the line PC with Windows, the switch in the machine cabinet, the MES server in the plant, the builder’s remote access. For each, it must be clear who decides, who does the work and who gets called.\n\nA RACI table makes that visible: per task, who is Responsible (does it), Accountable (ultimately answerable, one person), Consulted (is asked) and Informed (is kept up to date)."
          ],
          "why": [
            "A task that sits between two groups tends to be left undone, because each assumes the other will do it. A RACI table puts a name on the answer before something fails."
          ],
          "simpler": [
            "A hedge grows right on the border between plots. Each owner thinks the other trims it, so it grows wild. Writing down who trims which stretch settles it."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "shadow",
          "title": "Shadow IT and who to call",
          "teach": [
            "A well-known source of problems is shadow IT: systems a department buys or builds itself, outside IT and OT. Think of a data collector that production put on the line, or a Raspberry Pi with a dashboard.\n\nOften it solves a real problem, fast. But nobody patches it, nobody backs it up, and when the builder leaves, nobody knows how it works.",
            "What experts debate: should OT sit under the IT director or under engineering? There is no fixed answer: it depends on the company, and you need clear agreements either way.\n\nTypical mistake: hearing “that belongs to IT” and “that belongs to the builder” at the same time about the same device. Sharp question on the floor: “If this PC breaks tomorrow, who does the operator call, and how long until it runs again?”"
          ],
          "why": [
            "A quick fix made outside the normal channels solves today’s problem and hides the cost. Nobody is on the hook for patches, backups or knowledge, so the risk grows unseen.",
            "Opinions on where OT belongs differ because each option has costs. What goes wrong in practice is the same either way: a device with several claimed owners and nobody who answers."
          ],
          "simpler": [
            "A homemade shelf bolted into a rented flat without asking the landlord solves a storage problem fast. But nobody checks the screws, and when you move out nobody knows how it was fixed.",
            "In a group chat each member assumes another member will book the restaurant, so nobody does. Naming a person to book, and a person to call when it fails, solves it."
          ],
          "ask": [
            "r2",
            "r4"
          ]
        },
        {
          "id": "case",
          "title": "A RACI for a line PC",
          "example": {
            "kind": "worked",
            "text": "A line PC runs a labelling machine’s operating software on Windows. Make a RACI for three tasks.\n\nStep 1, Windows updates: R = IT, A = head of automation, C = machine builder (approves the update), I = production manager. Step 2, backup of the PC and the machine software: R = automation, A = head of automation, I = IT. Step 3, failure outside office hours: R = maintenance on-call, A = head of maintenance, C = machine builder for software. Step 4: check that every task has exactly one A. Step 5: hang the table in the cabinet and put it in the maintenance system."
          },
          "ask": [
            "r0"
          ]
        }
      ],
      "said": "What the head of automation says: “IT may patch that PC, but only once the builder has approved the update. That’s now on paper.”",
      "recall": [
        {
          hint: 'R does the work, C is consulted, I is informed. Which role is still missing then?',
          "q": "In a RACI table you use one letter per task to show who does what: R carries it out, C gives advice, I is informed. What does the A stand for?",
          "options": [
            "Assistant: helps R with the work",
            "Anchor: answers questions from customers",
            "Adviser: thinks along before anything happens",
            "Accountable: carries final responsibility"
          ],
          "answer": "Accountable: carries final responsibility",
          "why": "For each task there must be one person who finally says yes or no and is held to it: that is the A. Put in two and they wait for each other, so nobody does it. Giving advice already belongs to the C."
        },
        {
          "q": "For a new line the plant hires a system integrator. What does that company do?",
          "options": [
            "Connects systems from different suppliers",
            "Builds the mechanical parts of the machine itself",
            "Runs the office PCs and laptops of the company",
            "Inspects the machine under the safety law"
          ],
          "answer": "Connects systems from different suppliers",
          "why": "A line often has a robot, a camera and a press from different brands. The integrator makes them work together and often writes the control software for it too (PLC or SCADA). The machine builder supplies its own machine, and the office PCs are the work of IT."
        },
        {
          "q": "Production has put its own data collector with a dashboard on the line, outside IT and OT. What is the biggest risk?",
          "options": [
            "The dashboard shows the figures in the wrong colours and units",
            "The operators do not trust the dashboard figures",
            "No patches, no backup, and the knowledge sits with one person",
            "The data collector sends duplicate bookings to the ERP"
          ],
          "answer": "No patches, no backup, and the knowledge sits with one person",
          "why": "This is called shadow IT: often a clever solution to a real problem. But nobody maintains it. If the box breaks or its maker leaves, everything is gone, and an old hole stays open. Banning it is usually not needed: give it an owner, updates and a backup."
        },
        {
          "lintOk": "A frequency inverter also has software and settings, so it seems a grey area; it clearly belongs to the technical side.",
          "q": "IT looks after the office computers. The technical department (OT) looks after the machines. For which device is it often unclear who takes care of it?",
          "options": [
            "A laptop in the finance department",
            "The server at head office",
            "The motor that drives a conveyor",
            "A Windows PC that operates a machine"
          ],
          "answer": "A Windows PC that operates a machine",
          "why": "IT knows Windows but not the machine. The technical department knows the machine but not Windows. And the builder just knows its own software. So without an agreement nobody does the updates. Such a device sits in a grey area: name one owner for it."
        },
        {
          "q": "On the floor one person says “that belongs to IT” and another says “that belongs to the builder” about the same device. What does that show?",
          "options": [
            "The device sits in a grey area with no agreed owner",
            "IT and the builder are sharing the work in a good way",
            "The device is too old to be managed by anyone",
            "The device must be moved to the office network"
          ],
          "answer": "The device sits in a grey area with no agreed owner",
          "why": "When two groups each point at the other, nobody has been made answerable. That is the typical sign of a grey area, and it is solved with a named owner, not with a move."
        }
      ],
      "practice": [
        {
          "q": "A line has a fault and you are looking for whom to call. What does each party take care of?",
          "kind": "match",
          "pairs": [
            [
              "IT",
              "Runs the network, servers and office systems"
            ],
            [
              "Automation or OT",
              "Runs PLCs, SCADA and line PCs"
            ],
            [
              "Maintenance",
              "Keeps the machines running"
            ],
            [
              "The machine builder",
              "Supplies the machine with its controls"
            ]
          ],
          "why": "A fault on the line can belong to four parties. If the network is down, you call IT. If the controls behave oddly, OT. If a bearing is worn, maintenance. And if the design or the software of the machine is wrong, it is the builder’s turn."
        },
        {
          "q": "On Saturday the line PCs get an update. The RACI table says: IT is R, the production manager is A, the machine builder is C and the shift leader is I. What is true? Select all that apply.",
          "kind": "all",
          "options": [
            "IT carries out the update",
            "The production manager has to carry out the update personally",
            "The machine builder gives advice beforehand",
            "The shift leader gets a message and has no say",
            "The machine builder takes the decision about the update"
          ],
          "answers": [
            "IT carries out the update",
            "The machine builder gives advice beforehand",
            "The shift leader gets a message and has no say"
          ],
          "why": "R (responsible) does the work. A (accountable) answers for it being done well and decides, but leaves the work to someone else. C (consulted) gives advice beforehand and I (informed) gets a message. If it goes wrong on Saturday, you know whom to call and who makes the decision."
        }
      ],
      "situation": {
        "scene": "At a building materials plant, line 1 has been down for six hours: the line PC will not boot. IT says it is a machine PC, the machine builder says it only supplies software, automation says a backup was never agreed.",
        "ask": "What do you do now, and what do you arrange afterwards?",
        "model": "Now: I bring IT, automation and the builder together at the table or the line, with one person leading the recovery, and ask the builder for an image or installation files. Afterwards I propose a RACI for all line PCs: who patches, who backs up, who restores, with one accountable person per task. And a restore test per PC, so we know how long it takes.",
        "rubric": [
          "Brings the parties together with one recovery lead",
          "Proposes a RACI for line PCs with one accountable person per task",
          "Arranges backups and a restore test"
        ]
      },
      "sayIt": "Explain to a plant manager in 60 seconds why line PCs fall between IT and OT and how you fix that.",
      "terms": [
        {
          "term": "IT/OT convergence",
          "def": "The growing together of office IT and the technology on the floor: networks, systems and data."
        },
        {
          "term": "Machine builder",
          "def": "OEM (original equipment manufacturer): the company that supplies the machine with its controls."
        },
        {
          "term": "System integrator",
          "def": "A company that connects systems from different suppliers and often writes PLC or SCADA software."
        },
        {
          "term": "RACI",
          "def": "A table that says per task who does it, who is accountable, who is consulted and who is informed."
        },
        {
          "term": "Shadow IT",
          "def": "Systems a department buys or builds itself, outside IT and OT."
        }
      ]
    },
    {
      "id": "eng.ot.patching",
      "gist": "On the floor you install patches the builder has qualified, in a patch window; if a system cannot be patched, you take a compensating control.",
      "title": "Patching and lifecycles on the floor",
      "pre": [
        {
          "q": "Microsoft ended regular support for Windows 10 on 14 October 2025. Thirty line PCs still run Windows 10. What do you want to know first?",
          "options": [
            "How much a new PC costs",
            "Whether the builder supports the software on Windows 11",
            "Whether the operators find Windows 11 nicer to work with",
            "How much memory and disk space the PCs have"
          ],
          "answer": "Whether the builder supports the software on Windows 11",
          "why": "The builder’s operating software must work on the new Windows and have the builder’s approval. Otherwise an upgrade can stop the machine."
        }
      ],
      "parts": [
        {
          "id": "patch",
          "title": "Qualified patches and windows",
          "teach": [
            "A patch is an update that fixes a bug or security hole in software. In the office IT often installs them automatically, every month.\n\nOn the floor that is not so simple. A restart stops a line, and a patch can break the machine builder’s software. Many builders therefore issue a qualified patch: an update they have tested and approved for their system first. Installing other patches can cost you the warranty or support.",
            "So you plan a patch window: a fixed moment when patching is allowed, usually during a planned stop such as the maintenance day or the Christmas shutdown. It comes with a test beforehand, a backup and a way back.\n\nCritical holes do not always wait for the window. Then you decide together with production and the builder whether it must happen sooner."
          ],
          "why": [
            "The builder’s software was tested on a given set of updates, and a restart stops production. So a patch must be tested and approved first, and installed only when stopping is allowed.",
            "A restart and a possible failure cost production time. A planned stop with a test, a backup and a way back limits that cost, and a serious hole is weighed against the cost of waiting."
          ],
          "simpler": [
            "A pharmacist checks that a new medicine mixes safely with the pills you already take. Taking a different medicine on your own can undo what the doctor planned.",
            "A railway line is closed on a quiet night for repairs. Everything is ready beforehand: the work is tested, the old part is kept in case, and nobody is surprised at the station next morning. A broken rail can force a closure sooner."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "control",
          "title": "When you cannot patch",
          "teach": [
            "If a system cannot be patched, you take a compensating control: another protection that lowers the risk. For example putting the system in its own network zone, allowing only necessary traffic, blocking USB ports, or allowing access only through a jump host (a secured intermediate computer).\n\nSuch a control does not fix the hole, but makes it much harder to exploit."
          ],
          "why": [
            "When a hole cannot be closed, the next best thing is making it hard to reach. Isolation and limited traffic lower the chance that anyone gets to the hole at all."
          ],
          "simpler": [
            "A cracked window cannot be replaced yet, so you fit a shutter, a lock bar and a curtain. The crack stays, but it is much harder for anyone to get through."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "life",
          "title": "Lifecycles and phase-out",
          "teach": [
            "Everything in the plant has a lifecycle status: active, phase-out or no longer available. Phase-out means the supplier stops selling and only supplies spare parts and support for a while.\n\nExample: Siemens announced the phase-out of its widely used S7-300 PLCs as of October 2023; since October 2025 they can no longer be ordered new, and spare parts are planned until 2033 (check the supplier’s current notice).",
            "What experts debate: how long to keep an old system running. A PLC can last twenty years; a Windows version gets patches for about ten. Regular Windows 10 support ended on 14 October 2025; organisations can pay for Extended Security Updates for up to three years, to 10 October 2028; and the long-term (LTSC) editions on many machine PCs run longer.\n\nTypical mistake: only starting replacement when the last spare part is gone. Sharp question: “Which systems are in phase-out, and what is our plan and budget per system?”"
          ],
          "why": [
            "A supplier makes parts for a limited time. Knowing the status of each system shows how many years remain to plan and pay for the replacement.",
            "Plants run on different clocks: PLC hardware lasts decades and Windows versions fewer years. Replacement started too late happens under pressure, at the highest price and with the least choice."
          ],
          "simpler": [
            "A printer maker stops selling a model but keeps cartridges in stock for some years. The printer keeps working, yet each year cartridges get harder to find and costlier, so now is the time to plan a new printer.",
            "Waiting to repair the roof until the final tile falls means fixing it in the rain, in a hurry and at the highest price. Checking the tiles each year and saving for it spreads the cost."
          ],
          "ask": [
            "r3",
            "r0",
            "c1"
          ]
        },
        {
          "id": "case",
          "title": "Twelve line PCs",
          "example": {
            "kind": "worked",
            "text": "A plant has 12 line PCs with Windows and operating software from two machine builders. There is a four-hour maintenance day every month.\n\nStep 1: ask both builders for their list of qualified patches; it usually comes a few weeks after Microsoft’s release. Step 2: test the patches first on one PC of each type. Step 3: back up all PCs. Step 4: patch the rest on the maintenance day, with a way back if it goes wrong. Step 5: the two PCs for which the builder no longer supplies patches get a compensating control: their own network zone and USB blocked."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "What the machine builder says: “If you install patches we haven’t qualified, we can’t guarantee support.”",
      "recall": [
        {
          "q": "A builder offers a new palletiser that you expect to run for about twenty years. It has a PLC and a Windows PC for operation. What belongs in the lifecycle plan from the start?",
          "options": [
            "A newer Windows for the PC partway, since patches end before the machine does",
            "The same PC to the end, since the builder qualifies patches as long as it runs",
            "A newer PLC halfway, since controllers stop getting updates before Windows does",
            "A newer PC once this one starts to fail, since it works fine until then"
          ],
          "answer": "A newer Windows for the PC partway, since patches end before the machine does",
          "hint": "Think about how long each part is looked after by its supplier.",
          "why": "A Windows version gets patches for about ten years, while the machine and its PLC can last twenty. Plan the step for the PC early, with the builder."
        },
        {
          hint: 'Not every update from the software maker may go straight onto a machine. Who has to look first, and what do they do?',
          "q": "About the computer of a machine you hear the words “qualified patch”. What kind of update is that?",
          "options": [
            "An update anyone can download for free",
            "An update installed automatically overnight",
            "An update the builder has tested and approved",
            "An update meant for the office PCs of the plant"
          ],
          "answer": "An update the builder has tested and approved",
          "why": "An update repairs a hole, but it can also upset the software of the machine. So the builder tries it on its own system first. If you install a different update yourself and it goes wrong, you may lose the warranty or the builder’s help."
        },
        {
          "q": "The PC an operator uses to run an old machine no longer gets security updates. It cannot be replaced for another year. What best reduces the risk until then?",
          "options": [
            "Switching the PC off completely every night and restarting it",
            "Installing a new virus scanner without asking the builder",
            "Giving the PC a new and longer password every month",
            "Giving the PC its own network zone with only the necessary traffic"
          ],
          "answer": "Giving the PC its own network zone with only the necessary traffic",
          "why": "The hole remains, so you make sure hardly anyone can get to it. Such a measure instead of an update is called a compensating control. A password does little against a hole in the software itself, and a virus scanner the builder does not know can disrupt the controls."
        },
        {
          hint: 'Think of a car model that the maker is stopping with. What changes for you at once, and what only much later?',
          "q": "The manufacturer writes that a series of machine controllers (PLCs) is entering “phase-out”. You have twelve of them running. What does that mean for you?",
          "options": [
            "You can no longer buy them, but still get parts for a while",
            "You can still buy them, but there are no spare parts any more",
            "They get no more updates, but stay on sale",
            "The law forbids you to keep using them"
          ],
          "answer": "You can no longer buy them, but still get parts for a while",
          "why": "The controllers simply keep running, so there is no panic. But in a few years the last spare part will be gone too, and then the line stops when one breaks. Ask for the end date, put spares aside and plan now when you will switch."
        },
        {
          "q": "You install security updates on line PCs once a month, during a planned stop. Today a serious hole is announced. The next planned stop is three weeks away. What do you do?",
          "options": [
            "Wait three weeks and then tell production and the builder about the hole",
            "Update the PCs tonight, and inform production about it tomorrow",
            "Decide today with production and the builder if it must be sooner",
            "Switch the PCs off until the planned stop in three weeks"
          ],
          "answer": "Decide today with production and the builder if it must be sooner",
          "why": "Waiting and updating at once both carry a risk: an attack, or a line that will not start again. Production knows what a stop costs, and the builder knows whether its software can take the update. Together you choose knowingly. Postponing is allowed, but not the way you tap “remind me tomorrow” on your phone."
        }
      ],
      "practice": [
        {
          "q": "On the shop floor you cannot just update computers. Which measure fits which situation?",
          "kind": "match",
          "pairs": [
            [
              "A PC the machine builder no longer patches",
              "A compensating control, such as its own network zone"
            ],
            [
              "A restart would stop the line",
              "Patch in a planned patch window"
            ],
            [
              "A patch could break the builder’s software",
              "Install only qualified patches"
            ]
          ],
          "why": "If no more updates come, the hole remains and you shield the PC. If an update needs a restart, you plan it for when the line is down anyway. And the builder first tests whether its software can take it: otherwise you close a hole and get a stopped machine in return."
        },
        {
          "q": "For every machine controller (PLC) you track how long the manufacturer will still sell and support it. That way you see in time what to replace. Which of these tell you something about that? Select all that apply.",
          "kind": "all",
          "options": [
            "The manufacturer still sells it as normal",
            "The machine builder approved the latest update",
            "Sales are ending, spare parts are still there",
            "It can no longer be bought, nor can spare parts",
            "The controller sits in its own network zone"
          ],
          "answers": [
            "The manufacturer still sells it as normal",
            "Sales are ending, spare parts are still there",
            "It can no longer be bought, nor can spare parts"
          ],
          "why": "Sales and spare parts decide whether you can still replace a broken controller. The three statuses are called active, phase-out and no longer available. An approved update and a network zone of its own are about security: they do not get you a new part."
        }
      ],
      "situation": {
        "scene": "After a ransomware report at a competitor, the IT manager of a metals company wants to “patch every PC in the plant this week”. The production manager refuses: “Not in our busiest month, and not without the builders.”",
        "ask": "How do you bring the two together?",
        "model": "I propose first mapping which PCs there are, which Windows version they run and which builder is behind them. PCs with a critical hole that can be reached from the office we shield extra this week: own zone, only necessary traffic. We ask the builders for the qualified patches and patch in the next patch window, with a test and a backup. That lowers the risk now without hitting production.",
        "rubric": [
          "First maps PCs, versions and builders",
          "Proposes a compensating control for the short term",
          "Plans patching with qualified patches in a window, with test and backup"
        ]
      },
      "sayIt": "Explain to an IT manager in 60 seconds why you do not patch plant PCs like office PCs, and what you do instead.",
      "terms": [
        {
          "term": "Patch",
          "def": "An update that fixes a bug or security hole in software."
        },
        {
          "term": "Qualified patch",
          "def": "An update the machine builder has tested and approved for the system."
        },
        {
          "term": "Patch window",
          "def": "A fixed moment when patching is allowed, usually during a planned stop."
        },
        {
          "term": "Compensating control",
          "def": "Another protection that lowers the risk when a system cannot be patched."
        },
        {
          "term": "Lifecycle status",
          "def": "A product’s phase at the supplier: active, phase-out or no longer available."
        },
        {
          "term": "Phase-out",
          "def": "The supplier stops selling and supplies spare parts and support for a while longer."
        }
      ]
    },
    {
      "id": "eng.ot.change",
      "gist": "Management of change reviews and records every change; if the PLC differs from its baseline, someone changed something without recording it.",
      "title": "Change control on the shop floor",
      "pre": [
        {
          "q": "At night a technician changes a waiting time in the controller of a machine (the PLC) to clear a fault. He does not write it down anywhere. What is the biggest risk?",
          "options": [
            "The fault comes back when the machine starts again",
            "The supplier sets the waiting time back on a visit",
            "The machine makes somewhat fewer products that night",
            "It affects quality, and nobody knows the cause"
          ],
          "answer": "It affects quality, and nobody knows the cause",
          "why": "A change that is recorded nowhere can hit a product or a safeguard. The next technician then searches endlessly for the difference. Less output or a fault that comes back is annoying, but you notice that at once. A fault in the product you may only notice when the customer does."
        }
      ],
      "parts": [
        {
          "id": "moc",
          "title": "Steps, versions and baseline",
          "teach": [
            "Management of change (MOC) is the fixed way to request, assess, carry out and record a change to a machine, process or control system. In the process industry it is often mandatory; in manufacturing it is good practice.\n\nThe steps: a request with a reason, an assessment of the risks to safety, quality and production, approval, test, implementation, check and documentation.",
            "For PLC programs this includes version control: every version of the program is kept, with who changed what and when. There are tools that read the program from the PLC every night and compare it with the last approved version.\n\nThat approved version is called the baseline. If the PLC differs from it, someone has changed something without recording it."
          ],
          "why": [
            "Machines and processes depend on their settings, so an untracked change can hurt safety, quality or output. A fixed route of request, check, approval and record makes each change visible.",
            "A program kept in many versions with names and dates lets you see what changed and go back. The baseline is the agreed reference, so any difference from it is a change that was not recorded."
          ],
          "simpler": [
            "Moving a load-bearing wall needs a request with a reason, a check of the risks, approval from an authority, a test of the load and a record of the new drawing. Skipping steps is how a ceiling comes down.",
            "The approved drawing of a building is pinned in the site office. Every night somebody walks round and compares the walls with it. A wall that is not on the drawing was built without anybody writing it down."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "online",
          "model": {
            "id": "eng.ot.change.online",
            "after": 1
          },
          "title": "Online and emergency changes",
          "teach": [
            "Many PLCs allow an online change: editing the program while the machine runs. That is handy during a fault, but risky: a mistake takes effect at once, without a test.\n\nIf a change touches a safety function, such as a light curtain or emergency stop, that function must be validated again: tested to show it still does its job, for instance that the light curtain still stops the machine.",
            "Sometimes it cannot wait. An emergency change may then go ahead at once, provided an authorised person agrees, and the assessment and documentation happen afterwards within a fixed term, for example one working day.\n\nWithout that rule, emergency changes become the normal route, because the form seems too much work."
          ],
          "why": [
            "An online change skips the test that normally stands between a mistake and the machine. A safety function exists to prevent harm, so it must be proven again after any change that touches it.",
            "Some faults cannot wait for a form. Letting an authorised person approve at once, with the paperwork soon after, keeps the speed without losing the record."
          ],
          "simpler": [
            "A tightrope walker who adjusts the rope while crossing can fix a wobble right away. A wrong adjustment takes effect immediately too, with no net to catch the walker.",
            "A fire extinguisher cabinet is opened by breaking the glass, because a fire cannot wait for a form. Afterwards a report is written within a set time, saying who broke it and why."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "balance",
          "title": "How heavy the process is",
          "teach": [
            "What experts debate: how heavy the process should be. Too heavy and technicians bypass it; too light and nobody knows what is in the PLC.\n\nTypical mistake: a fine procedure on paper, but the last backup of the PLC is two years old. Sharp question: “How many PLCs differ from their baseline today, and who looks at that?”"
          ],
          "why": [
            "A procedure that costs too much effort is bypassed, and one without checks leaves the plant blind. The aim is a weight that people keep up, with a backup recent enough to use."
          ],
          "simpler": [
            "When the official footpath is too long, people cut across the grass and wear a muddy shortcut. A heavy procedure does the same, while no path at all leaves a field of tracks that nobody can follow."
          ],
          "ask": [
            "r4",
            "r0"
          ]
        },
        {
          "id": "case",
          "title": "A jammed labelling machine",
          "example": {
            "kind": "faded",
            "text": "On a bottling line the labelling machine keeps jamming at night. The on-call technician extends a timer in the PLC online from 200 to 400 milliseconds. The line runs again.\n\nThe next morning 2% of the bottles have crooked labels. The day shift knows nothing and first looks at the labels and the glue.",
            "ask": "What should have happened under management of change, and what do you do now?",
            "reveal": "It should have been an emergency change: the technician calls the authorised person for approval, records the change in the log, and the next working day the effect on quality is assessed.\n\nNow: compare the PLC with the baseline and you see the timer at once. Assess with quality whether 400 milliseconds explains the crooked labels, find the real cause of the jamming, and record the final setting as the new baseline. Then discuss it without blame: the process must be workable at night."
          },
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "What the head of automation says: “Online changes are allowed during a fault. But if it’s not in the log, it didn’t happen, and tomorrow everyone searches for hours.”",
      "recall": [
        {
          "q": "Four plants tell you how they keep track of changes in their machine controllers (PLCs). Which plant is quickest to notice that someone changed something without reporting it?",
          "options": [
            "Someone compares the PLCs with the approved version every week",
            "Technicians fill in a detailed form for every change they make",
            "A tool saves the differences every night, but nobody looks at them",
            "Twice a year someone makes a backup of all the PLCs"
          ],
          "answer": "Someone compares the PLCs with the approved version every week",
          "hint": "Think about how you would find out what is in a PLC today.",
          "why": "A form shows what was reported, and this change was not. Compare the PLC with the approved version, and you see what is really in it. A tool that does so every night is quicker still, but only if someone looks at the differences. A backup is a copy, not a comparison."
        },
        {
          "q": "After a failure a team wants to see what has changed in the program of a machine controller (PLC). Which version do they compare it with?",
          "options": [
            "The last approved version in the archive",
            "The very first version from the machine builder",
            "The backup taken from the controller last night",
            "The version on the laptop of whoever last worked on it"
          ],
          "answer": "The last approved version in the archive",
          "why": "You want to know what has changed since everyone agreed on it. That is the last approved version, the baseline. Last night’s backup and the laptop may already contain the change you are looking for: then you see no difference. The builder’s first version lacks what was approved after it."
        },
        {
          "q": "A programmer has changed the program of a machine, including the part for the light curtain that has to stop it. The crew wants to start again. What has to happen first?",
          "options": [
            "Do a trial run; if it goes well, the machine may start",
            "Make a backup copy of the new program",
            "Test whether the light curtain still stops the machine",
            "Ask the supplier for a new CE marking for the machine"
          ],
          "answer": "Test whether the light curtain still stops the machine",
          "why": "A light curtain that no longer stops the machine can kill, and you do not see that in a normal trial run. That is why a safety function is tested again after a change: validation. A backup copy is needed too, but protects nobody. A new CE marking only comes into play with a substantial change of the machine."
        },
        {
          "q": "Because of a failure, the program of a machine controller (PLC) has to be changed quickly. Such an emergency change follows other rules than a normal one. What is the difference?",
          "options": [
            "You do record it, but you no longer have to assess it",
            "You assess and record it afterwards, within a set time",
            "Whoever solves the failure may also approve it",
            "You undo it as soon as the failure is over"
          ],
          "answer": "You assess and record it afterwards, within a set time",
          "why": "An authorised person approves it, so not the technician who makes it, and then it may go ahead at once. After that the change is still assessed and recorded. That is when it turns out whether it can stay. Without that step nobody knows at the next failure what was changed in the program."
        },
        {
          "q": "A plant has a fine change procedure on paper, but technicians keep bypassing it. What is the most likely cause?",
          "options": [
            "The technicians do not know what a PLC is",
            "The auditors visit the plant too often",
            "The PLCs are too new for the procedure",
            "The procedure is too heavy for daily work"
          ],
          "answer": "The procedure is too heavy for daily work",
          "why": "People bypass a process that costs more effort than the situation seems to need. A lighter route with an emergency rule keeps changes visible."
        }
      ],
      "practice": [
        {
          "q": "Someone wants to change the program of a machine controller. Put the steps of management of change in order.",
          "kind": "order",
          "items": [
            "Someone requests the change and gives the reason",
            "The risks of that request are assessed",
            "On the basis of those risks someone approves it",
            "What has been approved is first tested",
            "What passes the test goes into the machine"
          ],
          "why": "Without a reason you cannot assess the risks, and without that assessment nobody knows what they are approving. Testing comes before the machine, because a mistake in a test stops nothing, while on the running line it does."
        },
        {
          "q": "You want a grip on changes to the programs of machine controllers. What does each term mean?",
          "kind": "match",
          "pairs": [
            [
              "Version control",
              "Every version kept, with who changed what and when"
            ],
            [
              "Baseline",
              "The last approved version of the program"
            ],
            [
              "Online change",
              "Editing the program while the machine runs"
            ],
            [
              "Emergency change",
              "Goes ahead at once, with assessment afterwards within a fixed term"
            ]
          ],
          "why": "After a fault you compare the program in the machine with the baseline: every difference is a change someone made. Version control tells you who and when. An online change is risky, because a mistake takes effect at once. In an emergency approval may be quick, but you still check it afterwards."
        }
      ],
      "situation": {
        "scene": "At a dairy packaging plant the maintenance team says: “Change control is a four-page form, nobody fills that in at night.” A check shows that 9 of the 40 PLCs differ from their last stored version.",
        "ask": "What do you propose?",
        "model": "I would make the process lighter, not scrap it. An emergency change at night becomes a short report: what, why, who approved, with the assessment the next working day. On top of that we set up an automatic nightly comparison of all PLCs with their baseline, and someone reviews the differences in the morning meeting. We go through the 9 differing PLCs first: explain, assess and record them as the new baseline.",
        "rubric": [
          "Makes the process workable instead of scrapping it",
          "Arranges an automatic comparison with the baseline",
          "Deals with the existing differences first"
        ]
      },
      "sayIt": "Explain to a maintenance team in 60 seconds why change control on PLCs is needed and how it stays workable at night.",
      "terms": [
        {
          "term": "Management of change",
          "def": "MOC: the fixed way to request, assess, carry out and record a change."
        },
        {
          "term": "Version control",
          "def": "Keeping every version of a program, with who changed what and when."
        },
        {
          "term": "Baseline",
          "def": "The last approved version against which you compare the program in the PLC."
        },
        {
          "term": "Online change",
          "def": "Editing a PLC program while the machine runs."
        },
        {
          "term": "Emergency change",
          "def": "A change that may go ahead at once, with assessment and records within a fixed term afterwards."
        }
      ]
    },
    {
      "id": "eng.ot.governance",
      "gist": "Whichever IT/OT model you choose, you need governance: who decides, which standards apply, and a lifecycle budget that spreads replacements.",
      "title": "Organising IT/OT convergence",
      "pre": [
        {
          "q": "A group with three plants wonders whether the computers and controllers on the floor belong under IT or under engineering. At two other companies it went wrong in both models: nobody knew who decided on updates. What do you advise?",
          "options": [
            "First bring the controllers under IT, with one policy",
            "First bring the controllers under engineering, close to the work",
            "First try both models for a year, in two plants",
            "First lay down who takes which decision, as on updates"
          ],
          "answer": "First lay down who takes which decision, as on updates",
          "why": "The advantages of IT and of engineering are both real, and professionals truly differ about the best model. But at the other companies the model was not the problem. What you need everywhere is agreement on who decides, which standards apply and who holds the budget."
        }
      ],
      "parts": [
        {
          "id": "models",
          "model": {
            "id": "eng.ot.governance.models",
            "after": 1
          },
          "title": "Three models and governance",
          "teach": [
            "There are roughly three models. One: OT sits under IT, with an OT team under the IT director. Advantage: one network and security policy. Risk: too little feel for production.\n\nTwo: OT stays with engineering or the plants and follows the IT standards. Three: a joint OT team with people from both worlds. What works better differs per company; practitioners genuinely disagree on it.",
            "Whatever the model, governance is needed: the agreements on who decides, which standards apply and how you check they are followed. Often through an OT steering group: a standing meeting of IT, OT, production and maintenance that sets standards and makes the calls.\n\nExamples of standards: the naming convention, network zones, PLC backups, remote access for builders, and which suppliers and products are allowed."
          ],
          "why": [
            "No model removes the need to decide who decides. Each has gains and costs, so the choice depends on the size, skills and risks of the plant, and experts really differ.",
            "Without agreed rules every site makes its own choices, and what works in one site breaks in another. A standing meeting with all parties sets common rules and settles conflicts."
          ],
          "simpler": [
            "Companies in a shared office building can hand the cleaning and the entrance to the larger company, keep it separate with common rules, or form a joint committee. Each way works only if the tenants agree on it.",
            "A residents’ association meets regularly to agree rules for the shared spaces: the bins, the noise and the keys. The meeting settles disputes, and the rules are written down so everybody can check them."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "roles",
          "title": "Roles in IEC 62443",
          "teach": [
            "The IEC 62443 standard gives words for the roles. The asset owner is the company that owns and operates the installation, and stays ultimately responsible. The product supplier supplies the components, such as PLCs. The service provider builds or maintains the installation, such as an integrator.\n\nSecurity itself is a wider subject; the EU rules called NIS2 can also put legal duties on industrial companies."
          ],
          "why": [
            "A shared vocabulary for roles makes contracts and duties clear. The asset owner answers for the installation, however many suppliers and service providers are involved."
          ],
          "simpler": [
            "On a building site the owner of the plot answers for the whole project, the supplier delivers the bricks and beams, and the contractor builds. Each has a clear role, but the owner stays answerable."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "money",
          "title": "Budget and measures",
          "teach": [
            "An often forgotten part is money. OT systems last for years, so replacement comes in peaks. A lifecycle budget spreads it: every year you reserve a share for replacing systems at the end of their life.\n\nFor example, 120 PLCs with a life of 15 years mean about 8 replacements a year. Without a plan they all come at once, usually after a failure.",
            "What helps to see progress: a few simple measures. The percentage of systems in the asset list, the percentage of PLCs with a recent backup, how long a critical patch waits on average, and the number of firewall exceptions.\n\nTypical mistake: an organisation chart with no budget and no measures. Sharp question: “Who holds the budget for replacing the S7-300s, and when was that decided?”"
          ],
          "why": [
            "OT systems are bought together and wear out together, so replacements bunch up. A yearly reserve turns an unplanned peak into a steady cost.",
            "What you do not measure you cannot steer. A few simple figures show whether the agreements are being followed and where the gap is."
          ],
          "simpler": [
            "Saving a little each month for a new washing machine beats paying a big bill the day it breaks. The same sum spread over months is easy to carry, while the sudden bill is a shock.",
            "A pilot reads a handful of gauges: height, speed and fuel. Those simple numbers show whether the flight is on course. A cockpit covered in hundreds of dials would hide that."
          ],
          "ask": [
            "r3",
            "r4"
          ]
        },
        {
          "id": "case",
          "title": "Three plants, one board",
          "example": {
            "kind": "faded",
            "text": "A group has three plants. Plant A has its own strong automation department. Plants B and C each have one technician for everything. Centrally there is an IT department of twelve people without OT knowledge. Together they run 90 line PCs with a life of 6 years.\n\nThe board wants to “bring IT and OT together”, but does not know how.",
            "ask": "Which model fits, and which three agreements do you arrange first?",
            "reveal": "A joint model fits well: a small central OT team with people from plant A and IT, which sets standards and supports B and C. The plants stay responsible for their own lines.\n\nFirst agreements: an OT steering group with the plant managers; three standards, namely network zones, PLC backups and remote access; and a lifecycle budget. The 90 PCs wear out over their life, so reserve budget every year and plan the replacements in the existing stops, with the builders."
          },
          "ask": [
            "r0",
            "c1"
          ]
        }
      ],
      "said": "What the plant manager says: “I’m happy to follow IT standards. But then I want someone on that team who knows what a stop costs.”",
      "recall": [
        {
          "q": "A group with three plants puts OT under its central IT department, which has no OT knowledge. A year later the network is tidy, but the plants are unhappy. Which complaint would you most expect?",
          "options": [
            "IT changes that land in busy weeks, planned by people far from the line",
            "Network rules that differ per plant, since IT lets the plants write their own",
            "Arguments inside one mixed team about which of its two bosses gets to decide",
            "Machine builders kept out, since the plants refuse them remote access"
          ],
          "answer": "IT changes that land in busy weeks, planned by people far from the line",
          "hint": "Think about who now decides, and what they see of the daily work.",
          "why": "OT under IT gives one network and security policy. The risk is that the people deciding have too little feel for production."
        },
        {
          "q": "The controls of your plant have a security hole. Closing it costs a day of downtime. The hole can stop production, but cannot hurt anybody. According to the standard IEC 62443, who decides whether you wait another month?",
          "options": [
            "The manufacturer, because the hole is in its product",
            "The integrator, because it built the system in the plant",
            "The plant, because it owns the installation",
            "The government, because it sets the rules"
          ],
          "answer": "The plant, because it owns the installation",
          "why": "The standard calls the plant the asset owner: it bears the damage if things go wrong, so it chooses which risk to take. The manufacturer supplies an update and the integrator helps install it, but they do not decide for the plant. If somebody can get hurt, waiting is not an option: then you stop."
        },
        {
          hint: 'A steering group steers. Which of these four is steering, not doing the work itself?',
          "q": "A group with several plants sets up an OT steering group. What is the main task of that group?",
          "options": [
            "It sets standards together and makes the calls",
            "It advises the IT director, who then sets the standards",
            "It buys the new machines for the plants",
            "It carries out and delivers the OT projects in the plants"
          ],
          "answer": "It sets standards together and makes the calls",
          "why": "IT, OT, production and maintenance sometimes want different things, for example about who may log in remotely. Without a joint meeting each plant decides for itself, or it is left lying. The plants do the projects and the buying; the steering group makes sure they follow the same rules."
        },
        {
          "q": "A plant replaces old controllers and line PCs only when they break, and then looks for money in a running project. The technical manager wants to set aside a fixed amount every year. What is his best argument?",
          "options": [
            "Then the systems are replaced after a fixed period of ten years",
            "Now the bill comes at once, often in the middle of a failure",
            "Then the systems can be replaced in one big round",
            "Now the plant pays twice for the software licences"
          ],
          "answer": "Now the bill comes at once, often in the middle of a failure",
          "why": "These systems last long, so for years they cost nothing and then suddenly a lot. If that happens during a failure, you also pay rush charges and downtime. With a yearly amount, a lifecycle budget, you choose the moment yourself. A fixed ten years is not needed: one system wears out sooner than another."
        },
        {
          "q": "A steering group agreed that every controller (PLC) in the plant has a recent backup of its program. Half a year later the group wants to see whether that is happening. Which figure do you ask for?",
          "options": [
            "The percentage of PLCs with a backup from this month",
            "The number of backups that were made this month",
            "The percentage of technicians who had the instruction",
            "The percentage of PLCs with the software for backups"
          ],
          "answer": "The percentage of PLCs with a backup from this month",
          "why": "The agreement is about every PLC, so you want to know what share meets it. A large number of backups can come from the same few PLCs over and over. Instruction and software are needed to start, but show activity and not the result. It is the PLC without a backup that gives you long downtime after a failure."
        }
      ],
      "practice": [
        {
          "q": "An OT steering group sets standards for a group of plants. Which of these belong to those standards? Select all that apply.",
          "kind": "all",
          "options": [
            "The naming convention",
            "The colour of the HMI screens in one plant",
            "Network zones",
            "Backups of PLCs",
            "Remote access for builders"
          ],
          "answers": [
            "The naming convention",
            "Network zones",
            "Backups of PLCs",
            "Remote access for builders"
          ],
          "why": "The question each time is: does it hurt the plants if each does it differently? With names it does, because then you cannot compare figures. With network zones, backups and remote access too, because one weak plant is a way in to the rest. The colour of a screen in one plant does not touch the others."
        },
        {
          "q": "A group of plants wants to manage the computers and controllers on the floor (OT) in the same way everywhere. The plan contains three terms. What does each term mean?",
          "kind": "match",
          "pairs": [
            [
              "Governance",
              "Agreements on who decides, which standards apply and how you check them"
            ],
            [
              "OT steering group",
              "A standing meeting of IT, OT, production and maintenance"
            ],
            [
              "Lifecycle budget",
              "A yearly reserve for replacing systems at the end of their life"
            ]
          ],
          "why": "Without governance each plant chooses something different and nobody feels responsible. The steering group is where IT, OT, production and maintenance make those agreements together. The budget makes sure that an agreement such as “replace before it breaks” can also be paid for."
        }
      ],
      "situation": {
        "scene": "The CFO of a food group asks: “IT wants an OT team of four people, engineering wants to do it themselves. Which should I choose?” A decision is needed by next week.",
        "ask": "What do you advise, and what do you base it on?",
        "model": "I would not start with the reporting line, but with the tasks and agreements. Which standards do we want, such as network zones, backups and remote access, who sets them and who checks? Then you see which team needs which knowledge. Often a small joint team with people from both worlds works, with an OT steering group and a lifecycle budget. I propose taking that decision with three measures, so you can see in a year whether it works.",
        "rubric": [
          "Starts with tasks and standards, not the reporting line",
          "Names a steering group and a lifecycle budget",
          "Proposes measures to track the result"
        ]
      },
      "sayIt": "Explain to a CFO in 60 seconds how you organise IT/OT convergence and why budget is part of it.",
      "terms": [
        {
          "term": "Governance",
          "def": "The agreements on who decides, which standards apply and how you check they are followed."
        },
        {
          "term": "OT steering group",
          "def": "A standing meeting of IT, OT, production and maintenance that sets standards and makes the calls."
        },
        {
          "term": "Asset owner",
          "def": "IEC 62443: the company that owns and operates the installation and stays ultimately responsible."
        },
        {
          "term": "Product supplier",
          "def": "IEC 62443: supplies components such as PLCs and switches."
        },
        {
          "term": "Service provider",
          "def": "IEC 62443: builds or maintains the installation, such as an integrator."
        },
        {
          "term": "Lifecycle budget",
          "def": "A yearly reserve to replace systems at the end of their life."
        }
      ]
    }
  ]
};
