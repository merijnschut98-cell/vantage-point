# Proposal: Het model achter het dashboard (`perf.model`)

29 December 2026. A proposal for Merijn to judge. No lesson is written and nothing is wired. First sketch: proposal 6 and part 3 of `docs/superpowers/plans/2026-12-23-roadmap-proposal.md`.

**Verdict: a full module is not justified. Two topics and eight lessons at most, and first a cold test of eight questions.** Of the sixteen squares in the sketch, about half are already taught in the app (section 3). The core of Power BI is in one existing lesson, `eng.industry40.powerbi`, and Merijn builds dashboards himself, so he may know part of the rest.

## 1. Why he needs it

He builds Power BI dashboards for clients, and a total that is wrong usually looks just as neat as one that is right. The app tells him to use a star schema and to divide sums, but not how a wrong total comes about or how he finds it in a model that someone else built. With this he can say in a meeting why two pages of the same report disagree, before the client stops believing both.

## 2. Topics and levels

Each cell says what this level teaches that the level below does not.

| Topic | Basis | Werkkennis | Gevorderd | Expert |
|---|---|---|---|---|
| `grain` Tabellen en korrel | See what one row stands for, and which question a table cannot answer | Connect two tables, and see what happens to rows without a partner | Two tables with a different grain, such as a plan per week and output per shift | The description changes over time: a machine moves to another line |
| `filters` Filters en totalen | How a click travels from a description to the numbers | Why the same measure gives another number in every cell, and why a total is not the sum of its rows | Filters that arrive by two routes, and one table with two dates | Judge a model someone else built: test it, decide who sees what, repair or rebuild |

No formula is typed or read. Lessons teach the idea, and name the Power BI word once.

## 3. Overlap, lesson by lesson

Read for this proposal: the eight `perf` modules (branches `perf-w1` to `perf-w7`; w7 holds them all; `perf.data` is live), and also `eng.industry40` and `eng.itbasics`, where the real overlap is. The nearest lessons were read in full, the others by their summary line and the titles of their micro lessons.

### What goes out of the sketch

| Sketched | Already taught in |
|---|---|
| Facts and descriptions in separate tables | `eng.industry40.powerbi` (with a model card of the star), `eng.itbasics.datamodel` |
| A column is stored, a measure is worked out when you look | `eng.industry40.powerbi` |
| A ratio is the sum divided by the sum | `eng.industry40.powerbi`, `perf.data.mix` |
| One definition per KPI in all reports, and who may change it | `perf.kpis.dictionary`, `perf.kpis.change` |
| Where the data comes from, yesterday's figures, a time on the page | `eng.industry40.pipeline`, `.powerbi`, `eng.itbasics.reports`, `perf.dashboards.layers` |
| Handing over, an owner, switching off | `perf.dashboards.owner` |

So the topics "Maten" and "Verversen, toegang en overdracht" disappear. Three pieces of them survive and move: why a total differs from its rows (`context`), who sees which plant (`review`) and testing before release (`review`).

### Where this module stops and links

| Existing lesson | It teaches | This module |
|---|---|---|
| `eng.industry40.powerbi` | Three layers, star, measures that divide sums, refresh, one shared model | **The closest neighbour.** It says what a good model looks like; we show what goes wrong without one. We do not draw the star again |
| `eng.itbasics.tables` | Keys; each fact in one place | `match` starts after it |
| `eng.itbasics.datamodel` | Double counting by joining two long tables; empty is not zero | `row` shows double counting inside one wide sheet, without a join; then links |
| `eng.itbasics.reports` | Four reasons why two reports disagree | `review` is about differences that remain when those four are equal |
| `eng.itbasics.sql` | A join drops rows without a match | `match` shows that the Power BI model does the opposite: it keeps them under a blank name |
| `eng.industry40.ownership` | Owners, access by role, personal data | Link in `review` |
| `perf.data.record` | One record, one thing, when you collect | `row` is its mirror: reading a table that already exists |
| `perf.data.mix` | A total falls while every group improves | Link in `context` |
| `perf.data.path`, `.reconcile`, `.twoway` | Walk one number back; compare two lists; check against the floor | `review` stays inside the model and links for the source |
| `perf.kpis.dictionary`, `.change` | The meaning of a number, in one place | Link in `review` |
| `perf.kpis.tree` | From a goal to a team's numbers | No overlap |
| `perf.dashboards` (all 16) | What to show, to whom, how | No overlap except `layers` and `owner`, linked |
| `perf.goals`, `perf.variation`, `perf.rhythm`, `perf.behaviour`, `perf.conversation` | Goals, chance, meetings, behaviour, talks | No overlap found |

### Two corrections to the sketch

1. "An export to Excel escapes row-level security" is not right as written. Microsoft says an export holds only what that person may see (S8). What is true: these rules only limit people with the Viewer role (S7), and once a file is saved it can be passed on to anyone. The second half is our own reasoning.
2. "Comparing with last year needs a full date table" is true for the classic way. Microsoft now recommends a newer way based on calendars that does not need one (S5, S6). So this is not taught as a fixed rule.

## 4. The lessons

All scenes and figures are invented and are labelled as examples. The sample question carries the right answer in bold; in the app it must be spread over the four places.

Film: none at first. `travel` is the only candidate, because a filter that moves through a model is motion; Microsoft explains it with an animation too (S2). A card that turns from "before the click" to "after the click" may do the same. Decide once the lesson has been read.

### Topic `grain`: Tabellen en korrel

**1. `perf.model.row`, Basis: Waar staat één rij voor?**
- One question: what is one row in this table, and what can you therefore not ask it?
- Micro lessons (4): Three rows tell you a lot; Which question does it answer?; The amount that is repeated; Say it in one sentence.
- Scene: a client mails an Excel sheet with 40 columns and the words "everything is in there".
- Model card: grain, after the Kimball Group (S9): the same week as a table per stop, per shift and per week, with a question each can and cannot answer.
- Sample: *In a client's sheet each row is one line of an order. The column "order amount" shows the amount of the whole order. An order of 600 euros has three lines, and your report shows 1,800 euros. What happened?*
  - The order was loaded again at each of three refreshes
  - **The amount belongs to the order, but every line repeats it**
  - The three lines each have a price that is too high
  - The report adds up open orders and delivered orders
  - Why: one row stands for a line, the amount for a whole order. Adding the column counts it once per line. The report gives no warning.

**2. `perf.model.match`, Werkkennis: Rijen zonder partner**
- One question: what happens to rows that find no match in the other table?
- Micro lessons (4): One list, each name once; The bar without a name; A name that is in the list twice; Count before and after.
- Scene: scrap per machine, with one unnamed bar that is higher than most of the others.
- Model card: own drawing, two tables with one row that lands on a blank line.
- Sample: *A chart shows scrap in kilos per machine. One bar has no name and holds 40 of the 300 kilos. Every row in the scrap table has a machine number. What do you check first?*
  - Whether the last refresh stopped before it was done
  - Whether a filter on the page hides some machine names
  - Whether the kilos were filled in on every row
  - **Whether each of those numbers is in the machine list**
  - Why: Power BI puts facts without a match under a blank name (S2). The kilos are there, so they were loaded and filled in. A filter would leave a machine out, not take away its name.

**3. `perf.model.twograins`, Gevorderd: Een plan per week, productie per dienst**
- One question: how do you put two tables side by side that do not have the same grain?
- Micro lessons (5): Where the grain differs; Share the descriptions; What a day shows of a week's plan; Compare at the level both have; Divide the plan, or not?
- Scene: a plant where planning works per week and the shop floor writes down output per shift.
- Model card: two fact tables that share the same calendar and line list, after Kimball's conformed dimensions (S10).
- Sample (best answer): *Planning gives a plan per week. Output is stored per shift. The report shows the whole week's plan on Monday and nothing on the other days. Planning has made no plan per day. What do you propose to the plant manager?*
  - **Compare with the plan per week, and show output alone per day**
  - Divide the weekly plan by five and compare on every day (also defensible)
  - Copy the weekly plan to each day, so that no day is empty
  - Link the two tables directly to each other on the week number
  - Why: a comparison is only fair at the level both tables have. Dividing by five is right as soon as planning agrees that this is the plan per day; now you would be inventing one. Copying counts the plan several times.

**4. `perf.model.history`, Expert: De machine die verhuist**
- One question: which past do you show when a description changes?
- Micro lessons (5): The list only knows today; Overwrite or add a row; Which past does the client want?; When the source never kept it; Put the choice in writing.
- Scene: a press that moved to another hall, and a report in which last year suddenly looks different.
- Model card: before and after, two ways to handle a change: overwrite (type 1) and add a row (type 2), after Kimball (S11, S1).
- Sample: *A press moved from line A to line B in June. The machine list only holds the current line. Since then line A has fewer stops in last year's figures too. The client compares lines over the years, and machines move often. What do you advise?*
  - Compare the machines from now on, and no longer the lines
  - Keep the list, and put a note about the move on the chart
  - **Keep in the list which line each machine was on, and when**
  - Put the press back on line A until the year has ended
  - Why: the old stops must stay with the line where they happened. A note is enough for one move; here it happens often. Comparing machines answers another question than the one the client has.

### Topic `filters`: Filters en totalen

**5. `perf.model.travel`, Basis: Hoe een klik door het model reist**
- One question: why does a click change one chart and not the other?
- Micro lessons (4): From the list to the numbers; Follow the line; No route, no filter; Try it with one click.
- Scene: the first demo to a team leader, who clicks on "night shift" and sees only half of the page move.
- Model card: own drawing, front before the click and back after it, with one table that is not connected.
- Sample: *You click on "night" in a list of shifts. The chart with stops changes. The scrap total stays the same, whichever shift you click. The scrap table does hold the shift of every row. What is the most likely cause?*
  - The scrap figures have not been refreshed today
  - The night shift made as much scrap as the other shifts
  - The scrap was entered per day and not per shift
  - **The list of shifts has no link to the scrap table**
  - Why: a filter travels along the links in the model (S2). Without a link the total stays whole. Equal scrap would still give a smaller number per shift than for all shifts together.

**6. `perf.model.context`, Werkkennis: Het totaal is geen optelling**
- One question: why is the total not what the rows add up to?
- Micro lessons (4): Every cell asks again; The total row asks too; Counting people and counting jobs; Say it before someone takes out a calculator.
- Scene: a plant controller who adds up a table on paper during your presentation.
- Model card: own drawing, a small table in which every cell carries its own question.
- Sample: *A table counts technicians who worked: 12 in region North, 9 in region South, and 18 in total. The controller says: "That should be 21." The table is right. How can that be?*
  - Three technicians were left out because of a missing region
  - **Three technicians worked in both regions and count once**
  - The total was last refreshed before the two regions were
  - The total leaves out the technicians who worked part-time
  - Why: the total counts different people, not the rows above it. Someone who worked in both regions is in both rows, but is still one person.

**7. `perf.model.paths`, Gevorderd: Twee routes, twee datums**
- One question: along which route does this filter reach the numbers?
- Micro lessons (5): A link that works both ways; Two routes to one table; One order, two dates; Choose the date out loud; Two pages, two answers.
- Scene: a small change late on Thursday, and on Friday a total that nobody touched has moved.
- Model card: own drawing, one table that can be reached by two routes.
- Sample: *A colleague makes the link between products and stock work both ways, so that the product list only shows what is in stock. Since then a click on a warehouse also changes the sales total. The sales themselves are the same. What is going on?*
  - The sales table now also holds the rows of the stock table
  - The product list now shows some products more than once
  - **The click now reaches sales as well, through the products**
  - The sales total now shows the value of the stock
  - Why: the filter can now go from stock to products and on to sales. Microsoft advises using two-way links as little as possible, also because they can confuse readers (S3).

**8. `perf.model.review`, Expert: Het model van een ander**
- One question: can you trust this model, and do you repair it or start again?
- Micro lessons (6): Work out one known week; Read the drawing in five looks; Who sees which plant?; Repair or rebuild; Test before it goes live; What you tell the client.
- Scene: a report whose maker has left, a client who uses it every Monday, and two weeks for you.
- Facts: rules per row limit only people with the Viewer role (S7). Refreshing stops after four failures in a row, or when nobody has opened the report for two months (S12).
- Model card: own drawing, five things to look at in a model drawing.
- Sample: *You take over a report from someone who has left. Its scrap total is 6 percent above the plant's own list. Both use the same definition, the same week and the same moment of refreshing. The client uses the report on Monday. What do you do first?*
  - Build a clean model next to it and compare the two totals
  - Ask the plant which total they have trusted until now
  - Check whether the KPI card describes scrap the same way
  - **Take one line in one week and compare the rows behind it**
  - Why: a small piece shows which rows are double or missing. The definition is the same, so the card will not explain it. Rebuilding may come later, once you know what is wrong.

## 5. The cold test comes first

- The eight sample questions above are the test. The right answers are then taken off, the places mixed and the questions translated and read cold, in Dutch. Cost: one short agent run.
- Seven or eight right without reading anything: do not build the module. Add two micro lessons to `eng.industry40.powerbi` instead (`context` and `history` are the furthest from what is there).
- Four to six right: build only the topic where he missed most. A module needs at least two topics, so that topic then goes into `perf.data`, which has four now and may have up to eight.
- Three or fewer right: build the two topics as proposed.
- Eight questions are few, so his own feeling counts as much as the score.
- Merijn should not read section 4 before he takes the test, because the right answers are in it.

## 6. Practice test

- 28 items: 14 per topic. Per level: 10, 6, 6, 6. A level test needs at least ten items at Basis, and with two topics that is five each. This meets every minimum in `validatebank.js`.
- No formulas, no sums beyond one addition that is on the card.
- At least three kinds of question per topic; matching suits this subject (table and question, symptom and cause). Small tables stand in the question itself.
- What a wrong option may use: "it must be the refresh", "a total is always the sum", "no error message means the number is right", "linking on more columns is safer", "two-way links are handy".
- The eight sample questions never come back in the bank.

## 7. Size of the work

- Cold test: one short run. If the module goes ahead: about ten agent runs (two writers, two reviews, one cold reading, one guessing test, bank and its reading, cards and wiring, one final review).
- Place: field "Data en besluiten", after "Data waarop je kunt sturen".
- Depends on: the Prestaties waves. `perf.kpis` and `perf.dashboards` must be live, because the module links to them.
- Upkeep: Power BI words and limits change. Every fact from S1 to S8 and S12 gets a date in the draft and a check once a year.

## 8. Sources, opened 29 December 2026

The date behind a Microsoft page is the "last updated" date in the page itself.

| | Source | Used for |
|---|---|---|
| S1 | Microsoft Learn, Understand star schema (16 Dec 2026). https://learn.microsoft.com/en-us/power-bi/guidance/star-schema | Same grain in a fact table; one active link between two tables; more than one date; type 1 and 2 |
| S2 | Microsoft Learn, Model relationships (7 Oct 2026). https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand | Filters travel along a route; the blank row; ambiguous routes |
| S3 | Microsoft Learn, Bi-directional relationship guidance (16 Dec 2026). https://learn.microsoft.com/en-us/power-bi/guidance/relationships-bidirectional-filtering | Use two-way links as little as possible |
| S4 | Microsoft Learn, Many-to-many relationship guidance (16 Dec 2026). https://learn.microsoft.com/en-us/power-bi/guidance/relationships-many-to-many | A plan at a coarser grain lands on the first day; advice against linking two fact tables |
| S5 | Microsoft Learn, Date tables (16 Dec 2026). https://learn.microsoft.com/en-us/power-bi/guidance/model-date-tables | Demands on a date table |
| S6 | Microsoft Learn, Time intelligence (7 Oct 2026). https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-time-intelligence | The newer way, without a complete date table |
| S7 | Microsoft Learn, Row-level security (24 Nov 2026). https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security | Limits only the Viewer role |
| S8 | Microsoft Learn, Export data (27 Nov 2026). https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-export-data | An export holds only what you may see |
| S9 | Kimball Group, Grain (no date). https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/grain/ | Grain is what one row stands for, chosen first |
| S10 | Kimball Group, Conformed dimensions (no date). https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/conformed-dimension/ | Two fact tables in one report through shared descriptions |
| S11 | Kimball Group, Type 2 (no date). https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-2/ | A new row when a description changes |
| S12 | Microsoft Learn, Scheduled refresh. https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh | Four failures, two months |
| S13 | Alberto Ferrari, Why Power BI totals might seem wrong, SQLBI, 25 October 2022 (summary only; the explanation is a video). https://www.sqlbi.com/articles/why-power-bi-totals-might-seem-wrong/ | Totals are not the sum of the rows, and are still right |

### Not confirmed

- The Learn page on date tables calls the older way "classic"; which version a client's report uses must be looked at on the spot.
- The full SQLBI explanation of totals was not read. The writer opens the article itself.
- "No link, so the same total for every shift" follows from S2 but is not written there as such. Try it once in Power BI before the lesson goes live.
- The same holds for the warehouse example in lesson 7.
- How much Merijn already knows: only the cold test tells.
