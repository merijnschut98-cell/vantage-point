// pm.stuck (English): when you are stuck: diagnosis, when you don’t know, resistance and politics, restarting and the sponsor. Four topics, four levels each.
export default {
  "lessons": [
    {
      "id": "pm.stuck.diagnose",
      "gist": "Being stuck comes in four kinds: unclear goal, unclear way, people and capacity; usually start at the first “no” on the four questions.",
      "title": "Naming the problem",
      "pre": [
        {
          "q": "The goal is clear and you ask about the actions every week. Yet they slip for everyone on the team, by about the same amount. What is the most likely cause?",
          "options": [
            "Resistance to the change",
            "Too little pressure from the sponsor",
            "People don’t have the hours",
            "A weak project lead"
          ],
          "answer": "People don’t have the hours",
          "why": "When everyone slips evenly, it is usually capacity: too few hours for the work. Resistance shows up in some people, not all, and more pressure does not free up hours."
        }
      ],
      "parts": [
        {
          "id": "kinds",
          "title": "Four kinds, four questions",
          "teach": [
            "Stuck projects feel the same from the inside: nothing moves. But there are four kinds of stuck, each with its own fix.\n\nUnclear goal: people disagree on what success is. Unclear way: the goal is clear, nobody knows how. People problem: someone whose yes you need isn’t giving it. Capacity problem: everyone agrees, nobody has the time.",
            "The quick diagnostic, four questions.\n\nWould the sponsor, the manager who owns the project, and the team each write the same goal in one sentence? Do we know the next three steps? Is there someone whose support we need and don’t have? Do people actually have the hours in their week?\n\nThe first “no” is usually where you start."
          ],
          "why": [
            "A project only moves when four things hold: the goal, the way there, the people who cooperate and the time to do it. If one fails everything stops, but each cause needs a different fix.",
            "The questions follow the chain: without a clear goal a plan makes no sense, and without a plan nobody has a task. That is why the first “no” is where the project really breaks."
          ],
          "simpler": [
            "Think of a car that will not start. It could be an empty tank, a lost key, a broken engine or nobody who can drive. It all feels the same: the car does not go. But each cause needs its own repair.",
            "Think of a pilot who goes through a checklist before take-off: fuel, route, crew, weight. As soon as an item is not in order, the pilot stops there and fixes it. Carrying on down the list makes no sense."
          ],
          "model": {"id": "pm.stuck.diagnose.kinds", "after": 1},
          "ask": [
            "r4"
          ]
        },
        {
          "id": "signs",
          "title": "Recognise it by the signs",
          "teach": [
            "Symptoms help.\n\nUnclear goal: long debates about solutions, the sponsor changing direction, every design workshop reopening the last. Unclear way: analysis loops, waiting for more data. People: one person’s actions slip, silence in meetings, “we’ll see”. Capacity: everyone slips, meetings get cancelled, the project lives in the evening hours."
          ],
          "why": [
            "Each kind leaves a different trace, because the cause sits in a different place. Without a goal everyone debates, without a way everyone goes in circles, without support one person stalls, and without time everyone slips."
          ],
          "simpler": [
            "Think of a family doctor who listens to complaints. A headache, a fever and tiredness each point to a different cause. Whoever recognises the complaint does not need to treat blindly but can help in a targeted way."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "fixes",
          "title": "Each kind has its own fix",
          "teach": [
            "Fixes differ. Goal: back to the sponsor to choose. Way: a small experiment or an expert. People: a one-on-one conversation. Capacity: a trade-off by the sponsor, deciding what gets less time so this gets more.\n\nThe classic mistake is treating a goal problem as a people problem and pushing harder. Often two kinds are mixed; start with the one earliest in the chain: goal, way, people, capacity."
          ],
          "why": [
            "A fix only works on the kind it was made for. Pushing harder on an unclear goal gives more arguing, and extra hours on an unclear way give more circles. So you start at the earliest link."
          ],
          "simpler": [
            "Think of a blocked sink. If you call someone to fix a dripping tap, the sink stays blocked. You must know what is wrong before you pick the tool."
          ],
          "example": {
            "kind": "worked",
            "text": "Week 7 at a grid operator. You are designing a readiness check: a check that a planned job has everything it needs before it is released, meaning handed to a field crew. This is the third design workshop.\n\nThe head of planning wants a strict check that blocks any job without material and a confirmed switching plan, the step-by-step plan for safely switching grid parts off and on. The head of execution wants a light check, because “strict means releasing even later”. The sponsor said at the start: “Just make it work.” The team is getting tired.\n\nThis looks like a design debate about a strict or a light check, but the goal is unclear. Strict serves “fewer cancellations”, light serves “faster release”. Another workshop won’t settle that.\n\nWrite one page with both goals and what each design does to cancellations and release time. Ask the sponsor to choose, or to set a target for both: for example cancellations under 8% while release takes no more than 2 days longer. Tell the heads of planning and execution beforehand. Then design against that target.",
            "split": "This looks"
          },
          "ask": [
            "r1",
            "r2",
            "c1"
          ]
        },
        {
          "id": "early",
          "title": "Seeing it early",
          "teach": [
            "Notice it early. A useful signal: you have been “about to” do the same thing for two weeks. Seeing it in week 3 instead of week 9 is the skill.\n\nWhat experts argue about: some say almost every stuck project is a people problem in disguise; others warn that calling it “resistance” blames people for a decision nobody took. A sharp question: “Which decision is nobody taking?”"
          ],
          "why": [
            "People get used to standstill: the longer something lasts, the more normal it feels. A fixed signal, such as an action you keep postponing, breaks through that and shows that something is holding you back that has no name yet."
          ],
          "simpler": [
            "Think of a crack in a wall that slowly gets wider. Because the change is small, everyone gets used to it. Only when the door sticks does it show. Whoever measures the crack now and then sees it sooner."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What you hear in projects: “We’ve discussed this three times now. Can’t we just pick something?”",
      "recall": [
        {
          "q": "Each time the team presents a result, someone says it was really about something else. Which kind of stuck fits best?",
          "options": [
            "Unclear goal",
            "Capacity problem",
            "People problem",
            "Unclear way"
          ],
          "answer": "Unclear goal",
          "why": "When nobody pictures the same success, every result can be contested again."
        },
        {
          "q": "The goal and the next steps are clear, but one key manager keeps missing their actions and stays silent. What is the right first move?",
          "options": [
            "Escalate it to the sponsor right away",
            "Run another team workshop on it",
            "A one-on-one conversation with them",
            "Re-plan the whole project"
          ],
          "answer": "A one-on-one conversation with them",
          "why": "A people problem is solved in a personal conversation, not in a group or a plan."
        },
        {
          "q": "In a project nobody knows exactly what it has to deliver. The team also has too few hours for it. You cannot solve it all at once. Where do you start?",
          "options": [
            "With the hours, because those are the easiest to arrange",
            "With both at once, divided over the people in the team",
            "With whichever of the two the sponsor prefers",
            "With the goal, because that shows how many hours you need"
          ],
          "answer": "With the goal, because that shows how many hours you need",
          "why": "Without a goal you do not know which work is needed, and so not how many hours either. If the team gets more time now, it goes to work that may not be needed. Once the goal is clear, some work may drop out."
        },
        {
          "q": "Your project is not getting anywhere and you wonder whether that is down to you. What tells you early that you yourself are stuck?",
          "options": [
            "For two weeks you’ve been “about to” call the sponsor",
            "You spend whole days in meetings about the project",
            "The team asks questions you cannot answer yet",
            "A team member disagrees with your approach"
          ],
          "answer": "For two weeks you’ve been “about to” call the sponsor",
          "why": "If you keep putting off the same thing, something is holding you back: perhaps you dread the talk or don’t know how to start. See that early, and you can ask for help. Full days, open questions and a team member who sees it differently are part of the job."
        },
        {
          "q": "You ask the team to write the goal in one sentence and everyone writes the same. Then you ask for the next three steps and nobody can name them. What is your diagnosis?",
          "options": [
            "Unclear goal: no steps have been thought of",
            "Unclear way: the goal is clear, the route is not",
            "People problem: someone holds the steps back",
            "Capacity problem: the team has no hours for steps"
          ],
          "answer": "Unclear way: the goal is clear, the route is not",
          "why": "The first “no” is at the steps, not at the goal, because that goal is shared. So the way is missing."
        }
      ],
      "practice": [
        {
          "q": "A project can be stuck for four reasons. Match each signal to the reason that fits it best.",
          "kind": "match",
          "pairs": [
            [
              "Every discussion ends with a new proposal instead of a choice",
              "The team does not know what it wants to achieve"
            ],
            [
              "The team waits for more figures before taking a step",
              "The team does not know how to go on"
            ],
            [
              "A manager says “we’ll see” and does nothing",
              "Someone who is needed does not cooperate"
            ],
            [
              "Everyone agrees, but the diaries are full",
              "There are too few hours for the work"
            ]
          ],
          "why": "Without a goal you cannot choose a proposal, so new ones keep coming. If you do not know the next step, you ask for more figures. An evasive manager is one person. And if everyone agrees, the only thing missing is time."
        },
        {
          "q": "A project is stuck on four things at once: the goal is unclear, nobody knows how, people do not join in and nobody has time. You always start with what you need in order to solve the next one. In which order?",
          "kind": "order",
          "items": [
            "Unclear goal",
            "Unclear way",
            "People problem",
            "Capacity problem"
          ],
          "why": "Each kind builds on the one before: without a clear goal every way is pointless, without a way you do not know whose yes you need, and only once people join in do you know how much time you need from whom."
        }
      ],
      "situation": {
        "scene": "You’re at a packaging plant, week 6. You feel the project is stuck but can’t say why. Your manager asks: “So what’s going on there?”",
        "ask": "How do you work out and explain what’s wrong?",
        "model": "I’d run the four questions honestly. Say the goal is clear, the next steps are known, the operations manager supports it, but actions slip across the whole team. Then I’d say: “I think it’s capacity. Everyone agreed to four hours a week, but nobody has them. I want to ask the sponsor to choose: free up the hours, or slow the plan down.”",
        "rubric": [
          "Uses a structured check instead of a vague feeling",
          "Names one kind of stuck, backed by symptoms",
          "Links it to the matching fix and who needs to act"
        ],
        "pushback": {
          "lines": [
            "“‘It feels stuck’ isn’t something I can do anything with. Give me facts.”",
            "“Maybe you’re overthinking it. Keep going for a few weeks and see.”"
          ],
          "model": "“Fair, a feeling isn’t enough. Facts: nine of the twelve actions due in the last three weeks slipped, spread across the whole team, and most people say they get about one of their four promised hours. Waiting won’t create hours. I’ll ask the sponsor this week to free them or slow the plan, and tell you on Friday.”",
          "rubric": [
            "Acknowledges the request for facts",
            "Names the problem with concrete evidence, not a vague feeling",
            "Proposes a concrete next step with the person who can fix it"
          ]
        }
      },
      "sayIt": "Explain to a junior colleague in 60 seconds the four kinds of stuck and how to tell them apart.",
      "terms": [
        {
          "term": "Unclear goal",
          "def": "People disagree on what success is, so every solution gets reopened."
        },
        {
          "term": "Unclear way",
          "def": "The goal is clear but nobody knows how to get there."
        },
        {
          "term": "People problem",
          "def": "Someone whose support you need isn’t giving it; you see it in one person’s slipping actions or silence."
        },
        {
          "term": "Capacity problem",
          "def": "Everyone agrees, but nobody has the hours to do the work."
        },
        {
          "term": "Trade-off",
          "def": "A choice to give one thing less so another gets more, such as time, scope or quality; usually the sponsor’s call."
        }
      ]
    },
    {
      "id": "pm.stuck.facts",
      "gist": "Back your diagnosis with facts from three sources, paper, what you see, what people say; where they contradict each other the problem often sits.",
      "title": "Getting the facts",
      "pre": [
        {
          "q": "You want to know why actions in your project keep slipping. What gives the most honest picture?",
          "options": [
            "Rereading last month’s status report closely",
            "Asking the sponsor for their own view",
            "Checking what is done, and talking to people",
            "Sending a short survey to the whole team"
          ],
          "answer": "Checking what is done, and talking to people",
          "why": "Numbers from the action list plus what people say give two sources you can put side by side. An old report or one opinion gives only one."
        }
      ],
      "parts": [
        {
          "id": "triangulate",
          "title": "Three sources side by side",
          "teach": [
            "A diagnosis based on a feeling convinces nobody, yourself included. Before you say which kind of stuck it is (unclear goal, unclear way, people or capacity), gather facts from three sources: what is on paper, what you see, and what people say.\n\nIf the three agree, you have a solid picture. If they contradict each other, that is often exactly where the problem sits. Putting them side by side is called triangulation."
          ],
          "why": [
            "Each source shows a different part of reality: paper what was reported, the floor what happens, conversations what people think. One source can be off without you noticing; three together reveal the gap."
          ],
          "simpler": [
            "Think of a detective who looks at the crime scene, hears witnesses and studies the camera footage. If they all tell the same story, the picture holds. If they contradict each other, the detective knows where to dig further."
          ],
          "model": {"id": "pm.stuck.facts.triangulate", "after": 0},
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "ppc",
          "title": "What is on paper",
          "teach": [
            "On paper: the action list. Count per week how many commitments were made and how many are really done. In the Last Planner System, a planning method from construction developed by Glenn Ballard and Greg Howell in the 1990s (Ballard’s PhD thesis, 2000), this is PPC (percent plan complete): completed commitments divided by planned commitments. Only fully done counts.\n\n18 of 30 done is a PPC of 60%. Teams using Last Planner often aim for 80% or more; a guide figure from practice, not a norm."
          ],
          "why": [
            "PPC counts only what is fully done, so half-finished work does not raise the score. That way it measures whether promises are kept, and the score drops when more is promised than fits."
          ],
          "simpler": [
            "Think of a shopping list at the till. Only what is really in the bag counts. An item that is still on the shelf does not count, even if you almost had it in your hand."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "patterns",
          "title": "The pattern and the decisions",
          "teach": [
            "Look at the pattern too: who slips, on what kind of work, since when? And at the decision log, the list of decisions taken and still open. A decision pushed back at three steering groups in a row often says more than ten late actions.\n\nAn issue log, the list of open problems and who is solving them, shows which problems stay open too long; use it as evidence for your diagnosis."
          ],
          "why": [
            "The pattern shows whether the problem sits with one person, one kind of work or the whole system. A decision that keeps being pushed back says even more: everyone is waiting for someone who does not choose."
          ],
          "simpler": [
            "Think of a library where books come back late. If it is always the same reader, it lies with that reader. If every book comes back late, it lies with the library’s rules."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "floor",
          "title": "Floor and conversations",
          "teach": [
            "What you see: go to the gemba, the place where the work happens. Is the planning board full of old cards? Is the new work instruction in a drawer? Those are facts no report shows.\n\nWhat people say: short one-on-one conversations, not in the group. Three questions work well: “What is holding you back?”, “What would you do if you ran the project?” and “What is nobody saying out loud?”"
          ],
          "why": [
            "On the floor you see what nobody puts in a report, such as a board full of old cards. In a one-on-one nobody has to save face, so people say what is too risky to say in the group."
          ],
          "simpler": [
            "Think of a reviewer who does not only read the menu but also looks around the dining room and talks to guests. The menu says what the restaurant promises; the room and the guests show what really happens."
          ],
          "example": {
            "kind": "worked",
            "text": "Week 6 at a cable manufacturer, in a project to shorten changeover time. It feels slow. You gather facts first.\n\nPaper: in three weeks 30 actions were committed and 18 are done, a PPC of 60%. Of the 12 open actions, 9 belong to the two shift leads of the night shift. On the decision log, “extra changeover cart” has been open for four weeks.\n\nThen the gemba at the cable plant: at 23:00 you stand at line 4. The night shift does not know the new changeover sequence; the board hangs in the day shift’s area.\n\nConversations: a shift lead says: “We were never invited.”\n\nConclusion: not a capacity problem, but a communication gap with the night shift, plus one decision that sits with the sponsor. You invite the night shift and put the extra changeover cart on the steering group agenda.",
            "split": "Then the gemba"
          },
          "ask": [
            "r2",
            "c1"
          ]
        },
        {
          "id": "pitfalls",
          "title": "Pitfalls and counter-evidence",
          "teach": [
            "Pitfalls: talking only to people who agree with you; treating one story as a pattern; trusting numbers from a system without checking how they are made.\n\nWhat experts argue about: PPC measures whether the team keeps its promises, not whether the project moves forward. Critics therefore call it a weak measure of progress. So look at the milestones too. A sharp question for yourself: “Which fact would knock over my diagnosis?”"
          ],
          "why": [
            "You naturally look for confirmation of what you already think, so a good story starts to look like a pattern. A question that threatens your diagnosis forces you to look for what does not fit."
          ],
          "simpler": [
            "Think of a weather report that only names the measuring points that confirm the forecast. The viewer does not notice that other points say something else. Only a question like which point would disprove the forecast brings that to light."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What you hear on projects: “Everyone is just busy. It’s always like that here.”",
      "recall": [
        {
          "q": "The PPC is the share of committed actions that is done. In one week 20 actions were committed. 14 are fully done and 3 are half done. What is the PPC, in percent?",
          "options": [
            "85%",
            "70%",
            "82%",
            "78%"
          ],
          "answer": "70%",
          "hint": "Settle first what counts as done, and what it is divided by.",
          "why": "Half done does not count: 14 / 20 = 0.7, so 70%. 85% and 78% count the half-done actions wholly or half, and 82% leaves the half-done ones out of the total."
        },
        {
          "q": "The figures in the system look fine, but the crew at the line says nobody knows the new way of working. What is the wisest conclusion?",
          "options": [
            "The crew is right and the figures are worthless",
            "The system is right and the crew is exaggerating a bit",
            "This is probably where the problem sits, so you dig",
            "You wait until the figures show the problem as well"
          ],
          "answer": "This is probably where the problem sits, so you dig",
          "why": "A contradiction between two sources points to something nobody has named yet; that is where you dig further."
        },
        {
          "q": "A project is stuck. In the meeting everyone says it is going well, but you do not believe that. You talk to a team member one-on-one. With which question do you hear the most?",
          "options": [
            "“Do you agree with the schedule?”",
            "“Why are you behind on your actions?”",
            "“Can you finish your actions on time from now on?”",
            "“What is nobody here saying out loud?”"
          ],
          "answer": "“What is nobody here saying out loud?”",
          "why": "This question lets them tell you what is not said in the group, without it being about themselves. “Do you agree” gets a yes or no. And if you ask about their own actions, they start defending themselves."
        },
        {
          "lintOk": "Doubting the sum is a real first reaction to a high PPC with slipping milestones; the lesson points to what PPC measures.",
          "q": "Week after week a team completes 90% of the actions it commits to itself (the PPC), but the project milestones keep slipping. What is a likely explanation?",
          "options": [
            "The sponsor set the milestones too ambitiously",
            "The team mostly commits to easy things",
            "The PPC is being calculated wrongly",
            "The team is deliberately reporting too high"
          ],
          "answer": "The team mostly commits to easy things",
          "why": "PPC measures whether promises are kept, not whether the work moves the project forward."
        },
        {
          "q": "You are looking for the pattern behind slipping actions. Which question helps most?",
          "options": [
            "Who slips, on what kind of work, since when?",
            "Who drew up the action list, and on which date?",
            "How many actions are on the list in total?",
            "Which actions were committed longest ago?"
          ],
          "answer": "Who slips, on what kind of work, since when?",
          "why": "Then you see, for example, that only orders run late, and only since March. That points you to the cause. How many actions there are, or who made the list, says nothing about why they are left undone."
        }
      ],
      "practice": [
        {
          "q": "A project at a client has been at a standstill for weeks. Everyone has their own story about the cause. Which sources do you put side by side to see what is really going on? Select all that apply.",
          "kind": "all",
          "options": [
            "The action list with what is really done",
            "A group talk with the whole team",
            "What you see at the place where the work happens",
            "Your own feeling about what goes wrong",
            "What people tell you one-on-one"
          ],
          "answers": [
            "The action list with what is really done",
            "What you see at the place where the work happens",
            "What people tell you one-on-one"
          ],
          "why": "Paper, the floor and one-on-one talks complement each other. People say less in a group, and a feeling only convinces once there are facts beneath it."
        },
        {
          "q": "You want to know why your project is stuck and look in several places. Match each source to what it shows you.",
          "kind": "match",
          "pairs": [
            [
              "Action list",
              "What was committed and what is really done"
            ],
            [
              "Decision log",
              "Which choices keep waiting"
            ],
            [
              "Gemba",
              "What really happens on the floor"
            ],
            [
              "One-on-one talk",
              "What people do not say in the group"
            ]
          ],
          "why": "The two lists show what is standing still on paper. On the floor (gemba) you see whether that matches practice. And what bothers people you often hear only one to one. If you look in one place, you easily miss the real cause."
        }
      ],
      "situation": {
        "scene": "You are at a dairy, week 5 of a project to reduce breakdowns on the filling machines. The sponsor, the plant manager, asks: “Is it true the team isn’t cooperating? That’s what the maintenance manager tells me.”",
        "ask": "How do you find out what is really going on, and what do you answer now?",
        "model": "“I don’t know yet, and I don’t want to say it on an impression. This week I’ll put three things side by side: the action list, who finishes what; what I see at the filling machines; and short talks with four team members and the maintenance manager. On Friday you get one page with the facts from me.”",
        "rubric": [
          "Gives no verdict based on one source",
          "Uses paper, the floor and conversations side by side",
          "Promises a concrete moment with facts"
        ],
        "pushback": {
          "lines": [
            "“I don’t have a week. The maintenance manager has been here twenty years; if he says it, it’s true.”",
            "“One-on-one talks? You’ll only hear complaints.”"
          ],
          "model": "“I take his experience seriously; I’ll talk to him first. A week is long, I understand: on Wednesday you’ll have the action list and my first talks. Complaints are part of it, which is why I put them next to the numbers and what I see myself. Only when those three match will I say the team isn’t cooperating.”",
          "rubric": [
            "Acknowledges the maintenance manager’s experience",
            "Holds on to more than one source",
            "Meets the need for speed with an earlier moment"
          ]
        }
      },
      "sayIt": "Explain to a junior colleague in 60 seconds how you gather facts before you say why a project is stuck.",
      "terms": [
        {
          "term": "Triangulation",
          "def": "Putting three sources side by side (paper, what you see, what people say) to see where they agree and where they do not."
        },
        {
          "term": "Last Planner System",
          "def": "A planning method from construction by Glenn Ballard and Greg Howell, in which the people doing the work commit weekly to what they will finish."
        },
        {
          "term": "PPC",
          "def": "Percent plan complete: completed commitments divided by planned commitments in a week; only fully done counts."
        },
        {
          "term": "Decision log",
          "def": "The list of decisions taken and still open, with who decides and when."
        },
        {
          "term": "Gemba",
          "def": "The place where the work really happens, such as the floor by the line; you go and look there instead of only reading reports."
        }
      ]
    },
    {
      "id": "pm.stuck.rootcause",
      "gist": "Focus on causes, not symptoms: keep asking through the iceberg model until you reach something concrete that someone can change.",
      "title": "Causes below the surface",
      "pre": [
        {
          "q": "A planner keeps forgetting to check whether the material is there. According to Deming, a well-known quality expert, most errors come from how the work is set up and not from the person. Which question fits that best?",
          "options": [
            "“Who needs to be held to account for this?”",
            "“How often did it go wrong this month, and when?”",
            "“Does this planner need extra training?”",
            "“What makes this check so easy to forget?”"
          ],
          "answer": "“What makes this check so easy to forget?”",
          "why": "Maybe the check is not on the planning screen, or the material list comes too late. Then the next planner forgets it too. If the work is set up well and it still goes wrong, you look at training or at the person."
        }
      ],
      "parts": [
        {
          "id": "symptom",
          "title": "Symptom and cause",
          "teach": [
            "A symptom is what you see: actions slip, meetings get cancelled. A cause is what produces the symptom. Focus on symptoms, with “everyone must hit their actions”, and the same problem returns next month.\n\nThe four kinds of stuck (unclear goal, unclear way, people, capacity) already sit one layer below the symptoms. At this level you ask further: why is the goal unclear, and why has nobody fixed that?"
          ],
          "why": [
            "A symptom is the outcome of something that keeps working. If you only remove the symptom, the source keeps working and it returns, because nothing has changed in what produces it."
          ],
          "simpler": [
            "Think of a leaking gutter. You can keep emptying the bucket under the leak, but as long as the gutter is not repaired, water keeps coming. The water in the bucket is the symptom; the blocked gutter is the cause."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "iceberg",
          "title": "The iceberg model",
          "teach": [
            "A handy picture is the iceberg model from systems thinking. Above water the events, below them the patterns, below those the structures that create them, and at the bottom the mental model, what people believe. It is often attributed to Peter Senge; its origin is uncertain.\n\nExample: an action slips (event); it happens every week in maintenance (pattern); maintenance is judged only on breakdowns (structure); “project work is extra” (mental model)."
          ],
          "why": [
            "What you see is the tip: an event. If it repeats, it is a pattern; a pattern comes from rules and agreements, and those rest on what people believe. Each layer explains the one above it."
          ],
          "simpler": [
            "Think of a tree: you see the leaves and branches, but what makes the tree grow sits in the roots and the soil. Yellow leaves are a signal; whoever only picks leaves changes nothing about the soil."
          ],
          "model": {"id": "pm.stuck.rootcause.iceberg", "after": 0},
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "system",
          "title": "The system first",
          "teach": [
            "W. Edwards Deming, the American quality pioneer, estimated in Out of the Crisis (1986) that about 94% of problems belong to the system, the responsibility of management, and about 6% to special causes. It is his estimate from experience, not a measurement.\n\nThe lesson for a stuck project: look first at what the system does (roles, priorities, rewards, hours) before you blame a person. Such a cause in the way the work is organised is called a system cause."
          ],
          "why": [
            "People work within rules, priorities and rewards they did not choose themselves. If those do not change, a new person in the same situation often does the same. That is why you look at the system first."
          ],
          "simpler": [
            "Think of a bus that keeps arriving late, with a different driver each time. However good the driver, the route has too little time planned. New drivers change nothing about that; a new timetable does."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "whys",
          "title": "Asking on until it is concrete",
          "teach": [
            "You can dig deeper with the 5 whys: after each answer you ask why again. Stop only at something someone can change: a decision, a rule, an agreement.\n\nA second question: “Which decision is nobody taking?” Behind a lot of stuckness lies a choice left lying, for example between two departments. An issue, an open problem nobody solves, left open for weeks is often exactly that. Write that choice in one sentence; often that is half the solution."
          ],
          "why": [
            "Each why peels off a layer: the answer to one why is the question of the next. You stop at something someone can decide, because only a decision or rule changes what keeps producing the layers above it."
          ],
          "simpler": [
            "Think of a lamp that does not light. You ask why: the plug is loose. Why? The cable is too short. Only at that cable can you change something."
          ],
          "example": {
            "kind": "faded",
            "text": "Week 8 at a packaging company. Your project should shorten changeover time on the flexo presses, which print the film. The maintenance technicians’ actions have been slipping for five weeks. The head of engineering says: “My people aren’t motivated.”\n\nYou know: technicians are judged on the number of breakdowns solved per week. Project actions are not in their weekly schedule. The sponsor has never said what comes first when there is a breakdown.",
            "ask": "What would you do now?",
            "reveal": "Walk down the iceberg model. Event: actions slip. Pattern: every week, for all technicians, so not one person. Structure: they are judged only on breakdowns and project work is not in their schedule. Mental model: “project work is extra”.\n\nIt is a system cause, not a lack of motivation. The decision nobody takes: how many technician hours a week go to the project, and what comes first during a breakdown. Take that choice to the sponsor together with the head of engineering, and propose putting the project actions into the weekly schedule and the appraisal."
          },
          "ask": [
            "r2",
            "c1"
          ]
        },
        {
          "id": "mistakes",
          "title": "Typical mistakes",
          "teach": [
            "Typical mistakes: stopping at “people don’t have time” (why not?), or digging down to “the culture”, too big to do anything with. A good cause is concrete enough to change something tomorrow.\n\nWhat experts argue about: Deming’s 94% is sometimes used to never hold anyone to account. But it is an estimate, not a free pass. A sharp question: “If we put different people here tomorrow, would it get stuck too?”"
          ],
          "why": [
            "A cause that is too vague, such as “the culture”, gives nobody a first step, so nothing changes. A cause that is too shallow, such as “no time”, leaves the real cause in place, so the problem returns."
          ],
          "simpler": [
            "Think of a chair that wobbles. “It is old furniture” gives you nothing to do, and “the chair is broken” neither. “The legs are uneven” you can fix today."
          ],
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What you hear on projects: “It’s the mentality here. A project can’t do anything about that.”",
      "recall": [
        {
          "q": "The night shift keeps missing the weekly inspection. The sponsor wants the cause. Which sentence best describes the difference between symptom and cause?",
          "options": [
            "The symptom is the small problem; the cause is the big problem",
            "The symptom is what you see happening; the cause is what lets it happen",
            "The symptom sits with the person; the cause sits with the material",
            "The symptom is what the client notices; the cause is what the manager notices"
          ],
          "answer": "The symptom is what you see happening; the cause is what lets it happen",
          "why": "If you only tackle what is visible, the problem comes back."
        },
        {
          "q": "The iceberg model splits a problem into layers, from what you see to what people believe. A department is judged only on orders per hour and gets no time for project work. On which layer does that assessment rule sit?",
          "options": [
            "Event: something that happens once",
            "Pattern: something that keeps coming back",
            "Structure: how the work is arranged",
            "Mental model: what people believe"
          ],
          "answer": "Structure: how the work is arranged",
          "why": "Structure is how the work is arranged: rules, targets and who decides what. This rule makes project work get left undone again and again, and that is the pattern. You can urge people on, but as long as the rule stays, they choose orders."
        },
        {
          "q": "You have asked “why” four times on a stalling project. When do you stop digging for the cause?",
          "options": [
            "At something someone can do differently this week",
            "After five times, as that is how the method is meant",
            "At something the whole team agrees on",
            "At something that goes wrong in several places at once"
          ],
          "answer": "At something someone can do differently this week",
          "why": "At “the manager only signs on Fridays” you can stop: someone can change that tomorrow. A team also quickly agrees on “the culture”, but nobody can change that next week. If something goes wrong in several places, you do not know yet what causes it. And five is only a rule of thumb."
        },
        {
          "q": "Deming estimated that about 94% of problems come from how the work is set up, and not from the people. Your sponsor likes to quote that figure. How do you best use it?",
          "options": [
            "As proof that people in your project do nothing wrong",
            "As a fixed figure for your own projects",
            "As an argument that management is not doing its job",
            "As an order: look at the work first, then at the person"
          ],
          "answer": "As an order: look at the work first, then at the person",
          "why": "It is an estimate from experience and not a measurement in your plant. It does say where you have the best chance of finding something. Sometimes it is down to a person after all, but you know that once the work itself is in order."
        },
        {
          "q": "Orders for the project keep waiting. Which cause you found can someone still change this week?",
          "options": [
            "The culture here is not geared to fast turnaround",
            "People have no time for project work",
            "Only the manager may sign and is often away",
            "Purchasing is simply not motivated"
          ],
          "answer": "Only the manager may sign and is often away",
          "why": "A rule you can change is concrete. “Culture”, “no time” and “not motivated” each call for another why."
        }
      ],
      "practice": [
        {
          "q": "The iceberg model looks for an ever deeper explanation under what you see happening. Put the layers from top (visible) to bottom (deepest).",
          "kind": "order",
          "items": [
            "Event",
            "Pattern",
            "Structure",
            "Mental model"
          ],
          "why": "You see the event first; each layer below explains the one above, down to what people believe."
        },
        {
          "q": "A project gets stuck and you keep asking: why does this happen? You stop when you find something that someone can change next week. At which answers can you stop? Select all that apply.",
          "kind": "all",
          "options": [
            "“Nobody has decided which job goes first”",
            "“People here are simply too busy”",
            "“That is just the culture in this company”",
            "“We have not agreed who updates the list”"
          ],
          "answers": [
            "“Nobody has decided which job goes first”",
            "“We have not agreed who updates the list”"
          ],
          "why": "You can take a decision and you can make an agreement. With “too busy” you still have to ask with what and why. And you do not change a culture next week: then ask what exactly people do, and why."
        }
      ],
      "situation": {
        "scene": "You are at a metalworking company. In the weekly meeting the production manager says about your 5S project, a method for putting workplaces in order: “Kees’s shift just isn’t taking part. I’m going to have a word with him on Monday.” It is the third shift with the same backlog.",
        "ask": "What do you say?",
        "model": "“Before you talk to Kees: this is the third shift with exactly the same backlog. Then it probably isn’t Kees. May I look this week with two shift leads at what is in the way? I suspect the 5S round isn’t in the shift schedule. On Friday I’ll show you what I found, and then we decide together.”",
        "rubric": [
          "Points to the pattern across several shifts",
          "Looks for a system cause before blaming a person",
          "Proposes a short, concrete check with a moment"
        ],
        "pushback": {
          "lines": [
            "“System, system. In the end someone just has to do it. Kees is shift lead, this is his job.”",
            "“If I wait for you, I lose another week.”"
          ],
          "model": "“Right, Kees stays responsible, and if he doesn’t take part, you talk to him. But three shifts with the same backlog point to something that affects all three. I don’t need a week: by Thursday I’ll know whether the 5S round is in their schedule. If it is and Kees still doesn’t take part, I’ll back your conversation.”",
          "rubric": [
            "Acknowledges the shift lead’s responsibility",
            "Holds on to the pattern as evidence",
            "Offers a quick check with a clear agreement"
          ]
        }
      },
      "sayIt": "Explain to a production manager in 60 seconds why you look at the system first before you talk to someone.",
      "terms": [
        {
          "term": "Symptom",
          "def": "What you see happening, such as slipping actions; the sign of a problem, not the problem itself."
        },
        {
          "term": "Iceberg model",
          "def": "A picture from systems thinking: events above water, below them patterns, structures and mental models."
        },
        {
          "term": "Mental model",
          "def": "What people believe about how things work, such as “project work is extra”; the deepest layer of the iceberg model."
        },
        {
          "term": "System cause",
          "def": "A cause in the way the work is organised (roles, priorities, rewards, hours) rather than in one person."
        },
        {
          "term": "5 whys",
          "def": "Keep asking why until you reach something someone can change; five is a guide number."
        }
      ]
    },
    {
      "id": "pm.stuck.healthcheck",
      "gist": "A project review is an independent check: agree the question beforehand, let the project manager see the report first and give three to five recommendations.",
      "title": "Leading a project review",
      "pre": [
        {
          "q": "A sponsor asks you to review a colleague’s stuck project. What makes such a review most credible?",
          "options": [
            "That you know the project, because you worked on it before",
            "That the project manager may tell what went wrong",
            "That you recalculate the schedule and figures in detail",
            "That you gain nothing from the outcome and talk to many people"
          ],
          "answer": "That you gain nothing from the outcome and talk to many people",
          "why": "If you have no stake in the outcome and hear the same from several sides, your verdict is hard to dismiss. Having worked on it gives knowledge, but then you also judge your own work. Recalculating is useful, but it is just one source."
        }
      ],
      "parts": [
        {
          "id": "frame",
          "title": "The question and the agreements",
          "teach": [
            "Sometimes you are not untangling your own project but someone else’s. A sponsor asks: “Could you take a look at what’s wrong there?” That is a project review or health check: a short, independent examination with a verdict and advice.\n\nThe UK government has done this since the early 2000s with the Gateway review: a small team of experienced reviewers, a few days of interviews and documents, and a report with a verdict on how confident it is that the project will deliver.",
            "Independent means: you have no stake in the outcome. You were not in the project and you do not earn from what follows. If that is not possible, say so up front.\n\nAgree with the sponsor: the question (“will this project reach its goal, and what does it need?”), who receives the report, and that the project manager sees it first. Without that agreement a review feels like a reckoning, and you will not get honest answers."
          ],
          "why": [
            "Someone from outside the project has no stake in the outcome and sees what those involved no longer notice. That is why the verdict weighs more and cannot be dismissed as biased.",
            "People who feel judged defend themselves and do not say what is going on. An agreed question and a first look at the report make it an investigation of the project, so they speak more freely."
          ],
          "simpler": [
            "Think of a surveyor who inspects a house before it is bought. The surveyor earns nothing from the sale, so the verdict and advice count. Buyer and seller cannot dismiss it as biased.",
            "Think of an exam board that announces beforehand what will be tested and who gets the result. Without that agreement the result feels like a punishment and candidates start defending themselves."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "setup",
          "title": "Reading and interviewing",
          "teach": [
            "The set-up, after Gateway practice: first read the charter (the one-page project assignment), the schedule, the latest status reports and the decision log. Then interview people at all levels, often eight to twelve: sponsor, project manager, team members, users, a supplier. A Gateway review usually takes three to four days on site; for a small project two days is often enough.\n\nAsk everyone the same: “What is going well? What is holding it back? What would you do? How confident are you that it will work?”"
          ],
          "why": [
            "Anyone who listens at all levels sees where the stories differ, and those differences point to the problem. The same four questions to everyone make answers comparable; otherwise you compare opinions about different things."
          ],
          "simpler": [
            "Think of a selection panel that asks all candidates the same questions. That way the panel can put the answers side by side and see differences, instead of comparing impressions about different topics."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "verdict",
          "title": "Verdict and recommendations",
          "teach": [
            "The verdict: not just a status colour for today, but a delivery confidence: how confident you are that the project will reach its goal, on a scale from “highly likely” to “appears unachievable”. The UK government uses such a scale, colour-coded from green to red; the steps have changed over the years.\n\nGreen on paper with a red picture is a “watermelon”: green outside, red inside. Then give three to five recommendations with who, what and when. A rule of thumb: ten recommendations become zero."
          ],
          "why": [
            "A colour says how things stand now; a delivery confidence looks ahead to the goal. A short list with owner and date gets picked up because everyone knows what is expected; with a long list nobody chooses."
          ],
          "simpler": [
            "Think of a coach who does not only name a marathon runner’s speed right now but also how likely it is that the finish is reached. A good split time says little if the runner is limping."
          ],
          "ask": [
            "r2",
            "r3",
            "c0"
          ]
        },
        {
          "id": "pitfalls",
          "title": "Pitfalls",
          "teach": [
            "Pitfalls: speaking to the project manager only at the final report; looking for blame instead of causes; a report that spares the sponsor while the sponsor is part of the problem.\n\nWhat experts argue about: an outsider sees more but lacks context; a peer review, by a colleague from the same field, knows the content but is less free. A sharp question for everyone you interview: “What do you know that the sponsor doesn’t?”"
          ],
          "why": [
            "A report that looks for blame makes people defend themselves instead of thinking along. A report that spares the sponsor leaves the cause in place. Both keep the problem where it is."
          ],
          "simpler": [
            "Think of a supervisor of a thesis who only talks to the student about the final version. The student starts defending instead of thinking along. With earlier sight, the student thinks along."
          ],
          "example": {
            "kind": "faded",
            "text": "A grid operator. The sponsor of a project to digitise the release of jobs asks you, via your partner, to find out within two weeks why it has stood still for three months. The project manager is Sanne, a senior adviser from another firm. She has reported amber for eight weeks.\n\nYou have the charter, the schedule and six status reports. The sponsor says: “I just want to know whether Sanne can do it.”",
            "ask": "What would you do now?",
            "reveal": "First reframe the question: not “can Sanne do it?” but “will this project reach its goal, and what does it need?” Agree that Sanne sees the report first, and tell her yourself what you are coming to do.\n\nRead the documents and interview ten people in four days: sponsor, Sanne, three planners, two field technicians, IT, the app supplier and the controller. Everyone gets the same four questions.\n\nReport: a delivery confidence, for example “in doubt without intervention”, the main causes, and four recommendations with owner and date. If the sponsor is among the causes, for example by cancelling two steering groups, that goes in too, and you discuss it with him first."
          },
          "ask": [
            "r4",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “Could you just come and see what’s wrong? But without too much fuss, OK?”",
      "recall": [
        {
          "q": "You review a colleague’s stuck project. They read your report before the sponsor gets it, and send back four remarks. Which one do you adopt without discussion?",
          "options": [
            "“Amber fits better than red, as the team works hard.”",
            "“The part on the sponsor can be shorter, it is sensitive.”",
            "“Send it in two weeks, then the schedule is in order again.”",
            "“The supplier started in May. Your report says March.”"
          ],
          "answer": "“The supplier started in May. Your report says March.”",
          "why": "That is why your colleague reads it first: they see factual errors, and are not taken by surprise. Check such a date and correct it. Your verdict is not up to them. If the right facts change the picture, you adjust it yourself. What is sensitive is just what the sponsor should know."
        },
        {
          "q": "You do a project review of a project with forty people. About how many people do you interview?",
          "options": [
            "The sponsor and the project manager",
            "Two or three people from the team",
            "Eight to twelve, spread across all levels",
            "Around thirty, to cover the whole project"
          ],
          "answer": "Eight to twelve, spread across all levels",
          "why": "If one person says something, it is an opinion. If you hear it from six people in different places, it is a pattern. With only the sponsor and the project lead you miss the shop floor, and thirty interviews take weeks."
        },
        {
          "q": "You review someone else’s project. The status colour is green. Yet in your review report you also give a delivery confidence: how likely the project is to reach its goal. Why?",
          "options": [
            "It is common practice in a review report",
            "The colour is about now, this about later",
            "The project manager accepts it more easily",
            "It makes recommendations less necessary"
          ],
          "answer": "The colour is about now, this about later",
          "why": "A project can be on schedule now and still fail later, for example because the hardest part is yet to come. The colour does not show that. With the delivery confidence the client can still do something about it."
        },
        {
          "q": "Your review yields twenty findings. Why do you limit the recommendations to three to five?",
          "options": [
            "The report must fit on one page",
            "The other findings are too uncertain",
            "A long list usually does not get done",
            "More recommendations make the project manager look bad"
          ],
          "answer": "A long list usually does not get done",
          "why": "A short list with owner and date gets picked up; a long list ends up in a drawer."
        },
        {
          "q": "A project with welding robots is stuck. The sponsor wants to know within two days whether the chosen robot is the right one. There are no complaints about the cooperation. Who can judge this best?",
          "options": [
            "A project leader from another plant, who introduced such robots too",
            "An outside adviser, who has reviewed projects in many industries",
            "The supplier of the robot, who knows the technology inside out",
            "The project leader, who has the whole file in their head"
          ],
          "answer": "A project leader from another plant, who introduced such robots too",
          "why": "The doubt is about technology and there is little time, so you need someone who knows the field. An outside adviser looks more freely, and is better when it is about cooperation or the sponsor. The supplier and the project leader know a lot, but have a stake in the answer themselves."
        }
      ],
      "practice": [
        {
          "q": "A sponsor asks you to review a colleague’s stuck project. Put the steps in the right order.",
          "kind": "order",
          "items": [
            "The question and the agreements with the sponsor",
            "Reading the documents",
            "Interview people at all levels about what you noticed in the documents",
            "Writing the verdict and the recommendations",
            "Show the written report to the project manager, before the sponsor gets it"
          ],
          "why": "You first agree the question, then collect facts, write the verdict and let the project manager see it first. That way nothing arrives unexpectedly at the sponsor."
        },
        {
          "q": "As an outsider you review a stuck project. In your talk with the sponsor four terms come up. Match each term to what it means.",
          "kind": "match",
          "pairs": [
            [
              "Independent",
              "No stake in the outcome"
            ],
            [
              "Delivery confidence",
              "How likely it is that the project reaches its goal"
            ],
            [
              "Peer review",
              "A review by a colleague from the same field"
            ],
            [
              "Watermelon",
              "The report says green, while the project is going badly"
            ]
          ],
          "why": "If you have something to gain from the project yourself, you judge less honestly. Delivery confidence looks ahead, a colour says how it is going now. And a watermelon is green outside and red inside, just like such a report."
        }
      ],
      "situation": {
        "scene": "You are halfway through a review at a plastics plant. In the interview the project manager, an experienced engineer, says: “I know what you’re here for. The sponsor is looking for a scapegoat.”",
        "ask": "What do you say?",
        "model": "“I understand it feels that way. The sponsor’s question to me is whether the project reaches its goal and what it needs, not who is to blame. You see my report first and may take out factual errors. What I’d like to know from you: what is holding the project back, and what would you do if you could decide everything?”",
        "rubric": [
          "Acknowledges his distrust without talking it away",
          "Explains the question and the agreements of the review",
          "Brings the conversation back to causes and his view"
        ],
        "pushback": {
          "lines": [
            "“Nice speech. But the sponsor pays you. How independent are you really?”",
            "“If I honestly say the sponsor himself is the problem, I’ll be out on the street next month.”"
          ],
          "model": "“Fair question. The sponsor pays, but I have no stake in the outcome, not even in a follow-up assignment. What you say goes into the report without your name, and only if more people mention it. If a cause lies with the sponsor, I’ll discuss that with him myself.”",
          "rubric": [
            "Answers the independence question honestly",
            "Promises confidentiality without overpromising",
            "Takes the difficult message to the sponsor on himself"
          ]
        }
      },
      "sayIt": "Explain to a sponsor in 60 seconds how you set up a project review and what he gets from it.",
      "terms": [
        {
          "term": "Project review",
          "def": "A short, independent examination of a project with a verdict and a few recommendations."
        },
        {
          "term": "Gateway review",
          "def": "The UK government’s independent review: a small team, a few days of interviews and documents, a verdict on delivery confidence."
        },
        {
          "term": "Independent",
          "def": "With no stake in the outcome: not in the project, and not earning from what follows."
        },
        {
          "term": "Delivery confidence",
          "def": "A verdict on how confident it is that a project reaches its goal, on a scale from highly likely to unachievable."
        },
        {
          "term": "Peer review",
          "def": "A review by a colleague from the same field: knows the content, but is less free than an outsider."
        }
      ]
    },
    {
      "id": "pm.stuck.buytime",
      "gist": "Unsure? Name a concrete time you will come back, and keep to it; separate what you know, think and do not know.",
      "title": "Buying time professionally",
      "pre": [
        {
          "q": "A plant director asks you a question in a meeting that you can’t answer. Which response loses the most trust?",
          "options": [
            "A confident guess that later turns out to be wrong",
            "“I don’t know yet; I’ll come back to you on Thursday.”",
            "“Good question, let me check with the engineer.”",
            "“My first view is X, but I want to confirm it.”"
          ],
          "answer": "A confident guess that later turns out to be wrong",
          "why": "If he relies on your guess and it turns out wrong, he will doubt your next answer too. If you say that you don’t know yet and when you will, there is no harm done."
        }
      ],
      "parts": [
        {
          "id": "promise",
          "title": "Say when you will be back",
          "teach": [
            "When you don’t know, say so, and say when you will. “Good question. I don’t want to guess. I’ll check with the maintenance engineer and come back to you on Thursday.”\n\nTwo rules: name a specific moment, and keep it. A promised answer on Thursday that arrives on Thursday builds more trust than a quick answer on the spot."
          ],
          "why": [
            "A promise with a moment turns “I don’t know” into an appointment the other person can check. If the answer comes then, you prove your word counts; nobody can test a vague promise."
          ],
          "simpler": [
            "Think of a delivery driver who promises: “I will be with you tomorrow morning.” If the driver then really comes, you believe the next promise too. If the driver says “I will drop by sometime”, you know nothing and keep waiting."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "split",
          "title": "Know, think, do not know",
          "teach": [
            "Separate what you know, what you think, and what you don’t know. “We know cancellations dropped to 9%. We think it’s mainly the material check. We don’t know yet whether it holds in the busy season.”\n\nSay which assumption you lean on: something you treat as true for now without proof. Senior people trust a consultant who makes that split; they distrust one who sounds equally sure about everything."
          ],
          "why": [
            "Anyone who mixes hard and soft makes the listener work out what is reliable. By naming the difference you show how strong each claim is, so others build their decision on the hard part."
          ],
          "simpler": [
            "Think of an estate agent who says: “The house has a new roof, the area will probably get quieter and I know nothing yet about the foundations.” That way you hear what is fixed, what is an expectation and what is still open."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "holding",
          "title": "The holding statement",
          "teach": [
            "A holding statement is for when something goes wrong and you don’t have the full picture yet: what we know, what we’re doing now, when you’ll hear more. “The pilot data from last week is missing. We’re checking with IT whether it’s a report error. You’ll have an update by 14:00.”\n\nIt stops speculation and buys you a few hours. Leave out causes you haven’t confirmed."
          ],
          "why": [
            "Without a message the surroundings fill the gap with guesses, and those spread faster than facts. A message with what you know, do and will say next gives a fixed point until the full picture is there."
          ],
          "simpler": [
            "Think of a hospital that announces during a breakdown: “The lift has failed, the engineer is on the way and we will let you know when the lift works again.” Nobody has to guess what is going on. The rumours stop."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "pushed",
          "title": "Giving a number under pressure",
          "teach": [
            "When you’re pushed to decide on the spot: “I want to give you a good answer, not a fast one. Can I come back to you tomorrow at 10?” Usually nobody says no.\n\nDon’t overuse it: if you do know, answer. A provisional view is often fine: “My first view is X; I’ll confirm by Thursday.” Asked for a number you don’t have? Give a range, a low and a high value, with what it depends on."
          ],
          "why": [
            "A decision under time pressure often goes wrong because data or dependencies are missing. A range with what drives the difference makes the uncertainty visible and shows what still has to be decided."
          ],
          "simpler": [
            "Think of a tailor who is asked whether the suit will be ready for the wedding. The tailor says: “That depends on the fabric, which arrives on Wednesday. Then I can tell you.” That way the client knows what it depends on and when it becomes clear."
          ],
          "example": {
            "kind": "worked",
            "text": "Steering group, the monthly meeting where the sponsor and senior managers decide, at a metal parts manufacturer. The CFO, the finance director, turns to you: “So what’s the saving for next year? I need a number for the budget by Friday.”\n\nIt’s Tuesday. You estimate between 100,000 and 250,000 euro a year. The difference depends on whether line 2 is in scope next year, part of the project, which nobody has decided.\n\nGive the CFO the range of the saving and what it depends on, and commit to a moment before his deadline. “Between 100 and 250 thousand. The difference is line 2. I’ll check with the production manager tomorrow whether line 2 is in for next year, and send you one number with the assumptions on Thursday, a day before your deadline.”\n\nThen do exactly that. If line 2 is still undecided on Thursday, advise him to budget the conservative 100,000 and show the 150,000 upside separately, with what has to happen for it.",
            "split": "Give the CFO"
          },
          "ask": [
            "r2",
            "r4",
            "c1"
          ]
        },
        {
          "id": "bluff",
          "title": "Never bluff",
          "teach": [
            "Never bluff. Bluffing, presenting a guess as fact, is found out sooner than you think: engineers and controllers test you, and after one made-up number every later number is doubted.\n\nWhat experts argue about: some seniors say clients pay for confidence, not “I’ll check”. The middle is calibrated confidence: say how sure you are. A sharp question for yourself: “What would I need to know to be sure, and who knows it?”"
          ],
          "why": [
            "A made-up figure is a claim that can be checked later. If it proves wrong, the listener knows your figures cannot be trusted and starts checking them all."
          ],
          "simpler": [
            "Think of an advert for a holiday flat with a made-up sea view. A guest who arrives and sees a car park no longer believes the other claims in the advert, even when those are true."
          ],
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "What you hear in projects: “I need a number, not a range. Just give me your best guess.”",
      "recall": [
        {
          "lintOk": "Putting it in writing seems reliable; the lesson says trust comes from a specific moment you keep, not from the channel.",
          "q": "A client asks a question. You do not know the answer yet and promise to come back to it. Which sentence gives him the most confidence?",
          "options": [
            "“You will hear from me as soon as I can.”",
            "“You will hear on Thursday at ten.”",
            "“I will ask my manager about it today.”",
            "“I will put the answer on paper for you.”"
          ],
          "answer": "“You will hear on Thursday at ten.”",
          "why": "With a day and a time he can see whether you keep your promise. “As soon as I can” sounds quick, but he does not know when he may chase you. Asking today is nice, but does not say when he hears something. Then do call at ten, even if you know nothing yet."
        },
        {
          "lintOk": "Apologising with a promise, or reassuring, are the usual first messages; the lesson asks for facts and a next moment.",
          "q": "A supplier reports that tomorrow’s delivery will not arrive and you do not yet know why. What do you put in your first message to the client?",
          "options": [
            "A full analysis of the cause, with the evidence attached",
            "An apology and a promise it won’t happen again",
            "What you know, what you do now, when you say more",
            "Reassurance that it is under control"
          ],
          "answer": "What you know, what you do now, when you say more",
          "why": "Otherwise the client will be waiting for nothing tomorrow, so he needs to know now. Say when he will hear more too, then he needn’t call you. You can’t keep a promise that it won’t happen again: you don’t even know the cause yet."
        },
        {
          "q": "A client asks how long a job will take. You only have an estimate with a low and a high value. What do you do?",
          "options": [
            "Give the average, as if it were already fixed",
            "Say nothing for now, until you are sure what it will be",
            "Give the highest value, so the client is happy",
            "Give both values, and when you will know more precisely"
          ],
          "answer": "Give both values, and when you will know more precisely",
          "why": "That way the client can already plan and allow for a setback. Also say what you still need to know to be more precise. If you give one number, they think it is fixed and are disappointed later."
        },
        {
          "lintOk": "A cynical but common reading of saying what you don't know; the lesson says it shows judgement.",
          "q": "When a consultant talks to the directors, they say what they know for sure, what they think and what they do not know. Why do the directors trust them for exactly that?",
          "options": [
            "They then know which statements they can build on",
            "It makes reports longer and more complete",
            "It lets them cover themselves if things turn out differently",
            "It shows they have plenty of experience with similar projects"
          ],
          "answer": "They then know which statements they can build on",
          "why": "If the consultant sounds equally sure about everything, the directors cannot tell a fact from a guess. If one thing turns out wrong, they doubt the rest too."
        },
        {
          "q": "In a meeting a director pushes for a decision now, but you will only have the figures tomorrow. Which response fits best?",
          "options": [
            "Say that making decisions is not your job here",
            "Give your best guess, since that beats nothing",
            "Promise a good answer and name when you will come back",
            "Push the decision to a later meeting of the group"
          ],
          "answer": "Promise a good answer and name when you will come back",
          "why": "You buy the time to do it well, and the moment turns delay into an agreement. A guess or pushing it on gives no such certainty."
        },
        {
          "q": "In a meeting you state a figure you cannot back up, because you do not want to admit you don’t know. What is the most likely result?",
          "options": [
            "It goes unnoticed, as the data is not at hand",
            "The client appreciates that you radiate certainty",
            "The figure is checked at the final report",
            "Every later figure you give is doubted"
          ],
          "answer": "Every later figure you give is doubted",
          "why": "Controllers and engineers test figures. One made-up figure that is found out makes them check all your other figures."
        }
      ],
      "practice": [
        {
          "q": "A client asks how a problem stands. You keep apart what you know, what you think and what you do not know yet. Match each statement to the right kind.",
          "kind": "match",
          "pairs": [
            [
              "Last week’s measurement shows a drop",
              "Know"
            ],
            [
              "That is probably due to the new way of working",
              "Think"
            ],
            [
              "Whether it holds on the night shift has not been measured yet",
              "Do not know yet"
            ]
          ],
          "why": "A measured fact you know, an explanation without proof is a thought, and what you have not measured you do not know yet."
        },
        {
          "q": "You cannot answer a question. Put the steps of a good response in order.",
          "kind": "order",
          "items": [
            "Say you do not know yet",
            "Name a specific moment when you will come back",
            "Find out the answer",
            "Come back at the agreed moment"
          ],
          "why": "First be honest, then make an appointment, then do the work and finally keep the appointment: that last step makes the rest credible."
        }
      ],
      "situation": {
        "scene": "You’re at a grid operator, presenting pilot results. A senior asset manager, who looks after the grid equipment over its whole life, interrupts: “Did you correct for the storm in week 4? That week had three times the normal faults.” Faults are breakdowns in the grid. You didn’t know about the storm.",
        "ask": "What do you say?",
        "model": "“I didn’t know about the storm, thanks. That could affect the week 4 numbers. I’ll check how many of the cancellations that week were storm-related and send you the corrected figures by Thursday.” Then continue with the rest, marking week 4 as under review, and send the correction on Thursday.",
        "rubric": [
          "Admits not knowing without defending",
          "Names a specific action and moment to come back",
          "Continues the presentation without bluffing about the affected data"
        ],
        "pushback": {
          "lines": [
            "“You didn’t know about the storm? Then how can we trust any of these numbers?”",
            "“I don’t want a follow-up later. Either the result holds or it doesn’t. Which is it?”"
          ],
          "model": "“Good catch, I didn’t know, thank you. The other weeks come from the same source and weren’t hit by the storm, so that part stands. Whether the result holds without week 4, I can’t say right now, and I won’t guess. I’ll rerun it without that week and send it to you on Thursday.”",
          "rubric": [
            "Acknowledges the point without getting defensive",
            "Holds to not guessing while keeping what is solid",
            "Proposes a concrete follow-up with a time"
          ]
        }
      },
      "sayIt": "Explain to a new consultant in 60 seconds how to handle a question you can’t answer in front of a client.",
      "terms": [
        {
          "term": "Holding statement",
          "def": "What we know, what we’re doing, when you’ll hear more, used before the full picture is clear."
        },
        {
          "term": "Assumption",
          "def": "Something you treat as true for now without proof; name it so others can check it."
        },
        {
          "term": "Provisional view",
          "def": "A first opinion clearly marked as not yet confirmed."
        },
        {
          "term": "Range",
          "def": "A low and a high value instead of one number, with what decides where the answer lands."
        },
        {
          "term": "Bluffing",
          "def": "Presenting a guess as fact; it destroys trust once found out."
        }
      ]
    },
    {
      "id": "pm.stuck.askhelp",
      "gist": "Ask for help after a day or two of being stuck: say what you tried, what you are asking and when you need it.",
      "title": "Asking for help well",
      "pre": [
        {
          "q": "A junior consultant is stuck on an analysis. His senior is busy, and he does not want to look weak. When would the senior most like him to ask for help?",
          "options": [
            "Once the project really gets into trouble",
            "At the monthly review, with the facts in hand",
            "Early, after one or two attempts of his own",
            "When he is still stuck after a few weeks"
          ],
          "answer": "Early, after one or two attempts of his own",
          "why": "Early in the project a question is often answered in ten minutes. If you wait until the project is in trouble, it costs everyone days. Do try it yourself first, because then you know exactly what to ask."
        }
      ],
      "parts": [
        {
          "id": "when",
          "title": "Ask in time",
          "teach": [
            "Juniors wait too long because asking feels like admitting weakness. Seniors often see it the other way: the junior who asks well, early, is the one they trust with clients. Rule of thumb: stuck on the same thing for more than a day or two, and tried two approaches? Ask.\n\nAsking for help is not escalation. Escalation means taking a problem to someone with more authority so they decide; asking for help means getting advice and deciding yourself."
          ],
          "why": [
            "Each day stuck costs project time, while a short question puts someone with an overview quickly on track. Whoever waits until it really goes wrong ends up with a bigger, costlier problem."
          ],
          "simpler": [
            "Think of a hiker who doubts at the crossroads and shows a passer-by the map. That costs almost nothing. If the hiker waits until dark, a search party is needed."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "frame",
          "title": "Make helping easy",
          "teach": [
            "Framing a request means making it easy to help: context in two sentences, what you tried, your specific question, what you need and by when.\n\n“I’m stuck on reconciling the OEE data at the dairy plant. I tried matching on shift and on order number; neither fits. Do you know how MES systems usually calculate this? 15 minutes before Thursday would help.” MES is the shop-floor software that logs stops and output."
          ],
          "why": [
            "A busy senior decides quickly whether there is time to help. A request with context, attempt, question and deadline takes no working out, so it fits into a gap in the diary."
          ],
          "simpler": [
            "Think of someone who asks an uncle with a van for help moving a wardrobe: “It is measured and it fits in your van, could you do it on Saturday morning?” The uncle knows right away what is asked and what it takes."
          ],
          "example": {
            "kind": "worked",
            "text": "Week 4 at a food plant. Your analysis shows OEE, the share of planned time the lines make good product at full speed, is 71% in the system, but operators’ own stop logs suggest about 60%. You have spent three days trying to reconcile the two.\n\nYour manager is very busy. The steering group is in eight days and was expecting the baseline, the starting measurement.\n\nStop reconciling the two OEE figures alone. Send your manager four lines: context, what you tried, the question, a request for 15 minutes this week.\n\nIn parallel, ask the client’s process engineer: “Who knows exactly how the OEE in the system is calculated?” It is probably someone in IT or the MES team, and the answer may be one setting, such as short stops being excluded.\n\nFor the steering group, report it honestly as a finding: “The system shows 71%, the floor logs about 60%. We are checking which definition is right, and that gap is itself important.”",
            "split": "Stop reconciling"
          },
          "ask": [
            "r0"
          ]
        },
        {
          "id": "person",
          "title": "Pick the right person",
          "teach": [
            "Pick the right person.\n\nA senior colleague: method, experience, and political advice (“how do I handle this director?”). A specialist or engineer: technical facts. The client: how their organisation works. Peers, colleagues at your own level: “has anyone seen this before?”\n\nDifferent questions, different people. If the first person can’t help, ask someone else; don’t stop at one."
          ],
          "why": [
            "Each kind of knowledge sits with someone else: method with experience, facts with specialists, the organisation with the client. Ask the wrong person and you get a good answer to something else."
          ],
          "simpler": [
            "Think of a garden where the plants are wilting. The garden centre knows what the plant needs, the neighbour knows what the soil is like here and the owner knows where the sun falls. Each answer comes from someone else."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "client",
          "title": "The client as a source",
          "teach": [
            "The client as a resource: “You know this organisation much better than I do. Who would you talk to about this?”\n\nClients like being asked for advice, and it builds their ownership. That’s not weakness; it’s how good consultants find the shortcut. One limit: don’t hand them your homework. Ask for directions, not for the analysis."
          ],
          "why": [
            "The client knows the organisation from the inside and has to change themselves. Asking for directions brings in knowledge and lets the client think along, so the result becomes theirs too."
          ],
          "simpler": [
            "Think of a tourist who asks a local for the way. The local knows the busy streets and the café that is open, which gains more than reading a map for ages. The tourist asks for directions, not a whole travel plan."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "loop",
          "title": "Close the loop",
          "teach": [
            "Closing the loop: tell the person what you did with their advice and how it went. It costs one message and makes them glad to help next time.\n\nWhat experts argue about: struggling builds skill, but waiting costs the client. A common middle is a time box: try alone for a set time, say half a day, then ask. A sharp question for yourself: “What would I ask if I weren’t worried about looking junior?”"
          ],
          "why": [
            "Whoever hears what happened with their advice sees that helping was worthwhile. That makes the next question welcome, while silence gives the feeling that the time was lost."
          ],
          "simpler": [
            "Think of a pupil who uses a tip from the teacher and says: “It worked, my grade went up.” The teacher gladly gives another tip next time. If the teacher hears nothing, the tip seems to lead nowhere."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "What you hear in projects: “Why didn’t you come to me two weeks ago? This was a ten-minute question.”",
      "recall": [
        {
          "q": "You have been stuck for three days on two figures that do not match. Your manager is very busy. What do you send him, so that he can help quickly?",
          "options": [
            "The question whether he can look along for half an hour this week",
            "Four lines: context, what you tried, your question, your deadline",
            "The two files, asking whether he sees where it goes wrong",
            "The request to take the whole problem over from you for a while"
          ],
          "answer": "Four lines: context, what you tried, your question, your deadline",
          "why": "Then your manager has nothing to work out and can see right away whether a short reply is enough. If you only send the files, he has to redo your three days. And if you only ask for half an hour, he doesn’t know what it is about or how urgent it is."
        },
        {
          "q": "You need to know how the client’s organisation really decides on budgets. Whom do you ask first?",
          "options": [
            "A technical specialist in the subject matter",
            "A client employee who knows the organisation",
            "A fellow consultant working at another client",
            "The client’s website, for your own best guess"
          ],
          "answer": "A client employee who knows the organisation",
          "why": "On paper the director may decide, but in reality he always asks the plant manager first. Only someone who works there knows that. The website and a colleague at another client can’t tell you."
        },
        {
          "lintOk": "Escalation and sounding out the plan are believable hidden motives for the question; the lesson gives routes and ownership.",
          "q": "Your project is stuck on something you know little about. You ask the client: “Who would you talk to about this?” Why is that a good question?",
          "options": [
            "It tells you whom to escalate to later on",
            "It tells you whether the client still thinks the plan is a good idea",
            "It gives you time to keep thinking it over yourself",
            "The client knows who understands this, and gets involved that way"
          ],
          "answer": "The client knows who understands this, and gets involved that way",
          "why": "In an organisation you do not know, it takes long to find the right person. The client can name someone at once. And if they recommended somebody themselves, they also want it to work. That makes it a little bit their solution."
        },
        {
          "q": "A senior colleague gave you advice and it helped. You want them to be glad to help you again next time. What do you do?",
          "options": [
            "Tell them what you did and how it went",
            "Thank them for their time straight away",
            "Help them with something too next time",
            "Mention it in your next annual review"
          ],
          "answer": "Tell them what you did and how it went",
          "why": "They then hear that their time was worth it. Saying thanks is polite, but then they still do not know whether it worked. Many people ask for advice and are not heard from again. A message of two sentences is enough."
        },
        {
          "q": "You have been stuck for two days joining two data files, and you have tried two approaches. What do you do?",
          "options": [
            "Send a short request for help with what you tried",
            "Try a third approach before you bother someone",
            "Mention it in next week’s team meeting",
            "Do other work first, and look at it fresh later"
          ],
          "answer": "Send a short request for help with what you tried",
          "why": "After two days and two approaches you know enough for a good question, and someone else may see it in ten minutes. A third approach feels diligent, but costs another day. If you leave it or wait for the meeting, the project stands still in the meantime."
        }
      ],
      "practice": [
        {
          "q": "You are a consultant at a client and are stuck on four points. Match each question to the person who can answer it best.",
          "kind": "match",
          "pairs": [
            [
              "How firmly can I say no to a client who keeps wanting more?",
              "A senior colleague from your own firm"
            ],
            [
              "Is this noise from the pump normal or a warning sign?",
              "A technical specialist"
            ],
            [
              "Which department holds the budget for the extra training?",
              "Someone at the client"
            ],
            [
              "Is your project also being delayed by this supplier?",
              "A colleague with a similar project"
            ]
          ],
          "why": "A senior has said no to a client more often. A specialist can hear whether the pump is failing. Who holds the budget is something the client knows best. And a colleague with a similar project runs into the same things as you right now."
        },
        {
          "q": "You are stuck and want to ask for help well, without bothering anyone too early. Put the steps in order.",
          "kind": "order",
          "items": [
            "Try two approaches yourself",
            "Pick the right person",
            "Send a short request for help",
            "Report back how it went"
          ],
          "why": "First your own attempt, so the question is sharp; then the right person, then the request and finally the feedback that keeps the relationship warm."
        }
      ],
      "situation": {
        "scene": "You’re at a grid operator, two weeks into leading your first project alone. The head of execution ignores your meeting invitations. You don’t know whether to escalate, keep trying, or go around him. The partner at your firm, a senior co-owner who is responsible for this client, knows it well.",
        "ask": "What do you do?",
        "model": "Ask the partner, framed so it’s easy: “The head of execution hasn’t responded to three invitations. I tried e-mail, his assistant and a quick word in the corridor. Would you approach it differently, or is there history I should know? Fifteen minutes this week would help.” I’d also ask my client sponsor: “Who would you talk to, to get his time?” Then act, and tell both what I did.",
        "rubric": [
          "Asks for help early instead of struggling alone",
          "Frames the question with context, what was tried and a clear ask",
          "Uses the client as a resource too, and closes the loop"
        ],
        "pushback": {
          "lines": [
            "“You’re the lead now. If you come to me after two weeks, the client will wonder why we sent you.”",
            "“Have you actually tried walking into his office? Invitations are easy to ignore.”"
          ],
          "model": "“Fair, I don’t want you to take it over. I’ve tried three invitations, his assistant and one chat in the corridor; tomorrow I’ll walk in. What I’m asking is fifteen minutes of your view: what does he care about, and who does he listen to? Then I’ll handle it myself.”",
          "rubric": [
            "Acknowledges the concern about his role as lead",
            "Names what he already tried and what he needs",
            "Proposes a specific, limited request for help"
          ]
        }
      },
      "sayIt": "Explain to a junior colleague in 60 seconds when and how to ask a senior for help.",
      "terms": [
        {
          "term": "Framing a request",
          "def": "Context, what you tried, the specific question, what you need by when."
        },
        {
          "term": "Closing the loop",
          "def": "Telling someone what you did with their help."
        },
        {
          "term": "Client as a resource",
          "def": "Using the client’s knowledge of their own organisation to find the way."
        },
        {
          "term": "Escalation",
          "def": "Taking a problem to someone with more authority so they decide, as opposed to asking for advice."
        },
        {
          "term": "MES",
          "def": "Manufacturing execution system: the shop-floor software that logs orders, stops and output per machine."
        },
        {
          "term": "OEE",
          "def": "Overall equipment effectiveness: the share of planned time a line makes good product at full speed."
        }
      ]
    },
    {
      "id": "pm.stuck.experiment",
      "gist": "Take a reversible decision quickly and test it with a small experiment, with a hypothesis and an agreed stop criterion; analyse irreversible decisions carefully.",
      "title": "Acting under uncertainty",
      "pre": [
        {
          "lintOk": "Rolling out and watching is what many teams really do; the lesson asks for a small test with a measure first.",
          "q": "Twelve planners work with the same schedule. You have thought of a new rule, but are not sure whether it helps. What is the best approach?",
          "options": [
            "Collect figures for another month, until you are sure",
            "Introduce the rule to the whole group and look at the figures after a month",
            "Let the planner with the most experience decide whether it is a good rule",
            "Have two planners try the rule for two weeks and count what changes"
          ],
          "answer": "Have two planners try the rule for two weeks and count what changes",
          "why": "A small trial says more than another month of figures about the old way. If you introduce it to the whole group and it does not work, you have to undo something for twelve people. Even someone with a lot of experience has never seen this rule at work."
        }
      ],
      "parts": [
        {
          "id": "doors",
          "title": "Reversible or not",
          "teach": [
            "You’ll rarely get certainty. The question is not “are we sure?” but “what’s the cost of being wrong, and can we undo it?”\n\nA reversible decision, like a new meeting format, a planning rule or a board on the wall, can be made fast and tested. An irreversible decision, like buying a machine, changing a shift contract or announcing a reorganisation, deserves slow, careful analysis. These are called two-way doors (you can go back) and one-way doors (you cannot)."
          ],
          "why": [
            "What you can reverse costs little when it goes wrong, so learning by doing is cheap. With something irreversible the error stays, which is why thinking ahead pays off there."
          ],
          "simpler": [
            "Think of a sofa you may try at home and send back, next to a kitchen that has been cut to measure. With the sofa you need not think long, with the kitchen you do."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "design",
          "title": "Design a small experiment",
          "teach": [
            "Design a small experiment: a time-boxed test with a measure. Start from a hypothesis, a guess you can prove wrong: “If planners confirm crew and material two days ahead, cancellations drop.”\n\nThe smallest test: two planners, two weeks, about 40 jobs. What you’ll measure, and against what. And, agreed before you start, the stop criterion: what result means continue and what means stop."
          ],
          "why": [
            "A hypothesis and a measure let the outcome decide whether the idea works. If you agree the stop criterion in advance, nobody can read the figures afterwards so that they confirm their own preference."
          ],
          "simpler": [
            "Think of a baker who tries a new recipe in a small batch of dough before the shop sees it, with it decided beforehand what a successful loaf is. Only when the loaf meets that standard does the recipe go into the shop."
          ],
          "example": {
            "kind": "faded",
            "text": "At a grid operator, the team has argued for three weeks about whether planners should call the contractor, the outside firm whose crews do the work, two days before each job to confirm crew and material. Some say it will eat planner time; others say it will cut cancellations.\n\nThere is no data. Cancellations in the region are 16% of planned jobs.",
            "ask": "What would you do next?",
            "reveal": "This is reversible and cheap, so test it instead of debating. Two planners call ahead for two weeks on about 40 jobs; the other planners work as usual. Measure cancellations in both groups and minutes per call.\n\nAgree in advance: if cancellations in the test group drop by at least a third, to about 11% or lower, and calls take under 10 minutes on average, roll it out; otherwise drop it. At 6 minutes a call, 40 jobs cost 4 hours, small next to one cancelled crew day. Tell the team clearly it’s a test, and present the result together."
          },
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "resist",
          "title": "Experiments lower resistance",
          "teach": [
            "Experiments lower resistance. “We’ll try it for two weeks, then decide together” is much easier to say yes to than “from Monday this is the new way”. But keep the promise: evaluate openly, and actually stop if it doesn’t work.\n\nTypical failures: no comparison group, two changes at once, or a test team that gets so much attention it works there and nowhere else."
          ],
          "why": [
            "A trial with an end date feels like a loan rather than a decision, so there is less to object to. If you keep your promise to stop, people believe the next trial too."
          ],
          "simpler": [
            "Think of a gym that announces a new timetable as a trial period. Members say yes more easily to a trial than to a new fixed timetable. If the gym really stops when it does not work, members believe the next trial again."
          ],
          "ask": [
            "r4",
            "c0"
          ]
        },
        {
          "id": "speed",
          "title": "How fast is fast enough",
          "teach": [
            "What experts argue about: speed. In his letter to shareholders for 2015, published in April 2016, Jeff Bezos called reversible decisions “two-way doors” that small groups should make fast. Critics note that “small” changes can be hard to undo socially once people are used to them.\n\nSo ask: “What would it cost to go back, in money and in trust?” And when you don’t know what to do, say: “We don’t know yet. Here’s the smallest thing that would tell us.”"
          ],
          "why": [
            "Deciding fast works for what really can be undone. Because habits and expectations make reversing harder than it looks, you ask what going back costs in money and in trust."
          ],
          "simpler": [
            "Think of a barber who quickly tries a new price for a haircut. Reversing looks easy, but customers have got used to the new price and see the old price as a rise."
          ],
          "ask": [
            "r5",
            "c1"
          ]
        },
        {
          "id": "safety",
          "title": "Never experiment with safety",
          "teach": [
            "The limit: never experiment with safety. Switching procedures, lockout (locking a machine’s energy off with a personal padlock) and the five safety rules for electrical work (set out in the European standard EN 50110; in the Netherlands, NEN 3140) are not up for a quick test, whatever the pressure.\n\nThose rules: disconnect; secure against reconnection; verify absence of voltage; earth and short-circuit; protect against adjacent live parts."
          ],
          "why": [
            "A safety rule exists because an error here can be an accident to a person. A trial that fails must not hurt anyone, so there is no safe way to experiment here."
          ],
          "simpler": [
            "Think of a painter on a ladder. How the paint is applied, the painter may try and adjust. But setting the ladder firmly is not tested by seeing whether it falls over."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What you hear in projects: “We can’t change anything until we’re sure it works.”",
      "recall": [
        {
          "q": "A planner makes 45 confirmation calls of 8 minutes each. How many hours is that?",
          "options": [
            "0.13 hours",
            "3.6 hours",
            "0.75 hours",
            "6 hours"
          ],
          "answer": "6 hours",
          "hint": "Keep track of the unit after each step of your sum.",
          "why": "45 calls of 8 minutes is 360 minutes, and that is 6 hours. A quick sum like that shows whether it is worth doing something about it."
        },
        {
          "q": "You get four change proposals. Which decision deserves the slowest, most careful analysis?",
          "options": [
            "A new agenda for the weekly meeting",
            "A trial of a new planning rule with two planners",
            "Changing the shift contract for 200 operators",
            "Moving a board to another wall"
          ],
          "answer": "Changing the shift contract for 200 operators",
          "why": "It is hard to undo and affects many people; reversible changes can be tested."
        },
        {
          "q": "You start an experiment with a new planning rule. When do you agree which result means continue or stop?",
          "options": [
            "Before the experiment starts",
            "As soon as the experiment gives first results",
            "When the result turns out disappointing",
            "At the end, together with the team"
          ],
          "answer": "Before the experiment starts",
          "why": "Once you know the result, you can always find a reason to call it good. If you agree beforehand what is enough, nobody has to argue about it later."
        },
        {
          "q": "Your team at a grid operator tries out a small change every week. If it does not work, you undo it. With what do you never do that?",
          "options": [
            "How planners report that material is in",
            "The order in which crews get their jobs",
            "Who calls the customer when a job runs late",
            "How technicians take the voltage off a cable"
          ],
          "answer": "How technicians take the voltage off a cable",
          "why": "If that goes wrong once, someone can get a shock, and you cannot undo that. Fixed safety steps like these are called a switching procedure. The other three you can simply change back after a bad week."
        },
        {
          "q": "A team tests a new way of working and introduces a second change at the same time. What goes wrong?",
          "options": [
            "You cannot tell which of the two caused the result",
            "The test runs longer than the agreed period",
            "The people involved get less attention than normal",
            "The result says nothing about the rest of the organisation"
          ],
          "answer": "You cannot tell which of the two caused the result",
          "why": "When two things change together, you cannot assign the effect to one cause, so you cannot decide which one to keep."
        },
        {
          "q": "In the trial a small change did not do what you had hoped. Undoing it takes an hour, but the team has been putting it off for three weeks. What is the most likely reason?",
          "options": [
            "The team is too busy with the ordinary work",
            "People are used to it, and going back feels like a loss",
            "The team is waiting for the sponsor to approve undoing it",
            "The team no longer quite knows how it went before"
          ],
          "answer": "People are used to it, and going back feels like a loss",
          "why": "A new habit quickly becomes the norm. Whoever has to give it up feels they are losing something, even though it was a trial. Being busy sounds logical, but in three weeks you can find an hour. And someone who forgot the old way or needed permission would have asked. So say beforehand when a trial stops."
        }
      ],
      "practice": [
        {
          "q": "You think a shorter checklist prevents errors and want to try that out on a small scale. Afterwards nobody should be able to say you talked the result your way. Put the steps in order.",
          "kind": "order",
          "items": [
            "Write down what you expect to happen",
            "Agree how you measure that expectation and when you stop",
            "Run the trial",
            "Discuss the result with the team"
          ],
          "why": "What you need to measure follows from your expectation. If you agree that before you start, you cannot pick the figure that suits you afterwards. Then you run the trial, and you have something honest to discuss."
        },
        {
          "q": "A team tests a new planning rule. Which mistakes in the set-up make the result unreliable? Tick all that apply.",
          "kind": "all",
          "options": [
            "The test team gets a lot of extra attention",
            "The stop criterion is agreed in advance",
            "There is no comparison group",
            "The result is discussed honestly with the whole team"
          ],
          "answers": [
            "The test team gets a lot of extra attention",
            "There is no comparison group"
          ],
          "why": "Extra attention can explain the effect, and without a comparison group you do not know what would have happened without the change."
        }
      ],
      "situation": {
        "scene": "You’re at a plastics plant. The production manager wants to move all changeovers, switching a machine from one product to the next, to the start of each shift, but the shift leads say it will create chaos. Both sides are certain. The discussion has taken four meetings.",
        "ask": "What do you propose?",
        "model": "“We can keep discussing, or we can find out. I propose we try it on one line for two weeks. We measure changeover time and output on that line against the others. If output doesn’t drop and changeovers get shorter, we extend it; if not, we stop. Shall we agree those criteria now?”",
        "rubric": [
          "Turns the debate into a small, reversible test",
          "Defines what to measure and a comparison",
          "Agrees continue and stop criteria up front"
        ],
        "pushback": {
          "lines": [
            "“An experiment? I’ve heard both sides for four meetings. I know it’s right; it just needs doing.”",
            "“And if you test it on one line, the shift leads will make sure it fails.”"
          ],
          "model": "“I understand you want it settled. A two-week trial on one line settles it with facts instead of a fifth meeting. To keep it fair, we agree up front, with you and the shift leads, what counts as success. If it works, it goes plant-wide.”",
          "rubric": [
            "Acknowledges his impatience and his concern",
            "Holds to testing before a plant-wide decision",
            "Proposes a concrete trial with criteria agreed up front"
          ]
        }
      },
      "sayIt": "Explain to a client manager in 60 seconds why a small experiment is often better than more analysis.",
      "terms": [
        {
          "term": "Reversible decision",
          "def": "A decision you can undo cheaply, so you can decide fast and test."
        },
        {
          "term": "Irreversible decision",
          "def": "A decision that is hard or costly to undo, which deserves careful analysis."
        },
        {
          "term": "Experiment",
          "def": "A small, time-boxed test with a measure and stop criteria agreed in advance."
        },
        {
          "term": "Hypothesis",
          "def": "A specific guess about cause and effect that a test can prove wrong."
        },
        {
          "term": "Stop criterion",
          "def": "The result, agreed before the test, that means you stop instead of rolling out."
        },
        {
          "term": "Five safety rules",
          "def": "The fixed steps before electrical work: disconnect, secure against reconnection, verify absence of voltage, earth and short-circuit, protect against adjacent live parts."
        }
      ]
    },
    {
      "id": "pm.stuck.cynefin",
      "gist": "Choose your approach by the kind of problem: for a complicated problem seek an expert or analysis, for a complex one probe with small experiments.",
      "title": "What kind of problem is this? Cynefin",
      "pre": [
        {
          "q": "Customers often cancel a job. A team has been working out why for two months, and keeps finding new causes that affect each other. What fits best now?",
          "options": [
            "Try in one district for two weeks whether calling ahead helps",
            "Collect figures for another month, now per district and technician",
            "Ask a statistician to pull the causes apart",
            "Copy the way of working of a region with few cancellations"
          ],
          "answer": "Try in one district for two weeks whether calling ahead helps",
          "why": "When causes affect each other, you learn more from a small trial than from more calculation. If it fails, the damage is small. A statistician is a good choice when there is one answer to be found. What works in another region may turn out differently here."
        }
      ],
      "parts": [
        {
          "id": "intro",
          "title": "Fit the approach",
          "teach": [
            "Projects often get stuck because the approach does not fit the kind of problem. The Cynefin framework (pronounced kuh-NEV-in, Welsh for “habitat”) by Dave Snowden helps you see that. It became known through an article by Snowden and Mary Boone in Harvard Business Review (2007).\n\nIt distinguishes four kinds of situation, plus a fifth: disorder (now also called “confused”), when you do not know which one you are in."
          ],
          "why": [
            "An approach only works if it fits how cause and effect relate. Pick the wrong one and you work hard in a way that does not touch the problem."
          ],
          "simpler": [
            "Think of a carpenter with a toolbox: a hammer suits a nail, but not a screw. Whoever picks the tool without looking at the job damages the wood."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "known",
          "title": "Simple and complicated",
          "teach": [
            "Simple (later renamed “obvious”, then “clear”): cause and effect are obvious to everyone. You recognise the situation, categorise it and apply the known way of working (sense, categorise, respond).\n\nComplicated: there is an answer, but you need an expert or an analysis. You investigate and analyse, and then act (sense, analyse, respond). A vibrating pump or an OEE calculation that does not add up is usually complicated: find the specialist."
          ],
          "why": [
            "When the link between cause and effect is fixed, the answer already exists somewhere: in a procedure or with an expert. Looking at that source saves a lot of experimenting."
          ],
          "simpler": [
            "Think of a watch that has stopped. You need not experiment: a watchmaker looks, finds the cause and repairs it. The answer already exists; you only have to fetch an expert for it."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "complex",
          "title": "Complex: small probes",
          "teach": [
            "Complex: you see cause and effect only in hindsight, because people and factors react to each other. Analysis helps little. You run small safe-to-fail probes, safe trials that are allowed to fail, see what they produce and amplify what works. Snowden and Boone call this probe, sense, respond.\n\nHow a new way of working lands in an organisation is almost always complex. That is where a small experiment with a stop criterion agreed in advance fits."
          ],
          "why": [
            "In complex problems factors react to each other, so every intervention changes the picture. Only small, safe probes show what really happens, without a failure costing much."
          ],
          "simpler": [
            "Think of planning a street party. You do not know how the neighbours will react, so you put out a small table and see what happens. What catches on you make bigger; what does not work you remove."
          ],
          "ask": [
            "r1",
            "c1"
          ]
        },
        {
          "id": "chaos",
          "title": "Chaos and the typical mistake",
          "teach": [
            "Chaotic: no time to understand. Act first to stabilise, as in a major breakdown or a safety incident; analyse only afterwards (act, sense, respond).\n\nThe typical mistake in a stuck project: treating a complex problem as complicated. The team keeps analysing and waits for the one right answer, while there is none in advance. The reverse happens too: experimenting where an expert simply knows the answer."
          ],
          "why": [
            "When there is no time to understand, damage grows while you analyse; stabilising first gives room to think afterwards. Analysing a complex problem instead keeps your team going in circles."
          ],
          "simpler": [
            "Think of a pan that catches fire. You do not stop to work out why: you cover the pan and turn off the gas. Only afterwards is there time to look at how it happened."
          ],
          "model": {"id": "pm.stuck.cynefin.chaos", "after": 0},
          "ask": [
            "r2"
          ]
        },
        {
          "id": "cutup",
          "title": "Cut the problem up",
          "teach": [
            "What experts argue about: critics find Cynefin too vague to sort with, and people put the same problem in different domains. So use it as a conversation, not a stamp: “Do we know the answer, can an expert find it, or do we have to try it out?”\n\nA project often sits in several domains at once: the technology is complicated, the adoption complex. Then cut the problem up, as Snowden and Boone advise for disorder."
          ],
          "why": [
            "A project consists of parts with a different link between cause and effect. One approach for everything fits only one part, so you split it and choose per part."
          ],
          "simpler": [
            "Think of moving house. Loading furniture follows a fixed set of steps, but how the new neighbours receive you only becomes clear when you live there. Each part calls for its own approach."
          ],
          "example": {
            "kind": "faded",
            "text": "Week 9 at a food plant. Your project should halve film waste on the packing lines. The team has analysed data for two months: waste correlates with the shift, the product, the film supplier, the temperature in the hall and the operator’s experience. Every analysis finds a new correlation. The sponsor asks for “finally the real cause”.\n\nOne thing is clear: line 3 wastes a lot of film when threading a new reel, and the packing machine’s supplier has a set-up procedure for that.",
            "ask": "What would you do now?",
            "reveal": "Cut the problem up. Threading the reel on line 3 is complicated: there is an answer and the machine supplier has it. Have that procedure introduced and measure the effect.\n\nThe rest is probably complex: many factors reacting to each other, with no single real cause. Stop analysing there. Choose three small safe-to-fail probes of two weeks with the team, such as a fixed start check per shift, a different product sequence and an experienced operator alongside a new one. Measure waste per probe and continue with what works.\n\nTell the sponsor honestly: “There is probably no single cause. Trying things will get us further, faster, than more analysis.”"
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What you hear on projects: “We first need to understand exactly how it works, or we’ll do something wrong.”",
      "recall": [
        {
          "q": "A press now and then makes a sheet that is too thin. The cause can be calculated, but that takes technical knowledge. The Cynefin model has four kinds of problems. Which kind is this?",
          "options": [
            "Simple: anyone sees at once what to do",
            "Complicated: an expert can find the answer",
            "Complex: you find out what works by trying",
            "Chaotic: you have to step in before you understand it"
          ],
          "answer": "Complicated: an expert can find the answer",
          "why": "There is a right answer, but not everyone sees it. Then it pays to have an expert calculate. With a complex problem even an expert cannot predict it, for example because it depends on how people react."
        },
        {
          lintOk: 'De opties zijn gesproken bezwaren tegen het voorstel van de expert uit de vraag',
          "q": "A plant wants its shifts to help each other more. People react differently than expected, and why is clear only afterwards. An expert says: “Give me three weeks, and I will work out what works.” What is the best objection?",
          "options": [
            "“Three weeks is too short for a plant of this size.”",
            "“Someone from outside knows the shifts too little for that.”",
            "“We cannot wait that long, it has to improve now.”",
            "“How the shifts react shows when you try something.”"
          ],
          "answer": "“How the shifts react shows when you try something.”",
          "why": "If you see only afterwards why something worked, there is nothing to work out beforehand. Do a small trial with two shifts and build on what catches on. More time or an insider does not change that. An expert does fit a question with one answer, such as a vibrating pump."
        },
        {
          "q": "A project has been stuck for weeks and the team writes a new report every week. Which mistake is the team probably making?",
          "options": [
            "Calling in an expert too quickly for a breakdown",
            "Keep analysing where you should be trying",
            "Collecting too little data before a decision",
            "Following the known way of working too strictly"
          ],
          "answer": "Keep analysing where you should be trying",
          "why": "A report helps if the answer can be calculated. After weeks without an answer that is probably not so here. Then try something small: in a few days you see what happens, and that says more than the next report. By then report number seven often knows no more than number six."
        },
        {
          "q": "New planning software is stuck on two points. The warehouse interface gives an error code that is in the manual. And the planners do not use the software; they keep reacting differently than expected. How do you tackle it?",
          "options": [
            "The interface with small trials, the planners with an expert",
            "The interface and the planners both with small trials",
            "The interface with an expert, the planners with small trials",
            "The interface and the planners both with an expert"
          ],
          "answer": "The interface with an expert, the planners with small trials",
          "why": "For the interface there is a right answer, and an expert finds it quickly. How planners react nobody can work out beforehand; you find out in a small trial. With one approach for both, you work wrongly on half of it. This cutting up is advised by Snowden and Boone, of the Cynefin model."
        },
        {
          "q": "A manager wants the same approach for any problem: first a week of investigation by an expert, and then do something. For which problem is that a good approach?",
          "options": [
            "A scale has read too high for months, and nobody knows why",
            "Shifts do not use a new board, for varying reasons",
            "A pipe has burst, and the hall is filling with water",
            "A report is late, because someone forgot a fixed step"
          ],
          "answer": "A scale has read too high for months, and nobody knows why",
          "why": "With the scale there is one answer, and an expert can find it. With the leak you must act at once: first shut it off and make the hall safe. The report calls for the known way of working. How shifts react to a board you learn with small trials. These are four kinds from the Cynefin model."
        }
      ],
      "practice": [
        {
          "q": "The Cynefin model sorts problems by how you find the solution. Match each situation to the kind.",
          "kind": "match",
          "pairs": [
            [
              "The printer shows a message, and the sticker says what to do then",
              "Simple: you follow what is already known"
            ],
            [
              "A motor vibrates, and measurements can show why",
              "Complicated: an expert can work it out"
            ],
            [
              "Crews start making their own shift schedule, and nobody knows how that will turn out",
              "Complex: you discover it by trying"
            ],
            [
              "Hot steam is spraying from a pipe with people next to it",
              "Chaotic: you step in at once"
            ]
          ],
          "why": "If the solution is known, there is nothing to investigate. If an expert can calculate it, ask them. If you cannot predict how people will react, try something small. And with direct danger you make it safe first and look for the cause afterwards."
        },
        {
          "q": "Some problems you can work out in advance. With others you find out what works by trying: those we call complex. Which signs point to such a complex problem? Select all that apply.",
          "kind": "all",
          "options": [
            "An expert can find the answer",
            "Analysis keeps turning up new links",
            "The answer is in a handbook",
            "People react unpredictably to the change",
            "You see cause and effect in hindsight"
          ],
          "answers": [
            "Analysis keeps turning up new links",
            "People react unpredictably to the change",
            "You see cause and effect in hindsight"
          ],
          "why": "If people react differently each time, you cannot work out in advance what will happen. More analysis then mostly gives more questions. If an expert or a handbook can give the answer, the problem is complicated at most."
        }
      ],
      "situation": {
        "scene": "You are at a grid operator. The team wants to analyse data for six more weeks to understand why field crews in one region use the new work order app and in another do not. The sponsor hesitates.",
        "ask": "What do you propose?",
        "model": "“I think analysis yields little here. Whether crews use an app depends on many things that react to each other: the crew lead, the coverage, habits. That is complex. I propose three small trials of two weeks in the lagging region: a crew lead as app coach, paper work orders removed at one depot, and an explanation in the start-of-shift meeting. We measure use per trial and extend what works.”",
        "rubric": [
          "Recognises the problem as complex",
          "Proposes small, safe trials instead of more analysis",
          "Says what is measured and what happens next"
        ],
        "pushback": {
          "lines": [
            "“Trials without understanding what’s going on? That’s gambling with my crews.”",
            "“Six weeks of analysis is surely more careful than just trying something?”"
          ],
          "model": "“Gambling would be rolling it out big. These trials are small, short and reversible, and we measure them. Six weeks of analysis will probably produce another list of correlations, not an answer. In six weeks we’ll have three real outcomes. What must definitely not go wrong, in your view? We’ll build that into the trials as a limit.”",
          "rubric": [
            "Acknowledges his concern for his crews",
            "Explains why small trials are more careful here",
            "Invites him to set limits for the trials"
          ]
        }
      },
      "sayIt": "Explain to a sponsor in 60 seconds why not every problem can be solved with more analysis.",
      "terms": [
        {
          "term": "Cynefin",
          "def": "A framework by Dave Snowden that sorts situations into simple, complicated, complex and chaotic, each with its own approach."
        },
        {
          "term": "Complicated",
          "def": "A situation with an answer that an expert or an analysis can find."
        },
        {
          "term": "Complex",
          "def": "A situation where cause and effect show only in hindsight; you learn through small trials."
        },
        {
          "term": "Safe-to-fail probe",
          "def": "A small, safe trial that is allowed to fail and teaches you something about a complex problem."
        },
        {
          "term": "Disorder",
          "def": "Cynefin’s fifth domain: you do not know which kind of situation you are in; then cut the problem up."
        }
      ]
    },
    {
      "id": "pm.stuck.blocker",
      "gist": "A blocker rarely says a hard no; start by understanding why, on Maurer’s three levels of resistance, because pushing usually makes it worse.",
      "title": "The person who blocks",
      "pre": [
        {
          "q": "A department head whose support you need says “yes” in every meeting, but does nothing. What is the best first step?",
          "options": [
            "Call them out on it in the next meeting",
            "Go straight to the sponsor and hand over the problem",
            "Ask them for a one-on-one conversation and listen",
            "Work around them through their own people"
          ],
          "answer": "Ask them for a one-on-one conversation and listen",
          "why": "First understand why they are not cooperating; calling them out in the group or escalating usually makes it worse."
        }
      ],
      "parts": [
        {
          "id": "recognise",
          "title": "What blocking looks like",
          "teach": [
            "A blocker is someone whose support you need and who does not give it: a department head who frees up nobody, a planner who ignores the new rule. Blocking rarely comes as a hard no. Usually you see delay, silence, or “good idea, but not right now”.\n\nThe first reflex is to push, or to work around them. Both usually make it worse. Start by understanding why, and first rule out plain capacity: does the other person even have time to cooperate?"
          ],
          "why": [
            "Whoever does not dare to say no puts things off. Delay and silence let a decision stall without anyone rejecting it, so there is nothing to respond to."
          ],
          "simpler": [
            "Think of a band member who says at every rehearsal: “It’ll be fine, I’ll learn the song,” and never does. No clear no ever comes, but nothing happens either."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "levels",
          "title": "Three levels of resistance",
          "teach": [
            "Rick Maurer, an American change consultant, distinguishes three levels of resistance, among others in his book Why Don’t You Want What I Want? (2002). Resistance here means: not cooperating with a change, openly or quietly.\n\nLevel 1, “I don’t get it”: information is missing. Level 2, “I don’t like it”: an emotional reaction, such as fear of losing status or work. Level 3, “I don’t like you”: it is about the relationship, with you or with whoever you represent."
          ],
          "why": [
            "Resistance has different causes: missing information, a feeling of loss or a poor relationship. Whoever does not tell the causes apart answers a different question and gets nowhere."
          ],
          "simpler": [
            "Think of someone who refuses a new phone. Maybe the menu makes no sense to them, they think it is ugly or they distrust the seller. Each reason calls for a different answer."
          ],
          "model": {"id": "pm.stuck.blocker.levels", "after": 0},
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "fit",
          "title": "The right answer per level",
          "teach": [
            "Each level asks for something different. Level 1: explanation, numbers, showing. Level 2: listening to what someone fears, and seeing what you can do about it. Level 3: building trust, keeping small promises, or letting someone else have the conversation.\n\nThe classic mistake: treating level 2 or 3 as level 1, and giving yet another presentation. More explanation to someone who feels threatened sounds like pressure."
          ],
          "why": [
            "More explanation only fixes lack of understanding. With fear or distrust a presentation feels like pressure, so the other person pulls back instead of thinking along."
          ],
          "simpler": [
            "Think of someone who is afraid of water and will not swim. Another explanation about the depth does not help. Sitting calmly by the pool and taking small steps does."
          ],
          "ask": [
            "r1",
            "c1"
          ]
        },
        {
          "id": "talk",
          "title": "The one-on-one talk",
          "teach": [
            "You have the conversation one-on-one, not in the group. Open with a fact and a question: “The planners haven’t been freed up yet. What makes it difficult?” Listen, and summarise what you hear.\n\nA strong question: “What would have to change for you to be able to support this?” An objection is often a condition in disguise. If the objection is fair, adjust the plan; that is not a loss."
          ],
          "why": [
            "In a group someone has to save face and so does not say what really holds them back. One-on-one that pressure falls away, and a fact with a question invites an honest answer."
          ],
          "simpler": [
            "Think of a colleague who keeps postponing an appointment. You walk to the car park together and ask: “What makes this difficult?” Then you hear a reason you never hear in the group."
          ],
          "example": {
            "kind": "worked",
            "text": "Week 4 at a grid operator. Your project should reduce cancellations of planned jobs. The head of work preparation, Ronald, was going to free up two work preparers, who get jobs ready, one day a week. Three weeks later: nothing. In the meeting he keeps saying: “It’ll be fine.”\n\nYou ask Ronald for coffee, one-on-one: “The two work preparers haven’t been freed up yet. What makes it difficult?” He hesitates, then: “My people get blamed for every cancellation. Your project is going to put that in black and white.”\n\nThat is level 2: fear, not lack of understanding. You summarise and ask what he needs. Agreement: the numbers are about the chain, not about individuals, and he sees them first. The following Monday the two are freed up.",
            "split": "You ask Ronald for coffee"
          },
          "ask": [
            "r2"
          ]
        },
        {
          "id": "escalate",
          "title": "Tell first, then escalate",
          "teach": [
            "Only if the conversation does not work do you escalate, and you tell them first: “I’m taking this to the sponsor, because we aren’t solving it together.”\n\nThis is not about resistance from a whole group after a go-live, but about one person whose yes you need. What experts argue about: is “resistance” a useful word, or a label that puts the blame on the other person? A sharp question for yourself: “What is the other person right about?”"
          ],
          "why": [
            "Someone who hears it is going to the sponsor can still respond and does not feel ambushed. Escalating without saying so breaks trust, and then the relationship you need is gone."
          ],
          "simpler": [
            "Think of a tenant who tells the landlord in advance: “If the nuisance continues, I will go to the housing association.” That is fair and leaves room. Going to the association without saying anything feels like a stab in the back."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What you hear on projects: “Good idea, really. Just not right now, we’re simply too busy.”",
      "recall": [
        {
          "q": "Maurer distinguishes three reasons why people hold back a change: they do not get it, they do not like it, or they do not trust you. A shift lead says: “Explain to me why this is needed.” Where do you start?",
          "options": [
            "They do not get it: you give explanation and figures",
            "They do not like it: you ask what they are afraid of",
            "They do not trust you: you let someone else tell it",
            "Nowhere: this is a plain question and not resistance"
          ],
          "answer": "They do not get it: you give explanation and figures",
          "why": "They ask for an explanation, so give that first. If they get it afterwards and still do not cooperate, something else is behind it: they are afraid of losing something, or they do not trust you. More figures no longer help then."
        },
        {
          "q": "A manager fears the project will make their department look bad. What helps least?",
          "options": [
            "Listening to what they really fear",
            "Agreeing how and by whom the numbers will be presented",
            "Giving yet another presentation on the benefits",
            "Letting them see the numbers first"
          ],
          "answer": "Giving yet another presentation on the benefits",
          "why": "The manager fears for his name, and benefits do not take that fear away. An extra presentation then feels like pressure. If he can see the figures first and have a say in how you present them, he need not fear a surprise."
        },
        {
          "q": "A manager whose cooperation you need is holding up your project. Why do you discuss that with them one-on-one?",
          "options": [
            "Because it is quicker than in a group",
            "Because the sponsor must not know about it",
            "Because the charter says so",
            "Because in a group they have to save face"
          ],
          "answer": "Because in a group they have to save face",
          "why": "With others present he does not like to admit that he is afraid of something. One on one he is more likely to tell you what holds him back. Then you have something to work with."
        },
        {
          "q": "You talked one-on-one with a manager who is holding up your project, with no result. Now you want to go to the sponsor, the boss behind the project. What do you do first?",
          "options": [
            "Approach their people directly",
            "Tell them yourself that you are going to",
            "Give it a few weeks to see if it improves",
            "Raise it in the team meeting"
          ],
          "answer": "Tell them yourself that you are going to",
          "why": "He should hear it from you and not from the sponsor. Perhaps he will then want to talk after all. If you do it behind his back, he won’t cooperate on anything afterwards."
        },
        {
          "q": "A planner keeps saying “good idea, but not right now” and the new rule goes nowhere. What is this usually?",
          "options": [
            "An open refusal that you have to fight head on",
            "Blocking by delay and silence, not a hard no",
            "Proof that the idea itself was badly chosen",
            "A sign that the planner already knows the rule"
          ],
          "answer": "Blocking by delay and silence, not a hard no",
          "why": "Whoever does not dare to say no puts things off. Delay and silence let a decision stall without anyone rejecting it."
        }
      ],
      "practice": [
        {
          "q": "You want to introduce a new way of working and three department heads hold it back. Each says something different. Match each statement to what you can best do.",
          "kind": "match",
          "pairs": [
            [
              "“I don’t see why we are doing this”",
              "Give an explanation, with figures"
            ],
            [
              "“This makes my department look bad”",
              "Ask what they are afraid of and listen"
            ],
            [
              "“I won’t just take this from you”",
              "Promise small things and keep those promises"
            ]
          ],
          "why": "If someone does not see the point, they lack information. If someone fears for their name, figures do not help: those make them more nervous. And if someone does not trust you yet, that changes once they notice a few times that you do what you say."
        },
        {
          "q": "A head of department is blocking your project. He is afraid of having less say later. Which responses help? Select all that apply.",
          "kind": "all",
          "options": [
            "Yet another presentation on the benefits",
            "Listening to what he is afraid of",
            "Calling him out on it in the meeting",
            "Asking what would have to change so that he can support it"
          ],
          "answers": [
            "Listening to what he is afraid of",
            "Asking what would have to change so that he can support it"
          ],
          "why": "He already knows the benefits, but they don’t take away his fear. If you listen first, you know what it is really about. If you ask what is needed, he can name a condition instead of saying no."
        }
      ],
      "situation": {
        "scene": "You are at a plastics plant. The logistics manager has been blocking a trial with smaller batches on the injection moulding machines, which inject plastic into a mould, for weeks: “That gives me more changeovers and a fuller floor.” The production manager, your sponsor, wants you to “just push on”.",
        "ask": "How do you handle it?",
        "model": "I ask him one-on-one what exactly he expects: how many more changeovers, how many more pallets on the floor. Then I see whether it is level 1 (he lacks numbers) or level 2 (he fears his warehouse will jam and he will be blamed). I put his objection into the trial as a condition: a maximum number of pallets in the hall; if we go above it, we stop. That makes him a co-designer instead of an opponent.",
        "rubric": [
          "Asks for the real objection instead of pushing on",
          "Recognises the level of resistance",
          "Turns the objection into a condition in the plan"
        ],
        "pushback": {
          "lines": [
            "“That man blocks everything. Every conversation with him is a waste of time. Just push on.”",
            "“If you put his objections into the trial, he’s won and the project slips even further.”"
          ],
          "model": "“I understand your frustration. Pushing on without him is possible, but he controls the trucks and the pallets, and then the trial jams on his floor. His objection is measurable: pallets in the hall. If we set that as a limit in the trial, it starts next week, with him on board. If that fails, I’ll take it to the plant manager with you.”",
          "rubric": [
            "Acknowledges the sponsor’s frustration",
            "Explains what pushing on would cost",
            "Offers a quick route and a fallback"
          ]
        }
      },
      "sayIt": "Explain to a junior colleague in 60 seconds how you deal with someone who blocks your project.",
      "terms": [
        {
          "term": "Blocker",
          "def": "Someone whose support you need and who does not give it, usually through delay or silence rather than a hard no."
        },
        {
          "term": "Resistance",
          "def": "Not cooperating with a change, openly or quietly; often a signal that something is missing or at stake."
        },
        {
          "term": "Three levels of resistance",
          "def": "Rick Maurer’s distinction: I don’t get it (information), I don’t like it (emotion), I don’t like you (relationship)."
        },
        {
          "term": "Objection",
          "def": "A concrete argument against the plan; often a condition under which someone could cooperate."
        }
      ]
    },
    {
      "id": "pm.stuck.pressure",
      "gist": "Under client pressure, slow down first: acknowledge it, name a call-back time and look for the real need, often smaller than the demand.",
      "title": "When the client pushes",
      "pre": [
        {
          "q": "An angry client director demands you deliver two weeks earlier. What is the riskiest response?",
          "options": [
            "Asking what is driving the new date",
            "Agreeing on the spot to calm them down",
            "Saying you’ll come back with options by the end of the day",
            "Checking with your own manager"
          ],
          "answer": "Agreeing on the spot to calm them down",
          "why": "A promise made under pressure that you can’t keep turns a hard moment into a broken commitment."
        }
      ],
      "parts": [
        {
          "id": "slow",
          "title": "Slow things down",
          "teach": [
            "When a client pushes hard, your first job is to slow down. Don’t defend, don’t promise.\n\nAcknowledge the pressure: “I hear this is urgent for you.” Then name a call-back moment: “Let me look at what’s realistic and call you back at 18:00.” A calm consultant who comes back with options is worth more than a quick yes."
          ],
          "why": [
            "Pressure forces a quick answer, and a quick answer is often a promise you cannot keep. By acknowledging and naming a moment, you win time without the client feeling ignored."
          ],
          "simpler": [
            "Think of an agent at an airport desk dealing with an angry traveller. The agent defends nothing and promises nothing, but says: “I hear this is upsetting. I will find out what is possible and come back to you.” That is how the tension drops."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "need",
          "title": "The real need",
          "teach": [
            "Facts first. What exactly was agreed? What is the status? What changed, for them or for you? Write it down before you call back.\n\nOften the pressure comes from above them: a board meeting, a customer complaint. Ask: “What do you need to show on Monday?” The real need, what they must actually achieve, is often smaller than the demand."
          ],
          "why": [
            "Behind a demand there is often something that someone has to show to someone else. Once you know that, you can deliver that, and it is usually less than the demand."
          ],
          "simpler": [
            "Think of a customer who shouts that the order must come today. If you ask why, it is about the birthday party on Saturday, and part of the order is enough."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "options",
          "title": "Separate demand and options",
          "teach": [
            "Separate the demand from the options. Rarely is it all or nothing.\n\nCan part go live? Can the board see results instead of a go-live, the day the new way of working starts for real? What is the risk of going faster, and who carries it?\n\nBring two or three options with your recommendation, like you would in any decision."
          ],
          "why": [
            "A demand shows two extremes: everything or nothing. Options with risk and advice show what lies between, so the client makes a choice rather than giving an order."
          ],
          "simpler": [
            "Think of a wedding that has to be brought forward. Instead of yes or no you propose: only the ceremony now and the party later. Then the bride and groom choose from real options."
          ],
          "example": {
            "kind": "worked",
            "text": "Friday 16:30. The production director of a metal plant calls: “The board meets Monday. The new planning on line 2 must be live by then, or this project is cancelled.”\n\nThe plan puts go-live in week 12; it is week 9. Day shift has been trained, night shift hasn’t. Your manager is on holiday until Monday.\n\nDon’t say yes or no on the phone. “I hear this is urgent for Monday. I’ll see what’s realistic and call you back at 18:00.” Find what drives it: he probably needs to show the board progress, not literally a full go-live.\n\nPrepare options: the director wants the new planning on line 2 live on Monday, and night shift isn’t trained yet. A: only the day shift goes live Monday, with you on the floor; night shift follows in week 11 after training. B: no go-live, but one page for the board with pilot results and a firm date. Full go-live with an untrained night shift risks a bad week the board will hear about.\n\nRecommend A. Message your manager’s stand-in or your partner before 18:00. Call back on time and offer to brief him for the board.",
            "split": "Prepare options"
          },
          "ask": [
            "r4"
          ]
        },
        {
          "id": "allies",
          "title": "Steering group and your own boss",
          "teach": [
            "The steering group, where the sponsor and senior managers decide, is your ally. Trade-offs between time, scope and risk belong there, not in a corridor with one angry manager.\n\nAnd tell your own manager before the client does. If the client escalates to your partner, the senior co-owner of your firm who answers for this client, you want the partner to hear it from you first."
          ],
          "why": [
            "Trade-offs between time, scope and risk are sponsor decisions. In a corridor an angry manager decides without the whole picture. Your own boss should hear it from you, otherwise they hear it with the client’s colouring."
          ],
          "simpler": [
            "Think of a hotel receptionist whom a guest asks to move a booked conference to tomorrow. The receptionist does not decide that at the desk, but takes it to the manager and tells the director before the guest does."
          ],
          "ask": [
            "r2",
            "r3"
          ]
        },
        {
          "id": "own",
          "title": "When the client is right",
          "teach": [
            "Sometimes the client is right and you did slip. Then own it quickly and plainly, and say what you’re doing about it.\n\nTypical failures: a yes on the phone that you regret by Monday, or defending so hard you win the argument and lose the client. A sharp question for the call-back: “What happens on Monday if we change nothing?”"
          ],
          "why": [
            "Whoever immediately admits what went wrong removes the fight the client is braced for. A concrete fix restores trust, whereas defending wins the argument and loses the client."
          ],
          "simpler": [
            "Think of a builder whose handover is late. The builder says straight away: “That is my mistake, this is what I will do about it.” The client is then readier to think along than after an argument."
          ],
          "ask": [
            "r5",
            "c1"
          ]
        }
      ],
      "said": "What you hear in projects: “I don’t care how, I need this done by Monday. Otherwise I’m calling your boss.”",
      "recall": [
        {
          "q": "A client calls and demands a promise right now. You don’t know the facts yet. What do you do first?",
          "options": [
            "Explain what caused the delay in the first place",
            "Promise to do your very best to make it work",
            "Slow down, acknowledge it, say when you’ll call back",
            "Put two options forward at once and let them choose"
          ],
          "answer": "Slow down, acknowledge it, say when you’ll call back",
          "why": "Calm and a clear moment to return beats defending or promising in the heat of it. Options come after that, once you know the facts."
        },
        {
          "lintOk": "All four are questions one really asks under pressure; only asking what must be shown reaches the need.",
          "q": "A client angrily demands that everything is ready next week. Which question often reveals that less is really needed?",
          "options": [
            "“What do you need to show on Monday?”",
            "“Why didn’t you tell me about this earlier?”",
            "“Who else has a view on this?”",
            "“How many people do you have for this?”"
          ],
          "answer": "“What do you need to show on Monday?”",
          "why": "Perhaps his boss only wants to see a working example on Monday. Then the rest doesn’t have to be ready yet. If you ask why he didn’t say so earlier, the talk turns to blame."
        },
        {
          "q": "A client wants the project finished sooner. Then something has to give: more risk, or delivering less (scope). Where is that choice made?",
          "options": [
            "With the manager who is hit the hardest",
            "Within the project team, where the knowledge is",
            "With the consultant, who has the overview",
            "In the steering group, together with the sponsor"
          ],
          "answer": "In the steering group, together with the sponsor",
          "why": "More risk or less result changes what was agreed with the sponsor, so the sponsor gets to choose. The team and you supply the information for it. If you decide it yourselves, the sponsor can reverse it later."
        },
        {
          "q": "An angry client says: “Tomorrow I am calling your partner.” Your partner is a co-owner of your firm and knows nothing about it yet. What do you do first today?",
          "options": [
            "Ask the client what bothers them most",
            "Call your partner and tell them what is going on",
            "Give the client one point, so that they do not call",
            "Write down the facts, in case your partner asks for them"
          ],
          "answer": "Call your partner and tell them what is going on",
          "why": "If your partner first hears it from an angry client, that is the only story they know. If they know what is going on, they can answer calmly tomorrow. After that you go on talking to the client: still needed, but it may not stop the call. If you give something away to prevent it, they learn threats work."
        },
        {
          "q": "A client wants a full go-live on Monday. Which approach fits best?",
          "options": [
            "Say no, and explain why the plan is fixed",
            "Say yes, and ask the team to work on the go-live at the weekend",
            "Put forward two or three options, with the risk and your advice",
            "Propose one middle way the client will surely accept"
          ],
          "answer": "Put forward two or three options, with the risk and your advice",
          "why": "A demand looks like all or nothing, but there is a lot in between. With options the client chooses and knows the risk. One middle way seems handy, but then you choose for them. And a weekend of work does not by itself make a go-live safe."
        },
        {
          "q": "The client is right: you have slipped. What do you do?",
          "options": [
            "Admit it straight away, and say what you will do",
            "First explain how it came about, and then admit it",
            "Admit it, and promise it will not happen again",
            "Respond once you have the new schedule ready"
          ],
          "answer": "Admit it straight away, and say what you will do",
          "why": "The client expects an argument, and you take that away by admitting it quickly. With a plan alongside they have something to trust. If you start with the explanation, they hear an excuse. And “it will not happen again” does not say how you solve this."
        }
      ],
      "practice": [
        {
          "q": "A client calls angrily and demands something from you. You do not know yet whether he is right. Put in order what you do during the call and after it.",
          "kind": "order",
          "items": [
            "Acknowledge the pressure",
            "Say when you will call back and hang up",
            "Find out what is true and write down the facts",
            "Prepare options with advice"
          ],
          "why": "Once the client feels heard and knows when you will call, he can hang up. Then you have the calm to find out what is true. Only with those facts can you think of options you can really deliver."
        },
        {
          "q": "A client puts pressure on you over the phone: his board wants everything ready next week. Which replies help you move forward? Select all that apply.",
          "kind": "all",
          "options": [
            "“I hear this is urgent; I will call you back this afternoon”",
            "“This is not my fault, the plan was not feasible”",
            "“What does the board need in order to continue?”",
            "“I will sort it, you will hear no more about it”"
          ],
          "answers": [
            "“I hear this is urgent; I will call you back this afternoon”",
            "“What does the board need in order to continue?”"
          ],
          "why": "If you say when you will call back, he knows you are working on it and you get time to think. If you ask what the board needs, sometimes a part turns out to be enough. Defending yourself or promising everything solves nothing."
        }
      ],
      "situation": {
        "scene": "You’re at a grid operator. In a steering group, a regional director says sharply: “Your pilot is three weeks late. I was promised results in September.” The delay came from late IT system access, which you escalated in time in the July steering group, but the director missed that meeting.",
        "ask": "How do you respond in the meeting?",
        "model": "Stay calm and start with the facts, without blaming. “You’re right, we’re three weeks behind the September date. The cause was the late system access, which we raised in the July steering group. Here’s where we are now, and two options to recover part of the delay.” Then let the sponsor and the group choose.",
        "rubric": [
          "Stays calm and acknowledges the delay without defensiveness",
          "Gives the facts, including the earlier escalation, without blaming",
          "Moves to options for the steering group to decide"
        ],
        "pushback": {
          "lines": [
            "“I don’t care whose fault it was. I was promised September and now I have nothing.”",
            "“Escalated? Then why didn’t I hear about it? That’s your job too.”"
          ],
          "model": "“You’re right to expect results, and I’m sorry this lands on you. The delay came from IT access; I raised it in the July steering group, which you missed. I should have called you directly as well. The first results are ready in three weeks, and until then you get a short update from me every Friday.”",
          "rubric": [
            "Acknowledges his frustration without blaming",
            "Restates the facts calmly and owns his part",
            "Proposes a concrete new date and how he will be kept informed"
          ]
        }
      },
      "sayIt": "Explain to a junior colleague in 60 seconds what to do in the first hour after an angry client call.",
      "terms": [
        {
          "term": "Call-back moment",
          "def": "A specific time you promise to come back, which buys calm and time."
        },
        {
          "term": "Real need",
          "def": "What the client must actually achieve behind a demand."
        },
        {
          "term": "Go-live",
          "def": "The moment a new system or way of working starts for real in daily operation."
        },
        {
          "term": "Steering group",
          "def": "The regular meeting where the sponsor and senior managers take the project’s big decisions and trade-offs."
        },
        {
          "term": "Partner",
          "def": "A senior co-owner of a consulting firm who answers for the client relationship."
        }
      ]
    },
    {
      "id": "pm.stuck.hidden",
      "gist": "A pocket veto is saying yes in the meeting and doing nothing; make commitments specific: who, what, by when and how you will see it.",
      "title": "Saying yes, doing no",
      "pre": [
        {
          "q": "In the steering group a director agrees to the plan. Afterwards nothing happens in their department, and they say it “needs time to land”. What is this behaviour called?",
          "options": [
            "An open conflict",
            "A pocket veto",
            "A change request",
            "A formal escalation"
          ],
          "answer": "A pocket veto",
          "why": "The decision stands, but the person who must carry it out stops it by not acting."
        }
      ],
      "parts": [
        {
          "id": "veto",
          "title": "The pocket veto",
          "teach": [
            "At management level people rarely block openly. They say yes in the meeting and then do nothing. This is sometimes called a pocket veto: the decision has been taken, but the person who must carry it out stops it by not acting.\n\nIt is harder than open resistance, because there is nothing to respond to. Do not assume bad intent straight away: often someone does not want to say no to their boss in public. On the shop floor this is called passive resistance."
          ],
          "why": [
            "Whoever does not dare to say no openly to a boss says yes and does nothing. There is then no objection to respond to, so it takes more effort than open resistance."
          ],
          "simpler": [
            "Think of a choir member who agrees at the meeting to an extra rehearsal and then never turns up. Nobody heard a no, and yet it does not happen."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "signals",
          "title": "Spot the signs",
          "teach": [
            "Signals: general commitments (“we’ll get on with it”) without a name and date; decisions that sound different in the minutes than in the room; the meeting after the meeting, where people share their real views in the corridor; ever new requests to “look into it a bit more”.\n\nWhat often drives it: the decision costs that person something (people, budget, status), and that was not discussed in the meeting."
          ],
          "why": [
            "A decision that costs someone something, without that being discussed in the meeting, remains an underground objection. You see it in vague commitments and different versions, because the real conversation is held elsewhere."
          ],
          "simpler": [
            "Think of a friend who keeps saying: “I’ll see if I can,” but never says when. Without a date it usually means it is not going to happen."
          ],
          "ask": [
            "r5",
            "c1"
          ]
        },
        {
          "id": "specific",
          "title": "Make commitments specific",
          "teach": [
            "Make commitments specific. After every decision: who does what, by when, and how will we see it has happened? Read it out loud and put it on paper the same day. A specific commitment turns a vague yes into an agreement, or brings the objection to the table after all.\n\nWork in advance. Big decisions are won in conversations before the steering group, with nemawashi (Japanese for sounding out each member beforehand). Ask there: “What does this cost your department?”"
          ],
          "why": [
            "A name, a date and a visible result turn a vague yes into an agreement you can check. Someone who will not commit to that shows there is an objection that still has to be put on the table."
          ],
          "simpler": [
            "Think of a dinner where everybody says they will bring something. Someone who says “I will bring the dessert, before the meal” turns up with it. Someone who says “I’ll see” arrives with nothing."
          ],
          "ask": [
            "r0",
            "r1"
          ]
        },
        {
          "id": "decider",
          "title": "The real decision-maker",
          "teach": [
            "Find the real decision-maker. Sometimes someone blocks because their own boss thinks differently. Ask: “Who else needs to be behind this?” A stakeholder map, an overview of who has formal and informal influence, helps.\n\nIf the commitment still lies untouched, discuss it one-on-one first, with facts: “We agreed the planners would be free on 1 March. They aren’t. What has changed?”"
          ],
          "why": [
            "Sometimes a person backs the decision but their own boss does not. As long as you do not know who really decides, you talk to the wrong person and the commitment stays untouched."
          ],
          "simpler": [
            "Think of a bank clerk who says yes to a loan while the loan committee thinks differently. Only when you know who really decides do you know whom to talk to."
          ],
          "ask": [
            "r6"
          ]
        },
        {
          "id": "back",
          "title": "Back to the steering group",
          "teach": [
            "If nothing comes of that, it goes back to the steering group as a fact, not an accusation: “The February decision has not been carried out; this is the consequence. Do we keep the decision, or adjust it?”\n\nThe limit: play no games yourself, no rumours and no coalitions behind someone’s back. What experts argue about: are politics part of the job, or a sign of a badly set-up project? A sharp question: “What does the other person lose if this succeeds?”"
          ],
          "why": [
            "A fact with a consequence puts the choice with those who may decide, without anyone being accused. An accusation or a detour via gossip damages trust and turns the decision into a fight about people."
          ],
          "simpler": [
            "Think of a tennis club where a board member keeps not doing what was agreed. The board discusses it as a fact: “This was agreed, this is what happened. Do we keep the decision?” That way it is about the agreement, not the person."
          ],
          "example": {
            "kind": "faded",
            "text": "Week 11 at a dairy. In the February steering group the management team decided that the maintenance department frees up two technicians to shorten changeovers on the packing lines. The head of maintenance, Erik, nodded. Now it is mid-March. The technicians are not there. Erik says: “We’re working on it, but breakdowns come first.”\n\nA shift lead tells you that after the steering group Erik told his people: “That project will blow over.” Erik’s boss, the plant manager, is also your sponsor.",
            "ask": "What would you do now?",
            "reveal": "This looks like a pocket veto. Do not play it through the shift lead, and do not go straight to the plant manager.\n\nAsk Erik for a one-on-one conversation, with facts: “In February we agreed two technicians from 1 March. They aren’t there. What does this cost your department?” The real objection will probably come out: breakdowns are rising and he is judged on them.\n\nMake it specific: who, from which date, and what happens during a major breakdown. If that fails, tell him you will bring it back to the next steering group as a fact: “The decision has not been carried out. Do we keep it, or adjust it?” Then the plant manager chooses, with Erik present."
          },
          "ask": [
            "r2",
            "r3",
            "c0"
          ]
        }
      ],
      "said": "What you hear on projects: “Yes, yes, fine, we’ll do it. Just send me the details.”",
      "recall": [
        {
          "q": "In a meeting four managers promise you something. Which commitment is specific enough to check later?",
          "hint": "Think of a promise that was left vague. What could the person still say later?",
          "options": [
            "“I’ll sort that this week. Just put it in the minutes.”",
            "“My department will send you the list as soon as possible.”",
            "“Karin and I will look at it together on Thursday.”",
            "“Karin will send you the completed list on Thursday.”"
          ],
          "answer": "“Karin will send you the completed list on Thursday.”",
          "why": "Here you know who does it, what is coming and when, so on Thursday you can check it. “Karin and I will look at it” has names and a day too, but you do not know what will be there then. “I’ll sort that” does not say what, and “as soon as possible” does not say when."
        },
        {
          "lintOk": "Asking whether someone agrees produces the yes that later becomes a pocket veto; the question tests that difference.",
          "q": "You speak to a director before the steering group. You want to prevent them from saying yes there and then doing nothing. Which question helps most?",
          "options": [
            "“Do you agree with the plan?”",
            "“Can you arrange this before March?”",
            "“Will you say yes in the steering group?”",
            "“What does this cost your department?”"
          ],
          "answer": "“What does this cost your department?”",
          "why": "It brings the hidden price of the decision to the table before anyone says yes."
        },
        {
          "q": "The steering group, the managers who steer the project, took a decision. The manager who has to carry it out does not do so, even after a one-on-one talk. You bring it back to the group. How?",
          "options": [
            "With their name, so the group knows where it is stuck",
            "You ask the chair to raise it with that manager in the group",
            "As a fact with its effect, asking whether the decision stands",
            "As a general point: some managers do not carry out decisions"
          ],
          "answer": "As a fact with its effect, asking whether the decision stands",
          "why": "“The list is not there, so the trial starts later. Does the decision stand?” That way it is about the decision and the steering group can choose. If you name them, or have the chair raise it with them, it is about blame. If you keep it general, nobody knows what has to happen."
        },
        {
          "q": "A colleague thinks every conversation behind the scenes about a decision is dirty politics. Which rule draws the line between ordinary work and a dirty game?",
          "options": [
            "Bringing nothing back to the steering group",
            "No conversations in advance with members",
            "No rumours or coalitions behind someone’s back",
            "Putting agreements mainly on paper"
          ],
          "answer": "No rumours or coalitions behind someone’s back",
          "why": "Conversations in advance are open work; games behind someone’s back cost you your credibility."
        },
        {
          "q": "The director asks the steering group whether anyone objects. One manager looks at the table and nods. After that they do nothing. What is the most useful first thought?",
          "options": [
            "Perhaps they have too few people to carry it out",
            "Perhaps they do not dare to say no in public",
            "Perhaps they do not know it is their department’s turn",
            "Perhaps they simply forgot about it in a busy week"
          ],
          "answer": "Perhaps they do not dare to say no in public",
          "why": "They looked away when objections were asked for. That fits someone who has something on their mind but will not say it in front of the group. Forgetting or too few people is possible too, but they could simply have said that. Ask in private what is holding them back."
        },
        {
          "q": "In the steering group a manager said yes. You then suspect they will quietly block the decision anyway, without saying no. Which signal fits that best?",
          "options": [
            "They name no date, and keep coming up with a new question",
            "They say in the group that they find the schedule too tight",
            "They want to know which work their team has to drop for it",
            "They say the list comes on Friday, and it arrives on Monday"
          ],
          "answer": "They name no date, and keep coming up with a new question",
          "why": "Without a date nobody can hold them to it, and with a new question each time the decision stays put without them saying no. Someone who objects out loud or asks what will be dropped hides nothing: you can talk about that. Being late once is not yet a pattern."
        },
        {
          "q": "Someone nods in the steering group, but you suspect their own boss thinks differently. Which question to that person helps most?",
          "options": [
            "“Who else needs to be behind this?”",
            "“Are you fully behind this yourself?”",
            "“Why did you not say this in the meeting?”",
            "“Shall I ask your boss myself?”"
          ],
          "answer": "“Who else needs to be behind this?”",
          "why": "Asking who else needs to be behind it brings the real decider into view without blaming anyone. Asking about their own support gets you another yes; the other two blame or go around the person."
        }
      ],
      "practice": [
        {
          "q": "A manager says in the steering group “I will arrange that”, and then it stays untouched. Put what you do in order, from the moment they say it.",
          "kind": "order",
          "items": [
            "Make the commitment specific and write it down",
            "Discuss it one-on-one, with facts",
            "Bring it back to the steering group as a fact"
          ],
          "why": "First you sharpen the agreement, then you give the other person a chance to respond, and only then do you go public to the steering group."
        },
        {
          "q": "A department can block a decision without ever saying no (a pocket veto). Which signs point to that? Select all that apply.",
          "kind": "all",
          "options": [
            "Decisions sound different in the minutes than in the room",
            "An open objection with arguments",
            "Commitments without name and date",
            "A manager who gets started before the decision is taken",
            "A department that shares the results"
          ],
          "answers": [
            "Decisions sound different in the minutes than in the room",
            "Commitments without name and date"
          ],
          "why": "A pocket veto shows in vagueness and different versions of the decision, not in open objection or acting ahead of the agreement."
        }
      ],
      "situation": {
        "scene": "You are at a metalworking company. The sales director agreed in the steering group to fixed slots for rush orders, so the schedule calms down. Two weeks later his sales office is again slotting in rush orders every day. He says to you: “Customers come first, you understand.”",
        "ask": "What do you do?",
        "model": "I ask him for half an hour one-on-one. I start with the facts: ten rush orders outside the fixed slots in two weeks, and what that did to the schedule. Then: “What does the agreement cost your department?” He probably fears losing customers; perhaps an exception is needed for the three biggest customers. If that fails, I tell him I will bring it back to the steering group as a fact, with the question whether the decision stands.",
        "rubric": [
          "Talks to him himself first, one-on-one and with facts",
          "Looks for what the decision costs him",
          "Announces the route to the steering group openly"
        ],
        "pushback": {
          "lines": [
            "“You’re a consultant from outside. My customers pay your invoice, not your schedule.”",
            "“I said yes to the principle, not to every rule of it.”"
          ],
          "model": "“True, customers come first, and that’s why I want to solve this with you. Those ten rush orders cost twelve hours of changeover time in two weeks, and other customers were late because of it. If the principle stands but the rule doesn’t work, we adjust the rule. Which exception do you need?”",
          "rubric": [
            "Acknowledges the importance of customers",
            "Lays out the facts and the consequences",
            "Invites him to adjust the rule instead of ignoring it"
          ]
        }
      },
      "sayIt": "Explain to a junior colleague in 60 seconds what a pocket veto is and how you deal with it.",
      "terms": [
        {
          "term": "Pocket veto",
          "def": "Stopping a decision by not carrying it out, after agreeing to it in the meeting."
        },
        {
          "term": "Meeting after the meeting",
          "def": "The corridor conversation after a meeting, where people share their real views."
        },
        {
          "term": "Specific commitment",
          "def": "An agreement with who, what, by when and how you will see it has happened."
        },
        {
          "term": "Real decision-maker",
          "def": "The person whose judgement counts in the end, sometimes someone above or beside the person at the table."
        }
      ]
    },
    {
      "id": "pm.stuck.turf",
      "gist": "Departments that clash each steer by their own KPI; escalate a choice together, not a person, and adjust the KPI if needed.",
      "title": "Stuck between two departments",
      "pre": [
        {
          "q": "Two department heads have disagreed about your project for weeks, and each is right from the point of view of their own goals. What usually works best?",
          "options": [
            "Work out a compromise you believe in yourself",
            "Side with the department that has the most influence here",
            "Keep mediating until they work it out together",
            "Put the choice to their common boss, together with both"
          ],
          "answer": "Put the choice to their common boss, together with both",
          "why": "A choice between the goals of two departments belongs with whoever stands above both."
        }
      ],
      "parts": [
        {
          "id": "clash",
          "title": "Two departments, both right",
          "teach": [
            "A tricky kind of stuck: two departments that are both right. Planning wants stable weeks, sales wants to accept rush orders. Maintenance wants to schedule downtime, production wants to run. This is not a character problem: each steers by its own KPI, the number it is judged on.\n\nThe result is called local optimisation: each part does what is best for itself, and the whole suffers. Such a number can push people towards behaviour that hurts the whole: a perverse incentive."
          ],
          "why": [
            "Each department steers by its own number, and that number rewards behaviour that is good for the department. When the numbers clash, each part wins while the whole loses."
          ],
          "simpler": [
            "Think of a laundry where the washers are rewarded for speed and the ironers for flawless shirts. The washers rush and leave stains, the ironers refuse every stained shirt, and the customer waits for clean shirts."
          ],
          "model": {"id": "pm.stuck.turf.clash", "after": 0},
          "ask": [
            "r0"
          ]
        },
        {
          "id": "nowork",
          "title": "What does not work",
          "teach": [
            "What does not work: endless mediating, or a compromise neither of them supports. Also beware of shuttle diplomacy: you walking back and forth between the offices carrying messages. Then you become the problem, and each head hears a coloured version of the other.\n\nFirst try a conversation about interests instead of positions: what does each side really need? If that does not solve it, the choice lies above them."
          ],
          "why": [
            "With shuttling every message passes through your filter, so nobody hears the other directly. Then distrust grows and you become a party in the conflict yourself."
          ],
          "simpler": [
            "Think of a referee who walks messages across between the benches. Each side hears a coloured story, and the referee becomes the problem."
          ],
          "ask": [
            "r4",
            "c1"
          ]
        },
        {
          "id": "joint",
          "title": "Escalate together",
          "teach": [
            "Then you escalate together: both heads go with one page to their common boss, the first person above them both. This is called joint escalation. On the page: both positions in their own words, what each choice does to the goals of the whole, and the question.\n\nHave both heads approve the page before it goes up. Then you are not escalating a person, but a choice."
          ],
          "why": [
            "Only someone above both departments can choose between their goals. When both heads approve the page, it is about the choice and nobody feels betrayed."
          ],
          "simpler": [
            "Think of neighbours who disagree about a hedge and go to the council together with a note stating both positions. The council sees both sides, and nobody has gone behind the other’s back."
          ],
          "example": {
            "kind": "faded",
            "text": "Week 9 at a grid operator, in the project to introduce a readiness check, a check that a job is really ready to be carried out. The sponsor set a goal: cancellations below 8%, release at most 2 days longer. Yet it is stuck again.\n\nThe head of planning wants the planners to do the check; the head of operations wants the crew leads to do it. Each says: “With the other one it won’t work.” Planning is judged on release time, operations on productive crew hours. Both report to the director of grid operations.",
            "ask": "What would you do now?",
            "reveal": "Stop walking back and forth; that is shuttle diplomacy. First hold one conversation with both heads together about their interests: planning fears longer release times, operations lost crew hours.\n\nIf they cannot agree, escalate together. One page for the director of grid operations, their common boss: both options in their own words, and per option what it does to the shared measure, the cancellation rate, plus release time and crew hours. Both heads approve the page.\n\nPut your advice separately at the bottom. Point out that the KPIs clash; perhaps both departments should also be judged on cancellations. That decision lies with the director."
          },
          "ask": [
            "r1",
            "r2",
            "c0"
          ]
        },
        {
          "id": "measure",
          "title": "A shared measure",
          "teach": [
            "Help the choice with a shared measure, a number that sits above both departments, such as on-time delivery to the customer or cost per product. Show with numbers what each option does to it.\n\nOften the real solution is structural: changing a department’s KPI, or introducing a shared goal. Only the common boss can do that. You supply the insight; the common boss decides."
          ],
          "why": [
            "As long as each head has their own number, nobody compares the same things. A number above both shows what each option does for the whole, and an adjusted KPI removes the clash itself."
          ],
          "simpler": [
            "Think of a cooking contest where the judges disagree because some look at taste and others at appearance. Only with a shared scoring system can the judges choose in a meaningful way."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "mistakes",
          "title": "Typical mistakes",
          "teach": [
            "Typical mistakes: approaching the boss alone, so one of them feels betrayed; packaging the choice so your preference wins; or waiting until the deadline makes the choice.\n\nWhat experts argue about: does a consultant give advice here, or only organise the decision? A common middle ground: give your advice, but separate from the options, so they are compared fairly. A sharp question: “Which number would they both like to improve?”"
          ],
          "why": [
            "What someone has not seen and approved feels like it happened behind their back. A packaged choice or waiting for the deadline removes the honest choice, so whoever has to choose gets no fair picture."
          ],
          "simpler": [
            "Think of cooks in a busy kitchen. If a cook tells the head chef about a dispute in private, without the other cook knowing, the other cook feels betrayed, even if the account was accurate."
          ],
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "What you hear on projects: “If it lands with me, it won’t work. Ask him by all means, but you know what he’ll say.”",
      "recall": [
        {
          "q": "The factory meets its goal: low costs, through large batches. The warehouse meets its goal: little stock. There are enough people and machines. Yet customers get their order late. What is the best explanation?",
          "options": [
            "The factory is too small for the number of orders",
            "The customers order too late for the delivery time",
            "The goals of the departments work against each other",
            "The departments do not stick to their agreements"
          ],
          "answer": "The goals of the departments work against each other",
          "why": "Large batches take long, and with little stock nothing is ready for the customer meanwhile. Both departments do well for their own goal, and together it goes wrong. They do stick to their agreements. This is called local optimisation. Also look at one figure for the whole, such as delivered on time."
        },
        {
          "q": "Two department heads cannot agree. You put both positions on one page and take it to their shared boss. Why do both heads approve the page first?",
          "options": [
            "Because the boss won’t read it otherwise",
            "Because the charter says so",
            "So that you are not the one who decides",
            "Then it is about the choice, not about them"
          ],
          "answer": "Then it is about the choice, not about them",
          "why": "If the page states their position properly, neither has to defend themselves to the boss, who sees two sides and can choose. If one of them first reads the page at the boss’s desk, it feels like telling tales."
        },
        {
          "q": "Two department heads can’t agree and you are going to escalate. Who receives a joint escalation?",
          "options": [
            "The sponsor of your project, whoever that is",
            "The director with the most influence",
            "Your own partner at the firm",
            "The first person above them both"
          ],
          "answer": "The first person above them both",
          "why": "That person is in charge of both departments and so may choose. The most influential director may have no say over them, and then one of the two will not carry out his decision."
        },
        {
          "q": "Sales is judged on fast delivery, the factory on large batches. The two heads get on well. An agreement about rush orders lasted two months, and now they clash again. What solves this for good?",
          "options": [
            "Have the director decide who goes first when they clash",
            "Judge both heads on the same measure: delivered on time",
            "Renew the agreement about rush orders and make it stricter",
            "Have the two heads make the schedule together weekly"
          ],
          "answer": "Judge both heads on the same measure: delivered on time",
          "why": "As long as they are judged on different things, that pulls harder than an agreement. With one measure it pays to help each other. Only their shared boss can change that. Planning together weekly helps after that, and is enough if they simply know too little about each other. That is not the problem here."
        },
        {
          "q": "You walk between two heads every day carrying messages about the project. What often goes wrong?",
          "options": [
            "Each hears a coloured version; you become the problem",
            "The two heads get too much contact with each other",
            "The common boss hears about it too late",
            "The project gets too much attention from senior management"
          ],
          "answer": "Each hears a coloured version; you become the problem",
          "why": "Every message passes through your filter, so nobody hears the other directly and each picture is coloured."
        },
        {
          "q": "Two department heads disagreed. You put both options fairly on one page and discussed it with their boss. Still, one of the two is now angry with you. What probably went wrong?",
          "options": [
            "You did not let them read the page first",
            "You left your own advice off the page",
            "You backed the options with numbers",
            "You did not try for a compromise first"
          ],
          "answer": "You did not let them read the page first",
          "why": "What someone has not seen and approved feels like it happened behind their back, even when it is fair. So let both read the page, and take it to the boss together. Adding your own advice would not have solved that. It is allowed, as long as it stands apart from the options."
        }
      ],
      "practice": [
        {
          "q": "Two departments are fighting over your project. If they cannot work it out together, their common boss has to choose. You want neither head to feel ambushed. Put the steps in order.",
          "kind": "order",
          "items": [
            "Discuss with both heads what they really need",
            "Put both positions on one page together",
            "Have both heads approve that page",
            "Go to the common boss with the page"
          ],
          "why": "Maybe they work it out in the conversation, and then the boss is not needed. If not, you put the choice on paper. If both have approved that paper, nobody can say their side was told wrongly."
        },
        {
          "q": "Two departments are fighting over your project and the heads cannot resolve it. Which approaches make that worse? Select all that apply.",
          "kind": "all",
          "options": [
            "Having both heads approve your summary",
            "Going to their boss without the heads knowing",
            "Carrying messages back and forth between the heads yourself",
            "Choosing one figure together to compare the plans with"
          ],
          "answers": [
            "Going to their boss without the heads knowing",
            "Carrying messages back and forth between the heads yourself"
          ],
          "why": "If the heads hear afterwards that you went to their boss, they no longer trust you. If you carry messages, they hear each other through you and something gets lost each time. A summary or figure that both know takes the quarrel away instead."
        }
      ],
      "situation": {
        "scene": "You are at a food plant. Purchasing has switched to a cheaper packaging film; production says it tears more often and stops the lines. Purchasing is judged on price per roll, production on OEE. Your project to reduce film waste has been stuck for four weeks. Both managers separately ask you to “just convince” the other.",
        "ask": "What do you do?",
        "model": "I won’t walk back and forth. I ask both managers for one conversation together, about what they both want: a low total cost per pack. If we cannot agree, I propose going together to the operations director, their common boss, with one page: both films, what each does to cost per pack including waste and stops, and their approval on it. I put my advice separately underneath.",
        "rubric": [
          "Refuses the role of messenger",
          "Looks for a shared measure",
          "Proposes a joint escalation with one page"
        ],
        "pushback": {
          "lines": [
            "“Go to the operations director together? Then it looks like we can’t handle it. Can’t you just sort it out?”",
            "“You’re the expert, aren’t you? Just say who’s right.”"
          ],
          "model": "“I understand it feels like failing, but it isn’t a fight: you’re both right from your own goal. The choice between those goals belongs with the operations director. You’ll certainly get my advice, on the same page, separate from the options. Shall we draft it together on Thursday?”",
          "rubric": [
            "Acknowledges the concern about losing face",
            "Explains why the choice lies above them",
            "Gives his advice without colouring the options, with a concrete step"
          ]
        }
      },
      "sayIt": "Explain to a junior colleague in 60 seconds what you do when your project is stuck between two departments.",
      "terms": [
        {
          "term": "Local optimisation",
          "def": "Each part does what is best for its own number, and the whole suffers."
        },
        {
          "term": "Shuttle diplomacy",
          "def": "Walking back and forth between two parties with messages; often makes the go-between part of the problem."
        },
        {
          "term": "Joint escalation",
          "def": "Two parties together put a choice to their common boss, with one page they both approved."
        },
        {
          "term": "Common boss",
          "def": "The first person in the organisation who stands above both parties and can choose between their goals."
        },
        {
          "term": "Shared measure",
          "def": "A number that sits above both departments, such as on-time delivery or cost per product, to compare options fairly."
        },
        {
          "term": "KPI",
          "def": "Key performance indicator: the number a department or person is judged on."
        }
      ]
    },
    {
      "id": "pm.stuck.sponsor",
      "gist": "A sponsor can usually free a stuck project by deciding, making room and giving air cover; ask concretely, with a name and a date.",
      "title": "What you need from your sponsor",
      "pre": [
        {
          "q": "A plant is going to work in a new way. The director pays for the project and asks how he can help best. What makes the most difference, according to surveys?",
          "options": [
            "Showing up often and talking about the change",
            "Approving the budget on time, without fuss",
            "Picking an experienced project lead who decides himself",
            "Giving the final presentation to the whole company"
          ],
          "answer": "Showing up often and talking about the change",
          "why": "Consulting firm Prosci has asked people in change projects since 1998 what decides success. A sponsor who visibly takes part usually comes first. Staff then see that the boss means it. A budget and a good project lead are needed too, but nobody sees those on the floor."
        }
      ],
      "parts": [
        {
          "id": "use",
          "title": "Use your sponsor",
          "teach": [
            "The sponsor is the manager who owns the project: they want the result, hold the budget and take the big decisions. When a project is stuck, the sponsor can usually get it moving. But only if you ask for what you need.\n\nJuniors use their sponsor too little, for fear of being a nuisance. A sponsor would rather hear early than late that the project is stuck. Their role is set at the start: what they decide, what they free up and how often you talk."
          ],
          "why": [
            "A sponsor can often free a stuck project with a decision, but does not know what you need unless you say so. Whoever waits lets the problem grow while the solution was within reach."
          ],
          "simpler": [
            "Think of a mountaineer who notices the route getting slippery and asks the guide for advice straight away. The guide gladly helps, but only while there is still time to adjust."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "tasks",
          "title": "What a sponsor does",
          "teach": [
            "What a sponsor does to get a project moving, in three jobs. Deciding: making choices the team cannot make. Making room: freeing people and hours, letting other priorities give way. Giving air cover: protecting the project against opposition and showing it matters.\n\nAsk concretely, with a name and a date: not “more support”, but “will you say in Monday’s management meeting that the planners are free one day a week?”"
          ],
          "why": [
            "A sponsor can do three things the team cannot: choose, free up resources and protect the project. A concrete request with name and date lets the sponsor say yes or no, where “more support” asks for nothing."
          ],
          "simpler": [
            "Think of a director of a play. The director chooses which scene is performed, makes sure actors get rehearsal time and defends the play when the audience criticises it."
          ],
          "ask": [
            "r2",
            "r1",
            "c0"
          ]
        },
        {
          "id": "evidence",
          "title": "Visible sponsorship",
          "teach": [
            "Prosci, the change management firm behind ADKAR (a model of how people go through a change), has asked large groups of change practitioners since 1998 what determines success. Active and visible sponsorship usually ranks first in those reports. They are surveys by a commercial firm, not experiments, but the picture is consistent.\n\nVisible means: coming onto the floor, explaining the goal in person in meetings, asking about progress. A sponsor who only signs is not enough."
          ],
          "why": [
            "A sponsor who takes part visibly shows the team and the organisation that the project counts. A signature alone does not. The finding comes from surveys, not experiments, so it is consistent but not proof."
          ],
          "simpler": [
            "Think of a film that many reviewers say has strong acting. It is not an experiment, but when almost all reviews say the same thing, you take it seriously."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "rhythm",
          "title": "A fixed sponsor rhythm",
          "teach": [
            "A fixed rhythm helps: a sponsor check-in of twenty minutes, every two weeks. Three questions: what is going well, where are we stuck, what do I need from you? Send one paragraph the day before, starting with the decision you are asking for.\n\nRecord what they commit to, and come back to it."
          ],
          "why": [
            "A fixed rhythm makes asking normal instead of an exception. With a paragraph beforehand the sponsor can prepare, and recording what was promised turns a conversation into an agreement."
          ],
          "simpler": [
            "Think of a regular session at the physio, short and with the same questions: what is going well, what is stuck, what do I need? Because of the rhythm nobody has to decide whether it is necessary."
          ],
          "example": {
            "kind": "worked",
            "text": "Week 5 at a packaging company. Your project should shorten changeover time on the printing presses. The sponsor is the operations director. The head of engineering was going to free two technicians for four hours a week, but breakdowns keep coming first. You have not spoken to the sponsor since the kick-off.\n\nYou ask for twenty minutes and send one paragraph the day before: “Decision requested: four technician hours a week, fixed in the schedule. Without it we won’t reach the 30% shorter changeover before the summer.”\n\nIn the conversation with the sponsor: what is going well (the first changeover down from 90 to 70 minutes), where it is stuck, what you are asking. He calls the head of engineering while you sit there, and says: “Let’s do this every two weeks.” You put the agreement in an email the same day.",
            "split": "In the conversation with"
          },
          "ask": [
            "r0",
            "c1"
          ]
        },
        {
          "id": "mistakes",
          "title": "Typical mistakes",
          "teach": [
            "Typical mistakes: bringing only good news until it is too late; asking for “support” without saying which; working around the sponsor because they are busy.\n\nWhat experts argue about: is an absent sponsor a reason to pause the project? Some say yes: no sponsor, no project. Others first look for a deputy with a mandate. A sharp question for your sponsor: “What do you want to be able to show your boss in three months?”"
          ],
          "why": [
            "Bad news that comes late leaves the sponsor no room to adjust. Asking for “support” without a decision gives nothing to say yes or no to, and going around damages the trust you need."
          ],
          "simpler": [
            "Think of a shop owner who only shows the accountant the good months, until the year-end figures arrive. The bad news then comes at the worst possible moment."
          ],
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "What you hear on projects: “I don’t want to bother him with it. He’s so busy already.”",
      "recall": [
        {
          "q": "You plan a sponsor check-in of 20 minutes every two weeks in a 16-week project. How many minutes of sponsor time do you ask for in total?",
          "options": [
            "160 minutes",
            "320 minutes",
            "80 minutes",
            "40 minutes"
          ],
          "answer": "160 minutes",
          "hint": "Start with the number of conversations, not with the minutes.",
          "why": "16 / 2 = 8 check-ins; 8 × 20 = 160 minutes, less than three hours over the whole project."
        },
        {
          "q": "You want your sponsor to do something for your project. Which question can he answer with yes or no right away, so that you know where you stand?",
          "options": [
            "“Could you support the project a little more strongly in the coming weeks?”",
            "“Will you say on Monday that the planners are free one day a week?”",
            "“Do you have time sometime this month to catch up?”",
            "“Would you keep a close eye on the team’s progress?”"
          ],
          "answer": "“Will you say on Monday that the planners are free one day a week?”",
          "why": "This says what he says, where and when. On Monday you know whether it happened. To “can you support us more?” he easily says yes, but then he doesn’t know what he is supposed to do."
        },
        {
          "q": "In the management team a director calls your project a waste of time. Your sponsor gives you air cover. What does he do?",
          "hint": "The term comes from the army. Think about what the team cannot do for itself.",
          "options": [
            "Increase the project’s budget",
            "Check your team’s schedule weekly",
            "Say that the project matters and goes on",
            "Appraise you as project lead on results"
          ],
          "answer": "Say that the project matters and goes on",
          "why": "When others attack the project or take people away, the sponsor stands up for it. He has the authority for that, and as project lead you often do not. You can watch the schedule yourself."
        },
        {
          "q": "The consulting firm Prosci has asked companies for years how their changes went. The outcome is the same each time: with an active sponsor it succeeds more often. How strong is that evidence?",
          "options": [
            "Strong: trials have shown it, so the sponsor is the cause",
            "Fair: the picture is the same each time, but these remain surveys",
            "Weak: it is about the experience of just a few sponsors",
            "Very strong: independent researchers have confirmed it"
          ],
          "answer": "Fair: the picture is the same each time, but these remain surveys",
          "why": "People say afterwards how it went. Maybe they call the sponsor active because the project ended well. Prosci also sells advice on change itself. So use it as a good indication, not as proof."
        },
        {
          "q": "Your project is at a standstill, because two departments each want something different. The sponsor is the one who can choose, but is busy. What do you do?",
          "options": [
            "Look for a middle way with the two departments that suits both",
            "Put the choice on the agenda of the next steering group",
            "Show the sponsor in the weekly report that it is at a standstill",
            "Ask the sponsor now what they choose, and by when"
          ],
          "answer": "Ask the sponsor now what they choose, and by when",
          "why": "A busy sponsor is helped most by one clear question with a date: they can answer that in two minutes. They may not read a line in a report, and until the steering group you stand still. A middle way does not help, because the departments may not decide this."
        },
        {
          "q": "Your project is not going well. You want the sponsor, the manager who backs and pays for the project, to be able to help you in time. What should you not do then?",
          "options": [
            "Writing down what the sponsor commits to and coming back to it later",
            "Sending a paragraph the day before with the decision you want to ask for",
            "Asking for a decision with a name and date attached",
            "Keeping the bad news until there is almost nothing left to choose"
          ],
          "answer": "Keeping the bad news until there is almost nothing left to choose",
          "why": "Early in the project the sponsor can still free up people or make the goal smaller. Later that is no longer possible. If they hear it only then, they also wonder what else you kept quiet about."
        }
      ],
      "practice": [
        {
          "q": "A sponsor, the manager behind a project, can help in three ways. Match each situation to what the sponsor does there.",
          "kind": "match",
          "pairs": [
            [
              "The team cannot agree on which supplier to use",
              "Making a choice the team cannot make"
            ],
            [
              "A department head is asked to lend operators for the pilot",
              "Making sure people get time for the project"
            ],
            [
              "A director criticises the project and the sponsor replies that it is part of the strategy",
              "Defending the project towards others"
            ]
          ],
          "why": "Ask your sponsor for what you cannot do yourself. You cannot settle a matter between team members with an equal say, borrow people from another department or contradict a director. The sponsor can."
        },
        {
          "q": "You have twenty minutes with your busy sponsor and want a decision that really gets carried out. Put the steps in order.",
          "kind": "order",
          "items": [
            "Email the day before which decision you need",
            "Discuss what is going well, where you are stuck and what you need",
            "Write down what the sponsor commits to",
            "Ask a week later whether it has been done"
          ],
          "why": "If they know in advance what you are asking, they can decide in the conversation. If you write down their commitment, you both remember the same thing. And if you ask about it later, they notice that the project is waiting for it."
        }
      ],
      "situation": {
        "scene": "You are at a grid operator, week 6. Your sponsor, the regional manager, has cancelled two steering groups. The project is waiting for his decision on which district gets the pilot. His assistant says: “He’s fully booked until the end of the month.”",
        "ask": "What do you do?",
        "model": "I ask the assistant for ten minutes this week, by phone is fine, and send him one paragraph in advance: “Decision requested: pilot district A or B. My advice: A, it has the most jobs. Without a decision before Friday, the pilot slips two weeks.” If that fails, I ask who may decide on his behalf. And I propose a fixed twenty-minute sponsor check-in every two weeks.",
        "rubric": [
          "Makes it easy for him: short, with the decision requested and advice",
          "States the consequence of delay",
          "Arranges a deputy or a fixed rhythm"
        ],
        "pushback": {
          "lines": [
            "“I hired you to solve this kind of thing, not to drag me into it.”",
            "“Just pick a district. I trust you.”"
          ],
          "model": "“Thanks for the trust. Everything that can be done within the project, I handle. But the pilot district affects two team leaders who report to you, and if I choose, the other district will push back. One sentence from you prevents that. My advice is A; may I say that you decided it?”",
          "rubric": [
            "Acknowledges his wish not to do it himself",
            "Explains why this decision belongs with him",
            "Makes the decision as small as possible"
          ]
        }
      },
      "sayIt": "Explain to a junior colleague in 60 seconds what you ask of a sponsor when your project is stuck.",
      "terms": [
        {
          "term": "Sponsor",
          "def": "The manager who owns the project: wants the result, holds the budget and takes the big decisions."
        },
        {
          "term": "Air cover",
          "def": "The sponsor protects the project against opposition and shows visibly that it matters."
        },
        {
          "term": "Active and visible sponsorship",
          "def": "A sponsor who takes part, comes onto the floor and explains the goal himself; the top success factor in Prosci’s surveys."
        },
        {
          "term": "Sponsor check-in",
          "def": "A short, fixed conversation with the sponsor, for example twenty minutes every two weeks: what goes well, where it is stuck, what is needed."
        }
      ]
    },
    {
      "id": "pm.stuck.smallwins",
      "gist": "A new plan alone does not bring the energy back; a small, visible win does, because noticing progress in meaningful work counts most.",
      "title": "Moving again: small wins",
      "pre": [
        {
          "q": "A team has been stuck for weeks and is tired. According to Teresa Amabile’s research, what brings back the most energy?",
          "options": [
            "A team outing after the next milestone",
            "Noticing progress, even in small steps",
            "A bonus for achieving the final result",
            "A new, experienced project manager"
          ],
          "answer": "Noticing progress, even in small steps",
          "why": "She had people write down every day how their work went. On good days they had usually got a little further with something they found important. An outing or a bonus comes later, while a small step is possible today."
        }
      ],
      "parts": [
        {
          "id": "energy",
          "title": "Why a plan is not enough",
          "teach": [
            "A stuck project loses energy: people stop coming to meetings, actions get made small or forgotten. A new plan alone does not bring that energy back. What does help: achieving something visible, fast.\n\nTeresa Amabile of Harvard Business School and the psychologist Steven Kramer had 238 people from 26 project teams in seven companies keep a daily diary, nearly 12,000 diary entries in total (The Progress Principle, 2011)."
          ],
          "why": [
            "People get energy from noticing that work moves forward, not from a promise that it will. A new plan only promises; a visible step shows it and so gives a reason to take part again."
          ],
          "simpler": [
            "Think of someone knitting a big jumper. A new pattern does not motivate, but the piece of sleeve that is done does. What you see growing makes you want to carry on."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "principle",
          "title": "The progress principle",
          "teach": [
            "Their conclusion, the progress principle: of everything that makes a workday good, noticing progress in meaningful work is the strongest, even when the step is small. A setback, in their findings, weighs more heavily than a success of the same size.\n\nA small win is a concrete, visible step that people themselves see as progress: a changeover that really is shorter, a board that works, a week without a cancellation."
          ],
          "why": [
            "Progress in meaningful work is felt as a reward and gives energy. Because a setback hits the feeling harder than a step strengthens it, you must make small steps visible and limit setbacks."
          ],
          "simpler": [
            "Think of a board game in which you see your points rise. Even small points make the evening more fun, but a loss lowers the mood more than a point lifts it."
          ],
          "model": {"id": "pm.stuck.smallwins.principle", "after": 0},
          "ask": [
            "r0"
          ]
        },
        {
          "id": "plan",
          "title": "How to plan a small win",
          "teach": [
            "How to plan them. Make the next step so small that it succeeds within one or two weeks. Choose something the people themselves find important, not only the sponsor. And make it visible: on the board, in the start-of-shift meeting, in the weekly update.\n\nIt is the same idea as a quick win, a fast visible result, now used to restart a team that has lost faith. So choose it for the team, not to impress the steering group."
          ],
          "why": [
            "A step that people themselves stand behind and that succeeds quickly gives progress they feel at once. Making it visible means the doubters see it too and come back."
          ],
          "simpler": [
            "Think of a big jigsaw puzzle nobody wants to start on any more. You do the corners, a small piece that soon succeeds, and show it on the table. Then others come and sit down."
          ],
          "example": {
            "kind": "worked",
            "text": "Week 9 at a food plant. Your project to reduce film waste has been stuck for four weeks after a conflict about the approach. Only three of the seven team members still come to the weekly meeting.\n\nYou choose one small step: changing the film reel on line 2 with a fixed set-up card, for two weeks, day shift only. The operators had asked for such a card themselves. You remove one obstacle straight away: the tape measure that kept going missing now hangs on the machine.\n\nAfter two weeks with the set-up card: waste per reel change has dropped from 14 to 9 metres. You put it on the board by the line, and the operator who made the card presents it in the weekly meeting. The week after, six people turn up.",
            "split": "After two weeks with"
          },
          "ask": [
            "r2",
            "r1",
            "c0"
          ]
        },
        {
          "id": "obstacles",
          "title": "Remove obstacles",
          "teach": [
            "Also remove the obstacles that hold people back every day. Amabile and Kramer call what helps the work a catalyst: clear goals, time, help, resources. A technician who waits for a wrench three times a week gets more energy from that wrench than from a speech.\n\nAsk in the stand-up, the short daily meeting: “What held you back yesterday?” and solve one of those the same day."
          ],
          "why": [
            "What hinders the work every day costs more energy than a speech can give back. An obstacle that disappears is felt immediately, and that is progress people recognise themselves."
          ],
          "simpler": [
            "Think of a cyclist with a flat tyre on every ride. A better tyre gives more energy than a pep talk from the team."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "pitfalls",
          "title": "Pitfalls",
          "teach": [
            "Pitfalls: making a small win bigger than it is, because people see through it; doing only easy things that do not bring the goal closer; celebrating without the next step.\n\nWhat experts argue about: the research was on teams in creative knowledge work. Whether it holds as strongly for shop-floor crews is less studied. A sharp question: “What can we finish this week that everyone will see?”"
          ],
          "why": [
            "People see through an inflated win, and then a real win counts less. Easy things that do not approach the goal give apparent progress that disappears at the first test."
          ],
          "simpler": [
            "Think of someone who tells the whole village about a small victory as if it were a world record. People see through it and believe the next story less."
          ],
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "What you hear on projects: “What’s the point? Nothing ever changes here anyway.”",
      "recall": [
        {
          "q": "Amabile and Kramer had people write down every day how their work went and how they felt. They compared a step forward with a setback of the same size. What did the setback do to the mood?",
          "options": [
            "As much as the step forward",
            "More than the step forward",
            "Less than the step forward",
            "Something else per person"
          ],
          "answer": "More than the step forward",
          "why": "A bad day stays with people longer than a good one. So one small success does not make up for a setback. That is why it helps a team most if you also remove the things that keep going wrong."
        },
        {
          "q": "Waste per reel change drops from 16 to 10 metres of film. The line changes 25 reels a week. How many metres of film a week does that save?",
          "options": [
            "250 metres",
            "400 metres",
            "6 metres",
            "150 metres"
          ],
          "answer": "150 metres",
          "hint": "Work from what changes on one reel to a whole week.",
          "why": "16 − 10 = 6 metres per reel; 6 × 25 = 150 metres a week."
        },
        {
          "q": "A team has been stuck for two months and no longer believes in the project. Together you choose a first step to get going again. Which step works best?",
          "options": [
            "A big step that impresses the steering group",
            "A very easy step that certainly cannot fail",
            "A small step, soon done, that the team finds important",
            "A step that the sponsor would like to see first"
          ],
          "answer": "A small step, soon done, that the team finds important",
          "why": "Then the team notices within a few days that something is getting better, and that makes them want to take the next step. A step that only the sponsor likes doesn’t do that. If it is too easy, nobody feels progress."
        },
        {
          "q": "A technician has to wait for tools three times a week. You make sure they are ready from now on. Amabile and Kramer have a word for anything that makes the work itself easier, such as help, time and materials. Which word is that?",
          "options": [
            "A quick win",
            "A step forward",
            "A milestone",
            "A catalyst"
          ],
          "answer": "A catalyst",
          "why": "In chemistry a catalyst makes a reaction go faster. It is the same here: you do not do the work yourself, but it goes more smoothly. The technician notices that every day, and that gives more energy than a compliment."
        },
        {
          "q": "A stuck team gets a new plan. Why does that alone usually not bring back the energy?",
          "options": [
            "People do not read a new plan through",
            "The plan is usually too detailed for the team",
            "It shows no progress people can see yet",
            "It costs the team extra work to learn it"
          ],
          "answer": "It shows no progress people can see yet",
          "why": "Energy comes from noticing the work moves forward. A plan only promises that, while a visible step shows it."
        },
        {
          "q": "A stuck team has finally simplified one form. You want this win to help the team forward. What had you better not do?",
          "options": [
            "Tell the steering group that the project is running again",
            "Show it on the board for the whole team",
            "Name the people who made the form",
            "Celebrate it and then set the next step right away"
          ],
          "answer": "Tell the steering group that the project is running again",
          "why": "One form does not get the project running, and the team knows that too. An inflated win is found out, and afterwards people believe even a real win less. Just show it, name who did it and choose the next step."
        }
      ],
      "practice": [
        {
          "q": "A project team has been stuck for weeks and is tired. It needs small wins: something that shows the people themselves that their work is moving forward. What is such a win? Select all that apply.",
          "kind": "all",
          "options": [
            "A week in which not a single job was cancelled",
            "Removing an obstacle that bothered people every day",
            "A steering group that is pleased with your presentation",
            "A step the team itself found important"
          ],
          "answers": [
            "A week in which not a single job was cancelled",
            "Removing an obstacle that bothered people every day",
            "A step the team itself found important"
          ],
          "why": "Here the people themselves notice that their work is going better. A pleased steering group is nice for you, but it doesn’t make the team’s day any easier."
        },
        {
          "q": "Your team is tired of a project that makes no progress. Every morning you stand at the board with the team for a moment. You want to show that something is changing. Put the steps in order.",
          "kind": "order",
          "items": [
            "Ask what held them up yesterday",
            "Solve one of those things the same day",
            "Write on the board what has been solved"
          ],
          "why": "The team knows best what bothers it, so start by asking. Solve one thing quickly, because then people notice it was worth saying. If it is on the board afterwards, the others also see that something is happening."
        }
      ],
      "situation": {
        "scene": "You are at a cable manufacturer. After a failed trial with a new schedule the team is cynical: “Another project.” The sponsor wants a new, bigger plan for the whole plant right away.",
        "ask": "What do you propose?",
        "model": "“A big plan is too early now; the team no longer believes in it. I propose we first take one small step for two weeks that the planners want themselves: a fixed sequence of cable sizes on extrusion line 1, which they asked for. We measure changeover time, make the result visible at the line, and the planners present it. Then we build the bigger plan, with them.”",
        "rubric": [
          "Chooses a small, quick step over a big plan",
          "Lets the team choose and present the result themselves",
          "Makes progress visible and builds on it"
        ],
        "pushback": {
          "lines": [
            "“Two weeks for one line? We’re already behind. I want a plan for the whole plant.”",
            "“Small steps are nice, but the board wants big results.”"
          ],
          "model": "“That plan will come, within four weeks. But a big plan with a cynical team gets stuck again, and then we lose more. Two weeks on line 1 give us a real result and planners who sell it themselves. That is the strongest start for a plant-wide plan. May I show it to you in two weeks?”",
          "rubric": [
            "Acknowledges the delay and the board’s wish",
            "Explains why a small win speeds up the big plan",
            "Promises the bigger plan with a date"
          ]
        }
      },
      "sayIt": "Explain to a sponsor in 60 seconds why a small win helps a stuck team more than a new plan.",
      "terms": [
        {
          "term": "Progress principle",
          "def": "Amabile and Kramer’s finding that noticing progress in meaningful work contributes most to a good workday."
        },
        {
          "term": "Setback",
          "def": "A step back in the work; in Amabile and Kramer’s findings it weighs more heavily than a success of the same size."
        },
        {
          "term": "Small win",
          "def": "A concrete, visible step the team itself sees as progress, achievable within one or two weeks."
        },
        {
          "term": "Catalyst",
          "def": "What directly helps the work, such as clear goals, time, help and resources."
        },
        {
          "term": "Stand-up",
          "def": "A short meeting, often daily and standing up: what was done, what is next, what is in the way."
        }
      ]
    },
    {
      "id": "pm.stuck.reset",
      "gist": "If the goal is out of reach, hoping to catch up is the costliest choice; stop, analyse on one A4 and make a new agreement.",
      "title": "Resetting a failing project",
      "pre": [
        {
          "lintOk": "Putting the decision off is what really happens in reset talks; knowing it is no success is what is tested.",
          "q": "Which outcome of a reset conversation, an honest talk with the sponsor about a failing project, can count as a success?",
          "options": [
            "Stopping the project",
            "Continuing the project on the original plan",
            "A later end date under the same agreements",
            "Putting the decision off for a quarter"
          ],
          "answer": "Stopping the project",
          "why": "Stopping a project that can’t deliver frees people and money; continuing it wastes both."
        }
      ],
      "parts": [
        {
          "id": "drift",
          "title": "Projects drift",
          "teach": [
            "Projects rarely fail suddenly; they drift. Halfway, with the goal clearly out of reach, hoping to catch up is the most common and most expensive choice.\n\nPart of it is the sunk cost trap: what is already spent feels like a reason to go on, while only future costs and benefits should count. A reset means stopping to look honestly and agreeing a new deal."
          ],
          "why": [
            "Whoever hopes it will work out postpones the choice while the options shrink each week. Going on because of what is already spent makes it worse, since the past starts to decide the choice."
          ],
          "simpler": [
            "Think of a boat slowly drifting away. Every moment the way back gets longer, and hoping the wind will turn costs more than starting the engine now."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "analysis",
          "title": "The honest analysis",
          "teach": [
            "The honest assessment, on one page. Plan versus reality on goal, scope, time, people and results. Then the causes, using the four kinds of stuck: goal, way, people, capacity.\n\nCheck the RAG status, the red, amber or green colour in the status report. A status that stays green for weeks while the goal slips is a “watermelon”: green outside, red inside. Amber that never turns red is the same trap. Include your own part: “I should have escalated the capacity issue in week 4.”"
          ],
          "why": [
            "An honest picture starts with reality beside the plan. If you also name your own share, the sponsor trusts your view of the rest. A status that stays green while the goal slips hides the problem."
          ],
          "simpler": [
            "Think of a room that feels cold while the thermostat says it is warm. The gauge and the room tell a different story, and whoever only reads the gauge keeps sitting in the cold."
          ],
          "ask": [
            "r0",
            "r4"
          ]
        },
        {
          "id": "talk",
          "title": "The talk with the sponsor",
          "teach": [
            "Talk to your own manager first. Then ask the sponsor for 45 minutes.\n\nOpen plainly: “I want to be straight with you: as it’s set up now, this project won’t reach its goal. Here’s what I see, what I think caused it, and three options.” Options usually are: stop and hand over what works; shrink the scope and finish properly; re-plan with new conditions."
          ],
          "why": [
            "Your manager must not be surprised and can help you prepare. By presenting options with a recommendation, the sponsor chooses rather than having a decision imposed."
          ],
          "simpler": [
            "Think of a farmer who tells the family at the kitchen table: “We will not make it this way. This is what I see, this is what I think, let us choose together how we go on.” Be honest, then offer options."
          ],
          "example": {
            "kind": "faded",
            "text": "Week 14 of 20 at a grid operator. Goal: halve the time from job request to release, the moment a job is handed to a crew, in three regions.\n\nReality: the pilot runs in one region; release time is down 10%; the sponsor attended one of four steering groups; two key planners left in month two and weren’t replaced. The team still reports amber: at risk, but not failing.",
            "ask": "What would you do next?",
            "reveal": "Write the honest page: plan versus reality, and causes. Mainly capacity (two planners gone) and people (absent sponsor). Add your part: you should have raised the planners leaving in month two.\n\nTalk to your manager. Then ask the sponsor for 45 minutes: “As set up, this project won’t reach its goal.”\n\nThree options. A: stop now and hand over what works in the pilot region. B: shrink to the pilot region, aim for a 40% cut there, finish properly in six weeks. C: all three regions with two extra planners and the sponsor at every steering group, ending ten weeks later.\n\nRecommend B unless the sponsor can really commit to C. Write down the new agreement, with a check-in point."
          },
          "ask": [
            "r1",
            "c1"
          ]
        },
        {
          "id": "contract",
          "title": "Recontract",
          "teach": [
            "Re-contracting means agreeing the new deal in writing: a new goal sentence, scope, end date, roles, and what the sponsor commits to, like attending every steering group or freeing two planners.\n\nAdd a check-in point, an agreed moment and criterion: “If by week 20 we’re not at X, we stop.” A reset that only moves dates fails a second time."
          ],
          "why": [
            "A reset that only shifts dates keeps the conditions that made the project stall. New agreements on goal, scope, roles and the sponsor, plus a checkpoint, change what really drives the project."
          ],
          "simpler": [
            "Think of a ship refit that overran. The shipyard and the owner write down a new date, new tasks, a budget and a moment to decide whether it continues. Just moving the date does not help."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "uncomfortable",
          "title": "It feels uncomfortable",
          "teach": [
            "It will feel uncomfortable, maybe shameful. Do it anyway. Sponsors can be relieved: sometimes they felt it too, and nobody said it.\n\nWhat experts argue about: should a reset bring a new lead? Some say a fresh face makes the restart credible; others that the lead who names the problem honestly has earned trust. A sharp question: “Knowing what we know now, would we start this project today?”"
          ],
          "why": [
            "Shame makes people wait, and waiting costs options and money. Whoever starts the conversation sometimes finds the other person felt it too and is glad someone said it."
          ],
          "simpler": [
            "Think of a train that stands still between stations. Everybody wonders what is wrong, but nobody asks. When a passenger finally speaks up, the others are glad someone did."
          ],
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "What you hear in projects: “We’re a bit behind, but if everyone pushes in the last few weeks we’ll still make it.”",
      "recall": [
        {
          "q": "In a reset conversation you also name your own part in the honest assessment. Why?",
          "options": [
            "Then the sponsor cannot hold it against you later",
            "It makes the rest of the assessment credible",
            "It keeps the people on your team out of the assessment",
            "It softens the bad news for the sponsor"
          ],
          "answer": "It makes the rest of the assessment credible",
          "why": "If you say, for example, that you raised the alarm too late yourself, the sponsor sees that you are not just pointing at others. Then he is more likely to believe the rest too. It does not make the news any less bad."
        },
        {
          "q": "You have to tell the sponsor the project can’t be saved as it runs. Whom do you talk to before that?",
          "options": [
            "Your project team",
            "The steering group",
            "Your own manager",
            "Nobody, the sponsor first"
          ],
          "answer": "Your own manager",
          "why": "Your firm should not be surprised, and your manager can help you prepare. If the team or the steering group hears it earlier, it may reach the sponsor before you do."
        },
        {
          "q": "Your project got stuck. In an honest conversation the sponsor decides that you will start again. You put the new agreement on paper. What has to be in it?",
          "options": [
            "What the project delivers, when, and what each person does, the sponsor included",
            "A new end date, with the rest of the plan staying the same as it was before",
            "An apology letter to the sponsor, signed by you and by your manager",
            "A promise from the team to work harder in the last weeks of the project"
          ],
          "answer": "What the project delivers, when, and what each person does, the sponsor included",
          "why": "With the same plan you get stuck on the same thing again, even with a later date. So something has to change: less work, more people or faster decisions. Add when you will look together at whether it works this time."
        },
        {
          "q": "Halfway through your project you see that you will not reach the goal. Project leads then often make a choice that feels easy, but costs the most later. Which one is that?",
          "options": [
            "Stopping the project at once and handing over the work",
            "Making the project smaller and keeping what matters most",
            "Asking the sponsor for extra people and hours",
            "Working on as planned, and seeing whether it catches up"
          ],
          "answer": "Working on as planned, and seeing whether it catches up",
          "why": "This way you do not have to have a difficult conversation, and that is why it happens often. But meanwhile the time and money run out. Asking for help feels less pleasant, but at least the sponsor knows. The sponsor can then still choose: make it smaller, give help or stop."
        },
        {
          "q": "Your project’s status report has been green for weeks. Meanwhile the delivery date has moved three times. What do you do first?",
          "options": [
            "Take the new date as the plan, so that green is right again",
            "Find out why the date keeps moving, and report that honestly",
            "Set the colour to red, so that people see the problem",
            "Choose a later date, so that it does not move again"
          ],
          "answer": "Find out why the date keeps moving, and report that honestly",
          "why": "If the report stays green while the goal slips away, you have a watermelon: green outside, red inside. Red is more honest, but without a cause nobody knows what has to be done. And a new or later date changes the report, not the problem."
        },
        {
          "q": "Your project will no longer reach its goal. You put off the talk with the sponsor, because you are ashamed. In two weeks they order the machines for the next phase. What is the strongest argument to talk now?",
          "options": [
            "Then the team knows sooner where it stands",
            "Then the sponsor hears it from you and not from someone else",
            "Then the sponsor still has the most choices left",
            "Then you have the difficult talk behind you"
          ],
          "answer": "Then the sponsor still has the most choices left",
          "why": "The other reasons are true too, but they change nothing about the project. This does: before the order the sponsor can still make it smaller, postpone it or stop. After that they are tied to the machines. Hearing it from you matters for trust, but it does not give them a choice back."
        }
      ],
      "practice": [
        {
          "q": "Your project is stuck and you discuss with the sponsor whether and how to go on. Three terms come up. Match each term to what it means.",
          "kind": "match",
          "pairs": [
            [
              "Watermelon",
              "The report says green, while the project is going badly"
            ],
            [
              "Sunk costs",
              "Money that has already been spent and that you will not get back"
            ],
            [
              "Checkpoint",
              "An agreed day on which you check whether going on still makes sense"
            ]
          ],
          "why": "If you believe the green colour, you do not talk about the real problem. The money spent is gone whether you stop or go on, so do not let it count. And with a fixed day a bad project does not drag on endlessly."
        },
        {
          "q": "Your project will no longer reach its goal and you want to make a new agreement with the sponsor. Put the steps in order.",
          "kind": "order",
          "items": [
            "Put on one page how things really stand",
            "Bring your own manager up to date with that page",
            "Have the sponsor choose from a few options",
            "Write down the new agreement, with a day to check whether it works"
          ],
          "why": "You cannot bring anyone up to date if you do not know the facts yourself. Your manager should not hear it from the client, so they come before the sponsor. And once the sponsor has chosen, you know what goes into the new agreement."
        }
      ],
      "situation": {
        "scene": "You’re at a food plant, week 10 of 16. The OEE target, for the share of planned time the lines make good product at full speed, was 75%; you’re at 64% and flat for five weeks. The sponsor is friendly but hasn’t freed the eight maintenance hours a week he promised. Your manager says: “Your call how to handle it.”",
        "ask": "What do you do?",
        "model": "I’d write one page: target 75, actual 64, flat for five weeks, cause mainly capacity, as the promised maintenance hours never came, plus my part in not escalating sooner. Then ask the sponsor for 45 minutes and say plainly the target won’t be reached as things stand. Options: stop and hand over; aim for 68% with the current team; or free the eight maintenance hours a week now and keep 75% with four extra weeks. Agree the new deal in writing.",
        "rubric": [
          "Makes an honest one-page assessment including own part",
          "Says plainly to the sponsor that the goal won’t be reached as set up",
          "Offers clear options, including stopping, and re-contracts in writing"
        ],
        "pushback": {
          "lines": [
            "“Let’s not be dramatic. 64 is already better than before. Keep going and we’ll see in week 16.”",
            "“Maintenance hours are tight everywhere. I can’t just take them from somewhere else.”"
          ],
          "model": "“64 is real progress, and I want to protect it. But flat for five weeks means we won’t reach 75 this way. The missing maintenance hours are the main reason. Either we free those eight hours a week, or we lower the target to 68 now. I’d like you to choose this week.”",
          "rubric": [
            "Acknowledges the progress and his constraints",
            "Says plainly that the current path will not reach the target",
            "Proposes a clear choice with a deadline"
          ]
        }
      },
      "sayIt": "Explain to a junior colleague in 60 seconds how to run a reset conversation with a sponsor.",
      "terms": [
        {
          "term": "Reset",
          "def": "Stopping to assess a failing project honestly and agreeing a new deal."
        },
        {
          "term": "Sunk cost",
          "def": "Money and effort already spent that you can’t get back; it should not decide whether you continue."
        },
        {
          "term": "RAG status",
          "def": "Red, amber or green in a status report: in trouble, at risk, or on track."
        },
        {
          "term": "Re-contracting",
          "def": "Agreeing a new goal, scope, roles and commitments in writing."
        },
        {
          "term": "Check-in point",
          "def": "An agreed moment and criterion to decide whether to continue or stop."
        }
      ]
    },
    {
      "id": "pm.stuck.recovery",
      "gist": "A recovery plan covers four to six weeks with weekly milestones and cuts scope first: if everything is a must, you have not chosen.",
      "title": "Recovering a red project",
      "pre": [
        {
          "q": "Your project got stuck because everyone did too much other work alongside it. The sponsor has now made it smaller and the team starts again. What is the biggest risk in the weeks that follow?",
          "options": [
            "That the team starts working too fast and sloppily",
            "That people all fall back into the old habits",
            "That the sponsor meddles too much in details",
            "That the new scope turns out too small"
          ],
          "answer": "That people all fall back into the old habits",
          "why": "The plan is new, but the people and their full diaries are the same. If nothing else changes, the small plan also runs late. So check often in the first weeks whether the team really works differently."
        }
      ],
      "parts": [
        {
          "id": "plan",
          "title": "The recovery plan",
          "teach": [
            "After the reset conversation, the real work starts: the recovery. The new agreement is on paper, but the project still has the same people, the same rhythm and the same habits. Without a tight approach it drifts again within a few weeks.\n\nA recovery plan is short: what must be done in the next four to six weeks, with weekly milestones, who does what, and how we see every week whether it is working."
          ],
          "why": [
            "With the same people and habits a project quickly drifts back into the old pattern. A short plan with weekly milestones shows each week whether it works, so you steer before it drifts far."
          ],
          "simpler": [
            "Think of a course in which you brush up a language: goals for each stage, a clear schedule and a short test to see whether it works. That way you quickly notice whether you are on course."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "scope",
          "title": "Cut the scope first",
          "teach": [
            "First cut the scope with MoSCoW, a way of prioritising made well known by DSDM, an agile project method. Must have: without it, no result. Should have: important, not essential. Could have: nice if it fits. Won’t have: not now.\n\nDSDM advises that the must haves take no more than about 60% of the available effort; the rest is room for setbacks. If everything is a must, you have not chosen."
          ],
          "why": [
            "If everything is a must, there is no room for setbacks and the project stays out of reach. By limiting must haves to about 60% of the effort, you get a plan with slack."
          ],
          "simpler": [
            "Think of packing a suitcase with little room. What you really need goes in, the useful if there is space, the rest stays at home. If you pack everything as “necessary”, the suitcase will not close."
          ],
          "example": {
            "kind": "faded",
            "text": "Week 11 of 16 at a food plant, just after a reset conversation. The sponsor chose: aim for 68% OEE with the current team, same end date. Six weeks are left; the team has about 50 working days available in total.\n\nThe list has twelve actions, estimated at 70 days together, including: quick changeover (SMED) on the two busiest lines, a breakdown analysis, a new dashboard, training for all shifts and an app for the stop logs. The production manager also wants a second pilot on line 5. Everyone calls everything “essential”.",
            "ask": "What would you do now?",
            "reveal": "Make a six-week recovery plan. With the production manager and the team, sort the twelve actions with MoSCoW. Must haves may take about 60% of the 50 days: some 30 days. That is probably SMED on the two busiest lines and the breakdown analysis, as they do most for OEE. Training for the shifts on those lines is a should; the dashboard and the app are coulds; the line 5 pilot is a won’t, for after the project.\n\nSet a weekly milestone with evidence, such as “line 2: three changeovers under 40 minutes”, and a twenty-minute Friday check with the sponsor. Agree a check-in point: if OEE is not above 66% in week 14, we discuss stopping and handing over."
          },
          "ask": [
            "r2",
            "r0",
            "c0"
          ]
        },
        {
          "id": "rhythm",
          "title": "A tighter rhythm",
          "teach": [
            "Tighten the rhythm: a short weekly check with the sponsor instead of a monthly steering group, and a stand-up two or three times a week. Measure on milestones with evidence, not on a percentage complete.\n\nWinning back time on the critical path, the chain of tasks that sets the end date, can be done by crashing (putting more people on a task) or fast-tracking (doing tasks in parallel that were planned in sequence). Also agree when you stop, with kill criteria, stop conditions set in advance."
          ],
          "why": [
            "A short, frequent check shows a deviation while it is still small. Measuring on evidence per milestone prevents percentage complete from leaving room for wishful thinking, and stop conditions set in advance prevent endless carrying on."
          ],
          "simpler": [
            "Think of a nurse who takes a patient’s temperature every few hours instead of now and then. A change shows while it is still small, and the thermometer gives proof instead of a guess."
          ],
          "ask": [
            "r4",
            "c1"
          ]
        },
        {
          "id": "protect",
          "title": "Protect the team",
          "teach": [
            "Protect the team. Remove work that does not contribute to the must haves, including reports nobody reads. Keep new wishes out until the recovery is done; put them on a list for afterwards.\n\nAlso look honestly at the staffing. Sometimes someone else needs to take a key role, or someone with the right knowledge joins. Do it early and respectfully; delay helps nobody."
          ],
          "why": [
            "Work that does not contribute to the must haves takes capacity away from the recovery. Keeping new wishes out protects focus, and looking honestly at the staffing prevents a weak spot from breaking the recovery."
          ],
          "simpler": [
            "Think of an orchestra that takes no requests during the concert. The requests go on a list for afterwards, so the piece is played well."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "mistakes",
          "title": "Typical mistakes",
          "teach": [
            "Typical mistakes: announcing a recovery and carrying on the old way; a new priority every week; letting the project run loose again after two good weeks. Agree when the recovery is done and the project returns to its normal rhythm.\n\nWhat experts argue about: how tight? A regime that is too tight wears out a tired team further; too loose and it drifts. A sharp question for every Monday: “What must be done by Friday?”"
          ],
          "why": [
            "Old habits return as soon as the pressure eases. That is why you agree in advance when the recovery is done, and hold to one priority until the conditions are met."
          ],
          "simpler": [
            "Think of someone who goes back to eating the old way after a few good weeks of exercise. The result disappears quickly."
          ],
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "What you hear on projects: “Everything on that list is essential. If we cut anything, the whole project is pointless.”",
      "recall": [
        {
          "q": "A rule of thumb from the project method DSDM: fill at most 60% of your days with must-do work, to leave room for setbacks. You have 40 working days and 34 days of must-do work. How many days of work do you have to make less important?",
          "options": [
            "18 working days",
            "10 working days",
            "24 working days",
            "6 working days"
          ],
          "answer": "10 working days",
          "hint": "Find the ceiling for must haves first; the question asks what has to move.",
          "why": "60% of 40 is 24 days. You have 34, so 34 − 24 = 10 days too many. You do those 10 days of work if things go well. If you leave it all as must-do, you miss something important at the first setback."
        },
        {
          "q": "The project has stalled and you are writing a recovery plan. What goes into a good recovery plan?",
          "hint": "Think about what a team that has lost faith would still believe.",
          "options": [
            "A complete new schedule up to the end",
            "An analysis of what went wrong in the project",
            "A few weeks of work, with something to finish weekly",
            "A new end date with the same approach as before"
          ],
          "answer": "A few weeks of work, with something to finish weekly",
          "why": "A stuck team can’t look far ahead. With a few weeks and something to finish each week, you soon see whether things are moving again. A complete schedule is out of date within a month. And an analysis tells what was, but not yet what has to happen on Monday."
        },
        {
          "q": "With MoSCoW you sort wishes into must, should, could and not now. A sponsor marks every wish “must have”. What does that say about the plan?",
          "options": [
            "That the budget is too small for this project",
            "That the team must steer more tightly on the date",
            "That the requirements were worked out well",
            "That nothing can be dropped when things go wrong"
          ],
          "answer": "That nothing can be dropped when things go wrong",
          "why": "The list is meant for choosing. If everything is a must, there is nothing to drop at the first setback, and the date moves. The usual advice is to give at most 60% of the time to such work. Whether the budget is too small you know once choices have been made."
        },
        {
          "lintOk": "Slipping in a small wish is the usual temptation during recovery; the lesson puts it on a list for later.",
          "q": "Your project had got stuck. With the sponsor you made a short plan with just the work that is really needed. Then a department asks for something extra. It is handy, but the project can do without. What do you usually do?",
          "options": [
            "Pick it up straight away if it is small enough",
            "Draw up the whole plan with the sponsor again",
            "Swap it for needed work of the same size",
            "Write it down and keep it until the plan is done"
          ],
          "answer": "Write it down and keep it until the plan is done",
          "why": "The team now has just enough time for what is really needed. If something is added, needed work is left undone. Swapping has the same effect. If you write the wish down, it does not get lost and the department knows when you will look at it."
        },
        {
          "q": "You are going to rescue a stuck project. The last attempt was extended three times after a good talk, and so cost half a year too much. Which agreement do you make with the sponsor now?",
          "options": [
            "“If step one is not done after six weeks, we stop.”",
            "“If step one is not done after six weeks, we add money.”",
            "“After six weeks we discuss together how things stand.”",
            "“After six weeks another project leader takes over.”"
          ],
          "answer": "“If step one is not done after six weeks, we stop.”",
          "why": "Once you are in the middle of it, stopping feels like failing and you go on anyway. Now you can still think about it calmly. Discussing it together sounds reasonable, and fits a project that is going well. Here that talk led to an extension three times. Such an agreement is called a kill criterion."
        },
        {
          "q": "A stuck project temporarily works with extra short checks. The agreement: that stops after three milestones met in a row. Two have been met, and the third is due Friday. The team wants to stop today. What do you do?",
          "options": [
            "Go on until Friday, and stop if the third one is met",
            "Stop today, because the team shows that it can do it",
            "Halve the checks today, and stop after a month",
            "Go on until the project is finished, as this works well"
          ],
          "answer": "Go on until Friday, and stop if the third one is met",
          "why": "Two good weeks are not a new habit yet, and the agreement gives the team a clear end. Stopping today feels like a reward, but then the agreement does not count next time either. Going on to the end wears the team out. Winding down is possible too, if you had agreed that beforehand."
        }
      ],
      "practice": [
        {
          "q": "You have less time than planned and divide the work into four groups. Match each task to the group it belongs in.",
          "kind": "match",
          "pairs": [
            [
              "Without this machine set-up the project delivers nothing",
              "Must have: without this the project has failed"
            ],
            [
              "A better measuring set-up that helps a lot, but the project also works without it, with effort",
              "Should have: important, but it can do without"
            ],
            [
              "An extra report for the management, nice to have but with little effect",
              "Could have: nice if there is time left"
            ],
            [
              "Training for a shift that only starts after the project",
              "Won’t have: not now"
            ]
          ],
          "why": "Ask of each task what happens if you do not do it. If the project then does not work, it is a must. If it just takes extra effort, it is important. If hardly anyone notices, it can wait. The training makes sense later."
        },
        {
          "q": "For a few weeks you follow a stuck project more closely than usual to get it back on track. Which measures belong to that? Select all that apply.",
          "kind": "all",
          "options": [
            "A short weekly check with the sponsor",
            "A monthly steering group as the sole check",
            "Measuring on milestones with evidence",
            "Measuring on percentage complete"
          ],
          "answers": [
            "A short weekly check with the sponsor",
            "Measuring on milestones with evidence"
          ],
          "why": "A short, frequent check and evidence per milestone show sooner whether it works than a monthly steering group or a percentage."
        }
      ],
      "situation": {
        "scene": "You are at a grid operator, week 3 of a recovery after a reset. It went well for two weeks. Now the regional manager asks whether the team can “just” make a report for the board, and a planner is off for three weeks.",
        "ask": "What do you do?",
        "model": "I do not simply take on the report. I ask the regional manager what exactly the board wants to see; perhaps one page from the recovery plan is enough, with the milestones met. I take the absent planner to the sponsor at the Friday check: a replacement, or a should have moves to later. The must haves stay untouched.",
        "rubric": [
          "Protects the must haves against new work",
          "Looks for the real need behind the request",
          "Takes the loss of capacity to the sponsor with options"
        ],
        "pushback": {
          "lines": [
            "“It’s just a little report. The board asks for it, so you just do it.”",
            "“A replacement? I don’t have one. You’ll just have to do it with less.”"
          ],
          "model": "“The board gets an update, that’s fair. On Friday I’ll deliver one page from the recovery plan with the milestones and what they need; that takes an hour, not two days. Without a replacement it can work too: then one should have moves to after the recovery. Agreed?”",
          "rubric": [
            "Meets the board halfway without giving up the must haves",
            "Offers a lighter form of the request",
            "Makes the trade-off on capacity loss explicit"
          ]
        }
      },
      "sayIt": "Explain to a junior colleague in 60 seconds what you do in the first weeks of a recovery.",
      "terms": [
        {
          "term": "Recovery",
          "def": "The weeks after a reset in which you bring the project tightly back onto the new agreement."
        },
        {
          "term": "Recovery plan",
          "def": "A short plan for four to six weeks: what must be done, weekly milestones, who does what and how you measure it."
        },
        {
          "term": "MoSCoW",
          "def": "A way of prioritising used in DSDM: must, should, could and won’t have; forces you to choose what is really needed."
        },
        {
          "term": "Must have",
          "def": "What has to be there for a result; under DSDM ideally no more than about 60% of the effort."
        }
      ]
    }
  ]
};
