# world.history: Hoe we hier kwamen / How we got here. The writing plan

Status: plan only, written 29 December 2026, in line with Merijn's answers of that day (section 8). No lessons and no code. Two waves of two writers, one reviewer per topic, a cold reader, then a bank writer work from this file. Merijn reads nothing before it goes live, so the review is the last check.

Four topics of four lessons, 101 micro lessons: `accel`, `empire`, `wars`, `coldwar`, the order of `index.js`. The reasons behind the choice of topics, what is left out and the review history stand in the design, `docs/superpowers/specs/2026-12-23-world-history-design.md`. Where the two differ, this plan is the newer one.

How to read the source marks: `[S20]` points to the source list of the design (section 15 there, opened 23 or 24 December 2026), `[H4]` to section 9 here (opened 29 December 2026). **(check)** means: not opened, or opened and refused; each has a run number in section 9. A writer opens it first; if it does not open, the fact goes out or is claimed less. A writer opens the marked sources again as well: a mark says where to look, it is not a quotation right.

## 0. The learner, and the rules that decide most choices

Merijn: 28, Dutch, Lean consultant at industrial and energy companies, reads on his phone in short sessions. He wants to follow the news and a talk at dinner. He is not a historian and does not want to become one.

1. **A western telling that says so once.** The first card of the module (`takeoff`, part `flat`) carries one sentence, and no other lesson repeats it: "Deze module vertelt de geschiedenis vanuit een westers oogpunt. Waar anderen het anders vertellen, staat dat er kort bij, zodat je zelf kunt kiezen." / "This module tells history from a western point of view. Where others tell it differently, it says so briefly, so you can make up your own mind."
2. **One fixed place per lesson for the other view.** Section 2 names the part and the holder under "Elsewhere". One to three sentences at the end of that part: who, what they are, the year, what they say, in words they would sign. No rebuttal follows it. No opened source, no other view: then the lesson has none and the README says so.
3. **A settled fact is not a view.** The Holocaust, slavery, the Dutch extreme violence in Indonesia as the research and the cabinet describe it, genocide at Srebrenica: told in the app's own voice, with the source. Denial is never "the other view" and never a wrong option.
4. **No question has a view as its key.** Keys are: what happened, what a named holder says, what a source can and cannot show, which question tests a claim. No question asks for a year.
5. **Playful touches and Ken the wolf: as everywhere**, true and teaching. One line of taste: **a touch never stands on a card or in a question that carries a number of dead or tells how people were killed, enslaved or driven out.**
6. **Every lesson ends at his table.** One scene from a client, a canteen or a birthday, and questions that make him weigh something there.
7. **Office holders by role, dead people sparingly by name.** "The Russian president said in 2007." Historians are named as the holders of a view, always with what they are and the year.
8. **Israel and Palestine: nowhere.** No case, example, map, question or "you see this today". Mind the sources: UN pages, refugee reports and lists of decolonisation name it; those lines are not quoted.

### 0.1 What the first drafts of `world.power` got wrong, so that one repair round is enough here

Three rounds of repair went into these points. A writer checks each draft lesson against this list before handing it in.

**The options**

- **The careful option was the key.** In `order` and `conflict` a reviewer picked 57 of 63 answers from the options alone, before reading the lessons. Part of that is knowledge; the rest is a key that is the modest, precise or two-part one. Write all four options in the same form: equally long, equally precise, equally careful. Give wrong options a "may", a reason and a figure too. Now and then the bold answer is right.
- **One fact in the question decides**, not the tone of the option. Before writing options, write down that fact. If it is not on the card, the question is not finished.
- **Wrong options are real mistakes.** The best ones share the beginning with the key and differ in the reason, or say something true that does not answer the question. A plainly false statement gives the key away.
- **A runner-up is something a sensible person would do on another day.** The feedback says what makes the key better here, and that fact stands on the card. If a reader can defend the runner-up with the card in hand, the card lacks a fact.
- **A number has company.** One option with an exact figure among three without: give all four one, or none.

**The question**

- **No bare names.** A name comes with what it is: "de Britse historicus ...", "de RMS, een Molukse regering in ballingschap". Options never only list names; each says what someone did, held or decided. A match question says in its first sentence what the left and the right column are.
- **Every professional word is explained in the question itself**, also when the lesson explained it: wapenstilstand, staatstoezicht, herstelbetalingen, noodverordening, koopkracht, reconstructie. The reader may see the card weeks later.
- **Whole sentences, one thing asked, and the subject named.** Not "het telt", "dat etiket", "wat klopt er?" For select-all: what is claimed, by whom, about what.
- **The question does not do the work.** It does not make the sum, repeat a word of the key, or answer another question of the lesson.
- **A hint names no answer, no category and no order.** Cover the options and read question and hint: if the answer is there, write a new hint.

**The views**

- **Two sides or neither.** An institution against one person is not a pair, and a cautious middle is not the opponent. Same kind of source, about the same length, the same verb ("zegt", "zegt"), never "stelt vast" against "vindt".
- **A claim about a source only after reading that passage.** "Critics such as X say" needs a page where X says exactly that. An abstract carries what the abstract says, no more. "The report does not say" needs a search through the report.
- **Say what a speaker is**: a party, a government, a museum of one country, for both sides.
- **Give a reply its reason**, not its rudest words.
- **A figure says how much, not why.** Two numbers for one thing: find the table each comes from and say what each counts.
- **Own reasoning is called that** in the README ("Eigen redenering") and is not put in a scholar's mouth.

**The language**

- Dutch is written from the situation, English again from the situation: "Take a guess", "margin of error", "prime minister". One spelling for "percent". No notes style, no half sentences.
- One word for one thing through the whole topic: an armistice is "wapenstilstand" everywhere, a truce "bestand", as in `world.power.wartypes`.
- Every comparison is tested: what would someone wrongly learn from it? No comparison with a match, a job or stock on a card with a number of dead.
- A Basis definition must survive the Gevorderd lesson.

## 1. Per topic: what each level adds, and why he wants it

### accel: De grote versnelling / The great acceleration

| Level | Lesson | Adds that the lower level does not | Why he wants it |
|---|---|---|---|
| Basis | `world.history.takeoff` | The outline: centuries almost flat, then a bend that starts in Britain; the words "industriële revolutie" and "inkomen per persoon" | Someone shows the hockey stick or calls AI "a new industrial revolution": he knows what happened the first time |
| Werkkennis | `world.history.factory` | The mechanism: when a machine pays, and what it did to work, children and wages | "Automation takes jobs" against "it always worked out": he can say how long "in the end" took |
| Gevorderd | `world.history.whyeurope` | Four rival answers to "why there", each with what it leaves unexplained, and the fall and return of India and China | "China only takes back its old place", "they got rich by plundering": he can ask what each sentence explains and what not |
| Expert | `world.history.count` | How incomes of 1700 are known; three counts of emissions; what the record says about the pace of energy change | An energy client says "transitions take sixty years", a colleague "China emits the most": he can ask which count, and what the record shows |

### empire: Rijken en hun einde / Empires and their end

| Level | Lesson | Adds | Why he wants it |
|---|---|---|---|
| Basis | `world.history.colony` | What a colony was, where the Dutch ruled, slavery in the west and the east, the end of slavery | 1 July is in the news, or a street name is debated: he knows the outline |
| Werkkennis | `world.history.ending` | How a colony paid, who was paid in 1863, and how independence came between 1945 and 1949 | "Politionele acties" or "1873" is said at the table: he knows why there are two words and two years |
| Gevorderd | `world.history.reckoning` | What the Netherlands has said about it since 2020, who finds that too much, too little or too late, and one number read in three ways | An uncle says "it was only 5 percent": he can say what the 5 percent is of |
| Expert | `world.history.legacy` | A test for one-sentence explanations ("it is the borders", "it is the institutions"), and who wrote the archive | A slide links wealth to "good institutions": he knows the question to ask |

### wars: Twee wereldoorlogen / Two world wars

| Level | Lesson | Adds | Why he wants it |
|---|---|---|---|
| Basis | `world.history.twowars` | Two wars in outline, what each meant for the Netherlands, the Holocaust, the war in Asia | 4 May, a family story, a series: he does not mix up the two wars |
| Werkkennis | `world.history.weimar` | The chain from 1918 to 1933 with its side roads | "This is Weimar again": he knows what happened there, and that it could have gone otherwise |
| Gevorderd | `world.history.debates` | Two debates among historians: who caused 1914, and why so few Jews in the Netherlands survived | A book or the collaboration archive is in the news: he knows what the debate is about and what it is not about |
| Expert | `world.history.analogy` | A test for "it is 1938", how victims are counted, and the line between debate and denial | A politician wins an argument with a war comparison: he can test it in one question |

### coldwar: Koude Oorlog en daarna / The Cold War and after

| Level | Lesson | Adds | Why he wants it |
|---|---|---|---|
| Basis | `world.history.blocs` | Two blocs in Europe and Asia, why it is called cold, how it ended | "The East bloc", "Taiwan", "a new Cold War": he has the outline |
| Werkkennis | `world.history.proxy` | Why the two never fought each other, how they fought through others, Cuba, and how the Soviet Union came apart | A war is called a "proxy war", a crisis "another Cuba": he knows what the word claims and what it hides |
| Gevorderd | `world.history.nineties` | Two disputes of the 1990s that still work today: the words of February 1990, and Srebrenica | "The West promised Russia ...": he can say what was said, what was signed, and who reads it how |
| Expert | `world.history.whoended` | Four answers to "who ended it", how secret papers change a story, and a test of "Cold War 2.0" | A commentator says "we won": he can ask what that answer leaves out |

Level check: Basis gives what happened and the words, Werkkennis the chain of causes, Gevorderd the disagreement and the Dutch part, Expert the evidence and the use of the past as an argument. No two levels can be swapped. `whyeurope` uses "when a machine pays" from `factory` without explaining it again; `reckoning` uses the dates of `ending`; `analogy` tests with the pressures named in `weimar`; `whoended` leans on the steps of `nineties`.

## 2. The sixteen lessons

Shape of every lesson, as in `docs/superpowers/content/drafts/world.power/order.nl.js`: `id`, `gist` (one sentence), `title`, one `pre` question, the `parts` (each with `teach`, `why`, `simpler`, `ask`, and an `example` where named), a `said` line (what he hears at a table), 6 or 7 `recall` and 3 `practice` questions. The part ids are fixed; a writer may sharpen a title, not add or drop a part without saying why in the README. At Gevorderd and Expert at least two `best` questions per lesson. The figures for income are dollars of 2011 per person per year.

### Topic accel

#### 1. `world.history.takeoff` (Basis). De knik in de lijn / The bend in the line

- **Answers:** when did ordinary people start to get richer, and where did it begin?
- **Pre, playful:** a time machine drops you in the fourteenth century and you may pick a village in England, China or India. How much does the choice matter for your income? (Little; key. All four options give a choice and a reason.)
- **Parts (5):**
  - `flat`: people in Italy, China and England were on average a little better off than in Japan or India, but those gaps were small beside the gap between rich and poor in each place [S1]. This card carries the sentence of rule 1.
  - `bend`: Britain first. In the most used reconstruction about 2,400 in 1700, 4,300 in 1850, 7,600 in 1900 [S51]. The bend is less sharp than the chart suggests: growth began there around 1650 [S1].
  - `steam`: coal, steam and the factory in one picture: a machine no longer needs a river, a horse or an arm. How an engine works is `world.how.convert`.
  - `spread`: who followed and when: Japan about 1,600 in 1870 and 21,400 in 1980; China about 800 in 1950 and 19,200 in 2022 [S51].
  - `words`: industriële revolutie, inkomen per persoon, "hockeystick".
- **Elsewhere (`spread`):** in China the same chart is often told as a return: the country was once richer than Britain ([S1] carries the fact, not the telling). The telling needs a Chinese source **(check, R-A1)**.
- **Settled:** sustained growth began in Britain and spread unevenly. **Disputed:** how sharp the bend was; early figures are reconstructions, and the lesson says so once.
- **Scene:** a client's strategy day; a slide says "AI is the new industrial revolution". What would you have seen in the first thirty years of the old one? (Very little in wages; `factory` shows why.)
- **Playful:** the time machine; a second one, "higher or lower": was a Briton of 1700 closer to a Briton of 1400 or of 1900? Only if the writer reads both figures in [S51].
- **Picture:** the hockey stick, four lines (United Kingdom, Japan, China, India). No model card: `noModel`, "the chart itself shows it".
- **Painting:** a long flat country road that suddenly climbs a steep hill, a mill chimney at the top.
- **Links, not here:** what GDP measures is `world.money.gdp`.

#### 2. `world.history.factory` (Werkkennis). Waarom daar, en wat het met werk deed / Why there, and what it did to work

- **Answers:** why did machines pay in Britain first, and how long was it before workers gained?
- **Pre, playful:** an inventor offers the same spinning machine to a mill owner in England and to one in France, where labour is cheaper compared with machines. Who buys first, and why? (The comparison is Allen's as [S2] gives it.)
- **Parts (6):**
  - `pay`: a machine pays where labour is dear and energy cheap: the economic historian Robert Allen's answer [S2]. The card says it is one of four (next lesson).
  - `works`: from the cottage to the factory: the clock, the divided task, the foreman. General, no figures. Toyota is one sentence and a link to `eng.flow`. Ford and Taylor are taught nowhere in the app: leave them out.
  - `city`: cities and children at work, on the Dutch case: Regout's glass works in Maastricht [S3].
  - `law`: the Kinderwetje of 1874 banned work under twelve in workshops and factories; parliament had weakened it, farm work was not covered, and checks were lacking; compulsory school came in 1901, when about 90 percent of children already went [S3].
  - `wait`: wages rose late. For London craftsmen [S2] shows a sharp rise in the course of the nineteenth century; its text says after 1830, its own exercise says about constant until 1850. Write "pas in de loop van de negentiende eeuw", not one year.
  - `news`: what this case can tell about automation today: that gains came, late and unevenly. What it cannot: how long it takes this time.
- **Elsewhere (`pay`):** cloth from India was the product British machines came to replace; an Indian historian on what that did to Indian weavers **(check, R-A2)**. If nothing opens: none in this lesson.
- **Settled:** the law of 1874 and its limits; machines came first where the sums worked. **Disputed:** when workers gained, and how much weight prices carry (Mokyr: ideas are the motor, prices the steering wheel [S2]).
- **Scene:** a robot cell that pays in Eindhoven and not in a low-wage plant. The planner asks why head office approves only one.
- **Weigh:** which of four facts about a plant decides whether the machine pays; what the case of 1830 does and does not say about a robot now.
- **Model card (own, after Allen in [S2]):** "Wanneer loont een machine? / When does a machine pay?" Two by two: wages low or high, energy cheap or dear. Back: the four corners in a sentence each, and the robot cell; "één van vier verklaringen".
- **Painting:** a brick spinning mill beside a canal, an empty handloom in a cottage window in front.
- **Links, not here:** productivity and pay today, `world.money.wages`; energy changing form, `world.how.convert`.

#### 3. `world.history.whyeurope` (Gevorderd). Waarom Europa, en niet China of India? / Why Europe, and not China or India?

- **Answers:** why did it start in north-west Europe, and what does each answer leave unexplained?
- **Pre, playful:** higher or lower: around 1600, who was richer per person in the reconstruction, Britain or Holland? Holland, about 4,300 against 1,700 [S51]. The figure is for Holland alone until 1807 [H1]: write "Holland", never "Nederland". The richest region of the table did not industrialise first; so what does that ask of each answer?
- **Parts (7):**
  - `puzzle`: small gaps, then a wide one.
  - `prices`: Allen: dear labour, cheap energy. Leaves open: [S2] also shows labour dear beside energy in the Netherlands.
  - `ideas`: Joel Mokyr: the scientific revolution and the Enlightenment turned knowledge into tools. Leaves open: why the machines paid in one country and stood idle in the next.
  - `state`: David Landes: culture and a state that left room, against a Chinese state that chose stability; Gregory Clark: habits of work and saving [S2]. Leaves open: why the same cultures grew fast later.
  - `colony`: Kenneth Pomeranz: coal close by, and colonies that supplied sugar and land [S2][S64]. Leaves open: Spain and Portugal had colonies and did not go first. That line is own reasoning: say so in the README.
  - `fell`: the measured line: India about 1,160 in 1700 and 850 in 1870; China about 1,540 in 1700, 860 in 1850 and 800 in 1950 [S51]. Income "actually fell in India during British colonial rule", and the same holds for China when European nations dominated it [S1]. Then, in a new sentence: how much of the fall that rule caused is disputed.
  - `catch`: Japan, then China and India; the sentence "China is only returning to its old place": right that the gap was once small, silent about what "place" means.
- **Elsewhere (`fell`):** two holders, one sentence each. The Indian politician and economist Dadabhai Naoroji, who argued that Britain drained India's wealth **(check, R-A3)**; the Guyanese historian Walter Rodney, *How Europe Underdeveloped Africa*, 1972 **(check, R-A4)**. At least one must open, or `fell` says only that Indian historians and economists have argued this, if a source for that opens.
- **Settled:** the order in which regions grew. **Disputed:** which cause weighed most (the four above); what colonial rule did to India's income.
- **Scene:** dinner; one says "their culture", another "plunder". He asks each: and what does that not explain?
- **Weigh (two `best`):** which question tests a named answer hardest; what the line of India does and does not show.
- **Model card (own, from [S2]):** "Vier antwoorden op één vraag / Four answers to one question", a tree; under each branch what it leaves open; the back says historians combine them.
- **Painting:** four different old keys beside one lock, a globe behind.
- **Links, not here:** trade today, `world.money.geo`; the resource curse, `world.earth.curse`.

#### 4. `world.history.count` (Expert). Hoe we het weten, en wie de rekening krijgt / How we know, and who gets the bill

- **Answers:** how solid are numbers about 1700, and what can history say about who pays for the climate and how fast energy can change?
- **Pre, playful:** the canteen bet: was the world's coal use higher in 1900, when coal ran the factories, or in 2025? In 2025, about eight times as high [H2].
- **Parts (7):**
  - `rebuild`: income of 1700 is rebuilt afterwards by researchers from the few series that survive (what kind: read it in [S4]); for some countries only a province is known (Holland for the Netherlands until 1807, England for Britain until 1700) [H1].
  - `slide`: "GDP since the year 1000" on a slide: three questions: whose reconstruction, which area, how many real points.
  - `now`: count one, emitted this year, 2025: China 32 percent, United States 13, India 8, the EU of 27 countries 6 [S52].
  - `sum`: count two, added up since 1750: United States 23 percent, EU 16, China 16, India just under 4 [S52].
  - `head`: count three, per person: United States 14.5 tonnes, China 8.8, the Netherlands 6.3, EU 5.4, India 2.2, world 4.7 [S52].
  - `added`: energy: the new came on top of the old. Coal 97 terawatt-hours in 1800, 5,700 in 1900, 46,100 in 2025, the highest of the series; wood and other traditional fuels 5,600 in 1800 and 11,100 now [H2]. A line under the picture explains the unit once.
  - `pace`: two readings and a third. The historian Fressoz: only additions so far, so "transition" misleads. His reviewer, the historian Tooze: the book stops in the early 1990s and looks from the West [S55]. The energy scholar Smil, 2020: it will be "a gradual, prolonged affair", because of the size of what must be replaced [H3]. What to ask a client: a share, or an amount?
- **Elsewhere (`head`):** the Indian prime minister at the climate summit of 2021: 17 percent of the world's people, "only 5 percent" of the responsibility for emissions [H4]. A party's figure; the data here say just under 4 percent added up. Both are given with what they count.
- **Settled:** the three counts, each true. **Disputed:** which should decide who pays (politics; the app stops), and how fast energy can change.
- **Scene:** "China emits the most, so why should we pay?"; and an energy client who says "the last transition took sixty years".
- **Weigh (two `best`):** which question to put to a claim about pace; which count a speaker uses, and what it leaves out.
- **Model card (own):** "Drie manieren om uitstoot te tellen / Three ways to count emissions", three small bar panels with the same four economies.
- **Picture:** world energy by source, 1800 to 2025, stacked [H2].
- **Painting:** an old coal power station with wind turbines and solar panels in the same view.
- **Links, not here:** the greenhouse effect, `world.earth.greenhouse`; what GDP leaves out, `world.money.broad`; density of fuels, `world.how.density`; judging an energy claim, `world.how.heatclaim`.

### Topic empire

#### 5. `world.history.colony` (Basis). Wat een koloniaal rijk was / What a colonial empire was

- **Answers:** what was a colonial empire, and what was the Dutch one?
- **Pre, playful:** which of these places was never under Dutch rule: a fort in today's Sri Lanka, the town that became New York, part of Brazil, or a trading island in Japan? Japan: there the Dutch only traded, from Deshima, from 1641 [H5]. Each option says what the place was. The writer opens "became New York" on the page or writes "New Netherland in North America".
- **Parts (6):**
  - `empire`: empire and colony, and the map around 1914.
  - `dutch`: the VOC in Asia from 1602, the WIC in the Atlantic from 1621 [H5]. Banda, 1621: of about 15,000 people under a thousand were left [H5]. (No touch on this card.)
  - `trade`: the slave trade across the Atlantic: about 12.5 million people taken, about 10.7 million arrived alive; Dutch ships carried about one in twenty [S48]. The Canon gives 500,000 in one place and 600,000 in another [S6]: write "een half miljoen of meer".
  - `east`: slavery in Asia too: hundreds of thousands of people [S6].
  - `end`: abolition: 1860 in the Dutch East Indies, 1 July 1863 in Suriname and the Caribbean islands [S6][S7].
  - `words`: "tot slaaf gemaakten" and who says "slaven"; Keti Koti; kolonie. The Canon uses the first, CBS used the second in 2013 [S6][S7]. The app says "tot slaaf gemaakten / enslaved people".
- **Elsewhere (`end`):** people fought it themselves: Tula, leader of the uprising on Curaçao in 1795 [S6]. That is a fact that a story of laws leaves out, more than a view.
- **Settled:** all figures above, as estimates by the named sources. **Disputed:** which words to use.
- **Scene:** the first of July; a colleague is off and the canteen asks why.
- **Picture:** two world maps, empires around 1914 and states today. No model card.
- **Painting:** an old sea chart on a table with a brass divider and a ship's lantern.
- **Links, not here:** straight borders, `world.earth.projection`; the first share will belong to `world.business`.

#### 6. `world.history.ending` (Werkkennis). Hoe het werkte en hoe het eindigde / How it worked and how it ended

- **Answers:** how did the empire pay, and why did it end within a few decades after 1945?
- **Pre, playful:** the United Nations began in 1945 with 51 members. More or fewer than 150 now? 193 [H6]; 17 countries joined in 1960 alone [H7].
- **Parts (6):**
  - `profit`: from 1830 farmers on Java had to use land for coffee, sugar, tea and indigo for the government; much money went to the Netherlands, and there was exploitation and famine [H8]. The novel *Max Havelaar* (1860) told it at home.
  - `paid`: 1863: the owners received 300 guilders per person who could work in Suriname and 200 on the islands, almost 12 million in all, about a tenth of the state's spending that year [S7]. Parliament had the word "schadeloosstelling" replaced by "tegemoetkoming" [H9].
  - `year`: in Suriname the freed people between 15 and 60 had to work ten more years under state supervision; when that ended in 1873 many left the plantations [S7]. So some count 1863, others 1873.
  - `claim`: 17 August 1945: Indonesia declares itself independent; the war that followed.
  - `transfer`: two large Dutch operations (1947, 1948 to 1949), the UN orders a stop, transfer of sovereignty on 27 December 1949. About 100,000 Indonesians and about 5,000 Dutch soldiers died, estimates [S8][S42]. The Dutch said "politionele acties"; Indonesians and most historians speak of a war.
  - `wave`: dozens of new states in thirty years.
- **Elsewhere (`profit`):** the Indonesian writer Pramoedya Ananta Toer called *Max Havelaar* in 1999 "the book that killed colonialism" [H8].
- **Settled:** dates, who was paid, the compulsory years. **Disputed:** which year counts as the end of slavery (the law: 1863; many descendants: 1873 **(check R-E1 for a descendants' voice)**); the name of the war.
- **Scene:** the canteen again: "Slavery ended in 1863, didn't it?" "Not for my family."
- **Weigh:** what the payment to owners shows, and what it does not; which of two years answers which question.
- **Picture:** a line of time 1945 to 1949 with both names above it. No model card.
- **Painting:** an empty flagpole in front of a white office building at dawn, a suitcase on the steps.
- **Links, not here:** what the UN is, `world.power.un`; kinds of war and the word "bestand", `world.power.wartypes`.

#### 7. `world.history.reckoning` (Gevorderd). Nederland kijkt terug / The Netherlands looks back

- **Answers:** what has the Netherlands said about its colonial past since 2020, and who disagrees about what?
- **Pre:** a study from 2019 says 5.2 percent of the Republic's economy in 1770 rested on slavery. What do its own authors call that? ("zeker niet marginaal" [S38].)
- **Parts (7):**
  - `research`: 2022: Dutch forces used extreme violence "structureel", and those responsible knew or could have known; both sides used it, and the Dutch part had stayed out of sight [S41][S42].
  - `cabinet`: the letter of 14 December 2022: it accepts "ten volle de verantwoordelijkheid"; responsibility lay with government, parliament, the armed forces and the courts; soldiers were sent on "een onmogelijke missie"; some veterans feel set aside as war criminals, which the cabinet regrets [S9].
  - `date`: 17 August 1945 or 27 December 1949. On 14 June 2023 the prime minister said the first is "zonder voorbehoud [...] hét historische feit" [S57].
  - `sorry`: the prime minister's apology for slavery on 19 December 2022, the King's on 1 July 2023; the King also named people who find apologies so long afterwards "overdreven" [S10][S11]. Those who find it late or not enough: **(check, R-E1)**. Both or neither.
  - `number`: 5.2 percent of the Republic, 10.36 percent of Holland, in 1770, not in the Golden Age [S38].
  - `three`: one number, three readings. The authors Brandon and Bosma: not marginal. The historian Emmer: fine research, but "95 procent had er dus niets mee te maken" [S39]. The economic historian Van Zanden: the wrong ruler, a share of the people at work says more, and then with Asia [S40].
  - `settled`: what is settled and what the app does not judge.
- **Elsewhere (`date`):** the Moluccan government in exile (RMS): the recognition is "de zoveelste aanval op het bestaansrecht van de RMS" [H10]. An Indonesian historian's own words, Hilmar Farid in *Over de grens* **(check, R-E2)**.
- **Settled:** that the violence was structural, as research and cabinet say; that the apologies were made and by whom; the figure as the authors' estimate. **Disputed:** whether apologies are right and enough; which measure fits; what the date means for the RMS.
- **Scene:** a birthday; an uncle says "5 percent, it hardly mattered", between the cake and the cheese cubes.
- **Weigh (two `best`):** what the study itself says against what a critic makes of it; which reply takes the uncle's number seriously and corrects its use.
- **Picture:** one bar figure, 5.2 and 10.36 percent, 1770. No model card.
- **Painting:** an empty stone plinth in a city park in autumn.
- **Links, not here:** the return of colonial objects is "Wereld nu".

#### 8. `world.history.legacy` (Expert). Wat rijken achterlieten / What empires left

- **Answers:** do "the colonial borders" or "the institutions" explain why countries are at war or poor, and how would you know?
- **Pre, playful:** Ken shows a slide, "Good institutions, rich country", with a neat line through the dots. Which one question do you ask first?
- **Parts (7):**
  - `sentence`: the one-sentence explanation, and three tests for it.
  - `india`: 1947: British India becomes India and Pakistan; the border was made public on 17 August, after independence [H11]. About ten million refugees and up to a million dead in the British army museum's figures [S14]; the Partition Museum in India says up to 20 million people affected and 200,000 to a million dead [H11]. A range, with who counted.
  - `accounts`: how three accounts differ: a British museum [S14], an Indian museum [H11], a Pakistani source **(check, R-E3)**. Without the third the part becomes "two accounts" and says that the third is missing.
  - `africa`: a study of 2016 finds about 57 percent more political violence between 1997 and 2013 in the homelands of peoples split by a border [S47]: a pattern across many places, not the cause of one war.
  - `claim`: the economics laureates of 2024: where colonisers built institutions to extract, countries stayed poor.
  - `doubt`: the prize committee itself: a correlation "does not necessarily mean that one is the cause of the other" [S37]. The economist Albouy, 2012: 36 of the 64 countries were given death rates from other countries, and the result weakens [S56]. The laureates' reply, 2012: the result holds without the outliers, and dropping almost 60 percent of the sample is arbitrary [H12]. Critic and reply about the same length.
  - `archive`: how we know when the ruler wrote the archive.
- **Elsewhere (`claim`):** Kwame Nkrumah, first president of Ghana, 1965: a state can be independent in theory while "its economic system and thus its political policy is directed from outside" [H13].
- **Settled:** the border of 1947 and that millions moved; the study's finding as a finding. **Disputed:** the numbers for 1947; whether borders or institutions are the cause.
- **Scene:** a slide at a client: "plants with a daily stand-up have a higher OEE".
- **Weigh (two `best`):** which test breaks a given sentence; what a pattern allows you to say about one case.
- **Model card (own):** "Drie proeven voor een verklaring in één zin / Three tests for a one-sentence explanation": does it hold elsewhere; what else could explain it; who wrote the record. Back: the stand-up slide.
- **Picture:** two small border maps, British India in 1947 and one African border that splits a people.
- **Painting:** a straight fence line crossing a winding river and footpaths in a dry landscape.
- **Links, not here:** straight borders, `world.earth.projection`; institutions and the resource curse as rival explanations are taught in `world.earth.curse`: `claim` opens with one sentence that says so.

### Topic wars

#### 9. `world.history.twowars` (Basis). Twee oorlogen in grote lijnen / Two wars in outline

- **Answers:** what happened in the two world wars, and what did they mean for the Netherlands?
- **Pre, playful:** four headlines from a Dutch newspaper of 1916; which one cannot be real? The one about German soldiers who rule Amsterdam belongs to the other war. The three that can come from [S18] only (neutral, refugees, colonies feared for).
- **Parts (6):**
  - `first`: the first war: two camps in Europe, fought also in Africa, Asia and the Middle East; soldiers from the colonies were called up; about ten million soldiers and at least as many civilians died [S18].
  - `neutral`: the Netherlands stays out and takes in about a million Belgians [S18]. Second source **(check, R-W1)**.
  - `second`: what set the second apart: a war of conquest and of racial murder.
  - `occupied`: the Netherlands occupied 1940 to 1945; the hunger winter, at least 20,000 dead; about 20,000 Dutch men joined the German army [S62].
  - `shoah`: the murder of six million Jews by Nazi Germany with allies and collaborators, who also murdered millions of others [S19]; of about 140,000 Jews in the Netherlands about 104,000 did not survive. 102,000 is the figure usually given; 104,000 adds those who died inside the Netherlands [S20].
  - `asia`: the Dutch East Indies under Japan until 15 August 1945 [S62]. No numbers of people interned or dead unless NIOD's page opens **(check, R-W2)**.
- **Elsewhere (`second`):** seen from the Soviet Union the war was decided in the east: the British historian Richard Overy puts Soviet dead at about 27 million and says the outcome was decided there [H14]. The Russian name, "Great Patriotic War", and a Russian museum or archive in its own words **(check, R-W3)**.
- **Settled:** all of it. **Disputed:** nothing in this lesson; weights and causes come in lesson 11.
- **Scene:** 4 May, two minutes of silence; a colleague from abroad asks what is remembered.
- **Picture:** two lines of time, one per war, the Netherlands below each. No model card.
- **Painting:** a row of poplars along a field with an overgrown concrete bunker.
- **Links, not here:** the order built after 1945, `world.power.un`, `world.power.union`.

#### 10. `world.history.weimar` (Werkkennis). Van de ene oorlog naar de andere / From one war to the next

- **Answers:** how did a democracy end in a dictatorship within fourteen years, and was that bound to happen?
- **Pre, playful:** the dominoes: put four in order (treaty; worthless money; world crisis with austerity; conservatives bring Hitler into government). The feedback says what the picture gets wrong: real dominoes cannot stop, these did for some years.
- **Parts (6):**
  - `treaty`: the peace of 1919: reparations, lost land, and an article that held Germany and its allies responsible.
  - `money`: money that became worthless in 1923.
  - `calm`: calmer years: debts and economy back under control.
  - `crash`: the world crisis, answered with austerity.
  - `decree`: the president could rule by emergency decree (article 48); conservatives brought Hitler into government and expected to control him.
  - `choice`: at each step another choice existed; the museum itself warns that only hindsight makes the republic look doomed [S21]. All six rest on [S21].
- **Elsewhere (`treaty`):** in Germany the treaty was rejected as a "Diktat" from the far right to the social democrats; still, the National Assembly approved it, 237 to 138, under threat of invasion [H15].
- **Settled:** the steps and their order. **Disputed:** how heavily the treaty weighs against the choices of 1930 to 1933.
- **Scene:** a columnist writes "this is Weimar again", because prices rise and the coalition quarrels.
- **Weigh:** which of four facts about a country today is one of the pressures of Weimar and which only looks like it (invented country, no present one).
- **Model card (own):** "De keten met afslagen / The chain with exits", five links from 1918 to 1933, each with a side road, the calm years drawn in. Back: a root cause chain that reads as fate until you ask what else could have been done.
- **Painting:** a wheelbarrow full of blank paper notes in front of a bakery window with one loaf.
- **Links, not here:** what inflation is, `world.money.money`; how democracies weaken in general, `world.power.backslide`.

#### 11. `world.history.debates` (Gevorderd). Waar historici over twisten / What historians argue about

- **Answers:** who caused the first war, and why did so few Jews in the Netherlands survive: what do historians say, and what is beyond debate?
- **Pre, playful:** the pendulum: match four verdicts on 1914 with their moment (the treaty of 1919; between the wars; Germany in the 1960s; a book of 2012). The first sentence says what the two columns are.
- **Parts (7):**
  - `notabout`: what these debates are not about: that it happened, and how many.
  - `verdict`: 1919: the treaty holds Germany and its allies responsible; between the wars the accepted view became that the war "had been an accident" [S22].
  - `fischer`: the German historian Fritz Fischer, 1961: "designed and deliberately brought about" by Germany [S22].
  - `clark`: the historian Christopher Clark, 2012: "the Germans were not the only imperialists and not the only ones to succumb to paranoia". The historian Annika Mombauer: not everyone finds him convincing, and this debate "has always been fuelled by current political concerns" [S22][S46].
  - `rates`: about 74 percent of the Jews in the Netherlands did not survive, in Belgium about 38, in France about 25 [S20].
  - `why`: the historians Griffioen and Zeller: here the German police had sole control of the deportations; deceit rather than open violence, so fewer fled in time; hiding networks grew only after April and May 1943, when most had been taken; the country's own police made one in four arrests here, one in six in Belgium, two in three in France, which explains part of the gap with Belgium [S20].
  - `archive`: about 425,000 people were investigated for collaboration; putting the archive online was postponed in December 2024 after a warning of the privacy authority; "niet iedereen" investigated was guilty [S23]. State in December 2026 **(check, R-W4)**.
- **Elsewhere (`clark`):** the four verdicts are those of European historians. How the story of 1914 is told in Serbia **(check, R-W5)**; if nothing opens, the lesson says in one sentence that all four come from Germany, Britain and Australia, once the writer has checked where each worked.
- **Settled:** the Holocaust, its scale, the numbers per country. **Disputed:** responsibility for 1914; the weight of each explanation for the Dutch rate. No verdict on "the Dutch" in either direction.
- **Scene:** a family that finds a name in the archive; an uncle who wants it all online and an aunt who does not. No name of a real person.
- **Weigh (two `best`):** which explanation does a given fact support, and how far; what a rate shows and what it cannot.
- **Model card (own, from [S22][S46]):** "Vier oordelen over 1914 / Four verdicts on 1914", a line over time with four points.
- **Picture:** three bars, neutral title.
- **Painting:** a reading-room table with open archive boxes, a green lamp, an empty chair.

#### 12. `world.history.analogy` (Expert). Het verleden als argument / The past as an argument

- **Answers:** when does a comparison with the thirties help, and how do you test one?
- **Pre, playful:** Ken's jar: a coin each time someone says "this is Weimar all over again". Tonight a columnist writes it. Which one question do you ask before the coin goes in?
- **Parts (6):**
  - `use`: why people reach for 1938 and Weimar: a comparison brings a lesson along with it.
  - `test`: what must be true now, as it was then: two columns, a row per condition.
  - `munich`: September 1938: Britain, France and Italy agree that Germany takes the border region of Czechoslovakia, in exchange for a pledge of peace [H16]. What the comparison assumes: that the other side always wants more.
  - `know`: how we know: the perpetrators' own records, court judgments, witnesses.
  - `count`: how a number of victims is established.
  - `denial`: a debate weighs sources; denial throws them away.
- **Elsewhere (`munich`):** Czechoslovakia was not a party to the talks and agreed under heavy pressure of Britain and France [H16]. A Czech source on how it is remembered there **(check, R-W6)**.
- **Settled:** what was agreed at Munich; the method of counting. **Disputed:** whether a comparison fits a case today: the app shows the test, never the outcome for a present case.
- **Scene:** a manager: "this project is just like the one at the other plant".
- **Weigh (two `best`):** which question tests the whole comparison and which tests one row of it; which row matters most in an invented case.
- **Model card (own):** "Een vergelijking testen / Testing a comparison", two columns, then and now. Back: the two plants.
- **Painting:** a pair of spectacles on an old blank newspaper beside a modern phone.
- **Not here:** no present leader, war or party as the thing compared.

### Topic coldwar

#### 13. `world.history.blocs` (Basis). Twee blokken / Two blocs

- **Answers:** what was the Cold War, and how did it end?
- **Pre, playful:** the words "cold war" stand in an essay of October 1945. Who wrote it: a general who feared the next war, a president in a speech, a Soviet diplomat in a report, or the writer of *Animal Farm*? George Orwell [S63]. The card does not say he was the first.
- **Parts (6):**
  - `two`: two systems, two blocs.
  - `wall`: a divided Europe, a divided Germany.
  - `asia`: the People's Republic of China from 1949, its rivals on Taiwan [S49]; Korea: war from 1950 to 1953, an armistice and no peace treaty [S61]. The word is explained in `world.power.wartypes`.
  - `cold`: why it is called cold: the two never fought each other directly.
  - `end`: 1989 to 1991, in order: the wall falls, Germany becomes one, the Soviet Union ends [S25].
  - `words`: NATO, Warsaw Pact, Iron Curtain, East bloc.
- **Elsewhere (`two`):** many new states wanted neither bloc. At Bandung in Indonesia, April 1955, president Sukarno spoke for "the peoples of Asia and Africa [...] far more than half the human population of the world", "for peace, not for war" [H17]. A good link with topic `empire`.
- **Settled:** the sequence. **Disputed:** nothing here; who ended it is lesson 16.
- **Scene:** a supplier in Poland; a colleague says "the East bloc" and the Polish engineer smiles.
- **Picture:** Europe in the 1980s, two blocs. No model card.
- **Painting:** a wall with a watchtower dividing one street, the same lamp posts on both sides, snow.
- **Links, not here:** what NATO does, `world.power.un`; Article 5, `world.power.council`.

#### 14. `world.history.proxy` (Werkkennis). Waarom het koud bleef, en waar niet / Why it stayed cold, and where it did not

- **Answers:** why did the two never fight each other, and why did the Soviet Union fall apart?
- **Pre, playful:** two neighbours each hold the key to the other's house and a can of petrol. Why does neither strike a match? The feedback says where the picture fails: neighbours can shout over the hedge; in October 1962 a message between Moscow and Washington could take up to twelve hours, and the direct line came in 1963 [H18].
- **Parts (6):**
  - `terror`: each side could destroy the other, also after being hit first. In plain words; "afschrikking" is taught in `world.power.war`.
  - `proxy`: fighting through others: Vietnam, Afghanistan [S24].
  - `cuba`: October 1962: Soviet missiles on Cuba, the closest it came [S50].
  - `reform`: reforms that loosened the grip.
  - `out`: republics that wanted out, a failed coup in August 1991 [S25].
  - `read`: reading "proxy war" and "another Cuba" in the news.
- **Elsewhere (two short ones):** `cuba`: the Soviet leader Khrushchev wrote on 27 October 1962: "Your missiles are located in Turkey", and offered to remove one if the other went too [H19]. `proxy`: for many Vietnamese it was a war for one independent country; the declaration of Geneva, 1954, called the dividing line "provisional" and spoke of general elections [H20]. How it is named in Vietnam **(check, R-C1)**.
- **Settled:** the events. **Disputed:** whose war Vietnam was; what ended the Soviet Union (lesson 16).
- **Scene:** the news calls a war a "proxy war"; which question does the word make you forget?
- **Weigh:** which described case is a proxy war and what is missing in the others (invented countries that resemble no present war).
- **Model card (own):** "Hoe een oorlog via anderen in elkaar zit / How a proxy war is built", a triangle. Back: "wie vecht, heeft ook eigen redenen: het woord is een kijk, geen volledige beschrijving".
- **Painting:** a chessboard in mid-game between two empty chairs, snow outside.
- **Links, not here:** outside hands in the wars of today, `world.power.today`.

#### 15. `world.history.nineties` (Gevorderd). De jaren negentig vanuit meerdere hoofdsteden / The 1990s from several capitals

- **Answers:** was a promise broken in 1990, and what happened at Srebrenica?
- **Pre:** "Not one inch eastward": said in February 1990 in a talk about Germany. Where does that sentence stand: in a treaty, in a memo of the talk, in a public speech, or nowhere? (A memo of the talk [S26].)
- **Parts (7):**
  - `said`: 9 February 1990: the American minister of foreign affairs says it to the Soviet leader Gorbachev, in a talk about Germany [S26].
  - `treaty`: the treaty of 12 September 1990, article 5: after the Soviet troops leave, no foreign troops or nuclear weapons are stationed or deployed in the former East Germany; not a word on other countries; Germany may belong to an alliance [H21]. The writer reads paragraph 3 to the end.
  - `readers`: four readers, in one sentence each. The Russian president, 2007: guarantees "that were made and that are not being observed today" [S43]; he quotes a NATO secretary-general's speech of 17 May 1990. NATO: no such promise, it "did not seek out new members" [S44]. The archive that published the memos: a "cascade of assurances" in talks, not in treaties [S26]. The German security scholar Adomeit: it was about eastern Germany, and talks are not commitments [S27].
  - `witness`: Gorbachev, 2014, whole: enlargement "was not discussed at all"; and later enlarging was "definitely a violation of the spirit" of what was said [S45]. Both halves on one card.
  - `joiners`: why countries asked: the ministers of seven that joined in 2004 wrote of "moving out of a grey zone" [S60].
  - `fell`: Srebrenica, July 1995: a UN safe area falls to Bosnian Serb forces; up to 8,000 Bosnian Muslim men and boys are killed; around 30,000 women, children and elderly people are driven out [S29]. Two international courts called it genocide: the tribunal, and the International Court of Justice in 2007, which found that Serbia had not committed it but had failed to prevent it [H22].
  - `dutch`: the Dutch battalion was lightly armed and the attack began on 6 July; the research institute NIOD reported in 2002 and the cabinet resigned [H23]. The state calls itself partly responsible as part of the international community; the Supreme Court ruled in 2019 that it acted unlawfully towards about 350 men [S30]. The judgment itself **(check, R-C2)**.
- **Elsewhere:** `readers` is the place; the Russian reading stands first because it is the claim he hears. For `fell`: the survivors' own words **(check, R-C3)**; the Dutch veterans' **(check, R-C4)**; both or neither. No "other view" on whether it was genocide.
- **Settled:** the words were spoken; what the treaty says; what the courts found. **Disputed:** what a spoken assurance is worth, and whether enlarging NATO was wise. The app judges neither.
- **Scene:** dinner: "The West promised Russia that NATO would not grow." He asks: said, written or signed? And about which country?
- **Weigh (two `best`):** which document would settle which claim; the fairest one-sentence summary of what the records show.
- **Model card (own):** "Van gesprek tot verdrag / From talk to treaty": said, noted, said in public, signed, ratified. Back: what a client's director said in a meeting against what the contract says.
- **Picture:** NATO members in 1990 and today, two panels, "stand december 2026".
- **Painting:** a piece of broken concrete wall on a pavement, weeds growing through, a tram behind.
- **Links, not here:** the war in Bosnia and how it ended, `world.power.closed`; "NATO's growth" as a cause of the war in Ukraine, `world.power.warnews`; the resignation of April 2002, `world.power.cabinet`.

#### 16. `world.history.whoended` (Expert). Wie won, en is er een nieuwe? / Who won, and is there a new one?

- **Answers:** who or what ended the Cold War, and does "a new Cold War" fit the United States and China?
- **Pre, playful:** one trophy, four names engraved on it: pressure from the West, reform in Moscow, people in the streets and the republics, an economy that could not carry the arms race. Match each claim with what it explains best.
- **Parts (6):**
  - `four`: the four answers.
  - `explain`: what each explains, and what it leaves out.
  - `papers`: how we know: papers opened decades later, and memoirs of people with a name to protect. Points to "From talk to treaty".
  - `new`: "Cold War 2.0": what fits. Facts about today only from `world.money.geo`.
  - `misfit`: what does not: the two trade a great deal with each other, the old blocs hardly did. The second half needs a source **(check, R-C5)**.
  - `ask`: the questions that test it. Points to "Testing a comparison".
- **Elsewhere (`new`):** the Chinese government's own phrase for it, "Cold War mentality", from its own page **(check, R-C6)**. For `four`: Gorbachev's own account in [S45] if it carries one.
- **Settled:** the sequence of 1989 to 1991 [S25]. **Disputed:** who gets the credit; whether the comparison with today fits.
- **Scene:** a talk on chips and export rules; the speaker says "we won the last one".
- **Weigh (two `best`):** which question separates two of the four answers; which row of the comparison carries the most.
- **Card:** none of its own; `seeModel` to two others.
- **Painting:** a deserted border post with the barrier left open, grass growing in the road.
- **Links, not here:** the three lenses, `world.power.lenses`; chips, `world.how.chips`.

## 3. Neutrality: the places where a writer slips

| # | Place | How a writer slips | Fact | View | Wording rule |
|---|---|---|---|---|---|
| 1 | Why Europe (3) | "The West was more inventive", or "it was all plunder" | The order of growth | Each of the four answers | Every answer gets a holder and what it leaves open; the same length for each |
| 2 | India's income (3) | "British rule made India poor" as a fact in one breath with the figure | The line fell | Naoroji, Rodney: the rule caused it | Line in one sentence, cause in the next, with a holder |
| 3 | Emissions (4) | "The fair count is ..." | Three counts | Which decides who pays | Never "eerlijk" in our own voice; say who uses which count |
| 4 | Words for slavery (5, 6) | Correcting the reader who says "slaven" | Who uses which word | Which one is right | Name both once, then use "tot slaaf gemaakten" |
| 5 | The war of 1945 to 1949 (6, 7) | "Politionele acties" as our own word; or a soldier as the guilty one | Two operations, a war, structural violence | Whether veterans are treated fairly | "Oorlog" in our voice; responsibility where the cabinet put it |
| 6 | Apologies (7) | "Finally" or "again" | Made, when, by whom | Too late, too much, not enough | Two critics from opposite sides, or none |
| 7 | 5.2 percent (7) | "Only" or "as much as" | The study's figure for 1770 | Three readings | The number never without "in 1770" and "van de Republiek" |
| 8 | 1947 (8) | One side's dead | A border, millions moved | Who began, who is to blame | A range, both directions of flight in one sentence |
| 9 | Institutions (8) | The prize as proof | What was claimed, and the committee's warning | Laureates, Albouy, Nkrumah | Critic and reply in equal length |
| 10 | The Dutch and the Holocaust (11) | "The Dutch helped" or "the Dutch resisted" | Rates and police arrests | The weight of each explanation | No sentence with "de Nederlanders" as one actor |
| 11 | Guilt for 1914 (11) | The newest book wins | Four verdicts and their dates | All four | Order in time; end on Mombauer's remark |
| 12 | February 1990 (15) | "Promise" or "myth" in our own voice | Said, noted, not in the treaty | Four readers | "Toezegging in een gesprek"; the witness whole |
| 13 | Srebrenica (15) | "Dutchbat let it happen", or "they could do nothing" | Who killed, what the courts ruled about the state | How far the Dutch could have acted | The perpetrators first and by name of their army; then the Dutch part |
| 14 | Who won (16) | "We won" as our own sentence | The sequence | Four answers | "Wij" never means the West |

**Also everywhere.** The western telling is a telling: "in het Westen vertelt men", not "het echte verhaal". "Verlichting", "ontdekken", "beschaving", "achterstand" and "moederland" are not used in our own voice without a holder. A people is not an actor ("de Duitsers wilden"): a government, an army, a party is. "Wij" is the reader and the app, never the Netherlands of 1700. A government's history page (the US Office of the Historian, the Kremlin, NATO) is a party's page: it may carry a date that a second source confirms.

**Swap test**, in writing in the README for rows 1, 2, 5 to 8, 10, 12 and 13: swap the parties, keep the facts. Does the sentence still sound fair?

## 4. What goes stale, and when to look

| Fact | Lesson | Changes when | checkBy | Where |
|---|---|---|---|---|
| Shares of emissions, "stand 2025" | 4 | every year, November or December | 2027-12-15 | [S52] |
| Coal and other energy, "2025" | 4 | every year, end of June | 2027-07-15 | [H2] |
| Income figures, newest year 2022 | 1, 3 | a new Maddison release | 2028-01-15 | [S51] |
| 193 UN members | 6 | a new state | 2028-01-15 | [H6] |
| The collaboration archive, how open | 11 | a law or a decision | 2027-06-30 | [S23] |
| NATO members on the map | 15 | an accession | 2027-07-01 | nato.int |
| Apologies, what was said since | 7 | a new speech or inquiry | 2027-08-01 | [S10] |
| Lawsuits on Srebrenica | 15 | a ruling | 2027-08-01 | [S30] |
| "A new Cold War": facts about today | 16 | follows `world.money.geo` | with that lesson | that lesson |

Write such a figure with "(stand <maand jaar>)" also in a question and its feedback. Everything else in the module is closed history and moves only when a source is corrected.

## 5. Overlap: where this module stops and links

The concept lives in the other module; history has the case. One sentence and the lesson id, no second explanation.

| Taught already | Where | This module |
|---|---|---|
| How a democracy weakens, the signs, the index | `world.power.backslide` | `weimar` tells one case and links |
| Conflict, war, truce, armistice, peace; Korea as an example | `world.power.wartypes` | `blocs` names the armistice; same Dutch words |
| The war in Bosnia, its course and Dayton | `world.power.closed` | `nineties` tells Srebrenica only |
| The wars of today, who helps whom | `world.power.today` | `proxy` stops in 1989 |
| The causes named for the war in Ukraine; kinds of death counts; which court rules on what | `world.power.warnews` | `nineties` has the words of 1990; it does not name that war as an outcome |
| Deterrence, the security dilemma | `world.power.war` | `proxy` says it in one plain sentence |
| Three lenses; coal and steel, 1951 | `world.power.lenses`, `world.power.union` | not retold |
| The UN, NATO, the veto, Article 5 | `world.power.un`, `world.power.council` | names only |
| The cabinet that resigned in April 2002 | `world.power.cabinet` | one sentence in `dutch` |
| Straight borders, Berlin 1884 to 1885 | `world.earth.projection` | `africa` tests the sentence "the borders explain it" |
| Institutions against the resource curse | `world.earth.curse` | `claim` and `doubt` have the settler study and its critic |
| Greenhouse effect, scenarios, the IPCC | `world.earth.greenhouse`, `outlook` | `count` has the three counts only |
| Migration today | `world.earth.migration` | refugees of 1914 and 1947 as facts |
| GDP and what it leaves out | `world.money.gdp`, `world.money.broad` | `rebuild` has only how old incomes are known |
| Inflation; productivity and pay | `world.money.money`, `world.money.wages` | `money` and `wait` have the case |
| The trade conflict of today; supply shocks | `world.money.geo`, `world.money.shocks` | `new` and `misfit` take their facts there |
| Energy forms, density, judging a claim; chips | `world.how.convert`, `density`, `heatclaim`, `chips` | `steam`, `added`, `pace` link |
| Toyota, flow, root causes | `eng.flow`, `eng.improve` | one sentence in `works`; the back of "The chain with exits" |

**Inside the module.** `ending` owns the dates of 1945 and 1949, `reckoning` only what was said about them later. `twowars` owns the numbers of the Holocaust in the Netherlands, `debates` the comparison with Belgium and France. `weimar` owns the steps, `analogy` the test. `nineties` owns 1990, `whoended` uses it. Bandung stands in `blocs`, not in `empire`. The two writers of one wave share no fact, so they need not wait for each other.

## 6. The practice-test bank

48 items: 12 per topic, 3 per level, as in `world.power`, `world.earth` and `world.money`. Ids `b1` to `b48` in topic order: `accel` b1 to b12, `empire` b13 to b24, `wars` b25 to b36, `coldwar` b37 to b48. Written after all four topics have passed review, by one writer who wrote no topic. No lesson question in the bank and no `variant:` (changing a number in a history question teaches a false one). Short cards as in `briefs/short-banks.md`: question 20 to 35 words in whole sentences, whole card 55 to 75 words. During a test the answers show only at the end, so each `why` stands on its own.

| Level | accel | empire | wars | coldwar |
|---|---|---|---|---|
| 1 | b1 mc, b2 mc, b3 match | b13 mc, b14 mc, b15 all | b25 mc, b26 mc, b27 match | b37 mc, b38 mc, b39 all |
| 2 | b4 mc, b5 mc, b6 all | b16 mc, b17 order, b18 mc | b28 mc, b29 order, b30 mc | b40 mc, b41 mc, b42 mc |
| 3 | b7 mc, b8 match, b9 best | b19 mc, b20 match, b21 best | b31 mc, b32 all, b33 best | b43 mc, b44 match, b45 best |
| 4 | b10 mc, b11 best, b12 best | b22 mc, b23 best, b24 best | b34 mc, b35 best, b36 best | b46 mc, b47 best, b48 best |

Kinds: 25 mc, 12 best, 5 match, 4 all, 2 order. Keys stand about equally often on each place. Four items carry a small chart: b2 or b7 (income lines), b10 (three counts), b32 (three bars), b11 (energy by source). At most one calculation, one step.

| Cell | Aim | Trap a half-informed colleague falls into |
|---|---|---|
| accel 1 | Say what bent, where first, and what "per person" does | China was always poor; growth is as old as trade |
| accel 2 | Name the facts about a plant that make a machine pay; say when workers gained | A better machine always pays; wages rose at once, or never |
| accel 3 | Match an answer to its holder and to what it leaves open | One cause is enough; a falling line names its cause |
| accel 4 | Choose the count or the question that fits a claim | One count is the true one; a share that falls means an amount that falls |
| empire 1 | Tell trading post, colony and empire apart; place the end of slavery in west and east | Slavery was only in the west; the Dutch ruled Japan |
| empire 2 | Say who was paid and who went on working; put 1945 to 1949 in order | Freedom came with money; independence was given |
| empire 3 | Match a reading or a reaction to its holder; say what a study measures | 5 percent is of the Golden Age; an apology is a ruling |
| empire 4 | Pick the test that a one-sentence explanation has not passed | A pattern explains the single case; a prize is proof |
| wars 1 | Sort a fact to the first or the second war | The Netherlands fought in the first; the war ended everywhere in May 1945 |
| wars 2 | Say at which step another choice existed | A chain of causes is fate; hyperinflation brought Hitler straight to power |
| wars 3 | Say what a debate is about and what it is not about | Historians doubt that it happened; the newest book is right; a rate is a verdict on a people |
| wars 4 | Test a comparison on its conditions | One likeness is enough; a comparison is right when the lesson is good |
| coldwar 1 | Place countries and events; say what "cold" means | Every communist country was in one bloc; the wall fell because the Soviet Union had ended |
| coldwar 2 | Recognise a proxy war and what the word hides; say what the two feared | Those who fight are puppets; Cuba was about Cuba alone |
| coldwar 3 | Say how firm an assurance is: said, noted, signed; match four readers | Written down means promised; not in the treaty means never said |
| coldwar 4 | Say what one answer leaves out; test "a new Cold War" | One hero ended it; the same rivals make the same war |

**Rules for this bank.**

1. A new case or a new sentence, never the lesson's: the lesson works "this is Weimar", the bank "this is 1989 all over again" with two facts.
2. **The partner rule.** Where the lesson corrects one misreading, the bank corrects its opposite. Lesson: "5 percent, so it hardly mattered". Bank: "the Golden Age was built on slavery".
3. A key is never a year, a number of dead, a view or a moral verdict. An order item has steps that cannot be swapped.
4. No wrong option denies or shrinks a crime, or blames a people.
5. A `match` or `all` item says in its first sentence what the things listed are.
6. Playful items: about one in six, in the cells of `accel`, `wars` 4 and `coldwar` 1 and 4 first; the line of taste of section 0 holds.
7. The guessing test on the whole bank before the review ends. Aim: at most one in four sure and right.

## 7. Order of work, the briefs, and the review

### 7.1 Order

| Step | What | Who (model) | Depends on |
|---|---|---|---|
| 1 | **Source run**: the run list of section 9, one run per topic. Per item: opens or not, the sentence that carries the fact copied, the date on the page. For a view: the holder's own sentence, no judgement. Writes no file | `haiku` x 4, at once | nothing; can start now |
| 2 | Wave 1: writers `accel` and `wars`, each in its own worktree | `sonnet` x 2 | `world.power` finished; step 1 for their topics |
| 3 | Review of wave 1 | `opus` for `accel` (first topic of the module) and for lesson 11; `sonnet` for 9, 10 and 12 | step 2 |
| 4 | Cold reading and guessing test of wave 1, then one repair round | `haiku` reader, key hidden; the topic's writer repairs | step 3 |
| 5 | Wave 2: writers `coldwar` and `empire`, with the reviews of wave 1 as an extra page | `sonnet` x 2 | step 3 (not step 4) |
| 6 | Review of wave 2 | `opus` for lessons 7, 8 and 15; `sonnet` for the rest | step 5 |
| 7 | Cold reading and guessing test of wave 2, one repair round | `haiku`, writer | step 6 |
| 8 | Bank: 48 items and the blueprint; review; cold reading; guessing test | `sonnet` who wrote no topic; `sonnet` review, `opus` for b19 to b24, b31 to b33 and b43 to b45; `haiku` | step 7 |
| 9 | Wiring into `src/` (index, openers, SHELL, pins, model cards, pictures, banklist); painting requests in the image kit | `sonnet`, integrator | step 8 |
| 10 | Final review of the branch | `opus` | step 9 |

About 25 agent runs, at most four at once, so there is room beside other work under the limit of six. A point that comes back a third time goes one model tier up. Merijn is not in this table: he reads nothing first (section 8).

Why this order. `accel` is closest to his trade and has the fewest wounds, so it shows whether the form with one western telling and one short other view works. `wars` shares no fact with it. `coldwar` and `empire` have the living disputes and learn from two reviews. A topic may go live on its own only if the integrator chooses so; the bank needs all four.

What a writer delivers, in `docs/superpowers/content/drafts/world.history/`: `<topic>.nl.js`, `<topic>.en.js`, `<topic>.openers.js` (levels 2 to 4) and `README-<topic>.md` with: the lessons table; dated figures with `checkBy`; a table "claim, lesson, source, date opened"; the other views with holder and source; the swap tests; own reasoning marked as such; terms per level; model cards and pictures wanted (not drawn); one painting prompt per lesson in the form of `briefs/world-paintings.md`; what was left out and why; the checks run. Nothing in `src/`.

### 7.2 The briefs (paste as they are; add the source-run report under each)

**Common lines, for every topic writer**

1. Read first: `CLAUDE.md`; `docs/superpowers/content/writing-checklist.md`; `docs/superpowers/content/question-standard.md` (3a twice); `docs/superpowers/content/briefs/world-history.md`, sections 0, 2 (your topic), 3, 4 and 5; as the model of a finished topic `docs/superpowers/content/drafts/world.power/order.nl.js` with `README-order.md`; and the linked lessons of section 5 for your topic.
2. Own worktree. Write only the four files of your topic in `docs/superpowers/content/drafts/world.history/`. No `src/`, no push, no subagents.
3. Every fact from a page you open in this session, with address and date in the README. A **(check)** that does not open: claim less or leave it out, and say so. Nothing from memory. Requests to outside sites carry nothing about the user or the project.
4. The other view stands in the part that section 2 names, one to three sentences, with holder, what the holder is, year and source, in words the holder would sign, with no rebuttal after it. You read the passage itself, not a page about it.
5. Per lesson: 1 `pre`, 6 or 7 `recall`, 3 `practice`; tap answers, at most one `gap`; at Gevorderd and Expert at least two `best`. Every part has `why`, `simpler` and `ask`. A read card at most 90 words, an example 120, an explanation 60, a question 45.
6. **Write a question in this order:** the one fact that decides; the question in whole sentences with that fact and every term explained; the key; three real mistakes in the same form, length and care as the key, each with a reason; the feedback that explains the point on its own; last the hint, checked with the options covered.
7. Then test yourself on section 0.1, point by point. Print the options alone: if you can point at the key by its tone, rewrite the three others, not only the key. Spread keys over places 1 to 4; the first run does not shuffle them.
8. Playful touches as section 2 gives them, more where you see one; never on a card or in a question that carries a number of dead or tells how people were killed, enslaved or driven out.
9. No question asks for a year; no key is a view; no wrong option denies or shrinks a crime. Office holders by role. Israel and Palestine nowhere, also not from a source's list.
10. Before you report: a scratch script as in `README-order.md` ("Controles") for `validateModule`, `checkOpeners`, `lintModule` nl and en, card lengths, key lengths and key places. Then report the lessons table, what you left out and why, and your doubts.

**Brief A, topic `accel`** (common lines, and:)

- Lessons `world.history.takeoff`, `world.history.factory`, `world.history.whyeurope`, `world.history.count`.
- The sentence of rule 1 in section 0 goes on the card of `flat`, in both languages, word for word, and nowhere else.
- Read the figures again in the data files of [S51], [S52] and [H2]. Early figures are "in de meest gebruikte reconstructie". Holland until 1807, not the Netherlands.
- Neutrality rows 1, 2 and 3. A historian is given by what [S2] says about him; a quotation needs his own page.
- Ford and Taylor: not in the lesson. London wages: no single year.
- Read for doubles: `world.money.gdp`, `wages`, `broad`; `world.earth.curse`; `world.how.convert`, `density`, `heatclaim`.

**Brief B, topic `wars`** (common lines, and:)

- Lessons `world.history.twowars`, `world.history.weimar`, `world.history.debates`, `world.history.analogy`.
- Every number of dead with who counted or "ongeveer"; 104,000 and 102,000 with the difference explained once, in `shoah`.
- Neutrality rows 10 and 11. In `why` each explanation stands as Griffioen and Zeller give it, "for a part", never as the whole.
- `analogy` tests comparisons with invented cases and with a case from his work. No present party, leader, country or war as the thing compared.
- `weimar`: the calm years are a part of their own, so that the chain does not read as fate.
- Read for doubles: `world.power.backslide`, `world.money.money`, `world.power.union`.

**Brief C, topic `coldwar`** (common lines, and:)

- Lessons `world.history.blocs`, `world.history.proxy`, `world.history.nineties`, `world.history.whoended`.
- A date from the US Office of the Historian needs a second source that is not American; if none opens, name the source in the sentence.
- Neutrality rows 12, 13 and 14. The witness whole, on one card. The four readers in the order Russia, NATO, archive, scholar, one sentence each and about equally long. The treaty from its text.
- `nineties` does not mention the war in Ukraine as an outcome of anything; the scene may say what the uncle says.
- Srebrenica: the perpetrators first, then the courts, then the Dutch part. Survivors and veterans in their own words, both or neither.
- `whoended`: facts about today only from `world.money.geo`.
- Read for doubles: `world.power.wartypes`, `closed`, `warnews`, `war`, `un`, `cabinet`; `world.money.geo`.

**Brief D, topic `empire`** (common lines, and:)

- Lessons `world.history.colony`, `world.history.ending`, `world.history.reckoning`, `world.history.legacy`.
- "Tot slaaf gemaakten / enslaved people" in the app's voice; the other word once, with who uses it. "Oorlog" in the app's voice for 1945 to 1949; "politionele acties" as the Dutch name of the time.
- Neutrality rows 4 to 9. 5.2 percent never without "van de Republiek, in 1770".
- `sorry`: a critic who finds it too much and one who finds it too little, or neither.
- `india`: both directions of flight in one sentence, a range, who counted. `accounts`: two or three accounts, named by what they are.
- Restitution of objects is not in the lesson.
- Read for doubles: `world.earth.projection`, `curse`, `migration`; `world.power.wartypes`, `un`.

**Brief E, the bank** (`sonnet`, who wrote no topic)

1. Read all eight lesson files whole, the four reviews, sections 0, 3 and 6 of this file, `briefs/short-banks.md` and `question-standard.md` 3a.
2. Files in the same drafts folder: `bank.nl.js`, `bank.en.js`, `blueprint.js` (aim and traps of section 6, nl and en), `README-bank.md` with a row per item: topic, level, kind, what it tests, the lesson sentence it rests on, its lesson partner.
3. Lines 6 to 9 of the common lines hold, and the seven rules of section 6. An item uses no fact that no lesson teaches.
4. Two passes over your own options before you hand in: once for tone, once for length. The readers of `world.power` still found the key by its form after the first repair.
5. The checks of line 10, and the validator's bank rules in the scratch script.

**Brief F, the cold reader** (`haiku`, reads only)

1. You get questions with options, shuffled, without lesson, module or answer. You know nothing of the lesson. Mark each: C clear at once, S clear on a second reading, V vague. Beside every S and V: the words that stopped you.
2. Then you get other sheets with only the options, and mark which one you would pick and whether you are sure, leaning or guessing.
3. You repair nothing and judge no history. The script `scripts/cold-questions.mjs` (first part) and `scripts/guess-sheet.mjs` (second part) read open modules; for a draft the integrator prints the same sheets with a scratch script and keeps the key out of sight.
4. Aim: no V, at most one S in ten, at most one in four sure and right.

### 7.3 Questions for the reviewer (a fresh agent, never the writer)

The review goes to `docs/superpowers/content/drafts/world.history/review-<topic>.md`. The reviewer corrects the drafts itself, says what it changed, and cannot score its own new options: a fresh reader does.

**Facts**

1. Open every source in the README again. Does each number, date, name and quotation match, in nl and in en? Is any sentence left without a source or the mark "own reasoning"?
2. Does each sentence about what someone holds rest on a page where that holder, or a source that quotes him, says exactly that?
3. Does every number of dead carry who counted, a range or "ongeveer"? Every moving figure "(stand ...)" and a `checkBy`?

**The western telling and the other view**

4. Does the sentence of rule 1 stand once in the module, and nowhere else?
5. Per lesson: is the other view where section 2 puts it, at most three sentences, with holder, year and source? Read it as its holder: is this my point, with my reason, or only my rudest words? Does a rebuttal follow it?
6. Is any other view a denial of a settled fact? Is any settled fact told as "one view"?
7. Lay the topic beside the rows of section 3. Quote what breaks a wording rule. Do the swap test yourself, in writing.
8. Is there a "wij" that means the Netherlands or the West? A people as one actor? A loaded word of section 3 in the app's own voice?
9. Search for Israel and Palestine, for an office holder by name, for a present war or party as an example, also in options and painting prompts.

**Tone**

10. Is any touch, joke or Ken on a card or in a question with a number of dead or an account of killing, slavery or expulsion? Are the other touches true, and do they teach?

**Levels and overlap**

11. Does each level teach what section 1 says and nothing a lower level taught? Read the linked lessons: which sentences double?

**Questions**

12. Per question: can someone who has not read the lesson understand it in one reading? Which word is not explained, which name says not what it is?
13. Print the options without the question. Can you point at the key by tone, length or precision? Which wrong option could you defend with only this card in hand?
14. Does each `best` have a defensible runner-up, and does the card carry the fact that makes the key better?
15. Does one question answer another, or does a stem do the sum? Cover the options: does the hint give the answer, the category or the order?
16. Is any key a year, a view or a verdict? Does any wrong option deny or shrink a crime?
17. Does the feedback teach the point for someone who sees only this card?

**Cards and pictures**

18. Is every card within its length, one idea per paragraph, in whole sentences? Is the English English?
19. Does each model card say what it leaves out? Is the example on the back another case than in that part's questions?
20. Does any picture or painting prompt show a flag, a real person, a uniform, a weapon, a victim or text? Do two maps or panels take a side by colour or size?

## 8. Merijn's answers

Verbatim in `docs/superpowers/plans/2026-12-22-rulings.md`; what they mean here:

- **29 December, when:** "Written after Macht en politiek." The source run may go before it.
- **29 December, what he reads first:** "I don't need to read them, you can make them, using a western view, while also shortly highlighting other views. I don't care that there's a lot of argue about them. This is my app, and my view is generally western, but we simply want to show consideration of the other points as well. So people can make their own decision." So: rules 1 to 4 of section 0, and no step in which he reads.
- **29 December, playful questions and Ken:** "Same as everywhere". So: rule 5. The line of taste there is ours, one line, taken from the plan of `world.power`; he can strike it.
- **24 December:** four turning points; Israel and Palestine "Only in the weekly news".

## 9. Sources

### Opened on 29 December 2026

| Mark | Source | Address | Used in |
|---|---|---|---|
| H1 | Our World in Data, notes to the income series (Maddison Project Database 2023): "the series for the Netherlands links to estimates for only Holland for the period before 1807", England only before 1700 | https://archive.ourworldindata.org/api/v1/indicators/900793.25ro4mtgxq.metadata.json | 3, 4 |
| H2 | Our World in Data, primary energy by source, world, to 2025 (Energy Institute 2026; before 1965 Smil 2017; traditional biomass assumed constant since 2015) | https://ourworldindata.org/grapher/global-energy-substitution | 4 |
| H3 | Vaclav Smil, policy brief on the pace of decarbonization, Johnson Shoyama Graduate School of Public Policy, April 2020 | https://www.schoolofpublicpolicy.sk.ca/documents/research/policy-briefs/jsgs-policybriefs-pace-of-decarbonization_web.pdf | 4 |
| H4 | Press Information Bureau, government of India, speech of the prime minister at the climate summit of 2021 (a party) | https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1768712 | 4 |
| H5 | Canon van Nederland, VOC and WIC | https://www.canonvannederland.nl/nl/voc | 5 |
| H6 | United Nations, About us (193 members) | https://www.un.org/en/about-us | 6 |
| H7 | United Nations, growth in membership (the list of 1945 has 51; 17 in 1960) | https://www.un.org/en/about-us/growth-in-un-membership | 6 |
| H8 | Canon van Nederland, Max Havelaar | https://www.canonvannederland.nl/nl/maxhavelaar | 6 |
| H9 | parlement.com, the emancipation law of 1863 | https://www.parlement.com/emancipatiewet-afschaffing-van-slavernij-1863 | 6 |
| H10 | NOS, June 2023, on the Moluccan reaction | https://nos.nl/l/2478980 | 7 |
| H11 | Partition Museum, India, "Partition of India" (a museum of one of the two countries) | https://www.partitionmuseum.org/partition-of-india/ | 8 |
| H12 | Acemoglu, Johnson and Robinson, reply to Albouy, abstract, NBER 16966 | https://www.nber.org/papers/w16966 | 8 |
| H13 | Kwame Nkrumah, *Neo-Colonialism, the Last Stage of Imperialism*, 1965, introduction | https://www.marxists.org/subject/africa/nkrumah/neo-colonialism/introduction.htm | 8 |
| H14 | Richard Overy, "The Soviet-German War", BBC History | https://www.bbc.co.uk/history/worldwars/wwtwo/soviet_german_war_01.shtml | 9 |
| H15 | Deutsches Historisches Museum, LeMO, the treaty of Versailles | https://www.dhm.de/lemo/kapitel/weimarer-republik/aussenpolitik/versailles | 10 |
| H16 | USHMM, timeline, Munich agreement | https://encyclopedia.ushmm.org/content/en/timeline-event/holocaust/1933-1938/munich-agreement | 12 |
| H17 | Sukarno, opening speech at Bandung, 18 April 1955, excerpts, Fordham sourcebook | https://sourcebooks.web.fordham.edu/mod/1955sukarno-bandong.asp | 13 |
| H18 | Smithsonian Magazine, on the hotline of 1963 | https://www.smithsonianmag.com/history/there-never-was-such-a-thing-as-a-red-phone-in-the-white-house-1129598/ | 14 |
| H19 | Khrushchev to Kennedy, 27 October 1962, FRUS 1961 to 1963, VI, document 66 (the letter of 26 October is document 65) | https://history.state.gov/historicaldocuments/frus1961-63v06/d66 | 14 |
| H20 | Final declaration of the Geneva conference on Indochina, 1954, Avalon Project | https://avalon.law.yale.edu/20th_century/inch005.asp | 14 |
| H21 | Treaty on the Final Settlement with respect to Germany, 12 September 1990; article 5 read in full, the same words in the German parliament's paper 11/8024 | https://en.wikisource.org/wiki/Treaty_on_the_Final_Settlement_with_Respect_to_Germany and https://dserver.bundestag.de/btd/11/080/1108024.pdf | 15 |
| H22 | International Court of Justice, summary of the judgment of 26 February 2007 | https://www.icj-cij.org/node/103898 | 15 |
| H23 | Canon van Nederland, Srebrenica | https://www.canonvannederland.nl/nl/srebrenica | 15 |

Also read again that day and found as the design says: [S1], [S2], [S3], [S6], [S7], [S8], [S18], [S20], [S21], [S43], [S51], [S52], [S62]. The report of the sitting of 14 June 2023 (https://zoek.officielebekendmakingen.nl/h-tk-20222023-93-3.pdf) opened, but the part read does not hold the prime minister's words on 17 August 1945: they rest on the Chamber's own summary [S57] alone.

### Run list for the source run

If an item does not open: the last column says what the writer does.

| Run | What to open, and for what | Lesson | Tried so far | If it does not open |
|---|---|---|---|---|
| R-A1 | A Chinese source (ministry, state paper, a Chinese historian) that tells the rise of China as a return | 1, 3 | the foreign ministry's pages gave no usable text | no other view in `takeoff` |
| R-A2 | An Indian or British source on what British cloth did to weavers in India | 2 | not tried | none in `factory` |
| R-A3 | Dadabhai Naoroji, *Poverty and Un-British Rule in India*, 1901, own text | 3 | archive.org 404, britannica 403 | use Rodney only |
| R-A4 | Walter Rodney, *How Europe Underdeveloped Africa*, 1972, own text | 3 | marxists.org 404 on four addresses | use Naoroji only |
| R-A5 | A second source on the Kinderwetje; a second on London wages | 2 | parlement.com: a page with no text on the law | keep to the Canon and [S2] |
| R-E1 | A descendants' organisation (NiNsee, Keti Koti committee) on 1873 and on the apologies | 6, 7 | not tried | `sorry` without critics; `year` with [S7] only |
| R-E2 | *Over de grens*, epilogue by Hilmar Farid (OAPEN), or another Indonesian historian on 1945 | 7 | OAPEN gave no answer on 24 December | only the RMS in `date` |
| R-E3 | A Pakistani source on 1947; UNHCR, *State of the World's Refugees 2000*, chapter 3 (14 million) | 8 | pakistan.gov.pk reset, unhcr.org 403 on three addresses | "two accounts"; the figures of [S14] and [H11] |
| R-E4 | Handelingen 14 June 2023, the prime minister's answer | 7 | first term read, not in it | name the Chamber's summary |
| R-E5 | Nationaal Archief on 1863 | 6 | 404 | [S7] with [H9] |
| R-W1 | A Belgian or archive source for the million refugees of 1914 | 9 | three addresses, 404 | "volgens de Canon" |
| R-W2 | NIOD, numbers of the Japanese occupation | 9 | 429 and 403 | no number |
| R-W3 | A Russian museum or archive on the war of 1941 to 1945 | 9 | not tried | Overy only |
| R-W4 | The state of the collaboration archive in December 2026 | 11 | not tried | "stand december 2024" |
| R-W5 | A Serbian historian or museum on 1914; where Fischer, Clark and Mombauer worked | 11 | not tried | no other view |
| R-W6 | A Czech source on Munich 1938 | 12 | not tried | [H16] only |
| R-C1 | A Vietnamese source on the name and meaning of the war | 14 | not tried | [H20] only |
| R-C2 | Supreme Court, 19 July 2019, about 350 men | 15 | rechtspraak.nl without text, hogeraad.nl 404 | [S30] named in the sentence |
| R-C3 | The Mothers of Srebrenica or the memorial centre, own words | 15 | not tried | both voices go out |
| R-C4 | Dutch veterans of Srebrenica, own words | 15 | not tried | both voices go out |
| R-C5 | Trade between the blocs in the Cold War | 16 | not tried | leave the second half out |
| R-C6 | The Chinese foreign ministry on "Cold War mentality" | 16 | page opened without usable text | no other view in `new` |
| R-C7 | A source that is not American for China 1949, Korea, Cuba and 1991 | 13, 14 | peacemaker.un.org opened without the text of the armistice | name the American source |
| R-C8 | NATO members on 1 January 1990 and today | 15 | not tried | no map |
