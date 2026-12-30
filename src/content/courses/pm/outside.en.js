// pm.outside (English): leading projects outside your field: mindset, asking questions, working with experts, steering and deciding. Four topics, four levels each.
export default {
  "lessons": [
    {
      "id": "pm.outside.director",
      "gist": "See yourself as a director, not an expert: you own the process, the experts own the content.",
      "title": "Director, not expert",
      "pre": [
        {
          "q": "You lead the rollout of a new MES, the software that tracks orders and machines on the shop floor. The IT architect asks which database setup you prefer. What is your job here?",
          "options": [
            "Pick the option the architect seems to prefer, so the project keeps moving",
            "Leave it to IT entirely; database choices aren’t a project leader’s business",
            "See that the right person decides it against the project goals, and log it",
            "Ask the supplier to choose, since they will have to support it later"
          ],
          "answer": "See that the right person decides it against the project goals, and log it",
          "why": "You don’t have to know the answer. You have to make sure a good answer gets made, by someone who can judge it, and that it fits the goal."
        }
      ],
      "parts": [
        {
          "id": "shift",
          "title": "Director, not expert",
          "teach": [
            "Sooner or later you will lead a project whose content you can’t judge yourself: an IT system, an electrical installation, a robot cell. That is normal. Most project leaders spend their careers outside the field they were trained in.\n\nThe shift is to see yourself as a director, not an expert. A film director doesn’t hold the camera or write the score, but decides what the film is for and makes sure everyone works towards it."
          ],
          "why": [
            "Experts know their own part deeply, but none of them sees how the parts add up. Without someone who guards the goal and the order of work, every expert improves their own piece and the whole drifts from the goal."
          ],
          "simpler": [
            "Think of a conductor in front of an orchestra. The conductor plays no instrument, yet decides the tempo and makes sure the players come in together. The musicians know their instruments; the conductor knows how the piece must sound as a whole."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "owner",
          "title": "Experts own content, you own process",
          "teach": [
            "The subject matter expert is the person who knows the content: the PLC programmer, the grid engineer, the database specialist. They own how something works.\n\nYou are the process owner: the person responsible for how the work gets done. Who decides what, in which order, with which information, and how you know you’re on track. You own the route; they own the engine."
          ],
          "why": [
            "Knowing the content decides how well something works; choices about order and information decide whether the work runs well. These are different skills, so a person who tries to do both usually does one of them half."
          ],
          "simpler": [
            "Think of a taxi ride. The driver knows the car and how to handle it in traffic. You say where you are going and keep an eye on the clock. The driver owns the engine side, you own the route."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "answers",
          "title": "What you answer, what you leave",
          "teach": [
            "What that means in practice. You don’t answer technical questions; you make sure they get answered, by the right person, by a date. You don’t check the code; you check that someone qualified has checked it, and that it does what the goal needs.\n\nKeep a sharp line between scope, what the project will and won’t deliver, and solution, how it is built. Scope is yours with the sponsor, the manager who owns the project. The solution is theirs."
          ],
          "why": [
            "A technical question has a right answer that only an expert can judge, while scope is a choice about value. If you answer the first you are often wrong; if experts choose the second, the project serves them."
          ],
          "simpler": [
            "Think of ordering a new kitchen. You tell the builder how many people cook there and what you can spend. How the cupboards hang on the wall is the builder’s business. If you argue about screws, you lose time you need for the budget and the delivery date."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "checks",
          "title": "Owners and visible checks",
          "teach": [
            "Each deliverable, a concrete thing the project hands over (a tested interface, a commissioned switchboard), gets an owner from the expert side and a check you can see. That gives you grip without knowing the details.\n\nA typical failure: trying to become a half-expert in three weeks, getting into technical debates you lose, and neglecting the planning and the people meanwhile. Another: hiding behind “I’m not technical” and letting the experts run the project."
          ],
          "why": [
            "A named owner makes someone answerable, and a visible check lets you see the result without understanding the method. Together they give grip. Becoming a half-expert costs the very time you need for planning and people."
          ],
          "simpler": [
            "Think of a house move. Every room has a named person who packs it, and the boxes carry labels you can read. You do not need to know how to wrap a vase to see that the box is closed and marked."
          ],
          "ask": [
            "r2",
            "c0",
            "c1"
          ]
        },
        {
          "id": "debate",
          "title": "Where project leaders disagree",
          "teach": [
            "What experienced project leaders argue about: some say you need at least enough content knowledge to smell nonsense; others say a strong process beats shallow knowledge. Both are partly right, and good questions plus visible checks replace a lot of that knowledge.\n\nA sharp question for yourself at the start of every meeting: “What has to be decided here, and who is the right person to decide it?”"
          ],
          "why": [
            "Both camps are right: content knowledge helps you smell nonsense, and a strong process holds the work together. A question about the decision and the decider works without any content knowledge, which makes it a safe habit."
          ],
          "simpler": [
            "Think of the person at the helm of a sailboat. When the crew argues about the sail, the helm need not be the best at knots. They hold on to the question: what must be decided now, and who decides it?"
          ],
          "example": {
            "kind": "worked",
            "text": "You join an automation supplier’s project at a food manufacturer: a robot cell that palletises boxes. You know Lean, not robots.\n\nStep 1: write the goal in one line with the client: “Line 3 palletises 12 boxes per minute without an operator from June.”\nStep 2: list the deliverables: the cell, the safety fencing, the PLC program (software in the industrial computer controlling the cell), the test, the training.\nStep 3: give each an expert owner and a visible check: “safety fencing: owner the safety engineer; check: signed risk assessment.”\nStep 4: a weekly 30-minute meeting where each owner shows the check, not just says it.\n\nResult: you steer the whole cell without judging a single line of code."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What you hear in projects: “You’re not an engineer, are you? So how are you going to lead this?”",
      "recall": [
        {
          "q": "You lead a project with experts from a field you don’t know. What do you own, then?",
          "options": [
            "The process: who decides what, when, and how progress is shown",
            "The technical solution, since you answer for the overall result",
            "The schedule and the reporting, while the experts make the decisions",
            "The technical reviews, so quality is checked independently"
          ],
          "answer": "The process: who decides what, when, and how progress is shown",
          "why": "The experts know how to do it, but none of them watches the whole by default. That is your job: you make sure decisions are made in time and that you can see how it is going. If you judge the technology yourself, you pretend to be able to do something you can’t."
        },
        {
          "q": "You lead a technical project with experts. Who decides the scope, meaning what the project delivers, and who decides the technical solution?",
          "options": [
            "Scope belongs to the experts, the solution to you and the sponsor",
            "Scope and solution both belong to the supplier",
            "Scope and solution both belong to the sponsor",
            "Scope to you and the sponsor, the solution to the experts"
          ],
          "answer": "Scope to you and the sponsor, the solution to the experts",
          "why": "What has to be delivered depends on what the client needs and wants to pay for. You and the sponsor know that. How to build it, the experts know better. If you let them choose what is delivered as well, you may get something beautiful that nobody needs."
        },
        {
          "lintOk": "A status email or signing off the design yourself is how people try to keep grip; the lesson asks for an owner and a visible check.",
          "q": "You lead a technical project and cannot judge the work yourself. Next month one part has to be finished. What do you arrange, so that you know whether it is really right?",
          "options": [
            "A detailed technical description that you write yourself",
            "An expert who takes care of it, and a test you can see",
            "A weekly email about how the work is going",
            "That you personally approve the design of the part"
          ],
          "answer": "An expert who takes care of it, and a test you can see",
          "why": "The expert knows whether it is right, and at the test you see it with your own eyes. In an email someone can write that all is well when it is not. And if you approve the design, you put your name to something you cannot judge."
        },
        {
          "q": "You lead a project full of engineers and do not know their field. Which mistake do project leaders in your position often make?",
          "options": [
            "Asking the experts basic questions they find hard",
            "Writing the goal down before the plan and the budget are ready",
            "Asking the owners for weekly progress",
            "Reading up quickly and then debating the technology with them"
          ],
          "answer": "Reading up quickly and then debating the technology with them",
          "why": "In a technical debate you lose to people who have done this for years, and afterwards they take you less seriously. Meanwhile nobody watches the planning and the agreements, and that is your job. Asking a simple question is in fact good."
        },
        {
          "q": "You lead a robot-cell project and have never worked with robots. You want to work like a film director, who does not operate the camera himself. Which view of your role fits that?",
          "options": [
            "Learn the robot technology fast enough to judge the engineers’ work",
            "Leave the goal to the engineers and keep the minutes",
            "Decide what the project is for and see that everyone works towards it",
            "Check the technical choices yourself before the experts go ahead"
          ],
          "answer": "Decide what the project is for and see that everyone works towards it",
          "why": "A director says what story the film tells, and the cameraman chooses the lens. In the same way you say what the robot cell has to be able to do, and the engineers choose how. If you check their choices without knowing the subject, you hold everyone up."
        }
      ],
      "practice": [
        {
          "q": "On a robot-cell project, who takes which kind of decision? Match each one.",
          "kind": "match",
          "pairs": [
            [
              "How the safety software is built",
              "The experts decide"
            ],
            [
              "What the cell must deliver, and by when",
              "You and the sponsor decide"
            ],
            [
              "Whether each deliverable has a visible check",
              "You make sure it exists"
            ]
          ],
          "why": "The experts know how to build the cell safely, so you don’t choose that. You and the sponsor know what it is needed for and when. And because you can’t judge the technology, you make sure another professional checks the work."
        },
        {
          "q": "You lead a software project, but you cannot program yourself. What can you still check yourself? Select all that apply.",
          "kind": "all",
          "options": [
            "Whether a qualified colleague has reviewed the program",
            "Whether the technical solution is cleverly designed",
            "Whether an expert who makes it is named for each part",
            "Whether the chosen database is the fastest for this system",
            "Whether there is a test you can see for each part"
          ],
          "answers": [
            "Whether a qualified colleague has reviewed the program",
            "Whether an expert who makes it is named for each part",
            "Whether there is a test you can see for each part"
          ],
          "why": "Whether there is a name next to it, whether there is a test and whether a second expert has looked: you can see that without reading code. Whether the solution is clever and the database fast can only be judged by someone who knows the field. So ask them."
        }
      ],
      "situation": {
        "scene": "Kick-off of an electrical project with the grid operator: a new medium-voltage connection, the 10,000-volt cable and switchgear that feed a factory, for a manufacturer that is expanding. The grid operator’s senior engineer looks at you: “So what exactly is a Lean consultant going to add here?”",
        "ask": "How do you answer, in a few sentences?",
        "model": "“Fair question. I won’t be judging the cable or the switchgear; that’s you and the installer. What I bring is that this project has one goal, one plan and one list of decisions, and that nothing falls between your team, the installer and the factory. If you tell me what you need from the factory and when, I make sure it’s there.”",
        "rubric": [
          "Is honest that he doesn’t judge the technical content",
          "Names his own role concretely: goal, plan, decisions, interfaces",
          "Offers something useful to the expert"
        ],
        "pushback": {
          "lines": [
            "“Interfaces and plans. We’ve had project leaders like that. They mostly made extra meetings.”",
            "“And when something goes wrong technically, you won’t even know it.”"
          ],
          "model": "“Then hold me to it: if my meetings don’t save you time, tell me and I’ll cut them. On the technical side you’re right, I won’t see it myself. That’s why I’ll ask you each week for one thing you can show me, a test report or a signed drawing, and I’ll ask the question you’d rather not hear: what would make this fail?”",
          "rubric": [
            "Doesn’t get defensive; invites him to hold him to account",
            "Admits the limit honestly",
            "Shows how he will still have grip: visible evidence and hard questions"
          ]
        }
      },
      "sayIt": "Explain to a friend in 60 seconds why a project leader doesn’t need to be the expert, and what he does own.",
      "terms": [
        {
          "term": "Director",
          "def": "Like a film director: the project leader who decides what the work is for and steers the process, without doing or judging the technical work. In a job title, a senior manager."
        },
        {
          "term": "Subject matter expert",
          "def": "The person who knows the content and owns how something works: a programmer, a grid engineer, a process engineer."
        },
        {
          "term": "Process owner",
          "def": "The person responsible for how the work gets done: who decides what, when, with which information, and how progress is shown."
        },
        {
          "term": "Scope",
          "def": "What the project will and won’t deliver; set by the project leader with the sponsor."
        },
        {
          "term": "Deliverable",
          "def": "A concrete thing the project hands over, such as a tested interface or a commissioned switchboard."
        }
      ]
    },
    {
      "id": "pm.outside.humility",
      "gist": "Be curious and admit your picture may be incomplete or wrong; three weeks into a new field is when you make confident mistakes.",
      "title": "Curious and humble",
      "pre": [
        {
          "q": "In a meeting the engineers use a word you don’t know: “selectivity”. What is usually the best move?",
          "options": [
            "Note the word, and look it up after the meeting",
            "Quietly ask the colleague next to you what it means",
            "Ask: “What does that mean here, and why does it matter?”",
            "Ask one of the engineers to explain it after the meeting"
          ],
          "answer": "Ask: “What does that mean here, and why does it matter?”",
          "why": "Your question costs ten seconds. If you look it up later, you miss what the next twenty minutes are about. If you whisper, you both miss it. (Selectivity: in a fault, only the protection nearest to it switches off, so the rest of the factory keeps its power.)"
        }
      ],
      "parts": [
        {
          "id": "curious",
          "title": "Curiosity and humility",
          "teach": [
            "Curiosity is the wish to understand how something really works, and it is your main tool outside your field. Experts notice quickly whether you want to understand or just want a status.\n\nIntellectual humility is knowing, and saying, that your view might be wrong or incomplete. Psychologists such as Mark Leary (2017) describe it as recognising the limits of your own knowledge. In one of his studies, people higher in it were more sensitive to how strong an argument was."
          ],
          "why": [
            "Experts share most freely with people who really want to understand, because explaining to a curious listener is rewarding. Admitting limits also keeps your picture correctable, so wrong ideas get fixed early instead of piling up."
          ],
          "simpler": [
            "Think of a tourist in a market town who asks the baker how the bread is made. The baker lights up and explains everything. A visitor who claims to know it all learns nothing and is soon left alone."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "trap",
          "title": "The Dunning-Kruger trap",
          "model": { "id": "pm.outside.humility.trap", "after": 0 },
          "teach": [
            "The trap is the Dunning-Kruger effect: in experiments by David Dunning and Justin Kruger (1999), people with the least skill in a task tended to overestimate their score the most. Later researchers argue about how big the effect is, and some think part of it is a statistical artefact, but the warning holds for you: after three weeks in a new field you feel you understand it, and that is exactly when you start making confident mistakes."
          ],
          "why": [
            "When you know little, you also lack the knowledge to see what is missing, so the gaps stay invisible. Early progress then feels like mastery, which is why confidence runs ahead of skill before the real difficulty shows."
          ],
          "simpler": [
            "Think of a beginner on a bicycle who rode a short stretch without falling and now feels ready for the hills. The hill shows what was missing. The beginner could not see it before, because they did not know what hills ask."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "beginner",
          "title": "A beginner’s mind",
          "teach": [
            "Take a beginner’s mind: the attitude of someone who looks at a field fresh, without assuming he knows. In practice: ask naive questions out loud. A naive question is a basic question an insider wouldn’t ask, such as “Why does the cable have to be that thick?” or “What happens if this server goes down?”\n\nNaive questions often find what experts stopped seeing, because they take it for granted."
          ],
          "why": [
            "Insiders stop noticing what they take for granted. A newcomer’s basic question forces a reason to be said out loud, and that is where hidden assumptions and risks come to light."
          ],
          "simpler": [
            "Think of a new tenant in an old house who asks the landlord why the front door is so low. The landlord has used it for years and never wondered. The answer, an old beam above it, turns out to matter for the renovation."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "ask",
          "title": "Asking without looking clueless",
          "teach": [
            "How to ask without looking clueless: say why you ask. “I’m asking so I understand the risk, not to check you.” Ask about consequences, not mechanisms: “What does that mean for the date?” Then write the answer down and use it next time; that shows you listened.\n\nThe failure on the other side is fake humility: asking questions without ever building knowledge, so the experts have to explain the same thing every week."
          ],
          "why": [
            "A question that states its purpose is heard as interest, not as a test. Asking about consequences keeps the answer within your role, and using the answer next time proves you listened, so experts keep investing in you."
          ],
          "simpler": [
            "Think of a cyclist asking the way at a farm. “I want to reach the lake before dark, which road is best?” gets a helpful answer. A vague “where am I?” gets a shrug. Saying why you ask makes people help."
          ],
          "ask": [
            "r2",
            "c0",
            "c1"
          ]
        },
        {
          "id": "rule",
          "title": "When to ask, and what",
          "teach": [
            "A rough rule of thumb many project leaders use: if you’ve heard a word three times and still don’t know it, ask now. After that it gets awkward.\n\nA sharp question to keep using: “What do you see that I’m not seeing?” It treats the expert as the expert and often brings up the risk nobody had named."
          ],
          "why": [
            "Every meeting in which you let a word pass makes asking about it more awkward, because people assume you understood. A question about what the expert sees invites the risk that nobody has named yet."
          ],
          "simpler": [
            "Think of someone who keeps meeting the names of unknown spices in recipes. After some recipes, asking in the shop gets awkward, because everyone assumes you know. Asking early costs little and saves the wrong dish later."
          ],
          "example": {
            "kind": "worked",
            "text": "Week 2 of an MES project at a metal parts maker. The IT lead says: “We’ll do the integration with the ERP, the company’s main system for orders, stock and finance, through middleware, so the order data stays consistent.”\n\nStep 1, admit it: “I don’t know middleware. Can you explain it in one sentence?” Answer: “Software in between that passes messages between the two systems.”\nStep 2, ask the consequence: “What happens to production if the middleware stops?” Answer: “The MES stops getting new orders after about an hour.”\nStep 3, write down the risk and the owner.\nStep 4, next week use the word correctly yourself.\n\nYou spent a minute, learned a word and found a risk."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What you hear in projects: “Sorry, stupid question maybe, but what happens if that system goes down?” Often the best question in the room.",
      "recall": [
        {
          "q": "A colleague says that a project leader working outside his own field needs intellectual humility. What does someone like that do?",
          "options": [
            "He says what he thinks, and also that he may be missing something",
            "He keeps his opinion to himself until the experts have finished",
            "He goes along with the experts, as they know the field better",
            "He asks no questions in meetings, which saves the experts time"
          ],
          "answer": "He says what he thinks, and also that he may be missing something",
          "why": "It is fine to have a view, as long as you add what you are not sure of. Then experts dare to correct you before something goes wrong. If you keep quiet or just echo them, nobody hears your view of the project."
        },
        {
          "q": "You have been working for three weeks on a project in a field that is new to you. You think: I get it now. What does the research of Dunning and Kruger warn you about?",
          "options": [
            "Experienced people usually underestimate how long their work takes",
            "Someone who knows little often doesn’t notice how much he misses",
            "Beginners judge themselves well as soon as they get some feedback",
            "Experienced people often overrate themselves more than beginners"
          ],
          "answer": "Someone who knows little often doesn’t notice how much he misses",
          "why": "To see what you don’t know, you need to know something about the field already. In their study it was the people with the lowest scores who thought they had done much better. So have an expert check what you think you understand."
        },
        {
          "q": "In a meeting about a new machine you do not understand a technical choice. You want to ask about it without looking clueless. How do you do that?",
          "options": [
            "First say that you are no engineer, and then ask your question",
            "Email your question afterwards to the engineer who made the choice",
            "Say what you need to know it for, and then ask",
            "Ask whether someone can explain the whole design again"
          ],
          "answer": "Say what you need to know it for, and then ask",
          "why": "Say, for example: “I want to understand the risk. What does this mean for the date?” The group then hears that you are thinking about the project. If you first say you are no engineer, you make yourself small. And if you email later, the decision may already be made."
        },
        {
          "q": "A project leader doesn’t know his experts’ field and often says: “I’m just a layman here.” That sounds humble. How can you tell he is using it as an easy way out?",
          "options": [
            "He asks the same questions each week and doesn’t remember the answers",
            "He asks an expert to check his summary of the work for mistakes",
            "He says honestly that he was wrong and adjusts his planning",
            "He says what he thinks and asks whether he is overlooking something"
          ],
          "answer": "He asks the same questions each week and doesn’t remember the answers",
          "why": "Someone who is really humble wants to learn. If he keeps asking the same thing, the experts have to explain it again each week, and they stop taking him seriously. Admitting a mistake or letting others correct you shows that you are learning."
        },
        {
          "q": "In your first week an engineer shows the plant layout. You notice that two buildings are linked by a very long cable run, and you wonder why. What does a beginner’s mind do?",
          "options": [
            "Ask for the drawings of the cable run",
            "Put it with the risks, as long means vulnerable",
            "Ask right away what that detour is needed for",
            "Write it down, and first read more about cables"
          ],
          "answer": "Ask right away what that detour is needed for",
          "why": "People who have worked there for years no longer notice such a cable run. Your question brings the reason to light, or shows that nobody remembers it. A beginner may ask that, however simple it sounds. A drawing shows how the cable runs, but not why."
        }
      ],
      "practice": [
        {
          "q": "A project leader is new to a field and often says: “I know nothing about this.” That may be honest, but it can also be an excuse. Which behaviour points to an excuse? Select all that apply.",
          "kind": "all",
          "options": [
            "Asking the same basic question week after week",
            "Asking why the cable has to be that thick",
            "Writing the answer down and using it later",
            "Asking questions without ever building knowledge",
            "Asking what a decision means for the date"
          ],
          "answers": [
            "Asking the same basic question week after week",
            "Asking questions without ever building knowledge"
          ],
          "why": "Someone who is honest about what he does not know does something with the answer and asks something new next time. If he keeps asking the same question, it costs the experts time and they start avoiding him. That is called fake humility."
        },
        {
          "q": "These four habits help when you work in a field you do not know. Which description goes with each?",
          "kind": "match",
          "pairs": [
            [
              "Curiosity",
              "The wish to understand how something really works"
            ],
            [
              "Intellectual humility",
              "Knowing that your view may be wrong or incomplete"
            ],
            [
              "Naive question",
              "A basic question an insider would not ask"
            ],
            [
              "Beginner’s mind",
              "Looking at a field fresh, without assuming you know"
            ]
          ],
          "why": "Curiosity makes you ask on, and humility lets you admit that you may be wrong. Together they give you the courage to ask the simple question. That is often useful, because insiders are used to things that a newcomer still notices."
        }
      ],
      "situation": {
        "scene": "Progress meeting with an automation supplier. Their PLC programmer explains a delay and uses three words you don’t know: “safety PLC”, “SIL” and “validation”. The client’s production manager is in the room and glances at you.",
        "ask": "What do you say?",
        "model": "“Let me check I follow, because this matters for the date. A safety PLC is the separate controller that stops the cell safely, right? And SIL, what does that stand for, and does the level change how much testing we need?” Then: “So in plain words: the safety part has to be proven separately, and that’s the two weeks. What would help you do it faster?” (For you: SIL, safety integrity level, says how reliable a safety function must be; a higher level means more proof and testing.)",
        "rubric": [
          "Asks openly instead of nodding along",
          "Links the questions to the consequence for the project",
          "Sums up in plain words and moves to what helps"
        ],
        "pushback": {
          "lines": [
            "“I can explain the whole safety standard, but honestly, we don’t have time for a course now.”",
            "“If you don’t know what SIL means, maybe you should read up before the meeting.”"
          ],
          "model": "“Fair, I’ll read up, and I don’t need the course. I need one thing: does the safety level change the test time, yes or no, and by how much? Then the production manager knows what to plan for. The rest I’ll look up tonight and check with you tomorrow in five minutes.”",
          "rubric": [
            "Accepts the point without apologising at length",
            "Narrows his question to what the project needs",
            "Commits to learning the rest himself, with a time"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds the difference between real and fake humility, with one example of each from a project.",
      "terms": [
        {
          "term": "Curiosity",
          "def": "The wish to understand how something really works, shown by genuine questions and follow-up."
        },
        {
          "term": "Intellectual humility",
          "def": "Knowing and saying that your view might be wrong or incomplete (described by psychologists such as Leary)."
        },
        {
          "term": "Dunning-Kruger effect",
          "def": "The finding (Dunning and Kruger, 1999) that people with the least skill in a task tend to overestimate their performance the most; its size is debated."
        },
        {
          "term": "Beginner’s mind",
          "def": "Looking at a field fresh, without assuming you already know, so you notice what insiders take for granted."
        },
        {
          "term": "Naive question",
          "def": "A basic question an insider wouldn’t ask, such as “what happens if this goes down?”, that often uncovers hidden assumptions."
        }
      ]
    },
    {
      "id": "pm.outside.credibility",
      "gist": "Outside your field you earn trust through the process: keep your word and show little self-orientation, because self-orientation divides everything else.",
      "title": "Credible without the content",
      "pre": [
        {
          "q": "Two project leads do not know their experts’ field. The experts come to Sara with problems of their own accord, not to her colleague. What does Sara probably do differently?",
          "options": [
            "She reads up in the evening and uses the experts’ jargon",
            "She keeps bad news from the sponsor, so that things stay calm",
            "She trusts them and asks at the deadline how it is going",
            "She does what she promises and does not worry about her own image"
          ],
          "answer": "She does what she promises and does not worry about her own image",
          "why": "Experts usually don’t mind that you do not know their field. They watch whether they can count on you and whether you care about the project. Half-understood jargon is quickly seen through. Hiding bad news or asking nothing does not help them when something is stuck."
        }
      ],
      "parts": [
        {
          "id": "trust",
          "title": "The trust equation",
          "teach": [
            "Credibility is the degree to which people believe what you say and expect you to deliver. Outside your field you can’t earn it with content, so you earn it with the process.\n\nDavid Maister, Charles Green and Robert Galford (The Trusted Advisor, 2000) offer a trust equation: trust equals credibility plus reliability plus intimacy, divided by self-orientation. It is a model, not a measurement, but it shows where you can win."
          ],
          "why": [
            "People trust you when they believe you, expect you to deliver and feel safe with you, but they discount it all when you seem to serve yourself. So outside your field you can still win trust through the process."
          ],
          "simpler": [
            "Think of a plumber you call to your house. You trust the plumber when they know the work, show up when promised and treat your home with care. If you sense they only want a quick payment, you doubt all of it."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "reliable",
          "title": "Reliability and intimacy",
          "teach": [
            "Reliability: doing what you said, when you said it. The minutes go out the same day, the action list is right, the meeting starts on time. Small, boring, and it is what experts notice first.\n\nIntimacy in the equation means people feel safe telling you things, including bad news. You build it by not punishing the messenger."
          ],
          "why": [
            "Experts notice small reliable acts because those are things they can check themselves. Bad news only reaches people who do not punish the messenger, so a feeling of safety is what keeps you informed."
          ],
          "simpler": [
            "Think of a bus that leaves on time every morning. Nobody applauds, yet that is why people plan their day around it. Passengers also warn the driver about a loose seat only when earlier warnings were thanked."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "self",
          "title": "Self-orientation divides everything",
          "teach": [
            "Self-orientation is how much you seem focused on yourself: your image, your report, being right. It sits below the line, so it divides everything else. Experts quickly sense a project leader who wants a green status for his manager more than a working system.\n\nCredibility itself, outside your field, means: knowing the plan, the risks and the decisions better than anyone, and being honest about what you don’t know."
          ],
          "why": [
            "Self-orientation sits below the line because it works on everything above it. When a project leader seems to work for their own image, even the same reliable act looks like a tactic."
          ],
          "simpler": [
            "Think of a shop assistant who is clearly after the commission. However polite the advice, you hear the sales pitch behind it. The same words from an assistant who wants you to find the right product sound far more trustworthy."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "followup",
          "title": "Follow-up as visible proof",
          "teach": [
            "Follow-up is the visible proof: what you said you’d chase, you chase, and you report back. “Last week you asked me for the factory’s load data. Here it is, and the open question about the peak load sits with the plant engineer until Friday.”\n\nA typical failure is borrowed authority: “The sponsor wants this.” It works once and costs you every time after."
          ],
          "why": [
            "Follow-up turns a promise into a visible fact. People cannot see intentions, only what comes back, so reporting back is how your reliability becomes something they can check."
          ],
          "simpler": [
            "Think of a parcel with a tracking number. Because you can follow it step by step, you stop worrying. Saying you will chase something is the promise; reporting back is the tracking number."
          ],
          "ask": [
            "r2",
            "c0",
            "c1"
          ]
        },
        {
          "id": "bluff",
          "title": "No bluffing, no borrowed authority",
          "teach": [
            "Where people disagree: some coaches say “fake it till you make it”, act confident in a field you don’t know. Experts usually see through it within a meeting, and once you’re caught bluffing, every later statement is doubted.\n\nA sharp question to ask yourself after a meeting: “Did I do everything I promised last time, and did anyone tell me bad news today?” If not, something in the equation is off."
          ],
          "why": [
            "A bluff is a bet on not being checked, and experts check quickly. Once one claim proves empty, the listener has to doubt every other claim too, so the cost is far larger than the gain."
          ],
          "simpler": [
            "Think of a student who bluffs through an oral exam. The examiner spots a wrong answer and starts doubting the rest. After that, even the correct answers are checked with suspicion."
          ],
          "example": {
            "kind": "faded",
            "text": "You lead the client side of a cable project with the grid operator. In month 1 you promised the grid operator’s engineer the factory’s planned load (how much power the new machines will draw) “by next week”. It took three weeks. Since then she answers your emails slowly and copies her manager in.\n\nIn the next meeting she says, a bit sharply: “We’ll see if the factory delivers this time.”",
            "ask": "Which part of the trust equation is damaged, and what would you do?",
            "reveal": "Reliability, and a little intimacy. Don’t explain at length. Name it: “You’re right, I promised the load data in one week and it took three. That made your planning harder.”\n\nThen repair with small, kept promises: “For the next items I’ll give you a date I’m sure of, and I’ll tell you a day before if it slips.” Keep the next three promises exactly. Trust comes back in deeds, usually slower than it went."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What you hear in projects: “He doesn’t know a transformer from a toaster, but if he says it’s handled, it’s handled.”",
      "recall": [
        {
          "q": "According to a well-known equation, three things make trust grow, but one thing shrinks it, however good the rest is. Which behaviour of a project leader belongs to that one?",
          "hint": "Think of an adviser you did not trust, although they knew their field.",
          "options": [
            "As project leader he admits not knowing a technical word",
            "He often says how good this project is for his career",
            "He sends a report one day late on one occasion",
            "He forgets once to ask how someone is doing"
          ],
          "answer": "He often says how good this project is for his career",
          "why": "That one is self-orientation. If experts think you mainly think of yourself, they also believe your knowledge and your promises less. The other three are credibility, reliability and intimacy. You can repair a slip in those, and admitting you do not know something actually helps."
        },
        {
          "q": "A project leader without a technical background wants to be credible with a team of experts. What does he build that credibility on?",
          "options": [
            "Not admitting a gap if he can avoid it, so the experts keep their confidence",
            "Knowing the technical content almost as well as the experts",
            "Making it clear that the sponsor stands behind him",
            "Knowing plan, risks and decisions best, and being open about gaps"
          ],
          "answer": "Knowing plan, risks and decisions best, and being open about gaps",
          "why": "The experts will always know more about the technology than you do, and that need not be a problem. They want you to know what has to happen when, and who decides what. If you say honestly what you don’t know, they explain it. If you pretend, they soon notice."
        },
        {
          "q": "You keep telling an expert “the sponsor wants this”. What is the problem with that borrowed authority?",
          "options": [
            "It costs the sponsor too much time",
            "It slows decisions down, because the sponsor must confirm",
            "It works once and weakens you every time after",
            "Experts don’t know who the sponsor is"
          ],
          "answer": "It works once and weakens you every time after",
          "why": "The first time he still does it, because the sponsor matters. After that he thinks: you have no reason of your own, so I had better talk to the sponsor directly. Explain why something is needed, and he will listen even when the sponsor isn’t there."
        },
        {
          "q": "You broke a promise to an expert. What repairs trust fastest?",
          "options": [
            "Naming it briefly, then keeping the next promises exactly",
            "Offering a small favour to make up for it",
            "Asking the sponsor to smooth things over with her",
            "Explaining in detail why it happened, so she understands your side"
          ],
          "answer": "Naming it briefly, then keeping the next promises exactly",
          "why": "Mentioning it yourself shows that you take it seriously. After that only what she sees counts: do you now do what you say? A long explanation sounds like an excuse, and a favour does not change whether she can count on you."
        },
        {
          "q": "Team member Sanne tells you something is delayed. You want people to keep bringing you bad news because they feel safe with you. What do you do?",
          "options": [
            "Thank her, and first find out who caused the delay",
            "Thank her, and ask what you can help with",
            "Thank her, and ask for a solution next time",
            "Thank her, and sort it out with the sponsor yourself"
          ],
          "answer": "Thank her, and ask what you can help with",
          "why": "She brought bad news and got help, so next time she will come again. If you look for who did it, or ask for a solution, she waits longer. If you take it over, you mean well, but you do not know yet what she needs and it goes over her head."
        }
      ],
      "practice": [
        {
          "q": "You want experts to take you seriously. Which description goes with each of these four things?",
          "kind": "match",
          "pairs": [
            [
              "Credibility",
              "People believe what you say and expect you to deliver"
            ],
            [
              "Reliability",
              "Doing what you said, when you said it"
            ],
            [
              "Self-orientation",
              "How focused you seem on yourself"
            ],
            [
              "Follow-up",
              "Chasing what you promised and reporting back"
            ]
          ],
          "why": "Being believed and doing what you say build trust, and follow-up makes that visible. Self-orientation works the other way: the more you seem focused on yourself, the less the rest counts."
        },
        {
          "q": "You lead experts and don’t know their field yourself. So they need to be able to trust you. What destroys that trust? Select all that apply.",
          "kind": "all",
          "options": [
            "You keep saying: “the sponsor wants this”",
            "You send the minutes round on the same day",
            "You let an agreed date slip and say nothing",
            "You tell bad news on the day that you hear it",
            "You mainly care how you look to your manager"
          ],
          "answers": [
            "You keep saying: “the sponsor wants this”",
            "You let an agreed date slip and say nothing",
            "You mainly care how you look to your manager"
          ],
          "why": "If you keep saying the sponsor wants it, experts think you have no reason of your own. If a date slips without a word, they stop counting on you. And if you mainly want to look good, you hear about problems late. Being quick and open helps."
        }
      ],
      "situation": {
        "scene": "MES project at a metal parts maker, month 3. The supplier’s lead developer tells you in the corridor: “Your last two status reports were greener than reality. My team noticed.”",
        "ask": "What do you say to him?",
        "model": "“Thanks for telling me straight. You’re right, I rounded up, partly because I wanted to give the sponsor good news. That doesn’t help you or the project. From this week I’ll write the status from your team’s evidence, and I’ll show you the report before it goes out. Is there anything in the last one you want corrected now?”",
        "rubric": [
          "Thanks him and admits it without excuses",
          "Names the self-orientation honestly",
          "Changes the process so it can’t repeat, and invites correction"
        ],
        "pushback": {
          "lines": [
            "“Showing me the report is nice, but you’ll still soften it when the sponsor pushes.”",
            "“Honestly, why should my team tell you bad news if it goes up the chain coloured anyway?”"
          ],
          "model": "“That’s the real test, and you’ll see it in the next steering meeting. If the data says amber, I’ll say amber, and I’ll say what we need to make it green. If I soften it, call me on it in front of the sponsor. Bad news from your team will go up with your name on the evidence, not on the blame.”",
          "rubric": [
            "Accepts that trust has to be shown, not promised",
            "Gives a concrete, checkable commitment",
            "Makes it safe to bring bad news"
          ]
        }
      },
      "sayIt": "Explain the trust equation in 60 seconds and say which part you find hardest to keep up on a project.",
      "terms": [
        {
          "term": "Credibility",
          "def": "How much people believe what you say and expect you to deliver."
        },
        {
          "term": "Trust equation",
          "def": "A model by Maister, Green and Galford (2000): trust = (credibility + reliability + intimacy) ÷ self-orientation."
        },
        {
          "term": "Reliability",
          "def": "Doing what you said, when you said it, including the small things."
        },
        {
          "term": "Self-orientation",
          "def": "How much you seem focused on yourself, your image or being right; in the trust equation it divides everything else."
        },
        {
          "term": "Follow-up",
          "def": "Visibly chasing what you said you’d chase and reporting back."
        }
      ]
    },
    {
      "id": "pm.outside.keep",
      "gist": "You never hand over the goal, the risks and the decisions: you delegate tasks, not accountability.",
      "title": "What you never hand over",
      "pre": [
        {
          "q": "The supplier of a robot cell wants to drop the endurance test: that saves a week. It is not dangerous, but the cell may break down more often later. Who should decide on this?",
          "options": [
            "The supplier, because he knows the technology best",
            "The sponsor, because he bears the effects on the result",
            "The head of engineering, because his people repair the cell",
            "The project leader, because he guards the schedule daily"
          ],
          "answer": "The sponsor, because he bears the effects on the result",
          "why": "Gaining a week against a greater chance of standstill is not a technical choice, but a trade-off. That belongs to whoever answers for the result. The supplier and the head of engineering advise, and the project leader puts it forward. He may only decide himself within the margin agreed beforehand."
        }
      ],
      "parts": [
        {
          "id": "three",
          "title": "Goal, risks and decisions stay yours",
          "model": { "id": "pm.outside.keep.three", "after": 0 },
          "teach": [
            "You can hand over a lot of the content, but three things stay with you: the goal, the risks and the decisions. Hand those over and you’re no longer leading the project; you’re reporting on it.\n\nThe project goal is the one-line result the project exists for, with a number and a date. Experts optimise their part; only you keep asking whether the parts still add up to the goal."
          ],
          "why": [
            "The goal, the risks and the decisions decide what the project is for and what it may cost. Experts optimise their own part, so if these three move to them, nobody guards the whole."
          ],
          "simpler": [
            "Think of a harbour master. Pilots, tug crews and dockworkers each handle their own task, but the harbour master keeps the aim, the worries about weather and the final say on when ships come in. If those go to others, the harbour master only forwards messages."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "accountable",
          "title": "Accountable and the RACI",
          "teach": [
            "Whoever is accountable answers for the result, whoever does the work. In a RACI chart, a table of who is Responsible (does it), Accountable (answers for it), Consulted (asked before) and Informed (told after), each task has exactly one A.\n\nThe experts are often R. The A for the project’s result lies with the sponsor; the A for the plan and the risk picture with you. You delegate tasks, not accountability."
          ],
          "why": [
            "Someone must answer for the result, or everybody can point at someone else when it fails. One A per task makes that visible, while experts can still do the work as R."
          ],
          "simpler": [
            "Think of a sports club outing. Several parents drive the cars, but the organiser named on the form answers to the club for every child. If every parent were named, nobody would truly answer."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "risks",
          "title": "Owning the risk register",
          "teach": [
            "Risks: keep a risk register, a list of what could go wrong, how likely, how bad, what you do about it and who owns it. Experts own the technical risks in it; you own the register itself and the conversation about what is acceptable.\n\nThe failure: “The supplier handles the risks.” Then the risks are managed against the supplier’s goals, such as finishing on budget, not yours."
          ],
          "why": [
            "A supplier’s risks follow the supplier’s goals, such as finishing within their own budget. A register in your hands makes sure risks are weighed against the project’s goals instead."
          ],
          "simpler": [
            "Think of a roof repair by a contractor who says the risks are theirs. Their risk is losing money on the job, not your living room getting wet. That is why you keep your own list of what could go wrong."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "decisions",
          "title": "Keeping a decision log",
          "teach": [
            "Decisions: keep a decision log, a simple list of what was decided, by whom, on which date and why. It stops the same discussion coming back and protects you when people remember things differently.\n\nThe expert recommends; the right person decides; you make sure the decision is made, recorded and communicated. A decision nobody records was, in practice, never made."
          ],
          "why": [
            "A written decision stops people from reopening it and from remembering it differently. Without a record, a choice that nobody noted leaves no one answerable and no trail to learn from."
          ],
          "simpler": [
            "Think of a signed receipt for a repair. Weeks later the shop says you never paid, and people remember it differently. The paper ends the argument. A decision that nobody wrote down is easily denied."
          ],
          "ask": [
            "r4",
            "c0",
            "c1"
          ]
        },
        {
          "id": "tradeoff",
          "title": "Technical choice or trade-off?",
          "teach": [
            "Where it gets hard: experts sometimes present a decision as purely technical when it is really a business trade-off, “we’ll skip that test” is really “we accept more risk to save a week”. Your job is to translate it back into goal, risk and cost, and put it in front of the person accountable.\n\nA sharp question: “Is this a technical choice, or are we choosing between time, cost and risk?”"
          ],
          "why": [
            "Experts see a choice through their own field, so a trade-off between time, cost and risk can sound purely technical. Turning it back into those three lets the person who answers for the result weigh it."
          ],
          "simpler": [
            "Think of a mechanic who says that skipping the brake check is just technical. In truth the choice is to save an hour and risk the brakes. The car owner decides that, when the mechanic spells it out."
          ],
          "example": {
            "kind": "faded",
            "text": "Grid operator project, month 5. The installer’s project manager emails you: “To keep the date we’ll energise the new switchgear without the full set of protection settings tests; we’ll do those in the first week of operation. Technically it’s fine.” Energising means switching the power on. Protection settings decide when the switchgear cuts the power in a fault. The factory’s production manager is copied in and replies: “Great, keep the date!”",
            "ask": "What do you do with this email?",
            "reveal": "This is presented as technical but it is a risk decision. Don’t approve it in the email thread and don’t let the production manager’s enthusiasm decide it.\n\nAsk the installer and the grid operator’s engineer in writing what the risk is, how likely and how bad: a wrong trip stops the factory; a missing trip can damage equipment. Put it on one page with the options (keep the date with that risk, or a week later fully tested) and have the sponsor decide. Record it in the decision log."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What you hear in projects: “Don’t worry about that, it’s a technical detail.” Sometimes it is. Sometimes it’s your biggest risk.",
      "recall": [
        {
          "q": "You lead the building of a robot cell and have too much on your plate. An experienced engineer wants to take tasks over from you. Which task do you not give him?",
          "options": [
            "Drawing up the test plans for the cell and having them run",
            "Describing the technical risks and estimating their chance",
            "Checking that the parts together still reach the project’s goal",
            "Keeping the action list of the technical tasks up to date"
          ],
          "answer": "Checking that the parts together still reach the project’s goal",
          "why": "An expert makes his own part as good as possible. Whether everything together still delivers what the project exists for, nobody asks if you do not. He can describe the technical risks better than you; what happens with them stays with you. You never give away goal, risks and decisions entirely."
        },
        {
          "q": "You make a table of who does what in your project, a RACI. For each task you also enter who is Accountable: who answers for it turning out right. How many people do you put there for one task?",
          "options": [
            "One: the person you go to if it goes wrong",
            "Two: the person doing it and his manager",
            "Two: someone from the client and one of yours",
            "As many as there are working on the task"
          ],
          "answer": "One: the person you go to if it goes wrong",
          "why": "With two names, each thinks the other is watching, and when there is a problem they point at each other. So client and supplier together does not work either. With one name you know whom to call. Those who do the task get a different letter in the table, the R."
        },
        {
          "q": "You lead a project for a client. A supplier says: “Leave the risks to us.” What is the biggest danger if you do that?",
          "options": [
            "You are then no longer accountable when things go wrong",
            "The client loses its right to a warranty that way",
            "The supplier will later charge for that as extra work",
            "He then mainly watches what would turn out badly for him"
          ],
          "answer": "He then mainly watches what would turn out badly for him",
          "why": "The supplier wants to stay within his budget. That your client stands still for a week may not be a big risk to him, and then you hear about it too late. You do remain responsible for it. So let him help, but keep the list yourself."
        },
        {
          "q": "An expert says: “We’ll skip that test, it’s a technical thing.” You cannot judge the technology. Which question shows you whether this is a decision for the sponsor after all?",
          "options": [
            "“How many days does that test cost us in the schedule?”",
            "“What can go wrong later if we skip it?”",
            "“Did you do the same in other projects?”",
            "“How does that test work, and what does it measure?”"
          ],
          "answer": "“What can go wrong later if we skip it?”",
          "why": "If something can go wrong later that hurts the project, you are choosing between time and risk. That is no longer a technical choice. How many days it saves is the next question: it shows what you gain, but not what you give up for it."
        },
        {
          "q": "In the corridor the sponsor decides with two experts to postpone a delivery. In the previous project such a discussion started again three months later, because everyone remembered something different. What do you do?",
          "options": [
            "Have the two experts e-mail whether they agree with it",
            "Note who decided this, on which day and for what reason",
            "Tell the team in the meeting what was decided and why",
            "Change the schedule and send the new date to everyone"
          ],
          "answer": "Note who decided this, on which day and for what reason",
          "why": "In three months everyone can read it back, with the reason, and the talk need not be repeated. Telling the team in the meeting is a good second step, so that they know. But people remember that in their own way too. Such a list is called a decision log."
        }
      ],
      "practice": [
        {
          "q": "You lead a project and want to keep track of roles, risks and choices. Which description goes with each?",
          "kind": "match",
          "pairs": [
            [
              "Accountable",
              "You answer for the result, whoever does the work"
            ],
            [
              "RACI",
              "A table of who does, answers for, is asked and is told"
            ],
            [
              "Risk register",
              "A list of what could go wrong and who owns it"
            ],
            [
              "Decision log",
              "A list of what was decided, by whom, when and why"
            ]
          ],
          "why": "One person answers for the result, and the RACI table shows who that is and who does the work. The risk register holds what can still go wrong. In the decision log you look up what was agreed, so that you do not have the same discussion twice."
        },
        {
          "q": "Experts are building a robot cell and you lead the project. You hand over a lot of work. What stays your job? Select all that apply.",
          "kind": "all",
          "options": [
            "Guarding what the project is meant for",
            "Testing whether the emergency stops work technically",
            "Keeping the list of risks and discussing what you accept",
            "Deciding how the switchboard is put together technically",
            "Deciding how the robot’s controls are programmed"
          ],
          "answers": [
            "Guarding what the project is meant for",
            "Keeping the list of risks and discussing what you accept"
          ],
          "why": "Each expert looks mainly at his own part. Someone has to see whether the whole still fits the goal, and which risks the client is willing to take: that is you. If you meddle with the switchboard, the code or the test of the emergency stops, you do work they were trained for."
        }
      ],
      "situation": {
        "scene": "Robot cell project, two weeks before go-live. The supplier’s project manager wants to change the agreed acceptance test, the test that proves the cell meets the contract, from 8 hours of production to 2 hours, “because the cell is clearly stable”. You think the 8 hours were there for a reason, but you can’t judge the cell yourself.",
        "ask": "How do you handle it?",
        "model": "“I can’t judge the stability myself, so I won’t decide it on feel. The 8 hours are in the contract to see faults that only show after a while, like heat or wear. If you want to shorten it, send me what you base ‘stable’ on, and the risk if we’re wrong. I’ll put it to the client’s sponsor with the production manager’s view, and we decide by Thursday.”",
        "rubric": [
          "Doesn’t decide on gut feeling or hand it to the supplier",
          "Asks for the evidence and the risk in writing",
          "Puts the decision with the accountable person, with a date"
        ],
        "pushback": {
          "lines": [
            "“You’re making this political. Every day we wait costs us money too.”",
            "“If you don’t trust our engineers, say so.”"
          ],
          "model": "“I do trust your engineers, and I know the delay costs you. That’s exactly why I want it decided fast and properly, not on my feel or yours. Send me the data today, the sponsor decides Thursday, and whatever she decides goes in the log, so nobody can blame your team afterwards.”",
          "rubric": [
            "Acknowledges the cost and affirms trust in the people",
            "Holds the line on who decides",
            "Shows the process also protects the supplier"
          ]
        }
      },
      "sayIt": "Explain to a new project leader in 60 seconds what you never hand over to the experts, and why.",
      "terms": [
        {
          "term": "Project goal",
          "def": "The one-line result the project exists for, with a number and a date."
        },
        {
          "term": "Accountable",
          "def": "Answering for the result, whoever does the work; in a RACI there is exactly one per task."
        },
        {
          "term": "RACI",
          "def": "A table of who is Responsible, Accountable, Consulted and Informed for each task."
        },
        {
          "term": "Risk register",
          "def": "A list of what could go wrong, how likely and how bad, what you do about it and who owns it."
        },
        {
          "term": "Decision log",
          "def": "A simple list of what was decided, by whom, when and why."
        }
      ]
    },
    {
      "id": "pm.outside.phasequestions",
      "gist": "Your questions are your expertise: go through scope, assumptions, risks, estimates and dependencies, in that order.",
      "title": "Questions for each phase",
      "pre": [
        {
          "q": "The installer says the new cable will be ready in 6 weeks. You want to know what could still delay it. Which question do you ask?",
          "options": [
            "“Are you confident you can hold the six weeks?”",
            "“Is that six weeks in working days or calendar weeks?”",
            "“Could your team do it in five if we push?”",
            "“What has to be true for it to be six weeks?”"
          ],
          "answer": "“What has to be true for it to be six weeks?”",
          "why": "He will then mention a permit, the material or a crew that has to be free. Those you can chase. To “are you sure?” yes is the easiest answer, and then you still know nothing."
        }
      ],
      "parts": [
        {
          "id": "areas",
          "title": "Five areas of questions",
          "teach": [
            "When you can’t judge the answers, the quality of your questions is your expertise. A question set is a short, fixed list of questions you ask at a given phase, whatever the field. It works for a database, a cable or a robot.\n\nFive areas cover most of it: scope, assumptions, risks, estimates and dependencies. Ask them in that order; each builds on the one before."
          ],
          "why": [
            "Every project, whatever it builds, stands on what it includes, what it assumes, what can go wrong, how long it takes and what it waits for. A fixed list of questions therefore works in any field."
          ],
          "simpler": [
            "Think of the list you bring to every house viewing: space, price, damp, noise, what is next door. It works for any house, even when you know nothing about building. The list does the checking that your knowledge cannot."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "scope",
          "title": "Scope and assumptions",
          "teach": [
            "Scope: “What exactly will we have at the end? What is explicitly not included?” The second half matters most: misunderstandings live there.\n\nAssumption: something you treat as true for now without proof. “What are we assuming that, if wrong, changes the plan?” Example: “We assume the factory’s network can carry the new data.” Write assumptions down; each one is a risk until it is checked."
          ],
          "why": [
            "What is left out of the scope is where misunderstandings grow, because each side silently fills the gap with its own wish. An unchecked assumption works like a hidden risk: the plan stands on it, and nobody has looked."
          ],
          "simpler": [
            "Think of a picnic plan. “We bring food” hides who brings the drinks. And “it will be sunny” is an assumption nobody has checked against the forecast. The gaps and the unchecked guesses are where the day goes wrong."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "risk",
          "title": "Risks and estimates",
          "teach": [
            "Risk: something that may happen and would hurt the goal. “What worries you most? What has gone wrong on similar jobs?” Ask each expert separately; in a group the most senior voice sets the tone.\n\nEstimate: a forecast of time or cost, not a promise. “How sure are you, and what is it based on?” Ask for a range rather than one number."
          ],
          "why": [
            "Experts in a group tend to follow the senior voice, so risks that contradict it stay unsaid. A forecast is a guess with a margin, and asking how sure someone is and what the guess rests on shows that margin."
          ],
          "simpler": [
            "Think of planning a party. Ask the guests together and the loudest voice sets the mood; ask each of them alone and you hear that the garden has no light. For the cooking time, ask the host how sure they are and what the guess rests on."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "depend",
          "title": "Dependencies nobody owns",
          "teach": [
            "Dependency: something your work needs from someone else before it can go ahead. “What do you need from others, and by when?” Examples: the grid operator needs the factory’s load data before it can size the cable; the MES supplier needs the ERP team to open an interface.\n\nMost delays in projects outside your field are not technical. They are dependencies that nobody owned."
          ],
          "why": [
            "Work in one team often waits on the output of another team. Nobody on either side sees the whole chain, and a wait without an owner drifts until it becomes a delay, which is why most delays are not technical."
          ],
          "simpler": [
            "Think of a relay race. The runner cannot start until the baton arrives. If nobody is told who hands it over and when, the runner just waits and the team loses time, although everybody ran fast."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "sets",
          "title": "When to ask, and failures",
          "teach": [
            "When to use the sets: at the start, at every change and before each go/no-go moment. Ask the same questions every time; experts get used to them and start preparing the answers.\n\nA typical failure is asking them once, in a kick-off, and filing the answers. A sharp question to end any planning session: “What did we assume today that nobody has checked?”"
          ],
          "why": [
            "Plans change at every change and go/no-go, so yesterday’s answers go stale. Repeating the same questions makes experts prepare their answers, while a single kick-off round leaves every later change unchecked."
          ],
          "simpler": [
            "Think of a gardener who checks the soil, light and water at the start of every season, not just in spring. The same checks catch the problem when the weather turns. A check done in March says nothing about June."
          ],
          "example": {
            "kind": "worked",
            "text": "Kick-off for an MES at a metal parts maker. You walk the five areas with the supplier and the IT lead.\n\nScope: “At go-live, which lines are on the MES?” “Lines 1 and 2. Line 3 isn’t included.”\nAssumption: “What are we assuming?” “That machine data comes in through the existing network.” You write: unchecked.\nRisk: “What has gone wrong elsewhere?” “Master data, the base data on products and routings (the sequence of steps each product goes through), was dirty.”\nEstimate: “Data clean-up?” “Four to eight weeks, depending on the state.”\nDependency: “What do you need?” “An ERP interface from the client’s IT by 1 March.”\n\nFive questions, three new risks, one owner each."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What you hear in projects: “That’s not in scope.” Good to hear early; terrible to hear at go-live.",
      "recall": [
        {
          "lintOk": "A familiar project sequence (goals, stakeholders and reviews) as an alternative to the five question areas.",
          "q": "You lead a project in a field you do not know, and the client wants an end date. Which five things do you find out, because they decide whether such a date is right?",
          "options": [
            "The budget, the people, the milestones, the quality and the communication",
            "The goals, the people involved, the limits, the method and the review",
            "What is included, what you count on, the risks, the duration and whom you wait for",
            "The requirements, the design, the build, the test and the handover to the user"
          ],
          "answer": "What is included, what you count on, the risks, the duration and whom you wait for",
          "why": "You cannot estimate without knowing what is included. An assumption that is wrong or someone who delivers later also moves the date. In project language: scope, assumptions, risks, estimates and dependencies. The other lists are useful but say little about the date."
        },
        {
          "q": "You ask a client what the project does and does not include. Which half of that question prevents the most misunderstandings?",
          "options": [
            "What is explicitly not included",
            "What the full scope will cost",
            "What we will deliver at the end",
            "Who signs the scope off"
          ],
          "answer": "What is explicitly not included",
          "why": "What you will deliver is usually neatly on paper. But the client often assumes something extra, such as the training or cleaning up old data, and doesn’t say so. If you write down what is not included, you notice at once, and not only at the end."
        },
        {
          "q": "You ask five experts together what could go wrong in the project. The most experienced man says: “It will be fine.” The rest nod. What is the best way to find out whether there are worries after all?",
          "options": [
            "Ask who will take on the risk if it goes wrong",
            "Talk to them one by one afterwards, without the others",
            "Ask again and go round the table for an answer",
            "Send round the risk list, so that they add to it together"
          ],
          "answer": "Talk to them one by one afterwards, without the others",
          "why": "The most experienced voice has set the tone. Even if you go round the table or send round a list, the group sees who contradicts him. In private people often do name their worry. Then put all the worries side by side."
        },
        {
          "q": "On a project outside your field, work often stands still while the experts do nothing wrong. What usually causes this?",
          "options": [
            "The chosen technology turns out not to work in practice",
            "The experts estimated their own work too low",
            "It waits on something from others, and nobody watches that",
            "Too much time goes into meetings and status reports"
          ],
          "answer": "It waits on something from others, and nobody watches that",
          "why": "The fitter, for example, can only go on when another company has laid the cable. If everyone thinks someone else is chasing that, nothing happens. So put a name and a date next to everything you are waiting for. You do not need to know the field for that."
        },
        {
          "q": "The robot supplier can only test the cell after the client has laid a new power cable. What kind of item is this for your plan?",
          "options": [
            "Dependency: the work waits on something from someone else",
            "Assumption: something treated as true without proof",
            "Estimate: a forecast of time or cost",
            "Scope: what is and is not included"
          ],
          "answer": "Dependency: the work waits on something from someone else",
          "why": "If the cable is late, the test is late too, however hard the supplier works. So write down who lays the cable and when, and ask about it often. An assumption is something else: there you take it that something is true without having checked it."
        }
      ],
      "practice": [
        {
          "q": "You start a project with experts and want to know what can go wrong. How do you ask about that well? Select all that apply.",
          "kind": "all",
          "options": [
            "You talk to the experts one by one",
            "You ask what went wrong on jobs that are like this one",
            "You ask the group and take over the first answer",
            "You ask “Any risks?” and move on if nobody responds",
            "You ask what worries them most"
          ],
          "answers": [
            "You talk to the experts one by one",
            "You ask what went wrong on jobs that are like this one",
            "You ask what worries them most"
          ],
          "why": "One to one, people dare to say what they would keep to themselves in the group. In a group, people soon echo the most experienced person. To “Any risks?”, no is the easiest answer. If you ask about worries or earlier jobs, something does come up."
        },
        {
          "q": "At the start of a project you write down these four things. Which description goes with each?",
          "kind": "match",
          "pairs": [
            [
              "Assumption",
              "Something you treat as true for now, without proof"
            ],
            [
              "Risk",
              "Something that may happen and would hurt the goal"
            ],
            [
              "Estimate",
              "A forecast of time or cost, not a promise"
            ],
            [
              "Dependency",
              "Something your work needs from someone else first"
            ]
          ],
          "why": "The difference matters, because you do something else with each. You check an assumption, you try to reduce a risk, you adjust an estimate when you know more, and for a dependency you call the other person in time."
        }
      ],
      "situation": {
        "scene": "First meeting with the automation supplier about a robot cell. Their sales engineer says: “Standard cell, we’ve built twenty. Twelve weeks from order, no problem.” The client’s production manager is happy.",
        "ask": "Which questions do you ask before anyone celebrates?",
        "model": "I’d walk the five areas. “What exactly is in the twelve weeks: delivery, installation, the acceptance test, training? What isn’t?” “What are you assuming about our side: floor space ready, power, the box sizes?” “On the twenty cells, what went wrong most?” “Is twelve weeks a typical case or a safe case?” “What do you need from us, and by when?”",
        "rubric": [
          "Covers scope including what is excluded",
          "Brings out assumptions about the client’s side",
          "Asks about risk history, the basis of the estimate and dependencies"
        ],
        "pushback": {
          "lines": [
            "“We’ve done this twenty times. You don’t need to grill us.”",
            "“If you want all that in writing, the twelve weeks start after we’ve written it.”"
          ],
          "model": "“Twenty cells is exactly why I ask: you know what goes wrong, and I don’t. Five answers is enough, and they don’t need a document; an email with five lines is fine. Most of it is about what you need from us, so we don’t become your delay.”",
          "rubric": [
            "Turns their experience into a reason to answer",
            "Keeps the ask small and practical",
            "Frames the questions as protecting the supplier too"
          ]
        }
      },
      "sayIt": "Explain the five areas of the question set in 60 seconds, with one question for each.",
      "terms": [
        {
          "term": "Question set",
          "def": "A short fixed list of questions you ask at a given phase, whatever the field."
        },
        {
          "term": "Assumption",
          "def": "Something you treat as true for now without proof; a risk until it is checked."
        },
        {
          "term": "Risk",
          "def": "Something that may happen and would hurt the goal."
        },
        {
          "term": "Estimate",
          "def": "A forecast of time or cost, not a promise; best given as a range with its basis."
        },
        {
          "term": "Dependency",
          "def": "Something your work needs from someone else before it can go ahead."
        }
      ]
    },
    {
      "id": "pm.outside.fail",
      "gist": "Ask “What would make this fail?” and “How do you know?”, and hold a premortem where everyone first writes down why the project failed.",
      "title": "“What would make this fail?”",
      "pre": [
        {
          "q": "The team says the go-live plan is solid. Which question tends to bring up the most risks?",
          "options": [
            "“Imagine it’s six months on and the go-live failed. What happened?”",
            "“On a scale of one to ten, how confident is everyone here in this plan?”",
            "“Does anyone see any risks we haven’t put on the list yet?”",
            "“What could we do to go live a few weeks earlier?”"
          ],
          "answer": "“Imagine it’s six months on and the go-live failed. What happened?”",
          "why": "Imagining the failure as already happened makes it easier for people to name causes than “any risks?”, which invites a quick no."
        }
      ],
      "parts": [
        {
          "id": "two",
          "title": "Two questions that do the work",
          "teach": [
            "Two questions do more work than any others when you can’t judge the content: “What would make this fail?” and “How do you know?”\n\nThe first finds risks. The second checks the claims. Together they let you test a plan without understanding every detail of it."
          ],
          "why": [
            "Without the content you cannot check a plan line by line. These two questions make the experts do the checking for you: the first gets the weak spots named, the second turns a claim into something you can see."
          ],
          "simpler": [
            "Think of buying a used car without knowing engines. You cannot check the engine, but you can ask what could go wrong with this car, and how the seller knows. The answers show how much of it is solid."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "premortem",
          "title": "The premortem",
          "model": { "id": "pm.outside.fail.premortem", "after": 0 },
          "teach": [
            "A premortem is a structured version of the first question. Gary Klein described it in Harvard Business Review (2007): the team imagines the project has already failed and each person writes down why, before anyone speaks.\n\nKlein cites a study (Mitchell, Russo and Pennington, 1989) in which people who imagined an event had already happened came up with about 30% more reasons for it. It counted reasons, not their quality, but more candidates is what you want here. Writing first stops the senior voice from setting the tone."
          ],
          "why": [
            "Imagining that the failure has already happened makes explaining it feel like reporting a fact, not admitting a risk. Writing first keeps the senior voice from steering, so more reasons surface."
          ],
          "simpler": [
            "Think of packing for a holiday. If you picture yourself already standing at the airport without your passport, you quickly list what went wrong. Asking “any risks?” just gets a shrug."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "spof",
          "title": "Single points of failure",
          "teach": [
            "Look out for a single point of failure: one part, person or supplier that, if it fails, stops everything. One server with no backup, one programmer who knows the code, one cable feeding the whole factory.\n\nFor each serious risk, ask for the mitigation: what we do now to make it less likely or less bad, and who owns it. A risk without a mitigation and an owner is just a worry."
          ],
          "why": [
            "A system is only as strong as the part everything depends on. When a part, person or supplier has no backup, one failure runs through the whole plan, so naming it early is cheap and finding it late is costly."
          ],
          "simpler": [
            "Think of a village with only a narrow road leading to its bridge. If that road floods, the whole village is cut off, however strong the bridge is. Spotting that road early lets you build another way in."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "evidence",
          "title": "“How do you know?”",
          "teach": [
            "“How do you know?” asks for evidence: something you or someone else can see, test or check, not an opinion. The ladder runs from weak to strong: “I think so”, “it worked before”, “we tested it here”, “here is the test report”.\n\nAsk it calmly and about the claim, not the person: “How do we know the network can carry the data?” rather than “Are you sure?”"
          ],
          "why": [
            "A claim is worth the evidence behind it. Asking calmly about the claim and not the person makes the expert show what they know, and weak evidence becomes visible without anyone losing face."
          ],
          "simpler": [
            "Think of a fish seller who says the fish is fresh. Asking “when did it come in?” gets a better answer than “trust me”. A catch time on the box beats the claim. Asking about the fish, not about the seller, keeps things friendly."
          ],
          "ask": [
            "r2",
            "c1"
          ]
        },
        {
          "id": "answer",
          "title": "Beyond the first answer",
          "teach": [
            "The typical failure is asking the questions and accepting the first answer. The first answer is usually the comfortable one; the useful one comes after a pause or a second question. That is Silence and Inquiry from MORE PIES, a listening checklist you’ll meet in full later: stay quiet, then ask one level deeper: “And if that happened, what would we see first?”\n\nA rough rule many project leaders use: if a premortem produces no risk that surprises you, people haven’t been honest yet."
          ],
          "why": [
            "The first answer is the prepared and comfortable one. A pause and a deeper question reach what the speaker actually expects, and a premortem without surprises means people are still holding back."
          ],
          "simpler": [
            "Think of a hairdresser who asks how you like the cut. “Fine” is the quick answer. Wait a moment and ask what you would change, and the real opinion comes out."
          ],
          "example": {
            "kind": "worked",
            "text": "Two months before an MES go-live, you run a 30-minute premortem with eight people.\n\nStep 1: “It’s September. The go-live failed. Write down why, alone, for 5 minutes.”\nStep 2: read them out one by one. Answers include: “The barcode scanners on line 2 didn’t connect”, “Operators weren’t trained on night shift”, “Only Ahmed knows the interface”.\nStep 3: group them and pick the three most serious.\nStep 4 of the premortem: for each of the three most serious risks, ask “How do we know it won’t happen?” For the scanners: “We tested them in the office, not on the line.” That’s weak evidence.\nStep 5: a mitigation and owner: a scanner test on line 2 next week, owner the IT lead.\n\nThe single point of failure, Ahmed, who alone knows the interface, gets a second person trained.",
            "split": "Step 4 of the premortem"
          },
          "ask": [
            "r1"
          ]
        }
      ],
      "said": "What you hear in projects: “It worked in the test environment.” The next question: “And how do we know it will work on the line?”",
      "recall": [
        {
          "q": "Your project starts next week. A colleague recommends a premortem, to discover now what can go wrong. What does your team do then?",
          "hint": "Compare it with a post-mortem: what changes when you move such a session in time?",
          "options": [
            "It discusses what went wrong on the previous project",
            "It goes through the test results with the supplier",
            "It asks the sponsor which risks need to be watched during the project",
            "It pretends the project has failed and writes down what caused that"
          ],
          "answer": "It pretends the project has failed and writes down what caused that",
          "why": "If you pretend it has already gone wrong, you naturally look for causes and people dare to name a painful one too. Let everyone write alone first, so nobody echoes the boss. Looking back at the previous project is a review: useful, but it is about another project."
        },
        {
          "q": "Your team pretends the project has already failed and thinks of the causes. This gives you more reasons than simply looking ahead: about 30% in a 1989 study. Now there are 25 notes on the wall. What do you do with them?",
          "options": [
            "Put a measure in the plan for the whole pile",
            "Pick the most serious ones and agree who does what about them",
            "Pick the reasons that appear on the notes most often",
            "Keep them, and check halfway which ones come true"
          ],
          "answer": "Pick the most serious ones and agree who does what about them",
          "why": "Choose what would really hurt and give it an owner. A reason that is named often need not be the worst. If you do something about 25 notes, nothing gets enough attention. And if you wait until halfway, it is too late for some."
        },
        {
          "q": "Which is the strongest evidence that a scanner works on the line?",
          "hint": "Ask what exactly was tried in each case, and where.",
          "options": [
            "“I’m fairly sure it works; it’s a standard scanner”",
            "“It worked fine at another client last year”",
            "“We tested it in the office and it connected”",
            "“Here is the report of the test on line 2”"
          ],
          "answer": "“Here is the report of the test on line 2”",
          "why": "This was tested in the place where the scanner really has to work, and someone wrote it down. In the office there is no dust, noise or hurry, and at another client the line may be quite different. “Pretty sure” is what someone thinks, not evidence."
        },
        {
          "q": "At a factory, each truck has to cross the same weighbridge, and there is only one. An expert calls that bridge a single point of failure. What does he mean?",
          "hint": "Think of why a passenger plane has more than one engine.",
          "options": [
            "The bridge has the highest score on the list of risks",
            "Nobody owns the bridge or arranges its maintenance",
            "If the bridge breaks, everything stops, as there is no spare",
            "The bridge was rejected, and so the milestone moves back"
          ],
          "answer": "If the bridge breaks, everything stops, as there is no spare",
          "why": "If one thing fails and nothing can take over, all the work stops. It can also be one person, or one supplier. Look for such spots early and arrange a backup. The chance of it going wrong may well be small; what counts is how big the consequences are."
        },
        {
          "q": "The installer tells you the new cable route is safe and on schedule. You cannot judge the technology. Which pair of questions does the most work for you?",
          "options": [
            "Who is the owner of the cable, and when is it due?",
            "What would make this fail, and how do you know?",
            "How much does it cost, and who approved it?",
            "Is the team happy, and can we start earlier?"
          ],
          "answer": "What would make this fail, and how do you know?",
          "why": "The first question finds the risks and the second checks the claims, so together they test a plan you cannot judge line by line."
        }
      ],
      "practice": [
        {
          "q": "In a factory you look for single points of failure: places where everything stops if one thing or one person drops out. Which of these five are they? Select all that apply.",
          "kind": "all",
          "options": [
            "One server with no backup",
            "An interface that only one programmer understands",
            "A cable run that has a spare route beside it",
            "One cable feeding the whole factory",
            "A supplier whose work someone else can take over"
          ],
          "answers": [
            "One server with no backup",
            "An interface that only one programmer understands",
            "One cable feeding the whole factory"
          ],
          "why": "With the server, the programmer and the cable, there is nobody and nothing to take over. If that programmer is ill and the interface breaks, everyone waits for him. A spare route or a second supplier solves that: the work goes on, perhaps a bit more slowly."
        },
        {
          "q": "You test a plan without knowing the technology. Which description goes with each term?",
          "kind": "match",
          "pairs": [
            [
              "Premortem",
              "Imagining the project has failed and writing down why"
            ],
            [
              "Single point of failure",
              "One part whose failure stops everything"
            ],
            [
              "Mitigation",
              "What you do now to make a risk less likely or less bad"
            ],
            [
              "Evidence",
              "Something you can see, test or check, not an opinion"
            ]
          ],
          "why": "By pretending it has failed, you find the weak spots. One part that everything hangs on is the most dangerous. For that you take a measure, such as a spare. And if someone says it is fine, ask for something you can see, such as a test report."
        }
      ],
      "situation": {
        "scene": "Grid operator project. The grid operator’s engineer says the factory’s new connection can be energised on 1 October “if all goes well”. The factory has planned the start of a new production line on 2 October.",
        "ask": "What do you ask, and what do you tell the factory?",
        "model": "To the engineer: “What would make 1 October fail? What has to go right between now and then?” Then: “How do we know the switchgear will be delivered on time; is there a confirmed date from the manufacturer?” To the factory: “1 October is the date if all goes well. Starting the line one day later leaves no margin. I’d plan the start for mid-October, or plan a temporary supply.”",
        "rubric": [
          "Asks what would make it fail and for evidence behind the key step",
          "Spots the missing margin between the two dates",
          "Gives the factory a concrete option"
        ],
        "pushback": {
          "lines": [
            "“We always say ‘if all goes well’. It doesn’t mean anything.”",
            "“The factory won’t like you making our date look shaky.”"
          ],
          "model": "“That helps, thanks. Then I’ll ask it differently: how often does a date like this hold, in your experience? If it’s nine out of ten, the factory can decide with that. I’m not making your date shaky; I’m making sure the factory doesn’t plan a line start on the one day it can’t afford to slip.”",
          "rubric": [
            "Rephrases to get a usable answer",
            "Asks for experience-based odds rather than a promise",
            "Shows he protects both sides"
          ]
        }
      },
      "sayIt": "Explain how to run a premortem in 60 seconds, step by step.",
      "terms": [
        {
          "term": "Premortem",
          "def": "A session where the team imagines the project has failed and writes down why, before it starts (Klein, 2007)."
        },
        {
          "term": "Single point of failure",
          "def": "One part, person or supplier that stops everything if it fails."
        },
        {
          "term": "Mitigation",
          "def": "What you do now to make a risk less likely or less bad, with an owner."
        },
        {
          "term": "MORE PIES",
          "def": "A checklist for active listening: Mood, Open questions, Reflecting, Empathy, Paraphrasing, Inquiry, Experience, Silence (from the book Order Out of Chaos)."
        },
        {
          "term": "Evidence",
          "def": "Something you can see, test or check, not an opinion; from “I think so” up to a test report."
        }
      ]
    },
    {
      "id": "pm.outside.estimates",
      "gist": "Test an estimate by how it was made: with a range, a reference class of earlier projects and a second estimate.",
      "title": "Checking estimates without the content",
      "pre": [
        {
          "q": "A programmer estimates the interface at “three weeks”. You can’t judge the code. What is the most useful next step?",
          "options": [
            "Ask for a range and how long similar interfaces took before",
            "Cut it to two weeks, so there is a stretch target to aim for",
            "Accept it as it is, since he is the one who knows the code",
            "Add a 50% buffer, the usual margin for software work"
          ],
          "answer": "Ask for a range and how long similar interfaces took before",
          "why": "Ask, for example: “How long if it goes well, and how long if it doesn’t? And how long did the last interface take?” Then you see how certain those three weeks are. Shortening it yourself or adding a fixed percentage is guessing."
        }
      ],
      "parts": [
        {
          "id": "tools",
          "title": "Check the making, not the work",
          "teach": [
            "You can’t check an estimate by judging the work, but you can check how it was made. Three tools: ranges, reference classes and a second estimate.\n\nThe reason you need them: Daniel Kahneman and Amos Tversky (1979) named the planning fallacy, the tendency to underestimate how long your own task will take, even when you know similar tasks ran late. Experts suffer from it too."
          ],
          "why": [
            "Optimism about your own task is built in: people picture the plan going well and forget the delays of similar tasks. So the check is not whether the work is hard but whether the estimate shows doubt and experience."
          ],
          "simpler": [
            "Think of a plasterer who promises to finish the room in a weekend. You cannot judge plastering, but you can ask how long the previous room took. People are always a bit hopeful about their own jobs."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "range",
          "title": "Ranges and three-point estimates",
          "teach": [
            "A range is a low and a high estimate instead of one number: “between 3 and 6 weeks”. It shows how uncertain someone is. A three-point estimate adds a most likely value; a common formula (from PERT, developed for the US Navy’s Polaris missile programme in 1958) weights it: (optimistic + 4 × most likely + pessimistic) ÷ 6.\n\nIt is a convention, not a law, but it pulls the estimate towards the long tail."
          ],
          "why": [
            "A single number hides how unsure someone is; a low and a high expose it. The long delays are bigger than the lucky gains, so a weighted formula pulls the estimate towards the long tail."
          ],
          "simpler": [
            "Think of a commuter train. The timetable gives a plain time, yet you know from experience that it is sometimes much later. A range from early to late tells the truth about the trip, while the plain timetable time hides it."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "reference",
          "title": "Reference classes",
          "model": { "id": "pm.outside.estimates.reference", "after": 0 },
          "teach": [
            "A reference class is a group of similar past projects you use as a yardstick. Kahneman and Bent Flyvbjerg recommend it: instead of reasoning from the plan, ask “how long did the last five interfaces like this take?”\n\nFlyvbjerg and Gardner (How Big Things Get Done, 2023) report from a database of about 16,000 projects, mostly large ones, that only 8.5% hit both budget and schedule, and only 0.5% also delivered the promised benefits. A base rate like that beats a confident plan."
          ],
          "why": [
            "Looking at how similar projects really ended avoids the story of this particular plan, where everything seems manageable. Past outcomes include the delays and surprises that the plan leaves out."
          ],
          "simpler": [
            "Think of a marathon runner predicting a finish time. Instead of reasoning from the training plan, the runner checks how long the last races took. Past results include the cramp and the bad weather that the plan forgets."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "second",
          "title": "A second estimate",
          "teach": [
            "A second estimate: ask another expert, without showing the first number, and compare. If they’re close, good. If they’re far apart, the gap is the conversation: “What do you see that makes it longer?”\n\nWatch the language too. “Three weeks if nothing goes wrong” is the best case, not the estimate. And an estimate that never changes over months is often not being updated."
          ],
          "why": [
            "Two independent views come from different experience. When they agree, the estimate is sturdier; when they differ, the gap shows an assumption that one of them sees and the other does not."
          ],
          "simpler": [
            "Think of carpenters who each name the time for a staircase without hearing each other. If their answers are close, plan on it. If they are far apart, ask the one with the longer time what they see: maybe a rotten beam or a tricky corner."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "forecast",
          "title": "Forecast or hope?",
          "teach": [
            "Experts argue about how to use estimates. Some agile teams avoid time estimates and only forecast from their own track record. Others want a firm number for the contract. For you the question is simpler: is the estimate a forecast with its uncertainty, or a hope?\n\nA sharp question: “What would make it take twice as long?” If the answer comes instantly, put that in the range."
          ],
          "why": [
            "An estimate that never changes is not being updated, and “if nothing goes wrong” is the best case. Asking what would double the time pulls the hidden delays out before they happen."
          ],
          "simpler": [
            "Think of a dinner that is always “nearly ready”. The promised time assumes nothing goes wrong. Ask what could stretch the cooking, such as a cold oven, and put that in the plan."
          ],
          "example": {
            "kind": "faded",
            "text": "The automation supplier estimates the PLC programming for a robot cell. Their programmer gives you three numbers: optimistic 6 weeks, most likely 8 weeks, pessimistic 16 weeks. You know from their last three cells that programming took 9, 11 and 10 weeks.",
            "ask": "What is the three-point estimate, and what does the reference class tell you?",
            "reveal": "Three-point: (6 + 4 × 8 + 16) ÷ 6 = 54 ÷ 6 = 9 weeks.\n\nThe reference class, 9 to 11 weeks on their own last three cells, says 9 is at the optimistic end of what they actually did. So plan around 10 to 11 weeks, and ask: “The last three took 9 to 11. What makes this one faster?” If there’s a real reason, such as reusing code, fine. If not, put the longer figure in the plan."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "What you hear in projects: “Three weeks, if nothing goes wrong.” Something always does.",
      "recall": [
        {
          "lintOk": "Sunk costs is a real thinking error in projects, about carrying on and not about estimating; the question tests telling the names apart.",
          "q": "An expert estimates his own task at four weeks, while similar tasks kept running late. Which thinking error is this?",
          "options": [
            "Anchoring: sticking to the first number that was mentioned",
            "The planning fallacy: judging your own task too rosily",
            "Confirmation bias: mostly seeing what supports your view",
            "Sunk costs: carrying on because of what was already put in"
          ],
          "answer": "The planning fallacy: judging your own task too rosily",
          "why": "Named by Kahneman and Tversky (1979); experts are not immune. You recognise it by this: similar tasks ran late, and still the estimate for one’s own task comes out low. Douglas Hofstadter made it a law: it always takes longer than you expect, even when you take Hofstadter’s law into account."
        },
        {
          "q": "An expert gives three estimates: 4 weeks if things go well, 6 weeks as most likely and 14 weeks if things go badly. You take a weighted average (PERT), in which the middle one counts four times. How many weeks is that?",
          "options": [
            "6 weeks",
            "7 weeks",
            "8 weeks",
            "9 weeks"
          ],
          "answer": "7 weeks",
          "why": "(4 + 4 × 6 + 14) ÷ 6 = 42 ÷ 6 = 7 weeks. You divide by six because you add up six numbers. If you take only the 6, you forget that things can go quite wrong. The plain average is 8, but then the worst estimate counts as much as the most likely one."
        },
        {
          "q": "You want to test an expert’s estimate without knowing the technology. What do you use as a reference class?",
          "options": [
            "A training course that teaches experts to estimate",
            "The estimate of the most senior expert, used as a benchmark",
            "A group of similar past projects used as a yardstick",
            "The budget of this project, used as a yardstick"
          ],
          "answer": "A group of similar past projects used as a yardstick",
          "why": "If five similar projects each took about ten weeks, an estimate of four weeks is suspicious. You do not need to know the technology for that. Even the most experienced expert can be too rosy about his own work, and this way you catch that."
        },
        {
          "q": "Two experts have estimated the same work separately. One says 4 weeks, the other 10 weeks. What do you do first?",
          "options": [
            "Ask what each sees that the other doesn’t",
            "Take the shorter one, to keep pressure on the team",
            "Take the longer one, to be safe",
            "Take the average: 7 weeks"
          ],
          "answer": "Ask what each sees that the other doesn’t",
          "why": "Perhaps one of them counts on a test that the other forgot. You only find out if you ask. If you pick the shortest, the longest or the average, you still don’t know who is missing something."
        },
        {
          "q": "A supplier says the interface “takes four weeks if nothing goes wrong”. You have to put a date in the plan. What do you do?",
          "options": [
            "Treat it as the best case and ask what would stretch it",
            "Accept it, since the supplier knows the work",
            "Round it up to five weeks and leave it at that",
            "Ask the supplier to confirm the four weeks on paper"
          ],
          "answer": "Treat it as the best case and ask what would stretch it",
          "why": "Something almost always goes wrong: someone is ill, or a test fails. So ask what could make it longer and by how many weeks. Five weeks is just a guess too. And four weeks on paper are still four weeks if nothing goes wrong."
        }
      ],
      "practice": [
        {
          "q": "You want to check an expert’s estimate without judging his work. Which description goes with each term?",
          "kind": "match",
          "pairs": [
            [
              "Planning fallacy",
              "Judging how long your own task takes too rosily"
            ],
            [
              "Range",
              "A low and a high estimate instead of one number"
            ],
            [
              "Reference class",
              "A group of similar past projects used as a yardstick"
            ],
            [
              "Second estimate",
              "A separate figure from another expert, given blind"
            ]
          ],
          "why": "People often estimate their own work too short. So ask for a low and a high number, and look at how long something similar took before. A second expert estimates apart from the first, or he will echo him. If they differ a lot, you ask why."
        },
        {
          "q": "An expert estimates for you how long his work will take. How can you tell he has thought about it properly? Select all that apply.",
          "kind": "all",
          "options": [
            "His estimate has not changed for months",
            "He gives a low and a high number",
            "He says: “three weeks, if nothing goes wrong”",
            "He tells you how long work like this took before",
            "He gives a nice round number straight away"
          ],
          "answers": [
            "He gives a low and a high number",
            "He tells you how long work like this took before"
          ],
          "why": "A low and a high number show how uncertain it is, and earlier work shows how it really went. “If nothing goes wrong” hardly ever happens. And if he learns nothing along the way, or a round number comes at once, it is mostly a guess."
        }
      ],
      "situation": {
        "scene": "MES project. The supplier says the data migration, moving product and routing data from the old system to the new one, will take “four weeks”. The client’s IT lead whispers to you afterwards: “Last time we migrated data it took four months.”",
        "ask": "What do you do with these two numbers?",
        "model": "I’d not pick one. I’d ask the supplier for a range and its basis: how many products, how clean the data, what “done” means. I’d ask the IT lead what took four months last time. Then I’d put both in one meeting: “Your four weeks assumes clean data; last time cleaning took most of the time. What would it take with our data?” The plan gets a range, with data quality as the named risk.",
        "rubric": [
          "Doesn’t just pick a number",
          "Asks for the basis of each estimate",
          "Uses the past project as a reference and plans with a range"
        ],
        "pushback": {
          "lines": [
            "“Four weeks is our standard. We’ve done fifty migrations.”",
            "“If you put a range in the plan, the client will hold us to the worst case.”"
          ],
          "model": "“Fifty migrations is great, then you’ll know how the time splits between moving and cleaning. If our data is as messy as last time, does four weeks still hold? I’ll put the range in with the reason, data quality, and we narrow it after you’ve sampled the data in two weeks. That protects you more than a number that breaks.”",
          "rubric": [
            "Respects their experience and asks about the split",
            "Ties the range to a named cause",
            "Offers a date to narrow the range"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds three ways to check an estimate when you can’t judge the work.",
      "terms": [
        {
          "term": "Planning fallacy",
          "def": "The tendency to underestimate how long your own task will take, even when similar tasks ran late (Kahneman and Tversky, 1979)."
        },
        {
          "term": "Range",
          "def": "A low and a high estimate instead of one number, showing the uncertainty."
        },
        {
          "term": "Three-point estimate",
          "def": "An estimate from optimistic, most likely and pessimistic values, often weighted as (O + 4M + P) ÷ 6 (PERT)."
        },
        {
          "term": "Reference class",
          "def": "A group of similar past projects used as a yardstick for a new estimate."
        },
        {
          "term": "Second estimate",
          "def": "An independent estimate from another expert, made without seeing the first, to compare."
        }
      ]
    },
    {
      "id": "pm.outside.jargon",
      "gist": "Translate jargon back to goal, cost, time and risk: paraphrase in plain words, check “Is that right?” and ask on until you reach the consequence.",
      "title": "Translating jargon back",
      "pre": [
        {
          "lintOk": "Wanting to check the calculation yourself is the half-expert temptation the first lesson warns against.",
          "q": "The grid engineer says: “The short-circuit level at the connection point is too high for that switchgear.” What is the best reply for a project leader?",
          "options": [
            "“Okay, noted. Let’s keep going for now and pick this up again at the next meeting.”",
            "“Let’s take that offline; can you and the installer sort out the switchgear this week?”",
            "“Can you send me the calculation so I can go through it over the weekend?”",
            "“So that switchgear can’t take a fault there? What does it mean for cost and date?”"
          ],
          "answer": "“So that switchgear can’t take a fault there? What does it mean for cost and date?”",
          "why": "Paraphrasing in plain words checks you understood, and the follow-up turns jargon into a project consequence. (Short-circuit level: how much current flows in a fault; the switchgear must be able to switch it off safely.)"
        }
      ],
      "parts": [
        {
          "id": "translate",
          "title": "Why translate jargon back",
          "teach": [
            "Jargon is the specialist language of a field: words that are precise for insiders and opaque for everyone else. It isn’t a problem in itself. The problem is when decisions get made in it and nobody outside the field understands what was decided.\n\nYour job is to translate back: from jargon into goal, cost, time and risk, so the sponsor and the people on the floor can follow."
          ],
          "why": [
            "Decisions made in a specialist language can only be checked by insiders. Translating them back into goal, cost, time and risk moves the decision to where the sponsor and the people on the floor can judge it."
          ],
          "simpler": [
            "Think of a contract in small print. The lawyer reads it fluently, but you only sign after hearing in plain words what you owe and when. Jargon is fine until a decision hides inside it."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "listen",
          "title": "Active listening, two skills",
          "teach": [
            "The listening framework behind this is MORE PIES, a checklist for active listening, listening to understand rather than to reply: Mood, Open questions, Reflecting, Empathy, Paraphrasing, Inquiry, Experience, Silence. The list comes from the crisis-negotiation book Order Out of Chaos; negotiation trainers sometimes fill the letters a little differently.\n\nTwo letters matter most here. Paraphrasing: restating the content in your own words to check you understood. Inquiry: asking one level deeper, until you reach the consequence."
          ],
          "why": [
            "People who listen in order to reply miss much of what is said, because they are busy preparing their answer. Listening to understand takes skills, and paraphrasing and going deeper are the ones that expose a gap in your understanding."
          ],
          "simpler": [
            "Think of a guest at a wedding table who is busy preparing the next joke while others talk. The story passes by. A guest who listens to understand repeats a detail and asks what happened next."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "paraphrase",
          "title": "Paraphrase, then the consequence",
          "teach": [
            "The paraphrase: “So what you’re saying is…” followed by plain words, then a check: “Have I got that right?” Experts usually correct you, and the correction is where you learn.\n\nThen Inquiry, three questions that always work: “What does that mean for the date?”, “What does it mean for the cost?”, “What does it mean for the risk?” Silence helps too: after the paraphrase, wait for the correction."
          ],
          "why": [
            "A paraphrase makes your understanding visible, so any mistake shows at once and the expert corrects it. Asking for the consequence for date, cost and risk connects the technical point to what the project can act on."
          ],
          "simpler": [
            "Think of a passenger at the ferry office who says: “So the boat to the island leaves from the far quay, right?” The clerk corrects the quay. Then comes the question that matters: will I still catch my train?"
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "teachback",
          "title": "Teach-back",
          "teach": [
            "Teach-back comes from health care: the doctor asks the patient to explain the instructions back in their own words. You can use it the other way round: explain the expert’s point back to him as you would to the sponsor, and let him fix it.\n\nThe result is a sentence you can take into the steering meeting without misquoting anyone."
          ],
          "why": [
            "Explaining something back is the quickest test of whether it was understood, because gaps show when you must put it in your own words. Letting the expert repair your version gives a sentence that nobody will be misquoted by."
          ],
          "simpler": [
            "Think of a patient at a pharmacy who repeats the instructions: “So the tablets go with food, in the evening.” The pharmacist corrects a detail. Afterwards they know the same thing."
          ],
          "ask": [
            "r2",
            "c0",
            "c1"
          ]
        },
        {
          "id": "failures",
          "title": "Typical failures",
          "teach": [
            "Typical failures: translating so loosely the meaning changes (“so it’s basically fine?”), or letting the expert present directly to the board in jargon. Another: pretending to follow, then passing on the jargon unexplained.\n\nA sharp move when an expert is about to present to managers: ask him for the one sentence the sponsor must remember, in plain words, and agree it with him first."
          ],
          "why": [
            "Loose translation changes the meaning without anyone noticing, and jargon passed on unexplained moves the confusion up the line. Agreeing one plain sentence with the expert beforehand fixes both."
          ],
          "simpler": [
            "Think of the children’s game of whispers. Each person passes the message on a little looser, and the child at the end hears something quite different. A short sentence agreed with the speaker beforehand survives the whole line."
          ],
          "example": {
            "kind": "faded",
            "text": "MES project, design meeting. The integration specialist says: “The ERP interface is batch, not real-time, so we’ll get order changes with up to 15 minutes latency, and we can’t guarantee idempotency on retries.”\n\nYou paraphrase the first part: “So order changes from the office reach the shop floor up to 15 minutes late.” He nods.",
            "ask": "How do you handle the second part, and what do you take to the sponsor?",
            "reveal": "Ask honestly: “Idempotency on retries, what does that mean in plain words, and what’s the consequence?” Answer: “If a message is sent twice, an order might appear twice.”\n\nInquiry: “What would that cost us on the floor, and how often?” Then teach-back: “So I’d tell the sponsor: orders can arrive up to 15 minutes late, and if the link hiccups an order can be doubled, so we need a check for doubles. Is that fair?” He adjusts one word. That sentence goes to the steering meeting."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What you hear in projects: “So what you’re saying is…” The most useful five words a project leader has.",
      "recall": [
        {
          "q": "An expert explains a problem to you. You know the words, but you doubt whether you see what he means. Later you have to retell it. What do you do while he is still explaining?",
          "options": [
            "Write down as much as you can, to read it back later",
            "Repeat his point in your words and wait for his reaction",
            "Interrupt him at the technical terms and ask what they mean",
            "Let him finish and go over it with a colleague later"
          ],
          "answer": "Repeat his point in your words and wait for his reaction",
          "why": "When he hears your version, he corrects what is wrong, and that is what you learn from. In the silence after it he often adds something important. Asking about terms helps when you do not know the words. With a full notepad you still do not know whether you understand it."
        },
        {
          "lintOk": "Other useful question sets (owner and blocker, repeated why, scope and sign-off) that do not lead to date, cost and risk.",
          "q": "An expert has been talking about latency and failover for ten minutes, and you just nod. Which three questions do you ask to hear how it affects the project?",
          "options": [
            "Who owns it, what does it need, where is it stuck?",
            "Why, why and why again, until you reach the root cause?",
            "Is it in scope, is it tested, is it signed off?",
            "What does it mean for the date, the cost and the risk?"
          ],
          "answer": "What does it mean for the date, the cost and the risk?",
          "why": "The sponsor decides on money, time and risk. If you hear what it means for those, you can pass it on without understanding the technology. Digging for the cause is useful for the expert, but afterwards you still do not know what the project will notice."
        },
        {
          "q": "An expert has explained a difficult technical point to you. Tomorrow you tell the sponsor. You have ten more minutes with the expert. What is the best way to find out whether you understood it?",
          "hint": "Who shows something in each option: the expert or you?",
          "options": [
            "Have him check your notes of the conversation",
            "Have him explain the point again, with a drawing",
            "Tell him the point the way you will do it tomorrow",
            "Have him write down the sentence you should say tomorrow"
          ],
          "answer": "Tell him the point the way you will do it tomorrow",
          "why": "If you tell it, he hears at once where it goes wrong. Notes may be his own words, which you copied without understanding them. Using his sentence is safe, until the sponsor asks a further question. This is called teach-back and comes from health care."
        },
        {
          "q": "You translate an expert’s jargon for the sponsor. Which is a typical failure?",
          "options": [
            "Translating so loosely the meaning shifts: “so it’s basically fine?”",
            "Asking the expert to correct your paraphrase in front of the sponsor",
            "Staying silent after the paraphrase until the expert fills the gap",
            "Asking the expert for the one sentence the sponsor must really remember"
          ],
          "answer": "Translating so loosely the meaning shifts: “so it’s basically fine?”",
          "why": "To a question like that, yes is the easiest answer, even if it is only half true. The sponsor then thinks all is well, and only hears about the risk when it goes wrong. So repeat exactly what you understood, and ask the expert what is wrong with it."
        },
        {
          "q": "You lead a project with many IT specialists. They speak jargon all day. At which moment do you have to ask them for plain words?",
          "options": [
            "When two experts solve a technical problem together",
            "When IT specialists put abbreviations in their own document",
            "When the sponsor says yes to a proposal full of jargon",
            "When a supplier uses jargon that is not in the contract"
          ],
          "answer": "When the sponsor says yes to a proposal full of jargon",
          "why": "Among themselves, experts talk faster and more precisely in jargon, so that is fine. But if someone has to take or carry out a decision he doesn’t understand, he agrees to something he doesn’t want, or does it wrong. At that moment, ask for plain words."
        }
      ],
      "practice": [
        {
          "q": "An expert explains something to you in jargon. Which description goes with each term?",
          "kind": "match",
          "pairs": [
            [
              "Jargon",
              "Specialist language, precise for insiders and opaque for others"
            ],
            [
              "Active listening",
              "Listening to understand rather than to reply"
            ],
            [
              "Paraphrasing",
              "Restating the content in your own words to check it"
            ],
            [
              "Teach-back",
              "Explaining the point back so the other can correct it"
            ]
          ],
          "why": "Technical language is handy for those who know it, but you have to pass it on. First listen to understand, then say it in your own words, and tell it back the way you will tell it to someone else. That way the expert hears it if something is wrong."
        },
        {
          "q": "An expert explains something in jargon and you have to pass it on to the sponsor. Put your steps in order.",
          "kind": "order",
          "items": [
            "First restate the point in plain words",
            "Let the expert confirm or correct those plain words",
            "After that, ask what the point means for date, cost and risk",
            "Finally, explain point and consequences back, as to the sponsor"
          ],
          "why": "First you have to be sure you understand it, or you ask further about something that is wrong. Then you ask what it means for date and money, because that is what the sponsor wants to know. If you tell it back at the end, the expert can step in one last time."
        }
      ],
      "situation": {
        "scene": "Grid operator project. In the steering meeting the grid operator’s engineer explains: “Because of congestion we can only offer a non-firm connection until the new substation is built, with curtailment during peak hours.” The factory director frowns and looks at you.",
        "ask": "How do you translate this, live, in the meeting?",
        "model": "“Let me check I’ve got it, and correct me. The grid in this area is full, so until the new substation is ready, the factory gets a connection where the grid operator may limit our power at busy times. Is that right?” He confirms. “Then the questions for us: how often, for how long, and when is the substation due? That tells us whether the new line can run full shifts.”",
        "rubric": [
          "Paraphrases in plain words and asks for correction",
          "Explains congestion and curtailment without jargon",
          "Turns it into the questions the director decides on"
        ],
        "pushback": {
          "lines": [
            "“That’s a simplification. Curtailment is more nuanced than ‘limit our power’.”",
            "“I’d rather the director reads our technical memo than your version.”"
          ],
          "model": "“You’re right, it’s simplified, so tell me what I left out that matters for the decision. The memo should go to the director too. What I need from you now is one sentence he can decide on: how many hours a year we might be limited, and by how much. If you can give a range today, the details can follow in the memo.”",
          "rubric": [
            "Accepts the correction and asks what matters",
            "Keeps the memo but asks for a decision-ready sentence",
            "Asks for a range rather than certainty"
          ]
        }
      },
      "sayIt": "Translate one piece of jargon from your own work in 60 seconds: paraphrase it, then say what it means for date, cost and risk.",
      "terms": [
        {
          "term": "Jargon",
          "def": "The specialist language of a field: precise for insiders, opaque for others."
        },
        {
          "term": "Active listening",
          "def": "Listening to understand rather than to reply, and showing it."
        },
        {
          "term": "Paraphrasing",
          "def": "Restating the content in your own words to check you understood."
        },
        {
          "term": "Inquiry",
          "def": "Asking one level deeper, until you reach the consequence."
        },
        {
          "term": "Teach-back",
          "def": "Explaining a point back in your own words so the other person can correct it; from health care."
        }
      ]
    },
    {
      "id": "pm.outside.trust",
      "gist": "Trust experts, but check the results that count, not the method, and check harder where a mistake hurts most.",
      "title": "Trust and verify",
      "pre": [
        {
          "q": "A programmer makes the controls of a machine and says the emergency stops work. You cannot read his code. What is a sensible check?",
          "options": [
            "Ask him to confirm in writing that every stop is checked and works",
            "Watch the test where each stop is triggered, and get it signed",
            "Read the safety part of the code yourself, with his help",
            "Trust him, since asking for proof would undermine him"
          ],
          "answer": "Watch the test where each stop is triggered, and get it signed",
          "why": "At the test you see whether the machine really stops. You do not need code for that. A written statement says that he believes it, not that it works. And asking for proof is not distrust: with an emergency stop, someone can get hurt if it is wrong."
        }
      ],
      "parts": [
        {
          "id": "verify",
          "title": "Trust, but verify",
          "teach": [
            "Trust but verify, an old Russian proverb that Ronald Reagan made famous in arms talks in the 1980s, is the working rule with experts. You trust their skill and intent; you check the results that matter.\n\nVerifying is not distrust. Experts check each other all the time: code reviews, test reports, a second engineer signing a drawing. You are asking for the same."
          ],
          "why": [
            "Trust without checks lets errors surface only at go-live, and checks without trust make experts defensive. Doing both lets the specialists work while a second look catches what slips through."
          ],
          "simpler": [
            "Think of a lifeguard at a swimming pool. Parents trust the swimmers to be capable, yet the lifeguard still watches the water. Watching is not distrust; it is how the pool stays safe."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "results",
          "title": "Check results, not methods",
          "teach": [
            "Check results, not methods. You can’t judge how a cable was sized, but you can ask: “Who checked the calculation, and where is it signed?” You can’t read code, but you can watch the test.\n\nThe four-eyes principle means every important piece of work is checked by a second qualified person. Your job is to make sure the second pair of eyes exists, not to be it."
          ],
          "why": [
            "You cannot judge a method without the field, but a result can be seen: a test that passes, a signature of someone qualified. A second pair of eyes catches errors the first pair is blind to."
          ],
          "simpler": [
            "Think of a lift with an inspection sticker. You cannot judge how the brakes work, but you can see the signed sticker and watch the lift stop level with the floor. You judge the results, not the method."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "risk",
          "title": "Check harder where it hurts",
          "teach": [
            "Risk-based checking: check harder where a mistake would hurt most. Safety, money, and anything you can’t undo get a full check. Routine items get a spot check: a check of a small random sample instead of everything, such as three of the forty drawings.\n\nThis keeps you from two failures: checking nothing, and checking everything so experts feel watched and slow down."
          ],
          "why": [
            "Checking everything costs time and shows distrust, while checking nothing leaves the costly errors in. Putting effort where an error is expensive or cannot be undone gives the most protection for the time."
          ],
          "simpler": [
            "Think of a home inspector who looks hard at the gas boiler, the electrics and the roof, but only glances at the paint. The effort goes where a mistake is dangerous or cannot be fixed."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "ask",
          "title": "Asking without offending",
          "teach": [
            "How to ask without offending: make it about the process, not the person, and say it upfront. “On every project I ask to see the test results for the safety items. It’s not about you.” Agreed at the start, it is routine. Introduced after a problem, it feels like suspicion.\n\nA typical failure: verifying only once you already distrust someone. Then the check comes too late."
          ],
          "why": [
            "A check introduced after a problem feels like suspicion, while one agreed at the start is just how the project works. Making it about the process keeps the relationship intact."
          ],
          "simpler": [
            "Think of airport security. Everybody walks through the same gate on every trip, so nobody feels singled out. A bag check made after a suspicious incident feels like an accusation."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "pushback",
          "title": "When experts push back",
          "teach": [
            "Experts sometimes push back: “We don’t have time for paperwork.” Often they’re right that some checks are just ritual. Ask which checks they think actually catch problems, and keep those.\n\nA sharp question: “If this were wrong, how would we find out, and how soon?” If the answer is “at go-live”, you need a check before then."
          ],
          "why": [
            "Some checks really are ritual and cost time without catching anything. Asking which checks catch problems keeps the useful ones and shows respect, and asking how soon you would find out reveals gaps."
          ],
          "simpler": [
            "Think of a driving school that makes learners fill in a long form after each lesson. Some questions help; many are ritual. Asking which questions really catch mistakes keeps the useful ones."
          ],
          "example": {
            "kind": "worked",
            "text": "Robot cell project. Forty items on the supplier’s checklist. You can’t judge any of them yourself.\n\nStep 1: sort by risk with the client’s safety engineer. Five items are safety (emergency stops; the light curtain, a beam that stops the robot when someone reaches in; fence interlocks that stop it when a gate opens), three are contract performance (speed, uptime), thirty-two are routine.\nStep 2 for the forty items: the five safety and three performance items get a full check: you watch the test, and the safety engineer signs.\nStep 3: routine gets a spot check: you pick three at random and ask to see them.\nStep 4: you agree this with the supplier at the start: “This is how I check, on every project.”\n\nResult: full grip on the eight items that matter, a light touch on the rest.",
            "split": "Step 2 for the forty items"
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "What you hear in projects: “Just trust us, we’ve done this before.” And the answer: “I do. Show me the test anyway.”",
      "recall": [
        {
          "q": "An expert does work whose content you cannot judge. What do you check instead?",
          "options": [
            "Whether he did this work well before on another project",
            "Whether he is on schedule and has enough hours for the work",
            "The results, and that a qualified second person checked them",
            "The steps of his work, as far as you can follow them"
          ],
          "answer": "The results, and that a qualified second person checked them",
          "why": "You can’t see whether a calculation is right. You can see whether the machine does what was agreed, and whether another professional has checked the work. So ask who that was and when. A good earlier project says something about then, and being on schedule does not mean it is right."
        },
        {
          "q": "An expert has written the control software of a machine. You ask for the four-eyes principle. What has to happen then?",
          "hint": "The name counts body parts. Turn that into people and their jobs.",
          "options": [
            "A second qualified person checks the work",
            "A second supplier delivers the same software",
            "A second project leader decides along from now on",
            "A junior looks over the expert’s shoulder"
          ],
          "answer": "A second qualified person checks the work",
          "why": "You easily read past your own mistake, because you know what should have been there. Someone else does see it. That person has to know the field, though: a junior who looks on learns from it, but may miss the very mistake that matters."
        },
        {
          "q": "You don’t have enough time to go through all the experts’ work. So you choose for each item how strictly you check: this is called risk-based checking. What do you check completely?",
          "options": [
            "The same amount per item, so nobody feels singled out",
            "The newest work, because it has not been tested yet",
            "Whatever the expert himself finds most important",
            "Safety, money and whatever you can’t undo"
          ],
          "answer": "Safety, money and whatever you can’t undo",
          "why": "That is where a mistake does the most harm: someone gets hurt, a lot of money is gone or you can’t repair it. Of ordinary work you look at a few pieces. If you check everything equally strictly, too little time is left for what can really go wrong."
        },
        {
          "q": "You want a second person to check the experts’ important work. When do you agree these checks with them?",
          "options": [
            "After the first problem",
            "At the start, as routine",
            "When the expert asks for it",
            "At go-live"
          ],
          "answer": "At the start, as routine",
          "why": "If everyone knows from day one that someone checks the work, it is simply part of the job. If you only start after something went wrong, the expert thinks you no longer trust him."
        },
        {
          "q": "An expert in your project complains: “All those forms and checks, I have no time for them.” What is the best thing to say?",
          "options": [
            "“I understand, but they simply belong to the project.”",
            "“Which check has ever found a mistake in your work?”",
            "“Fine, you are the expert. Then we skip the checks.”",
            "“I will find someone to fill in the forms for you.”"
          ],
          "answer": "“Which check has ever found a mistake in your work?”",
          "why": "He may be right that some of the forms achieve nothing, and he knows that best himself. What finds mistakes, you keep; the rest may go. If you skip everything, that one useful check disappears too. If someone else fills them in, nobody really looks any more."
        }
      ],
      "practice": [
        {
          "q": "You cannot judge all of the experts’ work yourself. Which description goes with each way of checking?",
          "kind": "match",
          "pairs": [
            [
              "Trust but verify",
              "Trust skill and intent, check the results that matter"
            ],
            [
              "Four-eyes principle",
              "Important work is checked by a second qualified person"
            ],
            [
              "Risk-based checking",
              "Check harder where a mistake hurts most"
            ],
            [
              "Spot check",
              "A check of a small random sample"
            ]
          ],
          "why": "You do not need to know the field to check. For important work let a second expert look, look yourself mainly where a mistake does much harm, and take a small sample of the rest. If you check everything, you have no time for what really matters."
        },
        {
          "q": "With ordinary work by experts you look at a few pieces; that is called a spot check. For which work is that too little, so you have it all checked? Select all that apply.",
          "kind": "all",
          "options": [
            "The emergency stops of a robot cell",
            "The colour of a label that an expert chose",
            "A large payment to a supplier",
            "The page numbers of an expert’s document",
            "An old machine that will be scrapped for good"
          ],
          "answers": [
            "The emergency stops of a robot cell",
            "A large payment to a supplier",
            "An old machine that will be scrapped for good"
          ],
          "why": "If an emergency stop doesn’t work, someone can get hurt, and a spot check is no use. A large payment is hard to get back, and so is a scrapped machine. If a label or page number is wrong, you simply correct it."
        }
      ],
      "situation": {
        "scene": "MES project. The supplier says all 300 product records have been migrated and checked. The go-live is in two weeks. You can’t judge the data yourself.",
        "ask": "How do you verify this without becoming a data expert?",
        "model": "I’d ask who checked it and how, and for the result in writing. Then a spot check with the people who know the products: the planner picks 10 records at random and compares them with the old system. If all 10 are right, good. If 2 are wrong, the “all checked” claim doesn’t hold and we need a fuller check before go-live.",
        "rubric": [
          "Asks how it was checked and by whom",
          "Uses a spot check by someone who knows the content",
          "Says in advance what result would trigger more checking"
        ],
        "pushback": {
          "lines": [
            "“We’ve already checked them. Another check is a waste of the planner’s time.”",
            "“If you find one small mistake, you’ll blow it up into a crisis.”"
          ],
          "model": "“It’s one hour of the planner’s time against a go-live where wrong data stops the line. If the ten are right, that’s good news for your team and I’ll say so in the steering meeting. If one is off, we look at why together before anyone calls it a crisis.”",
          "rubric": [
            "Weighs the small cost against the go-live risk",
            "Makes a good result a win for the supplier",
            "Promises a calm, joint response to a finding"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds how you check an expert’s work when you can’t judge it yourself.",
      "terms": [
        {
          "term": "Trust but verify",
          "def": "Trust people’s skill and intent, and still check the results that matter; an old Russian proverb made famous by Reagan."
        },
        {
          "term": "Four-eyes principle",
          "def": "Every important piece of work is checked by a second qualified person."
        },
        {
          "term": "Risk-based checking",
          "def": "Checking harder where a mistake would hurt most, lighter on routine items."
        },
        {
          "term": "Spot check",
          "def": "A check of a small random sample instead of everything."
        }
      ]
    },
    {
      "id": "pm.outside.disagree",
      "gist": "When experts disagree, first put the decision criteria on the table, separate fact from judgement, and let the sponsor set the weights.",
      "title": "When experts disagree",
      "pre": [
        {
          "q": "Two engineers disagree on whether to repair or replace an old transformer. You can’t judge who is right. What is the best first step?",
          "options": [
            "Go with the more senior engineer, since experience counts most here",
            "Ask them to sort it out between themselves and come back",
            "Ask a third engineer to cast the deciding vote",
            "Agree the decision criteria first: cost, risk, downtime, lifetime"
          ],
          "answer": "Agree the decision criteria first: cost, risk, downtime, lifetime",
          "why": "With agreed criteria the argument becomes a comparison you can follow, not a battle of authority."
        }
      ],
      "parts": [
        {
          "id": "criteria",
          "title": "Criteria before options",
          "teach": [
            "When two experts disagree, you can’t judge the content, but you can structure the decision. Most expert disagreements are not about facts; they’re about different assumptions or different priorities.\n\nStep one: get the decision criteria on the table before the options. Decision criteria are the things the choice will be judged on: cost, risk, time, quality, how easy it is to maintain."
          ],
          "why": [
            "An argument about options is often a clash of unstated priorities: one expert weighs cost, the other risk. Naming the criteria first shows what they actually differ on and turns the fight into a comparison."
          ],
          "simpler": [
            "Think of siblings choosing a film for movie night. The elder wants a thriller, the younger a comedy, so they argue about titles. After agreeing what counts, such as length, mood and who can watch, picking becomes a comparison."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "fact",
          "title": "Fact versus judgement",
          "teach": [
            "Then separate fact from judgement. A fact can be checked: “the transformer is 42 years old”. A judgement is an expert’s assessment: “it will probably last another ten years”. Disagreements usually sit in the judgements.\n\nAsk each expert: “What would change your mind?” That shows what the disagreement really rests on."
          ],
          "why": [
            "Facts can be checked and settled, whereas a judgement rests on experience and assumptions. Asking what would change someone’s mind shows which assumption carries the weight, and that is where the disagreement really sits."
          ],
          "simpler": [
            "Think of the weather. “It rained yesterday” is a fact you can check. “It will rain tomorrow” is a judgement. Forecasters may agree on the facts and still differ on the judgement, and asking what would change their mind shows why."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "weights",
          "title": "The weighted score",
          "teach": [
            "A weighted score helps when there are several criteria: give each criterion a weight, score each option, multiply and add up. It’s not magic, and the weights are a business choice, not a technical one, so set them with the sponsor.\n\nIts real value: it shows where the options differ, and whether the outcome changes if a weight moves a little."
          ],
          "why": [
            "Multiplying scores by weights makes the trade-offs visible, so the sponsor can see why an option wins. The weights express what the business values, which is why a technical expert should not set them alone."
          ],
          "simpler": [
            "Think of a couple choosing a flat by scoring rent, distance and noise. The scores are simple; the weights are personal, because for some a short commute counts most. If a small shift in the weights flips the winner, the choice is close."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "second",
          "title": "Second opinions",
          "teach": [
            "A second opinion is an independent expert view from someone outside the argument. Use it for big, hard-to-undo choices, and brief the second expert on the question and the criteria, not on who said what.\n\nAnother useful move: ask each expert to state the other’s position so well that the other agrees. It cools things down and often reveals they’re closer than they sounded."
          ],
          "why": [
            "Someone outside the argument has no stake in either side, so their view tests both. Briefing on the question and the criteria prevents the second opinion from simply backing the louder story."
          ],
          "simpler": [
            "Think of a homeowner who asks an independent surveyor to look at a damp wall after builders disagree. The surveyor is briefed on the question, not on who said what, so no side is favoured."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "failures",
          "title": "Failures and a sharp question",
          "teach": [
            "Typical failures: deciding by seniority, by who talks loudest, or by splitting the difference into a solution neither expert believes in. Another: letting it drag on, while the project waits.\n\nA sharp question: “If we chose your colleague’s option, what exactly would go wrong, and how likely is that?” It turns opinions into risks you can compare."
          ],
          "why": [
            "Seniority, loudness and splitting the difference all replace the actual reasons with something easier. Turning the other option into its risks makes both views comparable on the same scale."
          ],
          "simpler": [
            "Think of a city council that settles a quarrel over a playground by building a bit of both plans: something nobody wanted and that fits nobody. Asking each side what would go wrong with the other plan makes the options comparable."
          ],
          "example": {
            "kind": "worked",
            "text": "Grid project at a factory. The factory’s own electrical engineer wants to keep the old transformer and service it; the installer wants to replace it.\n\nStep 1, criteria with the sponsor: cost over 10 years, risk of unplanned outage, downtime during the work.\nStep 2, fact versus judgement: fact, the oil test shows rising moisture. Judgement: “it will last 10 years” versus “it may fail within 5”.\nStep 3, what would change your mind? The factory engineer: “A worse oil test next year.” The installer: “A clean test.”\nStep 4, a second opinion from an independent test company on the oil results.\n\nThe second opinion supports replacing within 3 years; the sponsor plans it for next summer’s shutdown."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "What you hear in projects: “With all respect to my colleague, that is simply wrong.” Time to ask for the criteria.",
      "recall": [
        {
          "q": "Two experts disagree about a choice, and each keeps defending his own solution. What do you discuss with them first?",
          "options": [
            "Which options there are, so everyone sees them",
            "How much budget there is, since it limits the options",
            "Which needs the choice will have to meet",
            "Which of the two experts was right more often before"
          ],
          "answer": "Which needs the choice will have to meet",
          "why": "As long as one thinks of cost and the other of safety, they talk past each other. Once they agree on what counts, you can put the solutions side by side, and you can follow it too. If you start with the options, the argument simply goes on."
        },
        {
          "lintOk": "Schedule figures and contract wording are real points of dispute; the lesson says the gap usually sits in judgements.",
          "q": "Two experts disagree about a technical choice. Where does such a disagreement usually sit?",
          "options": [
            "In judgements and assumptions",
            "In facts that can be checked",
            "In the figures of the schedule",
            "In the wording of the contract"
          ],
          "answer": "In judgements and assumptions",
          "why": "They can both check a measurement, so they soon agree on that. What it means, and what will happen next year, each of them judges differently. So ask: what are you assuming?"
        },
        {
          "q": "You compare three machines and give them points for price, safety and speed. Those three do not weigh equally in the total. Who decides how heavily each one counts?",
          "hint": "Think about who has to live with it if price ends up counting for more than quality.",
          "options": [
            "The most senior expert, who knows what matters technically",
            "The sponsor, because what counts most is a business choice",
            "The supplier, who has done this kind of scoring before",
            "Whoever builds the spreadsheet, to keep it consistent"
          ],
          "answer": "The sponsor, because what counts most is a business choice",
          "why": "Whether price matters more than speed does not follow from the technology. It depends on what the company needs, and that is for the sponsor. The experts then give the points. If you let a supplier choose the weights, his own machine soon wins."
        },
        {
          "lintOk": "Forwarding the whole thread seems thorough and is common; it steers the second expert, which the lesson warns against.",
          "q": "Two experts disagree about a big choice. You ask a third one, who is not involved at all, for a second opinion: his own judgement. What do you give him?",
          "options": [
            "Which side you lean towards, as that saves him time",
            "The cheapest option, as that keeps it short",
            "The question and what a good solution has to meet",
            "The emails of the two experts, so he knows who thinks what"
          ],
          "answer": "The question and what a good solution has to meet",
          "why": "If he knows who thinks what, or what you hope for, he soon picks a side. If you give him only the question and the requirements, he looks at it with fresh eyes. So if he ends up with the same answer as one of the two, that really means something."
        },
        {
          "q": "Two experts disagree about replacing a pump. You ask each of them: “What would change your mind?” What does this show?",
          "options": [
            "Which expert has more experience with pumps",
            "Whether the pump is still under warranty",
            "Which expert is more willing to compromise",
            "What the disagreement really rests on"
          ],
          "answer": "What the disagreement really rests on",
          "why": "Their answers name the fact or assumption that carries the weight, which is where the disagreement sits."
        }
      ],
      "practice": [
        {
          "q": "You help experts who disagree to reach a choice. Which description goes with each term?",
          "kind": "match",
          "pairs": [
            [
              "Decision criteria",
              "The things a choice will be judged on"
            ],
            [
              "Judgement",
              "An expert’s assessment that cannot be checked yet"
            ],
            [
              "Weighted score",
              "Criteria with weights, options scored and added up"
            ],
            [
              "Second opinion",
              "An independent expert view from outside the argument"
            ]
          ],
          "why": "First agree on what you look at, then you see where the experts really differ. An estimate cannot be checked yet, so ask what it rests on. Points and weights make the comparison visible. If it remains a big, hard choice, you ask someone from outside."
        },
        {
          "q": "Your experts disagree. You can ask an outside expert for a second opinion, but that costs time and money. When is it really useful? Select all that apply.",
          "kind": "all",
          "options": [
            "When the choice is big and hard to undo",
            "When the choice is small and you can easily undo it",
            "When you give him the question and the requirements, no more",
            "When he hears from you beforehand which side you prefer",
            "When you want someone to vote for the cheapest option"
          ],
          "answers": [
            "When the choice is big and hard to undo",
            "When you give him the question and the requirements, no more"
          ],
          "why": "With a big choice that is fixed, a mistake costs more than an extra opinion. With a small choice you simply try it out. If the expert knows what you want to hear, you get your own opinion back, and you pay for it."
        }
      ],
      "situation": {
        "scene": "MES project. The supplier’s architect wants a cloud solution; the client’s IT lead wants the servers on site in the factory. The meeting is getting heated and the sponsor wants a decision in two weeks.",
        "ask": "How do you lead this to a decision?",
        "model": "I’d stop the debate about options and ask the sponsor for the criteria: cost over five years, what happens to production if the internet connection fails, security, and who maintains it. Then each expert scores both options against those criteria and says what would change their mind. If the internet risk stays the sticking point, I’d get a short second opinion on it. The sponsor decides with one page.",
        "rubric": [
          "Moves from options to criteria set with the sponsor",
          "Has each expert argue against the criteria",
          "Uses a second opinion on the real sticking point and keeps the deadline"
        ],
        "pushback": {
          "lines": [
            "“A scoring sheet is just a way to dress up a political choice.”",
            "“You don’t understand the technology, so how can you judge the scores?”"
          ],
          "model": "“I won’t judge the scores, you two will, and you’ll see each other’s. The sheet doesn’t decide; it shows where you really differ, so the sponsor decides on the actual issue, probably the internet risk, rather than on who argued best. If the scores move the answer, good. If not, we’ve lost an hour.”",
          "rubric": [
            "Is clear he doesn’t judge the content",
            "Shows the sheet’s purpose: locate the real difference",
            "Keeps the decision with the sponsor"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds how you lead two disagreeing experts to a decision you can’t judge yourself.",
      "terms": [
        {
          "term": "Decision criteria",
          "def": "The things a choice will be judged on, such as cost, risk, time and maintainability."
        },
        {
          "term": "Judgement",
          "def": "An expert’s assessment that can’t simply be checked, such as how long equipment will last."
        },
        {
          "term": "Weighted score",
          "def": "Scoring options on weighted criteria and adding up; the weights are a business choice."
        },
        {
          "term": "Second opinion",
          "def": "An independent expert view from someone outside the argument."
        }
      ]
    },
    {
      "id": "pm.outside.time",
      "gist": "Experts are scarce and context switching costs them time: ask for blocks, prepare so their hours count, and give autonomy in the how.",
      "title": "Their time and motivation",
      "pre": [
        {
          "q": "The only programmer on your project also works on three other projects. What is the likely effect?",
          "options": [
            "Much of his time goes to switching, so each project gets less than planned",
            "Little effect, because experienced programmers are used to juggling several jobs",
            "He works faster, because the pressure keeps him focused",
            "Your project gets priority, because it is the newest"
          ],
          "answer": "Much of his time goes to switching, so each project gets less than planned",
          "why": "After each switch he has to work out again where he was. If he does that several times a day, a good part of the week is gone with nothing finished. Experience helps little against that. So ask for fixed half days for your project."
        }
      ],
      "parts": [
        {
          "id": "scarce",
          "title": "Experts are scarce",
          "teach": [
            "Experts are usually the scarcest resource on a project: few people can do the work and many projects want them. Your plan is only as real as their availability.\n\nContext switching is moving between tasks or projects, and losing time getting back into each one. Gerald Weinberg (1992) offered a rule of thumb: on two projects someone loses about a fifth of their time to switching; on five, the loss can approach three quarters. Sources quote slightly different figures, so treat it as a rough guide, not a measurement."
          ],
          "why": [
            "Each task switch costs time to rebuild the picture in your head, so adding projects takes hours away without adding any. Few people hold the skill, many projects want it, and a plan is only real when their time is."
          ],
          "simpler": [
            "Think of a waiter who tries to serve several tables, answer the phone and clear plates at the same moment. Each switch costs a moment to find the thread again, and by closing time little is done. More tasks do not give more time."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "blocks",
          "title": "Ask for blocks, prepare well",
          "teach": [
            "Practical consequences: ask for blocks, not percentages. “Tuesdays and Thursdays” beats “40%”. Prepare so their hours count: questions written down, data ready, decisions lined up. Don’t pull them into meetings where they’re not needed; send a two-line summary instead.\n\nA timebox, a fixed slot of time for a task that ends when the time is up, helps: “Two hours on Thursday to decide the interface design.”"
          ],
          "why": [
            "Blocks let someone get into deep work and stay there, while scattered percentages produce short fragments that are mostly lost to switching. Preparation makes every hour of a scarce person count."
          ],
          "simpler": [
            "Think of booking a piano tuner for a fixed morning instead of scattered minutes each day. The tuner settles in, listens closely and finishes the job. Scattered minutes would go on unpacking and packing the tools."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "drivers",
          "title": "Autonomy, mastery, purpose",
          "model": { "id": "pm.outside.time.drivers", "after": 0 },
          "teach": [
            "Motivation. Daniel Pink (Drive, 2009), building on self-determination theory by the psychologists Edward Deci and Richard Ryan, names three drivers for knowledge work: autonomy, mastery and purpose.\n\nAutonomy is control over how they do the work. Mastery is getting better at something that matters to them. Purpose is seeing what the work is for."
          ],
          "why": [
            "People put in the most effort for work they can steer, get better at and understand the point of. These drivers come from the work itself, so they last longer than a bonus or a deadline."
          ],
          "simpler": [
            "Think of a choir member who rehearses for love, not money. They decide how to practise, get better each week and know the concert is the aim. No bonus is needed to bring them back."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "foryou",
          "title": "Autonomy over the how",
          "teach": [
            "For you: give autonomy over the how, and be firm on the what and when. Tell them about the problem, not just the task: “The operators lose 20 minutes a shift on this; your interface fixes it.” Credit their work by name in front of the sponsor.\n\nWhat kills motivation: changing priorities without explanation, meetings without purpose, and decisions they advised on that are overruled without being told why."
          ],
          "why": [
            "Experts work best when told the problem and left to choose the method, because they know the methods. A firm what and when still gives you control, and naming their work makes the motivation visible."
          ],
          "simpler": [
            "Think of a sculptor who is told where the statue goes, how tall it may be and when it is unveiled. The sculptor chooses the stone and the style. Firm limits on what and when leave room for the how."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "lever",
          "title": "Earn attention, ask what matters",
          "teach": [
            "A typical failure: treating the expert’s manager as the only lever. Their manager allocates hours; you earn their attention.\n\nA sharp question for an expert at the start: “What would make this project worth your time?” Some want an interesting problem, some a clean handover, some simply not to be called at night. Then remember the answer."
          ],
          "why": [
            "A manager’s decision gives you the hours; the expert’s own choice gives you the attention. Asking what would make the project worth their time shows which of the drivers they care about."
          ],
          "simpler": [
            "Think of asking a lifeboat volunteer to help at a charity fair. Nobody can order it. You earn the help by asking what would make it worth their evening, and by thanking them by name."
          ],
          "example": {
            "kind": "faded",
            "text": "Robot cell project. The supplier’s only safety specialist is on four projects and keeps missing your sessions. Your project needs about 40 hours of his time over the next 8 weeks. His manager says “he’s 25% on your project”.\n\nA rough rule of thumb often quoted from Weinberg gives someone on four projects only about 10% of his time for each one; the rest goes on switching. Assume a 40-hour week.",
            "ask": "How would you secure his time and his attention?",
            "reveal": "On paper, 25% of 8 weeks × 40 hours is 80 hours. At Weinberg’s rough 10% it is about 32 hours, short of the 40 you need.\n\nTranslate the percentage into blocks: ask his manager for one fixed 8-hour day every two weeks (4 days, 32 hours), plus two half days for the safety test (8 hours), booked now. That is 40 hours of concentrated time.\n\nPrepare each day: questions, drawings and decisions ready, so no hour is wasted. Ask him what would make the project worth his while, perhaps fewer late calls from the site. Then credit his work in the steering meeting by name."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "What you hear in projects: “I’m on four projects. I’ll get to yours this week.” Translation: maybe.",
      "recall": [
        {
          "q": "An expert jumps between three projects all day. What is meant by context switching?",
          "hint": "Context is what you need in your head before you can work. Which options would make you build it up again?",
          "options": [
            "Changing suppliers halfway through a project",
            "Changing the project scope after the plan has been agreed with the sponsor",
            "An expert being moved from one team to another",
            "Moving between tasks and losing time getting back into each"
          ],
          "answer": "Moving between tasks and losing time getting back into each",
          "why": "If you are interrupted in the middle of a hard job, you then have to find out where you were. If that happens a few times a day, a lot of time is gone without the work moving on. So ask an expert for half a day in one go rather than for loose half hours."
        },
        {
          "q": "You need an expert for two half-days a week. How do you ask for his time?",
          "options": [
            "As a percentage of his week",
            "As blocks: fixed days or half days",
            "When a problem comes up",
            "Week after week through the sponsor, so it gets priority"
          ],
          "answer": "As blocks: fixed days or half days",
          "why": "You do not want to lose an expert after an hour, just when he has got going. With fixed half days he can work on and more easily say no to others. “Twenty percent” sounds clear, but nobody knows which hours those are, and your work keeps moving back."
        },
        {
          "lintOk": "Recognition, colleagues and prospects are what people name themselves when asked what motivates them; Pink names three others.",
          "q": "You lead specialists who mainly do thinking work, and you want them to stay motivated. Daniel Pink wrote a book about that. What works best, according to him?",
          "options": [
            "Getting recognition, having good colleagues and career prospects",
            "Clear rules, a reward afterwards and a tight deadline",
            "Plenty of feedback, measurable targets and a bonus at the end",
            "Choosing how, getting better at something and knowing why"
          ],
          "answer": "Choosing how, getting better at something and knowing why",
          "why": "Pink calls that autonomy, mastery and purpose (Drive, 2009). They are in the work itself, so they keep working long after a reward is forgotten. Recognition and good colleagues are pleasant, but do not make dull or pointless work interesting."
        },
        {
          "lintOk": "Giving autonomy over scope to create ownership sounds sensible; the lesson keeps scope with the project.",
          "q": "An expert is going to build a link for your project. He wants to know what he may decide himself. What do you leave to him?",
          "options": [
            "What exactly is delivered, so he feels ownership",
            "When it is finished, so he can plan his work himself",
            "How he builds it, within the agreed needs and date",
            "The whole project, because he is the expert here"
          ],
          "answer": "How he builds it, within the agreed needs and date",
          "why": "He knows better than you how to build such a thing, and people prefer to work in their own way. But others count on what is delivered and on the date. If he changes those alone, their planning no longer works. So you decide on that with the sponsor."
        },
        {
          "q": "You want an expert to care about your project. Which opening question fits best with what motivates experts?",
          "options": [
            "How many hours can you give this project?",
            "What would make this project worth your time?",
            "Who decides your priorities on this project?",
            "Can you also work evenings on this project?"
          ],
          "answer": "What would make this project worth your time?",
          "why": "You ask what matters to him: being free to choose, getting better at something, or work that serves a purpose. With that answer you can shape the task so that he enjoys doing it. If you only ask for hours, hours are what you get."
        }
      ],
      "practice": [
        {
          "q": "Experts are short of time and need to stay motivated. Which description goes with each term?",
          "kind": "match",
          "pairs": [
            [
              "Context switching",
              "Moving between tasks and losing time getting back into each"
            ],
            [
              "Timebox",
              "A fixed slot of time that ends when the time is up"
            ],
            [
              "Autonomy",
              "Control over how you do the work"
            ],
            [
              "Purpose",
              "Seeing what the work is for"
            ]
          ],
          "why": "An expert who keeps switching loses time before he is up to speed again. A timebox gives him a quiet block. He stays keen on the work if he may decide how to do it and sees what it is good for."
        },
        {
          "q": "An expert enjoyed working on your project, but now he does the bare minimum. What may have caused that? Select all that apply.",
          "kind": "all",
          "options": [
            "His tasks changed a few times and nobody said why",
            "In the meetings it was clear what had to be decided",
            "His advice was not followed and he didn’t hear why",
            "You mentioned his name to the sponsor when something went well",
            "He sat in meetings that led to nothing"
          ],
          "answers": [
            "His tasks changed a few times and nobody said why",
            "His advice was not followed and he didn’t hear why",
            "He sat in meetings that led to nothing"
          ],
          "why": "An expert wants to make his own choices, be good at his work and know what it is for. If his work changes without explanation, it seems as if his opinion doesn’t count. You are free not to follow his advice, but then tell him why."
        }
      ],
      "situation": {
        "scene": "Grid operator project. The grid operator’s protection engineer, the person who sets when the switchgear cuts power in a fault, has moved your job down her list twice. Her manager says she’s overloaded. Your energising date depends on her settings.",
        "ask": "What do you do?",
        "model": "I’d ask her directly what she needs to do our job in one go, and make it easy: all drawings and data in one package, a fixed half day booked. I’d ask her manager for that half day, linked to the energising date. And I’d ask her what usually wastes her time on jobs like this, so we can avoid it.",
        "rubric": [
          "Makes it easy for her: a complete package and a fixed slot",
          "Uses her manager for the time, not as a stick",
          "Asks what helps her, building her motivation"
        ],
        "pushback": {
          "lines": [
            "“Everybody’s job is urgent. Why should yours go first?”",
            "“Half a day won’t be enough if your drawings are incomplete again.”"
          ],
          "model": "“Fair, I’m not asking to go first, I’m asking for a fixed slot so you can plan it. And you’re right about the drawings: send me your checklist, and I’ll make sure the installer’s package meets it two days before. If it doesn’t, I’ll cancel the slot myself so you don’t waste it.”",
          "rubric": [
            "Doesn’t claim priority over others",
            "Accepts the point about drawings and fixes it",
            "Protects her time even at his own cost"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds how you get time and real attention from a busy expert.",
      "terms": [
        {
          "term": "Context switching",
          "def": "Moving between tasks or projects and losing time getting back into each one."
        },
        {
          "term": "Timebox",
          "def": "A fixed slot of time for a task that ends when the time is up."
        },
        {
          "term": "Autonomy",
          "def": "Control over how you do your work; one of Pink’s three drivers."
        },
        {
          "term": "Mastery",
          "def": "Getting better at something that matters to you; one of Pink’s three drivers."
        },
        {
          "term": "Purpose",
          "def": "Seeing what the work is for; one of Pink’s three drivers."
        }
      ]
    },
    {
      "id": "pm.outside.redflags",
      "gist": "Three red flags: always “nearly done”, vague answers and no demo; respond with pointed questions and ask for evidence.",
      "title": "Red flags",
      "pre": [
        {
          "q": "For six weeks a developer has reported that an interface is “90% done”. He works on it all week and says it is going fine. Which question tells you most about how things really stand?",
          "options": [
            "“Which points are left, and which is the hardest?”",
            "“On which date will the interface be fully finished?”",
            "“Do you need someone to help you with that last 10%?”",
            "“How many hours have you put into it these six weeks?”"
          ],
          "answer": "“Which points are left, and which is the hardest?”",
          "why": "Weeks of “almost done” usually means that the hardest part is still to come. Asking point by point makes that visible. Ask for a date and you get another estimate, just like that 90%. Offering help is good once you know where it is stuck."
        }
      ],
      "parts": [
        {
          "id": "flag",
          "title": "What a red flag is",
          "teach": [
            "A red flag is a warning sign that something is wrong before it shows in the plan. Outside your field you can’t see the technical problem, but you can see its signals in how people talk and report.\n\nThree red flags cover a lot: always “almost done”, vague answers, and no demo."
          ],
          "why": [
            "Trouble shows in how people talk and report before it shows in the plan, because people adjust their words faster than their results. Spotting patterns in those words lets you act while the problem is still small."
          ],
          "simpler": [
            "Think of a smoke detector. It does not tell you what is burning, but it warns you before the flames spread, and then you go and look. A red flag works the same way."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "almost",
          "title": "Always “almost done”",
          "teach": [
            "Always “almost done”. The ninety-ninety rule, credited to Tom Cargill of Bell Labs and popularised by Jon Bentley in 1985, jokes: “The first 90 percent of the code accounts for the first 90 percent of the development time. The remaining 10 percent accounts for the other 90 percent.”\n\nIf the percentage barely moves for weeks, ask what is left, item by item, and which item is the hardest."
          ],
          "why": [
            "The first part of a job is visible and counts quickly, whereas the hard last part hides surprises that take as long as everything before. So a percentage that barely moves means the hard part has not been faced."
          ],
          "simpler": [
            "Think of a garden shed that has been “nearly finished” for months. The walls went up fast; the roof, the door and the wiring take as long as all the rest. “Nearly” stays in place while the hard part waits."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "vague",
          "title": "Vague answers",
          "teach": [
            "Vague answers. “We’re working on it.” “It should be fine.” “Some minor issues.” One vague answer is normal; a pattern is a signal. Ask for specifics: “Which issues, and what’s the next step on each?” Someone in control can answer in a sentence; someone who isn’t will get vaguer.\n\nWatermelon status is a status that is green outside and red inside: reported fine, while the team knows it isn’t."
          ],
          "why": [
            "Someone in control knows the details and can answer in a sentence; someone who is not hides in general words. A green status over red details persists because bad news is uncomfortable to report."
          ],
          "simpler": [
            "Think of a child who answers “okay” when asked about school. Ask which lesson and what happened. A child with nothing to hide tells a short story; a child with a problem gets vaguer."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "demo",
          "title": "No demo",
          "teach": [
            "No demo. A demo is showing the thing working, live, not slides about it. If a team that has been building for months can’t show anything working, that is the strongest red flag of the three.\n\nOther signals: one person who knows everything and won’t share, a supplier who keeps changing contact persons, tests that keep being postponed, and bad news that always comes the day before a deadline."
          ],
          "why": [
            "Only a working system proves that the parts fit together; slides can say anything. After months of building, a team that cannot show anything running has probably not yet reached the hard integration."
          ],
          "simpler": [
            "Think of a band that talks about its new song for months but never plays it. Only hearing the song shows whether it works. Discussions and slides cannot tell you that."
          ],
          "ask": [
            "r2",
            "c1"
          ]
        },
        {
          "id": "careful",
          "title": "One flag: ask, don’t accuse",
          "teach": [
            "Careful: one flag is a reason to ask, not proof of trouble. Experts are often honestly optimistic, and some problems are genuinely almost solved.\n\nRespond with questions and evidence, not accusations. And look at yourself: if bad news reaches you late, maybe people don’t feel safe bringing it. A sharp question: “What are you worried about that you haven’t told me yet?”"
          ],
          "why": [
            "Honest optimism and real trouble look alike from outside, so a single flag proves nothing. Questions and evidence separate them, and bad news that arrives late often says people do not feel safe telling you."
          ],
          "simpler": [
            "Think of a stomach ache after a big meal. Usually it is harmless, so a sign on its own is no reason to panic. But you ask questions and notice whether it comes back."
          ],
          "example": {
            "kind": "faded",
            "text": "MES project, month 4. Three weeks in a row the supplier reports the label printing module as “almost done, a few small issues”. The status is green. The demo planned for last Friday was moved “because the test environment was down”. The developer who built it has just moved to another client of the supplier.",
            "ask": "How many red flags do you see, and what would you do this week?",
            "reveal": "At least four: almost done for weeks, vague “small issues”, a postponed demo, and the key person leaving. The green status may be a watermelon.\n\nThis week: ask for the open issues as a list with an owner and date each. Ask for the demo on a fixed day, on any environment that works, even a laptop. Ask who now owns the module and how the handover was done. Tell the sponsor it is amber until the demo, with the reasons."
          },
          "ask": [
            "r3",
            "c0"
          ]
        }
      ],
      "said": "What you hear in projects: “It’s basically done, just some small things left.” Ask for the list.",
      "recall": [
        {
          "q": "The project is “almost done”, and has been for weeks. What does the ninety-ninety rule warn about?",
          "options": [
            "That about 90% of large projects overrun their budget",
            "That the last 10% can take as long as the first 90%",
            "That 90% of the bugs tend to sit in 10% of the code",
            "That 90% of the value comes from the first 10% of work"
          ],
          "answer": "That the last 10% can take as long as the first 90%",
          "why": "Credited to Tom Cargill, popularised by Jon Bentley (1985): “almost done” can last a long time. “Almost done” is the project version of the text “on my way”, sent from the sofa. So ask what is still left to do."
        },
        {
          "q": "You read “watermelon status” in a report from a supplier. What does the writer mean by that?",
          "hint": "Carry the fruit over to a report: what do you see first, and what after cutting?",
          "options": [
            "A project that is red but slowly turning green",
            "A status that is updated once, at the end of the month",
            "A status reported green while the team knows it is red",
            "A project whose demand changes with the season"
          ],
          "answer": "A status reported green while the team knows it is red",
          "why": "A watermelon is green outside and red inside. Often the team does not dare to report bad news, or the report makes it look better than it is. So do not ask only for the colour, but also what was finished this week and what is still going wrong."
        },
        {
          "q": "A supplier has been building software for your project for eight months, and you have not seen any of it work yet. In one week four things strike you. Which signal weighs heaviest?",
          "options": [
            "He shows the screens on slides, and not the real thing",
            "He moves the delivery back by a week for the second time",
            "He has a different contact person for the second time",
            "He answers a question about faults by saying it will be fine"
          ],
          "answer": "He shows the screens on slides, and not the real thing",
          "why": "After eight months there must be something that really works, however small. Slides show what was thought up, not what runs. The other three are warnings too, but you can ask about those. So ask for a demo with real data."
        },
        {
          "q": "You spot one red flag in a project, for example a demo that keeps being postponed. What is the right response?",
          "options": [
            "Report it to the sponsor, before it gets bigger",
            "Note it, and pay extra attention at the next demo",
            "Ask the supplier for a new date for the demo",
            "Ask what does not work yet, and whether you can see it"
          ],
          "answer": "Ask what does not work yet, and whether you can see it",
          "why": "Perhaps someone was ill. You hear that if you ask what does not work yet. If you go straight to the sponsor, you start a fight over what may be nothing. If you wait for the next demo, you may be too late. And you were given new dates before: they do not say why it keeps slipping."
        },
        {
          "q": "You cannot judge the technical work in your project. On paper everything looks fine. What then tells you most about how the project is really doing?",
          "options": [
            "Whether the team made its planned hours this month",
            "Whether someone says it is almost done week after week",
            "Whether this month’s milestones have been ticked off",
            "Whether the status on the weekly report is still green"
          ],
          "answer": "Whether someone says it is almost done week after week",
          "why": "If someone says for three weeks that it is almost finished, he is probably stuck. Hours, ticks and green are filled in by the team itself, and they do not say whether it works. Then ask: what exactly is not finished yet, and what can I see already?"
        }
      ],
      "practice": [
        {
          "q": "Without knowing the technology you want to see whether a project is in trouble. Which description goes with each term?",
          "kind": "match",
          "pairs": [
            [
              "Red flag",
              "A warning sign before trouble shows in the plan"
            ],
            [
              "Ninety-ninety rule",
              "The last part of the work takes as long as the rest"
            ],
            [
              "Watermelon status",
              "Reported green while the team knows it is red"
            ],
            [
              "Demo",
              "Showing the thing working, live"
            ]
          ],
          "why": "A red flag is a reason to ask further, such as “90% done” for weeks. The last part is often the hardest. A green status is easily filled in, even when the team knows better. A demo shows what really works, so ask for one."
        },
        {
          "q": "You can’t judge the technical work in your project, but you do see what happens around you. Which signals make you ask further? Select all that apply.",
          "kind": "all",
          "options": [
            "An important expert leaves and hands over little",
            "The tests keep being postponed by a week",
            "The team regularly shows something that works",
            "You keep getting a different contact person at the supplier",
            "The plan says what will happen this week"
          ],
          "answers": [
            "An important expert leaves and hands over little",
            "The tests keep being postponed by a week",
            "You keep getting a different contact person at the supplier"
          ],
          "why": "If an expert leaves, his knowledge is gone. A test that keeps moving might have failed. And with a new contact person each time, nobody knows any more what was agreed. It need not be wrong, so ask further. Seeing something work is a good sign."
        }
      ],
      "situation": {
        "scene": "Robot cell project. Two weeks before the acceptance test the supplier’s project manager keeps saying “we’re on track” but can’t say when the cell will run with real boxes. The site visit you planned was cancelled twice.",
        "ask": "How do you raise this with him?",
        "model": "“I want to believe ‘on track’, and I need to see it. Can we book a session this week where the cell runs real boxes, even slowly and with faults? And can you send me the list of what’s still open, with an owner and date? If there are problems, I’d rather know now: we can still move things on the client side, but not in two weeks.”",
        "rubric": [
          "Names the need for evidence without accusing",
          "Asks for a demo on a fixed date and a specific open-items list",
          "Makes it safe and useful to share bad news now"
        ],
        "pushback": {
          "lines": [
            "“A demo now would show a half-finished cell. That gives the wrong impression.”",
            "“Are you saying we’re lying about being on track?”"
          ],
          "model": "“No, I’m saying I can’t see it yet, and I report what I can see. A half-finished cell running slowly gives the right impression: that it runs. I’ll tell the client upfront it’s a work-in-progress demo. If you’d rather not, send me the open list today, and we book the demo for next Wednesday.”",
          "rubric": [
            "Denies the accusation calmly and stays on evidence",
            "Reframes a rough demo as useful",
            "Offers an alternative with a firm date"
          ]
        }
      },
      "sayIt": "Name three red flags in 60 seconds and say which question you’d ask for each.",
      "terms": [
        {
          "term": "Red flag",
          "def": "A warning sign that something is wrong before it shows in the plan."
        },
        {
          "term": "Ninety-ninety rule",
          "def": "The joke that the first 90% of the work takes 90% of the time and the last 10% takes the other 90% (Cargill, popularised by Bentley, 1985)."
        },
        {
          "term": "Watermelon status",
          "def": "A status reported green on the outside while it is red inside."
        },
        {
          "term": "Demo",
          "def": "Showing the thing working, live, not slides about it."
        }
      ]
    },
    {
      "id": "pm.outside.progress",
      "gist": "Measure progress by milestones that are yes or no and count only when the evidence is there; percent complete is an opinion.",
      "title": "Measuring progress without the content",
      "pre": [
        {
          "q": "Which progress report gives you the most grip when you can’t judge the work?",
          "options": [
            "“We’re at 70% complete, slightly ahead of where we planned to be.”",
            "“Four of six milestones are done with test reports; the fifth is due Friday.”",
            "“The team has worked hard and put in extra hours this month.”",
            "“We’ve spent 70% of the budget, right in line with the plan for this month.”"
          ],
          "answer": "“Four of six milestones are done with test reports; the fifth is due Friday.”",
          "why": "You can ask for four test reports and count them. A number like 70% is what someone thinks, and the last part often takes longest. Working hard and spending money don’t say whether anything is finished either: both can happen while nothing works yet."
        }
      ],
      "parts": [
        {
          "id": "milestone",
          "title": "Milestones: yes or no",
          "teach": [
            "Outside your field you can’t look at the work and judge how far along it is. So measure progress by things that are either done or not done, with evidence you can see.\n\nA milestone is a point in the project where a clear result has to exist: “interface tested with real orders”, “switchgear energised”. It’s a yes-or-no, not a percentage."
          ],
          "why": [
            "A percentage is a feeling, whereas a milestone is a state that either exists or does not. When you cannot see the work, only yes-or-no results with evidence are something you can check yourself."
          ],
          "simpler": [
            "Think of climbing a ladder. You are on a rung or you are not. Saying you are well on your way tells little, but standing on the roof can be seen by everybody."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "percent",
          "title": "Percent complete is an opinion",
          "teach": [
            "Percent complete, the share of work said to be finished, is the weakest measure outside your field: it’s an opinion, and it tends to stall near 90%. Budget spent tells you about money, not progress.\n\nCount finished milestones instead, and only count a milestone when its evidence exists: a signed test report, a demo, an approved drawing."
          ],
          "why": [
            "Effort and progress are different: hours can be spent without a result. Work also stalls near the end because the hard last part is underestimated, so a percentage flatters, while a signed report shows what really exists."
          ],
          "simpler": [
            "Think of a hiker who says “nearly at the top” for an hour. Effort is easy to report, and the last stretch is steep and slow. A photo from the summit cross shows where they really are."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "criteria",
          "title": "Acceptance criteria and done",
          "teach": [
            "Acceptance criteria are the conditions a result must meet to count as accepted, written before the work starts. “The label prints in under 3 seconds and all 12 fields match the order.” Agree them with the expert and the user, so “done” isn’t argued about later.\n\nThe definition of done is the shared quality standard that work must meet to count as finished, such as tested, documented, reviewed. It comes from the Scrum Guide; most teams keep it as a short checklist, and it works on any project."
          ],
          "why": [
            "If “done” is agreed before the work starts, nobody can redefine it afterwards to fit what was built. Written criteria turn a dispute about opinions into a check against a list."
          ],
          "simpler": [
            "Think of a baking contest with a rule sheet agreed beforehand: risen, cooked through, decorated. When it is time to judge, nobody can argue about what “done” means."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "fat",
          "title": "FAT and SAT",
          "teach": [
            "In automation and electrical projects, two formal milestones are common. The factory acceptance test (FAT) is the test of a machine at the supplier’s site before shipping. The site acceptance test (SAT) is the test after installation at the client.\n\nA FAT passed with a list of open points is common; make sure the list has owners and dates before you ship."
          ],
          "why": [
            "Problems found at the supplier cost little to fix, while the same problems on site cost shipping, rework and delay. A separate test after installation shows whether the machine works in its real setting."
          ],
          "simpler": [
            "Think of a sofa you try out in the shop before it is delivered. Problems found there are cheap to solve. A check in your own living room shows whether it fits the stairs and the room."
          ],
          "ask": [
            "r2",
            "c0",
            "c1"
          ]
        },
        {
          "id": "demo",
          "title": "Demos as your progress meter",
          "teach": [
            "Demos are your best progress meter: regular, short, with real data. A two-weekly demo shows more than ten status reports.\n\nA typical failure: milestones so far apart that nothing can be checked for months. A rough rule many project leaders use is a checkable result at least every two to four weeks. A sharp question: “What will you be able to show me in two weeks?”"
          ],
          "why": [
            "A working demo with real data shows that the parts fit together, and the short gap between demos means a problem surfaces within weeks, not at the end. Reports can describe progress that is not there."
          ],
          "simpler": [
            "Think of a painter who shows the client a small test patch on the wall regularly instead of describing the colours. Seeing shows more than any description, and a wrong shade is found early."
          ],
          "example": {
            "kind": "worked",
            "text": "MES project. The supplier reports “70% complete”. You rebuild the progress view.\n\nStep 1: list the milestones with the supplier: 1 design approved, 2 test environment running, 3 master data loaded, 4 interface tested with real orders, 5 operator screens accepted, 6 go-live rehearsal passed.\nStep 2: for each, the evidence: signed design, a demo, a data check, a test report, user sign-off, a rehearsal report.\nStep 3: count what has evidence: 1 and 2 only. Milestone 3 is “almost done” without a check.\nStep 4: report 2 of 6 with evidence, the third due in two weeks.\n\nThe “70%” was effort spent. Two of six is what you can prove."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What you hear in projects: “We’re at 70%.” The better question: “70% of what, and what can you show me?”",
      "recall": [
        {
          "lintOk": "Too coarse is a believable objection to a percentage, but a yes-or-no milestone is coarser still; the lesson says it is an opinion.",
          "q": "A supplier reports that a part is 70% done. You cannot judge the work yourself. Why does such a percentage tell you little?",
          "hint": "Suppose you had to check it yourself. What would you look at?",
          "options": [
            "It is too coarse to base a decision on",
            "A percentage says nothing about cost",
            "It usually comes out too low, because experts play it safe",
            "It is an opinion and tends to stall near 90%"
          ],
          "answer": "It is an opinion and tends to stall near 90%",
          "why": "You can’t check it, and the last part of the work usually takes longest. That makes the work look further along than it is."
        },
        {
          "q": "An expert builds something you cannot judge. Your schedule has a milestone for Friday. When do you mark it as done?",
          "options": [
            "When the expert responsible says it is done",
            "When its planned date has passed and no issue was reported",
            "When its evidence exists, such as a signed test report",
            "When the budget set aside for it has been spent"
          ],
          "answer": "When its evidence exists, such as a signed test report",
          "why": "You can read a signed report, even if you know nothing about the technology. If the expert says it is finished, he may mean: apart from a few details. So agree in advance which evidence you want to see. Then there is no argument later."
        },
        {
          "lintOk": "Software versus hardware is a believable guess at two look-alike abbreviations; the difference is where and when.",
          "q": "A supplier is building a machine for your plant. The contract names two tests, the FAT and the SAT. What is the difference?",
          "options": [
            "FAT is at the supplier before shipping; SAT after installation on site",
            "FAT tests the software; SAT tests the hardware and wiring",
            "FAT is the formal contract test; SAT is an informal check by the operators",
            "FAT is a test of the design; SAT is a test of the build"
          ],
          "answer": "FAT is at the supplier before shipping; SAT after installation on site",
          "why": "The F stands for factory (the supplier’s), the S for site (yours), and AT for acceptance test. A fault is easier to fix at the supplier, because his people and parts are there. Transport and connecting up can cause new faults, so you test again."
        },
        {
          "q": "A supplier is building a new order system. Until the go-live rehearsal in August you only get status reports. “Testing earlier is pointless, the parts only come together at the end,” he says. What do you ask for?",
          "options": [
            "A monthly design document per module, reviewed and signed by their lead",
            "Within a few weeks one order type working end to end, shown with real data",
            "A two-weekly demo of the new screens, filled with their sample data",
            "An extra rehearsal in June on real data, with criteria agreed and signed now"
          ],
          "answer": "Within a few weeks one order type working end to end, shown with real data",
          "why": "If one order type goes through the whole system, you see within weeks whether the parts work together, and that is where it usually goes wrong. Documents and screens with sample data can look right while the links fail. A rehearsal in June leaves little time for repair.",
          "hint": "What could still go wrong after each check has passed?"
        },
        {
          "q": "An installer is laying a cable for your project. You cannot judge yourself how far he is. Which milestone do you put in the schedule?",
          "options": [
            "“The installer has used 80% of his hours”",
            "“The cable has been tested and the test report signed”",
            "“The cable work is three quarters done”",
            "“The installer has reported that he is on schedule”"
          ],
          "answer": "“The cable has been tested and the test report signed”",
          "why": "A signed report exists or it doesn’t, so there is nothing to argue about. Hours used do not say how much is done. “Three quarters” and “on schedule” are a judgement, and that is just what you cannot check."
        }
      ],
      "practice": [
        {
          "q": "You want to know whether the experts’ work is really done. Which description goes with each term?",
          "kind": "match",
          "pairs": [
            [
              "Milestone",
              "A point where a clear result has to exist"
            ],
            [
              "Acceptance criteria",
              "Conditions a result must meet, written before the work"
            ],
            [
              "Definition of done",
              "A shared quality standard work must meet to count as finished"
            ],
            [
              "Factory acceptance test",
              "A test of the machine at the supplier before shipping"
            ]
          ],
          "why": "Without an agreement beforehand, “finished” means something different to everyone. The acceptance criteria say when this one result is good, the definition of done says what holds for all work. At a milestone and a test you look whether it is really so."
        },
        {
          "q": "A supplier is building a robot cell for your client. Four things still have to happen. In what order do you plan them?",
          "kind": "order",
          "items": [
            "Agree with the user when the cell is good",
            "Test the cell at the supplier against that agreement",
            "Transport the tested cell to the client",
            "Test the cell once more in its place at the client"
          ],
          "why": "Without an agreement you do not know at a test when it is good. You test at the supplier first (the FAT), because a fault is easier to fix there. After transport and connecting you test again (the SAT), because something can go wrong on the way or during installation."
        }
      ],
      "situation": {
        "scene": "Grid operator project. The factory director asks you: “Where are we? Give me a percentage.” The installer says 80%. You know the cable is laid, but the switchgear hasn’t been delivered and nothing has been tested.",
        "ask": "What do you tell the director?",
        "model": "“I’d rather not give a percentage, because it hides where we are. Of the five milestones, two are done with evidence: the route permit and the cable, which is laid. The switchgear delivery is the next one, due in three weeks, and it’s the one that decides the date. After that come installation, testing and energising.”",
        "rubric": [
          "Explains briefly why a percentage misleads",
          "Reports milestones with evidence",
          "Points to the next milestone that decides the date"
        ],
        "pushback": {
          "lines": [
            "“I don’t have time for milestones. I just need to know if we’ll make October.”",
            "“The installer says 80%. Why should I believe your 40?”"
          ],
          "model": "“Short answer: October is possible, and it depends on one thing, the switchgear arriving in three weeks. I’ll confirm the delivery date with the manufacturer this week and tell you Friday. The installer’s 80% is his effort; my two of five is what I can show. Both are true, but only the second tells you about October.”",
          "rubric": [
            "Gives a direct answer to the real question",
            "Names the one thing that decides it and a date to confirm",
            "Explains the two numbers without attacking the installer"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds why milestones with evidence beat a percentage, with an example.",
      "terms": [
        {
          "term": "Milestone",
          "def": "A point in the project where a clear result has to exist; yes or no, not a percentage."
        },
        {
          "term": "Percent complete",
          "def": "The share of work said to be finished; an opinion that tends to stall near 90%."
        },
        {
          "term": "Acceptance criteria",
          "def": "Conditions a result must meet to count as accepted, written before the work starts."
        },
        {
          "term": "Definition of done",
          "def": "A shared quality standard, usually kept as a short checklist, that work must meet to count as finished; from the Scrum Guide."
        },
        {
          "term": "Factory acceptance test",
          "def": "FAT: testing a machine at the supplier’s site before shipping; the site acceptance test (SAT) follows at the client."
        }
      ]
    },
    {
      "id": "pm.outside.decide",
      "gist": "Ask whether a decision is reversible: decide a two-way door quickly, slow down at a one-way door, and escalate early with options and a recommendation.",
      "title": "Deciding under uncertainty, and escalating",
      "pre": [
        {
          "q": "The team can’t agree whether to start the data migration this week or wait two weeks for more test results. The migration can be rerun if needed. What kind of decision is this?",
          "options": [
            "An irreversible one; wait for the test results",
            "A reversible one; decide fairly quickly with what you have",
            "A technical one; leave it to the migration specialist",
            "A strategic one; take it to the board for a decision"
          ],
          "answer": "A reversible one; decide fairly quickly with what you have",
          "why": "If a decision can be undone at low cost, waiting for certainty usually costs more than being a bit wrong."
        }
      ],
      "parts": [
        {
          "id": "doors",
          "title": "One-way and two-way doors",
          "model": { "id": "pm.outside.decide.doors", "after": 0 },
          "teach": [
            "Outside your field you will rarely have certainty. The skill is deciding well with what you have, and knowing when it isn’t your decision to make.\n\nFirst ask: is it a reversible decision, one you can undo at low cost, or not? Jeff Bezos (shareholder letter for 2015, published in 2016) called irreversible ones one-way doors: walk through and you can’t come back. Reversible ones are two-way doors."
          ],
          "why": [
            "The cost of a wrong decision depends on whether it can be undone. A reversible choice is cheap to correct, so waiting costs more than a mistake; an irreversible one locks you in and justifies waiting for evidence."
          ],
          "simpler": [
            "Think of trying on a jacket in a shop versus ordering a tailored suit. You can take the jacket back; cut cloth cannot be uncut. The more you can undo, the less sure you need to be."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "speed",
          "title": "Decide fast on two-way doors",
          "teach": [
            "For two-way doors, decide fairly fast and learn. In his letter for 2016 he suggested most decisions can be made with around 70% of the information you’d like; wait for 90% and you’re usually too slow. A rule of thumb, not a law.\n\nFor one-way doors, such as ordering switchgear with a long lead time (the time from order to delivery) or shutting down the old system, slow down: more evidence, a second opinion, the sponsor deciding."
          ],
          "why": [
            "Waiting for near-certainty lets the opportunity pass and the team stall. For a two-way door, acting teaches more than waiting, while a one-way door needs evidence and the right person deciding."
          ],
          "simpler": [
            "Think of buying cheese at a market. You taste a slice and decide in a moment, because a poor choice costs little. Ordering a custom-made staircase is different: there you measure, ask more and ask the right person."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "escalate",
          "title": "Escalate early with options",
          "teach": [
            "Escalation is taking a decision or problem to someone with more authority because it is beyond yours. It is not failure; it is the system working. Escalate when it’s outside your mandate, when experts are stuck, or when the goal, budget or date is at risk.\n\nEscalate early, with options, not just a problem: “Here are two options, what each costs, and my recommendation.”"
          ],
          "why": [
            "People with more authority can free money, time or priorities that you cannot. Arriving early with options leaves room to choose; arriving late leaves only the problem, because the options are gone."
          ],
          "simpler": [
            "Think of an airline pilot who tells the control tower about a storm ahead while other routes are still free. The tower can redirect planes in time. A message after the storm arrives finds no routes left."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "memo",
          "title": "The decision memo",
          "teach": [
            "A decision memo makes this concrete: one page with the question, the options, the criteria, the expert advice, your recommendation and the deadline. It forces you to translate the technical part into consequences.\n\nThen communicate the decision clearly and without apology. Jeffrey Pfeffer, a Stanford professor who writes about power, lists among his 7 Rules of Power: show up in powerful fashion. State it calmly and firmly, and don’t undercut it with “sorry, maybe”."
          ],
          "why": [
            "Forcing the technical story into a question, options, criteria and a recommendation makes you translate it into consequences. The sponsor can decide in minutes, and a record exists of what was chosen."
          ],
          "simpler": [
            "Think of a road sign at a junction: an arrow for each direction, with the town and the distance. A driver decides in a moment. A sign that told the history of each town would cause crashes."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "failures",
          "title": "Failures and a sharp question",
          "teach": [
            "Typical failures: escalating too late, when there are no options left; escalating without a recommendation, so the sponsor has to do your thinking; and revisiting decisions every week.\n\nA sharp question for any stuck decision: “If we can’t undo this, who should decide it, and by when? If we can, what’s the cost of waiting another week?”"
          ],
          "why": [
            "Late escalation, no recommendation and endless reopening all push the cost of the decision onto someone else or onto the schedule. Asking who decides, and what another week costs, brings that cost into view."
          ],
          "simpler": [
            "Think of a farmer who keeps postponing the choice of a seed supplier. By spring the best seed is sold out. Asking who decides, by when, and what waiting costs ends the stalling."
          ],
          "example": {
            "kind": "worked",
            "text": "Grid project. The switchgear has a 26-week lead time, the time from order to delivery. The factory’s final load figures won’t be known for 4 more weeks. If you wait, energising slips about a month.\n\nStep 1, door type: ordering is a one-way door; cancelling costs a lot.\nStep 2, ask the expert: “Would the final load figures change the switchgear?” Grid engineer: “Only if the load goes up more than 30%.”\nStep 3, ask the factory: “How likely is that?” “Very unlikely.”\nStep 4, decision memo to the sponsor: order now with the current sizing, risk named; or wait 4 weeks and slip a month. Recommendation: order now.\nStep 5, the sponsor decides; you record and announce it plainly."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "What you hear in projects: “Let’s wait until we know more.” Sometimes wise. Often expensive.",
      "recall": [
        {
          "q": "A new machine has to be ordered for your project. A colleague says: “Careful, this decision is a one-way door.” What does he mean?",
          "options": [
            "That one person has to make this decision",
            "That you have to decide it in one meeting",
            "That it will be hard or costly to undo",
            "That the decision is yes or no, not in between"
          ],
          "answer": "That it will be hard or costly to undo",
          "why": "You go through a door that locks behind you. With such a decision you take more time and look for more evidence first. If you can easily go back, you decide quickly. The image comes from Jeff Bezos, the founder of Amazon."
        },
        {
          "q": "Your team is choosing a new meeting tool and can easily switch later. You know about 70% of what you would like to know. What would Jeff Bezos, the founder of Amazon, advise?",
          "options": [
            "Buy both tools, so you don’t have to decide now",
            "Put off the decision until you know about 90%",
            "Choose now, and switch if it turns out badly",
            "Give the choice to the sponsor, as you don’t know enough"
          ],
          "answer": "Choose now, and switch if it turns out badly",
          "why": "By his rule of thumb, about 70% is enough for most decisions. If you wait for 90%, you are usually too late, and here a wrong choice is easy to repair. If you can’t undo something, do take more time."
        },
        {
          "q": "A decision goes beyond what you may decide and has to go to the sponsor. How do you bring it to them?",
          "options": [
            "Late, once you are sure there really is a problem",
            "With the expert in the room to explain it",
            "By email to the sponsor and the people involved, so nobody is surprised",
            "Early, with options and a recommendation"
          ],
          "answer": "Early, with options and a recommendation",
          "why": "If you come early, there is still something to choose. If you give options and your advice, the sponsor doesn’t have to work out what is possible. If you wait until you are sure it is going wrong, the best solutions are often no longer possible."
        },
        {
          "q": "A decision has been made and you announce it. Jeffrey Pfeffer, who writes about power, advises coming across as strong. How do you do that?",
          "options": [
            "Start with an apology, so people do not feel passed over",
            "Say it calmly and clearly, without “sorry” or “perhaps”",
            "Name the drawbacks first, so they see that you are honest",
            "Let the expert announce it, because they believe him sooner"
          ],
          "answer": "Say it calmly and clearly, without “sorry” or “perhaps”",
          "why": "People hear from your tone whether the decision stands. If you start with sorry or with the drawbacks, they think it is still open and the discussion starts again. You can answer questions after that. If you still have doubts yourself, settle them before you announce it."
        },
        {
          "q": "A team has postponed a choice between two tools for three weekly meetings. The choice can be undone later at little cost. Which question helps most?",
          "options": [
            "What does it cost us to wait another week?",
            "Which tool does the most senior person prefer?",
            "How can we collect more test data before deciding?",
            "Who should escalate this to the sponsor?"
          ],
          "answer": "What does it cost us to wait another week?",
          "why": "Because the choice can be undone, waiting costs more than a wrong pick; putting a price on another week shows that and gets it decided."
        }
      ],
      "practice": [
        {
          "q": "In a project decisions have to be made, sometimes by you and sometimes higher up. Which description goes with each term?",
          "kind": "match",
          "pairs": [
            [
              "Reversible decision",
              "One you can undo at low cost"
            ],
            [
              "One-way door",
              "An irreversible decision, hard to undo"
            ],
            [
              "Escalation",
              "Taking a decision to someone with more authority"
            ],
            [
              "Decision memo",
              "A page with the question, options, advice and deadline"
            ]
          ],
          "why": "If you can easily reverse a decision, take it quickly. With a one-way door you cannot, so you take more time for it. If it is not yours to decide, you escalate, and with a decision memo the sponsor does not have to find it all out himself."
        },
        {
          "q": "The sponsor has to make a difficult decision. You put it all on one page for him, a decision memo. What belongs on it? Select all that apply.",
          "kind": "all",
          "options": [
            "The question to decide",
            "The options with their costs",
            "A full history of the technical discussion",
            "Your recommendation",
            "The deadline for the decision"
          ],
          "answers": [
            "The question to decide",
            "The options with their costs",
            "Your recommendation",
            "The deadline for the decision"
          ],
          "why": "With this the sponsor can choose: he sees what it is about, what each alternative costs, what you would do and how much time he has. Adding the whole discussion makes it so long that he can no longer find the decision. If he asks, you can tell him."
        }
      ],
      "situation": {
        "scene": "MES project. Two weeks before go-live, the test team finds that one report for the quality department doesn’t work. The supplier says it can be fixed in three weeks. Go-live on the planned date without the report, or delay by three weeks? The decision is beyond your mandate.",
        "ask": "How do you bring this to the sponsor, and what do you say once she decides?",
        "model": "A one-page memo today: the problem in plain words, the two options with cost, risk and what the quality department loses, the quality manager’s view, and my recommendation: go live, with a manual workaround for three weeks. After her decision I’d announce it to the team plainly: “We go live on the 14th. The quality report follows on the 4th; until then, quality uses the manual check. Questions to me.”",
        "rubric": [
          "Escalates quickly with options, consequences and a recommendation",
          "Includes the affected department’s view",
          "Announces the decision clearly, without apology or hedging"
        ],
        "pushback": {
          "lines": [
            "“Why are you bringing me this? Can’t you just decide it with the supplier?”",
            "“The quality manager will be furious. Shouldn’t you soften the message?”"
          ],
          "model": "“It touches the go-live date and the quality department, so it’s beyond what I can decide; you’ve got my recommendation, and it takes two minutes. On the message: I’ll talk to the quality manager personally first and explain the workaround. Then the announcement stays clear. Softening it would only make people think it might change.”",
          "rubric": [
            "Explains why it is the sponsor’s decision and makes it easy",
            "Handles the affected person personally first",
            "Keeps the announcement clear and firm"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds the difference between one-way and two-way doors, and when you escalate.",
      "terms": [
        {
          "term": "Reversible decision",
          "def": "A decision you can undo at low cost; decide fairly quickly and learn."
        },
        {
          "term": "One-way door",
          "def": "An irreversible decision, hard or costly to undo (Bezos, shareholder letter for 2015); slow down and get more evidence."
        },
        {
          "term": "Escalation",
          "def": "Taking a decision or problem to someone with more authority because it is beyond yours; best early and with options."
        },
        {
          "term": "Decision memo",
          "def": "One page with the question, options, criteria, expert advice, recommendation and deadline."
        },
        {
          "term": "Lead time",
          "def": "The time from order to delivery."
        }
      ]
    },
    {
      "id": "pm.outside.stakeholders",
      "gist": "Start with the conclusion and give each stakeholder the same facts in their own language; hedge the forecast, not the facts.",
      "title": "Communicating with stakeholders",
      "pre": [
        {
          "lintOk": "Opening with an apology or with how it happened is common; the lesson says start with the conclusion.",
          "q": "You need to tell the factory director that energising slips by four weeks. How do you open?",
          "options": [
            "With the technical background, so he understands why it slipped",
            "With how the delay came about and whose part caused it",
            "With an apology, so he sees you take it seriously",
            "With the conclusion: the new date, what it means for him, your plan"
          ],
          "answer": "With the conclusion: the new date, what it means for him, your plan",
          "why": "He wants to know whether his plans still hold, and that depends on the new date. Once he has it, he listens calmly to the rest. If you start with the technology or with who did it, he sits waiting for the bad news and you seem to be hiding it."
        }
      ],
      "parts": [
        {
          "id": "translator",
          "title": "You are the translator",
          "teach": [
            "A stakeholder is anyone who affects or is affected by the project: the sponsor, the factory director, the operators, the grid operator, the supplier. Outside your field, you are often the only person who speaks to all of them, so you are the translator.\n\nEach group needs the same facts in its own language: the director in money and dates, operators in what changes on their shift, experts in technical terms."
          ],
          "why": [
            "Each group decides differently with different information: money and dates for the director, shifts for operators, detail for experts. As the only one who speaks to all, you decide whether the same facts reach each in a usable form."
          ],
          "simpler": [
            "Think of a tour guide who speaks to visitors from many countries. The facts about the castle stay the same, but the guide tells the children a story, the historians the dates and the tired visitors where the café is."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "pyramid",
          "title": "Conclusion first",
          "teach": [
            "The pyramid principle, from Barbara Minto (The Pyramid Principle, 1987, written from her work at McKinsey), says: start with the conclusion, then the main reasons, then the detail. Senior people read the first two lines and decide whether to read on.\n\nFor a decision or bad news: what happened, what it means for them, what we’re doing, what we need from them. Four sentences, then stop."
          ],
          "why": [
            "Busy readers decide from the first lines whether to read on, so the conclusion must come first. Reasons and detail then support what they already know instead of hiding it."
          ],
          "simpler": [
            "Think of a newspaper front page. The headline gives the news, the opening paragraph the main reasons and the rest the detail. A busy reader who stops after the headline still knows what happened."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "confidence",
          "title": "Sound confident, stay honest",
          "teach": [
            "How you say it matters as much as what. Jeffrey Pfeffer’s 7 Rules of Power (2022) argue that people judge competence partly from how confident you appear. For you that means: announce a decision plainly, stand straight, don’t over-explain, and don’t apologise for a decision that was made properly.\n\nIt doesn’t mean pretending: confidence is about how you speak, honesty is about what you say."
          ],
          "why": [
            "People judge competence partly from how sure you sound, and apologising for a sound decision invites doubt. Sounding confident about a decision you made properly is not bluffing, as long as the content is true."
          ],
          "simpler": [
            "Think of a station announcer who reports a delay calmly and clearly. Passengers feel looked after. An announcer who stammers and keeps apologising makes everybody nervous, though the delay is the same."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "hedge",
          "title": "Hedge the forecast, not facts",
          "teach": [
            "Use a hedge, a phrase that shows how certain you are, deliberately. “We expect” versus “we will” is useful precision. Hedging every sentence (“maybe”, “I think”, “sort of”) makes you sound unsure even about what you know.\n\nRule: hedge the forecast, not the facts. “The cable is laid and tested. We expect energising in week 42.”"
          ],
          "why": [
            "A hedge on facts makes you sound unsure about what you know, while a hedge on a forecast tells the truth about what nobody can know yet. Keeping the two apart protects both credibility and honesty."
          ],
          "simpler": [
            "Think of a football commentator who says “that is a goal” and “they will probably win”. The goal is a fact, the win a forecast. A commentator who hedged both would sound lost."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "failures",
          "title": "Failures and a quick check",
          "teach": [
            "Typical failures: forwarding the expert’s email with “see below”; giving the director the full technical story; telling operators last. Another: good news to everyone, bad news only when asked.\n\nA sharp check before you send anything: “If he reads only the first two lines, does he know what he needs to know and what I need from him?”"
          ],
          "why": [
            "Forwarding raw expert emails passes the translation work on to the reader, and telling people late or only when asked loses trust. Checking the first two lines forces you to put the reader’s needs first."
          ],
          "simpler": [
            "Think of an agent who forwards you a long insurance letter with the words “see below”. You must do all the reading and thinking. An agent who writes “the claim is accepted, send the bank number by Friday” saves you the trouble."
          ],
          "example": {
            "kind": "faded",
            "text": "Robot cell project. The FAT at the supplier showed the cell reaches 10 boxes per minute, not the 12 in the contract. The supplier says a gripper change will fix it in three weeks, delaying shipping. You must inform the factory director, the line operators and the client’s sponsor.\n\nA draft to the director starts: “Last week we attended the factory acceptance test, where several measurements were taken under different conditions…”",
            "ask": "How would you rewrite the opening for the director, and what would you tell the operators?",
            "reveal": "Director, conclusion first: “The robot cell ships three weeks later, on 12 May, because it reached 10 of the 12 boxes per minute at the test. The supplier fixes the gripper at its own cost. Line 3 keeps its manual stacking until then. I need nothing from you; I’ll confirm the new date on 20 April.”\n\nOperators, at the shift start, in their terms: “The robot comes three weeks later. Until then nothing changes for you; the training moves to the week of 12 May.”"
          },
          "ask": [
            "r3",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "What you hear in projects: “Can you just tell me what it means for me?”",
      "recall": [
        {
          "q": "You are writing an update for a senior manager. What does the pyramid principle say about it?",
          "hint": "Think about how a busy manager reads, and what they may have to do with your update.",
          "options": [
            "Start with the background, then build up to the conclusion",
            "Tell senior people last, once the detail is settled",
            "Conclusion first, then the main reasons, then the detail",
            "Use three slides at most, one idea per slide"
          ],
          "answer": "Conclusion first, then the main reasons, then the detail",
          "why": "A busy manager may only read two lines. If your conclusion is there, he knows enough and reads on if he wants to know why. If you start with the background, he has stopped before he knows what you need from him."
        },
        {
          "q": "You have to announce a decision that not everyone likes. What does Jeffrey Pfeffer, who writes about power and influence, advise?",
          "options": [
            "Announce it plainly and confidently, without over-explaining",
            "Apologise first, to keep people on your side",
            "Let the expert announce it, so it carries technical authority",
            "Wait until everyone agrees before announcing it"
          ],
          "answer": "Announce it plainly and confidently, without over-explaining",
          "why": "If you sound unsure or say sorry, people think the decision may still change, and the discussion starts again. If you wait until everyone agrees, nothing happens. You can be calm and clear and still give one sentence on why."
        },
        {
          "lintOk": "Hedging everything to be safe is the habit the lesson warns against.",
          "q": "You report a status to the sponsor. What should you hedge?",
          "options": [
            "The facts, not the forecast",
            "The forecast, not the facts",
            "The conclusion, not the details",
            "Both, to be safe"
          ],
          "answer": "The forecast, not the facts",
          "why": "“The cable has been tested” is certain, so you say it without doubt. “We expect week 42” can still change, and the sponsor should know that. If you voice doubt about everything, he no longer knows what he can count on."
        },
        {
          "q": "You pass an expert’s explanation on to people outside the field. Which is a typical communication failure?",
          "options": [
            "Opening the message with the conclusion",
            "Telling the operators what changes on their shift",
            "Forwarding the expert’s email with “see below”",
            "Ending with what you need from the reader"
          ],
          "answer": "Forwarding the expert’s email with “see below”",
          "why": "The email is full of jargon, so the reader doesn’t understand what it means for him. He then does nothing with it, or gets it wrong. Write two sentences yourself: what changes and what he has to do. The email can go with it as an attachment."
        },
        {
          "q": "A delay affects the factory director, the line operators and the supplier’s engineers. For the operators the shift schedule already changes on Monday. How do you tell them?",
          "options": [
            "One message for the whole group, so that everyone reads the same",
            "The same facts for each group, in its own terms",
            "First the director, who decides what the others hear",
            "The director and engineers now, and the operators once the new date is fixed"
          ],
          "answer": "The same facts for each group, in its own terms",
          "why": "The director wants to hear the new date and the costs, an operator what changes on his shift. One message is honest, but half of them will not understand it or finish it. Waiting until the date is fixed sounds careful, but then the operators find out on Monday from their schedule."
        }
      ],
      "practice": [
        {
          "q": "You write a message to the people around your project. Which description goes with each term?",
          "kind": "match",
          "pairs": [
            [
              "Stakeholder",
              "Anyone who affects or is affected by the project"
            ],
            [
              "Pyramid principle",
              "Conclusion first, then reasons, then detail"
            ],
            [
              "7 Rules of Power",
              "Pfeffer’s book arguing that people read confidence as competence"
            ],
            [
              "Hedge",
              "A phrase that shows how certain you are"
            ]
          ],
          "why": "First think about who gets the message and what they need to know. Put the conclusion at the top, so that a quick reader sees it too. State the facts without doubt, and hedge only what can still change, such as a date."
        },
        {
          "q": "A test has failed, so a new machine will start running later. You tell the director, the operators and the others involved. What had you better not do? Select all that apply.",
          "kind": "all",
          "options": [
            "Forwarding an expert’s email with “see below”",
            "Starting with the conclusion",
            "Giving the director the full technical story",
            "Telling the operators last",
            "Saying what is certain, and that the new date may still move"
          ],
          "answers": [
            "Forwarding an expert’s email with “see below”",
            "Giving the director the full technical story",
            "Telling the operators last"
          ],
          "why": "The director wants to know what it costs him, not how the technology works. Hardly anyone understands a forwarded expert email. And operators who hear it through others trust your next message less. Putting the conclusion first and being honest about an uncertain date does help."
        }
      ],
      "situation": {
        "scene": "MES project. The sponsor decided to go live without one quality report, with a manual workaround for three weeks. You have to tell the quality manager, who argued against it, and the planners, who will use the system from Monday.",
        "ask": "What do you say to each?",
        "model": "Quality manager, in person and first: “The sponsor decided to go live on the 14th without your report; it follows on the 4th. I know you argued against it, and your point is in the decision memo. Until then the manual check covers it. What do you need from me to make that work?” Planners, short: “Go-live is Monday as planned. One report comes later; it doesn’t affect your screens.”",
        "rubric": [
          "Tells the most affected person first and in person",
          "States the decision plainly, acknowledges her view, offers help",
          "Gives each group only what matters to them"
        ],
        "pushback": {
          "lines": [
            "“So my concerns just got ignored. Why did I bother raising them?”",
            "“If something goes wrong in those three weeks, it’s on you, not me.”"
          ],
          "model": "“They weren’t ignored: they’re in the memo, and the sponsor read them. She weighed them against the cost of a three-week delay and decided. I understand you’re not happy with it. If something goes wrong, the decision is on record with the sponsor, not on you. Let’s make the manual check as solid as we can.”",
          "rubric": [
            "Shows concretely that her view was heard",
            "Stays firm on the decision without arguing it again",
            "Removes her fear of blame and moves to action"
          ]
        }
      },
      "sayIt": "Tell a director some bad news from your project in 60 seconds, conclusion first.",
      "terms": [
        {
          "term": "Stakeholder",
          "def": "Anyone who affects or is affected by the project."
        },
        {
          "term": "Pyramid principle",
          "def": "Start with the conclusion, then the main reasons, then the detail (Barbara Minto)."
        },
        {
          "term": "7 Rules of Power",
          "def": "Jeffrey Pfeffer’s book (2022) on gaining and using power at work, including showing up in powerful fashion."
        },
        {
          "term": "Hedge",
          "def": "A phrase that shows how certain you are, such as “we expect”; use it for forecasts, not facts."
        }
      ]
    },
    {
      "id": "pm.outside.learnfast",
      "gist": "Learn with a 30-60-90 plan: first the words, then draw the system and have an expert correct it, then contribute.",
      "title": "Learning a new field fast",
      "pre": [
        {
          kind: 'best',
          "q": "In three days you have your first meeting about grid connections, a field you do not know. You already have the project documents, but you stumble over the jargon. What is the best first step?",
          "options": [
            "Look up ten words that keep coming back in the documents",
            "Read an introduction to power grids, a chapter per evening",
            "Spend a day with a technician who makes connections",
            "Make a drawing of the grid and ask an expert about it"
          ],
          "answer": "Look up ten words that keep coming back in the documents",
          close: 'Spend a day with a technician who makes connections',
          "why": "With those ten words you can follow the first meeting and ask questions. A day with a technician is best when you know the words already; now most of it would pass you by. Drawing comes after that. A book gives you a lot this project does not need."
        }
      ],
      "parts": [
        {
          "id": "plan",
          "title": "A 30-60-90 plan",
          "teach": [
            "You don’t need to become an expert, but you need to learn fast enough to follow, ask good questions and spot nonsense. Michael Watkins (The First 90 Days, 2003) argues that new leaders should plan their learning deliberately rather than absorb it by chance.\n\nA common way is a 30-60-90 plan: what you will learn and do in your first 30, 60 and 90 days."
          ],
          "why": [
            "Learning that is planned goes to what the job needs, while learning by chance follows what is easiest to find. Three stages stop you from studying forever or from stopping once the words feel familiar."
          ],
          "simpler": [
            "Think of learning chess in stages. You begin with how the pieces move, then study how they work together, and at the end you play real games. Learning at random leaves gaps."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "words",
          "title": "Days 1–30: words",
          "teach": [
            "First 30 days: learn. Build your domain vocabulary, the ten words that keep coming back in the meetings: for a grid project maybe connection capacity, congestion, medium voltage, switchgear, protection, transformer, cable route, energising, outage, load. For each: what it is, and why it matters to the project.\n\nKeep a glossary: your own list of terms with a one-line meaning and an example."
          ],
          "why": [
            "Meetings are a stream of terms; if you cannot follow them you cannot ask good questions. A small core vocabulary, with the reason each word matters, gives you the thread quickly, and depth can follow."
          ],
          "simpler": [
            "Think of arriving in a foreign town and learning the words you hear everywhere: bread, station, ticket, how much. A small set of common words lets you follow most of what happens around you."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "model",
          "title": "Days 31–60: draw the system",
          "teach": [
            "Days 31–60: understand the system. Draw a mental model, a simple picture in your head and on paper of how the parts connect: where power comes from, through what, to which machines. Ask an expert to correct your drawing; wrong drawings teach fast.\n\nShadowing is spending time alongside an expert while they work: a day with the installer, an hour with the planner. You learn what matters to them, and they get to know you."
          ],
          "why": [
            "A drawing shows what you think the system is, and an expert’s corrections show exactly where you are wrong. Being corrected on paper is cheap and fast, while being wrong in a meeting is slow and costly."
          ],
          "simpler": [
            "Think of drawing the family tree of your new partner’s family and showing it to your partner. They point out where you mixed up cousins and uncles. A wrong tree that gets corrected teaches fast."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "contribute",
          "title": "Days 61–90: contribute",
          "model": { "id": "pm.outside.learnfast.contribute", "after": 0 },
          "teach": [
            "Days 61–90: contribute. By now you should be able to explain the project in plain words to an outsider, name the three biggest technical risks and why, and ask questions experts find useful.\n\nTest yourself: explain the system to someone outside the project in five minutes. Where you stumble is what to learn next."
          ],
          "why": [
            "Explaining to an outsider forces you to find the simple version, and the places where you stumble are the places you do not understand yet. Naming the biggest risks proves you can see what matters."
          ],
          "simpler": [
            "Think of explaining the rules of a board game you just learned to somebody who has never played. Where you stumble, you have not understood yet. When you can name the tricky parts, you really know it."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "failures",
          "title": "Failures and the key question",
          "teach": [
            "Typical failures: reading theory for weeks without talking to anyone; trying to learn everything rather than what the project needs; or stopping at day 30 because the words now sound familiar.\n\nExperts argue about depth: some say spend 10% of your time on the content throughout; others say front-load it. Either way, a sharp question to every expert in your first month: “What do new people always get wrong about this?”"
          ],
          "why": [
            "Reading alone feels like progress but brings no correction, and trying to learn everything has no stopping point. Asking experts what newcomers get wrong shows where the real traps are."
          ],
          "simpler": [
            "Think of someone who studies guitar chords from videos for weeks without playing with anybody. Asking players which mistakes beginners make shows the traps that videos leave out."
          ],
          "example": {
            "kind": "faded",
            "text": "You’ll lead the client side of an MES project at a metal parts maker in six weeks. You know Lean and the shop floor, not IT.\n\nWeek 1 you collect the words from the tender and the supplier’s proposal: MES, ERP, interface, master data, routing, work order, integration, test environment, cutover (switching from the old system to the new one), hypercare (extra support in the first weeks after go-live).",
            "ask": "How would you plan your first 90 days?",
            "reveal": "Days 1–30: a glossary of those ten words with the IT lead’s help; ask “why does this matter for us?” for each. Sit with a planner for a day to see the work orders.\n\nDays 31–60: draw the system: ERP sends work orders through the interface to the MES, the MES tracks them on the machines and sends back what was made. Have the architect correct it.\n\nDays 61–90: explain the project to the plant manager in five minutes; name the top three risks, such as master data, the interface and cutover weekend."
          },
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "What you hear in projects: “You’ll pick it up as you go.” Faster if you plan it.",
      "recall": [
        {
          "q": "You have worked on a project about the power grid for six weeks. You know the jargon by now. How the parts affect each other you do not see yet. Which activity teaches you most now?",
          "options": [
            "Growing your word list from ten to fifty technical terms",
            "Reading the contract and the tender from start to finish",
            "Presenting the top three technical risks to the board",
            "Drawing the grid yourself and having an expert mark the errors"
          ],
          "answer": "Drawing the grid yourself and having an expert mark the errors",
          "why": "You know the words by now, so you can try to draw how the parts connect. Where the expert corrects something you were wrong, and that is the fastest way to learn it. More words do not show that connection. If you present risks now, you cannot yet answer the questions."
        },
        {
          "q": "You start on a project about grid connections and make your own word list, so that you can follow the meetings. Which line helps you most with that?",
          "hint": "Think of a word you looked up and still forgot. What was missing?",
          "options": [
            "“Grid congestion: see chapter 4 of the standard.”",
            "“Grid congestion: the grid is full, so hall 3 gets no power yet.”",
            "“Grid congestion: scarcity of transport capacity at a grid level.”",
            "“Grid congestion: a problem of the grid operator.”"
          ],
          "answer": "“Grid congestion: the grid is full, so hall 3 gets no power yet.”",
          "why": "One line in plain words is quick to look up, and the example shows what it does in your project. The official description is more precise and fits in a contract. But if you do not know the field, you have to look up three more words in it."
        },
        {
          "q": "You are new on a project and draw how you think the system works. An expert goes through your drawing with a red pen. Why does that teach you more than his explanation?",
          "options": [
            "The expert sees your effort and tells you more",
            "Afterwards you have an official drawing of the system",
            "You no longer need to read the documents after that",
            "You see at once what you had misunderstood"
          ],
          "answer": "You see at once what you had misunderstood",
          "why": "You draw what you think happens. If the expert crosses something out, you see where you were wrong. If you only listen to his explanation, you may nod and not notice that you have misunderstood something. And checking a drawing costs him just a few minutes."
        },
        {
          "q": "You start a project in a field you don’t know. Which is a typical failure when learning it?",
          "options": [
            "Asking experts basic questions in the first week",
            "Drawing the system before you fully understand it",
            "Reading theory for weeks before talking to anyone",
            "Keeping a glossary that is still incomplete"
          ],
          "answer": "Reading theory for weeks before talking to anyone",
          "why": "A book contains everything, but not what matters for this project. You hear that from the people who work on it. So talk to them in the first week, and then read on with a purpose. A list or drawing that is not finished actually helps that conversation."
        },
        {
          "q": "You start on a project in a field you don’t know. Your boss asks for a 30-60-90 plan, named after your first 30, 60 and 90 days. What use is it to you?",
          "options": [
            "You can help decide on the technology after 30 days",
            "You choose beforehand what you learn in each period",
            "Your boss can see whether you learn fast enough",
            "You need not ask the experts anything after a month"
          ],
          "answer": "You choose beforehand what you learn in each period",
          "why": "There is too much to learn, so you have to choose. First the most important words and people, more later. That way you can soon follow the work. Your boss sees the plan too, but that is not your gain. You won’t become an expert in three months: you keep asking questions."
        }
      ],
      "practice": [
        {
          "q": "You start in a field you do not know. Which description goes with each term?",
          "kind": "match",
          "pairs": [
            [
              "30-60-90 plan",
              "What you will learn and do in your first 30, 60 and 90 days"
            ],
            [
              "Domain vocabulary",
              "The words that keep coming back in the meetings"
            ],
            [
              "Glossary",
              "Your own list of terms with a one-line meaning and an example"
            ],
            [
              "Shadowing",
              "Spending time alongside an expert while they work"
            ]
          ],
          "why": "With a plan you learn on purpose instead of waiting. You need the words to follow meetings, and your list lets you look them up. By shadowing you see what an expert does, including the things he forgets to tell you."
        },
        {
          "q": "You start on a project in a field you do not know. You plan what you do in the first 30, 60 and 90 days to learn it. Put the activities in order.",
          "kind": "order",
          "items": [
            "Learn the words that keep coming back in meetings",
            "Draw the system with those words and have an expert correct it",
            "Use the corrected drawing to explain the project to an outsider"
          ],
          "why": "Without the words you cannot follow the experts and so cannot draw anything. The drawing shows you what you misunderstood. If you can then explain it in five minutes to someone who knows nothing about it, you understand it yourself too."
        }
      ],
      "situation": {
        "scene": "Your manager tells you on Friday that you’ll join an automation supplier’s project on Monday as client-side project leader for a robot cell. You’ve never worked with robots. The first progress meeting is Wednesday.",
        "ask": "What do you do between Friday and Wednesday?",
        "model": "Over the weekend I’d read the proposal and contract and list the words I don’t know, probably PLC, safety PLC, gripper, cycle time, FAT, SAT, risk assessment. Monday I’d ask the client’s engineer for an hour to explain those ten words and draw the cell. Tuesday an hour at the line. Wednesday I’d go in with the five-area question set and tell them I’m new to robots and will ask basic questions.",
        "rubric": [
          "Builds a short vocabulary list from the project documents",
          "Uses an expert and the real line to learn fast",
          "Goes into the first meeting with a question set and is honest about being new"
        ],
        "pushback": {
          "lines": [
            "“The supplier will eat you alive if you say you’re new to robots.”",
            "“Shouldn’t you just let the engineer lead the first meetings?”"
          ],
          "model": "“They’ll find out in ten minutes anyway; if I say it first, I set the tone and my questions sound deliberate. And the engineer will lead the technical part, but the goal, the plan and the decisions are mine from day one. If I hand those over now, it’s hard to take them back.”",
          "rubric": [
            "Explains why openness is stronger than hiding it",
            "Gives the engineer the technical lead",
            "Keeps goal, plan and decisions from the start"
          ]
        }
      },
      "sayIt": "Lay out your 30-60-90 plan for a field you don’t know yet, in 60 seconds.",
      "terms": [
        {
          "term": "30-60-90 plan",
          "def": "A plan for what you will learn and do in your first 30, 60 and 90 days."
        },
        {
          "term": "Domain vocabulary",
          "def": "The core words of a field that keep coming back in the project; about ten to start."
        },
        {
          "term": "Glossary",
          "def": "Your own list of terms, each with a one-line meaning and an example."
        },
        {
          "term": "Mental model",
          "def": "A simple picture of how the parts of a system connect."
        },
        {
          "term": "Shadowing",
          "def": "Spending time alongside an expert while they work, to learn what matters to them."
        }
      ]
    }
  ]
};
