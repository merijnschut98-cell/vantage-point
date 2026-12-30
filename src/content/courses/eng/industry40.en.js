// eng.industry40 (EN): Data and digital manufacturing, in 4 topics × 4 levels: data quality, dashboards and visual management, integration, AI and models.
export default {
  "lessons": [
    {
      "id": "eng.industry40.dimensions",
      "gist": "Data quality means fit for the intended use; you measure it along six dimensions, each as the share of records that pass a rule.",
      "title": "Six dimensions of data quality",
      "pre": [
        {
          "q": "A stop log has a reason filled in for every stop, but operators often pick the first reason in the list to get on with their work. Which quality problem is this?",
          "options": [
            "Completeness: fields are left empty",
            "Timeliness: the data arrive too late",
            "Accuracy: the values do not match what happened",
            "Uniqueness: the same stop is stored twice in the log"
          ],
          "answer": "Accuracy: the values do not match what happened",
          "why": "Every field is filled in, so the log is complete, but the reasons do not reflect reality: an accuracy problem."
        }
      ],
      "parts": [
        {
          "id": "fit",
          "title": "Fit for the use",
          "teach": [
            "Data quality means data fit for the use you have in mind. The same stop log can be good enough for a monthly Pareto chart and too poor for a live screen.\n\nTo talk about it precisely, the UK chapter of DAMA, the international association of data-management professionals, described six dimensions of data quality in 2013: completeness, uniqueness, timeliness, validity, accuracy and consistency. Many data-quality tools and the UK government’s framework use the same six."
          ],
          "why": [
            "Data are never good or bad in themselves; they are only good enough for a job. That is why quality is judged against the use, and why six separate dimensions help pin down what exactly falls short."
          ],
          "simpler": [
            "Think of a pair of shoes. They are fine for a walk to the shop and useless for a mountain hike. Data work the same way: the same list can be good enough for one job and too poor for another, so you judge it against the job."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "complete",
          "title": "Complete and unique",
          "teach": [
            "Completeness: are all the required values there? A stop without a reason is incomplete. Measure it against what the use needs, not by counting empty cells: an optional comment field left empty is not a defect.\n\nUniqueness: is each real event recorded once? A stop that the MES logs automatically and an operator logs again by hand, with two different reasons, counts twice in your Pareto chart."
          ],
          "why": [
            "A field left empty carries no information, and a duplicate carries too much. Each one distorts totals in its own way, which is why they are checked separately."
          ],
          "simpler": [
            "Imagine a class list with some names missing and some names written twice. With missing names you count too few pupils, with double names too many. Completeness asks whether everything is there; uniqueness asks whether each thing is there only once."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "timely",
          "title": "On time and valid",
          "teach": [
            "Timeliness: are the data there when the decision is made? Last week’s scrap figures are timely for a monthly review and too late for the start-of-shift meeting.\n\nValidity: does each value fit the agreed format and range? A cycle time of minus 3 seconds or a date of 31 February is invalid, and a simple rule catches it automatically."
          ],
          "why": [
            "A decision can only use what has arrived by then, so age matters as much as content. A rule on format or range can run on every record without a person, because the limits are known in advance."
          ],
          "simpler": [
            "A weather forecast is useless if it arrives after the rain. That is timeliness: the data must be there when you decide. Validity is like a form that refuses a birth date of 31 February: a simple check on the shape of the answer."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "accuracy",
          "title": "Accurate and consistent",
          "teach": [
            "Accuracy: does the value match what really happened? This is the hardest one, because an inaccurate value can still be valid: a stop booked as “material shortage” that was really a breakdown passes every format rule.\n\nConsistency: does the same fact agree across systems and over time? If the MES says 9,800 good parts and ERP 9,500 for the same order, the two are inconsistent: one is wrong, or they count differently."
          ],
          "why": [
            "A rule can only compare a value with other values or with limits, not with what happened on the floor. So a wrong value that looks normal gets through every check, and only a look at reality finds it."
          ],
          "simpler": [
            "A thermometer can show a believable temperature and still be wrong by a few degrees. You only find out by checking it against a reliable one. Accuracy means checking the value against reality.\n\nConsistency asks whether two systems tell the same story about the same fact."
          ],
          "ask": [
            "r2",
            "r3",
            "c0"
          ]
        },
        {
          "id": "measure",
          "title": "Measure it",
          "model": { "id": "eng.industry40.dimensions.measure", "after": 0 },
          "teach": [
            "Measure each dimension as the share of records that pass a rule, for example “92% of stops have a reason”. That turns “the data are bad” into a number that can improve.\n\nWhat experts argue about: which dimension matters most. For a performance report, accuracy and completeness usually come first; for a live screen, timeliness. The sharp question: “Which dimension is the problem here, and what share of the records passes?”"
          ],
          "why": [
            "A number can be tracked and improved; a feeling cannot. Turning each dimension into a pass rate also shows which dimension is the actual problem, so effort goes to the right place."
          ],
          "simpler": [
            "A doctor does not just say that you feel unwell: she measures your temperature and blood pressure, so you can see what is wrong and whether it improves. A pass rate does that for data: a figure per dimension, such as the share of stops that have a reason."
          ],
          "example": {
            "kind": "worked",
            "text": "You get an export of last month’s 1,200 stops at a bottling plant and check it before building a Pareto chart.\n\nStep 1, completeness: 180 stops have no reason, so 1,020 of 1,200 = 85% are complete. Step 2, validity: 24 stops have a zero or negative duration, so 2% are invalid. Step 3, uniqueness: 36 stops appear twice, once from the machine and once typed by an operator. Step 4, accuracy: you watch the line for two hours and find 3 of 14 reasons were wrong. Step 5: remove the duplicates first, because they inflate every bar, and show the Pareto with these quality numbers next to it."
          },
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "What the data analyst says: “Every field is filled in, so the data are complete. Whether they are right is another question.”",
      "recall": [
        {
          hint: 'Read the name of the dimension: completeness. What would a fully complete field score, and how far is this one from that?',
          "q": "A month has 2,400 recorded stops and 312 of them have no stop reason. Which statement about the completeness of the reason field is right?",
          "why": "Completeness is the share of records that pass: 2,088 of 2,400 have a reason, about 87%. The 13% is the gap, not the completeness.",
          "options": [
            "About 13%: the share of stops without a reason",
            "Unknown until the accuracy has been checked first",
            "312: the number of stops without a reason",
            "About 87%: the share of stops with a reason"
          ],
          "answer": "About 87%: the share of stops with a reason"
        },
        {
          "q": "The data of a machine show a cycle time of −3 seconds. That is impossible, and a simple rule (“a cycle time is greater than zero”) picks it out. Which demand on good data does this value fail?",
          "options": [
            "Timeliness: the value is there at the moment you need it",
            "Uniqueness: the same event is in there just once",
            "Completeness: a value has been filled in where it should be",
            "Validity: the value fits within the agreed limits"
          ],
          "answer": "Validity: the value fits within the agreed limits",
          "why": "There is a number, so the field is not empty. But the number cannot exist, and a rule sees that without anyone looking. Beware: 30 seconds also passes the rule, even if it was really 40. So valid is not yet accurate."
        },
        {
          hint: 'Take a typed-in stop of 45 minutes. What can a rule on the screen check about it, and what not?',
          "q": "You want to know whether the data in a list of machine stops are good. A computer finds empty fields and duplicate rows easily. Whether a stop reason that was filled in is really true is much harder. Why?",
          "options": [
            "A wrong reason looks just the same as a right one",
            "Rules for stop reasons must be written by the software supplier",
            "The computer cannot compare text, though it can compare numbers",
            "You first need a full year of stops to compare with"
          ],
          "answer": "A wrong reason looks just the same as a right one",
          "why": "If it says “breakdown” while the material had run out, the field is filled and the reason exists in the list. No rule raises an alarm. You notice only when you compare with what really happened, for example by watching a shift. This is called accuracy."
        },
        {
          "q": "An order is closed and fully booked. The production system (MES) shows 9,800 good parts, the business system (ERP) 9,500. Neither has missing fields or duplicate rows. Which problem with the data do you see here?",
          "options": [
            "Consistency: two systems say different things about the same fact",
            "Uniqueness: one event has been recorded more than once",
            "Completeness: in some of the rows something was not filled in",
            "Timeliness: one system gets the figures later than the other"
          ],
          "answer": "Consistency: two systems say different things about the same fact",
          "why": "You do not know yet which number is wrong, only that they contradict each other. Sometimes it is a fault in the interface, sometimes they count differently, with or without rejects for example. Arriving later does not explain it here, because the order is already closed."
        },
        {
          "q": "A plant uses the same stop log for a monthly Pareto chart and for a live screen at the line. Which statements about the quality of those data are true? Select all that apply.",
          "kind": "all",
          "options": [
            "The log can be good enough for the monthly chart and too poor for the live screen",
            "Data quality is the same whatever the data are used for",
            "The six dimensions of data quality give you words for what falls short",
            "A good score on one dimension proves the data fit any use",
            "Quality is judged against the job the data must do"
          ],
          "answers": [
            "The log can be good enough for the monthly chart and too poor for the live screen",
            "The six dimensions of data quality give you words for what falls short",
            "Quality is judged against the job the data must do"
          ],
          "why": "Quality means fit for the use, so one log can pass for a monthly chart and fail for a live screen. The six dimensions name what exactly falls short, and one good dimension says nothing about the others."
        },
        {
          "q": "A list of machine stops has rows without a reason, duplicate rows and odd times. A colleague says: “Those data are bad.” What is the most useful next step?",
          "options": [
            "Replace the stop data by a fresh export and carry on",
            "Delete the records that look odd and carry on as before",
            "For each kind of error, count what share of the rows is good",
            "Wait until accuracy has been checked for the stops one by one"
          ],
          "answer": "For each kind of error, count what share of the rows is good",
          "why": "“Bad” does not say what to repair. If 98% of the times turn out fine but 30% lack a reason, you know where to start. And next month you see whether it is improving. Throwing out odd rows hides exactly where things go wrong."
        }
      ],
      "practice": [
        {
          "q": "You check whether the stop records of a line can be trusted. You do that on four points. Which question goes with each point?",
          "kind": "match",
          "pairs": [
            [
              "Completeness",
              "Is everything filled in for each stop?"
            ],
            [
              "Uniqueness",
              "Is each stop in there just once?"
            ],
            [
              "Timeliness",
              "Are the data there in time for the morning meeting?"
            ],
            [
              "Consistency",
              "Do two systems say the same about the same stop?"
            ]
          ],
          "why": "Data can be good on one point and not on another. A list without empty fields can still contain double stops, or arrive after the meeting. That is why you ask the questions separately. There are two more: is the value right, and is it in the agreed form?"
        }
      ],
      "situation": {
        "scene": "A plant manager at a dairy wants a downtime Pareto chart by Friday. The analyst says: “The data are useless, we can’t do it.” You have the export open in front of you.",
        "ask": "What do you say?",
        "model": "Let’s make “useless” concrete. What share of stops has a reason, how many are duplicates, how many have impossible durations? If 85% have a reason and we remove the duplicates, a Pareto is useful as long as we print those numbers next to it. Meanwhile we start fixing the biggest gap at the source.",
        "rubric": [
          "Turns “bad data” into named dimensions",
          "Measures each dimension as a share of records",
          "Uses the data with its quality stated, while fixing the source"
        ]
      },
      "sayIt": "Explain to a production manager in 60 seconds the six dimensions of data quality, with one shop-floor example each.",
      "terms": [
        {
          "term": "Completeness",
          "def": "Whether all values that the use requires are present, such as a reason for every stop."
        },
        {
          "term": "Uniqueness",
          "def": "Whether each real event or object is recorded only once."
        },
        {
          "term": "Timeliness",
          "def": "Whether data are available when the decision that needs them is made."
        },
        {
          "term": "Validity",
          "def": "Whether a value fits the agreed format and range, such as a cycle time above zero."
        },
        {
          "term": "Accuracy",
          "def": "Whether a value matches what really happened in the real world. For an inspection system or an ML model, “accuracy” means something else: the share of correct verdicts."
        },
        {
          "term": "Consistency",
          "def": "Whether the same fact agrees across systems and over time."
        }
      ]
    },
    {
      "id": "eng.industry40.machinedata",
      "gist": "Automatic capture beats manual logging for when and how long; for the why you still need people.",
      "title": "Capturing machine data: manual or automatic",
      "pre": [
        {
          "q": "A plant compares four weeks of operator-logged stops with stops captured automatically from the machines. What usually shows up?",
          "options": [
            "Both show about the same stop time, within a few percent",
            "The operators show more, because they count waiting time too",
            "The machines show far more stop time, mostly in short stops",
            "The machines miss most of the long breakdowns of the month"
          ],
          "answer": "The machines show far more stop time, mostly in short stops",
          "why": "Nobody writes down a stop of forty seconds: by the time you have a pen, the line is running again. The machine does see it, and all the others like it. Together they often add up to hours. Long breakdowns usually are on paper, because they stand out."
        }
      ],
      "parts": [
        {
          "id": "auto",
          "title": "Automatic or by hand",
          "teach": [
            "Automatic capture beats manual logging for when and how long: machines record to the second, while people round, forget short stops and fill in the log at the end of the shift.\n\nPeople are still needed for why. A common set-up asks the operator for a reason only for stops above a threshold, say two minutes (a choice, not a standard). In data-quality terms: automatic capture fixes the completeness and accuracy of durations; the reason stays a human field."
          ],
          "why": [
            "A machine reads its own state every cycle without tiring or rounding. A person has to notice, remember and write it down later, so short stops slip through."
          ],
          "simpler": [
            "Compare a fitness watch with a diary. The watch counts every step without being asked. In the diary you write down only what you remember, and the short walks are forgotten. A machine that logs its own stops is the watch; the operator’s log is the diary."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "signal",
          "title": "How a signal leaves the machine",
          "teach": [
            "How the signal leaves the machine is covered in IT/OT on the shop floor (eng.ot). In short: newer machines offer OPC UA, the vendor-neutral standard (IEC 62541) that carries values together with their names, units and structure, with built-in security. Older machines often speak only Modbus, a simple protocol from the 1970s, or a proprietary one.\n\nAn edge gateway, a small industrial computer near the machines, reads the data, buffers it when the network drops, and forwards it."
          ],
          "why": [
            "Modbus sends bare numbers from fixed memory addresses, so someone must know what each one means. OPC UA sends the name, unit and structure along with the value, and an edge gateway collects both kinds at the machine."
          ],
          "simpler": [
            "Think of two people handing you data. One gives you a page of numbers with no labels. The other gives you a table with headings and units. OPC UA is the labelled table; Modbus is the page of bare numbers. The gateway is the clerk who collects both and keeps them safe if the line goes down."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "retrofit",
          "title": "Retrofitting an old machine",
          "teach": [
            "A machine with no data port can be retrofitted: a current clamp around the power cable, or a sensor on the stack light, the red, yellow and green signal tower, wired to an edge gateway. That gives running or stopped and a count, often for a few hundred euros per machine.\n\nThe catch: you must agree what each signal means. Does yellow mean “waiting for material” or “stopped”? Check it on the floor before anyone sees a number."
          ],
          "why": [
            "A stack light already shows the machine’s state to people, so a sensor on it gives the computer the same view. The colours only mean what people agreed they mean."
          ],
          "simpler": [
            "Think of a car with no display that shows its speed. You can still hang a small sensor on the wheel. It does not know why the car slows; it only reports slow or fast. A sensor on a stack light is the same: it reports a colour, and you must agree what the colour means."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "sampling",
          "title": "How often to sample",
          "teach": [
            "The sampling rate, how often you take a value, must fit the signal. Machine states are best captured as events, the moment they change. Temperatures need a value every few seconds. Vibration needs thousands of samples per second: more than twice the highest frequency you want to see (the Nyquist criterion), and analysers typically use 2.56 times.\n\nSample too slowly and short stops disappear; sample everything too fast and storage fills with noise."
          ],
          "why": [
            "A signal that changes quickly needs many looks to be seen at all. Look too rarely and a short stop falls between two readings, as if it never happened. Look far more often than needed and you only store noise."
          ],
          "simpler": [
            "Imagine watching a door by looking up once a minute. Someone who walks in and out within seconds is never seen. To catch them you must look more often, or let the door ring a bell the moment it opens. For a slow temperature, a look every so often is plenty."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "clean",
          "title": "Cleaning and context",
          "teach": [
            "Raw data needs cleaning: a counter rollover, where a counter passes its maximum and jumps back to 0; clocks that drift between systems; dead sensors that flatline; mixed units. Then comes contextualisation: adding which order, product and shift was running, because a stream of tag values, the named data points in a PLC, means nothing without it.\n\nThe question that exposes a weak setup: “What does ‘stopped’ mean in this signal, and how did you check it on the floor?”"
          ],
          "why": [
            "Counters have a fixed size, clocks run slightly differently and sensors fail without saying so. Each of these makes the raw stream mislead in its own way, so it must be repaired before it means anything."
          ],
          "simpler": [
            "Think of the trip meter on a bike. When it reaches its highest number it starts again from zero, and the ride looks short unless you know. Two watches never show exactly the same time, either. Cleaning data means correcting such quirks. Adding the order and product tells you what the numbers were about."
          ],
          "example": {
            "kind": "worked",
            "text": "A client retrofitted stack-light sensors on twelve old presses. After two weeks the data show 61% availability; the manual logs for the same period say 84%. The production manager says the sensors are wrong.\n\nStep 1: time one press for a shift with a stopwatch and compare with the data, stop by stop. Step 2: yellow counts as “stopped”, but on these presses it means waiting for material or for the operator. That is still lost time, but a different loss from a breakdown, so it gets its own category. Step 3: add up the short stops the manual log missed. Step 4: share both numbers with the explanation, then a Pareto chart of stop lengths and causes, biggest first."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What engineers say: “The manual log shows the long stops. The PLC shows the hundreds of two-minute stops nobody writes down.”",
      "recall": [
        {
          "q": "A system measures how long a machine stands still. Only after five minutes does it ask the operator why. This week it stood still 20 hours, 12 with a reason. A manager suspects a measuring error. What do you say?",
          "options": [
            "You are right: the sensors missed the stops without a reason",
            "You are right: a stop without a reason also loses its length",
            "Not so: short stops do count, but they get no reason",
            "Not so: the total counts some of the long stops twice"
          ],
          "answer": "Not so: short stops do count, but they get no reason",
          "hint": "Which stops can appear in one figure and not in the other?",
          "why": "The machine records every stop and its length itself, so the total holds them all. A person fills in the reason, and is asked only after five minutes. Many short stops together are then hours without a reason. Nothing is lost, you just do not know yet why the machine stops briefly so often."
        },
        {
          hint: 'Bare numbers arrive from a machine you do not know. What would you want arranged before another system works with them?',
          "q": "Machines can pass their data to other systems through the OPC UA standard. What does it add compared with a plain list of values?",
          "options": [
            "A higher sampling rate than other industrial protocols",
            "A built-in historian that stores the values for years",
            "Automatic cleaning of bad, missing and duplicate values",
            "A model with names, units and structure, plus security"
          ],
          "answer": "A model with names, units and structure, plus security",
          "why": "OPC UA describes what each value means and secures the connection, which plain register reads do not."
        },
        {
          hint: 'Picture a wheel on film: with too few frames it seems to stand still. How many samples per wave do you need?',
          "q": "A gearbox vibrates, and you want to measure vibrations that go back and forth up to 1,000 times per second. A sensor looks a fixed number of times per second. How often must it look at least to see such a vibration properly?",
          "options": [
            "Once per second, because a gearbox changes slowly",
            "Over 2,000 times per second, so more than twice as fast",
            "Just as often: 1,000 times per second",
            "About 100 times per second, because an average will do"
          ],
          "answer": "Over 2,000 times per second, so more than twice as fast",
          "why": "You must see at least the top and the bottom of each vibration, so more than two readings each time. If you measure just as fast as the vibration, you keep hitting the same point and the gearbox seems to stand still. In practice people take a bit extra: about 2,560 times per second."
        },
        {
          "q": "A machine counts its products. The data first show 65,535 and a second later 0, while the machine simply keeps running. What is the most likely cause?",
          "options": [
            "The controller failed and lost its memory",
            "The network passed on an empty value",
            "The counter was full and started again",
            "The counter was set to zero at the shift change"
          ],
          "answer": "The counter was full and started again",
          "why": "Think of a car’s mileage counter that jumps back to 00,000 after 99,999. This counter cannot go beyond 65,535, the largest number that fits in 16 bits. If your report blindly takes the difference, 65,535 parts seem to have vanished. Make it recognise the jump and count on."
        },
        {
          "q": "A client wants stop data from an old press that has no data port. Which statements about retrofitting it are true? Select all that apply.",
          "kind": "all",
          "options": [
            "A current clamp or a stack-light sensor can show running or stopped",
            "Once wired, the signal also tells you why the machine stopped",
            "The meaning of the colours must be checked on the floor first",
            "The press needs a new PLC inside it before anything can be read",
            "Nothing needs checking on the floor once the sensor is wired"
          ],
          "answers": [
            "A current clamp or a stack-light sensor can show running or stopped",
            "The meaning of the colours must be checked on the floor first"
          ],
          "why": "A clamp or light sensor gives running or stopped and a count, but not the reason, and no new PLC is needed. What each colour means must be checked on the floor before anyone sees a number."
        }
      ],
      "practice": [
        {
          "q": "You connect a machine to get data out of it. How often do you record each signal?",
          "kind": "match",
          "pairs": [
            [
              "Whether the machine runs or stands still",
              "At the moment it changes"
            ],
            [
              "The temperature of an oven",
              "One value every few seconds"
            ],
            [
              "The vibration of a gearbox",
              "Thousands of times per second"
            ]
          ],
          "why": "An oven warms up slowly, so measuring more often mostly fills your disks. Vibration goes back and forth hundreds of times a second; measure too little and you miss it. And running or standing still changes only now and then: there you want the exact moment."
        }
      ],
      "situation": {
        "scene": "You’re at the kick-off of a machine-connectivity pilot. The OEM of a 2008 injection moulding machine says opening up its data costs €15,000 per machine. The sponsor is ready to drop that machine from the pilot.",
        "ask": "What do you ask?",
        "model": "What questions do we want this machine’s data to answer? If it is mainly running or stopped and the count, a stack-light or current sensor may give us that for a few hundred euros. Which interfaces does the controller already have, like OPC UA, Modbus or Euromap, the standard data interface of injection moulding machines? We only pay the OEM if we need process data that a simple sensor cannot give.",
        "rubric": [
          "Starts from the questions the data must answer",
          "Proposes a cheap retrofit sensor for state and count",
          "Asks which interfaces or protocols already exist"
        ]
      },
      "sayIt": "Explain to a production manager in 60 seconds why automatic stop capture shows more downtime than his manual log.",
      "terms": [
        {
          "term": "OPC UA",
          "def": "Vendor-neutral standard for secure, structured machine-to-system data exchange (IEC 62541)."
        },
        {
          "term": "Edge gateway",
          "def": "Small computer near the machines that reads, buffers and forwards their data."
        },
        {
          "term": "Sampling rate",
          "def": "How many values per second you take of a signal; must be more than twice the highest frequency you want to see."
        },
        {
          "term": "Counter rollover",
          "def": "A counter passing its maximum, such as 65,535, and jumping back to 0; cleaning must stitch the count together."
        },
        {
          "term": "Contextualisation",
          "def": "Adding order, product and shift to raw machine data so it means something."
        }
      ]
    },
    {
      "id": "eng.industry40.mes",
      "gist": "An MES is only as good as its master data: an ideal cycle time set at a norm, not top speed, flatters performance.",
      "title": "Master data, MES and the OEE trap",
      "pre": [
        {
          "q": "When a machine stops, the operator types in how long and why, on a screen of the production system (MES). Which stops go missing there most often?",
          "options": [
            "Long stops that need maintenance",
            "Planned stops for changeovers between products",
            "Stops at the start of a shift",
            "Short stops of a few minutes"
          ],
          "answer": "Short stops of a few minutes",
          "why": "Short stops are frequent and feel unimportant, so people skip them, even though together they can cost hours a shift."
        }
      ],
      "parts": [
        {
          "id": "job",
          "title": "What an MES does",
          "teach": [
            "An MES runs the shop floor between ERP and the machines. Its core jobs: dispatching, releasing orders to lines in a set sequence; tracking work in progress and material; recording quality checks, traceability, downtime and OEE. Some plants buy a package, such as Siemens Opcenter or AVEVA MES; others build their own.\n\nThe hard part is never the screens. It is the master data, and the discipline to keep it right."
          ],
          "why": [
            "An ERP plans in days and weeks, while a machine acts in milliseconds. Something has to turn the plan into jobs per line and record what really happened, and that is the gap an MES fills."
          ],
          "simpler": [
            "Think of a restaurant. The owner decides the menu for the week, the cook makes one dish at a time, and a head waiter hands out the orders and notes what was served. The MES is the head waiter between the plan and the stove."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "master",
          "title": "Master data",
          "teach": [
            "Master data is the fixed reference data the MES runs on: routings (the steps per product), cycle times, bills of material. Many MES projects stall because it is cleaned up too late, or because operators get extra typing and nothing back.\n\nOne wrong master-data value spreads into every report that uses it, for years. That makes master data the first place to look when a KPI seems too good or too bad."
          ],
          "why": [
            "Every report multiplies, adds or compares master data, so one wrong value is reused each time a report runs. The error is repeated, not fixed, until someone corrects the source."
          ],
          "simpler": [
            "Think of a recipe card. If the card says too little flour, every cake you bake from it goes wrong, however well you bake. Master data are those recipe cards for the MES: routings, times and material lists."
          ],
          "ask": [
            "r5"
          ]
        },
        {
          "id": "oee",
          "title": "The OEE trap",
          "teach": [
            "OEE in MES is only as good as its settings. The most common error: the ideal cycle time, the fastest realistic time per unit, is set to a planned standard instead of the machine’s real best rate, so performance looks close to 100%. Definitions also differ: is a lunch break planned time?\n\nThe question that exposes a flattering OEE: “What ideal cycle time is in the system, and where did it come from?”"
          ],
          "why": [
            "Performance compares real output with what the line could do at its best. A slower yardstick makes the same output look better, so the number rises without a single extra pack being made."
          ],
          "simpler": [
            "Imagine grading a runner against a slow friend’s time instead of the world record. She looks fast, though nothing about her running changed. The ideal cycle time is the record the line is measured against. Set it too slow and the score flatters."
          ],
          "example": {
            "kind": "faded",
            "text": "The MES at a packaging client shows line 3 at 82% OEE, the best in the plant. Availability is 90%, quality 92%, and performance 99%.\n\nYou check the master data: the ideal cycle time is set to 2.4 seconds, taken from the costing standard. The machine builder rates the line at 2.0 seconds per pack, and operators say it has run at that speed for hours on good days.",
            "ask": "What would you do next?",
            "reveal": "Recalculate performance with the real ideal rate: 99% × 2.0 ÷ 2.4 ≈ 82.5%. OEE then becomes 90% × 82.5% × 92% ≈ 68%, not 82%. Line 3 is not the best line; its performance rate hides a speed loss of about 17 points.\n\nPropose setting the ideal cycle time from the nameplate or the best demonstrated rate, for every line, and agree in writing what counts as planned time. Expect resistance, because the numbers will drop overnight. Present it as finding capacity, not as the line getting worse."
          },
          "ask": [
            "r0",
            "r3"
          ]
        },
        {
          "id": "reason",
          "title": "Reason codes",
          "teach": [
            "Good downtime registration splits the work. The machine records the state and duration automatically; the operator adds the reason as a reason code from a list.\n\nKeep the list short and in a tree: a few main reasons with sub-reasons. If “other” takes more than roughly 10 to 15% of the downtime (a rule of thumb), the list does not fit reality, and nobody can act on the data."
          ],
          "why": [
            "The machine knows when and how long, but not why. Only a short, clear list is quick enough to use while the line runs; with a poor list people pick whatever comes first."
          ],
          "simpler": [
            "A drop-down list of reasons is like the menu at a snack bar. With a clear menu you quickly find what you want. With a confusing one you point at whatever is on top. If most people point at “other”, the menu is wrong, not the customers."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "trace",
          "title": "Traceability",
          "teach": [
            "Traceability, or genealogy, links which raw-material lots (batches) went into which finished lots or serial numbers, backwards and forwards. In a recall, tight traceability means you recall one day’s production instead of a month’s; food, pharma and automotive customers often demand it.\n\nExperts argue about buying versus building an MES: a package brings proven functions but forces its way of working; own software fits but depends on a few people. Ask: who maintains the master data after go-live?"
          ],
          "why": [
            "Each finished lot is linked to the material lots that went into it, in both directions. That link lets you start from a bad lot and find only the products that used it."
          ],
          "simpler": [
            "Think of a baker who writes down which bag of flour went into which batch of bread. If one bag turns out to be bad, she knows exactly which loaves to call back, instead of all the bread of the month."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        }
      ],
      "said": "What engineers say: “Half our downtime is booked as ‘other’. The MES knows the line stopped; it just doesn’t know why.”",
      "recall": [
        {
          "q": "The production system (MES) shows the performance rate of line 3 as part of its OEE figure. Which two things does that performance rate set against each other?",
          "why": "Performance is about speed: actual output against the ideal. Run time against planned time is availability, and good against total parts is quality.",
          "options": [
            "The hours the line ran against the hours it was planned",
            "Real output against what the ideal cycle time allows",
            "The good parts made against the total parts it made",
            "The output of this line against the best line in the plant"
          ],
          "answer": "Real output against what the ideal cycle time allows"
        },
        {
          "q": "A supplier reports that one lot of raw material was bad. Your plant has recorded for each product which lot is in it. You have to call products back. What does that record give you?",
          "options": [
            "You know sooner what went wrong at the supplier",
            "You call back just what holds the bad material",
            "You need not warn the customers and authorities",
            "The supplier becomes liable for the whole recall"
          ],
          "answer": "You call back just what holds the bad material",
          "why": "Without those data you must call back everything that might contain the bad material, sometimes weeks of production. Now you call back just the boxes that really hold it. You still have to warn the customers who got them. This is called traceability."
        },
        {
          "q": "At each stop an operator picks a reason from a list in the production system (MES). For 35% of downtime it says “other”. What is the most likely problem?",
          "options": [
            "Operators are deliberately hiding their stops",
            "The machines send the wrong states to the MES system",
            "The reason list does not fit what really happens",
            "The MES supplier limits the number of downtime reasons in the list"
          ],
          "answer": "The reason list does not fit what really happens",
          "why": "If “waiting for pallets” is not in the list, you pick “other” and get back to work. A very long list has the same effect. Join a shift, write down what really happens and change the list together with the operators. Only then do you see where the time goes."
        },
        {
          hint: 'The standard must show what the machine can really do. Where do you get that: from wishes, averages or something else?',
          "q": "The production system (MES) works out whether a machine runs too slowly. It compares the real time per part with an ideal time, which you have to fill in. Where do you get that ideal time?",
          "options": [
            "From the nameplate, or the best speed the machine has proven",
            "From the cost price, because finance already works with that time",
            "From last year’s average, because that was really measured",
            "From the planner, who agreed it with the line leader"
          ],
          "answer": "From the nameplate, or the best speed the machine has proven",
          "why": "You want to see how much speed you lose compared with what the machine can do. An average or an agreed time already has the slow running built in. The line then neatly scores 100% and the loss stays out of sight."
        },
        {
          "q": "A production system (MES) sits between the plan in the office and the machines on the floor. Which jobs belong to it? Select all that apply.",
          "kind": "all",
          "options": [
            "Releasing orders to lines in a set sequence",
            "Recording downtime and its reasons",
            "Choosing which customer orders the plant accepts and at what price",
            "Tracking material and work in progress",
            "Running the control logic that moves the machine"
          ],
          "answers": [
            "Releasing orders to lines in a set sequence",
            "Recording downtime and its reasons",
            "Tracking material and work in progress"
          ],
          "why": "The MES sits between plan and machine: orders, material, quality, downtime. Choosing which customer orders to accept and at what price belongs to the ERP, and the control logic runs in the PLC."
        },
        {
          "q": "The production system holds, per product, how long making one part should take. A planner discovers that this time is wrong for one product. Why can one such value cost a lot of money?",
          "options": [
            "It keeps the orders from going to the lines",
            "It makes the next shift start with the wrong order",
            "Calculations keep using it, sometimes for years",
            "It makes the system load its fixed data again"
          ],
          "answer": "Calculations keep using it, sometimes for years",
          "why": "The plan is calculated with it, so is the cost price, and the speed of the line is compared with it. They are all off, and nobody sees why. Such fixed data are called master data. Correct them in that one place, and what is calculated afterwards is right."
        }
      ],
      "practice": [
        {
          "q": "These terms belong to a production system (MES). What does each mean?",
          "kind": "match",
          "pairs": [
            [
              "Dispatching",
              "Releasing orders to lines in a set sequence"
            ],
            [
              "Master data",
              "Fixed reference data such as routings and cycle times"
            ],
            [
              "Reason code",
              "A list item that says why a stop happened"
            ],
            [
              "Genealogy",
              "The link between material lots and finished lots"
            ]
          ],
          "why": "Suppose a customer complains about a box. The genealogy shows which batch of raw material went into it. The reason code tells whether the line stopped then, and why. Dispatching shows which order was running. And the master data say how fast that order should have gone."
        }
      ],
      "situation": {
        "scene": "You’re at a food manufacturer two months before an MES go-live. The production manager wants operators to choose a stop reason from a list of 120 codes, “so we capture everything”.",
        "ask": "What do you suggest?",
        "model": "Let the machine record the stop and its length automatically, and only ask the operator for a reason. Can we start with a short tree, say eight main reasons with a few sub-reasons each, built with the operators? We review the “other” share weekly and add codes only when a pattern shows up. Every code should have someone who acts on it.",
        "rubric": [
          "Proposes automatic capture of stop state and duration",
          "Proposes a short reason tree built with operators",
          "Plans to review “other” and link codes to action owners"
        ]
      },
      "sayIt": "Explain to a production manager in 60 seconds how a wrong ideal cycle time makes OEE look better than it is.",
      "terms": [
        {
          "term": "Dispatching",
          "def": "Releasing production orders to specific lines or machines in a set sequence."
        },
        {
          "term": "Master data",
          "def": "The fixed reference data a system runs on, such as routings, cycle times and bills of material."
        },
        {
          "term": "Ideal cycle time",
          "def": "The fastest realistic time per unit, used as the baseline for the OEE performance rate."
        },
        {
          "term": "Reason code",
          "def": "The label an operator gives a stop, used to group downtime by cause."
        },
        {
          "term": "Genealogy",
          "def": "The record of which materials and lots went into which product lots or serial numbers."
        }
      ]
    },
    {
      "id": "eng.industry40.dqrules",
      "gist": "Managing data quality is a continuous cycle of rules that measure pass rates, and you fix errors at the source, not in the report.",
      "title": "Managing data quality: rules, root causes and ISO 8000",
      "pre": [
        {
          "q": "Every month, analysts correct wrong data from a plant's production system in Excel. A colleague checks everything and the monthly report is on time. Now planning wants to use these data too. What is the weakness of this approach?",
          "options": [
            "The report comes too late to still act on it",
            "New errors slip in through the work in Excel",
            "The analysts lack knowledge of the production system",
            "Planning receives the same wrong data all over again"
          ],
          "answer": "Planning receives the same wrong data all over again",
          "why": "The correction sits in that one Excel file. Nothing changes in the production system, so any other use starts with the wrong data again. Errors from retyping in Excel are a real danger, but here a colleague checks everything. So find out where the error arises."
        }
      ],
      "parts": [
        {
          "id": "rules",
          "title": "Rules and pass rates",
          "teach": [
            "Measuring data quality once is an audit; managing it is a loop. Write data quality rules, checks a computer runs on every load: “every stop over two minutes has a reason”, “cycle time between 0.5 and 10 seconds”, “every MES order exists in ERP”. Track the share of records that pass, per rule, per line, per week.\n\nA data quality scorecard shows those pass rates next to the report they feed, so users see how far to trust it."
          ],
          "why": [
            "A check that runs on every load looks at every record, which no person can do by eye. Showing the pass rate beside the report lets a reader judge the number at the moment they use it."
          ],
          "simpler": [
            "A smoke alarm checks the air all day, so nobody has to sniff the rooms. Data quality rules do that for records: a computer tests each one. The scorecard is the little light on the alarm that tells you whether things are calm or not."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "source",
          "title": "Fix it at the source",
          "teach": [
            "Fix at the source, not in the report. Cleaning in Power BI is fast but hides the cause, and every new report must repeat it. Ask why the bad record was made: a reason list that does not fit, a terminal too far from the machine, a field nobody explained.\n\nA common rule of thumb, the 1-10-100 rule (Labovitz and Chang, 1992), says preventing a bad record costs 1, correcting it later 10 and living with it 100. Treat the ratio as an illustration, not a measurement."
          ],
          "why": [
            "A cleaning step in a report fixes the symptom in one place while the faulty records keep arriving. Every new report then needs its own copy of the fix, and the pile of fixes only grows."
          ],
          "simpler": [
            "If a tap drips, you can put a bucket under it every night, or you can fix the washer once. The bucket is cleaning in the report. The washer is fixing the way the records are made, so the drip stops for every report at once."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "iso",
          "title": "ISO 8000",
          "teach": [
            "ISO 8000 is the international series of standards on data quality. Its master-data parts (the 100 series) set how records such as materials and suppliers are described and exchanged, so another system can read them without guessing. ISO 8000-61 describes the processes for managing data quality, from planning and control to improvement.\n\nFew plants certify against it; it is mostly used as a checklist and a shared vocabulary with the suppliers of master data."
          ],
          "why": [
            "Two systems can only swap records without guessing if both describe them in the same agreed way. A shared standard gives suppliers and plants that common way, and a shared vocabulary for talking about quality."
          ],
          "simpler": [
            "Think of a plug and a socket. They fit only because everyone agreed on the same shape. ISO 8000 is that kind of agreement for data: it says how to describe a material or a supplier, so another system can read it straight away."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "multiply",
          "title": "Rules multiply",
          "teach": [
            "Rules multiply. If three independent checks pass 95%, 90% and 98% of records, only about 84% pass all three. A report that needs all three fields is weaker than any single pass rate suggests.\n\nAlso watch for silent failures: a frozen sensor still sends valid values. A freshness check (has this tag changed in the last hour?) and a volume check (did tonight’s load bring the usual number of rows?) catch what range rules miss."
          ],
          "why": [
            "A record is good for a report only if it passes every check that report needs, so the shares multiply. A frozen sensor stays inside its range, so only a check on change over time can see it."
          ],
          "simpler": [
            "Think of three gates in a row. Each lets most people through and turns a few back, so fewer people come out of the last gate than any single gate let in. A stopped clock still shows a perfectly valid time; you only notice when you see it never moves."
          ],
          "ask": [
            "r0",
            "r3"
          ]
        },
        {
          "id": "owner",
          "title": "Who owns a rule",
          "teach": [
            "What experts argue about: a central data team that owns quality, or each department fixing its own data. Central teams build good tooling but do not see the floor; departments see the cause but lack time.\n\nTypical failure: a scorecard nobody reads, with rules no one owns. Every rule needs an owner who acts when its pass rate drops. The sharp question: “Who gets told when this pass rate drops, and what do they do?”"
          ],
          "why": [
            "A rule nobody acts on is just a number on a screen. When the pass rate drops, someone must be told and must know what to do, or the drop repeats unnoticed."
          ],
          "simpler": [
            "Think of the warning light in a car. It only helps if the driver knows what it means and goes to the garage. A scorecard works the same way: a named person must see the light and act, or it burns on for months."
          ],
          "example": {
            "kind": "faded",
            "text": "A food plant with 14 lines builds an OEE report in Power BI. The analyst has written 40 clean-up steps: removing duplicate stops, replacing empty reasons with “unknown”, capping impossible cycle times. The report looks clean. Each month the same steps run, and each month the number of corrections grows a little.\n\nThe plant manager asks you whether the data quality is “sorted now”.",
            "ask": "What would you do next?",
            "reveal": "Explain that the report is clean but the data are not: the 40 steps hide the causes and must be repeated in every new report.\n\nTurn the biggest clean-up steps into data quality rules with pass rates per line and per week, and show them on a small scorecard next to the OEE. For the worst rule, go to the floor and find out why the records are made wrong: often the reason list or a terminal. Give each rule an owner in production. Keep the clean-up steps for now, and retire them as the pass rates rise."
          },
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "What the data engineer says: “I can clean it in the report every night. Or someone can fix the reason list once.”",
      "recall": [
        {
          "q": "For a report, each stop must pass three checks: on time, reason and machine. Each check rejects a few stops, and mostly different ones from the check before. How many stops get through all three?",
          "options": [
            "About the average of the three",
            "More than a single check lets through",
            "As many as the strictest check lets through",
            "Fewer than the strictest check lets through"
          ],
          "answer": "Fewer than the strictest check lets through",
          "why": "Each check takes out a few more. If they let through 96%, 94% and 90%, then 0.96 × 0.94 × 0.90 is left: about 81%. That is less than the 90% of the weakest. Three shares that look good one by one still give a report with gaps."
        },
        {
          hint: 'For each figure in the report, look at which data it needs.',
          "q": "Next to a report on downtime is a data quality scorecard. Of the stops, 99 percent have a start and end time, 62 percent a reason. A manager asks which figures he can use. What do you say?",
          "options": [
            "Total downtime can be used, the split by reason not yet",
            "The split by reason can be used, total downtime not yet",
            "Both can be used, because on average the data score well enough",
            "Neither can be used yet, because one of the two checks scores low"
          ],
          "answer": "Total downtime can be used, the split by reason not yet",
          "why": "For total downtime you only need start and end, and those are nearly always there. For the split you need the reason, and that is missing in more than a third. An average score hides that difference. Rejecting the whole report would be right if the times were missing too."
        },
        {
          "q": "A rule of thumb says: preventing an error costs 1, repairing it later 10, living with it 100. In his business case a colleague therefore counts on saving 90 percent of the repair work. What do you say?",
          "options": [
            "That is fine, because such rules come from measurements at many firms",
            "That is fine, if he also adds the cost of living with errors",
            "The direction is right, but he has to measure the amount here",
            "The direction is wrong, because repairing often takes less time"
          ],
          "answer": "The direction is right, but he has to measure the amount here",
          "why": "The 1-10-100 rule shows that preventing is usually cheaper, but the numbers are an illustration and not a measurement. So count how many hours the repair costs here and what better entry takes. In a talk about why you start at the source, the rule is useful."
        },
        {
          "q": "A temperature sensor freezes and keeps sending 72.0 °C, which is inside the valid range. Which check catches it?",
          "options": [
            "A freshness check: has the value changed lately?",
            "A range check: is the value between its limits?",
            "A format check: is the value stored as a number?",
            "A uniqueness check: is no row recorded twice?"
          ],
          "answer": "A freshness check: has the value changed lately?",
          "why": "72.0 °C is a neat value: a number, within the limits, and not a duplicate. So one reading tells you nothing. Only when you look at time does it stand out: a real temperature always moves a little. If it stays exactly the same for an hour, the sensor is suspect."
        },
        {
          "q": "A plant buys a file with parts. The supplier follows ISO 8000, a standard for data quality. The file reads in right away, but later the size of a bolt proves wrong. What could the plant expect from the standard?",
          "options": [
            "That the sizes were compared with the real parts beforehand",
            "That the supplier repairs a wrong size within a fixed time",
            "That data are described so that another system understands them",
            "That the file has been approved by an independent party"
          ],
          "answer": "That data are described so that another system understands them",
          "why": "The standard lays down how you describe and exchange parts. Without such an agreement one party writes “stainless steel” and another “SS 304”, and a system does not see that they are the same. Whether a size is right, you still have to check yourself. Repair times are agreed in the contract."
        },
        {
          "q": "A scorecard shows how good a plant’s data are. What makes sure people really get something out of it? Select all that apply.",
          "kind": "all",
          "options": [
            "It is looked at once a year during the audit",
            "A named owner acts when the pass rate of a rule drops",
            "It sits next to the report it feeds",
            "It lists the rules of the whole plant on one long page",
            "It shows pass rates per rule, per line and per week",
            "It tells readers how far to trust the report"
          ],
          "answers": [
            "A named owner acts when the pass rate of a rule drops",
            "It sits next to the report it feeds",
            "It shows pass rates per rule, per line and per week",
            "It tells readers how far to trust the report"
          ],
          "why": "The reader of a report wants to know: can I trust this? That is why the scorecard sits next to it. If you see the score per rule, line and week, you also know where it goes wrong. And without an owner nothing happens with a bad score. Looking once a year comes too late to steer."
        }
      ],
      "practice": [
        {
          "q": "A report shows a number that looks wrong. Put the steps to improve it in order.",
          "kind": "order",
          "items": [
            "Measure what share of the records passes a check rule",
            "Find out how the records that fail came to be that way",
            "Remove that cause where the records are made",
            "See that more records now pass the rule"
          ],
          "why": "You measure first, so you know the size of the problem. Then you look for the cause, fix it where the records are made, and check that the pass rate goes up."
        }
      ],
      "situation": {
        "scene": "At a supplier of car parts, the customer is auditing traceability. Your client’s material master has 4,000 records; purchasing, quality and production each say another department maintains them. Duplicates and missing units are common.",
        "ask": "What do you propose?",
        "model": "Let’s name one owner per master-data field, for example purchasing for supplier data and engineering for units and specifications. We write a handful of rules, such as “every material has a unit” and “no two records share a supplier part number”, and publish the pass rates weekly. We fix the worst ones at the source first. ISO 8000 can serve as a checklist for how records should be described, without aiming for certification.",
        "rubric": [
          "Assigns an owner per master-data field",
          "Proposes measurable rules with published pass rates",
          "Fixes at the source, using ISO 8000 as a checklist rather than a goal"
        ]
      },
      "sayIt": "Explain to a plant manager in 60 seconds why a clean report does not mean clean data, and what to do instead.",
      "terms": [
        {
          "term": "Data quality rule",
          "def": "A check a computer runs on every data load, such as “every stop over two minutes has a reason”."
        },
        {
          "term": "Data quality scorecard",
          "def": "An overview of the pass rates of data quality rules, shown next to the reports they feed."
        },
        {
          "term": "1-10-100 rule",
          "def": "Rule of thumb: preventing a bad record costs 1, correcting it later 10, living with it 100; an illustration, not a measurement."
        },
        {
          "term": "ISO 8000",
          "def": "International series of standards on data quality, including master data and data quality management."
        },
        {
          "term": "Freshness check",
          "def": "A check whether a value or table has changed recently, to catch frozen sensors and stalled loads."
        }
      ]
    },
    {
      "id": "eng.industry40.kpi",
      "gist": "A dashboard serves a goal and an audience and shows only the most important numbers; a KPI means little without a target and a trend.",
      "title": "What makes a good KPI dashboard",
      "pre": [
        {
          "q": "A plant dashboard has 24 tiles with gauges, 3D pie charts and the company logo. The plant manager looks at it for a few seconds each morning. What does he most likely take away?",
          "options": [
            "Little: the key numbers drown in the rest",
            "A lot, because the tiles give a complete picture of the plant",
            "The trends, because gauges show history",
            "The exact OEE per line, compared with last month"
          ],
          "answer": "Little: the key numbers drown in the rest",
          "why": "In a few seconds nobody reads 24 tiles. Without a clear focus, the numbers that matter disappear."
        }
      ],
      "parts": [
        {
          "id": "purpose",
          "title": "What a dashboard is for",
          "teach": [
            "Stephen Few, a well-known writer on dashboard design, defines a dashboard as a visual display of the most important information needed to reach one or more objectives, arranged on a single screen so it can be monitored at a glance.\n\nThree things follow. A dashboard serves a purpose and an audience. It shows only the most important numbers. And it is for monitoring, not for digging; digging belongs in a separate report."
          ],
          "why": [
            "A glance takes in only a few things. A screen that mixes monitoring with digging makes the reader hunt, so Few keeps them apart: the dashboard shows the state, a report holds the detail."
          ],
          "simpler": [
            "Think of the dashboard of a car. It shows speed, fuel and warning lights, so you see at a glance whether all is well. It does not show the full engine log; for that you go to the garage. A plant dashboard is the same: a quick look, with the detail kept elsewhere."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "kpi",
          "title": "KPI, target and trend",
          "teach": [
            "A KPI, a key performance indicator, is a number that shows whether you are on track for a goal: OEE, first-pass yield, on-time delivery. A KPI without a target and a trend says little: “OEE 71%” is good or bad only next to “target 75%, rising for six weeks”.\n\nPractitioners often advise a handful of KPIs per dashboard, roughly five to nine; that is a rule of thumb from experience, not a law. How to define each KPI so nobody argues is in Performance management."
          ],
          "why": [
            "A bare number has nothing to be compared with. The target says where you want to be and the trend says where you are heading, so together they turn a number into a message."
          ],
          "simpler": [
            "Imagine you read your weight on the scales. You cannot tell whether that is good news. Add your goal and the last few weeks, and you know whether you are on track. A KPI works the same way."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "lead",
          "title": "Lagging and leading",
          "teach": [
            "Mix lagging and leading indicators. A lagging indicator shows the result after the fact, such as last week’s scrap rate. A leading indicator moves before the result does, such as the share of changeovers done to the standard, or the number of open maintenance actions.\n\nLagging indicators tell you whether you won; leading indicators tell you what to do on Monday."
          ],
          "why": [
            "A result can only be reported after it has happened, so it comes too late to change. A leading indicator measures something that causes the result, so it moves first and leaves time to act."
          ],
          "simpler": [
            "Think of a football match. The final score is the lagging number: it tells you who won, when nothing can change any more. The shots on goal are the leading number: they show how the match is going while you can still switch tactics."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "ink",
          "title": "Less ink, more data",
          "teach": [
            "Edward Tufte, a statistician known for his books on charts, coined the data-ink ratio: the share of the ink on a chart that shows data. Raise it by removing what does not: 3D effects, heavy gridlines, backgrounds. Decoration that adds nothing he called chartjunk.\n\nIn practice: a simple bar or line with the target as a thin line beats a gauge, which uses a lot of space for one number."
          ],
          "why": [
            "Every extra stroke, shade or effect competes with the data for the eye. The reader has to look past the decoration to reach the numbers, so removing it makes the chart faster to read."
          ],
          "simpler": [
            "Think of a road sign. It has a simple picture and nothing else, so you understand it in a flash. Imagine the same sign covered in extra pictures and shadows: you would miss the message. A chart works like the sign; keep what carries the message."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "decide",
          "title": "Who decides what",
          "teach": [
            "What experts argue about: Few insists on one screen without scrolling; others say phones and drill-downs make that outdated. Most agree that the first screen must answer the main question.\n\nTypical failure: a dashboard built from what data exist, not from what someone must decide. The sharp question: “Who looks at this, in which meeting, and what do they decide with it?”"
          ],
          "why": [
            "A dashboard built from the data that happen to exist answers nobody’s question. Starting from the decision someone must take tells you which few numbers belong on the screen."
          ],
          "simpler": [
            "Before you pack a bag, you ask where you are going. A beach trip and a ski trip need different things. Before you build a dashboard, ask who will use it and what they decide. That tells you what to put on it."
          ],
          "example": {
            "kind": "worked",
            "text": "A plant manager asks you to improve a dashboard with 24 tiles that nobody uses.\n\nStep 1: ask who uses it and when. Answer: the plant manager, in the 15-minute morning meeting. Step 2: ask what he decides there: which line gets help today. Step 3: keep the numbers that support that decision: OEE per line yesterday against target, the biggest loss per line, safety incidents and late orders. Step 4: show each as a bar with a thin target line and a six-week trend, without gauges or 3D. Step 5: move the other tiles to a report behind a click. After two weeks, ask whether the meeting got shorter."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "What the plant manager says: “I don’t need forty numbers. I need to know which line needs me today.”",
      "recall": [
        {
          "q": "OEE is the share of the time in which a machine makes good products. A dashboard shows in large figures: “OEE 71%”. The manager asks whether that is good. What do you need next to the number to answer?",
          "why": "71% is fine if it was 60% last month and the target is 70%. It is poor if it used to be 85%. So without a target and a trend you can say nothing. Other plants often make other products, so their figure says little about this machine.",
          "options": [
            "A target and the trend of the last weeks",
            "A larger number in a brighter colour",
            "The OEE figures of the other plants in the group",
            "A gauge with a needle in place of the number"
          ],
          "answer": "A target and the trend of the last weeks"
        },
        {
          "q": "You see scrap when the products are already bad. You are looking for a number that warns you earlier: a leading indicator. Which number is that?",
          "options": [
            "The cost of last month’s scrap",
            "The number of customer complaints this quarter",
            "The share of changeovers done as agreed",
            "The percentage of bad products last week"
          ],
          "answer": "The share of changeovers done as agreed",
          "why": "If a machine is changed over carelessly, it makes more bad products afterwards. So if this share drops, you know scrap is coming and can still step in. The other three measure what has already happened: handy for looking back, too late for prevention."
        },
        {
          hint: 'Add up all the ink on the chart in your head and see which share tells you something. How do you raise that share?',
          "q": "A colleague wants to raise the “data-ink ratio” of a busy chart: more of the ink should really tell you something. What does he do?",
          "options": [
            "Add more series, so that there are more figures in it",
            "Print the chart darker, so that the contrast is stronger",
            "Make the chart bigger, so that you read the numbers better",
            "Remove decoration, such as shadows and 3D edges"
          ],
          "answer": "Remove decoration, such as shadows and 3D edges",
          "why": "The idea comes from Edward Tufte: ink that shows no data distracts. A 3D edge or a shadow even makes a bar harder to read. Take away what you can do without, and the difference stands out by itself. More series or bigger letters do not solve that."
        },
        {
          hint: 'Think of the dashboard in a car. How long do you look at it while driving, and why?',
          "q": "Stephen Few, a well-known writer on dashboard design, says what a dashboard is mainly for. What is it?",
          "options": [
            "Exploring data in depth to find new causes of losses",
            "Replacing the daily meeting on the shop floor",
            "Storing the plant’s KPIs so they can be found again later",
            "Monitoring the most important numbers at a glance"
          ],
          "answer": "Monitoring the most important numbers at a glance",
          "why": "Think of the dashboard in a car: one glance and you know whether all is well. If you want to know why something goes wrong, you need more time and more detail. According to Few that belongs in a separate report, because on one crowded screen you find neither quickly."
        },
        {
          "q": "You are going to build a dashboard. Which questions do you ask before that? Select all that apply.",
          "kind": "all",
          "options": [
            "Who looks at it, and in which meeting?",
            "Which data are easiest to pull from the machines?",
            "What will they decide with it?",
            "How many gauges can fit on one screen?",
            "Which numbers support that decision?"
          ],
          "answers": [
            "Who looks at it, and in which meeting?",
            "What will they decide with it?",
            "Which numbers support that decision?"
          ],
          "why": "Start with the people: who is in the meeting and what do they have to decide there? Then you know which numbers are needed. If you start with the data that happen to be easy to get, you end up with a full screen nobody decides anything with. How many gauges fit says nothing about its use either."
        }
      ],
      "practice": [
        {
          "q": "You are making a dashboard and hear these four terms. What does each one mean?",
          "kind": "match",
          "pairs": [
            [
              "KPI",
              "A number that shows whether you are on track for a goal"
            ],
            [
              "Lagging indicator",
              "Shows the result after the fact"
            ],
            [
              "Leading indicator",
              "Moves before the result does"
            ],
            [
              "Chartjunk",
              "Decoration that adds no information"
            ]
          ],
          "why": "The difference is when you know. You can no longer change last week’s scrap: lagging. Poorly done changeovers you see before the scrap comes: leading, so you can still step in. And decoration in a chart, chartjunk, only makes that harder to see."
        }
      ],
      "situation": {
        "scene": "At a packaging plant the new operations director asks the analyst for “a dashboard with all our KPIs”. The analyst asks you for help before starting.",
        "ask": "What do you ask the director?",
        "model": "Who will look at this, and in which meeting? What do they need to decide there? Let’s start with the five or so numbers that drive that decision, each with a target and a trend, and put the rest in a report behind it. In a month we check whether it changed what people do.",
        "rubric": [
          "Asks for the audience and the meeting",
          "Starts from the decision, not from the available data",
          "Limits the dashboard to a few KPIs with target and trend"
        ]
      },
      "sayIt": "Explain to an analyst in 60 seconds what makes a good KPI dashboard, using Few’s definition.",
      "terms": [
        {
          "term": "Dashboard",
          "def": "A visual display of the most important information for one or more objectives, on one screen, to monitor at a glance (Few)."
        },
        {
          "term": "KPI",
          "def": "Key performance indicator: a number that shows whether you are on track for a goal."
        },
        {
          "term": "Lagging indicator",
          "def": "A number that shows the result after the fact, such as last week’s scrap rate."
        },
        {
          "term": "Leading indicator",
          "def": "A number that moves before the result does, so you can still act."
        },
        {
          "term": "Data-ink ratio",
          "def": "Tufte’s measure: the share of the ink on a chart that shows data."
        },
        {
          "term": "Chartjunk",
          "def": "Decoration on a chart that adds no information, such as 3D effects and heavy backgrounds."
        }
      ]
    },
    {
      "id": "eng.industry40.powerbi",
      "gist": "Power BI has three layers; build a star schema and write ratios like OEE as a DAX measure dividing sums, not averaging percentages.",
      "title": "Power BI basics for a performance report",
      "pre": [
        {
          "q": "Line A ran 10 planned hours at 90% OEE, line B 90 planned hours at 60% OEE. A Power BI card averages the two percentages and shows 75%. What is wrong?",
          "options": [
            "Nothing: the average of the two lines is 75%",
            "Line A has the highest OEE, so it should weigh more",
            "OEE per line cannot be combined into one number for the plant",
            "Line B ran far longer, so it should weigh more"
          ],
          "answer": "Line B ran far longer, so it should weigh more",
          "why": "Weighted by planned time the plant OEE is (9 + 54) ÷ 100 = 63%, not 75%."
        }
      ],
      "parts": [
        {
          "id": "layers",
          "title": "Three layers",
          "teach": [
            "Power BI, Microsoft’s reporting tool, has three layers. Power Query fetches and shapes data: connecting to a database or file, removing columns, merging tables. The semantic model holds the cleaned tables, their relationships and the calculations; Microsoft called it a dataset until 2023. The report is the pages of visuals on top.\n\nMost errors live in the first two layers, not in the visuals."
          ],
          "why": [
            "Data flow through steps, and a mistake made early is carried into everything built on it. That is why most errors sit in fetching and modelling, long before a visual is drawn."
          ],
          "simpler": [
            "Think of a kitchen. One person buys and prepares the ingredients, another keeps them organised on shelves and in recipes, and the waiter serves the plates. If the ingredients are wrong, no plating can fix the dish. Power Query prepares, the model organises, the report serves."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "star",
          "title": "The star schema",
          "model": { "id": "eng.industry40.powerbi.star", "after": 0 },
          "teach": [
            "A good semantic model is a star schema: a fact table of events, such as stops or produced parts, surrounded by dimension tables for machine, product, date and shift. IT fundamentals (eng.itbasics) explains the star schema and why careless joins double-count.\n\nGet the model right first; a messy model makes every visual slow and every number suspect."
          ],
          "why": [
            "A central table of events with small lookup tables around it means each fact is stored once and found by one route. Careless links between tables give more than one route, and then the same hours are counted twice."
          ],
          "simpler": [
            "Think of a wheel with a hub and spokes. The hub is the list of everything that happened. Each spoke is a small list that tells you who, what and when. Because there is one route from the hub to each spoke, nothing is counted twice."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "measure",
          "title": "Measures that divide sums",
          "teach": [
            "Calculations are written in DAX, Power BI’s formula language. A DAX measure calculates at the moment you look, for whatever filter is active: OEE for line 3 in week 44. A calculated column calculates once per row when the data load, like a column in Excel.\n\nRatios such as OEE, scrap rate and on-time delivery must be measures that divide sums, in DAX: DIVIDE(sum of fully productive time, sum of planned time). Averaging daily percentages gives the wrong answer when days or lines differ in size."
          ],
          "why": [
            "A percentage of sums depends on which rows are in view. A measure is recalculated for the filter on screen, so it divides the right sums each time; a stored column fixes one answer per row and cannot."
          ],
          "simpler": [
            "Think of a class average. For one pupil it is just their own mark. For a class you add the marks and divide by the pupils in that class. You cannot simply average the percentages of two classes of different sizes. A measure does the adding and dividing for whatever group you pick."
          ],
          "example": {
            "kind": "worked",
            "text": "You build a weekly OEE page for two lines. Line 1 had 100 planned hours and 70 hours of fully productive time; line 2 had 20 planned hours and 18 fully productive hours.\n\nStep 1, per line: line 1 = 70 ÷ 100 = 70%; line 2 = 18 ÷ 20 = 90%. Step 2, the wrong total: averaging the percentages gives (70 + 90) ÷ 2 = 80%. Step 3, the right total: divide the sums, (70 + 18) ÷ (100 + 20) = 88 ÷ 120 ≈ 73%. Step 4: write OEE as a DAX measure that divides summed fully productive time by summed planned time, so every filter, from shift to plant, gives the right number."
          },
          "ask": [
            "r0",
            "r1"
          ]
        },
        {
          "id": "refresh",
          "title": "Refresh and gateway",
          "teach": [
            "Data in the Power BI service, the cloud side, only update on refresh. A scheduled refresh runs at set times: up to 8 a day with a Pro licence and up to 48 with Premium Per User or a Premium or Fabric capacity, according to Microsoft’s documentation. Data from servers inside the plant pass through an on-premises data gateway.\n\nSo a report is never “live” unless it is built for it; it shows the state at the last refresh."
          ],
          "why": [
            "The report keeps a stored copy of the data. Only a refresh copies new data in, and each one takes capacity, so the service allows a limited number a day."
          ],
          "simpler": [
            "Think of a newspaper. It shows the world as it was when it was printed, however long you keep looking. A new edition has to be printed to show anything new. A scheduled refresh is the printing of a new edition."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "shared",
          "title": "One shared model",
          "teach": [
            "What experts argue about: self-service, where every analyst builds a model, versus one certified model that many reports share. Self-service is fast; a shared model keeps one definition of OEE.\n\nTypical failure: OEE as a calculated column, summarised with “average”. The sharp question: “Is this KPI a measure that divides sums, and when was the data last refreshed?”"
          ],
          "why": [
            "If every analyst writes their own formula, two reports can define OEE differently. One shared model holds one definition, so every report that uses it gives the same answer."
          ],
          "simpler": [
            "Imagine every cook in a canteen using a different recipe for the same soup. Customers would taste a different soup each day. One shared recipe book gives the same soup every time. A shared model does that for a KPI."
          ],
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "What the analyst says: “Never average a percentage. Sum the top, sum the bottom, then divide.”",
      "recall": [
        {
          "q": "Line 1 ran 20 planned hours at 60% OEE and line 2 ran 80 planned hours at 90% OEE. How should Power BI build the plant OEE from them?",
          "why": "A ratio is built from sums: the hours of productive time of both lines over the hours planned. The plain average, 75%, gives the small line the same weight as the large one.",
          "options": [
            "Divide the total productive time by the total planned time",
            "Take the plain average of the two OEE percentages",
            "Take the OEE of the line with the most planned hours",
            "Add the two percentages and divide the sum by the number of lines"
          ],
          "answer": "Divide the total productive time by the total planned time"
        },
        {
          hint: 'Think about the moment each of the two gets its value. Does your click in the report come before that or after it?',
          "q": "In Power BI you can calculate in two ways: with a measure or with a calculated column. In the report you click “line 3”. What does each of the two do then?",
          "options": [
            "The measure recalculates for line 3; the column keeps its values from loading",
            "The column recalculates for line 3; the measure keeps its value from loading",
            "They both recalculate, but a measure handles text and a column numbers",
            "They both stay the same until the report is refreshed the next morning"
          ],
          "answer": "The measure recalculates for line 3; the column keeps its values from loading",
          "why": "A column is worked out per row when the data come in, and is then fixed. A measure calculates only when you choose something. That is why you make OEE a measure: for each line, day or month you click, the percentage has to be calculated again."
        },
        {
          "q": "A Power BI report is refreshed every day at 06:00. At 15:00 the production manager calls it “live”. What do you say to him?",
          "options": [
            "It is live, because Power BI keeps watching",
            "It shows the state of yesterday",
            "It is live for lines with their own connection",
            "It shows the state at 06:00"
          ],
          "answer": "It shows the state at 06:00",
          "why": "At 06:00 a copy of the figures was made. What happened on the floor after that is not in it, not even when you reopen the report. For a meeting about yesterday that is fine. For steering in the afternoon you need a screen that refreshes more often."
        },
        {
          "q": "You bring an Excel list into Power BI. It has empty rows and the dates are in the wrong format. You want to fix that before you start calculating. In which part do you do that?",
          "options": [
            "In DAX, where you write formulas",
            "In the report, where you make charts",
            "In Power Query, where you edit data",
            "In the gateway, which passes data on"
          ],
          "answer": "In Power Query, where you edit data",
          "why": "Power Query remembers each step you take, such as removing empty rows. At the next refresh it does so again by itself. DAX comes afterwards: it calculates with data that are already in and tidy. The gateway only carries data from the company network to the cloud."
        },
        {
          "q": "You set up a star schema for deliveries to customers. Each delivery gets a row in the fact table, in the middle. Which data go in that row? Select all that apply.",
          "kind": "all",
          "options": [
            "How many boxes were delivered",
            "Which town the customer is in",
            "How many minutes late the delivery was",
            "How many litres fit in a box of the product",
            "What the product is called"
          ],
          "answers": [
            "How many boxes were delivered",
            "How many minutes late the delivery was"
          ],
          "why": "The fact table holds what happened with this one delivery: the boxes and the minutes, which you can add up. The town belongs to the customer, the name and the contents of a box to the product. Those sit once in a dimension table of their own. The row points to them with a number."
        },
        {
          "q": "Five analysts each calculated the OEE (how well a machine is used) in their own way. Now the plant manager sees five different figures in five reports. What solves this best?",
          "options": [
            "A rule that analysts may no longer make reports of their own",
            "An extra report with the average of the five figures",
            "One checked calculation that the five reports share",
            "A fixed moment at which the five reports refresh together"
          ],
          "answer": "One checked calculation that the five reports share",
          "why": "The figures differ because the formulas differ, not because there are five reports. If the calculation sits in one place (a shared semantic model), they show the same by themselves. The drawback: a new report takes a bit more discussion. An average of five formulas means nothing."
        }
      ],
      "practice": [
        {
          "q": "You build a report in Power BI. It has four parts that each do something different. What does each do?",
          "kind": "match",
          "pairs": [
            [
              "Power Query",
              "Fetches and shapes the data"
            ],
            [
              "Semantic model",
              "Holds the tables, relationships and calculations"
            ],
            [
              "Report",
              "Shows the charts and tables to the reader"
            ],
            [
              "Scheduled refresh",
              "Copies new data in at set times"
            ]
          ],
          "why": "The data pass through step by step. Power Query fetches and tidies them. The model decides how tables relate and how OEE is calculated. The report shows it. Without a new refresh, everything stays as it was last time, even if the report is open."
        }
      ],
      "situation": {
        "scene": "A controller at a metal plant shows you his Power BI report: plant OEE 81%. The production manager’s MES says 74%. The controller’s OEE is a calculated column, shown with the “average” summary.",
        "ask": "What do you suggest?",
        "model": "I think the 81% is an average of daily percentages, so small days weigh as much as big ones. Let’s rebuild OEE as a measure that divides summed productive time by summed planned time, and check it against the MES for one week. Then we compare the definitions of planned time, because that can explain the rest of the gap.",
        "rubric": [
          "Spots the averaging of percentages",
          "Proposes a measure that divides sums",
          "Checks against the MES and compares definitions"
        ]
      },
      "sayIt": "Explain to a new analyst in 60 seconds the three layers of Power BI and why OEE must be a measure.",
      "terms": [
        {
          "term": "Power Query",
          "def": "The part of Power BI that fetches and shapes data: connecting, cleaning and merging tables."
        },
        {
          "term": "Semantic model",
          "def": "The tables, relationships and calculations that Power BI reports read; called a dataset until 2023."
        },
        {
          "term": "DAX",
          "def": "Data Analysis Expressions: the formula language for calculations in Power BI."
        },
        {
          "term": "DAX measure",
          "def": "A DAX calculation done at viewing time for the active filter, such as OEE for one line and week."
        },
        {
          "term": "Calculated column",
          "def": "A DAX calculation stored once per row when the data load, like an Excel column."
        },
        {
          "term": "Scheduled refresh",
          "def": "Updating a Power BI semantic model at set times; up to 8 a day with Pro, 48 with Premium."
        }
      ]
    },
    {
      "id": "eng.industry40.floor",
      "gist": "A shop-floor screen asks whether you are on plan now, a management report where the structural losses are; do not mix them up.",
      "title": "Shop-floor screen or management report",
      "pre": [
        {
          "q": "A team leader wants to know, during the shift, whether his line is behind plan. Which display helps him most?",
          "options": [
            "A monthly Power BI report with drill-down per line",
            "A weekly email with OEE trends for the whole plant",
            "A quarterly review deck with Pareto charts of losses",
            "A line screen: plan versus actual for this hour"
          ],
          "answer": "A line screen: plan versus actual for this hour",
          "why": "He wants to know now whether he is behind, so he can still add someone or have a fault fixed. Two numbers are enough for that: how many should there have been this hour, and how many are there? A weekly or monthly report only comes when the shift is over."
        }
      ],
      "parts": [
        {
          "id": "question",
          "title": "Two screens, two questions",
          "teach": [
            "A shop-floor screen and a management report answer different questions. The screen at the line asks: are we on plan right now, and if not, what is the problem? The management report asks: where are the structural losses, and where do we put attention and money?\n\nMixing them is the most common mistake: a management report on a 55-inch screen above the line, full of filters nobody can click."
          ],
          "why": [
            "A screen at the line is read in seconds by someone who can act now; a report is studied at a desk. The moment of use decides what the reader can take in."
          ],
          "simpler": [
            "Think of a car dashboard and a service report from the garage. While driving you glance at speed and fuel. The garage report, with all the detail, is for sitting down afterwards. Showing the garage report on the car dashboard would only get in the way."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "tiers",
          "title": "Tiers and their views",
          "teach": [
            "Many Lean plants run tiered meetings: tier 1 at the line at the start of each shift, tier 2 for the department, tier 3 for the plant, each passing up the problems it cannot solve. How the ladder runs is in Land (Tiered meetings and escalation).\n\nEach tier needs its own view. Tier 1 needs this shift and this hour; tier 2 yesterday and this week; tier 3 trends, Pareto charts and actions over weeks."
          ],
          "why": [
            "A problem should be solved at the lowest level that can solve it, and passed up only when it cannot. Each level needs the time span it can influence: the team this hour, the plant over weeks."
          ],
          "simpler": [
            "Think of a school. A teacher handles a noisy class herself. If it keeps happening, she tells the head of department, and a problem for the whole school goes to the head teacher. Each level looks at a different time span and solves what it can."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "hour",
          "title": "The hour-by-hour chart",
          "teach": [
            "The classic tier-1 display is the hour-by-hour chart: per hour the plan, the actual, the gap and a short reason (see Performance management, A performance board that steers). Its power is that the team sees it fill and acts within the hour.\n\nAn andon is the signal a worker or machine gives when something is wrong, often a light or a sound, so help comes fast. A screen can show andon calls, but should not replace the call itself."
          ],
          "why": [
            "A number that fills in hour by hour gives the team a chance to react while the shift is still running. A figure that arrives next day only reports what can no longer be changed."
          ],
          "simpler": [
            "Think of a marathon runner with a watch that shows the pace every kilometre. She can speed up or slow down in time. A watch that shows only the final time at the finish gives her nothing to act on."
          ],
          "ask": [
            "r0",
            "r3"
          ]
        },
        {
          "id": "visual",
          "title": "Visible at a glance",
          "teach": [
            "Visual management means making normal and abnormal visible at a glance. Rule of thumb: anyone walking past should see in a few seconds whether things are on plan. So: large numbers readable from several metres, few colours, the target visible, no scrolling.\n\nDo not rely on red and green alone: roughly 1 in 12 men has a red-green colour vision deficiency. Add a symbol or text. A management report can carry more detail and allow drill-down: clicking from a total into its parts."
          ],
          "why": [
            "People take in a screen at a glance only when it shows few things, large and in a fixed place. Colour alone fails for people who cannot tell red from green, so a symbol or text must repeat the message."
          ],
          "simpler": [
            "A traffic light works because it is big, simple and in the same place. Someone who cannot tell red from green can still see that red is on top and green below. A plant screen should be as easy: big, few items, and a symbol next to the colour."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "automate",
          "title": "Screen or whiteboard",
          "teach": [
            "What experts argue about: automatic screens or hand-written boards. Screens are always up to date; writing by hand makes the team think about each hour and own the number. Many plants automate the counting and keep the reasons by hand.\n\nTypical failure: the screen shows OEE, a number the team cannot change within the hour. The sharp question: “What can the people who look at this screen change in the next hour, and does the screen show it?”"
          ],
          "why": [
            "A machine counts without effort but cannot say why the hour fell behind. Writing the reason makes the team look at the number and own it, so many plants automate the count and keep the reason human."
          ],
          "simpler": [
            "A scoreboard in a sports hall counts the points by itself, so nobody has to. But the coach still talks to the players about why the points slipped. A shop-floor screen counts automatically; the team supplies the reason."
          ],
          "example": {
            "kind": "faded",
            "text": "A plant manager is proud of the new Power BI report: OEE per line, a Pareto chart of losses, weekly trends, eight filters. He wants it on large screens above every line “so operators see how they are doing”.\n\nThe operators work eight-hour shifts; the report refreshes at 06:00 and shows OEE up to yesterday.",
            "ask": "What would you do next?",
            "reveal": "Keep the report for the tier 2 and tier 3 meetings; it fits there. For the line, propose a separate screen built for the shift: per hour the plan, the actual and the gap, the current stop and its length, and andon calls, updated every few minutes from the machine data, with large numbers and no filters.\n\nAgree with the team leaders what they will do when an hour falls behind, and let the team add the reason. Test it on one line for a month before buying screens for all."
          },
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "What the team leader says: “Yesterday’s OEE doesn’t help me. Tell me if we’re behind this hour.”",
      "recall": [
        {
          "q": "A shift plan is 3,360 parts over 7 productive hours, with breaks in between. How should the hour-by-hour chart set the target per hour?",
          "why": "Dividing the plan over the hours that can produce keeps the target honest: breaks are left out, and a falling target would hide the gap the chart exists to show.",
          "options": [
            "The plan spread over the productive hours, breaks left out",
            "The whole shift total repeated in the first hour",
            "The best hour of last week used for the whole shift",
            "A target that is lowered as soon as an hour falls behind plan"
          ],
          "answer": "The plan spread over the productive hours, breaks left out"
        },
        {
          "q": "A screen will hang at a line for the short meeting of the operators and their team leader (tier 1). They want to be able to correct course during the shift. What belongs on that screen?",
          "options": [
            "A monthly Pareto of losses for the whole plant",
            "OEE trends per week for the past half year",
            "Plan versus actual for this hour, and the gap",
            "A drill-down from plant level to the individual machines"
          ],
          "answer": "Plan versus actual for this hour, and the gap",
          "why": "If the line is 40 parts behind this hour, the team can still do something now: ask for help or fetch material. A trend over half a year or the losses of the whole plant are useful too, but for management, which decides over weeks."
        },
        {
          "q": "On a screen above the line a box is green when things go well and red when they go wrong. A colleague wants to add a tick or a cross. Why is that a good idea?",
          "options": [
            "Many men cannot tell red from green well",
            "A cross also shows how serious the fault is",
            "The standard bans red and green side by side",
            "A tick or a cross shows what causes the trouble"
          ],
          "answer": "Many men cannot tell red from green well",
          "why": "About 1 in 12 men has trouble telling red from green. To them “good” and “bad” look the same on such a screen. With a tick or a cross everyone can read it. Such a sign says no more than “good” or “bad”: how serious it is and what causes it, you still have to add."
        },
        {
          "q": "Above the line hangs a lamp with which an operator shows that help is needed. Which tool is that?",
          "options": [
            "A performance board that shows the plan per shift",
            "A Pareto: the biggest causes of loss in a row",
            "An andon, with a cord or button at the workplace",
            "A short meeting at the line when the shift starts"
          ],
          "answer": "An andon, with a cord or button at the workplace",
          "why": "Andon is Japanese for lantern. The operator pulls a cord or presses a button, the lamp comes on and someone comes to help. That way the operator does not have to leave the spot and a problem does not wait. A board or a Pareto only shows how things are going, it calls nobody."
        },
        {
          "q": "A plant manager wants to hang the new Power BI report, with eight filters, above line 3 for the operators. What is the main problem?",
          "options": [
            "The report answers a desk question, not what the line must do this hour",
            "Power BI cannot show a report on a large screen",
            "Operators dislike colour on a big screen that hangs above their own line",
            "The report would need a licence for the line leader"
          ],
          "answer": "The report answers a desk question, not what the line must do this hour",
          "why": "A management report answers where the structural losses are. The line needs to know whether it is on plan now, and nobody can click filters from the floor."
        },
        {
          "q": "The shift writes its count on a board every hour. The manager wants to replace that with an automatic screen and asks what you think. What do you answer? Select all that apply.",
          "kind": "all",
          "options": [
            "“A screen updates itself, with nobody writing”",
            "“With a screen nobody needs to call for help any more”",
            "“Whoever writes it down thinks about that hour”",
            "“Put OEE on the screen, the shift can act on that this hour”",
            "“You can automate the count and have the reasons written”"
          ],
          "answers": [
            "“A screen updates itself, with nobody writing”",
            "“Whoever writes it down thinks about that hour”",
            "“You can automate the count and have the reasons written”"
          ],
          "why": "A screen is always current, but it is easy to look past. If you write down a low number yourself, you wonder what caused it. That is why many plants combine them. Calling for help remains a human job. And OEE sums up many causes: within an hour a team can do little with it."
        }
      ],
      "practice": [
        {
          "q": "A plant meets every day at three levels: at the line, per department and for the whole plant. What period should the figures at each meeting cover?",
          "kind": "match",
          "pairs": [
            [
              "Team leader at the line (tier 1)",
              "This shift and this hour"
            ],
            [
              "Department meeting (tier 2)",
              "Yesterday and this week"
            ],
            [
              "Plant meeting (tier 3)",
              "Trends, Pareto charts and actions over weeks"
            ]
          ],
          "why": "Each tier needs the time span it can influence: the line this hour, the department this week, the plant over weeks."
        }
      ],
      "situation": {
        "scene": "At a plastics plant the IT manager wants to replace the hand-written hour-by-hour charts with screens fed by the MES. The team leaders are against it: “Then nobody looks at it any more.”",
        "ask": "What do you propose?",
        "model": "Both have a point. The screen can do the counting, so the actual is always right, while the team still enters the reason for each missed hour. Let’s test it on one line for a month and see whether reasons get filled in and actions follow. If they drop, we go back to the board.",
        "rubric": [
          "Acknowledges both sides",
          "Automates the counting but keeps the team writing the reasons",
          "Proposes a time-boxed test with a clear check"
        ]
      },
      "sayIt": "Explain to a plant manager in 60 seconds why a management report does not belong on a screen above the line.",
      "terms": [
        {
          "term": "Tiered meetings",
          "def": "A ladder of short meetings, from the line (tier 1) to department and plant, each passing up what it cannot solve."
        },
        {
          "term": "Hour-by-hour chart",
          "def": "A chart, on paper, a whiteboard or a screen, showing per hour the plan, the actual, the gap and a reason."
        },
        {
          "term": "Andon",
          "def": "A signal, often a light or sound, that a worker or machine gives when something is wrong, so help comes fast."
        },
        {
          "term": "Visual management",
          "def": "Making normal and abnormal visible at a glance on the floor, with boards, colours and markings."
        },
        {
          "term": "Drill-down",
          "def": "Clicking from a total in a report into the parts that make it up."
        }
      ]
    },
    {
      "id": "eng.industry40.alerts",
      "gist": "A good alert asks for action, has an owner and is rare enough; its threshold follows the normal variation of the process.",
      "title": "Alerts without alert fatigue",
      "pre": [
        {
          "q": "A maintenance team gets 300 automatic alert emails a week. Most of them need no action. In the first week the team opened them all, after a month just a few. Which risk is now the biggest?",
          "options": [
            "The team spends too many hours on reading",
            "The team steps in where that is not needed",
            "The team misses the email that is urgent",
            "The team asks for even more kinds of alerts"
          ],
          "answer": "The team misses the email that is urgent",
          "why": "The team has learned that the emails can be skipped, and so also skips the one that counts. Lost time and needless action are the risk while people still read everything. Fewer alerts, each with a clear action, help more than a call to read better."
        }
      ],
      "parts": [
        {
          "id": "fatigue",
          "title": "Alert fatigue",
          "teach": [
            "Once data flow, it is tempting to send an alert for every deviation. Alert fatigue is what follows: people get so many alerts that they stop reading them, and the one that matters drowns.\n\nProcess control has the same problem with alarms; the guideline EEMUA 191 treats about one alarm per 10 minutes per operator in normal running as very likely acceptable (see Process technology, eng.process). Alerts from a data platform deserve the same discipline."
          ],
          "why": [
            "People can give attention to only so many things. When most alerts mean nothing, people learn to skip them, and the rare alert that matters is skipped with the rest."
          ],
          "simpler": [
            "Remember the boy who cried wolf. After enough false alarms, nobody came when the wolf was real. An alert system that fires all the time trains people in the same way: they stop looking."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "tests",
          "title": "Three tests for an alert",
          "teach": [
            "A good alert passes three tests. It is actionable: someone can and must do something now. It has an owner: one named role, not a mailing list. And it is rare enough to be taken seriously.\n\nIf no one would act on it, it is information. It belongs on a dashboard or in a daily report, not in an alert."
          ],
          "why": [
            "An alert interrupts someone, so it must repay the interruption. If nobody can act, if nobody owns it, or if it fires constantly, the interruption costs more than it gives."
          ],
          "simpler": [
            "A phone call at night is acceptable only if something urgent needs doing, the right person is called, and it does not happen night after night. An alert that fails these tests should have been a note in the morning report."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "threshold",
          "title": "Where the threshold sits",
          "teach": [
            "Set the alert threshold, the value that triggers it, on the process’s own variation, not on the target. A target says where you want to be; normal variation says when something has really changed. Control limits from statistical process control (see eng.spc) do exactly that; on a chart of hourly or daily values, one point outside them is already a signal.\n\nFor fast sensor readings, add persistence: alert only when a value stays out for, say, three readings in a row, so one noisy reading wakes nobody."
          ],
          "why": [
            "Every process wobbles a little around its average. A threshold inside that wobble fires on noise; one set outside it fires only when something has really changed. A target ignores the wobble altogether."
          ],
          "simpler": [
            "Think of a kettle whose temperature wobbles a little. If the alarm goes off at every small change, you stop listening. Set it just outside the usual wobble and it rings only when something is truly different. A target is where you hope the temperature stays, not where it normally varies."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "route",
          "title": "Grouping and escalation",
          "teach": [
            "Design the route. Group related alerts into one message, so ten sensors on one machine give one alert, not ten. Use escalation: if the first owner does not respond within a set time, the alert goes to the next level.\n\nMeasure alert precision: the share of alerts that led to a real action. A team that acts on 5% of its alerts gets 95% noise."
          ],
          "why": [
            "Ten sensors on one machine usually share one cause, so ten messages are really one problem told ten times. Measuring how many alerts led to action shows whether the setup is worth the attention it takes."
          ],
          "simpler": [
            "If a fire breaks out in a building, you want one clear call to the fire brigade, not ten phone calls from the floors. If nobody answers, the call goes to the next person. Counting how many calls led to real help tells you whether the system works."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "review",
          "title": "Pruning the rules",
          "teach": [
            "What experts argue about: who may add alerts. If anyone can, they multiply; if only a central team can, useful ones never get made. Many sites review all alerts monthly and remove those nobody acted on.\n\nTypical failure: alerts on KPI targets, such as OEE below 75%, that fire every shift because the target is ambitious. The sharp question: “What did someone do the last ten times this alert fired?”"
          ],
          "why": [
            "Rules only get added, because each looks useful when it is written. A regular look at what people did with each alert is what removes the rules that stopped earning attention."
          ],
          "simpler": [
            "Think of a wardrobe that only ever gets new clothes. After a few years nothing can be found. Every so often you take out what has not been worn. An alert list needs the same clear-out: drop the rules that nobody acted on."
          ],
          "example": {
            "kind": "faded",
            "text": "A food plant set up 85 alert rules in its data platform: OEE below target, scrap above target, temperatures outside limits, each sent by e-mail to a list of 30 people. Last week they produced 1,260 e-mails. A real cooling failure on line 4 was noticed only by the next shift, although an alert had been sent.\n\nThe operations manager asks you to “make the alerts work”.",
            "ask": "What would you do next?",
            "reveal": "List the 85 rules with how often each fired last month and how often someone acted. Turn every rule nobody acts on into a dashboard item, especially those on KPI targets.\n\nFor the rest, give each one owner, base the threshold on normal variation, require persistence, and group alerts per machine. Route safety- and quality-critical ones, such as the cooling, to a phone with escalation. Then measure alert precision each month and review the rules with their owners."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "What the maintenance lead says: “When everything’s an alert, nothing is. Give me three a day I can’t ignore.”",
      "recall": [
        {
          "q": "A guideline applies in the control room: about one alarm per 10 minutes per operator. Now the data team wants to email those operators at every deviation. The team says: “That guideline does not cover emails.” What do you answer?",
          "why": "The guideline was written for alarms, but the reason behind it applies here too: someone who gets too many messages stops reading them. Then he also misses the one that counts. Adding the crew leader does not solve that. If a message can really wait, it belongs in a daily overview and not in a separate email.",
          "options": [
            "“That is right, because an email can wait longer than an alarm.”",
            "“Still watch the number, because emails take their attention too.”",
            "“That is right, as long as the emails are not about safety.”",
            "“Send them to the crew leader too, because then nobody misses any.”"
          ],
          "answer": "“Still watch the number, because emails take their attention too.”"
        },
        {
          "q": "An alert interrupts people in their work. The maintenance team wants to set up one kind of alert for the cooling pumps; the rest goes into the daily report. Which situation deserves the alert?",
          "options": [
            "A pump is just missing its energy target this hour",
            "A pump has vibrated a bit more than the pump next to it for a year",
            "A pump vibrated outside its normal limit for an hour last month",
            "A pump has been vibrating outside its normal limit for an hour"
          ],
          "answer": "A pump has been vibrating outside its normal limit for an hour",
          "why": "Something has changed here now, and somebody can and must act now. Vibration from last month is over: you look into that calmly. A fixed difference with the pump next to it is normal for this pump. A missed target says where you want to be, not that something is failing."
        },
        {
          "q": "The team is setting the threshold for a new alert. Where should that value usually come from?",
          "options": [
            "The target management has set for the monitored KPI",
            "The process’s own normal variation",
            "The best value ever recorded on the line",
            "The value the supplier advises in the manual"
          ],
          "answer": "The process’s own normal variation",
          "why": "A process always moves a little. If you put the threshold inside that movement, the alert goes off all day. If you put it just outside, an alert means something really is different. A target says where you want to go, not what is normal today."
        },
        {
          "q": "A system sent a team 240 warnings last month. For 12 of them the team did something; for the rest nothing was the matter. What does that say?",
          "options": [
            "Most of the warnings are unnecessary",
            "The team needs to be trained better",
            "The limits of the warnings are right",
            "There were 228 problems left unsolved"
          ],
          "answer": "Most of the warnings are unnecessary",
          "why": "Just 5% of the warnings were useful. The other 228 took attention and brought nothing. That teaches a team to stop looking, even at the one that matters. So remove useless rules and set the rest more strictly."
        },
        {
          "q": "A factory gets 1,200 automatic alerts a week. A real cooling failure was left for hours, although there had been an alert for it. Which measures help? Select all that apply.",
          "kind": "all",
          "options": [
            "Group the alerts of one machine into one message",
            "Make an extra alert for a cooling failure",
            "Pass the alert on if the owner does not respond in time",
            "Send the alerts to more people, so that someone sees them",
            "Go through rules nobody acted on for a month, and clear them out"
          ],
          "answers": [
            "Group the alerts of one machine into one message",
            "Pass the alert on if the owner does not respond in time",
            "Go through rules nobody acted on for a month, and clear them out"
          ],
          "why": "The alert was there, but got lost among the rest. One more alert or more readers makes the pile bigger, and then people think someone else is looking. Fewer messages and one owner with a back-up do help. Do not remove a safety alert because it rarely goes off: that is dangerous."
        }
      ],
      "practice": [
        {
          "q": "A system automatically sends alerts when one of 85 rules is broken. There are so many that nobody reads them any more. Put the steps to solve this in order.",
          "kind": "order",
          "items": [
            "Count per rule how often it fired and how often someone did something",
            "Switch off as alerts the rules that hardly anyone ever acted on",
            "Give the rules that remain an owner and a better limit",
            "Check every month how many of those alerts led to action"
          ],
          "why": "Without a count you do not know which rules are useless, so you would be cutting on instinct. Finding an owner for a rule that will disappear anyway is wasted work, so you cut first. And only when the rest has been tuned does it make sense to measure whether the alerts help now."
        }
      ],
      "situation": {
        "scene": "A quality manager wants an alert to every team leader whenever first-pass yield drops below 98% on any line. Yield on most lines varies between 96% and 99% from hour to hour.",
        "ask": "What do you say?",
        "model": "With that spread, the alert would fire many times a shift and people would soon ignore it. Can we set the threshold on each line’s normal variation, for example a control limit, and alert only when yield stays below it for a few hours in a row? The 98% target can stay on the dashboard. And let’s name one owner per line and check after a month how often the alert led to action.",
        "rubric": [
          "Explains the risk of alert fatigue with this threshold",
          "Proposes thresholds on normal variation, with persistence",
          "Keeps the target on the dashboard and gives the alert an owner and a review"
        ]
      },
      "sayIt": "Explain to an operations manager in 60 seconds what alert fatigue is and the three tests of a good alert.",
      "terms": [
        {
          "term": "Alert fatigue",
          "def": "People get so many alerts that they stop reading them, so the important one is missed."
        },
        {
          "term": "Alert threshold",
          "def": "The value that triggers an alert; best based on the process’s normal variation."
        },
        {
          "term": "Persistence",
          "def": "Alerting only when a value stays out of bounds for several readings in a row."
        },
        {
          "term": "Escalation",
          "def": "Passing an alert or problem to the next level when the first one does not respond or cannot solve it in time."
        },
        {
          "term": "Alert precision",
          "def": "The share of alerts that led to a real action."
        }
      ]
    },
    {
      "id": "eng.industry40.stack",
      "gist": "The same production is often three different numbers in PLC, MES and ERP; agree one source of truth per KPI, with an owner.",
      "title": "Where the data come from",
      "pre": [
        {
          "q": "The plan says: make 5,000 parts for Friday. One system divides that over the lines and tracks per shift how many are done. Which system is that?",
          "options": [
            "The MES, which runs the work on the floor",
            "The PLC, which makes one machine move",
            "SCADA, on which you see machines running",
            "The ERP, which keeps orders and stock"
          ],
          "answer": "The MES, which runs the work on the floor",
          "why": "The order itself comes from the ERP, which deals with orders, stock and money. The MES runs the work on the floor: which line, which sequence, how many done. SCADA shows how the machines are running, and the PLC moves them; those two know nothing of the plan."
        }
      ],
      "parts": [
        {
          "id": "five",
          "title": "Five systems",
          "teach": [
            "Before you build a report, know where each number is born. Plants describe their systems in layers, the ISA-95 model; IT/OT on the shop floor (eng.ot) covers the layers and protocols in depth. For data work, five systems matter most.\n\nA PLC (programmable logic controller), the industrial computer in the control cabinet, runs the machine logic and counts cycles. SCADA (supervisory control and data acquisition) shows and controls several machines, handles alarms and usually feeds a historian: a database of time-stamped process values."
          ],
          "why": [
            "Each system sits closest to a different part of the work, so each can only know what happens there. The PLC sees the machine cycle by cycle, SCADA the line, the MES the orders and the ERP the business."
          ],
          "simpler": [
            "Think of a football club. The player on the pitch feels every move, the coach on the sideline sees the whole game, the club secretary keeps the match schedule, and the owner looks at the finances. Each sees the same club from a different place. PLC, SCADA, MES and ERP are those four views of the plant."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "scales",
          "title": "Fast and slow systems",
          "teach": [
            "MES (manufacturing execution system) handles orders per line, material, quality checks, downtime and OEE: overall equipment effectiveness, availability × performance × quality. ERP (enterprise resource planning), such as SAP, decides what to make and when, and holds stock, purchasing and costs.\n\nTime scales grow upwards: milliseconds in the PLC, minutes to shifts in MES, days to weeks in ERP. A screen that must show this hour cannot come from a system updated daily."
          ],
          "why": [
            "The closer a system sits to the machine, the faster it must react and the more often it updates. Planning systems work with orders and weeks, so they have no reason to keep a fresh second-by-second record."
          ],
          "simpler": [
            "Think of a restaurant. The cook reacts in seconds when a pan burns, the head waiter keeps up with the tables during the evening, and the owner reviews the week’s takings on Monday. Each works at its own pace. A screen that must show this hour cannot be fed by the owner’s weekly overview."
          ],
          "ask": [
            "r4",
            "c0",
            "c1"
          ]
        },
        {
          "id": "truth",
          "title": "One source of truth",
          "teach": [
            "The same output is often three different numbers. The PLC counts cycles, MES counts good and bad parts, ERP counts what was booked. Each one is right for its own purpose.\n\nSo for each KPI, agree the source of truth: the one system whose value counts for that number, and who owns it. Without that, every meeting starts with an argument about whose figure is right."
          ],
          "why": [
            "The three systems count different things: cycles, good parts and booked quantities. All three are right for their own purpose, so the argument ends only when someone decides which one counts for which KPI."
          ],
          "simpler": [
            "Three people count the cars in a car park: one counts everything that drove in, one counts the cars that stayed, one counts the tickets paid. The numbers differ and each is correct for what it counts. For a report you must agree which count is the one that matters."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "ot",
          "title": "Why OT patches rarely",
          "teach": [
            "The control layer belongs to OT, operational technology: the hardware and software that run the plant’s processes. OT puts availability and safety first and patches, installs security updates, rarely and only after testing, because a reboot can stop a line. Office IT patches often.\n\nFor a data project this means: reading data from a PLC needs the controls engineer or machine builder (OEM, original equipment manufacturer) and OT security on board first, because a careless connection can load the PLC or open a security hole."
          ],
          "why": [
            "In the plant a reboot can stop a line or put people at risk, so changes are planned and tested first. Office computers can restart without such consequences, so IT patches more often."
          ],
          "simpler": [
            "Think of the engine of an aeroplane in flight and the laptop of a passenger. You can restart the laptop when it freezes. You cannot restart the engine while flying. OT is the engine: you change it carefully, on a schedule, after testing."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "tap",
          "title": "Where to tap the data",
          "teach": [
            "What experts argue about: read data at the PLC, or from systems that already collect it, such as SCADA, the historian or MES. The PLC is closest to reality; existing systems are quicker and safer to tap.\n\nTypical failure: a live dashboard built on ERP data booked days later. The sharp question: “Where is this number born, how late does it reach us, and who owns that system?”"
          ],
          "why": [
            "A direct connection to a PLC adds load to a machine that must keep its own cycle on time, and can open a way in for an attacker. Only people who know the machine and network can judge that."
          ],
          "simpler": [
            "Think of a passenger who keeps asking the bus driver questions while the bus is moving. That can distract the driver from the road. It is safer to ask the dispatch office, which already receives the bus’s reports. Reading from systems that already collect the data is like asking the dispatcher."
          ],
          "example": {
            "kind": "worked",
            "text": "A metal-products client wants a live OEE dashboard for its six press lines. IT proposes pulling production quantities from SAP every night, because “SAP is our single source of truth”.\n\nStep 1, where is the number born? Stroke counts and machine states live in the PLCs; SAP gets a quantity when an order closes, often two or three days later, and no stops at all. Step 2: so SAP cannot show availability within a shift. Step 3: read states and counts from the PLCs through SCADA, the historian if any, or an edge gateway. Step 4: add order and product from MES or ERP as context. Step 5: involve the controls engineer and OT security before anything connects."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What engineers say: “The PLC knows the count. SAP knows what we booked. Those aren’t the same number.”",
      "recall": [
        {
          "q": "The controller of a machine (PLC) counted 10,400 movements last week. The business system (ERP) shows 10,000 parts booked. A manager asks which number is wrong. What do you say?",
          "options": [
            "The PLC: a counter on a machine cannot be trusted next to a booking",
            "The ERP: the PLC sits closest to the machine, so it is right",
            "Neither: they count different things, so agree what you use for what",
            "Both: two systems that measure the same week should be equal"
          ],
          "answer": "Neither: they count different things, so agree what you use for what",
          "why": "The machine counts each movement, even if a bad part comes out or nothing at all. The business system holds the parts that were booked, usually the good ones. So both can be right. For speed you use the first number, for stock the second."
        },
        {
          "q": "An oven measures its temperature every second. A year from now you still want to see how hot it was at a certain moment. Where do you usually find that?",
          "options": [
            "In the historian, which gets its values from the machines",
            "In the ERP, where the costs of the oven are too",
            "In the PLC, the controller that reads the temperature",
            "In the MES, where the order of that moment is too"
          ],
          "answer": "In the historian, which gets its values from the machines",
          "why": "One temperature per second is already more than 86,000 values a day. A historian stores such series compactly and looks them up fast. The PLC does read the temperature, but has too little memory for a year. MES and ERP keep data per order, not per second."
        },
        {
          "q": "The control systems of machines (OT) get updates far less often than office computers (IT). Why?",
          "options": [
            "OT systems cannot be hacked from outside the plant",
            "Vendors publish no security patches for OT systems",
            "IT staff are not allowed to work on the shop floor",
            "A reboot can stop a line or put safety at risk"
          ],
          "answer": "A reboot can stop a line or put safety at risk",
          "why": "An office PC restarts quickly over lunch. If the computer of an oven does that, the line stops or for a moment nothing controls the process. So you test each update first and wait for a planned stop. Patches do exist, then; they just come later."
        },
        {
          "q": "A data project wants to read signals directly from a machine’s controller (PLC). Who must you involve first?",
          "options": [
            "The office IT helpdesk, which manages laptops and e-mail",
            "The controls engineer or machine builder, and OT security",
            "The ERP key user, who has the machines set up in the system",
            "The supplier of the data platform, who knows the signals"
          ],
          "answer": "The controls engineer or machine builder, and OT security",
          "why": "A PLC is busy with the machine. If you ask it for too much data or too often, it can slow down. And each new connection is a possible way in for an attacker. The control engineer knows what the PLC can take, OT security how to connect it safely. The platform supplier comes after that."
        },
        {
          "q": "A manager wants a screen that shows this hour’s output of line 2. Which source can deliver that in time?",
          "options": [
            "The business system (ERP), which holds the official figures",
            "The production system (MES), which counts along during the shift",
            "The business system (ERP), which books quantities when the order closes",
            "The monthly report, which finance has checked"
          ],
          "answer": "The production system (MES), which counts along during the shift",
          "why": "Time scales grow upwards: the PLC and MES work in seconds to shifts, the ERP in days. A live screen cannot come from a system that is updated afterwards."
        }
      ],
      "practice": [
        {
          "q": "In a plant, four kinds of system work on top of each other, from the machine to the office. What does each do?",
          "kind": "match",
          "pairs": [
            [
              "PLC",
              "Runs the machine logic and counts cycles"
            ],
            [
              "SCADA",
              "Shows and controls several machines and handles alarms"
            ],
            [
              "MES",
              "Handles orders per line, quality, downtime and OEE"
            ],
            [
              "ERP",
              "Decides what to make and when, and holds stock and costs"
            ]
          ],
          "why": "The higher in the list, the further from the machine and the slower the decision. The PLC reacts in milliseconds. On SCADA someone watches. The MES runs the shift. The ERP looks at customers, stock and money. That also tells you in which system to look for a figure."
        },
        {
          "q": "A line makes products for a customer order. Three systems show how many were made, but not equally fast. Put them in order: which number is there first, which one last?",
          "kind": "order",
          "items": [
            "The controller of the machine (PLC) counts one movement",
            "The production system (MES) shows what the shift has made so far",
            "The business system (ERP) shows the order that is closed and booked"
          ],
          "why": "The counting starts at the machine: each movement counts at once. The MES collects those counts and shows during or after the shift what was made. The ERP gets a number only when the order is booked. So if you want to know something this hour, do not look in the ERP."
        }
      ],
      "situation": {
        "scene": "You’re at a plant’s kick-off for a “digital factory” programme. Each department presents its system: IT shows SAP, production shows the MES screens, and maintenance shows its CMMS, the maintenance management system. Nobody from controls engineering is in the room.",
        "ask": "What do you ask?",
        "model": "Who owns the PLCs and SCADA, and why aren’t they here? Most of the machine data we want starts with them. For each number we plan to show, such as output, stops and scrap, can we agree which system is the source of truth? And who decides on connecting machines to the network: IT, OT, or both?",
        "rubric": [
          "Notices that controls engineering or OT is missing",
          "Asks for the source of truth per key number",
          "Raises who owns network and security decisions"
        ]
      },
      "sayIt": "Explain to a new project sponsor in 60 seconds what lives in the PLC, SCADA, MES and ERP, and why the output count differs between them.",
      "terms": [
        {
          "term": "PLC",
          "def": "Programmable logic controller: the industrial computer that runs a machine’s logic in a fast scan cycle."
        },
        {
          "term": "SCADA",
          "def": "Supervisory control and data acquisition: screens, alarms and data collection across machines or sites."
        },
        {
          "term": "Historian",
          "def": "A database that stores time-stamped process values, such as a temperature every second, usually fed by SCADA."
        },
        {
          "term": "MES",
          "def": "Manufacturing execution system: orders per line, material, genealogy, quality, downtime and OEE."
        },
        {
          "term": "ERP",
          "def": "Enterprise resource planning, such as SAP: what to make and when, stock, purchasing and costs."
        },
        {
          "term": "OT",
          "def": "Operational technology: the hardware and software that run and control physical processes."
        }
      ]
    },
    {
      "id": "eng.industry40.pipeline",
      "gist": "In a data platform latency adds up along every step from machine to report; data lineage shows where a number came from.",
      "title": "From source to report: the data platform",
      "pre": [
        {
          "q": "The production system passes on its data once a night. The report fetches them at 06:00. A plant manager calls the report “live”. Up to when do the figures run that he sees at 14:00?",
          "options": [
            "Up to a few minutes ago",
            "Up to when they were passed on last night",
            "Up to 06:00, when the report fetched them",
            "Up to the end of last week"
          ],
          "answer": "Up to when they were passed on last night",
          "why": "Data are only as fresh as the export at the start of the chain: a nightly export means last night’s state, whatever time the report refreshes."
        }
      ],
      "parts": [
        {
          "id": "layers",
          "title": "The layers of a platform",
          "teach": [
            "A data platform is the set of tools that brings data from many sources together for analysis: storage, loading jobs and the models that reports read. Typical layers: sources (PLC, historian, MES, ERP); ingestion, which copies the data in; storage; transformation, which cleans and combines; and a semantic model that Power BI reads.\n\nFor the building blocks, such as databases, SQL and APIs, see IT fundamentals (eng.itbasics)."
          ],
          "why": [
            "Data cannot go straight from a machine to a chart. Each step does one job, such as copying, cleaning or combining, so a problem can be found in the step where it began."
          ],
          "simpler": [
            "Think of a water supply. Water comes from a source, is pumped in, stored in a tower, purified, and then flows through the tap. If the water tastes wrong, you check step by step to find where it went wrong. A data platform is a pipe with the same steps for data."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "elt",
          "title": "ETL, ELT and increments",
          "model": { "id": "eng.industry40.pipeline.elt", "after": 0 },
          "teach": [
            "ETL, extract, transform, load, cleans the data before storing them. ELT, extract, load, transform, first loads the raw data and transforms them inside the platform. Cheap cloud storage made ELT common: the raw copy stays, so you can redo a transformation when a definition changes.\n\nAn incremental load fetches only what is new or changed since the last run; it is faster, but misses corrections to old records unless it is designed for them."
          ],
          "why": [
            "Storage became cheap enough to keep the raw copy, so a changed definition can be applied to the whole history. Loading only what changed saves time, but misses later corrections to old records."
          ],
          "simpler": [
            "Think of a photographer. She keeps the raw photo files and edits copies. If her taste changes, she can re-edit from the originals. Editing the original and throwing it away would make that impossible. ELT keeps the raw files; ETL edits before keeping."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "store",
          "title": "Warehouse, lake, lakehouse",
          "model": { "id": "eng.industry40.pipeline.store", "after": 0 },
          "teach": [
            "Where to store? A data warehouse holds structured, cleaned tables with a fixed design, built for reporting. A data lake holds raw files of any kind, such as exports, sensor data and images, cheaply, and gives them structure only when read. A lakehouse combines both: lake storage with table formats, such as Delta Lake or Apache Iceberg, that add warehouse features.\n\nMicrosoft Fabric and Databricks are examples of such platforms; names are examples, not advice."
          ],
          "why": [
            "A warehouse has a fixed design, so queries are fast and predictable. A lake accepts anything without a design, so it is cheap and flexible but needs structure when read. A lakehouse adds warehouse order to lake storage."
          ],
          "simpler": [
            "A library has books on shelves in a fixed order, so you find any book fast: that is the warehouse. A storage room with boxes of every kind is cheap and flexible but slow to search: the lake. A lakehouse is the storage room with a catalogue added."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "latency",
          "title": "Latency adds up",
          "model": { "id": "eng.industry40.pipeline.latency", "after": 0 },
          "teach": [
            "Latency is the delay between an event on the floor and its appearance in a report. It adds up along the chain: export, load, transform, refresh. Nightly batches give a report that is always half a day old: fine for a weekly review, useless within a shift.\n\nMany platforms name their layers bronze (raw), silver (cleaned) and gold (ready for reports), the so-called medallion architecture; the names vary."
          ],
          "why": [
            "Each step waits for the one before it and starts at its own time. Their delays add up, and the newest data in a report can be no fresher than the last export in the chain."
          ],
          "simpler": [
            "Think of a letter passed from hand to hand, where each person walks only at a set time of day. However fast the last person walks, the news in the letter is as old as the first hand-over. A report is the last letter of such a relay."
          ],
          "example": {
            "kind": "worked",
            "text": "A plant manager complains that the scrap report “is always behind”. You trace the chain.\n\nStep 1: the MES exports scrap at 01:00. Step 2: the platform loads it at 02:30 and transforms it at 04:00. Step 3: Power BI refreshes at 07:00. Step 4: at the 08:30 meeting the newest scrap data are from 01:00, so 7.5 hours old, and the night shift’s scrap after 01:00 is missing. Step 5: decide what the meeting needs. If it is the whole night shift, move the export to just after the shift ends at 06:00 and chain the next steps to it, so the report is ready by 07:30."
          },
          "ask": [
            "r0"
          ]
        },
        {
          "id": "lineage",
          "title": "Tracing a number",
          "teach": [
            "What experts argue about: one platform for all data, or keeping second-by-second data in the historian and copying only aggregates, such as minutes per machine state per hour. Copying every second of every tag is expensive and rarely used.\n\nTypical failure: nobody can trace a number that looks wrong. Data lineage, the record of where each number came from and what was done to it, is the fix. The sharp question: “Can you show me the path of this number from the machine to the screen?”"
          ],
          "why": [
            "A number goes through many steps, and each step can change it. Without a record of those steps, finding the one that went wrong means guessing; with a record, you follow the path back."
          ],
          "simpler": [
            "Think of a parcel with a tracking number. You can see every stop it made and where it was delayed or damaged. Data lineage is the tracking for a number: you can follow its path from machine to screen and see where it changed."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What the data engineer says: “Raw first, then transform. If the definition of scrap changes, I can rebuild the history from the raw layer.”",
      "recall": [
        {
          "q": "At 23:00 the production system sends its data to a database. At 01:00 they are processed, at 05:00 the report fetches them. How old are the newest data at a meeting at 10:00?",
          "options": [
            "5 hours, because the report was refreshed at 05:00",
            "11 hours, because they were sent at 23:00",
            "9 hours, because they were processed at 01:00",
            "Nearly live, because the report was refreshed this morning"
          ],
          "answer": "11 hours, because they were sent at 23:00",
          "why": "What happened after 23:00 was never sent. The steps after that just copy what was already there. So the report being refreshed this morning does not make the figures any fresher. If you want to see the night shift, the sending must happen later or more often."
        },
        {
          "hint": "Watch the order. What has already happened to the readings at the moment they are stored?",
          "q": "A data platform collects temperature readings every night. First it throws away values above 100 °C as measuring errors, then it stores the rest. A year later those values turn out to be real, but the source no longer has them. What would have prevented this?",
          "options": [
            "Collecting the readings by the hour instead of by the night",
            "Cleaning the readings in the source, before they are collected",
            "Skipping the readings of a night when there is an error in them",
            "Storing the readings raw first and cleaning them afterwards"
          ],
          "answer": "Storing the readings raw first and cleaning them afterwards",
          "why": "This platform worked with ETL: clean first, then store. What you throw away then is gone. With ELT the raw copy sits in the platform. You change the rule and redo the cleaning for the whole year. Collecting more often gives fresher news, but the same rule would still throw the high values away."
        },
        {
          "q": "A plant wants to keep camera images, sound recordings and raw sensor files cheaply. Nobody knows yet what they will be needed for. Which storage suits that?",
          "options": [
            "A data warehouse, with cleaned tables for reports",
            "The MES, with the data of orders and stops",
            "A data lake, in which files stay as they are",
            "A Power BI report, with charts for managers"
          ],
          "answer": "A data lake, in which files stay as they are",
          "why": "In a data lake you drop any kind of file without reshaping it first; you do that when you use it. For a data warehouse you must know beforehand which tables you want, and an image does not fit in a table. The drawback: without agreements a data lake becomes a junk room."
        },
        {
          "q": "A report shows a number you do not trust. Your data platform keeps “data lineage”. What can you look up in it?",
          "options": [
            "Where it came from and how it was worked out",
            "Who is allowed to see which report",
            "How long a refresh of the platform takes",
            "How many rows there are in the tables"
          ],
          "answer": "Where it came from and how it was worked out",
          "why": "If a report shows an odd number, you want to go back to the start. Lineage shows each step: which machine it came from, which system cleaned it and which formula was applied. That way you find the step where it went wrong without having to search everywhere."
        },
        {
          "q": "A data platform brings machine data into a report. Put the layers in the order the data pass through them.",
          "kind": "order",
          "items": [
            "Sources such as the PLC, historian, MES and ERP",
            "Ingestion that copies the data in unchanged",
            "Storage of that unchanged copy",
            "Transformation that cleans and combines the stored data",
            "The semantic model that hands the cleaned result to Power BI"
          ],
          "why": "You first keep an untouched copy and only then clean up. If a calculation turns out wrong, you start again from that copy without bothering the machines. The model for Power BI comes last, so that each report uses the same clean figures."
        }
      ],
      "practice": [
        {
          "q": "A plant can store its data in three ways. What do you find in each kind of storage?",
          "kind": "match",
          "pairs": [
            [
              "Data warehouse",
              "Neat tables, cleaned and ready for reports"
            ],
            [
              "Data lake",
              "Files of any kind, kept as they came in"
            ],
            [
              "Lakehouse",
              "Raw files, with neat tables on top, in one system"
            ]
          ],
          "why": "In a warehouse everything lies sorted; into a lake everything flows as it is. For reports you want the first, for experiments with raw data the second. A lakehouse does both, so you do not have to keep two copies up to date."
        }
      ],
      "situation": {
        "scene": "At a beverage plant, IT proposes a cloud data platform and asks production to “send all the data”. The production manager asks you what to answer.",
        "ask": "What do you advise?",
        "model": "Let’s start from the questions: which reports and decisions need which data, and how fresh. For the daily meeting we need last night’s shift by 07:30; for the monthly review, nightly loads are fine. Then we copy what serves those questions, keep the raw copy so definitions can change, and leave the second-by-second sensor data in the historian until someone needs them.",
        "rubric": [
          "Starts from the questions and the freshness they need",
          "Proposes loading what is needed and keeping the raw copy",
          "Leaves high-frequency data in the historian unless needed"
        ]
      },
      "sayIt": "Explain to a production manager in 60 seconds the path of a number from the machine to his report, and why it is late.",
      "terms": [
        {
          "term": "Data platform",
          "def": "The set of tools that brings data from many sources together for analysis: storage, loading jobs and models."
        },
        {
          "term": "ELT",
          "def": "Extract, load, transform: load raw data first, then transform them inside the platform."
        },
        {
          "term": "Data warehouse",
          "def": "A store of structured, cleaned tables with a fixed design, built for reporting."
        },
        {
          "term": "Data lake",
          "def": "Cheap storage for raw files of any kind, given structure only when read."
        },
        {
          "term": "Lakehouse",
          "def": "Lake storage with table formats that add warehouse features, such as Delta Lake or Apache Iceberg."
        },
        {
          "term": "Data lineage",
          "def": "The record of where a number came from and what was done to it on the way."
        }
      ]
    },
    {
      "id": "eng.industry40.ownership",
      "gist": "In most frameworks the business decides what a data item means and IT runs the systems; a data contract writes the agreement down.",
      "title": "Data ownership and data contracts",
      "pre": [
        {
          "q": "In an update of the production system, a field got a different name. The report that read that field therefore showed zero for three days. Nobody felt responsible. What was missing?",
          "options": [
            "Someone who manages the interface and reports changes",
            "A faster refresh of the report",
            "A second production system running along as a spare",
            "More filters and drill-downs in the report"
          ],
          "answer": "Someone who manages the interface and reports changes",
          "why": "The report was looking for a field that no longer existed. Whoever did the update did not know that someone used it. So agree who looks after the interface and that a change is announced beforehand. A faster refresh would just have shown a zero more often."
        }
      ],
      "parts": [
        {
          "id": "roles",
          "title": "Owner, steward, custodian",
          "model": { "id": "eng.industry40.ownership.roles", "after": 0 },
          "teach": [
            "Data ownership answers: who decides what a piece of data means, and who makes sure it is right? Three roles are common. The data owner, usually a business manager, is accountable for a data domain, such as production for stop reasons. A data steward does the daily work: definitions, rules, fixing errors. A data custodian, often IT, runs the systems that store and move the data.\n\nIT keeps the database running; it cannot decide what “planned time” means."
          ],
          "why": [
            "Meaning and machinery are different jobs. Only the business knows what a stop reason is supposed to mean, and only IT knows how to keep the database running, so each role goes to the one who knows."
          ],
          "simpler": [
            "Think of a library. The head librarian decides which books belong and how they are sorted, an assistant puts them back on the right shelf each day, and the building manager keeps the heating and lights working. Owner, steward and custodian are those three jobs for data."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "contract",
          "title": "The data contract",
          "teach": [
            "A data contract is an agreement between the team that produces data and the teams that use them: which fields, their meaning and units, how fresh, how complete, and what happens before something changes. Think of it as the written specification of an interface, with an owner.\n\nWithout one, every MES update, renamed tag or new reason code can silently break the reports downstream."
          ],
          "why": [
            "A team that produces data cannot see who uses them downstream, so a change that looks harmless to it can break a report elsewhere. A written agreement makes changes visible beforehand."
          ],
          "simpler": [
            "Think of the menu of a restaurant that a delivery app uses. If the restaurant renames a dish without telling the app, orders start to fail. A data contract is the agreement that says what is on the menu and that changes are announced first."
          ],
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "mesh",
          "title": "Data mesh",
          "teach": [
            "Data mesh, an idea from Zhamak Dehghani (2019), pushes ownership further: each domain, such as production, maintenance or quality, publishes its data as a product with an owner, documentation and quality promises, on a shared platform.\n\nFor a single plant that can be too heavy. The useful part is the principle that the people who create data also own its quality for others."
          ],
          "why": [
            "The people closest to a process understand its data best, but a central team never has the time to learn every domain. Making each domain responsible puts the work where the knowledge is."
          ],
          "simpler": [
            "Think of a market with separate stalls. Each stall owner knows the goods and keeps them fresh, instead of one central warehouse manager guessing for everyone. Data mesh gives each part of the plant its own stall: its own data, with an owner."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "access",
          "title": "Access and personal data",
          "teach": [
            "Access is part of ownership. Role-based access gives rights by role, not by person: team leaders see their line, controllers see costs. Personal data, such as which operator logged which stop, fall under the GDPR; in the Netherlands the works council has a right of consent when data can be used to monitor staff (Works Councils Act, article 27(1)(l)).\n\nAgree up front what the data will and will not be used for."
          ],
          "why": [
            "Rights tied to a person must be updated whenever the person changes job; rights tied to a role follow the job automatically. Personal data add legal duties, because they can be used to judge people."
          ],
          "simpler": [
            "Think of keys in an office. You can hand a key to each person and collect it when they leave, or you can give a key to the job of receptionist and pass it on. Role-based access is the second way, so nobody keeps a key they no longer need."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "decide",
          "title": "Who decides a definition",
          "teach": [
            "What experts argue about: should ownership sit with IT, which knows the systems, or with the business, which knows the meaning? Most frameworks, DAMA’s among them, put accountability in the business and technical care in IT.\n\nTypical failure: a data owner named on paper who never decides anything. The sharp question: “When this definition must change, who decides, and who is told before it goes live?”"
          ],
          "why": [
            "A definition changed by one party breaks another party’s report, unless one person decides and everyone affected is told first. Without that, each blames the other."
          ],
          "simpler": [
            "If two neighbours share a fence, someone must decide who paints it and tell the other first. Otherwise one paints it green and the other is surprised. A named owner for each data definition prevents that kind of surprise."
          ],
          "example": {
            "kind": "faded",
            "text": "At a packaging plant, three reports show downtime: one from maintenance, one from production, one from finance. Last month the MES supplier added a stop category in an update; the finance report now books those stops as planned time. Production and finance blame each other, and IT says it only “runs the servers”.\n\nThe plant manager asks you to sort it out for good.",
            "ask": "What would you do next?",
            "reveal": "Name a data owner for downtime data, most likely the production manager, and a steward who maintains the reason list and its definitions. IT stays the custodian.\n\nWrite a short data contract for the MES downtime feed: the fields, the meaning of each category, freshness and completeness, and the rule that changes are announced two weeks ahead to every report owner. Then map the new category once, in a shared model, so all three reports use it. Check the contract after each MES update."
          },
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "What the IT manager says: “We run the database. What a stop reason means is for production to decide.”",
      "recall": [
        {
          "q": "A data contract (an agreement about a dataset) promises that the nightly data from the production system arrive by 05:00 on at least 98% of nights. They were late 4 times in 90 nights. What does that mean for the report owners?",
          "why": "On time on 86 of 90 nights is about 95.6%, below the promised 98%. The contract exists so that a miss like this leads to action and is visible to the users.",
          "options": [
            "The promise holds, because most nights were on time",
            "The promise was missed, so the producer must act and tell the users",
            "The users must lower their expectations to match the average of the nights",
            "The contract is broken once a month in a row is late"
          ],
          "answer": "The promise was missed, so the producer must act and tell the users"
        },
        {
          "q": "A plant divides the work around its data over roles. Someone has to correct wrong stop reasons every day and keep up the explanation of each field. Which role does that belong to?",
          "options": [
            "The data owner, a manager who decides what the field means",
            "The data custodian, who keeps the servers and databases running",
            "The data steward, who looks after the data in practice",
            "The report user, who discusses the figures in the meeting"
          ],
          "answer": "The data steward, who looks after the data in practice",
          "why": "The steward works with the data daily and so is the first to see what goes wrong. If a real choice comes up, such as “does a break count as downtime?”, the owner decides. The custodian makes sure the database works, but does not know whether a stop reason is right."
        },
        {
          hint: 'Think of everything that can go wrong between producer and user. What do you want agreed beforehand?',
          "q": "The producer and the users of a dataset agree a data contract. What do they write down in it?",
          "options": [
            "The price users pay the IT department per report",
            "Fields, meaning, freshness and how changes are announced",
            "The Power BI licences and the access rights of the users concerned",
            "The servers on which the data are stored"
          ],
          "answer": "Fields, meaning, freshness and how changes are announced",
          "why": "The maker often does not know who uses the data. Rename a field, and somewhere a report drops to zero. The contract says what users may expect and how far ahead a change is announced. Where the data are stored or what a licence costs does not help against that."
        },
        {
          "q": "A plant’s stop log shows which operator entered each stop. A manager wants to rank operators on it. What should happen first?",
          "options": [
            "Nothing; the data already exist in the MES",
            "Ask IT to give the manager read access to the MES",
            "Publish the ranking to motivate the teams",
            "Check privacy law (GDPR) and involve the works council"
          ],
          "answer": "Check privacy law (GDPR) and involve the works council",
          "why": "Monitoring staff with personal data needs a lawful basis, and in the Netherlands the consent of the works council."
        },
        {
          "q": "A consultant proposes ‘data mesh’ for your factory: each department looks after its own data, without a central data team. The director asks what that means. What do you tell him? Select all that apply.",
          "kind": "all",
          "options": [
            "Production looks after the stop data and appoints an owner for them",
            "From now on IT decides what the stop data mean",
            "Whoever creates the data makes sure others can trust them",
            "It is the least work for a factory with one site",
            "For one factory it can be too much to organise"
          ],
          "answers": [
            "Production looks after the stop data and appoints an owner for them",
            "Whoever creates the data makes sure others can trust them",
            "For one factory it can be too much to organise"
          ],
          "why": "The department that creates data knows them best and can repair errors fastest. You can use that idea anywhere. The full model needs people, agreements and technology in each department: that pays off sooner in a large group than in a single plant."
        },
        {
          "q": "There is a new kind of stop in the production system. Finance counts it as planned time, production as a loss. They have discussed it for weeks, and the reports still differ. Who should decide what the new kind means?",
          "options": [
            "IT, because it manages the system that holds the stop",
            "Finance and production together, because both use it",
            "Production, because it knows what happens at such a stop",
            "Finance, because it works out what such a stop costs"
          ],
          "answer": "Production, because it knows what happens at such a stop",
          "why": "The meaning belongs with whoever makes the data and uses it daily. So a manager in production owns the stop data. That person asks finance for advice, but makes the decision. Deciding together sounds fair, but then nobody decides as long as they disagree."
        }
      ],
      "practice": [
        {
          "q": "You meet these roles and terms in looking after data. What does each do?",
          "kind": "match",
          "pairs": [
            [
              "Data owner",
              "Accountable for a data domain, usually a business manager"
            ],
            [
              "Data steward",
              "Does the daily work on definitions, rules and errors"
            ],
            [
              "Data custodian",
              "Runs the systems that store and move the data"
            ],
            [
              "Role-based access",
              "Gives rights by role, not by person"
            ]
          ],
          "why": "Suppose a stop reason is unclear. The steward notices and makes a proposal. The owner decides what the reason means. The custodian changes the system. Because rights belong to the role, a new steward gets the right access at once, without setting up everything per person."
        }
      ],
      "situation": {
        "scene": "A maintenance manager wants his own copy of the MES stop data to build a reliability dashboard. The production manager refuses: “It’s my data, and he’ll draw the wrong conclusions.”",
        "ask": "How do you resolve it?",
        "model": "The data can serve both of you, as long as the meaning is shared. Production stays the owner and defines the stop categories; maintenance gets access to the same data through the shared model, not a private copy. We agree in a short contract what the categories mean and that the data are not used to judge individuals. Then both dashboards tell the same story.",
        "rubric": [
          "Separates ownership from exclusive use",
          "Proposes shared access through one model, not copies",
          "Agrees meaning and use in a short contract"
        ]
      },
      "sayIt": "Explain to a plant manager in 60 seconds the roles of data owner, steward and custodian, and what a data contract does.",
      "terms": [
        {
          "term": "Data owner",
          "def": "The manager accountable for a data domain: what the data mean and that they are right."
        },
        {
          "term": "Data steward",
          "def": "The person who does the daily care of data: definitions, rules and fixing errors."
        },
        {
          "term": "Data custodian",
          "def": "The role, often IT, that runs the systems that store and move data."
        },
        {
          "term": "Data contract",
          "def": "An agreement between producer and users of data on fields, meaning, freshness, completeness and changes."
        },
        {
          "term": "Data mesh",
          "def": "An approach in which each domain publishes its data as a product with an owner, on a shared platform (Dehghani, 2019)."
        },
        {
          "term": "Role-based access",
          "def": "Giving access rights by role, such as team leader or controller, rather than per person."
        }
      ]
    },
    {
      "id": "eng.industry40.case",
      "gist": "Start from a loss in euros, count all costs over three to five years, and pilot with a baseline and success criteria agreed in advance.",
      "title": "Business case and rollout",
      "pre": [
        {
          "q": "A supplier offers a system that records when machines stand still. The quote lists sensors, installation and one year of software. You work out what it costs over five years. Which item is usually underestimated most?",
          "options": [
            "The sensors, because on a machine they soon break",
            "The installation, because it often turns out dearer",
            "The trial beforehand, because it often overruns",
            "The work after year one: licences, links, own hours"
          ],
          "answer": "The work after year one: licences, links, own hours",
          "why": "A sensor and a trial you pay for once, and you see the amount beforehand. Licences, keeping connections working and the hours of your own people come back each year. Part of that is in no quote. So ask: what does this cost in year three?"
        }
      ],
      "parts": [
        {
          "id": "loss",
          "title": "Start from a loss in euros",
          "teach": [
            "Start a business case from a loss in euros, not from a technology.\n\nFor example: the bottleneck, the machine that limits the output of the whole line, loses 400 hours a year to unplanned stops, at €2,000 margin per hour, so €800,000. A project that cuts that by 20% is worth €160,000 a year. Benefits only count when they become money: freed hours count if you sell more, or cut shifts or overtime."
          ],
          "why": [
            "A technology has no value until it removes a loss someone already pays for. Starting from the loss in euros fixes what the project is worth and where it must work, which is at the bottleneck."
          ],
          "simpler": [
            "Before buying a bigger pump, ask how much water you lose with the old one and what that costs. If the leak costs little, the pump is not worth it. A business case starts from the leak in euros, not from the pump."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "tco",
          "title": "Count all the costs",
          "teach": [
            "Count all the costs over three to five years.\n\nSensors and gateways are often the small part. Integration with MES and ERP, network and security work, licences per machine or user per year, internal people’s time, training and ongoing support are the big part. Compare the total cost of ownership (TCO), not the purchase price."
          ],
          "why": [
            "A sensor is paid for once, but connecting, securing, licensing and supporting it, and training people, continue every year. The price tag shows the first cost; the total over the years shows what you really carry."
          ],
          "simpler": [
            "The purchase price of a car is only the start. Fuel, insurance, tyres and repairs come every year and often add up to more. Comparing the total cost of ownership is like comparing cars by what they cost over several years, not by the sticker."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "pilot",
          "title": "A pilot that can scale",
          "teach": [
            "A good pilot covers one line or a few machines, includes the bottleneck, measures a baseline (today’s performance, before any change) before it starts, has success criteria agreed in advance, and runs to a fixed end, often 8 to 12 weeks.\n\nBuild it on the architecture you would scale, with security approved. Otherwise you end up in pilot purgatory: pilots that work but never scale."
          ],
          "why": [
            "A pilot is a cheap test of whether the benefit is real. A baseline lets you see what changed, and success criteria agreed in advance stop anyone redefining success afterwards."
          ],
          "simpler": [
            "A pilot is a taste test before cooking for the whole party. Weigh yourself before the diet, not after, or you cannot tell whether it worked. Agree what counts as success before you start. Cook the test dish in the kitchen you will use later, or it proves nothing."
          ],
          "example": {
            "kind": "faded",
            "text": "A project team presents a business case: connect 25 machines for €250,000 in hardware and set-up. Benefit: “an industry benchmark of 10% OEE improvement”, worth €1.2 million a year, so a payback of two and a half months. Licences, internal hours and security work are not in the case.\n\nThe rollout plan connects all 25 machines in one go. The sponsor asks you whether to approve it.",
            "ask": "What would you do next?",
            "reveal": "Advise against approving it as written.\n\nReplace the benchmark with the client’s own baseline: which losses, on which machines, and who will act on them. Count benefits only where they become money: on the bottleneck, or as overtime or shifts saved. Add the missing costs: licences (for example €100 per machine per month is €30,000 a year for 25 machines), integration, internal hours and security.\n\nThen propose a pilot on three machines including the bottleneck, with a measured baseline, agreed success criteria, a 10-week end date and security sign-off before anything connects. Scale only if the pilot pays."
          },
          "ask": [
            "r2"
          ]
        },
        {
          "id": "security",
          "title": "OT security",
          "teach": [
            "OT security is not optional. Network segmentation splits the network into zones with controlled connections (the IEC 62443 approach); keep PLCs off the internet; send data out through a DMZ, a buffer zone between plant and office networks; and control remote access.\n\nThe EU NIS2 directive, Dutch law since 15 August 2026 through the Cybersecurity Act, widens these duties for manufacturers in several sectors (see Cybersecurity, eng.cyber). Involve OT security early: if they see the project late, they stop it late."
          ],
          "why": [
            "Control systems were built to run safely, not to defend against attackers, so they must be kept away from the internet and from the office network. Zones with few controlled gates limit what a break-in can reach."
          ],
          "simpler": [
            "Think of a castle with an inner courtyard. The valuable rooms sit behind their own door, and visitors from town wait in a gatehouse in between. Segmentation puts the control systems behind such doors, and the DMZ is the gatehouse where data are handed over."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "adoption",
          "title": "Adoption on the floor",
          "teach": [
            "A dashboard nobody uses produces nothing. Operators need to see value, such as less paperwork and fewer arguments about the numbers; a daily meeting must use the data; and the data must not be used to blame people.\n\nThe question that exposes a weak rollout: “Who will do something different on Monday because of this data, and in which meeting?”"
          ],
          "why": [
            "People use a system when it helps them in their own work and stop when it is used against them. A dashboard that nobody opens changes nothing, however accurate it is."
          ],
          "simpler": [
            "A new tool is like a new route to work. People take it only if it is clearly easier for them. If it also seems to be a way for the boss to check on them, they will avoid it. Show what is in it for them, and use the data in the daily meeting."
          ],
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "What engineers say: “The sensors are the cheap part. The expensive part is getting people to act on the data every day.”",
      "recall": [
        {
          "q": "A platform needs sensors once, plus a monthly licence per machine. In year one the licence is a third of the sensors. Management asks what five years of use will cost. A colleague omits the licence. What do you say?",
          "why": "You pay for the sensors once and for the licence again each year. After three years as much has been paid for the licence as for the sensors. That the item sits in an IT budget makes no difference to the company: the money is spent anyway. Looking at year one makes you underestimate it.",
          "options": [
            "That is fine, because management now decides on the purchase",
            "That is not fine: after five years the licence is the biggest item",
            "That is fine, because the licence belongs to IT's running costs",
            "That is not fine: the first year is the most expensive for a project"
          ],
          "answer": "That is not fine: after five years the licence is the biggest item"
        },
        {
          "q": "A project saves 300 running hours a year on a machine that does not slow down the line. The operator stays employed, but no longer works overtime on Saturdays. What do you count as a benefit in the business case?",
          "options": [
            "The profit the line makes in 300 hours",
            "The overtime that is no longer paid",
            "The operator's wages for 300 hours",
            "The cost of the machine for 300 hours"
          ],
          "answer": "The overtime that is no longer paid",
          "why": "A benefit counts when money really comes in or a bill disappears. Here the overtime disappears. The profit of the line would count if this machine set the pace and you sold the extra pieces. The normal wages and the machine still cost as much as before."
        },
        {
          "q": "A pilot on the slowest machine of the line stopped after three months, as planned. Downtime is now 8 percent and the operators are happy. Still, management cannot decide about scaling up. What was missing beforehand?",
          "options": [
            "A machine that matters for the whole line",
            "A fixed date on which the pilot would end",
            "A baseline and an agreement on what drop is enough",
            "A plan to involve the operators in the pilot"
          ],
          "answer": "A baseline and an agreement on what drop is enough",
          "why": "Is 8 percent good? You know that when you know the level before the pilot and agreed beforehand what drop is enough. The other three also belong to a good pilot, but they were there: it ran on the slowest machine, stopped on time and the operators took part."
        },
        {
          "q": "A project wants to send data from the machine controllers to the cloud. There must be no direct path from the internet to the machines, not even if a laptop in the office gets infected. Which connection do you choose?",
          "options": [
            "A buffer network with a firewall on both sides",
            "A secure tunnel from the cloud to the controllers",
            "A connection to the office network behind the firewall",
            "A separate 4G router per controller, apart from the office"
          ],
          "answer": "A buffer network with a firewall on both sides",
          "why": "The machines put their data in the buffer network (a DMZ) and the cloud picks them up there. A tunnel to the controller and a 4G router do create a direct path, however well encrypted: whoever gets in there can make a machine move. Through the office, one infected laptop can already reach the controllers."
        },
        {
          "q": "A plant is going to work with machine data on the floor. What helps to make that succeed? Select all that apply.",
          "kind": "all",
          "options": [
            "Operators see less paperwork or fewer arguments about the numbers",
            "The data are used to find out who made the most mistakes",
            "A daily meeting that uses the data",
            "The whole plant is connected before the first results are in",
            "Someone can say who will act differently on Monday, and in which meeting"
          ],
          "answers": [
            "Operators see less paperwork or fewer arguments about the numbers",
            "A daily meeting that uses the data",
            "Someone can say who will act differently on Monday, and in which meeting"
          ],
          "why": "Operators join in if it gives them something, such as less writing. And data only do something if there is a meeting where someone takes a decision on them. If you use them to see who made mistakes, nobody fills in anything honestly any more. If you connect everything first, the floor sees no result for months."
        }
      ],
      "practice": [
        {
          "q": "On a machine data project you hear these terms. What does each mean?",
          "kind": "match",
          "pairs": [
            [
              "Baseline",
              "Today’s performance, measured before any change"
            ],
            [
              "Pilot purgatory",
              "Pilots that work but never scale"
            ],
            [
              "Network segmentation",
              "Splitting the network into zones with controlled connections"
            ],
            [
              "DMZ",
              "A buffer zone between the plant and office networks"
            ]
          ],
          "why": "Without a baseline you cannot prove afterwards that a pilot brought anything. Then nobody decides, and it stays a trial for ever: pilot purgatory. If you do scale up, more connections to machines are added. Separate parts of the network with a DMZ in between keep that safe."
        }
      ],
      "situation": {
        "scene": "You’re at a steering committee. Central IT says the data platform must pass a security review that takes six months. Production wants to start next week by putting 4G routers on the machines and sending data to a cloud dashboard.",
        "ask": "What do you propose?",
        "model": "Let’s not go around IT; a 4G router on a PLC is exactly the risk NIS2 is about. Could we agree a minimal security baseline for a read-only pilot, with OT security and IT together, and have that reviewed in weeks rather than months? Meanwhile we measure the baseline by hand on the pilot machines, so no time is lost.",
        "rubric": [
          "Rejects bypassing security with direct internet connections",
          "Proposes a scoped, read-only pilot with a quick agreed security baseline",
          "Keeps progress going, for example by measuring the baseline meanwhile"
        ]
      },
      "sayIt": "Explain to a sponsor in 60 seconds why a digital project’s business case must start from a loss in euros, not from a benchmark.",
      "terms": [
        {
          "term": "Total cost of ownership",
          "def": "TCO: all costs of a solution over its life, including licences, integration, support and people’s time."
        },
        {
          "term": "Baseline",
          "def": "A measurement of today’s performance before a change, so the effect of a pilot can be proven."
        },
        {
          "term": "Pilot purgatory",
          "def": "Pilots that work but never scale, often because they were not built to scale."
        },
        {
          "term": "Network segmentation",
          "def": "Splitting a network into zones with controlled connections between them, as in IEC 62443."
        },
        {
          "term": "DMZ",
          "def": "A buffer network zone between the control network and the office network or internet."
        },
        {
          "term": "NIS2",
          "def": "EU cybersecurity directive (2022) that widens security duties for medium and large companies in energy and several manufacturing sectors; Dutch law through the Cybersecurity Act since 15 August 2026."
        }
      ]
    },
    {
      "id": "eng.industry40.ml",
      "gist": "Machine learning learns a pattern from examples; test a model on data it never saw, or you will not notice overfitting.",
      "title": "What machine learning is, and is not",
      "pre": [
        {
          "q": "A supplier says its AI “learns your process by itself” from three months of data. In that time the defect it should predict happened twice. What is the realistic expectation?",
          "options": [
            "It will predict the defect reliably within weeks",
            "It will find the root cause of the defect for you",
            "It will need no more data after the first month",
            "Two cases are far too few to learn that defect"
          ],
          "answer": "Two cases are far too few to learn that defect",
          "why": "A model learns from examples. With two cases of the defect there is nothing reliable to learn from."
        }
      ],
      "parts": [
        {
          "id": "what",
          "title": "Learning instead of rules",
          "teach": [
            "Artificial intelligence (AI) is a broad name for computers doing tasks that seem to need intelligence. Machine learning (ML) is the part where the computer learns a pattern from examples instead of following rules a person wrote.\n\nA rule: “reject if the diameter is over 10.05 mm.” Machine learning: show the computer thousands of past batches with their settings and outcome, and let it find which settings go with scrap."
          ],
          "why": [
            "A fixed rule can only catch what its author thought of. When many settings interact in ways nobody listed, a computer can compare thousands of past cases and find the combinations that went with scrap."
          ],
          "simpler": [
            "A new cook follows a recipe step by step: that is a rule. An experienced cook has tasted thousands of dishes and feels when something is off without a written rule. Machine learning is the second kind: the computer builds its feel from many examples."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "labels",
          "title": "With labels and without",
          "teach": [
            "Supervised learning learns from examples with the answer attached, the label: this batch was good, that one scrap; this bearing failed after 400 hours. It then predicts the label for new cases.\n\nUnsupervised learning gets no labels. It finds structure on its own: groups of similar products, or data points that do not fit the usual pattern. That helps when you have few or no examples of the problem you are looking for."
          ],
          "why": [
            "Learning needs feedback. With the answer attached to each example the computer can check its guesses and improve; without answers it can only look for patterns, such as groups or odd points."
          ],
          "simpler": [
            "A child learns the word dog from being told which animals are dogs: that is learning with labels. Another child is given a pile of animal photos and sorts them into piles of similar ones, without knowing any names. That is learning without labels."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "data",
          "title": "Good data and a test set",
          "teach": [
            "A model is only as good as its data. You need enough examples of what you want to predict, labels you can trust, and data that cover normal variation: shifts, materials, seasons.\n\nTo check a model honestly, keep part of the data apart as a test set, often 20 to 30%, and never let the model see it during training. Its score on the test set is what to expect on new data."
          ],
          "why": [
            "A model learns only what is in its examples, so gaps in the data become gaps in the model. A score on data it learned from shows only memory, so a test set is kept apart."
          ],
          "simpler": [
            "A teacher who gives the exam the same questions as the homework cannot tell who understood and who learned the answers by heart. A test set is the new exam: questions the pupil has not seen. Its score shows what to expect in real use."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "overfit",
          "title": "Overfitting",
          "model": { "id": "eng.industry40.ml.overfit", "after": "example" },
          "teach": [
            "Overfitting is when a model learns the training data by heart, noise included, instead of the real pattern. It scores brilliantly on data it has seen and poorly on new data. Warning signs: a big gap between training and test scores, and many inputs with few examples.\n\nThe cure: more data, a simpler model, and testing on data from a later period, as the model will meet it in real use."
          ],
          "why": [
            "A flexible model with few examples can fit every wiggle, including random ones. Those wiggles do not come back in new data, so the score falls when the model meets the real world."
          ],
          "simpler": [
            "A pupil who memorises last year’s exam answers scores perfectly on that exam and badly on a new one. The pupil learned the answers, not the subject. Overfitting is the same: the model memorises the training data, noise included, instead of the pattern."
          ],
          "example": {
            "kind": "worked",
            "text": "An analyst at a moulding plant builds a model that predicts scrap from 40 machine settings, using 600 batches. On those 600 batches it is right 97% of the time. The plant manager wants to use it from tomorrow.\n\nStep 1: ask how it scores on batches it has not seen. The analyst tests it on last month’s 150 batches: 71%. Step 2: the drop from 97% to 71% points to overfitting: 40 inputs, only 600 examples. Step 3: compare with the simplest possible model: always predicting “good” is right 92% of the time, so the model is worse than doing nothing. Step 4: simplify to the 5 settings process engineers think matter, and test again on last month."
          },
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "law",
          "title": "The EU AI Act",
          "teach": [
            "The EU AI Act (Regulation (EU) 2024/1689) sorts AI by risk. Most plant uses, such as scrap prediction or maintenance, carry few specific duties; AI that judges or monitors workers counts as high-risk. The Digital Omnibus on AI (Regulation (EU) 2026/1744) moved high-risk duties to December 2027, and to August 2028 for AI built into regulated products such as machinery. Check the current text before relying on dates.\n\nThe sharp question for any model: “How did it score on data it never saw?”"
          ],
          "why": [
            "The law sorts AI by how much harm it can do to people. Judging or monitoring workers can affect their pay and jobs, so it gets stricter duties than predicting scrap, which affects a process."
          ],
          "simpler": [
            "Traffic rules are stricter for a lorry than for a bicycle, because a lorry can do more harm. The EU AI Act works the same way: AI that judges people at work gets stricter rules than AI that predicts scrap. The deadlines may still move, so check the current text."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What the data scientist says: “Ninety-seven percent on the training data means nothing. Show me last month.”",
      "recall": [
        {
          hint: 'A pupil who already knows the exam questions scores high. How do you prevent that with a model?',
          "q": "An analyst keeps a fifth of 2,400 batch records apart as a test set and trains the model on the rest. What is the test set for?",
          "why": "Records the model never saw show what to expect on new data. If it were trained on them, the score would only show how well it remembered. Test a class on exactly the practice questions and you mostly get lovely marks.",
          "options": [
            "To give the model extra examples to learn from during training",
            "To give an honest score on data the model never saw",
            "To store the labels in a separate place from the data",
            "To make the training of the model run faster"
          ],
          "answer": "To give an honest score on data the model never saw"
        },
        {
          hint: 'Compare practising with an answer book with sorting a heap into piles yourself. What is the model given in each case?',
          "q": "A computer can learn from data in two ways: supervised and unsupervised. A team has 5,000 photos of products. What decides which of the two it can use?",
          "options": [
            "Whether each photo comes with the right answer",
            "Whether the learning is done in the cloud or in the plant",
            "Whether someone can keep watching during the learning",
            "Whether they are photos or numbers from a sensor"
          ],
          "answer": "Whether each photo comes with the right answer",
          "why": "If each photo is marked “good” or “scratch”, the model learns to copy those answers: supervised. Without such labels it can only group photos that look alike; you still have to decide what a group means. So the word is not about a person keeping watch."
        },
        {
          "q": "A model learned from old photos which products are faulty. On those old photos it gets 98% right, on new photos only 70%. What is probably going on?",
          "options": [
            "The new photos were loaded into the model too late",
            "The model is too simple to recognise faults",
            "The model memorised the old photos, details and all",
            "The model was given more new photos than it needed"
          ],
          "answer": "The model memorised the old photos, details and all",
          "why": "The model may have learned, for example, that faulty products were always on a dark photo. On new photos such a coincidence does not hold. This is called overfitting. A model that is too simple would score badly on the old photos too. So look mainly at the score on data the model never saw."
        },
        {
          "q": "The EU AI Act sets strict demands for AI that can have major consequences for people (“high-risk”). Which use in a plant most likely falls under that?",
          "options": [
            "Predicting scrap from machine settings",
            "AI ranking operators on performance",
            "Flagging unusual machine behaviour from sensor data",
            "Forecasting the plant’s energy use for next week"
          ],
          "answer": "AI ranking operators on performance",
          "why": "A low place in such a ranking can cost someone a bonus or a job. That is why AI that evaluates or monitors workers is on the high-risk list. The other three are about machines and energy: an error there costs money, but does not touch anyone’s career."
        },
        {
          "q": "Which of these are machine learning rather than a fixed rule? Select all that apply.",
          "kind": "all",
          "options": [
            "A model finds which settings go with scrap from thousands of past batches",
            "A person writes the rule: stop the line when the temperature is over a limit",
            "A model learns from labelled images which parts are scratched",
            "A rule rejects a part when its diameter is over 10.05 mm",
            "A model learns from past failures which sensor patterns come before them"
          ],
          "answers": [
            "A model finds which settings go with scrap from thousands of past batches",
            "A model learns from labelled images which parts are scratched",
            "A model learns from past failures which sensor patterns come before them"
          ],
          "why": "Ask yourself who thought of the limit. If a person said “over 10.05 mm is wrong”, the computer only carries out a rule. If it gets thousands of examples and finds the difference by itself, it is machine learning. That is handy when you cannot write the rule down yourself, as with scratches."
        }
      ],
      "practice": [
        {
          "q": "A computer has to learn to recognise broken products in photos. A data scientist uses these four terms along the way. What does each term mean?",
          "kind": "match",
          "pairs": [
            [
              "Machine learning",
              "The computer learns a pattern from examples"
            ],
            [
              "Label",
              "The answer attached to an example"
            ],
            [
              "Test set",
              "Data kept apart that the model never sees in training"
            ],
            [
              "Overfitting",
              "Learning the training data by heart, noise included"
            ]
          ],
          "why": "The terms belong together. The model learns from examples, and the label tells it what the right answer was. With the test set you see whether it has really learned something: if it scores far worse there than on the examples, it only memorised them. That is overfitting."
        }
      ],
      "situation": {
        "scene": "A board member returns from a trade fair and wants “AI on every line this year”. The plant manager asks you to help him respond.",
        "ask": "What do you advise?",
        "model": "Let’s start from two or three losses that cost real money, such as scrap on the moulding line or unplanned stops on the bottleneck. For each, we check whether we have enough examples and labels we trust. Where we do, a small model tested on last month’s data shows quickly whether it helps; where we don’t, better data capture comes first. And we check early whether any use touches staff, because that brings duties under the AI Act.",
        "rubric": [
          "Starts from costly losses, not from the technology",
          "Checks data and labels before promising results",
          "Proposes a small honest test and flags AI Act duties"
        ]
      },
      "sayIt": "Explain to a plant manager in 60 seconds what machine learning is, and why a model must be tested on data it has not seen.",
      "terms": [
        {
          "term": "Machine learning",
          "def": "ML: a computer learning a pattern from examples instead of following rules a person wrote."
        },
        {
          "term": "Supervised learning",
          "def": "Learning from examples that carry the answer, the label, in order to predict it for new cases."
        },
        {
          "term": "Unsupervised learning",
          "def": "Finding structure in data without labels, such as groups or unusual points."
        },
        {
          "term": "Label",
          "def": "The known answer attached to a training example, such as “good” or “scrap”."
        },
        {
          "term": "Test set",
          "def": "Data kept apart from training, used to check how a model does on cases it has not seen."
        },
        {
          "term": "Overfitting",
          "def": "A model learning its training data by heart, noise included, so it does poorly on new data."
        }
      ]
    },
    {
      "id": "eng.industry40.predictive",
      "gist": "Anomaly detection learns what normal is and flags what deviates; judge it on detection rate and precision, and on enough warning time.",
      "title": "Predictive maintenance and anomaly detection",
      "pre": [
        {
          "q": "A pump has failed three times in five years. A supplier offers a model that predicts the pump’s remaining life from its sensor data. What is the main obstacle?",
          "options": [
            "Pumps cannot be fitted with sensors",
            "The model would need a faster computer",
            "Three failures are too few to learn from",
            "Remaining life cannot be measured in hours"
          ],
          "answer": "Three failures are too few to learn from",
          "why": "Predicting remaining life is supervised: it needs many failures with the data leading up to them."
        }
      ],
      "parts": [
        {
          "id": "strategies",
          "title": "Four maintenance strategies",
          "teach": [
            "Maintenance strategies range from reactive, fixing it when it breaks, and preventive, servicing at fixed intervals, to condition-based maintenance: servicing when a measured condition, such as vibration or temperature, crosses a limit. Predictive maintenance goes one step further: data and models forecast when a failure will develop, so the repair can be planned.\n\nThe P-F curve and choosing a strategy per asset are covered in Maintenance (eng.maintenance)."
          ],
          "why": [
            "Each step uses more information about the machine before acting: nothing, the calendar, a measurement, a forecast. More information lets you act later without risking a breakdown, but costs more to collect."
          ],
          "simpler": [
            "Think of a car. You can drive until it breaks down, service it every year by the calendar, go to the garage when a warning light comes on, or have the garage predict from your driving when the brakes will wear out. Each step uses more information."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "anomaly",
          "title": "Anomaly detection",
          "teach": [
            "Anomaly detection is an unsupervised method: the model learns what normal looks like, such as the vibration pattern of a healthy compressor, and flags data that deviate. Because it needs only normal data, it works when failures are rare, which is almost always.\n\nThe flip side: an anomaly means “different”, not “broken”. A new product, a sensor that was moved or a cold morning can all look anomalous."
          ],
          "why": [
            "Failures are rare, but normal running is plentiful, so a model can learn what normal looks like. Anything far from that pattern is flagged, but “far from normal” covers harmless changes as well as faults."
          ],
          "simpler": [
            "A night watchman who knows how the building sounds every night notices a strange noise without ever having heard a burglar. What it is, a burglar or a cat, the watchman cannot tell. The noise is only different, so someone must go and look."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "rul",
          "title": "Remaining useful life",
          "teach": [
            "Predicting remaining useful life, the time until failure, is supervised and needs many examples of failures with the data leading up to them. Few plants have that for one asset type, because they repair before failure.\n\nSo most predictive maintenance starts as condition monitoring with smart limits or anomaly detection, and grows into prediction where fleets of similar assets give enough failure data."
          ],
          "why": [
            "To forecast a failure date, a model must have seen many failures and the data that came before them. Most plants repair early, so they hold few such examples for any one type of asset."
          ],
          "simpler": [
            "A doctor can estimate how long a patient has left only if she has seen many similar patients through to the end. A machine nobody lets fail gives too few cases. So most plants start with simpler limits and grow towards prediction as examples gather."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "judge",
          "title": "Detection rate and precision",
          "teach": [
            "Judge a model on two numbers. The detection rate: of the real developing faults, how many did it flag in time? Precision: of its alerts, how many were real? A model that flags everything has a perfect detection rate and terrible precision.\n\nThe warning must also come early enough: if spare parts take two weeks, a warning three days ahead saves little."
          ],
          "why": [
            "A model can win on one number by cheating on the other: flagging everything finds every fault but buries the technicians. So both numbers are needed, plus enough time to get parts before the failure."
          ],
          "simpler": [
            "A smoke detector that rings all the time never misses a fire, but nobody believes it. One that rarely rings may miss a fire. You need to know both how many fires it catches and how many of its alarms were real. A warning helps only if there is time to act."
          ],
          "example": {
            "kind": "worked",
            "text": "A food plant fits vibration sensors on 20 compressors and runs anomaly detection for a year. Results: 40 alerts, of which 10 were real developing faults. There were 12 real faults in total, so 2 were missed.\n\nStep 1, precision: 10 of 40 alerts were real, so 25%. Step 2, detection rate: 10 of 12 faults were flagged, so 83%. Step 3, value: each caught fault avoided an unplanned stop of about 6 hours; each false alert cost a technician one hour to check. Step 4: 25% precision is acceptable here, because a check is cheap and a stop is not. Step 5: tune to cut false alerts only if technicians start ignoring them."
          },
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "start",
          "title": "Start simple, plan the action",
          "teach": [
            "What experts argue about: buy a vendor’s ready-made model, or build on your own data. Vendor models know the asset type; your data know your conditions. Many sites start with simple vibration and temperature limits on the bottleneck before any AI.\n\nTypical failure: sensors installed, alerts flowing, nobody planned to act. The sharp question: “When it flags, who checks, how fast, and how many weeks of warning do we need?”"
          ],
          "why": [
            "A warning has value only if a person acts on it in time. Simple limits on the machine that matters most show quickly whether alerts lead to action, before an expensive model is bought."
          ],
          "simpler": [
            "A fire alarm in a building with no fire plan just makes noise. Before fitting a clever system, decide who goes to look, how fast, and how much warning you need. Start simple on the most important machine and learn what works."
          ],
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "What the maintenance engineer says: “An anomaly tells me it’s different. It doesn’t tell me it’s broken. Someone still has to go and look.”",
      "recall": [
        {
          "q": "A model warns when a fan is about to fail. This quarter each warning was right, but several fans failed without the model saying anything. How do you judge the model?",
          "options": [
            "Good: if the warnings are right, it also finds most of the failures",
            "Half good: you can believe a warning, but it misses failures",
            "Half good: it finds the failures, but gives false alarms too often",
            "Poor: the warnings are not right and it misses failures too"
          ],
          "answer": "Half good: you can believe a warning, but it misses failures",
          "hint": "Look separately at what the model reported and at what broke down.",
          "why": "You look at two things. Is a warning right? That is called precision, and it is good. And what share of the real failures does it find? That is the detection rate, and it is too low. A model that hardly ever says anything is easily right. So ask a supplier for both."
        },
        {
          hint: 'Think of a night guard who has never seen a burglary. How can he still notice that something is off?',
          "q": "A model can learn when a machine behaves differently from usual. That is called anomaly detection. Why does it suit a plant where hardly anything ever breaks down?",
          "options": [
            "It learns from a large collection of old failures",
            "It learns from the many hours when all went well",
            "It gives the cause of the failure as well",
            "It works once there is a digital copy of the machine"
          ],
          "answer": "It learns from the many hours when all went well",
          "why": "A model that must recognise failures needs many failures to learn from. There are none here. Ordinary running hours there are plenty of. The model learns from those and warns when something differs. The drawback: it does not say what is failing, so a technician still has to go and look."
        },
        {
          "q": "A model sees bearing damage coming: in three days the bearing will fail. A new bearing takes two weeks to arrive. What is the problem here?",
          "options": [
            "The model is perfect and needs no change",
            "The bearing fault must be repaired right now",
            "The model must be retrained more often on new bearing data",
            "It warns too late to plan the repair"
          ],
          "answer": "It warns too late to plan the repair",
          "why": "The model may well be right, but it is of little use to you: in three days the new bearing will be nowhere near. The warning has to come earlier than the delivery time plus the time to plan the job. If that cannot be done, keep a spare bearing in stock. Then three days is enough."
        },
        {
          "q": "A sensor measures the vibration of a bearing. If it goes over a set limit, the technician schedules a new bearing. What kind of maintenance is this?",
          "options": [
            "Condition-based maintenance",
            "Maintenance at fixed times",
            "Maintenance after a failure",
            "Running the bearing until it breaks"
          ],
          "answer": "Condition-based maintenance",
          "why": "Nothing has broken yet, so it is not maintenance after a failure. The calendar plays no part either: the reading says it is time. That way you do not replace a bearing too early, and usually not too late, as long as the limit is well chosen."
        },
        {
          "q": "A supplier wants to use a model to predict how long your two compressors will last. They are always repaired in time and have never broken down. What do you say to him? Select all that apply.",
          "kind": "all",
          "options": [
            "“Such a model must often have seen how things go wrong”",
            "“We have years of data of normal running, so that is enough”",
            "“One plant usually has too few failures for that”",
            "“Because we repair in time, the model learns faster”",
            "“With data from many of the same compressors it can work”"
          ],
          "answers": [
            "“Such a model must often have seen how things go wrong”",
            "“One plant usually has too few failures for that”",
            "“With data from many of the same compressors it can work”"
          ],
          "why": "To learn how long something will last, the model needs examples of machines that broke down. You do not have those, precisely because you repair in time. With normal data alone a model can see that a compressor behaves differently. That is called anomaly detection and it is a better start."
        },
        {
          "q": "A plant fits vibration sensors to twelve gearboxes. If one vibrates differently from usual, a message goes out. Nobody has agreed who looks at that message. What is most likely to happen?",
          "options": [
            "The gearboxes last longer, because they are measured",
            "The messages come in, but something is done too late",
            "The system learns by itself who should get the message",
            "The sensors take over the rounds of the technicians"
          ],
          "answer": "The messages come in, but something is done too late",
          "why": "Everyone thinks someone else is looking. The gearbox then fails after all, with the message unread in a mailbox. A sensor repairs nothing: someone has to go and look, order a part and plan the repair. Agree that before you fit the sensors."
        }
      ],
      "practice": [
        {
          "q": "You can maintain a machine in four ways. The difference is the moment at which you step in. When is that for each?",
          "kind": "match",
          "pairs": [
            [
              "Reactive",
              "When the machine breaks"
            ],
            [
              "Preventive",
              "At fixed intervals"
            ],
            [
              "Condition-based",
              "When a measured condition crosses a limit"
            ],
            [
              "Predictive",
              "When data and models forecast a failure"
            ]
          ],
          "why": "The further down the list, the earlier you know something, but also the more you have to measure. For a lamp, waiting until it breaks is fine. For an expensive machine you want a limit on vibration, for example. Predicting needs many earlier failures to learn from."
        }
      ],
      "situation": {
        "scene": "A supplier pitches “AI-based predictive maintenance” for all 60 motors in a plant, with a dashboard of remaining life per motor. The plant has failure records for only a handful of motors.",
        "ask": "What do you ask?",
        "model": "How does the model estimate remaining life without our failure history: is it trained on similar motors elsewhere, and how was it tested? What are its detection rate and precision at comparable sites? Could we start with the critical motors on the bottleneck, with condition limits or anomaly detection, and agree who checks an alert and how fast? Then we judge after six months on stops avoided.",
        "rubric": [
          "Questions where the failure data come from",
          "Asks for detection rate and precision",
          "Proposes a focused start with a clear response process"
        ]
      },
      "sayIt": "Explain to a maintenance manager in 60 seconds the difference between anomaly detection and predicting remaining useful life.",
      "terms": [
        {
          "term": "Condition-based maintenance",
          "def": "Servicing when a measured condition, such as vibration or temperature, crosses a limit."
        },
        {
          "term": "Predictive maintenance",
          "def": "Using data and models to forecast when a failure will develop, so the repair can be planned."
        },
        {
          "term": "Anomaly detection",
          "def": "An unsupervised method that learns normal behaviour and flags data that deviate from it."
        },
        {
          "term": "Remaining useful life",
          "def": "The estimated time until an asset fails; predicting it needs many examples of failures."
        },
        {
          "term": "Detection rate",
          "def": "The share of real faults that a model flagged in time."
        },
        {
          "term": "Precision",
          "def": "The share of a model’s alerts that turned out to be real faults."
        }
      ]
    },
    {
      "id": "eng.industry40.vision",
      "gist": "Use rule-based vision for what you can measure and AI for appearance; judge any system on escapes and false rejects, not accuracy.",
      "figure": "eng.industry40.vision",
      "title": "Machine vision and AI inspection",
      "pre": [
        {
          "q": "A camera system rejects 2% of parts. Re-inspection shows the real defect rate is 0.3%. What are most of the rejected parts?",
          "options": [
            "Real defects the camera found",
            "Defects too small for people to see",
            "Good parts, rejected wrongly",
            "Parts damaged by the reject chute"
          ],
          "answer": "Good parts, rejected wrongly",
          "why": "At most 0.3 of the 2 percentage points can be real defects; the rest are false rejects."
        }
      ],
      "parts": [
        {
          "id": "kinds",
          "title": "Rules or deep learning",
          "teach": [
            "Rule-based vision uses lighting, optics, a camera and fixed algorithms that an engineer sets up: measure a diameter, check that a part is present, read a code. It is precise and explainable, and needs a stable product.\n\nAI vision uses deep learning, a form of supervised learning: a neural network learns from labelled example images and handles variable cosmetic defects, such as scratches on a textured surface, where fixed rules fail. Use rules for anything you can measure, and AI for appearance."
          ],
          "why": [
            "A measurement such as a diameter has a clear right answer, so a fixed rule does it precisely and can explain itself. Cosmetic defects vary without a clean rule, so a model has to learn them from examples."
          ],
          "simpler": [
            "Measuring a hole with a gauge is like using a ruler: the answer is clear and you can explain it. Judging whether a wood surface looks nice is more like a taste: you cannot write down the rule, you learn it by seeing many examples. Rules for measuring, learning for looks."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "limits",
          "title": "What a camera cannot see",
          "teach": [
            "Vision cannot catch what the camera cannot see: hidden faces, inner defects, or flaws smaller than the resolution. A common rule of thumb is that a defect must span at least about three pixels to be found reliably.\n\nLighting decides more than software; practitioners say most vision projects fail on lighting, not on the algorithm."
          ],
          "why": [
            "A camera only records the light that reaches it. If the face is hidden, the flaw is smaller than a pixel, or the light hides it, the information never gets into the image, and no software can recover it."
          ],
          "simpler": [
            "Think of taking a photo of a coin in a dark room. However clever the photo app, it cannot show what the camera never received. Good light, a clear view and a flaw large enough come first; the software comes second."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "errors",
          "title": "Two errors, one threshold",
          "teach": [
            "There are two errors. A false reject throws out a good part and costs money. An escape lets a bad part through and costs the customer. Moving the threshold, the score above which a part is rejected, trades one against the other.\n\nWhen defects are rare, even a good system’s rejects are mostly good parts: at 0.5% defects, 99% detection and 1% false rejects, about two-thirds of the rejected parts are good."
          ],
          "why": [
            "Good parts vastly outnumber bad ones, so even a small share of false rejects among them is a big number next to the few real defects caught. The threshold slides between wrongly rejecting and wrongly passing."
          ],
          "simpler": [
            "A metal detector at an airport rings for many harmless things, because nearly every traveller carries no weapon. So most alarms are false alarms, even though the machine is good. Make it less sensitive and there are fewer false alarms, but a real weapon may slip through."
          ],
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "training",
          "title": "Training data and labels",
          "teach": [
            "AI needs training data: images of every defect type, covering normal variation in material and lighting. Labelling, marking each image as good or as a specific defect, is slow work. Inspectors often disagree on borderline parts, and the model learns their disagreement.\n\nRare defects give few images, and after a new material or supplier, performance can drift: the model meets images unlike its training set."
          ],
          "why": [
            "The model copies the labels it is shown, including the inspectors’ disagreements. It can only recognise what the training images contained, so rare defects and new materials fall outside what it learned."
          ],
          "simpler": [
            "A new trainee learns from the examples you show. If two experienced colleagues point at the same part and say different things, the trainee learns the confusion. If a certain defect is never shown, the trainee will not know it when it appears."
          ],
          "ask": [
            "r5"
          ]
        },
        {
          "id": "shadow",
          "title": "Shadow mode",
          "teach": [
            "Before you trust a system, run it in shadow mode: it judges real production next to the current inspection, but nobody acts on its decisions. Compare the two for weeks, across batches and shifts.\n\nThe question that exposes a weak claim: “What are the escape rate and the false-reject rate, measured on a blind set of our own known good and bad parts?”"
          ],
          "why": [
            "The system is compared with the current inspection on real production before anyone depends on it. Mistakes then cost nothing, and weeks of data across batches show the real escape and false-reject rates."
          ],
          "simpler": [
            "A new pilot flies with an instructor beside him before flying alone. The trainee makes his own decisions, but the instructor still holds the controls. Shadow mode lets the camera judge real parts while the inspectors stay in charge, until you trust its record."
          ],
          "example": {
            "kind": "faded",
            "text": "A supplier demonstrates an AI inspection system for painted panels at your client. The slide says “99.5% accuracy”. The client’s defect rate is about 1%. The demo used 400 images the supplier selected from a visit last month.\n\nThe plant manager wants to sign the order and remove two of the three inspectors on the paint line.",
            "ask": "What would you do next?",
            "reveal": "Point out that accuracy means little at a 1% defect rate: a system that passes every panel is already 99% accurate. Ask for two separate numbers: the share of real defects it catches, and the share of good panels it rejects.\n\nHave them measured on a blind set of your own panels, with every defect type in your defect catalogue, labelled by inspectors who first agreed on the borderline cases. Then run the system in shadow mode next to the inspectors for several weeks, covering material batches and shifts. Decide on staffing only after that, with the escape rate in hand."
          },
          "ask": [
            "r3",
            "c0"
          ]
        }
      ],
      "said": "What engineers say: “Ninety-nine percent accuracy means nothing if one percent of the parts are bad. Give me the escape rate.”",
      "recall": [
        {
          "q": "A line has 0.5% defects. The camera catches nearly every defect and falsely rejects 1% of the good parts. What is true of the parts it rejects?",
          "why": "At 0.5% defects, 1% of the many good parts is more than the few defects caught: about two-thirds of the rejects are good parts. That is why you ask for both error rates.",
          "options": [
            "Most are real defects, because the camera is good at finding defects",
            "Most are good parts, because good parts far outnumber bad ones",
            "About half are good parts and half are real defects",
            "They are real defects once the threshold is set correctly"
          ],
          "answer": "Most are good parts, because good parts far outnumber bad ones"
        },
        {
          hint: 'Fixed rules work when you can write down exactly what is good and bad. For which task can you?',
          "q": "A camera can inspect products with fixed rules, or with AI that learns from example images. Which task suits fixed rules better?",
          "options": [
            "Checking that a bore diameter is within tolerance",
            "Spotting irregular scratches on brushed steel",
            "Inspection of whether the look of a wood grain is right",
            "Finding stains and other unusual defects on woven textile rolls"
          ],
          "answer": "Checking that a bore diameter is within tolerance",
          "why": "Measurable features with clear limits are what fixed rules do precisely and explainably."
        },
        {
          "q": "About one in every 100 of your products is faulty. A supplier says proudly that his inspection camera “judges 99% of the products correctly”. Why does that number say little?",
          "options": [
            "It cannot be checked without special software",
            "It does not count wrongly rejected products as errors",
            "It is about the rejected products, not the good ones",
            "A camera that passes every product also scores 99%"
          ],
          "answer": "A camera that passes every product also scores 99%",
          "why": "If the camera passes everything, it is right about 99 out of 100 and still misses the only fault. So ask for two numbers: how many faulty products slip through, and how many good products does it throw away? A rubber stamp saying “passed” scores just as high, and costs a lot less."
        },
        {
          hint: 'You want it on the real line but do not trust it yet. What do those two wishes ask of the setup?',
          "q": "A supplier wants to run its camera inspection in “shadow mode” on the line first. What does the system do in that period?",
          "options": [
            "It runs as a test at night, when the line runs slowly",
            "It judges real parts, but nobody acts on the result",
            "It judges photos of old parts on a separate test computer",
            "It judges the parts that inspectors have already rejected"
          ],
          "answer": "It judges real parts, but nobody acts on the result",
          "why": "The inspectors still decide as always, and the system only writes down what it would do. That way you see on real products where it differs, without a fault going to the customer. Old photos are easier, but lack the light, the dust and the speed of the line."
        },
        {
          "q": "A vision system inspects products with a camera. Which of these are limits of it? Select all that apply.",
          "kind": "all",
          "options": [
            "It cannot see the hidden face of a part",
            "A better algorithm makes up for unstable lighting",
            "A flaw smaller than the resolution may be missed",
            "Inner defects become visible if the algorithm is good enough",
            "Poor lighting can ruin a project more than the software"
          ],
          "answers": [
            "It cannot see the hidden face of a part",
            "A flaw smaller than the resolution may be missed",
            "Poor lighting can ruin a project more than the software"
          ],
          "why": "The camera only records what reaches it: hidden faces, flaws under about three pixels and bad lighting all lose information before any software starts."
        },
        {
          "q": "An AI camera learned from photos that inspectors had marked as good or bad. On the line it now misses defects. What can be the cause? Select all that apply.",
          "kind": "all",
          "options": [
            "There were just a few photos of a rare defect",
            "The photos showed a lot of variation in light and material",
            "The inspectors often disagreed about borderline cases",
            "The inspectors agreed beforehand what they call bad",
            "Material from a new supplier is coming in now"
          ],
          "answers": [
            "There were just a few photos of a rare defect",
            "The inspectors often disagreed about borderline cases",
            "Material from a new supplier is coming in now"
          ],
          "why": "The model copies what it has seen. A defect it hardly ever saw, it recognises badly. If one inspector calls a scratch good and another calls it bad, it learns both. It does not know new material. Variation in light on the photos and good agreements make it stronger."
        }
      ],
      "practice": [
        {
          "q": "With camera inspection you hear these terms. What does each mean?",
          "kind": "match",
          "pairs": [
            [
              "False reject",
              "Throwing out a good part"
            ],
            [
              "Escape",
              "Letting a bad part through"
            ],
            [
              "Labelling",
              "Marking each image as good or as a specific defect"
            ],
            [
              "Shadow mode",
              "Judging real production without anyone acting on the result"
            ]
          ],
          "why": "The two errors cost different things: throwing away a good part costs material, letting a bad part through costs a complaint. Set the camera stricter and you get less of one and more of the other. How good it is depends on the labelling; whether you dare trust it, you see in shadow mode."
        }
      ],
      "situation": {
        "scene": "You’re at a client’s quality meeting. The sponsor wants to replace four visual inspectors at final inspection with an AI camera, and asks you to help write the business case.",
        "ask": "What do you ask before writing it?",
        "model": "Which defects do the inspectors catch today, and can the camera see all of them, including those on hidden faces? What escape rate do our customers accept, and what false-reject rate can we afford? Let’s put both in the business case as requirements and test them in shadow mode on our own parts. Then we can talk about how many inspectors we still need, maybe for checking the rejects.",
        "rubric": [
          "Asks which defects exist and whether the camera can see them",
          "Asks for escape and false-reject rates as requirements",
          "Proposes testing on own parts, for example in shadow mode, before cutting staff"
        ]
      },
      "sayIt": "Explain to a plant manager in 60 seconds why a vision system with 99% accuracy can still be useless.",
      "terms": [
        {
          "term": "Rule-based vision",
          "def": "Camera inspection with fixed algorithms set by an engineer, such as measuring a diameter or reading a code."
        },
        {
          "term": "Deep learning",
          "def": "AI in which a neural network learns from many labelled examples; used in vision for variable cosmetic defects."
        },
        {
          "term": "False reject",
          "def": "A good part that the inspection system wrongly rejects."
        },
        {
          "term": "Escape",
          "def": "A bad part that the inspection system wrongly passes; also called a false accept."
        },
        {
          "term": "Labelling",
          "def": "Marking training images as good or as a specific defect, so an AI model can learn."
        },
        {
          "term": "Shadow mode",
          "def": "Running a new system alongside the current process without acting on its decisions, to compare results."
        }
      ]
    },
    {
      "id": "eng.industry40.twin",
      "gist": "A simulation is only useful if a decision depends on it and it is validated against the current line; one run proves nothing.",
      "title": "Digital twins and simulation",
      "pre": [
        {
          "q": "A spreadsheet says a new line of two machines in series, each 90% available, will hit its output target. What does a simulation with real breakdowns usually show?",
          "options": [
            "The same output as the spreadsheet, within a percent",
            "Lower, because one machine’s stops halt the other",
            "Higher output, because breakdowns average out",
            "Nothing useful, because breakdowns are random"
          ],
          "answer": "Lower, because one machine’s stops halt the other",
          "why": "If machine 1 fails, machine 2 gets nothing. If machine 2 fails, machine 1 cannot get rid of its parts. So the line runs only when both work: roughly 0.9 × 0.9, about 81% of the time. Some space between them to store parts absorbs a share of that."
        }
      ],
      "parts": [
        {
          "id": "kinds",
          "title": "Many kinds of digital twin",
          "model": { "id": "eng.industry40.twin.kinds", "after": 0 },
          "teach": [
            "“Digital twin” covers different things: a 3D CAD model, the design on screen; virtual commissioning, testing PLC code on a simulation before the machine is built; discrete-event simulation (DES) of material flow; a physics model; or a live model fed real-time data.\n\nStrictly, a twin stays linked to live data from the real line; without that link, a simulation is a model, often a twin’s start.\n\nAsk which is meant. Most twins are built from physics or flow logic, not learned from data."
          ],
          "why": [
            "The word twin is used for any computer model of a machine or line. Models differ in what they imitate and what question they can answer, so you cannot judge one until you know which kind it is."
          ],
          "simpler": [
            "The word vehicle can mean a bicycle, a car or a plane. You need to know which one before you can say whether it suits your trip. Digital twin is the same kind of word: a drawing, a test of the control software, a flow model or a live model, each good for something else."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "des",
          "title": "When simulation beats a spreadsheet",
          "teach": [
            "DES helps when variability and interaction matter: breakdowns, changeovers, buffers, shared operators or AGVs (automated guided vehicles), product mix. A spreadsheet works with averages and misses blocking (a machine cannot pass its part on) and starving (it waits for parts).\n\nTwo machines in series without a buffer, at 90% and 85% availability, give roughly 0.90 × 0.85 = 76.5% (a common approximation). A buffer wins part of that back; the model tells you how large it must be."
          ],
          "why": [
            "Averages hide how machines interfere with each other. When one machine stops, the next one starves or the one before it is blocked, and these knock-on effects cannot be seen in a spreadsheet of averages."
          ],
          "simpler": [
            "Think of two cashiers in a row at a supermarket. If the first one is slow, the second waits with nothing to scan; if the second one stops, the queue backs up to the first. The average speed of each cashier hides that. A simulation plays the queue out, with breaks and rushes."
          ],
          "ask": [
            "r0",
            "r1"
          ]
        },
        {
          "id": "valid",
          "title": "Validation",
          "teach": [
            "Validation means checking that the model reproduces today’s reality before you trust its answers about tomorrow.\n\nBuild the current line first and check that it gives today’s output within a few percent. Feed it real distributions of cycle times and breakdowns, not averages: a machine that averages 30 seconds but sometimes takes 90 behaves very differently from one that always takes 30."
          ],
          "why": [
            "A model that cannot reproduce today’s line has no claim to predict tomorrow’s. Real spreads in cycle time matter, because a machine that is sometimes very slow behaves differently from a steady one with the same average."
          ],
          "simpler": [
            "Before trusting a weather model for next week, you check that it would have predicted last week. A model that fails this check cannot be trusted with a what-if. For the line, build today’s situation first and see whether it makes today’s output."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "reps",
          "title": "Replications and ranges",
          "teach": [
            "A simulation with random breakdowns gives a different answer every run. One replication is one such run; run many, often 10 to 30 or more, because one run proves nothing, and report the spread.\n\n“Between 940 and 1,080 parts per shift” is more honest than “1,010”. A management team that hears one number will treat it as a promise."
          ],
          "why": [
            "Random breakdowns make each run different, as with throwing dice. One throw says little about the odds; many throws show the range. A single number from one run hides that spread."
          ],
          "simpler": [
            "If you throw a die once and get a six, you cannot say what the average throw is. You throw it many times and look at the range. A simulation run is one throw. Report the range, between a low and a high number, not one lucky value."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "toy",
          "title": "When a model is a toy",
          "teach": [
            "A model is a toy when no decision depends on it, when a spreadsheet already gives the answer, when the data to feed it do not exist, or when it is a fine 3D animation nobody updates. A flow model often takes weeks; a live twin takes months and ongoing upkeep.\n\nThe question that exposes a toy: “What decision will this model change, and how did you validate it against the current line?”"
          ],
          "why": [
            "A model costs time to build and keep up. It pays back only when its answer changes a decision, when a spreadsheet cannot give that answer, and when the data to feed it exist."
          ],
          "simpler": [
            "A beautiful scale model of a house is nice to look at. It is useful only if it helps you decide something, such as where to put the stairs. A digital model works the same way: ask first which decision it will change."
          ],
          "example": {
            "kind": "faded",
            "text": "A client plans a €2 million robot cell. The integrator shows a simulation with a smooth 3D animation: 1,200 parts per shift, comfortably above the 1,000 needed.\n\nYou ask for the assumptions. The model has no breakdowns, a fixed cycle time, no changeovers, and AGVs that always deliver material on time. The integrator says this is “standard for a concept study”.",
            "ask": "What would you do next?",
            "reveal": "Ask for a second run with reality in it: breakdown data (MTBF and MTTR, mean time between failures and mean time to repair) for robots and fixtures, cycle-time spread, the real product mix and changeovers, and AGV delays. Ask for many replications and an output range, not one number. Where possible, have the modeller validate the approach on an existing cell first.\n\nExpect the output to drop, possibly below 1,000. Then use the model for what it is good at: deciding the buffer size, the number of AGVs or a second gripper, before the money is spent."
          },
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "What engineers say: “Nice animation. Has anyone run it with the real breakdown data?”",
      "recall": [
        {
          "q": "A simulation of a packing hall shows the cartoner standing still again and again, while the belt from it to the case packer is full of cartons. What do you conclude?",
          "options": [
            "The cartoner is starved, so check what holds up the case packer",
            "The cartoner is starved, so check its supply of flat cartons",
            "The cartoner is blocked, so check what goes wrong earlier in the line",
            "The cartoner is blocked, so check what holds up the case packer"
          ],
          "answer": "The cartoner is blocked, so check what holds up the case packer",
          "hint": "Look at what happens before and after the machine.",
          "why": "A full belt after the cartoner means it cannot pass its cartons on: it is blocked, and the cause lies further down, here at the case packer. A starved machine is the opposite case: it waits because nothing arrives."
        },
        {
          hint: 'A spreadsheet works with averages. When does reality behave very differently from the average?',
          "q": "A spreadsheet works with averages. A simulation plays a line piece by piece, with failures and queues. That takes weeks of extra work. These four lines have good data. For which one is the simulation most worth that work?",
          "options": [
            "One machine with a fixed speed that often stops",
            "Four machines with so much stock between them that they rarely wait",
            "Four machines with little space between them that often stop",
            "Four machines with little space between them that rarely stop"
          ],
          "answer": "Four machines with little space between them that often stop",
          "why": "If one machine stops here, the space before it fills up and the previous one stops too. Such a chain reaction disappears in an average. With one machine, large stocks or rare failures the spreadsheet comes close enough. So failures alone are not enough: they have to affect each other."
        },
        {
          "q": "A team rebuilt your line in a simulation, to predict what an extra machine will bring. The assumptions have already been gone through with the operators. What do you do before you believe the prediction?",
          "options": [
            "Have it replay the current line and compare with real production",
            "Have it run the new line thirty times and look at the spread",
            "Have the new line recalculated with averages in a spreadsheet",
            "Ask the makers for which other lines their model predicted well"
          ],
          "answer": "Have it replay the current line and compare with real production",
          "why": "For the current line you already know the outcome. If the model gets within a few percent of it, you may ask it something new. Many runs are needed too, but they show the spread of the model, not whether it resembles your line. Another model says nothing about this one either."
        },
        {
          hint: 'What is already finished, and what is the customer afraid of?',
          "q": "A new line will be in the hall in two months. The control program is already finished. The customer fears that the machines will move in the wrong order at start-up. Which use of a computer model helps most now?",
          "options": [
            "Playing out production with failures and stocks in between",
            "Putting live sensor readings next to the model",
            "Placing the machines in the hall in 3D to measure the space",
            "Having the controls operate a simulated line in advance"
          ],
          "answer": "Having the controls operate a simulated line in advance",
          "why": "This is called virtual commissioning: if something moves too early, you see it on the screen and not as a collision in the hall. Testing on the real line is still needed. Playing out production fits the question how much the line will make. Live readings are there once the line runs."
        },
        {
          "q": "You let the computer imitate a new line, with breakdowns at random moments. Management wants to know how many pieces the line will make per day. What is right? Select all that apply.",
          "kind": "all",
          "options": [
            "If you run the simulation once, you see one possible outcome",
            "Running it once is enough when you imitate a whole week",
            "If you run it ten to thirty times, you see the spread",
            "If you give one number, management sees it as a rough estimate",
            "“400 to 460 pieces” is more honest than “430 pieces”"
          ],
          "answers": [
            "If you run the simulation once, you see one possible outcome",
            "If you run it ten to thirty times, you see the spread",
            "“400 to 460 pieces” is more honest than “430 pieces”"
          ],
          "why": "With breakdowns at random moments, every run gives another number, also when you imitate a whole week. After many runs (replications) you see how far they lie apart, and that range is what you report. A management team that hears one number sees it as a promise."
        },
        {
          "q": "A client wants a 3D model of his plant that moves along live. The money is there and the sensors are already in place. What do you ask him first?",
          "options": [
            "Which part of the plant he wants to see first",
            "Which choice it will help him make better",
            "Whether the sensors send a reading often enough",
            "Who will keep the model up to date after the build"
          ],
          "answer": "Which choice it will help him make better",
          "why": "Such a model takes months of work and then upkeep. If you know it must help choose where an extra machine goes, for example, you build just that part, and often something simpler is enough. Without a decision everyone looks at it once and then no more."
        }
      ],
      "practice": [
        {
          "q": "A digital twin is a copy of a machine or plant in the computer. Suppliers use that name for four very different things. What do you get with each?",
          "kind": "match",
          "pairs": [
            [
              "3D CAD model",
              "A drawing that shows what something looks like"
            ],
            [
              "Virtual commissioning",
              "An imitated machine to test the controls on beforehand"
            ],
            [
              "Discrete-event simulation",
              "Production acted out, with breakdowns and stocks"
            ],
            [
              "Live twin",
              "A model that keeps getting new readings from the plant"
            ]
          ],
          "why": "Suppliers call all of these a “digital twin”. So ask what it does. A CAD model only shows what something looks like. With a simulated machine you find errors in the control code. A simulation of the flow predicts the output. Only a live twin knows how things stand at this moment."
        }
      ],
      "situation": {
        "scene": "You’re at a grid operator. A software vendor pitches a “digital twin of the low-voltage grid” to the asset management team. The demo shows a colourful map with live loads per street.",
        "ask": "What do you ask?",
        "model": "Which decision should this twin support: where to reinforce first, or how to handle congestion? What data feeds it: how complete is our LV network data, and do we know which phase each customer is on? How has the vendor validated the model against measured loads in an area we know well? Only then can we judge whether the map is a decision tool or a nice picture.",
        "rubric": [
          "Asks which decision the twin should support",
          "Questions the completeness of the input data",
          "Asks how the model is validated against measurements"
        ]
      },
      "sayIt": "Explain to a sponsor in 60 seconds when a simulation model is worth the money and when it is a toy.",
      "terms": [
        {
          "term": "Digital twin",
          "def": "A digital model of a physical asset or process; the term covers anything from CAD to a live data-fed model."
        },
        {
          "term": "Virtual commissioning",
          "def": "Testing control software against a simulated machine before the real one is installed."
        },
        {
          "term": "Discrete-event simulation",
          "def": "DES: a model that steps from event to event, such as arrivals and breakdowns, to show flow, queues and output."
        },
        {
          "term": "Validation",
          "def": "Checking that a model reproduces today’s measured reality before trusting its what-if answers."
        },
        {
          "term": "Replication",
          "def": "One run of a random simulation; you need many to see the spread of results."
        }
      ]
    }
  ]
};
