// Test bank eng.industry40 (English): fixed questions for the topic and level tests. Ids b1, b2, ... are never reused; a retired item goes in retired.
// Merijn, 6 Dec: no question of the lessons comes back; a variant (same question, every number changed) is at most a fifth of the bank. This bank has none.
// Merijn, 7 Dec: Engineering teaches how things work and how to spar, not how to calculate; this bank has no calculation items.
export default {
  items: [
    // ---- quality: data quality ----
    {
      id: "b1",
      topic: "quality",
      level: 1,
      source: {
        lesson: "eng.industry40.dimensions",
        quote: "Validity: does each value fit the agreed format and range?"
      },
      kind: "match",
      q: "Data can be bad in different ways. What is wrong in each situation?",
      pairs: [
        ["The field for the weight says “n/a” instead of a number", "The value has the wrong form (validity)"],
        ["Sales and service have both entered the same complaint", "The same thing is in it twice (uniqueness)"],
        ["The lab result arrives when the batch is already at the customer", "The data is too late (timeliness)"],
        ["A tank is 40% full in one system and 55% in the other", "Two sources contradict each other (consistency)"],
      ],
      why: "Each problem needs a different solution. The system can refuse text in a number field. You prevent double complaints with one place to enter them. A late result needs a faster lab or later shipping. And with two tank levels you have to find out which source is right, because the data themselves do not tell you.",
    },
    {
      id: "b2",
      topic: "quality",
      level: 1,
      source: {
        lesson: "eng.industry40.dimensions",
        quote: "The same stop log can be good enough for a monthly Pareto chart and too poor for a live screen."
      },
      kind: "mc",
      q: "In a paint plant the mixing figures of a batch reach the database four hours after mixing. That is why a colleague calls the data “useless”. For which use is he right?",
      options: [
        "Comparing how long cleaning took after mixing, per quarter",
        "Finding out which raw material caused problems last year",
        "Deciding right after mixing whether the paint may go to filling",
        "Working out how much energy a batch has used on average",
      ],
      answer: "Deciding right after mixing whether the paint may go to filling",
      why: "Whether data are good enough depends on what you do with them. The paint has to move on now, and the figures come only in four hours. If you look back on a quarter or a year, four hours make no difference.",
    },
    {
      id: "b3",
      topic: "quality",
      level: 2,
      source: {
        lesson: "eng.industry40.machinedata",
        quote: "Older machines often speak only Modbus, a simple protocol from the 1970s, or a proprietary one."
      },
      kind: "mc",
      q: "A new and an old machine send data to the same system. The new one sends “temperature: 145.0 °C”. For the same temperature the old one just sends “box 12: 1450”. Which extra work does the old machine need?",
      options: [
        "Fetch the values more often, because an old machine is less precise",
        "Record what each box means and how to convert it",
        "Install a second computer that only reads old machines",
        "Have the values typed in, because reading them is not reliable",
      ],
      answer: "Record what each box means and how to convert it",
      why: "Without an explanation nobody knows that 1450 means 145.0 degrees here. Old machines often use Modbus, which sends only numbered boxes (registers) with bare numbers. Newer ones often use OPC UA, which sends name and unit along. One computer can read both languages. How often you measure depends on how fast the temperature changes.",
    },
    {
      id: "b4",
      topic: "quality",
      level: 2,
      source: {
        lesson: "eng.industry40.machinedata",
        quote: "Then comes contextualisation: adding which order, product and shift was running, because a stream of tag values, the named data points in a PLC, means nothing without it."
      },
      q: "A packaging line had a lot of rejects on Tuesday, perhaps because of the film from a new supplier. The line keeps 40 measured values, such as speed and temperature, but not which film was on it. What is the best next step?",
      options: [
        "Clean up the 40 values, so that times and units are right",
        "Find out when which film ran, and compare the rejects",
        "Have a model look for the value that predicts rejects",
        "Ask the supplier whether its own tests were good",
      ],
      answer: "Find out when which film ran, and compare the rejects",
      why: "The question is about the film, and that is exactly what the data do not show. If you know which film was on when, you see whether the new one gives more scrap than the old one. A model or cleaner values do not help while the film is missing. From now on, record it at each roll change.",
    },
    {
      id: "b5",
      topic: "quality",
      level: 2,
      source: {
        lesson: "eng.industry40.machinedata",
        quote: "Sample too slowly and short stops disappear; sample everything too fast and storage fills with noise."
      },
      kind: "mc",
      q: "A computer asks a machine every minute whether it is running. That turns out to be so 98% of the time. Operators see it stand still for 20 to 40 seconds several times an hour. What probably causes the difference?",
      options: [
        "The connection drops now and then",
        "The clock of the machine is ahead",
        "The operators do not fill in a reason for a short stop",
        "Most stops fall between two questions",
      ],
      answer: "Most stops fall between two questions",
      why: "A stop of 30 seconds easily fits between two readings that are a minute apart. It is better to let the machine send a message itself as soon as it stops or starts: then every stop is in the data. A clock that is ahead shifts times but removes no stops. Nobody mentions a network that drops.",
    },
    {
      id: "b6",
      topic: "quality",
      level: 3,
      source: {
        lesson: "eng.industry40.mes",
        quote: "That makes master data the first place to look when a KPI seems too good or too bad."
      },
      kind: "all",
      q: "A bottling line starts on a new product. According to the system it now makes 30% more, but just as many pallets come off. What do you check to find the mistake? Select all that apply.",
      options: [
        "Whether the system now counts bottles instead of cases",
        "Whether the line has enough reasons for downtime",
        "Whether the bottles per machine stroke are right",
        "Whether operators can count by hand from now on",
        "Whether the system counts as many in one hour as you",
        "Whether this can be the new target for the line",
      ],
      answers: [
        "Whether the system now counts bottles instead of cases",
        "Whether the bottles per machine stroke are right",
        "Whether the system counts as many in one hour as you",
      ],
      why: "The pallets say that nothing extra was made, so the error is in the counting. The system converts machine strokes into products with data that someone filled in for the new product. Reasons for stops do not change that number. Counting by hand costs work each day and leaves the wrong setting in place.",
    },
    {
      id: "b7",
      topic: "quality",
      level: 3,
      source: {
        lesson: "eng.industry40.mes",
        quote: "Many MES projects stall because it is cleaned up too late, or because operators get extra typing and nothing back."
      },
      kind: "best",
      q: "Every month a plant makes a few variants of existing products. The planner does not fill in the cycle time until the reports show strange figures after the first order. What is the best change?",
      options: [
        "Start with an estimated cycle time, and improve it later",
        "Keep new variants out of the reports for the first month",
        "Release an order once the cycle time has been filled in",
        "Have operators fill in the cycle time during the first order",
      ],
      answer: "Release an order once the cycle time has been filled in",
      close: "Start with an estimated cycle time, and improve it later",
      why: "A variant resembles what you already make, so you can set the cycle time beforehand. Then the reports are right from the first order. Improving it afterwards is the better choice for a really new process, whose speed nobody knows. But then someone has to do it, and that is just what gets left undone here.",
    },
    {
      id: "b8",
      topic: "quality",
      level: 3,
      source: {
        lesson: "eng.industry40.mes",
        quote: "Traceability, or genealogy, links which raw-material lots (batches) went into which finished lots or serial numbers, backwards and forwards."
      },
      kind: "order",
      q: "A customer returns a gearbox with a cracked plastic housing. Perhaps one lot of plastic was bad. You want to warn the other customers with that same plastic. Put the steps in the right order.",
      items: [
        "Look up which lot of plastic this housing came from",
        "Look up which other gearboxes were made from that lot",
        "Check to which customers those gearboxes were shipped",
        "Call those customers and agree what will happen",
      ],
      why: "First you go back, from the product to the material. Without that lot you do not know what you are looking for. Then you go forward, to everything made from it. Only then do you see which customers have it. If you call sooner, you worry customers whose gearboxes are fine.",
    },
    {
      id: "b9",
      topic: "quality",
      level: 4,
      source: {
        lesson: "eng.industry40.dqrules",
        quote: "A freshness check (has this tag changed in the last hour?) and a volume check (did tonight’s load bring the usual number of rows?) catch what range rules miss."
      },
      kind: "gap",
      q: "Every night a program puts measurements in a database. Last night it stopped halfway. The measurements that are there are from last night, filled in correctly and not double. So no alarm went off. Which check would have found this?",
      text: "A check on the ___ of measurements.",
      accept: ["number"],
      choices: ["number","time","format","range"],
      why: "Each measurement in itself is fine; there are just too few of them, say 21,000 instead of 48,000. You see that only when you count and compare with a normal night. That is called a volume check. A check on time finds nothing, because the measurements are from last night. The format and range of the values are fine too.",
    },
    {
      id: "b10",
      topic: "quality",
      level: 4,
      source: {
        lesson: "eng.industry40.dqrules",
        quote: "Fix at the source, not in the report."
      },
      kind: "all",
      q: "Every pallet should have a lot number. On line 2 the share with a number fell from 99% to 91% in three weeks. You want to find the cause, and prevent accidents until then. What do you do? Select all that apply.",
      options: [
        "Take the pallets without a number off the report",
        "See whether one shift misses most numbers",
        "Have the missing numbers estimated",
        "Find out what changed three weeks ago",
        "Lower the requirement for line 2 to 90%",
        "Warn the people who use the numbers",
      ],
      answers: [
        "See whether one shift misses most numbers",
        "Find out what changed three weeks ago",
        "Warn the people who use the numbers",
      ],
      why: "Look at when and where it goes wrong, and you find the cause. Until that is gone, others must know that numbers are missing. Otherwise they miss pallets when a lot has to come back. Leaving out and lowering the requirement only make the figure look better. An estimated number is worse: it can point to the wrong pallet.",
    },
    // ---- dashboards: dashboards and visual management ----
    {
      id: "b11",
      topic: "dashboards",
      level: 1,
      source: {
        lesson: "eng.industry40.kpi",
        quote: "In practice: a simple bar or line with the target as a thin line beats a gauge, which uses a lot of space for one number."
      },
      q: "For eight weeks a team has recorded which share of the products was right first time. At a glance it wants to see whether that is getting better or worse. Which display fits?",
      options: [
        "A gauge with today’s value in green, yellow or red",
        "A table with 56 days, the worse ones in red",
        "A circle with the total over eight weeks",
        "A graph with a line for the days and one for the target",
      ],
      answer: "A graph with a line for the days and one for the target",
      why: "With a line you see at a glance whether it rises or falls, and how far you are from the target. A gauge shows just today. In a table you have to read 56 numbers to find the trend. A circle gives one total, so without a trend.",
    },
    {
      id: "b12",
      topic: "dashboards",
      level: 1,
      source: {
        lesson: "eng.industry40.kpi",
        quote: "A leading indicator moves before the result does, such as the share of changeovers done to the standard, or the number of open maintenance actions."
      },
      kind: "all",
      q: "A plant wants numbers on the board that warn before an order is late, so that it can still step in. Which numbers do that? Select all that apply.",
      options: [
        "How many orders were delivered on time last month",
        "For how many running orders the material is complete",
        "How many customers complained about late orders this quarter",
        "How many deliveries for next week are already delayed",
        "How long last week’s orders took on average",
      ],
      answers: [
        "For how many running orders the material is complete",
        "How many deliveries for next week are already delayed",
      ],
      why: "If material is missing or a supplier is late, the order is not late yet and you can act. Such a figure is called a leading indicator. The other three count orders that have already been delivered. You learn from them, but for those customers it is too late.",
    },
    {
      id: "b13",
      topic: "dashboards",
      level: 1,
      source: {
        lesson: "eng.industry40.kpi",
        quote: "And it is for monitoring, not for digging; digging belongs in a separate report."
      },
      kind: "all",
      q: "A team meets for fifteen minutes every morning. It then decides which orders go first and where people are needed. The screen has little room. What belongs on it? Select all that apply.",
      options: [
        "Which orders will probably be shipped late",
        "The downtime per line over the last twelve months",
        "A menu to choose a line and a period yourself",
        "Which deliveries still have to arrive today and tomorrow",
        "The list of parts that maintenance wants to order",
        "How much was right first time per line yesterday",
      ],
      answers: [
        "Which orders will probably be shipped late",
        "Which deliveries still have to arrive today and tomorrow",
        "How much was right first time per line yesterday",
      ],
      why: "Ask of each figure whether the team can decide something with it this morning. An order in danger gets priority, a late delivery shifts the plan, and a line with many errors needs people. Digging through a year of stops or searching yourself takes time that 15 minutes do not have. That belongs in a separate report.",
    },
    {
      id: "b14",
      topic: "dashboards",
      level: 2,
      source: {
        lesson: "eng.industry40.powerbi",
        quote: "Data from servers inside the plant pass through an on-premises data gateway."
      },
      kind: "mc",
      q: "On his laptop in the plant an analyst makes a report in Power BI. The data comes from a server in the plant. On the laptop it works, but in the cloud the refresh fails. What is missing?",
      options: [
        "A program that connects cloud and server",
        "A dearer licence, which may refresh more often",
        "A column that works out the figures in the cloud",
        "A copy of the report on a second laptop",
      ],
      answer: "A program that connects cloud and server",
      why: "The laptop is in the plant network, the cloud is not. A gateway runs in the plant and passes the data on safely. A dearer licence lets you refresh more often a day, but does not make a connection. A column calculates with data that is already in, and a second laptop changes nothing about the cloud.",
    },
    {
      id: "b15",
      topic: "dashboards",
      level: 2,
      source: {
        lesson: "eng.industry40.powerbi",
        quote: "IT fundamentals (eng.itbasics) explains the star schema and why careless joins double-count."
      },
      kind: "mc",
      q: "In a report an analyst links every stop to the orders that were running then. Sometimes there were three. Since then the report shows almost twice as much downtime as the production system itself. What is probably going on?",
      options: [
        "The production system misses short stops, the report does not",
        "Old and new data are mixed up in the report",
        "A stop counts for every order that was running then",
        "The report counts the planned breaks as downtime",
      ],
      answer: "A stop counts for every order that was running then",
      why: "Through the link a stop of one hour with three orders becomes three rows of one hour. If you add those up, you get three hours of downtime. That it goes wrong since the link was made points to this too. So keep every stop once, in a table of its own.",
    },
    {
      id: "b16",
      topic: "dashboards",
      level: 3,
      source: {
        lesson: "eng.industry40.floor",
        quote: "Many Lean plants run tiered meetings: tier 1 at the line at the start of each shift, tier 2 for the department, tier 3 for the plant, each passing up the problems it cannot solve."
      },
      q: "Line 5 has been behind for three days, because a supplier is late. Every morning there is a meeting per line, then per department and then for the plant, which purchasing attends. What is the best step for the team now?",
      options: [
        "Pass the problem on to the department meeting",
        "Take the problem straight to the plant meeting",
        "Leave it on the line’s board until the delivery is there",
        "Call the supplier yourself on behalf of line 5",
      ],
      answer: "Pass the problem on to the department meeting",
      why: "A team solves what it can and passes the rest one layer up. Perhaps the department can already shift orders around. If not, the problem goes on to the plant meeting the same morning, where purchasing is. So skipping a layer saves no time, and plant management would get every small problem on its table.",
    },
    {
      id: "b17",
      topic: "dashboards",
      level: 3,
      source: {
        lesson: "eng.industry40.floor",
        quote: "A screen can show andon calls, but should not replace the call itself."
      },
      kind: "best",
      q: "Operators can ask for help with a button. Since recently that call appears just on a screen on the wall, and the team leader is usually somewhere else. Help now takes twice as long. What is the best solution?",
      options: [
        "Message the department head after five minutes without response",
        "Make the screen bigger and hang it in a busier place",
        "Ask the team leader to look at the screen more often",
        "Put a light and a sound at the line, next to the screen",
      ],
      answer: "Put a light and a sound at the line, next to the screen",
      close: "Message the department head after five minutes without response",
      why: "The team leader notices a sound even without looking at a screen. The screen is still handy to see how often help is needed. A message after five minutes is the best step if the call does arrive, but sometimes nobody responds. Here the call does not even arrive.",
    },
    {
      id: "b18",
      topic: "dashboards",
      level: 4,
      source: {
        lesson: "eng.industry40.alerts",
        quote: "Many sites review all alerts monthly and remove those nobody acted on."
      },
      kind: "best",
      q: "Engineers may set up automatic alerts themselves. Now there are 400, and nobody responds to most of them. Management wants a central team that approves everything. Engineers fear that useful alerts will then wait too long. What is the best approach?",
      options: [
        "Have the central team decide which ones are useful",
        "Require an owner and action, and delete unused ones",
        "Switch off the alerts that go off most often",
        "Collect the alerts in one mail a day",
      ],
      answer: "Require an owner and action, and delete unused ones",
      close: "Have the central team decide which ones are useful",
      why: "Whoever has to write down who will do what makes fewer pointless alerts by nature. Deleting clears out the old ones. A central team is better for the few alerts about safety, but for all 400 it becomes a queue. An alert that often goes off can report a real problem, and a daily mail comes too late.",
    },
    {
      id: "b19",
      topic: "dashboards",
      level: 4,
      source: {
        lesson: "eng.industry40.alerts",
        quote: "For fast sensor readings, add persistence: alert only when a value stays out for, say, three readings in a row, so one noisy reading wakes nobody."
      },
      q: "A cold store measures the temperature every minute. When the door opens, it is too warm for 2 to 4 minutes. That is harmless, but after 30 minutes the food can spoil. When should an alert best come?",
      options: [
        "When two measurements in a row are too warm",
        "When it is 2 °C above the limit once",
        "When it is too warm for 10 minutes in a row",
        "When it is too warm for 30 minutes in a row",
      ],
      answer: "When it is too warm for 10 minutes in a row",
      why: "After 10 minutes it cannot be the door any more, and there are still 20 minutes to do something. With two readings a warning still goes out at every open door. After 30 minutes it is too late. With a higher limit you miss a cold room that slowly gets a little too warm.",
    },
    {
      id: "b20",
      topic: "dashboards",
      level: 4,
      source: {
        lesson: "eng.industry40.alerts",
        quote: "If no one would act on it, it is information."
      },
      kind: "match",
      q: "Four signals in a plant are not all equally urgent. What is the best way to pass on each signal?",
      pairs: [
        ["A metal detector suddenly rejects far more food", "Call someone now"],
        ["A line missed its target on three of the last five days", "Discuss it in the weekly meeting"],
        ["Today 97.1% was right first time, with a target of 97.5%", "Leave it on the board, without a message"],
        ["The report for tomorrow’s meeting has not been refreshed", "Send a message today, no need to call"],
      ],
      why: "Ask what happens if nobody acts now. Metal in food is dangerous, so someone must come at once. The report can wait until this afternoon, but not until tomorrow. A target that keeps being missed needs a cause, and you do not find that in five minutes. One day just below target can be chance.",
    },
    // ---- integration: integration ----
    {
      id: "b21",
      topic: "integration",
      level: 1,
      source: {
        lesson: "eng.industry40.stack",
        quote: "The same output is often three different numbers."
      },
      q: "Last week line 3 had an OEE of 78% according to one system and 84% according to the other. The plant manager asks which number is right. What do you find out first?",
      options: [
        "How each system calculates, for instance whether breaks count",
        "Which system refreshes most often, and so is the newest",
        "Which system sits closest to the machine",
        "Whether the operators of line 3 recognise one of the two",
      ],
      answer: "How each system calculates, for instance whether breaks count",
      why: "If one system counts the breaks and the other does not, both can calculate correctly and still differ. Only when you know that can you agree which calculation the plant uses. Being close to the machine or refreshing often says nothing about how the figure is calculated.",
    },
    {
      id: "b22",
      topic: "integration",
      level: 1,
      source: {
        lesson: "eng.industry40.stack",
        quote: "The PLC is closest to reality; existing systems are quicker and safer to tap."
      },
      q: "A team wants a report with the temperature of an oven per minute. A database in the plant, the historian, already stores that temperature every 5 seconds. A developer would rather read the controller of the oven. What do you advise?",
      options: [
        "Read the controller, because it sits closest to the oven",
        "Read the controller, once IT has opened up the network",
        "Read the MES, because it also knows which order is running",
        "Read the historian, because it stores a value often enough",
      ],
      answer: "Read the historian, because it stores a value often enough",
      why: "A value every 5 seconds is plenty for a report per minute. An extra program loads the controller (PLC) that keeps the oven running, so the control engineer has to have a say in that too, not just IT. The MES knows orders, but usually does not store such fast measurements.",
    },
    {
      id: "b23",
      topic: "integration",
      level: 2,
      source: {
        lesson: "eng.industry40.pipeline",
        quote: "An incremental load fetches only what is new or changed since the last run; it is faster, but misses corrections to old records unless it is designed for them."
      },
      kind: "mc",
      q: "Every night a program fetches new lab measurements for a report. At 14:00 the lab corrects a measurement from last week. The next morning the report still shows the old value. What is the likely reason?",
      options: [
        "The program ran before the lab corrected the measurement",
        "The report refreshes at the end of the week",
        "The program looks for new measurements, and this one was there",
        "The program holds back values that differ too much",
      ],
      answer: "The program looks for new measurements, and this one was there",
      why: "The measurement was already there; only its value has changed. Fetching just what is new is fast, but you miss corrections that way. The solution is to look also at when a measurement was last changed. The lab entered the correction during the day, so the program ran after it. Running early is not the cause here.",
    },
    {
      id: "b24",
      topic: "integration",
      level: 2,
      source: {
        lesson: "eng.industry40.pipeline",
        quote: "Many platforms name their layers bronze (raw), silver (cleaned) and gold (ready for reports), the so-called medallion architecture; the names vary."
      },
      q: "A plant keeps data in three layers. Bronze is raw, silver is cleaned up, and gold is added up by fixed agreements. A new report on rejects has to match the other reports. From which layer should the new report take its figures?",
      options: [
        "From bronze, because it holds the most details",
        "From gold, because then it counts in the same way",
        "From silver, because then the report can still add up itself",
        "From the machines themselves, because that figure is the newest",
      ],
      answer: "From gold, because then it counts in the same way",
      why: "In gold the counting has been done once, by one agreement on what scrap is. If each report fetches raw data, each calculates in its own way and you get different figures. That also holds if you read straight from the systems. If you want to look into one odd piece, bronze is handy.",
    },
    {
      id: "b25",
      topic: "integration",
      level: 2,
      source: {
        lesson: "eng.industry40.pipeline",
        quote: "Copying every second of every tag is expensive and rarely used."
      },
      q: "Every second a plant stores the values of 3,000 measuring points. A team wants to send everything to the paid cloud, “for AI, later”. Once a week head office now reads how much energy each line uses. What do you advise?",
      options: [
        "Send a weekly total, and keep the rest in the plant",
        "Send the 3,000 measuring points, because AI needs details",
        "Send the measuring points that measure the most energy",
        "Send nothing, and give head office access to the plant",
      ],
      answer: "Send a weekly total, and keep the rest in the plant",
      why: "For a weekly report you do not need values per second. Sending everything costs money every month for nothing. Nothing is lost: the details stay in the plant and can still go along later. If head office has to search for itself, it no longer has a report, and people from outside get into the system the plant depends on.",
    },
    {
      id: "b26",
      topic: "integration",
      level: 3,
      source: {
        lesson: "eng.industry40.ownership",
        quote: "Typical failure: a data owner named on paper who never decides anything."
      },
      kind: "best",
      q: "When a line stops, operators choose a reason from a list. IT changes that list for anyone who asks, and then reports go wrong. The plant manager owns the list, but never decides anything. What is the best first step?",
      options: [
        "Inform the makers of reports about a change beforehand",
        "Make IT the owner, because IT already makes the changes",
        "Have the plant manager decide, and have someone prepare it",
        "Freeze the list for a year, so that the reports are right",
      ],
      answer: "Have the plant manager decide, and have someone prepare it",
      close: "Inform the makers of reports about a change beforehand",
      why: "Now nobody weighs whether a change is needed and what it breaks. Giving notice is the best first step when someone already decides, but others hear of it too late. IT knows how to change the list, not which reasons production needs. A year without changes also holds back good improvements.",
    },
    {
      id: "b27",
      topic: "integration",
      level: 3,
      source: {
        lesson: "eng.industry40.ownership",
        quote: "Role-based access gives rights by role, not by person: team leaders see their line, controllers see costs."
      },
      kind: "mc",
      q: "Forty team leaders may see the figures of their own line. When someone changes lines, the BI team adjusts their rights by hand. That is often forgotten. What is the best way to solve this?",
      options: [
        "Ask team leaders to send a mail when they change",
        "Link the rights to the job “team leader line 3”",
        "Let the team leaders see the figures of the whole plant",
        "Have the BI team go through the rights once a month",
      ],
      answer: "Link the rights to the job “team leader line 3”",
      why: "If someone gets another job, they get the new rights and lose the old ones at once. Sending a mail can be forgotten too, just like now. With a monthly check someone may have the wrong rights for weeks. Opening everything shows people more than they need.",
    },
    {
      id: "b28",
      topic: "integration",
      level: 3,
      source: {
        lesson: "eng.industry40.ownership",
        quote: "each domain, such as production, maintenance or quality, publishes its data as a product with an owner, documentation and quality promises, on a shared platform"
      },
      kind: "mc",
      q: "Production shares its table with downtime, which refreshes every night. The quality department uses the table, but calls each week: what does reason 9 mean, and was the table complete last night? What must production do so that calling is no longer needed?",
      options: [
        "Refresh the table by the hour instead of at night",
        "Make a report with the graphs that quality wants to see",
        "Also put the table as a file in a shared folder",
        "Explain each column, and appoint an owner",
      ],
      answer: "Explain each column, and appoint an owner",
      why: "Quality does not know what a column means and whether it can trust the figures. Refreshing more often, a report or a folder does not change that. Data with an explanation, an owner and a promise about quality is called a data product. That the department which makes the data arranges this itself is the idea behind data mesh.",
    },
    {
      id: "b29",
      topic: "integration",
      level: 4,
      source: {
        lesson: "eng.industry40.case",
        quote: "Benefits only count when they become money: freed hours count if you sell more, or cut shifts or overtime."
      },
      kind: "all",
      q: "A trial with machine data gave five benefits. The controller counts a benefit if money really comes in or less money goes out. Which ones count? Select all that apply.",
      options: [
        "The slowest machine fails less, and customers buy the extra pieces",
        "Planners search four hours a week less, and work the same hours",
        "A line changes over faster, so the Saturday shift is dropped",
        "A line makes more, but sales cannot get rid of it",
        "There are fewer rejects, so the plant buys less material",
      ],
      answers: [
        "The slowest machine fails less, and customers buy the extra pieces",
        "A line changes over faster, so the Saturday shift is dropped",
        "There are fewer rejects, so the plant buys less material",
      ],
      why: "Ask of each benefit: does money come in, or does less go out? That is so with more deliveries, no overtime and less buying. The planners get the same wages, so their time saved is pleasant but not money. And extra products that nobody buys bring in nothing.",
    },
    {
      id: "b30",
      topic: "integration",
      level: 4,
      source: {
        lesson: "eng.industry40.case",
        quote: "Build it on the architecture you would scale, with security approved."
      },
      kind: "mc",
      q: "A trial with machine data worked well on one line for a year, from a supplier’s laptop. Five other lines with the same machines want it too. After three months it still does not work there. What is the most likely cause?",
      options: [
        "A permanent set-up is missing, so each line is new work",
        "The trial was too short to show what it really brings in",
        "The data of the other lines looks completely different",
        "The trial collected too little data to learn from",
      ],
      answer: "A permanent set-up is missing, so each line is new work",
      why: "You cannot put one laptop on five lines. First there has to be a permanent set-up, linked to the other systems and approved by security. Many trials get stuck there. So build a trial the way you want to roll it out. A year was long enough, and the machines are the same, so the data is alike.",
    },
    // ---- ai: AI and models ----
    {
      id: "b31",
      topic: "ai",
      level: 1,
      source: {
        lesson: "eng.industry40.ml",
        quote: "Unsupervised learning gets no labels. It finds structure on its own: groups of similar products, or data points that do not fit the usual pattern."
      },
      kind: "match",
      q: "For some work a fixed rule is enough, for other work a computer has to learn from data. Which approach fits each task?",
      pairs: [
        ["Stopping a pump as soon as the pressure goes above 8 bar", "A fixed rule, without learning"],
        ["Predicting whether a batch turns out well, with 5,000 old batches and their results", "Learning from examples that come with the answer"],
        ["Looking for groups in two years of stops that nobody has named yet", "Finding patterns itself, without any answers"],
      ],
      why: "If you can write down the limit yourself, you need no model: a rule is faster and can be checked. Learning with the answer included is called supervised learning. If no answer is known, the model can just look for what is alike (unsupervised), and a person has to explain what it means.",
    },
    {
      id: "b32",
      topic: "ai",
      level: 1,
      source: {
        lesson: "eng.industry40.ml",
        quote: "You need enough examples of what you want to predict, labels you can trust, and data that cover normal variation: shifts, materials, seasons."
      },
      kind: "all",
      q: "A model predicts rejects, and gets 93% right. It learned from eight weeks of day shifts with material from supplier A. The plant now wants to use it at night, with supplier B. What do you do first? Select all that apply.",
      options: [
        "Test the model at night, with material from B",
        "Promise the 93% for the night as well",
        "Ask the night crew what is different",
        "Take the hardest batches out of the test",
        "Let it learn longer from the same weeks",
        "Add data from the night and from B",
      ],
      answers: [
        "Test the model at night, with material from B",
        "Ask the night crew what is different",
        "Add data from the night and from B",
      ],
      why: "The model has never seen the night or the other material, so the 93% says nothing about them. So test it on those, ask what is different, and let it learn from it. If you keep training on the same eight weeks, it learns them by heart and often gets worse on new batches.",
    },
    {
      id: "b33",
      topic: "ai",
      level: 1,
      source: {
        lesson: "eng.industry40.ml",
        quote: "Supervised learning learns from examples with the answer attached, the label: this batch was good, that one scrap; this bearing failed after 400 hours."
      },
      kind: "best",
      q: "A model has to learn which batches give rejects, from old bookings. But operators often book rejects on the order that happens to be open, even if they come from another batch. What is the best first step?",
      options: [
        "Have the model find groups of batches itself, without the bookings",
        "Check for a number of batches whether the booked rejects are right",
        "Test the model on part of the bookings",
        "Leave out the batches without booked rejects",
      ],
      answer: "Check for a number of batches whether the booked rejects are right",
      close: "Have the model find groups of batches itself, without the bookings",
      why: "If a model learns from wrong examples, it predicts wrongly too. So first you want to know how much is not right. Testing with the same bookings does not show that, because they are just as wrong. Letting the model make groups itself is better when there are no bookings at all, but it does not say what was scrap.",
    },
    {
      id: "b34",
      topic: "ai",
      level: 2,
      source: {
        lesson: "eng.industry40.predictive",
        quote: "A model that flags everything has a perfect detection rate and terrible precision."
      },
      kind: "mc",
      q: "A model warns when a gearbox is about to fail. Nine out of ten warnings are false, and technicians ignore them. So the team has the model warn only at a larger deviation. What will probably happen?",
      options: [
        "There are fewer false warnings, and just as many failures found",
        "There are just as many false warnings, until the model learns",
        "More real failures are found, because it pays closer attention",
        "There are fewer false warnings, but also more missed failures",
      ],
      answer: "There are fewer false warnings, but also more missed failures",
      why: "A real fault often starts with a small deviation, and now the model lets that pass too. So you trade one for the other. Which limit is right depends on the costs: if a missed fault is very expensive, you accept a few more false warnings. Another limit does not make the model smarter.",
    },
    {
      id: "b35",
      topic: "ai",
      level: 2,
      source: {
        lesson: "eng.industry40.predictive",
        quote: "The flip side: an anomaly means “different”, not “broken”."
      },
      q: "A model knows the usual vibrations of a motor, and warns when they change. Yesterday the plant set the motor a good deal faster, as planned. This morning there is a warning. What is the best first step?",
      options: [
        "Replace the bearing, because the model sees a deviation",
        "See whether the vibration fits the higher speed",
        "Teach the model the new vibrations as usual at once",
        "Wait a week, because the cause is already known",
      ],
      answer: "See whether the vibration fits the higher speed",
      why: "A motor that runs faster vibrates differently, even if it is healthy. The model sees only that something is different, not whether it is bad. But you know for sure only when you look: something may really be broken too. After that you can teach the model the new speed.",
    },
    {
      id: "b36",
      topic: "ai",
      level: 3,
      source: {
        lesson: "eng.industry40.vision",
        quote: "Vision cannot catch what the camera cannot see: hidden faces, inner defects, or flaws smaller than the resolution."
      },
      kind: "match",
      q: "A plant wants to have three checks done automatically. Which approach fits each check best?",
      pairs: [
        ["Checking that a rubber strip is no wider than 12 mm", "A camera with a fixed rule"],
        ["Finding scars on leather hides", "A camera with AI, which learns from examples"],
        ["Finding an air bubble in the middle of a metal part", "X-ray instead of a camera"],
      ],
      why: "A width is a number, so a fixed rule is enough and easy to check. No two scars are the same, so you cannot catch them in a rule; from many examples AI can learn it. A camera sees just the outside, however clever the software. For the inside of metal you need X-ray.",
    },
    {
      id: "b37",
      topic: "ai",
      level: 3,
      source: {
        lesson: "eng.industry40.vision",
        quote: "Inspectors often disagree on borderline parts, and the model learns their disagreement."
      },
      kind: "best",
      q: "An AI camera has to learn which painted panels are faulty. Two inspectors judge 500 photos for this. On one in six they disagree, mostly about spots near the edge. What is the best next step?",
      options: [
        "Leave out the photos on which they disagree",
        "Have the inspectors judge 2,000 more photos",
        "Have a third inspector decide on those photos",
        "Agree when a spot near the edge is a fault",
      ],
      answer: "Agree when a spot near the edge is a fault",
      close: "Have a third inspector decide on those photos",
      why: "There is no agreement about spots near the edge, so the camera cannot learn one either. A third inspector is fine for a few separate borderline cases, but here he just gives a third opinion. If you leave the photos out, the camera never learns what to do with such spots. More photos give more disagreement.",
    },
    {
      id: "b38",
      topic: "ai",
      level: 4,
      source: {
        lesson: "eng.industry40.twin",
        quote: "Validation means checking that the model reproduces today’s reality before you trust its answers about tomorrow."
      },
      q: "A computer model of a filling line predicts 1,240 pieces an hour. In reality it is 1,020. The team wants to use it to choose the waiting space between the machines of a new line. What is the best response?",
      options: [
        "Use the model, because for comparing it is good enough",
        "Lower the outcomes of the model by 18%",
        "First find out why the model comes out too high",
        "Use the model, because the new line will run better",
      ],
      answer: "First find out why the model comes out too high",
      why: "The model probably misses stops. It is because of stops that you need waiting space: when one machine stands still, the next can go on for a while. So a model without stops picks too small a space, even if you take off 18%. Only when it copies today’s line well can you believe it about a new one.",
    },
    {
      id: "b39",
      topic: "ai",
      level: 4,
      source: {
        lesson: "eng.industry40.twin",
        quote: "A model is a toy when no decision depends on it, when a spreadsheet already gives the answer, when the data to feed it do not exist, or when it is a fine 3D animation nobody updates."
      },
      kind: "mc",
      q: "Four teams want to have a computer model made. Each model costs the same, and there is money for three. Which proposal will probably bring the plant the least, so that you drop it?",
      options: [
        "A model of a new machine, to test its controller",
        "A model of the slowest machine, to see whether a robot pays",
        "A model of a new line, to choose between two layouts",
        "A model of the whole plant with live data, to give an overview",
      ],
      answer: "A model of the whole plant with live data, to give an overview",
      why: "“Show how everything is running” is not a decision, so nobody can say when the model is good enough or what it yields. It does take months to build, and after that you keep updating it. The other three help you choose or test before money is spent, and then a mistake still costs little.",
    },
    {
      id: "b40",
      topic: "ai",
      level: 4,
      source: {
        lesson: "eng.industry40.twin",
        quote: "Feed it real distributions of cycle times and breakdowns, not averages: a machine that averages 30 seconds but sometimes takes 90 behaves very differently from one that always takes 30."
      },
      kind: "mc",
      q: "A filling machine takes 12 seconds for a piece, but sometimes it jams and takes 60 seconds. There is little room for stock at the next machine. A computer model of the line uses the average filling time. How does the predicted production come out?",
      options: [
        "Too high, because in the model the next machine never has to wait",
        "Too low, because the jams count double in the average",
        "Right, because over a whole day the jams make no difference",
        "Too low at first, and right once the model has run for a few weeks",
      ],
      answer: "Too high, because in the model the next machine never has to wait",
      why: "If the filling machine jams for 60 seconds, the small stock runs out. The next machine then stands still, and you do not make up that time. In the model everything runs on evenly. So give the model the real times, with the jams in them, and not the average.",
    },
  ],
};
