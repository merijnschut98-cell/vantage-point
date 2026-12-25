// pm.analyse (EN): Analyse, the A of DMAIC: from symptom to cause, pareto and stratification, testing causes with data, and waste, flow and the constraint.
export default {
  "lessons": [
    {
      "id": "pm.analyse.funnel",
      "gist": "Analyse narrows many possible causes to a few likely ones and then to verified root causes, using the data from Measure.",
      "title": "The Analyse funnel",
      "pre": [
        {
          "q": "A customer waits 9 days on average for a power connection. Your measurement shows that 3.6 of those days are lost before the design department starts. The team comes up with 30 possible reasons. What do you do next, in the Analyse phase?",
          "options": [
            "Put the 30 reasons in the project charter, so that everyone has the same list",
            "Sort the 30 reasons by popularity and design solutions for the three favourites",
            "Measure the 3.6 days once more, with more requests, so that the number is certain",
            "Use data to find out which few of the 30 reasons really cause the wait"
          ],
          "answer": "Use data to find out which few of the 30 reasons really cause the wait",
          "why": "You can’t tackle all 30 reasons. So check in the figures with which reasons requests really wait longer. If you choose what the team mentions most, you may solve something that costs only an hour. You have already measured the 3.6 days."
        }
      ],
      "parts": [
        {
          "id": "phase",
          "title": "What Analyse does",
          "teach": [
            "A connection request takes nine days, and 3.6 of them sit idle in the hand-off to design. That is measured. Now the team wants to know why. In a session thirty possible reasons come up. Which one is right? Finding out is Analyse, the third phase of DMAIC: Define, Measure, Analyse, Improve, Control.",
            "The result is a short list of verified root causes. A root cause is the deepest cause you can still act on. The sponsor (the manager who pays for the project) and the process owner (the manager of the process) accept the list at the tollgate, the moment when it is decided whether the project goes on. Without that list, Improve starts from a hunch."
          ],
          "why": [
            "A reason can sound logical and still not be the cause. Only the data from Measure show which of the thirty reasons fits the waiting that was measured.",
            "Improve builds a fix on a cause. If the cause is wrong, the fix does not work and the money is gone. That is why the sponsor first signs for causes that are proven."
          ],
          "simpler": [
            "Think of a doctor with a patient who has a headache. There are thirty possible explanations. They first examine what the symptoms show and only then prescribe something. Analyse is that examination, before the treatment.",
            "Think of a builder who sees water in the house. If they lay new roof tiles at once, they may repair a roof that never leaked while the leak was at the drain. First find the leak, then repair."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "funnel",
          "title": "The funnel",
          "teach": [
            "Think of a funnel with three layers. At the top are the possible causes: everything the team thinks of, without judging. In the middle are the likely causes: they stay because the data from Measure point at them, for example at the step where the waiting sits. At the bottom are the verified causes: for these you showed that the effect follows the cause.",
            "An example: “design is understaffed” is on the list. The data point at design, because that is where work waits longest. That makes it likely. It is verified only when it turns out that the wait grows when the queue grows. A countermeasure, such as hiring people, is what you do about a cause. You choose it afterwards, in Improve."
          ],
          "why": [
            "Data rule out causes before you spend time on them. So of thirty possible causes, a few remain that you really test.",
            "That the waiting sits at a place does not prove that the cause you suspect there creates the waiting. Something else can be going on at the same place."
          ],
          "simpler": [
            "Think of a job application round. Many people send a letter. A check of the CVs keeps a few, and only a trial day, where someone really does the work, shows who gets the job.",
            "Think of a fire fighter who sees smoke from one house. That house is suspect, but only when they find the fire there do they know for sure. Only then do they choose what to put it out with."
          ],
          "model": {
            "id": "pm.analyse.funnel.funnel",
            "after": 1
          },
          "ask": [
            "r0",
            "c1"
          ]
        },
        {
          "id": "fishbone",
          "title": "The fishbone diagram",
          "teach": [
            "How do you fill the top of the funnel? With a fishbone diagram (Ishikawa). The problem sits in the head of a fish, the possible causes sit on bones, by category. The diagram organises ideas. It does not say which idea is true.",
            "Which categories do you pick? For production, the 6M: man, machine, method, material, measurement and mother nature. For services, such as an office that handles requests, people, policies, procedures and place work better. Policies are the organisation’s rules, procedures the fixed ways of working, place the location and route of the work."
          ],
          "why": [
            "A blank sheet invites the first idea that comes up. The bones make the team think per category, so fewer causes are forgotten.",
            "A factory and an office go wrong in different places. Categories that fit the work send the team to the corners where something can really be hiding."
          ],
          "simpler": [
            "Think of a shopping list that you sort by supermarket aisle. Without the sorting you forget the dairy, with it you walk past every aisle. The sorting does not say what you buy, only where you did not look yet.",
            "Think of a mover who labels boxes by room. The rooms of an office differ from those of a factory. So you pick the sorting that fits the building, not the one you happen to know."
          ],
          "pictures": [
            {
              "id": "pm.analyse.funnel.tree",
              "alt": "Tree with the problem, the waiting before design, and four fishbone headings, each with one possible cause: people, policies, procedures and place."
            }
          ],
          "example": {
            "kind": "worked",
            "text": "The team looks for the cause of the 3.6 days of waiting before design. A fishbone with four service headings gets, among others: people: two vacancies in design; policies: large projects go first; procedures: forms are typed again; place: files go by courier to the second office. These are possible causes.\n\nThe data from Measure show that 30% of the requests reach design incomplete and that the queue grows after a full week. Those two stay as likely. The team tests them in the next lessons; only when the data confirm it is a cause verified."
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "whys",
          "title": "5 why",
          "teach": [
            "A printer gives an error. Why? The paper is stuck. Why? The roller is dirty. Why? Nobody cleans it. That is how 5 why works: after each answer you ask why again, until you reach a cause you can act on. Ohno used it at Toyota.",
            "Five is a rule of thumb, not a law. The method works well for one chain of cause and effect, such as a broken part. In a process problem several causes often work together, and then one chain is too narrow. The answer also depends on who asks the questions."
          ],
          "why": [
            "Each answer is itself the effect of something else. By going on asking you walk the chain back from what you see to what causes it, until you reach something you can change.",
            "A chain follows the first answer the asker thinks of, so another asker walks another path. And a chain has one path, while a process can have several."
          ],
          "simpler": [
            "Think of a child who asks “why?” after every answer. Each answer turns out to be an effect itself. You dig on until you reach the place where you can change something.",
            "Think of a river that you follow upstream to its source. If the river has several tributaries, one path does not bring you to all of them. A process with several causes at once is such a river."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        }
      ],
      "said": "What you hear on projects: “We know the cause, let us fix it right away.”",
      "recall": [
        {
          "q": "Your team thinks requests are late because the design department has too few people. Measurements show that work does wait longest there. Nobody has tested whether the number of people is the reason. How certain is this cause?",
          "options": [
            "Verified: the work waits longest there, so the cause has now been established",
            "Likely: the measurements point at it, but the link is not yet shown",
            "A root cause: the team cannot get any deeper than too few people",
            "Certain enough for a solution: the team can hire people right away"
          ],
          "answer": "Likely: the measurements point at it, but the link is not yet shown",
          "why": "The measurements show where the work waits, not why. That turns a possible cause into a likely one. It is verified only when you see the wait move along with the number of people."
        },
        {
          "q": "Customers wait too long for an answer to their request. With your team you look for causes in a fishbone diagram: a drawing with one branch per group of causes. This is office work, not a factory. Which groups fit best?",
          "options": [
            "People, policies, procedures and place",
            "Problem, cause, effect and solution",
            "Man, machine, method, material, measurement and mother nature",
            "Measure, analyse, improve and control"
          ],
          "answer": "People, policies, procedures and place",
          "why": "In an office, work usually gets stuck on people, policies, procedures or the place where it happens. The six groups with an M were made for a factory, with machines and material. Problem and solution, or the phases of a project, are not groups of causes."
        },
        {
          "q": "A quote went out too late. You ask why, and at each answer you ask why again. This approach is called “5 whys”. When do you stop asking?",
          "options": [
            "When you have the fifth answer, whatever it is",
            "When you know whose quote it was that went out late",
            "When you reach a cause that you can act on",
            "When you have a solution that you can try out"
          ],
          "answer": "When you reach a cause that you can act on",
          "why": "An answer is often itself the result of something else. Fix that and the problem comes back. Five is a rule of thumb: sometimes three is enough, sometimes it takes seven. A name does not tell you why it went wrong, and you choose a solution once you know the cause."
        },
        {
          "q": "Your team found a number of possible causes of late quotes. You want to deal with the root cause, so that the problem does not come back. Which cause are you looking for?",
          "options": [
            "The cause that most team members voted for",
            "The cause with the biggest effect, even when nobody can act on it",
            "The first cause that the measurements point to",
            "The deepest cause that you can still act on"
          ],
          "answer": "The deepest cause that you can still act on",
          "why": "If you take the first cause you see, there is often something behind it and the problem returns. So you dig deeper, down to the point where you can still change something. A cause that nobody can act on is no use to your project."
        }
      ],
      "practice": [
        {
          "q": "Your improvement project runs in fixed phases. You now know how long customers wait, and the analysis phase starts. What does your team do in that phase? Select all that apply.",
          "kind": "all",
          "options": [
            "Introduce a solution and measure whether it works",
            "Sort possible causes, for example in a fishbone diagram",
            "Use figures to check which causes are likely",
            "Measure today’s waiting time again, with more requests",
            "Keep the causes that have been shown and bring the sponsor along"
          ],
          "answers": [
            "Sort possible causes, for example in a fishbone diagram",
            "Use figures to check which causes are likely",
            "Keep the causes that have been shown and bring the sponsor along"
          ],
          "why": "In the analysis phase you find out why customers wait so long: you sort ideas, test them with figures and keep what holds. The measuring is done. Introducing a solution comes next, because otherwise you may fix something that is not the cause."
        },
        {
          "q": "You are looking for the cause of a problem: from a long list of ideas to one solution. Put the steps in the right order.",
          "kind": "order",
          "items": [
            "Write down everything that could be the cause, without judging",
            "Keep the causes that your measurements point at",
            "Show that the problem really changes when the cause changes",
            "Choose a solution for the cause that remains"
          ],
          "why": "A cause goes from possible to likely to verified. Only then do you choose a solution; otherwise you may fix something that does not cause the problem."
        }
      ],
      "situation": {
        "scene": "You are the project lead at a grid operator. The Measure tollgate is passed. The team lead says: “We know what it is: design is understaffed. Let us hire two people and skip the rest.”",
        "ask": "What do you say?",
        "model": "“That may be so, and it is top of my list. But two people cost two annual salaries and part of the waiting is incomplete requests. Give me two weeks to test the possible causes against the data from Measure. Then we hire for what we can show, and we need not gamble.”",
        "rubric": [
          "Takes the hunch seriously as a likely cause",
          "Names what being wrong costs (two salaries)",
          "Asks for a short, limited test with data"
        ],
        "pushback": {
          "lines": [
            "“Two weeks is too long. Customers are waiting now.”",
            "“I have worked with this process for twenty years, I know what it is.”"
          ],
          "model": "“Then I start where twenty years of experience and the data agree, which is a quick start. For the customer waiting now I look at a small, reversible measure, without betting on two permanent jobs.”",
          "rubric": [
            "Acknowledges the haste and the experience",
            "Starts where experience and data agree",
            "Proposes a small, reversible step"
          ]
        }
      },
      "sayIt": "Explain to a team lead in 60 seconds why you test possible causes before the team picks a solution.",
      "terms": [
        {
          "term": "Possible cause",
          "def": "Anything the team can think of as a cause, still without data or judgement."
        },
        {
          "term": "Verified cause",
          "def": "A cause for which the data show that the effect follows it."
        },
        {
          "term": "Root cause",
          "def": "The deepest cause you can still act on, so that the problem does not come back."
        },
        {
          "term": "Fishbone",
          "def": "A diagram by Ishikawa that arranges possible causes by category on bones around the problem."
        }
      ]
    },
    {
      "id": "pm.analyse.choose",
      "gist": "From 30 notes to three causes to test: score them in a cause-and-effect matrix, choose the depth and put a time-box around Analyse.",
      "title": "Which causes you will test",
      "pre": [
        {
          "q": "Your team has written 30 possible causes of a problem on notes. You have no time to test them all with data. What is a sensible next step?",
          "options": [
            "Have the 30 notes tested at the same time, so that nothing is missed",
            "Let people vote with dots, so that the whole team stands behind the three winners",
            "Group the notes and score each cause on how much influence it can have on the problem",
            "Take the cause the sponsor mentioned first, because you will need their support later"
          ],
          "answer": "Group the notes and score each cause on how much influence it can have on the problem",
          "why": "Someone else can check a score with a reason next to it, and that is how you pick the few you test. Voting measures what is popular, testing 30 causes does not fit the time, and the sponsor’s pick is an opinion."
        }
      ],
      "parts": [
        {
          "id": "notes",
          "title": "From thirty notes to candidates",
          "teach": [
            "A fishbone session puts thirty notes on the wall. You cannot test them all. First group the duplicates and remove what is not a cause, such as a solution in disguise (“two more people”). Then you have to choose from what is left.",
            "Voting with dots feels fair, but it measures how popular an idea is and who speaks loudest. It does not measure how strongly a cause can move the outcome you want to improve. In Six Sigma language that outcome is called the Y, here the lead time."
          ],
          "why": [
            "Testing thirty causes takes more time than the team has. Cleaning up first makes the list short enough to choose from.",
            "A vote depends on who is in the room and who persuades. How much a cause moves the outcome has nothing to do with that."
          ],
          "simpler": [
            "Think of a cupboard that is full before you move. You cannot take everything, so first you take out the duplicates and the rubbish. Only then do you see what is worth taking along.",
            "Think of a talent show where the audience votes. The winner is the most popular act, not the best singer. A vote measures how many people like something, not how good it is."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "matrix",
          "title": "The cause-and-effect matrix",
          "teach": [
            "A cause-and-effect matrix is a table that scores each candidate against what the customer cares about. Put those outcomes on top, each with a weight from 1 to 10. Give each candidate a score per outcome for how strongly it can move that outcome: 0 none, 1 weak, 3 medium, 9 strong. Multiply score by weight and add up per candidate. That is its total.",
            "Be honest about what the matrix is: structured opinion. The data from Measure must feed the scores: the step with 3.6 days of waiting scores higher. The matrix chooses what you test; it never proves a cause. Write the reason next to each score so that a critic can check it. A 9 everywhere means nobody thought."
          ],
          "why": [
            "By scoring per outcome and multiplying by the weight, a candidate counts for more when it moves an important outcome strongly.",
            "The scores come from people’s heads, not from a measurement. A reason next to each makes them checkable, so an opinion can be followed up in a way a vote cannot."
          ],
          "simpler": [
            "Think of comparing three cars with a points list. You give points per feature, let the features you care about count heavier and add up. The list helps you choose which to test drive; it does not drive the car for you.",
            "Think of a judge who gives a mark and writes down why. Another judge can check that mark and argue about it. Without the reason it is only a feeling."
          ],
          "example": {
            "kind": "worked",
            "text": "The team has three candidates left for requests that are late. Output 1: lead time within 10 working days, weight 10. Output 2: complaints, weight 5.\n\nIncomplete paper forms: 9 on lead time, 3 on complaints: 90 + 15 = 105. Understaffed design team: 9 and 1: 90 + 5 = 95. Wording of the quote template: 1 and 3: 10 + 15 = 25.\n\nThe template drops out. The team tests the forms and the staffing."
          },
          "model": {
            "id": "pm.analyse.choose.matrix",
            "after": "example"
          },
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "depth",
          "title": "How deep do you go?",
          "teach": [
            "Not every problem needs a root cause. A batch of invoices went out with the wrong VAT rate and customers are calling in anger. Then you first recall the invoices and call the customers. That is containment. Containment is a temporary action that protects the customer while you are still looking for the cause.",
            "If the cause is clear and the fix cheap and reversible, you do a quick fix and measure whether it works. Look for a root cause when the problem returns or the fix is expensive or hard to undo. So choose by the harm to the customer and what a mistake costs."
          ],
          "why": [
            "A customer who is hurt now cannot wait until the cause is found. That is why protection comes before investigation.",
            "A cheap, reversible fix costs little if it fails, so trying is faster than finding out. An expensive or irreversible fix cannot be undone, so the cause comes first."
          ],
          "simpler": [
            "Think of a leaking tap in your kitchen. First you put a bucket down and shut the main valve, so the water does no more damage. Only then do you work out why it leaks.",
            "Think of a light bulb that blows. Screwing in a new one is cheap and you see at once whether it helps. If it keeps blowing, you look for the cause in the fitting or the wiring."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "timebox",
          "title": "Containment and the time-box",
          "teach": [
            "Containment is not a cure: the cause stays, and the symptom stays away only as long as the action is there. So write down what is temporary and who removes it again.",
            "Also set a time-box: a time limit for Analyse agreed in advance, for example three weeks, so that it does not run for months. Inside the box you test the top candidates of the matrix and keep the rest on a list, in case the top disappoints."
          ],
          "why": [
            "A temporary action hides the symptom without removing the cause. If it is forgotten, the problem looks solved while it is only covered up.",
            "Without a limit there is always one more candidate worth testing. A box forces a choice, and the list keeps the rest within reach."
          ],
          "simpler": [
            "Think of a plaster on a wound that is infected. The plaster hides the sight, but the infection goes on. You have to know it is only a plaster, and who takes it off again.",
            "Think of an exam with a fixed time. You answer the questions that earn the most first and leave the rest. Without a clock you would go on forever with the last detail."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “Let us just vote, then we know what the team thinks.”",
      "recall": [
        {
          "q": "Your team gives points to four possible causes of late deliveries: how strongly is each cause linked to each complaint? Nearly everywhere stands the highest score, a 9. The four totals are close together. What do you do?",
          "options": [
            "Score again on a scale of 1 to 10, so that small differences show up better",
            "Score again and ask for each score which measurement supports so strong a link",
            "Score again and let the most experienced colleague decide the scores still in doubt",
            "Score again and let every complaint count equally, so that none drowns out the rest"
          ],
          "answer": "Score again and ask for each score which measurement supports so strong a link",
          "why": "A 9 almost everywhere means the scores were not thought through. Asking which measurement supports each score brings the differences back. A finer scale or other weights leave the guesses in place, and an experienced colleague gives an opinion.",
          "hint": "Ask yourself what it says when a tool meant to separate causes hardly separates them."
        },
        {
          "q": "Your team is looking for the cause of late requests and votes with dots on a list of possible causes. The design manager’s idea gets the most dots. What do you know now?",
          "options": [
            "Which idea is most popular in the room, not which one causes the problem",
            "Which cause the team can remove first, since the manager voted too",
            "What the real cause is, since the team is closest to the work",
            "Which cause is supported most strongly by the measurements"
          ],
          "answer": "Which idea is most popular in the room, not which one causes the problem",
          "why": "Dots measure what people think and who has influence in the room. Whether the idea is right you only know once you test it with data."
        },
        {
          "q": "A batch of 40 quotes went out with the wrong tariff and customers are calling in anger. The root cause is still unclear. What do you do first?",
          "hint": "Picture tomorrow morning under each option. Which trouble is still there?",
          "options": [
            "Hold a fishbone session, so that the fix is right the first time",
            "Recall the 40 quotes, call the customers and then look for the cause",
            "Change the tariff table and measure for a month whether the complaints fall",
            "First give the possible causes points and test the best three"
          ],
          "answer": "Recall the 40 quotes, call the customers and then look for the cause",
          "why": "There are clients with a wrong price now, and every day that gets worse. So first recall the quotes. That is called containment. What caused it you work out calmly afterwards, or it happens again next month."
        },
        {
          "q": "You have three weeks to find the cause of a problem. Your team scored 12 possible causes: 105, 95, 60, 45, 30 and the rest below 20. Which ones will you test with data?",
          "options": [
            "The 12 causes, because a low score can still be a surprise",
            "The cause with 105 points, because the highest score points out the cause",
            "The top three or four, and you keep the rest on a list",
            "The 12 causes, and you ask for a few extra weeks"
          ],
          "answer": "The top three or four, and you keep the rest on a list",
          "why": "In three weeks you have to choose: test the top and keep the rest in case the top disappoints. Testing everything makes the search endless. Only the highest is too narrow, because points are an estimate and not evidence."
        }
      ],
      "practice": [
        {
          "q": "Your team scores possible causes in a table: how strongly is each cause linked to each complaint? Important complaints count more heavily. Which statements about such a table are true? Select all that apply.",
          "kind": "all",
          "options": [
            "The cause with the highest score has been proven by it",
            "You write a reason next to each score, so that someone else can check it",
            "If a complaint counts double, its cause is twice as strong as well",
            "Measurements you already have help to give the scores",
            "With the table you choose which causes you will test"
          ],
          "answers": [
            "You write a reason next to each score, so that someone else can check it",
            "Measurements you already have help to give the scores",
            "With the table you choose which causes you will test"
          ],
          "why": "The table (a cause-and-effect matrix) sorts what you think, so that you can choose what to test. A high score is still an estimate and proves nothing. A heavier complaint tells you how important that complaint is, not how strong a cause is."
        },
        {
          "q": "On the wall hang 30 notes with possible causes of a problem. How do you get to the few you really investigate? Put the steps in the right order.",
          "kind": "order",
          "items": [
            "Merge duplicate notes and take out the solutions",
            "Give each cause points, with a reason next to them",
            "Choose the three or four causes with the most points",
            "Test those causes with data, within the agreed time"
          ],
          "why": "First you make the list short, then you give points and then you choose the top. Testing takes the most time, so you do that last and for a few causes."
        }
      ],
      "situation": {
        "scene": "The team has a fishbone with 30 notes. After the session the sponsor wants to choose three causes right away: “Let the team vote, that gives support.” You have three weeks for Analyse.",
        "ask": "What do you propose?",
        "model": "“A vote gives support, but it does not say which cause hits the lead time hardest. Let me group the notes and score them with the team on lead time and complaints, with a reason per score. Then the three candidates are there tomorrow and everyone can see why.”",
        "rubric": [
          "Acknowledges the support a vote gives",
          "Says what a vote does not show",
          "Offers scoring with reasons in a short time"
        ],
        "pushback": {
          "lines": [
            "“A matrix is only opinions as well. What is the difference with voting?”",
            "“We have only three weeks. Let us just tackle the first one.”"
          ],
          "model": "“True, they remain opinions. The difference is that every score has a reason you can check and that the data from Measure are in it. Three weeks are enough if we pick three causes, and the first one that comes to mind is surely tested too.”",
          "rubric": [
            "Admits that they remain opinions",
            "Names the difference: a reason per score and data",
            "Keeps the time-box achievable"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds how you get from 30 notes on a fishbone to three causes to test, and why voting is not enough.",
      "terms": [
        {
          "term": "Cause-and-effect matrix",
          "def": "A table that scores each candidate cause on how strongly it moves the outputs, with a weight per output."
        },
        {
          "term": "Containment",
          "def": "A temporary action that protects the customer while the cause is still being sought."
        },
        {
          "term": "Time-box",
          "def": "An agreed time limit for a step, so that Analyse does not run on endlessly."
        }
      ]
    },
    {
      "id": "pm.analyse.delivery",
      "gist": "In a delivery project Analyse means risks, dependencies and a fit-gap, light but separate, with a tollgate that signs for them.",
      "title": "Analysing in a delivery project",
      "pre": [
        {
          "q": "A factory is moving a production line to a new hall. There is no problem to solve, so the plant manager wants to skip the Analyse phase. What do you still investigate in such a project, before the move starts?",
          "hint": "The manager links analysis to problems. Ask what else could be worth examining here.",
          "options": [
            "What can stop the move, and where the new set-up does not fit how people work now",
            "Why the production line has delivered less than agreed over the past few months",
            "How the moving day runs from hour to hour, and who approves that schedule",
            "How much the line produces in the new hall in the first weeks after the move"
          ],
          "answer": "What can stop the move, and where the new set-up does not fit how people work now",
          "why": "When you put something new in place you do not look for the cause of a problem, but for risks and things that do not fit. You make the schedule later, and you measure output once the line runs."
        }
      ],
      "parts": [
        {
          "id": "light",
          "title": "Analyse in a delivery project",
          "teach": [
            "A factory moves a production line to a new hall. That does not improve a running process: it is a delivery project, putting something new in place and taking it into use. A new ERP system (the system for planning and administration) or a new substation is such a project. It walks the same five DMAIC phases.",
            "Analyse stays light and asks a different question. Not “why does the process fail?”, but “what can stop us from delivering, and where does the new solution not fit the work it must carry?”. Light means shorter, not absent."
          ],
          "why": [
            "In a delivery there is no running loss to explain. What goes wrong sits in what still has to happen: things that block and parts that do not fit.",
            "In a delivery the price of a mistake lands at go-live, when people must work with it the next day. A short check beforehand finds blockers while they are still cheap to move."
          ],
          "simpler": [
            "Think of moving to a new house. You do not work out why the old house is broken. You look at what could hold up the move and whether your sofa fits through the door.",
            "Think of a short inspection before you buy a car. It costs little time and afterwards you know what can go wrong. Skip it and you find out on the road."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "risks",
          "title": "Risks and dependencies",
          "teach": [
            "A risk is something that can go wrong. You score it as probability times impact, both on a scale of 1 to 5. A probability of 2 and an impact of 5 gives 10. The higher the number, the sooner it gets attention. The top ones get an owner and an action.",
            "Dependencies are things that must be ready before something else can start: an interface the supplier builds, a permit, the data migration (moving data to the new system). Find the chain that sets the date. That is where the real risk of delay sits."
          ],
          "why": [
            "A large probability with a small impact and a small probability with a large impact are both less bad than both large. Multiplying gives that order.",
            "A task that has to wait for another slips along when that other one runs late. The longest chain of waiting therefore decides when you are done."
          ],
          "simpler": [
            "Think of a wedding. Rain on the day itself is a small chance with a big impact, a drunk uncle a big chance with a small impact. You arrange a tent for the first, because it weighs more.",
            "Think of a row of dominoes. One stone can fall only when the one before it falls. The total time depends on the long row, not on a stone at the side."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "fitgap",
          "title": "Fit-gap",
          "teach": [
            "In a fit-gap you lay the new solution next to the requirements and the current process from Measure. Each requirement fits as delivered, fits after a change, or does not fit. That last one is the gap. Say 30 of 40 requirements fit as delivered: that is 75%. The other ten need a decision.",
            "The usual choices for a gap: configure the solution, change the way people work, have custom work built, accept the gap with a workaround or drop the requirement with the sponsor’s consent. Custom work is the costliest, because it must be built, tested and maintained."
          ],
          "why": [
            "A requirement that does not fit only shows up when you lay the solution next to the real work. That is why you compare with the current process and not only with the brochure.",
            "Every choice moves the cost to another place: money, way of working, time or risk. That is why someone must choose, with a date."
          ],
          "simpler": [
            "Think of a new sofa that you lay next to your old sofa and your living room. Most furniture fits, a few pieces after a rearrangement, one does not. For that one you must choose: another sofa, another room or an extra table.",
            "Think of a tailor. A jacket can be fitted with another button, a new lining or a new pattern, and the pattern is the costliest. You choose the cheapest one that solves the problem."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "gate",
          "title": "Light but separate",
          "teach": [
            "A gap needs a decision, not a note. Give each decision an owner and a date. A few days of work, on paper, is enough. At the tollgate (the moment when the sponsor decides whether the project goes on) you ask the sponsor to accept the top risks with owners, the fit-gap with a decision per gap and the conditions for go-live, the day it goes into use.",
            "If the current process itself has a big problem, for instance 20% returns, you include it: otherwise the delivery automates the problem. And if you are designing something entirely new, DMADV (Define, Measure, Analyse, Design, Verify) or a stage-gate fits better than DMAIC."
          ],
          "why": [
            "A note commits nothing, so nobody acts. A decision with an owner and a date turns a gap into a task someone is held to.",
            "A new system copies what the current process does. If there is a fault in it, it moves into the new environment, only faster."
          ],
          "simpler": [
            "Think of a builder who says: “The floor is crooked.” A note on a list does not fix that. Only when someone gets the job, with a date, does the floor get straight.",
            "Think of a mover who also takes the junk from the old rooms. In the new home the junk is still there, only in a new place."
          ],
          "example": {
            "kind": "faded",
            "text": "Family C moves to a new request system in six weeks. The acceptance list has 40 criteria, including those from Measure. After the demo and a workshop with two planners: 31 fit as delivered, 6 fit after configuration or a changed way of working, 3 are not available, among them the second weekly report. There are 120 open requests to migrate, the interface with the planning system comes from the supplier in week 4, and one planner is the only one who knows the postcode rules. The sponsor says: “Analyse is for improvement projects. We have a plan.”",
            "ask": "What do you analyse in that week, and what do you take to the tollgate?",
            "reveal": "That week, you lightly analyse risks, dependencies and fit-gap. Fit-gap: 31 of 40 (77.5%) fit. The 6 partial fits each get a decision (configure or working method) with owner and date. For the 3 gaps: accept, work around or change at the supplier. Planners use the second weekly report daily: a go-live condition.\n\nDependencies: the week 4 interface leaves two weeks to test: the critical chain. Postcode rules in one head are a key-person risk. Risks, probability times impact: migrating 120 requests 3 × 5 = 15, trained planners 4 × 3 = 12, late interface 2 × 4 = 8. Sponsor and process owner sign the three risks with owners, the gap decisions and go-live conditions. No fishbone needed."
          },
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “Analyse is for improvement projects. We are delivering a system.”",
      "recall": [
        {
          "q": "In six weeks a department switches to a new computer system. The sponsor finds research beforehand unnecessary. At the moment 20% of the requests come back with errors. You get one week. What is the best way to spend it?",
          "kind": "best",
          "options": [
            "Plan the training for the users, since the project plan has already been approved",
            "Make a chart of the returned requests, so that the sponsor sees figures",
            "Find out why 20% come back, so that the new system does not take over those errors",
            "Find out what can make the switch fail and what the new system cannot do yet"
          ],
          "answer": "Find out what can make the switch fail and what the new system cannot do yet",
          "close": "Find out why 20% come back, so that the new system does not take over those errors",
          "why": "The switch has to work in six weeks, so you first look for what can make it fail. Looking for the cause of the 20% is good work too, and comes first if those errors are the very reason for the new system."
        },
        {
          "q": "You compare 50 requirements with what a new system can do. Of these, 34 fit right away, 11 fit after a change and 5 do not fit. For what share of the requirements does someone still have to make a decision?",
          "options": [
            "10%",
            "22%",
            "32%",
            "47%"
          ],
          "answer": "32%",
          "why": "Someone has to decide on the 11 changes and the 5 that do not fit: 16 of 50 is 32%. 10% counts only the 5, 22% only the 11, and 47% divides the 16 by the 34 that already fit.",
          "hint": "Look at what happens next with each of the three groups."
        },
        {
          "q": "You score three risks of a new system on probability and impact, from 1 to 5. Data is lost: probability 3, impact 5. Users are not trained: probability 4, impact 3. An interface comes too late: probability 2, impact 4. Which order do you choose?",
          "options": [
            "Training, data, interface: the highest probability first",
            "Data (15), training (12), interface (8): probability times impact",
            "Data, interface, training: the highest impact first",
            "Interface, training, data: what comes first on the calendar"
          ],
          "answer": "Data (15), training (12), interface (8): probability times impact",
          "why": "Multiply probability by impact and you get 15, 12 and 8. If you look at one of the two, a risk that happens often but costs little ends up too high, or the other way round. The calendar says nothing about the risk."
        },
        {
          "q": "A new system goes live soon. A report that planners need every day is not in it. Tomorrow the sponsor decides whether the project may go on. What do you put to them about this report?",
          "options": [
            "A proposal with a name and a date: first a temporary solution, later the supplier builds it",
            "A line on the list of missing parts, with a note that the planners already know",
            "An order to have the report built now, because the planners cannot do without it",
            "A proposal to drop the report, because the new system has better overviews"
          ],
          "answer": "A proposal with a name and a date: first a temporary solution, later the supplier builds it",
          "why": "For something that is missing you take a decision, with someone who carries it out and a date. A line on a list solves nothing, having it built now costs the most, and you do not drop it without the planners."
        }
      ],
      "practice": [
        {
          "q": "Your team is introducing a new system. Before building starts, the sponsor decides whether the project may go on. Which results of your research do they need for that? Select all that apply.",
          "kind": "all",
          "options": [
            "The biggest risks, with probability, impact and who watches them",
            "For each requirement the system cannot meet: what you will do, who does it and when",
            "The conditions for taking the system into use later",
            "An overview of the causes of errors in the old process",
            "What has to wait for what, and which of that sets the end date"
          ],
          "answers": [
            "The biggest risks, with probability, impact and who watches them",
            "For each requirement the system cannot meet: what you will do, who does it and when",
            "The conditions for taking the system into use later",
            "What has to wait for what, and which of that sets the end date"
          ],
          "why": "The sponsor has to know what can make the introduction fail and what still has to be arranged. Causes of old errors belong to an improvement project, not to introducing something new."
        },
        {
          "q": "A colleague uses words from the delivery phase that you do not know. Match each term to its description.",
          "kind": "match",
          "pairs": [
            [
              "Risk",
              "What can go wrong, scored as probability times impact"
            ],
            [
              "Dependency",
              "What must be ready before something else can start"
            ],
            [
              "Fit-gap",
              "The new solution laid next to the requirements and the current process"
            ],
            [
              "Gap",
              "A requirement the new solution does not meet as delivered"
            ]
          ],
          "why": "A risk may or may not happen, while a dependency is certain: without the first task the second cannot start. With a fit-gap you compare the new solution with what you need. Whatever does not fit is a gap, and somebody has to decide what to do about it."
        }
      ],
      "situation": {
        "scene": "It is Tuesday. The cut-over of family C is in six weeks. The sponsor says: “Analyse is for improvement projects, write the schedule instead.” The Analyse tollgate is on Friday.",
        "ask": "What do you say?",
        "model": "“I will write the schedule, but it rests on three things we do not know yet: what can stop the cut-over, which requirements the system does not meet and which dependency sets the date. That is three days of work. On Friday I present the top risks, the fit-gap with decisions and the go-live conditions.”",
        "rubric": [
          "Connects the schedule to what is unknown now",
          "Names risks, fit-gap and dependencies",
          "Limits it in days and to the tollgate"
        ],
        "pushback": {
          "lines": [
            "“Three days is too much. The team is already full.”",
            "“If the supplier says it fits, then it fits.”"
          ],
          "model": "“Then we start with one day on the 3 gaps and the interface: those are the things that can break the date. The supplier says what fits in the demo; we have to show it fits our planners. That is an hour per planner.”",
          "rubric": [
            "Starts with the smallest useful part",
            "Separates the demo from the planners’ reality",
            "Gives a feasible effort"
          ]
        }
      },
      "sayIt": "Explain to a sponsor in 60 seconds what Analyse means in a system cut-over and what you ask at the tollgate.",
      "terms": [
        {
          "term": "Fit-gap",
          "def": "The comparison of a new solution with the requirements and the current process: fits, fits after a change, or does not fit."
        },
        {
          "term": "Dependencies",
          "def": "Something that must be ready before something else can start, such as a supplier interface."
        },
        {
          "term": "Delivery project",
          "def": "A project that delivers something new, such as a line move or an ERP roll-out, and does not improve a running process."
        }
      ]
    },
    {
      "id": "pm.analyse.outside",
      "gist": "A verified cause can lie outside your scope; bring it to the sponsor with evidence and options, and look for more than one cause.",
      "title": "Causes outside your scope",
      "pre": [
        {
          "q": "A request was handled wrongly and a manager asks: “Who did this?” Quality thinker Deming estimated that 94% of problems come from the way the work is set up. What do you do if you follow his idea?",
          "options": [
            "Look for the colleague with the most errors, since 6% is down to people",
            "First ask what made the error so easy, and look at the person after that",
            "Let the question rest, since errors simply happen wherever people work",
            "Pass the name on to the manager, so that they can correct the colleague"
          ],
          "answer": "First ask what made the error so easy, and look at the person after that",
          "why": "If the form or the time pressure invites an error, someone else will make it tomorrow. A name does not solve that. The 94% is Deming’s estimate and not a measurement, but it is a good reason to look at the work first."
        }
      ],
      "parts": [
        {
          "id": "system",
          "title": "The system, not the person",
          "teach": [
            "The third request this week has a wrong address. “Human error”, says the design manager. That is not a root cause: the search stops at the person, before you have found anything you can change. Just culture (Dekker) asks something else: what made the error likely? An unclear form, time pressure, a screen that hides a field. Name the condition, not the person.",
            "Deming estimated that about 94% of troubles belong to the system: the rules, set-up and means in which people work, which management owns. About 6% come from special causes. Read that as his judgement, not a measurement. It is a reason to look at the system first. People stop sharing facts when Analyse turns into a hunt for someone to blame."
          ],
          "why": [
            "The same condition makes the same error likely for the next person. If you deal only with the person, the condition stays.",
            "People work inside a system that others set up for them. An error that keeps happening therefore points to that system rather than to the people."
          ],
          "simpler": [
            "Think of a busy crossing where collisions keep happening. You can blame every driver for not paying attention. Or you ask why the signs are missing and who can build a roundabout.",
            "Think of a staircase where someone keeps tripping. Some people call that bad luck, others look at the step that is too narrow. Repairing the step helps everyone who takes the stairs."
          ],
          "ask": [
            "r1",
            "c1"
          ]
        },
        {
          "id": "several",
          "title": "More than one cause",
          "teach": [
            "In the late requests, incomplete forms and too little design capacity are both contributing causes: they work together. Fix one, and the other stays. A 5-why chain ends at “too few planners”, but are requests also late in weeks with full staffing? Then the chain missed at least one cause.",
            "Card (2017) criticised 5 why for exactly that reason: the answer depends on who asks, the chain stops where the asker can act, and causes that work together stay out of sight. Use 5 why for a simple chain, and the fishbone with data for the rest."
          ],
          "why": [
            "A process has more parts that cause delay. Remove one, and the delay from the other parts remains.",
            "A chain shows only one path. If a second path contributes, it is not on the chain, and then the picture is too small."
          ],
          "simpler": [
            "Think of a car that is hard to start. If the battery is weak and the spark plugs are worn, a new battery solves it only half. Only when you know both does it start well again.",
            "Think of a map with only one route. If a second road to the village is also busy, you never see it. So always check whether the map shows more roads."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "outside",
          "title": "A cause outside your scope",
          "teach": [
            "Sometimes the verified cause lies outside what your project may change: with another department, in a policy, or in a decision of the sponsor. Do not hide it and do not surprise the sponsor. Take the evidence to the owner first, in private, with a question: “whose number is this?”.",
            "Then go to the sponsor, before the tollgate, in private. Bring the cause and its size, what lies inside your scope and options with the cost of each: change the scope, ask the owner to act, or accept the limit. Meanwhile keep working on what lies inside your scope. That is how you keep the sponsor."
          ],
          "why": [
            "Someone who hears for the first time in a meeting that their own rule causes costs defends themselves instead of thinking along. In private and beforehand there is room to choose.",
            "Options with costs give the sponsor something to pick from. A reproach gives them only something to reject."
          ],
          "simpler": [
            "Think of a colleague who finds a mistake in your work. If they shout it out in the team meeting, you feel caught. If they come by first with a proposal, you work on the fix together.",
            "Think of a cook who sees an error in the chef’s menu. They do not say it in front of a full room, but discuss it in the kitchen, with an alternative."
          ],
          "example": {
            "kind": "faded",
            "text": "The 3.6 days of waiting before design turn out to come from two causes: 2.5 days from the rule that design picks up requests only on Monday, and 1.1 days of queue that grows because of incomplete requests that wait for missing data. The design manager says: “planners enter incomplete data, that is their mistake.” Your scope is the request process of family A. The sponsor is the head of the unit, who introduced the rule two years ago.",
            "ask": "What do you take to the tollgate, and whom do you talk to in which order?",
            "reveal": "Two causes, not one: the Monday rule is 2.5 of the 3.6 days (69%), the queue from incomplete requests 1.1 days (31%). The second lies inside your scope: change the form and intake check, so a request without drawing does not go on. The rule belongs to the sponsor.\n\nOrder: first the design manager in private, with the figures and the question what their team needs. Then the sponsor, in private before the tollgate, with three options: change the rule to daily pick-up, hand over complete requests daily alongside the rule, or accept 2.5 days and put it in the business case. Do not write “planners enter incomplete data” but “the form lets a request without a drawing through”."
          },
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "accept",
          "title": "What you let stand",
          "teach": [
            "You do not tackle every cause outside the scope. A legal rule, such as the term the municipality takes for a permit, stays. Then you plan around it: you request the permit earlier and show the term honestly in the lead time.",
            "Questions a senior asks about each cause outside the scope: who owns it? What do the data show and how sure are we? What can we do inside our scope that still moves the outcome? What does the sponsor lose if we say it? Is the policy there for a reason, for instance a rule of the regulator?"
          ],
          "why": [
            "You cannot change a law with a project. You can limit the effects by starting earlier and putting the waiting time in the planning.",
            "These questions separate what you can change from what you must accept. That way you spend your time on causes you can really tackle."
          ],
          "simpler": [
            "Think of a river where you may not build a bridge. The river stays, so you plan the route around it and count the detour in your travel time. If you do not, you keep arriving late.",
            "Think of a parcel service whose delivery times you cannot change. You order earlier and allow for the delivery time, instead of complaining that it takes too long."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What you hear on projects: “This is human error. Train the people and it is solved.”",
      "recall": [
        {
          "q": "You have proven that a rule made by the sponsor causes 2.5 days of delay: new requests go to design only once a week. Soon you present your findings to the steering group. What is the best way to bring this up?",
          "kind": "best",
          "options": [
            "In the steering group, together with the other findings, so that people hear it at the same time",
            "Leave the rule out of the report, since the sponsor introduced it",
            "Beforehand and in private to the sponsor, with the evidence and three possible solutions with costs",
            "Through the design manager, who suffers from it most and can tell the sponsor in person"
          ],
          "answer": "Beforehand and in private to the sponsor, with the evidence and three possible solutions with costs",
          "close": "In the steering group, together with the other findings, so that people hear it at the same time",
          "why": "In private the sponsor can change their own rule without losing face. Going straight to the steering group is honest too, and better if the sponsor asks to discuss everything there or if that group decides on the rule."
        },
        {
          "q": "Customers often send an order back. The report gives “human error” as the largest cause, at 38%. You want to know what you can change. What do you ask first?",
          "options": [
            "Which employees make the most errors, so that someone can coach them",
            "How many errors per employee we accept, so that there is a target",
            "Whether the training is up to date, since people who err know too little",
            "What makes it easy to go wrong: the form, the screen or the time pressure"
          ],
          "answer": "What makes it easy to go wrong: the form, the screen or the time pressure",
          "why": "“Human error” says that something went wrong, but not why. You can do something about an unclear form or too much time pressure, and that helps the next colleague too. Coaching, training or a maximum per person leaves such a form as it is."
        },
        {
          "q": "Your team asked “why?” five times and ended at: requests are late because there are too few planners. But requests are also late in weeks with enough planners. What do you conclude from that?",
          "options": [
            "The figures are wrong, because they contradict what the team found",
            "The team stopped too early and must ask “why?” one more time",
            "The number of planners does not matter and can come off the list of causes",
            "At least one other cause plays a part, which the team has missed"
          ],
          "answer": "At least one other cause plays a part, which the team has missed",
          "why": "If requests are late with enough planners too, there is more going on. Too few planners may still play a part, so dropping it goes too far. Often several causes work together, and asking “why?” five times follows only one."
        },
        {
          "q": "Customers wait long for their connection, partly because the municipality has 12 working days by law to grant a permit. Your project cannot change that. What do you do with it?",
          "options": [
            "You apply for the permit earlier in the process and show the 12 days in your figures",
            "You leave the permit out of your report, because the project can do nothing about it",
            "You extend the project to the municipality, so that you can tackle the term yourself",
            "You make a shorter term at the municipality one of the goals of your project"
          ],
          "answer": "You apply for the permit earlier in the process and show the 12 days in your figures",
          "why": "The term is fixed, but the moment you apply is not. That way the 12 days run while other work is being done. Leaving it out makes your report dishonest, and the other two promise something your project does not control."
        }
      ],
      "practice": [
        {
          "q": "You have found the cause of a problem, but it lies with a department your project does not cover. What do you do? Select all that apply.",
          "kind": "all",
          "options": [
            "Leave the cause out of your report, since your project can do nothing about it",
            "First show the evidence in private to the head of that department",
            "Then talk to your sponsor, with a few options and what they cost",
            "Meanwhile keep working on the causes your project does cover",
            "Quietly extend your project, so that you can tackle the cause yourself"
          ],
          "answers": [
            "First show the evidence in private to the head of that department",
            "Then talk to your sponsor, with a few options and what they cost",
            "Meanwhile keep working on the causes your project does cover"
          ],
          "why": "The head of that department hears it first, then the sponsor can choose, and your own work goes on. Leaving the cause out or quietly extending your project hides something from the people who rely on your report."
        },
        {
          "q": "Wrong orders were sent out and your team is finding out how that could happen. A colleague uses four terms that you do not know. Match each term to what it means.",
          "kind": "match",
          "pairs": [
            [
              "Human error",
              "A description at which the search often stops too early"
            ],
            [
              "Just culture",
              "Asking what made it so easy to go wrong, instead of who did it"
            ],
            [
              "Contributing causes",
              "Things that each explain a part and together let it go wrong"
            ],
            [
              "System",
              "The rules, set-up and means that people have to work with"
            ]
          ],
          "why": "If you write down “human error”, your research seems finished while there is nothing yet that you can change. With a just culture people dare to tell what happened. That is how you find the contributing causes, and those are often in the system, which management is responsible for."
        }
      ],
      "situation": {
        "scene": "Your analysis shows that the rule the head of the unit introduced two years ago (design picks up requests only on Monday) causes 2.5 of the 3.6 days of waiting. That head is your sponsor. The tollgate is next week.",
        "ask": "What do you tell the sponsor, and when?",
        "model": "“I want to show you something before Thursday, in private. The rule costs family A 2.5 days; I have the numbers. There are three options: adjust the rule to daily, hand over complete requests daily next to it, or accept it and put it in the business case. Which fits what you want to achieve?”",
        "rubric": [
          "Chooses the moment and place, before the tollgate",
          "Brings the number and three options to the sponsor",
          "Asks what the sponsor wants to achieve"
        ],
        "pushback": {
          "lines": [
            "“That rule is there for a reason. You are attacking my policy.”",
            "“Leave this out of the report. We will solve it ourselves.”"
          ],
          "model": "“I believe the rule has a reason, and I want to hear it. I am not attacking the policy, I am showing what it costs. I cannot leave it out of the report, because the tollgate signs for what we know. We can decide together how we bring it.”",
          "rubric": [
            "Asks for the rule’s reason",
            "Separates the policy from what it costs",
            "Stays honest and offers to phrase it together"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds how you bring a cause that lies with the sponsor to the tollgate without losing the sponsor.",
      "terms": [
        {
          "term": "System",
          "def": "Parts that work together, such as software; in quality work also the whole of policy, set-up and resources people work in, which management owns."
        },
        {
          "term": "Contributing causes",
          "def": "Several causes that together create the problem, so that fixing one is not enough."
        },
        {
          "term": "Just culture",
          "def": "An approach in which you ask what made an error likely, and not who made it, so that people keep sharing facts."
        }
      ]
    },
    {
      "id": "pm.analyse.pareto",
      "gist": "A pareto chart sorts the categories from large to small and adds up the shares, so you see where most of the problem sits.",
      "title": "Reading a pareto chart",
      "pre": [
        {
          "q": "A team counted the reason for 200 late requests: 68, 54, 30, 22, 12, 8 and 6 for seven reasons. Which chart shows at a glance where most of the problem sits?",
          "options": [
            "A line chart of the number of late requests per week",
            "A pie chart of the seven reasons, with the percentage in the slices",
            "A pareto chart: bars from large to small with a cumulative line",
            "A scatter plot of reason against lead time"
          ],
          "answer": "A pareto chart: bars from large to small with a cumulative line",
          "why": "Sorted bars with a cumulative line show directly where most of it sits. A pie shows the shares but no order or running total, and a line per week or a scatter plot answer another question."
        }
      ],
      "parts": [
        {
          "id": "chart",
          "title": "What a pareto shows",
          "teach": [
            "For 200 late requests the reason was noted for each request. Which reason do you tackle first? A pareto chart shows that at a glance. In DMAIC it belongs to Analyse: it takes the counts from Measure and shows where most of the problem sits.",
            "It is a bar chart with the bars sorted from large to small. On top runs a line that adds up the shares, on a right-hand axis from 0 to 100%. The bars give the count per category, here per reason. The line gives the cumulative percentage, from left to right."
          ],
          "why": [
            "If you sort the reasons, you see the big ones at once and do not have to search a list. The order does the work: the largest bar comes first.",
            "By adding up the shares you see not only how large a bar is, but also how much of the whole problem you have covered after two, three or four bars."
          ],
          "simpler": [
            "Think of a pile of laundry that you sort by colour. The big heap of white lies at the front, the small heaps behind it. You see at a glance where most of the laundry is, without counting each piece.",
            "Think of a money box into which you put an amount every day. Each day is a bar, the level in the box is the line that keeps rising. You see how much is already in it, not just what was added today."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "build",
          "title": "Adding up to 100%",
          "teach": [
            "This is how you build the line. Count per reason, sort from large to small and put “other” at the end. Incomplete data comes first with 68 of the 200: that is 34%. For the next bar you add the counts together and divide by 200. The line always ends at 100%.",
            "Each bar is smaller than the one before, because they stand from large to small. So the line rises fast at the first bars and in ever smaller steps after. If you read the line at a bar, you know how much of the whole problem you have covered up to and including that bar."
          ],
          "why": [
            "The line is a running total: each bar adds its own share to the shares before it. The bars together are all the records, so the total has to end at 100%.",
            "Because the bars shrink, each next bar adds less to the total. That is why the line rises in ever smaller steps."
          ],
          "simpler": [
            "Think of a cake that you cut into pieces. The first piece is the largest, then come ever smaller pieces. If you eat them from large to small, you know after each piece how much of the cake is already gone.",
            "Think of a lorry that you unload, with the big boxes first. The first boxes take a lot of load away, the last ones hardly anything. So the unloaded part grows fast and then ever more slowly."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "vital",
          "title": "The vital few",
          "teach": [
            "Of the 200 requests, three of the seven reasons together cause 76% of the problem. Juran called the few categories that cause most of the loss “the vital few” and the rest the trivial many. The name comes from Pareto, who noted that about 80% of the land in Italy belonged to 20% of the owners.",
            "The 80/20 rule is a rule of thumb, not a law: sometimes two categories make 90%, sometimes five make only 60%. So you pick the vital few on what the data show, not on a fixed percentage."
          ],
          "why": [
            "Causes act separately and differ in size: one touches every request, another only a few. Sorted, the causes that touch many cases come first, so a few bars carry most of the loss.",
            "The spread depends on the process you measure. That is why there is no fixed number that holds for every problem: the data themselves show where the limit lies."
          ],
          "simpler": [
            "Think of a shop where a handful of customers bring most of the turnover. If you know those few well, you get the most for the least work. The many small customers count together, but hardly one by one.",
            "Think of a garden full of weeds, where a few species cover most of the ground. You start with those species. Whether it is two or five depends on the garden, not on a rule."
          ],
          "example": {
            "kind": "worked",
            "text": "You look at the planners’ log: for 200 late requests of family A the reason is noted. You count, sort and add up: 68, 122, 152, 174, 186, 194 and 200. As a percentage: 34%, 61%, 76%, 87%, 93%, 97% and 100%.\n\nYou read: three of the seven reasons cause 76% of the late requests. Those three are the vital few for Analyse. The other four together are 24%. You now know where to look, but not why: that needs the next step."
          },
          "model": {
            "id": "pm.analyse.pareto.vital",
            "after": "example"
          },
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "knee",
          "title": "The bend and the limits",
          "teach": [
            "Read the bend: the point where the line flattens. Here the line is at 61% after two bars and at 76% after three, after that a bar adds less than 12 percentage points. So the bend sits around the third and fourth bar. That is where you stop choosing, and you say why.",
            "What the chart does not say. Count is not importance: a bar of a few expensive cases may weigh more than a long bar of small ones. It says where the problem sits, not why. And a flat chart, without a clear bend, says that there are no vital few."
          ],
          "why": [
            "The line rises steeply as long as the bars are large and flattens once they become small. The flattening point is therefore where extra work yields less and less.",
            "A count looks at how often something happens, not at what it costs or why it happens. For that you need other data or a next step."
          ],
          "simpler": [
            "Think of filling a bath from a tap that slowly closes. At first the level rises fast, later a minute adds hardly a centimetre. Where the level flattens, waiting longer adds little.",
            "Think of a list of stolen items, counted by number. Many bicycle bells are at the top, but one stolen car costs more. The list says what happens often, not what weighs most."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “They are all separate causes. Everything is equally important.”",
      "recall": [
        {
          "q": "The reason for 150 failed home visits was counted: 51, 45, 27, 15, 8 and 4 times. In a Pareto chart these are bars from large to small, with a line that adds up their shares. At what percentage is the line at the third bar?",
          "options": [
            "18%",
            "64%",
            "82%",
            "92%"
          ],
          "answer": "82%",
          "why": "51 + 45 + 27 = 123 and 123 ÷ 150 = 82%. 18% is the third bar on its own, 64% stops at the second bar and 92% includes the fourth bar.",
          "hint": "The line is a running total, read as a share of all the cases."
        },
        {
          "q": "A Pareto chart shows why requests are late: one bar per reason, from large to small. Above the bars a line climbs. What do you read from that line?",
          "hint": "Picture the chart and follow the line to its very end. Where does it finish?",
          "options": [
            "Whether a reason came up more or less often in recent weeks",
            "What share of the total the bars up to that point make together",
            "How many requests belong to a reason on average",
            "Which number you agreed on as the target per reason"
          ],
          "answer": "What share of the total the bars up to that point make together",
          "why": "The line starts at the share of the first bar and adds one bar at a time, up to 100%. So you see how much you solve by tackling the first two or three reasons. Whether things improve over time shows in a line chart per week."
        },
        {
          "q": "Quality thinker Juran had a tip for problems with many causes: start with “the vital few”. Which causes did he mean?",
          "hint": "Juran set them against the “useful many”. On what could he have split the two?",
          "options": [
            "The few causes that together make up most of the problem",
            "The few causes that take little time and money to remove",
            "The causes that rise above the 80% line in a chart",
            "The causes that customers complain about most often"
          ],
          "answer": "The few causes that together make up most of the problem",
          "why": "Often a few causes bring most of the loss. Tackle those and you solve a lot with little work. Cheap causes or many complaints are good to know about, but they do not tell you how large the share is. A fixed line at 80% is not part of the idea."
        },
        {
          "q": "A Pareto chart shows seven causes, from large to small. The line above them adds up their share: 34, 61, 76, 87, 93, 97 and 100%. After the so-called bend, each further cause adds only a little. Where is the bend here?",
          "options": [
            "At the second bar, where the line passes 50% for the first time",
            "At the first bar, because it is the largest",
            "At the last bar, because the line reaches 100% there",
            "Around the third and fourth bar, where the line passes 76% and 87%"
          ],
          "answer": "Around the third and fourth bar, where the line passes 76% and 87%",
          "why": "Up to 76 and 87% the line takes big steps, after that small ones: 6, 4 and 3. That is the bend. Together, the causes to its left make up most of the problem, and you tackle those first. At 50% the line still rises steeply."
        }
      ],
      "practice": [
        {
          "q": "A chart shows how often each reason for a late request occurs: bars from large to small, with a line that adds up their shares (a Pareto chart). What can you read from it directly? Select all that apply.",
          "kind": "all",
          "options": [
            "Why one reason comes up so often",
            "Which reason costs the company the most money",
            "Whether the problem has been shrinking in recent weeks",
            "Which few reasons together make up most of the problem",
            "Which reason comes first, and which comes after it"
          ],
          "answers": [
            "Which few reasons together make up most of the problem",
            "Which reason comes first, and which comes after it"
          ],
          "why": "The bars are counts, so you see what happens often and how much that is together. Why a reason is so common, what it costs and whether things improve are not in it. For that you have to go and look at the work, collect amounts or count per week."
        },
        {
          "q": "A Pareto chart shows causes as bars, from large to small, with a line that adds up their shares. How do you use it to choose which causes to tackle? Put the steps in the right order.",
          "kind": "order",
          "items": [
            "See which bars are the largest",
            "Read from the line how much those large bars are together",
            "Follow the line from there to the point where it almost levels off",
            "Choose the bars that stand before that point"
          ],
          "why": "A percentage on the line means something once you know which bars are in it. From there you look for the bend: the point where the next bar adds very little. Without that bend you do not know at which cause you can stop."
        }
      ],
      "situation": {
        "scene": "You show the planners the pareto chart of the 200 late requests. A planner says: “Those are seven separate causes. We have to fix them all, otherwise the problem stays.”",
        "ask": "What do you say?",
        "model": "“Seven causes, yes, but they do not weigh the same. Three together are 76% of the late requests. If we tackle those three, most of it goes away. We keep the rest on a list for later. We have only three weeks, and this puts them where they pay off most.”",
        "rubric": [
          "Acknowledges that there are seven",
          "Names the weight: three together 76%",
          "Links it to limited time"
        ],
        "pushback": {
          "lines": [
            "“But then the other 24% stays. Is that not sloppy?”",
            "“My cause is not in the first three. So my work does not count.”"
          ],
          "model": "“It stays on the list, not in the bin: when the three are done, we count again and see what comes to the top. Your cause counts; right now it is smaller than the first three, so we tackle it later.”",
          "rubric": [
            "Keeps the rest visible on a list",
            "Promises to count again",
            "Takes the planner’s feeling seriously"
          ]
        }
      },
      "sayIt": "Explain to a planner in 60 seconds how you find the vital few in a pareto chart and why you do not fix everything at once.",
      "terms": [
        {
          "term": "Pareto chart",
          "def": "A bar chart with the categories from large to small and a line that adds up the shares."
        },
        {
          "term": "Vital few",
          "def": "The few categories that together cause most of the loss (Juran)."
        },
        {
          "term": "80/20 rule",
          "def": "The rule of thumb that about 80% of the effect comes from 20% of the causes; not a law."
        }
      ]
    },
    {
      "id": "pm.analyse.split",
      "gist": "You build a pareto from the data plan: fix the categories, count, sort, add up, then stratify by the factors from Measure.",
      "title": "Building a pareto and stratifying",
      "pre": [
        {
          "q": "In a list of 200 late requests, colleagues wrote down the reason in their own words. You want a chart with one bar per kind of reason. What do you do first?",
          "options": [
            "Sort the list by text and take the text that occurs most as the first bar",
            "Fix a list of kinds of reasons and put each request under one kind",
            "Work out a percentage per written reason and add those up",
            "Split the requests by region and see which region scores worst"
          ],
          "answer": "Fix a list of kinds of reasons and put each request under one kind",
          "why": "“Drawing missing” and “no drawing with request” are the same reason, but a computer counts them as two. Once each request belongs to one kind, you can count and sort. Looking per region is a good next step."
        }
      ],
      "parts": [
        {
          "id": "categories",
          "title": "Fixing the categories",
          "teach": [
            "You have 200 records of late requests, and each has the reason in free text. You cannot count that yet. First fix the categories: each record belongs to exactly one, they do not overlap and “other” stays small. Only then do you count, with a tally sheet (a list where you put a stroke per category) or from the system.",
            "With free text you first read a sample of 30 records and build the categories from what you see. Then classify. Let a second person classify ten records to check that you agree. That way someone else can check your pareto."
          ],
          "why": [
            "If you count and invent categories at the same time, you sometimes count the same record under two names. Fixed categories first make sure each record counts once.",
            "A classification that only one person understands gives another person a different result. A second classifier shows whether the categories are really clear."
          ],
          "simpler": [
            "Think of a cupboard where you sort socks, shirts and trousers. First you decide on the drawers and then put everything in one drawer. Without fixed drawers a sock lies sometimes with the shirts and sometimes with the trousers, and your count is wrong.",
            "Think of two judges who rate the same exercises. If they give almost the same marks, the rating list is clear. If the marks differ, the list must be sharper."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "build",
          "title": "Counting, sorting, adding up",
          "teach": [
            "Sort from large to small, with “other” always last, even if its count is larger than that of a small category. Other is not a cause but a leftover group. In the middle of the bars it would look like one real cause.",
            "Compute the cumulative percentage per bar, that is the running total: 68 of 200 is 34%, with 54 added that is 122 or 61%, with 30 added 152 or 76%. Choose the vital few where the line bends, around 70 to 80%, and say why you stop there."
          ],
          "why": [
            "A leftover group among the causes draws attention and is read as a cause. At the end it stays clear that it is a collection.",
            "You divide by the total, so each percentage says how much of the whole problem the bars cover so far. Where the line bends, a bar adds little more."
          ],
          "simpler": [
            "Think of a box of loose things at the end of a tidy-up day. You do not put that box among the neat boxes with a clear label, because it would look like one of the kind. It stays at the back, as the box with the rest.",
            "Think of the interim standings of a cup race. After the first rounds many runners have passed, then fewer and fewer trickle in. Where the standings flatten, you set your limit."
          ],
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "stratify",
          "title": "Stratifying",
          "teach": [
            "Then you stratify. Stratifying is splitting the data by a factor to see whether the problem piles up in one group. Use the factors you collected in Measure: crew, region, request type, channel. Of the 68 incomplete requests, 50 (74%) come via paper or e-mail, while that channel is 40% of all requests. That is a concentration.",
            "A concentration is a clue, not proof: it shows where to look next. If the factors are not in the data plan of Measure, you cannot stratify. With too few records per group a split says nothing. Always put the source and period on a chart: without those two it cannot be checked."
          ],
          "why": [
            "If one group contributes much more than its share of the work, something works differently there than elsewhere. A cause may sit in that difference.",
            "A small number of records can show a concentration by chance. And a chart without source or period cannot be checked or repeated."
          ],
          "simpler": [
            "Think of a school where many children arrive late. If you split the list by neighbourhood and most turn out to come from one village, you know where to look, for instance at the bus. That is not proof yet, but a trail.",
            "Think of a weather report without date or place. You cannot check it and so you cannot trust it. Only with source and period can someone else check whether it is right."
          ],
          "pictures": [
            {
              "id": "pm.analyse.split.pareto",
              "alt": "Table of the pareto of 200 late requests: per reason the count and the cumulative percentage, from 34% to 100%."
            }
          ],
          "example": {
            "kind": "worked",
            "text": "You build the pareto from the log of 200 late requests of family A. Categories: incomplete data 68, design capacity 54, municipality permit 30, crew planning 22, quote revised 12, customer slow to respond 8, other 6. Total 200.\n\nCumulative: 34%, 61%, 76%, 87%, 93%, 97%, 100%. The vital few are the first three, 76%. You split the largest bar by channel: 50 of the 68 incomplete requests come via paper or e-mail, 74% while that channel is 40% of the requests. You note the source (planning log) and the period (six months)."
          },
          "ask": [
            "r1",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “We already have the figures, it is just a few percent per region.”",
      "recall": [
        {
          "q": "A team counted why 250 requests were rejected: other 25, wrong fee 15, drawing missing 110, wrong address 20, not signed 80. A Pareto chart puts those bars in the right order and adds up their shares with a line. Where is it after the third bar?",
          "options": [
            "60%",
            "84%",
            "86%",
            "93%"
          ],
          "answer": "84%",
          "why": "The bars go from large to small, with “other” last, because that is not a real reason: 110, 80, 20, 15, 25. The first three are 210 of the 250: 84%. At 86% you put “other” third, at 60% you added up the row in the question, and at 93% you left “other” out of the total.",
          "hint": "Think about which order the bars go in before you add anything."
        },
        {
          "q": "In 30 quotes the site data are missing. Of these, 24 come from region North, while North sends in a quarter of the requests. What is a good conclusion?",
          "options": [
            "North is the cause, so the staff there need extra training",
            "With 24 quotes you know too little to go and look at North now",
            "It goes wrong strikingly often in North, so see what they do differently",
            "The count is wrong, since a quarter of the requests cannot give 80%"
          ],
          "answer": "It goes wrong strikingly often in North, so see what they do differently",
          "why": "24 of the 30 is 80%, and you would expect around 25%. Such a concentration shows you where to look. Why it goes wrong there you do not know yet: perhaps North uses a different form. So training straight away is too early."
        },
        {
          "q": "You make a chart of reasons why requests are late, with the bars from large to small. “Other” has 25 cases, more than some other reasons. Still you put that bar last. Why?",
          "options": [
            "Otherwise the added percentages do not end at 100%",
            "It is a bin of loose cases, which looks like one reason among the other bars",
            "“Other” holds cases that are not worth the effort of counting",
            "A chart runs from important to unimportant, and “other” is unimportant"
          ],
          "answer": "It is a bin of loose cases, which looks like one reason among the other bars",
          "why": "You cannot solve “other”, because it holds very different cases. In the middle of the chart the reader takes it for one reason that you can tackle. It is not unimportant: if the bar grows large, read the cases and give them a name."
        },
        {
          "q": "For 200 late requests someone wrote down in their own words why they were late. You want to make a chart of the reasons, but there are no fixed groups yet. How do you go about it?",
          "options": [
            "First count the reasons, then think up groups and have a colleague check them",
            "Let the most experienced planner sort the reasons, since they know the work",
            "Count the words that occur most often and make one bar per word",
            "Read some and make groups, sort everything, have a colleague check and then count"
          ],
          "answer": "Read some and make groups, sort everything, have a colleague check and then count",
          "why": "Groups that come from the texts themselves and were checked by a second person can be verified by anyone. You cannot count without groups, and single words say little: “late” is everywhere. One planner gives one opinion."
        }
      ],
      "practice": [
        {
          "q": "For 200 late requests the reason is written in colleagues’ own words. You count the reasons and make a chart. How do you make sure that others can trust your count? Select all that apply.",
          "kind": "all",
          "options": [
            "Read part of the reasons and make groups based on those",
            "Put “other” first if that is the largest bar",
            "Have a colleague sort ten requests and compare your choices",
            "State next to the chart where the data come from and from which period",
            "Count the words that occur most and make a bar per word"
          ],
          "answers": [
            "Read part of the reasons and make groups based on those",
            "Have a colleague sort ten requests and compare your choices",
            "State next to the chart where the data come from and from which period"
          ],
          "why": "Groups that come from the texts themselves fit what really happened. If a colleague picks the same groups, they are clear. With source and period someone can recount it. Counting loose words misleads: “late” is everywhere, but it is not a reason."
        },
        {
          "q": "With a colleague you count why requests are late, and you make a chart of it. Match each term she uses to what it means.",
          "kind": "match",
          "pairs": [
            [
              "Stratifying",
              "Dividing up the data, for example by region"
            ],
            [
              "Tally sheet",
              "A sheet where you put a stroke per reason"
            ],
            [
              "Cumulative percentage",
              "How much of the total the first few bars are together"
            ],
            [
              "Concentration",
              "A group where it goes wrong far more often than you would expect"
            ]
          ],
          "why": "With a tally sheet you keep track of how often something happens. Then you stratify, and a concentration stands out: that is where you go and look. The cumulative percentage tells you how much you solve by tackling the largest reasons."
        }
      ],
      "situation": {
        "scene": "You show the pareto of 200 records. The design manager says: “This is based on the planners’ log, and they write down what suits them. I do not trust it.”",
        "ask": "What do you say?",
        "model": "“It is right that you ask. I will show the source and the categories, and a second person classified ten records separately: eight times the same result. Would you check five records yourself? If the log has an error, I will count again before we decide anything.”",
        "rubric": [
          "Takes the doubt seriously",
          "Shows the source and a check",
          "Offers to count again if there is an error"
        ],
        "pushback": {
          "lines": [
            "“Is eight of ten not good enough? Two differences is a lot.”",
            "“I want the split per planner, then we see who is sloppy.”"
          ],
          "model": "“Agreed: eight of ten is barely enough, so I will sharpen the two categories that differ and have a third person check. I do not split per planner: this is about the process, and the data are per team and channel.”",
          "rubric": [
            "Admits eight of ten is tight",
            "Improves the definitions, not the counts",
            "Refuses a split by person, with a reason"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds how you build a pareto from 200 records and why you stratify afterwards.",
      "terms": [
        {
          "term": "Stratify",
          "def": "Splitting the data by a factor, such as region or channel, to see whether the problem piles up in one group."
        },
        {
          "term": "Tally sheet",
          "def": "A simple form on which you make a mark per category, so that the count is ready at once."
        },
        {
          "term": "Cumulative percentage",
          "def": "The share of the total that the bars up to and including the current bar have together."
        }
      ]
    },
    {
      "id": "pm.analyse.weighted",
      "gist": "A pareto by days can reverse one by count; a second level, a large other bar or a flat chart each change what you do.",
      "title": "Pareto on what counts",
      "pre": [
        {
          "q": "You count why requests are late. “Incomplete data” occurs most often. But the sponsor wants to know what costs the most days. What do you do?",
          "options": [
            "Make a second chart: each reason multiplied by the average number of days lost",
            "Tackle the incomplete data, because that reason occurs most often",
            "Leave the chart as it is, because counts are objective and days are often estimated",
            "Merge all reasons into one bar, so that it is about the total"
          ],
          "answer": "Make a second chart: each reason multiplied by the average number of days lost",
          "why": "How often something happens and how many days it costs are two questions. A rare reason can cost the most days. That is why you count in the unit the sponsor cares about: number of times multiplied by days each time."
        }
      ],
      "parts": [
        {
          "id": "unit",
          "title": "Count, cost or time",
          "teach": [
            "A pareto by count shows what goes wrong most often. A pareto by cost or lost days shows what costs most. Those are two different questions, and they can give a different order. Choose the unit that the goal from Define counts: if the sponsor wants a shorter lead time, days count.",
            "If the largest bar on days lies outside your scope, for example a permit from the municipality, you do not tackle it. You choose the largest bar inside your scope and plan around the rest. That keeps your advice workable."
          ],
          "why": [
            "A rare, expensive cause can cause more loss than a common, cheap one. That is why the order depends on what you measure.",
            "A project can only change what lies within its reach. Advice for something outside your scope stays on paper."
          ],
          "simpler": [
            "Think of a list of reasons why you are late. By count the flat bicycle tyre is at the top, but each time it costs only a few minutes. Missing the train once costs an hour. What you count decides what you work on first.",
            "Think of a cyclist looking for a shorter route. The biggest detour is at a closed bridge. They cannot change that, so they pick the biggest stretch where they can do something."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "weigh",
          "title": "A weighted pareto",
          "teach": [
            "A weighted pareto multiplies the count by the average weight per case, in days or euros. Incomplete data: 68 requests × 2 days = 136 days. Do that per bar, add up the days and sort again. For the 200 requests the total comes to 924 lost days.",
            "On days the order changes: the permit is at the top (39%), then design (68% cumulative), then incomplete (83%). Averages come from a sample. Say so, or an estimate sounds like a measurement."
          ],
          "why": [
            "A bar with few heavy cases gives, after multiplying by the weight, as much as a bar with many light ones. That is how the order can flip.",
            "An average from a sample can differ from the average of all cases. Whoever hides that makes the number look more certain than it is."
          ],
          "simpler": [
            "Think of a till receipt. Many small items add up to an amount, but one expensive bottle can cost as much. Only when you do count times price do you see what weighs most.",
            "Think of a weather report that says it will be seventeen degrees on average, based on a few readings. It stays an estimate. An honest report says how many readings it rests on."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "second",
          "title": "Looking inside a bar",
          "teach": [
            "Look inside the top bar: a second level. Of the 68 incomplete requests, 29 lack the cable drawing, 17 the identity data, 12 the photo of the meter cupboard and 10 something else. Making a drawing mandatory in the form tackles 43% of that bar. That takes you from “incomplete” to something you can change.",
            "Watch for two traps. If the “other” bar is above 10%, it hides categories: read the records, name what recurs and count again. If categories change halfway, for example through a new form, mark the date and count the two periods apart."
          ],
          "why": [
            "“Incomplete” says that something is missing, not what. Only when you know which piece is missing can you change the form for it.",
            "A large leftover group means the classification is too coarse. And two periods with different categories cannot be added, because they do not count the same."
          ],
          "simpler": [
            "Think of a doctor who hears: “The patient is ill.” That is too general to act on. Only when they know whether it is fever, cough or stomach ache can they choose a treatment.",
            "Think of an overview of spending where a third falls under “miscellaneous”. You cannot see where the money goes. Only when you split the miscellaneous do you see the biggest leak."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "flat",
          "title": "A flat chart",
          "teach": [
            "Sometimes a pareto has no bend. Seven bars of 11 to 17% is a flat pareto: there are no vital few. No cause stands out, so tackling one or two bars removes only a small part of the problem.",
            "Then split the problem by where, when and who: at which location, in which period and in which group does it occur and where not? Or look at the process as a whole. Collecting more records does not change a flat chart."
          ],
          "why": [
            "If the loss is spread evenly over many causes, one cause removes little. Then the problem sits in something they share.",
            "More records give a sharper picture of the same spread, but do not change it. A flat spread stays flat."
          ],
          "simpler": [
            "Think of a leaky bucket with seven small holes, all equally large. Closing one hole hardly helps. Then the bucket itself is the problem, not one hole.",
            "Think of a class where nobody scores strikingly low, but everybody scores a little too low. An extra hour for one pupil solves nothing. Then you have to look at the lesson itself."
          ],
          "example": {
            "kind": "faded",
            "text": "The planners count the 200 late requests by number: incomplete data 68 (34%), design capacity 54, permit 30, planning 22, revised quote 12, customer slow 8, other 6. The average delay per case is 2, 5, 12, 4, 3, 2 and 3 days. The sponsor wants to shorten the lead time. Your scope is the unit’s request process; the permit belongs to the municipality.",
            "ask": "Which pareto do you show the sponsor, and what do you do with the top bar?",
            "reveal": "You show both, because the sponsor wants a shorter lead time: on days lost (total 924) the permit is at the top with 360 (39%), design 270 (29%, cumulative 68%), incomplete 136 (15%, cumulative 83%). On count, incomplete is at the top. The permit is not yours; within your scope design capacity is the largest bar on days, incomplete the largest on count and the cheapest to tackle.\n\nYou split the bar of 68 incomplete requests by what is missing: cable drawing 29, identity data 17, meter cupboard photo 12 and other 10. A mandatory drawing in the form tackles 29 of the 68 (43%). State it honestly: days are averages from a sample of 20 requests."
          },
          "ask": [
            "r3",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “The biggest bar is the biggest problem. Tackle that.”",
      "recall": [
        {
          "q": "The sponsor wants customers to wait fewer days. Incomplete forms occur most often. The municipality’s permit costs the most days, then a shortage of designers. Your project does not cover the municipality. What is the best thing to tackle first?",
          "kind": "best",
          "options": [
            "The incomplete forms, because they occur most often and you can do something about them",
            "Whatever the sponsor chooses, after you show them a list of counts and days",
            "The shortage of designers, and from now on you apply for the permit earlier",
            "The municipality’s permit, because that is where the most days are lost"
          ],
          "answer": "The shortage of designers, and from now on you apply for the permit earlier",
          "close": "The incomplete forms, because they occur most often and you can do something about them",
          "why": "The sponsor has already said what matters: fewer days. So you choose by days, and the shortage of designers is the largest cause you can do something about. The forms would be a good choice if the goal were fewer complaints or less rework."
        },
        {
          "q": "Technicians sometimes visit a customer in vain. 40 times they could not get in: 4 days lost each time. 20 times a permit was missing: 9 days each time. 60 times the phone number was wrong: 1 day each time. What share of all lost days comes from the permit?",
          "options": [
            "17%",
            "22%",
            "45%",
            "64%"
          ],
          "answer": "45%",
          "why": "Multiply the count by the days: 160, 180 and 60, together 400 days. The permit costs 180 of them, so 45%. So a reason that occurs only 20 times is still the most expensive. With the counts alone you get 17%.",
          "hint": "A loss counts by how often it happens and by how heavy it is."
        },
        {
          "q": "You make a chart of the reasons why requests are late. The bar “other” is 30%, which makes it the largest of all. What do you do?",
          "options": [
            "Leave it: “other” belongs at the end and the remaining bars are clear enough",
            "Take “other” out of the chart, because without a reason it is no use",
            "Put “other” at the front, so that the sponsor sees the largest bar at once",
            "Read the cases in “other”, give a name to reasons that recur and count again"
          ],
          "answer": "Read the cases in “other”, give a name to reasons that recur and count again",
          "why": "If almost a third is called “other”, you are probably missing a few real reasons. You find them by reading the cases. Leaving it hides them, putting it in front pretends it is one cause, and removing it makes the percentages wrong."
        },
        {
          "q": "You counted why requests are late. The seven reasons are almost equally large: 17, 16, 15, 15, 14, 12 and 11%. You had hoped for a few big ones to tackle first. What now?",
          "options": [
            "Tackle the first two, because they are at the front and together make 33%",
            "Split in another way, such as by place or moment, or study the whole process",
            "Collect and count more requests, until one reason clearly stands out",
            "Merge the three smallest reasons, so that you get a bar of 37%"
          ],
          "answer": "Split in another way, such as by place or moment, or study the whole process",
          "why": "If nothing stands out, you may be splitting in the wrong way, or the problem sits in the whole process. Counting more usually does not change that, and merging creates a large bar that is not a real cause."
        }
      ],
      "practice": [
        {
          "q": "You make a chart for the sponsor of reasons for delay. You count not only how often a reason occurs, but also how heavy it is, for example in days. Which statements are true? Select all that apply.",
          "kind": "all",
          "options": [
            "The order of the bars stays the same as when you only count",
            "The largest bar is automatically also the bar you must tackle first",
            "A bar is the number of times multiplied by the average weight each time",
            "You weigh in the unit of your project goal, such as days or euros",
            "You mention it when the average comes from a sample"
          ],
          "answers": [
            "A bar is the number of times multiplied by the average weight each time",
            "You weigh in the unit of your project goal, such as days or euros",
            "You mention it when the average comes from a sample"
          ],
          "why": "Weighing can bring a rare but expensive reason to the front. The largest bar can be something your project does not cover, such as a term set by the municipality. Then you choose the largest one you can do something about."
        },
        {
          "q": "“Incomplete data” is the main reason why requests are late. That is still too vague to solve. How do you get to a targeted measure? Put the steps in the right order.",
          "kind": "order",
          "items": [
            "Choose the largest reason that your project covers",
            "Split that reason: what exactly is missing?",
            "See which missing item occurs most often",
            "Choose a measure for exactly that item"
          ],
          "why": "First you choose the largest reason, then you split it and look for the largest piece. That way you solve one concrete thing, such as a missing drawing, instead of “incomplete data” in general."
        }
      ],
      "situation": {
        "scene": "The design manager sees the pareto by days: design capacity is the second bar with 29%. He says: “You chose the unit in which my team scores badly. By count I am second.”",
        "ask": "What do you say?",
        "model": "“I show both, side by side. The sponsor wants a shorter lead time, so days: that is the reason for the choice, not your team. By count incomplete is first, and that sits at intake. If you find another weighing better, I will show that.”",
        "rubric": [
          "Shows both paretos",
          "Gives the reason for the unit, from the goal",
          "Is open to another weighing"
        ],
        "pushback": {
          "lines": [
            "“The days are averages. An average of five for design is too high.”",
            "“This makes my team the problem. It is the requests.”"
          ],
          "model": "“That may be: the average comes from 20 requests. Let us check ten together; if that gives 4 days, the bar falls to about 25%. It is not your team but the queue, and it grows because of incomplete requests.”",
          "rubric": [
            "Confirms it is a sample",
            "Proposes checking together with a number",
            "Separates team from queue"
          ]
        }
      },
      "sayIt": "Explain to a sponsor in 60 seconds why a pareto by count and one by lost days can put another bar at the top.",
      "terms": [
        {
          "term": "Weighted pareto",
          "def": "A pareto in which each bar is the count times the average weight per case, such as days or euros."
        },
        {
          "term": "Second level",
          "def": "A pareto inside the top bar, to see which part of the category you can change."
        },
        {
          "term": "Flat pareto",
          "def": "A pareto without a clear bend, in which no category stands out."
        }
      ]
    },
    {
      "id": "pm.analyse.rescope",
      "gist": "The pareto is a reason to narrow the scope at the tollgate; a flat one points at the system and calls for redesign.",
      "title": "What the pareto does to your scope",
      "pre": [
        {
          "q": "You investigated why requests are late. Of the seven causes, two together account for 61%. Still the sponsor wants the project to keep tackling all seven, “to be safe”. What is the main risk of that?",
          "options": [
            "Causes at other parties, such as the municipality, no longer appear in the report",
            "The sponsor is less satisfied later, because the project costs more than planned",
            "The five small causes get attention that the two big ones need",
            "The count will no longer be right, because new causes are added"
          ],
          "answer": "The five small causes get attention that the two big ones need",
          "why": "Your time and people are limited. If you spread them over seven causes, a large part goes to causes that together are only 39% of the problem. The two that make the difference then get too little."
        }
      ],
      "parts": [
        {
          "id": "narrow",
          "title": "Narrowing at the tollgate",
          "teach": [
            "At the end of Analyse it often turns out that the scope from Define was wider than the loss. In our example, two of the seven categories together carry 61% of the late requests. That is a reason to narrow: the effort goes to the categories that carry most of the problem.",
            "That runs through the sponsor, at the tollgate, as a conscious rescoping: redefining the scope, with goal and plan adjusted on paper. Explain to the board what that 61% means. Ask the sponsor why they wanted the wide scope. Sometimes there is a reason, such as a promise to the board, and you include that in the plan."
          ],
          "why": [
            "Effort is limited. If you spread it over all categories, the two big bars get only part of it, while together they carry most of the problem.",
            "A scope that changes silently takes the choice away from the sponsor and gives the board a surprise later. On paper with the sponsor, everyone stays on one line."
          ],
          "simpler": [
            "Think of a gardener with one afternoon and a garden full of weeds. Three corners are half the problem. If they spread their time over the whole garden, the worst corners stay half untouched.",
            "Think of a mover who agrees a smaller space but does not tell the customer. Then the customer ends up with half a move. Adjusting together on paper prevents that."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "goal",
          "title": "The goal next to the pareto",
          "teach": [
            "Check the goal against the pareto. The goal was to go from 33% to 15% late requests, with 600 requests per half year: from 200 to 90 late. So 110 of the 200 have to go. The two largest categories have 122 together. So the two fixes must remove 110 of the 122, about 90%.",
            "Say it out loud at the tollgate. Either the goal is at risk, or the scope grows, or the goal moves. At a goal of 20% late requests (120) it is 80 of the 200, so about 66% of those two."
          ],
          "why": [
            "The goal is a number you must reach. The pareto shows how much you can at most remove in the chosen bars. If that does not fit, the plan does not add up.",
            "A sponsor who finds out along the way that the goal is not feasible loses trust. An honest conversation beforehand costs less."
          ],
          "simpler": [
            "Think of a savings goal for a holiday. You work out what you must save per month and check whether that fits with what comes into your account. If it does not, you extend the time or adjust the goal.",
            "Think of a cook who must cook for many guests and sees that the oven has room for only part of them. They say so beforehand: a smaller menu, more time or a second oven. On the evening itself is too late."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "people",
          "title": "Politics and names",
          "teach": [
            "Whoever is at the top of a bar feels singled out. So name the category a step in the process (“waiting for design capacity”), not a department (“design”). The bar then points at the flow, not at the people who work there.",
            "Show the numbers first to those they touch, in private, and ask them to think along on the solution. If someone reads only in the presentation that their department is at the top, they defend themselves instead of thinking along."
          ],
          "why": [
            "A department name points at people, a step name points at the process. Whoever feels addressed starts to defend themselves.",
            "Someone who hears it beforehand in private has time to react without an audience. That makes them an ally instead of an opponent."
          ],
          "simpler": [
            "Think of a report about a traffic jam at the tunnel. “The tunnel is too narrow” angers nobody. “The tunnel manager does a poor job” does. Name the thing and people help, name the person and they defend themselves.",
            "Think of a parent who sees that a child scores poorly. If they say so in private first, the child can react. If the mark is read out in class, the child feels caught."
          ],
          "example": {
            "kind": "faded",
            "text": "The charter: the late requests of family A from 33% to 15%. With 600 requests per half year that is 200 late now. After Analyse: incomplete data 68 and design capacity 54, together 122; permit 30, planning 22, the rest 26. The sponsor wants to keep the scope. The design manager says: “Why am I among the top two? We are the only department that is always on time.”",
            "ask": "What do you propose at the tollgate, and how do you handle the design manager?",
            "reveal": "You propose to narrow the scope to the two categories that carry 122 of the 200 (61%). The goal of 15% means 90 late, so 110 fewer; the two fixes must remove 110 of the 122, 90%. That is tight. You put the choice: keep the goal with a risk of missing it, move the goal to 20% (80 fewer, 66% of the two) or widen the scope.\n\nYou talk to the design manager first, in private, and you call the bar “waiting for design capacity”: a step in the flow, which arises from incomplete requests and fixed weeks. Their team performs; the queue does not. You ask them to help think about the solution."
          },
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "flat",
          "title": "A flat chart means the system",
          "teach": [
            "A pareto without vital few, seven bars of 10 to 18%, points at the system: the process as a whole, not at a fault in one place. The answer is then a redesign of the flow, not seven repairs. An improvement that tugs at seven small bars costs a lot and delivers little.",
            "Say so at the tollgate and let the sponsor choose: redesign, a smaller goal or stopping. Going back to Measure is usually not needed: the data are good, they only point in another direction than the sponsor hoped."
          ],
          "why": [
            "Without a large bar there is no place where one repair removes much. The loss comes from the way the steps work together, and you change that by redesigning the flow.",
            "An honest choice for the sponsor prevents the project from spending money on seven repairs that together hardly reach the goal."
          ],
          "simpler": [
            "Think of a garden hose that leaks a little in seven places. Patching seven times takes a lot of time and most of the water still leaks. A new hose is then smarter.",
            "Think of a team that feels a small delay every week, each time in a different place. Then nobody is to blame, but the whole schedule does not work. You have to revise the schedule itself."
          ],
          "ask": [
            "r2",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “Keep the scope as it is. If we find something new later, we have it covered.”",
      "recall": [
        {
          "q": "Two of the seven causes account for 122 of the 200 late requests. You want to aim your project at those. The sponsor hesitates: they fear the board will say the rest is being neglected. What is the best proposal?",
          "kind": "best",
          "options": [
            "Limit the project to those two, and explain the reason to the board together now",
            "Stay with the seven causes, and write in the plan that these two get priority",
            "Limit the project to those two, and explain that in the report at the end",
            "Start a second project for the other five, so that nothing is neglected"
          ],
          "answer": "Limit the project to those two, and explain the reason to the board together now",
          "close": "Stay with the seven causes, and write in the plan that these two get priority",
          "why": "This gives the two big causes enough time, and the board hears honestly why. Giving priority sounds safe, but the rest keeps asking for time. It is the better choice if the board demands that the project tackles all seven."
        },
        {
          "q": "Of the 480 invoices per quarter, 25% are rejected. The goal is 10%. Two causes now account for 90 rejections, and your project tackles only those two. What share of those 90 must disappear at least to reach the goal?",
          "options": [
            "53%",
            "60%",
            "75%",
            "80%"
          ],
          "answer": "80%",
          "why": "Now 120 are rejected and you may keep 48, so 72 must go. They have to come out of the 90: 72 of 90 is 80%. 60% divides the 72 by all 120 rejections, 53% uses the 48 that may remain.",
          "hint": "First find how many must go, then see where they have to come from."
        },
        {
          "q": "You found seven causes of a problem. They are almost equally large: 10 to 18% each. The sponsor asks for an improvement plan per cause. What is your answer?",
          "options": [
            "“Fine, and the largest three get the most time.”",
            "“Then we had better rethink the whole process, or lower the goal.”",
            "“Then something is wrong with the count. We will measure again first.”",
            "“We can, but with seven plans we reach the goal later than agreed.”"
          ],
          "answer": "“Then we had better rethink the whole process, or lower the goal.”",
          "why": "If no single cause stands out, each repair brings only a little and you do the work seven times. Then you had better set up the whole process differently, or choose a goal you can reach. That nothing stands out does not mean the measurement is wrong."
        },
        {
          "q": "You present a chart of reasons why requests are late. The largest bar is about the design department, because that is where the work piles up. The manager of that department is in the room. What do you call the bar?",
          "options": [
            "“Waiting for design capacity”, and you show it to them in private beforehand",
            "“Design”, because that is its name in the system and another name looks like glossing over",
            "“Other”, so that nobody in the room feels singled out",
            "“Design, too few people”, so that it is clear at once what the reason is"
          ],
          "answer": "“Waiting for design capacity”, and you show it to them in private beforehand",
          "why": "A name for what happens, waiting, is honest and singles nobody out. Just “design” sounds like blaming the department, “too few people” has not been proven yet, and “other” hides a large cause."
        }
      ],
      "practice": [
        {
          "q": "Two causes together account for 61% of a problem. Your project was meant to tackle all causes, and that does not fit the time. Which choices can you honestly put to the sponsor? Select all that apply.",
          "kind": "all",
          "options": [
            "We tackle only those two causes",
            "We keep the goal, with an open warning that we may miss it",
            "We quietly tackle fewer causes and report that at the end",
            "We lower the goal to something feasible",
            "We make the project bigger, with more time and people"
          ],
          "answers": [
            "We tackle only those two causes",
            "We keep the goal, with an open warning that we may miss it",
            "We lower the goal to something feasible",
            "We make the project bigger, with more time and people"
          ],
          "why": "The sponsor can choose: do less, promise less, take more risk or put in more money. He pays, so he decides. If he only hears at the end that you did less, he can no longer choose anything and stops trusting you."
        },
        {
          "q": "You tell a new colleague how a Pareto chart helps you choose what your project tackles: bars of causes, from large to small. Match each term to what it means.",
          "kind": "match",
          "pairs": [
            [
              "Rescoping",
              "Consciously adjusting the goal and limits of the project, with the sponsor"
            ],
            [
              "Vital few",
              "The few causes that together make up most of the problem"
            ],
            [
              "Flat chart",
              "The bars are almost equally large: the problem sits in the whole process"
            ],
            [
              "A neutral name for a bar",
              "“Waiting for design” instead of “design”, so that you blame no department"
            ]
          ],
          "why": "If there are vital few, you can limit your project to them: that is rescoping. If the chart is flat, choosing does not help and you look at the whole process. A neutral name keeps the talk about the work."
        }
      ],
      "situation": {
        "scene": "The Analyse tollgate is tomorrow. The sponsor says: “Keep the scope, the board does not want a smaller project. And do not let ‘design’ stand out: the design manager sits in the steering group.”",
        "ask": "What do you say?",
        "model": "“I leave the pareto as it is, otherwise the steering group signs for a picture that is not right. I call the bar ‘waiting for design capacity’ and I will see the manager first this afternoon. For the scope I put three choices with the costs, so that the board sees that narrowing keeps the goal achievable.”",
        "rubric": [
          "Refuses to adjust the pareto, with a reason",
          "Names the bar as a step and shows the manager first",
          "Puts three scope choices with costs"
        ],
        "pushback": {
          "lines": [
            "“Then my own charter was wrong. The board must not hear that.”",
            "“You are making the project smaller and my role too.”"
          ],
          "model": "“The charter was right with what we knew then; now we know more, and that is the purpose of Analyse. Your role does not get smaller: you decide on a sharper project that can reach its goal. I will help you find the words for the board.”",
          "rubric": [
            "Places the charter in what was known then",
            "Rephrases the sponsor’s role positively",
            "Offers help with the message"
          ]
        }
      },
      "sayIt": "Explain to a sponsor in 60 seconds why a pareto at the tollgate is a reason to narrow the scope and what that means for the goal.",
      "terms": [
        {
          "term": "Rescoping",
          "def": "Deliberately and in writing changing scope, goal and plan with the sponsor, for example at a tollgate."
        },
        {
          "term": "Tollgate",
          "def": "The decision moment at the end of a phase at which the sponsor signs for what the phase delivered."
        }
      ]
    },
    {
      "id": "pm.analyse.hypothesis",
      "gist": "A cause is a hypothesis until data back it; you ask what you would see if it were true and what if it were not.",
      "title": "A cause is a hypothesis",
      "pre": [
        {
          "q": "At a grid operator, requests are often late. A planner says: “That is because paper forms arrive incomplete.” Nobody has counted that yet. What is his statement at this moment?",
          "options": [
            "A fact, because the planner works with the forms daily and sees it happen himself",
            "The root cause, because he names one concrete reason",
            "A hypothesis: a statement that you can confirm or refute with data",
            "An open question, because nobody has measured it yet"
          ],
          "answer": "A hypothesis: a statement that you can confirm or refute with data",
          "why": "He names a concrete cause, but nobody has checked it: that is a hypothesis. His experience makes it more likely, not a fact. It is not a question either, because he claims something."
        }
      ],
      "parts": [
        {
          "id": "hypothesis",
          "title": "A cause is a hypothesis",
          "teach": [
            "A planner says: “The requests are late because paper forms arrive incomplete.” Nothing has been counted yet. In DMAIC, such a cause in Analyse is a hypothesis: a statement you can test, not an outcome. That is not criticism of the team. It prevents Improve from being built on a statement that nobody has checked.",
            "Testable means that data can confirm or refute it. That works if the statement names a group, a measure and a direction: paper requests are late more often than online ones. “Design needs more people” is a solution. “People do not care” is a judgement. “Late requests are a problem” is a finding without a cause."
          ],
          "why": [
            "As long as nobody has tested the statement, it may or may not be true. Calling it a hypothesis keeps clear that the testing still has to happen.",
            "Data can only confirm or refute a statement if it says what to count and which way it goes. Without that, every outcome fits the statement."
          ],
          "simpler": [
            "Think of a weatherman who says: “Tomorrow it will rain.” That is a prediction that tomorrow can prove right or wrong. Until then it is a proposal, not a fact. That is how you treat a cause that nobody has measured yet.",
            "Think of a friend who says: “It will be a nice evening.” You cannot test that. If they say: “Most guests stay until midnight”, you can count and see whether they were right."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "two",
          "title": "Two questions beforehand",
          "teach": [
            "Ask two questions before you look at data: what do we see if this is true, and what do we see if it is not true? Write down both. If you cannot name anything that would change your mind, it is a conviction and not a hypothesis. That prevents you from bending the data to your idea afterwards."
          ],
          "why": [
            "Someone who only thinks about what the data mean after seeing them almost always finds a reason why they fit their idea. Writing it down beforehand fixes the yardstick."
          ],
          "simpler": [
            "Think of a coach who says beforehand: “If the practice works, the team scores more goals on Saturday.” Afterwards they can check. If they say only after the match what they had expected, it is always right."
          ],
          "example": {
            "kind": "worked",
            "text": "The team has three theories about late requests. A: paper and e-mail forms arrive incomplete more often. B: design is understaffed, so the wait grows with the queue. C: the quote template confuses customers, who then accept slowly.\n\nA: if true, a larger share late for paper than online and more returned requests; if not true, an equal share. B: if true, a longer wait with a longer queue; if not true, no relation. C: if true, a long wait at “customer accepts”; if not true, a short one. From the process map of Measure we know the wait at “customer accepts” is 1 day of the 9: C can explain only a small part."
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "proof",
          "title": "What counts as evidence",
          "teach": [
            "Evidence is a measurement or count from the process, with the same definitions as the baseline, that could also have come out differently. An opinion, however senior, a story about one case or a feeling of “we see it often” is a clue, not evidence. Ask of each piece: could this have shown the opposite?",
            "Clues are valuable though: experience is a good source of theories. If the head of planning says: “In twenty years it has always been the forms”, you write that down as a theory, with a test next to it, until data show it is right. You do not note it as a fact and you do not leave it out."
          ],
          "why": [
            "A measurement that could only give one answer proves nothing. Only a measurement that could also have shown the opposite can really tell an idea from a guess.",
            "Experience often points in the right direction, but it is coloured by what someone remembers. A test takes it out of one person’s head and makes it checkable."
          ],
          "simpler": [
            "Think of a judge. A witness who says “I am sure” is a clue. Camera footage that could also have shown that the suspect was not there is evidence.",
            "Think of an old mechanic who says it is always the spark plugs. That is a good reason to check the spark plugs first. Only when the meter confirms it does it go in the file as a fact."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "lists",
          "title": "Three lists",
          "teach": [
            "Keep three lists, on the wall or in the report. Facts: measured, with source. Theories: hypotheses with their test. Open questions: what is still unknown. Mark each statement with the list it is on.",
            "Teams mix the lists up: a theory repeated three times in a meeting starts to look like a fact. “Of the 300 requests last quarter, 100 were late” (source: system time stamps) is a fact. “Paper is late more often” is a theory."
          ],
          "why": [
            "By giving each statement a fixed place, it stays visible what is shown and what still has to be tested. A repeated opinion then cannot quietly become a fact.",
            "Repetition makes a statement familiar, not true. Only a source or a test changes its status."
          ],
          "simpler": [
            "Think of a detective with a pinboard. On one side hang the proven things, such as a fingerprint. On the other side the suspicions, and below that what they do not know yet. That way they do not confuse a suspicion with a fact.",
            "Think of a rumour that everybody at the office repeats. The more often you hear it, the truer it seems. But until someone checks it, it stays a rumour."
          ],
          "ask": [
            "r3",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “This is the cause, everybody here knows that.”",
      "recall": [
        {
          "q": "Customers of a company often get their request back too late. Colleagues each give an explanation. Which statement can you test with data, so that you find out whether it is right?",
          "options": [
            "“The design department simply needs more people.”",
            "“It is slow because people do not care enough and motivation is missing.”",
            "“Late requests are a big problem for our customers.”",
            "“Requests on paper are late more often than online requests.”"
          ],
          "answer": "“Requests on paper are late more often than online requests.”",
          "why": "For paper and online you can count how many are late, and then you know whether it is right. “More people” is a solution, “do not care enough” is a judgement, and “a big problem” names no cause."
        },
        {
          "q": "You think requests lie waiting because the design department has too few people. If that is right, requests wait longer when more of them are lying there. You check the figures. What would show that you are wrong?",
          "options": [
            "Requests take longer on average than the ten days that were promised",
            "Requests wait equally long, whether many are lying there or few",
            "The manager of the department says that they are short of people",
            "In busy weeks more requests come back with errors"
          ],
          "answer": "Requests wait equally long, whether many are lying there or few",
          "why": "If too few people is the reason, the wait grows as soon as more work piles up. If that does not happen, your idea is probably wrong. Always think of such an outcome beforehand, or you will only see what you already thought."
        },
        {
          "q": "You investigate why requests are late. The head of planning is certain: “For twenty years it has been badly completed forms.” They have no figures. What do you write down in your investigation?",
          "options": [
            "That the forms are the cause, because they have known the process longest",
            "Nothing about the forms, because without figures it is just an opinion",
            "That the forms may be the cause, and how you are going to check that",
            "That the forms are the cause, as soon as two colleagues confirm it"
          ],
          "answer": "That the forms may be the cause, and how you are going to check that",
          "why": "Experience often points in the right direction, but proves nothing. So write it down as a possible cause, with a way to check it. Two colleagues who nod are still opinions."
        },
        {
          "q": "In your investigation you keep three lists: facts, theories and open questions. The system shows that 100 of the 300 requests were late last quarter. On which list do you put that?",
          "options": [
            "Facts: it was counted and you know the source",
            "Theories: it is a statement about how the process runs",
            "Open questions: the system may have made a mistake",
            "Not on any of the three: it does not yet say why requests are late"
          ],
          "answer": "Facts: it was counted and you know the source",
          "why": "A counted number with a source is a fact, even if it names no cause yet. It is with facts like these that you will test your theories. Whether the system counts correctly you check before you use the number."
        }
      ],
      "practice": [
        {
          "q": "Your team thinks requests are late because forms come in incomplete. You want to know whether that is true. What counts as evidence? Select all that apply.",
          "kind": "all",
          "options": [
            "The opinion of the planner with the most experience",
            "The story of one request that sat there for weeks",
            "A count from the system, in which “late” means the same throughout",
            "The feeling in the team that it happens often",
            "A measurement that could also have shown that it is not true"
          ],
          "answers": [
            "A count from the system, in which “late” means the same throughout",
            "A measurement that could also have shown that it is not true"
          ],
          "why": "With a measurement or a count you can turn out to be wrong, and that is why it means something when you are right. An opinion or a feeling does not change with the facts. One request may be an exception. They are still useful: they tell you what to measure."
        },
        {
          "q": "You are investigating a problem and everyone in the team calls something out. You want to keep apart what is certain and what is not. Match each kind of statement to what belongs with it.",
          "kind": "match",
          "pairs": [
            [
              "Fact",
              "Measured, and you know where the number comes from"
            ],
            [
              "Theory",
              "A possible cause, with a plan to check it"
            ],
            [
              "Open question",
              "Still unknown, and not yet measured by anyone"
            ],
            [
              "Clue",
              "An opinion or story that gives a direction, but proves nothing"
            ]
          ],
          "why": "A clue gives you an idea. With a plan to check it, that becomes a theory, and only after measuring do you have a fact. That way an opinion does not quietly pass for a fact."
        }
      ],
      "situation": {
        "scene": "In the team meeting an experienced planner says for the third time that it is the forms. Others nod. You want to test it first, and the team lead says: “Everybody knows this, do not make it difficult.”",
        "ask": "What do you say?",
        "model": "“I think the planner is right and I want to be able to show it. What would we see if it is true? Paper requests are late more often than online ones. And if not? Then they are late equally often. Counting that takes an afternoon, and then the board knows it too.”",
        "rubric": [
          "Admits that the planner may be right",
          "Says what you would see if it is true and if it is not",
          "Keeps the test small"
        ],
        "pushback": {
          "lines": [
            "“If we have to test every theory, we will never do anything.”",
            "“And if the data show the opposite? Then I have been wrong three times.”"
          ],
          "model": "“Not every theory, only the few for which Improve will cost a lot; this is one. And if the data say otherwise, you have found something valuable: a cause we should not tackle, or one we should complement.”",
          "rubric": [
            "Limits testing to what costs a lot",
            "Takes the shame out of a refutation",
            "Stays respectful"
          ]
        }
      },
      "sayIt": "Explain to a team lead in 60 seconds why a cause is a hypothesis until data back it, and which two questions you ask.",
      "terms": [
        {
          "term": "Hypothesis",
          "def": "A testable statement about a cause, which data can show to be right or wrong."
        },
        {
          "term": "Evidence",
          "def": "A measurement or count from the process, with the same definitions as the baseline, that could have turned out differently."
        },
        {
          "term": "Three lists",
          "def": "Three separate lists: what is measured, what still has to be tested and what is not yet known."
        }
      ]
    },
    {
      "id": "pm.analyse.evidence",
      "gist": "Three simple tests with simple numbers: a stratified comparison, a scatter plot and a before-and-after on a run chart.",
      "title": "Simple evidence",
      "pre": [
        {
          "q": "You suspect that requests on paper are late more often than online requests. For each request of the last quarter you know whether it came on paper or online, and whether it was late. What is the simplest way to test your suspicion?",
          "options": [
            "Compare the best week with the worst week",
            "Work out how many requests were late per week on average",
            "Plot the number of late requests per week in a line chart",
            "Work out for paper and for online what share was late"
          ],
          "answer": "Work out for paper and for online what share was late",
          "why": "Your suspicion is about two groups, so you compare those two groups. The other three lump paper and online together: they show how much is late, or when, but not whether paper is worse."
        }
      ],
      "parts": [
        {
          "id": "compare",
          "title": "Groups side by side",
          "teach": [
            "You want to know whether paper and e-mail requests are late more often than online ones. Put the share of late requests per group side by side, with the same definition of “late”. Last quarter: online 180 requests, 40 late, so 22%. Paper and e-mail 120 requests, 60 late, so 50%.",
            "You divide the number of late requests by the number of requests of that group, not by the total of both. The difference is 28 percentage points, more than double. That supports the hypothesis, but does not say why paper lags behind."
          ],
          "why": [
            "A count grows with the size of the group: a bigger group has more late requests even at the same share. Dividing by the group’s own size removes that effect and leaves the share.",
            "Dividing by the total of all requests would mix the groups up. Only the share within its own group says how often it goes wrong there."
          ],
          "simpler": [
            "Think of two basketball players. One throws many balls and scores many, the other throws few and scores few. If you compare only the counts, the first wins. The percentage shows who aims better.",
            "Think of two classes in which pupils arrive late. In the large class there are more, simply because there are more pupils. Only when you look at the share per class do you see which class really has a problem."
          ],
          "example": {
            "kind": "worked",
            "text": "You test theory A: paper and e-mail forms are late more often. The log of last quarter has 300 requests of family A: online 180, paper or e-mail 120. Of the online requests 40 are late (22%), of paper and e-mail 60 (50%). The same definition of late, the same source, the same quarter.\n\nYou note: “supports the theory: 50% against 22%; does not say why, and channel may relate to request type”. You plan a split by request type and then a small pilot with a check at the form."
          },
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "scatter",
          "title": "The scatter plot",
          "teach": [
            "A scatter plot shows two things at once. Each dot is a week: on one axis the suspected cause (open requests at design), on the other the effect (wait in days). You read direction and strength, without formulas.",
            "If the cloud rises from bottom left to top right and lies close around a line, there is a strong positive relation: more of one goes with more of the other. A wide cloud is a weak relation. A cloud with no direction is no relation. If the queue goes from 10 to 40 requests and the wait from 1 to 4 days, with dots close around a line, that is strong and positive."
          ],
          "why": [
            "Two measurements per week show whether they move together. If one rises when the other rises, the dots form a rising line.",
            "The closer the dots lie to a line, the better you can predict one number from the other. A wide cloud means that more is going on."
          ],
          "simpler": [
            "Think of people’s weight against their height. Taller people usually weigh more, so the dots rise. There are exceptions, but the cloud has a clear direction.",
            "Think of the number of letters in a surname against salary. The dots form a cloud with no direction: a longer name does not mean more pay. So there is no relation."
          ],
          "model": {
            "id": "pm.analyse.evidence.scatter",
            "after": 1
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "median",
          "title": "The median and the run chart",
          "teach": [
            "A run chart is a line of a number over time, for example the number of late requests per week. The median is the middle number when you put them in order. For weeks with 4, 9 and 7 late requests, sorted that is 4, 7, 9, so the median is 7. With an even number of values you take the average of the two middle ones.",
            "Take the median of the baseline, the measurement from before your intervention in Measure, and draw it as a straight line. That gives you a fixed yardstick to see later whether something changes."
          ],
          "why": [
            "The median only looks at the order, not at how large the extreme values are. One outlier moves the middle by at most one place, while it drags the average along fully.",
            "A line with a fixed yardstick shows whether new points lie structurally higher or lower than what was normal. Without that yardstick a point is just a point."
          ],
          "simpler": [
            "Think of a row of people in order of height. The middle person is the median. If one giant stands at the end, the middle person stays the same. An average would rise.",
            "Think of a mark on the door frame that shows how tall a child was. Later you see from that mark whether the child has grown. Without the mark you do not know."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "shift",
          "title": "Recognising a shift",
          "teach": [
            "After an intervention you draw the new weeks on the same run chart. Six or more points in a row below the median is a shift: the process really sits lower. Points that lie exactly on the median do not count and do not break the run.",
            "These three tests (stratified comparison, scatter plot and run chart) show a pattern worth investigating, not proof that the cause works. A relation between two things can come from a third, and a before-and-after can miss another effect. Use them as a first step and state the limit."
          ],
          "why": [
            "A chance run of six points on the same side of the median is rare. Such a run therefore points more to a real change than to chance.",
            "A before-and-after compares two periods, but the world may have changed in that time too. That is why the cause stays a suspicion until you test it on purpose."
          ],
          "simpler": [
            "Think of a coin you toss. Six heads in a row can happen, but it is rare. In the same way six weeks in a row under the usual line do not often arise by themselves: something probably changed.",
            "Think of someone who loses weight after a new diet and thinks the diet works. Maybe they also exercised more. A before-and-after shows that something changed, not what caused it."
          ],
          "ask": [
            "r2",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “Put it in a chart, then we will see.”",
      "recall": [
        {
          "q": "Last month 49 of the 140 counter requests were late, and 42 of the 210 app requests. What share of the counter requests was late?",
          "options": [
            "14%",
            "26%",
            "35%",
            "54%"
          ],
          "answer": "35%",
          "why": "49 of 140 is 35%, divided by the size of its own group. 14% divides by all 350 requests, 26% is the late share of both channels together and 54% is the counter’s part of all 91 late requests.",
          "hint": "Ask which group the share belongs to."
        },
        {
          "q": "In a chart, each dot is a week. To the right: how many requests lie at design, from 20 to 65. Upwards: how long they wait, from 1.5 to 6.4 days. The dots slope upwards, close to a line. What do you see here?",
          "options": [
            "A weak relation: the dots lie too far apart to see anything in them",
            "A strong relation: the more requests lie there, the longer they wait",
            "A strong relation: the more requests lie there, the shorter they wait",
            "No relation: with equally many requests the wait changes from week to week"
          ],
          "answer": "A strong relation: the more requests lie there, the longer they wait",
          "why": "Dots that rise together mean that both go up. If they lie close to a line, the relation is strong. A wide cloud is a weak relation. What causes it, the chart does not say."
        },
        {
          "q": "Normally 8 requests per week are late: the median, the middle number. After an improvement there are 6, 5, 7, 8, 5, 6 and 4. The rule is: six weeks in a row below the median is a real change. A week exactly on the median does not count. How do you read these seven weeks?",
          "options": [
            "No: the week with 8 breaks the run, so at most three weeks in a row remain",
            "No: seven weeks is too short, you need at least ten",
            "Not yet: the numbers have to be at least two below the 8",
            "Yes: you skip the week with 8, and then six weeks in a row are below the median"
          ],
          "answer": "Yes: you skip the week with 8, and then six weeks in a row are below the median",
          "why": "You skip the 8 and keep 6, 5, 7, 5, 6 and 4: six in a row. That rarely happens by chance, so something has probably really changed. How far a week lies below the median does not count in this rule."
        },
        {
          "q": "For twelve weeks you counted how many requests were late: 9, 7, 8, 10, 6, 8, 9, 7, 11, 8, 9 and 7. What is the median, so the middle number when you put them in order?",
          "options": [
            "6",
            "7",
            "8",
            "9"
          ],
          "answer": "8",
          "why": "In order: 6, 7, 7, 7, 8, 8, 8, 9, 9, 9, 10, 11. With twelve numbers there are two in the middle, here 8 and 8, so the median is 8. One extremely bad week hardly changes that middle; it does change an average."
        }
      ],
      "practice": [
        {
          "q": "You compare requests on paper with online requests: which group is late more often? What belongs to a fair comparison? Select all that apply.",
          "kind": "all",
          "options": [
            "“Late” means the same for both groups, such as more than ten days",
            "You divide the number of late requests by the total number in that group",
            "You look at which group has the most late requests, without dividing",
            "The figures come from the same system and the same quarter",
            "You compare the best week of paper with the worst week of online"
          ],
          "answers": [
            "“Late” means the same for both groups, such as more than ten days",
            "You divide the number of late requests by the total number in that group",
            "The figures come from the same system and the same quarter"
          ],
          "why": "A large group almost always has more late requests, so you compare the share and not the number. With the same definition, source and period you know that a difference really lies between the groups."
        },
        {
          "q": "With a colleague you look at figures per week, to see where waiting time comes from and whether an improvement works. Match each term she uses to what it means.",
          "kind": "match",
          "pairs": [
            [
              "Scatter plot",
              "A chart with one dot per week, which sets two things against each other"
            ],
            [
              "Median",
              "The middle number when you put them all in order"
            ],
            [
              "Run chart",
              "A chart that follows one number over time"
            ],
            [
              "Shift",
              "Six or more weeks in a row on the same side of the middle"
            ]
          ],
          "why": "A scatter plot shows whether two things rise together, such as workload and waiting time. A run chart shows whether something changes after you stepped in. The median is the middle in it. If a run of weeks is on one side of it, chance is unlikely."
        }
      ],
      "situation": {
        "scene": "You show the planning manager the comparison: 22% late online, 50% for paper and e-mail. He says: “So paper forms are the problem. Ban them.”",
        "ask": "What do you say?",
        "model": "“The numbers support the theory, and the difference is large. But they do not say why paper lags: it may be the form, or the customers who choose paper. I want to see the split by request type first and try a check at the form for four weeks. Banning can follow later, with proof.”",
        "rubric": [
          "Acknowledges what the number supports",
          "Says what it does not prove",
          "Proposes a small pilot before banning"
        ],
        "pushback": {
          "lines": [
            "“A four-week pilot is too long. I want a result now.”",
            "“50% against 22% is clear, is it not? Why more research?”"
          ],
          "model": "“Within the pilot you have a first picture after two weeks. The difference is clear, but it does not say that banning helps: customers who choose paper may also send more complicated requests. The pilot shows that before you lose customers.”",
          "rubric": [
            "Gives a first result after two weeks",
            "Explains that a difference is not a cause",
            "Names what a ban can cost"
          ]
        }
      },
      "sayIt": "Explain to a manager in 60 seconds how you test a hypothesis with a stratified comparison and what the result does not prove.",
      "terms": [
        {
          "term": "Stratified comparison",
          "def": "Putting the share or average per group side by side, with the same definition and source."
        },
        {
          "term": "Scatter plot",
          "def": "A chart in which each dot is a case (here a week), with the suspected cause on one axis and the effect on the other."
        },
        {
          "term": "Shift",
          "def": "Six or more points in a row on the same side of the median; points on the median do not count."
        }
      ]
    },
    {
      "id": "pm.analyse.traps",
      "gist": "A relation is not a cause; watch for a third factor, few points and picked weeks, and test by switching the cause on and off.",
      "title": "Traps in evidence",
      "pre": [
        {
          "q": "In weeks with many incomplete forms the work waits longer at the design department. A colleague says: “So those forms cause the wait.” Why does that not have to be true?",
          "options": [
            "Maybe those weeks were simply busy, which gives both more errors and longer waits",
            "The figures come from a log, and people sometimes enter the wrong times there",
            "The wait is an average, so some requests waited shorter than the others",
            "The difference between the weeks may be so small that you cannot see it in a chart"
          ],
          "answer": "Maybe those weeks were simply busy, which gives both more errors and longer waits",
          "why": "Two things that rise together can both come from something else, such as being busy. Then it does not help to improve only the forms. You can check the other points, but they do not explain why the two go up together."
        }
      ],
      "parts": [
        {
          "id": "third",
          "title": "A third factor and other traps",
          "teach": [
            "In busy weeks there are more incomplete forms and a longer wait. Does it look as if the forms cause the wait? Not necessarily: a third factor, the busyness, can push both up. A relation is not a cause. Always ask: what could make both rise, such as volume, season or staff? Split the weeks by that factor and see whether the relation stays.",
            "Three other traps. Too few points: four weeks hardly tell chance from a pattern. Picking weeks: whoever starts from the week that turned out well always sees what they look for, so fix in advance which period you use. Regression to the mean: after an extremely bad week a better one usually follows, even without an intervention. So do not measure the effect on only the worst week."
          ],
          "why": [
            "If the busyness pushes two things up at the same time, those two move together without one causing the other. A relation only shows that they go together.",
            "An extreme week is often partly chance. Chance usually does not repeat, so the next week turns out more ordinary, even if you do nothing."
          ],
          "simpler": [
            "Think of ice cream sales and swimming accidents: both rise in summer. The ice creams cause nothing, the heat pushes both up. Always look for such a third factor before you declare a cause.",
            "Think of a footballer who has a top season. The next season they usually score less, even if nothing changed. Whoever credits their new boots confuses chance with a cause."
          ],
          "model": {
            "id": "pm.analyse.traps.third",
            "after": 0
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "onoff",
          "title": "Switching on and off",
          "teach": [
            "The strongest test is to switch the cause on and off, with a prediction beforehand. Switch the check at the form on for four weeks, then off, then on. Predict beforehand that the wait at equal volume falls by half a day and rises again. If the effect follows the switch every time, the cause is strongly verified.",
            "A small pilot with a prediction is worth more than a lot of passive data from a log, because you decide when the cause is there. So compare at equal volume. A scatter plot from the log is still a cheap first look if you cannot intervene."
          ],
          "why": [
            "If the effect follows the switch while everything else stays equal, a third factor cannot be the explanation. It would not move with your choice.",
            "In a log, chance and circumstances decide when the cause is there. In a pilot you decide that yourself, and that rules out the third factor."
          ],
          "simpler": [
            "Think of a lamp that does not light. You flip the switch on and off yourself, and each time the light follows. Because you chose the moments, nothing else can explain it: the switch does it.",
            "Think of a cook who puts salt in the soup for two weeks and leaves it out for two weeks. If the customer says each time that the soup was better with salt, that is more convincing than a survey about the soup."
          ],
          "example": {
            "kind": "faded",
            "text": "For eight weeks the team notes the requests per week, the number incomplete and the wait before design. Requests: 20, 22, 25, 25, 30, 32, 35, 38. Incomplete: 4, 4, 5, 5, 6, 6, 7, 8. Wait in days: 2.0, 2.2, 2.6, 2.8, 3.4, 3.7, 4.1, 4.5. The team: “The more incomplete forms, the longer the wait. Improve the forms and the wait goes down.”",
            "ask": "What is wrong with this conclusion, and what do you do?",
            "reveal": "The incomplete share is about 20% every week (4 of 20, 5 of 25, 8 of 38 is 21%). So the number of incomplete forms rises with volume, and so does the wait: both follow the third factor. The relation does not show that incomplete forms cause the wait. Eight points are also few.\n\nYou test by switching on and off: four weeks with a check at the form, predicting that the incomplete share falls below 10% and the wait at equal volume drops half a day, then four weeks off. Only when the effect follows the switch is the cause verified. For an expensive decision, such as permanent staff, ask a statistician or Black Belt to review the pilot."
          },
          "ask": [
            "r0"
          ]
        },
        {
          "id": "pvalue",
          "title": "The p-value",
          "teach": [
            "Sometimes a statistician shows a p-value. A p-value is the probability of a difference of this size or larger if nothing is going on. If it is small, for example below 5%, such a difference rarely occurs by chance alone.",
            "But 5% is an agreement, not a law, and the p-value says nothing about the importance of the difference. It also does not predict whether the difference will come back. So always ask two things: what is the p-value and how many days is the difference?"
          ],
          "why": [
            "The p-value assumes “nothing is going on” and looks at how strange the measured result would then be. The stranger, the less likely chance alone explains it.",
            "A small p-value says that a difference is unlikely to be accidental, not that it is large. With a lot of data a small difference can still give a small p-value."
          ],
          "simpler": [
            "Think of someone who tosses heads six times in a row. With a fair coin that is rare. The p-value is the rarity of what you saw, assuming nothing special is going on.",
            "Think of a smoke alarm that goes off. It says there is probably something, not how big the fire is. The p-value says there is a difference, not how important it is."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "expert",
          "title": "When to call an expert",
          "teach": [
            "Call a statistician or Black Belt (a Lean Six Sigma expert) when the decision is expensive or irreversible, the effect is small against the weekly swing, there are few or skewed data, or several factors influence each other. You decide that. A simple piece of evidence with a clear pattern you can handle yourself.",
            "Ask the expert: which test, why that one, what is the p-value and what does the difference in days mean? Then you keep control and understand what you tell the tollgate."
          ],
          "why": [
            "The more expensive a mistake, the surer you must be. With a small effect or few data, evidence is easily an illusion, and that is where a bad decision costs most.",
            "You do not need to calculate to judge the outcome. With the right questions you check the expert and stay responsible."
          ],
          "simpler": [
            "Think of a fence you put up yourself. For a bridge you have an engineer calculate. The bigger the consequences of a mistake, the sooner you ask an expert.",
            "Think of a client who gets advice from an accountant. They do not have to do the calculation, but they do ask what the advice rests on and how certain it is."
          ],
          "ask": [
            "r3",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “The chart is clear: it goes together, so it is the cause.”",
      "recall": [
        {
          "q": "You think work waits less time if someone checks every form when it arrives. You may try out that check for three months. What is the best way to test whether you are right?",
          "kind": "best",
          "options": [
            "Check in the figures of the last twenty weeks whether more errors go together with longer waits",
            "Ask three experienced planners whether they think such a check will help",
            "Write down beforehand what you expect, switch the check on for a month, then off and then on again",
            "Compare the best and the worst week of the quarter and explain the difference"
          ],
          "answer": "Write down beforehand what you expect, switch the check on for a month, then off and then on again",
          "close": "Check in the figures of the last twenty weeks whether more errors go together with longer waits",
          "why": "If the wait goes down when the check is on, and up again when it is off, chance is unlikely. Looking at old figures is cheaper, and the best choice if you may not change anything, but it only shows a relation."
        },
        {
          "q": "Usually around 8 requests per week are late. Last week there were 14, the worst week of the year. You introduce an improvement at once, and the week after there are 9. Does your improvement work?",
          "options": [
            "No: 9 is still more than the usual 8, so the improvement does too little",
            "Yes: from 14 to 9 is a fall of more than a third in one week",
            "Partly: of the six extra late requests, five have disappeared",
            "Not clear yet: a very bad week is usually followed by a more normal one"
          ],
          "answer": "Not clear yet: a very bad week is usually followed by a more normal one",
          "why": "A week that stands out is almost always followed by a more normal one, even if you do nothing. That is called regression to the mean. So watch for a number of weeks whether it stays below 8."
        },
        {
          "q": "Of the online requests 22% are late, of the requests on paper 50%. A statistical test gives a p-value below 0.001. What does that p-value say?",
          "options": [
            "That with more than 99.9% certainty the paper is the reason that requests are late",
            "That the difference of 28 percentage points is large enough to act on",
            "That you would almost never see such a difference if it were chance",
            "That you will almost certainly find the difference again next quarter"
          ],
          "answer": "That you would almost never see such a difference if it were chance",
          "why": "A small p-value makes chance unlikely, nothing more. It does not say what causes the difference, whether it is important, or whether it will come back. Perhaps difficult requests come in on paper more often."
        },
        {
          "q": "Many analyses you can do yourself with a simple chart. In which situation do you ask a specialist in statistics for help first?",
          "options": [
            "Hiring three permanent people, because things seemed to go slightly better in a twelve-week trial",
            "Seeing whether a new check works, now that things have been better than normal for seven weeks in a row",
            "Choosing the main causes from 200 cases, of which three clearly stand out",
            "Comparing paper with online, where 50% against 22% of the 300 requests are late"
          ],
          "answer": "Hiring three permanent people, because things seemed to go slightly better in a twelve-week trial",
          "why": "Hiring permanent people is expensive and hard to undo, and the effect was small and measured briefly. Then you want to know whether it could be chance. In the other three you can see the pattern with the naked eye."
        }
      ],
      "practice": [
        {
          "q": "In a chart the number of sick colleagues and the number of errors rise together. Still, one need not come from the other. What else can be behind it? Select all that apply.",
          "kind": "all",
          "options": [
            "Something else that pushes both up, such as a heavy workload",
            "The line that someone drew in the chart",
            "Chance, because just a few weeks were measured",
            "A start in a very quiet week, after which both go back to normal by themselves",
            "A period that was picked because it looked that way there"
          ],
          "answers": [
            "Something else that pushes both up, such as a heavy workload",
            "Chance, because just a few weeks were measured",
            "A start in a very quiet week, after which both go back to normal by themselves",
            "A period that was picked because it looked that way there"
          ],
          "why": "A heavy workload can make people ill and also cause errors. If the chart starts in a very quiet week, both lines then rise by themselves, back to normal. With few weeks or a handily chosen period, a link soon appears too. So look at more weeks before you name a cause. A drawn line changes nothing in the figures."
        },
        {
          "q": "You want to know whether something really is the cause of a problem. Match each term to what it means.",
          "kind": "match",
          "pairs": [
            [
              "Third factor",
              "Something else, such as being busy, that makes two things rise at once"
            ],
            [
              "Regression to the mean",
              "A very bad week is often followed by a more ordinary one, even if you do nothing"
            ],
            [
              "P-value",
              "How often you would see such a difference if only chance were at work"
            ],
            [
              "On-off trial",
              "Introducing a change, stopping it and introducing it again, to see whether the problem moves along"
            ]
          ],
          "why": "A third factor and regression to the mean are two reasons why you can be wrong. A small p-value makes chance unlikely. An on-off trial is strongest, because you see the problem respond."
        }
      ],
      "situation": {
        "scene": "The team shows a chart: over 8 weeks incomplete forms and wait rise together. The sponsor says: “Clear. Add two people to check the forms.”",
        "ask": "What do you say?",
        "model": "“They rise together, but both follow volume: the incomplete share stays around 20% every week. Two people cost two annual salaries. Give me four weeks to switch the check on and see whether the wait falls at equal volume. Then we know whether it is the forms.”",
        "rubric": [
          "Points to volume as the third factor",
          "Names the cost of being wrong",
          "Proposes an on-off pilot with a duration"
        ],
        "pushback": {
          "lines": [
            "“Four weeks is too long. The customers are waiting.”",
            "“The relation is clear, is it not? A chart does not lie.”"
          ],
          "model": "“A temporary check without new people we can switch on tomorrow, so customers do not wait longer. The chart does not lie, but it only says both go with volume. That is why I test it before you commit salaries.”",
          "rubric": [
            "Offers a fast, cheap step",
            "Says what the chart does and does not show",
            "Links the test to the decision"
          ]
        }
      },
      "sayIt": "Explain to a sponsor in 60 seconds why two things that rise together do not prove a cause and how you do test the cause.",
      "terms": [
        {
          "term": "Third factor",
          "def": "A factor, such as volume or season, that makes two things rise at once and so creates a false relation."
        },
        {
          "term": "Regression to the mean",
          "def": "The phenomenon that after an extreme value a more ordinary one usually follows, even without action."
        },
        {
          "term": "P-value",
          "def": "The chance of a difference this large or larger by chance alone; it says nothing about size or importance."
        }
      ]
    },
    {
      "id": "pm.analyse.tollgate",
      "gist": "At the Analyse tollgate the burden of proof matches the cost of the decision; you show uncertainty honestly and ask the sponsor for five decisions.",
      "title": "Defending the analysis at the tollgate",
      "pre": [
        {
          "q": "Two proposals come out of your investigation. One: an extra check at the form, two days of work and undone in a day. Two: hiring three permanent designers, for €285,000 a year. How much evidence do you need for each proposal?",
          "options": [
            "The same for both, so that your report uses one standard throughout",
            "Little for the check, since you undo it easily; a lot for the permanent people",
            "As much as possible for both, because a wrong decision costs you trust",
            "Nothing for the check, because you may take such a small step without explaining it"
          ],
          "answer": "Little for the check, since you undo it easily; a lot for the permanent people",
          "why": "The more a mistake costs and the harder it is to undo, the more evidence you need. The check you can simply try. You do not hire permanent people for a week. For the check, too, you say why you propose it."
        }
      ],
      "parts": [
        {
          "id": "burden",
          "title": "Evidence by decision cost",
          "teach": [
            "The same analysis can lead to two decisions: a check at the form (two days of work, reversible in a day) and three permanent designers (€285,000 a year). At the tollgate the burden of proof fits what a mistake costs. The burden of proof is how much evidence you need before you may decide.",
            "A reversible step that costs little, such as the check, deserves a small pilot with a prediction: a comparison and a run chart are enough. An irreversible decision, such as three permanent designers, asks for more: a pilot with temporary people, a second opinion, sometimes a statistician."
          ],
          "why": [
            "Evidence costs time and money. For a decision you can reverse tomorrow, a lot of evidence is waste, and for a decision you cannot reverse, little evidence is a gamble.",
            "A mistake in a reversible decision is repaired with a day of work. A mistake in an irreversible decision costs a year of salaries."
          ],
          "simpler": [
            "Think of buying a new coat. You try it on and can take it back, so you need not hesitate long. You do not buy a house without an inspection, because you cannot simply reverse that.",
            "Think of a test drive against a purchase. A test drive costs an hour and cannot break anything. Buying a car without a test drive is a decision you cannot undo."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "trial",
          "title": "A pilot with temporary people",
          "teach": [
            "For an expensive decision a pilot is the cheap middle step. Say a designer costs €95,000 a year, and a temporary one costs about the same for the weeks they work. A pilot of four weeks with one temporary designer then costs 95,000 × 4/52, about €7,300. Put that next to the €95,000 a year of one permanent designer: less than 8% of a year.",
            "You learn two things from it: whether the effect follows the staffing, and how big the effect is. Only when that shows do you ask the sponsor for the permanent people. If the effect does not come, you have spent a small amount and avoided a big decision."
          ],
          "why": [
            "A pilot costs a small part of a yearly salary. That buys information for a fraction of what a wrong decision would cost.",
            "A pilot shows what happens when there is more capacity, and that is exactly the question behind the decision. That turns an assumption into a measurement."
          ],
          "simpler": [
            "Think of renting before you buy. You live in the house for a few months and notice whether you like it. It costs a small part of the purchase price and prevents a wrong purchase.",
            "Think of a temporary cook in a restaurant for a season. If you notice that guests return more often, you hire them permanently. If not, you have lost little."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "uncertainty",
          "title": "Showing uncertainty honestly",
          "teach": [
            "Say what you know (measured, with source), how sure you are, what you do not know and what would change your mind. A count with the exception works well: “The queue explains the wait in eight of ten weeks; in two weeks it does not, and we do not yet know why.”",
            "A range is more honest than a point estimate. Certainty you do not have costs you credibility as soon as a number turns out wrong. Doubt you do not have does too. False precision such as “80% certainty” sounds hard, but is rarely measured."
          ],
          "why": [
            "An exception you mention yourself shows that you looked at the data and hide nothing. If a listener finds the exception themselves, it looks concealed.",
            "A precise number gives the impression that it was measured. If it was guessed, your credibility breaks as soon as someone asks."
          ],
          "simpler": [
            "Think of a weather report that says: “Tomorrow is dry, apart from a shower around noon in the east.” That makes you trust it more than a report that only says that tomorrow is dry.",
            "Think of a doctor who says: “This works for most patients, but not for everyone.” They show what they know and what not. That is more credible than “this always works”."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "hippo",
          "title": "The HiPPO and the five decisions",
          "teach": [
            "The opinion of the highest-paid person in the room (HiPPO) often outweighs the data. Catch that: have the hypotheses and their tests written down beforehand, show the data first and ask for the opinion only then, and talk to the HiPPO in private beforehand. Their experience is your best hypothesis, so test it.",
            "What must the sponsor decide at the end of Analyse? One: which causes Improve will tackle. Two: whether scope and goal still hold. Three: what money and people Improve gets. Four: who owns the causes outside the project. Five: go on, in what form, or stop. Put those five on one page, with your recommendation. On an A3 this is the left half: the story from Define to Analyse."
          ],
          "why": [
            "People give more weight to those higher in the organisation. A test fixed beforehand moves the discussion from who speaks to what the data show.",
            "Without a fixed list a tollgate drifts to whatever is loudest. A fixed list forces every open question into one of five decisions, so nothing stays without an owner."
          ],
          "simpler": [
            "Think of a meeting where the director says first what they think. The rest nod. If you show the figures first and only then ask what they think, they test their opinion against the figures instead of drowning them out.",
            "Think of a pre-flight checklist with a fixed set of items. Because the items are fixed, nothing is skipped and the captain does not rely on memory. Five fixed decisions do the same for the sponsor."
          ],
          "example": {
            "kind": "faded",
            "text": "Your analysis gives two possible decisions. A: a mandatory drawing in the form, two days of work, reversible in a day; evidence: 22% against 50% late per channel and a small pilot. B: three permanent designers, 3 × €95,000 = €285,000 a year; evidence: in eight of ten weeks the wait follows the queue. The head of the unit says: “It is the staffing, I have known that for years. Hire three people.”",
            "ask": "What burden of proof do you ask for each decision, and what do you put to the sponsor?",
            "reveal": "A is light, reversible and cheap: the evidence is enough; you do it as a pilot with a prediction and measure for four weeks. B is expensive and irreversible: eight of ten weeks is strong, but not certain, and two weeks fell outside it. You propose a six-week pilot with two temporary designers: 2 × €95,000 × 6/52 = €21,923, about 8% of a year of the three.\n\nTo the head of the unit beforehand, in private: “Your experience is my best hypothesis; I test it against data before we commit.” On the page for the tollgate: recommendation A directly, B after the pilot, and the five decisions with the uncertainty in words (“eight of ten weeks, two deviating”)."
          },
          "ask": [
            "r2",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “We have enough evidence. Let us decide now.”",
      "recall": [
        {
          "q": "You have two proposals: making a drawing mandatory in the form (easily undone) and hiring three permanent designers (€285,000 a year). The sponsor wants you to support both equally strictly. What is the best proposal?",
          "kind": "best",
          "options": [
            "Simply try out the drawing, and use temporary designers first before you hire permanent ones",
            "Support both as strictly as possible, so that nobody criticises your report later",
            "Support both lightly, since your investigation points the same way for both",
            "Support the drawing, and leave the decision about the designers to the sponsor"
          ],
          "answer": "Simply try out the drawing, and use temporary designers first before you hire permanent ones",
          "close": "Support both as strictly as possible, so that nobody criticises your report later",
          "why": "You may try a small step that you can undo. For an expensive decision you first want to see that it works. Both strictly is well meant, and needed if the company demands the same rules for every decision, but costs weeks for a form."
        },
        {
          "q": "You want to try out for six weeks whether three extra planners help. A planner costs €78,000 a year. A temporary planner costs about the same per week as a permanent one. What does your trial cost?",
          "options": [
            "€4,500",
            "€9,000",
            "€27,000",
            "€117,000"
          ],
          "answer": "€27,000",
          "why": "One planner costs €78,000 divided by 52, so €1,500 a week. Three planners for six weeks: €27,000. €9,000 is for one planner, €4,500 is for one week. An amount like this helps the sponsor to say yes to a trial.",
          "hint": "First work out what one planner costs per week. Then think of the number of planners and weeks."
        },
        {
          "q": "Next week you present why requests are late. The design director, the most senior person in the room, already says: “It is simply a shortage of people.” How do you prevent their opinion from replacing the investigation?",
          "options": [
            "You adopt their cause and investigate it later, if someone asks for it",
            "You do not mention their idea in the presentation, so that the data speak for themselves",
            "You discuss with them beforehand how you test their idea, and start with the figures in the room",
            "You let them speak first, so that they feel heard and are open to figures afterwards"
          ],
          "answer": "You discuss with them beforehand how you test their idea, and start with the figures in the room",
          "why": "Their idea may be right, so you test it like any other. Talking beforehand prevents a surprise in the room. If they speak first, hardly anyone will dare to contradict them."
        },
        {
          "q": "For ten weeks you watched how many requests were lying there and how long they waited. In eight weeks it was as you thought: many requests and long waits, or few and short. In two weeks it was not. How do you tell the sponsor honestly and usefully?",
          "options": [
            "“More requests make work wait longer.”",
            "“I know with 80% certainty that more requests are the cause.”",
            "“There are signs that requests play a part, but more research is needed.”",
            "“It was right in eight of ten weeks. In two it was not, and I do not know why yet.”"
          ],
          "answer": "“It was right in eight of ten weeks. In two it was not, and I do not know why yet.”",
          "why": "This way the sponsor knows how strong your evidence is and what you do not know yet. “Eight of ten” is a count, not 80% certainty. If you only say that it is so, you hide two weeks. And “more research is needed” does not help them choose."
        }
      ],
      "practice": [
        {
          "q": "You have found the causes of a problem and want to start on the solutions. First you talk to the sponsor. Which decisions are theirs? Select all that apply.",
          "kind": "all",
          "options": [
            "Which causes the project will tackle",
            "Who in the team works out which step tomorrow",
            "Who gets the blame for the problem",
            "How much money and how many people the project gets for it",
            "Whether the project goes on, changes or stops"
          ],
          "answers": [
            "Which causes the project will tackle",
            "How much money and how many people the project gets for it",
            "Whether the project goes on, changes or stops"
          ],
          "why": "The sponsor decides on direction, money and going on. Who does what tomorrow you arrange with the team. Looking for someone to blame solves nothing and makes people hide mistakes."
        },
        {
          "q": "You prepare a talk with the sponsor: you show what the cause of a problem is and ask for a decision. Match each term to what it means.",
          "kind": "match",
          "pairs": [
            [
              "Burden of proof",
              "How much you have to show: more if a wrong decision is expensive"
            ],
            [
              "HiPPO",
              "The opinion of the highest-paid person in the room"
            ],
            [
              "Left half of the A3",
              "The story so far on one sheet: situation, goal and cause"
            ],
            [
              "Pilot with a prediction",
              "Trying out a small step, and saying beforehand what you expect"
            ]
          ],
          "why": "The higher the burden of proof, the more a trial beforehand helps you. A HiPPO (highest paid person’s opinion) can drown out an investigation. An A3 with the whole story on the left keeps the talk to the facts."
        }
      ],
      "situation": {
        "scene": "The Analyse tollgate is tomorrow. The sponsor emails: “Put only the good news on the page, the steering group does not want to hear doubt.” You have two deviating weeks and a cause outside your scope.",
        "ask": "What do you answer?",
        "model": "“I put the recommendations first, clear and short. The two deviating weeks and the cause outside our scope go on one line below, so that nobody later says we knew. If the steering group balks at doubt, it cannot trust this decision. Shall we read the wording together?”",
        "rubric": [
          "Starts with the recommendations",
          "Keeps the uncertainty visible, in one line",
          "Offers to read the wording together"
        ],
        "pushback": {
          "lines": [
            "“Doubt confuses the steering group and we lose momentum.”",
            "“If you do not mention it, it does not come up. Why make yourself vulnerable?”"
          ],
          "model": "“One line confuses nobody, and a surprise later costs more momentum than doubt now. I am not making myself vulnerable but reliable: the steering group then knows where we are sure and where we are still testing.”",
          "rubric": [
            "Weighs honesty against momentum",
            "Names the cost of a surprise later",
            "Chooses reliability"
          ]
        }
      },
      "sayIt": "Explain to a sponsor in 60 seconds how much evidence you ask per decision and why you show uncertainty in words.",
      "terms": [
        {
          "term": "Burden of proof",
          "def": "The evidence you ask for a decision; larger if the decision is expensive or irreversible."
        },
        {
          "term": "HiPPO",
          "def": "The opinion of the highest-paid person in the room, which often weighs more than data."
        },
        {
          "term": "Left half",
          "def": "The story from Define to Analyse on one sheet: background, current condition, goal and cause analysis."
        }
      ]
    },
    {
      "id": "pm.analyse.valueadd",
      "gist": "Sort each step of the map: value-adding, necessary but not value-adding, or waste from the eight of Measure.",
      "title": "Value-adding or not",
      "pre": [
        {
          "q": "You look at all the steps a request goes through, from arrival to done. Some steps give the customer something, others do not. How do you recognise a step that adds value?",
          "options": [
            "The step takes long, since most work goes into the heavy steps",
            "The customer would pay for it, something changes and it goes right first time",
            "The employee finds the step important, since they know the work best",
            "The step is in the procedure, since people once thought carefully about that"
          ],
          "answer": "The customer would pay for it, something changes and it goes right first time",
          "why": "You look at value through the eyes of the customer. A long step, a step from the procedure or a step a colleague finds important can still give the customer nothing, such as checking something twice."
        }
      ],
      "parts": [
        {
          "id": "classes",
          "title": "Three classes for every step",
          "teach": [
            "In DMAIC, Analyse also asks the process itself where the time goes. Take each step of the map from Measure and sort it into one of three classes. Value-adding (VA): the customer would pay for it, the step changes the item or service and it goes right the first time. Necessary but not value-adding: the customer would not pay, but it is required, by law, safety or contract. Waste: the rest, such as waiting, rework or overprocessing, traced back to the eight wastes from Measure.",
            "Ask three questions per step. Would the customer pay for it if they saw it? Does it change the item? Does it go right the first time? Three yes answers is value-adding. “No, but it is required” is necessary. “No” is waste: name which of the eight. Do it with the people who do the work, not at a desk. The sorting is a judgement, so discuss it; the outcome is a conversation, not a measurement."
          ],
          "why": [
            "The customer pays for what changes their request, so that is where the definition starts. What they do not see or want costs time without giving them anything.",
            "Whoever does the work knows what a step does in practice and why it exists. A sorting made at a desk misses that, and then nobody feels they own it."
          ],
          "simpler": [
            "Think of a restaurant visit. The guest pays for the food. The washing up has to happen because hygiene demands it, but nobody pays for it. A plate that has to be made again because it failed is pure waste.",
            "Think of clearing out an attic with the whole family. Together you decide what is kept, what has to stay and what can go. Everyone knows the things from their own corner, so the choices are right and shared."
          ],
          "model": {
            "id": "pm.analyse.valueadd.classes",
            "after": 1
          },
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "calc",
          "title": "How much of the time counts",
          "teach": [
            "Calculate. Process time is the hours of the work itself; lead time is the time from request to finished, waiting included. Add up the hours of each class and divide by the process time: that is the share of the work. Divide by the lead time too: that share of the time is called flow efficiency, and in offices it is often only a few percent. Keep both numbers side by side: a high share of the work and a small share of the time say different things."
          ],
          "why": [
            "The work itself is only a part of the time a request is under way. Two denominators tell two stories: how useful the work is, and how little of the time is spent on it."
          ],
          "simpler": [
            "Think of a trip from home to a holiday destination. The driving itself is only a small part of the whole day, because you also stand in traffic and wait at the border. If you count only the driving, the trip seems much shorter than it felt."
          ],
          "pictures": [
            {
              "id": "pm.analyse.valueadd.strip",
              "alt": "Flow of the seven steps of a request, each with its class and time: waste, value-adding or necessary."
            }
          ],
          "example": {
            "kind": "worked",
            "text": "You sort the map of a request at the grid operator with the people who do the work. Receive and log: waste, 0.25 hours (typing the same data again is overprocessing). Check completeness: waste, 0.5 hours (inspection because 3 of 10 requests are incomplete). Design the connection: value-adding, 1.5 hours. Write the quote: necessary, 0.5 hours (the operator must give a price). Customer accepts: necessary, 0.25 hours. Schedule the crew: necessary, 0.25 hours. Confirm the date: necessary, 0.25 hours.\n\nOf the 3.5 hours, 1.5 hours is value-adding (43%), 1.25 hours necessary (36%) and 0.75 hours waste (21%). Of the 72 hours of lead time, 1.5 hours is value-adding: 2.1%."
          },
          "ask": [
            "r0",
            "r1",
            "c1"
          ]
        },
        {
          "id": "care",
          "title": "Two traps when sorting",
          "teach": [
            "Mind two things. Waste sits in the design of the step, not in the person: say what is in the way, not who does it. And necessary is not forever: ask whether the owner can change the requirement. A check that exists because there are errors is waste that you can drop only when the cause of the errors is gone; until then it stays."
          ],
          "why": [
            "A step is rarely pointless for no reason; it is usually an answer to an error or a requirement. If you remove it without the cause, the problem comes back."
          ],
          "simpler": [
            "Think of a bucket under a leaking roof. The bucket is really waste, but you remove it only when the roof is repaired. First the cause, and only then away with what catches the result."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What you hear on projects: “Every step is needed, otherwise it would not be there.”",
      "recall": [
        {
          "q": "An insurer takes 56 hours for a claim. In that time people really work on it for 8 hours. Of that work, 2.8 hours really give the customer something: that adds value. What share of the work adds value?",
          "options": [
            "5%",
            "35%",
            "54%",
            "65%"
          ],
          "answer": "35%",
          "why": "The question is about the work, so you divide by 8 hours: 2.8 ÷ 8 = 35%. The rest of the work is, for example, checking or retyping. If you divide by the whole 56 hours, you get 5% and include the waiting.",
          "hint": "There are two times in the question. Check which of the two you have to divide by."
        },
        {
          "q": "A request is done after 72 hours. In that time there is 1.5 hours of work that really gives the customer something. What share of the 72 hours is that?",
          "options": [
            "0.2%",
            "2.1%",
            "21%",
            "43%"
          ],
          "answer": "2.1%",
          "why": "1.5 ÷ 72 is about 0.021, so 2.1%. Such a small number is quite normal: most of the time a request lies waiting. That is why less waiting usually brings more than working faster."
        },
        {
          "q": "You divide the steps of a process into kinds: value for the customer, necessary or waste. Every new power connection needs a safety check of half an hour, because the law requires it. The customer does not pay for it separately. Which kind is this?",
          "options": [
            "Value for the customer, since it makes their connection safer",
            "Waste, since the customer does not pay for it and it takes time",
            "Necessary, since the law requires the check for every connection",
            "Waiting time, since the connection stands still during the check"
          ],
          "answer": "Necessary, since the law requires the check for every connection",
          "why": "You may not drop the step, so it is not waste. The customer does not choose it either, so in this division it is not value. What you can do: make sure the check goes smoothly and right the first time."
        },
        {
          "q": "An employee checks every day whether requests are complete. In 30% something is missing. The check adds nothing for the customer: if requests came in complete, it would not be needed. What do you do with it?",
          "options": [
            "First make sure that requests come in complete, and then drop the check",
            "Keep the check as it is, since without it errors end up at design",
            "Extend the check, since that way you find the last errors too",
            "Drop the check now, so that the customer waits a day less at once"
          ],
          "answer": "First make sure that requests come in complete, and then drop the check",
          "why": "Such a check is waste that arises somewhere else. If you drop it now, the errors go on to design and repair costs more. So remove the cause first, for example with a better form."
        }
      ],
      "practice": [
        {
          "q": "You look at a process step by step and want to know which steps add value for the customer. Which questions do you ask at each step? Select all that apply.",
          "kind": "all",
          "options": [
            "Would the customer want to pay for this?",
            "Is this step in our procedure?",
            "Does this step really change something about the product or service?",
            "Does this step go right the first time?",
            "Does the employee find this step important?"
          ],
          "answers": [
            "Would the customer want to pay for this?",
            "Does this step really change something about the product or service?",
            "Does this step go right the first time?"
          ],
          "why": "Only if the answer to these three questions is yes does a step add value. A step can be in the procedure or seem important and still give the customer nothing, such as an extra signature."
        },
        {
          "q": "You look at a request step by step: what does the customer get out of it, and how long does it all take? Match each term to what it means.",
          "kind": "match",
          "pairs": [
            [
              "Value-adding",
              "The customer would pay for it and it goes right the first time"
            ],
            [
              "Necessary but not value-adding",
              "The customer does not pay for it, but law or contract demands it"
            ],
            [
              "Waste",
              "Not needed by the customer and not required"
            ],
            [
              "Lead time",
              "The time from request to finished, waiting included"
            ]
          ],
          "why": "For a step, first ask whether the customer would pay for it. If not, ask whether a law or contract demands it. If the answer is no twice, it is waste and the step can go. Lead time is not about one step but about the whole request, from start to finish."
        }
      ],
      "situation": {
        "scene": "You sort the map with the planners. The planner of step 1 says: “My step is waste, says your list? I have done this for twenty years. Do you want me to quit?”",
        "ask": "What do you say?",
        "model": "“No, it is not about you. The step, typing the same data again, takes time the customer notices nothing of; that sits in the design of the process. Your work stays needed. I want to look with you at how we remove the typing so that you keep time for what the customer does value.”",
        "rubric": [
          "Separates the step from the person",
          "Says what the customer does not notice",
          "Offers to improve together"
        ],
        "pushback": {
          "lines": [
            "“But my step is needed, otherwise we have no file.”",
            "“You only measure what the customer sees. The internal work then does not count.”"
          ],
          "model": "“The file is needed, the typing is not: if the data go straight from the form into the system, the file stays. And internal work counts: it is necessary if it is required. We drop nothing without asking what makes it necessary.”",
          "rubric": [
            "Separates file from typing",
            "Acknowledges necessary internal work",
            "Promises to ask before dropping"
          ]
        }
      },
      "sayIt": "Explain to a planner in 60 seconds how you sort a step as value-adding, necessary or waste, without it being about the person.",
      "terms": [
        {
          "term": "Value-adding",
          "def": "A step the customer would pay for, that changes the item or service and goes right the first time."
        },
        {
          "term": "Necessary but not value-adding",
          "def": "A step the customer would not pay for but that is required by law, safety or contract."
        }
      ]
    },
    {
      "id": "pm.analyse.waiting",
      "gist": "Work waits where it arrives faster than it leaves or until a batch is full; a WIP cap alone moves the wait.",
      "title": "Where the work waits",
      "pre": [
        {
          "q": "Customers send in requests all week. The design department picks them up on Monday, once a week. Many requests lie still for days before anyone starts on them. What explains that best?",
          "options": [
            "The process has many steps, and between the steps some time is lost",
            "The design department does not feel like new requests and puts them off",
            "The customer responds too slowly, so the request lies still until they answer",
            "The requests are saved up: one that arrives on Tuesday waits almost a week"
          ],
          "answer": "The requests are saved up: one that arrives on Tuesday waits almost a week",
          "why": "Saving up work and passing it on in one go is called batching. On average a request then waits half a week, even if everyone works hard. If you pick up requests every day, almost all of that waiting disappears."
        }
      ],
      "parts": [
        {
          "id": "mostly",
          "title": "Lead time is mostly waiting",
          "teach": [
            "Lead time is the time from request to finished, waiting included. Process time is only the work itself. In the map of seven steps from Measure, the lead time is 72 hours and the process time 3.5 hours. That leaves 68.5 hours of waiting: 95% of the lead time. So the process works only a small part of the time; the rest it lies still."
          ],
          "why": [
            "A request is processed only a small part of the time and lies still the rest. Cutting the waiting therefore gains much more than doing the work itself faster."
          ],
          "simpler": [
            "Think of a parcel sent by post. On the way it is only briefly sorted and delivered, and most days it sits in a depot or a van. The journey is long because of the waiting, not because of the work."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "rank",
          "title": "Where does it wait longest",
          "teach": [
            "Put the waits per step in a row and rank them from large to small, as in a pareto (the chart with the biggest cause first): 28.8 hours before design, 16 hours before the check, and the other four together 23.7 hours. The two largest, 44.8 hours, are 65% of the waiting. Start there."
          ],
          "why": [
            "Waits differ a lot in size, and the time you win is the wait you remove. One change at a large wait removes many hours, while the same effort at a small wait removes few."
          ],
          "simpler": [
            "Think of a house move with a full car. You take the biggest cupboards first, not the small boxes. That way the car is emptied fastest, and the small things you keep for the end."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "batch",
          "title": "Queues and batches",
          "teach": [
            "Work waits for two reasons: it arrives faster than it leaves, or it is held until a batch is full. A batch is a group of work that is passed on together. Each hand-off is a queue: the work lies with one person and waits until the next is ready. More hand-offs mean more queues. At each large wait, look at two things: how the work is handed over and whether the next step has enough capacity.",
            "Batching is simple arithmetic. If requests arrive evenly and design picks them up once a week, a request waits on average half of five working days: 2.5 days, 20 hours. With a daily hand-off it is half a day, 4 hours. So in a wait of 28.8 hours, 20 hours is batch; the other 8.8 hours is a real queue. A daily hand-off saves 16 hours."
          ],
          "why": [
            "Work that arrives faster than it leaves builds up. Work that waits for a group lies still while the next step may already be free.",
            "With a fixed hand-off day, requests arrive spread over the week. Whoever comes just before waits briefly, whoever comes just after waits the whole week, so on average half."
          ],
          "simpler": [
            "Think of a car wash with a line of cars. The cars stand still, not because washing takes long, but because only one can go in at a time. A queue forms where work arrives faster than it can leave.",
            "Think of a bus that runs once a day. Whoever arrives just after it leaves waits all day, whoever arrives just before it waits hardly at all. On average everyone waits half of the time in between."
          ],
          "example": {
            "kind": "worked",
            "text": "In the map of seven steps the wait before design is 28.8 hours: the 3.6 days from Measure, converted to hours of eight a day, 3.6 × 8 = 28.8. Design picks up requests on Monday. A weekly hand-off gives 2.5 days or 20 hours of batch waiting; the other 8.8 hours is queue.\n\nA daily hand-off leaves on average 4 hours of batch waiting: 8.8 + 4 = 12.8 hours. That is 16 hours less and the lead time goes from 72 to 56 hours, 7 days. It costs an agreement, no people."
          },
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "cap",
          "title": "A cap moves the queue",
          "teach": [
            "A cap on work in progress (a WIP cap) alone moves the wait. Little’s law says: lead time = work in progress divided by throughput, the number of requests finished per week. For family C (a group of similar requests): 120 open requests and 30 a week is 4 weeks. Cap design at 60 open requests with throughput staying at 30, and the other 60 wait before the cap: the customer still waits 4 weeks.",
            "A cap makes the queue visible and forces a choice. The lead time falls only when throughput rises or the inflow falls."
          ],
          "why": [
            "Little’s law says that the wait follows from how much is open and how much is finished per week. If you move work to before the cap, it stays open and nothing changes for the customer.",
            "A cap does not change how much comes in or gets finished. Only those two set the total wait."
          ],
          "simpler": [
            "Think of a shop with a few tills. The queue stands outside or inside, but the customers wait just as long, because the tills serve the same number of people. Only when a till is added or fewer customers arrive does the wait get shorter.",
            "Think of a bath filling while the drain works slowly. A barrier in the bath does not remove the water, it just stands on another side. Only a faster drain or a smaller tap helps."
          ],
          "ask": [
            "r2"
          ]
        }
      ],
      "said": "What you hear on projects: “Put a cap on the number of open requests, then the lead time is shorter by itself.”",
      "recall": [
        {
          "q": "A permit request has a lead time of 6 working days of 8 hours. The work on it takes 12 hours. What share of the lead time is waiting?",
          "options": [
            "25%",
            "33%",
            "75%",
            "92%"
          ],
          "answer": "75%",
          "why": "6 days are 48 working hours, so 36 are waiting: 36 ÷ 48 = 75%. 25% is the share of the work, 33% sets the work against the waiting and 92% counts days of 24 hours.",
          "hint": "Put lead time and work in the same unit first."
        },
        {
          "q": "About the same number of requests arrive every working day. The design department picks them up once a week, so every five working days. How long does a request lie waiting on average until it is picked up?",
          "options": [
            "1 working day",
            "2.5 working days",
            "4 working days",
            "5 working days"
          ],
          "answer": "2.5 working days",
          "why": "A request that is just too late waits five days, one that is just in time almost nothing. On average that is half: 2.5 working days. If you pick up every day, it becomes half a day."
        },
        {
          "q": "There are 120 requests in progress and 30 are finished every week, so a customer waits four weeks. From now on design takes on at most 60 at a time; the other 60 wait before it. Still 30 a week are finished. How long does a customer wait now?",
          "options": [
            "Two weeks, since there are now 60 requests at design",
            "Still four weeks, since together 120 are still waiting",
            "Longer than four weeks, since design works on fewer requests at a time",
            "Three weeks, since half of the requests now go faster"
          ],
          "answer": "Still four weeks, since together 120 are still waiting",
          "why": "The queue has moved, not shrunk: 120 requests at 30 a week is still four weeks. The customer only notices when more are finished per week or fewer come in. This relation is called Little’s law."
        },
        {
          "q": "A request lies still a few times on its way: 16 hours before the check, 28.8 hours before design, 6 hours before the quote, 8 hours until the customer agrees, 6 hours before scheduling and 3.7 hours before the confirmation. What do you look at first?",
          "options": [
            "Scheduling and confirming, because those last steps are quickest to improve",
            "The quote and the customer’s agreement, because the customer is involved in those",
            "The six places in the order of the process, so that you miss nothing",
            "Design and the check, because together they hold 65% of the waiting"
          ],
          "answer": "Design and the check, because together they hold 65% of the waiting",
          "why": "That is where most time can be won: 44.8 of the 68.5 hours. A small wait may be easy to solve, but the customer hardly notices it. Tackling all six at once divides your attention."
        }
      ],
      "practice": [
        {
          "q": "A request takes one hour of work, but it is ready after a week. The rest of the time it lies still somewhere. What can make work sit like that? Select all that apply.",
          "kind": "all",
          "options": [
            "Work comes in faster than it gets finished",
            "The staff work too slowly on the request",
            "The process was drawn with too few steps",
            "The customer is in no hurry for the request",
            "Colleagues save up requests and pass them on in one go"
          ],
          "answers": [
            "Work comes in faster than it gets finished",
            "Colleagues save up requests and pass them on in one go"
          ],
          "why": "If more comes in than gets finished, the pile grows. If you save up requests, the first waits for the last. Working faster hardly helps: you can take a few minutes off that one hour at most, and the week stays a week."
        },
        {
          "q": "Requests lie waiting at several places in a process. You want to know why, and you start where there is most to gain. Put the steps in the right order.",
          "kind": "order",
          "items": [
            "Write down per step how long work lies waiting before it",
            "Put those waits in order, from long to short",
            "Choose the longest or the two longest",
            "Go and see at that place why the work lies there"
          ],
          "why": "First you know where the work waits, then you choose the place that matters most, and only there do you look for the cause. If you start with causes at once, you may solve a wait that hardly matters."
        }
      ],
      "situation": {
        "scene": "The team sees the queue before design and wants a cap: “At most 20 open requests in design, then it is solved.” The design team has the same capacity as now.",
        "ask": "What do you say?",
        "model": "“A cap makes the queue visible, and that is something. But with the same capacity throughput does not go up, so the requests then wait before the cap; the customer notices nothing. Next to the cap, let us look at the weekly hand-off and the incomplete requests, because those do cost time.”",
        "rubric": [
          "Acknowledges what the cap does",
          "Explains that the wait moves",
          "Points to batch and incomplete as real causes"
        ],
        "pushback": {
          "lines": [
            "“Without a cap design is overrun. We have to start somewhere.”",
            "“The customers notice nothing if the queue moves? Then it is only my problem.”"
          ],
          "model": "“Starting with a cap is fine, as long as we say the customer does not notice it yet and we try the daily hand-off within two weeks. Then the team takes the problem out of the queue, not just out of your sight.”",
          "rubric": [
            "Accepts the cap as a start",
            "Says honestly that the customer notices nothing",
            "Plans the real measure within two weeks"
          ]
        }
      },
      "sayIt": "Explain to a team lead in 60 seconds why a cap on the number of open requests only moves the wait, and what does shorten the lead time.",
      "terms": [
        {
          "term": "Batching",
          "def": "Holding work until there is enough to hand over or process together, for example once a week."
        },
        {
          "term": "WIP cap",
          "def": "An upper limit on the number of open items in a step; it makes the queue visible but does not shorten the lead time by itself."
        },
        {
          "term": "Hand-off",
          "def": "The moment work passes from one person or department to the next, a queue every time."
        }
      ]
    },
    {
      "id": "pm.analyse.constraint",
      "gist": "You recognise the constraint in a people process by the queue before it; above 80 to 85% utilisation the waiting grows fast.",
      "title": "The constraint in a process run by people",
      "pre": [
        {
          "q": "The design department can handle 84 hours of work per week and gets 75 on average. A team member says: “Then we have 9 hours left, so nobody has to wait.” What do you answer?",
          "options": [
            "“Right: as long as less work comes in than they can handle, no queue forms.”",
            "“Right, but 9 hours left is a waste: we can give them some more work.”",
            "“They do: at one moment much more comes in than at another, and then the queue already grows.”",
            "“They do: even if the work arrives neatly spread, 75 of the 84 hours is too full.”"
          ],
          "answer": "“They do: at one moment much more comes in than at another, and then the queue already grows.”",
          "why": "75 of the 84 hours is 89% busy. Because work does not arrive neatly spread, busy weeks leave too little room to clear the queue. That is why waiting rises steeply well before 100%."
        }
      ],
      "parts": [
        {
          "id": "find",
          "title": "Finding the constraint",
          "teach": [
            "In a process run by people the constraint is the step with the least capacity relative to the demand. You recognise it by the queue before it, high utilisation and steps after it waiting for it. Capacity is people times productive hours per week; utilisation is the demand in hours divided by the capacity. Family C design (a group of similar requests): three designers with 28 productive hours give 84 hours; 30 requests a week of 2.5 hours is 75 hours; utilisation 89%."
          ],
          "why": [
            "The step with the least capacity decides how much the whole process can deliver. Everything before it piles up, and everything after it waits for what it passes on."
          ],
          "simpler": [
            "Think of a funnel in the kitchen. The narrowest part decides how much goes through per minute. Above the narrow spot the liquid waits, below it only drips."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "kingman",
          "title": "Why a queue explodes",
          "teach": [
            "Why does a queue grow well before 100% utilisation? Kingman, a researcher of queues, says it in words: the average wait grows with utilisation divided by (1 − utilisation), times the variation, times the process time. Variation is how strongly requests differ and come in waves. That first factor is 1 at 50%, 4 at 80%, 9 at 90% and 19 at 95%.",
            "From 80 to 90% the wait becomes 9 ÷ 4 = 2.25 times as long. Many people notice problems from 80 to 85%; it is a rule of thumb."
          ],
          "why": [
            "The fuller a process, the less room to absorb a peak. That is why the wait grows faster and faster as utilisation nears 100%.",
            "At 80% there is still slack to absorb a wave, at 90% hardly any. You see that difference in the factor, which more than doubles."
          ],
          "simpler": [
            "Think of a motorway. When it is half full, traffic keeps moving. When it is almost full, one brake light causes a jam that stays for a long time. The fuller it is, the less room to absorb a disturbance.",
            "Think of a diary. With a few empty hours a day, an unexpected appointment fits. If it is filled to the brim, every extra thing pushes everything on, and catching up takes long."
          ],
          "model": {
            "id": "pm.analyse.constraint.kingman",
            "after": 1
          },
          "ask": [
            "r1",
            "c1"
          ]
        },
        {
          "id": "lift",
          "title": "Three ways to more throughput",
          "teach": [
            "What do you do with the constraint? Three ways. Lift it, with Goldratt’s five focusing steps: find it, exploit it, subordinate the rest to it, elevate it, start again. Exploit it means: do not let it spend time on work that someone else can do. Remove the waste around it, such as rework that eats its time. Or reduce the variation, for example with a fast lane for standard requests. Choose on cost and speed: first waste and variation, adding capacity last, unless the demand exceeds the capacity."
          ],
          "why": [
            "An hour lost at the constraint is an hour lost for the whole process, so freeing its time through less waste and variation raises output at once. Adding capacity does the same, but costs money and takes months."
          ],
          "simpler": [
            "Think of a full sink of dishes before you buy a second dishwasher. First you take out the dirty pans that do not need the machine and load it smarter. Only if it still does not fit do you buy an extra machine."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "expert",
          "title": "One expert as the constraint",
          "teach": [
            "An exception: the constraint is one expert. Hiring takes six months. Exploit them then: take away from them everything others can do, protect their time from meetings, let only complete files reach them. Put the rest of the process at the service of their rhythm. Record their knowledge and train a second person; and acknowledge the risk that they fall ill or leave. That is elevating through training, not through recruitment."
          ],
          "why": [
            "Hiring an expert takes months, and their time decides what the process delivers. Every hour they spend on something else comes straight off the throughput."
          ],
          "simpler": [
            "Think of a surgeon in a hospital. They do not fill in the files that an assistant can do. Their time is the scarce thing, and everything around is arranged so that they can operate."
          ],
          "example": {
            "kind": "faded",
            "text": "Family B, new housing estates: 90 requests a year, lead time 120 days, every project different. All designs are signed off by one senior engineer, on average 12 hours per project. They have 1,000 productive hours a year. The sponsor wants to hire a second engineer, which takes six months: “Then we solve it.”",
            "ask": "What is the engineer’s utilisation, and what do you do in the six months?",
            "reveal": "Demand: 90 × 12 = 1,080 hours; capacity 1,000 hours. Utilisation 1,080 ÷ 1,000 = 108%: demand exceeds capacity, so the queue grows without limit, and that fits 120 days and rising. The engineer is the constraint.\n\nIn the six months you exploit them: take 2 hours of routine checks per project away from them (to the designers), which makes it 10 hours per project and 900 hours, 90%. Protect 150 hours of their year from meetings and side work: capacity 1,150, utilisation 900 ÷ 1,150 = 78%. That is still high for varying projects, so the second engineer remains needed. You train a designer as a reserve. Waiting for the recruitment lets the queue grow."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What you hear on projects: “We are at 90%, that is efficient, is it not?”",
      "recall": [
        {
          "q": "A test step has three testers with 32 productive hours each. Every week 36 jobs arrive that take 2 hours each. What is the utilisation of the step?",
          "options": [
            "38%",
            "75%",
            "133%",
            "225%"
          ],
          "answer": "75%",
          "why": "Demand is 36 × 2 = 72 hours, capacity 3 × 32 = 96 hours: 72 ÷ 96 = 75%. 38% counts jobs instead of hours, 133% divides the wrong way round and 225% forgets two of the testers.",
          "hint": "Put demand and capacity in hours per week before you compare them."
        },
        {
          "q": "A department was busy 80% of the time and is now busy 90%. The work still comes in as irregularly as before. Roughly what happens to the time that work spends waiting?",
          "options": [
            "It becomes an eighth longer, since there is an eighth more work",
            "It becomes more than twice as long, though little work was added",
            "It stays the same, as long as the department is not full",
            "It becomes 10% longer, just like the utilisation"
          ],
          "answer": "It becomes more than twice as long, though little work was added",
          "why": "The fuller a department is, the less room there is to catch up after a busy week. As a rule of thumb, divide the busy time by the free time: 80 by 20 is 4, and 90 by 10 is 9. So waiting goes from 4 to 9."
        },
        {
          "q": "All work waits for the design department, which is busy 89% of the time. One in five requests comes back because something is missing; that costs design six hours a week. An extra designer arrives only in six months. What is the best thing to do first?",
          "kind": "best",
          "options": [
            "Stop requests with something missing as soon as they come in",
            "Handle simple requests separately and faster from now on",
            "Agree that at most 20 requests may lie at design at a time",
            "Wait for the extra designer, since that really solves the shortage"
          ],
          "answer": "Stop requests with something missing as soon as they come in",
          "close": "Handle simple requests separately and faster from now on",
          "why": "This gives design six hours back within a few weeks, without extra people. Handling simple work separately helps too, and is better if little comes back but the requests differ a lot. A maximum only moves the queue."
        },
        {
          "q": "One experienced engineer is the only person who can handle a certain kind of request. They get more work than they can manage, and the work piles up. A new colleague arrives only in months. What do you do first now?",
          "options": [
            "Let the steps before them work faster, so that they have the work earlier",
            "Accept no more requests of this kind until the new colleague is there",
            "Ask them to work some overtime per week until the queue is gone",
            "Take away from them everything someone else can do, and train someone meanwhile"
          ],
          "answer": "Take away from them everything someone else can do, and train someone meanwhile",
          "why": "Their time decides how much gets done, so you use it only for work that they alone can do. Delivering faster makes their pile higher, nobody keeps up months of overtime, and refusing costs customers."
        }
      ],
      "practice": [
        {
          "q": "In a process with a number of steps, one step sets how many requests get finished per week: the constraint, or bottleneck. How do you recognise that step? Select all that apply.",
          "kind": "all",
          "options": [
            "A pile of work is waiting in front of it",
            "The people there are busy nearly all the time",
            "One request takes longer there than at the other steps",
            "The steps after it sometimes have no work",
            "There are too few hours for the work that comes in"
          ],
          "answers": [
            "A pile of work is waiting in front of it",
            "The people there are busy nearly all the time",
            "The steps after it sometimes have no work",
            "There are too few hours for the work that comes in"
          ],
          "why": "The constraint cannot keep up with the work. So the pile before it grows, the people there are busy and too little gets through to the steps after it. That one request takes long says little: with enough people such a step can handle the work well."
        },
        {
          "q": "You explain to a colleague why work piles up somewhere. Match each term to what it means.",
          "kind": "match",
          "pairs": [
            [
              "Utilisation",
              "For what part of the available time there is already work"
            ],
            [
              "Capacity",
              "How many hours of work the people can handle per week"
            ],
            [
              "Constraint",
              "The step that is least able to keep up with the work"
            ],
            [
              "Variation",
              "How irregularly work comes in and how much it differs"
            ]
          ],
          "why": "The constraint decides how much is finished per week. If utilisation is high there and variation large, the queue grows fast. So more capacity helps mainly at that one step."
        }
      ],
      "situation": {
        "scene": "The design team lead says proudly: “My team is at 90% utilisation. That is efficient.” The lead time for family C is 20 days and customers complain about waiting.",
        "ask": "What do you say?",
        "model": "“The team does its best, and 90% shows nobody sits idle. But at 90% the factor in waiting is 9 against 4 at 80%: more than twice as much waiting. Let us look at which 6 hours of rework we can take out of the team, so that it comes under 85% without anyone having to work extra.”",
        "rubric": [
          "Appreciates the team’s effort",
          "Names the figure 9 against 4",
          "Offers a way without extra work"
        ],
        "pushback": {
          "lines": [
            "“People who are not busy cost money. The board wants high utilisation.”",
            "“That formula is theory. In practice it runs fine.”"
          ],
          "model": "“Slack costs money, that is right, but waiting costs the customer days and us complaints. Let us put both numbers side by side for the board. And it is a rule of thumb: look at the queue you see now, that is the formula in practice.”",
          "rubric": [
            "Acknowledges that slack costs money",
            "Puts the cost of waiting next to it",
            "Points to the queue as evidence"
          ]
        }
      },
      "sayIt": "Explain to a team lead in 60 seconds why 90% utilisation gives a long wait and what you do about it.",
      "terms": [
        {
          "term": "Constraint",
          "def": "The step with the least capacity relative to the demand; it sets how much the whole process delivers."
        },
        {
          "term": "Utilisation",
          "def": "The demand divided by the capacity of a step, as a percentage."
        },
        {
          "term": "Five focusing steps",
          "def": "Goldratt’s sequence for a constraint: identify, exploit, subordinate the rest, elevate, repeat."
        }
      ]
    },
    {
      "id": "pm.analyse.future",
      "gist": "Improve takes a few big moves that touch the whole stream; spare capacity costs money and buys lead time, and the case is updated first.",
      "title": "From analysis to the future state",
      "pre": [
        {
          "q": "Work piles up before the design department: of the whole process it can handle the least. A later step, scheduling technicians, can become 10% faster. What does the customer notice of that?",
          "options": [
            "Something, since a step that goes faster counts for the customer",
            "Something, but it takes until the planners are used to the new way of planning",
            "Almost nothing, since no more work comes out of design than before",
            "Almost nothing, since planners do not earn back the cost of such an improvement"
          ],
          "answer": "Almost nothing, since no more work comes out of design than before",
          "why": "The slowest step decides how much is finished per week. Planners who are faster simply wait longer for work from design afterwards. So first improve the step where the work piles up."
        }
      ],
      "parts": [
        {
          "id": "local",
          "title": "A few big moves",
          "teach": [
            "Analyse ends with the choice of what Improve will tackle. Trap: optimising locally, making a step faster that does not limit the stream. That improves a department’s figure and not the lead time. Look at the whole stream from request to delivery and choose a few big moves: a few that change the stream, instead of many small ones, because each action costs coordination and the team has limited attention.",
            "Questions for the future state, the design of how the process will run (after Rother and Shook): at what pace does the customer ask (takt, the rhythm of demand)? Where can you create continuous flow, without waiting between steps, for example by removing two hand-offs? Where do you need pull, with a signal that the next step has room, instead of push? At which single point do you schedule the work (the pacemaker)?"
          ],
          "why": [
            "If you improve a step that does not limit the stream, nothing changes for the customer. The lead time is set by where the work waits longest.",
            "Hand-offs, queues and pushing are the places where work waits. By changing the stream there you tackle the cause and not a symptom."
          ],
          "simpler": [
            "Think of a toll road with one open booth. A faster payment machine further down the street does not help: the queue is at the booth. So improve what really limits the stream.",
            "Think of a traffic circle. A roundabout lets traffic flow, where a junction with lights makes it stop again and again. The design of the crossing decides how often you have to wait."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "space",
          "title": "Spare capacity costs money",
          "teach": [
            "Spare capacity costs money and buys lead time. The design team has 75 hours of demand. At 89% utilisation (84 hours) the waiting factor, how strongly the wait rises with utilisation, is 8.3; at 80% (93.75 hours needed: 75 ÷ 0.8) it is 4: about half. That is 9.75 hours extra, 0.35 fte (full-time equivalent: one full-time employee is 1 fte) at 28 hours per fte: at €95,000 per fte about €33,000 a year. Put both numbers to the sponsor: what the slack costs and what the customer gains."
          ],
          "why": [
            "Spare capacity means extra people or hours, and those cost money. Against that, the wait falls sharply at lower utilisation, so the sponsor weighs two numbers."
          ],
          "simpler": [
            "Think of a restaurant with a few empty tables. They cost rent, but guests do not stand in a queue and keep coming back. A packed restaurant earns more per chair, but those who have to wait walk away. The owner knows both sides."
          ],
          "ask": [
            "r1",
            "r2",
            "c1"
          ]
        },
        {
          "id": "case",
          "title": "Updating the business case",
          "teach": [
            "Update the business case before Improve starts. A business case lists what Improve delivers and costs: the gain per cause (days times volume times value), the cost of Improve, the risks and the sensitivity (what happens if an assumption turns out worse). If the case no longer holds, say so now, before money is spent: an honest stop at the tollgate costs far less than a failed Improve."
          ],
          "why": [
            "After Analyse you know more than at Define: the causes and their size have been measured. So the old case probably no longer holds."
          ],
          "simpler": [
            "Think of a renovation whose quote you have revised after the builder has opened up the walls. Now you see what is really there, and the budget from before no longer fits."
          ],
          "example": {
            "kind": "faded",
            "text": "Family C has a lead time of 20 working days. Improve has 60 days of work and a maximum of €40,000 a year. Four candidates: 1. Check and mandatory drawing at intake: 10 days of work, lead time about 1.0 day shorter. 2. Daily instead of weekly hand-off to design: 3 days of work, 2.0 days shorter. 3. Crew planning 10% faster: 30 days of work, 0.2 day shorter. 4. 0.35 fte extra design: €33,000 a year, 0.6 day shorter.",
            "ask": "What do you recommend Improve does, and what do you put in the updated business case?",
            "reveal": "Choose 2 and 1: together 13 days of work, no recurring costs, and from 20 to 17 days, 3.0 days shorter. Those two big moves change the stream. Candidate 3 is local optimisation: crew planning lies after the constraint, and costs 30 days for 0.2 day. Keep candidate 4 as a next step: €33,000 a year for 0.6 day.\n\nIn the business case: lead time from 20 to 17 days for 13 days of work (of the 60), with the assumptions (effects per measure are estimates, measured in the pilot) and the sensitivity: if measure 1 delivers only 0.5 day, it is 17.5 days. Candidate 4 goes in as an option with its cost, for decision."
          },
          "ask": [
            "r0"
          ]
        }
      ],
      "said": "What you hear on projects: “Tackle everything, every improvement counts.”",
      "recall": [
        {
          "q": "Customers wait too long for their request. Your team may spend 60 working days and €40,000 a year on that. Which proposal is the best one to carry out first?",
          "kind": "best",
          "options": [
            "Four improvements at once: 43 working days and €33,000, and customers wait 3.8 days less",
            "Pass on work daily and check forms: 13 working days, 3 days less waiting",
            "An extra designer, because most work lies there: €33,000 a year, 0.6 day less waiting",
            "Check forms and faster scheduling: 40 working days, 1.2 days less waiting"
          ],
          "answer": "Pass on work daily and check forms: 13 working days, 3 days less waiting",
          "close": "An extra designer, because most work lies there: €33,000 a year, 0.6 day less waiting",
          "why": "With 13 days of work you already get 3 of the 3.8 days. The other improvements cost a lot and add little. The extra designer is a good next step if work still waits for design after that."
        },
        {
          "q": "A desk has 60 hours of demand a week and 68 hours of capacity. You want it to run at 75% utilisation. How many extra hours of capacity does that take?",
          "options": [
            "12 hours",
            "17 hours",
            "20 hours",
            "80 hours"
          ],
          "answer": "12 hours",
          "why": "60 ÷ 0.75 = 80 hours are needed and 68 are there, so 12 extra. 80 is the total, 20 counts from the demand instead of the capacity and 17 adds 25% of the current capacity.",
          "hint": "Find the capacity that fits the target, then compare it with what is there."
        },
        {
          "q": "The board wants people to be busy 95% of their time. You want to plan the design department at 80%, so that work spends less time waiting. That costs about €33,000 a year in extra hours. How do you bring this to the sponsor?",
          "options": [
            "“For €33,000 a year, work waits only half as long. Is that worth it?”",
            "“Utilisation is a bad measure. Let us abolish it altogether.”",
            "“95% cannot work. The board must lower the norm to 80%.”",
            "“I will plan design at 80% from now on, and we stop measuring utilisation.”"
          ],
          "answer": "“For €33,000 a year, work waits only half as long. Is that worth it?”",
          "why": "You show what it costs and what it brings, and the sponsor chooses. The other three demand something or take the decision themselves, while the sponsor and the board decide on money and norms."
        },
        {
          "q": "All work in a process piles up before the design department: that is the slowest link. Which proposal only makes one department faster, without the customer noticing anything?",
          "options": [
            "Stop incomplete requests before they reach design",
            "Make the scheduling of technicians 10% faster, a step after design",
            "Pass on the work to design daily instead of once a week",
            "Let simple requests go through design separately and faster"
          ],
          "answer": "Make the scheduling of technicians 10% faster, a step after design",
          "why": "Making a step after the slowest link faster brings no extra output: no more comes out of design. That is called local optimisation. The other three make sure that design wastes less or that work lies there less long."
        }
      ],
      "practice": [
        {
          "q": "You design a new process. Requests must move along smoothly, at the pace at which customers send them in, without lying around. Which questions help you with that? Select all that apply.",
          "kind": "all",
          "options": [
            "How many requests do customers send in per week?",
            "Which department is most eager to improve?",
            "Which step can we make faster most easily?",
            "Which steps can follow each other directly, without waiting in between?",
            "Where should a step start only when the next one asks for work?"
          ],
          "answers": [
            "How many requests do customers send in per week?",
            "Which steps can follow each other directly, without waiting in between?",
            "Where should a step start only when the next one asks for work?"
          ],
          "why": "If 40 requests come in per week, every step has to be able to handle 40. If you make one step faster, the work waits at the next one. And that a department is keen doesn’t mean the waiting is there."
        },
        {
          "q": "The design department is too full, and so work lies waiting. You want to propose extra people to the sponsor, so that it is only 80% busy. How do you prepare that? Put the steps in the right order.",
          "kind": "order",
          "items": [
            "Work out how many extra hours you need to get to 80%",
            "Work out what those hours cost per year",
            "Put next to that cost how much less time work spends waiting",
            "Put the cost and the gain to the sponsor together"
          ],
          "why": "Without the hours you cannot work out the cost. And with only the cost the sponsor cannot choose: they also have to see next to it what it brings the customer."
        }
      ],
      "situation": {
        "scene": "The team has twelve improvement ideas for Improve. The sponsor says: “Anything that shortens the lead time is allowed. Do them all.” You have 60 days of work and one project team of four people.",
        "ask": "What do you say?",
        "model": "“We cannot do them all: twelve ideas in 60 days means five days per idea and no attention for the questions that come with them. I propose two big moves that change the stream at the constraint, with 13 days of work and 3 days shorter. I keep the rest on a list, and we decide after the pilot.”",
        "rubric": [
          "Calculates the effort per idea",
          "Proposes two big moves with a figure",
          "Keeps the rest visible on a list"
        ],
        "pushback": {
          "lines": [
            "“If we do only two, the board will think we do too little.”",
            "“The planners’ idea is not among the two. Then they will drop out.”"
          ],
          "model": "“We show the board that the lead time falls by 3 of the 20 days: that is a shorter process, not a smaller project. And the planners’ idea gets a place on the list, with a reason and a date on which we look at it again.”",
          "rubric": [
            "Translates two moves into a result",
            "Gives the planners’ idea a place and a reason",
            "Names a date to revisit"
          ]
        }
      },
      "sayIt": "Explain to a sponsor in 60 seconds why Improve chooses two big moves instead of twelve small ones, and what slack in capacity costs.",
      "terms": [
        {
          "term": "Optimising locally",
          "def": "Making a step faster that does not limit the stream, so a local figure improves and the lead time does not."
        },
        {
          "term": "Future state",
          "def": "The design of how the process will run after Improve, with pace, flow, pull and a place to schedule."
        },
        {
          "term": "Pull",
          "def": "Starting work only when the next step has room and signals it, instead of pushing it on."
        }
      ]
    }
  ]
};
