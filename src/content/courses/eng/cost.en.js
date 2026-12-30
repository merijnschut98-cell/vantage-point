// eng.cost (EN): Cost engineering, as four topics of four levels: cost price and hour rates, relevant costs and pricing, investment appraisal, and Lean accounting and savings. Micro lessons.
export default {
  lessons: [
    {
      id: "eng.cost.costprice",
      gist: "Build a cost price from the bottom up: every line is a quantity times a rate, and setup cost is spread over the batch size.",
      title: "Building up the cost of a part",
      pre: [
        {
          q: "A bracket weighs 1.0 kg, but the plant buys 1.4 kg of sheet for every bracket, because of the offcuts. Which weight belongs in the material line of its cost price?",
          options: [
            "1.4 kg, because you pay for the offcuts too",
            "1.0 kg, because that weight ends up in the part",
            "1.0 kg, with the offcuts booked as overhead",
            "Both work, if the same weight is used consistently",
          ],
          answer: "1.4 kg, because you pay for the offcuts too",
          why: "The offcuts are paid for like the rest of the sheet, so the material line uses the weight that is bought.",
        },
      ],
      parts: [
        {
          id: "lines",
          title: "Every line is quantity times rate",
          teach: [
            "A cost price per part is built bottom-up: material (including offcuts, the leftover pieces of sheet or bar, and scrap), machine time × machine hour rate, labour time × labour rate if it isn’t in the machine rate, setup cost divided by batch size, outside processing (coating, heat treatment), packaging and transport, and a surcharge for overhead.\n\nEvery line is a quantity × a rate. Ask for both.",
          ],
          why: [
            "A price is only as good as its parts. Splitting it into quantity and rate shows which number was measured and which was assumed.",
          ],
          simpler: [
            "Think of a builder’s quote for a garden shed. Every line says how much is needed, such as planks or hours of work, and what each unit costs. Add the lines up and you have the price, and you can question every amount and every rate.",
          ],
          ask: [
            "r4",
          ],
        },
        {
          id: "setup",
          title: "Setup spread over the batch",
          teach: [
            "A setup, or changeover, is the work of preparing a machine for the next product: tools, program, first-part check. The batch size is how many parts you make in one go after it.\n\nSetup cost per part is the cost of one setup, spread over the batch. Small batches can double a cost price. That is why sales and planning argue about minimum order quantities, and why a shorter changeover directly lowers the cost per part.",
          ],
          why: [
            "A setup costs the same whether you make few parts or many. The more parts share it, the less each part has to carry.",
          ],
          simpler: [
            "Think of heating the sauna for the evening. The wood and the waiting are the same whether few people come or many. With a crowd, each person carries a tiny part of the effort; when hardly anybody comes, the visitor carries it all.",
          ],
          ask: [
            "r0",
          ],
        },
        {
          id: "scrap",
          title: "Scrap and material yield",
          teach: [
            "Scrap, parts that fail and are thrown away, costs more than its percentage suggests. With 5% scrap at the end of the process, the good parts have to carry the cost of the lost ones, and a part scrapped late carries all the cost added before it.\n\nMaterial is often the largest single line, so material yield, the share of bought material that ends up in good parts, matters: nesting (fitting parts tightly on the sheet), bar ends, sprues and runners (plastic left in the mould’s feed channels), regrind.",
          ],
          why: [
            "The cost of a thrown-away part does not disappear. It lands on the good parts, and the later the part is scrapped, the more work was wasted.",
          ],
          simpler: [
            "Think of a market stall with strawberries. Some of the fruit goes mouldy before it sells, but the stall paid for it all, so the price of the good berries must cover the lost ones too. Fruit that spoils late has cost more.",
          ],
          ask: [
            "r1",
          ],
        },
        {
          id: "overhead",
          title: "Overhead and its key",
          teach: [
            "Overhead, the indirect costs (support staff, building, IT, quality), is spread with a key: an overhead surcharge on labour or machine hours, or on material.\n\nThe key decides which products look profitable. A product with many machine hours carries a lot of overhead, even if it causes little of it. Activity-based costing (Kaplan and Cooper, late 1980s) spreads overhead on what drives it: setups, orders, inspections. Only when all lines are in do you set the cost price against the price the customer wants to pay.",
          ],
          why: [
            "Overhead has no machine or product it belongs to, so a rule has to share it out. Whatever the rule counts gets the bill, whether or not it caused the cost.",
          ],
          simpler: [
            "Think of an apartment block where the cost of the lift is split by floor area. The tenant on the ground floor who never uses the lift pays as much as the tenant of an equally large flat who rides it all day, because the rule counts square metres, not use.",
          ],
          ask: [
            "r2",
            "r5",
          ],
        },
        {
          id: "practice",
          title: "In practice: check the times",
          model: { id: 'eng.cost.costprice.practice', after: 0 },
          teach: [
            "What you see: a calculation sheet per quote, with standard times from the routing, the list of process steps and times. Failure modes: standard times nobody has checked against real times; setup spread over an assumed batch of 500 while orders come in at 50; last year’s material price.\n\nExperts argue about precision. Full activity-based costing is accurate but costly to maintain, so most smaller plants live with one or two surcharges. A sharp question: “When did anyone last compare calculated times with actual times?”",
          ],
          why: [
            "A calculated time is a guess that stays in the quotes until someone holds it against the real time. Old guesses can sit in the sheet for years.",
          ],
          simpler: [
            "Think of a bathroom scale that nobody has checked in years. It still shows a number every morning and you trust it, but the number has slowly drifted away from the truth. Standard times in a calculation sheet behave the same way.",
          ],
          example: {
            kind: "worked",
            text: "A bent steel bracket: steel €2.40 per part including offcuts; laser cutting 1.2 minutes and press brake (the machine that bends the sheet) 1.8 minutes, both at €80 per hour; setup 1 hour per batch at €80 per hour; batch 50; 3% scrap at final inspection; overhead surcharge 15% on the total. The customer will pay €8.50 per part, says sales.\n\nWork out the steel bracket line by line, for a batch of 50. Machine time is €4.00 per part and the setup, spread over 50 parts, €1.60. With the steel that makes €8.00. Late scrap lifts it to about €8.25, the overhead to €9.48.\n\nAt €8.50 this order loses money at a batch of 50. At a batch of 200 the setup falls to €0.40 and the bracket comes to about €8.06: then it earns.\n\nSo the real question for sales is: what batch size and yearly volume will the customer commit to, for example as call-offs, firm orders of 200 at a time under a yearly agreement?",
            split: "Work out the steel bracket",
          },
          ask: [
            "r3",
          ],
        },
      ],
      said: "What engineers say: “At fifty pieces the setup eats the margin. Get me a call-off of two hundred and we can do €8.50.”",
      recall: [
        {
          q: "A press brake takes the same time to set up for every order. A customer asks for 25 parts, where the plant normally runs 250. How does the setup cost per part compare?",
          options: [
            "About the same per part, since the setup takes as long",
            "About ten times lower per part",
            "About ten times higher per part",
            "A bit higher, since small batches run slower",
          ],
          answer: "About ten times higher per part",
          why: "The same setup is shared by a tenth of the parts, so each part carries ten times as much.",
        },
        {
          q: "At final inspection 4% of the parts are scrapped, after all the work is done. The direct cost per part started is €12.00. What does a good part really cost?",
          options: [
            "€12.00: scrap belongs to quality, not to the cost price",
            "Less than €12.00: scrapped parts bring in some money",
            "Much more than €12.00: scrap doubles the cost of the parts",
            "A little over €12.00: the good parts carry the lost ones",
          ],
          answer: "A little over €12.00: the good parts carry the lost ones",
          why: "The cost of the scrapped parts has to be earned back by the good ones, so a good part costs a little more than a started one.",
        },
        {
          q: "A factory spreads costs such as purchasing, planning and the office over its products. A product that uses many machine hours gets a lot of those costs. Why can that give a wrong picture?",
          options: [
            "A product can need many machine hours and yet little office work",
            "The material of a product is then left out of the cost price",
            "The accountant does not approve of spreading by machine hours",
            "Products with much handwork then look dearer than they are",
          ],
          answer: "A product can need many machine hours and yet little office work",
          why: "A big, simple part that spends a long time on the machine may need one purchase order. A small, tricky part needs ten. Yet the big part gets most of the office costs. So it looks more expensive than it is, and the tricky one too cheap.",
        },
        {
          q: "A changeover gets much shorter thanks to a smarter clamping system. The batch size stays the same. What happens to the setup cost per part?",
          options: [
            "They fall once the batch size grows as well",
            "They fall with the changeover, as the batch stays the same",
            "They stay the same per part, as the machine stands still anyway",
            "They rise, as a faster changeover invites more setups",
          ],
          answer: "They fall with the changeover, as the batch stays the same",
          why: "A shorter changeover means less changeover time at the same rate, shared over the same batch, so less cost per part.",
        },
        {
          q: "You work out what it costs to make and deliver a part. You add up the costs one by one. Which items belong in your sum? Select all that apply.",
          kind: "all",
          options: [
            "The price the customer says they will pay",
            "Material, including the offcuts",
            "The profit you want to make on the part",
            "Machine time at the machine hour rate",
            "Outside coating by a subcontractor",
            "Packaging and transport",
          ],
          answers: [
            "Material, including the offcuts",
            "Machine time at the machine hour rate",
            "Outside coating by a subcontractor",
            "Packaging and transport",
          ],
          why: "The cost price adds up what the part really uses: material with offcuts, machine time, outside work, and packaging and transport too. Profit is not a cost: it is added when you turn the cost price into a selling price. What the customer wants to pay says nothing about what the part costs.",
        },
        {
          q: "You work out what a part costs, to see whether you want the order. Put the steps in the right order.",
          kind: "order",
          items: [
            "Add up material, machine time, setup and outside work",
            "Raise that sum, as good parts also pay for the rejected ones",
            "Add a share of rent and office to it (the overhead)",
            "Compare that cost price with what the customer will pay",
          ],
          why: "A rejected part has cost material and machine time too, so that sum must be there first. If you compare the price before the rent is in it, an order seems to make a profit while nobody pays for the building.",
        },
      ],
      situation: {
        scene: "You’re at a sheet-metal client. Sales complains that engineering’s cost prices make them uncompetitive on small orders: “We lose every quote under 100 pieces.”",
        ask: "What do you ask?",
        model: "How is setup handled in the cost price: spread over the actual batch, or over an assumed batch? How long do setups really take, and what would a shorter changeover do to small-batch prices? Are overhead surcharges loading these orders with costs they don’t cause? And do small orders lead to repeat volume, so that a lower first price is worth it?",
        rubric: [
          "Asks how setup cost is spread and on what batch size",
          "Links shorter changeovers to lower small-batch cost",
          "Questions the overhead key and the commercial value of small orders",
        ],
      },
      sayIt: "Explain to a salesperson in 60 seconds why the cost per part depends so much on the batch size.",
      terms: [
        {
          term: "Cost price",
          def: "All costs per unit: material, machine and labour time, setup, outside work, and overhead.",
        },
        {
          term: "Setup cost per part",
          def: "Setup time × rate divided by the batch size.",
        },
        {
          term: "Overhead surcharge",
          def: "A percentage or hourly key that spreads indirect costs over products.",
        },
        {
          term: "Activity-based costing",
          def: "Spreading overhead by what drives it, such as setups, orders or inspections.",
        },
        {
          term: "Scrap",
          def: "Parts that fail inspection and are thrown away; each carries all the cost added before it was rejected.",
        },
        {
          term: "Material yield",
          def: "The share of bought material that ends up in good parts, after offcuts, bar ends, runners and scrap.",
        },
      ],
    },
    {
      id: "eng.cost.hourrate",
      gist: "The machine hour rate is yearly cost divided by productive hours; if the machine runs fewer hours than budgeted, the rate is too low.",
      title: "The machine hour rate",
      pre: [
        {
          q: "Two plants both quote €60 per hour for the same type of machine. What do you check first, before you compare them?",
          options: [
            "Which of the two plants pays its people the lower wages",
            "What each rate includes, such as operator and tooling",
            "Which plant has the bigger machine park in total",
            "Whether the machines were bought in the same year",
          ],
          answer: "What each rate includes, such as operator and tooling",
          why: "If one plant’s €60 includes the operator and the other’s does not, the second is much more expensive than it looks. So first ask what is in it: people, tooling, energy, a share of the office. Only then does the number mean something.",
        },
      ],
      parts: [
        {
          id: "rate",
          title: "What the rate spreads",
          teach: [
            "A machine hour rate spreads a machine’s yearly costs over its productive hours.\n\nYearly costs: depreciation (purchase price minus residual value, what the machine is still worth at the end, divided by the years of life), interest on the capital tied up, floor space, energy, maintenance, tooling and insurance. Some plants include the operator; others charge labour separately. Ask which.",
          ],
          why: [
            "Every hour the machine runs has to help pay for costs that run all year. So the rate is a yearly bill, shared out over the hours the machine really works.",
          ],
          simpler: [
            "Think of the season ticket for the swimming pool. The price for the whole year is fixed, and each visit makes it cheaper per swim. The yearly bill of the machine is shared out over its working hours in the same way.",
          ],
          ask: [
            "r0",
            "r1",
          ],
        },
        {
          id: "hours",
          title: "Where the hours go wrong",
          teach: [
            "The number of hours is where rates go wrong. Productive hours are the hours the machine actually makes parts: calendar time minus non-working time, maintenance, setups (unless charged separately) and breakdowns.\n\nBudget 4,000 hours, actually run 2,500, and the fixed costs per hour come out 60% higher than the rate says: the company quotes too low without noticing.",
          ],
          why: [
            "The yearly costs stay the same however much the machine runs. With fewer hours the same bill is shared over less output, so every hour costs more.",
          ],
          simpler: [
            "Think of the chair you rent at a hairdresser’s salon. The monthly rent is fixed. On slow weeks the clients you do have must pay for the whole chair, so each haircut has to earn more than you had planned.",
          ],
          ask: [
            "r3",
          ],
        },
        {
          id: "fixed",
          title: "Fixed and variable parts",
          teach: [
            "Fixed and variable parts: depreciation, interest and space are fixed per year; energy and wear move with running hours. Run more hours and the fixed part per hour drops.\n\nThat creates a trap: rates computed on optimistic hours make a new machine look cheap, and nobody checks the rate later.",
          ],
          why: [
            "Depreciation, interest and space are due whether the machine runs or stands still. Only energy and wear grow with running time, so extra hours dilute the fixed part.",
          ],
          simpler: [
            "Think of a cinema hall. The rent and the projector are paid whether it shows many films or hardly any. Only the electricity and the wear on the seats grow with the showings, so busy days spread the rent thin.",
          ],
          ask: [
            "r4",
          ],
        },
        {
          id: "interest",
          title: "Imputed interest on half the price",
          teach: [
            "Imputed interest is what the money in the machine could have earned elsewhere. It is often taken on half the purchase price: the average capital tied up over the life with straight-line depreciation, the same amount each year. Tools and fixtures are sometimes in the rate, sometimes charged per job.\n\nWhen you compare rates, in-house against a subcontractor or between plants, first check what each one includes.",
          ],
          why: [
            "Money tied up in a machine cannot earn anything elsewhere. With straight-line depreciation the tied-up amount shrinks from the full price to nothing, so on average about half of it is tied up.",
          ],
          simpler: [
            "Think of a candle that burns down evenly. It starts tall and ends as nothing, so over its whole life the typical height is somewhere in the middle. The money tied up in a machine shrinks the same way, and interest is counted on that middle amount.",
          ],
          ask: [
            "r2",
          ],
        },
        {
          id: "practice",
          title: "In practice: ramp-up and real hours",
          teach: [
            "What you see: one rate per machine group in the ERP, the planning and administration system, set at purchase and rarely revisited. Full rates with operator and overhead for CNC machines in Dutch job shops are often roughly €60 to €120 per hour; the machine-only part is far lower.\n\nCommon failure: quoting a new machine at its end-state rate during the ramp-up, the first months when it runs slower and stops more. A sharp question: “On how many hours is this rate based, and how many did we actually run?”",
          ],
          why: [
            "A rate is set once at purchase and then copied into quotes. Nobody sees the real hours, so a quote at the end-state rate hides the slow start of a new machine.",
          ],
          simpler: [
            "Think of a newly planted orchard. For the early seasons the trees give little fruit, so each apple costs far more than it will in a mature orchard. Quoting at the full-grown yield from the very start is too optimistic.",
          ],
          example: {
            kind: "worked",
            text: "A new 5-axis machining centre (a CNC milling machine that tilts and turns the part, so it reaches five sides in one setup): €600,000, life 8 years, residual value €40,000. Interest 6% on half the purchase price. Space €8,000, maintenance €15,000, energy €9,000 a year; treat all of these as fixed yearly costs for simplicity. Planned: two shifts, 3,600 productive hours a year. The investment proposal shows a rate of €45 per hour.\n\nRebuild the €45 rate for the machining centre. Depreciation comes to €70,000 a year, interest on half the price to €18,000, and the other costs to €32,000: €120,000 a year in all. At 3,600 hours that is €33.33 per hour without an operator, so the €45 may include part of the operator or overhead: ask.\n\nThen test the hours: in the first year a new machine often reaches far fewer productive hours. At 2,400 hours the same costs give €50 per hour without an operator. So quote with a realistic ramp-up, not the end state.",
            split: "Rebuild the",
          },
          ask: [
            "r5",
          ],
        },
      ],
      said: "What engineers say: “That rate assumes 3,600 hours. We did 2,400 last year on the old one. Quote on that.”",
      recall: [
        {
          q: "The machine hour rate in your plant already includes the operator. A part’s cost sheet has a line for machine time at that rate, plus a labour line for the operator at that machine. What do you make of it?",
          options: [
            "Right, as the operator’s wage is a separate cost from the machine",
            "Wrong, as the part is now charged twice for the same operator",
            "Right, as the operator’s time belongs on its own labour line",
            "Wrong, as the operator belongs in the plant’s overhead surcharge",
          ],
          answer: "Wrong, as the part is now charged twice for the same operator",
          hint: "Follow one minute of the operator’s pay through the whole sheet.",
          why: "A rate that includes the operator already charges that person’s time, so a labour line for the same work counts it twice. Where the rate leaves the operator out, the labour line is needed: ask which it is. A good operator is worth a lot, but not twice on the same quote.",
        },
        {
          q: "Two machines cost the same to buy and last the same number of years. Machine B is expected to be worth much more at the end of its life than machine A. How do their yearly depreciations compare?",
          options: [
            "B depreciates more per year, as it is the more valuable machine",
            "B depreciates less per year, as less value is written off",
            "They are the same, as price and life are the same",
            "B depreciates less in the early years and more later",
          ],
          answer: "B depreciates less per year, as less value is written off",
          why: "Depreciation spreads the purchase price minus the residual value over the life, so a higher residual value leaves less to write off each year.",
        },
        {
          q: "A machine hour rate includes imputed interest: what the money in the machine could have earned elsewhere. Why is it usually calculated on half of the purchase price?",
          options: [
            "Banks finance about half of the price of a machine",
            "Half of the purchase price counts as residual value",
            "Capital shrinks, so on average half is tied up",
            "The tax authority allows interest on half of the price",
          ],
          answer: "Capital shrinks, so on average half is tied up",
          why: "With straight-line depreciation the capital tied up falls from the full price to nothing, so the average over the life is about half.",
        },
        {
          q: "The hour rate of a machine was worked out on 4,000 productive hours a year. In reality it runs 2,500. What is the consequence?",
          options: [
            "No effect: the rate is a standard, so it stays valid for quotes",
            "The real cost per hour is higher, so quotes based on the rate are too low",
            "The real cost per hour is lower, so quotes based on the rate are too high",
            "The energy cost per hour changes; the rest of the rate stays right",
          ],
          answer: "The real cost per hour is higher, so quotes based on the rate are too low",
          why: "The yearly costs, such as depreciation, run on when the machine stands still. Spread the same amount over 2,500 hours instead of 4,000 and each hour costs more. If you keep quoting at the old rate, you lose money on every hour.",
        },
        {
          q: "The rate of a machine was set on a budget of productive hours. Which of these can push the real cost per hour above the rate? Select all that apply.",
          kind: "all",
          options: [
            "The plant adds a second shift on the machine",
            "Long breakdowns cut the productive hours",
            "Setups take longer than budgeted",
            "Energy turns out cheaper than assumed",
            "Maintenance stops take more hours than planned",
          ],
          answers: [
            "Long breakdowns cut the productive hours",
            "Setups take longer than budgeted",
            "Maintenance stops take more hours than planned",
          ],
          why: "Breakdowns, longer setups and longer maintenance stops all cut the productive hours the yearly cost is shared over. A second shift adds hours and cheaper energy only lowers one small variable part.",
        },
        {
          q: "You work out what an hour on a new machine costs. What does each term mean there?",
          kind: "match",
          pairs: [
            [
              "Productive hours",
              "Hours the machine actually makes parts",
            ],
            [
              "Residual value",
              "What the machine is still worth at the end of its life",
            ],
            [
              "Imputed interest",
              "What the money in the machine could earn elsewhere",
            ],
            [
              "Ramp-up",
              "The first months, when a new machine runs slower and stops more",
            ],
          ],
          why: "The price minus the residual value is what the machine really costs. Interest is added, because that money could have done something else. You divide the total by the productive hours. During ramp-up there are fewer, so an hour costs more then.",
        },
      ],
      situation: {
        scene: "You’re at a machine builder. The operations manager compares the in-house rate of €55 per hour with a subcontractor’s €75 and concludes that in-house machining is always cheaper.",
        ask: "What do you ask?",
        model: "What does each rate include: operator, overhead, tooling, programming, setups, transport? On how many productive hours is our €55 based, and how many did the machine actually run last year? Are setups and programming in the subcontractor’s €75 but charged separately at our end? And is our machine full: if so, the work we push out has a cost too.",
        rubric: [
          "Asks what each rate includes before comparing",
          "Checks the productive hours behind the in-house rate against reality",
          "Raises capacity: is the in-house machine actually free",
        ],
      },
      sayIt: "Explain to an operations manager in 60 seconds why a machine hour rate depends so much on the hours you assume.",
      terms: [
        {
          term: "Machine hour rate",
          def: "A machine’s yearly costs divided by its productive hours.",
        },
        {
          term: "Depreciation",
          def: "Purchase price minus residual value, spread over the years of life.",
        },
        {
          term: "Productive hours",
          def: "Hours the machine actually makes parts, after downtime, maintenance and idle time.",
        },
        {
          term: "Residual value",
          def: "What the machine is expected to be worth at the end of its life.",
        },
        {
          term: "Imputed interest",
          def: "A cost for the capital tied up in the machine, often a rate on half the purchase price.",
        },
        {
          term: "Ramp-up",
          def: "The first months of a new machine or line, when it runs slower and stops more than planned.",
        },
      ],
    },
    {
      id: "eng.cost.abc",
      gist: "ABC spreads overhead by what causes it, per cost driver; time-driven ABC divides by practical capacity, so unused capacity stays visible.",
      title: "Overhead by activity: ABC and time-driven ABC",
      pre: [
        {
          q: "A plant spreads all its overhead over direct labour hours. It automates one line, and the plant’s direct labour hours fall by a quarter. Overhead stays the same. What happens to the overhead rate per labour hour?",
          options: [
            "It rises, because the same overhead is spread over fewer hours",
            "It falls by a quarter, in step with the labour hours that disappear",
            "It stays the same, because the overhead itself did not change",
            "It falls on the automated line and stays the same elsewhere",
          ],
          answer: "It rises, because the same overhead is spread over fewer hours",
          why: "The same overhead over three quarters of the hours: the rate per hour rises by a third. Products with many labour hours now carry even more overhead.",
        },
      ],
      parts: [
        {
          id: "keys",
          title: "One key distorts the cost price",
          teach: [
            "Many plants spread overhead with one key, such as a surcharge on labour hours. That worked when direct labour was the biggest cost. In automated plants the labour base shrinks while overhead grows, so surcharges of several hundred percent on labour are not unusual.\n\nRobin Cooper and Robert Kaplan showed in the late 1980s that such keys distort cost prices: products that cause a lot of overhead look cheap, and simple high runners look expensive.",
          ],
          why: [
            "A key counts only what it can see. When automation shrinks the labour hours, the same overhead sits on fewer hours, so the rate balloons and the products with the most hours pay for everything.",
          ],
          simpler: [
            "Think of a group dinner where the bill is split evenly per person. The guest who had only water pays as much as the guest with starter, steak and dessert. Such a simple key hides who really used what.",
          ],
          ask: [
            "r3",
          ],
        },
        {
          id: "steps",
          title: "Pools, drivers and rates",
          teach: [
            "Activity-based costing works in three steps. Group overhead into cost pools, one per activity: setups, purchasing, inspection, engineering changes. Pick a cost driver per pool, the event that causes the work: the number of setups, orders or inspections.\n\nThe rate is the pool’s cost divided by the volume of its driver. A setup pool of €240,000 with 1,200 setups a year gives €200 per setup. A part from batches of 10 carries €20 of setup overhead; from batches of 500, €0.40. Per product: rate times events used.",
          ],
          why: [
            "Activities cost different amounts per event. Giving each its own pool and driver puts every cost on the products that cause the events.",
          ],
          simpler: [
            "Think of a laundry that charges per item instead of per kilo. Shirts cost little and duvets cost more, so every kind of work has its own price per event. Heavy work is no longer hidden inside an average.",
          ],
          ask: [
            "r0",
            "r5",
          ],
        },
        {
          id: "tdabc",
          title: "Time-driven ABC",
          teach: [
            "Classic ABC ran on interviews: “what share of your time goes to each activity?” People answer 100%, so idle time disappears into the rates, and the model was costly to keep up.\n\nKaplan and Steven Anderson proposed time-driven ABC in 2004 (Harvard Business Review). It needs two estimates per department: the capacity cost rate, its cost divided by its practical capacity in minutes, and the minutes each transaction takes, such as 20 minutes for a standard purchase order.",
          ],
          why: [
            "Asked how they spent their time, people never report idle minutes, so every cost lands on products. Dividing by the minutes that could really be worked leaves the idle part visible.",
          ],
          simpler: [
            "Think of a tennis court that the club rents out by the minute. The price per minute is the yearly cost divided by the minutes the court can realistically be used, not by the minutes players claim. An empty court then shows up as an empty court.",
          ],
          ask: [
            "r1",
          ],
        },
        {
          id: "capacity",
          title: "Practical and unused capacity",
          teach: [
            "Practical capacity is the time people or machines can really work, after breaks, training and meetings; Kaplan and Anderson suggest, as a starting rule of thumb, roughly 80 to 85% of theoretical capacity.\n\nExample: purchasing costs €360,000 a year and can practically work 300,000 minutes, so a minute costs €1.20. If orders use 250,000 minutes, the other 50,000 minutes, €60,000, are unused capacity. That is reported separately, not loaded onto the products.",
          ],
          why: [
            "Nobody works every paid minute, because breaks, training and meetings are normal. Using practical capacity gives a fair price per working minute and makes the leftover minutes visible.",
          ],
          simpler: [
            "Think of a bookshelf. You never fill it to the very edge, because you must still be able to pull a book out. The usable room is smaller than the board is long, and the room that stays free is not hidden among the books: you simply see it as free room.",
          ],
          ask: [
            "r2",
          ],
        },
        {
          id: "practice",
          title: "In practice: who subsidises whom",
          model: { id: 'eng.cost.abc.practice', after: 0 },
          teach: [
            "What you see: ABC studies show low-volume specials, small orders and demanding customers being subsidised by the high runners. Failure modes: an ABC model built into the ERP that nobody maintains, and drivers so detailed that the debate is about the model, not the plant.\n\nExperts argue: Lean accountants such as Brian Maskell prefer simple value stream costs, which gather all costs of one product family, to detailed product costing. A sharp question: “Which products cause this overhead, and does our key show that?”",
          ],
          why: [
            "A model nobody updates drifts away from the plant, and a model that is too detailed costs more effort than it saves. Both end with people arguing about the model instead of the work.",
          ],
          simpler: [
            "Think of a road atlas that shows every farm track. It is accurate, but trip planning gets lost in the details and nobody updates it. A rougher map that people actually use is worth more.",
          ],
          example: {
            kind: "faded",
            text: "A maker of hydraulic cylinders has a setup pool of €240,000 a year (setters, first-part checks) for 1,200 setups. Today that setup cost sits in the overhead, spread at €6 per direct labour hour. A standard cylinder takes 1.0 labour hour and is made in batches of 500; a special takes 1.5 hours and comes in batches of 10. Sales says specials are the most profitable line.",
            ask: "What setup cost does each cylinder carry now, and what would ABC give?",
            reveal: "Now: the standard carries €6 of setup cost, the special €9.\n\nABC gives €200 per setup. The standard then carries €0.40 per part, the special €20.\n\nSo the standard is overcharged by €5.60 and the special undercharged by €11. Specials may still be worth making, but at a price that covers their setups, or with fewer, bigger call-offs. Check the study with the controller before anyone reprices.",
          },
          ask: [
            "r4",
          ],
        },
      ],
      said: "What engineers say: “The specials look great because the high runners pay for their setups. Put the setups where they happen and the picture flips.”",
      recall: [
        {
          q: "A plant divides the cost of setups by the number of setups. Next year the cost stays the same, but there are twice as many setups. Product A is set up once every year. What does product A notice?",
          options: [
            "It gets half as much setup cost as this year",
            "It gets the same, because it is set up just as often",
            "It gets double, because there is more setup work",
            "It gets nothing any more, because the other products pay",
          ],
          answer: "It gets half as much setup cost as this year",
          why: "The same amount is spread over twice as many setups, so one setup costs half. Product A itself does not change, and still gets a different amount. So with a new cost price also look at what changed elsewhere in the plant. This way of sharing costs is called activity-based costing (ABC).",
        },
        {
          hint: 'A rate is a division, and the name says of what. What goes above the line, and what below it?',
          q: "You want the capacity cost rate of a department: what a minute of work there costs (time-driven ABC). Which two numbers do you ask for?",
          options: [
            "Its yearly cost and the number of orders it has handled",
            "Its headcount and the average cost per person",
            "The hours worked last year and the hours planned for next year",
            "Its yearly cost and the practical capacity it has, in minutes",
          ],
          answer: "Its yearly cost and the practical capacity it has, in minutes",
          why: "Time-driven ABC divides the department’s cost by its practical capacity in minutes. An order then costs the minutes it takes times that rate.",
        },
        {
          q: "In time-driven ABC you divide a department’s cost by its practical capacity: the time it can really work. Why not by the hours people say they were busy?",
          options: [
            "Because practical capacity is the legal standard for cost prices",
            "Because it makes the cost prices of the products come out lower",
            "So the cost of unused capacity stays visible and off the products",
            "Because the hours people record are not in the ERP",
          ],
          answer: "So the cost of unused capacity stays visible and off the products",
          why: "Busy-time surveys add up to 100%, so idle time gets loaded onto products. Practical capacity shows what is unused, and that cost is reported apart.",
        },
        {
          q: "A plant spreads the cost of office, planning and setups (overhead) over its products. A product with many labour hours gets much overhead, a product with few hours gets little. Which products typically look cheaper than they really are?",
          options: [
            "High-volume standard products that run in very large batches",
            "Products with the most direct labour hours per part",
            "Products with a low selling price and a low margin",
            "Low-volume specials with many setups, orders and changes",
          ],
          answer: "Low-volume specials with many setups, orders and changes",
          why: "A small batch needs its own order, its own setup and often a changed drawing. That work is as big for ten parts as for ten thousand. But ten parts have few labour hours, so they pay almost nothing of it. The large batches pay the rest.",
        },
        {
          q: "A factory spreads the costs of the office and changeovers over its products, by the work each product needs. This is called activity-based costing (ABC). Which signs show that the model is no longer any good? Select all that apply.",
          kind: "all",
          options: [
            "The costs are grouped by kind of work, such as setups and inspection",
            "The model sits in the computer and nobody updates it any more",
            "It is so complicated that the debate is about the model itself",
            "The controller goes through the model with the departments now and then",
            "For a product you can explain where its office costs come from",
          ],
          answers: [
            "The model sits in the computer and nobody updates it any more",
            "It is so complicated that the debate is about the model itself",
          ],
          why: "A factory changes, so a model that nobody updates gives old answers after a few years. And if it is too complicated, people talk about the method and not about the costs. The other three are what you see with a model that works.",
        },
        {
          q: "A factory wants to spread general costs, such as purchasing and changeovers, fairly over its products. A product that needs many changeovers should carry more. Put the steps in the right order.",
          kind: "order",
          items: [
            "Split the general costs into kinds of work, such as changeovers and purchasing",
            "Count how often each of those kinds of work happens, such as 1,200 changeovers",
            "Divide the costs of each kind by that number: now you know the price per time",
            "Charge each product that price for as often as it needs the work",
          ],
          why: "You can only count once you know which kinds of work there are. Without a count there is no price per time, and without that price you cannot charge a product anything. This is called activity-based costing (ABC).",
        },
      ],
      situation: {
        scene: "You’re at a maker of stainless steel tanks. The controller, the finance person who owns the numbers, wants to stop quoting small custom tanks: “on our cost prices they barely break even.” Engineering thinks the custom work is what keeps the plant special.",
        ask: "What do you propose before anyone decides?",
        model: "Let’s first see how overhead gets into these cost prices. If it is one surcharge on labour hours, the custom tanks may carry too little of the design, setup and purchasing work, or too much of something else. A short time-driven ABC study of the three biggest support activities, done with the controller, would show what each tank type really causes, and how much capacity is unused. Then we decide on facts: reprice, change order sizes, or stop.",
        rubric: [
          "Asks how overhead is keyed into the cost prices",
          "Proposes a focused ABC or time-driven ABC study with the controller",
          "Keeps the decision open until activity costs and unused capacity are known",
        ],
      },
      sayIt: "Explain to a controller in 60 seconds what time-driven ABC adds to a labour-hour surcharge, and what it costs to keep up.",
      terms: [
        {
          term: "Cost pool",
          def: "The overhead of one activity, such as setups or purchasing, collected to be spread by its driver.",
        },
        {
          term: "Cost driver",
          def: "The event that causes an activity’s work, such as the number of setups, orders or inspections.",
        },
        {
          term: "Time-driven ABC",
          def: "ABC with two estimates: a department’s cost per minute of practical capacity, and the minutes each transaction takes.",
        },
        {
          term: "Capacity cost rate",
          def: "A department’s cost divided by its practical capacity, usually per minute.",
        },
        {
          term: "Practical capacity",
          def: "The time people or machines can really work, after breaks, training and meetings.",
        },
        {
          term: "Unused capacity",
          def: "Practical capacity that no product or customer used; its cost is reported apart, not loaded onto products.",
        },
      ],
    },
    {
      id: "eng.cost.shouldcost",
      gist: "Estimate what a part should cost and read the quote line by line: then the price talk is about facts, not haggling.",
      title: "Should-cost and reading a supplier quote",
      pre: [
        {
          q: "Steel gets 10 percent more expensive. A supplier that buys new steel every month asks 10 percent more for the whole part. Which question best shows whether that is justified?",
          options: [
            "How much steel it still has in stock at the old price",
            "How much of the part price is steel, and over what weight",
            "How much profit it is making on the part at the moment",
            "How much other suppliers are raising their prices now",
          ],
          answer: "How much of the part price is steel, and over what weight",
          why: "If steel is a third of the price, just that third should rise. Watch the weight: the finished weight, or the steel cut away as well. Old stock would be a good question if it had bought for months ahead, but it buys monthly. Profit and other suppliers say nothing about its steel.",
        },
      ],
      parts: [
        {
          id: "estimate",
          title: "The should-cost estimate",
          teach: [
            "A should-cost is your own estimate of what a part ought to cost at an efficient supplier, built bottom-up like a cost price: material by weight and price, process time per step × a market hour rate, setup, scrap, overhead and a reasonable profit margin.\n\nIt turns a price talk from haggling into facts: “Your quote implies 9 minutes of machining; we see 6. What are we missing?”",
          ],
          why: [
            "Haggling has no facts to argue about. A bottom-up estimate gives both sides numbers, so the talk can be about a specific line instead of the total.",
          ],
          simpler: [
            "Think of a painter’s quote for the living room. If you know roughly how many litres of paint and hours of work the room needs, you can ask where their number differs from yours, instead of just saying it is too high.",
          ],
          ask: [
            "r4",
          ],
        },
        {
          id: "breakdown",
          title: "Reading a quote by its parts",
          teach: [
            "Read a quote by its parts. Ask for a cost breakdown: material, processing, setup, tooling, packaging, logistics, margin.\n\nOne-off costs such as moulds and fixtures should be separate from the piece price, with clear ownership of the tool. Annual volume and batch size must be stated, because the piece price depends on both.",
          ],
          why: [
            "A single price hides where the money goes. Split into lines, it shows which line is out of step, and keeps one-off costs from being paid again and again inside the piece price.",
          ],
          simpler: [
            "Think of an itemised hotel bill. The room, the breakfast and the cleaning fee each stand on their own line. You can see what you pay every night and what you pay just at the start, instead of a lump sum you cannot question.",
          ],
          ask: [
            "r2",
          ],
        },
        {
          id: "index",
          title: "Material index clauses",
          teach: [
            "Material often drives price changes. For metals and plastics, many contracts have a material index clause: the material part of the price follows a published price index, adjusted for example every quarter. Then the supplier needs no margin for speculation, and you carry the market risk openly.\n\nCheck which weight the index applies to: the finished weight, or the gross weight including offcuts.",
          ],
          why: [
            "A supplier who has to guess the future adds a safety margin to the material price. Following a public index makes the risk shared and visible, and both sides can check it.",
          ],
          simpler: [
            "Think of a fishmonger who sets the price of the day from the published auction price plus a fixed margin. Nobody has to guess the market: the price follows a public number, and the buyer and the seller can look it up.",
          ],
          ask: [
            "r3",
          ],
        },
        {
          id: "learning",
          title: "The learning curve",
          model: { id: 'eng.cost.shouldcost.learning', after: 0 },
          teach: [
            "The learning curve: in labour-intensive work, every doubling of cumulative volume, all units made so far, cuts the time per unit to a fixed percentage, often 80 to 90%. With an 85% curve, unit 200 takes 85% of the time of unit 100.\n\nWright (1936) described it for aircraft building, using the average time over all units; the per-unit version used here is usually credited to Crawford. Use it with new products: a price that stays flat over years of rising volume suggests the savings stay with the supplier.",
          ],
          why: [
            "People get faster at repeated work, so the time per unit falls as the total made grows.",
          ],
          simpler: [
            "Think of solving the same jigsaw puzzle again and again. Early on you improve fast, later in small steps, and the time per puzzle falls by a steady share as your total experience grows.",
          ],
          ask: [
            "r0",
            "r1",
          ],
        },
        {
          id: "practice",
          title: "Value engineering and open books",
          teach: [
            "Value engineering means reviewing the drawing with the supplier to remove cost without losing function: a looser tolerance, a standard material, one operation fewer. Ask for their routing, the steps with machines and times.\n\nFailure modes: a blanket “minus 5%” for every supplier, or squeezing margin until the supplier cuts corners. Experts argue about open-book costing; many suppliers refuse to show their numbers. A sharp question: “Which line in your breakdown differs most from ours, and why?”",
          ],
          why: [
            "A blanket cut ignores where the cost really sits, and squeezing the margin tempts a supplier to cut corners. Looking at the supplier’s own steps shows where a change helps both sides.",
          ],
          simpler: [
            "Think of a crash diet that cuts the same share from all meals, including the vegetables you need. The weight goes down, but you lose strength. A blanket cut on suppliers works the same way: it can squeeze out what the part needs.",
          ],
          example: {
            kind: "faded",
            text: "A supplier quotes €17.50 per machined aluminium housing at 5,000 a year. Your should-cost builds up material €4.05 (0.9 kg gross at €4.50 per kg), machining €7.00 (6 minutes at a market rate of €70 per hour) and setup €0.40 per part, then adds 15% for scrap and overhead and 8% margin. It comes to about €14.20.\n\nPurchasing wants to demand €14.20.",
            ask: "What would you do next?",
            reveal: "Don’t just demand your number. Ask for their breakdown and compare line by line.\n\nIf they assume 9 minutes of machining, ask why: an older machine, extra operations, a different fixture? Maybe they see a tolerance or surface finish on the drawing that costs time you didn’t price, and relaxing it is cheaper for both.\n\nIf their material weight is higher, check the stock size they use. Agree on the facts first; the price follows.",
          },
          ask: [
            "r5",
          ],
        },
      ],
      said: "What engineers say: “Our should-cost says fourteen. Before we push, let’s see their routing. If they need nine minutes, maybe our drawing is the problem.”",
      recall: [
        {
          hint: 'How many brackets must have been made in total before the number has doubled?',
          q: "A supplier has already made 8,000 brackets. Each time that total doubles, a bracket takes 80% of the time it took before. Next year he makes 1,000 more. How much faster does he make a bracket at the end of that year?",
          options: [
            "About 20% faster, as a year of experience has been added",
            "As fast as now, as the learning stops after 8,000 units",
            "A few percent faster, as 1,000 more is not a doubling",
            "Over 10% faster, as 1,000 units is over 10% of 8,000",
          ],
          answer: "A few percent faster, as 1,000 more is not a doubling",
          why: "The time only drops to 80% at 16,000 brackets. With 9,000 he is still far from that: a bracket then goes about 4% faster. At the start the number doubles quickly, after thousands of units that takes years. So do not count on a large drop with an experienced supplier. This is called a learning curve.",
        },
        {
          hint: 'Look at how you got from unit 100 to unit 200. Is the step from 200 to 400 the same kind of step?',
          q: "The more often people make something, the faster it goes. For one part, unit 100 still takes 40 minutes and unit 200 takes 34 minutes: 85% of that. This happens each time the number doubles. How long does unit 400 take?",
          options: [
            "34 minutes again, as the workers are trained by now",
            "28 minutes, as another 6 minutes come off",
            "34 minutes, as it is 85% of unit 100",
            "About 29 minutes, as it is 85% of unit 200",
          ],
          answer: "About 29 minutes, as it is 85% of unit 200",
          why: "From 200 to 400 is another doubling, so you take 85% of the last time: 34 minutes. The gain in minutes gets smaller each time. This is called a learning curve, and you use it to discuss a lower price for large numbers.",
        },
        {
          q: "A supplier makes a mould for your part. It wants to spread the cost over the part price. In two years you may want another supplier. Why do you ask for the mould as a separate line in the quote?",
          options: [
            "Then it is settled what the mould costs and who owns it",
            "Then you pay for the mould once the part is good",
            "Then the part price stays the same if you buy fewer",
            "Then the supplier pays for the upkeep of the mould",
          ],
          answer: "Then it is settled what the mould costs and who owns it",
          why: "If the mould is in the part price, you keep paying long after it has been paid off. And if you move, you get a dispute about who owns it. Payment after approval and who maintains the mould can be agreed as well, but do not follow from a separate line.",
        },
        {
          hint: 'The contract runs for years and the market price of steel or aluminium does not stand still. What must the clause take care of?',
          q: "A customer and a supplier sign a three-year contract for aluminium parts. It contains a material index clause. What happens when aluminium gets more expensive on the market?",
          options: [
            "The part price stays the same, and the supplier bears the difference",
            "The aluminium share of the price rises with a published index",
            "The whole part price rises with a published index",
            "The supplier may propose a new price for the contract",
          ],
          answer: "The aluminium share of the price rises with a published index",
          why: "The index is public, so nobody has to guess or negotiate. Wages and machine hours do not follow aluminium, so they stay as agreed. Without a clause the supplier has to bear the risk, and then builds in a margin beforehand that you pay, even when the price falls.",
        },
        {
          q: "You are going to talk to a supplier about the price of a part. Beforehand you work out what it should cost: material, machine time and margin. What can you do with that calculation? Select all that apply.",
          kind: "all",
          options: [
            "Ask why he counts more machine time than you expect",
            "Demand your own figure and not say how you got it",
            "Talk about facts item by item instead of haggling over the total",
            "Check whether his price fits a supplier who works well",
            "Put the calculation aside and ask for last year’s price",
          ],
          answers: [
            "Ask why he counts more machine time than you expect",
            "Talk about facts item by item instead of haggling over the total",
            "Check whether his price fits a supplier who works well",
          ],
          why: "The calculation is called a should-cost. It shows where you differ, and you can ask about that. Perhaps he knows something you did not see. Demanding a figure without explanation gives a quarrel about the total, and nobody learns from that.",
        },
        {
          q: "You are going to discuss the price of a part with a supplier. What does each term mean?",
          kind: "match",
          pairs: [
            [
              "Should-cost",
              "Your own estimate of what a part ought to cost at an efficient supplier",
            ],
            [
              "Cost breakdown",
              "A quote split into material, processing, setup, tooling and margin",
            ],
            [
              "Routing",
              "The steps with machines and times that make the part",
            ],
            [
              "Value engineering",
              "Reviewing the drawing with the supplier to cut cost without losing function",
            ],
          ],
          why: "You build your own estimate from the steps and times in which the part is made. Put it next to the split quote and you see where you differ. With value engineering you change the design itself, so that it gets cheaper for both.",
        },
      ],
      situation: {
        scene: "You’re in a meeting at a client. Purchasing asks engineering to “get 10% off” a key supplier’s machined parts, because that is this year’s savings target.",
        ask: "What do you suggest or ask?",
        model: "Do we have a should-cost for the biggest parts, so we know whether 10% is realistic? Can we ask the supplier for a cost breakdown and compare process times line by line? Are there drawing requirements, such as tolerances, finishes or material grades, that drive cost without adding function? Has volume grown since the price was set, so a learning effect should show? And is the material part index-linked, so we don’t argue about steel prices?",
        rubric: [
          "Proposes a should-cost and a cost breakdown instead of a blanket percentage",
          "Looks at drawing requirements that drive cost",
          "Raises volume and learning effects, and material indexation",
        ],
      },
      sayIt: "Explain to a purchasing buyer in 60 seconds what a should-cost is and how it changes a price negotiation.",
      terms: [
        {
          term: "Should-cost",
          def: "Your own bottom-up estimate of what a part ought to cost at an efficient supplier.",
        },
        {
          term: "Cost breakdown",
          def: "A supplier quote split into material, processing, setup, tooling, logistics and margin.",
        },
        {
          term: "Material index clause",
          def: "A contract term that moves the material part of the price with a published index.",
        },
        {
          term: "Learning curve",
          def: "Time per unit drops to a fixed percentage with each doubling of cumulative volume.",
        },
        {
          term: "Routing",
          def: "The list of process steps for a part, with the machine and the time for each step.",
        },
        {
          term: "Value engineering",
          def: "Reviewing a design to remove cost without losing function, often together with the supplier.",
        },
      ],
    },
    {
      id: "eng.cost.contribution",
      gist: "With free capacity, a one-off extra order earns money as long as the price is above the variable cost, even below the full cost price.",
      title: "Fixed, variable and the extra order",
      pre: [
        {
          q: "The plant has spare capacity. A customer offers a one-off order at a price below the full cost price, but above the material and other variable costs. Financially, what does the order do?",
          options: [
            "It loses money, because the price is below the cost price",
            "It has no effect on profit; it keeps the machines busy",
            "It raises the cost price of the other products",
            "It adds profit, unless it pushes out better work",
          ],
          answer: "It adds profit, unless it pushes out better work",
          why: "With spare capacity, the fixed costs are there anyway; any price above variable cost adds to profit, as long as the order doesn’t displace better work or drag other prices down.",
        },
      ],
      parts: [
        {
          id: "fixedvar",
          title: "Fixed, variable and contribution",
          teach: [
            "Fixed costs stay the same in the short term, whatever you make: rent, salaried staff, depreciation. Variable costs move with each unit: material, process energy, packaging, piece-rate or temporary labour.\n\nContribution margin = price − variable cost per unit: what each unit adds to cover the fixed costs and make profit.",
          ],
          why: [
            "Fixed costs are due however much you make, while variable costs only appear when a unit is made. What a unit adds is therefore its price minus just the costs it triggers.",
          ],
          simpler: [
            "Think of a lemonade stand at a street fair. The lemons and cups are used up with every glass, while the rent for the pitch is due whatever you sell. Each glass adds its price minus the lemons and cup it used.",
          ],
          ask: [
            "r0",
          ],
        },
        {
          id: "extra",
          title: "The extra order on spare capacity",
          teach: [
            "The full cost price, all costs per unit including a share of overhead, contains a share of the fixed costs. For a one-off decision with spare capacity, that share doesn’t change: the fixed costs are there anyway. So an extra order priced above variable cost adds profit even when it’s below the full cost price.\n\nThe risks: it fills capacity you later need, and other customers ask for the same price.",
          ],
          why: [
            "With spare capacity the fixed costs are paid whether or not you take the order. Only the costs the order itself triggers change, so any price above them adds to profit.",
          ],
          simpler: [
            "Think of an empty seat on a flight about to leave. The flight costs nearly the same with or without that passenger, so a ticket sold above the extra cost, even far below the normal fare, still adds money. The risk is that people learn to wait for cheap seats.",
          ],
          ask: [
            "r3",
            "r4",
          ],
        },
        {
          id: "bottleneck",
          title: "The full bottleneck",
          teach: [
            "A bottleneck is the step with the least capacity, which limits the output of the whole plant. When it is full, the rule changes: rank products by contribution per bottleneck minute, not per unit (Goldratt’s throughput thinking: what the plant earns is limited by its slowest step, so a minute there is worth more than a minute elsewhere).\n\nA product earning €20 per unit that takes 10 bottleneck minutes earns €2 per minute; one earning €12 that takes 3 minutes earns €4. Push the second.",
          ],
          why: [
            "When the bottleneck is full, extra output elsewhere cannot be shipped. The scarce thing is the bottleneck minute, so you rank products by what a minute there earns.",
          ],
          simpler: [
            "Think of an hourglass. The narrow neck sets how fast the sand falls, however much sand sits above it. A minute at the neck is worth more than a minute anywhere else, so spend it on what pays best.",
          ],
          ask: [
            "r2",
          ],
        },
        {
          id: "breakeven",
          title: "Break-even volume",
          model: { id: 'eng.cost.contribution.breakeven', after: 0 },
          teach: [
            "Break-even volume is the fixed costs divided by the contribution margin per unit.\n\nIt shows how much has to be sold before a line or product earns anything, and how sensitive profit is to volume. Engineers meet this in investment cases and when sales asks “what is the lowest price we can go?”",
          ],
          why: [
            "Each unit sold covers a slice of the fixed costs through its contribution. Break-even is the point where the covered slices have added up to the whole fixed cost.",
          ],
          simpler: [
            "Think of buying a coffee machine for the office. The price is paid up front, and every cup sold earns a small margin. The number of cups until the machine has paid for itself is the break-even volume.",
          ],
          ask: [
            "r1",
          ],
        },
        {
          id: "practice",
          title: "In practice: two right answers",
          teach: [
            "What you see: sales asks for the lowest price, finance answers with the full cost price, and both are right for different questions. Failure modes: calling operators on fixed contracts variable; pricing at contribution so often that the fixed costs are never covered; forgetting the setups and planning effort of small extras.\n\nExperts argue: contribution thinking helps short-term decisions but can erode prices; full costing protects prices but hides what truly earns. A sharp question: “Which of these costs disappear if we don’t make it?”",
          ],
          why: [
            "The two numbers answer different questions: what one order adds, and what all orders together must cover. Mixing them up leads to wrong prices in either direction.",
          ],
          simpler: [
            "Think of a thermometer and a rain gauge in the garden. Each measures something different and gives a correct answer to its own question. Sales and finance work the same way: the lowest price and the full cost price answer different questions.",
          ],
          example: {
            kind: "worked",
            text: "An injection-moulding plant, which shoots molten plastic into steel moulds, has two presses free on nights for the next two months. A customer offers a one-off order of 200,000 caps at €0.090 each. The full cost price is €0.110: material €0.045, energy and packaging €0.015, temporary night labour €0.010, and €0.040 of fixed overhead. The commercial director says no: “That’s below cost price.”\n\nFor the order of 200,000 caps at €0.090, separate variable from fixed. The variable cost, material, energy, packaging and night labour, is €0.070. That leaves a contribution of €0.020 per cap, €4,000 for the order.\n\nThe €0.040 of overhead stays whether you take the order or not. So accept, provided the night capacity really stays free for the order’s duration, the price doesn’t become a reference for existing customers, and €4,000 is worth the extra setups and attention.",
            split: "For the order of 200,000 caps at €0.090, separate variable from fixed.",
          },
          ask: [
            "r5",
          ],
        },
      ],
      said: "What engineers say: “Below cost price isn’t the question. Above variable cost, on capacity we’d otherwise not use, it’s money in the bank.”",
      recall: [
        {
          q: "A product manager says: “From each unit we sell, money is left after the material and other costs per unit. So this product line makes a profit.” What is the best answer?",
          options: [
            "Right, as a unit brings in more than it costs to make",
            "Right, as you pay rent and salaries without this line too",
            "You do not know yet: the total must also cover rent and salaries",
            "You do not know yet: the material still has to come off first",
          ],
          answer: "You do not know yet: the total must also cover rent and salaries",
          hint: "Think of the whole month: what has to be paid?",
          why: "If €5 is left per unit and you sell 1,000 units, you have €5,000. If the line’s fixed people and machines cost €8,000, there is a loss. What is left per unit is called the contribution margin.",
        },
        {
          q: "After the costs per unit, an amount is left from each unit sold. It pays a factory’s fixed costs, such as rent. Now just the price goes up. How many units must it sell to break even?",
          options: [
            "More, as a higher price comes with higher fixed costs",
            "The same, as nothing has changed in the fixed costs",
            "Fewer, as more is left over from each unit sold",
            "Fewer, as the costs per unit come down a little too",
          ],
          answer: "Fewer, as more is left over from each unit sold",
          why: "The rent stays the same, but each unit now pays a bigger share of it. So you get there sooner. What is left per unit is the contribution margin, and the number at which you break even is the break-even volume.",
        },
        {
          q: "One machine holds back the whole plant and is full. Customers want more of A and B than it can make. A earns a lot but takes long; B earns less and is quick. What do you compare?",
          options: [
            "What is left per unit after the costs per unit",
            "What is left per minute on that machine",
            "Which product has the lowest costs per unit",
            "Which product takes up the machine for less time",
          ],
          answer: "What is left per minute on that machine",
          why: "Time on that full machine, the bottleneck, is scarce. So look at what each minute there earns: the contribution per bottleneck minute. A unit that earns a lot but takes long can then lose. And the quickest product may earn just a little per minute.",
        },
        {
          hint: 'Suppose the order does not happen. Which spending would then not occur, and which would you have anyway?',
          q: "A factory can make an extra order at night, when the machines would stand still anyway. You want to know which costs the order adds. Which are they?",
          options: [
            "The material, the power and the packaging for the order",
            "A share of the factory rent for the weeks of the order",
            "The value the machines lose on paper in those nights",
            "A share of the fixed salary of the plant manager",
          ],
          answer: "The material, the power and the packaging for the order",
          why: "Without the order you do not buy that material. The rent, the salary and the depreciation of the machines are paid or booked anyway, with or without the order. Costs that move with what you make are called variable costs. Like a spare seat in a van that is driving anyway: an extra passenger costs only what they use up.",
        },
        {
          q: "A factory accepts an extra order at a low price. It covers the material and power for the order, but not a full share of rent and salaries. Which risks does the factory run? Select all that apply.",
          kind: "all",
          options: [
            "The machines are taken when a better order comes along",
            "The material for the order becomes a fixed cost from now on",
            "The factory has to pay its rent and salaries twice",
            "Other customers hear of it and want the same low price",
            "The landlord raises the rent because of the extra order",
          ],
          answers: [
            "The machines are taken when a better order comes along",
            "Other customers hear of it and want the same low price",
          ],
          why: "Rent and salaries have to be paid anyway, so one such order can earn something. It goes wrong when it takes the place of work that earns more, or when the low price becomes the normal price. Then nobody pays the rent any more.",
        },
        {
          q: "You check whether a product line makes money. What does each term mean there?",
          kind: "match",
          pairs: [
            [
              "Fixed cost",
              "Stays the same in the short term, whatever you make",
            ],
            [
              "Variable cost",
              "Moves with each unit you make",
            ],
            [
              "Contribution margin",
              "Price minus the variable cost per unit",
            ],
            [
              "Break-even volume",
              "Fixed costs divided by the contribution per unit",
            ],
          ],
          why: "You pay the rent even in a month without production, material only when you make something. What is left of the price after the material pays the rent first. Only when you have sold enough units to cover it does the profit begin.",
        },
      ],
      situation: {
        scene: "You’re at a food client. The finance manager wants to drop a product line because, on full cost price, it “loses €0.05 per pack”.",
        ask: "What do you ask before the line is dropped?",
        model: "What is the contribution margin of this line: price minus truly variable costs? Which of the fixed costs in its cost price actually disappear if we stop it, and which just move to the other products? Does it use a bottleneck that better products could use? If it has a positive contribution and uses spare capacity, dropping it makes the plant less profitable.",
        rubric: [
          "Asks for the contribution margin, not the full-cost result",
          "Asks which fixed costs truly disappear if the line stops",
          "Checks whether the line uses bottleneck capacity",
        ],
      },
      sayIt: "Explain to a commercial director in 60 seconds why “below cost price” can still be a good order.",
      terms: [
        {
          term: "Fixed cost",
          def: "Cost that stays the same in the short term, whatever the volume.",
        },
        {
          term: "Variable cost",
          def: "Cost that moves with each unit made, such as material and process energy.",
        },
        {
          term: "Contribution margin",
          def: "Price minus variable cost per unit.",
        },
        {
          term: "Break-even volume",
          def: "Fixed costs divided by contribution margin per unit.",
        },
        {
          term: "Full cost price",
          def: "The cost per unit including a share of the fixed costs and overhead; right for normal pricing, wrong for one-off decisions.",
        },
        {
          term: "Bottleneck",
          def: "The step with the least capacity, which limits the output of the whole plant.",
        },
      ],
    },
    {
      id: "eng.cost.makebuy",
      gist: "Make or buy compares only the costs that really differ; allocated overhead mostly stays, and when capacity is full the lost contribution counts too.",
      title: "Make or buy",
      pre: [
        {
          q: "Making a part yourself costs € 12 on paper, of which € 4 is for the building and the office. A supplier asks € 10. The machine and the people have no other work. What do you advise?",
          options: [
            "Buy, because that saves € 2 per part",
            "Buy, because then the € 4 for the building goes too",
            "Make it, because buying leaves you € 2 worse off",
            "Make it, but then it first has to get below € 10",
          ],
          answer: "Make it, because buying leaves you € 2 worse off",
          why: "You pay for the building and the office even if you buy. So making it costs at most € 8 extra per part, against € 10 at the supplier. Compare only costs that really disappear. If the machine did have other work, you would also count what that work would bring in.",
        },
      ],
      parts: [
        {
          id: "relevant",
          title: "Relevant costs only",
          teach: [
            "Make or buy compares the relevant costs, the costs that change between the options, not two cost prices.\n\nIf you buy, which costs actually disappear? Material, variable labour, energy, tool wear. Allocated overhead for the building, management and IT usually stays: buying just shifts it onto the remaining products.",
          ],
          why: [
            "Costs that stay whichever option you choose cannot change the result. Only the costs that differ between the options decide which one is cheaper.",
          ],
          simpler: [
            "Think of cancelling a newspaper subscription. The fee stops, but the reading chair and the rent stay as they are. Only the fee is relevant to the decision, because only the fee changes.",
          ],
          ask: [
            "r0",
            "r2",
          ],
        },
        {
          id: "tco",
          title: "Buying costs more than the price",
          teach: [
            "The buy side is more than the supplier’s price: transport and duties, incoming inspection, extra stock and safety stock (a buffer against late deliveries) for a longer lead time, the time from order to delivery, plus supplier management, currency and quality risk, and any tooling you have to pay for.\n\nTogether these total cost of ownership items can add a lot to the purchase price, especially for distant suppliers.",
          ],
          why: [
            "The price on the quote is only the start of what a bought part costs. Moving, checking and storing it, and the risks of a distant supplier, all arrive afterwards.",
          ],
          simpler: [
            "Think of a printer that looks cheap on the price tag. The ink cartridges, the paper and the repair visits come on top, and after a year the cheap printer is not cheap any more.",
          ],
          ask: [
            "r4",
          ],
        },
        {
          id: "capacity",
          title: "Capacity changes the answer",
          teach: [
            "Capacity changes the answer. If your own capacity is idle, making uses resources you pay for anyway. If it’s full, making this part pushes out other work: then the lost contribution of that other work is a cost of making, the opportunity cost.",
          ],
          why: [
            "Idle capacity is paid for anyway, so using it adds no cost. When capacity is full, every hour used here is taken from other work that would have earned money.",
          ],
          simpler: [
            "Think of an evening you could spend at a concert. If you take extra work that evening, the pay is not the whole story: the concert you give up is a cost too. A full machine is the same, because what it makes now pushes other work away.",
          ],
          ask: [
            "r1",
          ],
        },
        {
          id: "strategy",
          title: "Strategy sits on top of cost",
          teach: [
            "Strategy sits on top of cost. Keep in-house your core competence (Prahalad and Hamel, 1990): technology that sets you apart, critical quality, know-how you can’t get back. Buy what suppliers do better or at a scale you can’t match.\n\nWatch for hidden dependence: once you stop making something, the skills, machines and bargaining power are gone.",
          ],
          why: [
            "A cost comparison shows what is cheap today, not what you need to keep. Know-how and bargaining power are hard to rebuild once the work has left.",
          ],
          simpler: [
            "Think of a violin maker who buys wood but keeps the secret varnish in the own workshop. The wood is available from many sellers, while the varnish is what makes the instrument theirs. When the recipe is lost, it does not come back.",
          ],
          ask: [
            "r3",
          ],
        },
        {
          id: "practice",
          title: "In practice: the death spiral",
          model: { id: 'eng.cost.makebuy.practice', after: 0 },
          teach: [
            "What you see: outsourcing proposals that compare purchasing’s piece prices with finance’s full cost prices. A known failure is the death spiral: the machine stays, its fixed costs spread over fewer parts, the remaining parts look dearer, and the next part is outsourced too.\n\nExperts argue about how much to keep: some keep only the core; others keep own capacity or a second source for flexibility. A sharp question: “If we stop making this, what happens to the machine and the people?”",
          ],
          why: [
            "Allocated costs do not leave with the part, so the remaining parts carry more and look dearer. That invites the next outsourcing, and the spiral goes on.",
          ],
          simpler: [
            "Think of the upkeep of a village hall. As clubs leave, the cost of the roof and the heating is shared by fewer clubs, each pays more, and the next club decides to leave too. Each exit makes the next exit more likely.",
          ],
          example: {
            kind: "worked",
            text: "A pump maker machines its own impeller housings, the casings around the spinning wheel that moves the liquid. In-house cost price €46: material €18, machine time at the full hour rate €20 (of which €12 fixed: depreciation, space, interest) and allocated overhead €8. A supplier in Eastern Europe offers €34. On top come freight and duty €2.50, incoming inspection €1.00, extra safety stock about €0.50 per part. The machine is 60% loaded and nothing else needs it.\n\nFor those impeller housings, compare only what changes. Making costs €18 material plus €8 variable machine cost: €26 per housing, because the €12 fixed machine cost and €8 overhead stay either way. Buying costs €34 plus €4 of extra costs: €38.\n\nWith no other work for those hours, making is €12 cheaper per housing. That flips if the machine could be sold, or its hours would go to better-paying work. Ask that before anyone signs.",
            split: "For those impeller",
          },
          ask: [
            "r5",
          ],
        },
      ],
      said: "What engineers say: “The quote beats our cost price, sure. But half our cost price stays when the part leaves. Compare what actually goes away.”",
      recall: [
        {
          q: "Whether you make a valve body or buy it, your own people pressure-test it before assembly, on one test rig and with identical minutes. How does that test count in the make-or-buy comparison?",
          options: [
            "On the make side, as your own people do that work",
            "On the buy side, as it checks a part that comes from outside",
            "On neither side, as testing adds no value to the part itself",
            "On neither side, as it makes no difference to the choice",
          ],
          answer: "On neither side, as it makes no difference to the choice",
          hint: "Picture both options side by side and look for what changes.",
          why: "The test takes the same work in both options, so it cannot tip the choice and drops out of the comparison. An extra check that only bought parts need would count on the buy side.",
        },
        {
          q: "Your own capacity is full. Making a part in-house means pushing out other work that earns a contribution. How does that lost contribution count?",
          options: [
            "It is ignored, because it is not a cost on any invoice you receive",
            "It is added to the cost of making, as an opportunity cost",
            "It is added to the cost of buying, as a risk premium for the supplier",
            "It is spread over the other products as a fixed charge",
          ],
          answer: "It is added to the cost of making, as an opportunity cost",
          why: "Making the part costs you the contribution the displaced work would have earned.",
        },
        {
          q: "A plant will soon buy a part instead of making it. Which costs will probably simply go on?",
          options: [
            "The steel that goes into the part",
            "The share in the rent and the director’s salary",
            "The power of the machines that make it",
            "The cutters for this part, which wear out",
          ],
          answer: "The share in the rent and the director’s salary",
          why: "The building and the director do not get cheaper when one part leaves. Their cost is just spread over fewer products, which then look more expensive. So do not count it as a saving. Material, energy and tools you really stop using.",
        },
        {
          q: "A company keeps making a part in-house even though buying is somewhat cheaper. Which reason is a sound strategic one?",
          options: [
            "The part makes the product better than the competitor’s",
            "The company has made it itself for twenty years, and has the people for it",
            "The supplier is abroad, so buying is riskier",
            "The machine for it has been paid for, so making it costs next to nothing",
          ],
          answer: "The part makes the product better than the competitor’s",
          why: "If you let someone else make this very part, the knowledge leaves the company. It is hard to get back, and the supplier can take it to your competitor. That outweighs a small price difference. Habit and a paid machine say something about the past, not about what you will win with.",
        },
        {
          q: "Besides the supplier’s price, which costs belong on the buy side of a make-or-buy comparison? Select all that apply.",
          kind: "all",
          options: [
            "Depreciation of the machine that stays in the plant anyway",
            "Freight and import duties",
            "Incoming inspection of the delivered parts",
            "The material you no longer have to buy",
            "Extra safety stock for a longer lead time",
            "Currency and quality risk",
          ],
          answers: [
            "Freight and import duties",
            "Incoming inspection of the delivered parts",
            "Extra safety stock for a longer lead time",
            "Currency and quality risk",
          ],
          why: "Transport and duties, inspection, safety stock and supplier risks all come with buying. The machine depreciation stays whichever you choose, and the material you stop buying belongs on the make side.",
        },
        {
          q: "A plant is in doubt whether to make a part or buy it. What does each term mean there?",
          kind: "match",
          pairs: [
            [
              "Relevant cost",
              "A cost that differs between the options",
            ],
            [
              "Opportunity cost",
              "The contribution of other work pushed out when capacity is full",
            ],
            [
              "Safety stock",
              "A buffer against late deliveries",
            ],
            [
              "Core competence",
              "Know-how that sets the company apart and is hard to get back",
            ],
          ],
          why: "Only what changes through your choice counts, so you leave out rent that stays. Work you have to turn away does count, even though nobody sends you a bill for it. Buying often needs extra stock, and knowledge you give away is hard to get back.",
        },
      ],
      situation: {
        scene: "You’re at an equipment maker. Purchasing proposes outsourcing all machining to Asia, based on piece prices 30% below the in-house cost prices.",
        ask: "What do you ask?",
        model: "Which in-house costs actually disappear if we stop machining: material and variable costs, or also the machines, space and staff? What do freight, duties, inspection, extra stock for 8-week lead times and supplier management add to the Asian prices? What happens to engineering changes and urgent orders? And which parts carry know-how we must keep? Let’s compare relevant cost and total cost of ownership part by part, not cost prices against piece prices.",
        rubric: [
          "Separates costs that disappear from allocated costs that stay",
          "Adds the total cost of ownership on the buy side (logistics, stock, inspection, risk)",
          "Raises strategic and flexibility questions, part by part",
        ],
      },
      sayIt: "Explain to a purchasing manager in 60 seconds why a supplier price below your cost price doesn’t prove that buying is cheaper.",
      terms: [
        {
          term: "Relevant cost",
          def: "A cost that differs between the options; only these count in the decision.",
        },
        {
          term: "Total cost of ownership",
          def: "Purchase price plus logistics, stock, inspection, management and risk.",
        },
        {
          term: "Opportunity cost",
          def: "The contribution lost from the work you give up by choosing an option.",
        },
        {
          term: "Core competence",
          def: "Know-how or technology that sets a company apart and is hard to rebuild.",
        },
        {
          term: "Safety stock",
          def: "Extra stock kept as a buffer against late deliveries or demand peaks; it ties up money.",
        },
        {
          term: "Lead time",
          def: "The time from placing an order to having the parts; longer lead times need more stock.",
        },
      ],
    },
    {
      id: "eng.cost.pricing",
      gist: "The price floor depends on the situation, and target costing turns cost-plus around: market price minus profit margin is the allowable cost.",
      title: "From cost price to quote: floors and target costing",
      pre: [
        {
          q: "A part costs you €40 to make. Others ask €60 for something similar. For this customer it prevents €5,000 of downtime a year. You want to ask €150. Which sentence explains that price best?",
          options: [
            "“It costs us €40 to make, and our mark-up comes on top.”",
            "“Parts that look like it easily cost €60.”",
            "“It saves you €5,000 of downtime every year.”",
            "“Below this price we no longer earn anything on it.”",
          ],
          answer: "“It saves you €5,000 of downtime every year.”",
          why: "Next to €5,000 of downtime, €150 is little. That is called pricing from value. If you start from your costs (cost-plus) or from the price of others (market), the customer asks at once why you are so expensive. And above €40 you already earn something, so €150 is not a floor.",
        },
      ],
      parts: [
        {
          id: "words",
          title: "Starting points and two percentages",
          teach: [
            "Three starting points for a price. Cost-plus: the cost price plus a mark-up, the job-shop default. Market: what customers pay for similar parts. Value: what the part is worth to the customer.\n\nMind the words. A mark-up is a percentage on top of cost; a profit margin is profit as a share of the price. A 25% mark-up on €100 gives €125, a profit margin of 20%. Mixing the two up is a classic quoting mistake.",
          ],
          why: [
            "Mark-up and margin use different bases: cost for the one and price for the other. The same profit therefore gives a bigger percentage on cost than on price.",
          ],
          simpler: [
            "Think of a ruler with inches along the top edge and centimetres along the bottom edge. The length is the same, but the number you read depends on the scale you pick. The same profit gives a different percentage on cost than on price.",
          ],
          ask: [
            "r0",
          ],
        },
        {
          id: "floor",
          title: "The floor depends on the situation",
          teach: [
            "The price floor, the lowest price that still makes sense, depends on the situation. A one-off order on spare capacity: the variable cost, the costs that move with the extra units. Bottleneck full: variable cost plus the throughput the order pushes out, the opportunity cost. Repeat business for years: the full cost price plus a margin, or the fixed costs are never covered.\n\nSo “what is our lowest price?” always needs a second question: for which order, and on which capacity?",
          ],
          why: [
            "The lowest sensible price is the one that still leaves the plant better off than without the order. That depends on what the order really triggers and on what the capacity would otherwise earn.",
          ],
          simpler: [
            "Think of renting out skis. In a quiet week a low price beats skis standing idle, in the peak season the same skis could earn much more, and for a regular customer all year you must still cover the rental costs. The floor depends on the situation.",
          ],
          ask: [
            "r2",
            "r4",
          ],
        },
        {
          id: "target",
          title: "Target costing turns cost-plus around",
          teach: [
            "Target costing turns cost-plus around. Start from the price the market will pay, take off the profit margin you need, and what is left is the allowable cost: the most the part may cost to make.\n\nJapanese manufacturers, Toyota among them, are often credited with building this into product development; Robin Cooper and Regine Slagmulder described it in Target Costing and Value Engineering (1997). Brian Maskell and Bruce Baggaley count it as part of Lean accounting.",
          ],
          why: [
            "The customer decides the price, not the cost. Starting from what the market pays and subtracting the margin turns cost from an outcome into a target.",
          ],
          simpler: [
            "Think of planning a holiday. You start from the budget you can spend and choose the trip to fit it, instead of choosing the trip and then hoping the bill is affordable.",
          ],
          ask: [
            "r3",
          ],
        },
        {
          id: "gap",
          title: "Closing the gap early",
          model: { id: 'eng.cost.pricing.gap', after: 0 },
          teach: [
            "Example: the market pays €48 and the company needs a 15% profit margin on price, so the allowable cost is €40.80. The current estimate is €45, a gap of €4.20.\n\nThat gap becomes the target for design, process and suppliers, closed with value engineering (reviewing the drawing with the supplier to cut cost without losing function) and should-cost (your own bottom-up estimate of what the part ought to cost). Target costing works best early, while the drawing can still change.",
          ],
          why: [
            "A gap that is known early can be closed in the design, before tools and suppliers are fixed. Late in the process the same gap is expensive or impossible to close.",
          ],
          simpler: [
            "Think of packing a suitcase that is slightly too heavy for the airline limit. Taking out a book here and sandals there closes the gap easily at home. At the check-in desk the same gap becomes an expensive problem.",
          ],
          ask: [
            "r1",
          ],
        },
        {
          id: "practice",
          title: "In practice: quotes that go wrong",
          teach: [
            "What you see: quotes built cost-plus with the standard mark-up, then cut by sales until they win. Failure modes: cost-plus on inflated costs, which hands your waste to the customer; pricing every order at contribution until the fixed costs are never covered; margin and mark-up mixed up in one spreadsheet.\n\nExperts argue how far to follow the market when cost says no. A sharp question: “Is this the floor for this order, or for the plant?”",
          ],
          why: [
            "A fixed mark-up on a cost that includes waste passes the waste on in the price. When sales then cuts the price to win, the cut comes out of the margin.",
          ],
          simpler: [
            "Think of a garage that bills cost plus a percentage, where the cost includes a part that had to be reordered after a fitting mistake. The customer pays for the error, and the garage has no reason to avoid it.",
          ],
          example: {
            kind: "faded",
            text: "A maker of welded steel frames gets a request for quote: 2,000 frames a year, repeat business. The buyer hints that €95 per frame will win. Engineering’s estimate: steel €38; robot welding €30 (0.4 hours at €75 per hour), of which €6 is variable (wire, gas, energy); outside painting €9; plus 12% overhead on the total. The plant’s rule is a 20% mark-up. The robot cell has spare hours, and the company wants at least a 10% profit margin on price.",
            ask: "What price does cost-plus give, what is the allowable cost, and where is the floor?",
            reveal: "The cost price is about €86.24 (€77 plus 12% overhead). Cost-plus at 20% gives about €103.49, around 9% above the €95 that wins.\n\nThe allowable cost is €85.50, the €95 less a 10% margin, so the gap is only €0.74 per frame: one shorter weld seam or a cheaper paint spec could close it.\n\nThe floor for a one-off on spare hours would be the variable cost, about €53. But this is repeat business for years, so the price must cover the full cost. Quote €95 with a value-engineering proposal, not €103.",
          },
          ask: [
            "r5",
          ],
        },
      ],
      said: "What engineers say: “Our mark-up says a hundred and three. The market says ninety-five. Find me seventy-four cents, not a new price list.”",
      recall: [
        {
          q: "Sales says: “We want a 25% margin, so we add 25% to the cost price.” What is wrong with that?",
          options: [
            "Nothing, as a 25% margin is 25% of the cost price",
            "The margin on the price is then below 25%",
            "The quote gets too high, as margin is about cost",
            "The margin on the price is then above 25%",
          ],
          answer: "The margin on the price is then below 25%",
          why: "Take a cost price of €100. With 25% added you ask €125, and the profit is €25. That is 25 out of 125, so 20% of the price. So always say what a percentage is of: of the cost or of the price.",
        },
        {
          q: "A new product may cost no more than the market price minus the margin wanted. The cost estimate is above that. What is that gap for the team?",
          options: [
            "A reason to raise the price by the size of the gap",
            "The profit margin that the product earns",
            "Extra overhead to be spread over other products",
            "The target for design, process and suppliers to close",
          ],
          answer: "The target for design, process and suppliers to close",
          why: "The market sets the price, so the gap has to be closed on the cost side, through design, process and suppliers.",
        },
        {
          q: "A machine is full all week with orders that pay well. A new order comes in that has to go on the same machine. What must the price of that order cover at least?",
          options: [
            "Its material and other extra costs, plus what the displaced work earns",
            "Its material and other extra costs, as you pay the rent anyway",
            "What other factories ask for such a part, whatever it costs you",
            "Its share of the fixed costs in the factory, plus the usual profit mark-up",
          ],
          answer: "Its material and other extra costs, plus what the displaced work earns",
          why: "For each minute on the new order you drop a minute of well-paid work. If the price does not cover that, you earn less than without the order. Covering just the extra costs is enough when the machine has time to spare.",
        },
        {
          hint: 'In this market you cannot ask more than others do. What does that mean for the order in which you work out price and cost?',
          q: "A team is designing a new product for a market where the price is already roughly fixed. It uses target costing: designing towards a target for the cost. Where does that calculation start?",
          options: [
            "From the cost price, with the usual mark-up on top",
            "From the lowest quote a competitor has given",
            "From the market price, minus the margin you need",
            "From the variable cost, since fixed costs are there anyway",
          ],
          answer: "From the market price, minus the margin you need",
          why: "Here the customer sets the price, so the cost has to adapt. What is left after the margin is what the product may cost. The team designs towards that. If you start from your own cost, you may end up at a price nobody pays.",
        },
        {
          q: "A factory sets the lowest price per order that still makes sense. What must the price cover at least in each of these situations?",
          kind: "match",
          pairs: [
            [
              "A one-off order while machines stand idle",
              "The material and the other extra costs of the order",
            ],
            [
              "An order on a machine that is already full",
              "Those extra costs, plus what the displaced work would have earned",
            ],
            [
              "Work that keeps coming back for years",
              "All costs, including rent and salaries, plus profit",
            ],
          ],
          why: "If the machine is idle, anything above the extra costs is profit. If it is full, you lose other work and this order has to make up for that. In the long run someone has to pay the rent, and that is this recurring work.",
        },
        {
          q: "You look at how a plant makes its quotes. Which of these are classic mistakes? Select all that apply.",
          kind: "all",
          options: [
            "Using cost-plus on costs that include waste",
            "Starting from the market price and subtracting the margin",
            "Mixing up mark-up and margin in one spreadsheet",
            "Asking which order and which capacity the lowest price is for",
            "Taking so many cheap orders that fixed costs are not covered",
          ],
          answers: [
            "Using cost-plus on costs that include waste",
            "Mixing up mark-up and margin in one spreadsheet",
            "Taking so many cheap orders that fixed costs are not covered",
          ],
          why: "If you add profit on top of waste, you make the customer pay for the plant’s mistakes, and he goes elsewhere. A cheap order now and then is fine, but someone has to bring in the rent. Starting from the market and asking what the lowest price (the floor) is for are good habits.",
        },
      ],
      situation: {
        scene: "You’re at a sheet-metal plant. Sales has lost five big quotes in a row. The commercial director wants to cut the standard mark-up from 20% to 12% across the board; the controller fears the fixed costs won’t be covered.",
        ask: "What do you ask to move the debate forward?",
        model: "Do we know the market prices for the lost quotes, so we can work out the allowable cost per part? Where is our cost estimate above it, and by how much: material, machine time, setups? Is our hour rate based on realistic hours? For repeat work we need the full cost covered; for one-offs on spare capacity a lower floor can make sense. So let’s look part by part instead of one new mark-up for everything.",
        rubric: [
          "Starts from market prices and the allowable cost",
          "Asks where the cost estimate exceeds it, line by line",
          "Separates repeat business from one-off orders on spare capacity",
        ],
      },
      sayIt: "Explain to a commercial director in 60 seconds the difference between a mark-up and a margin, and why the price floor depends on the order.",
      terms: [
        {
          term: "Mark-up",
          def: "A percentage added on top of the cost price to set a price.",
        },
        {
          term: "Profit margin",
          def: "Profit as a share of the selling price.",
        },
        {
          term: "Price floor",
          def: "The lowest price that still makes sense for a given order and capacity situation.",
        },
        {
          term: "Target costing",
          def: "Starting from the market price, minus the required margin, to set the cost a product may have.",
        },
        {
          term: "Allowable cost",
          def: "Market price minus the required profit margin: the most a part may cost to make.",
        },
      ],
    },
    {
      id: "eng.cost.profitability",
      gist: "Rank customers and products by profit after the costs they cause (cost-to-serve); dropping one saves only the avoidable costs, not the allocated overhead.",
      title: "Which products and customers really earn",
      pre: [
        {
          q: "On paper a product makes a loss, because it also carries part of the rent and salaries. Without that part it leaves €40,000 a year. The rent and salaries stay if the product stops, and no other work comes in. What does stopping do?",
          options: [
            "Profit rises, as the loss on paper disappears",
            "Profit stays the same, as it is a loss on paper",
            "Profit falls by €40,000, as you lose that and the rent stays",
            "Profit rises, as the factory is easier to plan afterwards",
          ],
          answer: "Profit falls by €40,000, as you lose that and the rent stays",
          why: "The product was helping to pay the rent. If it stops, its share lands on the other products, which then look worse. What is left after material and other costs per unit is called the contribution margin.",
        },
      ],
      parts: [
        {
          id: "whale",
          title: "The whale curve of profit",
          teach: [
            "Rank customers by profit after all the costs they cause, plot the cumulative profit, and you often get a whale curve: it climbs well above 100% of total profit and then sinks back. Robert Kaplan and V.G. Narayanan (2001) report that the most profitable customers can earn well over 100% of total profit, while the least profitable lose much of it again.\n\nThose are their case figures, not a law, but the shape shows up in many plants.",
          ],
          why: [
            "A whale curve adds up profit from the best customer downwards, so the best customers push the total above 100% and the loss-makers pull it back to the real total.",
          ],
          simpler: [
            "Think of a bank statement over a month. The salary lifts the balance far above where it started, and then the bills pull it back down. The highest point sits above the end result, and that is the shape of the curve.",
          ],
          ask: [
            "r2",
          ],
        },
        {
          id: "cts",
          title: "Cost-to-serve behind the price",
          model: { id: 'eng.cost.profitability.cts', after: 0 },
          teach: [
            "The difference sits in cost-to-serve: what a customer costs beyond the product itself. Small orders and extra setups, rush orders, special packaging, many deliveries, engineering changes, returns, long payment terms.\n\nTime-driven ABC prices the minutes a customer takes: minutes per order, per delivery, per change, times the cost per minute of capacity. Two customers buying the same part at the same price can differ hugely in profit.",
          ],
          why: [
            "Customers differ in what they make you do, not only in what they buy. Cost-to-serve makes that extra effort visible, so equal prices can hide very different profits.",
          ],
          simpler: [
            "Think of a florist who delivers bouquets. The flowers cost the same for every customer, but the customer who wants gift wrapping, a handwritten card and an evening delivery costs far more to serve.",
          ],
          ask: [
            "r0",
          ],
        },
        {
          id: "avoid",
          title: "What really disappears when you stop",
          teach: [
            "Before dropping a product or customer, ask what really disappears. Avoidable costs go: the variable costs, plus direct fixed costs that exist only for this product, such as a dedicated tool, a dedicated planner or a leased machine.\n\nAllocated overhead stays and moves to the rest, as it does when you weigh making against buying. Contribution minus direct fixed costs is what you lose by stopping. A product that “loses” money on full cost can still earn that.",
          ],
          why: [
            "Only costs that really stop when the product stops are a saving. Allocated overhead is spread by a key, so it stays and lands on the other products.",
          ],
          simpler: [
            "Think of leaving a shared student flat. Your own food stops being bought, but the rent stays and the housemates must now cover your share. Only what truly goes away counts as a saving.",
          ],
          ask: [
            "r1",
            "r5",
          ],
        },
        {
          id: "change",
          title: "Change the way you serve",
          teach: [
            "Often the better move is to change how you serve: a minimum order quantity, a surcharge for rush orders, a price per delivery, call-offs instead of many small orders, or a standard variant.\n\nLean can lower cost-to-serve itself: SMED, the method of shortening setups, makes small batches cheaper. And remember that ABC rates are capacity costs: fewer setups only save cash if setter hours, overtime or temps actually go.",
          ],
          why: [
            "Changing the order pattern lowers the cost-to-serve and keeps the contribution, while dropping the customer gives that contribution up.",
          ],
          simpler: [
            "Think of an online order where delivery is free above a set amount. People add small items to reach it, so the parcels get bigger and the number of deliveries falls. The serving changed, and nobody was sent away.",
          ],
          ask: [
            "r4",
          ],
        },
        {
          id: "practice",
          title: "In practice: ranking customers",
          teach: [
            "What you see: sales defends every customer, finance shows a ranking nobody trusts. Make it a joint study, once or twice a year, not a monthly report.\n\nExperts argue: Lean accountants such as Maskell warn that product and customer cost allocations drive bad decisions and prefer value stream views; ABC people say you can’t manage what you don’t see. A sharp question: “If this customer left tomorrow, which costs would we stop paying within a year?”",
          ],
          why: [
            "Allocations can mislead decisions, so a ranking only helps when sales and finance study it together and ask which costs really go.",
          ],
          simpler: [
            "Think of the treasurer of a chess club who sees that some members never pay on time. Defending each member in the meeting does not help, and neither does a monthly list of culprits. A calm yearly look at what members really cost works better.",
          ],
          example: {
            kind: "faded",
            text: "A plastics moulder, a plant that injection-moulds plastic parts, ranks its 40 customers. Customer K: revenue €400,000 a year, variable costs €250,000. On full cost price, K shows a loss. A time-driven ABC study adds K’s cost-to-serve: 260 small orders a year, each needing a setup costed at €180; 50 rush deliveries at €120 each; special packaging handling of €12,000 a year.",
            ask: "What does K earn after cost-to-serve, and what would you propose?",
            reveal: "The contribution is €150,000, and the cost-to-serve adds up to €64,800: €46,800 of setups, €6,000 of rush deliveries and €12,000 of packaging. After cost-to-serve K still earns €85,200 a year.\n\nSo K is not a loss-maker; dropping it would cost the plant money. But K is expensive to serve. Propose call-offs of bigger lots and a rush surcharge. Halving the orders frees 130 setups, €23,400 of setter capacity, which is only cash if it cuts overtime or lets the plant take on other work.",
          },
          ask: [
            "r3",
          ],
        },
      ],
      said: "What engineers say: “K isn’t losing us money, it’s costing us setups. Fix the order pattern before anyone talks about dropping the customer.”",
      recall: [
        {
          q: "From one customer €90,000 a year is left after material and other costs per unit. Serving him takes €54,000 of extra work: rush jobs, phone calls, small deliveries. What does that say about this customer?",
          options: [
            "The serving does not count, as you pay those people anyway",
            "He earns almost nothing, as his revenue goes on extra work",
            "He earns €144,000, as extra work is extra income too",
            "He still earns €36,000, but costs much of what he brings in",
          ],
          answer: "He still earns €36,000, but costs much of what he brings in",
          why: "You take the €54,000 off what is left, not off the revenue. So the customer pays, but more than half goes on serving him. Larger deliveries or a surcharge for rush jobs would improve that. These costs are called the cost-to-serve.",
        },
        {
          q: "A product line has €120,000 a year left after material. Its own planner and tooling cost €70,000; those stop with the line. The line also carries €90,000 of rent and office costs. What does someone say who works out stopping wrongly?",
          options: [
            "“We lose the €120,000, but save the planner and the tooling.”",
            "“The €90,000 for rent and office lands on the other lines.”",
            "“We lose less than €120,000, as some costs go away too.”",
            "“The €90,000 for rent and office goes away, so profit rises.”",
          ],
          answer: "“The €90,000 for rent and office goes away, so profit rises.”",
          why: "You pay the rent without this line too. Stopping costs €120,000 and saves €70,000, so profit falls by €50,000. On paper the line made a loss of €40,000, and that makes stopping look attractive.",
        },
        {
          hint: 'The curve adds up profit one customer at a time. Is that line bound to keep rising to the very end?',
          q: "A sales manager says that his customers all make money. You put them in a row, from most to least profitable, and add up their profit one by one. How does the line in that graph usually run?",
          options: [
            "It rises evenly, in step with the revenue of the customers",
            "It rises in equal steps, right up to the last customer",
            "It rises above the final profit and drops at the last customers",
            "It drops first because of the big customers and then rises",
          ],
          answer: "It rises above the final profit and drops at the last customers",
          why: "The factory loses money on the last customers, for instance through many rush jobs or small orders. So without them the profit would be higher than it is now. The line looks like the back of a whale, which is why it is called the whale curve.",
        },
        {
          kind: "best",
          q: "A customer buys a good product, but in small batches and with many rush orders. After that extra work you hardly earn anything on him. He has never heard what his ordering costs. What is the best first step?",
          options: [
            "Agreeing on larger batches or a rush surcharge",
            "Not renewing the customer's contract when it ends",
            "Raising his prices by a fixed percentage",
            "Appointing a fixed employee for his rush orders",
          ],
          answer: "Agreeing on larger batches or a rush surcharge",
          close: "Not renewing the customer's contract when it ends",
          why: "The extra work comes from the small batches and the rush, so that is what you talk about. He knows nothing yet, so he may adapt right away. Not renewing fits if he does not want to change anything and you lose money on him. A general price rise also hits what goes well.",
        },
        {
          q: "Some customers take a lot of work to serve (cost-to-serve). Which agreement tackles which cause?",
          kind: "match",
          pairs: [
            [
              "Many small orders",
              "Call-offs or a minimum order quantity",
            ],
            [
              "Rush orders",
              "A surcharge",
            ],
            [
              "Many deliveries",
              "A price per delivery",
            ],
          ],
          why: "That way the customer pays for the work he causes, or starts ordering differently. Both are fine. With one large order that he calls off in parts, you set up only once. A general price increase would hit the easy customers too.",
        },
        {
          q: "A plant stops a product that seems to make a loss. Which costs then really disappear? Select all that apply.",
          kind: "all",
          options: [
            "The material and the energy for this product",
            "The part of the director’s salary charged to this product",
            "The lease of a machine that is there just for this product",
            "The overhead shown with this product in the ranking",
            "The cost of departments that work for several products",
            "The planner who was appointed for this product",
          ],
          answers: [
            "The material and the energy for this product",
            "The lease of a machine that is there just for this product",
            "The planner who was appointed for this product",
          ],
          why: "Ask of each item: will someone get one bill less? With material, the lease and the planner, yes. The director and the shared departments cost just as much. Their cost moves to the other products, which then suddenly seem to make a loss too.",
        },
      ],
      situation: {
        scene: "You’re at an electronics assembly plant. A board member has seen an ABC ranking and wants to drop the 15 “loss-making” customers, about 12% of revenue. The controller made the ranking and has doubts about it.",
        ask: "What do you ask before anyone sends a letter?",
        model: "What does each of these customers earn on contribution, before allocated costs? Which costs would really disappear if they left: direct fixed costs, setups that cut overtime, or only allocated overhead that moves to the others? What drives their cost-to-serve, such as small orders, rush and changes, and can we change that pattern with order sizes or surcharges first? And which of them are growing or strategic? Then we decide per customer.",
        rubric: [
          "Asks for contribution before allocated costs",
          "Separates avoidable from allocated costs",
          "Looks at changing the cost-to-serve before dropping customers",
        ],
      },
      sayIt: "Explain to a board member in 60 seconds why a customer at the bottom of a profit ranking is not automatically one to drop.",
      terms: [
        {
          term: "Whale curve",
          def: "Cumulative profit by customer or product, ranked best first: it rises above 100% of total profit, then sinks back.",
        },
        {
          term: "Cost-to-serve",
          def: "What a customer costs beyond the product: orders, setups, rush, deliveries, changes, returns.",
        },
        {
          term: "Avoidable cost",
          def: "A cost that disappears if you stop a product or customer.",
        },
        {
          term: "Direct fixed costs",
          def: "Fixed costs that exist only for one product or customer, such as a dedicated tool or planner.",
        },
        {
          term: "Minimum order quantity",
          def: "The smallest order a supplier accepts, to keep setups and handling per part in check.",
        },
      ],
    },
    {
      id: "eng.cost.cashflow",
      gist: "Depreciation is a cost, not cash; an investment case counts only the money that really moves in and out of the bank.",
      title: "Cash, profit and capex",
      pre: [
        {
          q: "A plant buys a €500,000 machine with a 10-year life and pays on delivery. How much cash leaves the bank for it in the year of purchase?",
          options: [
            "€500,000, the full price",
            "€50,000, one year of depreciation",
            "Nothing until the machine is in use",
            "€250,000, half in the first year",
          ],
          answer: "€500,000, the full price",
          why: "The whole price is paid at once. Depreciation spreads the cost in the profit and loss account over ten years, but the cash is gone on day one.",
        },
      ],
      parts: [
        {
          id: "plvscash",
          title: "Profit versus cash",
          teach: [
            "Profit and cash are not the same. The profit and loss account (P&L) shows revenue minus costs for a period, as the accountants book them. Cash flow is the money that actually goes in and out of the bank.\n\nThey differ mainly in timing. A machine is paid at once but booked as cost over years; material is paid when it is bought but booked as cost when the product is sold.",
          ],
          why: [
            "Accounting books a cost when it belongs to a period, while the bank moves when money is paid. The two follow different clocks, so profit and cash differ in timing.",
          ],
          simpler: [
            "Think of a freelancer who sends the invoice in March and is paid in May. The work is booked when it is done, but the money arrives later. The books and the bank account tell the same story at different moments.",
          ],
          ask: [
            "r1",
          ],
        },
        {
          id: "capexopex",
          title: "Capex and opex",
          teach: [
            "Capex, capital expenditure, is money spent once on assets used for years: machines, buildings, a robot cell. It goes onto the balance sheet, the overview of what the company owns and owes, and is then depreciated: written off as cost, year by year, over its life.\n\nOpex, operating expenditure, is running cost in the P&L straight away: wages, energy, maintenance, rent, software subscriptions. Capex approval runs through gates, decision points where a proposal must be approved before money is released.",
          ],
          why: [
            "Spending on things that last is spread as cost over the years, while running costs hit the P&L at once. That is why capex and opex are handled in different ways.",
          ],
          simpler: [
            "Think of a sewing machine and a spool of thread. The machine is paid in full and serves for years, while the thread runs out and is replaced again and again. The machine counts as something you own, the thread as a running expense.",
          ],
          ask: [
            "r2",
          ],
        },
        {
          id: "depr",
          title: "Depreciation is a cost, not cash",
          teach: [
            "Depreciation is a cost, not cash: the cash left on the day you paid. A €500,000 machine with a 10-year life and no residual value costs €50,000 a year in the P&L, and €500,000 in cash in year zero.\n\nSo an investment case counts cash: the purchase when you pay it, then the yearly cash savings. Depreciation only matters for cash through tax, because it lowers taxable profit.",
          ],
          why: [
            "Depreciation only spreads a payment that has already left the bank, so it is a cost without new cash. An investment case therefore follows cash, with depreciation entering only through tax.",
          ],
          simpler: [
            "Think of hiking boots. You pay the full price on the day you buy them, but they wear out slowly over many trips. The cost per trip describes the wear, while the money already left your wallet long ago.",
          ],
          ask: [
            "r0",
          ],
        },
        {
          id: "sunk",
          title: "Sunk cost and book value",
          teach: [
            "Sunk cost is money already spent that no decision can bring back: last year’s study, a machine bought three years ago. It does not count in a decision about the future.\n\nThe same holds for book value, what an old machine is still worth in the accounts. Scrapping it gives a one-off loss on paper, but no cash goes out; if anything, the loss lowers taxable profit. What counts is the cash from now on, and what the old machine could still be sold for.",
          ],
          why: [
            "Money already spent is the same whatever you now decide, so it cannot tip the choice. Only the cash from now on differs between the options.",
          ],
          simpler: [
            "Think of a novel that you paid for and do not enjoy. The money is gone whether you keep reading or not. Better to decide whether the coming evenings are worth spending on it.",
          ],
          ask: [
            "r3",
            "r5",
          ],
        },
        {
          id: "practice",
          title: "In practice: whose budget is it",
          teach: [
            "What you hear: “it’s not in the budget”, often meaning the capex budget is used up, while an opex route such as leasing might still be possible, or the other way round. Ask which budget.\n\nFailure modes: counting the depreciation of a machine you stop using as a saving; arguing that money already spent must not be “wasted”. A sharp question: “Is this cash leaving the bank, or a cost in the P&L, and in which year?”",
          ],
          why: [
            "A budget label decides whether money may be spent, whatever the project is worth. Asking which budget keeps the argument from happening in the wrong place.",
          ],
          simpler: [
            "Think of cash envelopes for the household budget. When the envelope for food is empty, people say there is no budget, yet the envelope for repairs may still hold money. The right question is which envelope the money comes from.",
          ],
          example: {
            kind: "worked",
            text: "A food plant replaces an old air compressor with an efficient one: €120,000, a life of 10 years, no residual value. It saves €30,000 a year on electricity.\n\nP&L, each year: €30,000 lower energy cost and €12,000 of depreciation, so profit rises by €18,000 a year.\n\nCash: −€120,000 in year zero, then +€30,000 each year. After four years the cash is back.\n\nOver the full 10 years both views add up to the same €180,000. Only the timing differs: the cash goes out first and comes back over four years, while profit rises evenly from year one. The old compressor’s remaining book value is sunk cost: it doesn’t change the decision.",
          },
          ask: [
            "r4",
            "r6",
          ],
        },
      ],
      said: "What a controller says: “Depreciation isn’t money going out. Show me the cash, year by year, and when it starts.”",
      recall: [
        {
          q: "A new machine will be depreciated over ten years. You work out whether it is worth its money. How do you handle that depreciation?",
          options: [
            "As cash going out yearly during the machine’s life",
            "As a saving the machine brings, next to the energy saved",
            "As spending in the later years, because the machine loses its value then",
            "Not as cash: it matters only through the tax it lowers",
          ],
          answer: "Not as cash: it matters only through the tax it lowers",
          why: "You pay for the machine once, when you buy it. The accountant spreads that amount over ten years, but no more money leaves. If you count depreciation as spending too, you pay twice. It does lower the profit on paper, and so the tax.",
        },
        {
          q: "In March a factory buys and pays for material for a product it sells in June. What do you see in March at the bank, and what in the profit and loss overview?",
          options: [
            "The money has left the bank, but the cost only counts in June",
            "The money has left the bank, and the cost counts in March too",
            "The money is still in the bank, but the cost already counts",
            "The money is still in the bank, and the cost does not count yet",
          ],
          answer: "The money has left the bank, but the cost only counts in June",
          why: "The bookkeeper puts costs in the same month as the income that goes with them. Until June the material is an asset: it is in stock. That is why a factory can make a profit and still have too little money in the bank.",
        },
        {
          hint: 'Think of your own money: which spending is used up once paid, and which leaves you with a thing you own?',
          q: "A factory has two budgets: one for running costs (opex) and one for things it buys and owns for years (capex). Which expense belongs in the second budget?",
          options: [
            "The power for the paint line, € 300,000 a year",
            "A subscription to software, signed for five years",
            "The wages of three technicians with a permanent contract",
            "A laser cutter of € 40,000, paid for in one go",
          ],
          answer: "A laser cutter of € 40,000, paid for in one go",
          why: "After that the laser cutter belongs to the factory, which uses it for years. Power, wages and a subscription are gone as soon as you have used them, even if the amount is large or the contract is long. That is why a machine usually needs a separate decision by management.",
        },
        {
          q: "Last year €150,000 was spent on a study for a new line. Now management decides whether to go ahead. How does the €150,000 count?",
          options: [
            "As part of the investment, since the line needs it",
            "As a cost to recover first, before any saving counts",
            "Not at all: it is spent whatever you decide now",
            "Half, as the study is still partly useful",
          ],
          answer: "Not at all: it is spent whatever you decide now",
          why: "It is sunk cost: no decision can bring it back, so only future cash counts.",
        },
        {
          q: "A team discusses whether to replace an old machine by a new one. Which of these are thinking errors? Select all that apply.",
          kind: "all",
          options: [
            "Asking whether an amount really leaves the bank or is a cost on paper",
            "Counting the depreciation of the old machine as a saving",
            "Keeping the old one because a lot of money was put into it last year",
            "Looking at what the old machine could still be sold for",
            "Treating a scrapping loss on paper as cash that goes out",
            "Accepting “there is no budget” without asking which budget",
          ],
          answers: [
            "Counting the depreciation of the old machine as a saving",
            "Keeping the old one because a lot of money was put into it last year",
            "Treating a scrapping loss on paper as cash that goes out",
            "Accepting “there is no budget” without asking which budget",
          ],
          why: "Depreciation is not money you will have left, and no choice brings back the money from last year. A loss on paper costs nothing extra either. And often just one budget is empty. The other two questions do help.",
        },
        {
          q: "A factory decides whether to buy a machine. How do these three things count?",
          kind: "match",
          pairs: [
            [
              "The price of the machine, to be paid on delivery",
              "The money leaves the bank at once",
            ],
            [
              "The depreciation of that machine in the years after",
              "Costs on paper each year, but no more money goes out",
            ],
            [
              "A study of the machine, paid for last year",
              "Does not count, as no choice brings that money back",
            ],
          ],
          why: "You pay for the machine once. The bookkeeper then spreads that amount over the years, so each year carries a part. The study has been paid for, whether you buy or not: that is called sunk cost.",
        },
        {
          q: "A factory has no money left for investments this year. A supplier offers a machine on a lease: a fixed amount a year for five years. What does that change for the factory?",
          options: [
            "Nothing, as it still pays for the machine in one go",
            "The machine costs it no more money, as it is not the owner",
            "It pays for the machine in parts, but is tied to it for years",
            "It need not earn the machine back, as it is rented",
          ],
          answer: "It pays for the machine in parts, but is tied to it for years",
          why: "No large amount goes out now, but the saving has to bring in the lease amount each year. Ask the finance department which budget that comes from. Under the international rules (IFRS 16) most leases also simply go on the balance sheet as a debt.",
        },
      ],
      situation: {
        scene: "You’re at a packaging plant. Your Lean team proposes to scrap an old labelling machine and move its work to a newer one with spare capacity. The plant manager objects: “That machine still has €60,000 of book value. Scrapping it costs us €60,000.”",
        ask: "How do you answer?",
        model: "The €60,000 was paid years ago; it is sunk cost. Scrapping gives a one-off loss on paper, but no cash goes out. What counts is the cash from now on: the maintenance, energy and floor space we stop paying for the old machine, what we can sell it for, and any extra cost on the newer one. Let’s put those in a small cash table with the controller, so the decision rests on future cash, not on book value.",
        rubric: [
          "Names the book value as sunk cost: a paper loss, not cash",
          "Points to the future cash: running costs saved, sale value, extra costs",
          "Proposes to check the cash table with the controller",
        ],
      },
      sayIt: "Explain to a plant manager in 60 seconds why depreciation and book value are not cash, and what counts instead.",
      terms: [
        {
          term: "Profit and loss account",
          def: "The overview of revenue minus costs for a period, as booked by the accountants (P&L).",
        },
        {
          term: "Cash flow",
          def: "The money that actually goes in and out of the bank in a period.",
        },
        {
          term: "Capex",
          def: "Capital expenditure: money spent on assets used for years, such as machines and buildings.",
        },
        {
          term: "Balance sheet",
          def: "The overview of what a company owns and owes at one moment, including machines and stock.",
        },
        {
          term: "Opex",
          def: "Operating expenditure: day-to-day costs, booked in the year they occur.",
        },
        {
          term: "Sunk cost",
          def: "Money already spent that no decision can bring back; it does not count in future decisions.",
        },
      ],
    },
    {
      id: "eng.cost.capex",
      gist: "Payback is investment divided by yearly cash saving; NPV brings future money back to today, and above zero the project beats the required return.",
      title: "Payback, NPV and the investment case",
      pre: [
        {
          q: "Two projects cost the same and both pay back in three years. “Then it does not matter which one we choose”, says the director. What do you find out first?",
          options: [
            "How much each project saves per year in those three years",
            "How long each project goes on saving money after that",
            "Which project can start the soonest next year",
            "Which project has the most support on the shop floor",
          ],
          answer: "How long each project goes on saving money after that",
          why: "Payback time stops counting as soon as the money is back. If one project goes on saving for seven years and the other saves nothing more, the first is far better, while the figure is the same. In the first three years they save the same in total; you already know that.",
        },
      ],
      parts: [
        {
          id: "payback",
          title: "Payback time and the blind spot",
          model: { id: 'eng.cost.capex.payback', after: 0 },
          teach: [
            "Payback time = investment / yearly cash saving.\n\nIt is simple and widely used: plants often want improvement projects to pay back within roughly 2 to 3 years. It ignores what happens after payback and when the money comes, so it favours quick wins over long-lived assets.",
          ],
          why: [
            "Payback divides the investment by the yearly saving, so it only says how fast the money returns. It ignores what comes after, so it favours quick wins over long-lived assets.",
          ],
          simpler: [
            "Think of buying a lawnmower instead of hiring a gardener. The mower pays for itself when the money not paid to the gardener has added up to its price. The measure says nothing about how long the mower still runs after that.",
          ],
          ask: [
            "r0",
          ],
        },
        {
          id: "npv",
          title: "Net present value and IRR",
          model: { id: 'eng.cost.capex.npv', after: 0 },
          teach: [
            "Net present value (NPV) brings every future cash flow back to today with a discount rate r, the company’s required rate of return (often somewhere between 6 and 12% a year), and subtracts the investment. Money due in two years at 10% is worth about 83% of its face value today. An NPV above zero means the project earns more than the required rate.\n\nThe internal rate of return (IRR) is the rate at which the NPV is exactly zero.",
          ],
          why: [
            "Money later is worth less than money now, because money now can earn a return. Discounting at the required rate makes cash from different years comparable.",
          ],
          simpler: [
            "Think of a savings account that pays interest. Money you get next year is worth less than money in your hand now, because the money in your hand could already be earning interest. Discounting turns future money into today’s money.",
          ],
          ask: [
            "r1",
            "r3",
          ],
        },
        {
          id: "cash",
          title: "Count cash, not accounting cost",
          teach: [
            "Count cash, not accounting cost: depreciation only spreads a payment that is already made. A saving only counts if money actually stops going out or new money comes in: fewer temporary staff, less overtime, less material or energy, extra sales. “We free up half a person” saves nothing unless someone leaves, fills a vacancy or stops working overtime.\n\nInclude new costs too: maintenance, software licences, training, energy for the new equipment.",
          ],
          why: [
            "A saving is real only when money stops going out or new money comes in. Freed time that nobody is paid less for changes nothing at the bank.",
          ],
          simpler: [
            "Think of a dishwasher that saves some minutes at home. Nobody pays you for those minutes, so the household bills stay the same. A saving only exists when the bills really shrink.",
          ],
          ask: [
            "r2",
          ],
        },
        {
          id: "test",
          title: "Test questions and sensitivity",
          teach: [
            "Questions that test a case: where does each saving land in the accounts? What volume is it based on? What happens if savings come in at 70%, or six months late? What is the life of the asset, and is there a residual value?\n\nA sensitivity analysis, a small table that recalculates the case when the two or three biggest assumptions change, says more than one precise NPV.",
          ],
          why: [
            "A case rests on a few uncertain assumptions. Recalculating with those changed shows which ones decide the outcome.",
          ],
          simpler: [
            "Think of a forecast for a picnic. You do not rely on the sunniest prediction; you check what happens with rain, or with guests arriving late. Such a small table of outcomes says more than a confident forecast.",
          ],
          ask: [
            "r5",
          ],
        },
        {
          id: "practice",
          title: "In practice: the payback slide",
          teach: [
            "What you see: a capex request, a request for money to spend once on equipment, with a payback slide on top. Failure modes: freed hours counted as cash, no ramp-up, the best year’s volume, and new running costs left out.\n\nExperts argue: finance prefers NPV; payback is crude but robust when forecasts are shaky; IRR can mislead when projects differ much in size or timing. A sharp question: “Which line, coming in at half, would kill this case?”",
          ],
          why: [
            "Optimistic requests leave out costs and ramp-up, so a few direct questions expose the weakest line before the money is spent.",
          ],
          simpler: [
            "Think of a business plan for a new restaurant built on the busiest summer ever. The investor asks what happens in a normal season and which costs are missing. The same honest questions protect a capex request.",
          ],
          example: {
            kind: "worked",
            text: "A camera inspection system costs €240,000 installed. The case claims it replaces 2 visual inspectors per shift on 2 shifts: 4 people at €55,000 = €220,000 a year, minus €20,000 a year for maintenance and software, so a payback of 1.2 years. Life 8 years, required rate 8%.\n\nTest the saving first. Will four people actually leave or fill vacancies, or be “redeployed” and stay on the payroll?\n\nSuppose that with the €240,000 camera system only two of the four inspectors leave. Then the saving is €90,000 a year after maintenance and software: payback 2.7 years. Discounted at 8% over 8 years, that is worth about €517,000 today against €240,000 paid, so the NPV is about €277,000: still clearly positive.\n\nAdd the ramp-up: camera systems rarely catch every defect type in the first months, so inspectors stay longer. Present the case at both levels, so the decision doesn’t hang on one optimistic line.",
            split: "Suppose that with the €240,000 camera system only two of the four inspectors leave.",
          },
          ask: [
            "r4",
          ],
        },
      ],
      said: "What engineers say: “It pays back in one point two years if four people leave. Who’s leaving? Name them, or we halve the saving.”",
      recall: [
        {
          q: "A request for a new kind of seal shows one figure, its payback time. The supplier says the seal will wear out sooner than that. What do you make of the request?",
          options: [
            "Weak, as the saving stops before the money spent is back",
            "Sound, as payback already allows for how long a seal lasts",
            "Sound, as the write-off still brings the money back",
            "Weak, as payback leaves out the savings of the later years",
          ],
          answer: "Weak, as the saving stops before the money spent is back",
          hint: "Follow the saving from the day the seal goes in until it is worn out.",
          why: "Payback time says when the money would be back if the saving kept coming. A worn-out seal saves nothing more, so the rest of the money spent never returns. Set the life of an asset beside its payback time.",
        },
        {
          q: "You will receive €10,000 two years from now. The required rate is 10% a year. What is that worth today?",
          options: [
            "More than €10,000, as it grows 10% a year while you wait",
            "About 80% of the amount, as 10% a year is simply taken off twice",
            "About 83% of the amount, divided by 1.10 per year of waiting",
            "The full amount, as you know it will arrive",
          ],
          answer: "About 83% of the amount, divided by 1.10 per year of waiting",
          why: "Check it: €8,300 that earns 10% a year from now is about €10,000 in two years. Taking 10% of the full amount off twice is slightly too strict, because the second year is about a smaller amount.",
        },
        {
          hint: 'Follow the money: what will the plant pay less next month than it does now?',
          q: "An investment proposal says: “Half a job’s worth of work is freed per shift.” When does the plant really have money left over from that?",
          options: [
            "Always: freed time is worth its hourly rate in money",
            "Only if paid hours drop: someone leaves or overtime stops",
            "Only if the person works in production, not in an office job",
            "Only once the project has been approved by the board",
          ],
          answer: "Only if paid hours drop: someone leaves or overtime stops",
          why: "If someone has a quieter day, they still get the same wage at the end of the month. Only when fewer hours are paid is money left over. That can also happen if they fill a vacancy, because then you need not hire anyone.",
        },
        {
          q: "A company wants a return of 8% a year. It uses that 8% to count all savings of a project back to today and takes off the investment. The result is above zero. What does the company know now?",
          options: [
            "The project has paid for itself within eight years",
            "The project earns more than the return it wants",
            "The project can no longer disappoint at this return",
            "The project saves the full amount from the first year",
          ],
          answer: "The project earns more than the return it wants",
          why: "The required 8% is already in the counting back. What is still left is extra. The result is called the net present value (NPV). It does rest on estimates: if the saving disappoints, it can still fall below zero.",
        },
        {
          q: "A team asks for money for a new machine and shows what it will bring in. Which of these make the proposal look better than it is? Select all that apply.",
          kind: "all",
          options: [
            "Freed hours counted as a cash saving",
            "Listing maintenance and licences of the new equipment",
            "Using the best year’s volume for the whole life",
            "Starting at full savings, with no ramp-up",
            "Showing a table of what happens if things turn out worse",
            "Leaving new running costs out of the case",
          ],
          answers: [
            "Freed hours counted as a cash saving",
            "Using the best year’s volume for the whole life",
            "Starting at full savings, with no ramp-up",
            "Leaving new running costs out of the case",
          ],
          why: "A new machine rarely runs well in the first months, and a top year does not come back each year. Freed hours are money only when less wage is paid. Including maintenance and showing what happens with setbacks makes a proposal more honest.",
        },
        {
          q: "The proposal for a new machine contains three figures. What does each figure say?",
          kind: "match",
          pairs: [
            [
              "Payback time",
              "After how many years the money is back; what comes after does not count",
            ],
            [
              "NPV (net present value)",
              "What the machine brings in, in today’s money, minus the purchase",
            ],
            [
              "IRR (internal rate of return)",
              "The return per year at which the NPV comes out at zero",
            ],
          ],
          why: "Payback says how fast, NPV how much, IRR at what percentage. So a fast project can earn little, and a high percentage can be on a small amount. That is why you never look at just one of the three.",
        },
      ],
      situation: {
        scene: "You’re at a manufacturing client. Engineering presents a €1.8 million capex request for a new line with a 1.5-year payback. The CFO, the finance director, is sceptical and asks you to review the case before the board meeting.",
        ask: "What do you ask the engineering team?",
        model: "Which savings are cash, and where do they land in the accounts: which people leave, which overtime stops, which material or energy bills drop? What volume is the case based on, and what if volume is 20% lower? How long is the ramp-up, and what are the new running costs? Can we show payback and NPV at 70% of the savings and with a six-month delay, so the board sees the range?",
        rubric: [
          "Separates cash savings from soft or freed-capacity claims",
          "Asks for the volume basis, ramp-up and new running costs",
          "Proposes a sensitivity view instead of one point estimate",
        ],
      },
      sayIt: "Explain to an engineer in 60 seconds the difference between payback and NPV, and when each misleads.",
      terms: [
        {
          term: "Payback time",
          def: "Investment divided by yearly cash saving.",
        },
        {
          term: "NPV",
          def: "Net present value: all future cash flows discounted to today, minus the investment.",
        },
        {
          term: "IRR",
          def: "Internal rate of return: the discount rate at which the NPV is zero.",
        },
        {
          term: "Cash saving",
          def: "A saving that actually reduces money going out or brings money in.",
        },
        {
          term: "Discount rate",
          def: "The yearly rate used to bring future cash back to today; usually the company’s required rate of return.",
        },
        {
          term: "Sensitivity analysis",
          def: "Recalculating a case with the biggest assumptions changed, to show the range of outcomes.",
        },
      ],
    },
    {
      id: "eng.cost.appraisal",
      gist: "Work out the NPV with the annuity factor or year by year; between mutually exclusive projects pick the highest NPV, not the highest IRR.",
      title: "NPV and IRR in depth",
      pre: [
        {
          q: "A project gives a return of 14% a year (the IRR). The company requires 10%. It uses that 10% to count all income back to today and takes off the investment. What is the result?",
          options: [
            "Zero, as the company’s requirement makes you break even",
            "Below zero, as the project earns more than required",
            "You cannot say without the lifetime of the project",
            "Above zero, as the project earns more than 10%",
          ],
          answer: "Above zero, as the project earns more than 10%",
          why: "At 14% the result would be just zero: that is what the IRR means. You use a lower requirement, so later money loses less value and something is left over. The result is called the net present value (NPV).",
        },
      ],
      parts: [
        {
          id: "discount",
          title: "Discounting equal and unequal savings",
          teach: [
            "The NPV (net present value) brings future cash back to today at the required rate. With equal yearly savings, multiply the saving by the annuity factor: the sum of the discount factors over the life. At 8% it is 3.993 for 5 years and 5.747 for 8 years.\n\nWith unequal cash flows, discount each year separately: a ramp-up year at half the saving, a residual value at the end. A spreadsheet does it with NPV(), but check that the investment in year zero is not discounted too.",
          ],
          why: [
            "Equal yearly savings can be summed in a single step with a factor from a table. Unequal flows need each year discounted separately, as every year has its own waiting time.",
          ],
          simpler: [
            "Think of a lottery prize paid out in yearly instalments. A prize paid over many years is worth less today than the same sum paid out immediately, and a table or calculator turns the stream into a value of today.",
          ],
          ask: [
            "r0",
            "r1",
          ],
        },
        {
          id: "irr",
          title: "IRR, hurdle rates and choosing",
          teach: [
            "The IRR is the rate at which the NPV is exactly zero; a spreadsheet finds it with IRR(). Accept if the IRR is above the hurdle rate, the minimum return the company asks.\n\nThe hurdle rate starts from the WACC, the weighted average cost of capital: what lenders and shareholders together expect. Many firms add a margin for risk and optimism, so hurdles of 10 to 15% are common even when the WACC is lower. Ask finance for the number.",
            "IRR misleads when you choose between projects that exclude each other. A small project with a 40% IRR can add less value than a large one with 20%. With capital available, take the higher NPV.\n\nIRR also struggles when cash flows change sign more than once, such as a big overhaul halfway: there can be two IRRs. Standard finance texts, such as Brealey, Myers and Allen, warn about both.",
          ],
          why: [
            "A project is accepted when it earns more than the minimum return, the hurdle rate. That minimum starts from what capital costs and is raised for risk and optimism.",
            "IRR is a percentage and ignores size, so a small project can beat a big one on rate while adding less value in euros.",
          ],
          simpler: [
            "Think of the pass mark for an exam. The mark is set above the bare minimum knowledge, to leave room for a bad day. A hurdle rate is the pass mark for projects.",
            "Think of a pocket-money job and a summer job. The pocket-money job pays the better rate per hour, yet the summer job leaves you with far more money in the end.",
          ],
          ask: [
            "r2",
            "r5",
          ],
        },
        {
          id: "flows",
          title: "What goes into the cash flows",
          teach: [
            "What goes into the cash flows: the investment including installation, training and ramp-up losses; extra stock or spare parts you must hold; the residual value at the end; and tax, since depreciation lowers taxable profit, a tax shield: depreciation × tax rate. At a 25% rate, €50,000 of depreciation saves €12,500 of tax a year.\n\nWhat stays out: sunk costs, allocated overhead and interest. The machine hour rate counted imputed interest; in an NPV the cost of money is already in the discount rate, so adding interest counts it twice.",
          ],
          why: [
            "Only cash caused by the decision belongs in the cash flows. Sunk costs and allocated overhead do not change with the decision, and interest is already in the discount rate.",
          ],
          simpler: [
            "Think of sorting a wardrobe into piles for keeping and piles for giving away. Only the things you will really use go into the new place; the old receipts and the lint stay out.",
          ],
          ask: [
            "r3",
          ],
        },
        {
          id: "practice",
          title: "In practice: the finance template",
          teach: [
            "What you see: a finance template with fixed rows, filled in by engineering. Failure modes: interest counted twice, the full saving from month one, a residual value nobody checked, real savings discounted at a nominal rate that includes inflation.\n\nExperts argue about hurdle rates far above the WACC: they guard against optimism but kill long-lived projects. A survey of CFOs (Graham and Harvey, 2001) found most use NPV and IRR, and still use payback. A sharp question: “Which rate does finance use, and is interest already in it?”",
          ],
          why: [
            "Templates with fixed rows invite filling every row, whether it fits or not. Double-counted interest and savings that start too early are common, so ask what the rate already contains.",
          ],
          simpler: [
            "Think of a tax form with fixed rows. People fill every row, even when a row does not apply, and the same item can slip in at different places. Ask what a row already contains.",
          ],
          example: {
            kind: "faded",
            text: "The welding cell is the bottleneck at a trailer builder. Option A: a second fixture plus a SMED workshop for quicker changeovers, €60,000, saving €30,000 a year for 5 years. Option B: a new robot welding cell, €400,000, saving €110,000 a year for 8 years. The plant has room and people for only one of them. Finance uses 8%; annuity factors 3.993 (5 years) and 5.747 (8 years). IRRs: A about 41%, B about 22%.",
            ask: "Compare the NPVs of both options. Which do you recommend, and what do you check first?",
            reveal: "The NPV of A is about €59,800 and that of B about €232,200.\n\nA has the higher IRR, but B adds about four times the value: if they truly exclude each other, B wins on NPV. B’s case rests on a bigger, longer saving, so test it first: does €110,000 a year hold at the volume the trailer market will bring, and how long is the ramp-up?\n\nIf B can follow later, A is still a quick first step: cheap, fast, and it shows whether the bottleneck really limits sales.",
          },
          ask: [
            "r4",
          ],
        },
      ],
      said: "What engineers say: “Forty-one percent looks great on a slide, but the robot cell adds four times the value. Pick on NPV, then test the robot’s saving hard.”",
      recall: [
        {
          q: "A machine costs €400,000 and saves €100,000 a year for 8 years. Later money counts for less: €1 a year for 8 years is worth €5.75 today. How do you work out what the machine brings in, in today’s money?",
          options: [
            "€100,000 times 8 years, and take off €400,000",
            "€400,000 divided by €100,000 a year",
            "€100,000 times 5.75, and add €400,000 to that",
            "€100,000 times 5.75, and take off €400,000",
          ],
          answer: "€100,000 times 5.75, and take off €400,000",
          why: "That gives €575,000 minus €400,000, so €175,000. If you use 8, you pretend that money in eight years is worth as much as now. The result is called the net present value (NPV), and the 5.75 the annuity factor.",
        },
        {
          q: "A project brings in €40,000 in one year and €60,000 in two years. The company wants a return of 10% a year. A colleague adds the amounts and says: “Today that is worth €100,000.” What is wrong?",
          options: [
            "Nothing, as the two amounts are certain and so worth the same",
            "The money of year 1 counts for less, but that of year 2 counts in full",
            "Later money is worth less today, so it is less than €100,000",
            "It must be more than €100,000, as money grows over the years",
          ],
          answer: "Later money is worth less today, so it is less than €100,000",
          why: "With money you have now, you can earn something for two years. For later money you have to wait. At 10% a year the two amounts together are worth about €86,000 today. Counting back like this is called discounting.",
        },
        {
          q: "You can choose one project. A gives a 35% return and brings in €80,000 extra in today’s money. B gives 18% and brings in €250,000. The company requires 8% and has the money. Which project is best?",
          options: [
            "B, as it brings the company more money",
            "A, as it gives more return per euro",
            "Neither project, as the percentages are too far apart",
            "They are equally good, as they both meet the required 8%",
          ],
          answer: "B, as it brings the company more money",
          why: "A high percentage on a small sum brings in less than a lower percentage on a large one. You can only do one, so the euros count. The percentage is called the IRR, the amount the net present value (NPV).",
        },
        {
          q: "You work out whether a new machine pays. Later money counts for 8% less per year, because the company has to pay interest and a return on the money in the machine. The hour rate of the machine contains interest too. What do you do with it?",
          options: [
            "Leave it in, as interest belongs to the yearly costs",
            "Add it once, on top of the purchase price",
            "Use it instead of the company’s 8%",
            "Take it out, as the 8% already covers it",
          ],
          answer: "Take it out, as the 8% already covers it",
          why: "The 8% is the price of the money. If you leave the interest in the costs as well, the machine pays twice for the same money and a good plan looks bad. In an ordinary cost per hour the interest does belong.",
        },
        {
          q: "You work out whether an investment pays. Money that comes in later counts for less, at a percentage per year. Which of these make the result wrong or too rosy? Select all that apply.",
          kind: "all",
          options: [
            "Asking which percentage finance uses and what is in it",
            "Counting the interest as a cost when it is already in the percentage",
            "Trying out what happens if the saving disappoints",
            "Counting on the full saving from the first month",
            "Filling in a sale value at the end that nobody has checked",
            "Putting inflation in the percentage but not in the saving",
          ],
          answers: [
            "Counting the interest as a cost when it is already in the percentage",
            "Counting on the full saving from the first month",
            "Filling in a sale value at the end that nobody has checked",
            "Putting inflation in the percentage but not in the saving",
          ],
          why: "Counting interest twice makes a plan look too bad, and so does inflation on one side. A full saving from day one and a guessed sale value make it look too good. Asking about the percentage and trying out setbacks are good checks.",
        },
        {
          q: "A company judges whether an investment earns enough. What does each term mean?",
          kind: "match",
          pairs: [
            [
              "WACC",
              "What lenders and shareholders together expect",
            ],
            [
              "Hurdle rate",
              "The minimum return the company asks, often the WACC plus a margin",
            ],
            [
              "IRR",
              "The rate at which the NPV is zero",
            ],
          ],
          why: "The WACC is what capital costs, the hurdle rate adds a margin for risk and optimism, and the IRR is the rate at which a project’s NPV is zero.",
        },
      ],
      situation: {
        scene: "You’re at a dairy plant. Engineering’s case for a new filling line shows an IRR of 24% and an NPV of €1.1 million. The controller notices that the cash flows include €90,000 a year of “interest on the investment”, and that the full saving starts in month one.",
        ask: "What do you suggest to the engineering team?",
        model: "Take the interest out of the cash flows: the discount rate already charges for the money, so it is now counted twice, which makes the case look worse than it is. Then add a realistic ramp-up, for example half the saving in year one, check the residual value and tax with the controller, and use finance’s rate. Recalculate NPV and IRR with those changes, and show openly what moved and why.",
        rubric: [
          "Spots the double-counted interest and explains why",
          "Adds a ramp-up and checks residual value and tax with the controller",
          "Recalculates with finance’s rate and shows the changes openly",
        ],
      },
      sayIt: "Explain to an engineer in 60 seconds why a higher IRR doesn’t always mean the better project.",
      terms: [
        {
          term: "Annuity factor",
          def: "The sum of the yearly discount factors over a life; times an equal yearly saving it gives the present value.",
        },
        {
          term: "Hurdle rate",
          def: "The minimum return a company asks of an investment; the IRR must be above it.",
        },
        {
          term: "WACC",
          def: "Weighted average cost of capital: what lenders and shareholders together expect as return.",
        },
        {
          term: "Tax shield",
          def: "The tax saved because depreciation lowers taxable profit.",
        },
      ],
    },
    {
      id: "eng.cost.capexboard",
      gist: "Show the board whether the case beats the hurdle rate and what happens if you are wrong, with scenario analysis and the break-even saving.",
      title: "Defending a case at the investment board",
      pre: [
        {
          q: "Engineering asks for money for an investment. Their last five requests delivered on average 65% of the promised saving. They say: “This time we calculated better.” What do you do as the controller?",
          options: [
            "Approve it, if they explain how they calculate better now",
            "Reject it, until an earlier request still reaches its goal",
            "Check whether it still works out if two thirds is delivered",
            "Add 35% to the investment they ask for, as a buffer",
          ],
          answer: "Check whether it still works out if two thirds is delivered",
          why: "A better calculation is still their own estimate. What really happened five times is the strongest evidence. If the investment is still good enough with two thirds of the saving, you can say yes with confidence. A buffer on the amount does not help: the costs were not the problem, the saving was.",
        },
      ],
      parts: [
        {
          id: "board",
          title: "What the board asks",
          teach: [
            "At the board your case competes with others for the same money, under gates and approval limits: decision points where a larger spend needs a higher level of sign-off. This lesson is about the numbers behind your slide.\n\nThe board asks three things: does it clear the hurdle rate, what happens if we are wrong, and do we believe this team? Prepare for all three, not just the first.",
          ],
          why: [
            "A board compares cases for the same money, so it asks whether the case clears the hurdle, what happens if it is wrong and whether the team is believable. A slide that answers only the first leaves the others open.",
          ],
          simpler: [
            "Think of the parents’ council of a school with money to spend this year. Parents with different wishes ask for the same funds, and the council wants to see the numbers, the risks and whether it can trust the people asking.",
          ],
          ask: [
            "r6",
          ],
        },
        {
          id: "scenarios",
          title: "Scenarios and the break-even saving",
          teach: [
            "Sensitivity analysis changes one assumption at a time. Scenario analysis changes several together, as they would move in a bad or good year: a low case with volume 20% down, savings at 70% and six months of delay; a high case the other way.\n\nAlso give the break-even saving: the yearly saving at which the NPV is zero, the investment divided by the annuity factor. For a €400,000 investment over 8 years at 8%, that is about €69,600 a year.",
          ],
          why: [
            "In a bad year several assumptions tend to go wrong together, so a scenario moves them at once. The break-even saving shows how much of the promise the case can lose.",
          ],
          simpler: [
            "Think of a farmer planning for a good year and a bad year. A bad year brings drought and low prices together, not separately. So the plan is tested against the whole bad picture, plus the yield needed just to break even.",
          ],
          ask: [
            "r0",
            "r3",
          ],
        },
        {
          id: "bias",
          title: "Optimism bias and track records",
          teach: [
            "Optimism bias is the tendency to estimate benefits too high and costs and time too low. Kahneman and Lovallo (1993) traced it to the inside view: reasoning from your own plan. Bent Flyvbjerg promoted reference class forecasting: compare with how similar past projects actually turned out.\n\nFor a plant, the reference class is its own past cases. That needs a post-investment review: 12 months after start-up, did the savings arrive? In project work the same check is called a benefits review.",
          ],
          why: [
            "People plan from the inside and see the best path. Comparing with how similar past cases ended, and checking afterwards, corrects that optimism.",
          ],
          simpler: [
            "Think of a wedding budget that always runs over. Planners picture the perfect day and forget what past weddings really cost. Looking at what similar weddings ended up costing gives a more honest figure.",
          ],
          ask: [
            "r2",
          ],
        },
        {
          id: "delay",
          title: "The price of waiting and staging",
          teach: [
            "Waiting has a price too: if a product’s life is fixed, six months of delay simply removes six months of savings (the cost of delay).\n\nStaging lowers risk: a pilot cell, a lease or a first phase buys information before the big spend. Finance calls the right to stop or expand later a real option; it has value, even if few plants calculate it.",
          ],
          why: [
            "When a product’s life ends on a fixed date, every month of delay removes a month of savings. Staging buys information before the big spend, so a wrong bet is smaller.",
          ],
          simpler: [
            "Think of an ice cream seller whose season is fixed. Opening late loses sales that never come back, and starting with a small cart teaches you about the crowd before you buy the big van.",
          ],
          ask: [
            "r1",
            "r5",
          ],
        },
        {
          id: "practice",
          title: "In practice: the board page",
          teach: [
            "What you see: a payback slide, a single NPV and a team that defends every number. What works better: the base case, a low case, the break-even saving and the track record on one page.\n\nExperts argue: some boards simply raise the hurdle for every case to cover optimism; others prefer honest scenarios and reviews. A sharp question to ask before the board does: “How did our last three capex cases do against their promised savings?”",
          ],
          why: [
            "A single NPV on a payback slide hides the risks. Base case, low case, break-even saving and track record together show how much room the case has.",
          ],
          simpler: [
            "Think of a plumber who always promises the job will be done before lunch. The log of earlier jobs shows they usually finish much later, so an honest plan counts on the real times, not the hoped-for ones.",
          ],
          example: {
            kind: "faded",
            text: "A trailer builder asks €400,000 for a robot welding cell: saving €110,000 a year for 8 years, discount rate 8%, annuity factor 5.747, base NPV about €232,000. The controller adds two facts: the last two automation cases delivered 60% and 75% of their promised savings, and the trailer model this cell is built for ends in 8 years, whenever the cell starts.",
            ask: "What do you put in front of the board: the break-even saving, a low case at 70% of the saving, and what else?",
            reveal: "The break-even saving is about €69,600 a year, 63% of the promised €110,000. The low case at 70% of the saving gives an NPV of about €42,500: still positive, but thin.\n\nThe track record of 60% and 75% sits right around break-even, so this is a real risk, not a formality. Put base, low and break-even on one page, name the two earlier cases openly, and propose a review 12 months after start-up. Because the model ends on a fixed date, each month of delay also costs about €9,200 of saving.",
          },
          ask: [
            "r4",
          ],
        },
      ],
      said: "What engineers say: “Our break-even is sixty-three percent and our last two cases came in at sixty and seventy-five. Let’s show that before finance does.”",
      recall: [
        {
          q: "A machine costs €575,000 and lasts 8 years. Later money counts for less: €1 a year for 8 years is worth €5.75 today in total. How do you find the yearly saving at which the company breaks even?",
          options: [
            "€575,000 divided by 5.75",
            "€575,000 divided by 8 years",
            "€575,000 times 5.75",
            "€575,000 minus the residual value, divided by 8",
          ],
          answer: "€575,000 divided by 5.75",
          why: "Each €1 of yearly saving is worth €5.75 today, so you need 100,000 of them: €100,000 a year. Dividing by 8 gives a limit that is too low, because you then pretend that later money is worth as much as now.",
        },
        {
          q: "A production cell is being built for a product that stops on a fixed date. The cell brings a saving every year. Because of a delay it starts half a year later. What does that do to the total saving?",
          options: [
            "It moves up by half a year, but stays just as large",
            "It falls by the amount that the building costs extra",
            "It rises slightly, because the spending also comes later",
            "It gets smaller, because half a year drops out",
          ],
          answer: "It gets smaller, because half a year drops out",
          why: "The product stops on the same date, so the cell runs half a year less. If the product could run on for another half year, the saving would simply move. Spending later saves some interest, and a more expensive build comes on top, but that is something other than the saving.",
        },
        {
          q: "A management team approves dozens of investments a year. It wants to know how much weight it can give to the promises in new requests. What should a review, a year after a machine starts, then mainly look at?",
          options: [
            "Whether the machine does what the supplier's brochure promised",
            "Whether extra money is still needed to finish the project",
            "Whether the saving in the request has really come in",
            "Whether the request was approved by the rules at the time",
          ],
          answer: "Whether the saving in the request has really come in",
          why: "If earlier plans kept delivering two thirds of the promised saving, management knows how to read a new promise. A machine can do exactly what the brochure says and still save nothing, for example because there is too little work for it. That check belongs to the handover.",
        },
        {
          q: "A plan for a new machine looks good. The controller works out what happens in a bad year: fewer sales, less saving and a late start, all at once. What is that called?",
          options: [
            "A scenario analysis: changing more assumptions at once",
            "A sensitivity analysis: changing one assumption at a time",
            "A post-investment review: seeing how earlier plans turned out",
            "A break-even analysis: finding where you just break even",
          ],
          answer: "A scenario analysis: changing more assumptions at once",
          why: "Setbacks often come together: in a bad year sales drop and the rest falls behind too. Then you want to know whether the plan survives that. If you change just one thing, you see which assumption counts most, but not how bad a bad year gets.",
        },
        {
          q: "A company is unsure about a big plan and wants to know more before it spends a lot of money. Which steps help with that? Select all that apply.",
          kind: "all",
          options: [
            "Raising the hurdle rate across the board",
            "Approving the full plan at once",
            "One pilot cell first",
            "A lease you can cancel, instead of buying",
            "Resubmitting the case with a longer life",
            "A first phase of a larger plan",
          ],
          answers: [
            "One pilot cell first",
            "A lease you can cancel, instead of buying",
            "A first phase of a larger plan",
          ],
          why: "A pilot cell, a lease and a first phase let you learn before committing. A higher hurdle, approval at once or a longer life add no information.",
        },
        {
          q: "A management team decides on a big investment. What does each term that comes up mean?",
          kind: "match",
          pairs: [
            [
              "Optimism bias",
              "Estimating benefits too high and costs and time too low",
            ],
            [
              "Reference class forecasting",
              "Comparing with how similar past projects turned out",
            ],
            [
              "Real option",
              "The right to stop or expand later",
            ],
          ],
          why: "People see their own plan in too rosy a light. Looking at what comparable projects really cost corrects that. And a plan you may stop or expand later is worth more than one you are tied to.",
        },
        {
          q: "You ask management for money for a machine. Your slide says that the plan meets the required return. Your previous two plans brought in 60 and 75 percent of the promised saving. Which question do you prepare for first?",
          options: [
            "“Does it still pay if we start a year later?”",
            "“Does it still pay if interest goes up next year?”",
            "“Does it still pay if the saving falls short?”",
            "“Does it still pay if the machine costs more?”",
          ],
          answer: "“Does it still pay if the saving falls short?”",
          why: "Management knows your earlier plans, so it doubts the saving. Show from which saving the plan just breaks even, work out a bad scenario and mention the earlier results yourself. A higher price or interest rate may come up too, but that is not where it went wrong the last times.",
        },
      ],
      situation: {
        scene: "You support a plant manager who will present a €2.4 million paint-line case to the group board next week. The slide shows one NPV and a 2.1-year payback. Last year the board rejected a case from this plant after its savings were questioned.",
        ask: "What do you help the plant manager prepare?",
        model: "One page with the base case, a low case with volume down, savings at 70% and six months’ delay, and the break-even saving, so the board sees how much room there is. Then the track record: how did the plant’s last cases do, and what did we learn from the rejected one? And a proposal for a review 12 months after start-up, owned by the controller. If the low case is thin, consider a staged start that buys information first.",
        rubric: [
          "Prepares base, low and break-even instead of one number",
          "Uses the plant’s track record openly",
          "Proposes a post-investment review and, if needed, staging",
        ],
      },
      sayIt: "Explain to a plant manager in 60 seconds why showing a low case and the break-even saving makes a capex case stronger, not weaker.",
      terms: [
        {
          term: "Scenario analysis",
          def: "Recalculating a case with several assumptions changed together, as in one bad or good year.",
        },
        {
          term: "Break-even saving",
          def: "The yearly saving at which the NPV is exactly zero: investment divided by the annuity factor.",
        },
        {
          term: "Optimism bias",
          def: "The tendency to estimate benefits too high and costs and time too low.",
        },
        {
          term: "Reference class forecasting",
          def: "Estimating a project from how similar past projects actually turned out.",
        },
        {
          term: "Post-investment review",
          def: "A check, often 12 months after start-up, of whether an investment delivered what its case promised.",
        },
        {
          term: "Real option",
          def: "The right, not the duty, to expand, delay or stop an investment later; it has value.",
        },
      ],
    },
    {
      id: "eng.cost.inventory",
      gist: "Cutting stock frees cash once; the yearly saving sits only in stock costs that really disappear from the books.",
      title: "What stock costs",
      pre: [
        {
          q: "A plant holds raw material, work in progress and finished goods. Where does that stock show up in the accounts?",
          options: [
            "As a cost in the profit and loss account, in the year it is bought",
            "On the balance sheet, as an asset the company owns",
            "On the balance sheet, as a debt to the suppliers",
            "Nowhere, until the goods have been sold to customers",
          ],
          answer: "On the balance sheet, as an asset the company owns",
          why: "Stock is bought and paid for, then held. It stays on the balance sheet as an asset until it is used or sold.",
        },
      ],
      parts: [
        {
          id: "stock",
          title: "Stock is money on the shelf",
          teach: [
            "Stock is money on the shelf: raw material, work in progress (parts started but not finished) and finished goods. It sits on the balance sheet as an asset, so cutting it doesn’t show up as a lower cost: it frees cash.\n\nWorking capital is the money tied up in running the business: stock, plus what customers still owe, minus what you still owe suppliers. Controllers and banks watch it closely.",
          ],
          why: [
            "Stock is an asset on the balance sheet, bought and already paid for. Cutting it turns it back into cash instead of lowering a cost.",
          ],
          simpler: [
            "Think of a freezer full of food. The food in the drawers is money already spent. If you eat from the freezer for a while and buy less, that money is left over for something else, though the food itself did not get cheaper.",
          ],
          ask: [
            "r0",
          ],
        },
        {
          id: "holding",
          title: "What holding stock costs per year",
          teach: [
            "Holding cost is what a part in stock costs per year: tied-up money, space, handling, insurance, damage and obsolescence, stock that becomes unsellable because a model or drawing changes. Figures of 20 to 30% of the stock value per year are often quoted, but ask the controller for your own figure.\n\nThe biggest part is usually the cost of capital: the company’s rate, such as 8%, on the money tied up.",
          ],
          why: [
            "Holding stock costs money every year: tied-up money, space, handling, damage and obsolescence. The cost of capital is usually the biggest part, as the money tied up could have earned a return.",
          ],
          simpler: [
            "Think of renting a storage unit for old furniture. You pay rent, the sofa may get damaged or go out of fashion, and the money you spent on it earns nothing. Keeping things has a yearly price.",
          ],
          ask: [
            "r2",
          ],
        },
        {
          id: "effects",
          title: "One-off cash and yearly saving",
          teach: [
            "Cutting stock has two effects, and controllers keep them apart. A one-off cash release: the drop in stock value, once. And a yearly saving on holding cost, but only on the parts that really leave the books, the hard savings: the cost of capital, a rented overflow warehouse given up, fewer write-offs.\n\nFloor space you own anyway saves nothing unless you use it for something else; such soft savings only pay once the capacity is used or cut.",
          ],
          why: [
            "A stock cut turns an asset into cash once, and saves yearly only the holding costs that really stop. Empty space you own still costs the same until you use it.",
          ],
          simpler: [
            "Think of selling an old piano. You get a sum of money in your hand, and you stop paying for the yearly tuning. The empty corner of the room is not money, though, until you rent it out.",
          ],
          ask: [
            "r3",
          ],
        },
        {
          id: "days",
          title: "Days of inventory and lead time",
          teach: [
            "Days of inventory say how long the stock would last: stock value / cost of goods sold per day. €2.0 million of stock with €40,000 of cost of goods sold a day is 50 days.\n\nStock and lead time are linked by Little’s law: the work in progress equals the output per day times the lead time. So less work in progress means a shorter lead time at the same output. That is why Lean projects cut stock first, and the money follows.",
          ],
          why: [
            "Days of inventory relate stock to the speed of sales, so the same stock can mean few days or many. Less work in progress also shortens the lead time at the same output.",
          ],
          simpler: [
            "Think of the pile of firewood for winter. How many days it lasts depends on the size of the pile and on how much you burn each day. More burning or less wood shortens the time.",
          ],
          ask: [
            "r1",
            "r5",
          ],
        },
        {
          id: "practice",
          title: "In practice: stock targets",
          teach: [
            "What you see: stock targets in days, a year-end push to ship and stop buying, and a list of slow movers nobody acts on. Failure modes: counting the full 25% holding cost as a hard saving; forgetting that obsolete stock must be written off, and that under absorption costing, where overhead sits in the stock value, a big stock cut lowers profit once.\n\nExperts argue about holding-cost rates; published figures range widely. A sharp question: “Which part of our holding cost would actually leave the P&L if stock halved?”",
          ],
          why: [
            "Targets in days invite pushing stock out at year end, and counting a full percentage as saved overstates the gain. Asking which cost leaves the P&L keeps the claim honest.",
          ],
          simpler: [
            "Think of clearing out an attic. The shelves get empty and the heap of unwanted things stays on the list, while the freed space is not used for anything. A real gain needs a plan for what the space is for.",
          ],
          example: {
            kind: "worked",
            text: "A pump-housing plant holds €3.0 million of stock: raw material €0.8 million, work in progress €1.4 million, finished goods €0.8 million. Cost of goods sold is €18.25 million a year, €50,000 a day, so 60 days of inventory.\n\nA Lean project halves work in progress: €0.7 million less. That is a one-off cash release of €700,000, and days of inventory fall to 46.\n\nThe project slide says “€175,000 a year saved” (25% holding cost on €700,000). The controller counts only the cost of capital, 8% of €700,000, about €56,000 a year, as the yearly saving. The floor space is owned and now stands empty, so it saves nothing yet.",
          },
          ask: [
            "r4",
          ],
        },
      ],
      said: "What a controller says: “Seven hundred thousand cash, once. Fifty-six thousand a year. Don’t put a hundred and seventy-five on the slide.”",
      recall: [
        {
          q: "A plant brings its stock down from €1.2 million to €0.9 million. What best describes the effect?",
          options: [
            "€300,000 less cost in the profit and loss account, from now on",
            "A saving of €300,000 in profit, in the coming years",
            "Cash falls by €300,000, since the stock was an asset",
            "€300,000 of cash comes free, once, as stock turns into money",
          ],
          answer: "€300,000 of cash comes free, once, as stock turns into money",
          why: "For a while you buy less than you use, and you keep that money. Next year you cannot shrink the same stock again, so it comes once. It is not profit: you have swapped a possession for cash.",
        },
        {
          q: "A factory has €1 million of stock, enough for 50 days of sales. Then it sells twice as much, and the stock stays at €1 million. How many days is that stock enough for now?",
          options: [
            "For 25 days, as twice as much goes out per day",
            "For 100 days, as sales are twice as high",
            "Still for 50 days, as there is just as much of it",
            "For 0 days, as so many sales use everything up",
          ],
          answer: "For 25 days, as twice as much goes out per day",
          why: "Same pile, double pace, so half the time. That is why days of inventory say more than the amount: €1 million can be a lot or a little. You divide the stock by what goes out per day at cost price.",
        },
        {
          hint: 'Think what can happen to a part while it sits on the shelf year after year.',
          q: "A part sits on the shelf for a long time. Leaving it there costs money each year: the holding cost. Which of these costs is part of that?",
          options: [
            "The purchase price paid to the supplier for the part",
            "Obsolescence, when the part becomes unsellable",
            "The wages of the operators who make the part",
            "The profit margin on selling the part",
          ],
          answer: "Obsolescence, when the part becomes unsellable",
          why: "Ask which costs come because the part stays where it is. That is space, money tied up, damage, and the risk that nobody wants it any more. The purchase price and the wages you would have paid even if it had sold at once.",
        },
        {
          q: "A plant halves its stock. For which of these costs does that first mean that less money really goes out?",
          options: [
            "Floor space in the plant’s own hall, now standing empty",
            "The wage cost of the warehouse staff, who now have less stock to count",
            "The insurance premium on the stock, which is fixed for the whole site",
            "The rent of an overflow warehouse that you give up",
          ],
          answer: "The rent of an overflow warehouse that you give up",
          why: "If you give up the rent, there is one bill less. Empty space in your own hall and less counting are nice, but you pay for the hall and the people all the same. They bring something in only if you use them for something else.",
        },
        {
          q: "A team has reduced the stock and works out what that brings in. Which of these make the amount look too good? Select all that apply.",
          kind: "all",
          options: [
            "Counting all costs of stock as a saving, even the rent that stays",
            "Keeping the money freed once apart from the saving per year",
            "Counting the empty space in the own warehouse as a saving",
            "Measuring the stock in days of sales instead of in euros",
            "Forgetting that stock nobody buys must be booked as a loss",
            "Checking which costs really disappear from the bill next year",
          ],
          answers: [
            "Counting all costs of stock as a saving, even the rent that stays",
            "Counting the empty space in the own warehouse as a saving",
            "Forgetting that stock nobody buys must be booked as a loss",
          ],
          why: "An empty space in your own building brings in something only when you use it or let it. And clearing old stock that nobody buys gives a loss, not cash. So count just the costs that really stop, and name the freed money separately.",
        },
        {
          q: "A controller wants the stock in the plant to come down. What do the words he uses mean?",
          kind: "match",
          pairs: [
            [
              "Working capital",
              "Stock plus what customers owe, minus what you owe suppliers",
            ],
            [
              "Holding cost",
              "What a part in stock costs per year",
            ],
            [
              "Days of inventory",
              "Stock value divided by the cost of goods sold per day",
            ],
          ],
          why: "All three say something different about the same pile. Working capital: how much money is tied up? Holding cost: what does it cost to leave the pile there? Days of stock: how long can you sell from it if nothing is added?",
        },
      ],
      situation: {
        scene: "You’re at a maker of agricultural machine parts. Your team cut stock from €6 million to €4.5 million in a year. The operations director wants to report “€375,000 a year saved” (25% holding cost on €1.5 million). The controller hasn’t seen it yet.",
        ask: "What do you propose to report?",
        model: "Two lines, kept apart. A one-off cash release of €1.5 million, which is big and real. And a yearly saving on holding cost, but only the parts that leave the books: the cost of capital at the company’s rate, say 8%, so €120,000, plus any warehouse rent or write-offs that really stop. Let’s check the rate and the items with the controller before it goes in the report.",
        rubric: [
          "Separates the one-off cash release from the yearly saving",
          "Counts only the holding-cost items that really leave the books",
          "Checks the rate and the items with the controller",
        ],
      },
      sayIt: "Explain to an operations director in 60 seconds why less stock frees cash but is not a saving in this year’s profit.",
      terms: [
        {
          term: "Work in progress",
          def: "Parts started but not finished.",
        },
        {
          term: "Working capital",
          def: "Money tied up in running the business: stock plus what customers owe, minus what you owe suppliers.",
        },
        {
          term: "Holding cost",
          def: "What a part in stock costs per year: tied-up money, space, insurance and obsolescence.",
        },
        {
          term: "Obsolescence",
          def: "Stock becoming unsellable or unusable, for example after a model or drawing change.",
        },
        {
          term: "Cost of capital",
          def: "What the money tied up costs the company per year, as a rate such as 8%.",
        },
        {
          term: "Days of inventory",
          def: "Stock value divided by cost of goods sold per day: how many days the stock would last.",
        },
      ],
    },
    {
      id: "eng.cost.waste",
      gist: "Price scrap and rework at what is really lost: variable cost where capacity is free, and rework time only if it costs overtime or temps.",
      title: "Putting a price on waste",
      pre: [
        {
          q: "This year a factory rejected 1,000 bolts at € 0.05 and two cabinets at € 400. The team wants to tackle the most faults first: the bolts. What do you say?",
          options: [
            "“Good, because a thousand faults together cost the most.”",
            "“Start with the cabinets, because more money is lost there.”",
            "“Good, because bolts are something you can improve quickly.”",
            "“Tackle them both, because any fault counts just as much.”",
          ],
          answer: "“Start with the cabinets, because more money is lost there.”",
          why: "A thousand bolts at 5 cents cost € 50; two cabinets at € 400 cost € 800. If you only count pieces, you work on the bolts while the money leaks away at the cabinets. A quick result is nice, but brings in € 50 at most. So make such a list, a Pareto, in euros too.",
        },
      ],
      parts: [
        {
          id: "quality",
          title: "Cost of quality: the classic split",
          teach: [
            "The cost of quality is what quality costs in total. The classic split, associated with Armand Feigenbaum and Joseph Juran: prevention (training, error-proofing) and appraisal (inspection and testing), the cost of good quality; internal failure (scrap, rework, sorting before shipping) and external failure (returns, claims, warranty, extra freight), the cost of poor quality.\n\nFigures often attributed to the American Society for Quality say quality-related costs can reach 15 to 20% of sales revenue in some companies; many plants are far lower, but few measure them fully.",
          ],
          why: [
            "Quality has costs on both sides: what you spend to prevent and check defects, and what defects cost once they happen. Seeing the total shows where spending a little saves a lot.",
          ],
          simpler: [
            "Think of dental care. Brushing and check-ups cost a little every year, and they prevent the big bills for fillings and emergency visits. Quality costs money before problems and after them: what you pay to avoid problems, and what you pay when they happen.",
          ],
          ask: [
            "r2",
            "r5",
          ],
        },
        {
          id: "scrap",
          title: "Pricing scrap at what is lost",
          teach: [
            "Price scrap at the cost that is really lost. On a step with spare capacity that is the variable cost already put in: material, energy, outside processing. The fixed costs are paid anyway.\n\nScrap at the end of the process carries everything added before it, as the cost price builds up step by step. On the bottleneck, scrap also costs the throughput of the part that could have been made in that time: that step sets the output, so each minute lost there is output lost.",
          ],
          why: [
            "A scrapped part loses what was really spent on it, which is the variable cost already put in. Fixed costs are paid anyway, so counting them overstates the cash loss.",
          ],
          simpler: [
            "Think of a print shop that prints invitations with typos. The paper and ink are lost, but the shop’s rent is paid anyway. If the typos only come to light at the end of the process, all the earlier work is lost as well.",
          ],
          ask: [
            "r0",
            "r6",
          ],
        },
        {
          id: "rework",
          title: "Rework: cash or capacity",
          teach: [
            "Rework is doing part of the work again to fix a part. Its cost is the extra material plus the time, but time is only cash if it causes overtime, temps or an extra shift.\n\nOvertime is paid with an overtime premium, an extra percentage on the hourly wage set in the collective labour agreement; ask HR or the controller. If the rework is done in normal hours by people who would otherwise wait, stopping it frees capacity, not cash.",
          ],
          why: [
            "Rework time is cash only when it causes overtime, temps or an extra shift. Otherwise stopping it frees capacity, not money.",
          ],
          simpler: [
            "Think of sanding a table again after a bad varnish job. The extra varnish is real money, but your own hours are only money if you would otherwise hire help or work late.",
          ],
          ask: [
            "r1",
          ],
        },
        {
          id: "cashwaste",
          title: "Cash wastes and capacity wastes",
          teach: [
            "Go through the Lean wastes with the same question: does money go out, or only time? Cash wastes: material scrap, energy, overtime, express freight, claims, warehouse rent. Capacity wastes: waiting, walking, searching, extra handling, most transport inside the plant.\n\nBoth matter, but on a savings slide they belong on different lines: cash wastes as hard savings, capacity wastes as soft savings that only pay once the freed time is used. A Pareto of waste in euros often looks very different from one in pieces.",
          ],
          why: [
            "Some waste makes money go out, other waste only wastes time. On a savings slide they need different lines, as only cash waste changes a bill.",
          ],
          simpler: [
            "Think of leaving the lights on and walking back for your keys. The lights show up on the power bill, while the extra walk costs only time. Each is waste, yet only the lights change a bill.",
          ],
          ask: [
            "r4",
          ],
        },
        {
          id: "practice",
          title: "In practice: scrap reports",
          model: { id: 'eng.cost.waste.practice', after: 0 },
          teach: [
            "What you see: a scrap report in pieces, a quality cost figure of “scrap × cost price”, and an overtime budget nobody links to rework. Failure modes: pricing all scrap at full cost price, so the saving can never be found in the accounts; forgetting the bottleneck, so the biggest loss is missed.\n\nExperts argue whether full cost shows the “true” cost of waste; controllers mostly prefer variable cost for savings. A sharp question: “Which invoice gets smaller when this waste stops?”",
          ],
          why: [
            "A quality cost figure built as scrap times cost price cannot be found in the accounts. Asking which invoice gets smaller points at the savings that really exist.",
          ],
          simpler: [
            "Think of a stack of invoices on your desk. You want to know which invoice gets smaller when you change something, not how big the whole pile looks.",
          ],
          example: {
            kind: "worked",
            text: "An aluminium die-casting plant, which presses molten aluminium into a steel mould, scraps 4% of 250,000 castings a year at X-ray inspection: 10,000 castings. The full cost price is €12. The variable cost put in before the X-ray: aluminium €4.00 after the credit for remelting the scrap, energy €1.50, die wear and release agent €1.00, so €6.50. The casting cell has spare capacity.\n\nThe project slide says scrap costs about €120,000 a year, all 10,000 at the €12 cost price. The cash loss is about €65,000, the 10,000 castings at €6.50: the number the controller can find in the accounts.\n\nIf the cell were the bottleneck, each scrapped casting would also cost its lost throughput, making the figure higher.",
          },
          ask: [
            "r3",
          ],
        },
      ],
      said: "What engineers say: “Scrap at cost price is a nice big number. Scrap at variable cost is the one finance will sign.”",
      recall: [
        {
          q: "A machine has time to spare. One part costs € 8.50 in material and power, plus € 4 for building and machine. It sells for € 20. One part is rejected and made again. What does that cost?",
          options: [
            "€ 12.50, because that is the full cost price",
            "€ 20, because the customer would have paid that",
            "€ 8.50, because you pay the rest anyway",
            "€ 11.50, because that is what one part leaves you",
          ],
          answer: "€ 8.50, because you pay the rest anyway",
          why: "There is time to spare, so you simply make a new part and the customer still pays. Only the material and the power are really lost. Building and machine cost the same, with or without rejects. If the machine has no time to spare, you also miss a sale and it gets much more expensive.",
        },
        {
          q: "Rework takes 6 hours a week, all on overtime, at a wage of €38 an hour. The engineer prices it at €38 an hour. What is wrong?",
          options: [
            "Nothing: wages are paid anyway, so the rework costs nothing extra",
            "It should be priced at the full cost price of the parts, not per hour",
            "It should be priced below €38, as rework is simpler work",
            "Overtime hours carry a premium, so each hour costs more than €38",
          ],
          answer: "Overtime hours carry a premium, so each hour costs more than €38",
          why: "Because the rework runs on overtime, each hour costs the wage plus the premium: with a 50% premium, €38 becomes about €57 an hour. Pricing it at €38 understates the cost.",
        },
        {
          hint: 'Check all four: is this money to prevent a fault, to find it, or because it happened? And who notices it?',
          q: "Mistakes are dearest when the product is already out of the door. What they cost then is called external failure cost. Which of these is an example?",
          options: [
            "Pumps that leak at the customer’s are swapped for free",
            "Pumps for a regular customer get an extra careful check",
            "A pump that leaks on your test is repaired before it leaves",
            "Operators learn what customers often complain about",
          ],
          answer: "Pumps that leak at the customer’s are swapped for free",
          why: "The pumps had already left. Then you also pay for transport, investigation and lost trust. A pump that leaks on your own test is cheaper: that is internal failure cost. An extra check belongs to the cost of inspection, and training prevents mistakes.",
        },
        {
          q: "Rework is done in normal hours by operators who would otherwise wait for material. What cash saving does stopping the rework bring?",
          options: [
            "None directly: it frees capacity, not cash",
            "The hours times the full hourly rate of the line",
            "The hours times the operators’ wage, per week",
            "Half of the wage, as the time is partly productive",
          ],
          answer: "None directly: it frees capacity, not cash",
          why: "The wage is paid either way. It becomes money when the freed time replaces overtime or temps, or makes extra sold output.",
        },
        {
          q: "Lean calls many things waste. With which of these does money really go out of the door? Select all that apply.",
          kind: "all",
          options: [
            "Express freight to meet a delivery date",
            "Overtime to catch up",
            "Waiting for material",
            "Walking between stations",
            "Scrapped material",
            "Searching for tools",
          ],
          answers: [
            "Express freight to meet a delivery date",
            "Overtime to catch up",
            "Scrapped material",
          ],
          why: "Express freight, overtime and scrapped material make money go out. Waiting, walking and searching mostly waste time, which is capacity until it is used or cut.",
        },
        {
          q: "A plant lists what it spends on quality: preventing errors, checking, and repairing errors. Which example goes with each kind of cost?",
          kind: "match",
          pairs: [
            [
              "Prevention",
              "Training and error-proofing",
            ],
            [
              "Appraisal",
              "Inspection and testing",
            ],
            [
              "Internal failure",
              "Scrap, rework and sorting before shipping",
            ],
          ],
          why: "The first two you pay to prevent or find errors, the third because it already went wrong. Internal means the customer notices nothing of it. A euro more on training often saves more than a euro of scrap.",
        },
        {
          q: "One machine decides how much the whole factory can make, and it does not stand still for a minute. A part is rejected there. The material and power are gone. What else does this reject cost?",
          options: [
            "Part of the rent, as that was in the cost price",
            "Nothing, as the machine simply runs on afterwards",
            "The income from a good part that now is not made",
            "The operator’s wage, as you pay that once more",
          ],
          answer: "The income from a good part that now is not made",
          why: "You cannot win back the minutes spent on the rejected part here. So the factory sells one part fewer. On a machine with time to spare you simply make a new part. The machine that decides everything is called the bottleneck.",
        },
      ],
      situation: {
        scene: "You’re at a plant that makes aluminium wheels. The quality manager’s report says scrap cost €1.1 million last year, priced at full cost price. Your Lean project aims to halve it, and the plant manager has already promised the group “€550,000”. The controller says that money can’t be found in the accounts.",
        ask: "What do you do?",
        model: "Reprice the scrap with the controller: the variable cost put in up to the step where a wheel is rejected, plus the lost throughput where scrap hits the bottleneck, plus the overtime it really causes. That gives the cash figure, probably well below €1.1 million. Then restate the project target in that money, and tell the plant manager early, with the reason, before the group hears a number that won’t hold.",
        rubric: [
          "Reprices scrap at variable cost, with bottleneck and overtime effects",
          "Agrees the method with the controller",
          "Corrects the promised figure early and explains why",
        ],
      },
      sayIt: "Explain to a quality manager in 60 seconds why scrap priced at full cost price makes a saving nobody can find.",
      terms: [
        {
          term: "Cost of quality",
          def: "What quality costs in total: prevention and appraisal (the cost of good quality) plus internal and external failure (the cost of poor quality).",
        },
        {
          term: "Cost of poor quality",
          def: "The failure part of the cost of quality: internal and external failure, such as scrap, rework, claims and warranty.",
        },
        {
          term: "Internal failure",
          def: "Quality costs found before delivery: scrap, rework and sorting.",
        },
        {
          term: "External failure",
          def: "Quality costs found after delivery: returns, claims, warranty and extra freight.",
        },
        {
          term: "Rework",
          def: "Doing part of the work again to fix a part that was wrong.",
        },
        {
          term: "Overtime premium",
          def: "The extra percentage on the hourly wage for overtime, set in the collective labour agreement.",
        },
      ],
    },
    {
      id: "eng.cost.vsc",
      gist: "Making more than you sell makes profit look better, because overhead goes into stock; value stream costing divides the stream's cost by the units shipped.",
      title: "Value stream costing and the absorption trap",
      pre: [
        {
          q: "A factory plans in advance what a product will cost: €20. Afterwards it was €23. How does the controller find out where that €3 comes from?",
          options: [
            "He splits the difference: dearer to buy, more used or fewer made",
            "He sets the general costs again and adds them to the €20",
            "He looks at how many units the team shipped and how many were late",
            "He looks at how much value the machines lost this year",
          ],
          answer: "He splits the difference: dearer to buy, more used or fewer made",
          why: "Each part has a different cause and a different owner. Expensive sheet is a question for purchasing, extra use for the shop floor, and with fewer units each one carries more rent. Those parts are called variances, and the €20 the standard cost.",
        },
      ],
      parts: [
        {
          id: "abs",
          title: "Standard costs and overhead absorption",
          teach: [
            "Most plants run standard costing: each product has a standard cost price (standard material, standard hours × rate, overhead), and variances explain the gap with actual costs. For the annual accounts, fixed production overhead goes into the stock value, based on normal capacity: IFRS requires it (IAS 2), and under Dutch rules plants usually do the same. That is overhead absorption.\n\nBrian Maskell and Bruce Baggaley (Practical Lean Accounting) argue that this rewards the wrong things: big batches, high utilisation and stock.",
          ],
          why: [
            "Fixed overhead is put into the stock value, so overhead of the period sits on the shelf with the goods until they are sold. Profit then depends on how much you produce, not only on how much you sell.",
          ],
          simpler: [
            "Think of a pantry with jars of homemade jam. The gas for cooking the jam is counted into the price of each jar, so jars on the shelf carry part of the gas bill with them. The more jars stay unsold, the more of that bill is not yet in this year’s costs.",
          ],
          ask: [
            "r2",
          ],
        },
        {
          id: "why",
          title: "Why profit follows stock",
          teach: [
            "Why? Make more than you sell, and part of this year’s overhead sits in stock on the balance sheet: profit looks better. Cut stock, and overhead from earlier periods flows into this year’s P&L: profit dips once, although cash improves.\n\nClassic cost accounting shows the gap between actual and normal volume as a volume variance: the difference between actual and normal production volume, times the fixed cost per unit. Produce below normal volume and it is unfavourable.",
          ],
          why: [
            "Overhead that stock carries comes back out when the stock is sold, so reported profit follows stock changes. That makes cutting stock look bad even though cash improves.",
          ],
          simpler: [
            "Think of a furniture maker who builds more chairs this year than are sold. Part of the workshop rent sits in the value of each chair in the warehouse, so that rent only counts as a cost in the year the chair is sold. This year the profit looks good; a later year gets the bill.",
          ],
          ask: [
            "r0",
          ],
        },
        {
          id: "vsc",
          title: "Value stream costing",
          teach: [
            "Value stream costing treats a value stream, all steps for a product family from order to shipping, as one cost centre. Its costs are collected per week or month: people, machines, material, space and the support people working in it, with as few allocations as possible.\n\nAverage cost per unit = value stream costs / units shipped. Ship more with the same costs and it falls. That rewards flow, not stock.",
          ],
          why: [
            "Dividing the stream’s own costs by the units shipped needs few allocations, and it falls when more ships at the same cost. That rewards flow instead of stock.",
          ],
          simpler: [
            "Think of the budget for a theatre production. Everything for that show sits on the same sheet: the cast, the stage, the lights. The cost per ticket sold falls when more people come, with the same costs.",
          ],
          ask: [
            "r1",
            "r4",
          ],
        },
        {
          id: "box",
          title: "The box score",
          model: { id: 'eng.cost.vsc.box', after: 0 },
          teach: [
            "Maskell’s box score shows a value stream on one page each week: operational measures (on-time delivery, dock-to-dock lead time, first-time-through), capacity (productive, non-productive and available time) and financial ones (revenue, material cost, conversion cost, value stream profit).\n\nFreed capacity shows as “available”, with a plan for it, so a Lean gain is visible without pretending it is already cash.",
          ],
          why: [
            "A page with flow, capacity and money lets a team see a Lean gain each week without pretending the freed capacity is already cash.",
          ],
          simpler: [
            "Think of the dashboard of a car. Speed, fuel and temperature sit side by side, so you read the whole trip at a glance. A box score does that for a value stream.",
          ],
          ask: [
            "r3",
          ],
        },
        {
          id: "practice",
          title: "In practice: telling the board",
          teach: [
            "Value stream costing works best when people and machines mostly serve one value stream; a shared heat-treatment oven needs a simple key. Controllers still need standard costs to value stock, so many plants run both.\n\nExperts argue: Kaplan’s time-driven ABC and Maskell’s value stream costing answer different questions, product cost versus flow. A sharp question: “If we halve stock this year, what does that do to reported profit, and has anyone told the board?”",
          ],
          why: [
            "Controllers need standard costs to value stock, so both views run side by side. Warning the board early avoids a surprise when reported profit dips after a good Lean project.",
          ],
          simpler: [
            "Think of valuing a wine cellar. The bottles on the rack carry part of the cellar’s upkeep in their value, so selling bottles shifts that upkeep into this year’s books. Warn the owner before the accounts show a dip.",
          ],
          example: {
            kind: "faded",
            text: "A valve plant has €2.4 million of fixed production overhead a year and a normal volume of 120,000 valves, so each valve absorbs €20 of overhead into the stock value. This year a Lean project cuts finished goods and work in progress by the equivalent of 15,000 valves: the plant makes 105,000 and sells 120,000. Cash improves by the stock released, but the plant manager is surprised that reported profit fell.",
            ask: "How much overhead hits this year’s P&L beyond what was spent, and what would a value stream view show?",
            reveal: "Cost of sales carries €2.4 million of overhead: 120,000 valves × €20. Of that, €300,000 is old overhead released from stock; of this year’s €2.4 million, only €2.1 million was absorbed into the 105,000 valves, and the other €300,000 is charged as an unfavourable volume variance.\n\nSo the P&L carries €2.7 million against €2.4 million spent: €300,000 more, exactly the old overhead from stock. The controller shows it as volume variance (matching because sales equal normal volume). Spending did not rise; the accounts moved old overhead into this year. A value stream P&L charges this year’s actual costs and shows the real picture: same costs and sales, less stock. Warn the board before the results come out, not after.",
          },
          ask: [
            "r5",
          ],
        },
      ],
      said: "What controllers say: “Your stock cut is real cash. It also takes three hundred thousand out of this year’s profit. Let’s tell the board now.”",
      recall: [
        {
          q: "A factory counts €30 of rent in each unit. For units in stock that €30 becomes a cost in the year of sale. This year it makes 4,000 units more than it sells. What happens to this year’s profit?",
          options: [
            "It looks higher, as part of the rent moves to a later year",
            "It looks lower, as the extra units are booked as a loss",
            "It stays the same, as the rent has not changed this year",
            "It looks lower, as the stock takes up room and work",
          ],
          answer: "It looks higher, as part of the rent moves to a later year",
          why: "That puts 4,000 times €30, so €120,000 of rent, into the stock instead of into this year’s costs. The profit looks better, while not one extra euro came in. Counting this way is called absorption costing.",
        },
        {
          q: "A production line costs €180,000 a week and ships 4,500 units: €40 each. Now the same people can make 5,000, but customers still order 4,500. What happens to the average cost per unit shipped?",
          options: [
            "It falls to €36, as the line can now make more",
            "It rises, as the extra capacity costs money too",
            "It falls, as long as the extra units go into stock",
            "It stays €40, as no more units are shipped",
          ],
          answer: "It stays €40, as no more units are shipped",
          why: "The average cost is the cost of the line (the value stream) divided by the units shipped. Both stay the same, so it stays €40. It falls to €36 once 5,000 are shipped. Making units for stock does not help: those are not shipped.",
        },
        {
          q: "In many factories part of the rent counts in the value of the stock. That rent only lowers the profit when the units are sold. Why does a Lean accountant criticise this?",
          options: [
            "The material then no longer counts in the value of a unit",
            "The rules do not allow rent to be counted in the stock",
            "If you make more than you sell, you show a higher profit",
            "If you put more in stock, your profit gets smaller this year",
          ],
          answer: "If you make more than you sell, you show a higher profit",
          why: "So a manager who is judged on profit can improve his figures with units nobody ordered. Lean wants less stock, because money is tied up in it. The rules for the annual accounts do require this method, by the way.",
        },
        {
          hint: 'Is less money going out now? And is anything being made in those hours yet?',
          q: "A team keeps a box score every week: one page with figures on delivery, capacity and money. Thanks to faster setups, a machine now has 20 hours a week free. There is no work for those hours yet. How does the team put this on the page?",
          options: [
            "As a saving under money: 20 hours times the hourly rate",
            "As available time under capacity, with a plan beside it",
            "As productive time under capacity, as the machine can run",
            "As extra revenue under money, as more units can be made",
          ],
          answer: "As available time under capacity, with a plan beside it",
          why: "Not one euro less is going out and nothing extra is being sold yet, so it does not belong under money. The time only becomes productive when the machine makes something in it. If the team leaves the hours out, nobody sees that something has improved. So they stand on the page as available, with a plan to use them.",
        },
        {
          q: "A factory wants a simple view of what the work costs per product family. It follows all steps from raw material to shipping as one whole. This is called value stream costing. What belongs to it? Select all that apply.",
          kind: "all",
          options: [
            "Working out a planned cost price for each item in advance",
            "Counting rent and other fixed costs in the value of the stock",
            "Tracking how far production is from a normal year",
            "Adding up the costs of all steps together every week",
            "Spreading as few outside costs as possible with a formula",
            "Dividing the week’s costs by the number of units shipped",
          ],
          answers: [
            "Adding up the costs of all steps together every week",
            "Spreading as few outside costs as possible with a formula",
            "Dividing the week’s costs by the number of units shipped",
          ],
          why: "The people and machines work for this family, so you simply add up their costs. Everyone on the floor understands that. Planned cost prices and fixed costs in the stock belong to the classic method, and that one rewards making stock.",
        },
        {
          q: "A plant made less than planned last month. A Lean accountant explains the figures. What does each word he uses mean?",
          kind: "match",
          pairs: [
            [
              "Overhead absorption",
              "A bit of rent and other fixed costs sits in the value of each product in stock",
            ],
            [
              "Volume variance",
              "The fixed costs left over because you made less than normal",
            ],
            [
              "Box score",
              "One page a week with figures on the shop floor, the capacity and the money",
            ],
          ],
          why: "The first two belong together: if rent goes into each unit and you make fewer units than planned, some rent is left that is not in any unit. That gap is the volume variance. The box score shows what happens on the shop floor, next to the money.",
        },
      ],
      situation: {
        scene: "You’re at a maker of office chairs. Your Lean programme has cut stock by €2 million this year. The CFO, the finance director, has just warned that reported profit will be €450,000 below budget, “because of your stock reduction”. The plant manager is furious with your team.",
        ask: "How do you explain it, and what do you propose?",
        model: "The CFO is right about the accounts: fixed overhead from earlier years sat in that stock and now flows into this year’s P&L. It is a one-off book effect; spending didn’t rise and cash improved by €2 million. I’d ask the controller to show it as a separate line, so the board sees the operational result apart from the absorption effect, and to start a simple value stream P&L next to the standard costs.",
        rubric: [
          "Confirms the absorption effect instead of denying it",
          "Separates the one-off book effect from the cash and operational result",
          "Proposes a separate line and a value stream view with the controller",
        ],
      },
      sayIt: "Explain to a plant manager in 60 seconds why cutting stock can lower reported profit this year, and why that is no reason to stop.",
      terms: [
        {
          term: "Standard cost",
          def: "The planned cost of a product: standard material, standard hours × rate, and overhead.",
        },
        {
          term: "Overhead absorption",
          def: "Putting fixed production overhead into the stock value, as IFRS requires (IAS 2).",
        },
        {
          term: "Volume variance",
          def: "The difference between actual and normal volume, times the fixed cost per unit.",
        },
        {
          term: "Value stream costing",
          def: "Collecting all costs of a value stream per period, with few allocations, and dividing by units shipped.",
        },
        {
          term: "Box score",
          def: "A weekly one-page view of a value stream: operational, capacity and financial measures.",
        },
      ],
    },
    {
      id: "eng.cost.savings",
      gist: "Translate an improvement into the controller's rates and volumes with a savings bridge, and separate the effect of price from volume.",
      title: "Savings a controller signs",
      pre: [
        {
          q: "Thanks to your project less overtime is needed. You want to write down how much money that saves. Which amount per hour do you use?",
          options: [
            "Your own estimate of what an hour of work really costs",
            "The hourly rate of the controller, with the premium for evenings",
            "The average hourly wage that other plants pay",
            "The lowest hourly wage for overtime in the plant",
          ],
          answer: "The hourly rate of the controller, with the premium for evenings",
          why: "The controller guards the plant’s figures and has to find your amount in his books. With your own estimate you talk about the rate instead of the saving. An amount that is too low is as wrong as one that is too high.",
        },
      ],
      parts: [
        {
          id: "bridge",
          title: "The savings bridge and its rates",
          teach: [
            "Savings are hard (money leaves the books) or soft (freed time), and a baseline and annualising turn them into a yearly net figure. This lesson adds the cost engineer’s part: turning an operational change into the controller’s own accounts, rates and volumes, so the controller can sign it.\n\nThe tool is a savings bridge: KPI change → physical change → cost line → rate → euros. Every link must be checkable by someone else.",
            "An example of a savings bridge: scrap from 4% to 2.5% of 280,000 castings → 4,200 fewer scrapped castings → aluminium, energy and die wear → €6.10 of variable cost each → €25,620 a year.\n\nUse the controller’s rates, not your own: the standard costs, the split between fixed and variable and the hourly wage with premiums, as the controller uses them. If you disagree with a rate, raise it, but don’t quietly use a better one.",
          ],
          why: [
            "A saving only convinces when each link from the KPI to the euros can be checked by someone else. The bridge makes the chain visible, so nothing is taken on trust.",
            "The accounts use the controller’s rates and splits, so a saving in other rates cannot be found in them. A better rate used quietly makes the whole claim doubtful.",
          ],
          simpler: [
            "Think of a relay of runners handing over a baton. A saving only counts if the baton passes cleanly through every runner, from the change on the work floor to the euros in the books.",
            "Think of exchanging money abroad. You must use the bank’s rate of the day, not the rate you hoped for, or the numbers will not match the statement.",
          ],
          ask: [
            "r5",
          ],
        },
        {
          id: "price",
          title: "Separate your effect from price",
          teach: [
            "Separate your effect from price and volume. Actual costs move for many reasons: more orders, a higher energy price, a cheaper steel contract. Measure the saving as the change in rate times actual volume times current price.\n\nA material price drop is a price variance that belongs to purchasing; a volume rise belongs to sales. Claiming them makes the whole savings register suspect: the list of all projects’ savings that finance keeps.",
          ],
          why: [
            "Costs move for many reasons, so only the part caused by your change counts. Valuing the rate change at actual volume and today’s price leaves price and volume effects to purchasing and sales.",
          ],
          simpler: [
            "Think of a baker who buys a more efficient oven in the same month that the flour price falls. The total bill goes down, but only part of it is thanks to the oven. Only that part counts as your saving.",
          ],
          ask: [
            "r0",
            "r2",
          ],
        },
        {
          id: "proof",
          title: "Proof: the budget take-down",
          model: { id: 'eng.cost.savings.proof', after: 0 },
          teach: [
            "The strongest proof is a budget take-down: the controller lowers next year’s budget for that cost line, or the headcount, by the saving, and the plant manager signs. A saving that nobody will take out of the budget is not believed.\n\nKeep stock out of the P&L savings: a cash release goes into the working-capital report. And watch double counting: two projects claiming the same overtime or the same scrap.",
          ],
          why: [
            "A saving that is taken out of the budget shows up in the numbers the plant is judged on. Counting stock cash or shared overtime twice only inflates the total.",
          ],
          simpler: [
            "Think of a colleague who says they will save on travel costs. It is only believed when the monthly travel allowance is actually lowered. A good plan on paper convinces nobody.",
          ],
          ask: [
            "r1",
            "r3",
          ],
        },
        {
          id: "practice",
          title: "In practice: the savings register",
          teach: [
            "What you see: a savings register with a status per line, such as idea, validated by finance, in the budget, realised, and a check every quarter.\n\nExperts argue whether savings count against last year’s actuals or against the budget; agree it per company and stick to it. Consultants like gross numbers, controllers net ones, after the cost of getting the saving. A sharp question: “Which account, which rate, which volume, and will you take it out of next year’s budget?”",
          ],
          why: [
            "A register with statuses shows how far each saving is from the accounts. Agreeing the baseline and the net view early avoids arguments about what counts.",
          ],
          simpler: [
            "Think of the scoreboard of a match where each point is marked as scored, checked by the referee or only claimed. Only checked points count in the final table.",
          ],
          example: {
            kind: "faded",
            text: "Back at the die-casting plant a year later. Scrap fell from 4% to 2.5%. Meanwhile volume rose from 250,000 to 280,000 castings, and the aluminium price fell, so aluminium per casting dropped from €4.00 to €3.60; energy and die wear stayed at €1.50 and €1.00. The plant manager wants to report the drop in total scrap cost; the purchasing manager says part of any drop is the cheaper aluminium.",
            ask: "What saving can the controller sign, and how does it compare with the drop in total scrap cost?",
            reveal: "At actual volume the old rate would have scrapped 11,200 castings; the new rate scraps 7,000: 4,200 fewer. At today’s variable cost of €6.10 a casting (aluminium €3.60, energy €1.50, die wear €1.00), that is €25,620 a year.\n\nTotal scrap cost fell less, from €65,000 to €42,700, a drop of €22,300, because volume grew. The cheaper aluminium is purchasing’s price variance; valuing at today’s price leaves it out of your figure. So the project saving is €25,620. Put the bridge on one page and let the controller check each link.",
          },
          ask: [
            "r4",
          ],
        },
      ],
      said: "What engineers say: “Scrap rate times actual volume times today’s price. Purchasing keeps the aluminium price, sales keeps the volume, we keep the rate.”",
      recall: [
        {
          q: "Energy use fell from 0.80 to 0.65 kWh per part. Last year the plant made 500,000 parts and paid €0.25 per kWh. This year it is 400,000 parts and €0.20. How do you work out the yearly saving?",
          options: [
            "0.15 kWh, times the volume and power price of last year",
            "Last year’s energy bill minus this year’s bill",
            "0.15 kWh, times the average volume of the two years",
            "0.15 kWh, times this year’s parts and price",
          ],
          answer: "0.15 kWh, times this year’s parts and price",
          why: "0.15 kWh per part, times 400,000 parts and €0.20, gives about €12,000 a year. The difference between the two bills is much larger, but that is also because fewer parts were made and power became cheaper.",
        },
        {
          q: "Project A reports a saving of €40,000 a year, of which €15,000 is Saturday overtime that has stopped. Project B reports €25,000, including that same overtime. You add up the plant's savings. What do you do with that €15,000?",
          options: [
            "Count it once, because the plant saves it once",
            "Count it twice, because both projects worked on it",
            "Leave it out, because it is unclear who achieved it",
            "Count it once, and drop the rest of project B",
          ],
          answer: "Count it once, because the plant saves it once",
          why: "The wage bill drops by €15,000, not €30,000. That both projects worked on it does not make the amount larger. The rest of project B is real and stays. Who gets the saving to their name is for the projects to agree; for the total it makes no difference.",
        },
        {
          q: "Because of your project fewer parts are rejected, so you throw away less material. Meanwhile that material gets 8% cheaper. What do you do with that price drop in your saving?",
          options: [
            "Add it to your saving, since total costs fell",
            "Leave it out: it is a price variance for purchasing",
            "Subtract it from your saving to be on the safe side",
            "Split it between your project and purchasing",
          ],
          answer: "Leave it out: it is a price variance for purchasing",
          why: "Your project brings fewer kilos, not a lower price per kilo. So count the saved kilos at today’s price. If you count the drop too, it is in the books twice: with you and with purchasing.",
        },
        {
          q: "A project claims a saving on the plant’s costs. What convinces a controller most that such a saving is real?",
          options: [
            "A detailed slide signed by the project team and the consultant",
            "A saving calculated with the best week as the run rate",
            "The plant manager agrees to take it out of next year’s budget",
            "A benchmark showing that other plants achieved the same savings too",
          ],
          answer: "The plant manager agrees to take it out of next year’s budget",
          why: "Someone who cuts his own budget will be short of money next year if the saving is not real. So you only do that if you believe in it. A signature on a slide costs nobody anything, and what other factories achieved proves nothing about this one.",
        },
        {
          q: "A project lead writes down how much money his project saves per year. Which of these make that amount too high? Select all that apply.",
          kind: "all",
          options: [
            "He uses the hourly rate that the controller uses too",
            "He counts that the material got cheaper on the market",
            "He has the plant manager cut the budget by that amount",
            "He counts overtime that another project already claims",
            "He counts cash from reduced stock as if it came back every year",
            "He checks each quarter whether the saving is still there",
          ],
          answers: [
            "He counts that the material got cheaper on the market",
            "He counts overtime that another project already claims",
            "He counts cash from reduced stock as if it came back every year",
          ],
          why: "A lower market price is not his work, and the same overtime disappears just once. Less stock gives cash one time, not a saving per year. The other three make the amount more credible.",
        },
        {
          q: "A team has less rework and wants to know what that saves in money. Put the steps in the right order.",
          kind: "order",
          items: [
            "Establish by how many percent of the parts rework has dropped",
            "Turn that percentage into hours of rework per week",
            "Find the cost line those hours sit on, such as overtime",
            "Ask the controller for the hourly rate of that cost line",
            "Multiply the hours by that rate, for a whole year",
          ],
          why: "You cannot pay a percentage, but you can pay hours. Only when you know which line they sit on do you know which rate applies: an hour of overtime costs more than an ordinary hour. This way the controller can check each step.",
        },
      ],
      situation: {
        scene: "You’re three months into a Lean programme at a plant that makes truck axles. The steering group wants a savings figure for the group. Your team’s spreadsheet says €1.4 million; the controller says about €600,000 can be signed off and the rest can’t be trusted.",
        ask: "How do you get to a figure both sides can defend?",
        model: "Sit down with the controller line by line. For each saving, a savings bridge: which KPI, which physical change, which cost line, the controller’s rate and the actual volume. Take out price and volume effects, double counts and the stock cash, which goes to the working-capital report. What remains hard goes in the register as validated; freed capacity goes on a separate line with a plan. Then ask the plant manager which lines the plant manager will take out of next year’s budget.",
        rubric: [
          "Works line by line with the controller, using the controller’s rates and actual volumes",
          "Removes price, volume, double counts and stock cash from the P&L savings",
          "Asks for a budget take-down on the validated lines",
        ],
      },
      sayIt: "Explain to a project team in 60 seconds how a savings bridge turns a KPI improvement into a figure the controller will sign.",
      terms: [
        {
          term: "Savings bridge",
          def: "The chain from KPI change to physical change, cost line, rate and euros, each link checkable.",
        },
        {
          term: "Price variance",
          def: "The part of a cost change caused by a price change, such as cheaper material; it belongs to purchasing.",
        },
        {
          term: "Savings register",
          def: "Finance’s list of all projects’ savings, each with a status from idea to realised.",
        },
        {
          term: "Budget take-down",
          def: "Lowering next year’s budget by a saving, signed by the manager who owns it.",
        },
        {
          term: "Double counting",
          def: "Two projects claiming the same saving.",
        },
      ],
    },
  ],
};
