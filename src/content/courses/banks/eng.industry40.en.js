// Test bank eng.industry40 (English): fixed questions for the topic and level tests. Ids b1, b2, ... are never reused; a retired item goes in retired.
// Merijn, 6 Dec: no question of the lessons comes back; a variant (same question, every number changed) is at most a fifth of the bank. This bank has none.
// Merijn, 7 Dec: Engineering teaches how things work and how to spar, not how to calculate; this bank has no calculation items.
export default {
  items: [
    // ---- quality: data quality ----
    {
      "id": "b1",
      "topic": "quality",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.dimensions",
        "quote": "Validity: does each value fit the agreed format and range?"
      },
      "kind": "match",
      "q": "Data can be bad in different ways. Match each situation with what is wrong.",
      "pairs": [
        [
          "A field for the weight says “n/a” instead of a number",
          "The value does not have the agreed form (validity)"
        ],
        [
          "Sales and service have both entered the same complaint, under two numbers",
          "The same thing is in there twice (uniqueness)"
        ],
        [
          "The lab result comes in when the batch is already with the customer",
          "The data come too late (timeliness)"
        ],
        [
          "According to one system a tank is 40% full, according to the other 55%",
          "Two sources contradict each other (consistency)"
        ]
      ],
      "why": "Each problem needs a different solution. The system can refuse text in a number field. You prevent double complaints with one place to enter them. A late result needs a faster lab or later shipping. And with two tank levels you have to find out which source is right, because the data themselves do not tell you."
    },
    {
      "id": "b2",
      "topic": "quality",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.dimensions",
        "quote": "The same stop log can be good enough for a monthly Pareto chart and too poor for a live screen."
      },
      "kind": "mc",
      "q": "In a paint plant the mixing figures of a batch are not in the database until four hours after mixing. For which use does that make those figures not good enough?",
      "options": [
        "Working out how much energy was needed per batch over a whole year",
        "Comparing the cleaning of this quarter with that of last year",
        "Deciding right after mixing whether the paint may go to the filling line",
        "Finding out which supplier gave the most problems last year"
      ],
      "answer": "Deciding right after mixing whether the paint may go to the filling line",
      "why": "Whether data are good enough depends on what you do with them. The paint has to move on now, and the figures come only in four hours. If you look back on a quarter or a year, four hours make no difference."
    },
    {
      "id": "b3",
      "topic": "quality",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.machinedata",
        "quote": "Older machines often speak only Modbus, a simple protocol from the 1970s, or a proprietary one."
      },
      "kind": "mc",
      "q": "An old and a new machine send data to the same system. The new one sends “temperature: 145.0 °C”. The old one, from 1998, sends only “box 12: 1450” for the same temperature. What extra work does the old machine need?",
      "options": [
        "Installing a second computer, because one computer cannot read two kinds of machine",
        "Writing down what each box means, in which unit, and how to convert the value",
        "Entering the values by hand, because an old machine cannot be read automatically",
        "Fetching the values ten times as often, because an old machine measures less precisely"
      ],
      "answer": "Writing down what each box means, in which unit, and how to convert the value",
      "why": "Without an explanation nobody knows that 1450 means 145.0 degrees here. Old machines often use Modbus, which sends only numbered boxes (registers) with bare numbers. Newer ones often use OPC UA, which sends name and unit along. One computer can read both languages. How often you measure depends on how fast the temperature changes."
    },
    {
      "id": "b4",
      "topic": "quality",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.machinedata",
        "quote": "Then comes contextualisation: adding which order, product and shift was running, because a stream of tag values, the named data points in a PLC, means nothing without it."
      },
      "q": "On Tuesday a packing line had a lot of scrap. The quality engineer suspects the film of a new supplier. The line stores 40 measured values, such as speed and temperature, but not which roll of film was on it. What is the best next step?",
      "options": [
        "Asking the supplier whether its own measurements of this film were good",
        "Finding out which film was on the line when, and comparing the scrap per film",
        "Letting a model find which of the 40 values predicts the scrap best",
        "Cleaning the 40 values first, so that times and units are right everywhere"
      ],
      "answer": "Finding out which film was on the line when, and comparing the scrap per film",
      "why": "The question is about the film, and that is exactly what the data do not show. If you know which film was on when, you see whether the new one gives more scrap than the old one. A model or cleaner values do not help while the film is missing. From now on, record it at each roll change."
    },
    {
      "id": "b5",
      "topic": "quality",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.machinedata",
        "quote": "Sample too slowly and short stops disappear; sample everything too fast and storage fills with noise."
      },
      "kind": "mc",
      "q": "Once a minute a computer asks a machine whether it is running. According to those data it runs 98% of the time. The operators say it stands still for 20 to 40 seconds several times an hour. What is the most likely cause of the difference?",
      "options": [
        "The clock of the machine is ahead, which makes the stops look shorter than they are",
        "The operators give no reason for short stops, so the system leaves them out",
        "The network sometimes drops, and then part of the data is lost",
        "Most short stops fall between two readings, so the computer does not see them"
      ],
      "answer": "Most short stops fall between two readings, so the computer does not see them",
      "why": "A stop of 30 seconds easily fits between two readings that are a minute apart. It is better to let the machine send a message itself as soon as it stops or starts: then every stop is in the data. A clock that is ahead shifts times but removes no stops. Nobody mentions a network that drops."
    },
    {
      "id": "b6",
      "topic": "quality",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.mes",
        "quote": "That makes master data the first place to look when a KPI seems too good or too bad."
      },
      "kind": "all",
      "q": "A bottling line gets a new product. According to the system it suddenly makes 30% more per hour. Yet as many full pallets come off the line as before. What is useful to check? Select all that apply.",
      "options": [
        "Whether the number of bottles per machine stroke is filled in right for this product",
        "Whether you can take the higher figure as the new target, because the system leads",
        "Whether the system counts this product in bottles, and the old products in boxes",
        "Whether there are enough reasons for stops in the operators’ list",
        "Whether the number in the system matches this week’s pallets",
        "Whether operators can count the output by hand from now on"
      ],
      "answers": [
        "Whether the number of bottles per machine stroke is filled in right for this product",
        "Whether the system counts this product in bottles, and the old products in boxes",
        "Whether the number in the system matches this week’s pallets"
      ],
      "why": "The pallets say that nothing extra was made, so the error is in the counting. The system converts machine strokes into products with data that someone filled in for the new product. Reasons for stops do not change that number. Counting by hand costs work each day and leaves the wrong setting in place."
    },
    {
      "id": "b7",
      "topic": "quality",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.mes",
        "quote": "Many MES projects stall because it is cleaned up too late, or because operators get extra typing and nothing back."
      },
      "kind": "best",
      "q": "Each month a plant makes four new variants of existing products. The planner fills in the cycle time and the route along the machines only when the reports show odd figures after the first order. What is the best change?",
      "options": [
        "Run the first order with a provisional cycle time, and correct it afterwards",
        "Let operators change the cycle time when they think that it is wrong",
        "Release the first order only once someone has filled in cycle time and route",
        "Leave new products out of the reports on the OEE for the first month"
      ],
      "answer": "Release the first order only once someone has filled in cycle time and route",
      "close": "Run the first order with a provisional cycle time, and correct it afterwards",
      "why": "A variant is much like what you already make, so you can set the data beforehand. Then the reports are right from the first order. Correcting afterwards is better with a truly new process, whose speed nobody knows. But then someone has to do it every time, and that is exactly what goes wrong here."
    },
    {
      "id": "b8",
      "topic": "quality",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.mes",
        "quote": "Traceability, or genealogy, links which raw-material lots (batches) went into which finished lots or serial numbers, backwards and forwards."
      },
      "kind": "order",
      "q": "A customer returns a gearbox because the plastic housing is cracked. Perhaps the lot of plastic was bad. You want to find the other customers with that plastic. Put the steps in the right order.",
      "items": [
        "Look up which lot of plastic this housing was made from",
        "Look up which other gearboxes have plastic from that lot",
        "Check which of those have already been shipped, and to which customers",
        "Call those customers and agree what happens with their gearboxes"
      ],
      "why": "First you go back, from the product to the material. Without that lot you do not know what you are looking for. Then you go forward, to everything made from it. Only then do you see which customers have it. If you call sooner, you worry customers whose gearboxes are fine."
    },
    {
      "id": "b9",
      "topic": "quality",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.dqrules",
        "quote": "A freshness check (has this tag changed in the last hour?) and a volume check (did tonight’s load bring the usual number of rows?) catch what range rules miss."
      },
      "kind": "gap",
      "q": "Fill in the missing word.",
      "text": "Each night a program puts measurements into a database. Last night it stopped halfway. The measurements that are there are filled in correctly, not double and from last night, so no alarm went off. You would have noticed this with a check on the ___.",
      "accept": ["number"],
      "choices": [
        "number",
        "time",
        "format",
        "range"
      ],
      "why": "Each measurement in itself is fine; there are just too few of them, say 21,000 instead of 48,000. You see that only when you count and compare with a normal night. That is called a volume check. A check on time finds nothing, because the measurements are from last night. The format and range of the values are fine too."
    },
    {
      "id": "b10",
      "topic": "quality",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.dqrules",
        "quote": "Fix at the source, not in the report."
      },
      "kind": "all",
      "q": "Every pallet must have a lot number. On line 2, 99% had one at first, and three weeks later only 91%. What fits with really solving this problem? Select all that apply.",
      "options": [
        "Leaving the pallets without a lot number out of the report",
        "Finding out what changed on line 2 three weeks ago, such as a new scanner",
        "Lowering the requirement to 90%, so that the line meets it again",
        "Looking at whether the numbers are missing mainly in one shift, product or scanner",
        "Having the missing numbers filled in by hand once a week",
        "Warning people who work with the numbers that more are missing"
      ],
      "answers": [
        "Finding out what changed on line 2 three weeks ago, such as a new scanner",
        "Looking at whether the numbers are missing mainly in one shift, product or scanner",
        "Warning people who work with the numbers that more are missing"
      ],
      "why": "By looking at when and where it goes wrong you find the cause. Until that is gone, others must know that they cannot count on the numbers, for example in a recall. Leaving out, lowering the requirement and filling in only make the figure look better: tomorrow another pallet goes out without a number."
    },
    // ---- dashboards: dashboards and visual management ----
    {
      "id": "b11",
      "topic": "dashboards",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.kpi",
        "quote": "In practice: a simple bar or line with the target as a thin line beats a gauge, which uses a lot of space for one number."
      },
      "q": "A team wants to show what share of the products was right first time, per day, over the last eight weeks. The target is 96%. You must be able to see at once whether it is getting better or worse. Which display is best?",
      "options": [
        "A table with 56 values, in which the days below the target are red",
        "A gauge with today’s value, and a green, a yellow and a red zone",
        "A chart with 3D columns, one per day, on a coloured background",
        "A chart with one line for the days, and a thin line for the target"
      ],
      "answer": "A chart with one line for the days, and a thin line for the target",
      "why": "With a line you see at a glance whether it goes up or down, and how far you are from the target. A gauge shows only today. In a table you have to read 56 numbers to find the course. With 3D columns the height is hard to read."
    },
    {
      "id": "b12",
      "topic": "dashboards",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.kpi",
        "quote": "A leading indicator moves before the result does, such as the share of changeovers done to the standard, or the number of open maintenance actions."
      },
      "kind": "all",
      "q": "A plant wants figures that warn before an order is delivered late. Which of these do that? Select all that apply.",
      "options": [
        "The share of orders that were delivered on time last month",
        "The share of open orders for which all the material is in stock",
        "The number of customer complaints about late deliveries this quarter",
        "The number of purchases for next week with which the supplier is already late",
        "The average lead time of the orders that were delivered last week"
      ],
      "answers": [
        "The share of open orders for which all the material is in stock",
        "The number of purchases for next week with which the supplier is already late"
      ],
      "why": "If material is missing or a supplier is late, the order is not late yet and you can act. Such a figure is called a leading indicator. The other three count orders that have already been delivered. You learn from them, but for those customers it is too late."
    },
    {
      "id": "b13",
      "topic": "dashboards",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.kpi",
        "quote": "And it is for monitoring, not for digging; digging belongs in a separate report."
      },
      "kind": "all",
      "q": "In a morning meeting of 15 minutes a team decides which orders get priority and where people are needed. Only a few things fit on the screen. Which belong on it? Select all that apply.",
      "options": [
        "The share that was right first time yesterday, per line, with the target",
        "The reasons for stops per machine over the last twelve months",
        "A menu on the screen for choosing a machine, a product and a period",
        "The orders that will probably be shipped late, per customer",
        "The open jobs of maintenance, with the list of parts",
        "The deliveries that still have to come in over the next two days"
      ],
      "answers": [
        "The share that was right first time yesterday, per line, with the target",
        "The orders that will probably be shipped late, per customer",
        "The deliveries that still have to come in over the next two days"
      ],
      "why": "Ask of each figure whether the team can decide something with it this morning. An order in danger gets priority, a late delivery shifts the plan, and a line with many errors needs people. Digging through a year of stops or searching yourself takes time that 15 minutes do not have. That belongs in a separate report."
    },
    {
      "id": "b14",
      "topic": "dashboards",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.powerbi",
        "quote": "Data from servers inside the plant pass through an on-premises data gateway."
      },
      "kind": "mc",
      "q": "An analyst puts a report in the Power BI cloud. On their laptop, in the plant, it works. In the cloud the refresh fails every morning. The data are on a server in the plant. What is missing?",
      "options": [
        "A gateway: a program that lets the cloud reach the server in the plant",
        "A more expensive licence, because a normal one cannot read a server",
        "A calculated column, which fetches the data from the server in the plant",
        "A star schema, because without that structure a report cannot refresh"
      ],
      "answer": "A gateway: a program that lets the cloud reach the server in the plant",
      "why": "The laptop is in the plant’s network, the cloud is not. Such a gateway runs in the plant and passes the data on safely. A more expensive licence lets you refresh more often a day, but makes no connection. A calculated column and a star schema are about data that are already in."
    },
    {
      "id": "b15",
      "topic": "dashboards",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.powerbi",
        "quote": "IT fundamentals (eng.itbasics) explains the star schema and why careless joins double-count."
      },
      "kind": "mc",
      "q": "In a report an analyst links a table of stops to a table of orders. During some stops two or three orders were running. Since then the report shows almost twice as many hours of downtime as the MES. Where is it best to look first?",
      "options": [
        "At the time of refreshing: perhaps old and new data are mixed together",
        "At the type of chart: perhaps a bar chart adds up the hours differently",
        "At the link: perhaps a stop now counts for each order that belongs to it",
        "At the licence: perhaps the cheap version calculates differently from the expensive one"
      ],
      "answer": "At the link: perhaps a stop now counts for each order that belongs to it",
      "why": "A stop of one hour with three orders becomes three rows of one hour through the link. If you add those up, you get three hours of downtime. So keep each stop once, in a table of its own. A chart, a licence or the time of refreshing does not double hours."
    },
    {
      "id": "b16",
      "topic": "dashboards",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.floor",
        "quote": "Many Lean plants run tiered meetings: tier 1 at the line at the start of each shift, tier 2 for the department, tier 3 for the plant, each passing up the problems it cannot solve."
      },
      "q": "The team of line 5 has been behind for three days, because a supplier brings a component late. The team cannot do anything about that itself. Each day there is a meeting per line, then per department and then for the whole plant. What is the best next step?",
      "options": [
        "Take the problem to the department’s meeting, where someone can call purchasing",
        "Keep the problem for the plant’s meeting, where the management is present",
        "Change the screen on the line, so that it shows an overview per week",
        "Leave the problem on the line’s board, until the team has a solution"
      ],
      "answer": "Take the problem to the department’s meeting, where someone can call purchasing",
      "why": "A team solves what it can itself, and passes the rest up one level. There someone sits who can knock on purchasing’s door. If you skip the department, the plant management gets every small problem on its table. If it stays on the board, the line is late again tomorrow."
    },
    {
      "id": "b17",
      "topic": "dashboards",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.floor",
        "quote": "A screen can show andon calls, but should not replace the call itself."
      },
      "kind": "best",
      "q": "Operators can ask for help with a button. Since recently that call appears only on a screen on the wall. The team leader is usually somewhere else on the floor. Help now comes twice as late as before. What is the best solution?",
      "options": [
        "Send a message to the department head after five minutes without a response",
        "Make the screen bigger and hang it higher, so that more people see it",
        "Remove the button and the screen, and write problems on a whiteboard",
        "Put a lamp and a sound at the line, and let the screen count the calls"
      ],
      "answer": "Put a lamp and a sound at the line, and let the screen count the calls",
      "close": "Send a message to the department head after five minutes without a response",
      "why": "The team leader notices a sound even without looking at a screen. The screen is still handy to see how often help is needed. A message after five minutes is the best step if the call does arrive, but sometimes nobody responds. Here the call does not even arrive."
    },
    {
      "id": "b18",
      "topic": "dashboards",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.alerts",
        "quote": "Many sites review all alerts monthly and remove those nobody acted on."
      },
      "kind": "best",
      "q": "In a plant any engineer may set up automatic alerts. Now there are 400, and someone reacts to only one in twenty. Management wants a central team to approve every new one. Engineers fear that useful alerts will then no longer be made. What is the best approach?",
      "options": [
        "Let the central team decide on new ones, so that the number of alerts stays low",
        "Leave engineers free if they name an owner and action, and delete unused ones",
        "Switch off the alerts that go off more than ten times a week",
        "Send the alerts to one mailbox, which maintenance reads in the morning"
      ],
      "answer": "Leave engineers free if they name an owner and action, and delete unused ones",
      "close": "Let the central team decide on new ones, so that the number of alerts stays low",
      "why": "Whoever has to write down who will do what makes fewer pointless alerts by themselves. Deleting clears the old ones. A central team is better for the few alerts about safety, but for all 400 it becomes a queue. And an alert that goes off often may be reporting a real problem."
    },
    {
      "id": "b19",
      "topic": "dashboards",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.alerts",
        "quote": "For fast sensor readings, add persistence: alert only when a value stays out for, say, three readings in a row, so one noisy reading wakes nobody."
      },
      "q": "A cold room measures the temperature every minute. When the door opens, it is too warm for 2 to 4 minutes, which is harmless. Only after 30 minutes can the food spoil. Now a warning goes out at just one reading that is too warm. What is the best change?",
      "options": [
        "Warn when it is too warm for two readings in a row",
        "Warn when it is too warm for 30 minutes in a row",
        "Warn when it is too warm for 10 minutes in a row",
        "Warn when it is 2 °C warmer than the limit of now"
      ],
      "answer": "Warn when it is too warm for 10 minutes in a row",
      "why": "After 10 minutes it cannot be the door any more, and there are still 20 minutes to do something. With two readings a warning still goes out at every open door. After 30 minutes it is too late. With a higher limit you miss a cold room that slowly gets a little too warm."
    },
    {
      "id": "b20",
      "topic": "dashboards",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.alerts",
        "quote": "If no one would act on it, it is information."
      },
      "kind": "match",
      "q": "Not every message deserves a phone call. Match each signal with the way of passing it on that fits it best.",
      "pairs": [
        [
          "For ten minutes a metal detector has been rejecting much more food than normal",
          "Call someone from quality at once, and the supervisor if they do not respond"
        ],
        [
          "A line missed its target on three of the last five days",
          "Put it on the agenda of the weekly meeting, with a name next to the action"
        ],
        [
          "The OEE report for the morning meeting was not refreshed last night",
          "Send a message to the maker of the report, before the meeting"
        ],
        [
          "Today 97.1% was right first time, with a target of 97.5%",
          "Leave it as a figure on the dashboard, without a message"
        ]
      ],
      "why": "Ask who has to do something with it, and how fast. Metal in food is dangerous, so someone must come now. A target that keeps being missed needs a cause, and you do not find that in five minutes. One day just below target can be chance. If you send messages about that, soon nobody reads them any more."
    },
    // ---- integration: integration ----
    {
      "id": "b21",
      "topic": "integration",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.stack",
        "quote": "The same output is often three different numbers."
      },
      "q": "Last week the OEE of line 3 was 78% according to one system and 84% according to the other. The plant manager asks which figure is right. What is best to find out first?",
      "options": [
        "How each system calculates: which time counts, and what counts as a good product?",
        "Which system is closest to the machine, because that measures most precisely",
        "What the average of the two is, because then both systems weigh the same",
        "Which system refreshes most often, because that has the newest data"
      ],
      "answer": "How each system calculates: which time counts, and what counts as a good product?",
      "why": "If one system counts the breaks and the other does not, both can calculate correctly and still differ. Only when you know that can you agree which calculation the plant uses. Being close to the machine or refreshing often says nothing about how the figure is calculated. An average just hides the difference."
    },
    {
      "id": "b22",
      "topic": "integration",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.stack",
        "quote": "The PLC is closest to reality; existing systems are quicker and safer to tap."
      },
      "q": "A team wants the temperature of an oven in a report every minute. A database in the plant, the historian, already stores it every 5 seconds. A developer wants to get it from the oven’s controller (PLC) with their own program. What is the best advice?",
      "options": [
        "Get the temperature from the MES, because that also knows the oven’s orders",
        "Get the temperature from the PLC, because that is closest to the oven",
        "Get the temperature from the PLC, once IT has opened the network port",
        "Get the temperature from the historian, because it is there often enough"
      ],
      "answer": "Get the temperature from the historian, because it is there often enough",
      "why": "A value every 5 seconds is plenty for a report by the minute. An extra program on the PLC puts load on the controller that keeps the oven running, so the controls engineer must have a say in that too, not just IT. The MES knows orders, but usually does not store such fast measurements."
    },
    {
      "id": "b23",
      "topic": "integration",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.pipeline",
        "quote": "An incremental load fetches only what is new or changed since the last run; it is faster, but misses corrections to old records unless it is designed for them."
      },
      "kind": "mc",
      "q": "Today the lab corrects a measurement from Tuesday last week. Each night a program fetches the measurements that were added that day, and puts them in a report. The next morning the report still shows the old value. Why is that?",
      "options": [
        "The program converts the measurements, and holds back corrections as it does so",
        "The program runs too early, before the lab has entered the correction",
        "The program looks for new measurements, and this measurement is not new",
        "The report refreshes more often than the program, so it shows an old copy"
      ],
      "answer": "The program looks for new measurements, and this measurement is not new",
      "why": "The measurement was already there; only its value has changed. Fetching just what is new is fast, but you miss corrections that way. The solution is to look also at when a measurement was last changed. The lab entered the correction during the day, so the program ran after it. Running early is not the cause here."
    },
    {
      "id": "b24",
      "topic": "integration",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.pipeline",
        "quote": "Many platforms name their layers bronze (raw), silver (cleaned) and gold (ready for reports), the so-called medallion architecture; the names vary."
      },
      "q": "A platform stores data in three steps. Bronze is raw, as it came in. Silver is cleaned. Gold is also combined and added up for reports. A new report shows the scrap per product per day. From which layer is it best to take that?",
      "options": [
        "From bronze, because it holds the most details about the scrap",
        "From gold, because then this report uses the same figures as other reports",
        "From bronze and silver, because then the report can check the cleaning itself",
        "From the systems themselves, because then the scrap figures are the newest"
      ],
      "answer": "From gold, because then this report uses the same figures as other reports",
      "why": "In gold the counting has been done once, by one agreement on what scrap is. If each report fetches raw data, each calculates in its own way and you get different figures. That also holds if you read straight from the systems. If you want to look into one odd piece, bronze is handy."
    },
    {
      "id": "b25",
      "topic": "integration",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.pipeline",
        "quote": "Copying every second of every tag is expensive and rarely used."
      },
      "q": 'A plant stores the values of 3,000 measuring points every second. A team wants to send everything to the paid cloud, “for AI, later”. Head office now uses one weekly report there: the energy use per line. What is the best advice?',
      "options": [
        'Send the energy use per line, and keep the rest in the plant',
        'Send nothing, and let head office search the plant’s system itself',
        'Send the measuring points of the largest users, with a value per second',
        'Send the full detail, because storage is cheap and AI may need it later'
      ],
      "answer": 'Send the energy use per line, and keep the rest in the plant',
      "why": 'For a weekly report you do not need values per second. Sending everything costs money every month for nothing. Nothing is lost: the details stay in the plant and can still go along later. If head office has to search for itself, it no longer has a report, and people from outside get into the system the plant depends on.'
    },
    {
      "id": "b26",
      "topic": "integration",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.ownership",
        "quote": "Typical failure: a data owner named on paper who never decides anything."
      },
      "kind": "best",
      "q": "When a machine stops, operators pick a reason from a list. IT changes that list for everyone who asks, and three times a report was wrong afterwards. On paper the plant manager owns the list, but never decides anything. What is the best first step?",
      "options": [
        "Agree with the makers of reports that they get notice of a change beforehand",
        "Make IT the owner of the list, because IT carries out the changes anyway",
        "Have the plant manager decide on changes, with someone who prepares them",
        "Leave the list unchanged for a year, so that no more reports break"
      ],
      "answer": "Have the plant manager decide on changes, with someone who prepares them",
      "close": "Agree with the makers of reports that they get notice of a change beforehand",
      "why": "Now nobody weighs whether a change is needed and what it breaks. Giving notice is the best first step when someone already decides, but others hear of it too late. IT knows how to change the list, not which reasons production needs. A year without changes also holds back good improvements."
    },
    {
      "id": "b27",
      "topic": "integration",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.ownership",
        "quote": "Role-based access gives rights by role, not by person: team leaders see their line, controllers see costs."
      },
      "kind": "mc",
      "q": "Forty team leaders may see the figures of their own line. If someone changes line, the BI team adjusts the list by hand. That is often forgotten, so former team leaders still see their previous line. Which approach solves this best?",
      "options": [
        "Ask the team leaders to mail the BI team when they change line",
        "Tie the rights to the job “team leader line 3”, and not to a person",
        "Close off the figures, and send team leaders a weekly PDF of their line",
        "Show the team leaders the figures of the whole plant, so that changing does not matter"
      ],
      "answer": "Tie the rights to the job “team leader line 3”, and not to a person",
      "why": "If someone gets another job, they get the new rights and lose the old ones at once: one change instead of two. Sending a mail can be forgotten too, just like now. Opening everything shows people more than they need. A PDF is old after a day."
    },
    {
      "id": "b28",
      "topic": "integration",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.ownership",
        "quote": "each domain, such as production, maintenance or quality, publishes its data as a product with an owner, documentation and quality promises, on a shared platform"
      },
      "kind": "mc",
      "q": "A production department wants other departments to be able to use its downtime data as they are, without asking around first. Such data are called a data product. Which of these is one?",
      "options": [
        "A shared folder with Excel files that departments have made themselves",
        "A copy of the downtime table, which IT puts on the platform at night",
        "A Power BI report on downtime, which the BI team built for managers",
        "A table with an owner, an explanation per column and a fixed refresh time"
      ],
      "answer": "A table with an owner, an explanation per column and a fixed refresh time",
      "why": "Someone else can trust the data only if they know what a column means, how fresh the data are and who solves an error. With IT’s copy, the report and the folder nobody promises that. Such a promise by the department that makes the data is the idea behind data mesh."
    },
    {
      "id": "b29",
      "topic": "integration",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.case",
        "quote": "Benefits only count when they become money: freed hours count if you sell more, or cut shifts or overtime."
      },
      "kind": "all",
      "q": "A trial with machine data brought five benefits. Which may you count as money in the business case? Select all that apply.",
      "options": [
        "The bottleneck machine fails less, so the plant ships 3% more orders that customers are waiting for",
        "Planners spend four hours a week less looking for data, but keep the same hours",
        "A line changes over faster, so the overtime on Saturday is dropped",
        "The OEE rises 4 points on a line that already makes more than the plant can sell",
        "There is less scrap, so the plant buys less material"
      ],
      "answers": [
        "The bottleneck machine fails less, so the plant ships 3% more orders that customers are waiting for",
        "A line changes over faster, so the overtime on Saturday is dropped",
        "There is less scrap, so the plant buys less material"
      ],
      "why": "Ask of each benefit: does money come in, or does less go out? That is so with more deliveries, no overtime and less buying. The planners get the same wages, so their time saved is pleasant but not money. And extra products that nobody buys bring in nothing."
    },
    {
      "id": "b30",
      "topic": "integration",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.case",
        "quote": "Build it on the architecture you would scale, with security approved."
      },
      "kind": "mc",
      "q": "A trial with machine data ran well for a year, on a supplier’s laptop and with a temporary network cable. Yet no other line uses the system. What is the most likely cause?",
      "options": [
        "The set-up was temporary, so for other lines you have to build it again",
        "The machines in the trial were too new to be like those on other lines",
        "The trial was too short to show any benefit in the figures",
        "The trial collected too few data for a reliable result"
      ],
      "answer": "The set-up was temporary, so for other lines you have to build it again",
      "why": "You cannot put a laptop and a loose cable on ten lines. First there has to be a permanent set-up, linked to the other systems and approved by security. Many trials get stuck there. So build a trial from the start the way you want to roll it out later. A year is long enough for data and results."
    },
    // ---- ai: AI and models ----
    {
      "id": "b31",
      "topic": "ai",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.ml",
        "quote": "Unsupervised learning gets no labels. It finds structure on its own: groups of similar products, or data points that do not fit the usual pattern."
      },
      "kind": "match",
      "q": "Match each task with the approach that fits it.",
      "pairs": [
        [
          "Stopping a pump as soon as the pressure goes above 8 bar",
          "A fixed rule, without machine learning"
        ],
        [
          "Predicting whether a batch will be good, with 5,000 old batches marked “good” or “scrap”",
          "Learning from examples with the answer attached (supervised)"
        ],
        [
          "Looking for patterns in two years of line stops that nobody has named yet",
          "Looking for groups itself, without answers (unsupervised)"
        ]
      ],
      "why": "If you can write down the limit yourself, you need no model: a rule is faster and can be checked. If you want to predict something, a model needs old cases whose outcome is known. If no outcome is known, it can only look for what is alike, and a person has to explain what it means."
    },
    {
      "id": "b32",
      "topic": "ai",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.ml",
        "quote": "You need enough examples of what you want to predict, labels you can trust, and data that cover normal variation: shifts, materials, seasons."
      },
      "kind": "all",
      "q": "A model predicts scrap. It learned from eight weeks of day shifts, with material from one supplier. In a test on batches from those weeks it had 93% right. Now the plant wants to use it at night, with a second supplier. What is useful first? Select all that apply.",
      "options": [
        "Testing the model on night shifts and on material from the second supplier",
        "Training the model on, until it predicts the old batches almost without error",
        "Asking people from the night shift what goes differently at night than by day",
        "Reporting the 93% for the night too, because the test used separate batches",
        "Taking the hardest batches out of the test, so that the score becomes fairer",
        "Adding data from the night and the second supplier, and training again"
      ],
      "answers": [
        "Testing the model on night shifts and on material from the second supplier",
        "Asking people from the night shift what goes differently at night than by day",
        "Adding data from the night and the second supplier, and training again"
      ],
      "why": "The model has never seen the night or the other material, so the 93% says nothing about them. So test it on those, ask what is different, and let it learn from it. If you keep training on the same eight weeks, it learns them by heart and often gets worse on new batches."
    },
    {
      "id": "b33",
      "topic": "ai",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.ml",
        "quote": "Supervised learning learns from examples with the answer attached, the label: this batch was good, that one scrap; this bearing failed after 400 hours."
      },
      "kind": "best",
      "q": "A model has to predict which batches give scrap, and learns that from old bookings. But operators often book scrap to the order that happens to be open, even if it belongs to another batch. What is the best first step?",
      "options": [
        "Let the model make groups of batches itself, and name them with operators",
        "Check for a number of batches on the floor whether the booked scrap is right",
        "Let the model learn anyway, and test with part of the bookings if it is good",
        "Leave out the batches without booked scrap, and see the rest as right"
      ],
      "answer": "Check for a number of batches on the floor whether the booked scrap is right",
      "close": "Let the model make groups of batches itself, and name them with operators",
      "why": "If a model learns from wrong examples, it predicts wrongly too. So first you want to know how much is not right. Testing with the same bookings does not show that, because they are just as wrong. Letting the model make groups itself is better when there are no bookings at all, but it does not say what was scrap."
    },
    {
      "id": "b34",
      "topic": "ai",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.predictive",
        "quote": "A model that flags everything has a perfect detection rate and terrible precision."
      },
      "kind": "mc",
      "q": "A model warns when a gearbox threatens to fail. Nine out of ten warnings are false, and technicians now ignore them. The team sets the model so that it warns only at a larger deviation. What will probably happen then?",
      "options": [
        "The model finds more real faults, because it now pays closer attention",
        "There are fewer false warnings, and the number of faults found does not change",
        "There are as many false warnings at first, but the model learns from them",
        "There are fewer false warnings, but real faults are missed as well"
      ],
      "answer": "There are fewer false warnings, but real faults are missed as well",
      "why": "A real fault often starts with a small deviation, and now the model lets that pass too. So you trade one for the other. Which limit is right depends on the costs: if a missed fault is very expensive, you accept a few more false warnings. Another limit does not make the model smarter."
    },
    {
      "id": "b35",
      "topic": "ai",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.predictive",
        "quote": "The flip side: an anomaly means “different”, not “broken”."
      },
      "q": "A model learns how a motor normally vibrates, and warns when that changes. Yesterday the plant made the motor run faster as planned, from 1,200 to 1,500 revolutions per minute. This morning the model gives a warning. What is the best first step?",
      "options": [
        "Replace the bearing at the next stop, because the model sees strange vibrations",
        "Check whether the vibration fits the higher speed, or whether something is broken",
        "Have the model learn again at the new speed, and delete the old data",
        "Wait a week to see if the warning returns, and then call maintenance"
      ],
      "answer": "Check whether the vibration fits the higher speed, or whether something is broken",
      "why": "A motor that runs faster vibrates differently, even if it is healthy. The model sees only that something is different, not whether it is bad. But you know for sure only when you look: something may really be broken too. After that you can teach the model the new speed."
    },
    {
      "id": "b36",
      "topic": "ai",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.vision",
        "quote": "Vision cannot catch what the camera cannot see: hidden faces, inner defects, or flaws smaller than the resolution."
      },
      "kind": "match",
      "q": "A plant wants to have products checked automatically. Match each check with the approach that fits it best.",
      "pairs": [
        [
          "Checking that a rubber strip is not wider than 12 mm",
          "A camera with a fixed rule, which measures and compares"
        ],
        [
          "Finding scars and insect bites on leather hides, where each flaw looks different",
          "A camera with AI, which learns from photos of good and bad products"
        ],
        [
          "Finding a loose screw in a closed metal box",
          "X-ray or another technique that looks inside"
        ]
      ],
      "why": "A width is a number, so a fixed rule is enough and easy to check. You cannot catch a scar in a rule, because no two are the same; from many examples AI can learn it. Inside a closed box no camera sees anything, however clever the software."
    },
    {
      "id": "b37",
      "topic": "ai",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.vision",
        "quote": "Inspectors often disagree on borderline parts, and the model learns their disagreement."
      },
      "kind": "best",
      "q": "An AI camera has to learn which painted panels are bad. For that, two inspectors judge 500 photos. On one in six they disagree, mostly about small marks near the edge. What is the best next step?",
      "options": [
        "Have the inspectors judge 2,000 more photos, so that the differences cancel out",
        "Leave out the photos they disagree on, and go on with the rest",
        "Let a third inspector decide on the photos that they disagree on",
        "Have the inspectors agree what is bad near the edge, and redo those photos"
      ],
      "answer": "Have the inspectors agree what is bad near the edge, and redo those photos",
      "close": "Let a third inspector decide on the photos that they disagree on",
      "why": "There is no agreement on marks near the edge, so the camera cannot learn one either. A third inspector is good for a few separate doubtful cases, but here they only give a third opinion. If you leave out the photos, the camera never learns what to do with such marks."
    },
    {
      "id": "b38",
      "topic": "ai",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.twin",
        "quote": "Validation means checking that the model reproduces today’s reality before you trust its answers about tomorrow."
      },
      "q": "A computer model of a filling line predicts 1,240 parts per hour. In reality the line makes 1,020. With this model the team wants to decide how much space is needed between the machines of a new line for products to wait in. What is the best response?",
      "options": [
        "Use the model to compare the spaces, because the error is equally large everywhere",
        "Use the model and lower its results by 18%, so that they match the line",
        "First find out what the model misses, such as short stops, until it gives 1,020",
        "Believe the model and not the count, because a model has no measuring errors"
      ],
      "answer": "First find out what the model misses, such as short stops, until it gives 1,020",
      "why": "The model probably misses stops. It is because of stops that you need waiting space: when one machine stands still, the next can go on for a while. So a model without stops picks too small a space, even if you take off 18%. Only when it copies today’s line well can you believe it about a new one."
    },
    {
      "id": "b39",
      "topic": "ai",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.twin",
        "quote": "A model is a toy when no decision depends on it, when a spreadsheet already gives the answer, when the data to feed it do not exist, or when it is a fine 3D animation nobody updates."
      },
      "kind": "mc",
      "q": "A plant can pay for one computer model. With a good model you know beforehand which decision you will take with it. Which of these four proposals is best to turn down?",
      "options": [
        "A model of the slowest machine, to choose whether a second robot is needed",
        "A model of a new line with real breakdown times, to choose between two layouts",
        "A model of a new machine, to test its controls before it is delivered",
        "A model of the whole plant with live data, to show how everything is running"
      ],
      "answer": "A model of the whole plant with live data, to show how everything is running",
      "why": "“Show how everything is running” is not a decision, so nobody can say when the model is good enough or what it yields. It does take months to build, and after that you keep updating it. The other three help you choose or test before money is spent, and then a mistake still costs little."
    },
    {
      "id": "b40",
      "topic": "ai",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.twin",
        "quote": "Feed it real distributions of cycle times and breakdowns, not averages: a machine that averages 30 seconds but sometimes takes 90 behaves very differently from one that always takes 30."
      },
      "kind": "mc",
      "q": "In 19 out of 20 times a filling machine is ready after 12 seconds, but once it takes 60 because of a jam. A computer model of the line uses the average: 14.4 seconds each time. Little stock fits between the machines. What does that do to the predicted output?",
      "options": [
        "It is too high, because in the model the other machines never have to wait",
        "It is right, because over a whole day the machine’s average time is the same",
        "It comes later, because a model takes longer over averages than over single times",
        "It is too low, because in the average the jams are counted twice"
      ],
      "answer": "It is too high, because in the model the other machines never have to wait",
      "why": "In a real jam of 60 seconds the small stock runs out. Then the next machine stands still, and you do not make up that time. In the model everything runs on evenly. So give the model the real times, with the jams in them, and not just the average."
    },
  ],
};
