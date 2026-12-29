# world.power: Macht en politiek / Power and politics. The writing plan

Status: plan only, written 26 December 2026 and brought in line with Merijn's answers of 29 December 2026 (section 8; verbatim at the end of `docs/superpowers/plans/2026-12-22-rulings.md`). No lessons and no code. Five writers (one per topic), one reviewer per topic, a cold reader, then a bank writer work from this file.

The module and its table of four topics by four levels were approved by Merijn (`docs/superpowers/specs/2026-12-18-the-world-design.md`, 2.3). His answer on war (29 December) asks for lessons about the wars of today next to the closed ones. That work is a **fifth topic, `conflict`, of four lessons**, so the module has 20 lessons in five topics; the four approved topics keep their sixteen lessons and their ids from `index.js`: `netherlands`, `eu`, `systems`, `order`.

Why a fifth topic and not a rebuilt `order`, and what it costs in the app:

- The validator asks exactly four levels per topic and two to eight topics per module (`checkTopics` in `src/content/courses/validate.js`). A topic with a fifth lesson is refused there, and the level check, the openers and the bank all read a lesson's level from its place among those four. A fifth topic of four lessons breaks none of that and needs **no new app code**: `perf.goals` has five topics and four Engineering modules have six, all live.
- Rebuilding `order` to make room would drop or halve the UN, the veto, Article 5 or the three lenses, which he approved, and would press closed wars, present wars and their reading into one lesson.
- At wiring (step 8 of section 7.1) the fifth topic is one more entry in `comingTopics` and then in `topics` of `world.power` in `index.js`, and one more row in the table of the world design, 2.3. That is data and a document, no code.

How to read the source marks: `[N3]`, `[E7]` and so on point to section 9, where every source has its address and the date it was opened (26 December 2026, or 29 December 2026 where the table says so). **(check)** means: not opened, or opened and refused; each has a number in the source run list at the end of section 9. A writer opens it first; if it does not open, the fact goes out or is claimed less.

## 0. The learner, and the three rules that decide most choices

Merijn: 28, Dutch, junior Lean consultant at industrial and grid companies, reads on his phone in short sessions. He wants to follow the talk at a client's table and the news. He does not want to become a political scientist.

1. **Rules and roles last, people and numbers of seats do not.** A lasting lesson names institutions, organisations, rules and closed events with their year. It never names a living politician, a Dutch party, a seat count of a party or a poll standing. Those live in "Wereld nu" (`briefs/world-now-weekly.md`), where they expire. Where a government or an organisation is quoted, it is quoted by its office ("a spokesperson of the White House", "the association of grid operators"), with the date.
2. **The app never says who is right.** Section 3 lists the twelve places where a writer slips, with the wording rule for each. No question has a view as its key. What a vote of the United Nations, a court or a dated record settles is a fact and may stand in the app's own voice, with its source; why it happened and what should follow are views, each with its holder, in words that holder would accept.
3. **Every lesson ends at his table.** Each lesson has one scene from his work or his dinner table, and its questions make him weigh something there: which desk, which stage, which reading of a headline, which question to ask next.

4. **Two running wars are named, in one topic only.** Merijn (29 December): "One or more wars that are over, but then there should also be lessons about wars these dates, and how they differ from the past." For this module that replaces the ruling of 23 December that running conflicts belong only in "Wereld nu". The three closed wars and the two running ones are fixed in section 2.1, with what is settled and what is disputed. A running war is named only in topic `conflict` (lessons 19 and 20); everywhere else the examples are closed. The state of this week stays in "Wereld nu": a lesson gives dated facts that stay true ("begon op", "stemde op") and says once that the war was still going on when the lesson was written.

Israel and Palestine: nowhere in this module. No case, no example, no map, no question, not as "you see this today" (Merijn, 24 December, confirmed 29 December). A writer who needs a veto example, a disputed border or a ceasefire takes one of the closed cases of section 2.1. Mind the sources: the conflict counts of [W1] and [W2], the report of [S4] and the parlement.com list of cabinet crises [N12] (the crisis of August 2025) all name it. Those lines are not quoted, not summed up and not used as an example; a total that includes them may be used as a total.

## 1. Per topic: what each level adds, and why he wants it

### netherlands: Nederland bestuurd / Governing the Netherlands

| Level | Lesson | Adds that the lower level does not | Why he wants it |
|---|---|---|---|
| Basis | `world.power.hague` | The words: Tweede Kamer, kabinet, regering, coalitie, oppositie, and how 150 seats are filled | So he can follow the eight o'clock news and a colleague's "het kabinet wil..." without mixing up cabinet and parliament |
| Werkkennis | `world.power.law` | The route of a law, step by step, and the other layers: Eerste Kamer, provinces, municipalities, water boards | A client waits for "the law" or a permit: he can ask at which step it is and which layer decides |
| Gevorderd | `world.power.cabinet` | Why it goes the way it goes: forming a cabinet, what a coalition agreement binds, the routes by which a cabinet ends (real cabinets by year and subject), and what "demissionair" means for a file | A cabinet falls: he can say what that does to the subsidy, the law or the grid plan his client depends on, and what it does not |
| Expert | `world.power.polder` | Who is heard before a decision: polder, the advisers (Raad van State, SER, CPB), lobbying, and where in the route influence is still possible, shown on the grid sector and the Energy Act with the real organisations | A director says "we moeten in Den Haag gehoord worden": he can ask through whom, at which step, and what an advice is worth; and he knows who speaks for whom in the sector he works in |

### eu: De Europese Unie / The European Union

| Level | Lesson | Adds | Why he wants it |
|---|---|---|---|
| Basis | `world.power.union` | What the EU is and why it began; that EU, euro zone and Schengen are three different circles | At lunch "Europa" means three different things in one sentence; he can tell which is meant |
| Werkkennis | `world.power.brussels` | Who does what: Commission, Parliament, Council, and the two other "councils" people confuse with it | The news says "Brussel heeft besloten": he can ask who, and whether it is a proposal or a law |
| Gevorderd | `world.power.rules` | How an EU rule reaches a plant: regulation against directive, the delay and the differences between countries | A client with plants in two countries asks why the same EU rule starts on different dates; NIS2 and the Machinery Regulation are on his desk |
| Expert | `world.power.enlarge` | Who has the last word: majority against unanimity, how a country joins, and the pull between national and European power, each with the views | Dinner talk about "Oekraïne bij de EU" or "het veto afschaffen": he can lay out what the rule is and who argues what |

### systems: Staatsvormen en verkiezingen / Forms of government and elections

| Level | Lesson | Adds | Why he wants it |
|---|---|---|---|
| Basis | `world.power.regimes` | The words: democracy, autocracy, monarchy, republic; who holds power and who checks it; president against prime minister | Foreign news: he knows why a French president and a Dutch premier are not the same kind of job |
| Werkkennis | `world.power.voting` | The mechanism: how the same votes give different seats under proportional rules, districts, a threshold and the American electoral college | Election night abroad: he can explain "meer stemmen, toch verloren" to the table |
| Gevorderd | `world.power.backslide` | How a democracy weakens step by step or recovers, how an index such as V-Dem measures that, how five named countries score with each government's own reply, and what the critics say | A headline "driekwart van de wereld leeft in een autocratie" or "de VS zakt op de democratie-index": he can say who counted, how, what the country itself answers, and what the number hides |
| Expert | `world.power.polls` | Reading a poll and a result as an informed person: margins, what a "shift" is worth, and why each voting system grows its own party landscape | "Partij X stijgt twee zetels": he can say whether that is news, and why the Netherlands has fifteen parties and the United States two |

### order: Internationale orde en conflict / World order and conflict

| Level | Lesson | Adds | Why he wants it |
|---|---|---|---|
| Basis | `world.power.un` | What the UN and NATO are, what each is for, and what neither is | "Waarom doet de VN niets?" and "de NAVO moet ingrijpen" at the table: he knows which club can do what |
| Werkkennis | `world.power.council` | The two rules people quote: the veto in the Security Council and Article 5, read from the text | He can correct "artikel 5 betekent automatisch oorlog" and explain why one country can stop a resolution |
| Gevorderd | `world.power.war` | Mechanisms: why war happens although it is costly for both, deterrence, the security dilemma, the tools between words and war, and how wars usually end; each shown on a closed war | A colleague says "ze zijn gewoon gek": he can offer the calmer question, what does each side not know or not trust? |
| Expert | `world.power.lenses` | Three lenses (realism, liberalism, constructivism) to read the same news in more than one way, and what each leaves out | A manager states with great certainty "het gaat altijd om macht": he can name the lens and ask the question another lens would ask |

### conflict: Oorlog toen en nu / War then and now

New on 29 December (Merijn's answer P3). The topic goes last in the module.

| Level | Lesson | Adds | Why he wants it |
|---|---|---|---|
| Basis | `world.power.wartypes` | The words: conflict against war, a war between states against one inside a state, ceasefire against peace; how researchers count, and the two rules every report leans on (the ban on force, the protection of civilians) | The news says "conflict", "oorlog", "operatie" and "bestand" in one item: he knows what each word claims |
| Werkkennis | `world.power.closed` | The course of a war from first shot to what stays open, on three wars that are over: the Falklands (1982), Iran and Iraq (1980 to 1988), Bosnia (1992 to 1995); three ways the fighting stopped | Someone says "dat eindigt pas als een van de twee wint": he has three real endings at hand, and what each left unsolved |
| Gevorderd | `world.power.today` | Why the wars of today are not those of the past, on Ukraine (since 2022) and Sudan (since 2023): more conflicts, more parties, outside hands, cheap drones, and what stayed the same; what that does to energy, supply and defence orders | A client's planner asks why "that war" still moves his prices and his order book after four years: he can say what kind of war it is and why such wars last |
| Expert | `world.power.warnews` | Weighing war news: three kinds of death count, words that are legal terms and who may rule on them, and the disputes about why a war began and how it should end, each with its holders | At a dinner two people quote two numbers and two causes with equal certainty: he can ask who counted, who says so, and what a court has and has not ruled |

Level check: in each topic Basis gives the words, Werkkennis the mechanism or the rule, Gevorderd the why and the Dutch or plant angle, Expert the weighing with views and limits. No two levels can be swapped. In `conflict`: the words of lesson 17 are used and not explained again in 18; the three endings of 18 are the "past" that 19 compares with; the facts of 19 are what the claims of 20 are weighed against.

## 2. The sixteen lessons

Shape of every lesson, as in `world-earth-app:docs/superpowers/content/drafts/world.earth/map.nl.js`: `id`, `gist` (one sentence), `title`, one `pre` question, the `parts` (each with `teach`, `why`, `simpler`, `ask`, and an `example` where named), a `said` line (what he hears at a table), 6 `recall` and 3 `practice` questions. Part ids below are fixed; a writer may sharpen a part title, not add or drop a part without saying why in the README. At Gevorderd and Expert at least two `best` questions per lesson.

"Weigh" says what the questions must make him do. It is the test for every question the writer makes: a question that only asks him to recognise a name is rewritten.

### Topic netherlands

#### 1. `world.power.hague` (Basis). Wie beslist in Den Haag / Who decides in The Hague

- **Pre (guess first):** Hoeveel stemmen had een partij in 2023 ongeveer nodig voor één zetel in de Tweede Kamer? (about 7,000, 70,000, 700,000, 7 million; the key is about 70,000.)
- **Parts (5):**
  - `chamber`: the Tweede Kamer has 150 chosen members and two jobs: make laws with the government, and check the government [N1][N2].
  - `cabinet`: the cabinet is the ministers and state secretaries; nobody votes for it. "Regering" is the King and the ministers; the King's powers are very limited and the ministers answer for everything [N5][N2].
  - `coalition`: a cabinet needs support in the Chamber, so parties that together want to govern form a coalition; since 1945 no cabinet had ministers from one party only [N12]. More than half of 150 is 76 (own sum).
  - `vote`: Dutch nationals of 18 and over vote, normally every four years; you vote for one person on a list [N1]. Seats follow votes closely: valid votes divided by 150 gives the "kiesdeler" [N3].
  - `words`: regering, kabinet, coalitie, oppositie, demissionair: one plain line each, and which one a headline means.
- **Facts:** 150 members [N2]. Election of 22 November 2023: turnout 77.7 percent, 13,473,750 entitled to vote, 10,475,203 voted, 26 parties took part and 15 won a seat [N4]. From that: roughly 70,000 votes per seat (own sum: about 10.4 million divided by 150; say "ongeveer"). Next regular election 15 May 2030, unless a cabinet falls sooner [N2].
- **Terms:** Tweede Kamer, kabinet, regering, coalitie, oppositie, kiesdeler.
- **Scene:** Monday coffee at a client. The plant manager says: "De regering heeft gisteren die wet weggestemd." What really happened: the Chamber voted. He asks himself who "de regering" is in that sentence.
- **Weigh:** who did what in a headline (Chamber, cabinet, coalition party); whether a party with the most votes therefore governs; what a vote is worth in seats.
- **Model card:** "Kamer en kabinet / Chamber and cabinet" (own, 2026): two blocks with what goes between them: the Chamber gives or withdraws confidence and makes laws with the cabinet; the cabinet governs and answers questions. No arrows of "boss".
- **Painting idea:** the Binnenhof pond at early morning, one cyclist, lit windows; no flags, no people in view, no text.

#### 2. `world.power.law` (Werkkennis). Van idee tot wet, en wie nog meer bestuurt / From idea to law, and who else governs

- **Pre:** Een wetsvoorstel is door de Tweede Kamer. Wat mag de Eerste Kamer er nog aan veranderen? (key: nothing, only yes or no.)
- **Parts (5):**
  - `bill`: most bills start at a ministry; officials involve those it will affect; the council of ministers agrees; then the Raad van State advises, on every bill [N6].
  - `chambers`: the Tweede Kamer debates and may change the text (amend); the Eerste Kamer judges the result and can only accept or reject [N7][N8].
  - `sign`: the King and the minister sign, the law is published in the Staatsblad, and only then it counts [N6][N7]. A law can be accepted and still wait for its starting date.
  - `senate`: the 75 senators are chosen by the members of the provincial councils and by electoral colleges for the Caribbean Netherlands and for Dutch people abroad, within three months of the provincial elections [N8]. So a provincial vote is also a national vote.
  - `layers`: rijk, 12 provinces, 342 municipalities, 21 water boards: who decides what. A water board looks after dikes, water level and cleaning waste water, with its own chosen board [N9].
- **Facts:** Raad van State advises on all bills that go to parliament [N6]. Senate: no right of amendment [N8]. Municipalities: 342 since 1 January 2023, unchanged on 1 January 2026 (stand januari 2026); thirty years ago 774; a council has 9 to 45 members [N9]. Water boards: 21 [N9]. Provincial and water board elections 17 March 2027; Senate election 24 May 2027 [N9]. Twelve provinces [N8].
- **Terms:** wetsvoorstel, amendement, Staatsblad, Eerste Kamer, Provinciale Staten, waterschap.
- **Scene:** a grid company waits for a permit for a new station. The project lead blames "Den Haag". He asks: which layer gives this permit, and is the rule behind it a law, or a decision of a province or municipality?
- **Worked example (in `layers`):** three problems, three desks: a rule for all companies in the country (rijk), where a substation may stand (municipality or province), the dike next to the plant (water board). The example says "usually": the writer opens one source per desk or keeps it general.
- **Weigh:** at which step a bill stands and what can still change there; which layer to go to; what "aangenomen" does and does not mean.
- **Model cards:** (1) "De weg van een wet / The road of a law" (own, 2026, shape `steps`): ministry, Raad van State, Tweede Kamer, Eerste Kamer, Staatsblad, with one word under each for what can still change. (2) "Het huis van Thorbecke" (known picture; name and year of the maker **(check)**: open parlement.com or rijksoverheid.nl before naming Thorbecke and 1848 to 1851): three floors, rijk, provincie, gemeente, with the water boards as the shed beside it. The back says in one line that the picture is a later nickname, if the source says so.
- **Painting idea:** a long corridor with tall doors, one door ajar with light behind it; or a dike with a pumping station in rain. No people in focus.

#### 3. `world.power.cabinet` (Gevorderd). Formeren, regeren, vallen / Forming, governing, falling

- **Pre:** Hoe lang duurde de langste kabinetsformatie tot nu toe? (key: 299 days, counted from the election of 2021.)
- **Parts (6):**
  - `form`: the day after the election the Chamber's chair and the party leaders name a scout (verkenner); then the Chamber debates the result and appoints an informateur with a set task; in the past the monarch did that [N10].
  - `long`: why it takes long: many parties, each must give up something, and the text of the agreement is the place where they do it. Figures in the facts line, with how they were counted.
  - `accord`: the coalition agreement holds the main aims of the new cabinet [N10]. It binds the coalition parties politically, not by law; what is not in it is open.
  - `fall`: four routes, as parlement.com sorts them: the cabinet resigns by its own decision after a report (2002, 2021); a conflict inside the cabinet (1965, 1977, 2012); a conflict with the Tweede Kamer; a conflict with the Eerste Kamer (1999, the "Nacht van Wiegel") [N12].
  - `after`: a fallen cabinet stays on as "demissionair" until the next one. What usually goes on and what waits: the writer opens rijksoverheid.nl or parlement.com on "demissionair kabinet" and "controversieel verklaren" **(check)** and uses only what stands there.
  - `why`: why cabinets fall, as a question with more than one answer (section 3, place 1): what the record shows, and three explanations with who gives them.
- **Facts:** formation after an election took on average 114 days since 1946, in-between cabinets left out; the fastest was 31 days in 1948; from the election of 2021 it took 299 days; in 2012 54 days; from the election of November 2023 223 days; from the election of October 2025 118 days [N11]. **Mind:** another parlement.com page gives an average of 94 days. The writer opens both, uses one, and says how it counts ("vanaf de verkiezingen"). No single-party cabinet since 1945 [N12].
- **Terms:** verkenner, informateur, formateur, coalitieakkoord (also "regeerakkoord"), demissionair, motie van wantrouwen **(check: define from a source)**.
- **Scene:** a client's innovation manager has a subsidy request that rests on a scheme announced in the coalition agreement. The cabinet falls on a Friday. On Monday the steering group asks: "Is onze regeling nu weg?" The good answer is a question: is the scheme already law, already in the budget, or only in the agreement?
- **Weigh (two `best`):** what a fall changes for a file, by its stage; which of two explanations a given fact supports; what "the agreement says so" is worth.
- **Model cards:** (1) "Van uitslag tot bordes / From result to the palace steps" (own, 2026, `steps`): scout, informateur, agreement, formateur, swearing in. (2) "Vier manieren waarop een kabinet eindigt / Four ways a cabinet ends" (own after the sorting of parlement.com [N12], shape `quad`): one closed year per corner, no party and no person.
- **Painting idea:** a long table at night with empty chairs, papers and cold coffee, a window with first light. No faces.
- **Naming rule for this lesson:** cabinets and formations by **year**, never by the name of a prime minister or a party (see open choice 1).

#### 4. `world.power.polder` (Expert). Polder, adviseurs en lobby / Polder, advisers and lobby

- **Pre:** De SER adviseert het kabinet over werk en economie. Wie zitten erin? (key: employers, employees and independent experts, a third each.)
- **Parts (6):**
  - `polder`: the habit of settling work and income in talks between employers, unions and the government before a law is made. The SER is its formal table: 36 members, 12 for employers, 12 for employees, 12 independent "kroonleden" named by the King on the cabinet's proposal [N13].
  - `advisers`: three advisers, three kinds of question. Raad van State: is the bill workable and lawful (and it is also the highest administrative court) [N15][N6]. SER: can the social partners live with it [N13]. CPB: what does it cost and yield, by an institute that sits inside a ministry and is independent in its content [N14].
  - `weight`: an advice binds nobody. What it does: it is public, the cabinet must answer it, and the Chamber uses it. The limits: a model answers only what it was asked; an advice from interested parties is a compromise.
  - `lobby`: lobbying is bringing your interest and your knowledge to those who decide. The Tweede Kamer keeps a public register of lobbyists with a permanent pass since 1 July 2012 [N17]; the EU keeps a Transparency Register with a code of conduct [E13]. Two views on lobbying: section 3, place 6.
  - `route`: where a sector is heard, in the order of the road of a law: at the ministry while the bill is drafted, in the public internet consultation [N16], in the advice round, in the Chamber (a round table, a letter to a committee). Early is cheap, late is loud.
  - `ask`: the questions at a client's table: at which step is this file, who advises on it, who speaks for our sector, is the window still open?
- **Facts:** as marked. **(check)** before use: SER founded 1950; Stichting van de Arbeid 1945; CPB founded 1945 and working out election programmes since 1986; the Akkoord van Wassenaar of 1982; who speaks for grid operators and for industry (the writer opens the organisations' own pages; a party's own statement about itself is fine).
- **Terms:** poldermodel, sociale partners, kroonlid, adviesorgaan, internetconsultatie, belangenbehartiging.
- **Scene:** the director of a mid-sized manufacturer says in the management team: "Die nieuwe regel komt eraan, we moeten naar Den Haag." Merijn, as the outsider, asks the three questions of `ask`. It turns out the internet consultation closed last month and the trade association did answer.
- **Weigh (two `best`):** which route fits which stage; what an advice can and cannot stop; which adviser answers which question; a best-answer on "what does the director do first" where the runner-up (call an MP) is right at a later stage.
- **Model cards:** (1) "De driehoek van de SER / The SER triangle" (own drawing of the body's own make-up [N13], shape `triangle`: employers, employees, crown members; inside: advice). (2) "Drie adviseurs, drie vragen / Three advisers, three questions" (own, `blocks`). No third card for the route: it is the card of lesson 2, and this lesson points to it.
- **Painting idea:** a flat green polder with a straight ditch and a small footbridge where three paths meet; a mill far away.
- **Sector example:** see open choice 4.

### Topic eu

#### 5. `world.power.union` (Basis). Wat de EU is / What the EU is

- **Pre:** Hoeveel van de 27 EU-landen betalen met de euro? (stand december 2026; key: 21.)
- **Parts (5):**
  - `why`: it began in 1951 with six countries, the Netherlands among them, putting coal and steel under one authority after the war; in 1957 came the wider economic community [E1][E4].
  - `members`: 27 countries, more than 451 million people [E1]. One market: what is allowed for sale in one member is in principle allowed in all **(check: open a europa.eu page on the single market and use its own words)**.
  - `euro`: 21 of the 27 pay with the euro. Denmark agreed it may stay out; the others are expected to join once they meet the conditions [E2].
  - `borders`: Schengen is the area without checks at the inner borders: 29 countries, 25 of the EU and 4 outside it (Iceland, Norway, Switzerland, Liechtenstein). Ireland stays out, Cyprus is not in yet [E3].
  - `circles`: so "Europe", the EU, the euro zone and Schengen are four different sets. Norway: Schengen, not EU. Sweden: EU and Schengen, no euro. Ireland: EU and euro, not Schengen.
- **Facts:** as marked; all "stand december 2026". Founders: Belgium, France, Germany, Italy, Luxembourg, the Netherlands [E1]. Bulgaria is in the euro list on the page opened [E2]; the writer does not give a joining date unless a europa.eu page states it. The United Kingdom's leaving in 2020 **(check)**.
- **Terms:** lidstaat, interne markt, eurozone, Schengen.
- **Scene:** a colleague plans a truck route from Rotterdam to Oslo and says "Noorwegen is toch gewoon EU?" Border check for people: no. Customs for the goods: yes.
- **Weigh:** which circle a statement is about; what follows for a traveller, a truck and a payment.
- **Model card:** "Drie kringen / Three circles" (own, 2026): EU, euro, Schengen as three overlapping rings with one example country in each field. A drawing of its own: the overlap is the point. At most 8 country names.
- **Painting idea:** a small former border post on a country road, barrier gone, grass growing through the tarmac, a lorry passing far off.
- **Link, not repeated:** what the euro and the ECB do is `world.money.ecb`; the common outer tariff is `world.money.tariffs`.

#### 6. `world.power.brussels` (Werkkennis). Wie doet wat in Brussel / Who does what in Brussels

- **Pre:** Wie mag in de EU als enige een nieuwe wet voorstellen? (key: the European Commission.)
- **Parts (6):**
  - `commission`: one commissioner from each country; it alone proposes new laws, carries out decisions and watches that countries apply the law [E5][E6].
  - `parliament`: 720 members, chosen directly every five years, 31 of them in the Netherlands; it decides on laws together with the Council and approves the budget [E6][N9].
  - `council`: the ministers of the member states, in a different line-up per subject; the chair moves to another country every six months [E6].
  - `summit`: the European Council is the heads of state or government. It sets the direction and adopts no laws [E5]. Three names that sound alike: European Council, Council of the EU, and the Council of Europe, which is not an EU body at all **(check the last one against coe.int)**.
  - `route`: the usual road: the Commission proposes, Parliament and Council both have to agree, the countries carry it out [E5].
  - `court`: the Court of Justice in Luxembourg [E5] says what EU law means when a judge or a country asks **(check the wording of its task on curia.europa.eu or europa.eu)**. One line with the link to `eng.gridops.request`, where a ruling of that court moved connection deadlines from the law to the regulator.
- **Facts:** as marked. Last European elections 6 to 9 June 2024; first direct elections 1979 [E6]. Next: probably June 2029, date not yet set [N9].
- **Terms:** Europese Commissie, Europees Parlement, Raad van de EU, Europese Raad, commissaris.
- **Scene:** the quality manager reads a headline aloud: "Brussel verbiedt ...". The text says the Commission has proposed it. He asks: proposed, or adopted by Parliament and Council?
- **Weigh:** which body acted in a headline; proposal against law; who represents whom (the Union, the voters, the governments).
- **Model card:** "De driehoek van Brussel / The Brussels triangle" (the known "institutional triangle", redrawn; no single maker, so `own: true` with the source [E5]; shape `triangle`): Commission proposes, Parliament and Council decide; under each who it speaks for. Back: the European Council stands outside the triangle and sets the direction.
- **Painting idea:** a wet square between tall glass buildings at dusk, a row of bare flagpoles (no flags shown), one tram.

#### 7. `world.power.rules` (Gevorderd). Van Brussel naar de fabriek / From Brussels to the factory floor

- **Pre:** De EU-richtlijn NIS2 moest op 17 oktober 2024 in nationale wetten staan. Wanneer ging de Nederlandse wet in? (key: 15 August 2026.)
- **Parts (6):**
  - `two`: a regulation (verordening) binds in full and applies as it stands in every member; a directive (richtlijn) sets a goal and each country writes its own law to reach it [E7].
  - `late`: NIS2 is a directive. Deadline 17 October 2024 [E8]; the Dutch Cyberbeveiligingswet has applied since 15 August 2026 [E9]. So between countries the start date and the details differ.
  - `same`: the Machinery Regulation (EU) 2023/1230 replaces the Machinery Directive 2006/42/EC from 20 January 2027 [E10]. A regulation: one text, one date, in every member.
  - `differ`: why a client with plants in two countries sees two versions of a directive: other dates, other supervisor, sometimes stricter national extras. The Dutch word "nationale kop" **(check: open one government source for the term or leave the word out)**.
  - `watch`: who checks: the national supervisor checks companies; the Commission checks the countries [E5]. The steps of the Commission against a late country **(check: commission.europa.eu, infringement procedure; it refused on 26 December)**.
  - `read`: four questions for any "EU rule" on a client's desk: regulation or directive, since when here, who supervises here, where is the national text.
- **Facts:** only the dates above. What NIS2 asks of a company is **not** taught here: it is `eng.cyber` (lesson on the law; the writer finds the id). What the Machinery Regulation asks is `eng.safety.modify` and `eng.lines.safety`.
- **Terms:** verordening, richtlijn, omzetten (implementeren), toezichthouder, CE-markering (one line, with the link).
- **Scene:** a machine builder sells to Germany and the Netherlands. The compliance officer says: "NIS2 geldt in Duitsland al anders dan hier, en de Machineverordening is overal hetzelfde. Hoe kan dat?" The Dutch date is in [E9]; the German one the writer opens or leaves out, saying only "another date".
- **Weigh (two `best`):** which kind of rule explains a difference between two plants; where to look first for the text that binds a Dutch plant; a best-answer where the runner-up ("read the directive itself") is right for the goal but not for the duty.
- **Model card:** "Verordening of richtlijn / Regulation or directive" (own, 2026, shape `fork`): one question, "does the EU text bind a company directly?", two branches with what follows for date, text and supervisor. Example on the back: not NIS2 and not machines (both are in the questions); use the single-use plastics directive of [E7].
- **Painting idea:** a factory hall seen from a walkway, one new machine with a small plate on its side (no legible mark), morning light through roof windows.
- **Stale soon:** 20 January 2027 is weeks away. The text is written so that it is true before and after ("geldt vanaf 20 januari 2027").

#### 8. `world.power.enlarge` (Expert). Wie heeft het laatste woord / Who has the last word

- **Pre:** Voor de meeste EU-wetten is in de Raad geen unanimiteit nodig. Hoeveel van de 27 landen moeten minstens voor zijn? (key: 15, which together hold at least 65 percent of the people.)
- **Parts (6):**
  - `majority`: qualified majority: 55 percent of the countries (15 of 27) that hold at least 65 percent of the EU's people. To block: at least 4 countries with at least 35 percent [E6].
  - `veto`: some subjects need every country: foreign policy and taxes are the ones the EU's own page names [E6]; a new member needs all members too [E11]. One country can then stop 26.
  - `join`: how a country joins: it applies, all members agree to make it a candidate, it negotiates policy field by policy field while it takes over EU law, and at the end every member ratifies the treaty [E11]. The conditions (the Copenhagen criteria): stable democratic institutions and the rule of law, a working market economy, and the ability to carry the duties of a member [E11].
  - `widen`: enlargement, as a debate (section 3, place 3): the views, each with who holds it.
  - `power`: national against European power, as a debate (section 3, place 4): what the treaties say and the views. The rule that the EU acts only where countries cannot reach the goal alone (subsidiarity) and the rule that EU law goes before national law **(check both against eur-lex.europa.eu; it returned no text on 26 December)**.
  - `weigh`: reading "Brussel beslist over ons": which rule decided, did the Dutch minister vote, could one country have stopped it?
- **Facts:** nine candidates and one potential candidate (stand december 2026): Albania, Bosnia and Herzegovina, Georgia, Moldova, Montenegro, North Macedonia, Serbia, Türkiye, Ukraine; potential candidate Kosovo. Negotiations opened: Türkiye October 2005, Montenegro June 2012, Serbia January 2014, Albania and North Macedonia July 2022, Moldova and Ukraine June 2024; not opened with Bosnia and Herzegovina and Georgia [E11]. Earlier rounds: ten countries in 2004, Bulgaria and Romania in 2007, Croatia in 2013 as the latest [E11]. The EU's own two reasons for enlargement, as its view: "an investment in peace and security in Europe" and more prosperity and opportunities [E11].
- **Terms:** gekwalificeerde meerderheid, unanimiteit, veto, kandidaat-lidstaat, Kopenhagen-criteria, subsidiariteit.
- **Scene:** at a birthday an uncle says "Wij hebben in Brussel niks meer te zeggen" and a cousin answers "Eén land houdt alles tegen". Both can point at a real rule. He asks each: about which subject?
- **Weigh (two `best`):** which voting rule applies to a described decision; what a described coalition of countries can pass or block (one-step sum allowed, the numbers are on the card); which group holds which view; a best-answer on "the fairest one-sentence summary of the debate".
- **Model cards:** (1) "De dubbele meerderheid / The double majority" (own, 2026): two bars, countries (15 of 27) and people (65 percent), both must be reached. (2) "Van aanvraag tot lid / From application to member" (own after [E11], shape `steps`), with a small lock at each step where all members must agree.
- **Painting idea:** a round table seen from above with many identical chairs and one chair pulled back.
- **No status talk:** the lesson says how joining works and where each candidate stood in December 2026. Whether and when a named country will join is "Wereld nu".

### Topic systems

#### 9. `world.power.regimes` (Basis). Wie heeft de macht, en wie controleert / Who holds power, and who checks it

- **Pre:** In welk land kiezen de kiezers het staatshoofd niet? (the Netherlands, France, the United States, all three choose; key: the Netherlands, where the head of state is a king.) The writer checks each option against a source.
- **Parts (5):**
  - `democracy`: the people can send the rulers away by voting, the loser accepts it, and rights such as free speech and a free press make the choice real. Use the words of [S4] for electoral democracy, in our own sentence.
  - `autocracy`: power that voters cannot remove. Elections may still be held: a country where several parties run but the vote is not free and fair is called an electoral autocracy by the researchers of [S6].
  - `trias`: three powers kept apart so that none has all: making laws, governing, judging (Montesquieu, 1748). In the Netherlands the powers are spread, not fully split: government and parliament make laws together [N18].
  - `head`: head of state against head of government. A monarchy has a king or queen by birth, a republic a president. In the Netherlands the King is head of state with powers set by the constitution, and the ministers answer [N5].
  - `president`: three builds: a president chosen apart from parliament who governs (United States); a prime minister who rests on parliament (the Netherlands, Germany, the United Kingdom); a mix of both (France). **(check each country's line against its own official source; France and the United Kingdom were not opened.)**
- **Terms:** democratie, autocratie, rechtsstaat (one plain line), scheiding der machten, staatshoofd, regeringsleider, republiek, constitutionele monarchie.
- **Scene:** watching foreign news with housemates: "Waarom heeft Duitsland een president én een kanselier?" He sorts: who is head of state, who governs.
- **Weigh:** apply the test "can voters remove those in power, and who can stop them between elections" to a short described country (invented, or a closed historical one); head of state against head of government.
- **Model card:** "Trias politica" (known; Montesquieu, *De l'esprit des lois*, 1748 [N18]; shape `triangle`): wetgevende, uitvoerende, rechterlijke macht; inside: "niemand heeft alles". Back: one line that the Netherlands spreads rather than splits, with the source.
- **Painting idea:** three old stone buildings round one quiet square, each with its own door, joined by one path.
- **Not here:** no list of present autocracies, no present leader. Countries as examples only for their constitution's build.

#### 10. `world.power.voting` (Werkkennis). Stemmen tellen, zetels verdelen / Counting votes, sharing seats

- **Pre:** Bij de Britse verkiezingen van 2024 kreeg de grootste partij 33,7 procent van de stemmen. Welk deel van de zetels kreeg ze? (about a third, about half, almost two thirds, more than three quarters; key: almost two thirds.)
- **Parts (5):**
  - `share`: proportional: seats follow the share of votes. The Netherlands: one count for the whole country, votes divided by 150, leftover seats to the parties with the highest average per seat [N3]. One seat is one hundred-and-fiftieth of the votes, under 1 percent (own sum).
  - `district`: one seat per district, the candidate with most votes takes it. United Kingdom 2024: the largest party took 412 of 650 seats with 33.7 percent of the votes; the party that came third in seats took 72 with 12.2 percent of the votes [S2]. **No party names** (section 3, place 2). The name "first past the post" and the rule itself: **(check against a UK official page; parliament.uk refused)**.
  - `threshold`: a floor keeps small parties out. Germany: each voter has two votes; the second decides the share of seats; a party below 5 percent gets no share unless it wins three districts [S3].
  - `college`: the United States: 538 electors, 270 to win; a state has as many as it has members of Congress; in all states but Maine and Nebraska the winner in the state takes all its electors. So the winner of the electors need not have the most votes in the country [S1].
  - `price`: every system buys something and pays for it: closeness to the vote, a clear winner, a tie to a district, room for new parties. The lesson lays the trade side by side and does not rank (section 3, place 2).
- **Facts:** as marked. From [S2] by own sum: 412 of 650 is 63 percent. Years in which the American winner had fewer votes nationally (2000, 2016) **(check: archives.gov results pages)**.
- **Terms:** evenredige vertegenwoordiging, kiesdeler, restzetel, districtenstelsel, kiesdrempel, kiesmannen.
- **Scene:** election night in a pub with a British colleague: "Een derde van de stemmen en toch bijna twee derde van de zetels?" He explains it with three districts on a beer mat.
- **Worked example (in `district`):** three invented districts, two parties, 100 voters each: 51-49, 51-49, 10-90. Party A wins two of three seats with 112 of 300 votes. Numbers on the card; the reader works out nothing.
- **Weigh:** given a small table of votes, which system gives which seats; which trade a described country made; what a threshold does to a small party.
- **Model card:** "Zelfde stemmen, andere zetels / Same votes, other seats" (own, 2026): one row of votes, two rows of seats under it (proportional, districts), using the invented example, not the British one (that is in the questions).
- **Painting idea:** a village hall as polling station early in the morning, a bicycle against the wall, a red pencil on a string in the foreground. No posters.

#### 11. `world.power.backslide` (Gevorderd). Hoe een democratie verzwakt of herstelt / How a democracy weakens or recovers

- **Pre:** Volgens onderzoekers van V-Dem woonde eind 2025 een deel van de wereldbevolking in een land dat zij een autocratie noemen. Hoe groot? (a quarter, half, about three quarters, nine in ten; key: about three quarters, 74 percent.)
- **Parts (6):**
  - `slow`: fewer democracies end with a coup; more are weakened step by step by chosen leaders through legal-looking moves. Bermeo (2016) calls the common form "executive aggrandizement": those who govern remove the checks on themselves [S9].
  - `signs`: where to look, as mechanism and without a country: can judges still rule against the government, can the press still report, are the rules of the election changed by the side that benefits, does parliament still check.
  - `measure`: how V-Dem measures: more than 4,200 scholars and country experts score over 600 features, because much of it cannot be observed directly; a model combines the scores [S4][S5]. Four types: closed autocracy, electoral autocracy, electoral democracy, liberal democracy (Lührmann, Tannenberg and Lindberg) [S6]. Another counter, Freedom House, scores political rights and civil liberties [S7].
  - `count`: what the report of 2026 says for the end of 2025: 92 autocracies and 87 democracies; 74 percent of the world's people live in autocracies and 7 percent in liberal democracies; 44 countries are moving towards autocracy and 18 towards democracy [S4]. Why counting people gives another picture than counting countries: the report classes four of the five most populous countries as autocracies, India and China among them [S4].
  - `critics`: what the critics say, each with a name. Little and Meng (2024): measures that need no expert judgement, such as how often those in power lose elections, show little evidence of a worldwide decline in the past decade; the gap may come from the experts' changing judgement or from subtler undemocratic acts [S8]. V-Dem itself: 13 countries sit in a grey zone near the line, and each year's data recalculates earlier years [S4]. Governments that are classed low reject the label **(check: open one such statement, or leave the sentence general)**.
  - `recover`: decline is not fate: the report counts 10 countries turning back after a decline ("U-turns") and gives autocracies that start to democratise a success rate of 70 percent, with the warning that a U-turn can be fragile [S4]. One closed procedure inside the EU: the Commission started a procedure on the rule of law in Poland in 2017 and in 2024 announced it would close it, because it no longer saw a clear risk of a serious breach [E12]. Told as the Commission's judgement, with one line of what the Polish government of 2017 said in its own defence **(check: open it, or drop the case)**.
- **Terms:** democratische erosie (backsliding), rechtsstaat, index, expertoordeel, grijze zone.
- **Scene:** a colleague reads from his phone: "Driekwart van de wereld leeft in een dictatuur." He asks three things: who counted, countries or people, and what is the line between the boxes?
- **Weigh (two `best`):** what a given number does and does not say; which of two measures (expert scores, countable events) fits a described claim; the fairest summary of the dispute between the index and its critics; which sign in a described (invented) country touches the checks and which is ordinary politics.
- **Model card:** "Vier soorten bestuur / Four kinds of regime" (known; Lührmann, Tannenberg and Lindberg, "Regimes of the World", year **(check, 2018 expected)** [S6]; shape `stairs` or a line with four boxes and the question that separates each pair). Back: "een indeling van onderzoekers op basis van expertoordelen; landen vlak bij een grens kunnen verkeerd vallen".
- **Painting idea:** a courthouse stair in winter light with one lamp still on; or an old pair of scales on a windowsill.
- **Not here:** the report's chapter on the United States and its naming of a sitting president. That is a classification of a present government: "Wereld nu", with views (open choice 2). The general pattern of Weimar is `world.history.weimar`; this lesson links and does not retell it.

#### 12. `world.power.polls` (Expert). Peilingen, uitslagen en het partijlandschap / Polls, results and the party landscape

- **Pre:** Een peiling geeft een partij 28 zetels en twee weken later 29. Wat weet je nu? (key: almost nothing, the difference is smaller than the uncertainty of the poll.)
- **Parts (6):**
  - `sample`: a poll asks a sample and estimates the rest; every estimate has a band around it. The Dutch Peilingwijzer joins the polls of two bureaus into one estimate with a lower and an upper bound per party [S10].
  - `band`: how wide: in the Peilingwijzer of 25 November 2026 the largest party's band was 2.5 percentage points wide, 27 to 31 seats (stand november 2026; no party name) [S10]. A change inside the band is no news.
  - `result`: reading a result: turnout (77.7 percent in 2023 [N4]; 78.4 percent in 2025 according to parlement.com **(check against kiesraad.nl)**); the largest party is not thereby the government (lesson 1); votes and seats can part ways (lesson 10).
  - `landscape`: the voting system shapes the number of parties. Duverger's rule of thumb: one seat per district pushes towards two large parties, proportional rules give room to many. Name, year and wording **(check: open a source; Britannica and Oxford Reference refused)**. If none opens, the part teaches the mechanism without the name: a vote for a small party is lost in a district and counts in a proportional count.
  - `cost`: what that means for governing: many parties, so coalitions and long formations (lesson 3); two parties, so a clear winner and many voters whose party never governs. Laid side by side.
  - `ask`: five questions for a poll headline: who asked, how many, when, how wide is the band, votes or seats?
- **Facts:** as marked; 26 parties took part in 2023 and 15 won a seat [N4]. The formula for a margin is not taught; one sentence on why a bigger sample narrows the band **(check: one statistics source, CBS or the pollsters' own method page)**.
- **Terms:** steekproef, onzekerheidsmarge, opkomst, exitpoll **(check)**, tweepartijenstelsel.
- **Scene:** lunch, a week before an election. Two colleagues argue over one seat's difference between two polls. He draws two overlapping bands on a napkin.
- **Weigh (two `best`):** whether a described shift is news; what a result table shows about system and landscape; the best next question on a headline; a best-answer where the runner-up ("wait for the next poll") is right when no band is given.
- **Model cards:** (1) "De band om een peiling / The band around a poll" (own, 2026): two estimates as dots with their bands, overlapping; shape of its own or `plume` cut to two points. (2) Duverger's rule only if its source opens; the back then says in one line that it is a tendency with known exceptions, as the source words it.
- **Painting idea:** a kitchen table with a folded newspaper, a pencil and two coffee cups, morning light. No legible text.
- **Hard rule:** no present Dutch party, no seat count of a party, no present poll standing. The band of [S10] is used as "the largest party", with its date.

### Topic order

#### 13. `world.power.un` (Basis). VN en NAVO: waar ze voor zijn / UN and NATO: what they are for

- **Pre:** Eén van de zes hoofdorganen van de VN zit niet in New York. Waar dan wel? (key: in The Hague, the International Court of Justice.)
- **Parts (5):**
  - `un`: founded in 1945 by 51 states, now 193: nearly every country in the world. First purpose in its Charter: to maintain international peace and security [O1][O3].
  - `organs`: six main bodies; the three he hears about: the General Assembly (all 193 members sit in it [O2]; one vote each **(check, Charter Article 18)**), the Security Council (lesson 14), the Secretariat. The court of the UN sits in the Peace Palace in The Hague, the only one of the six outside New York [O2][O4].
  - `nato`: a defence alliance founded on 4 April 1949 by 12 countries, the Netherlands among them **(check that the list names the Netherlands)**, now 32; Sweden was the latest, on 7 March 2024 [O7].
  - `differ`: the UN is the table where almost all states sit and make rules; NATO is a group that promised to defend each other; the EU (topic eu) is neither. Who is a member of which.
  - `limits`: what neither is: not a world government, no army of its own that acts without the member states **(check: one UN page on peacekeeping for the sentence on troops lent by members)**.
- **Terms:** Verenigde Naties, Handvest, Algemene Vergadering, bondgenootschap, lidstaat.
- **Scene:** at dinner a housemate says "Laat de VN er een leger heen sturen." He explains whose soldiers those would be and who would have to agree.
- **Weigh:** which organisation could do what in a short described situation (invented countries); member of which.
- **Model card:** none of its own (`noModel`: two organisations side by side is a table, and lesson 14 holds the card). A plain figure "wie is lid waarvan" may go in the text.
- **Painting idea:** the Peace Palace tower above bare trees and a wet street, a tram in the distance; or a long row of bare flagpoles in snow.
- **Link:** why the UN and NATO were founded after 1945 is one sentence and a link; `world.history` ends at 1945 and leaves the rules to this lesson (history design, section 4).

#### 14. `world.power.council` (Werkkennis). Het veto en artikel 5 / The veto and Article 5

- **Pre:** De NAVO heeft artikel 5, "een aanval op één is een aanval op allen", in ruim 75 jaar hoe vaak ingeroepen? (never, once, four times, eleven times; key: once, after the attacks of 11 September 2001.)
- **Parts (6):**
  - `fifteen`: the Security Council has 15 members: 5 permanent (China, France, Russia, the United Kingdom, the United States) and 10 chosen by the General Assembly for two years [O3]. The Charter still prints the names of 1945; say so in one clause.
  - `nine`: a decision needs 9 votes in favour, and on anything that is not procedure none of the five permanent members may vote against. That is the veto [O3].
  - `bind`: what the Council may then order: cutting economic ties (sanctions), and if that falls short, force [O3]. What sanctions do is `world.money.shocks`: one line and the link.
  - `why`: why the veto exists and who wants it changed (section 3, place 7): views. One fact: since April 2022 the General Assembly meets whenever a veto is cast, so that it is explained in public [O5].
  - `five`: Article 5 in NATO's own words: an armed attack on one is considered an attack on all, and each ally must come to its aid; that aid "may or may not involve the use of armed force". Invoked once [O6].
  - `pay`: NATO decides by consensus, so there is no vote and no veto by name [O9]. What allies promised to spend: at the summit of The Hague in 2025, 5 percent of GDP a year by 2035, at least 3.5 percent on core defence and up to 1.5 percent on wider security such as protecting infrastructure and networks [O8]. The earlier 2 percent guideline and its year **(check on the same page)**.
- **Terms:** Veiligheidsraad, permanent lid, veto, resolutie, collectieve verdediging, consensus.
- **Scene:** a client that makes parts for grid stations hears that "kritieke infrastructuur" may count toward the 1.5 percent. The sales director asks what that is. He can say what the rule is and where it stands; whether a given order counts, he cannot, and says so.
- **Worked example (in `nine`):** three invented votes: 14 for and 1 permanent member against (fails); 9 for, 6 abstain (**check** in a UN source that an abstention by a permanent member does not block, else leave this row out); 8 for (fails).
- **Weigh:** whether a described vote passes; what Article 5 does and does not oblige; which of two statements at a table is the rule and which a guess.
- **Model card:** "Negen van de vijftien / Nine of the fifteen" (own, 2026; shape `dots` cannot hold 15, so a small drawing of its own: 15 seats, 5 marked): two conditions, both needed.
- **Painting idea:** a horseshoe table in an empty hall, lamps on, seen from the back row.
- **Not here:** a list of who vetoed what. Any present conflict in the Council is "Wereld nu".

#### 15. `world.power.war` (Gevorderd). Waarom oorlogen beginnen en eindigen / Why wars start and end

- **Pre:** Onderzoekers telden hoe gewapende conflicten tussen 1946 en 2005 eindigden. Wat kwam het meest voor? (a victory, a peace agreement, the fighting simply stopped without either; key: the last one.)
- **Parts (7):**
  - `puzzle`: war costs both sides, so a deal that both prefer to fighting should exist. The question is why they fail to find it (Fearon, 1995) [O10].
  - `bluff`: first answer: each side knows things about its own strength and will that the other does not, and has reason to overstate them [O10].
  - `trust`: second answer: a side cannot bind itself to keep a deal later, when it will be stronger [O10].
  - `dilemma`: the security dilemma: what one state does to be safer can make another less safe, and it answers in kind (Jervis, 1978) [O11]. **(check: the abstract did not open; the writer opens the article's first page or a textbook definition and uses that wording.)**
  - `deter`: deterrence: keeping the other from acting by making clear what it would cost. It needs the means, the belief that you will use them, and a message that arrives. Schelling (1966) treats military power as bargaining power [O12]. How it fails: a threat nobody believes, a line nobody stated.
  - `tools`: between words and war: talks, a court, sanctions, arms for a third party. One line each. Whether sanctions work is in `world.money.shocks` (the one-in-three finding and its critic): link, no repeat.
  - `end`: how wars end: of the conflicts between 1946 and 2005, more ended with the fighting simply ceasing than with a victory or a peace agreement, and victories were more common in short conflicts (Kreutz, 2010) [O14]. Korea as the named case of a war that stopped without a peace treaty lives in `world.history.blocs`: link.
- **Cases:** the mechanisms are taught on **two invented countries** (the writer names them once, for example Noordland and Zuidland, and keeps them through the lesson and its questions). Real cases only by link to history lessons (Cuba 1962 in `world.history.proxy`, 1914 in `world.history.debates`). No present war as a case, no cause of a present war (section 3, place 9; open choice 3).
- **Terms:** afschrikking, geloofwaardigheid, veiligheidsdilemma, wapenwedloop, wapenstilstand, vredesakkoord.
- **Scene:** a colleague at the coffee machine: "Die leiders zijn gewoon gek, anders begin je zoiets niet." He asks the three questions of the lesson: what does each side not know about the other, what promise can neither believe, what did each do "for safety" that the other read as a threat?
- **Weigh (two `best`):** which mechanism a described step between the invented countries shows; which tool fits which aim; what a ceasefire is and is not; a best-answer on the question that moves a table talk forward, with "who started it?" as the defensible runner-up.
- **Model cards:** (1) "De ruimte voor een akkoord / The room for a deal" (known picture of the bargaining range; Fearon, 1995 [O10]; a line between two capitals with the stretch both prefer to war). Back: one line that this is a model of states as careful calculators, which the next lesson questions. (2) "Het veiligheidsdilemma / The security dilemma" (known; Jervis, 1978 [O11]; shape `loop` with 4: A arms for safety, B feels less safe, B arms, A feels less safe).
- **Painting idea:** two watchtowers on either side of a river in mist, a small lamp in each; nobody in sight, no flags, no weapons.
- **Tone:** no playful touch in `end` or anywhere a death toll would stand. No death tolls in this lesson at all.

#### 16. `world.power.lenses` (Expert). Drie brillen op hetzelfde nieuws / Three lenses on the same news

- **Pre:** Twee buurlanden die elkaar eeuwen bevochten, zetten in 1951 hun kolen en staal onder één bestuur. Welke verklaring past het best? (three options, one per lens; the feedback says all three are given by scholars, and which lens each is. This is the one `pre` in the module that has no single key: make it a `best` with the reason, or an `all`.)
- **Parts (6):**
  - `realism`: states live without a world police, so each looks to its own safety and to who is stronger; cooperation lasts while it serves that. Founding text **(check: Waltz, *Theory of International Politics*, 1979; open a publisher's or encyclopedia page)**.
  - `liberal`: rules, trade and joint bodies change what pays: they make cheating visible and war dear. Founding text **(check: Keohane, *After Hegemony*, 1984; the publisher's page refused)**.
  - `construct`: what states want is not fixed: it follows from how they see themselves and each other. Wendt (1992): anarchy is what states make of it [O13].
  - `same`: one closed case through three lenses: the Coal and Steel Community of 1951 [E4]. Lens one: tie down a rebuilt neighbour and stand stronger against a third power. Lens two: make war materially impossible by joining the industries. Lens three: leaders who began to think of themselves as Europeans. Each as "a realist would say", never as the app's own account.
  - `blind`: what each lens tends to miss, in one line each, and one line that a lens explains after the fact better than it predicts **(own reasoning; say so in the README)**.
  - `use`: at the table: hear which lens is behind a firm statement, and ask the question of another lens.
- **Terms:** realisme, liberalisme (in this meaning: not the party-political word; say so once), constructivisme, anarchie (no world government, not chaos), belang, norm.
- **Scene:** a steering-group dinner. The CFO: "Uiteindelijk gaat alles om macht en geld, de rest is praat." Merijn does not contradict him. He asks: "En waarom houden landen zich dan vaak aan regels die hun niets opleveren?"
- **Weigh (two `best`):** which lens a quoted sentence comes from; which question another lens would ask; what a lens leaves out in a described (invented or closed) case; a best-answer on "the most useful reply at the table".
- **Model card:** "Drie brillen / Three lenses" (own, 2026; shape `blocks` with `under`): per lens the one question it asks: who is stronger? which rules and interests bind them? how do they see each other? Names and years on the back only where their source opened.
- **Painting idea:** three pairs of old spectacles on a folded newspaper by a window, each catching the light differently.
- **Link:** `world.earth.lens` uses "bril" for geography; this lesson says once that location is a fourth lens taught there. `world.history.whoended` tests "a new Cold War" and points here for the lenses.

Count: 91 micro lessons, 5 to 7 per lesson. Model cards: 21 planned, 15 our own and 6 known (Thorbecke's house, trias politica, Regimes of the World, Duverger's rule, the room for a deal, the security dilemma); one lesson without (`world.power.un`). A known card whose maker or year does not open is drawn as our own, without the name.

## 3. Neutrality: the ten places where a writer slips

The rules of the world design (4.2) hold: describe and attribute; two to four views, each in its strongest form and its holders' own terms, about equal in length, no "but" that lets the last one win; no key that is an opinion; the swap test (would it read the same with the parties or countries swapped?). The history design adds: views in the order of time where an order is needed, and a source that is a party is named as one. Below, for this module, where it goes wrong and what the wording rule is.

| # | Place (lesson) | How a writer slips | Fact (may stand in the app's voice, with source and date) | View (always with who holds it) | Wording rule |
|---|---|---|---|---|---|
| 1 | Why cabinets fall (`cabinet`: `fall`, `why`) | "The cabinet fell because party X was irresponsible"; "cabinets fall more and more because politics has hardened" | The date, the route (own decision, inner conflict, conflict with a Chamber) and the stated occasion, as parlement.com sorts them [N12]; the length of formations [N11] | Why it happens more or less often: more and smaller parties make coalitions of four harder (a political scientist the writer opens, by name); voters move faster between elections (same rule); the parties that left each time say the others broke the agreement | Cabinets by year, never by prime minister or party. "Viel over" plus the subject, never "door". Each explanation opens with who gives it. No question asks who was to blame. If no named scholar opens, `why` gives only the record and says that explanations differ |
| 2 | Is a proportional system better than districts; is a threshold good (`voting`: `price`; `polls`: `cost`) | "Fair" for proportional, "stable" or "decisive" for districts, "splintered" for many parties; using a named party as the winner or the victim | The mechanism and a closed result without party names [S2][S3]; the Dutch rule [N3] | Supporters of proportional rules: every vote counts the same and new ideas get in. Supporters of districts: voters can send a government away in one evening and know who their member is. The same two-sidedness for a threshold | The app uses "evenredig" and "district", and puts "eerlijk", "stabiel", "versplinterd" only inside a view. Both columns of the trade have the same number of lines. A question asks what a system does to a given table of votes, never which is best |
| 3 | EU enlargement (`enlarge`: `join`, `widen`) | "Ukraine deserves membership"; "the EU is full"; treating candidate status as a promise with a date | The steps, the criteria, the list and where each stood in December 2026; that every member must agree [E11] | The EU institutions: an investment in peace and security and in prosperity [E11]. Critics inside member states: first reform how the EU decides, and mind the budget and farm funds (the writer opens one government or parliament text that says so). Candidate governments: reforms were done and waiting weakens support (one opened statement). Those who doubt on the rule of law in a candidate (the Commission's own yearly report is a source for what is still open) | "Uitbreiding", not "hereniging" and not "oprekken". No sentence on whether or when a named country joins. The EU page is a party's page: its reasons are quoted as "volgens de EU zelf". Three or four views, same length |
| 4 | More or less Europe: the veto, "Brussel beslist", sovereignty (`enlarge`: `veto`, `power`, `weigh`; `brussels`; `rules`) | "Brussels dictates"; "unelected bureaucrats"; or the reverse, "one stubborn country blocks progress"; calling a veto "blackmail" | The voting rules [E6]; who proposes and who decides [E5]; that ministers of the member states and a directly chosen parliament adopt the laws | For more majority voting: 27 cannot act if one can stop all. Against: on war, tax and borders a country must not be outvoted, and the veto is what makes small countries heard. On sovereignty: pooled power is power regained on things no country manages alone, against: decisions move away from the voter | "De EU" or the body by name, never "Brussel" as an actor in the app's own voice (it may stand in a quoted headline, which the lesson then takes apart). A country that uses its veto "stemt tegen" or "houdt tegen". The Dutch net payment to the EU budget is not taught here (it is a number that ages and a debate of its own): leave it out |
| 5 | Democracy indices and labels on countries (`backslide`: all parts; `regimes`: `autocracy`) | Giving V-Dem's class as a fact ("Hungary is not a democracy", "the US is no longer a liberal democracy"); or dismissing the index as activism; a list of "bad" countries | That the report says so, with its numbers and year [S4]; how it measures [S5]; the four definitions [S6] | The report's authors (and its own disclaimer that it is not the position of the whole V-Dem project [S4]). Little and Meng [S8]. The answers to them by other scholars in the same journal (the writer opens one; found by search only). Governments that reject their class | Every class of a country carries "volgens V-Dem" and the year, in the same sentence. No present government and no present leader is classed in a lasting lesson; the world totals and the method are. The word "regime" only inside the name "Regimes of the World", elsewhere "bestuur" or "land". "Dictatuur" only in the mouth of the colleague in the scene |
| 6 | Polder and lobbying (`polder`: `polder`, `weight`, `lobby`) | "Achterkamertjes", "the lobby wrote the law"; or praising the polder as the Dutch secret of success | Who sits where [N13]; that the register exists and what it holds [N17][E13]; that an advice does not bind | For: those who must carry out a rule know what works, and agreement beforehand saves conflict later. Against: those not at the table (the self-employed, newcomers, future generations) pay for the compromise, and it is slow. On lobbying, for: decision makers need the knowledge; against: access follows money, and a pass register shows little | "Belangenbehartiging" beside "lobby", once, with the remark that both words are used. No named company or sector is shown as having bought an outcome. The scene's director is neither a villain nor a victim |
| 7 | The veto in the Security Council, and "the UN does nothing" (`council`: `why`; `un`: `limits`) | "The veto paralyses the UN" as a fact; naming one permanent member as the abuser; or a present resolution as the example | The rule [O3]; the Assembly's meeting after each veto since 2022 [O5] | Why it was built in: the great powers of 1945 would not have joined without it, and a Council that acts against one of them risks a great war (the writer opens a UN or academic source for this account). Critics: five countries of 1945 hold a right over 193, and whole continents have no permanent seat. Each permanent member's own line is left out: that is present politics | The worked example uses invented votes. No count of vetoes per country (it reads as a ranking; and the list was not opened). The lesson says what the Council can do and what it could not do without the members' troops and money |
| 8 | NATO: what Article 5 is worth, who pays, and its growth (`council`: `five`, `pay`; `un`: `nato`) | "Article 5 means automatic war"; "Europe has been freeloading"; "NATO expansion provoked..." or "NATO threatens nobody" in the app's voice | The text and that it was used once [O6]; the promise of 2025 and its two parts [O8]; the members and dates [O7] | Whether allies would really act: a matter of trust, which is exactly what deterrence turns on (lesson 15); nobody knows, and the lesson says so. On spending: the United States' governments of several colours asked Europe for more; some European parliaments weigh it against other spending. On growth: **not here**. The dispute about 1990 and enlargement is `world.history.nineties`, with four readers; this module links | NATO's page is a party's page: "volgens de NAVO zelf". "Toetreding" for a country that joins. No sentence on what Russia, the United States or any present leader intends. The percentage is a promise for 2035, not what is spent now |
| 9 | Causes of present wars; sanctions; Israel and Palestine (`war`: all parts; `council`: `bind`) | Using Ukraine, Gaza or Taiwan "just as an example"; "sanctions don't work"; who started it | The mechanisms, with their authors [O10] to [O14]; closed cases only through the history lessons | Whether sanctions work: in `world.money.shocks`, with the study and its critic, and only there | No present war, by name or by a description anyone recognises. Two invented countries carry the mechanisms. Explaining is not excusing: say so once, in `puzzle`. No death tolls. Israel and Palestine: nowhere. "Wereld nu" items on a war may link to this lesson; the lesson never links to them |
| 10 | The three lenses (`lenses`: all parts) | Presenting realism as "how the world really is" and the other two as idealism; using a lens to excuse a state ("they had no choice"); calling scholars "hawks" and "doves" | That these are schools with named founding texts [O13] and the two **(check)** | Each lens is itself a view. So is the claim that a lens predicts | Every lens is introduced with "wie zo kijkt, zegt". Same number of words per lens, same order in every part (realism, liberalism, constructivism: the order of the lesson title, not of merit). A lens explains a choice, it does not approve of it: one sentence, in `blind`. "Liberalisme" is flagged once as not the party word |

Also everywhere:

- **Loaded words** never in the app's own voice: populistisch, extreem, radicaal, gematigd, regime, dictator, elite, bureaucraten, Brussel (as an actor), and their English forms. They may stand in a quoted line of a person in a scene, when the lesson then takes that line apart.
- **Monarchy or republic** (`regimes`: `head`): the lesson says what the King may and may not do [N5]. It does not weigh monarchy against republic and no question does.
- **Parties:** no Dutch party by name in any lesson, question, example or card. Foreign parties neither: "the largest party", "the party that came third".
- **Persons:** no living politician. Dead thinkers and scholars by name and year (Montesquieu, Fearon, Jervis).
- **Playful touches** (Merijn, 23 December): welcome in lessons 1, 2, 5, 6, 10, 12, 13 and 16 (the beer-mat districts, the three circles, "which council is which"). None in `war`, none on a card about a decline of rights.
- **Review weight:** lessons 3, 8, 11, 14, 15 and 16 are read by `opus` (elections, wars, and the first use of these rules on politics; world design 2.4 and rule 8). The reviewer runs the swap test on each row of this table in writing.

## 4. What goes stale, and when to look

Module `checkBy` in `index.js`: **`2027-03-31`** (the first date below that changes a sentence). Every volatile sentence carries "(stand <maand jaar>)" in the text.

| Fact | Lesson | Changes when | checkBy | Where to look |
|---|---|---|---|---|
| Machinery Regulation "applies from 20 January 2027" | `rules` | On that day the tense changes; the text is written to stay true, check that it reads well after | 2027-02-01 | single-market-economy.ec.europa.eu (machinery) [E10] |
| Provincial and water board elections 17 March 2027 | `law` | After the vote: "the next" becomes 2031 | 2027-03-31 | kiesraad.nl/verkiezingen/provinciale-staten |
| Senate election 24 May 2027 | `law` | After the vote | 2027-06-15 | kiesraad.nl/verkiezingen/eerste-kamer |
| 342 municipalities | `law` | Each 1 January (mergers) | 2027-01-15, then yearly | cbs.nl, "gemeentelijke indeling op 1 januari" |
| 21 water boards, 12 provinces | `law` | Rarely | 2028-01-15 | kiesraad.nl/verkiezingen/waterschappen |
| Next regular Tweede Kamer election 15 May 2030 | `hague` | If a cabinet falls | 2027-12-01, and at any fall | kiesraad.nl/verkiezingen/tweede-kamer |
| Formation lengths (average 114 days, record 299, latest 118) | `cabinet` | After each formation | at any new formation; else 2028-01-15 | parlement.com, "Duur kabinetsformaties" [N11] |
| The "four routes" examples end at 2021 | `cabinet` | A newer fall does not make it wrong; no change needed | none | |
| SER: 36 members, 12/12/12 | `polder` | Rarely | 2028-01-15 | ser.nl, "Wie zitten er in de SER" |
| Lobby register of the Tweede Kamer; any new Dutch lobby law | `polder` | A law is under discussion **(check)** | 2027-12-01 | tweedekamer.nl, "Lobbyisten" |
| EU: 27 members, more than 451 million people | `union` | A country joins or leaves; yearly figure | 2027-12-01 | european-union.europa.eu, "Key facts and figures" |
| Euro: 21 of 27 | `union` | 1 January of a year in which a country joins | 2027-01-15, then yearly | european-union.europa.eu, "Countries using the euro" |
| Schengen: 29 (25 + 4), Cyprus not yet, Ireland out | `union` | A Council decision on Cyprus | 2027-12-01 | home-affairs.ec.europa.eu, "Schengen area" |
| European Parliament: 720 members, 31 Dutch; next vote "probably June 2029" | `brussels` | When the date is set; at the vote | 2028-06-01 | kiesraad.nl/verkiezingen/europees-parlement |
| NIS2 and the Dutch law's date | `rules` | Closed facts | none | |
| Candidates: nine and one, and which talks are open | `enlarge` | Any European Council; the yearly enlargement package in the autumn | 2027-06-30 and 2027-12-01 | european-union.europa.eu, "EU enlargement"; enlargement.ec.europa.eu |
| Voting rule 55 percent / 65 percent, 15 of 27 | `enlarge` | Only by treaty change, or when a member joins (15 of 27 changes) | with the candidates row | european-union.europa.eu, Council of the EU |
| US electors: 538, 270; allocation "for 2024 and 2028" | `voting` | After the census of 2030 the split per state changes, not the total | 2031-01-15 | archives.gov/electoral-college |
| German rule (5 percent, three districts) | `voting` | The law was changed in 2023 and partly struck in 2024; it may change again | 2027-12-01 | bundeswahlleiterin.de, "Sperrklausel" [S3] |
| UK 2024 result | `voting` | Closed | none | |
| V-Dem numbers for the end of 2025 | `backslide` | A new report every March; it also recalculates old years | **2027-04-01**, then yearly | v-dem.net, "Democracy Reports" |
| Poll band of 25 November 2026 | `polls` | It is dated; keep the date or refresh | 2027-12-01 | peilingwijzer.tomlouwerse.nl |
| Turnout 2023 and 2025 | `polls`, `hague` | Closed | none | |
| UN: 193 members | `un` | A new member | 2028-01-15 | un.org/en/about-us |
| NATO: 32 members | `un` | A new member | 2027-12-01 | nato.int, "NATO member countries" |
| NATO spending promise: 5 percent by 2035, 3.5 + 1.5 | `council` | Each summit (yearly, usually June or July); a review is planned **(check the year on the page)** | 2027-08-01, then yearly | nato.int, "Defence investment and NATO's 5% commitment" [O8] |
| Security Council: the five, the ten for two years | `council` | The five: only by Charter change. No elected member is named | none | |
| The Assembly meets after each veto (since April 2022) | `council` | Rarely | 2028-01-15 | news.un.org; the resolution itself |

The README of each topic repeats its rows of this table, as the world.earth READMEs do ("Gedateerde cijfers").

## 5. Overlap: where this module stops and links

Rule, as in the history design: **the concept lives in one module.** This module names what another teaches in one sentence and links. Before writing, each writer reads the linked lessons that exist and lists any sentence that would double.

| Already taught | Where | This module stops at | Link from |
|---|---|---|---|
| What the euro is, what the ECB does with the rate | `world.money.money`, `world.money.ecb`, `world.money.tradeoffs` | "21 countries share the euro and one central bank sets its rate" | `union` (`euro`) |
| The EU budget rules for government debt, why Italy pays more than Germany | `world.money.bonds` (part `rules`), `world.money.burden` | Not mentioned beyond a link; no deficit figures here | `enlarge` (`power`), only if a view needs it |
| The customs union, one outer tariff, Rotterdam, re-export | `world.money.tariffs` | "one market and one outer border for goods" | `union` (`members`) |
| Sanctions: whether they work (Hufbauer and colleagues, Pape), supply-chain shocks | `world.money.shocks` (part `sanctions`) | Sanctions as one of the tools between words and war, and as a power of the Security Council; no finding on their effect | `council` (`bind`), `war` (`tools`) |
| Export controls on chips, the United States, China and the EU, weaponised interdependence | `world.money.geo`; why chips are hard: `world.how.chips` | Not taught; `lenses` may use "a state that limits exports of a key technology" as an invented case | `lenses` (`use`) |
| Chokepoints, buffer zones, geography as a lens and its critics | `world.earth.chokepoints`, `world.earth.lens` | One line: location is a fourth lens, taught there | `lenses` (`blind`) |
| Straight borders, the UN vote on the world map (September 2026) | `world.earth.projection` | Not used as the General Assembly example (it is taken) | `un` |
| Migration figures, ageing, what a population number counts | `world.earth.migration`, `world.earth.demography` | Not taught; no asylum policy here either (the subject over which a cabinet fell is given in a few words, nothing more) | `cabinet` (`fall`) |
| Reading a claim: relative and absolute risk, "who measured, how" | `world.how.claims`, `world.how.heatclaim` | `backslide` and `polls` apply the same habit to an index and a poll and say so in one line | `backslide` (`critics`), `polls` (`ask`) |
| The order built after 1945 is **given** to this module; history ends at 1945 | history design, sections 4 and 7 | This module teaches the UN, NATO, the veto, Article 5 and why the EU began. It does not retell the wars | `un`, `council`, `union` |
| The Cold War, Cuba 1962, Korea's armistice, proxy wars | `world.history.blocs`, `world.history.proxy` | Deterrence and the security dilemma as mechanisms on invented countries; the cases stay there | `war` (`deter`, `end`) |
| NATO enlargement and "not one inch"; Srebrenica; the cabinet that resigned in 2002 | `world.history.nineties` | `cabinet` names 2002 only as "resigned by its own decision after a report" [N12]; no account of Srebrenica. `un` gives NATO's members and dates, no dispute | `cabinet` (`fall`), `un` (`nato`) |
| Weimar: how one democracy ended; the comparison "this is Weimar" | `world.history.weimar`, `world.history.analogy` | The general pattern and the indices; one linking sentence, no retelling | `backslide` (`slow`) |
| 1914: who caused the war | `world.history.debates` | Not used as the security-dilemma case | `war` (`dilemma`) |
| "Who ended the Cold War" and "a new Cold War" | `world.history.whoended` | The three lenses in general; history tests the comparison and links here | `lenses` |
| NIS2: who falls under it, duties, fines, the board's liability, supervision | `eng.cyber` (the lesson on the law; fines of 10 million euros or 2 percent are there) | Only: it is a directive, its deadline, the Dutch date, and what that explains | `rules` (`late`) |
| The Machinery Regulation: CE marking, the maker's declaration, software and AI, what changes for a rebuilt machine | `eng.safety.modify`, `eng.lines.safety`, `eng.power` | Only: it is a regulation, its date, one text for all | `rules` (`same`) |
| The Energy Act, the codes, the ACM as regulator, regulated tariffs, the queue and priority rules | `eng.gridbasics.law`, `eng.gridbasics.regulation`, `eng.gridbasics.roles`, `eng.gridbasics.congestion`, `eng.gridplanning.plan` | The general pattern "law gives the outline, a regulator fills in and supervises" in one sentence, with the grid as the linked example. No tariff rule, no code | `law` (`layers`), `rules` (`watch`), `polder` (`route`) |
| The EU court ruling that deadlines belong to the regulator, not the lawmaker | `eng.gridops.request` | One line in `brussels` (`court`) as the example of what the Court does | `brussels` (`court`) |
| How a client decides, stakeholders, the sponsor | `pm.consult`, `pm.outside`, `pm.lead` | `polder` is about public decisions; no stakeholder method here | none |

Inside the module, who owns what:

| Idea | Owner | The others |
|---|---|---|
| Trias politica | `regimes` (`trias`) | `hague` says "maakt wetten en controleert" in plain words and links forward |
| Coalitions and long formations | `cabinet` | `polls` (`cost`) links back |
| Votes to seats in the Netherlands | `hague` (`vote`) gives the idea; `voting` (`share`) gives the rule with leftover seats | no third telling in `polls` |
| The road of a law | `law` (card) | `polder` (`route`) reuses the card by pointing to it |
| Regulator and supervision | `rules` (`watch`) | `law` only names the layers |
| The EU's rule-of-law procedure on Poland | `backslide` (`recover`) | `enlarge` does not use it |
| Sanctions as a power of the Council | `council` (`bind`) | `war` (`tools`) one line |
| Deterrence | `war` (`deter`) | `council` (`five`) says "what Article 5 is worth turns on trust" and links |

## 6. The practice-test bank

48 items: 12 per topic, 3 per level, as in `world.earth` and `world.money`. Ids `b1` to `b48` in topic order: `netherlands` b1 to b12, `eu` b13 to b24, `systems` b25 to b36, `order` b37 to b48. Written after all four topics have passed review, by one writer who did not write a topic. No lesson question in the bank; no `variant:` (a new question is preferred); short cards as in `briefs/short-banks.md` (question 20 to 35 words in whole sentences, whole card 55 to 75 words). Sums: D9 allows simple ones; here at most three in the bank, all one step (a majority of 150, 15 of 27, a seat share).

| Level | netherlands | eu | systems | order |
|---|---|---|---|---|
| 1 | b1 mc, b2 mc, b3 all | b13 mc, b14 mc, b15 match | b25 mc, b26 mc, b27 mc | b37 mc, b38 all, b39 mc |
| 2 | b4 mc, b5 order, b6 mc | b16 mc, b17 mc, b18 match | b28 mc, b29 mc, b30 mc | b40 mc, b41 mc, b42 mc |
| 3 | b7 mc, b8 mc, b9 best | b19 mc, b20 mc, b21 best | b31 mc, b32 all, b33 best | b43 mc, b44 match, b45 best |
| 4 | b10 mc, b11 best, b12 best | b22 mc, b23 all, b24 best | b34 mc, b35 best, b36 best | b46 mc, b47 best, b48 best |

Kinds: 29 mc, 11 best, 4 all, 3 match, 1 order. The key stands about equally often on each of the four places (mc and best).

What each cell aims at (the blueprint file repeats this in nl and en, with the traps):

| Topic, level | Aim | Trap a half-informed colleague falls into |
|---|---|---|
| netherlands 1 | Tell Chamber, cabinet, coalition apart in a sentence from the news | "De regering stemde"; the largest party governs; the King decides |
| netherlands 2 | Place a file at its step and its layer | "Aangenomen" means in force; the Senate can amend; the province chooses the Senate "for the province" |
| netherlands 3 | Say what a fall or an agreement does to a file at a given stage | Everything stops when a cabinet falls; the agreement is law |
| netherlands 4 | Choose the route and the adviser for a sector's case at a given moment | An advice binds; lobbying starts in the Chamber; the CPB decides |
| eu 1 | Sort a statement into EU, euro or Schengen | Norway and Switzerland are members; every member has the euro |
| eu 2 | Name the body behind a headline; proposal against law | The Commission decides alone; the European Council makes laws; "the Council of Europe" |
| eu 3 | Explain a difference between two plants from the kind of rule | A directive binds a company directly from its deadline; a regulation needs a Dutch law first |
| eu 4 | Apply the voting rule; match a view to its holder | A majority of countries is enough; one country can stop any law; candidate means member soon |
| systems 1 | Head of state against head of government; the test for an autocracy | Elections make a democracy; a monarchy is not a democracy |
| systems 2 | Read seats from a small table under two systems | Most votes always wins; a threshold is the same as a district |
| systems 3 | Say what an index number does and does not tell | Counting countries and counting people give the same picture; an expert score is a measurement like a thermometer |
| systems 4 | Judge a poll shift and a result; tie system to landscape | A one-seat move is news; the largest party "won the election" means it governs |
| order 1 | Which organisation can do what | The UN has an army; NATO is part of the UN or of the EU |
| order 2 | Decide whether a vote passes; say what Article 5 obliges | Nine votes are always enough; Article 5 is automatic war |
| order 3 | Name the mechanism in a described step between two invented countries | Wars start because leaders are mad; arming for defence cannot be read as a threat |
| order 4 | Name the lens behind a sentence and the question another lens asks | One lens is "realistic" and so true; a lens tells what will happen |

**Traps for this subject, for the bank writer and for the lesson writers:**

1. **Options that only list names.** "Welk orgaan ...?" with four names tests a list, and the reader learns nothing from a wrong pick. Give each option its act: "De Commissie, want alleen zij mag een wet voorstellen". Then the name is learned by reasoning (the "name does the work" fault of `briefs/clear-questions.md`).
2. **A view as the key.** "Wat is het grootste nadeel van het districtenstelsel?" has no key. Turn it: "Welk bezwaar noemen voorstanders van een evenredig stelsel?" The key is then what a named group holds. A `best` question asks for the best question to ask, the best first desk, the fairest summary; never for the best policy or system.
3. **The fair-sounding option wins.** If three options take a side and one is balanced, the balanced one is the key without any knowledge. Make all four equally measured, and let facts in the scene decide.
4. **The number gives it away.** Four options, one with an exact figure. Give all four a figure, or none.
5. **Trivia.** A year, a count of seats or a place as the key, with no why. Allowed only as a guess-first `pre` whose feedback explains something; at most two in the bank, at level 1.
6. **The stem that expires.** "Hoeveel landen zijn kandidaat?" is wrong after the next summit. Ask the mechanism ("wat moet er gebeuren voordat ..."), and keep volatile numbers in the scene with their date, never in the key.
7. **A recognisable present case under an invented name.** "Een groot land valt zijn buurland binnen" is the war in the news. Invented countries get a situation that fits no present one: two small states, a river, a dam.
8. **Mirror options.** "De Tweede Kamer mag wijzigen, de Eerste niet" against "De Eerste Kamer mag wijzigen, de Tweede niet": two options that differ by a swap make the rest filler.
9. **Loaded words in a wrong option** ("omdat Brussel alles bepaalt"). A wrong option is a mistake a decent colleague makes, in neutral words.
10. **The guessing test.** Before the last review: `node scripts/guess-sheet.mjs make` on the lesson questions and on the bank, a fresh `haiku` reader fills the sheets, and what it picks surely and rightly goes back to the writer. Aim: at most one in four sure and right (`question-standard.md`, 3a).

## 7. Order of work, the four briefs, and the review

### 7.1 Order

| Step | What | Who (model) | Depends on |
|---|---|---|---|
| 0 | Merijn answers section 8 | Merijn | |
| 1 | **Source run**: open every **(check)** of section 2 and every "the writer opens" of section 3; report per source: opens or not, the sentence that carries the fact, the date on the page. Read-only, writes no file | `haiku`, one run per topic, four at once | step 0 for choices 1 to 3 |
| 2 | Wave 1: writers `netherlands` and `eu`, each in its own worktree | `sonnet` x 2 | step 1 |
| 3 | Review wave 1; then a cold reading of the questions | `opus` for `netherlands` (first topic of the module, elections) and for lesson 8; `sonnet` for the rest of `eu`; cold reader `haiku` (reads only, with the key hidden) | step 2 |
| 4 | Wave 2: writers `systems` and `order`. They get the review of wave 1 as an extra page | `sonnet` x 2 | step 3 |
| 5 | Review wave 2; cold reading | `opus` for lessons 11, 14, 15, 16; `sonnet` for 9, 10, 12, 13; cold reader `haiku` | step 4 |
| 6 | Guessing test on all lesson questions; one repair round | `haiku` reader, the topic's writer repairs | step 5 |
| 7 | Bank: 48 items and the blueprint; review; cold reading; guessing test | `sonnet` writer who wrote no topic, `sonnet` review, `haiku` reader | step 6 |
| 8 | Wiring into `src/` (index, openers, SHELL, pins, model cards, banklist), paintings asked from Merijn | integrator, `sonnet` | step 7 |
| 9 | Final review of the branch | `opus` | step 8 |

Two waves and not four writers at once: the second pair learns from the first review of these neutrality rules, and at most six agents may run at once anyway. A point that comes back a third time goes one model tier up (`CLAUDE.md`).

What a writer delivers, as on `world-earth-app` (`docs/superpowers/content/drafts/world.earth/`): in `docs/superpowers/content/drafts/world.power/` the files `<topic>.nl.js`, `<topic>.en.js`, `<topic>.openers.js` (levels 2 to 4) and `README-<topic>.md` with: the lessons table; the dated figures with `checkBy`; the neutrality decisions taken; a table "claim, lesson, source, date opened"; own reasoning marked as such; terms per level; the model cards wanted (not drawn); one painting prompt per lesson in the form of `briefs/world-paintings.md`; the checks run. Nothing in `src/`.

### 7.2 The briefs (paste as they are; add the source-run report under each)

**Brief A, topic `netherlands`**

1. Write the four lessons of topic `netherlands` of `world.power` in Dutch and English: `world.power.hague`, `world.power.law`, `world.power.cabinet`, `world.power.polder`, exactly as section 2 of `docs/superpowers/content/briefs/world-power.md` gives them (part ids fixed).
2. Read first: `CLAUDE.md`, `docs/superpowers/content/writing-checklist.md`, `docs/superpowers/content/question-standard.md` (3a twice), that brief (sections 0, 2, 3, 4, 5), and as the model of a finished topic `git show world-earth-app:docs/superpowers/content/drafts/world.earth/map.nl.js` and its `README-map.md`.
3. Own worktree; write only in `docs/superpowers/content/drafts/world.power/`: `netherlands.nl.js`, `netherlands.en.js`, `netherlands.openers.js`, `README-netherlands.md`. No `src/`, no push, no subagents.
4. Every fact from a page you open in this session, with address and date in the README. A **(check)** that does not open: claim less or leave it out, and say so. Nothing from memory.
5. No living politician, no party, no seat count of a party, no poll. Cabinets and formations by year. Israel and Palestine nowhere.
6. Rows 1 and 6 of the neutrality table are yours: follow the wording rule to the letter, and write the swap test for each in the README.
7. Per lesson: 1 `pre`, 6 `recall`, 3 `practice`; tap answers, at most one `gap`; at Gevorderd and Expert at least two `best` with a truly defensible runner-up and feedback that says when the runner-up would be right. Every part has a `why` and a `simpler`.
8. Every question stands on its own card (who, where, what is the problem, one thing asked), at most 45 words; options say what someone does or what happens, never only a name; keys spread over places 1 to 4; a card at most 90 words.
9. Do not teach what section 5 gives to another module (the grid law and the ACM, NIS2, the 2002 report): one sentence and the lesson id.
10. Before you report: a scratch script as in `README-map.md` ("Controles") for `validateModule`, `checkOpeners`, `lintModule` nl and en, card lengths and key lengths; then report the lessons table, what you left out and why, and your doubts for the reviewer.

**Brief B, topic `eu`**

1. Write the four lessons of topic `eu` of `world.power` in Dutch and English: `world.power.union`, `world.power.brussels`, `world.power.rules`, `world.power.enlarge`, exactly as section 2 of `docs/superpowers/content/briefs/world-power.md` gives them.
2. Read first: the same files as in brief A, line 2; and `src/content/courses/eng/safety.nl.js` (lesson `eng.safety.modify`), the NIS2 lesson in `eng/cyber.nl.js`, `eng.gridops.request`, and on `world-earth-app` the lessons `world.money.ecb`, `world.money.tariffs` and `world.money.bonds`, to see what is already taught.
3. Own worktree; write only `eu.nl.js`, `eu.en.js`, `eu.openers.js`, `README-eu.md` in `docs/superpowers/content/drafts/world.power/`. No `src/`, no push, no subagents.
4. Every fact from a page you open in this session (europa.eu, commission and council pages, rijksoverheid.nl), with address and date. consilium.europa.eu and eur-lex.europa.eu refused on 26 December: try them, and where they still refuse use european-union.europa.eu or leave the fact out.
5. Every count of members, euro countries, Schengen countries and candidates carries "(stand <maand jaar>)" and a row in your README table of dated figures.
6. Rows 3 and 4 of the neutrality table are yours. "De EU" or the body by name, never "Brussel" as an actor in our own voice. The EU's own pages are a party's pages. No sentence on whether or when a named country joins.
7. `world.power.rules` explains two kinds of rule and nothing of what NIS2 or the Machinery Regulation ask of a company: link to the Engineering lessons by id.
8. Questions as in brief A, lines 7 and 8. In `enlarge` a one-step count may be asked only when the numbers are on the card.
9. No living politician, no party, no present dispute between named governments; the scene's uncle and cousin may speak loaded words, the lesson then takes them apart.
10. Before you report: the checks of brief A, line 10; then the lessons table, what you left out and why, and your doubts.

**Brief C, topic `systems`**

1. Write the four lessons of topic `systems` of `world.power` in Dutch and English: `world.power.regimes`, `world.power.voting`, `world.power.backslide`, `world.power.polls`, exactly as section 2 of `docs/superpowers/content/briefs/world-power.md` gives them.
2. Read first: the same files as in brief A, line 2; the review of wave 1 pasted below; the drafts of `netherlands` (so that votes-to-seats and coalitions are not told twice); and the history design, rows "wars Werkkennis" and "How democracies weaken" (`docs/superpowers/specs/2026-12-23-world-history-design.md`, sections 4 and 7).
3. Own worktree; write only `systems.nl.js`, `systems.en.js`, `systems.openers.js`, `README-systems.md` in `docs/superpowers/content/drafts/world.power/`. No `src/`, no push, no subagents.
4. Every fact from a page you open in this session. For V-Dem open the report itself (v-dem.net, Democracy Report 2026) and read the numbers there; for the critics open the article of Little and Meng itself.
5. Rows 2 and 5 of the neutrality table are yours. Every class of a country carries "volgens V-Dem" and the year in the same sentence. No present government and no present leader is classed; the report's chapter on the United States is not used. No list of "bad" countries.
6. Election results only as closed results without party names ("de grootste partij"). No Dutch party, no seat count of a party, no present poll standing; the poll band is "the largest party", with its date.
7. In `voting` and `polls` the two sides of each trade get the same number of lines; the words "eerlijk", "stabiel" and "versplinterd" stand only inside a view with its holder.
8. Questions as in brief A, lines 7 and 8. A `best` asks for the fairest summary, the best next question or what a number does and does not say; never which system or country is better.
9. Duverger, the UK rule, the French and British builds and the margin sentence are **(check)**: if the source does not open, teach the mechanism without the name, or leave it out.
10. Before you report: the checks of brief A, line 10; the swap test in writing for lessons 10, 11 and 12; then the lessons table, what you left out and why, and your doubts.

**Brief D, topic `order`**

1. Write the four lessons of topic `order` of `world.power` in Dutch and English: `world.power.un`, `world.power.council`, `world.power.war`, `world.power.lenses`, exactly as section 2 of `docs/superpowers/content/briefs/world-power.md` gives them.
2. Read first: the same files as in brief A, line 2; the review of wave 1 pasted below; on `world-earth-app` the lessons `world.money.shocks`, `world.money.geo` and `world.earth.lens`; and the history design, section 4 and the lessons of topic `coldwar`.
3. Own worktree; write only `order.nl.js`, `order.en.js`, `order.openers.js`, `README-order.md` in `docs/superpowers/content/drafts/world.power/`. No `src/`, no push, no subagents.
4. Every fact from a page you open in this session: the UN Charter on un.org for the Council, nato.int for Article 5 and the spending promise (a party's page: "volgens de NAVO zelf"), the articles themselves for Fearon, Jervis, Wendt and Kreutz.
5. No present war: not by name, not as a description anyone recognises, not as "you see this today". Israel and Palestine nowhere. No living leader. No death tolls.
6. `world.power.war` runs on two invented countries that you name once and keep; their situation fits no war in the news. Real cases only as a link to a history lesson by id.
7. Rows 7, 8, 9 and 10 of the neutrality table are yours. Each lens gets the same number of words and opens with "wie zo kijkt, zegt". Explaining is not excusing: say it once.
8. Do not teach whether sanctions work (`world.money.shocks`), NATO's growth and 1990 (`world.history.nineties`) or geography as a lens (`world.earth.lens`): one sentence and the lesson id.
9. Questions as in brief A, lines 7 and 8. The worked vote in `council` uses invented votes. No playful touch in `war`.
10. Before you report: the checks of brief A, line 10; the swap test in writing for lessons 14, 15 and 16; then the lessons table, what you left out and why, and your doubts.

### 7.3 Questions for the reviewer (a fresh agent, never the writer)

The review goes to `docs/superpowers/content/reviews/world.power-<topic>-review.md`. The reviewer corrects the drafts itself and says what it changed.

**Facts**

1. Open every source in the README again. Does every number, date and name in nl and in en match it? Is any sentence left that rests on no listed source?
2. Is every count that can change marked "(stand ...)" and listed with a `checkBy`?
3. Is there a fact that is true today and will be wrong after a date in section 4, written so that it breaks?

**Neutrality**

4. For each row of section 3 that belongs to the topic: is the wording rule followed in every card, option, hint and feedback? Quote what is not.
5. Run the swap test in writing on each contested part: swap the parties, countries or systems. Does it read the same?
6. Read each contested card as each named side would. Would that side say: this is my view, in my words, at my strength? Are the views about equal in length, and does none get the last word?
7. Is there a living politician, a party, a seat count of a party, a poll standing, a present war or Israel and Palestine anywhere, also in an example, an option or a painting prompt?
8. Does any key state a view? Does any `best` ask for the best policy, system or country?
9. Is there a loaded word of the list in the app's own voice?

**Levels and overlap**

10. Does each level teach what section 1 says it adds, and nothing that a lower level already taught?
11. Read the lesson files next to the linked lessons of section 5. Which sentences double? Is each link one sentence with a lesson id that exists?

**Questions**

12. Per question: can someone who has not read the lesson understand it in one reading (the four checks of `briefs/clear-questions.md`: link, picture, term, why)?
13. Print the options without the question. Can you point at the key? Which options only list a name? Which wrong option could you defend to an expert?
14. Is the key correct against the lesson and a source, not clearly the longest or shortest, and are keys spread over the places?
15. Cover the options and read question and hint: can you name the answer?
16. Does each `best` have a runner-up that is truly defensible, and does the feedback say in plain words why the best one wins and when the runner-up would be right?
17. Does the feedback teach the point on its own, also for someone who sees only this card?

**Cards and pictures**

18. Is every card within 90 words (120 for an example), with one idea per paragraph and the why before the number?
19. For each model card wanted: is the maker and year confirmed by an opened source, or is it our own? Does the example on the back differ from the cases in that part's questions? Would the drawing take a side (two columns of unequal size, an arrow of "progress")?
20. Does any painting prompt show a flag, a recognisable building of one party or country in a contested role, a person, or text?

## 8. Open choices for Merijn

Antwoord per letter. De aanbevolen optie staat eerst. Alleen keuzes die veranderen wat er geschreven wordt.

1. **Nederlandse kabinetten als voorbeeld (les 3, "Formeren, regeren, vallen")**
   a. Met jaartal en onderwerp, zonder namen van premiers of partijen: "het kabinet dat in 2021 aftrad na het rapport over de toeslagen" (aanbevolen: veroudert niet, en een oud-premier kan nu een ander ambt hebben)
   b. Met de officiële kabinetsnaam ("Rutte III"), zoals de bronnen doen; partijen niet
   c. Geen echte kabinetten, alleen de vier soorten einde met een verzonnen voorbeeld

2. **Cijfers van democratie-indexen (les 11)**
   a. De wereldcijfers van V-Dem met jaar, de methode en de critici; wat het rapport over een land van nu en een zittende leider zegt (zoals de VS in het rapport van 2026) alleen in "Wereld nu", met standpunten (aanbevolen)
   b. Ook de indeling van enkele landen noemen, steeds met "volgens V-Dem" en het weerwoord van dat land
   c. Alleen de methode en de kritiek, zonder cijfers van nu (veroudert niet, maar hij herkent de krantenkop dan niet)

3. **Voorbeelden in de les over oorlog (les 15)**
   a. Twee verzonnen landen voor de mechanismen, en echte, afgesloten gevallen alleen via een link naar de geschiedenislessen; lopende oorlogen in "Wereld nu", dat naar deze les verwijst (aanbevolen)
   b. Daarnaast één afgesloten oorlog van na 1945 in de les zelf uitwerken (bijvoorbeeld de Falklandoorlog van 1982), met een extra bron- en reviewronde
   c. De oorlog in Oekraïne als doorlopend voorbeeld, met meerdere standpunten (het dichtst bij het gesprek aan tafel, het grootste risico, en het veroudert)

4. **Het voorbeeld in "Polder, adviseurs en lobby" (les 4)**
   a. Een verzonnen maakbedrijf in de les, en de energie- en netsector alleen als link naar de Engineering-lessen over de Energiewet en de ACM (aanbevolen: geen klant herkent zich, niets dubbel)
   b. De netsector als doorlopend voorbeeld, met de echte organisaties bij naam (herkenbaar voor je werk; vraagt extra bronnen en ligt dicht bij klanten)
   c. Allebei: het maakbedrijf in de les, de netsector in het uitgewerkte voorbeeld

## 9. Sources

All opened on 26 December 2026. "Opened" means the page was fetched and the sentence read. A source that is a party to a debate is marked.

**Netherlands**

| Key | What it carries | Address |
|---|---|---|
| N1 | Parliamentary democracy; vote every four years, nationals of 18 and over; two chambers; the House's two duties | https://www.houseofrepresentatives.nl/how-parliament-works/democracy-netherlands |
| N2 | 150 members; the cabinet is not elected; parties negotiate a coalition; last election 29 October 2025, next regular one 15 May 2030 | https://www.kiesraad.nl/verkiezingen/tweede-kamer |
| N3 | Kiesdeler (valid votes divided by 150), full seats, leftover seats by "grootste gemiddelden" | https://www.kiesraad.nl/verkiezingen/tweede-kamer/uitslagen/zetelverdeling-over-partijen |
| N4 | Result of 22 November 2023: turnout 77.7 percent, 13,473,750 entitled, 10,475,203 voted, 26 parties, 15 seated (news of 1 December 2023) | https://www.kiesraad.nl/actueel/nieuws/2023/12/01/kiesraad-stelt-uitslag-tweede-kamerverkiezing-22-november-2023-vast |
| N5 | King and ministers are the government; the cabinet is ministers and state secretaries; constitutional monarchy; the King inviolable, the ministers responsible | https://www.rijksoverheid.nl/regering/over-de-regering |
| N6 | The steps of a law, from ministry to Staatsblad; the Raad van State advises on all bills | https://www.rijksoverheid.nl/onderwerpen/wetgeving/hoe-komt-een-wet-tot-stand |
| N7 | Amendments in the House; the Senate only yes or no; signed by the head of state and the minister | https://www.houseofrepresentatives.nl/how-parliament-works/how-bill-becomes-law |
| N8 | Senate: 75 members, chosen by twelve provincial councils and the electoral colleges, every four years within three months of the provincial elections; no right of amendment | https://www.eerstekamer.nl/begrip/english_2 and https://www.eerstekamer.nl/begrip/eerste_kamerverkiezingen |
| N9 | Election dates (17 March 2027, 24 May 2027, March 2030, probably June 2029); 21 water boards and their task; 342 municipalities, 774 thirty years ago, councils of 9 to 45; European Parliament 720, 31 Dutch | https://www.kiesraad.nl/verkiezingen/provinciale-staten , /waterschappen , /eerste-kamer , /gemeenteraden , /europees-parlement ; 342 on 1 January 2026: https://www.cbs.nl/nl-nl/onze-diensten/methoden/classificaties/overig/gemeentelijke-indelingen-per-jaar/indeling-per-jaar/gemeentelijke-indeling-op-1-januari-2026 |
| N10 | The phases of a formation; the Chamber appoints the informateur, formerly the monarch; the agreement | https://www.rijksoverheid.nl/regering/over-de-regering/kabinetsformatie |
| N11 | Length of formations: average 114 days since 1946, fastest 31 (1948), 299 from the election of 2021, 54 in 2012, 223 from 2023, 118 from 2025. A second page says 94 days on average | https://www.parlement.com/id/vhnnmt7mnnzb/duur_kabinetsformaties_sinds_1946 and https://parlement.com/wetenswaardigheden-kabinetsformaties |
| N12 | Cabinet crises sorted by route, with years (2002, 2021; 1965, 1977, 2012; 1999); no single-party cabinet since 1945 | https://www.parlement.com/id/vh8lnhrouwxl/kabinetscrises and the second address of N11 |
| N13 | SER: what it is; 36 members, 12/12/12; crown members named by the King on the cabinet's proposal | https://www.ser.nl/nl/ser/over-ser/wat-is-de-ser and https://www.ser.nl/nl/ser/over-ser/wie-zitten-er-in-de-ser |
| N14 | CPB: independent institute; part of a ministry in organisation, independent in content | https://www.cpb.nl/over-het-cpb |
| N15 | Raad van State: two divisions; history back to 1531 | https://www.raadvanstate.nl/overrvs/ and https://www.raadvanstate.nl/overrvs/geschiedenis/ |
| N16 | Internet consultation: citizens and companies react to bills before they are final | https://www.internetconsultatie.nl/ |
| N17 | Public register of lobbyists with a permanent pass since 1 July 2012; three groups; one pass per organisation | https://www.tweedekamer.nl/contact_en_bezoek/lobbyisten |
| N18 | Trias politica: Montesquieu, 1748; in the Netherlands spreading rather than full separation | https://www.parlement.com/trias-politica-machtenscheiding-en-machtenspreiding |

**European Union** (the EU's pages are the pages of a party where enlargement and its own powers are debated)

| Key | What it carries | Address |
|---|---|---|
| E1 | Founded 1951 by six; 27 members; 9 candidates and 1 potential candidate; more than 451 million people | https://european-union.europa.eu/principles-countries-history/facts-and-figures-european-union_en |
| E2 | Euro: 21 of 27, the list, Denmark's opt-out, the conditions of 1992 | https://european-union.europa.eu/institutions-law-budget/euro/countries-using-euro_en |
| E3 | Schengen: 29 countries (25 + 4), Bulgaria and Romania since 1 January 2025, Cyprus, Ireland (page of 27 May 2025) | https://home-affairs.ec.europa.eu/policies/schengen/schengen-area_en |
| E4 | 1951 Coal and Steel Community, 1957 Treaty of Rome | https://european-union.europa.eu/principles-countries-history/history-eu/1945-59_en |
| E5 | The four main institutions; the European Council adopts no laws; the Commission proposes, Parliament and Council adopt, the Commission sees to application; the Court | https://european-union.europa.eu/institutions-law-budget/institutions-and-bodies/types-institutions-and-bodies_en |
| E6 | Commission: one per country, sole right to propose. Parliament: 720, direct, every five years, 6 to 9 June 2024, first in 1979. Council: ministers, six-month chair, 55 percent (15 of 27) and 65 percent, blocking by 4 with 35 percent, unanimity for foreign policy and taxation | the pages "european-commission_en", "european-parliament_en" and "council-european-union_en" under https://european-union.europa.eu/institutions-law-budget/institutions-and-bodies/search-all-eu-institutions-and-bodies/ |
| E7 | Regulation against directive, with the roaming and single-use plastics examples | https://european-union.europa.eu/institutions-law-budget/law/types-legislation_en |
| E8 | NIS2: in force January 2023, to be transposed by 17 October 2024 (page updated 23 November 2026) | https://digital-strategy.ec.europa.eu/en/policies/nis2-directive |
| E9 | Cyberbeveiligingswet and Wwke apply from 15 August 2026 | https://www.rijksoverheid.nl/actueel/nieuws/2026/08/15/cyberbeveiligingswet-en-wet-weerbaarheid-kritieke-entiteiten-vanaf-vandaag-van-kracht |
| E10 | Machinery Regulation (EU) 2023/1230, adopted 14 June 2023, replaces the directive from 20 January 2027 | https://single-market-economy.ec.europa.eu/sectors/mechanical-engineering/machinery_en |
| E11 | Enlargement: criteria, steps, all members must agree, the candidates and when talks opened, earlier rounds, the EU's reasons | https://european-union.europa.eu/principles-countries-history/eu-enlargement_en and https://enlargement.ec.europa.eu/enlargement-policy/steps-towards-joining_en |
| E12 | The Commission intends to close the Article 7(1) procedure on Poland, begun with its proposal of 2017 (press release IP/24/2461; its date to be read by the writer) | https://ec.europa.eu/commission/presscorner/detail/en/ip_24_2461 |
| E13 | The EU Transparency Register and its code of conduct | https://transparency-register.europa.eu/index_en |

**Systems**

| Key | What it carries | Address |
|---|---|---|
| S1 | Electoral college: 538, 270, electors per state, all states but Maine and Nebraska winner-take-all, the electoral vote can differ from the popular vote | https://www.archives.gov/electoral-college/about , /allocation , /faq |
| S2 | UK 2024, all 650 seats declared: largest party 412 seats with 33.7 percent, second 121 with 23.7, third in seats 72 with 12.2 | https://www.bbc.com/news/election/2024/uk/results (a news outlet; parliament.uk and the Electoral Commission refused) |
| S3 | Germany: two votes, the second decides the share; the 5 percent clause and the three-district rule after the court's judgment of 30 July 2024 | https://www.bundeswahlleiterin.de/en/bundestagswahlen/2025/informationen-waehler/wahlsystem.html and https://www.bundeswahlleiterin.de/en/service/glossar/s/sperrklausel.html |
| S4 | V-Dem Democracy Report 2026 ("Unraveling the Democratic Era?"): 92 autocracies, 87 democracies at the end of 2025; 74 percent of people in autocracies, 7 percent in liberal democracies, 28 percent in closed autocracies; 44 autocratising, 18 democratising, 10 U-turns, 70 percent; four of the five most populous countries classed as autocracies; 13 grey-zone countries; over 4,200 experts, over 600 attributes; yearly recalculation; the disclaimer | https://www.v-dem.net/documents/75/V-Dem_Institute_Democracy_Report_2026_lowres.pdf (from https://www.v-dem.net/publications/democracy-reports/) |
| S5 | Why V-Dem uses experts and a model to combine them | https://www.v-dem.net/about/v-dem-project/methodology/ |
| S6 | Regimes of the World: the four types and their dividing questions; the three authors | https://ourworldindata.org/regimes-of-the-world-data |
| S7 | Freedom House: yearly report on political rights and civil liberties, how it scores | https://freedomhouse.org/reports/freedom-world/freedom-world-research-methodology |
| S8 | Little and Meng, "Measuring Democratic Backsliding", PS: Political Science & Politics (2024): objective indicators, little evidence of global decline, the two possible reasons for the gap | https://www.cambridge.org/core/services/aop-cambridge-core/content/view/9EE2044CDA598BD815349912E61189D8/S104909652300063Xa.pdf/measuring-democratic-backsliding.pdf |
| S9 | Bermeo, "On Democratic Backsliding", Journal of Democracy, January 2016: fewer coups, more executive aggrandizement | https://www.journalofdemocracy.org/articles/on-democratic-backsliding/ |
| S10 | Peilingwijzer of 25 November 2026: two bureaus combined, lower and upper bound per party; the band of the largest party | https://peilingwijzer.tomlouwerse.nl/ |

**Order** (nato.int is the page of a party)

| Key | What it carries | Address |
|---|---|---|
| O1 | UN: founded 1945, from 51 to 193 members | https://www.un.org/en/about-us |
| O2 | The six main bodies; the Trusteeship Council suspended in 1994 | https://www.un.org/en/about-us/main-bodies |
| O3 | Charter: purposes (Article 1); Council of fifteen, five permanent, ten for two years (Article 23); nine votes and the concurring votes of the permanent members (Article 27); measures without and with force (Articles 41 and 42) | https://www.un.org/en/about-us/un-charter/chapter-1 , /chapter-5 , /chapter-7 |
| O4 | The International Court of Justice sits in The Hague, the only one of the six not in New York | https://www.icj-cij.org/court |
| O5 | The General Assembly meets whenever a veto is cast (26 April 2022) | https://news.un.org/en/story/2022/04/1116982 |
| O6 | Article 5: what it says, aid "may or may not involve the use of armed force", invoked once after 11 September 2001 (page of 12 November 2025) | https://www.nato.int/cps/en/natohq/topics_110496.htm |
| O7 | NATO: 32 members, Sweden on 7 March 2024, created by 12 countries on 4 April 1949 | https://www.nato.int/cps/en/natohq/topics_52044.htm and https://www.nato.int/cps/en/natohq/topics_67656.htm |
| O8 | The Hague 2025: 5 percent of GDP by 2035, at least 3.5 percent core, up to 1.5 percent related (updated 29 June 2026) | https://www.nato.int/cps/en/natohq/topics_49198.htm |
| O9 | All NATO decisions are made by consensus | https://www.nato.int/cps/en/natohq/topics_49178.htm |
| O10 | Fearon, "Rationalist Explanations for War", International Organization 49(3), 1995: the puzzle and the two mechanisms (abstract) | https://www.cambridge.org/core/journals/international-organization/article/rationalist-explanations-for-war/E3B716A4034C11ECF8CE8732BC2F80DD |
| O11 | Jervis, "Cooperation under the Security Dilemma", World Politics 30(2), 1978 (title, author and journal only; the abstract did not show) | https://www.cambridge.org/core/journals/world-politics/article/cooperation-under-the-security-dilemma/C8907431CCEFEFE762BFCA32F091C526 |
| O12 | Schelling, *Arms and Influence*, first published 1966: military power as bargaining power (publisher's page) | https://yalebooks.yale.edu/book/9780300246742/arms-and-influence/ |
| O13 | Wendt, "Anarchy is what states make of it", International Organization 46(2), 1992 | https://www.cambridge.org/core/journals/international-organization/article/anarchy-is-what-states-make-of-it-the-social-construction-of-power-politics/B03BC7C9AAC5211B6DC319C077C1A854 |
| O14 | Kreutz, "How and when armed conflicts end", Journal of Peace Research 47(2), 2010: conflicts 1946 to 2005 end more often with fighting that ceases than with victory or agreement; victories more common in short conflicts (abstract; the journal's own page refused) | https://ideas.repec.org/a/sae/joupea/v47y2010i2p243-250.html |

**Not opened, or refused: the list for the source run**

| What | Lesson | Tried |
|---|---|---|
| The EU Council's own pages on qualified majority and unanimity (the full list of unanimity subjects) | `enlarge` | consilium.europa.eu: 403 |
| Primacy of EU law, subsidiarity | `enlarge` | eur-lex.europa.eu: empty answer |
| The Commission's infringement procedure | `rules` | commission.europa.eu: 429 |
| The single market in the EU's own words; the United Kingdom leaving in 2020; the Council of Europe as a separate body | `union`, `brussels` | not tried |
| "Nationale kop"; the German date of the NIS2 law | `rules` | not tried |
| SER founded 1950; Stichting van de Arbeid 1945; Akkoord van Wassenaar 1982; CPB founded 1945, election programmes since 1986 | `polder` | ser.nl history pages, stvda.nl, cpb.nl: 404 on the addresses tried |
| "Huis van Thorbecke": the name and its origin | `law` | parlement.com: 404 on the address tried |
| Demissionair: what goes on and what waits; motion of no confidence | `cabinet` | not tried |
| A named political scientist per explanation of why cabinets fall | `cabinet` | not tried |
| Turnout 2025 on kiesraad.nl (78.4 percent stands on parlement.com) | `polls` | the address tried gave 404 |
| First past the post, 650 districts, on a UK official page | `voting` | parliament.uk, Electoral Commission: 403 |
| France (a president and a prime minister), the United Kingdom and Germany: who is head of state and who governs | `regimes` | elysee.fr: 404 |
| The years in which the American winner had fewer votes nationally | `voting` | not on the pages opened |
| Duverger: name, year, wording | `polls` | Britannica, Oxford Reference: 403 |
| The year of the "Regimes of the World" article | `backslide` | not on the page opened |
| The replies to Little and Meng in the same journal; a government's rejection of its class; the Polish government's own defence of 2017 | `backslide` | seen in a search only |
| Why a bigger sample narrows the band; exit poll | `polls` | not tried |
| Does an abstention by a permanent member block; the Council's own page on voting | `council` | main.un.org: empty answer |
| Why the veto was built in, from a UN or academic source | `council` | not tried |
| NATO's 2 percent guideline and its year; the review year of the 5 percent promise | `council` | on the page of O8, not read |
| The Netherlands among the twelve founders of NATO | `un` | on the page of O7, not read |
| Peacekeepers are lent by member states | `un` | not tried |
| Waltz 1979; Keohane 1984 | `lenses` | Princeton University Press: 403 |
| The definition of the security dilemma in Jervis's own words | `war` | abstract did not show |
| Levitsky and Ziblatt, *How Democracies Die* (2018) | not used | The publisher's page argues against a living politician by name; the plan uses Bermeo instead |
