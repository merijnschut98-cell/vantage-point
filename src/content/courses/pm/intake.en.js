// pm.intake (English): intake, from the client’s question to a project worth doing.
export default {
  lessons: [
    {
      id: 'pm.intake.ask',
      gist: 'Clients arrive with a solution or a symptom; separate symptom, problem and goal, and look first for the cause underneath.',
      title: 'What they ask vs what they need',
      pre: [
        {
          q: 'A plant manager (the head of the whole factory) opens with: “We need a new planning tool.” What is that most likely?',
          options: [
            'A solution they have already chosen',
            'The problem the project has to act on',
            'A symptom they see on the floor daily',
            'The goal that has to become measurably different',
          ],
          answer: 'A solution they have already chosen',
          why: 'She names something to buy straight away, so she has already chosen. You don’t know yet why the planning goes wrong. Perhaps the material arrives late, and then a new tool won’t help. So first ask what she wants to solve with it.',
        },
      ],
      parts: [
        {
          id: 'layers',
          title: 'The ask and the real need',
          model: { id: 'pm.intake.ask.layers', after: 1 },
          teach: [
            'A plant manager (the boss of the whole factory) says: “We need a new planning tool.” That sounds like a problem, but it is a solution he has already chosen. Clients rarely bring a problem. They bring a solution (“a dashboard”, a screen full of numbers) or a symptom (“orders are late”).',
            'So pull three layers apart. The symptom is what they see: orders are late. The problem is the cause underneath, the thing a project can really change. The goal is what should be measurably different once it’s solved.\n\nA project on the symptom fixes nothing. A project on the solution he picked may fix the wrong thing.',
          ],
          why: [
            'A client only sees what they meet every day. The cause often sits elsewhere in the process, out of their sight, so their first words point at the most visible part.',
            'A symptom goes away for a while when you tinker with it, but the cause keeps making it again. Only a goal in numbers shows later whether something really changed.',
          ],
          simpler: [
            'Think of someone who tells the GP: I want antibiotics. He has already chosen the solution. The doctor first asks what he feels and since when, because the pill may treat the wrong thing.',
            'Think of a leaking ceiling. The wet patch is the symptom, the broken roof tile is the problem, and staying dry after the next shower is the goal. A bucket fixes the patch, not the roof.',
          ],
          ask: ['r0'],
        },
        {
          id: 'dig',
          title: 'Digging into one real case',
          teach: [
            'Questions that get underneath: “How do you notice it?”, “Since when?”, “What have you already tried?”\n\nThen ask for one recent case: “Walk me through that late order of last Tuesday.” A concrete case shows the real mechanism; a general picture mostly gives their opinion.',
          ],
          why: [
            'An opinion is a summary someone already made in their head, with all the details taken out. A concrete case forces them to tell step by step what happened, and the cause sits in those steps.',
          ],
          simpler: [
            'Think of a mechanic who asks what is wrong with your car. “It acts strange” does not help him. “Yesterday, when pulling away, I heard a tick” does. A case gives details where an opinion only gives an impression.',
          ],
          example: {
            kind: 'worked',
            text: 'At a grid operator (the company that runs the local electricity network), a team lead asks for “a better dashboard for the work orders”, the jobs planned for the field crews. You ask what he would do with it.\n\n“See which jobs are stuck.” Where do they get stuck? “Waiting for permits and materials.”\n\nHow many? He checks: 140 of 600 open orders have waited more than 4 weeks, 90 of them for materials.\n\nSymptom: orders stuck. Problem: material reservations aren’t linked to the planning. Goal: no order waits more than 4 weeks for materials.\n\nThe dashboard becomes one small part, not the project.',
          },
          ask: ['r1'],
        },
        {
          id: 'cost',
          title: 'What does doing nothing cost?',
          teach: [
            'Then size the problem: “What does it cost you per week?” and “What happens if nothing changes for a year?” The answer is the cost of inaction: what it costs the client if they leave the problem alone.\n\nThat tells you whether a project is worth it. Ask the sponsor, the manager who pays for the project and decides on it.',
          ],
          why: [
            'A project costs time and money. Only when you know what doing nothing costs can you set the two side by side. Without that number the problem stays a feeling that every department sizes differently.',
          ],
          simpler: [
            'Think of a roof that leaks. You can leave it, but every shower costs you a wet floor. Only when you know what that floor costs per year do you see whether the roofer is worth it.',
          ],
          ask: ['r3'],
        },
        {
          id: 'kpi',
          title: 'A target on a number: OEE',
          teach: [
            'Sometimes someone opens with a target on a KPI (key performance indicator: a number management steers by). For example OEE, overall equipment effectiveness: the share of planned time a machine makes good products at full speed.\n\n“From 58 to 75%” is still a wish. You do not know where the loss sits.',
            'An OEE of 58% means 42 percentage points are lost, and they go to four losses: breakdowns, changeovers (rebuilding the machine for another product), running slowly and scrap (rejected products). So ask where they go. 85% is called “world class”, but that is a trade convention, not a standard; many factories sit around 60%.',
          ],
          why: [
            'One number adds up four kinds of loss. A target therefore says how far away you are, not why. The why sits in the losses behind it.',
            'Each loss has a different cause and a different fix. Breakdowns are solved differently from changeovers. Whoever does not separate them easily tackles the wrong one.',
          ],
          simpler: [
            'Think of your bank account. “I want more in it” is a wish. Only when you see where your money goes do you know what to do. A KPI is such a total balance: it says how much, not why.',
            'Think of a hole in your budget that comes from four pots: subscriptions, groceries, eating out and petrol. You only know what to cut when you look per pot. The losses of a machine work the same way.',
          ],
          ask: ['r4'],
        },
        {
          id: 'people',
          title: 'Their solution, your question',
          teach: [
            'The people side: whoever asks often has their name tied to that solution. Do not push back. Say: “Such a planning tool may well be part of the solution. To be sure it delivers something: may I first see where the delay comes from?”',
            'Resistance sounds like “we already analysed that”. Answer: “Good, then this will be quick. Can you show me?” If they cannot show it, you also know something.\n\nIn DMAIC, the fixed five steps of an improvement project (Define, Measure, Analyse, Improve, Control), this is the first step: Define. You pin down the problem before you measure.',
          ],
          why: [
            'Someone who chose a solution has put energy, and sometimes their reputation, into it. If you push back, they defend their choice instead of thinking.',
            'A question to see something is an invitation, not an attack. If there is an analysis, you save work. If there is none, the client notices himself, without you saying it.',
          ],
          simpler: [
            'Think of a friend who has already picked out a new sofa. Tell him it is ugly and he will defend it. Ask where the old sofa falls short and he will think along.',
            'Think of a teacher who says: show me your work. The student who made it is glad to. The one who did not notices the gap himself, without anyone saying it.',
          ],
          ask: ['r2'],
        },
        {
          id: 'hypo',
          title: 'Their idea as a hypothesis',
          teach: [
            'Experts differ on how hard to push. Some say: never adopt the client’s solution before you have seen the problem. Others: a client who already picked a tool has often half diagnosed it.\n\nAn honest middle: treat their solution as a hypothesis, a hunch you check with data in a week or two.',
            'If you do not know the technology yet, say so: “I do not know your process yet, so I will ask some naive questions.” Write down their words literally; you will use them in the goal sentence later.',
          ],
          why: [
            'A hunch you are allowed to test does not cost the client their face. You take their idea seriously and let the data decide, so nobody has to win.',
            'Literal words are the client’s own. A goal sentence in their language they recognise as theirs, and then they back it sooner than a sentence in your jargon.',
          ],
          simpler: [
            'Think of a scientist with an idea. He does not shout that it is true, he sets up an experiment. If it holds, good. If not, he learned something. The client’s plan may be such an idea.',
            'Think of a new colleague who says: I do not know the department yet, may I ask some simple questions? Nobody minds that. The answers also give you the words the department itself uses.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What you hear in projects: “We don’t need a study, we need someone to just build the tool.” The study they mean is the analysis of where the problem comes from.',
      recall: [
        {
          q: 'In a first talk a manager says: “Our orders leave the building late.” What kind of statement is that?',
          options: [
            'The problem, because it says why things go wrong',
            'The goal, because it says what has to change',
            'The symptom, because it is what the customer notices',
            'The solution, because the manager has already chosen it',
          ],
          answer: 'The symptom, because it is what the customer notices',
          why: 'Late orders are what the customer notices: the symptom. Why they are late you do not know yet. That is the problem underneath, for example material that was not reserved in time. The goal is what must change in a way you can measure.',
        },
        {
          kind: 'best',
          q: 'A team lead asks for a better dashboard for the work orders. What is the best first question?',
          options: [
            '“Walk me through an order from last week that got stuck.”',
            '“What have you already tried to fix this, and what did it cost?”',
            '“Which figures should go on the dashboard?”',
            '“When does the dashboard need to be ready?”',
          ],
          answer: '“Walk me through an order from last week that got stuck.”',
          close: '“What have you already tried to fix this, and what did it cost?”',
          why: 'One order that really got stuck shows where it goes wrong. If you ask about the dashboard, you already follow his solution. Asking what they have tried is better when you know where it gets stuck, but not what failed before.',
        },
        {
          q: 'The plant manager insists on a planning tool. You have no data yet on where the delay sits. What is the best reaction?',
          options: [
            'Agree and park the analysis until the tool is in place',
            'Explain that a tool without analysis probably fixes the wrong thing',
            'Ask for a formal request with a justification before you discuss anything else',
            'Acknowledge the tool as a possible part and first see where the delay sits',
          ],
          answer: 'Acknowledge the tool as a possible part and first see where the delay sits',
          why: 'You keep his idea alive and check whether it fixes the real problem. Arguing against his solution sets his name against your analysis; agreeing may have you build the wrong thing.',
        },
        {
          q: 'A sponsor finds late orders annoying but cannot say what they cost. Why do you ask about the cost of inaction?',
          options: [
            'To work out a fair day rate for the project and defend it to procurement',
            'To know the size and weigh the problem against the effort',
            'To establish which department causes the problem',
            'To convince the sponsor that a project is needed',
          ],
          answer: 'To know the size and weigh the problem against the effort',
          why: 'If it costs €200,000 a year, a project may cost something. If it is €5,000, you had better do something else. So it may also turn out that no project is needed, and you honestly want to know that.',
        },
        {
          q: 'The OEE of a production line is 58%. So the line makes just 58% of the good products it could make. The rest is lost in four ways. Match each loss to what happens.',
          kind: 'match',
          pairs: [
            ['Breakdown', 'The machine stands still because of a defect'],
            ['Changeover', 'The machine is rebuilt for another product'],
            ['Running slowly', 'The machine runs below its full speed'],
            ['Scrap', 'Products are rejected and do not count'],
          ],
          why: 'Each loss needs a different approach. Better maintenance helps against breakdowns, better preparation against long changeovers. That is why you first find out which loss is biggest, before you choose something.',
        },
        {
          q: 'A manager says: “We need a new dashboard.” You do not know yet whether that solves his problem. Which replies take his idea seriously and also find out whether it is right? Select all that apply.',
          kind: 'all',
          options: [
            '“A dashboard may be part of it; may I first see where it gets stuck?”',
            '“That is not the problem; we start with an analysis.”',
            '“Let us check with data in a few weeks whether it helps.”',
            '“Fine, build the dashboard and we will see later.”',
          ],
          answers: ['“A dashboard may be part of it; may I first see where it gets stuck?”', '“Let us check with data in a few weeks whether it helps.”'],
          why: 'You say neither yes nor no, but check whether his idea works. An idea you still have to test is called a hypothesis. If you say no at once, he will defend himself. If you build at once, you find out afterwards whether it helped.',
        },
      ],
      situation: {
        scene: 'You’re at a metal stamping plant, where presses punch and bend sheet steel into parts. The operations manager opens with: “Our OEE is 58%, we want 75% within six months.” (OEE: the share of planned time the presses make good parts at full speed.) “Can you put an improvement team on it?”',
        ask: 'What do you ask before agreeing to anything?',
        model: '“75% would be great. Before we commit: where do the 42 points go now, roughly, between breakdowns, changeovers, speed losses and scrap? And which press line hurts your deliveries most?” Then: “What have you tried so far, and what happens if OEE stays at 58?”',
        rubric: [
          'Does not accept or reject the target straight away',
          'Asks where the loss actually sits, per loss type or per line',
          'Asks what was already tried and what doing nothing costs',
        ],
        pushback: {
          lines: [
            '“We’ve looked at this for years. We know where the losses are. I need people on the floor, not more questions.”',
            '“Six months is what I promised the board. If you start with analysis, we lose two of them.”',
          ],
          model: '“Fair, you know these presses far better than I do. Then this goes fast: show me your losses by type this week, and on Monday we put the team on the biggest loss. No months of analysis; one week, then we fix.”',
          rubric: [
            'Acknowledges his knowledge and his deadline',
            'Holds to knowing where the loss sits before choosing a fix',
            'Proposes a short step with a date',
          ],
        },
      },
      sayIt: 'Explain to a new colleague in 60 seconds the difference between symptom, problem and goal, using a late-orders example.',
      terms: [
        {
          term: 'Symptom',
          def: 'What the client sees and complains about, such as late orders.',
        },
        {
          term: 'Problem',
          def: 'In an intake: the cause underneath the symptom that a project can change. In everyday talk also: something that goes wrong.',
        },
        {
          term: 'Goal',
          def: 'What should be measurably different once the problem is solved.',
        },
        {
          term: 'Cost of inaction',
          def: 'What it costs the client if nothing changes, for example per week or per year; it sizes the problem.',
        },
        {
          term: 'OEE',
          def: 'Overall equipment effectiveness: the share of planned time a machine makes good parts at full speed.',
        },
      ],
    },
    {
      id: 'pm.intake.firsttalk',
      gist: 'Let the client talk 70 to 80% of a first meeting, paraphrase what you hear, and leave with a date for the next step.',
      title: 'The first conversation',
      pre: [
        {
          q: 'You meet a production manager for the first time, for an hour, about a possible project. You do not know his situation yet, and you want to be sure you understand him well. How much of the time do you let him speak?',
          options: [
            'About half, so it stays a conversation',
            'About three quarters, with your summary at the end',
            'About 90%, you mainly talk to close',
            'About a quarter, because you must explain the structure of the talk',
          ],
          answer: 'About three quarters, with your summary at the end',
          why: 'You come for his story, so he does most of the talking: about 70 to 80% of the time. You need the rest to ask further and to sum up. If you misunderstood something, he can correct you.',
        },
      ],
      parts: [
        {
          id: 'shape',
          title: 'One hour, four steps',
          model: { id: 'pm.intake.firsttalk.shape', after: 0 },
          teach: [
            'A first talk of an hour has four steps. Open (5 minutes): why you’re here and what you’d like to leave with. Explore (35): their story, the problem, the people. Check (10): summarise and ask what is missing. Close (10): the next step with a date.',
            'Say that shape at the start: “Today I mainly want to listen and end with a concrete next step. Is that okay?” It calms things. The client knows what is coming and that you are not there to sell.',
          ],
          why: [
            'A talk without a shape fills up with the client’s first worry. A fixed split gives their story room and leaves time at the end for an agreement.',
            'People get tense from unknown behaviour. If you say up front what will happen, the client does not have to guess and can focus on their story.',
          ],
          simpler: [
            'Think of a team meeting with an agenda. Without one, the first topic eats the whole slot and the decisions never get made. With a fixed shape, the discussion and the agreement both fit.',
            'Think of a guide who says at the entrance: first through the hall, then upstairs, and soon we are outside again. Nobody has to guess. Everyone can enjoy the tour.',
          ],
          ask: ['r4'],
        },
        {
          id: 'morepies',
          title: 'Listening with MORE PIES',
          model: { id: 'pm.intake.firsttalk.morepies', after: 1 },
          teach: [
            'MORE PIES is a listening checklist: a memory aid of eight letters. Mood: read the atmosphere. Open questions: questions you cannot answer with yes or no, like “What does an ordinary Monday look like?”. Reflecting: naming the feeling you hear, “That sounds frustrating.”',
            'Empathy: show that you understand. Paraphrasing: repeating the core in your own words, “So the biggest problem is…”. Inquiry: dig into one thing. Experience: briefly share your own experience, only to build trust. Silence: wait three beats after an answer.',
          ],
          why: [
            'Listening goes wrong by itself when you are also thinking about your next question. A list of separate moves gives you something to watch, so your attention stays with the client.',
            'After an answer the client often fills a silence themselves with something they first did not want to say. So you are not waiting for nothing: you give them room to say the most important thing.',
          ],
          simpler: [
            'Think of a pilot with a checklist. He knows the plane, but the list makes sure he forgets nothing when it is busy. MORE PIES is such a list for listening: eight things to watch, so you do not get lost in your own head.',
            'Think of a room where nobody says anything. After a few beats someone starts talking anyway, and that is often the honest part. If you wait a moment, you give the client that room. If you keep talking, you miss it.',
          ],
          ask: ['r2', 'r5'],
        },
        {
          id: 'talk',
          title: 'Summarising and leaving the silence',
          teach: [
            'People correct a wrong summary far more easily than they tell the whole story unprompted. So after a stretch of story, say the core back in your own words. If it is wrong, the client says what is right, and the real point sits in that correction. Giving it back is called paraphrasing.',
            'Aim for 70 to 80% of the talking time for the client. If you notice you have talked for two minutes straight, stop and ask a question. Juniors often fill silences out of nerves; the most important sentence often comes just after the silence.',
          ],
          why: [
            'A summary gives the client something concrete to react to. That is less work than starting from zero, and a mistake jumps out at them because they know their own story.',
            'Silences feel awkward, so a beginner talks them away. But the client keeps thinking in that silence and often says the sentence that matters afterwards. If you keep talking, that thinking stops.',
          ],
          simpler: [
            'Think of drawing a map for someone who knows the way. He sees at once what is wrong and says: no, the bridge is there. That is easier than asking him to draw a map from memory himself. A summary works like that.',
            'Think of a child who has just done something. If you stay quiet a moment, it often tells you why by itself. If you question at once, you get a short answer. A client is no different: the silence lets them go on.',
          ],
          example: {
            kind: 'worked',
            text: 'At a dairy plant you meet the production manager for an hour. Minutes 0 to 5: you state the aim.\n\n5 to 40: she describes a filling line with 6 changeovers a day (switching the line to another product) of 50 minutes each. You paraphrase: “So five hours a day go to changeovers, and that is what blocks the extra volume?”\n\nShe corrects you: “No, the cleaning is the bigger issue.” That correction is gold.\n\n40 to 50: you summarise. 50 to 60: you agree to visit the line Thursday and talk to two shift leads. The summary goes out that evening.',
          },
          ask: ['r0'],
        },
        {
          id: 'resist',
          title: 'Spotting silent resistance',
          teach: [
            'Resistance in a first talk is usually silent: short answers, “it is all in the report”, a phone lying face up on the table. Name it lightly: “I get the impression this has been looked at before. How did that go?”',
            'Often a previous consultant left a nice slide deck and nothing changed. Let them tell that story; then you know what not to repeat. Experts differ on notes on a laptop; a paper notebook feels less like an interrogation.',
          ],
          why: [
            'Someone who was asked before and then saw nothing change expects it to go that way again. Their short answers protect them from another disappointment.',
            'A client who can get their story about the last project off their chest feels heard. After that they no longer have to defend themselves, and you can work on what is needed now.',
          ],
          simpler: [
            'Think of someone who has filled in a survey three times and saw nothing happen. The fourth time he gives short answers. That is not unwillingness but expectation: nothing is going to change anyway. Name that lightly.',
            'Think of a neighbour who once had a contractor who left the job half done. Ask how that went, and he has an hour to tell. After that he listens to your plan with more trust.',
          ],
          ask: ['r1'],
        },
        {
          id: 'leave',
          title: 'What you leave with',
          model: { id: 'pm.intake.firsttalk.leave', after: 1 },
          teach: [
            'Leave with five things: the problem in their words, three names of people to talk to, which data you may see, what success is for the sponsor (the manager who pays and decides), and a date for the next step.',
            'Send an intake summary within 24 hours: one A4 with those five things. What you do not know yet goes in as an open question, not as an assumption. A sharp closing question: “When will you say in half a year: this was worth it?”',
          ],
          why: [
            'Without names, data and a date you have nothing to continue with after the talk. Each of the five is an entry ticket to the next step, so if you miss one, that step stalls.',
            'A short write-up right after the talk lets the client correct it while it is fresh. An open question honestly says what you do not know, and an assumption hides that.',
          ],
          simpler: [
            'Think of someone after a house move who needs his keys, address, customer number and appointment. If one is missing he gets stuck. The five things are like that: each gives you access to a next step.',
            'Think of a short message after a meeting: this is what we decided, this is what we do not know yet. Everyone can say at once what is wrong, and nobody later thinks a guess was a fact.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What you hear in projects: “We’ve had consultants here before. Nice slides, nothing changed.”',
      recall: [
        {
          q: 'The production manager says changeovers are the problem. You say: “So changeovers are holding back the extra volume?” He answers: “No, cleaning is the bigger problem.” What does your summary give you?',
          options: [
            'Proof that you listened well, so he trusts you',
            'A correction that shows where your picture differs from his',
            'A confirmation that your hypothesis holds, so you can move on',
            'Time to update your notes during the conversation',
          ],
          answer: 'A correction that shows where your picture differs from his',
          why: 'People correct a wrong summary far more easily than they volunteer the whole story; the real point sits in that correction. Trust and hypotheses come afterwards.',
        },
        {
          q: 'You talk to an asset manager for the first time about an improvement project. He keeps giving short answers. After fifteen minutes he says: “There was a consultant here last year too. It is all in his report.” What do you do?',
          options: [
            'Go through the report together with him, page by page',
            'Switch to yes/no questions, so that you have the facts fast',
            'Wrap up the talk and book a new moment with him',
            'Say calmly that you notice it and ask how it went last year',
          ],
          answer: 'Say calmly that you notice it and ask how it went last year',
          why: 'He has told his story before, and perhaps nothing was done with it. If you ask about that, you hear what is bothering him. The report or yes/no questions make it feel even more like an interrogation.',
        },
        {
          kind: 'best',
          q: 'You ask a client an open question. He gives a short answer and goes quiet. You notice that you want to fill the silence. What is the best reaction?',
          options: [
            'Wait a little longer; the key sentence often comes then',
            'Fill the silence with a short experience of your own',
            'Ask a new open question at once to keep the pace',
            'Paraphrase his answer so he knows you understood',
          ],
          answer: 'Wait a little longer; the key sentence often comes then',
          close: 'Paraphrase his answer so he knows you understood',
          why: 'Someone who is quiet is often still thinking. If you wait a moment, he usually goes on by himself, and often about what really matters. Summing up his answer is better when it was long or complicated and you want to know whether you understand it.',
        },
        {
          q: 'Your first talk with a client is almost over. He has told you the problem in his own words. What do you still need now to be able to move on?',
          options: [
            'A signed proposal and a first payment term',
            'A summary of the solutions the client already named',
            'Names of people to talk to and a date for the next step',
            'Agreement on the budget and the end date of the project',
          ],
          answer: 'Names of people to talk to and a date for the next step',
          why: 'In a first talk you want to understand what is going on and open the next door: a few names, access to data and a date. A proposal, a budget and an end date come later, when you know more.',
        },
        {
          q: 'Tomorrow you have an hour with a new client, for the first time. You want to hear his story and leave with an agreement. In what order do you build the talk?',
          kind: 'order',
          items: [
            'Open: say why you are there and what you want to leave with',
            'Explore: hear the story, the problem and the people',
            'Check: summarise and ask what is missing',
            'Close: agree the next step with a date',
          ],
          why: 'First you say what you came to do, then you listen the longest, then you check you got it right, and only then you agree how it goes on.',
        },
        {
          q: 'A client talks about slow deliveries. Which replies of yours are paraphrasing or reflecting? Select all that apply.',
          kind: 'all',
          options: [
            '“My previous client had the same trouble.”',
            '“So if I understand correctly, the line mostly waits for material?”',
            '“Do you have a report on that?”',
            '“That sounds quite frustrating for your team.”',
          ],
          answers: ['“So if I understand correctly, the line mostly waits for material?”', '“That sounds quite frustrating for your team.”'],
          why: 'In one sentence you repeat in your own words what he said (paraphrasing), in the other you name the feeling you hear (reflecting). That way he notices that you listen. If you start about your previous client, it is about you.',
        },
      ],
      situation: {
        scene: 'You’re in a first meeting with the asset manager of a grid operator (the person responsible for the cables and stations over their lifetime). The topic is delays in replacing MS stations: medium-voltage substations, the cabinets in neighbourhoods that bring 10,000 to 20,000 volts down to household level. After 15 minutes he says: “Honestly, I think the planners just aren’t good enough.”',
        ask: 'How do you respond in the moment?',
        model: 'Don’t agree and don’t defend the planners. Reflect and inquire: “That sounds like it has cost you a lot of frustration. What did you see happen that makes you say that?” Ask for a recent example, and later ask which planners you could talk to so you hear their side as well.',
        rubric: [
          'Neither agrees with nor argues against the blame',
          'Uses reflecting or inquiry to get a concrete example',
          'Plans to hear the other side, the planners themselves',
        ],
        pushback: {
          lines: [
            '“Come on, I’ve worked with these planners for years. You don’t need to dig, I’m telling you what the problem is.”',
            '“So you think I’m wrong? I hired you to fix the planning, not to question my people.”',
          ],
          model: '“I don’t think you’re wrong; I want to see it the way you see it. If it’s the planners, the last three late stations will show that quickly. Can we go through those together on Thursday? Then I’ll know where to start.”',
          rubric: [
            'Acknowledges his view without agreeing or arguing',
            'Keeps asking for concrete cases before a conclusion',
            'Proposes a specific next look at real cases',
          ],
        },
      },
      sayIt: 'Explain to a colleague in 60 seconds how you run a first client conversation, from opening to what you leave with.',
      terms: [
        {
          term: 'MORE PIES',
          def: 'Listening checklist: Mood, Open questions, Reflecting, Empathy, Paraphrasing, Inquiry, Experience, Silence.',
        },
        {
          term: 'Open questions',
          def: 'Questions that can’t be answered with yes or no, so the other person tells the story.',
        },
        {
          term: 'Reflecting',
          def: 'Naming the feeling you hear (“that sounds frustrating”) so the person feels heard and goes on.',
        },
        {
          term: 'Paraphrasing',
          def: 'Repeating the core of what someone said in your words so they can confirm or correct it.',
        },
        {
          term: 'Intake summary',
          def: 'One page sent within 24 hours: problem, people, data, success, next step, open questions.',
        },
      ],
    },
    {
      id: 'pm.intake.problemstatement',
      gist: 'A sharp problem statement says what, where, when and how much, with no cause, solution or culprit in it.',
      title: 'A sharp problem statement',
      pre: [
        {
          q: 'You write the problem statement for the project on line 2. Which sentence do you use?',
          options: [
            'Line 2 often misses the daily plan because the night shift operators are poorly trained',
            'Line 2 lacks a planning system that makes the daily plan feasible, so we install one before the summer peak',
            'In May line 2 missed the daily plan on 8 of 20 working days; last year it was 2 of 20',
            'Line 2 is performing badly this year and management thinks the daily plan really has to improve',
          ],
          answer: 'In May line 2 missed the daily plan on 8 of 20 working days; last year it was 2 of 20',
          why: 'Everyone can check 8 out of 20 days, and you can see that it went better last year. “Performs badly” can mean something different to everyone. And if you name the night shift or a system, nobody looks for another cause any more.',
        },
      ],
      parts: [
        {
          id: 'statement',
          title: 'What, where, when, how much',
          teach: [
            'Compare two sentences about the same factory. “The planners are not doing well.” And: “Line 2 missed the daily plan on 8 of 20 working days in May; last year it was 2.” The first is a judgement. The second anyone can check.',
            'The second is a problem statement: one or two sentences saying what goes wrong. It holds: what, where, when, how much, and compared with which standard. A standard is the level where it should be. If a factory is 15% late and the standard is 5%, it sits 10 percentage points above the standard.',
          ],
          why: [
            'A judgement cannot be checked, so the discussion about who is right starts there. With counting and a standard everyone sees the same figure, so the talk is about what to do.',
            'A standard gives the number its meaning. Without one nobody knows whether 15% is a lot or a little. The gap to the standard shows how big the problem really is.',
          ],
          simpler: [
            'Think of two messages about a train. “The railways are doing badly.” Or: “My train was late on eight of twenty days this year.” The first is a feeling, the second is a fact you can check.',
            'Think of your weight on the scale. “I am too heavy” says nothing. Only with “five kilos above what my doctor says” do you know how big it is. The standard gives the number its meaning.',
          ],
          ask: ['r1'],
        },
        {
          id: 'strict',
          title: 'No cause, solution or culprit',
          model: { id: 'pm.intake.problemstatement.strict', after: 0 },
          teach: [
            'Why so strict? As soon as a cause sits in the sentence, everyone sets out to prove that cause and nobody looks at others. Put a solution in and the project becomes “introduce the tool” instead of “make the plan”.',
            'Lean is the improvement approach that comes from Toyota’s production system. There the problem statement sits at the top of the A3 report: one sheet holding the problem, the causes and the plan. First the problem clear, only then the causes.',
          ],
          why: [
            'A sentence that already names a cause steers the investigation. People then look for proof of what is written and miss what is not. A solution in the sentence turns the project into a build job.',
            'A sheet forces you to keep the problem short and put it before the solution. Whoever cannot say what goes wrong cannot say either whether it is better later.',
          ],
          simpler: [
            'Think of a doctor who writes in the file: stomach ache from too much coffee. The outcome is already invented, and the next doctor only looks at coffee. If he writes only: stomach ache since Monday, everything stays open.',
            'Think of a repair form with a box at the top for what is broken and a box lower down for why. You fill in the first before the second, so you cannot slip in a diagnosis nobody has checked. The Toyota sheet is ordered the same way.',
          ],
          ask: ['r0'],
        },
        {
          id: 'gemba',
          title: 'Look first, then look for causes',
          teach: [
            'Before you write a problem statement, you go and look. Gemba is Japanese for “the place where it happens”: the line, the warehouse, the technician’s van. What you see and count there makes the problem statement sharp.',
            'Then you look for causes, for example with 5 Whys: at every answer you ask “why?” again until you reach something you can act on. Five is a rule of thumb, not a law. It gives one chain of possible causes, while often several play at once. So use it as a conversation technique and check every step with data.',
          ],
          why: [
            'On the floor you see what a report leaves out: detours, waiting times, agreements nobody wrote down. Counted facts from the place itself are stronger than what you have by hearsay.',
            'Each answer to “why?” leads one step earlier in the process. But processes often have more than one cause, so one chain is a guess you must test with data.',
          ],
          simpler: [
            'Think of a plumber who does not guess over the phone but comes to look. He sees the rust and the drip you never thought of. Gemba is that looking: viewing the place where it happens, instead of talking about it.',
            'Think of a child who keeps asking: why? Why does it rain? Because there are clouds. Why? You get far, but each answer is a guess until you check it. A row of why questions is a search, not proof.',
          ],
          ask: ['r3'],
        },
        {
          id: 'isisnot',
          title: 'Is/is-not: making the problem smaller',
          model: { id: 'pm.intake.problemstatement.isisnot', after: 1 },
          teach: [
            'An is/is-not analysis makes the problem smaller. You set side by side where the problem does and doesn’t occur: which line yes, which no; which shift yes, which no; since when yes, before it no.',
            'The differences are your clues: if it only happens on the night shift, you look for what is different at night. You do not have to know why yet. The method comes from Kepner and Tregoe, two management advisers from the 1960s.',
          ],
          why: [
            'A problem that happens everywhere points nowhere. A problem that happens only in one place or moment has something special there. The difference between yes and no is therefore a trail.',
            'Comparing needs no experiment, only data that often already exists. So in a few hours you know where to look, instead of starting at a random place after weeks.',
          ],
          simpler: [
            'Think of a cold that only half the office has. Whoever sees that it is only the people by the window looks at the air conditioning there. Look for what the sick share and the others do not.',
            'Think of a detective who looks only at what sets the suspect apart from the rest, not at everything. Data works like that: first see where it happens and where not, only then search for the reason.',
          ],
          example: {
            kind: 'faded',
            text: 'At a grid operator the team lead of work preparation says: “The contractors deliver poor work, we need to check them more strictly.” You count in the system: of the 220 connections completed in the first quarter, 33 needed a second visit. For contractor A that was 6 of 110, for contractor B 27 of 110. At B the repeat visits sit mostly with connections that have a second meter.',
            ask: 'Write the problem statement and say what the is/is-not analysis tells you.',
            reveal: 'Problem statement: “In Q1, 15% of completed connections (33 of 220) needed a second visit, against a standard of 5%.” Not a word about poor work or stricter checks.\n\nIs/is-not: it happens at contractor B (25%) and hardly at A (5%), and mostly with connections that have a second meter. So the question becomes: what does B do differently on those connections? Perhaps a different work instruction or a different meter type. Go along with B on two of those jobs before anyone talks about checks.',
          },
          ask: ['r2'],
        },
        {
          id: 'traps',
          title: 'Spotting hidden solutions',
          teach: [
            'A common mistake is a problem statement that quietly contains a solution: “there is no dashboard”. That says what is missing, not what goes wrong. Sharp question: “If we did everything right tomorrow, which number would be different?”',
            'Gemba, 5 Whys and is/is-not are a first look in Define. Define is the first of the five steps of DMAIC. The real cause work you do in the Analyse phase.',
          ],
          why: [
            'Whoever writes a solution as a lack (“there is no dashboard”) turns the problem around and skips the question of what goes wrong. The number that changes forces you back to the real effect.',
            'In Define you want to know quickly what the problem is, not prove why. Proof takes weeks of data and belongs to Analyse. That keeps Define short and lets the project start quickly.',
          ],
          simpler: [
            'Think of someone who says: I need a new bike. That is a solution. The real problem is that he gets to work late. The question which number changes shows it: arrival time, not cycling.',
            'Think of a first look at a floor plan before a house move. You see where the big work is, but you do not lift boxes yet. That comes later. Define is the floor plan, Analyse the real hauling.',
          ],
          ask: ['r4', 'r5'],
        },
      ],
      said: 'What you hear in projects: “The problem is simply that we don’t have a good system.” That isn’t a problem; it’s a solution in disguise.',
      recall: [
        {
          q: 'A team lead describes the problem you are going to investigate: “In May line 2 missed the daily plan on 8 of 20 working days, because of the poorly trained night shift.” What do you do with that sentence?',
          options: [
            'Nothing: it says what, where, when and how much, so it is done',
            'Delete the cause and add how many missed days are normal',
            'Add how many missed days are normal, and keep the cause',
            'Keep the cause if data confirms it',
          ],
          answer: 'Delete the cause and add how many missed days are normal',
          why: 'The investigation has yet to start. If a cause is already there, everyone sets out to prove it and nobody looks further. Even a cause that proves right later belongs to the outcome, not to the problem. With the normal number added you see how bad 8 days is.',
        },
        {
          q: 'In April 42 of 150 orders left late, 12 of them because a carrier did not show up. The standard is at most 7% late, across the orders. By how many percentage points is the factory above the standard?',
          options: [
            '28 percentage points',
            '21 percentage points',
            '13 percentage points',
            '35 percentage points',
          ],
          answer: '21 percentage points',
          why: '42 / 150 = 0.28, so 28% left late; minus the standard of 7% is 21 percentage points. The 12 carrier orders count: the problem statement says what happens, not why.',
        },
        {
          kind: 'best',
          q: 'On line 4 scrap occurs only in the night shift, and only since May. You have the scrap figures for all lines, shifts and weeks. What is the best first step to make the problem smaller?',
          options: [
            'Ask “why?” five times, starting with the scrap itself',
            'An issue tree with scrap, speed and breakdowns as branches',
            'Join line 4 for a night to see for yourself what is different',
            'Compare in those figures where it does and does not go wrong',
          ],
          answer: 'Compare in those figures where it does and does not go wrong',
          close: 'Join line 4 for a night to see for yourself what is different',
          why: 'Such a comparison is called is/is-not. What is different about the places where it goes wrong is your first clue. Joining a night shift is better when you have no figures per shift. You ask why once you know where to look.',
        },
        {
          q: 'A shift lead runs 5 Whys on a scrap problem and ends at “the operator did not follow the instruction”. He wants to put that in the problem statement. What do you say?',
          options: [
            'Five is too few; keep asking until you reach management and record that',
            'Fine: the operator is the cause the team can act on, so record it',
            'One chain of possible causes: check the steps with data and keep it out of the problem statement',
            'The method comes from the car industry and so does not really fit a scrap problem in your own factory',
          ],
          answer: 'One chain of possible causes: check the steps with data and keep it out of the problem statement',
          why: 'With 5 Whys you follow one trail, while often several causes are at play. So check in the data whether each step is right. The problem statement just says what goes wrong, otherwise nobody looks further than the operator.',
        },
        {
          q: 'A client gives you five sentences for the project plan. They should describe only the problem. Which sentences already hide a cause or a solution? Select all that apply.',
          kind: 'all',
          options: [
            '“There is no dashboard for the planners.”',
            '“Line 2 missed the daily plan on 8 of 20 working days in May.”',
            '“Scrap is high because of the night shift.”',
            '“We must check the contractors more strictly.”',
            '“In the first quarter 15% of the connections needed a second visit.”',
          ],
          answers: [
            '“There is no dashboard for the planners.”',
            '“Scrap is high because of the night shift.”',
            '“We must check the contractors more strictly.”',
          ],
          why: '“There is no dashboard” sounds like a problem, but really you are saying: buy a dashboard. If you say “because of the night shift”, the culprit is already fixed. Sentences that only count what went wrong leave open why.',
        },
        {
          q: 'Something goes wrong on a production line and you find out what is going on. Match each tool to what you do with it.',
          kind: 'match',
          pairs: [
            ['Gemba', 'Looking at the place where it happens'],
            ['5 Whys', 'Asking “why?” again at every answer'],
            ['Is/is-not', 'Setting side by side where it does and does not occur'],
            ['Problem statement', 'Writing down what, where, when and how much, with no cause'],
          ],
          why: 'On the spot you collect facts, and in the problem statement you write them down. By comparing where it does and does not go wrong, you know where to look. After that you keep asking about possible causes.',
        },
      ],
      situation: {
        scene: 'You are in week two at a packaging plant. The plant manager wants you to present the problem statement at the steering group. His draft reads: “Maintenance responds too slowly to breakdowns, which is why we miss our delivery reliability.”',
        ask: 'What do you do with his draft?',
        model: '“I see where it comes from. If we name maintenance in it, maintenance will defend itself and we stop looking for the cause. May I make it a factual sentence: delivery reliability in Q3 87% against a target of 95%, with most missed orders on line 4? What maintenance response time does in that, let the breakdown data tell us.”',
        rubric: [
          'Takes the cause and the culprit out of the sentence',
          'Makes it measurable: what, where, when, how much, against which standard',
          'Keeps his suspicion as something to check with data',
        ],
        pushback: {
          lines: [
            '“Everyone knows maintenance is too slow. Why wouldn’t we just write that down?”',
            '“A factual sentence like that is weak. The steering group wants to know what’s going on, not a number.”',
          ],
          model: '“Maybe you’re right about maintenance, and then the data will show it within two weeks. If it’s in the sentence now, the maintenance manager is on the defensive from day one and I won’t get his breakdown log. The number is why the steering group is here; we bring the cause once we’ve proven it.”',
          rubric: [
            'Takes his suspicion seriously',
            'Explains what a culprit in the sentence costs in cooperation',
            'Promises the cause with evidence and a timeframe',
          ],
        },
      },
      sayIt: 'Explain to a colleague in 60 seconds what does and doesn’t belong in a problem statement, with an example from a plant.',
      terms: [
        {
          term: 'Problem statement',
          def: 'One or two sentences on what goes wrong: what, where, when, how much and against which standard, with no cause or solution.',
        },
        {
          term: 'Gemba',
          def: 'Japanese for “the place where it happens”: going to look on the floor instead of in the meeting room.',
        },
        {
          term: '5 Whys',
          def: 'Asking “why?” again at each answer until you reach a cause you can act on.',
        },
        {
          term: 'Is/is-not analysis',
          def: 'Setting side by side where, when and with whom a problem does and doesn’t occur, to find the cause.',
        },
      ],
    },
    {
      id: 'pm.intake.issuetree',
      gist: 'Start early with a hypothesis, build a tree with no overlap and no gap, and actively look for evidence against it.',
      title: 'Working with hypotheses',
      pre: [
        {
          kind: 'best',
          q: 'A production line makes just 58% of what it could make. You have two weeks to find out why. IT needs five working days for a data request. What is the best start on day one?',
          options: [
            'Request the data of the whole year and see what stands out',
            'Ask the shift leads one by one what they think goes wrong',
            'Stand at the line for a week and note why it stops',
            'Write down three suspicions and request data to match',
          ],
          answer: 'Write down three suspicions and request data to match',
          close: 'Stand at the line for a week and note why it stops',
          why: 'You have time for two requests at most, so the first must hit the mark. With a suspicion you know what you need, and what would disprove it. Watching for a week is best when no data exists; now you would still not know after a week what to ask IT.',
        },
      ],
      parts: [
        {
          id: 'hypo',
          title: 'A hunch you can test',
          teach: [
            'Say you suspect most downtime on line 3 comes from waiting for material. That is a hypothesis: a hunch about the cause that you can test with data. You start early, right after the intake, and let the data decide.',
            'Why not investigate everything first? Investigating everything without direction takes months and produces a pile of data without a conclusion. Many consultancies instead start from a hypothesis; Ethan Rasiel describes this in The McKinsey Way. The hypotheses you write now, you test in the Analyse phase, the A of DMAIC.',
          ],
          why: [
            'Data without a question says nothing: you do not know which figures to fetch. A hunch gives direction, and you can also prove it wrong, so you always learn from it.',
            'A project has weeks, not years. Whoever picks a direction at once skips the side paths, and whoever is wrong finds out sooner.',
          ],
          simpler: [
            'Think of someone who lost his keys. He does not search the whole house but starts at yesterday’s coat. A good hunch decides where you look first, and if it is wrong, you cross that spot off.',
            'Think of a doctor who does not order all tests at once but picks a few based on the complaints. That is faster and cheaper, and if the result disappoints, he tries the next hunch.',
          ],
          ask: ['r4'],
        },
        {
          id: 'tree',
          title: 'An issue tree without overlap',
          model: { id: 'pm.intake.issuetree.tree', after: 1 },
          teach: [
            'An issue tree breaks the main question into sub-questions. “Why does line 3 reach only 58% OEE?” (the share of planned time the machine makes good products at full speed) splits into availability, speed and quality. Each splits again, for example availability into breakdowns, changeovers and waiting.',
            'The branches must be MECE (mutually exclusive, collectively exhaustive): no overlap between branches, and together they cover everything. Breakdowns and machine problems overlap, so that is a bad split. The term comes from Barbara Minto, a McKinsey adviser.',
          ],
          why: [
            'You cannot answer a big question in one go. If you chop it into pieces, each piece gets its own data question, and you can divide the work.',
            'Overlap counts the same loss twice and causes a fight over which branch it is. A gap leaves a cause out of sight, so you never find it.',
          ],
          simpler: [
            'Think of clearing a full attic with boxes. You do not label one box “stuff” but split into clothes, books, tools. Each box is a smaller job. That is how you cut a big question into sub-questions.',
            'Think of a cake cut into slices. If two slices overlap, you count a piece twice. If a slice is missing, cake is left that nobody saw. A good tree has no overlap and no gaps.',
          ],
          ask: ['r0'],
        },
        {
          id: 'pick',
          title: 'Choosing the biggest branches',
          teach: [
            'Then choose the branches that can yield the most. Often most of the loss sits in a few branches; that is called the Pareto principle (the 80/20 rule of thumb, a pattern that often holds but is no law). Add up the two biggest branches and divide by the total loss: that shows what percentage those two cover.',
          ],
          why: [
            'Loss is rarely spread evenly. Most big processes have a few weak spots that do a lot of damage, while the many small causes add up to little. So it pays to take the big ones first.',
          ],
          simpler: [
            'Think of your energy bill: a few items account for most of it. You save fastest by looking at the biggest items first, not at the small amounts. With the branches of a tree it works the same.',
          ],
          example: {
            kind: 'faded',
            text: 'At a metal stamping company the OEE is 58%, so 42 percentage points are lost. The first week of stop data shows roughly: breakdowns 18 points, changeovers 12, running slow 8, scrap 4. The operations manager is convinced that scrap is the big problem, “because that’s what customers complain about”.',
            ask: 'Which branches of your issue tree do you work out first, and how do you handle his conviction about scrap?',
            reveal: 'Breakdowns and changeovers together are 30 of the 42 points, over 70% of the loss. That is where you start, with a hypothesis and a data request per branch, for example: “Most breakdown hours sit with two presses.”\n\nYou don’t drop scrap: for the customer it weighs heavily, even if it is only 4 OEE points. Name it: “Scrap costs little capacity but a lot of customer trust. I’ll take it as a separate question, but the big capacity loss is in breakdowns and changeovers.” So his point becomes a branch, not the whole project.',
          },
          ask: ['r1'],
        },
        {
          id: 'request',
          title: 'A data request that works',
          model: { id: 'pm.intake.issuetree.request', after: 0 },
          teach: [
            'For each hypothesis you write a data request: which data, from whom, over which period, and what the outcome would be if your hunch is wrong. “Stop log line 3, 8 weeks, from the team leader; if waiting for material is under 15% of the downtime, we drop this branch.” A stop log is the list that says when and why a machine stood still.',
            'Work at the client’s pace. A data request on day one, with a name and a date, saves a week: IT often needs a few days to make an export. Also show the tree to the process owner: “Am I missing a branch?” People from the floor often see at once what is missing.',
          ],
          why: [
            'A vague request like “send the data” gives you a mountain you cannot use. With a limit set in advance you know when you are done and when your branch must be dropped.',
            'Whoever supplies data is busy with other work. A clear request with a date goes to the top of the pile, and delaying the request often costs a week of the project.',
          ],
          simpler: [
            'Think of an order at the bakery: one loaf, wholemeal, Thursday at nine. Then he knows what to do. “Just some bread” gives a mess. A data request is such an order with clear wishes.',
            'Think of someone who shows a map of the neighbourhood to the neighbours with the question: am I missing a street? They know the corners. That is how people from the floor help complete your tree, and they feel part of it.',
          ],
          ask: ['r3', 'r5'],
        },
        {
          id: 'bias',
          title: 'Staying honest about your hunch',
          teach: [
            'Working with hypotheses has a risk: confirmation bias. You mostly see what supports your hunch. Others say that exploring everything openly simply does not fit a short project. A workable middle: for each hypothesis, write down in advance what would disprove it, and actively look for that data.',
            'A sharp question for yourself after week one: “Which hypothesis have I already dropped?” If the answer is none, perhaps you are not looking honestly.',
          ],
          why: [
            'People tend to look for what confirms their hunch and skip what contradicts it. What you write down in advance is fixed, so later you cannot bend what counted as disproof.',
            'In real research some ideas die. If nothing has fallen after a week, nothing had the chance to be disproved.',
          ],
          simpler: [
            'Think of someone who is sure his favourite team is the best and only remembers the wins. Whoever says in advance: if they lose three times, I am wrong, looks more honestly. That is how you write down what would disprove your hunch.',
            'Think of a researcher who says after a week that all his ideas were right. Then he probably did not really look. An honest test lets something fall, and a list of shot-down ideas is a good sign.',
          ],
          ask: ['r2'],
        },
      ],
      said: 'What you hear in projects: “We have plenty of data, we just don’t know what it says.” Usually that means: nobody asked a question first.',
      recall: [
        {
          q: 'A line makes just 58% of what it could make: it often stands still, runs too slowly and makes scrap. A colleague divides that loss into breakdowns, machine problems and changeovers. What is wrong with that division?',
          options: [
            'The groups are not in order of size, with the largest loss at the top',
            'Breakdowns and machine problems overlap, and speed and quality are missing',
            'The groups do not say yet who at the client supplies data on them, and when',
            'Changeovers belong in the group breakdowns, since the machine stops then too',
          ],
          answer: 'Breakdowns and machine problems overlap, and speed and quality are missing',
          why: 'A breakdown is often a machine problem too, so you count it twice. For running too slowly and scrap there is no group at all. So you do not know where most of the loss sits. The order, and who at the client supplies the data, you settle once the groups are right.',
        },
        {
          q: 'Line 5 reaches 62% OEE and so loses 38 points: 14 through breakdowns, 10 through running slow, 9 through changeovers and 5 through scrap. You tackle the two biggest. About what percentage of the loss is that?',
          options: [
            '24%',
            '39%',
            '63%',
            '87%',
          ],
          answer: '63%',
          why: 'The two biggest are breakdowns and running slow: 14 + 10 = 24 points. 24 / 38 is about 63% of the loss. Divide by the total loss, not by 100 or by the 62% OEE.',
        },
        {
          q: 'A team member suspected that a line mostly stands still because it waits for material. That turns out to be 12 percent of the standstill. “You see,” he says. A colleague finds that little. What would have prevented this discussion?',
          options: [
            'Writing down beforehand which result would rule the suspicion out',
            'Asking the client beforehand which suspicion he finds strongest',
            'Requesting more weeks of data beforehand, for a certain figure',
            'Talking to the shifts beforehand, to really know the process',
          ],
          answer: 'Writing down beforehand which result would rule the suspicion out',
          why: 'If it says beforehand “below 15 percent we drop this”, 12 percent is clear. Now each of them reads in the figure what he already thought: confirmation bias. More weeks of data help when you doubt the figure itself, but that is not what they disagree about.',
        },
        {
          q: 'You think line 3 mainly stops because it waits for material. You ask IT for data. Which request tells you fastest whether you are right?',
          options: [
            '“Send an export of the whole past year, then we will not miss any data later.”',
            '“Send the breakdown data of line 3, then we will make a diagnosis from it.”',
            '“Line 3 waits for material, we think. Can you look for data to go with that?”',
            '“The line 3 stop log by Friday, please, 8 weeks. Is 15% or more waiting for material?”',
          ],
          answer: '“The line 3 stop log by Friday, please, 8 weeks. Is 15% or more waiting for material?”',
          why: 'A good request says which data, over which period and when you need it. And you know beforehand what would knock your hunch down: if less than 15% comes from material, you look elsewhere. The other requests are too broad, too vague or steer the answer.',
        },
        {
          q: 'A client does not know why his line stops so often. After the first talk you suspect it is mostly the changeovers. You have no figures yet. How do you go on? Select all that apply.',
          kind: 'all',
          options: [
            'First collect data for a few months and then pick a hunch',
            'Use this hunch now to choose which figures to ask for',
            'Keep the hunch as soon as the client says it is right',
            'Test the hunch with figures and let those decide',
          ],
          answers: ['Use this hunch now to choose which figures to ask for', 'Test the hunch with figures and let those decide'],
          why: 'With a hunch, a hypothesis, you know which figures to ask for. Without one you collect everything for months. If the client says it is right, that is no proof yet: he can be mistaken too. The figures decide.',
        },
        {
          q: 'You have a hunch why a line stops so often, and you want to check it with data. In which order do you work?',
          kind: 'order',
          items: [
            'Write down your hunch',
            'Divide the loss you suspect into groups that do not overlap',
            'Choose the groups with the most loss',
            'Request data per group, with a name and a date',
          ],
          why: 'Write down your hunch first (your hypothesis). Then divide the loss into groups: an issue tree. Choose the largest ones, and ask for data after that. That way you get what you need and do not drown in figures.',
        },
      ],
      situation: {
        scene: 'You are a junior Lean consultant in week one at a grid operator. The question: why does a new business connection take 18 weeks on average? Your manager asks you to have an issue tree and three data requests ready by Friday. The head of work preparation says: “You don’t need to draw a tree, it’s the permits.”',
        ask: 'How do you handle his claim, and what does your first draft look like?',
        model: '“That may well be. Then I want to work out permits as the first branch.” Your tree: split the 18 weeks into phases (application to design, design to permit, permit to material, execution), MECE and adding up to 18 weeks. Data request one: lead time per phase for the last 100 connections from the work order system, from the data analyst, by Wednesday. His suspicion is hypothesis number one, with what would disprove it.',
        rubric: [
          'Takes his claim as a hypothesis without adopting or rejecting it',
          'Builds a tree with branches that don’t overlap and together cover everything',
          'Writes concrete data requests with source, period and date',
        ],
        pushback: {
          lines: [
            '“I’ve been here fifteen years. I’m telling you: permits. Drawing a tree is consultant work.”',
            '“And that data in the system isn’t right anyway. It’s no use to you.”',
          ],
          model: '“Fifteen years of experience says a lot, and that’s why your suspicion is at the top. If the data confirms it, you have evidence to take to the board. On data quality: which fields do you trust? Then I’ll start with those and check ten files by hand.”',
          rubric: [
            'Acknowledges his experience and gives his suspicion a place',
            'Shows what evidence gives him personally',
            'Meets the data worry with a concrete check',
          ],
        },
      },
      sayIt: 'Explain to a colleague in 60 seconds how you reach a diagnosis in two weeks with an issue tree and hypotheses.',
      terms: [
        {
          term: 'Hypothesis',
          def: 'A suspicion about the cause that you can confirm or disprove with data.',
        },
        {
          term: 'Issue tree',
          def: 'The main question split into sub-questions, so you see where the loss can sit.',
        },
        {
          term: 'MECE',
          def: 'Mutually exclusive, collectively exhaustive: branches without overlap that together cover everything.',
        },
        {
          term: 'Data request',
          def: 'A request for data: which, from whom, over which period, by when, and what would disprove your hypothesis.',
        },
      ],
    },
    {
      id: 'pm.intake.stakeholders',
      gist: 'Map four roles: sponsor, process owner, users and blockers; whoever can make you fail is rarely on the org chart.',
      title: 'Who decides, who can stop it',
      pre: [
        {
          kind: 'best',
          q: 'A shift lead does not free up operators for the workshops and says: “interesting, let’s discuss it in the MT.” Which role fits best with what he is doing now?',
          options: [
            'Sponsor, because he decides about the people on his shift and how they use their time',
            'Process owner, because he runs the process with his shift',
            'User, because his work changes through the project',
            'Blocker, because he can slow the project without saying no',
          ],
          answer: 'Blocker, because he can slow the project without saying no',
          close: 'User, because his work changes through the project',
          why: 'What he does holds the project up: that is blocker behaviour, and resistance rarely sounds like “no”. User is also true (his work changes) and fits better if the question were whose daily work changes; one person can hold two roles.',
        },
      ],
      parts: [
        {
          id: 'roles',
          title: 'Four roles in a project',
          model: { id: 'pm.intake.stakeholders.roles', after: 1 },
          teach: [
            'Say a grid operator wants to speed up connections. Who counts? A stakeholder is anyone who has influence on the project, or is burdened or helped by it. Four roles count most.',
            'Sponsor: owns the budget and the result, and can decide. Process owner: the manager who runs the process and has to live with the change. Users: the operators, planners or technicians whose work changes. Blockers: anyone whose interest, power or time is affected, often IT, the works council (OR) or a shift leader with twenty years of service. One person can hold two roles.',
          ],
          why: [
            'A project changes the work of people who did not ask for it. Whoever touches that work or decides on it determines whether the change sticks, so you need to know them before you start.',
            'Each role can make the project succeed or stall in a different way: through money, daily work, use or silence. By naming them you see who you are missing.',
          ],
          simpler: [
            'Think of a home renovation. The owner pays, the builder builds, the neighbours get the noise and the council gives the permit. Whoever has a role can help or delay, so you want to know them all.',
            'Think of a party: who pays, who cooks, who comes and the neighbours who can complain. Each can make the party work or spoil it, in their own way. The four roles in a project are like that.',
          ],
          ask: ['r0', 'r4'],
        },
        {
          id: 'map',
          title: 'The stakeholder map',
          teach: [
            'A stakeholder map helps you choose how to deal with whom. It has two axes: influence (can they stop or speed up the project?) and interest (does their work change?). The idea is usually credited to Aubrey Mendelow.',
            'High on both: involve weekly. High influence, low interest: keep satisfied, with short updates in their terms. Low influence, high interest: keep informed and let them take part, they know the details. Low on both: keep an eye on them.\n\nDraw it on paper in a quarter of an hour after the intake and update it every month.',
          ],
          why: [
            'You have little time and attention and cannot give everyone the same. Two questions, what someone can do and how hard it hits them, sort people fast on what they need from you.',
            'Whoever can do a lot and has little to win does not want surprises. Whoever has a lot to win and can do little needs explanation and a voice. That is why the approach differs per box.',
          ],
          simpler: [
            'Think of a school. The head can decide a lot, but the playground barely touches him. The caretaker decides little, but the playground touches him every day. With the first you talk briefly and often, with the second about the details.',
            'Think of a street party. The council that can stop it gets a short, polite note. The neighbours who will hear the music get the details and are asked for ideas. People across town need nothing. The map sorts people the same way.',
          ],
          model: { id: 'pm.intake.stakeholders.map', after: 1 },
          example: {
            kind: 'worked',
            text: 'At a grid operator: a project to shorten connection lead times (the weeks from request to working connection) for small business customers. Sponsor: director of customer connections. Process owner: head of work preparation (the team that gets permits, materials and crews ready before a job). Users: 12 work planners and 40 field technicians.\n\nInfluential and quiet: the IT owner of the planning system and the regional team leads who assign crews. Your map puts the team leads at high influence and high interest, yet nobody invited them. You book three one-on-ones in week one.\n\nOne lead tells you crews get pulled to fault repairs 30% of the time. That becomes key data.',
          },
          ask: ['r1'],
        },
        {
          id: 'ask',
          title: 'Who you are still missing',
          teach: [
            'Just ask: “Who decides whether this goes ahead?”, “Who can hold it back, even without saying so out loud?” and “Who has been through a project like this before?”\n\nOn the second question you often get a smile and a name. Write that name down and talk to that person one to one this week.',
            'Check early whether the works council (OR) must be involved. Under the Works Councils Act the OR has a right of consent on a change of working hours, such as shift rosters: without its yes the decision may not go ahead. Skip that and a project can stall for months. Ask HR.',
          ],
          why: [
            'Doubt about a project is often kept quiet, because saying it out loud feels like an attack. A direct question about who could hold it back turns naming someone into an answer, not a complaint.',
            'A decision without the OR’s yes can be reversed, and that often shows only when it has already been carried out. Then you start again, with an OR that feels bypassed.',
          ],
          simpler: [
            'Think of a host who asks every guest: any allergies I should know about? Guests rarely mention them unprompted, but a direct question makes answering easy. The question about who could hold the project back works the same way.',
            'Think of a neighbour who has to sign for a new fence: without his signature it is not allowed. If you ask only once the planks are up, everything has to come down. The OR’s yes works the same way.',
          ],
          ask: ['r3'],
        },
        {
          id: 'resist',
          title: 'Recognising and discussing resistance',
          teach: [
            'Resistance rarely sounds like “no”. It looks like missed meetings, people who are not freed up, or “interesting, let us discuss it in the MT” (the management team).',
            'Do not escalate as a first step. Escalation means bringing a stuck point to someone higher who can decide. First go to the person and ask: “What would this have to look like to work for your team?” Escalate to the sponsor only when a decision is really stuck, and tell the person beforehand.\n\nIn Define, the first step of DMAIC, you make the map; until Control, the last, you keep it up.',
          ],
          why: [
            'Whoever says no gets a fight and loses something. Whoever says “interesting” or has no time keeps the peace and holds the project back without anyone being to blame.',
            'Whoever is reported over their head feels overruled and starts to resist. By asking first you give them a chance to steer, and then escalating is rarely needed.',
          ],
          simpler: [
            'Think of a colleague who says “let us talk about it later” and never comes back. He never says no, but nothing happens either. That is what resistance sounds like: friendly, postponing and hard to pin down.',
            'Think of a neighbour whose tree blocks your light. If you go to the council first, they feel betrayed and dig in. If you first ask over coffee what they would accept, a solution often turns up. Talk first, seek help after.',
          ],
          ask: ['r2'],
        },
        {
          id: 'blind',
          title: 'The org chart lies a little',
          teach: [
            'A well-known trap: the map only holds names from the org chart (the diagram of who reports to whom). The real power often sits with a planner whom everyone asks for advice, or with the union rep.',
            'Experts differ on whether to show the map to the client. Many keep a neutral version for the team and their own notes private: “little support” on a slide someone sees does damage. A sharp question to the sponsor: “Whose support do we need that we do not have yet?”',
          ],
          why: [
            'An org chart shows who is formally above whom, not who trusts whom. People ask advice from whoever knows and whom they trust, and that is not always the boss.',
            'A judgement about people on paper can reach them, and then the trust is gone. With a neutral version you can work without anyone feeling labelled as an obstacle.',
          ],
          simpler: [
            'Think of an office where the printer breaks down. The manager does not fix it but the colleague who knows everything. Whoever wants a plan to succeed must know that colleague, even if he is not at the top of the chart.',
            'Think of a note about a colleague that appears on a screen by accident. The damage is bigger than what it said. Keep your notes about people to yourself and show the team only a neutral map.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What you hear in projects: “Interesting, let’s put it on the MT agenda.” Often that means: not now, and maybe never.',
      recall: [
        {
          q: 'At a grid operator the project has to shorten connection lead times. Which of these people is the sponsor?',
          hint: 'Ask what sets a sponsor apart from others who have a stake in the project.',
          options: [
            'The head of work preparation, who runs the process daily and has to live with the change',
            'The planner who first raised the project with management',
            'The technicians’ team lead, who feels the most trouble in practice',
            'The director of customer connections, who owns the budget and the result and can decide',
          ],
          answer: 'The director of customer connections, who owns the budget and the result and can decide',
          why: 'Only the director can say: here is the money, and this is how we will do it. The head of work preparation runs the process every day and is the process owner. You also need those who suffer from it or had the idea, but they don’t decide.',
        },
        {
          q: 'An IT specialist manages the planning system. He can slow your project a lot, but almost nothing changes in his own work. How do you involve him?',
          options: [
            'Have him join the weekly work sessions',
            'Keep him satisfied with short updates in his own terms',
            'Inform him at length and let him talk about the details',
            'Follow him from a distance and respond when he asks something',
          ],
          answer: 'Keep him satisfied with short updates in his own terms',
          why: 'He has much influence but little interest in the project. You keep such people satisfied: briefly and in their own terms. Weekly work is for people with much influence and much interest, informing at length fits little influence and much interest.',
        },
        {
          q: 'A shift lead keeps not freeing up operators for the workshops. What is your first step?',
          options: [
            'Ask the sponsor to explain the importance to him',
            'Make the workshops shorter and move them to a quiet day',
            'Ask him when and how it would suit his shift',
            'Arrange with the planner that there are stand-ins for them',
          ],
          answer: 'Ask him when and how it would suit his shift',
          why: 'There is often a reason, such as too few people or a busy week. Shorter workshops or stand-ins may be the solution, but you do not know yet whether that is the cause. Ask him, and you can look for something that fits together. The sponsor comes in when you cannot work it out, and then you tell him first.',
        },
        {
          q: 'You list the people who have influence on your project. It now holds only names from the org chart. You are still missing who may cause delay later. Which question to your client gets you those names fastest?',
          options: [
            '“Who can stop this, even without saying so out loud?”',
            '“Who holds the most senior position in the org chart?”',
            '“Who approved this project in the budget?”',
            '“Who would most like to support this project?”',
          ],
          answer: '“Who can stop this, even without saying so out loud?”',
          why: 'People who can stop something are often not high on the org chart. It may be a planner, or someone the whole shift listens to. Your client usually has a name straight away. The other questions give you names you already have, or people who are already in favour.',
        },
        {
          q: 'A plant is going to plan its orders differently. In your project people have roles of their own. Which question do you put to whom?',
          kind: 'match',
          pairs: [
            ['Sponsor', '“May it go on if it costs more money?”'],
            ['Process owner', '“Will you see that it keeps working once I am gone?”'],
            ['Users', '“What do you run into now when planning?”'],
            ['Blockers', '“What do you lose if this goes ahead?”'],
          ],
          why: 'The sponsor pays and decides. The process owner will run the planning every day. Users do the work and know where it falters. A blocker loses something and can stall your project, so you talk to that person early. One person can have two roles.',
        },
        {
          q: 'Your project changes how a plant plans its work. You list the people who have influence on the project. Whom do you also put on it, even though they are not high on the org chart? Select all that apply.',
          kind: 'all',
          options: [
            'The director of the department that pays for the project',
            'The planner whom colleagues often ask for advice',
            'The intern who joins the project for a month',
            'The union representative of the shift',
          ],
          answers: ['The planner whom colleagues often ask for advice', 'The union representative of the shift'],
          why: 'If everyone asks the planner for advice, they also listen when he dislikes the project. The union representative speaks for the shift. The director is already high on the org chart, and few people listen to an intern.',
        },
      ],
      situation: {
        scene: 'You’re two weeks into a changeover project at a packaging plant: the aim is faster switching of the lines between products. The sponsor, the plant director, is enthusiastic. The maintenance manager has skipped both steering meetings (the monthly meeting where the sponsor checks progress and decides) and his technicians are “too busy” for the pilot, the small trial on one line.',
        ask: 'What do you do this week?',
        model: 'See the maintenance manager one-on-one, not in the steering meeting. “I can see your team is under pressure and this pilot takes their time. What would it need to look like to work for you?” Listen for the real issue, such as a breakdown backlog or no say in the design. Only if a decision on capacity stays blocked, ask the sponsor to decide, and tell him first.',
        rubric: [
          'Talks one-on-one with the maintenance manager before escalating',
          'Asks what it needs to work for his team and listens for the real reason',
          'Escalates only on a blocked decision, and openly',
        ],
        pushback: {
          lines: [
            '“Look, my people keep the lines running. Your pilot is nice, but if a line stops, that’s on me, not on you.”',
            '“The director wants this, fine. Nobody asked me. So don’t expect me to free up technicians.”',
          ],
          model: '“You’re right, nobody asked you, and that was a mistake on our side. You carry the risk if a line stops. So help me set up the pilot so it doesn’t: which line and which hours would cost you least? I’d like to take your answer to the next steering meeting.”',
          rubric: [
            'Acknowledges his risk and that he was left out',
            'Keeps the pilot and his part in it on the table',
            'Proposes a concrete way to let him shape it',
          ],
        },
      },
      sayIt: 'Explain to a client’s project lead in 60 seconds why you want to talk to the team leads before the kick-off, the first meeting where the project officially starts.',
      terms: [
        {
          term: 'Stakeholder',
          def: 'Anyone who affects the project or is affected by it.',
        },
        {
          term: 'Sponsor',
          def: 'Owns the budget and the result and can make decisions.',
        },
        {
          term: 'Process owner',
          def: 'The manager who runs the process day to day and lives with the change.',
        },
        {
          term: 'Stakeholder map',
          def: 'Everyone involved placed on influence and interest, to decide how to engage each.',
        },
        {
          term: 'Blocker',
          def: 'Someone who can slow or stop the project, often without saying no.',
        },
        {
          term: 'Escalation',
          def: 'Taking a blocked decision to someone higher up who can make it, openly and as a last step.',
        },
      ],
    },
    {
      id: 'pm.intake.start',
      gist: 'In the first weeks do two things at once: quick wins that come from the people and a base of data plan, roles and rhythm.',
      title: 'The first weeks',
      pre: [
        {
          q: 'You have spent a week at a pump assembly plant. What builds trust with the operators fastest?',
          options: [
            'A clear presentation of the project plan and the timeline to the shifts together',
            'Fixing a nuisance they named themselves, such as a missing wrench',
            'A kick-off by the plant manager with the goals on one slide',
            'Presenting the baseline and the roles to the team leads',
          ],
          answer: 'Fixing a nuisance they named themselves, such as a missing wrench',
          why: 'An operator who has been looking for a wrench for months notices tomorrow that something is changing. Then he also believes you when you come with something bigger. A presentation is useful, but he has seen those before.',
        },
      ],
      parts: [
        {
          id: 'twotracks',
          title: 'Quick wins and foundation',
          model: { id: 'pm.intake.start.twotracks', after: 0 },
          teach: [
            'Start with two tracks at once. A quick win is a small, visible improvement that comes from the people themselves: a missing tool, a printer that jams every shift. Foundations are the slower groundwork: the data collection plan for the baseline (you measure the baseline itself in the Measure phase), clear roles, a fixed meeting rhythm.',
            'Only quick wins becomes a show: without a baseline, the starting number you compare against later, nothing stays and you cannot show it worked. Only foundation, and people see nothing for six weeks and drop out. Rough ratio: one or two quick wins in each of the first four weeks.',
          ],
          why: [
            'A quick win shows the project is doing something, a foundation makes sure it keeps working. People believe what they see, but what you do not record disappears again.',
            'Visible gains hold the support while the slow work shows nothing yet. Without that groundwork nobody can later point at what the project changed.',
          ],
          simpler: [
            'Think of laying out a garden. Planting a few flowers shows something at once. Improving and watering the soil takes longer but makes sure it keeps growing. A quick win is the flower, the foundation is the soil.',
            'Think of losing weight. A crash diet alone gives quick results and then they are gone again. A long plan without one visible success makes you quit. You want both: a short win and a habit that lasts.',
          ],
          ask: ['r0'],
        },
        {
          id: 'kickoff',
          title: 'The kick-off and trust',
          teach: [
            'The kick-off is the meeting that officially starts the project: goal, scope (what is and is not part of the project), roles, first steps. Keep it short, about an hour, and let the sponsor say in their own words why it matters.',
            'Trust comes after that, from doing what you say. Write down every commitment, however small (“I will check that with IT”), and come back to it within a week, even if the answer is “no, and this is why”.',
          ],
          why: [
            'The team believes the sponsor because they decide and pay. If the sponsor says why the project matters themselves, that is stronger than what you tell them. A short meeting keeps that message sharp.',
            'Trust grows from a long row of small promises that were kept. One forgotten commitment is enough to make it wobble, because the other does not know what else you forget.',
          ],
          simpler: [
            'Think of the start signal of a match. The referee says briefly what will happen and the captain says why it matters. Then the game begins. A long speech before kick-off takes the tension out.',
            'Think of a neighbour who promised to look at your sink. If he does it, even when the answer is “I cannot fix this”, you trust him. A small promised step, kept, weighs more than a big promise.',
          ],
          ask: ['r4'],
        },
        {
          id: 'floor',
          title: 'Look at the floor first',
          teach: [
            'Spend the first two weeks mostly on the floor or with the shifts, not in the meeting room. Ask before you propose anything. Stand at the line during a changeover; ride along for a day with a team of technicians.',
            'What you see there beats any report: the operator who walks 40 metres for a tool, the planner who calls three people for one answer. Write down times and counts, not just impressions. That also lets you work out what a small problem costs per year: minutes per day times days per year, divided by 60, is hours.',
          ],
          why: [
            'A report leaves out what people do by habit and no longer see: detours, waiting, workarounds. On the floor you see it happen, and people see that you want to know.',
            'A number is hard to ignore, an impression is not. Times and counts also show how often something happens, which makes a small problem that returns every day big.',
          ],
          simpler: [
            'Think of a restaurant critic who does not read the menu but walks through the kitchen. He sees what really happens and the cooks see that he wants to know. A day on the floor works like that.',
            'Think of a dripping tap. One drop is nothing, but whoever counts the drops per hour soon arrives at a bucket per week. A number makes a small recurring problem look big.',
          ],
          example: {
            kind: 'worked',
            text: 'Week 1 at a pump assembly plant. You spend two days on the line and one with planning.\n\nOperators mention that the torque wrench (a wrench that tightens bolts to an exact force) is missing on second shift, costing about 20 minutes a shift. You raise it with the team lead; a second wrench arrives Wednesday for 400 euros. Meanwhile you set up a two-week stop log for the baseline and agree Tuesday 9:00 as the weekly check with the production manager.\n\nBy week 3 operators bring you problems without being asked. That’s your signal the trust is there.',
          },
          ask: ['r2'],
        },
        {
          id: 'rhythm',
          title: 'The meeting rhythm',
          teach: [
            'Set the meeting rhythm early: fixed meetings with a fixed agenda. A weekly 30-minute check with the process owner (the manager who runs the process), a short stand-up with the team (a quarter of an hour, standing: what is done, what is stuck), and a monthly steering group: the meeting where the sponsor checks progress and takes decisions.',
            'Fixed day, fixed time, fixed agenda: progress on the goal, what is stuck, which decisions are needed. That way you see problems in week three, not in month four.',
          ],
          why: [
            'Three meetings with three circles each give their own feedback: short lines for the team, the manager for the process and the sponsor for decisions. So nothing stays invisible for long.',
            'A fixed agenda makes the first ten minutes useful, because everyone knows what comes. A fixed moment stops it from slipping when it gets busy, and a problem then stays small.',
          ],
          simpler: [
            'Think of a family with three fixed moments: breakfast for what today brings, the week plan on Sunday and a monthly talk about money. Each moment has its own subject. So you see small things fast, and big decisions do not come out of the blue.',
            'Think of the service of your car: fixed moment, fixed list. You see a wearing tyre in week three, not after it blows. A fixed agenda in a project does the same with small problems.',
          ],
          ask: ['r3', 'r5'],
        },
        {
          id: 'resist',
          title: 'Resistance in the first weeks',
          teach: [
            'Resistance in weeks 1 to 4 sounds like “we tried this in 2019 too” or “you do not know our process”. Both are often true. Answer: “Right, I do not know it like you do. What went wrong in 2019?” That history tells you what to avoid.',
            'A well-known trap: the consultant chases so many quick wins that the baseline never gets measured. Sharp check in week 4: “Do we know the starting number yet?”',
          ],
          why: [
            'Someone who has seen such a project end in nothing tests you first. If you agree with him and ask further, he becomes a source of lessons instead of an opponent.',
            'Quick wins bring applause and a baseline does not, so the pull is strong. But without a starting number you cannot show later what the project delivered.',
          ],
          simpler: [
            'Think of a new neighbour who hears that a playground was placed here once and removed after a year. If you say he is right and ask what went wrong, you get a lesson. If you defend your plan, you get an opponent.',
            'Think of someone who loses weight but never wrote down his starting weight. After three months he feels better, but nobody can prove how much. Quick wins without a starting number work like that.',
          ],
          ask: ['r1'],
        },
      ],
      said: 'What you hear in projects: “Nice that you’re here. Let’s see if you’re still here in three months.”',
      recall: [
        {
          q: 'In four weeks a consultant has made three quick improvements, and the sponsor is happy. But nothing has been measured yet, no tasks have been divided and there is no regular meeting. What is the risk?',
          options: [
            'The improvements turn out more expensive than the sponsor expects, because double work is needed later',
            'The operators lose interest because they see nothing happening for weeks',
            'The result does not last and nobody can later show that it worked',
            'The sponsor then no longer wants measurements and agreements, because he already sees results',
          ],
          answer: 'The result does not last and nobody can later show that it worked',
          why: 'Without a measurement you cannot prove that things got better. And if nobody keeps track, everyone is back to the old way of working after a few weeks. Operators lose interest when you do nothing but measure and meet, and they see nothing improve.',
        },
        {
          q: 'An operator says: “We tried this in 2019 too and it failed.” What is the best answer?',
          options: [
            '“This time it is different: we now have a sponsor and a kick-off.”',
            '“That was before my time, so I can’t say much about it.”',
            '“Let’s look at the future rather than back in time.”',
            '“Right, I don’t know it as you do. What went wrong in 2019?”',
          ],
          answer: '“Right, I don’t know it as you do. What went wrong in 2019?”',
          why: 'He was there and you weren’t, so he knows why it went wrong then. Perhaps you can avoid the same mistake. If you say it is different now, he thinks: that is what they said in 2019 too.',
        },
        {
          q: 'The label printer on the night shift jams and costs 18 minutes per shift; the other two shifts have a good one. The line runs 5 days a week, 40 working weeks a year. How many hours a year are lost?',
          options: [
            '84 hours',
            '180 hours',
            '60 hours',
            '3,600 hours',
          ],
          answer: '60 hours',
          why: '18 minutes × 5 days × 40 weeks = 3,600 minutes; divided by 60 that is 60 hours a year. Only the night shift loses the time, and you count the 5 working days.',
        },
        {
          q: 'The weekly check with the process owner overruns and nobody remembers why it exists. What do you fix first?',
          options: [
            'A fixed day and time with a fixed agenda: progress, what is stuck, which decisions are needed',
            'Increase the number of attendees so there are more opinions on the table and nobody feels left out',
            'A new slide deck for the weekly check so it looks professional to the sponsor',
            'Drop the meeting in weeks without a problem, so it does not become tedious',
          ],
          answer: 'A fixed day and time with a fixed agenda: progress, what is stuck, which decisions are needed',
          why: 'With a fixed time and agenda he hears every week what is stuck, and you can act before it gets big. If you skip the quiet weeks, you hear about problems late. More people or slides make the meeting longer, not clearer.',
        },
        {
          q: 'You have been at a new client for two weeks. An operator asks for an extra lamp at his machine, and you promise to ask. How do you win his trust? Select all that apply.',
          kind: 'all',
          options: [
            'Save it for your first presentation to the client',
            'Write it down at once, even if it is something small',
            'Come back to it once he asks about it himself',
            'Come back within a week, even if the answer is no',
          ],
          answers: ['Write it down at once, even if it is something small', 'Come back within a week, even if the answer is no'],
          why: 'If you write it down, you don’t forget it. And if you come back with “it won’t work, there is no money”, he knows you really asked. If he hears nothing, or has to chase it himself, he will never ask you anything again.',
        },
        {
          q: 'You start a project and plan three regular meetings: with the process owner, with your team and with the sponsor. You explain to your team what each meeting is for. What belongs together?',
          kind: 'match',
          pairs: [
            ['Weekly check', 'Thirty minutes with the process owner'],
            ['Stand-up', 'A quarter of an hour standing: what is done, what is stuck'],
            ['Steering group', 'Monthly: the sponsor checks progress and decides'],
          ],
          why: 'The process owner wants to know how his process is doing, the team what is in the way today and the sponsor what he has to decide. If you do that in one meeting, everyone sits there for nothing part of the time.',
        },
      ],
      situation: {
        scene: 'You’re in week 2 at a grid operator’s regional depot. The field technicians are polite but say little. A senior technician mentions, almost in passing, that the van stock list (the standard set of parts each van should carry) hasn’t been updated in a year, so they often drive back to the warehouse.',
        ask: 'What do you do with this?',
        model: 'Treat it as both a quick win and a data point. “How often does that happen in a week? Who could update the list?” Then make sure it gets fixed within days, give him the credit openly when it is, and note the extra trips as a possible measure for the main goal.',
        rubric: [
          'Asks a follow-up to make it concrete: how often, who can fix it',
          'Gets it fixed quickly and gives the technician the credit',
          'Links it back to the baseline or the main goal',
        ],
        pushback: {
          lines: [
            '“The van stock list? That’s not what you’re here for. Stick to the planning project.”',
            '“And honestly, the guys complain about everything. If we chase every comment, nothing gets done.”',
          ],
          model: '“Fair, it’s not in the scope. But trips back to the warehouse cost planned hours, and that is my project. Let me check it quickly: I’ll ask three technicians to note their warehouse trips this week. If it’s small, I drop it. If it’s big, you decide.”',
          rubric: [
            'Acknowledges the scope and his worry',
            'Links the remark to the project’s own goal',
            'Proposes a small, quick check and leaves the decision with him',
          ],
        },
      },
      sayIt: 'Explain to the process owner in 60 seconds why you’ll spend most of your first two weeks on the floor.',
      terms: [
        {
          term: 'Quick win',
          def: 'A small, visible fix raised by the people themselves, done within days.',
        },
        {
          term: 'Foundations',
          def: 'The slower groundwork: data plan for the baseline, roles and rhythm that make results last.',
        },
        {
          term: 'Kick-off',
          def: 'The meeting where the project officially starts: goal, scope, roles and first steps.',
        },
        {
          term: 'Steering group',
          def: 'The regular meeting, often monthly, where the sponsor checks progress and takes decisions.',
        },
        {
          term: 'Rhythm',
          def: 'Fixed meetings with a fixed agenda, weekly with the owner and monthly with the sponsor.',
        },
      ],
    },
    {
      id: 'pm.intake.contracting',
      gist: 'Contracting is more than signing: both sides say what they want and what they bring, because the client owns the change.',
      title: 'Agreements with the sponsor',
      pre: [
        {
          q: '“My people are fully booked, you do the work,” says the production manager. You know how to handle a change like this. He is the boss of the people who will have to work differently. How is the responsibility for the change best divided?',
          options: [
            'Client and consultant, half each, with their own part',
            'Mainly the client, because it is his organisation',
            'Mainly the consultant, because he is paid to solve it',
            'The steering group, because it decides on the project',
          ],
          answer: 'Client and consultant, half each, with their own part',
          why: 'You are responsible for good advice and your own work, he for what changes among his people. Consultant Peter Block calls that fifty-fifty. If one side does it all, it collapses once you have left, or never gets going.',
        },
      ],
      parts: [
        {
          id: 'meaning',
          title: 'Contracting is more than signing',
          teach: [
            'Contracting is more than signing the quote. Peter Block (Flawless Consulting, first edition 1981) means by it: agreeing together what you will do, what each brings and how you will work together. It is about the content and about the relationship.',
            'It happens in a conversation with the sponsor, not just on paper. You hold that contracting meeting at the start, but you keep coming back to it later.',
          ],
          why: [
            'A paper contract records what is delivered, but not what each person does when it gets difficult. That sits in the relationship, and you build it by talking about it.',
            'Circumstances change, people rotate, goals shift. An agreement made once is soon out of date, so the conversations go on as long as the project runs.',
          ],
          simpler: [
            'Think of moving in together. On paper is what you legally agree, but who does the dishes and how you handle a quarrel you talk through. A contract with a client is likewise more than the paper.',
            'Think of a route description you adjust on the way when a road turns out to be closed. You agree at the start where you are going, and you keep talking as the landscape changes.',
          ],
          ask: ['r4'],
        },
        {
          id: 'wants',
          title: 'Wants and offers',
          model: { id: 'pm.intake.contracting.wants', after: 1 },
          teach: [
            'The core is wants and offers. You say what you need from the client: “Two operators four hours a week, access to the stop data, and an hour every two weeks with you.” And what you offer: “A diagnosis in four weeks, and every Friday an update of half a page.”',
            'Then you ask the sponsor the same: “What do you want from me? How do you want me to work with you?” That way it is not an order but an agreement. Make your wants concrete in hours of the client: people times hours per week times weeks, plus separate meetings.',
          ],
          why: [
            'A client who only places an order does not feel they own the result. When you both say what you need and offer, there is an agreement both sides stand behind.',
            'Only your wants sound like demands. If you also ask what they want, you depend on each other, and people keep to an agreement they helped build.',
          ],
          simpler: [
            'Think of two people moving house together. One says: I carry the boxes and you drive the van. That is an agreement. If one says: you do everything, it is an order.',
            'Think of a first meeting with a new training partner. You say what you expect of him, but also ask: what do you want from me? That creates a routine both keep to, not a one-sided schedule.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'half',
          title: 'Fifty-fifty responsibility',
          teach: [
            'Block holds that responsibility is fifty-fifty: the client owns their organisation and the change, the consultant owns their part of the work. If a consultant takes everything on themselves, nothing changes once they leave.',
            'Say it out loud: “I can analyse and guide, but your people make the change. That is why I ask for their time.” A sponsor who does not want that tells you something important about the project.',
          ],
          why: [
            'Change only stays when the people who work with it every day carry it themselves. A consultant is temporary, so what they do alone falls away once they leave.',
            'People’s time is what a client really pays. Whoever will not give it says this project is not that important, and you would rather know that in week one than in week six.',
          ],
          simpler: [
            'Think of a personal trainer. He can write your schedule and give instructions, but he cannot do the exercises for you. Once he is gone, only what you did yourself remains.',
            'Think of someone who says the house must be tidied but will not help. Then it is mostly your wish, not his problem. If a sponsor refuses time from their people, that shows how important they really find the project.',
          ],
          example: {
            kind: 'faded',
            text: 'At a dairy plant you start a project to shorten changeover time on the filling line. The proposal says: “The client provides a core team.” In the first conversation the production manager says: “My people are fully booked, so you do the groundwork and they’ll look at it at the end.” You have eight weeks.',
            ask: 'Which wants and offers do you bring, and what do you say about his suggestion?',
            reveal: 'First name what is happening: “If I do the groundwork alone, you get a report on your changeovers written by someone who has never done one.” Then your wants, concretely: 2 operators × 4 hours a week × 8 weeks = 64 hours, plus the shift leader at three workshops.\n\nYour offer: “I’ll plan everything around changeovers that happen anyway, so no extra downtime, and a half-page update every Friday.” And ask: “What do you need from me to free up those hours?” If it truly can’t be done, recontract: smaller scope or a later start.',
          },
          ask: ['r3'],
        },
        {
          id: 'hard',
          title: 'Hard things up front, and recontracting',
          teach: [
            'Discuss the awkward things up front too: what do we do if an agreement isn’t kept? Who may I call if I get stuck? How do you want to hear bad news? That feels uncomfortable in week one, but in week six it is too late.',
            'If circumstances change, recontracting is normal: making the agreements again. “We agreed two operators; it has become zero. Let us look at what that means for the goal and the date.”',
          ],
          why: [
            'In week six there is already friction and every question feels like an accusation. Up front there is still goodwill, so you can agree in a businesslike way what happens when there is a problem.',
            'An agreement that no longer fits but stays in place breeds hidden irritation. Making it again makes the problem discussable and stops goal and date from becoming quietly unreachable.',
          ],
          simpler: [
            'Think of two flatmates who agree when moving in what happens if someone pays the rent late. On day one that is easy, on the day it happens it is much harder. So talk beforehand about what may become uncomfortable.',
            'Think of a travel plan in which the train is cancelled. You do not keep following the old schedule, you agree a new route. Recontracting is that: adjusting the agreements to what really happens.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'limits',
          title: 'Who contracts, and the regret question',
          teach: [
            'Where experts disagree: in large firms a partner (the most senior adviser of the firm) arranges the contract, and a junior “just does the work”. Block would say every consultant contracts with their own contact, even inside a larger contract.',
            'A middle road: discuss your wants and offers with your own manager and with your daily contact. A sharp question at the end of the contracting meeting: “What would make you regret this agreement in three months?”',
          ],
          why: [
            'The partner knows the sponsor, the junior knows the work and the people. If only the partner agrees, nobody who does the work knows what was promised, and the person doing it feels no commitment to it.',
            'A question about regret brings up a quiet worry nobody would name at signing. Then you can discuss it now instead of in month three.',
          ],
          simpler: [
            'Think of a salesman who promises something the technician has to deliver. If the technician knows nothing about it, he feels no commitment. Whoever does the work must have made the agreement or at least know it.',
            'Think of the question when closing a purchase: what would make you regret this in a year? Then the hesitation nobody voiced comes onto the table, while you can still do something about it.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What you hear in projects: “You’re the experts, so you tell us.” Sounds like trust, but often means: we’re not taking part.',
      recall: [
        {
          q: 'You make agreements with the sponsor about a project. You have said what you need (two operators, four hours a week) and what you deliver (a diagnosis in four weeks). What do you do next?',
          options: [
            'Have the agreements signed and send off the contract',
            'Ask what he wants from you and how he wants to work',
            'Leave it at this and put your offer in the proposal',
            'Limit your wishes to what he will surely agree to',
          ],
          answer: 'Ask what he wants from you and how he wants to work',
          why: 'A good agreement goes both ways: the sponsor also says what he expects from you. Consultant Peter Block calls that contracting. If you skip this, it is an order and not an agreement.',
        },
        {
          q: 'You ask for 3 operators for 3 hours a week, for 10 weeks, plus the shift lead at 4 workshops of 2 hours each. You yourself spend 6 hours a week on it. How many hours of the client’s people do you ask for in total?',
          options: [
            '158 hours',
            '90 hours',
            '38 hours',
            '98 hours',
          ],
          answer: '98 hours',
          why: '3 operators × 3 hours × 10 weeks = 90 hours, plus 4 workshops × 2 hours = 8 hours for the shift lead: 98 hours. Your own 6 hours a week are not the client’s hours.',
        },
        {
          q: 'You had agreed two operators, but after week 3 there are none. The sponsor says the project must simply carry on. What do you do?',
          options: [
            'Do the analysis yourself, without operators, and say nothing',
            'Wait for next month’s steering group and raise it there as an agenda item',
            'Keep the end date and point out the promise of operators was his',
            'Recontract: discuss what zero operators means for goal and date',
          ],
          answer: 'Recontract: discuss what zero operators means for goal and date',
          why: 'Without operators the diagnosis won’t be done in time, so the old agreement no longer holds. Let the sponsor choose: free up people again, look into less or finish later. If you only point out his mistake, you still have nobody.',
        },
        {
          q: 'A fellow consultant says: “I’ll just take it all on myself, then the client doesn’t need to do anything.” Which risk do you name?',
          options: [
            'What the consultant changes by himself disappears when he leaves',
            'The consultant loses his independence and can no longer contradict the sponsor',
            'The consultant then carries the full legal liability',
            'The project takes longer because the consultant has to do everything himself',
          ],
          answer: 'What the consultant changes by himself disappears when he leaves',
          why: 'The client’s people then have not done it themselves. They do not really know why it has to change and who keeps it up. Once the consultant has left, they go back to how it was. That is why the client always does part of the work.',
        },
        {
          q: 'At the start of a project you do “contracting” with the sponsor, as consultant Peter Block calls it. What do you do in that talk? Select all that apply.',
          kind: 'all',
          options: [
            'You have the sponsor sign your quote',
            'You agree what you will do and what both sides bring',
            'You record it once and do not come back to it',
            'You agree how you will work together',
          ],
          answers: ['You agree what you will do and what both sides bring', 'You agree how you will work together'],
          why: 'Contracting is about the work and about the cooperation, and you come back to it later when something changes. A quote with a signature settles the price, not how you deal with each other.',
        },
        {
          q: 'You are a junior at a large consultancy. A partner, one of the owners, has sold a project that you will do. How do you make sure there are good agreements with the client about your work? Select all that apply.',
          kind: 'all',
          options: [
            'You make them yourself with the person at the client you will work with',
            'As the junior you arrange the whole contract with the client, price included',
            'If you cannot do that yourself, you discuss them with your manager and that person',
            'You leave it to the partner; you do not need to know about it',
          ],
          answers: [
            'You make them yourself with the person at the client you will work with',
            'If you cannot do that yourself, you discuss them with your manager and that person',
          ],
          why: 'People who say themselves what they need and what they deliver also feel bound by that agreement. That is how consultant Peter Block sees it. In a large firm it is not always possible, and then it goes through your manager. The price and the contract are for the partner.',
        },
      ],
      practice: [
        {
          q: 'You are going to agree with the sponsor how you will do a project together. You start with what you need from him. Put the steps of that talk in the right order.',
          kind: 'order',
          items: [
            'Say what you need from the client',
            'Say what you give in return for that',
            'Ask what else the sponsor wants from you',
            'Discuss what happens if someone does not keep these agreements',
          ],
          why: 'If you first put down your own request and offer, the sponsor has something to respond to. Then it is his turn, because an agreement comes from two sides. Once it is all on the table, you can discuss what happens if things go wrong.',
        },
      ],
      situation: {
        scene: 'You have just started as a junior Lean consultant at a pump factory. Your first meeting with the sponsor, the operations director, lasts half an hour. He says: “Good to have you. I’m busy, so email me when it’s done.”',
        ask: 'What do you discuss in that half hour?',
        model: '“Thanks. I’ll keep it short and agree three things. What I need: half an hour every two weeks with you, and the team leads getting time. What I offer: five lines every Friday on progress and what’s stuck. And what do you want from me? How do you want to hear bad news?” Close with: “May I call you when something needs your decision?”',
        rubric: [
          'Brings concrete wants, including his time and that of his people',
          'Offers something concrete in return that fits how busy he is',
          'Asks for his wants and agrees how bad news travels',
        ],
        pushback: {
          lines: [
            '“Half an hour every two weeks? I hired you so I wouldn’t have to spend time on this.”',
            '“The team leads are fully booked. Work with what you have.”',
          ],
          model: '“I understand, and I’ll be sparing with your time. The half hour is for decisions only you can take; without it things sit still and you pay me to wait. For the team leads: what if I ask for one hour a week, around their regular meeting? Then we check after four weeks whether it’s enough.”',
          rubric: ['Acknowledges how busy he is', 'Explains what his time gives him personally', 'Proposes a smaller, concrete ask with a review point'],
        },
      },
      sayIt: 'Explain to a colleague in 60 seconds what contracting is according to Block and why you also state your own wants.',
      terms: [
        {
          term: 'Contracting',
          def: 'Agreeing together what you will do, what each side brings and how you work together; content and relationship.',
        },
        {
          term: 'Wants and offers',
          def: 'What you need from the client and what you offer, and the same from his side.',
        },
        {
          term: 'Fifty-fifty',
          def: 'Block: client and consultant are each half responsible for the success of the assignment.',
        },
        {
          term: 'Recontracting',
          def: 'Making the agreements again when circumstances change.',
        },
      ],
    },
    {
      id: 'pm.intake.coalition',
      gist: 'A sponsor alone is not enough: build a coalition with power, expertise and trust on the floor, and involve the works council in time.',
      title: 'Building a coalition',
      pre: [
        {
          q: 'A project changes the shift schedule in a Dutch factory with 200 people. The collective agreement does not regulate the schedules. What must happen according to the law?',
          options: [
            'Nothing: schedules are the employer’s business',
            'The works council must consent to the change',
            'The trade union must co-sign the new schedules',
            'Employees must give personal consent to the new schedule',
          ],
          answer: 'The works council must consent to the change',
          why: 'A change of working and rest times falls under the works council’s right of consent (WOR art. 27), unless the collective agreement already regulates it. Skip it and a project can stall for months.',
        },
      ],
      parts: [
        {
          id: 'core',
          title: 'A sponsor is not enough',
          model: { id: 'pm.intake.coalition.core', after: 1 },
          teach: [
            'A sponsor alone is too little for a change that touches several departments. John Kotter (Leading Change, 1996) makes forming a guiding coalition the second of his eight steps: a small group with enough position, knowledge and credibility to carry the change.',
            'In a factory that is for example the plant manager, the manager of the technical department, a respected shift leader and someone from planning. Together they cover power, expertise and the floor.',
          ],
          why: [
            'A sponsor can decide, but cannot be everywhere at once. A change concerns the work of many departments, so you need people who are heard in every circle and pass on what is really going on.',
            'Each kind of influence works on a different audience: power makes sure a decision is taken, expertise that it is right, the floor that people follow it. If one is missing, that part of the organisation stays behind.',
          ],
          simpler: [
            'Think of a neighbourhood campaign for a zebra crossing. One alderman is too little. You need someone with influence, someone who knows the traffic and a resident who brings the rest along. Together they can carry it.',
            'Think of a building team: the client decides, the structural engineer knows what is possible, the site manager knows the building site. If one drops out, it goes wrong. A coalition covers those three sides.',
          ],
          ask: ['r0'],
        },
        {
          id: 'informal',
          title: 'The informal network',
          model: { id: 'pm.intake.coalition.informal', after: 1 },
          teach: [
            'Look beyond the org chart. There is also an informal network: who goes to whom for advice, who trusts whom and whose opinion the shift follows. Ask on the floor: “Whom do you go to when something really does not work?” The same two or three names keep coming back.',
            'You bring those people in early. An operator with twenty years of service who thinks along convinces his colleagues faster than any presentation by the management.',
          ],
          why: [
            'People seek advice from whoever knows and whom they trust. That runs along friendship and experience, not along job titles, so a question about whom they approach shows the real network.',
            'A colleague you have worked with for years, you believe sooner than a message from above. He has seen what works and what does not, and his judgement carries further than a presentation.',
          ],
          simpler: [
            'Think of a village where everyone knows the mayor, but people go to the baker for advice. Ask where people really go when something is wrong, and you find the baker.',
            'Think of a friend’s review of a restaurant. You believe him sooner than an advert. In a factory it works that way: an experienced colleague who thinks along convinces more than a management presentation.',
          ],
          ask: ['r2'],
        },
        {
          id: 'or',
          title: 'Involving the OR in time',
          teach: [
            'In the Netherlands a company with 50 or more people must have a works council (OR), which often belongs in your coalition. The WOR (Works Councils Act) gives it a right of advice on, for example, a major change to the organisation (art. 25), and a right of consent on working and rest hours (art. 27), unless the collective agreement settles them.',
            'Ask for advice while it can still have real influence on the decision (art. 25, para. 2). If not, the OR can appeal to the Enterprise Chamber in Amsterdam (art. 26).',
          ],
          why: [
            'The law wants the OR to join in before a decision is fixed, otherwise its opinion is a formality. That is why advice must come in time, and shift rosters need a yes, because they hit people’s lives directly.',
            'Advice after the decision can change nothing, and then the OR feels bypassed. The appeal to the Enterprise Chamber gives it a way to correct that, with months of delay as a result.',
          ],
          simpler: [
            'Think of a neighbourhood committee that may advise on a new street and must say yes to the parking hours. The advice counts if you ask early. The yes has to be there, otherwise it is not allowed.',
            'Think of someone you ask for an opinion after the paint is already on the wall. His opinion can change nothing and feels like a sham. If you ask beforehand, he can still adjust things and feels heard.',
          ],
          example: {
            kind: 'faded',
            text: 'At a food plant the packaging department has to go from three shifts to two, with longer shifts, to bundle changeovers. The plant manager is sponsor. The packaging manager has doubts, the works council knows nothing yet, and a shift leader with 25 years’ service says on the floor: “They’ve tried this before.” The plant manager wants the decision in the management team in three weeks.',
            ask: 'Whom do you take into the coalition, in what order do you talk to them, and what do you say about the three-week timeline?',
            reveal: 'Coalition: plant manager, packaging manager, the experienced shift leader and someone from planning. Talk to the packaging manager and the shift leader one-to-one first: what went wrong last time?\n\nThe roster change falls under working and rest times, so the works council must consent (WOR art. 27), unless the collective agreement already settles it; ask HR. Say to the plant manager: “Three weeks to a management decision can work, but as a proposed decision. Let’s brief the works council informally this week, so it thinks along instead of blocking afterwards.” A few extra weeks now prevents months of delay later.',
          },
          ask: ['r1', 'r5'],
        },
        {
          id: 'approach',
          title: 'One to one first',
          teach: [
            'How do you go about it? Talk to everyone one to one first, before they sit at one table: what is their interest, what is their worry? Decisions in a meeting are usually prepared in the corridors beforehand.',
            'Then set up the first joint moment, for example a gemba walk (going to look together on the floor) and a talk about the figures. If everyone sees the same problem, agreeing on the approach gets much easier.',
          ],
          why: [
            'In a group someone chooses their words for the audience. One to one they can say their real worry. And whoever already knows their standpoint can defend or adjust it in the meeting, prepared.',
            'People who see the same problem with their own eyes do not have to convince each other of it. Then the talk is about what to do, instead of about who is right.',
          ],
          simpler: [
            'Think of a wedding where you discuss the menu. If you talk to the guests one by one, you hear who eats no meat. In a group nobody says it. That is how people say in private what really concerns them.',
            'Think of a family that looks together at a broken bike. They do not need to argue whether it is broken: they see it. Then it is about who repairs it. A joint walk on the floor does that for a problem.',
          ],
          ask: ['r3'],
        },
        {
          id: 'debate',
          title: 'Criticism and the key question',
          teach: [
            'Where experts disagree: some find building a coalition political fuss and want to let the content speak. Others say good content without support almost never lands. Kotter’s step model is also criticised as too linear; in practice you run through the steps in a jumble.',
            'Sharp question to the sponsor: “If you are away for three months, who keeps this upright?” If they know no name, there is no coalition yet.',
          ],
          why: [
            'Content convinces whoever reads it, but people also decide on trust and on what their colleagues do. That is why a good plan without support often does not land, even if nobody is against it.',
            'A sponsor who leaves takes their authority with them. What stays standing is what others carry themselves. If the sponsor can name a person who carries it, the change no longer hangs on the sponsor alone.',
          ],
          simpler: [
            'Think of a good new rule that nobody in the team supports. It is logical, but nobody follows it. Only when a few respected colleagues use it do the others follow. That is why support counts next to content.',
            'Think of a tent pole that holds up a tent. Take the pole away and the canvas sags. Whoever carries the tent alone is no coalition. A good question: who else is standing under it?',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What you hear in projects: “The works council? We’ll inform them once it’s settled.” That is often exactly when the project stalls for months.',
      recall: [
        {
          q: 'A plant manager wants to introduce a new way of planning. According to change expert Kotter he needs a small group of allies who together have position, expertise and trust on the floor. Which four does he choose?',
          hint: 'Check the three requirements for each group. Which one lacks something?',
          options: [
            'The four department heads who approved the plan together',
            'The four operators who were the first to volunteer for the plan',
            'The head of engineering, a planner and two respected shift leads',
            'The controller, the head of HR, a lawyer and the project leader',
          ],
          answer: 'The head of engineering, a planner and two respected shift leads',
          why: 'The head of engineering can decide, the planner knows the trade and people listen to the shift leads. The four department heads have the most power, but then the floor hears it only from above. They are enough for a decision that changes little on the floor. Kotter calls such a group a coalition.',
        },
        {
          q: 'In three weeks the management team decides on a major reorganisation. By Dutch law the works council has the right to advise. The effects on the shift schedules are worked out later. When do you ask the council for advice?',
          options: [
            'This week, on the plan as it now lies on the table',
            'In three weeks, as soon as the management team has decided',
            'In two months, when the shift schedules are worked out',
            'At the moment the council asks a question about it itself',
          ],
          answer: 'This week, on the plan as it now lies on the table',
          why: 'By law (Works Councils Act, article 25) the advice must still be able to really influence the decision. After the decision it no longer can. Waiting for the schedules sounds careful, but by then the decision has been taken. For a scheme of working and rest times the right of consent applies as well.',
        },
        {
          q: 'You want to know who the people on the floor really listen to. The drawing of who reports to whom does not show that. What is the fastest way to find out?',
          options: [
            'Ask who has worked there longest, and then talk to those people',
            'Ask who people go to when something does not work',
            'Watch who does most of the talking in the meeting',
            'Ask the shift leads who they think their best people are',
          ],
          answer: 'Ask who people go to when something does not work',
          why: 'Who do you go to when things go wrong? Then you keep hearing the same two or three names: the informal network. Someone with many years of service is often one of them, but not automatically. And whoever talks a lot in a meeting is sometimes not followed on the floor.',
        },
        {
          q: 'You want people to help promote a new shift schedule, and have four in mind. Last month a meeting on that schedule got stuck between two of them. You do not know on what. What do you do first?',
          options: [
            'Invite the four and look at the figures on the schedule together',
            'Take the four to the floor and ask for their impression afterwards',
            'Mail the four the worked-out schedule and ask for a reaction',
            'Ask the four separately what they want and what worries them',
          ],
          answer: 'Ask the four separately what they want and what worries them',
          why: 'One on one you hear what really bothers someone; in a group people dig in faster. Going to the floor together is a good second step: people who see the same thing agree more easily. If you do that now, those two will soon stand opposite each other again.',
        },
        {
          q: 'A director wants five plants to plan in a new way. He thinks his plan is good enough. You ask who supports him, and he cannot name anyone. What do you say to him? Select all that apply.',
          kind: 'all',
          options: [
            '“Work out the plan in more detail, and support will follow”',
            '“A good plan without allies often fails”',
            '“Follow Kotter’s eight steps neatly in order, and support will come”',
            '“First find a few people who want to carry this with you”',
          ],
          answers: ['“A good plan without allies often fails”', '“First find a few people who want to carry this with you”'],
          why: 'A plan needs people who keep it upright, also when the director is not there. Such a group of allies is called a coalition. If he can name nobody, that is the first job. With a thicker plan he still stands alone. And in practice Kotter’s steps for change run through each other.',
        },
        {
          q: 'The Dutch works council (OR) speaks for the staff and has a number of legal rights when things change. Match each right, and the Enterprise Chamber, to when it applies.',
          kind: 'match',
          pairs: [
            ['Right of advice', 'On a major change to the organisation'],
            ['Right of consent', 'On working and rest hours'],
            ['Enterprise Chamber', 'Appeal if the OR was not asked in time'],
          ],
          why: 'With advice the OR has a say, but management decides. On working and rest hours management needs a yes from the OR. If it asks for advice too late, the OR can go to the Enterprise Chamber, a court for this kind of case.',
        },
      ],
      situation: {
        scene: 'As a junior Lean consultant at a grid operator you are working on a new way of planning fitters: crews get fixed areas instead of driving all over the region. The director is enthusiastic. The regional team leads are split, and the fitters hear about it through the grapevine.',
        ask: 'How do you build support over the next three weeks?',
        model: 'Find out whom the fitters follow: ask a few fitters who they go to when the planning is wrong. Talk to the doubting team leads and those informal leaders one-to-one. Check with HR whether the change touches working hours or travel time, so the works council is involved in time. Then set up one joint moment: a day riding along together and looking at the travel time figures.',
        rubric: [
          'Finds the informal leaders and talks to doubters one-to-one',
          'Checks whether the works council has a right of advice or consent and involves it in time',
          'Organises a joint moment around facts or the floor',
        ],
        pushback: {
          lines: ['“The director has decided. Why would we go round talking to team leads?”', '“If we bring in the works council now, it’ll take a year.”'],
          model: '“The decision is the director’s, that stands. But the team leads and fitters have to do it tomorrow, and without them it only happens on paper. On the works council: if it hears afterwards that its rights were skipped, that is when it really takes long. Briefing it informally now costs a few weeks, not a year.”',
          rubric: [
            'Respects the director’s decision',
            'Explains what support on the floor and the works council give the project',
            'Weighs the time of involving early against the delay of later',
          ],
        },
      },
      sayIt: 'Explain to a sponsor in 60 seconds why you want to involve the works council and a few experienced people from the floor now.',
      terms: [
        {
          term: 'Guiding coalition',
          def: 'A small group with enough position, expertise and credibility to carry a change.',
        },
        {
          term: 'Informal network',
          def: 'Who goes to whom for advice and whom others follow, apart from the org chart.',
        },
        {
          term: 'Right of advice',
          def: 'The Dutch works council’s right to advise on, among other things, a major organisational change (WOR art. 25), in time.',
        },
        {
          term: 'Right of consent',
          def: 'The Dutch works council’s right to consent to, among other things, working and rest time arrangements (WOR art. 27).',
        },
      ],
    },
    {
      id: 'pm.intake.done',
      gist: 'Write the goal in one sentence: from X to Y, by a date, measured how, from a baseline nobody can dispute.',
      title: 'Defining done',
      pre: [
        {
          q: 'At the end of your project you want to be able to check whether it worked. Which project goal is usable for that?',
          options: [
            'Bring downtime on line 3 down considerably and keep the shifts happy, so the plan stays achievable',
            'Introduce a new production system that records the downtime on line 3',
            'Bring unplanned downtime on line 3 down from 14 to 8 hours a week by 1 April',
            'Map the stop log of line 3 and improve the downtime',
          ],
          answer: 'Bring unplanned downtime on line 3 down from 14 to 8 hours a week by 1 April',
          why: 'With a number for now, a number for later and a date, anyone can check whether it worked. “Considerably” means something different to everyone. And introducing a system can succeed while the downtime stays the same.',
        },
      ],
      parts: [
        {
          id: 'goal',
          title: 'The goal in one sentence',
          model: { id: 'pm.intake.done.goal', after: 0 },
          teach: [
            'Say you want to know later whether the project succeeded. Then you must be able to check the goal with numbers. Write a one-sentence goal: from X to Y by when, measured how. “Reduce unplanned downtime on line 3 from 14 to 8 hours a week by 1 April, measured in the MES stop log.” (MES: manufacturing execution system, the software on the floor that records every stop.)',
            'If you cannot get that sentence on paper, you do not have a project yet but a wish. Write it together with the client, in their words, and read it back aloud.',
          ],
          why: [
            'A goal with a number, a date and a way of measuring cannot be read two ways. “Better” means something different to everyone; “from 14 to 8 hours” does not.',
            'A sentence written together and read back aloud is recognised by both sides as their own. A misunderstanding comes to light before it costs money.',
          ],
          simpler: [
            'Think of a recipe. “Make something tasty” is a wish. “A cake of four eggs, done after forty minutes” is a goal you can check.',
            'Think of two friends planning a trip who read the destination back aloud. One notices he was thinking of Spain and the other of Greece. Reading aloud finds the misunderstanding before you book.',
          ],
          ask: ['r0'],
        },
        {
          id: 'baseline',
          title: 'A baseline first',
          teach: [
            'Baseline first: the measured starting value you compare against later. Without that measurement nobody can say it worked, and every result gets disputed. In Define, the first step of DMAIC, you fix how you measure; you measure the starting number in Measure.',
            'If the data is not there, two weeks of measuring is your first deliverable (what you hand over). Just say: “I do not know the current number yet. Let us measure first.” Two weeks catches a normal weekly pattern; a seasonal business sometimes needs longer.',
          ],
          why: [
            'An estimate belongs to whoever makes it. A measured starting number belongs to nobody, so it is much harder to dispute. Only then can you show how far the number moved.',
            'A week has a rhythm: Monday differs from Friday. If you measure only a few days, you see part of that rhythm, and your starting number is wrong for the whole week.',
          ],
          simpler: [
            'Think of losing weight. Without the scale on day one you cannot say later how much you lost. Someone who estimates he was heavier before gets contradicted. A measured starting weight does not.',
            'Think of the weather: one sunny day says nothing about the climate. Only when you look for a week or longer do you see the pattern. Two weeks of measuring gives a starting number that does not hang on one chance day.',
          ],
          ask: ['r3'],
        },
        {
          id: 'scope',
          title: 'In scope and out of scope',
          model: { id: 'pm.intake.done.scope', after: 1 },
          teach: [
            'Scope is what the project covers. Write down what is in scope and what is out of scope. Out matters more: “Only line 3, not lines 1 and 2. Process and planning, no new ERP system (the company-wide software for orders, stock and finance). Do not touch the shift patterns.”',
            'Add what people will probably bring up. If it comes up later, you point at the list instead of having the discussion again.',
          ],
          why: [
            'What you do not write down, people assume belongs. A boundary you draw beforehand costs a conversation; a boundary you must draw afterwards costs a fight.',
            'A list everyone has seen belongs to everyone. If you point at it, you are not leaning on your own opinion but on an agreement the other person accepted themselves.',
          ],
          simpler: [
            'Think of a job to paint the kitchen. If you do not state that the hallway is excluded, the painter will soon stand in the hallway with his brush. A list of what falls outside the job prevents that.',
            'Think of a shopping list you hung up at home. If someone asks for sweets, you point at the list instead of arguing. The scope list works like that in a project.',
          ],
          ask: ['r4'],
        },
        {
          id: 'creep',
          title: 'Stopping scope creep',
          teach: [
            'Scope creep is the slow widening of a project, one reasonable request at a time: “while you are at it, could you also look at line 2?” Each request sounds small; together they eat your weeks.',
            'Do not just say no. Say: “Good idea. It is outside the scope now, so either we trade it for something, or the sponsor adds time.” A sharp question when someone adds work: “What do we drop to make room?”',
          ],
          why: [
            'Each request is reasonable, so nobody feels they ask too much. The costs only show when you add them up, and by then money and time are already spent.',
            'A no makes an opponent, a trade makes a choice. If extra work costs something, the one asking must choose what it is worth to them.',
          ],
          simpler: [
            'Think of a renovation where you keep adding one small thing: the skirting too, that socket too. Each request is small, but at the end the bill is far above what was agreed.',
            'Think of a full suitcase. If you want to add something, something must come out. You do not say no, you ask what stays at home. That is how you turn extra work into a choice.',
          ],
          ask: ['r1'],
        },
        {
          id: 'accept',
          title: 'Agreeing when it is done',
          model: { id: 'pm.intake.done.accept', after: 0 },
          teach: [
            'Acceptance criteria: who signs off, on what evidence, and when. “The plant manager accepts if the average over four weeks in a row is 8 hours or less.” Four weeks protects against one lucky week. Agree this at the start: at the end everyone remembers the promise differently.',
            'On stretch targets (an extra ambitious goal) experts differ: an ambitious number motivates some teams, but a target nobody believes in is quietly ignored. The charter, the document that officially starts the project, is the product of Define; a tollgate is the moment the sponsor approves it.',
          ],
          why: [
            'At the end of a project everyone wants it to have succeeded, and then the yardstick gets flexible. A yardstick fixed beforehand with evidence and a signature cannot shift any more.',
            'A target too far away feels impossible to the team and is ignored. A target that looks just reachable gives energy. That differs per team.',
          ],
          simpler: [
            'Think of an exam where you know beforehand that a six is enough and who marks it. Then nothing is left to negotiate at the end. That is how acceptance criteria work: the yardstick is fixed before the result exists.',
            'Think of a high-jump bar. If the bar is at world-record height you do not even try. If it is just above your best jump, it drives you. A stretch target works when the bar looks reachable.',
          ],
          example: {
            kind: 'worked',
            text: 'A food plant asks you to “reduce waste”. You measure first: 3.2% of output is scrapped, about 2,400 kg a week out of 75,000 kg, mostly at start-up after changeovers (switching the line to another product). Goal sentence: “Reduce scrap on the two filling lines from 3.2% to 2.0% by the end of Q2 (April to June), measured in the weekly scrap report.”\n\nIn scope: start-up after changeovers, machine settings, work instructions. Out of scope: the packaging supplier and recipes. Acceptance: the production manager signs off on four consecutive weeks at 2.0% or lower.\n\nThat saves 900 kg a week.',
          },
          ask: ['r2', 'r5'],
        },
      ],
      said: 'What you hear in projects: “Let’s not pin ourselves down on a number yet.” Sometimes that’s fair caution; often it’s a way to never be measured.',
      recall: [
        {
          q: 'A food plant discusses four goal sentences. Which is the strongest?',
          options: [
            'Bring scrap on the two filling lines from 3.2% to 2.0% by the end of Q2, measured in the scrap report',
            'Push scrap on the two filling lines down considerably, so customers become and stay more satisfied from next quarter',
            'Bring scrap on the two filling lines to zero, an ambitious target that motivates the team',
            'Build a dashboard that makes scrap on the two filling lines visible weekly',
          ],
          answer: 'Bring scrap on the two filling lines from 3.2% to 2.0% by the end of Q2, measured in the scrap report',
          why: 'At the end of Q2 you look in the report: is it 2.0% or not? With “reduce considerably” you can’t check that. Hardly anyone reaches zero scrap, so the team soon gives up. And a dashboard doesn’t make the scrap any lower.',
        },
        {
          q: 'Midway through the project the plant manager asks: “While you are at it, could you also look at line 2?” Why was it good that you had written down what is out of scope?',
          hint: 'Think of the moment someone asks for something extra. What makes saying no easier then?',
          options: [
            'The contract forbids you to do extra work, even when it is small',
            'It makes the charter shorter, so the scope stays small by itself',
            'You point to the list and ask to swap or add time, without reopening the discussion',
            'You can turn the request down, because the list was signed by the sponsor and is therefore binding',
          ],
          answer: 'You point to the list and ask to swap or add time, without reopening the discussion',
          why: 'If it comes up later you point to the list: “Good idea, it is out of scope, so we swap it or the sponsor adds time.” That prevents scope creep, one reasonable request at a time.',
        },
        {
          q: 'A warehouse wants picking errors down to 1%. The sponsor says: “If week 12 comes in at 1% or less, I will sign it off.” What do you propose?',
          options: [
            'Take the best of several weeks in a row, since that shows what the team is now able to reach',
            'Judge several weeks in a row, since one week can look good while little has changed',
            'Let him sign on week 12, since a week fixed in advance leaves no room for chance',
            'Pick the test week once the results are in, since by then you know which were normal',
          ],
          answer: 'Judge several weeks in a row, since one week can look good while little has changed',
          why: 'One week can be good by chance. Several weeks in a row, such as four, show that the level holds, and agreeing this at the start stops the yardstick from moving later.',
        },
        {
          q: 'The client says: “Just put in the goal that it has to go from 14 to 8 hours, I am estimating that 14 off the cuff.” There is no measurement. What do you do?',
          options: [
            'Use his estimate as the baseline, since he knows the line best',
            'Skip the baseline and focus on the target',
            'Take a benchmark from a comparable factory elsewhere and use it as the baseline',
            'Measure for two weeks as the first deliverable, before you promise a goal',
          ],
          answer: 'Measure for two weeks as the first deliverable, before you promise a goal',
          why: 'If it is really 10 hours, your gain will look like only 2 hours later, or there will be a fight about the start. Two weeks of measuring prevents that. Another factory has other machines, so its number says nothing about this line.',
        },
        {
          q: 'Your project must shorten the downtime on line 3. What is not needed for that goes on an “out of scope” list, so that nobody counts on it later. What belongs on that list? Select all that apply.',
          kind: 'all',
          options: ['Measuring the downtime on line 3', 'Improving lines 1 and 2', 'Introducing a new ERP system', 'Changing the shift patterns'],
          answers: ['Improving lines 1 and 2', 'Introducing a new ERP system', 'Changing the shift patterns'],
          why: 'Without measuring line 3 you do not know whether downtime gets shorter, so that is part of the work. The other three are projects in themselves. People will probably ask about them, and then it helps that it is already on paper.',
        },
        {
          q: 'You agree with the sponsor when your project is done. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Write the goal in one sentence: what must improve, how much and by when',
            'Measure how it is now, so that the sentence has a starting number too',
            'Decide which work that goal needs, and what is out of scope',
            'Agree who approves the result of that work, and on what evidence',
          ],
          why: 'The goal tells you what to measure. Once the goal is complete, you know which work belongs to it and which does not. And then you can agree who approves that work.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. The sponsor wants the project goal to be “better collaboration between planning and the field teams”, the crews who do the work on site.',
        ask: 'How do you turn this into something measurable without losing the sponsor?',
        model: '“I like that, and I want us to be able to show it worked. When collaboration is better, what would you see happen? Fewer jobs rescheduled on the day? Crews arriving with the right material?” Pick one with him, for example “Reduce same-day rescheduled jobs from 22% to 10% by the end of Q3 (September), from the planning system”, and keep collaboration as the reason why.',
        rubric: [
          'Keeps the sponsor’s intent and asks what he would observe',
          'Turns it into from, to, by when, with a data source',
          'Agrees who signs off and on what evidence',
        ],
        pushback: {
          lines: [
            '“You consultants always want a number. Collaboration isn’t a number. Everyone knows what I mean.”',
            '“If we put a hard target in, the teams will feel judged. I don’t want that.”',
          ],
          model: '“Agreed, collaboration itself isn’t a number. But you’ll notice it somewhere: fewer jobs bounced back, fewer trips for nothing. If we pick one of those, we can show the board it worked. We measure the process, not the people. Shall I bring two options on Friday?”',
          rubric: [
            'Acknowledges that collaboration is not a number in itself',
            'Holds to one observable measure of done',
            'Proposes concrete options and a moment to choose',
          ],
        },
      },
      sayIt: 'Explain to a sponsor in 60 seconds why you want a measured baseline before you commit to a target.',
      terms: [
        {
          term: 'Baseline',
          def: 'The measured starting value that progress is compared against.',
        },
        {
          term: 'Scope',
          def: 'What the project covers and, just as important, what it explicitly does not.',
        },
        {
          term: 'Out of scope',
          def: 'The written list of things the project will not do, to point to when they come up.',
        },
        {
          term: 'Scope creep',
          def: 'The slow widening of a project through small extra requests, without extra time or money.',
        },
        {
          term: 'Acceptance criteria',
          def: 'Who signs off, on which evidence, and when the result counts as done.',
        },
      ],
    },
    {
      id: 'pm.intake.charter',
      gist: 'The one-page project charter is the agreement everyone can point back to, with goal, scope, milestones and written-down assumptions.',
      title: 'The one-page charter',
      pre: [
        {
          q: 'The sponsor asks: “Why do I need a one-page charter?” What do you answer?',
          options: [
            'So you can cover yourself if the project goes badly later',
            'So the department’s budget for the whole year is fixed per item',
            'So there is a complete overview of the risks the company runs this year',
            'So it is fixed what the project delivers, within which limits and who does what',
          ],
          answer: 'So it is fixed what the project delivers, within which limits and who does what',
          why: 'If someone asks for something extra in two months, you look at that one page together: is this part of it? Everyone also knows who does what. If you use it to cover yourself, nobody reads it as a shared agreement any more.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'What the charter is',
          teach: [
            'Say you start a project and the sponsor asks: what do we fix on paper? That is the project charter: the document with which the sponsor officially starts the project and gives the project manager the authority to use the organisation’s people and resources. That is how the project management handbooks describe it.',
            'Keep it to one A4. Nobody reads twenty pages; one page hangs on the wall and gets picked up when there is a discussion. In DMAIC a short plan belongs with it for what you deliver in Measure, the step of measuring.',
          ],
          why: [
            'Without an official start the project manager has no right to ask for people’s time. The document is the proof that the sponsor wants the project and has given the authority.',
            'The shorter it is, the likelier everyone has read and remembers it. A short piece becomes an agreement you can point at, a long one an appendix nobody opens.',
          ],
          simpler: [
            'Think of a building permit. Without it nobody may start, with it work may begin. The charter is such a start signal: the sponsor officially says yes and the project manager may get to work.',
            'Think of the rule sheet of a board game. One sheet lies in the box and everyone grabs it in a quarrel. A twenty-page book stays unread. So one A4 is an agreement, and a thick report a pile of paper.',
          ],
          ask: ['r4'],
        },
        {
          id: 'layout',
          title: 'The layout and the cost',
          model: { id: 'pm.intake.charter.layout', after: 1 },
          teach: [
            'A good layout: background (why now), goal (from X to Y by when), scope (in and out), deliverables (what you hand over, for example a baseline, a new way of working, a training), milestones, roles, and assumptions and risks.',
            'A milestone is a moment in the plan when something must be done: “week 2: baseline ready”, “week 6: pilot on line 3 started”. Milestones make progress visible without planning every task. Plan for Measure: process map, data plan, baseline, each with a date and an owner. Also work out the cost: weeks times days per week times the day rate.',
          ],
          why: [
            'Each part answers a question that will be asked later anyway: why, what, what not, when, who, what does it cost. If you answer them up front, you need not fight later.',
            'A plan down to the task is outdated at once, a milestone holds. It shows the sponsor where you stand without planning everything again.',
          ],
          simpler: [
            'Think of an invitation to a party: where, when, who comes, what do you bring. If one of those questions is missing, you get a stream of messages. Each part of the charter answers a question like that.',
            'Think of a train trip with three changes. You do not plan every step to the minute, but you know: ten o’clock in Utrecht, eleven in Zwolle. If you hit a milestone, you know you are on course.',
          ],
          example: {
            kind: 'worked',
            text: 'At a metalworking company you write the charter for shorter changeover times on the press brakes (machines that bend sheet metal). Background: customers order smaller batches, so changeovers are more frequent. Goal: average changeover time from 45 to 25 minutes by 1 June, measured in the changeover log.\n\nScope: the four press brakes, not the welding department. Deliverables: baseline, standard changeover method, training of 12 operators. Milestones: week 1 process map and data plan, week 2 baseline (the delivery of Measure), week 5 pilot on press brake 1, week 10 all four.\n\nAssumption: the tooling supplier delivers quick-change parts within 4 weeks. Consultant: 6 weeks, 2 days a week, at €1,100 a day: €13,200.',
          },
          ask: ['r0', 'r1'],
        },
        {
          id: 'a3',
          title: 'The A3 and the charter',
          teach: [
            'In Lean many teams use an A3: one sheet of A3 paper that tells the whole story, from problem and current situation via causes to measures and follow-up. The format comes from Toyota practice.',
            'A charter and an A3 look alike. The difference: the charter records the agreement; the A3 grows with what you learn. Some Lean teams let an A3 do the work of the charter, as long as goal, scope and sponsor are on it.',
          ],
          why: [
            'One sheet forces you to choose what really matters. The whole story in one glance, without turning pages, gives everyone the same picture.',
            'An agreement must stay fixed, otherwise nobody can build on it. A learning story changes every week. That is why they are two things, unless the A3 also holds the agreements.',
          ],
          simpler: [
            'Think of the one-page plan at the foot of a hospital bed: complaint, findings, treatment and follow-up in one view. Anyone who walks past sees the whole story. An A3 does that for a problem.',
            'Think of a rental contract and a diary about living there. The contract is fixed, the diary grows every day. The charter is the contract, the A3 the diary. Sometimes the diary also holds the main agreements.',
          ],
          ask: ['r5'],
        },
        {
          id: 'assume',
          title: 'Writing down assumptions',
          teach: [
            'An assumption is something you take as true in order to plan, without it being certain: “The stop data in the MES is reliable”, “Two operators are available four hours a week.” Write them down.',
            'If an assumption turns out wrong, that is not a failure of the project but a reason to revisit the agreement. Without written assumptions that becomes a discussion about who had promised it.',
          ],
          why: [
            'You cannot know everything before you start, so you plan on what you think. Writing it down makes visible what your plan rests on, and lets someone say: that is not right.',
            'An assumption written down beforehand belongs to the agreement. If it changes, the agreement changes with it. If it is not there, it looks as if someone broke a promise.',
          ],
          simpler: [
            'Think of a weather forecast for a picnic. You plan on dry weather, but you do not know. If you wrote down that you assumed dry weather, everyone knows why your plan tips over when it rains.',
            'Think of an agreement with a friend where you would fetch the car. If it is broken, you say: that was an assumption. Without it, it looks as if you broke your word, with a quarrel as the result.',
          ],
          ask: ['r2'],
        },
        {
          id: 'test',
          title: 'Is the charter carried?',
          teach: [
            'Where experts disagree: in agile environments (working in short cycles of a few weeks, sprints) some find a charter too rigid; they work with a short vision document and adjust the scope per sprint. Others say that agile projects also need a clear goal and a sponsor.',
            'A common mistake: writing the charter without the process owner. Sharp test: have the process owner retell the charter in their own words. If they cannot, it is not clear or not carried.',
          ],
          why: [
            'In short cycles the work changes often, and a fixed document soon gets older than the plans. But without a goal and a sponsor the team does not know what it works for.',
            'Whoever can retell something in their own words has understood it and made their own picture of it. If they cannot, it was read or signed but never really shared.',
          ],
          simpler: [
            'Think of a cook who changes his menu every week. A fixed menu is then too rigid, but a cook with no dish and no guest does not know what he cooks. Flexible work also needs a goal and a client.',
            'Think of directions you explain to a friend. If he can retell them, he knows the way. If he cannot, he read them but did not understand. That is how you test whether the charter is carried.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What you hear in projects: “A charter? We all know what we’re aiming for.” Until week five, when it turns out everyone meant something different.',
      recall: [
        {
          q: 'You write the charter for a DMAIC improvement project. The sponsor asks: “What do you already fix about the Measure phase?” What do you answer?',
          options: [
            'A short plan: process map, data plan and baseline, each with a date and an owner',
            'The causes of the problem, with the data that confirms them and an owner per cause',
            'The solutions for the pilot, with the cost per solution and a date per pilot',
            'The full task plan through to the roll-out, with a date and owner per task',
          ],
          answer: 'A short plan: process map, data plan and baseline, each with a date and an owner',
          why: 'You already know how you are going to measure, so you can plan that. What causes the problem you only know after the analysis, and what helps against it later still. If you write that in now, you write down what you think and not what you know.',
        },
        {
          q: 'A consultant works 10 weeks, 1.5 days a week, at €1,050 a day. The agency also invoices €800 travel costs, separately. What does the consultant’s time cost?',
          options: [
            '€10,500',
            '€15,750',
            '€16,550',
            '€52,500',
          ],
          answer: '€15,750',
          why: '10 weeks × 1.5 days = 15 days; 15 × €1,050 = €15,750. The travel costs are not included, because they are invoiced separately.',
        },
        {
          q: 'The project charter lists as an assumption that operators will be freed up. In week 3 nobody is free yet. What is the advantage of that written-down assumption?',
          options: [
            'The consultant is not liable for the project overrunning, since it was in the charter',
            'The method requires it, so the sponsor cannot object and has to free up the operators',
            'The agreement is revisited instead of turning into an argument about who promised what',
            'The sponsor sees how uncertain the project is and can stop it before it starts',
          ],
          answer: 'The agreement is revisited instead of turning into an argument about who promised what',
          why: 'You can point to what the plan counted on. Then the talk is about what has to change now, such as the date or the goal. If nothing is on paper, it is about who promised what.',
        },
        {
          kind: 'best',
          q: 'You have finished the charter and want to know whether it is carried. What is the best test?',
          options: [
            'Have the sponsor sign and date it',
            'Put it in the client’s project management system for everyone involved',
            'Describe the tasks in it down to the day',
            'Have the process owner retell it in their own words',
          ],
          answer: 'Have the process owner retell it in their own words',
          close: 'Have the sponsor sign and date it',
          why: 'If the process owner can retell it, it is clear and carried. A signature wins if the question is whether the project is formally authorised, but it does not show that the people who must live with it understand it.',
        },
        {
          q: 'You start a project and the sponsor asks whether a project charter is really needed. What does it look like and what good is it? Select all that apply.',
          kind: 'all',
          options: [
            'A document of ten pages, so that nothing is missing',
            'This document starts the project and gives you authority',
            'You write it without the sponsor, which saves him time',
            'One A4, which can hang on the wall as an agreement',
          ],
          answers: ['This document starts the project and gives you authority', 'One A4, which can hang on the wall as an agreement'],
          why: 'With this one page you may start, and everyone knows that you are the project leader. If it hangs on the wall, people look at it again. Nobody reads ten pages, and if you write it alone, it isn’t the sponsor’s agreement.',
        },
        {
          q: 'You start a project and use three things to keep it on track. Match each thing to what it is.',
          kind: 'match',
          pairs: [
            ['Charter', 'Paper that says what you agreed with the sponsor'],
            ['A3', 'One sheet you keep adding to with what you learn about the problem'],
            ['Milestone', 'Moment in the plan when something must be done'],
          ],
          why: 'The charter changes little, because you hold each other to it. The A3 changes week after week, because you know more and more. The milestones show whether you are on time, without planning every task.',
        },
      ],
      situation: {
        scene: 'You are a junior Lean consultant at a grid operator. After the intake your manager asks you to draft a charter for shortening the time to restore faults in the medium-voltage network. The sponsor emails: “Keep it simple: the goal is faster restoration. We’ll see about the rest.”',
        ask: 'What goes on that one page, and what do you still ask the sponsor?',
        model: 'Goal as from X to Y: “Average restoration time of medium-voltage faults from 3.5 to 2.5 hours by end of Q4, measured in the fault system.” Scope: medium voltage only, not low voltage. Deliverables, milestones, roles and assumptions, such as “the 2025 fault data is complete”. Ask the sponsor: “Is 2.5 hours the right ambition, and who signs off?” Have the process owner read the draft before the sponsor gets it.',
        rubric: [
          'Makes the goal measurable with baseline, target, date and source',
          'Puts scope, deliverables, milestones, roles and assumptions on it',
          'Checks ambition and sign-off with the sponsor and has the process owner read along',
        ],
        pushback: {
          lines: ['“I asked for simple. This is another consultant document.”', '“I’m not promising 2.5 hours to the board. What if we don’t make it?”'],
          model: '“It’s one page, and simple is exactly the point: if someone asks in three months what we set out to do, we point to this. On the 2.5 hours: we can call it an ambition, with the assumption that the data is right. After the baseline in week 3 we set the final number together.”',
          rubric: [
            'Acknowledges his wish for simplicity',
            'Explains what the charter gives him later',
            'Offers a way out of the uncertainty through the baseline',
          ],
        },
      },
      sayIt: 'Explain to a sponsor in 60 seconds what a one-page charter contains and why it is worth his time.',
      terms: [
        {
          term: 'Project charter',
          def: 'The document with which the sponsor starts the project: background, goal, scope, deliverables, milestones, roles and assumptions.',
        },
        {
          term: 'Deliverables',
          def: 'What the project concretely hands over and what can be checked, such as a baseline or a training.',
        },
        {
          term: 'Milestone',
          def: 'A point in the plan when something must be done.',
        },
        {
          term: 'Plan for Measure',
          def: 'The short plan in the charter for what you deliver in the Measure phase: process map, data collection plan and baseline, each with a date and an owner; the full plan follows in Improve.',
        },
        {
          term: 'A3',
          def: 'One sheet of A3 paper with the whole story of an improvement, from problem to follow-up; comes from Toyota practice.',
        },
        {
          term: 'Assumption',
          def: 'Something you take as true in order to plan, without it being certain.',
        },
      ],
    },
    {
      id: 'pm.intake.sipoc',
      gist: 'SIPOC puts the process on one page, from suppliers to customers, so everyone talks about the same boundaries.',
      title: 'Drawing boundaries with SIPOC',
      pre: [
        {
          q: 'A team has been talking for an hour about “the order process”. One means from the client’s phone call, the other from planning. What helps most?',
          options: [
            'Agree together on the first and the last step',
            'Draw the steps of both versions in detail',
            'Ask the sponsor which of the two versions is right',
            'Take the version that most team members prefer',
          ],
          answer: 'Agree together on the first and the last step',
          why: 'Now they are talking about two different processes. Once the first and last step are fixed, you also know who supplies something and who waits for the result. Drawing can come after that, for one version. If the sponsor or the majority chooses, some still disagree. A SIPOC is a handy sheet for this.',
        },
      ],
      parts: [
        {
          id: 'whatis',
          title: 'SIPOC on one page',
          teach: [
            'Say a team debates for an hour where “the order process” begins. SIPOC solves that. It is an overview of a process on one page: Suppliers, Inputs (what they supply), Process (4 to 7 main steps), Outputs (what comes out) and Customers. It comes from the quality world and is widely used in Six Sigma (an improvement approach that tackles variation with statistics) and Lean.',
            'The aim is not to draw the process in detail. The aim is to agree where the process starts and ends, and who belongs to it. SIPOC draws the boundary in Define; you make the detailed map with times in Measure.',
          ],
          why: [
            'People talk about “the process” as if everyone means the same, but each sees a different piece in it. Five columns force you to say what belongs and what does not.',
            'Drawing a boundary takes an hour with a group, a detail map takes weeks. You start with the boundary because the detail map would otherwise cover the wrong piece.',
          ],
          simpler: [
            'Think of a map of a city on one sheet: the access routes, the centre and the exits. You see what belongs and what does not. SIPOC does that for a process: who supplies, what happens, and who receives it.',
            'Think of moving house: first you decide which rooms go, then you pack. Otherwise you pack the garden set while it stays. SIPOC sets the boundary, the detail map packs the room.',
          ],
          model: { id: 'pm.intake.sipoc.whatis', after: 1 },
          ask: ['r0', 'r5'],
        },
        {
          id: 'build',
          title: 'From main steps to the edges',
          teach: [
            'Start in the middle, with the main steps, and then set the process boundary: the first and the last step that belong to the project. “From order received to order confirmation sent” is something else than “from quote to payment”. Choose the boundaries from what the customer experiences, within what the project can influence.',
            'Then the edges. Who supplies what to the first step? What comes out at the end, and for whom? Suppliers and customers can be internal: planning is the customer of work preparation.',
          ],
          why: [
            'What the customer experiences is the real lead time, even if part of it lies outside your department. Staying within the project’s influence stops you drawing boundaries where you can change nothing.',
            'Each step gets something from the previous one and gives something to the next. Writing that down per edge shows who depends on whom, also inside the company.',
          ],
          simpler: [
            'Think of a parcel you order. For you it starts with clicking order and ends at the doorbell. What the warehouse does inside you cannot see, but you do measure the time by it. Choose the boundaries as the customer lives them.',
            'Think of a line of people passing buckets of water. Each person gets a bucket from the previous one and passes it on. If you write down who gets and gives what, you see at once who depends on whom.',
          ],
          ask: ['r3'],
        },
        {
          id: 'needs',
          title: 'Making the customer need measurable',
          teach: [
            'Each output has a customer requirement: what the customer needs from that output, preferably measurable. “Order confirmation within 24 hours, with a delivery date we keep.” Customer requirements show what “good” is, and so what the project must steer by.',
            'In Six Sigma a critical customer requirement is called a CTQ (critical to quality). Ask the customer directly: what the department thinks the customer wants is often something else.',
          ],
          why: [
            'Without a customer requirement “good” is an opinion of the department. With a measurable requirement you can see whether a step is good and where the project must adjust.',
            'People who work with customers a lot tend to rely on the last complaint they heard. Only the customer knows what they need, and that often differs from what the department thinks.',
          ],
          simpler: [
            'Think of a restaurant that says: our guests want a big menu. But the guests actually want the food to arrive on time. Only when you ask what they need do you know what to steer by.',
            'Think of a baker who thinks his customers want cheap bread, while they mostly want it fresh. The only reliable answer comes from the customer directly, not from the team in the shop.',
          ],
          ask: ['r2'],
        },
        {
          id: 'handover',
          title: 'Handovers as measuring points',
          teach: [
            'Many problems sit at a handover: where work passes from one department to another. There information gets lost, work waits in a tray, or nobody knows who owns it.',
            'With a SIPOC you see those handovers at once. Add them, and ask at each handover: who owns it, what goes with it, and how long does it lie there? Those are often your first measuring points.',
          ],
          why: [
            'Within a department everyone knows the habits. At a handover everyone must assume what the other does, and nobody feels responsible for the piece in between.',
            'Much of the waiting time arises between steps, not inside them. So whoever wants to know where work lies still measures at the transition where it changes hands.',
          ],
          simpler: [
            'Think of the baton in a relay race. Most mistakes happen not while running but at the handover. Work is the same: at the handover between departments the baton drops most often.',
            'Think of traffic jams: they are not on the straight stretch of motorway but at the exit or the junction. Waiting time in a process sits in those places too, at the handover. Whoever wants to know where work gets stuck measures there.',
          ],
          pictures: [
            {
              id: 'pm.intake.sipoc.map',
              alt: 'Table of the five SIPOC parts filled in for the grid operator’s connection process, from supplier to customer.',
            },
          ],
          example: {
            kind: 'faded',
            text: 'At a grid operator the sponsor wants to improve “the connection process” for small business customers. In the first session one person names the application on the website as the start, another the moment work preparation gets a file. The end is “cable laid” for some, “meter in place and customer has power” for others. The fitters point out that they often drive out for nothing because the customer’s meter cupboard isn’t ready.',
            ask: 'How do you set the process boundaries in the SIPOC, and which handover and customer requirement do you pull out?',
            reveal: 'Choose the boundaries from the customer’s side: start at “complete application received”, end at “customer has power”. That is the lead time the customer experiences. Main steps: assess application, design, permit and material, execution, install meter.\n\nThe customer is also a supplier here: he has to get the meter cupboard ready. That handover, customer to fitter, is a known bottleneck. Customer requirement for the output: “power on the agreed date”. Measurement point: how often a fitter drives out for nothing because the meter cupboard isn’t ready.',
          },
          ask: ['r1'],
        },
        {
          id: 'trap',
          title: 'Not too many steps',
          teach: [
            'Where experts disagree: some Lean consultants skip SIPOC and go straight to a value stream map, a detailed drawing of material and information flow with times. Others find SIPOC useful exactly for letting a group agree the boundaries in an hour.',
            'A common mistake is a SIPOC with twenty steps. Sharp question: “Which step falls just outside the project, and who will complain about it?”',
          ],
          why: [
            'A value stream map is detailed but takes weeks. For agreeing boundaries an hour in a group is quicker, and it keeps everyone on the same page.',
            'A long list hides where the boundary lies, because everything looks equal. By asking who complains about the step just outside, you see which interest you shut out.',
          ],
          simpler: [
            'Think of two ways to plan a garden: a detailed building drawing, or first agreeing with the neighbours where the hedge goes. The drawing is useful, but without an agreed boundary you quickly draw on someone else’s land.',
            'Think of a map with too many streets: you no longer see a route. A boundary with a few main steps shows what belongs. Whoever falls just outside will complain, and that shows your boundary is a real choice.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What you hear in projects: “That’s not our process, that belongs to sales.” Right at such a boundary is often where the problem sits.',
      recall: [
        {
          q: 'A colleague makes a SIPOC: one sheet with suppliers, inputs, process, outputs and customers. They draw fifteen process steps. What do you say?',
          options: [
            'Fine: the more steps, the better you see where the process starts and ends',
            'Go back to 4 to 7 steps: here you agree where the process starts and ends',
            'Put the steps in order of duration, so that the bottlenecks are at the top',
            'Leave out the steps and draw a process map at once, with the time per step',
          ],
          answer: 'Go back to 4 to 7 steps: here you agree where the process starts and ends',
          why: 'A SIPOC is meant to agree together where the process starts and ends. A few large steps are enough for that. The map with all steps and times you make later, in Measure. If it takes a roll of wallpaper, you are already in Measure.',
        },
        {
          q: 'At a grid operator work sits for days, but nobody knows where. You have drawn the process in a few main steps, from supplier to customer. Where do you measure first?',
          options: [
            'At the first step of the process, because the lead time starts there',
            'At the last step of the process, because the customer notices it there',
            'At the handovers, where work goes from one department to another',
            'In the IT systems, because they hold what the departments have done',
          ],
          answer: 'At the handovers, where work goes from one department to another',
          why: 'Work often stays put where it changes hands: it waits in a tray, information gets lost or nobody feels they own it. On such a drawn process (a SIPOC) you see those places at once.',
        },
        {
          q: 'You are going to improve a process and want to know what the customer needs. The department thinks customers mainly want a low price. How do you find the real answer?',
          options: [
            'Ask the customer directly, preferably as something you can measure',
            'Have the department write it down, because it often talks to customers',
            'Read the complaints and derive from them what the customer would want',
            'Adopt the sponsor’s wish, because the sponsor pays for the project',
          ],
          answer: 'Ask the customer directly, preferably as something you can measure',
          why: 'What a department thinks the customer wants is often wrong. Perhaps they want a fixed delivery day. That answer decides what your project steers by, so get it at the source. Complaints show what went wrong, not what someone needs.',
        },
        {
          kind: 'best',
          q: 'Customers complain about the delivery time. The sponsor wants your project to stop at the edge of his own department. After that two more steps follow. What is the best reaction?',
          options: [
            'Take his department as the boundary, because he decides there',
            'Include the process of the whole company in the project',
            'Stop at the step you already have data on now',
            'Include the two steps, as far as you have influence on them',
          ],
          answer: 'Include the two steps, as far as you have influence on them',
          close: 'Take his department as the boundary, because he decides there',
          why: 'For the customer the time up to the last step counts. If you gain a day in his department and the work then lies waiting, the customer notices nothing. His department as the boundary is also defensible. That wins when the project truly has no influence on those two steps; then name them as a risk.',
        },
        {
          q: 'With a group you make a SIPOC: one sheet with suppliers, inputs, process, outputs and customers. After an hour there are twenty process steps and a row about where the project starts. What do you do? Select all that apply.',
          kind: 'all',
          options: [
            'Note how long the steps take, so you see what matters',
            'Merge the twenty steps into four to seven big ones',
            'Keep the twenty steps, so a process map is not needed later',
            'Agree together which step still falls within the project',
          ],
          answers: ['Merge the twenty steps into four to seven big ones', 'Agree together which step still falls within the project'],
          why: 'A SIPOC is rough on purpose: a few big steps, so that everyone agrees on the start and the end. With twenty steps the talk is about details. Those details and the times belong on the process map, which you still need afterwards.',
        },
        {
          q: 'A SIPOC puts a whole process on one sheet, so that everyone is talking about the same piece of work. Match these four letters to what they mean.',
          kind: 'match',
          pairs: [
            ['Suppliers', 'Who supplies something to the first step'],
            ['Inputs', 'What the first step receives'],
            ['Outputs', 'What comes out of the process at the end'],
            ['Customers', 'Who receives the output'],
          ],
          why: 'The S and the I show where the process begins, the O and the C where it ends. That is easily misunderstood. The P in the middle is the process itself, in four to seven big steps.',
        },
      ],
      situation: {
        scene: 'As a junior Lean consultant you facilitate a first session at a machine builder on “the quotation process”, which takes too long. At the table: sales, engineering, purchasing and planning. After half an hour sales accuses engineering of letting quotes sit, and engineering says sales passes on incomplete requests.',
        ask: 'How do you use SIPOC to make the session useful again?',
        model: 'Stop the argument kindly: “I’m hearing two sides of the same handover. Let’s first set out the process together.” Have the group stick 5 main steps on the wall, from “request in” to “quote sent”. Then ask at each handover: what has to go with it, who owns it? At the handover from sales to engineering, add a customer requirement: “request complete according to checklist”. That becomes the first measurement point.',
        rubric: [
          'Moves the discussion from blame to the process',
          'Has the group set boundaries and main steps together',
          'Turns the conflict into a handover with an owner and a customer requirement',
        ],
        pushback: {
          lines: [
            '“Are we going to stick post-its now? We know how our process works.”',
            '“The problem is just engineering. We don’t need a diagram for that.”',
          ],
          model: '“Everyone knows his own part, but I just heard three versions of where it starts. Twenty minutes to set it out together, and then we’re talking about the same thing. And if it is engineering, we’ll see it at that handover in the numbers.”',
          rubric: [
            'Acknowledges their knowledge of their own part',
            'Points to the different pictures as the reason',
            'Promises that facts will answer the blame question, within a short time',
          ],
        },
      },
      sayIt: 'Explain to a process owner in 60 seconds what a SIPOC is and why you make one with the group in the first week.',
      terms: [
        {
          term: 'SIPOC',
          def: 'One-page process overview: Suppliers, Inputs, Process, Outputs, Customers.',
        },
        {
          term: 'Process boundary',
          def: 'The first and last step that belong to the project.',
        },
        {
          term: 'Customer requirement',
          def: 'What the customer needs from an output, preferably measurable.',
        },
        {
          term: 'Handover',
          def: 'The moment work passes from one department or person to another.',
        },
      ],
    },
    {
      id: 'pm.intake.phasing',
      gist: 'Split the project into phases, each ending in a go/no-go decision, and promise a result only once you know where the problem is.',
      title: 'Phasing and change control',
      pre: [
        {
          q: 'The sponsor wants one contract for diagnosis, pilot and roll-out in one go. You propose three separate phases. “That is three times the paperwork,” he says. What does he gain from it?',
          options: [
            'He spends less time per phase on consultation',
            'He pays less in total, because he pays per phase',
            'He gets the pilot sooner, because it stands apart',
            'He can stop if the diagnosis disappoints',
          ],
          answer: 'He can stop if the diagnosis disappoints',
          why: 'After the diagnosis you know much more than at the start. The sponsor can then choose whether the next phase is worth the money. It does not become cheaper or faster by itself, and the extra paperwork is real: that is the price of that choice.',
        },
      ],
      parts: [
        {
          id: 'stages',
          title: 'The project in phases',
          teach: [
            'Phasing is cutting the project into pieces with a decision at the end of each piece. A common set-up for improvement projects: diagnosis, pilot, roll-out. The diagnosis maps where the loss sits. The pilot is a trial on a small scale. The roll-out is introducing it wherever it belongs. PRINCE2, a widely used project method from the United Kingdom, calls this managing by stages.',
            'The diagnostic phase often takes two to six weeks. Only after that do you promise a concrete goal and an approach.',
          ],
          why: [
            'Promising a big project in one go is a bet on what you do not yet know. Pieces with a decision in between keep the risk small, because you can stop after each piece.',
            'Only when you know where the loss sits can you say what a solution costs and yields. Whoever promises that earlier promises on gut feeling and must take it back later.',
          ],
          simpler: [
            'Think of a long hike with a break at each hut. In the hut you decide whether to go on, adjust or turn back. You need not be sure of the whole route at departure. Phases are such huts.',
            'Think of a doctor who first does an examination before he promises a treatment. Whoever promises a cure without a diagnosis must backtrack later. That is why you promise a goal only once the diagnosis is done.',
          ],
          pictures: [
            {
              id: 'pm.intake.phasing.flow',
              alt: 'Three phases in a row, diagnosis, pilot and roll-out, each ending in a go/no-go decision.',
            },
          ],
          ask: ['r5'],
        },
        {
          id: 'gonogo',
          title: 'The go/no-go decision',
          teach: [
            'At the end of each phase comes a go/no-go decision: go on, adjust or stop. That is more than a checkpoint in a running project: it is a moment when the sponsor chooses again whether the money and time are worth it.',
            'Give three things with each decision: what we know, what the next step costs, and what it yields. That way the sponsor decides on facts, not on enthusiasm. In DMAIC these are the tollgates: the sponsor approves Define, Measure, Analyse, Improve and Control one by one.',
          ],
          why: [
            'Without a decision work carries on at the team’s pace, not at what the sponsor wants. An explicit decision forces them to choose again and stops money from flowing out of habit.',
            'A sponsor who is enthusiastic says yes quickly. Three fixed questions, what do we know, what does it cost, what does it yield, force them to look at the evidence instead of the mood.',
          ],
          simpler: [
            'Think of a gardener who asks: shall I go on with the second border? You look at the result and your wallet and choose. Without that question he digs on until the whole garden is turned over. A go/no-go is that question.',
            'Think of a salesman who tells you enthusiastically and you say yes at once. If you first ask what it costs and what it yields, you decide more soberly. A go/no-go forces the sponsor to ask those sober questions.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'tolerance',
          title: 'Tolerance: room within a phase',
          teach: [
            'Within a phase you work with tolerance: how much time or money may deviate before you must escalate. PRINCE2 calls this managing by exception: the steering group gives the project manager, say, 10% room on the budget. Within that room they steer themselves; if they see they will go outside, they report it at once.',
            'That gives calm: the sponsor need not decide on every small deviation, and you know exactly when to call. Work out the upper limit as budget times 1.10. The room you still have is that upper limit minus the forecast.',
          ],
          why: [
            'Deciding costs the sponsor time and attention. By agreeing a margin beforehand the sponsor leaves small deviations to the project manager and saves their attention for the big ones.',
            'A margin fixed beforehand makes reporting objective: you need not doubt whether something is big enough to report, the limit says so.',
          ],
          simpler: [
            'Think of a household budget in which you may deviate ten euros a month without discussing it. If you are under, you report nothing. If your spending goes over, you agree it with your partner.',
            'Think of a road sign with a speed limit. You need not doubt whether you drive too fast: the limit says so. A tolerance works like that: a limit beforehand, and over the limit you report.',
          ],
          ask: ['r1'],
        },
        {
          id: 'change',
          title: 'The change request',
          model: { id: 'pm.intake.phasing.change', after: 1 },
          teach: [
            'A change request is a recorded request to change scope, time or budget. Someone asks “line 2 as well?”: you write down what it is, what it costs in time and money, what it yields, and what it does to the rest.',
            'The sponsor decides. That makes scope creep (scope that grows unnoticed, one small request at a time) visible and a choice. Small and quick is fine: half a page, discussed in the weekly check.',
          ],
          why: [
            'A spoken yes costs nothing at the moment itself, but the bill comes later. Writing down what it costs and what it does to the rest turns the request into a choice with a price.',
            'Half a page is small enough to write and read, and the sponsor can decide within a week. A long procedure would push people to make the request informally.',
          ],
          simpler: [
            'Think of a bar where you order rounds. Without a bill the barman keeps pouring. With a note for each round the group knows what it costs and chooses. A change request is that note.',
            'Think of a short note on the fridge: extra guest to stay, costs two evenings of cooking, brings company. Everyone reads it in half a minute and decides. That is how small you keep a change request, so that it is actually used.',
          ],
          example: {
            kind: 'faded',
            text: 'At a plastics processor a four-week diagnosis is running into the causes of high scrap on the injection moulding machines. Budget for this phase: €40,000, tolerance 10%. In week 3 the production manager asks whether you could “just” include the scrap in assembly; by your estimate that costs 5 extra consulting days at €1,000. You have now spent €34,000, with €8,000 of work still planned.',
            ask: 'Does the request fit within the tolerance, and how do you handle it?',
            reveal: 'The upper limit is €40,000 × 1.10 = €44,000. Planned without the request: €34,000 + €8,000 = €42,000, within tolerance. With the request: €42,000 + €5,000 = €47,000, above it.\n\nSo don’t do it quietly. Write a half-page change request: what it is, €5,000 and an extra week, what it yields, and that the go/no-go date moves. Put it to the sponsor. An alternative: take assembly along as a sub-question in the next phase.',
          },
          ask: ['r2'],
        },
        {
          id: 'trap',
          title: 'Criticism of phasing',
          teach: [
            'Where experts disagree: strict phasing can become slow and bureaucratic, and agile followers prefer to work in short cycles with a ranked priority list. Others point out that the go/no-go moments are exactly what stops a hopeless project from running on forever.',
            'A common mistake is a diagnosis that quietly spills over into execution, without a decision. Sharp question at the end of the diagnosis: “If we did not go on now, what would you miss?”',
          ],
          why: [
            'Each phase with a decision costs discussion, so strict phasing slows things. But without such a moment nobody stops a failing project, because there is never a natural point to choose.',
            'If everything flows on, nobody takes the decision to start and so not the decision to stop either. The question of what you would miss puts the value on the table.',
          ],
          simpler: [
            'Think of a film where the projector never stops: you cannot decide whether to keep watching. Breaks give you the chance to choose. Phasing gives a project breaks, even if each break costs some time.',
            'Think of a conversation that turns into an arrangement without anyone saying yes. Only at the question of what you would miss if we stopped now does it show what is worth it. The decision gets words.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What you hear in projects: “While you’re at it…” The most expensive four words in any project.',
      recall: [
        {
          q: 'The diagnosis is finished. The sponsor has not read the report yet, but says with enthusiasm: “Just carry on with the pilot.” What do you do?',
          options: [
            'Start, because with these words the sponsor has decided',
            'First go through the planning of the pilot with the team',
            'First show him what the pilot costs and may bring in',
            'Ask for his approval on paper, and then start the pilot',
          ],
          answer: 'First show him what the pilot costs and may bring in',
          why: 'He says yes without knowing to what. Tell him what you know now, what the pilot costs and what it brings in, and then let him choose: go on, adjust or stop. A signature records that he said yes, but does not make the decision better. Such a moment is called a go/no-go.',
        },
        {
          q: 'A project phase has a budget of €50,000 and may go 10% over it. You now expect to spend €52,000, including an approved change of €1,500. The budget was not raised for it. How much can still be added before you must go to the sponsor?',
          options: [
            '€3,000',
            '€1,500',
            '€5,200',
            '€2,000',
          ],
          answer: '€3,000',
          why: 'You may go up to €50,000 × 1.10 = €55,000. You are at €52,000, so €3,000 of room is left. The approved change is already in that €52,000, so you do not count it again. The 10% is taken over the budget, not over what you expect now.',
        },
        {
          q: 'Midway through the diagnosis the production manager asks you to include assembly. That costs 5 extra days and €5,000. The sponsor does not let you spend that much yourself. What do you do?',
          hint: 'A limit was agreed and it is being passed. Who may decide about that?',
          options: [
            'Put forward a short change request, with time, cost and yield',
            'Start on it and report it at the next check',
            'Turn it down, because the scope is fixed after the charter',
            'Take it on and settle the cost in the next phase',
          ],
          answer: 'Put forward a short change request, with time, cost and yield',
          why: 'The sponsor is in charge of this money, so the sponsor must be able to choose. The request says what it costs, what it yields and what it does to the rest of the project. If you just start, part of the money is gone before anyone said yes. A fixed scope may change, if the sponsor decides so.',
        },
        {
          q: 'After the diagnosis the sponsor was to choose whether there would be a pilot. That talk has been put off again and again. In week 6 the team is already building the pilot, and proudly. What do you do first?',
          options: [
            'Let the team build on and show the sponsor the result',
            'Have the sponsor choose this week: go on or stop',
            'Finish the report of the diagnosis neatly and send it',
            'Start tracking the pilot hours apart from the diagnosis',
          ],
          answer: 'Have the sponsor choose this week: go on or stop',
          why: 'Money goes every week to a pilot that nobody chose. The longer that lasts, the harder it becomes to stop, even if the plan is no good. Showing a result sounds nice, but by then the money has been spent. A neat report or a separate list of hours does not force a choice.',
        },
        {
          q: 'A sponsor wants to decide after each project phase whether the project goes on. Your colleague thinks that is nonsense: “The team is happy, so we go on.” What do you answer? Select all that apply.',
          kind: 'all',
          options: [
            '“True, the team is the first to notice if a project has a chance”',
            '“Such a moment stops a project that has no chance left”',
            '“With such a moment the sponsor is not needed in between”',
            '“Don’t make the demands too strict, or the project gets slow”',
          ],
          answers: ['“Such a moment stops a project that has no chance left”', '“Don’t make the demands too strict, or the project gets slow”'],
          why: 'A team can be happy while the project no longer yields anything. Without a decision such a project runs on unnoticed. It does cost time: if you ask for too much proof at each phase, the work keeps stopping. And in between you simply need the sponsor, for example when something is stuck.',
        },
        {
          q: 'A large improvement project runs in three phases, from the problem to a solution that works everywhere. Match each phase to what you do in it.',
          kind: 'match',
          pairs: [
            ['Diagnosis', 'Mapping where the loss sits'],
            ['Pilot', 'A trial on a small scale'],
            ['Roll-out', 'Introducing it wherever it belongs'],
          ],
          why: 'First you find out where it goes wrong. Then you try a solution in one place, so that a mistake costs little. If it works there, you introduce it everywhere.',
        },
      ],
      situation: {
        scene: 'As a junior Lean consultant you are in week 4 of a diagnosis at a grid operator on the backlog of connections. The diagnosis is nearly done. The sponsor says in the corridor: “Good work. Just carry on straight into the improvements, so we keep momentum. We’ll sort the proposal out later.”',
        ask: 'What do you do?',
        model: '“Great that you want to keep momentum, so do I. Let’s take an hour next week for the decision: what we found, what the next phase yields and costs, and which people we need. Then I start the week after. That way everyone knows what we’re saying yes to.” Prepare half a page with three options: large, small, or stop.',
        rubric: [
          'Values the wish to keep momentum',
          'Holds on to a conscious go/no-go decision with cost and yield',
          'Makes the decision light and quick, with options',
        ],
        pushback: {
          lines: ['“That decision is a formality. I just want you to carry on.”', '“If we wait a week for a meeting, we lose the momentum on the floor.”'],
          model: '“If it’s a formality, it costs us an hour. But the next phase asks for people from the team leads, and they want to know you’re behind it. On the floor I’ll carry on this week with the quick wins already in the diagnosis, so the momentum stays.”',
          rubric: ['Keeps the decision small in time', 'Explains what the decision means for others', 'Offers a way to keep the momentum'],
        },
      },
      sayIt: 'Explain to a sponsor in 60 seconds why you want a separate go/no-go decision after the diagnosis.',
      terms: [
        {
          term: 'Phasing',
          def: 'Cutting the project into pieces, with a decision at the end of each piece.',
        },
        {
          term: 'Diagnostic phase',
          def: 'The first phase, often two to six weeks, in which you find out where the loss sits before you promise a result.',
        },
        {
          term: 'Go/no-go decision',
          def: 'The decision at the end of a phase: continue, adjust or stop.',
        },
        {
          term: 'Tolerance',
          def: 'How much time or money may deviate before the project manager must escalate.',
        },
        {
          term: 'Change request',
          def: 'A recorded request to change scope, time or budget, with its consequences, for a decision by the sponsor.',
        },
      ],
    },
    {
      id: 'pm.intake.value',
      gist: 'A business case shows in euros what a project costs and returns; payback time is the one-off cost divided by net benefit per month.',
      title: 'What it’s worth',
      pre: [
        {
          q: 'A project costs €30,000 and yields €2,500 a month. What does that say about the project?',
          options: [
            'It pays for itself in about six months',
            'It pays for itself in about a year',
            'It pays for itself in about two years',
            'You need the OEE added before you can work out the payback period',
          ],
          answer: 'It pays for itself in about a year',
          why: 'Every month €2,500 comes back. After 12 months that is €30,000, and then you have your money back. After that you really earn from it. OEE says how well a machine runs, but you don’t need it for this sum.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'What a business case is',
          teach: [
            'Say a project costs €30,000 and yields €2,500 every month. Then you already know whether it is worth it. That is a business case: the sum that shows what a project costs, what it yields and how certain that is. For a small improvement project that is often one table, not a report.',
            'As a junior you do not make it alone, but you must understand the sum: every sponsor asks “What does it yield?”, preferably in euros. The business case belongs to Define, the first step of DMAIC. At the Analyse tollgate, the moment you decide whether you may continue, you recalculate it, now that the cause is known.',
          ],
          why: [
            'A sponsor decides with money. A table with costs, benefits and certainty lets them compare at a glance, without reading a report.',
            'In Define you still know little about the cause, so the first sum is an estimate. Once the cause is known, you can calculate more precisely.',
          ],
          simpler: [
            'Think of buying a bike to ride to work. You set side by side what it costs and what you save on travel. One simple sum, no thick report, and you can decide with it.',
            'Think of a route planner. Its first estimate of the travel time is roughly right. As soon as you know there is a traffic jam, it calculates again. A project sum works the same way.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'costs',
          title: 'What the project costs',
          teach: [
            'Take a project with a consultant and a new tool. You split the costs into two kinds. One-off costs you pay once: consultant, training, a new tool. On top of that come costs that stay, such as a licence per year or extra maintenance.',
            'Do not forget your own people’s time. Two operators four hours a week for eight weeks is 64 hours; they do not run those hours in production. Many business cases leave that out and look cheaper than they are. Count those hours at their hourly rate.',
          ],
          why: [
            'One-off costs count once, costs that stay count every year again. Mix them up and the project looks cheaper or dearer than it is.',
            'Your own people cost wages and production, even when no invoice arrives. A sum without their hours shows only the invoices.',
          ],
          simpler: [
            'Think of buying a car. You pay the purchase once, but insurance and fuel you pay again and again. Whoever looks only at the purchase price sees just part of what the car costs.',
            'Think of a house move with help from friends. It costs you no money, but those friends do not work that day. Their time is the bill nobody sees.',
          ],
          ask: ['r3', 'r5'],
        },
        {
          id: 'benefits',
          title: 'What the project yields',
          teach: [
            'Say a project removes four hours of downtime a week. Benefits are the measurable gain the project brings the organisation, expressed in money where possible. Less scrap: kilos times the material price. Less downtime: hours times what an hour of production is worth. Less overtime: hours times the overtime rate.',
            'An hour of production is worth what is left after the variable costs, such as material: the contribution margin, not the revenue. Multiply it by the hours and by the number of production weeks. Be honest about real and paper benefits: two hours less downtime a week only yields money if you can also sell those hours. Otherwise it is capacity, not euros.',
          ],
          why: [
            'Money appears only when something is sold or saved. A freed-up hour nobody buys brings in nothing, while on paper it looks like a saving.',
            'Part of every euro sold goes to material. Only the part that remains, the contribution margin, is profit the hours really yield.',
          ],
          simpler: [
            'Think of a baker who can bake an hour faster. If no customers wait for those extra loaves, he has a free hour but no extra money. Only sold bread turns time into profit.',
            'Think of a roll that sells for three euros. The baker does not keep three euros, because flour and energy come off. What is left is the real contribution per roll.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'payback',
          title: 'The payback period',
          model: { id: 'pm.intake.value.payback', after: 1 },
          teach: [
            'If a project costs €30,000 and yields €2,500 a month net, it has paid for itself after 12 months. The simplest measure is the payback period: one-off costs divided by the net benefits per month or per year (benefits minus the costs that stay). This is how you work it out: first add up the one-off costs, then the benefits per month, subtract the costs that stay, and divide.',
            'Many companies use a rule of thumb, such as “under two years”, but that differs by company and sector. Ask the controller, the company’s finance specialist: “What payback period do you consider good?”',
          ],
          why: [
            'The payback period says how long your money is tied up before it returns. That is what a sponsor wants to know, because in a short time little can go wrong.',
            'Every company has its own risks and return demands. So a limit that is fine for one company is too long for another.',
          ],
          simpler: [
            'Think of a solar panel on your roof. You divide what it cost by what you save on electricity each month, and you know after how many months it has paid for itself. After that every month is profit.',
            'Think of how long you are willing to wait for your money. One person waits a year, another three. So ask what the controller of the company considers a good waiting time.',
          ],
          example: {
            kind: 'worked',
            text: 'At a packaging plant a changeover project costs €45,000 one-off: consultant €30,000, quick-change tooling €10,000 and 100 operator hours at €50 = €5,000. The project cuts downtime by 6 hours a week. The plant can sell everything it makes, and an hour of production yields €400 contribution margin (revenue minus variable costs).\n\nBenefits: 6 × €400 = €2,400 a week; over 46 production weeks that is €110,400 a year. Payback period: €45,000 / €110,400 = 0.41 years, about 5 months.\n\nYou still ask the controller: can we really sell those extra hours? If not, it is capacity, not money.',
          },
          ask: ['r0', 'r6'],
        },
        {
          id: 'trap',
          title: 'What payback does not say',
          teach: [
            'Where experts disagree: the payback period ignores what happens after payback and how certain the benefits are. Finance people therefore often also use net present value, which you learn in the last lesson of this module. For a first conversation the payback period is clear.',
            'A common mistake: adding up benefits that overlap, such as less downtime and more output from the same hours. Then you count one hour twice. A sharp question: “On which line of the income statement will I see this?” (The income statement shows what a company earns and spends.)',
          ],
          why: [
            'A short payback says nothing about what follows. Two projects with the same time can go on very differently afterwards.',
            'A gain you cannot point to on a line of the income statement probably exists only in the sum. The question forces you to tie the benefit to real money.',
          ],
          simpler: [
            'Think of two cars that are both paid back within three years. One keeps running for ten more years, the other falls apart. The payback period does not see that difference.',
            'Think of a receipt you add up twice because two lines are about the same item. The total is wrong. Ask where the euro really lands on the account and you see it at once.',
          ],
          ask: ['r7', 'c1'],
        },
      ],
      said: 'What you hear in projects: “That easily yields a hundred grand.” Then ask: “Show me the sum.”',
      recall: [
        {
          q: 'A project costs €36,000 one-off, training included. It yields €2,300 a month, but a licence of €300 a month comes on top. What is the payback period?',
          options: [
            '14 months',
            '16 months',
            '120 months',
            '18 months',
          ],
          answer: '18 months',
          why: 'The net benefits are €2,300 − €300 = €2,000 a month. €36,000 / €2,000 = 18 months. Without deducting the licence you get nearly 16 months and the project looks better than it is.',
        },
        {
          q: 'A project saves 4 hours of downtime a week. The sponsor books that straight away as a saving of 4 × €350. When is that right?',
          options: [
            'When downtime ends below five percent of production time afterwards',
            'When the factory can also sell the extra production hours',
            'When the project has paid back within a year',
            'When the controller puts the hours on the profit and loss account',
          ],
          answer: 'When the factory can also sell the extra production hours',
          why: 'If the machine runs four hours longer but nobody buys the extra products, they sit in the warehouse. Then you have spare capacity, not money. That a controller writes it down doesn’t change that.',
        },
        {
          q: 'A project saves 3 hours of downtime a week. The factory can sell the extra products. An hour of production brings in €1,200 of revenue, and after material and other extra costs €450 of that is left. What are the benefits over 44 production weeks?',
          options: [
            '€70,200',
            '€158,400',
            '€59,400',
            '€99,000',
          ],
          answer: '€59,400',
          why: 'Making extra products also costs extra material. That is why you count what is left, the contribution margin, and not the revenue. That is 3 × €450 = €1,350 a week, and €59,400 over 44 weeks.',
        },
        {
          q: 'A consultant spends eight weeks improving a machine, together with two of your operators. The business case has the consultant, new tooling and a yearly licence. Which costs have probably been forgotten?',
          options: [
            'The licence in the years after the project',
            'The tooling that was already in the factory',
            'The hours your own people spend on it',
            'The weeks that the consultant works there',
          ],
          answer: 'The hours your own people spend on it',
          why: 'Hours spent on the project are not spent in production, so they cost money. They are on no bill, and that is why you easily forget them. The licence comes back each year and is already in there. Tooling that was already there costs the project nothing extra.',
        },
        {
          q: 'A sponsor asks what a business case for a small improvement project shows. Which things belong in it? Select all that apply.',
          kind: 'all',
          options: ['What the project yields', 'Which shift likes the project', 'How certain costs and benefits are', 'What the project costs'],
          answers: ['What the project yields', 'How certain costs and benefits are', 'What the project costs'],
          why: 'The sponsor wants to know whether he gets his money back, and how sure that is. If the benefits are a guess, he has to see that. Whether a crew likes it matters for the introduction, but not for this sum.',
        },
        {
          q: 'You add up what a project costs. What kind of costs are these?',
          kind: 'match',
          pairs: [
            ['A consultant or a training', 'Costs you make once'],
            ['A licence you pay per year', 'Costs that keep coming back'],
            ['Two operators who help four hours a week', 'Time of your own people, which you count too'],
          ],
          why: 'You pay a consultant once, a licence runs on. You get no invoice for the hours of your own operators, but in that time they make no product. That is why you count them.',
        },
        {
          q: 'You work out after how many months a project pays for itself. You start with what you spend once and end with the number of months. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Add up the one-off costs',
            'Work out the benefits per month',
            'Subtract the costs that stay: those are the net benefits',
            'Divide the one-off costs by the net benefits',
          ],
          why: 'First the costs, then the benefits, then you take off the costs that stay for the net benefits, and only then do you divide. Otherwise you divide by too large a number.',
        },
        {
          q: 'A colleague adds up “less downtime” and “more output from the same hours” as two benefits. What is the problem?',
          options: [
            'The two benefits come from the same hours, so you count them twice',
            'The benefits are not in the same unit, so you may not add them up',
            'More output is not a benefit, less downtime is',
            'The controller approves benefits from one source',
          ],
          answer: 'The two benefits come from the same hours, so you count them twice',
          why: 'The machine runs an hour longer, and in that hour you make more. That is one benefit with two names. If you count it twice, the project looks twice as good, and a controller sees that at once.',
        },
      ],
      practice: [
        {
          q: 'Your sponsor asks: “What does the project yield?” What is the best first answer?',
          options: [
            'A sum in euros: what it costs, what it yields and how certain that is',
            'I know after the pilot, so I will not name a number yet',
            'A lot, because the shifts will soon run a good deal more smoothly',
            'A report of twenty pages with the possible effects',
          ],
          answer: 'A sum in euros: what it costs, what it yields and how certain that is',
          why: 'Say, for example: “It costs €30,000, brings in about €30,000 a year, and I am fairly sure of the latter.” Then he can choose. If you wait until after the pilot, he has to decide without knowing what about.',
        },
        {
          q: 'A business case says a project brings in €50,000 a year. You wonder whether the company will really see that money. Which question helps you most?',
          options: [
            'On which line of the income statement will I see this?',
            'How many people think this project is a good idea?',
            'How long will it take before the consultant is done?',
            'Which department proposed the project?',
          ],
          answer: 'On which line of the income statement will I see this?',
          why: 'A real benefit shows in the company’s figures: more revenue or lower costs. If nobody can point to a line, the benefit probably exists mainly on paper, or it is counted twice.',
        },
      ],
      situation: {
        scene: 'You are a junior Lean consultant at a sheet metal company. The production manager wants a project to halve changeover time on the laser cutters. The finance director says in the management team: “Nice, but what does it yield? I only see costs.” The production manager looks at you.',
        ask: 'How do you handle that question?',
        model: '“Fair question. A first sum: the lasers now spend about 10 hours a week on changeovers; halving that gives 5 hours of extra capacity. If you can sell those hours, and the order book says you can, that yields roughly this much a year at your hourly rate. Against that stand the one-off costs. May I go through the sum with the controller this week, so they are your numbers?”',
        rubric: [
          'Makes a first sum with costs and benefits in euros',
          'Names the condition: capacity must be sellable',
          'Proposes checking the sum together with finance',
        ],
        pushback: {
          lines: [
            '“Consultants always make the numbers look good. Why would I believe yours?”',
            '“We don’t need that extra capacity. So it yields nothing.”',
          ],
          model: '“That’s why I want them to be your numbers: your hourly rate, your order book. If the capacity isn’t needed, you’re right that downtime alone yields no money. Then the value may lie in less overtime or smaller batches. Let’s see which line in your figures really moves.”',
          rubric: [
            'Acknowledges his scepticism and lets him supply the numbers',
            'Admits that capacity without demand is not money',
            'Looks together for a benefit that really shows in his figures',
          ],
        },
      },
      sayIt: 'Explain to a production manager in 60 seconds how you work out the payback period of an improvement project.',
      terms: [
        {
          term: 'Business case',
          def: 'The sum that shows whether a project is worth it: costs, benefits and how certain they are.',
        },
        {
          term: 'One-off costs',
          def: 'Costs you incur once, such as consultant, training or tooling.',
        },
        {
          term: 'Benefits',
          def: 'The measurable gain the project brings the organisation, expressed in money where possible.',
        },
        {
          term: 'Payback period',
          def: 'One-off costs divided by the net benefits per month or year: how long until the project pays for itself.',
        },
      ],
    },
    {
      id: 'pm.intake.proposal',
      gist: 'A proposal of three to five pages starts with the client\'s own problem, then gives approach, result and price.',
      title: 'Writing the proposal',
      pre: [
        {
          q: 'After an intake at a dairy plant you write a proposal. How do you open the first page?',
          options: [
            'With the team’s CVs and the firm’s references',
            'With the client’s situation and problem, in their own words',
            'With the price and the payment terms, so it is clear at once what it costs',
            'With the firm’s method and how it has worked before',
          ],
          answer: 'With the client’s situation and problem, in their own words',
          why: 'If he reads his own problem in the first line, he reads on. Who you are and how you work he only wants to know after that. If you start with the price, he sees an amount and doesn’t know yet what for.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'What a proposal is',
          teach: [
            'Say that after the intake at a dairy plant the client says: “Just send a proposal.” A proposal is the document in which you offer the client an approach, a result and a price. It follows the intake and often forms the basis of the assignment. In DMAIC it belongs to Define, the first step.',
            'A good proposal is short, often three to five pages. After the first page the client must know: they understand my problem, this is what they will do, this is what it yields, and this is what it costs.',
          ],
          why: [
            'A client reads a proposal between other things. What is not clear in the first minute is not read or not understood.',
            'Four questions decide whether they say yes: do they get me, what will they do, what does it yield, what does it cost. If the first page answers them, the rest only has to support it.',
          ],
          simpler: [
            'Think of a leaflet in your letterbox. What you do not grasp in a few seconds goes in the paper bin. A proposal must say just as quickly what it is about.',
            'Think of a cook showing you a menu. You want to know what you get, what it costs and whether he understands what you feel like eating. If that is at the top, you read on.',
          ],
          ask: ['r4'],
        },
        {
          id: 'scq',
          title: 'The opening in three sentences',
          model: { id: 'pm.intake.proposal.scq', after: 0 },
          teach: [
            'A good proposal does not start with yourself but with the client’s problem. For that you use SCQ: situation, complication, question; your answer follows. Barbara Minto describes this structure in The Pyramid Principle. Situation: “You deliver 92% of orders on time.” Complication: “Customers demand 98%, and two large customers threaten to leave.” Question: “How do you reach 98% within a year?”',
            'Use the words the client used in the intake. Then they recognise their own story and know you listened.',
          ],
          why: [
            'The situation is something the client already agrees with, so you start on common ground. The complication then follows from facts both sides accept, so it reads as a shared worry, not an attack.',
            'A client trusts their own words. If they hear them back, they see that you understand the problem the way they see it.',
          ],
          simpler: [
            'Think of a doctor who starts with: “You have had trouble with your knee for weeks, and walking no longer works.” You nod, and then listen openly to what he proposes. First your story, then his answer.',
            'Think of a friend who uses your own words when he sums up your problem. You feel heard. A different word can already give the feeling that he is solving another problem.',
          ],
          ask: ['r0'],
        },
        {
          id: 'approach',
          title: 'The approach and options',
          teach: [
            'After the opening comes the approach in phases, with what you deliver per phase. Make the approach concrete: “weeks 1 to 3: baseline and diagnosis on lines 2 and 3”, not “a thorough analysis”. Also say what you need from the client (people, data, time), who is in the team, what the plan is and which assumptions you make.',
            'Offer options where you can: a small and a large variant. If a client hesitates over a large proposal of twenty consulting days, add a small variant with only the diagnosis. Then their question is no longer “yes or no?” but “which one?”',
          ],
          why: [
            'A vague approach can be read differently by every client and leads later to a quarrel about what was promised. Weeks and places can be checked.',
            'With one proposal the client chooses between yes and no, and no is the safe choice. With two variants they choose which fits, and then they often say yes.',
          ],
          simpler: [
            'Think of a builder who says: “I will do the kitchen.” That can mean anything. If he says: “Monday the old one out, Thursday the new one in”, you know what you get and can check it.',
            'Think of a restaurant with one menu: you take it or you leave. With two menus you choose. The same happens with a proposal that has a small and a large variant.',
          ],
          example: {
            kind: 'worked',
            text: 'After an intake at a dairy plant you write a proposal with your manager. SCQ: “The filling line runs 3 shifts (situation). With more small orders the line now changes over 6 times a day, and the extra volume for a new customer no longer fits (complication). How do you make room for that volume within 4 months without a fourth shift? (question)”\n\nApproach: phase 1 diagnosis (3 weeks), phase 2 pilot on changeover and cleaning (6 weeks). From the client: 2 operators and a shift leader. Two options: diagnosis only, or both phases.\n\nPrice: 20 consulting days at €1,000 with a 15% margin for a fixed price, so €23,000.',
          },
          ask: ['r3'],
        },
        {
          id: 'price',
          title: 'The price: fixed or time-based',
          teach: [
            'Say the client wants certainty about the total amount. Then a fixed price fits: the client pays an agreed amount for an agreed result. The risk of overrun lies with the firm, which therefore often adds a margin. With time and materials the client pays for the hours worked.',
            'A fixed price gives the client certainty, but needs a sharp scope. Time and materials is flexible, but the client carries the risk. You work out a fixed price like this: consulting days times the day rate, plus the margin. Costs you charge separately, such as travel, are not part of that fixed price.',
          ],
          why: [
            'Whoever pays for the overrun watches the overrun most. With a fixed price that is the firm, with time and materials the client. The margin is the price the firm asks for that risk.',
            'A fixed price only works if both sides see the same scope. If it is vague, every extra question becomes a discussion about what was included.',
          ],
          simpler: [
            'Think of a taxi. A fixed price up front is pleasant, because you know what you pay, even when the driver sits in a traffic jam. On the meter you pay for the jam yourself. That is how the risk shifts.',
            'Think of a handyman who names a fixed price for a wall. He adds a little for what goes wrong. A clearly described job makes that amount smaller.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'trap',
          title: 'Value, “we” and the sponsor',
          teach: [
            'Where experts disagree: some advisers argue for value-based pricing, a price based on what the result is worth to the client, sometimes a share of the measured savings. Others find that hard to measure and a source of disputes.',
            'A common mistake: a proposal that is mostly about the firm. A sharp test: count how often “we” appears and how often the client’s name does. Read it to your sponsor before it is sent officially; surprises do not belong in a proposal.',
          ],
          why: [
            'A price by value ties the firm to the result, but needs a measurement both sides agree on. Without it the discussion is about the number instead of the work.',
            'A sponsor who already knows the proposal can correct mistakes and stands behind it. A surprise in an official document feels to them like a trap.',
          ],
          simpler: [
            'Think of a hairdresser who wants to be paid by how happy you are with your hair. Who measures that, and who decides what happy is? Without that it is a source of quarrels.',
            'Think of an invitation that is half about the host. The guest does not feel invited. A proposal that only talks about the firm gives the client that same feeling.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What you hear in projects: “Just send a proposal and we’ll look at it.” Better to call first: a proposal nobody expects ends up at the bottom of the pile.',
      recall: [
        {
          q: 'A strong proposal starts with the client: how things go now, what is wrong and which question follows from that. This is called an SCQ. Which opening does that?',
          options: [
            '“We are a firm with twenty years of experience in improvement projects in industry.”',
            '“We propose to work in three phases, with a fixed price per phase and a go/no-go at the end.”',
            '“You deliver 92% on time, customers demand 98% and two threaten to leave. How do you reach 98% in a year?”',
            '“You asked for a proposal; here we send our approach and a price quote for the first quarter of the project.”',
          ],
          answer: '“You deliver 92% on time, customers demand 98% and two threaten to leave. How do you reach 98% in a year?”',
          why: 'First the situation (92% on time), then what is wrong, the complication (customers demand 98% and threaten to leave), then the question. That way the client recognises itself. The other openings are about the firm, the approach or the price.',
        },
        {
          q: 'A client wants certainty about the total amount and the scope is sharply described. Which pricing form fits, and who then carries the risk of overrun?',
          options: [
            'Time and materials, and the risk lies with the client',
            'Time and materials, and the risk lies with the firm',
            'Fixed price, and the risk lies with the firm',
            'Fixed price, and the risk lies with the client',
          ],
          answer: 'Fixed price, and the risk lies with the firm',
          why: 'With a fixed price the client pays an agreed amount for an agreed result; overrun is for the firm, which therefore often adds a surcharge. With time and materials the client carries that risk.',
        },
        {
          q: 'A proposal counts 24 consulting days at €950, with a 10% surcharge for a fixed price. The firm charges the €600 travel costs separately. What is the fixed price for the consulting work?',
          options: [
            '€22,800',
            '€25,080',
            '€25,740',
            '€20,520',
          ],
          answer: '€25,080',
          why: '24 × €950 = €22,800; with a 10% surcharge that is €22,800 × 1.10 = €25,080. The travel costs are not part of the fixed price for the consulting work.',
        },
        {
          q: 'A client hesitates over a large proposal of 20 consulting days. What do you add?',
          options: [
            'A small version: just the diagnosis, next to the large one',
            'A 10% discount if he signs within a week',
            'A second proposal from a fellow firm for comparison',
            'An extra page with references from earlier clients',
          ],
          answer: 'A small version: just the diagnosis, next to the large one',
          why: 'He says yes more easily to something small, and after the diagnosis he knows whether he trusts you. He now chooses between small and large, instead of between yes and no. With a discount it is still a large proposal.',
        },
        {
          q: 'The director may read only the first page of your proposal. Then he decides whether to read on. What do you put there in any case? Select all that apply.',
          kind: 'all',
          options: ['How long your firm has existed', 'What his problem is, in his words', 'What the project costs', 'What it brings him'],
          answers: ['What his problem is, in his words', 'What the project costs', 'What it brings him'],
          why: 'After the first page the client knows: they understand my problem, this is what they will do, this is what it yields and this is what it costs. How long a firm has existed tells him nothing yet about his own problem.',
        },
        {
          q: 'You are making a proposal for a client. It must be about them and not about your firm, and your sponsor must not be surprised by it. Put the steps in the right order.',
          kind: 'order',
          items: ['Write a first version of the proposal', 'Count in it how often “we” and the client’s name appear, and adjust it', 'Read the adjusted version to your sponsor', 'Work in his remarks and send the proposal officially'],
          why: 'If “we” appears much more often than the client’s name, the proposal is too much about you. You improve that before the sponsor hears it. And you can work in his remarks as long as it has not been sent.',
        },
      ],
      situation: {
        scene: 'Your manager asks you, as a junior Lean consultant, to write the first draft of a proposal for a grid operator: shorten the lead time of business connections. In the intake the director said: “We’re judged on 18 weeks on average; the regulator and customers want 12.” Your manager wants a draft on Monday.',
        ask: 'How do you set up the first page?',
        model: 'SCQ in their words. Situation: business connections take 18 weeks on average. Complication: customers and regulator want 12, and the backlog is growing. Question: how do you reach 12 weeks within a year, with the people you have? Then in one paragraph the approach in two phases, what it yields, what we need from them, and two options with a price.',
        rubric: [
          'Opens with situation, complication and question in the client’s words',
          'Gives approach, result and the client’s required input concretely',
          'Offers options with a price',
        ],
        pushback: {
          lines: [
            '“Why start with their situation? They know it. Start with what we can do.”',
            '“Two options? Then they pick the small one and we earn less.”',
          ],
          model: '“True, they know their situation. That’s exactly why: if they see their own words back, they know we listened, and they read on. On the options: if they pick the small one, we’re in, and the diagnosis shows what the next step yields. Without a choice, ‘no’ is an option too.”',
          rubric: [
            'Acknowledges the manager’s point',
            'Explains what the opening and the options give the client and the firm',
            'Holds on to the structure without pushing too hard',
          ],
        },
      },
      sayIt: 'Explain to a colleague in 60 seconds how you build a proposal, from SCQ to price.',
      terms: [
        {
          term: 'Proposal',
          def: 'The document in which you offer the client an approach, result and price.',
        },
        {
          term: 'SCQ',
          def: 'Situation, complication, question: an opening that sets out the client’s problem in his words (Minto).',
        },
        {
          term: 'Fixed price',
          def: 'The client pays an agreed amount for an agreed result; the firm carries the risk of overrun.',
        },
        {
          term: 'Time and materials',
          def: 'The client pays for the hours actually worked; he carries the risk of overrun.',
        },
      ],
    },
    {
      id: 'pm.intake.no',
      gist: 'When you see red flags, do not just refuse: start from their goal, name the risk and offer an option to rebuild the project.',
      title: 'Saying no, or reshaping',
      pre: [
        {
          q: 'A client wants a project, but nobody on his side has time to take part. What is the most likely outcome?',
          options: [
            'A faster project, because the consultant is not distracted by the team',
            'A cheaper project, because fewer client hours are booked',
            'A report that reads well, but no lasting change',
            'Good results, because the sponsor frees people once it is running',
          ],
          answer: 'A report that reads well, but no lasting change',
          why: 'Nobody at the client thought along, so later nobody knows how to keep it going. People seldom become available later. So ask for them before the start, or don’t begin.',
        },
      ],
      parts: [
        {
          id: 'flags',
          title: 'Red flags at intake',
          teach: [
            'Say a client wants a project, but nobody on their side has time for it. That is a red flag: a sign at intake that the project will probably fail as set up. The common ones: no sponsor who can decide; the solution is fixed and you’re only asked to sign it off; no time from their people; a goal nobody can measure; a deadline set before anyone knows the problem.',
            'One flag is normal. Three means the project will probably fail, with your name on it. The sponsor is the manager who pays for the project and stands behind it; without someone who can decide, every decision hangs.',
          ],
          why: [
            'Each flag removes something a project needs: a decider, room to change, time or a measurable goal. Without it the project sinks before it starts.',
            'One shortage you can often absorb. With three at once too little is left to carry the work, and the outcome falls on the one who put their name under it.',
          ],
          simpler: [
            'Think of building a house. If one wall is missing, you can solve it. If the roof is missing too and nobody may approve the plans, it stops being a house.',
            'Think of a car with a light on the dashboard. One light can wait. If three are on, you know the trip will probably not end well and you go to the garage first.',
          ],
          ask: ['r0'],
        },
        {
          id: 'hidden',
          title: 'The hidden agenda',
          teach: [
            'Say a client asks for an analysis “to plan better”, but the director actually wants to justify a reorganisation with it. That is a hidden agenda: the real reason for the project differs from the one you are told. It rarely gets said out loud.',
            'Signs: the conclusion seems decided before the analysis, people avoid the question “what will you do with the result?”, or some departments are left out of the interviews. Ask it directly and kindly: “What decision will this help you make?”',
          ],
          why: [
            'A hidden agenda is invisible, but its traces are not: a fixed conclusion, an avoided question, a skipped department. Whoever knows those traces can search with purpose.',
            'An open question about the decision is no accusation. The answer shows what the result will be used for, even when the client first talks around it.',
          ],
          simpler: [
            'Think of a friend who suddenly asks many questions about your holiday. If you notice he is looking for a house for that week himself, his questions make sense at once. The real reason decides what he does with your answer.',
            'Think of someone who says he is just looking around in a shop. If you kindly ask what he is looking for, you usually hear the real reason.',
          ],
          ask: ['r4'],
        },
        {
          id: 'reshape',
          title: 'Reshape before you refuse',
          teach: [
            'Say a client wants four lines in three months, without a planner. Reshape before you refuse. Most bad projects have a good one inside. To rescope is to reshape a project into a smaller or different one that can succeed.',
            'Offer a sharper version: “Instead of all four lines in three months, let’s do line 2 in six weeks, with two operators per shift freed up four hours a week. If it works, we scale up.” Smaller scope, real commitment, proof first.',
          ],
          why: [
            'A smaller project with a real commitment has more chance than a big one with a vague one. It delivers proof quickly, and proof convinces the client more than your opinion.',
            'A bare refusal leaves the client empty-handed with the same wish. An offer gives them a way to go on after all.',
          ],
          simpler: [
            'Think of a friend who wants to convert the whole attic while nobody has time. You do not say no, you suggest doing one room first. If that works, you go on.',
            'Think of a cook asked to feed two hundred guests with one stove. He starts with a trial evening for a small group. Then everyone knows whether it works.',
          ],
          example: {
            kind: 'faded',
            text: 'A machine builder asks you to “halve lead times (the weeks from order to delivery) across the whole plant in three months”. There is no time budgeted for their people, and the director will be away for half that period. One product family (a group of similar products made the same way) accounts for 35% of volume and now has a lead time of 6 weeks.',
            ask: 'Which red flags do you see, and how do you reshape the project?',
            reveal: 'Red flags: no sponsor present, no time from their people, unrealistic scope. Three flags: as it stands, it will probably fail.\n\nReshape instead of refusing: one product family, eight weeks, a named deputy sponsor, and 4 hours a week from the planner and one team lead. Target: lead time for that family from 6 to 4 weeks. If the director agrees, the result becomes the case for the rest of the plant.',
          },
          ask: ['r1'],
        },
        {
          id: 'pushback',
          title: 'Pushing back in three steps',
          model: { id: 'pm.intake.no.pushback', after: 0 },
          teach: [
            'How to push back: start from their goal, name the risk, then offer an option. “You want shorter lead times by summer. Without anyone from planning involved, I expect we deliver a report, not shorter lead times. That’s not worth your money. What I can propose is…”',
            'Never say “that’s not possible” without an alternative. Experts differ on whether a junior should ever refuse alone; most firms want a partner (the most senior adviser of the firm) or manager in that decision.',
          ],
          why: [
            'If you start from their goal, you stand on the same side. The risk then sounds like concern for their result and not like an excuse to do nothing.',
            'An option turns a refusal into a next step. Whoever only says “no” leaves the client with their problem, and they look elsewhere.',
          ],
          simpler: [
            'Think of a friend who wants to join your mountain hike without shoes. You say: you want to reach the top, without shoes it will be your feet, how about these shoes? Goal, risk, option.',
            'Think of a shopkeeper who says a product is out of stock but points to a nearly identical one. That feels like help, not like a refusal.',
          ],
          ask: ['r2', 'r5'],
        },
        {
          id: 'checkpoint',
          title: 'Conditions and a checkpoint',
          teach: [
            'Say the client still insists on their plan. Then put the conditions in writing and agree a checkpoint: a fixed moment to decide whether to continue, stop or rescope. “If the planners aren’t involved by week 4, we stop or rescope.”',
            'When you’re unsure, involve your own manager before you commit. Saying no well often raises your credibility; clients remember who was honest with them. A sharp question to yourself: “Would I bet my own money that this works?”',
          ],
          why: [
            'A condition on paper is hard to forget or deny. A fixed decision moment forces everyone to check whether the agreement still holds, before the damage is big.',
            'A client who heard you warn them honestly believes you sooner later on. Your advice then weighs more than that of someone who always says yes.',
          ],
          simpler: [
            'Think of a hike with an agreement: if we are not at the hut by noon, we turn back. You do not decide in the dark, but beforehand, with a map in your hand.',
            'Think of a friend who honestly says your plan has a risk. If it goes wrong later, you know he said so. You trust such a person sooner next time.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What you hear in projects: “Can you just put it in a report? Then we can move forward.”',
      recall: [
        {
          q: 'You do an intake at a machine builder and see four signals. Which signal is the strongest red flag for the project?',
          options: [
            'The client is sceptical about consultants and wants a trial period first',
            'Nobody on the client side can decide whether people are freed up',
            'The data is spread over three Excel files and an old system',
            'The deadline is six months away and was set after a first look at the data',
          ],
          answer: 'Nobody on the client side can decide whether people are freed up',
          why: 'If nobody can free up people, you are alone after a week. You can clean up messy data, and you can convince a client who first wants a trial with good work. So first find someone who is allowed to decide.',
        },
        {
          kind: 'best',
          q: 'At an intake you see three red flags and expect the project to fail. What is your best first move?',
          options: [
            'Offer a smaller, sharper version with real commitment',
            'First bring in your own manager before you commit to anything',
            'Politely refuse, with a short explanation of the risk',
            'Agree and adjust after two weeks',
          ],
          answer: 'Offer a smaller, sharper version with real commitment',
          close: 'First bring in your own manager before you commit to anything',
          why: 'You can still refuse later. A smaller project for which the client really frees up people and time does have a chance. Bringing in your manager is better when you are junior and unsure whether you may make such a counter-offer.',
        },
        {
          q: 'The sponsor wants to improve all production lines in three months, but has no planner free. You think it will not work like this. Which answer helps him most?',
          options: [
            '“All lines in three months without a planner is not feasible. Let us talk about it again later on.”',
            '“Our method needs a planner. Without a planner we do not start, that is simply how we work here.”',
            '“We will do our best, but we cannot promise it. We will see after three months how far we are.”',
            '“You want all lines better fast. Without a planner you only get a report. Shall we do line 2 in six weeks?”',
          ],
          answer: '“You want all lines better fast. Without a planner you only get a report. Shall we do line 2 in six weeks?”',
          why: 'This answer starts with his goal, names the risk and offers something that can be done. He can say yes to that. Just “that is not possible”, your method as an excuse or a vague promise give him nothing to decide on.',
        },
        {
          q: 'You think your client’s plan is too risky, but he wants to do it that way anyway. You go along. What do you agree before you start?',
          options: [
            'That an extra consultant joins, so that the plan is finished sooner',
            'That your rate goes down, so that the client puts less money at risk',
            'That your conditions are on paper and you decide in week 4 whether to go on',
            'That you discuss the conditions of the plan orally once something chafes',
          ],
          answer: 'That your conditions are on paper and you decide in week 4 whether to go on',
          why: 'With the conditions on paper everyone knows where they stand. And in week 4 you can stop or adjust without a quarrel, because that moment was already fixed. More people or a lower rate do not make the plan less risky.',
        },
        {
          q: 'A director asks you to investigate a department, “to plan better”. You get the feeling that he is keeping the real reason to himself. Which things make that suspicion stronger? Select all that apply.',
          kind: 'all',
          options: [
            'A new organisation chart is already lying on his desk',
            'There is one team you need not talk to, he says',
            'He says openly that the project may cost jobs',
            'When you ask what he will do with the result, he changes the subject',
          ],
          answers: [
            'A new organisation chart is already lying on his desk',
            'There is one team you need not talk to, he says',
            'When you ask what he will do with the result, he changes the subject',
          ],
          why: 'If the conclusion is ready, a team is missing or he dodges your question, there may be a hidden agenda. One signal can be chance, three hardly. That jobs may go is nasty news, but he does tell you. Ask calmly: “Which decision does this help you take?”',
        },
        {
          q: 'A team leader wants to bring in a new handover form on all shifts on Monday, without a trial. You find that too risky and say three things. Put them in a good order.',
          kind: 'order',
          items: ['“You want nothing to be left behind at the shift change.”', '“If the form is wrong, it goes wrong everywhere at once.”', '“Shall we first try it on one shift for a week?”'],
          why: 'First the goal, so you stand on the same side, then the risk, and then an option. That turns a refusal into a next step.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. A manager asks you to “prove” that the field teams are causing the delays, ahead of a reorganisation (a change in departments, roles or jobs) that seems to have been decided already.',
        ask: 'How do you respond?',
        model: '“I understand you need a clear picture before the reorganisation. I can’t start from the conclusion: the field teams will see it, and nothing I find will be trusted. What I can do is map in four weeks where the delays actually come from, across planning, materials and the field. If it’s the field teams, the data will show it.”',
        rubric: [
          'Addresses the hidden agenda without accusing anyone',
          'Explains the risk in the client’s own interest: a result nobody trusts',
          'Offers a reshaped, neutral alternative with a time frame',
        ],
        pushback: {
          lines: [
            '“It’s obviously the field teams. I just need the numbers to show it. That’s what we’re paying you for.”',
            '“If you won’t do it, I’ll find another firm that will. Think about what that means for your firm.”',
          ],
          model: '“I understand you need a solid basis for the decision. I can give you the real causes of the delays, with numbers, and if the field teams are a big part, it will show. What I can’t do is start from the answer. That protects you too, if anyone checks it later.”',
          rubric: [
            'Acknowledges the need behind the request',
            'Holds firm on not starting from a fixed conclusion',
            'Offers a concrete alternative that still helps him',
          ],
        },
      },
      sayIt: 'Explain to your own manager in 60 seconds why you want to reshape a project the client already wants to sign.',
      terms: [
        {
          term: 'Red flag',
          def: 'A sign at intake that the project is likely to fail as set up.',
        },
        {
          term: 'Hidden agenda',
          def: 'A real reason for the project that differs from the one you are told.',
        },
        {
          term: 'Rescope',
          def: 'Reshape the project to a smaller or different scope that can actually succeed.',
        },
        {
          term: 'Checkpoint',
          def: 'An agreed moment to decide whether to continue, stop or rescope.',
        },
      ],
    },
    {
      id: 'pm.intake.sensitivity',
      gist: 'Test the two or three assumptions the business case depends on most, and correct your optimism with real outcomes of similar projects.',
      title: 'A business case that holds',
      pre: [
        {
          q: 'A business case says: the project brings in €20,000 a year and is paid back after exactly 3 years. The company does not accept longer. What is still missing?',
          options: [
            'A higher discount rate, so that the outcome of the case becomes more certain',
            'A second payback time for costs that stay, such as a licence for the project',
            'An extra page with the sources and with the name of who estimated the project',
            'A range: what happens to the payback if the project brings in less?',
          ],
          answer: 'A range: what happens to the payback if the project brings in less?',
          why: 'If the benefit is slightly disappointing, the payback takes too long at once. One number does not show that. So also calculate with a low and a high estimate. That is called a sensitivity analysis.',
        },
      ],
      parts: [
        {
          id: 'sens',
          title: 'What if it falls short',
          model: { id: 'pm.intake.sensitivity.sens', after: 1 },
          teach: [
            'Say a business case states: benefits €20,000 a year, payback of exactly 3 years, the company’s limit. What if the benefits fall short? A sensitivity analysis shows how the outcome changes if an assumption turns out differently. What if the benefits are 25% lower? What if the project starts two months later?',
            'Pick the two or three assumptions that matter most and work them through. Often one assumption turns out decisive, for example whether the extra capacity can be sold. That is where your diagnosis should focus. In DMAIC you recalculate it at the Analyse tollgate, once the cause is known.',
          ],
          why: [
            'A single number hides how fragile it is. By moving one assumption at a time you see which one hits the outcome most, and that is the one you must check.',
            'Your time is limited. Working through two or three assumptions shows where research buys the most certainty, instead of checking everything equally thoroughly.',
          ],
          simpler: [
            'Think of a table on four legs. You wobble each leg and see that one is loose. You tighten that one and leave the others alone. That is how you find what matters.',
            'Think of planning a trip with a tight connection. If the train is a few minutes late, you miss the link. That one change decides your whole trip, so you look mostly there.',
          ],
          ask: ['r0', 'r4'],
        },
        {
          id: 'correct',
          title: 'Correcting optimism with facts',
          teach: [
            'Say two earlier projects reached only 80% of their estimated benefits. Then your new estimate is probably too high as well. People systematically overestimate benefits and underestimate costs and time. That is called optimism bias. Kahneman and Tversky called it the planning fallacy (1979); Bent Flyvbjerg showed with large datasets that most large projects overrun.',
            'His remedy is reference class forecasting: take a reference class, a group of comparable projects, and look at how they really went. Adjust your numbers to that, instead of to your own best guess. If they reached 80%, calculate with 80% of the new estimate.',
          ],
          why: [
            'Whoever makes a plan sees the plan and not the things that go wrong. Earlier projects show what really went wrong, which you do not foresee yourself.',
            'A sponsor’s estimate is an expectation. The outcome of comparable projects is a measurement. A measurement weighs more than an expectation.',
          ],
          simpler: [
            'Think of someone who estimates the job is done in an afternoon. The previous times it took two days every time. So you plan for two days. What happened before predicts better than his good will.',
            'Think of a friend who always says he will be there in ten minutes and arrives half an hour late every time. You calculate with that delay, not with what he says.',
          ],
          ask: ['r3', 'r1'],
        },
        {
          id: 'npv',
          title: 'Bringing later euros back',
          model: { id: 'pm.intake.sensitivity.npv', after: 1 },
          teach: [
            'Say you get a hundred euros today or in three years. Today is better: you can invest it now, or borrowing costs money. That is why finance people often calculate with net present value (NPV): you divide future benefits by (1 + r) to the power of the year. The r is the discount rate: the minimum return the company expects. It differs by company; 8 to 10% is common, but ask the controller.',
            'An example: investment €100,000, benefits €50,000 a year, three years, 8%. Year 1: 50,000 / 1.08 = €46,296. Year 2: 50,000 / 1.08² = €42,867. Year 3: €39,692. Together €128,855, minus the investment: NPV about €28,855. Positive means: more than the minimum return. Let the controller do the sums; you need to understand what the number says.',
          ],
          why: [
            'A euro that comes later cannot be used now, and you run the risk that it never comes. Discounting puts all euros at the same point in time, so you can add them up fairly.',
            'The discount rate is the bar the project has to clear. If profit remains after subtracting it, the project beats what the company could otherwise have done with the money.',
          ],
          simpler: [
            'Think of a savings account. An amount you have now grows with interest. An amount you only get later has missed that growth. That is why it is worth something now and less later.',
            'Think of the difference between a cake now and a cake in three years. You would rather have it now. If you do want it later, it must be bigger. That extra piece is the bar for the project.',
          ],
          ask: ['r2'],
        },
        {
          id: 'tell',
          title: 'Answering the finance director',
          teach: [
            'Say the finance director asks: “How certain is that payback?” Answer in four steps: work through a setback, say what the payback becomes then, say it depends mainly on those benefits, and propose to start small and measure.',
            'That is how an uncertain yes becomes a small, smart step: first invest in part and measure, then decide about the rest. You do not give the director an evasive answer, but a number and a plan.',
          ],
          why: [
            'A director who hears “not certain” wonders how bad it can get. A number for the bad case answers that question, and a small trial limits the loss.',
            'Measuring before you invest everything replaces an estimate with a fact, and does so at a small part of the cost.',
          ],
          simpler: [
            'Think of new shoes you want to buy for a long hike. You first walk a round in them. If they pinch, you have not wasted a large amount. A small trial gives you certainty.',
            'Think of a friend who asks whether you are sure a restaurant is good. You do not say yes, you say: the reviews are good, but let us first taste one dish.',
          ],
          example: {
            kind: 'faded',
            text: 'An investment in quick-change systems in an injection moulding department costs €60,000. The production manager expects €20,000 of benefits a year, so a payback period of 3 years; the company’s limit is 3 years. Two earlier projects in the plant show that benefits came out about 25% lower than estimated. The finance director asks: “How certain is that 3 years?”',
            ask: 'Work through the setback and say what you answer the finance director.',
            reveal: 'With 25% lower benefits: €20,000 × 0.75 = €15,000 a year. Payback period: €60,000 / €15,000 = 4 years, above the limit.\n\nAnswer: “In the expected case 3 years, right on the limit. If the benefits fall short like on the last two projects, 4 years. So it depends mainly on those benefits. My advice: first convert one machine for €15,000 and measure for three months. Then you know before you invest in the rest.” So an uncertain yes becomes a small, smart step.',
          },
          ask: ['r6'],
        },
        {
          id: 'range',
          title: 'A range, and the disagreement',
          teach: [
            'Say an improvement project yields benefits somewhere between €10,000 and €30,000 a year. Where experts disagree: some find NPV false precision for small improvement projects, because the benefits themselves are uncertain; they use payback with a range. Others want every project compared the same way.',
            'Always present a range: low, expected, high. Low is what happens if the benefits fall short, expected is your best estimate, high is if they exceed it. A sharp question to ask yourself: “At what setback does this project become a bad idea, and how likely is that?”',
          ],
          why: [
            'A number precise to the euro suggests a certainty that is not there. A range shows the uncertainty and lets the sponsor choose what they dare.',
            'Comparing in the same way makes projects fairly comparable, but is only as precise as the weakest estimate in it. Each side sees something the other misses.',
          ],
          simpler: [
            'Think of a weather forecast. “Tomorrow between ten and twenty degrees” is more honest than “seventeen degrees”. You take a jacket and can prepare.',
            'Think of two people who both want to calculate a route to the mountain. One calculates to the minute, the other looks at the weather and allows room. Both have a point.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What you hear in projects: “This is a conservative estimate.” Then ask: “Compared with what?”',
      recall: [
        {
          q: 'For an investment in new tooling you do a sensitivity analysis: you change an assumption and see what happens to the outcome. Which question from the sponsor can you answer with it?',
          options: [
            '“How far may the benefits fall before it no longer pays?”',
            '“How much of their estimated benefits did earlier projects achieve?”',
            '“How much are the benefits of the third year worth today?”',
            '“How much is left once the ongoing costs are taken off?”',
          ],
          answer: '“How far may the benefits fall before it no longer pays?”',
          why: 'You lower the benefits step by step and see where the payback period gets too long. Earlier projects tell you how likely such a setback is: a good next question, but a different calculation. Choose the two or three assumptions that matter most.',
        },
        {
          q: 'An investment of €132,000 would yield €40,000 a year. Comparable projects show that benefits came out 40% lower than estimated. What is the payback period if you count with that correction?',
          options: [
            '3.3 years',
            '5.5 years',
            '2.0 years',
            '4.6 years',
          ],
          answer: '5.5 years',
          why: 'The corrected benefits are €40,000 × 0.6 = €24,000 a year. €132,000 / €24,000 = 5.5 years, against 3.3 years on the own estimate. You correct the benefits, not the payback period.',
        },
        {
          q: 'A project brings in €50,000 in three years’ time. The controller divides that amount by 1.08³ and works with about €39,700. A colleague calls that nonsense: the money does come in, doesn’t it? What is the controller’s reason?',
          options: [
            'The benefits often turn out lower in later years than estimated',
            'Money you have now can earn a return for three years',
            'The machine is worth less in three years than it is now',
            'The ongoing costs still have to be taken off the benefits',
          ],
          answer: 'Money you have now can earn a return for three years',
          why: 'At a return of 8 percent €39,700 grows to €50,000 in three years. So to the company the two are worth the same. An estimate that is too rosy is a real problem too, but you correct that with figures from earlier projects, not with this division. This is called discounting to present value.',
        },
        {
          lintOk: 'Een hogere rente of een laag bedrag zijn echte manieren om voorzichtig te rekenen; de les kiest er een andere.',
          q: 'Your sponsor estimates a project’s benefits at €40,000 a year. Two earlier projects in the plant achieved 70% of their estimate. Now it will go better, he says, but without figures. What do you put in the business case?',
          options: [
            '€40,000, with a sentence about the two earlier projects',
            '€40,000, with a higher interest rate to be careful',
            '€20,000, so that the result almost certainly beats it',
            '€28,000, with a low and a high amount next to it',
          ],
          answer: '€28,000, with a low and a high amount next to it',
          why: '70% of €40,000 is €28,000: that is how it really went here. With a low and a high amount next to it everyone sees how much it may differ. A sentence next to €40,000 is honest, but people remember the amount. Taking half is a guess too, just in the other direction.',
        },
        {
          q: 'You test the business case of a project with a sensitivity analysis. Which questions belong to it? Select all that apply.',
          kind: 'all',
          options: [
            'What if the benefits are 25% lower?',
            'What if the project starts two months later?',
            'How often does the consultant visit?',
            'At what setback does the project become a bad idea?',
          ],
          answers: [
            'What if the benefits are 25% lower?',
            'What if the project starts two months later?',
            'At what setback does the project become a bad idea?',
          ],
          why: 'You keep changing one thing: lower benefits, a later start. That way you see how much may go wrong before the project loses money. How often the consultant drops by doesn’t change the sum.',
        },
        {
          q: 'You are not sure how much a project will bring in. So you make three estimates: low, expected and high. What does each estimate mean?',
          kind: 'match',
          pairs: [
            ['Low', 'This is what it brings in if things disappoint'],
            ['Expected', 'This seems the most likely to you'],
            ['High', 'This is what it brings in if things go well'],
          ],
          why: 'Together the three show how uncertain you are. If the project is still worth it at the low estimate, you can start with an easy mind.',
        },
        {
          q: 'The finance director asks how certain your payback is. Put your answer in the right order.',
          kind: 'order',
          items: [
            'Work through what a setback in the benefits does',
            'Say what the payback becomes then',
            'Say that the outcome therefore depends mainly on those benefits',
            'Propose to start small and measure',
          ],
          why: 'The director asked for a number, so you work that out first and name it at once. Then he also understands why the benefits matter so much. With a small trial you can then really measure them, before he pays for everything.',
        },
      ],
      situation: {
        scene: 'As a junior Lean consultant you have built a business case with your manager for a grid operator: a new planning method should give 8% more jobs per fitter per week. The sponsor wants to present it to the board as a “certain saving of €1.2 million a year”.',
        ask: 'What do you advise about that presentation?',
        model: '“€1.2 million is our expected case, and you can show it. But it depends mainly on that 8%. At 4% it’s about half. I’d show a range: low, expected, high, with what it depends on. And a pilot in one region to test the 8%. Then you stand stronger when someone digs in.”',
        rubric: [
          'Names the decisive assumption',
          'Proposes a range instead of one certain number',
          'Offers a way to reduce the uncertainty, such as a pilot',
        ],
        pushback: {
          lines: ['“A range sounds uncertain. The board wants a number.”', '“If I say it might be half, I won’t get the budget.”'],
          model: '“You do give them a number: €1.2 million expected. The range shows you know what it depends on, and that makes you more credible when the finance director digs in. And with the pilot you first ask for a smaller budget, with a clear decision point.”',
          rubric: [
            'Acknowledges that the board wants a number',
            'Shows how the range strengthens his credibility',
            'Offers a smaller first step with a decision point',
          ],
        },
      },
      sayIt: 'Explain to a sponsor in 60 seconds why you present a business case with a range instead of one number.',
      terms: [
        {
          term: 'Sensitivity analysis',
          def: 'Working out how the outcome changes if an assumption turns out differently.',
        },
        {
          term: 'Optimism bias',
          def: 'The tendency to estimate benefits too high and costs and time too low.',
        },
        {
          term: 'Reference class',
          def: 'A group of comparable past projects whose real outcomes you use to correct your own estimate (Flyvbjerg).',
        },
        {
          term: 'Net present value',
          def: 'All future benefits and costs converted to money of today, minus the investment.',
        },
        {
          term: 'Discount rate',
          def: 'The minimum return used to convert future euros to today; differs by company.',
        },
      ],
    },
  ],
};
