# world.power: Macht en politiek / Power and politics. The writing plan

Status: plan only, written 26 December 2026. No lessons and no code. Four writers (one per topic), one reviewer per topic, a cold reader, then a bank writer work from this file.

The module and its table of four topics by four levels were approved by Merijn (`docs/superpowers/specs/2026-12-18-the-world-design.md`, 2.3). Nothing is added or dropped here. Topic ids are the ones already in `index.js`: `netherlands`, `eu`, `systems`, `order`.

How to read the source marks: `[N3]`, `[E7]` and so on point to section 9, where every source has its address and the date it was opened (all on 26 December 2026). **(check)** means: not opened, or opened and refused. A writer opens it first; if it does not open, the fact goes out or is claimed less.

## 0. The learner, and the three rules that decide most choices

Merijn: 28, Dutch, junior Lean consultant at industrial and grid companies, reads on his phone in short sessions. He wants to follow the talk at a client's table and the news. He does not want to become a political scientist.

1. **Rules and roles last, people and numbers of seats do not.** A lasting lesson names institutions, rules and closed events with their year. It never names a present office holder, a Dutch party, a seat count of a party or a poll standing. Those live in "Wereld nu" (`briefs/world-now-weekly.md`), where they expire.
2. **The app never says who is right.** Section 3 lists the ten places where a writer slips, with the wording rule for each. No question has a view as its key.
3. **Every lesson ends at his table.** Each lesson has one scene from his work or his dinner table, and its questions make him weigh something there: which desk, which stage, which reading of a headline, which question to ask next.

Israel and Palestine: nowhere in this module. No case, no example, no map, no question, not as "you see this today" (Merijn, 24 December). A writer who needs a veto example, a disputed border or a ceasefire takes one of the closed cases named in section 2.

## 1. Per topic: what each level adds, and why he wants it

### netherlands: Nederland bestuurd / Governing the Netherlands

| Level | Lesson | Adds that the lower level does not | Why he wants it |
|---|---|---|---|
| Basis | `world.power.hague` | The words: Tweede Kamer, kabinet, regering, coalitie, oppositie, and how 150 seats are filled | So he can follow the eight o'clock news and a colleague's "het kabinet wil..." without mixing up cabinet and parliament |
| Werkkennis | `world.power.law` | The route of a law, step by step, and the other layers: Eerste Kamer, provinces, municipalities, water boards | A client waits for "the law" or a permit: he can ask at which step it is and which layer decides |
| Gevorderd | `world.power.cabinet` | Why it goes the way it goes: forming a cabinet, what a coalition agreement binds, the routes by which a cabinet ends, and what "demissionair" means for a file | A cabinet falls: he can say what that does to the subsidy, the law or the grid plan his client depends on, and what it does not |
| Expert | `world.power.polder` | Who is heard before a decision: polder, the advisers (Raad van State, SER, CPB), lobbying, and where in the route influence is still possible | A director says "we moeten in Den Haag gehoord worden": he can ask through whom, at which step, and what an advice is worth |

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
| Gevorderd | `world.power.backslide` | How a democracy weakens step by step or recovers, how an index such as V-Dem measures that, and what its critics say | A headline "driekwart van de wereld leeft in een autocratie": he can say who counted, how, and what the number hides |
| Expert | `world.power.polls` | Reading a poll and a result as an informed person: margins, what a "shift" is worth, and why each voting system grows its own party landscape | "Partij X stijgt twee zetels": he can say whether that is news, and why the Netherlands has fifteen parties and the United States two |

### order: Internationale orde en conflict / World order and conflict

| Level | Lesson | Adds | Why he wants it |
|---|---|---|---|
| Basis | `world.power.un` | What the UN and NATO are, what each is for, and what neither is | "Waarom doet de VN niets?" and "de NAVO moet ingrijpen" at the table: he knows which club can do what |
| Werkkennis | `world.power.council` | The two rules people quote: the veto in the Security Council and Article 5, read from the text | He can correct "artikel 5 betekent automatisch oorlog" and explain why one country can stop a resolution |
| Gevorderd | `world.power.war` | Mechanisms: why war happens although it is costly for both, deterrence, the security dilemma, the tools between words and war, and how wars usually end | A colleague says "ze zijn gewoon gek": he can offer the calmer question, what does each side not know or not trust? |
| Expert | `world.power.lenses` | Three lenses (realism, liberalism, constructivism) to read the same news in more than one way, and what each leaves out | A manager states with great certainty "het gaat altijd om macht": he can name the lens and ask the question another lens would ask |

Level check: in each topic Basis gives the words, Werkkennis the mechanism or the rule, Gevorderd the why and the Dutch or plant angle, Expert the weighing with views and limits. No two levels can be swapped.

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
  - `court`: the Court of Justice in Luxembourg says what EU law means when a judge or a country asks [E5]. One line with the link to `eng.gridops.request`, where a ruling of that court moved connection deadlines from the law to the regulator.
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
  - `district`: one seat per district, the candidate with most votes takes it. United Kingdom 2024: the largest party took 412 of 650 seats with 33.7 percent of the votes; the third party took 72 seats with 12.2 percent [S2]. **No party names** (section 3, place 2). The name "first past the post" and the rule itself: **(check against a UK official page; parliament.uk refused)**.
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
  - `organs`: six main bodies; the three he hears about: the General Assembly (all 193, one vote each), the Security Council (lesson 14), the Secretariat. The court of the UN sits in the Peace Palace in The Hague, the only one of the six outside New York [O2][O4].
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

Count: 91 micro lessons, 5 to 7 per lesson. Model cards: 20 planned (15 own, 5 known), one lesson without (`world.power.un`).
