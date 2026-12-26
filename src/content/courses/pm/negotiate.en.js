// pm.negotiate (EN): Negotiating and holding your ground, 4 topics × 4 levels: preparing (interests, BATNA, the preparation sheet, a weaker position), at the table (anchors, concessions, packages and MESOs, hard tactics), scope, fees and clients, and holding your ground (saying no, assertiveness, seniors, escalation).
export default {
  "lessons": [
    {
      "id": "pm.negotiate.interests",
      "gist": "Ask for the interest behind a position, because most interests can be served in more than one way.",
      "title": "Positions and interests",
      "pre": [
        {
          "q": "Two team leads both claim the only free meeting room on Thursday afternoon. What should you ask first?",
          "options": [
            "Who booked it first in the calendar?",
            "What does each of them need the room for?",
            "For which of the two is the meeting more important?",
            "Could one of the two move to another afternoon?"
          ],
          "answer": "What does each of them need the room for?",
          "why": "Their needs may fit together: one may need a screen, the other a quiet place. You only find that out by asking why. If you ask straight away for another afternoon, one of the two has to give way when that may not be needed."
        }
      ],
      "parts": [
        {
          "id": "position",
          "title": "Position and interest",
          "model": { "id": "pm.negotiate.interests.position", "after": 0 },
          "teach": [
            "A position is what someone says they want: “We need the report by Friday”, “The price must drop 10%”. An interest is why they want it: a board meeting on Monday, a budget cut they have to show.\n\nRoger Fisher and William Ury call their method principled negotiation (Getting to Yes, 1981): bargaining over positions makes people dig in; looking at interests opens up options."
          ],
          "why": [
            "A demand leaves only a yes or a no. The need behind it can usually be met in several ways, and that is where the room for a deal sits."
          ],
          "simpler": [
            "Think of children arguing over the orange that is left in the house. The thirsty child wants the juice, the other child wants the peel for a cake. Hearing only “I want that orange” shows no way out. Asking what for lets you split juice and peel."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "ask",
          "title": "Ask why",
          "teach": [
            "Ask why, and why not. “What would that give you?” “What happens if it isn’t Friday?” “What worries you about this?”\n\nListen for needs such as security, recognition, control, money and time. Most interests can be met in more than one way. Write theirs down next to yours."
          ],
          "why": [
            "Asking for the reason moves the talk away from who is right and onto what someone needs. A need can be met in more ways than a demand can, and that is where the room is."
          ],
          "simpler": [
            "Think of a guest in a restaurant who refuses the soup. Ask why, and it turns out the soup is too hot or the portion too big. Then you can wait until the soup has cooled or bring smaller bowls. Without that question you are left with only the word no."
          ],
          "example": {
            "kind": "worked",
            "text": "At a grid operator, the company that runs the regional power grid, you want every job checked for readiness two days before it starts: are permits, materials and the switching plan in place? The head of execution, who runs the field crews, says: “Your readiness check adds a day to every job. My crews won’t do it.”\n\nStep by step with the head of execution: his position on your readiness check is “no extra day”. Ask for the interest: “What would that day cost you?” Say it turns out he worries that crews sit idle and planners then blame them.\n\nYour interest is fewer wasted crew trips. An option that serves both: the planners do the check, and crews only get jobs that pass it. Propose a pilot, a four-week trial in one region, and agree on a fair standard to judge it: the number of wasted trips before and after.",
            "split": "Step by step"
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "trade",
          "title": "Trading on differences",
          "teach": [
            "Shared and different interests both help. Shared: you both want the project to succeed. Different: one side cares most about timing, the other about cost.\n\nDifferences make trades possible: give what is cheap for you and valuable for them. Put several issues on the table at once, a package deal, so a give on one issue can be balanced by a gain on another. One issue at a time makes every step win or lose."
          ],
          "why": [
            "If both sides weigh the same things equally, every gain is the other side’s loss. If they weigh things differently, giving ground costs you little and is worth a lot to them."
          ],
          "simpler": [
            "Think of housemates sharing a pizza. Those who leave the crusts and those who love them can trade: crust-lovers get all the crusts and the others all the topping. Everyone eats more of what they like than with an equal split."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "fair",
          "title": "A fair standard",
          "teach": [
            "Use fair standards instead of willpower: market rates, past data, an agreed norm. “What would be fair here, and how could we check it?” That moves the talk from who is stronger to what is reasonable, and it lets both sides say yes without losing face.",
            "What you see in practice: positions dressed up as facts (“My crews won’t do it”), and people who split the difference early because it feels fair. Splitting is quick, but it rewards whoever opened most extreme.\n\nExperts argue about how rational this all is. Chris Voss, a former FBI hostage negotiator (Never Split the Difference, 2016), says emotions weigh heavily in decisions, so first listen and name the feeling. A sharp question: “If you got exactly this, what would it solve for you?”"
          ],
          "why": [
            "A number both sides accept as right is not worth fighting over. The talk is then about where the number comes from instead of who is stronger.",
            "Splitting the difference feels fair and is quick, but the middle depends on the opening numbers. Whoever opened extreme pulls the middle toward them."
          ],
          "simpler": [
            "Think of neighbours arguing about the height of the hedge. If they fetch a tape measure and the council rules, the rule decides and not who talks loudest. That way both can give way without losing face.",
            "Think of a flea market where the seller starts far too high and the buyer very low. If they settle in the middle, the seller still wins, because the middle moves with the opening prices. It feels fair, but it rewards the highest opening."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "What you hear in projects: “Help me understand what’s behind that. What would Friday give you?”",
      "recall": [
        {
          "q": "In negotiating, a position is what someone demands and an interest is why he wants it. A client says four things to you. In which one do you hear his interest?",
          "options": [
            "“The price must come down 10% before we sign anything”",
            "“We need the final report on our desk by Friday, before twelve o’clock”",
            "“Our board has to see a saving from us before the budget round”",
            "“The price of a second phase must come down as well”"
          ],
          "answer": "“Our board has to see a saving from us before the budget round”",
          "why": "The board has to see a saving: that is why he is pressing. You can help with that in several ways, for example by moving part of the work to later. The other three sentences say what he wants to have. You can mostly say yes or no to those."
        },
        {
          "q": "A buyer says: “I want the lead time cut from eight weeks to six.” Which reply is most likely to bring out the interest behind it?",
          "options": [
            "“Six weeks isn’t feasible. Can you live with eight?”",
            "“What happens on your side if it isn’t six weeks?”",
            "“Why would I promise six weeks if I can do eight?”",
            "“If I get to seven weeks, will you agree?”"
          ],
          "answer": "“What happens on your side if it isn’t six weeks?”",
          "why": "He may tell you that his own client wants to start sooner. Then you can think of something else too, such as delivering half early. The other replies only talk about the number of weeks, and you still don’t know why he asks."
        },
        {
          "q": "You are negotiating with a client. You mainly want to start soon, he mainly wants a low price. Why are differences like that useful?",
          "options": [
            "They show which side is right and which side should give way",
            "They allow trades: give what is cheap for you and valuable to them",
            "They give both sides a good reason to delay the decision for now",
            "They prove that the other side is being unreasonable about what it demands"
          ],
          "answer": "They allow trades: give what is cheap for you and valuable to them",
          "why": "You can take something off the price and he can bring the start forward. Then each of you gets what matters most to you. If you both want exactly the same thing, one loses what the other gains."
        },
        {
          "q": "A client and you disagree on how many days a site analysis should take. Which is a fair standard to settle it?",
          "options": [
            "Whoever has the higher position in the project decides",
            "Splitting the difference between both estimates in two",
            "The actual days spent on three similar analyses last year",
            "The number of days the client has set aside for it in this year’s budget"
          ],
          "answer": "The actual days spent on three similar analyses last year",
          "why": "You can both check those days, so it is no longer about who pushes hardest. If the highest rank or the client’s budget decides, one of you feels overruled. The middle is quickly chosen, but says nothing about how much work it is."
        }
      ],
      "practice": [
        {
          "q": "Two parties are negotiating an assignment. Which explanation goes with which term from such a negotiation?",
          "kind": "match",
          "pairs": [
            [
              "Position",
              "The demand as someone states it"
            ],
            [
              "Interest",
              "The need that sits behind that demand"
            ],
            [
              "Package deal",
              "Several issues on the table at once so you can trade"
            ],
            [
              "Principled negotiation",
              "Looking at interests instead of fighting over positions"
            ]
          ],
          "why": "To a demand you can say little more than yes or no. If you know why someone wants something, there are often more ways to help him. If you put several points on the table at once, each side can get what counts most for them."
        },
        {
          "q": "The other side states a demand. Put your steps in the order in which you turn it into a good agreement.",
          "kind": "order",
          "items": [
            "Ask why the other side wants this",
            "Put their interests next to yours",
            "Think up options that serve both interests",
            "Test the choice against a fair standard"
          ],
          "why": "First you bring the interest to the surface and set the interests side by side. With that overview you think up options, and only then do you judge them with a standard both sides can check."
        }
      ],
      "situation": {
        "scene": "At a parts manufacturer, the production manager refuses to release two operators for your improvement workshop next week: “Not a chance. We’re behind on the big truck order.”",
        "ask": "How do you respond?",
        "model": "I’d take the order seriously and ask about it: “How far behind are you, and what’s blocking it?” His interest is delivering on time; mine is input from the people who know the line. Options: run the workshop in two shorter sessions after the order ships, or pick operators from the shift that isn’t on that order. I’d ask which works better for him.",
        "rubric": [
          "Asks about the interest behind his refusal",
          "Names both interests",
          "Offers options that serve both, and lets him choose"
        ],
        "pushback": {
          "lines": [
            "I don’t need options. I need everyone on the line until this order is out. Full stop.",
            "Every consultant says their workshop is important. Why would yours come before a customer?"
          ],
          "model": "Fair, the customer comes first, and I don’t want to put that order at risk. I still need two people who know the line, or the workshop gives you advice that doesn’t fit. When do you expect the order to ship? I’ll plan the workshop for the first two days after that and keep it to two hours.",
          "rubric": [
            "Acknowledges the order comes first",
            "Restates why operators are needed for a useful result",
            "Proposes a concrete time after the order, kept short"
          ]
        }
      },
      "sayIt": "Explain to a colleague in 60 seconds the difference between a position and an interest, with an example from a client.",
      "terms": [
        {
          "term": "Position",
          "def": "What someone says they want or think. In bargaining: a demand that can only be accepted or refused."
        },
        {
          "term": "Interest",
          "def": "Why someone wants it: the need behind the position."
        },
        {
          "term": "Fair standard",
          "def": "A yardstick both sides can check, such as market rates or past data."
        },
        {
          "term": "Principled negotiation",
          "def": "Fisher and Ury’s method: separate people from the problem, look at interests, invent options, use fair standards."
        },
        {
          "term": "Package deal",
          "def": "Negotiating several issues together, so a give on one can be traded for a gain on another."
        }
      ]
    },
    {
      "id": "pm.negotiate.batna",
      "gist": "Your BATNA, what you do if you walk away, sets your walk-away point; all else equal, turn down any offer below it.",
      "title": "Your alternative and theirs",
      "pre": [
        {
          "q": "Your colleague asks: “What is your BATNA for this meeting?” What does he mean?",
          "hint": "Think about where your strength in a negotiation comes from.",
          "options": [
            "Your opening offer, the first number you put on the table",
            "What you will actually do if you can’t reach a deal",
            "The lowest price you will accept in this deal from the other party",
            "The other party’s budget, as far as you have been able to find out"
          ],
          "answer": "What you will actually do if you can’t reach a deal",
          "why": "BATNA stands for Best Alternative To a Negotiated Agreement: your best other choice if no agreement comes. If you already have another job, you don’t have to accept a poor offer. If you have nothing, you are weaker. So know this before you start talking."
        }
      ],
      "parts": [
        {
          "id": "walkaway",
          "title": "Your alternative and walk-away point",
          "teach": [
            "BATNA stands for Best Alternative To a Negotiated Agreement (Fisher and Ury, Getting to Yes, 1981). It is what you will actually do if you walk away. Your BATNA, not your wishes, sets your strength.\n\nWith a good alternative you can say no calmly. With a bad one, improve it before you negotiate.",
            "Your walk-away point, also called the reservation point, is the worst deal you will still accept, and it follows from your BATNA.\n\nSay a client offers €950 a day, and you have a firm offer for the same days elsewhere at €1,000 a day. If nothing else differs, accepting less than €1,000 leaves you worse off. Decide this before the meeting, not during it."
          ],
          "why": [
            "What you can do without a deal sets the least a deal must give you. A wish says nothing about what you are left with if it fails.",
            "Any deal below your alternative leaves you worse off than walking away. That is why your walk-away point follows from your BATNA, and you set it in advance, before the pressure of the meeting plays a part."
          ],
          "simpler": [
            "Think of someone buying a house who can also get another house nearby. That other house makes it easy to say no to a price that is too high. Someone with no other house often has to settle for what is on offer.",
            "Think of a market stall selling tomatoes whose price at the stall next door is already known. Below that price the tomatoes do not leave the counter, even if a customer pushes. The limit was fixed before any customer arrived."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "theirs",
          "title": "The other side’s alternative",
          "model": { "id": "pm.negotiate.batna.theirs", "after": 0 },
          "teach": [
            "Estimate theirs too. What happens to them without a deal: another supplier, doing it themselves, waiting?\n\nThe range between your walk-away point and theirs is the ZOPA, the zone of possible agreement. If there is none, no clever wording will create a deal; change what is on the table instead."
          ],
          "why": [
            "A deal can only work if there is a price at which both sides are better off than without one. If those two limits do not overlap, there is nothing to negotiate about."
          ],
          "simpler": [
            "Think of someone selling a bicycle who fixes a minimum for themselves. The buyer can only go up to a certain amount. If the seller’s minimum lies above the buyer’s maximum, there is no point in talking any more."
          ],
          "ask": [
            "r0",
            "r1",
            "c0"
          ]
        },
        {
          "id": "improve",
          "title": "Improving your alternative",
          "teach": [
            "Don’t bluff with an alternative you don’t have. Mention a real one calmly, as information, not as a threat: “If we can’t make this work, we’ll do it next year instead.” And keep improving your BATNA in the background: a second real option is the strongest tool you have."
          ],
          "why": [
            "A bluff can be seen through, and then you lose credibility. A real second option exists even if you never wave it around, and it gives you the calm to say no."
          ],
          "simpler": [
            "Think of a job applicant who already holds an offer from another employer. That applicant can negotiate the salary of the job now on the table calmly. Someone who only says there are other offers is caught by a follow-up question and ends up weaker than before."
          ],
          "example": {
            "kind": "worked",
            "text": "A parts manufacturer buys coated brackets from one supplier, who announces a price rise of 12%. A second supplier has quoted 4% above today’s price, but needs 10 weeks to qualify the parts. Coating in-house is not possible.\n\nStep by step: Your BATNA is switching to the second supplier after 10 weeks of qualification. Theirs is losing your volume.\n\nStart qualifying the second supplier now: it improves your alternative whatever happens. Then negotiate with your current supplier: ask what drives the 12% (energy, raw material?) and propose, say, 4% now with an index clause: a contract line that moves part of the price up or down with a published energy price index. Your walk-away point is near the second supplier’s 4% plus the cost of qualifying.",
            "split": "Start qualifying the second"
          },
          "ask": [
            "r3"
          ]
        },
        {
          "id": "costs",
          "title": "Switching costs and traps",
          "teach": [
            "Switching cost is what it costs a side to change partner: time, learning, and for parts often qualification, testing and approving a new supplier’s parts before they may be used. High switching cost weakens an alternative, however tough the talk.\n\nCommon failure: overrating your own BATNA, or forgetting what reaching it costs. Experts disagree on revealing it; a usual line is to show a strong one calmly and keep a weak one to yourself. A sharp question: “What do we actually do on Monday if they say no?”"
          ],
          "why": [
            "Changing partner costs time and effort, and those costs remain even if the new party is better. So an alternative that exists on paper is often worth less than it sounds."
          ],
          "simpler": [
            "Think of switching to another internet provider. The subscription is cheaper, but the connection fee, waiting for the engineer and the new router cost money too. Whoever forgets that thinks the alternative is much better than it really is."
          ],
          "ask": [
            "r4",
            "c1"
          ]
        }
      ],
      "said": "What you hear in projects: “Before we go in: what do we do if they say no?”",
      "recall": [
        {
          "q": "Before a price talk your colleague says: “Let’s hope there is a ZOPA.” What does he mean by ZOPA?",
          "hint": "Think about what has to be true before you both want to sign.",
          "options": [
            "Your opening offer minus your own walk-away point, in euros",
            "The range between your own walk-away point and the other side’s",
            "The average of both opening offers, which is where most deals end",
            "The time that is left before the deadline both sides agreed on"
          ],
          "answer": "The range between your own walk-away point and the other side’s",
          "why": "Any deal inside it is better for both sides than walking away. Outside it, one side is better off without a deal."
        },
        {
          "q": "You are a freelance consultant. You open at €1,250 a day, but the lowest day rate you will accept is €900. The highest rate the client will pay, which you don’t know, is €1,050. How wide is the zone of possible agreement, in euros per day?",
          "options": [
            "€75 per day",
            "€150 per day",
            "€200 per day",
            "€350 per day"
          ],
          "answer": "€150 per day",
          "hint": "Decide first which of the three amounts are limits and which one is only what you ask.",
          "why": "The zone runs between the two walk-away points: €1,050 − €900 = €150 per day. Your opening rate is what you ask, not a limit."
        },
        {
          "q": "You have a firm offer to work the same days for another client at €1,100 a day. Client A offers €1,040 a day. Assume the two jobs are equal in every other way: travel, how interesting the work is, relationship. What should you do?",
          "options": [
            "Accept it: a deal is ultimately better than leaving with nothing",
            "Turn it down or negotiate upward: it is below your alternative",
            "Accept now and ask the client for a higher rate next year",
            "Split the difference at €1,070, so both sides give a little"
          ],
          "answer": "Turn it down or negotiate upward: it is below your alternative",
          "why": "With everything else equal you end up worse off at €1,040 than with your alternative of €1,100. Your BATNA sets your walk-away point."
        },
        {
          "q": "You will negotiate with a client in a few weeks. Your alternative is weak: if you can’t agree, you have no other work. What is the best thing to do until then?",
          "options": [
            "Keep your alternative quiet, and open with a high amount",
            "Let slip that another client is interested as well",
            "Look for a second real job that could also go ahead",
            "Work out the lowest offer that you would accept"
          ],
          "answer": "Look for a second real job that could also go ahead",
          "why": "If you really have another job lined up, you can calmly say no to a bad offer. Knowing your lower limit is needed too, but it does not make you stronger. And if you invent a client, the other side just has to ask one more question."
        },
        {
          "q": "You supply parts for machines. A client’s buyer threatens: “Then we’ll switch to the competitor next month.” What says most about how strong that threat is?",
          "options": [
            "Whether the competitor has already offered a lower price",
            "Whether the buyer has threatened to switch before",
            "Whether the client has to test new parts for months first",
            "Whether the buyer may decide on the switch himself"
          ],
          "answer": "Whether the client has to test new parts for months first",
          "why": "A lower price sounds strong, but if switching takes months of testing and approving, it will not work next month. Those switching costs make his alternative weaker, however tough it sounds. So ask about it calmly: “How long does such an approval take at your company?”"
        }
      ],
      "practice": [
        {
          "q": "You are preparing a negotiation. Put the steps in the order in which you take them.",
          "kind": "order",
          "items": [
            "Decide what you do if you walk away",
            "Derive your walk-away point from that alternative",
            "Estimate what the other side does without a deal",
            "See whether there is room between both limits"
          ],
          "why": "Your walk-away point comes from your own alternative, so that goes first. Only with the other side’s limit added can you see whether there is a zone in which an agreement is possible."
        },
        {
          "q": "You are preparing a negotiation about your price. Which explanation goes with which term?",
          "kind": "match",
          "pairs": [
            [
              "BATNA",
              "What you do if you walk away"
            ],
            [
              "Walk-away point",
              "The worst deal you will still accept"
            ],
            [
              "ZOPA",
              "The range in which an agreement is possible"
            ],
            [
              "Switching cost",
              "What it costs to change partner"
            ]
          ],
          "why": "You start with what you do if it comes to nothing. That tells you what you need to get at least. If the client’s highest amount is above that, there is room for an agreement. If switching costs him a lot of time and money, he can walk away less easily than he says."
        }
      ],
      "situation": {
        "scene": "Your engagement manager, the manager at your firm who is responsible for this client, tells you the client wants a 15% fee cut on the next phase, “or they’ll go elsewhere”. The call with the client is on Thursday. You know the client’s team depends on your data model, and another firm would need about three months to rebuild it.",
        "ask": "What do you advise your engagement manager?",
        "model": "I’d say their alternative is weaker than it sounds: switching costs them about three months. So we don’t need to accept 15% straight away. I’d ask what’s behind the request, maybe a budget cap, and offer a trade: a lower fee for a smaller scope, or the same fee with a handover of the model so they depend on us less. And we should agree our own walk-away point before the call.",
        "rubric": [
          "Estimates the client’s alternative realistically",
          "Asks for the interest behind the demand",
          "Proposes a trade and a walk-away point decided in advance"
        ],
        "pushback": {
          "lines": [
            "You’re junior, you don’t see how fast clients walk. I’d rather give a bit than lose the account.",
            "And talking about their switching cost sounds like we’re holding them hostage."
          ],
          "model": "You know this client far better than I do, and I don’t want to risk the account either. I’m not saying we refuse; I’m saying 15% for the same work isn’t our only move. We never mention switching costs to them. We ask what the budget is and offer a smaller scope. Can we agree our lowest number before Thursday’s call?",
          "rubric": [
            "Acknowledges the risk of losing the account and his experience",
            "Restates that a straight cut is not the only option",
            "Proposes agreeing the walk-away point before the call"
          ]
        }
      },
      "sayIt": "Explain BATNA to a colleague in 60 seconds, and why you should know yours before a negotiation starts.",
      "terms": [
        {
          "term": "BATNA",
          "def": "Best Alternative To a Negotiated Agreement: what you will actually do without a deal."
        },
        {
          "term": "Walk-away point",
          "def": "The worst deal you will still accept; it follows from your BATNA."
        },
        {
          "term": "ZOPA",
          "def": "Zone of possible agreement: the range between both sides’ walk-away points."
        },
        {
          "term": "Switching cost",
          "def": "What it costs to change supplier or partner: time, learning, qualification, lost output."
        },
        {
          "term": "Qualification",
          "def": "Testing and approving a new supplier’s parts or process before they may be used in production."
        }
      ]
    },
    {
      "id": "pm.negotiate.prepare",
      "gist": "A preparation sheet has five lines per side: issues, priorities, BATNA, walk-away point and target point; for the other side you estimate them.",
      "title": "A preparation sheet that holds",
      "pre": [
        {
          "q": "You have 30 minutes to prepare a fee talk with a client. Which step adds the most?",
          "options": [
            "Listing every issue, what it is worth to you and what it may be worth to them",
            "Writing out, word for word, the opening sentence you plan to use in the meeting itself",
            "Rehearsing a counterargument to every objection you can possibly imagine",
            "Looking up the client manager’s career, network and hobbies online"
          ],
          "answer": "Listing every issue, what it is worth to you and what it may be worth to them",
          "why": "Most negotiation mistakes are made before the meeting. A list of issues and priorities for both sides shows where you can trade; a script or a rebuttal list does not."
        }
      ],
      "parts": [
        {
          "id": "sheet",
          "title": "The preparation sheet",
          "model": { "id": "pm.negotiate.prepare.sheet", "after": 1 },
          "teach": [
            "At this level you prepare on paper, not in your head. Deepak Malhotra and Max Bazerman (Negotiation Genius, 2007) argue that many mistakes happen before the meeting: people prepare their own case and guess the other side’s.\n\nA preparation sheet has five lines for each side: the issues, the priorities, the BATNA, the walk-away point and the target point, the outcome you aim for. Fill in the other side as estimates, and mark what you still need to find out.",
            "Issues are the separate things you can agree on: fee, days, start date, scope, payment terms, who supplies the data. List them all, not only the price.\n\nThen rank them: which three matter most to you, and which do you think matter most to them? Where the rankings differ, you can trade later. Where they match, expect a hard talk, and prepare a fair standard, a yardstick both sides can check."
          ],
          "why": [
            "Anyone who prepares only their own case is guessing at the rest. A fixed form with the same lines for both sides forces you to think about what the other side wants and what you do not yet know.",
            "Differences in ranking show where one side gives up little and the other gains much. Looking only at the price hides those trading options."
          ],
          "simpler": [
            "Think of a cook writing a menu for guests. Someone who only lists their own favourite dishes forgets that the guests may have allergies. A list with wishes from both sides keeps you from betting on the wrong things.",
            "Think of friends planning a weekend away together. Some care most about the hotel, others about the food. Once they know that about each other, each takes their favourite item and gives way on the other. Without a list they argue about everything at once."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "target",
          "title": "Target and walk-away point",
          "teach": [
            "Keep your target point apart from your walk-away point. The target is ambitious but defensible; the walk-away point follows from your BATNA.\n\nAdam Galinsky, Thomas Mussweiler and Victoria Medvec (2002) found that negotiators who kept their target in mind got better deals than those who focused on their walk-away point, though they felt less satisfied afterwards. Write both numbers down, each with its reason, so neither erodes during the talk."
          ],
          "why": [
            "Anyone who focuses on their walk-away point aims low and usually ends up there. A target pulls the talk upward, while the written-down walk-away point protects you from a bad deal."
          ],
          "simpler": [
            "Think of a high jumper who sets the bar at a challenging height. Anyone who only aims at the lowest level still allowed seldom clears a high jump. The written-down minimum is the safety net, the target the bar itself."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "investigate",
          "title": "Investigative negotiation",
          "teach": [
            "Investigative negotiation, Malhotra and Bazerman’s term, means treating the meeting as fact-finding. Prepare questions, not only arguments: what constrains them (a budget cycle, a purchasing rule, a boss), what a no would cost them, and what they must report to their own manager afterwards.\n\nAlso list what you can give that is cheap for you and useful to them: a shorter report, a handover to their planner, a flexible start."
          ],
          "why": [
            "An argument defends what you already know, a question brings out what you do not. The other side’s constraints are usually invisible, and only when you know them can you make a proposal that fits."
          ],
          "simpler": [
            "Think of a hairdresser who asks beforehand how your hair usually falls and what the cut is for. Only then do they pick up the scissors. Those questions prevent a cut that is nice but does not fit what you needed."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "pie",
          "title": "Traps: the fixed pie",
          "teach": [
            "What you see: a sheet with only the fee on it, or a target nobody wrote down. Another failure is the fixed-pie belief: the assumption that whatever one side gains, the other loses. Leigh Thompson and Reid Hastie (1990) found most negotiators start with it, and so miss trades.\n\nExperts differ on how much to script; most advise preparing questions and options, not lines. A sharp question before you go in: “What don’t we know about them yet?”"
          ],
          "why": [
            "Anyone who thinks the pie is fixed does not look for trades and so misses the agreements that leave both sides better off. It is an assumption that behaves like a fact because you never test it."
          ],
          "simpler": [
            "Think of children dividing a bag of sweets who each assume that what the other gets comes off their own share. They only count pieces. Ask what they like, and it turns out some want the liquorice and others the gummies."
          ],
          "example": {
            "kind": "faded",
            "text": "Your firm will negotiate the next phase with a dairy plant: about 30 days of improvement work. Your walk-away point is €1,050 a day and your target point €1,200. You don’t know their budget. You have heard that they need results before the summer shutdown, and that their purchasing department has a rule: every contract above €30,000 needs three quotes.",
            "ask": "What goes on your preparation sheet?",
            "reveal": "Issues: day rate, number of days, start date, scope, payment terms. Your priorities: rate and scope. Theirs, probably: results before the shutdown, and staying under the purchasing rule.\n\nThat difference gives room: a first phase just under €30,000 that delivers before the shutdown, with the rest as a second phase. Questions to prepare: “What has to be ready before the shutdown?” and “How does the three-quote rule apply to a follow-up?” Write the target and walk-away point down, each with its reason."
          },
          "ask": [
            "r2"
          ]
        }
      ],
      "said": "What you hear in projects: “Let’s fill in their side of the sheet before we argue about ours.”",
      "recall": [
        {
          "q": "You are filling in your preparation sheet for a rate negotiation. Which number goes on the line for your walk-away point?",
          "options": [
            "The number you open with, so you have room to give",
            "The highest rate you think the client will still accept",
            "The average of what you and the client expect",
            "The worst deal that is still better than walking away"
          ],
          "answer": "The worst deal that is still better than walking away",
          "why": "The walk-away point follows from your alternative. You aim for the target and refuse anything below the walk-away point. Your opening offer is a third number again."
        },
        {
          "q": "You are going to negotiate on price, start date and report. Beforehand you rank those issues by importance, for yourself and for the client. What does that give you?",
          "options": [
            "You see what you can trade: what matters little to you may be worth a lot to him",
            "You can open with the issue that matters least to you and keep the rest back for later",
            "You can show the list to purchasing, which often asks suppliers for a ranked list",
            "You know which issues to drop when the other side ranks them low"
          ],
          "answer": "You see what you can trade: what matters little to you may be worth a lot to him",
          "why": "If an early start matters to him and not to you, you give it and ask for something on the price in return. If price is at the top for both of you, you know that part will be hard. Do not show the list, because then he knows where to push."
        },
        {
          "q": "Your colleague is preparing a talk with a client about the lead time and the price. He says: “Every euro they win costs us a euro.” What mistake in thinking does he make?",
          "options": [
            "He assumes a deal has to be closed in a single meeting, with no follow-up",
            "He assumes the client cares more about the lead time than about the price",
            "He does not see that trading between those two can leave both sides better off",
            "He assumes the first offer already fixes the final price for good"
          ],
          "answer": "He does not see that trading between those two can leave both sides better off",
          "why": "This is called thinking in a fixed pie: what one gets, the other loses. But delivering faster may cost you little and be worth a lot to the client. Then he is happy to pay something for it, and you are both better off than without a trade."
        },
        {
          "q": "You are negotiating a renewal with purchasing and want to learn what is going on at their end, not just test their position. Which question fits?",
          "options": [
            "“Is this really the best price you can give us on this job?”",
            "“How long will this price stay open for us?”",
            "“Can you confirm that you have the budget for this?”",
            "“What will you need to report to your manager after this?”"
          ],
          "answer": "“What will you need to report to your manager after this?”",
          "why": "He may have to show that he saved something. If you know that, you can help him, for example with a lower total for less work. The other questions are only about the price, and he can answer them with a quick yes or no."
        }
      ],
      "practice": [
        {
          "q": "Before a negotiation you fill in a sheet with four lines. What goes on each line?",
          "kind": "match",
          "pairs": [
            [
              "Issues",
              "The separate things you can reach agreement on"
            ],
            [
              "Target point",
              "The ambitious but defensible outcome you aim for"
            ],
            [
              "Walk-away point",
              "The worst deal you will still accept"
            ],
            [
              "BATNA",
              "What you do if you walk away"
            ]
          ],
          "why": "Each line says something different: the issues are what you talk about, the target where you want to go, the walk-away point where you stop and your BATNA what you do then."
        },
        {
          "q": "You are preparing a negotiation. You look for something to give away: it should cost you little and be worth a lot to the client. What is suitable for that? Select all that apply.",
          "kind": "all",
          "options": [
            "Agreeing to less than your lowest price",
            "A shorter final report, as they have little time",
            "Moving the start date to suit their busy weeks",
            "Working a few extra days with no invoice",
            "Taking an hour to show their planner how your plan works"
          ],
          "answers": [
            "A shorter final report, as they have little time",
            "Moving the start date to suit their busy weeks",
            "Taking an hour to show their planner how your plan works"
          ],
          "why": "A shorter report even saves you work, and an hour of explaining or another start date costs you little. The client is really helped by it, so you can ask for something in return. Free days and a price below your limit cost you money straight away."
        }
      ],
      "situation": {
        "scene": "Tomorrow you and your engagement manager, the manager at your firm who is responsible for this client, meet a packaging plant about a second project. She asks you to prepare. So far all you have is the fee you want.",
        "ask": "What do you put on the sheet?",
        "model": "Both sides, five lines each: issues, priorities, BATNA, walk-away point and target point. For us: fee, days, start, scope; walk-away €1,050 and target €1,200 a day, each with its reason. For them, estimates: they want a start before the new line runs, and they have another firm in view. Plus three questions: what limits their budget, what must be ready first, and who else signs.",
        "rubric": [
          "Fills in both sides, the other side as estimates",
          "Writes the target and walk-away point down with reasons",
          "Prepares questions about their constraints"
        ],
        "pushback": {
          "lines": [
            "Five lines for each side? We’ve worked with this client before. Just bring the fee and we’ll see how it goes.",
            "Guessing their BATNA is a waste of time. We can’t know it anyway."
          ],
          "model": "Fair, you know them well, which is why I’d like your view on their side. Ten minutes is enough. We can’t know their BATNA, but an estimate tells us which questions to ask. And without a written target our fee tends to slide during the talk. Shall I send you the draft tonight so you can correct it?",
          "rubric": [
            "Acknowledges her experience with the client",
            "Restates why estimates and a written target help",
            "Proposes a short, concrete next step"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds what goes on a preparation sheet, and why the other side’s column matters most.",
      "terms": [
        {
          "term": "Preparation sheet",
          "def": "One page with, for each side, the issues, priorities, BATNA, walk-away point and target point."
        },
        {
          "term": "Target point",
          "def": "The ambitious but defensible outcome you aim for; kept apart from your walk-away point."
        },
        {
          "term": "Investigative negotiation",
          "def": "Treating a negotiation as fact-finding: asking what the other side needs and what constrains them (Malhotra and Bazerman)."
        },
        {
          "term": "Fixed-pie belief",
          "def": "The assumption that whatever one side gains, the other loses; it hides trades that help both."
        }
      ]
    },
    {
      "id": "pm.negotiate.leverage",
      "gist": "As the weaker side, say in their terms what you offer that they cannot easily get elsewhere, and do not give away a weak BATNA.",
      "title": "Negotiating from a weaker position",
      "pre": [
        {
          "q": "Your client is a large utility and your small firm needs the work. What usually makes you strongest in the negotiation?",
          "options": [
            "Offering a small first project, so they get to know you",
            "A lower price than the big firms, as buyers look at that",
            "Offering a fixed price, so that they run less risk",
            "Knowing what you can do that another firm cannot offer them"
          ],
          "answer": "Knowing what you can do that another firm cannot offer them",
          "why": "Power depends on how much each side needs the deal. The big client has a problem too, and if you can do something special, you are hard to replace. A low price, a fixed price or a small start may win them over, but any other firm can offer that as well."
        }
      ],
      "parts": [
        {
          "id": "value",
          "title": "Power and value proposition",
          "teach": [
            "Power in a negotiation, in plain words, is how much each side needs this deal compared with its alternative. It is often less lopsided than it feels: the big client also has a problem, a deadline, and a cost if it fails.\n\nMalhotra and Bazerman (Negotiation Genius, 2007) describe moves for the weaker side: don’t reveal a weak BATNA, look for the other side’s weak spots, find what makes your offer distinct, and build a coalition.",
            "Your value proposition is what you offer that the other side can’t easily get elsewhere: knowledge of their line, a team they already trust, speed. Put it in their terms: “We can start next week, with people who already know your planning system.”\n\nThat changes the comparison from “your fee versus a cheaper firm” to “your fee versus three months of a new team learning the ropes”."
          ],
          "why": [
            "Power is not about size but about what the deal is worth to each side compared with its alternative. The big client also has a problem you can solve.",
            "The other side compares suppliers on what it costs and delivers for them. If you state what sets you apart in their words, the comparison shifts from price alone to price against their risk and learning time."
          ],
          "simpler": [
            "Think of a small bakery next to a big supermarket in the same village. The supermarket can manage without this baker, but misses the visitors who come especially for the fresh bread. Each therefore needs something from the other.",
            "Think of a plumber who already knows how the pipes run in your house. A new tradesperson has to work everything out, which costs hours. The familiar plumber’s hourly rate looks higher, but the total bill is lower."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "leverage",
          "title": "Leverage and coalitions",
          "teach": [
            "Leverage is anything that makes the other side want the deal more, or makes walking away cost them more. Ethical leverage includes improving your own BATNA, timing your offer to their deadline, and an internal ally: someone inside the client who wants your work, such as the plant manager who asked for your team.\n\nA coalition is a group of parties who join up so they negotiate together. Small suppliers do it; so can several departments that want the same project."
          ],
          "why": [
            "Every lever works the same way: the other side wants the deal more or walking away costs more. A real internal ally or coalition strengthens that without you inventing anything."
          ],
          "simpler": [
            "Think of residents who all want a zebra crossing. A lone complaint disappears in the pile, but a petition from the whole street gets attention. Together the request weighs more than alone, and a council member who joins in helps even more."
          ],
          "ask": [
            "r1",
            "r3",
            "c1"
          ]
        },
        {
          "id": "weakness",
          "title": "Not giving weakness away",
          "teach": [
            "Don’t reveal weakness by accident. “We really need this one”, a yes in the first minute, or a discount before anyone asked: each tells the other side your alternative is poor.\n\nDon’t fake strength either. A bluff that is called leaves you weaker than before, and with a client you meet again it costs trust. Keep your ambition defensible: an offer you can explain survives a hard buyer better than a bold one you can’t."
          ],
          "why": [
            "The other side reads from your behaviour how strong your alternative is. A quick yes or an unrequested discount says you have little to lose or little else, and that is what you do not want to show."
          ],
          "simpler": [
            "Think of a car buyer in the showroom who immediately announces that this car is exactly what was needed. The seller then hears there is no reason to lower the price. Whoever keeps looking calmly and shows nothing keeps more room to negotiate."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "tough",
          "title": "What you see in practice",
          "teach": [
            "Experts disagree on whether to reveal your BATNA at all. A common line: share a strong one calmly as information, keep a weak one to yourself, and never lie about it.\n\nTypical failures: arguing your price while ignoring what they lose without you, and treating one tough buyer as the whole client. A sharp question: “What does it cost them if we are not there?”"
          ],
          "why": [
            "Sharing a weak alternative hands the other side a lever, and a bluff that is called costs trust. So the line is: show a strong alternative calmly and keep a weak one to yourself without lying."
          ],
          "simpler": [
            "Think of a poker player with a mediocre hand. They do not show their cards and do not claim the hand is great. A bluffer is challenged by a good opponent and loses more than someone who stayed calm."
          ],
          "example": {
            "kind": "faded",
            "text": "A large grid operator tells your small firm: “Three firms are bidding. Yours is 15% more expensive than the cheapest.” You have one other lead, and it is uncertain. Your team built the job-readiness model the planners use every day, and the other bidders would need about two months to learn it.",
            "ask": "How do you negotiate from here?",
            "reveal": "Don’t reveal that your other lead is weak, and don’t drop 15% on the spot. Name your value proposition in their terms: “Our team keeps the readiness model running from day one; a new firm needs about two months to learn it.”\n\nAsk what the 15% gap is measured against: the same scope, the same people? Offer a trade instead of a discount, such as a smaller first phase. And ask the planning manager who uses the model whether she will explain its value to purchasing: an internal ally."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What you hear in projects: “They need us more than they let on. What does it cost them if we’re gone?”",
      "recall": [
        {
          "q": "A client says: “You are 15% more expensive than the competition.” You want to answer with your value proposition. What do you explain then?",
          "hint": "Hear the remark from his side. What is he really asking you?",
          "options": [
            "What he gets from you and not from the other firm",
            "How many hours are in it and what an hour costs",
            "Which well-known clients you worked for before",
            "Why such a low price gets you lower quality"
          ],
          "answer": "What he gets from you and not from the other firm",
          "why": "The client now compares only the price. If you show, for example, that you already know his line, he compares more. With hours the talk stays on price. Well-known clients do not say what is in it for him. And if you run the competitor down, you have to prove something you do not know."
        },
        {
          "q": "You know the client has to show his board a proposal next week. How do you use that in an honest way to stand stronger?",
          "options": [
            "Asking a higher price now, as he cannot compare any more",
            "Saying other clients are waiting too, so that he signs fast",
            "Asking him to move the date, so that you can prepare better",
            "Making sure your proposal is ready just before he needs it"
          ],
          "answer": "Making sure your proposal is ready just before he needs it",
          "why": "That is just when your proposal is worth a lot to him, and you help him get there in time. His hurry is real. If you ask more money because of it, he feels cheated, and you will meet him again. Inventing clients is lying, and with another date his hurry is over."
        },
        {
          "q": "In a negotiation you are weaker than the client. Which move shows it and gets you nothing in return?",
          "options": [
            "Asking what happens to their project if your team is not there",
            "Naming what your team knows that a new firm would have to learn",
            "Asking an internal ally to explain your value to purchasing",
            "Offering a discount before anyone has asked you for one"
          ],
          "answer": "Offering a discount before anyone has asked you for one",
          "why": "The client hears that you are afraid of losing the job, and then calmly asks for more. With the other three you show what it costs him if you are not there. That makes you stronger, even if you badly need the job."
        },
        {
          "q": "Three small firms each supply a different part of one machine. The large client puts them under pressure separately: “For your part I can easily find someone else.” The talks are next week. What strengthens their position most now?",
          "options": [
            "Asking separately for a longer contract, against a discount",
            "Showing separately how your own price is built up",
            "Making one proposal together for the whole machine",
            "Looking separately for a second client, as an alternative"
          ],
          "answer": "Making one proposal together for the whole machine",
          "why": "One part can be replaced, a whole machine not so easily. A second client makes you stronger too, and is the best route when you have months; now you have a week. Have it checked beforehand whether negotiating together is allowed in your case. Such a group is called a coalition."
        },
        {
          "q": "You are talking to a buyer about a job. For the same days another client made a firm offer and can wait two weeks for your answer. The buyer asks about other work. What is best to do?",
          "options": [
            "Say that you would rather not tell him about it",
            "Mention the offer calmly, and go on talking about this job",
            "Mention the offer, and give him until tonight to decide",
            "Mention the offer, and ask a higher rate straight away"
          ],
          "answer": "Mention the offer calmly, and go on talking about this job",
          "why": "He then knows you have something else you can do, and that makes you stronger. If you will not talk about it, he may think you badly need this job. A deadline is honest if you really have to choose soon, but you still have two weeks. Then it becomes a threat, just like a higher rate."
        }
      ],
      "practice": [
        {
          "q": "Even from a weak position you can do something. Which explanation goes with which term?",
          "kind": "match",
          "pairs": [
            [
              "Value proposition",
              "What you offer that the other side cannot easily get elsewhere"
            ],
            [
              "Leverage",
              "Anything that makes the deal more attractive to the other side"
            ],
            [
              "Internal ally",
              "Someone at the client who wants your work"
            ],
            [
              "Coalition",
              "Parties negotiating together to carry more weight"
            ]
          ],
          "why": "The value proposition is your offer in their words, leverage is what makes the deal worth more to them, an ally speaks from the inside and a coalition adds weight by standing together."
        },
        {
          "q": "In a few weeks you will negotiate with a client and you want to stand stronger by then. Which ways are honest? Select all that apply.",
          "kind": "all",
          "options": [
            "Making your own alternative stronger",
            "Inventing an offer from another client",
            "Timing your offer to match their deadline",
            "Threatening with an alternative you do not have",
            "Asking an ally at the client to think along"
          ],
          "answers": [
            "Making your own alternative stronger",
            "Timing your offer to match their deadline",
            "Asking an ally at the client to think along"
          ],
          "why": "With a better alternative you can really walk away. If your offer arrives in time for their deadline, it is worth more to them. And someone at the client who knows your work can explain internally why they need you. A bluff falls apart as soon as someone asks further."
        }
      ],
      "situation": {
        "scene": "Purchasing at a large food group tells you: “Your rate is too high. Drop 10% or we go with the big firm.” Your firm has four people; the big firm is twenty times your size. The plant manager has said she wants your team.",
        "ask": "How do you respond?",
        "model": "I wouldn’t answer the 10% in the room. I’d ask what the comparison is based on: the same scope, the same experience? Then name what we bring: a team that knows their lines and can start next week. I’d offer a trade, a smaller first phase at our rate, and ask the plant manager to tell purchasing why she wants us.",
        "rubric": [
          "Doesn’t concede the 10% on the spot",
          "Names a value proposition in their terms",
          "Uses a trade and an internal ally rather than a discount"
        ],
        "pushback": {
          "lines": [
            "Everyone says they’re special. The big firm has a hundred consultants. What can four people do?",
            "I don’t care what the plant manager wants. Purchasing signs, not her."
          ],
          "model": "You’re right that purchasing signs, and I respect that. Four people who already know your lines save you the months a new team needs to learn them; that’s the comparison I’d ask you to make. If budget is the issue, we can start smaller at our rate. Could we look at the scope together this week?",
          "rubric": [
            "Acknowledges purchasing’s role",
            "Restates the value in terms of time and risk for them",
            "Proposes a smaller scope instead of a lower rate"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds how a small firm can negotiate with a much bigger client without giving in on price.",
      "terms": [
        {
          "term": "Value proposition",
          "def": "What you offer that the other side can’t easily get elsewhere, put in their terms."
        },
        {
          "term": "Leverage",
          "def": "Anything that makes the other side want the deal more, or makes walking away cost them more."
        },
        {
          "term": "Internal ally",
          "def": "Someone inside the other organisation who wants your work and can speak for it."
        },
        {
          "term": "Coalition",
          "def": "A group of parties who join up so they negotiate together and carry more weight."
        }
      ]
    },
    {
      "id": "pm.negotiate.anchor",
      "gist": "With good market knowledge, usually name the first number yourself, ambitious and backed by a reason; do not counter an unreasonable number.",
      "title": "First numbers and framing",
      "pre": [
        {
          "q": "In negotiation research, which side tends to end up with the better outcome?",
          "options": [
            "The side that waits for the other to name a number",
            "The side that makes a well-founded first offer",
            "The side that talks the most",
            "Neither: first offers make no difference"
          ],
          "answer": "The side that makes a well-founded first offer",
          "why": "First offers act as an anchor and strongly predict the final deal, as Galinsky and Mussweiler showed in 2001."
        }
      ],
      "parts": [
        {
          "id": "anchor",
          "title": "The first number pulls",
          "model": { "id": "pm.negotiate.anchor.anchor", "after": 0 },
          "teach": [
            "Anchoring (Tversky and Kahneman, 1974): the first number in the room pulls everyone’s estimates towards it, even when they know it is arbitrary. In negotiations, first offers strongly predict the final deal (Galinsky and Mussweiler, 2001). So if you know the market well, it usually pays to put the first number on the table."
          ],
          "why": [
            "People estimate by adjusting from a starting point, and they usually adjust too little. The first number thus becomes the starting point, even if it was arbitrary."
          ],
          "simpler": [
            "Think of a shop where a jacket carries a crossed-out high price. The new price looks like a bargain, even though you do not know what the jacket is really worth. The number you see first becomes your yardstick."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "good",
          "title": "A good anchor",
          "teach": [
            "A good anchor is ambitious and defensible: you can explain where it comes from. An extreme number you can’t justify costs you credibility and can end the talk. Give the reason with the number: “Similar diagnostics took 18 to 22 days, so we propose 20.”"
          ],
          "why": [
            "A number with a reason gives the other side something to hold on to and something to test. Without a reason it looks like a gamble, and the other side drops out or looks for a counterweight."
          ],
          "simpler": [
            "Think of selling your old sofa through an advert. With the asking price and the condition of the leather stated, buyers take you seriously and bid around it. A ridiculously high price with no reason makes buyers drop out at once."
          ],
          "example": {
            "kind": "worked",
            "text": "A client asks how many days you need for a planning diagnostic, a short study of how work is planned and where it goes wrong, at three regional offices. Your last three similar diagnostics took 18, 22 and 20 days. On the phone, someone from purchasing mentioned “about 10 days”.\n\nStep by step: Put your own number on the table, with its basis: “Our last three diagnostics like this took 18 to 22 days, so we propose 20.” Don’t start from their 10, and don’t meet in the middle at 15 without a reason.\n\nIf the client pushes back on your 20 days, trade scope instead of days: “With 12 days we can do one region thoroughly instead of three.” Then the client chooses what they get for the money.",
            "split": "If the client pushes back"
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "reply",
          "title": "When they name it first",
          "teach": [
            "When they anchor first, don’t argue about their number: that keeps it at the centre. Ask how they arrived at it, explain your basis and put your own number on the table. Don’t make a counteroffer, your reply with your own number, close to a number you think is unreasonable; that accepts their anchor."
          ],
          "why": [
            "If you talk about their number, it stays the centre of the conversation. With your own basis and number you set a second point, and the middle then lies between two reasoned positions."
          ],
          "simpler": [
            "Think of a client who names an amount far too low to you as a painter. If you start haggling over it, the talk circles around that amount. Ask what it rests on and put your own calculation next to theirs."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "frame",
          "title": "Framing and concessions",
          "teach": [
            "Framing: the same fact lands differently. “95% of jobs on time” or “1 in 20 jobs late”. “€31,200” or “€600 a week for a year”.\n\nPeople weigh losses more heavily than equal gains, loss aversion (Kahneman and Tversky, 1979), so “without this you keep losing 300 crew hours a month” often lands harder than “this saves 300 hours”. Frame honestly, in terms the other side cares about.",
            "Plan your concessions, the steps in which you give ground: make each one smaller than the last (20 days, then 19, then 18.5) and get something for each. Big or quick concessions signal much more room.\n\nIf they know the market better, letting them open can protect you. A range, “20 to 22 days”, can work too; research by Ames and Mason (2015) suggests the other side listens to both ends. So only name ends you would say yes to. A sharp question: “What is that number based on?”"
          ],
          "why": [
            "The same fact stirs a different feeling depending on what it is compared with. Loss weighs more than gain, so a loss wording hits harder.",
            "A big or quick step shows you have plenty of room. Small steps that each get something in return show you are nearing your limit, so the other side starts to move."
          ],
          "simpler": [
            "Think of a gym that says: “it only costs you the price of coffee a day”. The same amount sounds lighter than “a hefty sum per year”. The amount stays the same, the packaging changes how it feels.",
            "Think of a mountain walker whose strides get shorter during the climb. The group sees from the shrinking steps that their strength is nearly gone. Whoever starts with a long stride shows there is plenty of strength left."
          ],
          "ask": [
            "r3",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "What you hear in projects: “Where does that number come from? Ours is based on the last three jobs.”",
      "recall": [
        {
          "q": "The client is first to name a day rate of €700, far below your expectation. What does that number often do to the conversation?",
          "options": [
            "It changes nothing as long as you have a clear number of your own in mind",
            "It pulls later estimates toward itself, even if it was arbitrary",
            "It gives you the right to name the last number",
            "It makes the talk shorter, because both sides agree quickly"
          ],
          "answer": "It pulls later estimates toward itself, even if it was arbitrary",
          "why": "Even an arbitrary first number shifts what people see as reasonable. A wheel of fortune is enough. Tversky and Kahneman had people watch a wheel stop on 10 or 65 and then estimate what share of UN countries are African. The median guess was 25% after a 10 and 45% after a 65."
        },
        {
          "q": "In a fee talk you are going to name an amount first. How high is it best to set that first offer?",
          "options": [
            "As extreme as possible, so there is plenty of room to give",
            "Ambitious and backed by a reason you can explain",
            "The number where you expect to end up, no more",
            "Just under what you think the other side’s budget is"
          ],
          "answer": "Ambitious and backed by a reason you can explain",
          "why": "With a high offer you keep room to give something away. If you can explain where it comes from, the other side takes it seriously. If it is extreme and has no reason, the talk may stop right there."
        },
        {
          "q": "The other side names an amount first, and you find it far too low. You want to keep talking, but not end up too cheap. What do you do?",
          "options": [
            "Counter with a number just above theirs, to show goodwill",
            "Argue point by point why their number is wrong, unrealistic and unfair",
            "Ask how they got there, then give your basis and your own number",
            "Split the difference right away so the talk can move on"
          ],
          "answer": "Ask how they got there, then give your basis and your own number",
          "why": "If you ask how they got there, it sometimes turns out there is nothing behind it. After that the talk is about your number and your reason. If you offer just above their figure, or split the difference, their number stays the starting point and you end up too low."
        },
        {
          "q": "A support contract of 24 weeks costs €10,800 in total. You want to frame it per week. Which amount do you put in your sentence?",
          "options": [
            "€90 per week",
            "€208 per week",
            "€450 per week",
            "€1,800 per week"
          ],
          "answer": "€450 per week",
          "hint": "Use the length of this contract, in the unit the question asks for.",
          "why": "€10,800 divided by 24 weeks is €450 per week. It is still the same contract, but per week the client sees more easily what he gets for his money."
        }
      ],
      "practice": [
        {
          "q": "In a price talk both sides name numbers. Which explanation goes with which term?",
          "kind": "match",
          "pairs": [
            [
              "Anchor",
              "The first number in the room, which pulls later estimates toward it"
            ],
            [
              "Framing",
              "Presenting the same fact in a different way"
            ],
            [
              "Loss aversion",
              "A loss weighs more than an equal gain"
            ],
            [
              "Counteroffer",
              "Your reply with a number of your own to the other side’s number"
            ]
          ],
          "why": "These things steer a talk without you noticing. If you hear a low number first, your price soon seems high. So name a number of your own, with a reason. And if you say what someone loses without you, that affects him more than the same gain would."
        },
        {
          "q": "You are planning your concessions for a fee talk. Which of these make your position stronger? Select all that apply.",
          "kind": "all",
          "options": [
            "Taking a big step straight away in the first round",
            "Making your steps smaller as you near your limit",
            "Asking for something back for a step",
            "Letting the other side open if they know the market better",
            "Giving ground without saying anything"
          ],
          "answers": [
            "Making your steps smaller as you near your limit",
            "Asking for something back for a step",
            "Letting the other side open if they know the market better"
          ],
          "why": "Smaller steps and something in return show that you are close to your limit. If the other side knows the market better, let them open first. A big step up front or a silent give-away throws room away."
        }
      ],
      "situation": {
        "scene": "At a grid operator you propose a 6-week pilot of a readiness check, a check that each job has permits, materials and a switching plan before a crew goes out. The sponsor, the client manager who owns the project, likes it but says: “Purchasing will never approve 30 days of consulting. Can you do it in 10?” You estimate that 30 days is needed for three regions.",
        "ask": "How do you respond?",
        "model": "I wouldn’t argue with the 10 or meet at 20 without reason. I’d explain the 30: “That’s three regions, 10 days each, based on what one region took in our analysis in the north last year.” Then offer a trade: “With 10 days we can do one region well. If it works, the other two follow with the results in hand.” So the client chooses scope, not a cheaper version of everything.",
        "rubric": [
          "Doesn’t negotiate inside the sponsor’s number",
          "Explains the basis of the estimate",
          "Offers a scope trade instead of a discount"
        ],
        "pushback": {
          "lines": [
            "One region won’t convince the board. I need all three, and I need it cheap.",
            "Other firms would do this for 10 days. Why are you so expensive?"
          ],
          "model": "I understand you need all three for the board. Three regions in 10 days means corners we’d both regret, because the check only works if the crews help shape it. What I can do: one region in 10 days, with results the board can see, and the other two as a fixed follow-up. If another firm promises all three in 10, I’d ask them how.",
          "rubric": [
            "Acknowledges the board needs and the budget pressure",
            "Restates why the scope can’t shrink without losing quality",
            "Proposes a phased option with a fixed follow-up"
          ]
        }
      },
      "sayIt": "Explain anchoring to a colleague in 60 seconds, and what to do when the client names a number first.",
      "terms": [
        {
          "term": "Anchor",
          "def": "The first number in a negotiation, which pulls the outcome towards it."
        },
        {
          "term": "Framing",
          "def": "Presenting the same fact in a way that fits what the other side cares about."
        },
        {
          "term": "Loss aversion",
          "def": "People weigh a loss more heavily than a gain of the same size."
        },
        {
          "term": "Counteroffer",
          "def": "Your reply to their number with a number of your own, ideally with its own basis."
        },
        {
          "term": "Concession",
          "def": "A step in which you give ground; plan them to get smaller and trade each one."
        }
      ]
    },
    {
      "id": "pm.negotiate.concede",
      "gist": "Give concessions conditionally (“if you…, then I…”), each one smaller than the last, and get something back for each.",
      "title": "Concessions: give little, get something",
      "pre": [
        {
          "q": "A client asks for a 5% discount on your quote. You are willing to give him something. Which answer is the strongest?",
          "options": [
            "“That is possible, if you confirm the start date this week.”",
            "“That is possible, but then this really is my last offer.”",
            "“That is possible, because we enjoy working with you.”",
            "“5% won’t work, but I am willing to take 3% off.”"
          ],
          "answer": "“That is possible, if you confirm the start date this week.”",
          "why": "You give something and get something in return. With the other three you give away money without a trade. At 3% the client thinks: so there is more to be had. And a last offer sounds firm, but by then you have already given in."
        }
      ],
      "parts": [
        {
          "id": "conditional",
          "title": "Conceding on a condition",
          "teach": [
            "A concession is a step in which you give ground. This lesson is about how you give it. Three habits do most of the work: make concessions conditional, make them smaller each time, and get something back for each one.\n\nA conditional concession is phrased as “if you…, then I…”: “If you can confirm the start date this week, I can do 19 days instead of 20.”"
          ],
          "why": [
            "A concession without a condition is a gift, and gifts ask for nothing in return. With “if you…, then I…” you tie your step to the other side’s."
          ],
          "simpler": [
            "Think of your neighbour saying: I’m happy to lend you my ladder if you put my bin out on the street. A favour for a favour. Without that word if it is simply a gift."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "pattern",
          "title": "Your concession pattern",
          "model": { "id": "pm.negotiate.concede.pattern", "after": 0 },
          "teach": [
            "The size and rhythm of your steps send a message. Your concession pattern is that rhythm. Steps that shrink, from 2 days to 1 to half a day, tell the other side you are close to your limit. Steps that stay the same or grow tell them there is plenty of room left. This is common advice from negotiation trainers, not a law.\n\nGive slowly too: a big concession in the first minutes makes your opening number look as if it was never meant."
          ],
          "why": [
            "The other side reads from the size of your steps how much room is left. If they shrink, the limit is in sight, so the other side is more likely to move too."
          ],
          "simpler": [
            "Think of someone pouring water from a watering can: a strong stream first, then ever smaller splashes. Anyone watching sees from the splashes that the can is nearly empty. Shrinking concessions likewise tell the other side your limit is close."
          ],
          "example": {
            "kind": "worked",
            "text": "A client asks you to bring a 20-day diagnostic down to 15 days. Below 16.5 days the work gets too thin, so that’s your walk-away point. You plan three steps, each conditional and smaller.\n\nStep 1: “If we can have the data on day one, I can do 18.5.” 1.5 days, bought with something that saves time.\n\nStep 2, after their next push: “If your planner joins the two workshops, 17.5.” One day, again bought.\n\nStep 3, last: “If we drop the second site visit, 17, and that’s as far as I can go.” Half a day, and say it is the end.\n\nYou finish half a day above your walk-away point, and each step made the shorter job possible."
          },
          "ask": [
            "r1",
            "r2",
            "c0"
          ]
        },
        {
          "id": "quickyes",
          "title": "A quick yes and nibbling",
          "teach": [
            "A quick yes has a cost for the other side as well. Galinsky, Seiden, Kim and Medvec (2002) found that negotiators whose first offer was accepted at once felt less satisfied, even when their deal was as good or better: they kept thinking they could have done better.\n\nSo a short, honest pause and a small counter can leave both sides happier than an instant yes.",
            "Splitting the difference means meeting halfway between two numbers. It feels fair, but it rewards whoever opened furthest away. Split only when both numbers are well founded.\n\nNibbling is asking for one small extra after the deal seems done: “Oh, and the report in Dutch and English?” Treat it as a new request with its own price: “Happy to. That’s half a day; shall I add it?”"
          ],
          "why": [
            "Whoever gets an instant yes does not know how much room was left. Doubt therefore lingers, even with a good outcome.",
            "The middle between two numbers depends on where both began. A small extra request after the deal costs the other side little effort, but it is extra work, so it deserves its own price."
          ],
          "simpler": [
            "Think of someone who puts a used guitar up for sale and is immediately offered the full asking price, with no discussion. They wonder: should I have asked for more? A short pause and a small counter give both sides more peace than an instant yes.",
            "Think of the garden centre. The plant has been paid for and then the customer asks whether the pot can come for free. The pot costs money, so that is a new request with its own price and not part of the purchase."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "watch",
          "title": "What you see in practice",
          "teach": [
            "What you see: juniors who concede to end an awkward silence, or who give three things at once. Another failure: a concession nobody notices, because you didn’t name it. Say what you give: “That’s a day off for you.”\n\nExperts differ on giving anything for free; some make one small unconditional gesture early to build goodwill. A sharp question before each step: “What do I get for this?”"
          ],
          "why": [
            "In a silence, giving in feels like the quick way out. But a concession nobody has named is neither valued nor repaid."
          ],
          "simpler": [
            "Think of a guest at dinner who finds the silence at the table awkward and so promises all sorts of extras unasked. Whoever lets the silence fall finds that the others usually say something themselves."
          ],
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What you hear in projects: “I can move on that, if you can move on this.”",
      "recall": [
        {
          "q": "A colleague advises you to make only conditional concessions in a fee talk. How do you recognise such a concession?",
          "options": [
            "It is valid until the end of this particular meeting",
            "It stays open as an offer for later, as long as the client doesn’t object",
            "Your own manager approves it before you offer it",
            "It is phrased as “if you…, then I…”"
          ],
          "answer": "It is phrased as “if you…, then I…”",
          "why": "You say, for example: “If you sign this week, then I can look at the fee.” If the other side does nothing, you don’t have to do anything either. That way you give nothing away for free."
        },
        {
          "q": "You offer a job of 30 days of work. In the talk you give ground three times: 4 days, then 2 and then 1 more. How many days are left?",
          "options": [
            "13 days",
            "23 days",
            "24 days",
            "26 days"
          ],
          "answer": "23 days",
          "hint": "Think about how much of your opening number you have given away by the end.",
          "why": "4 + 2 + 1 = 7 days of concessions; 30 − 7 = 23 days."
        },
        {
          "q": "You concede in three rounds: first €500, then €300, then €100. What does the other side read from that?",
          "options": [
            "That you are getting close to your limit",
            "That you are slowly losing interest in the deal",
            "That there is still a lot of room left",
            "That your manager is narrowing your room"
          ],
          "answer": "That you are getting close to your limit",
          "why": "Shrinking steps suggest little room is left. Equal or growing steps suggest the opposite."
        },
        {
          "q": "The deal is done. On the way out the client asks: “And the report in English as well?” What is the best way to respond?",
          "options": [
            "You name a higher amount for the whole assignment at once",
            "You explain once more what the deal brings the client",
            "You propose that you share the extra costs between you",
            "You treat it as a new request and name a price for it"
          ],
          "answer": "You treat it as a new request and name a price for it",
          "why": "This is called nibbling: asking for one more small extra after the deal. It looks minor, but a translation does cost you work. If you say yes at once, another one often follows. With a separate price the deal stands and the client can choose whether he wants it."
        },
        {
          "q": "You practise a price talk with a colleague. As soon as you say nothing for a moment, he gets nervous and gives away three things at once. What do you advise him?",
          "options": [
            "Let the silence last, and trade one thing at a time for something else",
            "Give a lot at once, so the talk is over quickly",
            "Give a lot first and ask for something back afterwards",
            "Fill the silence with a small gesture, so the mood stays pleasant"
          ],
          "answer": "Let the silence last, and trade one thing at a time for something else",
          "why": "Silence feels like a no, but often the other person is simply thinking. Whoever gives something away then gets nothing for it, and the other side learns that silence works. By trading each thing, such as a discount for faster payment, he keeps something in hand."
        }
      ],
      "practice": [
        {
          "q": "A client wants you to give something up. You only want to do that if you get something in return. Which sentences fit that? Select all that apply.",
          "kind": "all",
          "options": [
            "I’ll take 3% off the total so we can move on",
            "If you sign today, I can bring the start forward",
            "If you deliver the data on day one, I’ll charge a day less",
            "I’ll see what I can do and let you know",
            "If you pay in advance, I’ll leave the rate where it is"
          ],
          "answers": [
            "If you sign today, I can bring the start forward",
            "If you deliver the data on day one, I’ll charge a day less",
            "If you pay in advance, I’ll leave the rate where it is"
          ],
          "why": "Such a sentence is called a conditional concession: “if you…, then I…”. The discount in one go and the vague “I’ll see what I can do” ask for nothing back. Then the client learns that asking is enough."
        },
        {
          "q": "In a price talk you give ground step by step. Which explanation goes with which term?",
          "kind": "match",
          "pairs": [
            [
              "Conditional concession",
              "You give ground provided the other side gives something back"
            ],
            [
              "Concession pattern",
              "The rhythm of the size of your steps"
            ],
            [
              "Splitting the difference",
              "Meeting in the middle between two numbers"
            ],
            [
              "Nibbling",
              "Making a small extra request after the deal"
            ]
          ],
          "why": "If you ask for something back, giving in is a trade. If your steps get smaller, the other side sees you are nearly done. When you split the difference, whoever started furthest away wins. And a small request after the deal is simply new work, so it needs a price."
        }
      ],
      "situation": {
        "scene": "At a packaging plant, the operations manager says: “Your proposal says 12 days for the line study. I can sign today for 8.” You know 10 days is the least that still gives a sound result, and only if his team prepares the data.",
        "ask": "How do you respond?",
        "model": "I wouldn’t jump to 8 or split at 10. I’d say: “If your team has the downtime data ready before we start, I can do 11.” If he pushes again: “If your shift leads join the two workshops, 10.5, and that’s as far as I can go.” One day, then half a day, each step bought, and still half a day above my limit.",
        "rubric": [
          "Doesn’t accept or split straight away",
          "Makes each concession conditional",
          "Makes the steps smaller and names the limit"
        ],
        "pushback": {
          "lines": [
            "Why all these conditions? Just give me a number.",
            "Another firm offered 8 days flat. No conditions."
          ],
          "model": "Fair, here’s the number: 10.5 days, if your team prepares the data and the shift leads join two workshops. The conditions are what make 10.5 days enough; without them it’s 12. If another firm can do it in 8 without your data, I’d ask them how. Shall I put the 10.5-day version on paper today?",
          "rubric": [
            "Gives a clear number",
            "Restates why the conditions make the shorter job possible",
            "Proposes a written version today"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds how to give ground in a negotiation without giving it away.",
      "terms": [
        {
          "term": "Conditional concession",
          "def": "A concession phrased as “if you…, then I…”, so you get something back for it."
        },
        {
          "term": "Concession pattern",
          "def": "The size and rhythm of your steps; shrinking steps signal you are near your limit."
        },
        {
          "term": "Splitting the difference",
          "def": "Meeting halfway between two numbers; it rewards whoever opened furthest away."
        },
        {
          "term": "Nibbling",
          "def": "Asking for one small extra after the deal seems done."
        }
      ]
    },
    {
      "id": "pm.negotiate.package",
      "gist": "Trade issues the two sides value differently, and offer two or three packages that are equally valuable to you at the same time (MESOs).",
      "title": "Trading across issues: packages and MESOs",
      "pre": [
        {
          "q": "You negotiate the fee, the start date and the report format with a client. What usually works best?",
          "options": [
            "Settle the fee first, then the start date and the report format",
            "Start with the easiest issue first, to build some trust",
            "Let the client choose which of the three issues goes first",
            "Put the issues together, so you can trade one against another"
          ],
          "answer": "Put the issues together, so you can trade one against another",
          "why": "If you discuss one issue at a time, it becomes a tug of war over one number each time. With all three on the table, you can for example lower the fee if you may start later."
        }
      ],
      "parts": [
        {
          "id": "value",
          "title": "Claiming and creating value",
          "model": { "id": "pm.negotiate.package.value", "after": 1 },
          "teach": [
            "Most deals hold two kinds of value. Claiming value is dividing what is there: every euro off the fee is yours or theirs. That is a distributive negotiation. Creating value is making the total bigger, by trading issues that the two sides value differently: an integrative negotiation.\n\nMost real deals have both. The mistake is treating a deal with five issues as five separate fights.",
            "Logrolling is trading across issues: you give way on what matters less to you and more to them, and they do the reverse. The negotiation researcher Dean Pruitt described it in the 1980s; it is the engine of every package deal.\n\nExample: the client cares most about the start date, you care most about the scope. You start early; they keep the full scope. Both get their top priority."
          ],
          "why": [
            "On a single point like money, one side can only win what the other loses. As soon as there are more points that weigh differently, the total can grow.",
            "Each side gives up what costs it little and gets what is worth much to it. Both therefore end up above what an equal split of each point would give."
          ],
          "simpler": [
            "Think of a cake you share with a dining companion. There is nothing to win on the size of the cake, but whoever wants the marzipan and whoever wants the cream can both get more by swapping. That way the whole becomes more valuable.",
            "Think of neighbours who organise a party together. Those with a hall have no music, those with a band have no hall. By swapping, each gets what it lacks and it costs each little."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "meso",
          "title": "MESOs: several packages",
          "model": { "id": "pm.negotiate.package.meso", "after": 0 },
          "teach": [
            "MESOs, multiple equivalent simultaneous offers, are two or three packages worth the same to you, offered at once: “Option A: 20 days, start in March. Option B: 18 days, start in May, with your planner doing the data pull.” Their choice shows what they value.\n\nResearch by Geoffrey Leonardelli, Adam Galinsky and colleagues (2019) suggests MESOs can help: they anchor, come across as a more sincere and cooperative attempt to agree, and can lead to bigger joint gains."
          ],
          "why": [
            "With packages that are worth the same to you, the other side’s choice shows what they value. You can then make a good proposal without having to ask outright."
          ],
          "simpler": [
            "Think of an ice-cream seller who offers sundaes with strawberry and with chocolate at the same price. What the customer picks shows what they like. Without asking, the seller knows what the next sundae should be."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "build",
          "title": "Building packages",
          "teach": [
            "To build packages, score each issue for yourself, for example in points, and estimate their scores. Combine issues so that every package lands at the same total for you. Keep to two or three: more packages can freeze the decision.\n\nAfter the deal, you can ask: “Is there a version that is better for both of us?” Howard Raiffa called this a post-settlement settlement."
          ],
          "why": [
            "A score per issue makes visible what each trade is worth to you. Keep the total of every package equal and any choice the other side makes costs you the same, so you cannot regret it."
          ],
          "simpler": [
            "Think of a couple planning a holiday with a fixed budget. They give points to each part: hotel, food, excursions. Every travel option must reach the same total. Whichever option they choose, the total is the same, so they have no regrets."
          ],
          "example": {
            "kind": "faded",
            "text": "You negotiate a follow-up project with a parts manufacturer. Four issues: the fee, the start date, who cleans the data, and whether you present to the board. You care most about the fee and the board presentation. You think the client cares most about an early start and keeping its own people free.",
            "ask": "Which two packages would you offer?",
            "reveal": "Build two packages that are worth the same to you. Option A: your full fee, an early start, your team cleans the data, you present to the board. Option B: a 5% lower fee, a start one month later, their planner cleans the data, you present to the board.\n\nThe board presentation is in both, because it matters most to you. Offer both at once and ask which fits better. Their choice tells you how much the early start is worth to them."
          },
          "ask": [
            "r2",
            "c1"
          ]
        },
        {
          "id": "traps",
          "title": "Traps when trading",
          "teach": [
            "Typical failures: settling issues one by one, so there is nothing left to trade; offering a MESO whose options are not really equal for you; revealing your priorities so freely that a hard counterpart can use them. Loschelder and colleagues (2014) found that openly showing which issues you share with the other side can be exploited.\n\nShare enough about priorities to trade, never your walk-away point. A sharp question: “Which of these matters most to you, and where could you be flexible?”"
          ],
          "why": [
            "Whoever settles issues one at a time has nothing left to trade. Whoever shares priorities too freely hands the other side a way to press exactly there."
          ],
          "simpler": [
            "Think of a card game in which you show all your trumps. Your opponent then plays around them and uses what you show to beat you. Show enough to trade, but keep your best card to yourself."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What you hear in projects: “Here are two ways we could do this. Which fits you better?”",
      "recall": [
        {
          "q": "You mainly want to start soon, the client mainly wants a lower fee. He asks for a 5% discount. What do you say?",
          "options": [
            "“That works, if we then start on 1 March.”",
            "“Fine, 5% off. Can we start soon?”",
            "“3% discount is fine, and that is my last offer.”",
            "“The fee is fixed, but we can discuss the start.”"
          ],
          "answer": "“That works, if we then start on 1 March.”",
          "why": "You get the quick start and he gets the lower fee: each of you wins on what matters most. If you give the discount away first and only then ask, he no longer has to do anything."
        },
        {
          "q": "You want to learn what the client values most without asking him directly. What can you best do?",
          "hint": "Ask what you could read from his reaction under each option.",
          "options": [
            "Offer one strong package and scale it back step by step when he objects",
            "Discuss the open issues in one round and then submit a single proposal",
            "Make an extreme offer first and follow it with three smaller options",
            "Offer two or three packages that are worth the same to you"
          ],
          "answer": "Offer two or three packages that are worth the same to you",
          "why": "This is called a MESO: several packages of equal value at once. What the other side picks or rejects shows what matters to them."
        },
        {
          "q": "You give points for what a package is worth to you. Package A gets 40 for the fee, 20 for the scope and 10 for the start date. Package B gets 30 and 25 for fee and scope. What must the start date score in B for the same total?",
          "options": [
            "10 points",
            "15 points",
            "20 points",
            "25 points"
          ],
          "answer": "15 points",
          "hint": "Compare what each package is worth to you as a whole.",
          "why": "A = 40 + 20 + 10 = 70 points. B needs 70 − 30 − 25 = 15 points from the start date."
        },
        {
          "q": "You tell a client exactly which point in the negotiation matters most to you. Why can that hurt you?",
          "options": [
            "The client sees you as less professional once you name your preferences aloud",
            "The deal takes a lot longer to close because of it",
            "A hard counterpart can use that to demand more from you",
            "You can no longer offer packages to the other side afterwards"
          ],
          "answer": "A hard counterpart can use that to demand more from you",
          "why": "If he knows that you badly want to start soon, he can ask for a discount in return. Tell enough to be able to trade, but not how badly you need something."
        }
      ],
      "practice": [
        {
          "q": "In a negotiation over several issues you meet these terms. Which explanation goes with which term?",
          "kind": "match",
          "pairs": [
            [
              "Distributive negotiation",
              "Dividing what is there: every euro is yours or theirs"
            ],
            [
              "Integrative negotiation",
              "Making the whole bigger by trading on different priorities"
            ],
            [
              "Logrolling",
              "Giving ground on what costs you little and is worth much to them"
            ],
            [
              "MESO",
              "Two or three packages equally valuable to you, offered at once"
            ]
          ],
          "why": "If it is about one point, such as the price, one side loses what the other gains. If more points come in, you can trade: you start earlier, he pays a better rate. If you put a few packages forward at once, his choice shows you what matters to him."
        },
        {
          "q": "You want to offer a client a few packages that are equally good for you. Put the steps in the right order.",
          "kind": "order",
          "items": [
            "Give each issue a score for yourself",
            "Estimate what those same issues are worth to the other side",
            "Build packages with the same total for you",
            "Put two or three packages forward at once"
          ],
          "why": "First you know what each issue is worth to you and estimate what it is worth to them. With that you build packages of equal total, and only then do you present them together."
        }
      ],
      "situation": {
        "scene": "A grid operator wants your team for a planning project. Purchasing pushes on the day rate. The project lead mostly wants you to start before the winter peak and to train two of her planners.",
        "ask": "How do you shape the offer?",
        "model": "I’d stop haggling over the rate alone and offer two packages that are worth the same to us. A: our rate, start in three weeks, two planners trained on the job. B: 5% lower rate, start after the winter peak, training as a separate half-day. Then ask which fits better. If they pick A, we learn the early start is worth more to them than the 5%.",
        "rubric": [
          "Moves from one issue to several",
          "Builds two packages of equal value to us",
          "Uses their choice to learn what they value"
        ],
        "pushback": {
          "lines": [
            "Purchasing doesn’t do packages. We compare day rates, that’s it.",
            "Two options is a sales trick. Just give us your best rate."
          ],
          "model": "I understand you compare day rates, and our rate is in option A. The second option isn’t a trick; it shows what a lower rate would mean for the start and the training, so you can compare both. Which matters more to your project lead, the early start or the rate? Shall I put both on one page?",
          "rubric": [
            "Acknowledges how purchasing compares offers",
            "Restates that both options are real and equal for us",
            "Proposes one page that makes the choice easy"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds why you negotiate several issues at once, and how two equal offers help.",
      "terms": [
        {
          "term": "Distributive negotiation",
          "def": "Dividing a fixed amount: what one side gains, the other loses."
        },
        {
          "term": "Integrative negotiation",
          "def": "Creating value by trading issues the two sides value differently."
        },
        {
          "term": "Logrolling",
          "def": "Trading across issues: each side gives way on what matters less to it and more to the other."
        },
        {
          "term": "MESO",
          "def": "Multiple equivalent simultaneous offers: two or three packages worth the same to you, offered at once."
        },
        {
          "term": "Post-settlement settlement",
          "def": "After a deal, looking together for a version that is better for both sides (Raiffa)."
        }
      ]
    },
    {
      "id": "pm.negotiate.tactics",
      "gist": "Recognise, name and question a hard tactic; Voss’s tools come from one-off hostage cases, and with a regular client a trick costs trust.",
      "title": "Hard tactics, and tools from hostage talks",
      "pre": [
        {
          lintOk: 'De opties zijn gesproken antwoorden op het laatste bod; een vakwoord erin klinkt niet als een mens',
          "q": "You almost agree on an assignment you would like to have. Yesterday there was no hurry. Now the other side suddenly says: “This is our final offer, valid until five o’clock.” What do you answer?",
          "options": [
            "“Then I will sign today, if you can start on it soon.”",
            "“I can make that, if we round the price up a little.”",
            "“What happens at five o’clock if I have not signed yet?”",
            "“Then it ends here for me. Call me if that changes.”"
          ],
          "answer": "“What happens at five o’clock if I have not signed yet?”",
          "why": "You do not know yet whether the deadline is real, and this question tells you. If it is, the other side can explain it; if not, there is often suddenly more time. Walking away only fits when the offer is below your limit. Now you would lose an assignment you want."
        }
      ],
      "parts": [
        {
          "id": "steps",
          "title": "Three steps against pressure",
          "teach": [
            "Hard tactics are moves meant to pressure you rather than solve the problem: take it or leave it, a sudden deadline, good cop and bad cop, an insult, a walk-out, or limited authority, “my boss won’t allow it”.\n\nFisher and Ury (Getting to Yes) advise three steps: recognise the tactic, raise it openly, and question whether it is fair. “I notice we have a deadline that wasn’t there this morning. What is it based on?”"
          ],
          "why": [
            "A hard tactic works because the other side expects you to give way by reflex. Once you name it and test it, the other side has to explain or drop what used to work automatically."
          ],
          "simpler": [
            "Think of a shopkeeper who says: “this price today only.” If you calmly ask why today of all days, the sale often turns out to run tomorrow as well. The pressure vanished through a calm question."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "balcony",
          "title": "Going to the balcony",
          "teach": [
            "William Ury’s Getting Past No (1991) adds: go to the balcony. Picture stepping off the stage to watch the talk from above, so you don’t react on reflex. In practice: pause, write something down, summarise what you heard, or ask for a break.\n\nMost tactics weaken once they are named. A deadline that is real will be explained; one that isn’t often moves."
          ],
          "why": [
            "Under pressure you react on autopilot, and then the pressure decides for you. Taking distance lets you choose again, and a pause costs the other side nothing but gives you time."
          ],
          "simpler": [
            "Think of a referee who, in a heated game, holds the whistle for a moment and looks calmly. Through distance they see what is really going on, and do not react to every shout from the crowd."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "voss",
          "title": "Voss’s tools",
          "teach": [
            "Chris Voss, a former FBI hostage negotiator, teaches tactical empathy in Never Split the Difference (2016): showing you understand how the other side sees it, to get a better deal. His tools: mirroring, repeating their last one to three words as a question (“A final offer?”); labelling, naming the feeling you hear (“It sounds like you’re under pressure from above”); and the calibrated question, an open how or what question that makes them solve your problem: “How am I supposed to do that in 10 days?”"
          ],
          "why": [
            "Whoever feels understood defends less and talks more. An open question makes the other side think about your problem themselves, and that often yields more than a demand or a yes-no question."
          ],
          "simpler": [
            "Think of a family doctor who says: “you look tired” and then asks how the nights are. The patient feels seen and tells more. A prescribed pill without those questions leaves the cause untouched."
          ],
          "example": {
            "kind": "faded",
            "text": "At the end of a fee talk, the client’s purchasing manager says: “I’d love to sign, but my director will never accept more than €40,000. It’s out of my hands.” Your proposal is €46,000. Earlier in the talk she said she can approve up to €50,000 herself.",
            "ask": "What do you do?",
            "reveal": "This looks like limited authority used as a tactic. Name it gently and check: “Earlier you mentioned you can approve up to €50,000. Has something changed?”\n\nThen ask a calibrated question: “What would your director need to see to accept €46,000?” If the limit is real, trade: “At €40,000 we can do two of the three sites.” Don’t drop to €40,000 for the same scope."
          },
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "caveats",
          "title": "Caveats and traps",
          "teach": [
            "Caveats. Voss’s book draws on hostage cases and stories, not controlled studies of business deals. A hostage talk is one-off; a client you meet again, so a tool that feels like a trick costs trust. Lab research supports part of it: putting feelings into words can calm emotion (Lieberman and colleagues, 2007).\n\nAnchoring has limits too. Extreme first offers anchor, but in one study they ended in no deal more often, especially when the other side had a good alternative (Schweinsberg and colleagues, 2012).",
            "What you see: juniors who give in to a deadline nobody tested, or who answer an insult with one. Another failure: copying Voss lines word for word, which sounds scripted. Use the idea in your own words.\n\nShould you use hard tactics yourself? Fisher and Ury say no, and most consulting firms agree, because you meet the client again. A sharp question: “What is this deadline based on?”"
          ],
          "why": [
            "A hostage case is a one-off, so a trick has no consequences for later. With a client you meet again, trust counts, and a trick that feels like a trick costs it.",
            "A rehearsed line sounds like a trick, and that is exactly what takes the effect away. Your own words are believable because they fit you."
          ],
          "simpler": [
            "Think of a trick from a celebrity chef’s cookbook. In the restaurant it works on guests you never see again. For your own family who come to dinner every week, a trick stands out quickly and lessens the trust.",
            "Think of an actor reciting lines word for word. The audience notices they are learned. Say the same message in your own words, and it comes across as real."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "What you hear in projects: “Help me understand where that deadline comes from.”",
      "recall": [
        {
          "q": "A buyer keeps you waiting an hour, then wants you to sign at once. You decide yourself, and have no other client for these days. You want to stay honest. What fits the advice of negotiators Fisher and Ury?",
          "options": [
            "“I will sign now, if you bring the payment forward a month.”",
            "“Another client wants to book these days today as well.”",
            "“I have to put this to my director first.”",
            "“First a wait, then a rush. Shall we take our time?”"
          ],
          "answer": "“First a wait, then a rush. Shall we take our time?”",
          "why": "Fisher and Ury advise: recognise the trick, name it out loud, and ask whether this is fair. After that it often stops working. Naming another client or a director gives you room too, and is fine if it is true. Here it would be a lie, and those come out some day."
        },
        {
          "q": "Midway through, the client suddenly raises his demand and you feel yourself getting angry. Your colleague told you beforehand: “Go to the balcony then.” What do you do?",
          "hint": "Think about what anger does to your next sentence.",
          "options": [
            "You look at the talk from a distance in your mind for a moment",
            "You ask whether his manager can join the conversation",
            "You calmly explain once more why your proposal is fair",
            "You say you are getting angry, so he knows where your limit is"
          ],
          "answer": "You look at the talk from a distance in your mind for a moment",
          "why": "When angry you sooner say something you regret. If you look from a distance for a moment, as if from a balcony, you see what he is trying and can choose what to do. Explaining is a reaction too, and now it comes from anger. The image is William Ury’s."
        },
        {
          "q": "Chris Voss advises questions that get the other person to think along about your problem. He calls them calibrated questions. Which of these questions does that?",
          "options": [
            "“Is this really your final offer that is on the table now?”",
            "“How can I deliver this within the budget we have?”",
            "“Could you meet us halfway on this point, please?”",
            "“Do you agree with us that this is fair?”"
          ],
          "answer": "“How can I deliver this within the budget we have?”",
          "why": "With “How can I…” the client has to start searching himself: perhaps he drops some work or moves a date. The other questions he can settle with yes or no, and then your problem is still there. That is why such questions usually start with how or what."
        },
        {
          "q": "Chris Voss negotiated with hostage takers for the FBI and wrote a book about his conversation tricks. You want to use those tricks with a client you have worked with for years. Why should you be careful?",
          "options": [
            "They work mainly when both sides speak English as their first language, or the nuance is lost",
            "They begin to work once the client already knows and recognises Voss’s techniques",
            "They take much more preparation time than an ordinary talk and bring little",
            "You see a hostage taker once but a client often: a trick then costs you trust"
          ],
          "answer": "You see a hostage taker once but a client often: a trick then costs you trust",
          "why": "In a hostage case one conversation counts. With your client you are back at the table next month. If he notices you used a trick on him, he will be on his guard next time. Listening calmly and asking further is fine, of course."
        }
      ],
      "practice": [
        {
          "q": "These are four techniques for a difficult conversation. Which move belongs to which technique?",
          "kind": "match",
          "pairs": [
            [
              "You calmly repeat their last words as a question: “Too expensive?”",
              "Mirroring"
            ],
            [
              "You say: “It sounds like you are under time pressure on this.”",
              "Labelling"
            ],
            [
              "You ask: “What would you need to say yes to this?”",
              "Calibrated question"
            ],
            [
              "You pause and look at the talk from a distance",
              "Going to the balcony"
            ]
          ],
          "why": "They give the other person room to tell you more. If you repeat his words or say what you notice, he often explains by himself what is going on. A question that starts with what or how makes him think along. If you feel yourself getting angry, step back for a moment first."
        },
        {
          "q": "A colleague is reading a book by Chris Voss, who used to negotiate for the FBI. He wants to use its lines with his regular clients. What can you honestly tell him? Select all that apply.",
          "kind": "all",
          "options": [
            "It has been tested extensively in business deals with regular clients",
            "The evidence in the book is mostly stories about hostage takings",
            "It works best when you use the lines word for word",
            "Lines that you copy word for word sound rehearsed"
          ],
          "answers": [
            "The evidence in the book is mostly stories about hostage takings",
            "Lines that you copy word for word sound rehearsed"
          ],
          "why": "The stories are exciting, but a hostage taker is not a regular client, and there is no good research with such clients. The client hears at once when a line was learned by heart. He had better use the idea, such as listening well first, in his own words."
        }
      ],
      "situation": {
        "scene": "In a steering committee at a food plant, the finance director says: “Your next phase is overpriced. Cut 20% now, or we stop the project today.” Your sponsor looks at you.",
        "ask": "What do you say?",
        "model": "I’d stay calm and slow it down: “Twenty percent today?” Then a label: “It sounds like the budget is under real pressure.” Then a calibrated question: “What would the project need to show for the current price to be worth it?” I wouldn’t cut in the room. I’d offer to come back by Friday with options, such as a smaller phase.",
        "rubric": [
          "Stays calm and doesn’t concede in the room",
          "Uses a mirror, a label or a calibrated question",
          "Offers to return with options by a set time"
        ],
        "pushback": {
          "lines": [
            "Don’t play psychologist with me. Yes or no: 20%?",
            "If you need until Friday, the answer is no."
          ],
          "model": "Fair, a straight answer: not 20% for the same work, because then we can’t deliver what you’re paying for. I can come back tomorrow at noon with two options: a smaller phase within the lower budget, or the full phase with clear milestones. Which of those would help you most?",
          "rubric": [
            "Gives a clear answer instead of dodging",
            "Restates why the same scope can’t take a 20% cut",
            "Shortens the timeline and offers concrete options"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds how you recognise a hard tactic and what you do when someone uses one on you.",
      "terms": [
        {
          "term": "Hard tactic",
          "def": "A move meant to pressure rather than solve: take it or leave it, a sudden deadline, good cop and bad cop."
        },
        {
          "term": "Limited authority",
          "def": "Claiming someone else must approve, often used to squeeze one more concession."
        },
        {
          "term": "Go to the balcony",
          "def": "Ury’s image for stepping back in your mind so you don’t react on reflex."
        },
        {
          "term": "Tactical empathy",
          "def": "Showing you understand how the other side sees it, used to steer the talk (Voss)."
        },
        {
          "term": "Calibrated question",
          "def": "An open how or what question that asks the other side to solve your problem (Voss)."
        },
        {
          "term": "Labelling",
          "def": "Naming the feeling you hear: “It sounds like…” (Voss)."
        }
      ]
    },
    {
      "id": "pm.negotiate.scope",
      "gist": "Scope, time and cost are linked: do not refuse, but make the trade visible with options and keep a change log.",
      "title": "Negotiating scope and time with a client",
      "pre": [
        {
          "q": "Halfway through a project with a fixed price, the client asks for “one extra analysis”. What is the best first response?",
          "options": [
            "Say yes, because one analysis still fits in the schedule",
            "Say no, because the price and the work are already fixed",
            "Ask what he needs it for, and then name the cost",
            "Say you will look into it, and come back to it next week"
          ],
          "answer": "Ask what he needs it for, and then name the cost",
          "why": "Perhaps something smaller is enough for what he has to decide. Once he knows what it costs, he can choose himself. If you say yes because it still fits, he learns that extra work costs nothing. Just saying no does not help him."
        }
      ],
      "parts": [
        {
          "id": "triangle",
          "title": "Scope, time and cost",
          "teach": [
            "Scope (what will be delivered), time and cost hang together; project managers call this the iron triangle. If one moves, something else has to.\n\nA client asking for more, in the same time, for the same budget, is asking you to cut quality without saying so. Your job is not to refuse but to make the trade visible."
          ],
          "why": [
            "A project delivers an agreed package in an agreed time for an agreed amount. No room grows along by itself, so extra work comes at the cost of time, money or quality."
          ],
          "simpler": [
            "Think of a blanket that just fits the bed. Pull it to your feet and your shoulder is bare. You cannot cover every side at once without a bigger blanket."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "log",
          "title": "The change log",
          "teach": [
            "Small yeses add up. Five “quick” extras of a day each are a full week on a 20-day project.\n\nKeep a simple change log: what was asked, when, how much effort, what was decided. It makes the conversation about facts instead of about who is being difficult.\n\nThe most expensive word in a project is often “just”: “Could you just add this?” No plan has a bar on it that lasts “just”."
          ],
          "why": [
            "Each extra is small by itself and is often done without discussion. Only when you add them up do you see the effect, and what is written down you can discuss without a quarrel about blame."
          ],
          "simpler": [
            "Think of a household budget book. Each small purchase seems like nothing, but the book shows where the money really went. A log likewise shows how many small extras have piled up together."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "options",
          "title": "Options instead of a wall",
          "teach": [
            "Offer options, not a wall: “We can add it and move the final report two weeks, or add it and drop the second region, or do it as a follow-up for four extra days.” Let the client choose: it’s their priority. And always ask what decision the request serves; a lighter version is often enough."
          ],
          "why": [
            "A no leaves the client empty-handed and with no choice, a yes without a price hides the costs. Options put the decision with whoever sets the priorities, with the costs in view."
          ],
          "simpler": [
            "Think of a garage where you ask during the service whether the wipers can be replaced as well. The mechanic does not refuse but sets out the choice: now, and the car stays longer, or on another day."
          ],
          "example": {
            "kind": "worked",
            "text": "A fixed-price project at a grid operator: 20 days, three regions. In week 3, the sponsor, the client manager who owns the project, asks to add a fourth region, “since you’re in the data anyway”. You estimate it at 4 extra days.\n\nStep by step: First ask what the fourth region is for: is there a board question behind it? Then lay out options: add the region for 4 extra days at the agreed day rate; swap it for region 3; or a light version, one key number for region 4, in 1 day.\n\nBefore you name a price for the extra days of a fourth region, check with your engagement manager, who is responsible for this client at your firm. After the conversation with the sponsor, confirm the choice by email and add it to the change log.",
            "split": "Before you name a price"
          },
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "confirm",
          "title": "Confirming and risk",
          "teach": [
            "Confirm in writing, briefly: an email after the conversation with what changes, or for bigger items a change request, a short document with the extra work, its days and its price that the client signs. And check with your own manager before you commit extra days. You may not be allowed to give them away, and your firm carries the cost.",
            "On a fixed price the risk of extra effort sits with you; on a day rate, the client pays per day worked and carries that risk. Scope creep, work growing bit by bit beyond what was agreed, hurts most on a fixed price.\n\nExperts argue about free extras. Some give one small extra on purpose, named and logged (“this one’s on us”); others say every free extra teaches the client to ask again. A sharp question: “What would you drop to make room for this?”"
          ],
          "why": [
            "A spoken agreement fades, a written one stays. And only your manager may decide what the firm gives away, so a promise without a check can cost the firm money.",
            "With a fixed price the client pays the same whatever is added, so the extra work costs only you. With a day rate the client pays for every day worked and carries the risk."
          ],
          "simpler": [
            "Think of a removal firm employee who would take an extra room. They check with the planner that the van will not be too full, and then confirm by email. That way the agreement stands and the firm gets no surprise.",
            "Think of a taxi ride at a fixed price versus one with a meter. With the fixed price the driver carries the risk of a detour through traffic. With the meter you pay for every extra minute."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "What you hear in projects: “Happy to add it. Which would you like to move: the date, the scope, or the budget?”",
      "recall": [
        {
          "q": "A fixed-price project was planned at 60 days of effort. The client added extra requests totalling 15 days, and you did them without changing the price or the plan. By what percentage did the effort grow compared with the plan?",
          "options": [
            "15%",
            "20%",
            "25%",
            "125%"
          ],
          "answer": "25%",
          "hint": "Look at what the question compares the extra days with.",
          "why": "15 extra days on 60 planned days: 15 / 60 = 25% more work for the same price."
        },
        {
          "q": "During your project a client keeps asking for small extras. You note them in a change log: the request, the hours and the decision. Later the project overruns. What use is that log then?",
          "hint": "A month later people remember only half of it. What makes the talk easier then?",
          "options": [
            "You can still bill the separate requests afterwards",
            "You can see together where the extra time went",
            "You no longer have to discuss new requests",
            "You can show that the client is to blame"
          ],
          "answer": "You can see together where the extra time went",
          "why": "A request of one hour seems like nothing, but ten of them cost more than a day. In the log they stand together. Then you talk about facts, not about who is being difficult. Asking money afterwards for something you never named a price for leads to a row."
        },
        {
          "q": "A client asks for extra work in the same time and budget. What is the best response?",
          "options": [
            "Explain in a friendly way that the work is outside the contract",
            "Do it this time, and say that it stays at this one time",
            "Let them choose: finish later, drop something else, or pay extra",
            "Do it, and make the other parts a little less thorough"
          ],
          "answer": "Let them choose: finish later, drop something else, or pay extra",
          "why": "This way the client sees what the request costs, and decides what comes first. If you point to the contract, you are right but it does not help them. If you make the rest less thorough, they pay in quality without knowing it."
        },
        {
          "q": "You work for a consulting firm. A client asks in passing for two extra days of analysis at no extra cost. Your firm would then pay for those days. What do you do before you promise anything?",
          "options": [
            "Discuss with your manager whether the firm wants to pay for those days",
            "Refuse the request, because extra work falls outside the agreement",
            "See whether the relationship with the client is good enough, then agree",
            "Schedule the days already and settle the cost with the client later"
          ],
          "answer": "Discuss with your manager whether the firm wants to pay for those days",
          "why": "Giving away two days is a decision about your firm’s money, and that may not be yours to make. Tell the client when he will get an answer. There is no need to refuse at once, because the firm may be happy to give the days. A good relationship does not make them free."
        }
      ],
      "practice": [
        {
          "q": "A client asks for extra work. Put your steps in the order in which you take them.",
          "kind": "order",
          "items": [
            "Ask what decision the request serves",
            "Lay out options with what it costs or what gives way",
            "Let the client choose",
            "Confirm the choice by email and add it to the log"
          ],
          "why": "First you know what the request serves, then you set out the options with their price. The client chooses, and only then do you write down the choice so the agreement stands."
        },
        {
          "q": "During a project more and more work gets added. Which explanation goes with which term?",
          "kind": "match",
          "pairs": [
            [
              "Scope creep",
              "Work that grows bit by bit beyond the agreement"
            ],
            [
              "Change log",
              "List of what was asked, how much work it is and what was decided"
            ],
            [
              "Iron triangle",
              "Scope, time and cost are linked"
            ],
            [
              "Change request",
              "Short document with extra work, days and price that the client signs"
            ]
          ],
          "why": "Scope creep is the creeping extra work, the log keeps the facts, the triangle shows that something must move along and a change request fixes the extra work in a signed document."
        }
      ],
      "situation": {
        "scene": "Two weeks before the end of a fixed-price project at a parts manufacturer, the plant manager asks you to “also quickly do the same analysis for the paint shop”. You estimate it at 6 days. Your plan has no slack left.",
        "ask": "What do you say to him?",
        "model": "I’d say I’m glad he sees value in it, and ask what he wants to decide for the paint shop. Then: “That’s about six days. We can add it and move the final report about two weeks, or do it as a short follow-up after this project. Within the current plan it would cost the quality of what you’ve asked for.” I’d check with my manager on the follow-up price and confirm by email.",
        "rubric": [
          "Asks what decision the extra analysis serves",
          "Makes the trade in time or scope visible",
          "Offers options and confirms in writing"
        ],
        "pushback": {
          "lines": [
            "Come on, you already know how to do it. It’s just the same analysis on different data.",
            "If you can’t be a bit flexible, I’ll remember that when we talk about the next project."
          ],
          "model": "You’re right that the method is the same, and that saves time. The data cleaning and the conversations with the paint shop team still take about six days. I want to be flexible, which is why I’m offering options rather than a no. Shall I send you a one-page proposal tomorrow for a short follow-up, so you can decide this week?",
          "rubric": [
            "Acknowledges the method can be reused",
            "Restates what the extra work really takes",
            "Proposes a concrete follow-up he can decide on this week"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds how you handle a client who keeps asking for “one more thing” on a fixed-price project.",
      "terms": [
        {
          "term": "Scope creep",
          "def": "Work that grows bit by bit beyond what was agreed, without changes to time or budget."
        },
        {
          "term": "Change log",
          "def": "A list of requested changes with effort and the decision taken."
        },
        {
          "term": "Fixed price",
          "def": "An agreed price for a defined scope; extra work needs a new agreement."
        },
        {
          "term": "Iron triangle",
          "def": "Scope, time and cost hang together: change one and at least one other must move."
        },
        {
          "term": "Change request",
          "def": "A short written proposal for extra or different work, with days and price, that the client approves."
        },
        {
          "term": "Day rate",
          "def": "A price per day worked; the client pays for the actual days and carries the risk of extra effort."
        }
      ]
    },
    {
      "id": "pm.negotiate.price",
      "gist": "A first “too expensive” is information: first ask compared with what, hold your rate and move the scope.",
      "title": "When the client pushes on your fee",
      "pre": [
        {
          "q": "Purchasing says: “Your fee is 10% too high.” What is usually the best first step?",
          "options": [
            "Ask what they are comparing it with, and what the budget is",
            "Offer 5% off straight away to show that you are flexible",
            "Explain at length how you built up the day rate",
            "Say that the price is not up for discussion"
          ],
          "answer": "Ask what they are comparing it with, and what the budget is",
          "why": "You first need to know which problem you are solving: a budget cap, a cheaper quote for less work, or a buyer with a savings target."
        }
      ],
      "parts": [
        {
          "id": "ask",
          "title": "Ask first, do not defend",
          "teach": [
            "Fee pressure, a client pushing your price down, is normal and often part of a buyer’s job. Many purchasing departments have a savings target, an amount they must save on what they buy each year, and ask every supplier for a discount as routine. So a first “too expensive” is information, not a verdict.",
            "Start by asking, not defending. “Too high compared with what?” “What budget do you have for this?” “Is it the total or the day rate?” The answers show which problem you are solving: a budget cap, a cheaper quote for less work, or a buyer who has to show a saving.\n\nThen argue from value, not hours: what the result is worth to them, in their own numbers."
          ],
          "why": [
            "Buyers are often measured on savings, so asking for a discount is part of their job. It therefore says little about your price and much about their goal.",
            "Without knowing what you are compared with and what the budget is, you defend against an unknown point. A question shows which problem you must solve."
          ],
          "simpler": [
            "Think of a DIY store where regular customers routinely ask whether the planks can be a bit cheaper. For the seller that is a habit, not an insult. It says little about the plank and much about the customer.",
            "Think of a travel agency where a customer says the trip is too expensive. The agent asks: compared with which trip, and what budget? That shows whether it is about the price, the length or the hotel."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "rate",
          "title": "Hold the rate, move scope",
          "teach": [
            "A common rule among consultants: keep the rate and move the scope. Rate integrity means your day rate stays the same across clients and talks, so it stays believable. Lower the total by doing less: fewer sites, a lighter report, their planner doing the data pull.\n\n“Within that budget we can do two sites instead of three” keeps your rate and gives the buyer a real choice."
          ],
          "why": [
            "If you lower the day rate, the first rate looks too high and every later rate loses credibility. Less work for less money keeps the price per day honest and still gives the buyer a lower total."
          ],
          "simpler": [
            "Think of a sandwich shop that does not lower the price of a sandwich but, on a tight budget, offers a smaller sandwich without a drink. The price per sandwich stays believable and the total fits."
          ],
          "example": {
            "kind": "worked",
            "text": "A buyer at a food group writes: “Your proposal for €48,000 is above our budget of €40,000. Can you match it?” The work is 40 days at €1,200.\n\nStep 1, ask: is €40,000 a hard budget or a target? Is there another quote, and for the same scope? Say it is a hard budget.\n\nStep 2, keep the rate and move the scope: €40,000 / €1,200 is about 33 days, so about 7 days must come out, for example the third site and the second workshop.\n\nStep 3, write it short: “For €40,000 we can do two sites and one workshop. For all three sites the fee stays €48,000. Which do you prefer?”"
          },
          "ask": [
            "r0",
            "r1"
          ]
        },
        {
          "id": "levers",
          "title": "Levers and writing short",
          "teach": [
            "Other levers than price, such as payment terms (how soon and in which steps you are paid), a longer commitment or a reference case, can be traded too. In the conversation, offer one at a time and say what it buys: “If you can pay within 30 days instead of 60, we can include the handover session at no charge.”\n\nIf you do give a discount, make it conditional and name it once, in one sentence, never as an opening gift.",
            "Write it the same way you say it: short and confident. “Our fee for three sites is €48,000. Within €40,000 we can do two.” Then stop, without “we hope this is acceptable” or “sorry it’s a bit high”.\n\nTypical failure: three paragraphs justifying every day, which invites a debate about each one. A sharp question before you reply: “Which problem am I solving: a budget, a comparison or a savings target?”"
          ],
          "why": [
            "Payment terms or a longer commitment cost you little and bring the client or you something. That is why you can trade them without changing your rate.",
            "A long explanation lets the other side check every sentence, and every apology says you doubt yourself. Short and sure gives little to argue about."
          ],
          "simpler": [
            "Think of a campsite that keeps the price per night but gives a discount to guests who stay longer or pay in advance. The rate stays the same, the conditions move. That way the campsite keeps its price and the guest picks what fits best.",
            "Think of a sign at a swimming pool with only the price on it. No apology, no explanation. Short and sure reads as firm and fair, whereas paragraphs of explanation invite debate."
          ],
          "ask": [
            "r3",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "What you hear in projects: “Happy to work within your budget. Which part would you like to leave out?”",
      "recall": [
        {
          "q": "A buyer asks for 8% off your fixed price of €60,000. You keep your day rate of €1,200 and offer less work instead. How many days must come out of the plan to match the 8%?",
          "options": [
            "4 days",
            "4.3 days",
            "8 days",
            "46 days"
          ],
          "answer": "4 days",
          "hint": "Start from the amount in euros that the buyer wants off.",
          "why": "8% × €60,000 = €4,800. €4,800 / €1,200 = 4 days."
        },
        {
          "q": "You are about to go into a price talk. A colleague says: “Remember your rate integrity.” What is he advising you?",
          "hint": "Suppose a client asks why you charge this rate. What could you answer under each option?",
          "options": [
            "Have your rate checked by an accountant once a year",
            "Raise your rate every January by that year’s inflation",
            "Take over the rate that the client uses for its suppliers",
            "Ask each client the same day rate, so they believe your price"
          ],
          "answer": "Ask each client the same day rate, so they believe your price",
          "why": "If your rate drops each time someone asks, the client learns that asking pays. And clients tell each other what they pay. If someone wants to spend less, you take work out of the assignment. The total goes down, but a day of yours stays worth the same."
        },
        {
          "q": "Purchasing says your fee is too high. Which question is most useful first?",
          "options": [
            "“Too high compared with what?”",
            "“Would a small discount help?”",
            "“Which other firms did you ask?”",
            "“What rate would you accept, then?”"
          ],
          "answer": "“Too high compared with what?”",
          "why": "Perhaps another firm is cheaper but does less work. Or his budget has simply run out. Each needs a different answer. If you ask about a discount or a lower fee straight away, you have already half given in."
        },
        {
          "q": "A client wants a lower total. You want to keep your day rate, and you only lower the total if you get something in return. What can you ask for?",
          "options": [
            "Dropping the description of the scope from your proposal",
            "Dropping your change request process for this client",
            "Faster payment terms or a longer commitment",
            "Doing the extra work in the weekends instead"
          ],
          "answer": "Faster payment terms or a longer commitment",
          "why": "Both are worth money to you, so they can balance a lower total. The others weaken your protection or cost you unpaid time."
        }
      ],
      "practice": [
        {
          "q": "A buyer wants you to get cheaper. Which explanation goes with which word from such a talk?",
          "kind": "match",
          "pairs": [
            [
              "Fee pressure",
              "The client pushes your price down"
            ],
            [
              "Savings target",
              "Amount purchasing must save per year"
            ],
            [
              "Rate integrity",
              "Your day rate stays the same across clients"
            ],
            [
              "Payment terms",
              "How soon and in which steps you are paid"
            ]
          ],
          "why": "The buyer often pushes because he has to save a certain amount himself. If you keep your day rate the same, he learns that pushing does not work there. You can talk about something else: being paid faster is worth money to you too."
        },
        {
          "q": "Purchasing says you are too expensive. Put in order what you do, from their remark to your answer on paper.",
          "kind": "order",
          "items": [
            "Ask what they are comparing your rate with",
            "Show what the result is worth to them",
            "Stick to your rate and then propose less work",
            "Put that proposal in writing, short and sure"
          ],
          "why": "First you find out what they compare you with, then you set out the value. After that you offer less work at the same rate, and you write that down short and sure."
        }
      ],
      "situation": {
        "scene": "A buyer at a metal parts maker calls: “Your rate is €1,200, your competitor charges €1,000. Match it or we can’t continue.” The project lead has told you she prefers your team.",
        "ask": "What do you say?",
        "model": "I’d ask first: “Is that for the same scope and the same experience?” Then I’d keep our rate and offer a lower total: “For the budget you have in mind, we can do the first two lines instead of three.” I could offer a three-phase commitment or faster payment as a trade, but no bare discount. And I’d confirm in a short, confident email.",
        "rubric": [
          "Asks what the comparison is based on",
          "Keeps the rate and lowers the total through scope",
          "Offers trades instead of a bare discount"
        ],
        "pushback": {
          "lines": [
            "I don’t need two lines. I need three lines at €1,000. Simple.",
            "Your project lead isn’t paying. I am."
          ],
          "model": "Understood, you hold the budget, and I respect that. At €1,000 I can’t give you the same team for three lines; it would mean cutting corners you’d notice. What I can offer: three lines with a lighter report, or two lines with everything. Shall I send both options this afternoon?",
          "rubric": [
            "Acknowledges that the buyer holds the budget",
            "Restates why the rate stays",
            "Offers two concrete options with a time"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds how you answer a buyer who says your fee is too high, without lowering your rate.",
      "terms": [
        {
          "term": "Fee pressure",
          "def": "A client pushing your price down; often a routine part of a buyer’s job."
        },
        {
          "term": "Savings target",
          "def": "The amount a purchasing department must save on what it buys, often per year."
        },
        {
          "term": "Rate integrity",
          "def": "Keeping your day rate the same across clients and talks, so it stays believable."
        },
        {
          "term": "Payment terms",
          "def": "How soon and in which steps you are paid, such as within 30 days per phase."
        }
      ]
    },
    {
      "id": "pm.negotiate.terms",
      "gist": "With a fixed price, weak terms often cost you more than a weak price: set assumptions, client dependencies and acceptance criteria down early.",
      "title": "Assumptions and terms beyond the price",
      "pre": [
        {
          "q": "Your proposal says the client delivers clean data in week 1. It is now week 3 and there is still nothing. Your plan no longer works. What helps you most now?",
          "hint": "Think ahead to the talk about extra time or money. What would carry your case?",
          "options": [
            "Sending a friendly reminder to whoever holds the data, copying the sponsor",
            "Working the weekends to catch up the two lost weeks",
            "Asking your own manager to call the sponsor about it this week",
            "Pointing to that agreement and settling a new date or price together"
          ],
          "answer": "Pointing to that agreement and settling a new date or price together",
          "why": "You agreed it beforehand, so now the plan may change with it. A reminder does no harm, but it does not bring back the lost weeks. If you make those up yourself, the client learns that delivering late costs nothing."
        }
      ],
      "parts": [
        {
          "id": "assume",
          "title": "Assumptions and dependencies",
          "teach": [
            "The price is one line of a deal. The terms are all the other agreements: what you deliver, what the client supplies, when you are paid, how a result is accepted, and what happens if things change. On a fixed price, weak terms often cost you more than a weak price.\n\nDanny Ertel and Mark Gordon (The Point of the Deal, 2007) argue that negotiators should aim for a deal that works in practice, not just a signature.",
            "An assumption is a condition your price depends on, written down: “Data from the planning system is available in week 1”, “Two shift leads join each workshop”. If one fails, the assumption is the basis for a change request.\n\nA client dependency is something the client must deliver for the plan to hold: data, people, access, a decision. Put each one in the proposal with a date, as plainly as your own deliverables."
          ],
          "why": [
            "A price says nothing about what you deliver, what the client delivers and when something is done. Those terms decide where the risk lands, and with a fixed price it lands on you.",
            "Your price rests on things you do not control yourself. If they are written down, a deviation becomes an ordinary change and not a quarrel about who promised what."
          ],
          "simpler": [
            "Think of a rental contract. The rent is just a part. The rest decides who repairs damage, when you pay and what happens when you leave. That is what the argument is about later, not the amount.",
            "Think of a caterer providing a buffet. The price assumes the number of guests that the host passes on in time. If that is written down, a late change is simply extra work and not a reproach."
          ],
          "ask": [
            "r0",
            "r3"
          ]
        },
        {
          "id": "accept",
          "title": "Acceptance and payment",
          "teach": [
            "Acceptance criteria say when a deliverable counts as done: “The report is accepted when the steering group, the directors on the client side who oversee the project, has discussed it, or ten working days after delivery without written comments.” Without them, “one more round” has no end.\n\nPayment terms matter for a small firm: invoicing per phase or per month, paid within 30 days, keeps your cash in line with your work."
          ],
          "why": [
            "Without an agreed end point, every comment can start a new round. Criteria make done a fact instead of an opinion, and paying per phase keeps your cash in line with your work."
          ],
          "simpler": [
            "Think of someone having a garden laid out. The garden is done only at the final inspection: all borders in and the grass sown. Without that agreement the client keeps saying something is still missing."
          ],
          "example": {
            "kind": "faded",
            "text": "You write a fixed-price proposal for a 6-week study at a dairy plant: €36,000. The plant manager says: “Keep it simple, one page. We trust each other.” You need line data from their system, two operators in each workshop, and a decision meeting in week 5.",
            "ask": "What do you put on that one page?",
            "reveal": "One page can hold it. The deliverables, then three assumptions with dates: line data in week 1, two operators per workshop, a decision meeting in week 5. Acceptance: the report is accepted after the week-5 meeting, or ten working days after delivery without comments. Payment: half at the start, half at acceptance.\n\nFrame it as simple protection: “If any of these slips, we talk about what moves, so neither of us is surprised.”"
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "early",
          "title": "Agree early, avoid vague",
          "teach": [
            "Negotiate terms early, when goodwill is highest, not after the first problem. Present them as protection for both sides: “This way you know exactly what you get, and we both know what happens if the data is late.”\n\nCheck legal terms, such as liability or intellectual property, who owns what you make, with your own firm; a junior doesn’t sign those alone.",
            "What you see: proposals full of method and without assumptions, or assumptions so vague (“good cooperation”) that they protect nothing. Another failure: dropping terms in the last round to close the deal.\n\nExperts differ on how much to write; a long contract can signal distrust, and some trusted relationships run on two pages. Most advise at least assumptions, dependencies and acceptance in writing. A sharp question: “If this goes wrong in week 4, what will we wish we had written down?”"
          ],
          "why": [
            "Goodwill is highest before anything goes wrong, and then a rule feels like protection and not distrust. A conversation beforehand is easier than a conflict afterwards.",
            "An assumption that is too vague protects nothing, because nobody can show it was broken. And whoever drops terms in the last round gives up the protection the deal rested on."
          ],
          "simpler": [
            "Think of teammates at a sports club agreeing beforehand who drives the bus. Before anyone is annoyed, that is easy. Quarrelling only at an empty tank or a missed match is far harder.",
            "Think of a recipe that says “bake it well” without a temperature or time. Nobody can say it went wrong, so it protects nothing. A recipe with the right oven temperature shows exactly what deviated."
          ],
          "ask": [
            "r2",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "What you hear in projects: “Let’s write down what we each need, so we both know what happens if it slips.”",
      "recall": [
        {
          "q": "In your proposal you write: “We get access to the production line on measurement days.” Why do you put that in?",
          "options": [
            "Then the client is obliged to keep the line running",
            "Then the client knows which measurements you will do",
            "Then you get the money even if the measurements fail",
            "Then you can talk about the price if that does not work out"
          ],
          "answer": "Then you can talk about the price if that does not work out",
          "why": "Your price counts on being able to measure on those days. If the line is down or you are not allowed near it, that costs extra days. Because the condition is on paper, you can talk about that again. It does not oblige the client to anything: it only says what you assumed."
        },
        {
          "q": "A client keeps sending comments on your report and won’t approve it. What could you have settled in advance with acceptance criteria?",
          "hint": "Think of the word acceptance: who accepts what, and on what grounds?",
          "options": [
            "When a delivery counts as finished",
            "How much the phases of the work cost",
            "Who may sign the contract on the client’s behalf",
            "How often the team may adjust course along the way"
          ],
          "answer": "When a delivery counts as finished",
          "why": "If you agree beforehand that the report is finished when, say, the five questions asked are answered, you can go through them. Without such an agreement he can keep wanting something new, and you work on for free."
        },
        {
          "q": "You know that late data from the client can break your plan. When is it best to agree what the client delivers and when your work counts as done?",
          "options": [
            "After the first problem appears, so it is concrete",
            "Early, when goodwill is at its highest",
            "At delivery, when both sides can see the result",
            "Not before the client brings it up himself"
          ],
          "answer": "Early, when goodwill is at its highest",
          "why": "Agreed early, they read as protection for both sides. Raised after a problem, they read as a claim."
        },
        {
          "q": "You are writing a proposal for a six-week improvement project. Your plan only works if the client does his part on time too. What do you therefore have to put in the proposal?",
          "options": [
            "How your team is going to map the process",
            "How much you charge per day",
            "How many workshops your team wants to give",
            "When the steering group decides on phase two"
          ],
          "answer": "When the steering group decides on phase two",
          "why": "This is called a client dependency. If the steering group decides two weeks later, your work stands still, however hard you try. With the moment in the proposal, they plan for it. Your method, rate and workshops are in your own hands."
        }
      ],
      "practice": [
        {
          "q": "A proposal for a client project often contains these four things. Which explanation goes with each?",
          "kind": "match",
          "pairs": [
            [
              "Assumption",
              "A condition your price depends on, written down"
            ],
            [
              "Client dependency",
              "Something the client must deliver for your plan"
            ],
            [
              "Acceptance criteria",
              "When a deliverable counts as done"
            ],
            [
              "Intellectual property",
              "Who owns what you make"
            ]
          ],
          "why": "These four are what you end up arguing about most easily. If the data comes late, you can point to what is written. If everyone knows when something is finished, a client won’t keep asking for changes. Who owns the work you make, you settle beforehand with your own firm."
        },
        {
          "q": "You are writing a short proposal for a client. You want to avoid a dispute later about extra costs or delay. What do you put in it at the very least? Select all that apply.",
          "kind": "all",
          "options": [
            "Your team’s method per phase",
            "The assumptions your price depends on",
            "What the client has to deliver, with a date attached",
            "When a report or other result counts as approved",
            "How your team fills a working day"
          ],
          "answers": [
            "The assumptions your price depends on",
            "What the client has to deliver, with a date attached",
            "When a report or other result counts as approved"
          ],
          "why": "Disputes arise when something goes wrong and nobody knows who pays for it. If it says what you assume, what the client delivers when, and when something is finished, you can both look it up. How your team plans its day changes nothing about that."
        }
      ],
      "situation": {
        "scene": "In week 2 of a fixed-price project at a parts manufacturer, the production manager says: “We can’t give you operators for the workshops this month. Just do it with the engineers.” Your proposal lists operators in the workshops as an assumption.",
        "ask": "How do you respond?",
        "model": "I’d point to the assumption calmly, not as a weapon: “We built the plan on operators being there, because they know where the line really stops.” Then options: move the workshops to next month and shift the end date, run two short sessions at shift change, or go ahead with engineers and note the risk to the result. He chooses; I confirm by email.",
        "rubric": [
          "Refers to the written assumption calmly",
          "Explains why it matters for the result",
          "Offers options and confirms the choice in writing"
        ],
        "pushback": {
          "lines": [
            "Don’t hide behind the small print. We’re partners, aren’t we?",
            "The engineers know the line better than the operators anyway."
          ],
          "model": "We are, and that’s why I wrote it down: so we could have this talk now, not in week 6. Your engineers know the machines; the operators know where the work really stops, and I’d like both. Can we do two 90-minute sessions at shift change next week? I’ll send you a short note with what changes.",
          "rubric": [
            "Acknowledges the partnership",
            "Restates why operators matter for a sound result",
            "Proposes a smaller, concrete alternative and a written note"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds which terms beyond the price you put in every proposal, and why.",
      "terms": [
        {
          "term": "Assumption",
          "def": "A written condition your price depends on; if it fails, it is the basis for a change request."
        },
        {
          "term": "Client dependency",
          "def": "Something the client must deliver for the plan to hold: data, people, access, a decision."
        },
        {
          "term": "Acceptance criteria",
          "def": "The agreed test for when a deliverable counts as done."
        },
        {
          "term": "Intellectual property",
          "def": "Who owns what you make, such as models, tools and reports."
        }
      ]
    },
    {
      "id": "pm.negotiate.renegotiate",
      "gist": "Reopen a deal as soon as you see it, with facts, keep the cause apart from the solution, and name your own share first.",
      "title": "Reopening a deal mid-project",
      "pre": [
        {
          "q": "Halfway through a fixed-price project you foresee an overrun of 8 days, because the client’s data came three weeks late. What is best?",
          "options": [
            "Absorb the days, and ask for something in the next project",
            "Bring it up now, and put forward a few choices",
            "Send an invoice for 8 days now, with the reason",
            "First see for a month how many days the team can make up"
          ],
          "answer": "Bring it up now, and put forward a few choices",
          "why": "Early there are still choices: do less, finish later or pay more. If you send an invoice, you choose for him and it becomes a dispute. Seeing whether you can make it up sounds proper, but costs a month in which he could choose. If you absorb it, he learns that late data costs nothing."
        }
      ],
      "parts": [
        {
          "id": "early",
          "title": "Reopen once you see it",
          "teach": [
            "Sometimes a deal has to be reopened: an assumption failed, the client’s goal changed, or your own estimate was wrong. Renegotiation is normal in projects; what damages trust is surprise.\n\nA useful rule of thumb: raise it as soon as you see it, with facts, while there are still options. A forecast in week 3 starts a conversation; an overrun on the final invoice starts a dispute."
          ],
          "why": [
            "A forecast still leaves options open, an overrun on the invoice no longer does. The earlier you report it, the more there is to choose from and the less it looks like a surprise."
          ],
          "simpler": [
            "Think of a contractor who calls as soon as the timber arrives late. The schedule can still be changed. If the owner only hears about it at the final invoice, there is nothing left to choose and a quarrel follows."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "cause",
          "title": "Cause apart from solution",
          "teach": [
            "Separate the cause from the solution. First agree on what happened, using the change log and the written assumptions: “The data came in week 4 instead of week 1.” Then discuss what to do. Mix the two and the talk turns into a fight about blame.\n\nIf part of the cause is yours, say so first and plainly. That makes it easier for them to own their part."
          ],
          "why": [
            "Talking about blame brings up defences, whereas a shared description of what happened puts both sides at the same point. If you name your own share first, it is easier for the other side to do the same."
          ],
          "simpler": [
            "Think of a family who see a wet patch on the ceiling. They establish where the water comes from before they discuss who does what. If they start with blame, the ceiling keeps leaking."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "future",
          "title": "Fair sharing and options",
          "teach": [
            "The shadow of the future, a phrase the political scientist Robert Axelrod made known (The Evolution of Cooperation, 1984), means that people cooperate more when they expect to meet again. With a client you hope to keep, each renegotiation is one round of a long game.\n\nSo ask for what is fair, not for everything you could get, and give a little where it costs you less than the goodwill is worth.",
            "Options for a failed assumption: more time, more money, less scope, or sharing the extra cost. Sharing fits when both sides contributed, for example you carry two days and they pay six.\n\nAgree your walk-away point with your own manager before the talk, and decide who speaks: often your engagement manager, with you bringing the facts."
          ],
          "why": [
            "With a client you meet again, honesty carries into every later deal. A sharp demand wins now, but costs goodwill you will need later.",
            "Each option shifts the burden to another party: time to the client, money to the client or you, scope to the result. With your limit set in advance you avoid promising too much under pressure."
          ],
          "simpler": [
            "Think of a village shop where everybody sees each other every week. Mistakes are put right properly there, because you will stand in the same queue tomorrow. With a tourist who never returns, that brake is gone.",
            "Think of colleagues whose coffee machine breaks. They can wait, make coffee by hand or buy a new one together and share the cost. Beforehand it has been decided who leads the conversation and up to what amount they will contribute."
          ],
          "example": {
            "kind": "faded",
            "text": "A 30-day fixed-price project at a grid operator. The client’s data arrived in week 4 instead of week 1, the date in your written assumptions. You also underestimated the data cleaning by 2 days. In total you forecast 8 extra days. The sponsor is under budget pressure.",
            "ask": "How do you raise it?",
            "reveal": "Raise it now, one-on-one, together with your engagement manager. Facts first: “The data came three weeks late, which costs about 6 days. We also underestimated the cleaning by 2 days; that part is ours.”\n\nThen options: the 6 days paid and the 2 days on you; or the same budget with a lighter third region; or a later end date. Ask which works best for her, and confirm in writing."
          },
          "ask": [
            "r2",
            "r3",
            "c0"
          ]
        },
        {
          "id": "watch",
          "title": "What you see in practice",
          "teach": [
            "What you see: consultants who absorb overruns for months and then explode, or who send a claim by email without a conversation. Another failure: arguing about price when the real problem is scope.\n\nExperts differ on absorbing small overruns as goodwill. It can build trust, but only when you name it: “These two days are on us.” A sharp question: “What would a fair outsider say each of us should carry?”"
          ],
          "why": [
            "Absorbing quietly builds resentment that explodes later, and an email replaces the conversation in which you can explain interests and options. A conversation keeps the relationship whole."
          ],
          "simpler": [
            "Think of someone who ignores a leaking tap for months out of politeness to the landlord and then suddenly sends an angry letter. A calm conversation earlier would have been far easier and would have kept the relationship good."
          ],
          "ask": [
            "r4",
            "c1"
          ]
        }
      ],
      "said": "What you hear in projects: “I’d rather tell you now than surprise you at the end.”",
      "recall": [
        {
          "q": "Halfway through the project it turns out the client’s data is not coming, an assumption in your proposal. When is the best moment to reopen the deal?",
          "options": [
            "Right now, even if you do not know the size of it yet",
            "In the monthly meeting with the client, with a new plan",
            "Once you can show how many days it costs",
            "Once the first extra days have really been made"
          ],
          "answer": "Right now, even if you do not know the size of it yet",
          "why": "Now the client can still choose: get the data after all, have less done or pay more. Working it out first looks careful, but a choice disappears with each week you wait. The amount can follow later, because the assumption has already failed."
        },
        {
          "q": "A project runs over and the client wants to know who caused it. Why do you separate the cause from the solution?",
          "options": [
            "Because the cause can be invoiced and the solution can’t",
            "Because the solution is your manager’s job",
            "Because otherwise the talk turns into a fight about blame",
            "Because the client owns the cause and you own the solution"
          ],
          "answer": "Because otherwise the talk turns into a fight about blame",
          "why": "As soon as it is about blame, everyone defends themselves and nobody talks about what has to happen now. So first establish together what happened, with facts and dates. Only then talk about who pays for which extra days and how you go on."
        },
        {
          "q": "You know you will keep seeing this client for years. Why is he more likely to renegotiate honestly with you than a one-off client?",
          "options": [
            "A regular client has fewer options and so has to give in more often",
            "With a regular client the contract more often says who bears the costs",
            "A long relationship makes a broken agreement legally heavier",
            "Both expect to meet again, so honesty pays off in the long run"
          ],
          "answer": "Both expect to meet again, so honesty pays off in the long run",
          "why": "This is the shadow of the future, Axelrod’s point: a long relationship makes honesty pay. Every renegotiation is one round of it."
        },
        {
          "q": "An overrun has two causes: the client’s late data (5 days) and your own underestimate (3 days). Which proposal is fairest?",
          "options": [
            "The client pays the 5 days; you carry the 3 days and say so",
            "The client pays the full 8 days, because the data was the biggest cause",
            "You quietly carry the 8 days to protect the relationship",
            "You split the 8 days evenly, so you both carry 4"
          ],
          "answer": "The client pays the 5 days; you carry the 3 days and say so",
          "why": "Each side carries what it caused, and naming your own part builds trust."
        },
        {
          lintOk: '“Het” is het gebaar uit de vraag; het herhalen maakt de opties zwaar',
          "q": "A job runs two days over. You do not charge for them, as a gesture to a client you want to keep. He does not see your hours. How do you make sure this gesture builds trust?",
          "options": [
            "You keep it quiet, so that he does not feel awkward",
            "You write to him briefly: “These two days are on us.”",
            "You save it, and mention it with the next proposal",
            "You mention it, and ask a small favour in return"
          ],
          "answer": "You write to him briefly: “These two days are on us.”",
          "why": "If he does not know, he thinks everything went to plan. If you say it briefly now, he sees that you carry something. If you save it for the next proposal, or ask for something back, the gesture becomes a bill. Trading is fine, but then say beforehand that it is a trade."
        }
      ],
      "practice": [
        {
          "q": "The client’s data came late, so an assumption in your proposal no longer holds. Put the steps of the talk about it in order.",
          "kind": "order",
          "items": [
            "Agree together on what happened, using your change log",
            "Say which part of that cause is yours",
            "Discuss the possible solutions",
            "Confirm the chosen solution in writing"
          ],
          "why": "First what happened is settled, and naming your own share makes it easier for the other side. Then you choose an option, and you put the choice in writing so nobody is surprised."
        },
        {
          "q": "Halfway through a project it turns out to be more work than agreed. Which explanation goes with which term?",
          "kind": "match",
          "pairs": [
            [
              "Renegotiation",
              "Reopening an agreement in the middle of the project"
            ],
            [
              "Forecast",
              "An expectation you report early in the project"
            ],
            [
              "Overrun",
              "More days or cost than agreed"
            ],
            [
              "Shadow of the future",
              "People cooperate better when they expect to meet again"
            ]
          ],
          "why": "If you see early that it will be more work, there is still something to choose: do less, finish later or pay extra. If you wait, the money is already gone and you argue about the bill. Because you will meet again, it pays for both of you to share fairly."
        }
      ],
      "situation": {
        "scene": "You have to tell the sponsor at a food plant that the project will overrun by 6 days, because her team delivered the line data four weeks late. The contract lists that data in week 1 as an assumption. She is already under fire from her director.",
        "ask": "How do you raise it?",
        "model": "I’d ask for a short one-on-one, with my engagement manager there. Facts first, from the change log: the data came four weeks late. Then I’d acknowledge the pressure she is under and give options: 6 extra days paid, a lighter last line within budget, or a later end date. I’d say which I recommend and why, and confirm by email.",
        "rubric": [
          "Raises it early, one-on-one, with the facts",
          "Acknowledges her position",
          "Offers options with a recommendation and confirms in writing"
        ],
        "pushback": {
          "lines": [
            "My director will kill me if I come back with a higher bill. Can’t you just absorb it?",
            "You knew our data was messy. You should have planned for that."
          ],
          "model": "I understand the position you’re in, and I don’t want to make it worse. We did write data in week 1 as an assumption, so this isn’t a surprise claim. A lighter last line keeps you within budget. Or, if you need the full scope, I’ll help you explain the extra days to your director. Which helps you more?",
          "rubric": [
            "Acknowledges her position with the director",
            "Restates the written assumption calmly",
            "Offers a within-budget option and help with the director"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds how to reopen a deal mid-project without damaging the relationship.",
      "terms": [
        {
          "term": "Renegotiation",
          "def": "Reopening an agreed deal because an assumption, a goal or an estimate changed."
        },
        {
          "term": "Forecast",
          "def": "Your current best estimate of where time or cost will end up."
        },
        {
          "term": "Overrun",
          "def": "Time or cost beyond what was agreed."
        },
        {
          "term": "Shadow of the future",
          "def": "People cooperate more when they expect to meet again (Axelrod)."
        }
      ]
    },
    {
      "id": "pm.negotiate.no",
      "gist": "Say no in three steps, yes, no, yes: clearly, with one real reason, and offer an option or a trade.",
      "title": "Saying no and offering a trade",
      "pre": [
        {
          "q": "A colleague asks for an analysis this week, but your week is full. Which reply is a clear no and still protects the relationship?",
          "options": [
            "“I’ll see what I can do this week, and I’ll try to fit it in somewhere between the other things I have on.”",
            "“No, that’s impossible this week. Everyone knows the steering report is due on Friday, so I really can’t.”",
            "“Not this week: the steering report is due Friday. I can do it Monday, or now if the report moves.”",
            "“Maybe, let me check my diary and the other deadlines, and I’ll get back to you about it later.”"
          ],
          "answer": "“Not this week: the steering report is due Friday. I can do it Monday, or now if the report moves.”",
          "why": "It is clear, gives one real reason and offers options. The vague answers are heard as yes; the flat no offers nothing."
        }
      ],
      "parts": [
        {
          "id": "yesnoyes",
          "title": "Yes, no, yes",
          "model": { "id": "pm.negotiate.no.yesnoyes", "after": 0 },
          "teach": [
            "Saying yes to everything makes your yes worth less and your work late. William Ury’s “positive no” (2007) has three parts: Yes, No, Yes.\n\nFirst the yes to what you are protecting, such as a promise to a client or the quality of the work. Then a clear no. Then a yes to something else: an option, a trade, a later time."
          ],
          "why": [
            "A bare no feels like a rejection of the person, a bare yes makes your work late. With a yes before and after you show what you protect and what you can do."
          ],
          "simpler": [
            "Think of a library assistant who says: I am happy to help, this book is out on loan now, I can reserve it for you. The no sits sandwiched between yeses and the visitor does not leave empty-handed."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "reason",
          "title": "Clear, short, one reason",
          "teach": [
            "Be clear, short and calm. A no hidden in “I’ll try” is heard as yes, and then you disappoint later.\n\nGive one real reason, not five excuses: more reasons give more to argue with. Then stop talking."
          ],
          "why": [
            "A no hidden in “I’ll try” is heard as yes, and then you disappoint later. Each extra reason is something new to argue against."
          ],
          "simpler": [
            "Think of a friend who asks whether you will help in the garden on Saturday. If you say “I have a birthday”, that is clear. If you list all sorts of reasons, the friend finds a solution for each of them."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "trade",
          "title": "Offering a trade",
          "teach": [
            "Offer a trade. “If I do this, what can drop?” “I can do it if Jan takes over the data pull.”\n\nA trade shows you take the request seriously, and it puts the choice with the person who sets the priorities."
          ],
          "why": [
            "Whoever puts forward a trade shows the request was taken seriously. That hands the choice back to whoever sets the priorities, who then decides with the costs in view."
          ],
          "simpler": [
            "Think of a table already full of plates. If someone wants to add a dish, it can only be done if another plate comes off. That way the table stays workable and the host chooses what comes off."
          ],
          "example": {
            "kind": "worked",
            "text": "Thursday, 16:00. Your engagement manager, your boss on this client, asks you to rework the steering committee deck tonight, for 08:00 tomorrow. The steering committee is the group of client directors who oversee the project.\n\nYou have promised the client’s planning lead an analysis by Friday noon, which he needs for a capacity decision. You can’t do both well tonight.\n\nYou answer your engagement manager step by step. Yes to the shared goal: “I want the steering deck to be strong too.” A clear no: “I can’t do both properly tonight.”\n\nThen a yes with options: “I can fix the three key slides tonight and keep the planning analysis on time. Or, if the deck has priority, I’ll tell the planning lead today that his analysis moves to Monday. Which do you prefer?” The person who sets the priorities makes the choice, with the cost visible.",
            "split": "You answer your"
          },
          "ask": [
            "r2",
            "c1"
          ]
        },
        {
          "id": "lines",
          "title": "Red lines and practice",
          "teach": [
            "Some things are not for trading: safety, integrity, rules you are bound by. These are your red lines. Integrity here means honest numbers and honest advice: you don’t change data or hide a finding to please someone.\n\nSay so plainly: “That I can’t do. Here’s what I can do.” And prepare your no before a tense meeting; it is much easier to say when you have said it once in your head.",
            "What you see: juniors say “I’ll try” and work nights, and the cost stays invisible until the quality drops. Other failure modes: apologising three times, over-explaining, or saying no by email to dodge the conversation.\n\nExperts differ on tone with clients. Some coach “never say no; say yes, and here’s what it takes”; Ury argues a clear no protects the relationship better than a vague yes. A sharp question for yourself: “What am I protecting by saying no?”"
          ],
          "why": [
            "Time, order and detail can be negotiated, safety and honest numbers cannot, because others rely on you. A no you have already said once in your head comes out more calmly under pressure.",
            "Working on to avoid saying no hides the costs until quality drops. Apologies and an email replace the conversation in which the no can land."
          ],
          "simpler": [
            "Think of a diving instructor who will gladly shorten the lesson or choose another spot, but never dives without checking the oxygen tank. The schedule is open to discussion, safety is not.",
            "Think of a waiter who says “I’ll have a look” to every order and then rushes about. Only when the food arrives cold does the guest notice what was wrong. Saying honestly what is possible would have been far simpler."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        }
      ],
      "said": "What you hear in projects: “I can do that, but then something else has to move. Which one?”",
      "recall": [
        {
          "q": "A colleague asks whether you can help him on Friday, but your report is due then. William Ury advises a “positive no”, which keeps the relationship good. Which answer fits that?",
          "options": [
            "“No, not on Friday. I like helping, but this month I really can’t.”",
            "“My report is due on Friday, so I can’t then. On Monday I’ll gladly help.”",
            "“No, I can’t on Friday. I’m terribly sorry, I hope you understand.”",
            "“Yes, good idea!” And on Thursday evening you say you can’t make it."
          ],
          "answer": "“My report is due on Friday, so I can’t then. On Monday I’ll gladly help.”",
          "why": "Ury builds it in three parts: yes to what you protect (the report), a clear no, and yes to something that is possible (Monday). Your colleague understands why and can move on. Saying yes first and cancelling later is worse: by then he was counting on you."
        },
        {
          "q": "You say no to a request and give one real reason. You have three more. Why do you still stick to that one?",
          "options": [
            "Several reasons take too long to explain in a busy meeting",
            "More reasons give the other person more to argue with",
            "One reason sounds more senior and more sure of itself",
            "It doesn’t matter how many reasons you give, as long as they are true"
          ],
          "answer": "More reasons give the other person more to argue with",
          "why": "People often pick your weakest reason and start arguing about it. If they knock that one down, your whole no seems wrong. With one good reason there is little to pick from."
        },
        {
          "q": "Your week is full and your manager asks you to take on another job. You say: “I can, if something else drops out. What can go?” What do you achieve with that?",
          "options": [
            "You take his request seriously, and he can choose himself what comes first",
            "You get out of the work, because he will usually withdraw the request",
            "You show him that you are simply too busy to help him this week",
            "You put it off until the steering group has reviewed the priorities again"
          ],
          "answer": "You take his request seriously, and he can choose himself what comes first",
          "why": "He now sees that the job costs something, and he decides what matters most. If you simply say yes, something he knew nothing about is late. If you only say that you are busy, that does not help him choose."
        },
        {
          "q": "You are trading time against work with a client. Which of these must you never trade?",
          "options": [
            "A later date for part of the work",
            "A different order for the work",
            "Safety and integrity",
            "Less detail in part of the work"
          ],
          "answer": "Safety and integrity",
          "why": "If a report comes later or with less detail, that is a pity, but you can repair it. You can’t undo an accident or a false figure. So say clearly in advance that you don’t negotiate about those, and nobody has to try."
        }
      ],
      "practice": [
        {
          "q": "A colleague asks for something that does not fit your week. Which explanation goes with which term?",
          "kind": "match",
          "pairs": [
            [
              "Positive no",
              "Yes to what you protect, a clear no, and a yes to an option"
            ],
            [
              "Offering a trade",
              "Taking on a request if something else drops"
            ],
            [
              "Red line",
              "Something you do not trade, such as safety or integrity"
            ]
          ],
          "why": "With a positive no or a trade, your colleague still gets somewhere. You say what you protect and what is possible, or you let him choose what drops out. With a red line there is no choice to make: if someone is in danger, you just say no."
        },
        {
          "q": "You get a request that does not fit your week. Which of these replies are a trade? Select all that apply.",
          "kind": "all",
          "options": [
            "I’ll try to fit the request in somewhere",
            "I can deliver it Friday if the report can move to Monday",
            "I’ll manage, I’ll work on tonight",
            "If I do the analysis for you, the presentation moves to Wednesday",
            "I simply won’t do this"
          ],
          "answers": [
            "I can deliver it Friday if the report can move to Monday",
            "If I do the analysis for you, the presentation moves to Wednesday"
          ],
          "why": "A trade ties what you do to what drops or moves. Squeezing it in and working on hide the costs, and a bare no offers no option."
        }
      ],
      "situation": {
        "scene": "A client manager at a grid operator asks you to change two numbers in your analysis before it goes to the board: “Make the backlog look a bit smaller. The board will panic otherwise.” The backlog is the pile of grid jobs that are waiting to be done.",
        "ask": "What do you say?",
        "model": "I’d say I understand he doesn’t want a panic, and I share that. But I can’t change the numbers; they have to match the data. What I can do is help present them well: put the trend next to it, show the actions already running, and maybe add a slide on what the backlog means for customers. Shall we work on that framing together tomorrow?",
        "rubric": [
          "Says yes to his underlying concern",
          "Gives a clear no on changing the numbers",
          "Offers a concrete alternative for presenting them"
        ],
        "pushback": {
          "lines": [
            "It’s not lying. It’s just rounding in our favour. Everybody does that.",
            "You’re the consultant. Your job is to help me, not to make my life harder."
          ],
          "model": "I do want to help you, and that’s exactly why I won’t do it: if the board finds out later, it hurts you far more than a hard number now. The numbers stay as they are. I will help you tell the story: the trend, the actions, and what you need from the board. Shall we sit down for an hour tomorrow and build those slides together?",
          "rubric": [
            "Acknowledges his worry and his wish for help",
            "Restates clearly that the numbers stay as they are",
            "Proposes a concrete session to build the framing together"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds how to say no to a senior person without damaging the relationship.",
      "terms": [
        {
          "term": "Positive no",
          "def": "Yes to what you protect, a clear no, then yes to an alternative (Ury)."
        },
        {
          "term": "Offer a trade",
          "def": "Offering to do one thing in exchange for something else moving or dropping, so the person who sets the priorities chooses."
        },
        {
          "term": "Red line",
          "def": "Something you will not trade, whatever is offered: safety, integrity (honest numbers and honest advice), binding rules."
        }
      ]
    },
    {
      "id": "pm.negotiate.assert",
      "gist": "Being assertive means standing up for your view while respecting the other; if you think you pushed too hard, check before you apologise.",
      "title": "Assertive, not aggressive",
      "pre": [
        {
          "q": "Which email line sounds assertive rather than passive or aggressive?",
          "options": [
            "“Sorry to bother you, but would it maybe be possible to move the deadline a bit?”",
            "“Friday for the full analysis is unrealistic, and you should have told me sooner.”",
            "“I just wanted to check whether Friday is still really necessary, if that’s okay?”",
            "“Friday won’t work for the full analysis. Key findings Friday, the rest Tuesday.”"
          ],
          "answer": "“Friday won’t work for the full analysis. Key findings Friday, the rest Tuesday.”",
          "why": "It states the position, gives an option and doesn’t apologise or attack. “Sorry to bother you” and “just wanted to check” hedge; “you should have told me sooner” blames."
        }
      ],
      "parts": [
        {
          "id": "middle",
          "title": "The middle between passive and aggressive",
          "teach": [
            "Assertiveness is standing up for your view and your needs while respecting the other person’s. Passive is giving way to avoid friction; aggressive is pushing your view at the other’s expense.\n\nDaniel Ames and Francis Flynn (2007) found that colleagues rated leaders lower when they saw them as too little or too much assertive: the best spot lies in the middle. Most juniors start on the passive side."
          ],
          "why": [
            "Passive gives away space until the other side takes it, aggressive makes an opponent of the other side. In the middle the relationship stays whole while your need is on the table."
          ],
          "simpler": [
            "Think of the thermostat in your house. Set it too low and you sit in the cold; too high and it gets stuffy for everyone. The right setting takes account of everyone in the room."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "illusion",
          "title": "The line-crossing illusion",
          "teach": [
            "The line-crossing illusion: people whom others judged appropriately assertive often believed they had come across as too pushy (Ames and Wazlawek, 2014). Part of the cause: the other side sometimes shows displeasure on purpose, to get a better deal.\n\nFor you that means: when you feel you pushed too hard, check before you apologise. Usually you didn’t."
          ],
          "why": [
            "What feels like pushing hard to you often reaches the other side as plain clarity. You know your own effort, but you cannot see how the other side experiences it."
          ],
          "simpler": [
            "Think of someone who laughs too loudly on the train and then spends the rest of the ride thinking everyone was bothered. If you ask later, hardly anyone noticed. What feels big to you is small to others."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "modes",
          "title": "Five conflict modes",
          "model": { "id": "pm.negotiate.assert.modes", "after": 0 },
          "teach": [
            "Kenneth Thomas and Ralph Kilmann (1974) describe five conflict modes on two axes, assertiveness and cooperativeness: competing, collaborating, compromising, avoiding and accommodating. None is always right. Accommodate on what matters little to you, collaborate on what matters to both, compete only on your red lines.\n\nThe risk for a junior is defaulting to avoiding or accommodating everywhere, so your yes and your silence are taken for granted."
          ],
          "why": [
            "Each mode fits a different situation, so whoever always picks the same one misses the situations where it fails. Avoiding or accommodating everywhere makes your yes and your silence taken for granted."
          ],
          "simpler": [
            "Think of a toolbox with spanners of different sizes. A different size fits each nut. Whoever always grabs the same spanner rounds off some bolts and leaves others loose."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "hedging",
          "title": "Coming across as sure",
          "teach": [
            "In a court study, witnesses who spoke with hedges and hesitations (“sort of”, “I guess”, “um”) were judged less credible (Erickson and colleagues, 1978). Jeffrey Pfeffer makes a related point in 7 Rules of Power (2022), under his rule about appearing powerful: people judge competence partly from how confident you appear.\n\nFrom this, the course draws four writing rules for clients and seniors, a practical application rather than a list from the book: confident framing, no apologetic hedging, appreciation without deference, efficiency over explanation."
          ],
          "why": [
            "Hesitant words let doubt be heard, and listeners read doubt as lack of knowledge. Phrasing things more surely gives the same content more weight."
          ],
          "simpler": [
            "Think of a weather report that says: maybe some sun, I think. Nobody reaches for sunglasses. If it says “it will be sunny”, people hang their coats away. The same forecast, a different effect."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "rules",
          "title": "Four writing rules",
          "teach": [
            "Confident framing: put your position first. No apologetic hedging: drop “just”, “maybe”, “sorry to bother you”. Appreciation without deference: thank people for what they did without placing yourself below them. Efficiency over explanation: one reason, then stop.\n\nTypical failure: overcorrecting into cold or curt. Pfeffer’s seven rules draw on research and cases, and critics say they can reward self-promotion; use the four writing rules for clarity, not dominance. A sharp question before you send: “Which words can go without losing anything?”"
          ],
          "why": [
            "Every apology or extra explanation is something the other side can respond to, and that draws attention away from your proposal. Short and sure leaves the proposal itself as the main thing."
          ],
          "simpler": [
            "Think of directions that say: turn left at the church. Not: sorry, maybe you could try left. Short, sure and without explanation, the driver arrives sooner."
          ],
          "example": {
            "kind": "worked",
            "text": "You are team captain. On Thursday a senior partner emails: “Can your team also do the benchmark for the steering committee on Monday?” Your team is full with a client deadline on Monday.\n\nA passive draft: “Hi, sorry, I’m not sure we can manage, but we’ll do our best!”\n\nStep 1, confident framing, position first: “We can’t do the full benchmark by Monday.”\n\nStep 2, appreciation without deference: “Thanks for thinking of us.”\n\nStep 3, efficiency over explanation, one reason and an option: “The team is on a client deadline that day. We can deliver a one-page version Monday, or the full benchmark Wednesday. Which works for you?”\n\nNo “sorry”, no “just”, one reason and a clear choice."
          },
          "ask": [
            "r3",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "What you hear in projects: “Thanks for the quick turnaround. Here’s what we can do, and by when.”",
      "recall": [
        {
          "q": "A colleague asks whether you will finish his report tonight. You already have plans. Which reaction is assertive?",
          "hint": "Check for each option who gets something out of it, and who gives something up.",
          "options": [
            "“How nice of you to ask me! Sanne must be better at this.”",
            "“Oh, fine then. I’ll move my plans for you.”",
            "“No. That report is your problem, not mine.”",
            "“I can’t tonight. Tomorrow at nine I’ll help you.”"
          ],
          "answer": "“I can’t tonight. Tomorrow at nine I’ll help you.”",
          "why": "You stand up for what you need and take the other person into account. If you give in, he does not know it is too much for you. If you snap, he won’t be keen to help you next time. And passing it on sounds friendly, but does not say what you want."
        },
        {
          "q": "In a meeting you calmly said no to an extra job. In the evening you think: “Was I too harsh?” Many people make the same mistake at that point. What is probably going on?",
          "hint": "Compare how hard you thought you sounded with how others heard it.",
          "options": [
            "You thought you were too harsh, but the others found you too careful",
            "You thought you were too harsh, but the others heard an ordinary no",
            "The other person crossed your line, but you did not notice it",
            "You thought the job was urgent, but the other person can still move it"
          ],
          "answer": "You thought you were too harsh, but the others heard an ordinary no",
          "why": "This is called the line-crossing illusion. Ames and Wazlawek found that people often overestimate how hard they pushed, partly because the other side sometimes shows disappointment on purpose. Check with someone who was there, and do not take back your no at once."
        },
        {
          "q": "The Thomas–Kilmann model shows how people deal with a conflict: one fights, another gives in, a third looks for a solution together. Which two questions does the model look at?",
          "options": [
            "How strongly do you stand up for yourself, and for the other?",
            "How much power do you have, and how important is the project?",
            "How much of a hurry are you in, and do you support the other?",
            "In which style do you talk, and how fast does the talk go?"
          ],
          "answer": "How strongly do you stand up for yourself, and for the other?",
          "why": "People who mainly stand up for themselves fight. People who mainly look to the other give in. If you do both, you search on together. The model calls those two things assertiveness and cooperativeness. Hurry and power can play a part, but the model does not sort the styles by them."
        },
        {
          "q": "A client has sent you data, but the last two weeks are missing. You want to be friendly and clear, as equals. Which line do you send?",
          "options": [
            "“Sorry to bother you again, but I am missing two weeks.”",
            "“Thanks! Could you perhaps have another look at the data?”",
            "“Two weeks are missing. They have to be here on Wednesday.”",
            "“Thanks! Could you send the last two weeks on Wednesday?”"
          ],
          "answer": "“Thanks! Could you send the last two weeks on Wednesday?”",
          "why": "You thank him for the work, and he knows just what you need and when. No need to say sorry: asking for what is missing is ordinary work. “Another look” is friendly, but he has to guess what is missing. Without thanks it sounds like an order."
        },
        {
          "q": "In a court study two witnesses tell the same story: one with “sort of” and “I guess”, the other without. Who did participants find more credible?",
          "options": [
            "The first, because hesitating shows honest doubt",
            "The second, because hedges and hesitations signal doubt",
            "Neither differs, because the content is the same",
            "That depends mostly on who tells the story"
          ],
          "answer": "The second, because hedges and hesitations signal doubt",
          "why": "If you hear “I think” and “sort of”, you assume the speaker isn’t sure himself, even if the story is exactly the same. So leave such words out for things you are sure of. If you really do doubt something, say exactly what."
        }
      ],
      "practice": [
        {
          "q": "Sometimes you take the force out of your own sentence by apologising or hesitating. In which sentences does that happen? Select all that apply.",
          "kind": "all",
          "options": [
            "“Sorry to bother you, but could I just ask something?”",
            "“This won’t work. My position is that the analysis comes first.”",
            "“Maybe it would be an idea, if possible, to move the deadline?”",
            "“I just wanted to check whether this is still needed, if that’s okay?”",
            "“Thanks for your time. My proposal is Tuesday.”",
            "“It’s sort of like this, I think, if I see it right.”"
          ],
          "answers": [
            "“Sorry to bother you, but could I just ask something?”",
            "“Maybe it would be an idea, if possible, to move the deadline?”",
            "“I just wanted to check whether this is still needed, if that’s okay?”",
            "“It’s sort of like this, I think, if I see it right.”"
          ],
          "why": "Sorry, maybe, just and “if that’s okay” water down your message. “This won’t work” and “My proposal is Tuesday” put the position first."
        },
        {
          "q": "Four writing rules help you sound clear and respectful in business writing. What do you do for each rule?",
          "kind": "match",
          "pairs": [
            [
              "Confident framing",
              "Put your position first"
            ],
            [
              "No apologetic hedging",
              "Drop “sorry”, “just” and “maybe”"
            ],
            [
              "Appreciation without deference",
              "Say thanks without making yourself smaller"
            ],
            [
              "Efficiency over explanation",
              "Give a reason, then stop"
            ]
          ],
          "why": "People read an email quickly. If your point comes first, they see it at once. Words like “sorry” and “maybe” make you sound as if you doubt it yourself. And the more reasons you give, the more there is to argue about. Saying thanks is fine, without making yourself small."
        }
      ],
      "situation": {
        "scene": "In the team meeting, a senior consultant says to you, the new team captain: “You don’t mind if I skip the Friday huddles, right? They’re not really for me.” The huddles only work if everyone joins.",
        "ask": "What do you say?",
        "model": "I’d stay friendly and clear: “I do mind, actually. The huddle only works if everyone is there, and your view on the client matters most. If Friday is the problem, I’m open to moving it. But skipping it isn’t an option for anyone.” No apology, one reason, and flexibility on the when, not on the whether.",
        "rubric": [
          "States the position clearly without apologising",
          "Gives one reason",
          "Offers flexibility on the how, not on the what"
        ],
        "pushback": {
          "lines": [
            "Come on, I’ve been here six years. These huddles are for the juniors.",
            "You’re taking this team captain thing very seriously."
          ],
          "model": "I am taking it seriously, because the team asked for this huddle. Your six years are exactly why it matters that you’re there: the juniors learn most from you. It’s fifteen minutes. If another time suits you better, tell me which and I’ll look at moving it for everyone.",
          "rubric": [
            "Stays calm and owns the role",
            "Restates the reason in terms that value him",
            "Offers concrete flexibility on timing"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds the difference between passive, aggressive and assertive, with one email line for each.",
      "terms": [
        {
          "term": "Assertiveness",
          "def": "Standing up for your view and needs while respecting the other person’s."
        },
        {
          "term": "Line-crossing illusion",
          "def": "Believing you pushed too hard when others saw you as appropriately assertive (Ames and Wazlawek)."
        },
        {
          "term": "Conflict modes",
          "def": "Thomas and Kilmann’s five ways to handle conflict: competing, collaborating, compromising, avoiding, accommodating."
        },
        {
          "term": "Apologetic hedging",
          "def": "Softening words such as “just”, “maybe” and “sorry to bother you” that make you sound less sure."
        },
        {
          "term": "Appreciation without deference",
          "def": "Thanking people for what they did without placing yourself below them."
        }
      ]
    },
    {
      "id": "pm.negotiate.senior",
      "gist": "Use fact, view and request to disagree with someone more senior; if it concerns safety or integrity, you escalate.",
      "title": "Disagreeing with someone more senior",
      "pre": [
        {
          "q": "In a meeting, the client’s director names a cause for a problem that your data clearly contradicts. What is usually best?",
          "options": [
            "Say nothing now, and email him the data afterwards",
            "Say that the cause is not right, and show the chart",
            "Ask: “Can I add one thing from the data to this?”",
            "Ask who in the room sees it differently"
          ],
          "answer": "Ask: “Can I add one thing from the data to this?”",
          "why": "That gets the facts on the table without a fight in front of others. Emailing is polite, but then the decision may have been taken. If you say it is not right, he starts to defend himself. And if you ask the group, nobody dares, while you have the data."
        }
      ],
      "parts": [
        {
          "id": "fvr",
          "title": "Fact, view, request",
          "model": { "id": "pm.negotiate.senior.fvr", "after": 1 },
          "teach": [
            "Disagreeing upwards is part of what clients pay you for. They don’t hire a consultant to hear their own opinion back.\n\nAmy Edmondson’s research on psychological safety (1999), the shared belief that it is safe to speak up, ask and disagree, shows that teams with more of it learn more. You help create it by speaking up well.",
            "Use fact-view-request: prepare three things and keep them apart, the fact, your view and your request.\n\n“The data from the last 12 weeks shows X” is the fact. “I think that means Y” is your view. “I’d like us to check Z before deciding” is the request.\n\nA clear request turns disagreement into a next step."
          ],
          "why": [
            "A client who only receives confirmation learns nothing new. Teams where disagreement is safe report problems sooner and so learn more.",
            "A fact can be checked, a view is your reading and a request is what you want to happen. Keep them apart and the other side can accept your fact without adopting your view."
          ],
          "simpler": [
            "Think of a classroom where asking questions is safe: pupils say they do not understand something and the lesson improves. Where everyone fears ridicule, mistakes stay undiscussed.",
            "Think of a neighbour who says: the bin has been outside for days (fact), that attracts rats (view), could you bring it in (request)? The other person can agree with the fact even while doubting the rats."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "setting",
          "title": "The right place and tone",
          "teach": [
            "Choose the setting. For a big disagreement, go one-on-one first: never surprise a senior person in front of their team. In a meeting, ask a question rather than give a verdict: “Can I add one thing from the data?”\n\nKeep your voice low and your pace slow. Calm reads as confident."
          ],
          "why": [
            "People defend themselves harder when they feel attacked in public. A question or a private talk lets the other side take in information without losing face."
          ],
          "simpler": [
            "Think of a conductor who does not point out a wrong note in the middle of the concert but discusses it afterwards. In the middle of the piece it feels like shame, afterwards like help. The note is put right anyway."
          ],
          "example": {
            "kind": "faded",
            "text": "Steering committee at a parts manufacturer. The COO, the director of operations, says: “Deliveries are late because operators don’t follow the schedule. We’ll make it a bonus criterion.”\n\nYour data: of the 120 late orders in the last 12 weeks, 84 started late because materials arrived late. You are the youngest in the room.",
            "ask": "What would you do next?",
            "reveal": "Ask for room, calmly: “Can I add one thing from the data?” The fact: “84 of the 120 late orders in the last 12 weeks, that’s 70%, started late because materials came in late.”\n\nYour view: “So a bonus for operators may not move it much.” Your request: “Could we look at materials first and decide on the bonus next month?”\n\nIf he holds his view, don’t argue a second time in the room. Ask for 15 minutes afterwards."
          },
          "ask": [
            "r3"
          ]
        },
        {
          "id": "stop",
          "title": "Knowing when to stop",
          "teach": [
            "Know when to stop. Say it clearly once, and a second time only with new information.\n\nIf they decide otherwise and it isn’t about safety or integrity, disagree and commit: accept it, carry the decision out fully, and note what you advised. If it is about safety or integrity, use the escalation path: take it openly to the next level up, and tell the person first."
          ],
          "why": [
            "Repeating the same message without new information adds nothing and makes you a nuisance. A decision without safety risk you carry out and note, so the team can move forward. With safety or integrity you do not let it lie."
          ],
          "simpler": [
            "Think of a crew member who warns the captain about the route, clearly and once. If the captain chooses otherwise and there is no danger to life, the crew sails along fully and writes down what they advised. In case of danger to life the crew raises the alarm."
          ],
          "ask": [
            "r1",
            "r2"
          ]
        },
        {
          "id": "traps",
          "title": "Traps when disagreeing",
          "teach": [
            "What you see: the most senior person speaks first and the room lines up behind them. Failure modes: hinting so softly nobody notices; winning the argument in public and losing the person; going to their boss behind their back.\n\n“Disagree and commit” is often attributed to Intel and was made widely known by Jeff Bezos of Amazon. Critics say it can silence people; it only works if the disagreement was truly heard first. A sharp question: “What would you need to see to change your mind?”"
          ],
          "why": [
            "Rank silences the lowest voices, and whoever wins in public makes the other side lose. Soft hints are missed, and a step behind someone’s back breaks trust."
          ],
          "simpler": [
            "Think of skaters following the one in front. Whoever at the back notices the ice is weak and only whispers is not heard. Whoever criticises the leader loudly loses the group."
          ],
          "ask": [
            "r4",
            "c1"
          ]
        }
      ],
      "said": "What you hear in projects: “Can I add one thing from the data before we decide?”",
      "recall": [
        {
          "q": "You disagree with your manager about a decision. You want him to accept the figures, even if he doubts your explanation of them. Which three things do you therefore say separately?",
          "options": [
            "What the figures say, what you think of them and what you ask",
            "What you think of it, how you feel about it and what you ask",
            "What the figures say, who made a mistake and what you ask",
            "What the figures say, what you think of them and who is right"
          ],
          "answer": "What the figures say, what you think of them and what you ask",
          "why": "Say, for example: “The pump stopped more often. I think maintenance is the cause. Shall we check that first?” If he doubts the second part, the first still stands, and he knows what you are asking. Add blame and he starts defending himself."
        },
        {
          "q": "A senior manager decides against your advice. It is not about safety or integrity. What do you do?",
          "options": [
            "Explain it once more in the next meeting, with the same figures",
            "Ask his boss to have a look at it as well",
            "Carry the decision out well, and note what you advised",
            "Carry the decision out, and tell your team you were against it"
          ],
          "answer": "Carry the decision out well, and note what you advised",
          "why": "This is his decision to make, even if you see it differently. If you carry it out well, he will listen to you again next time. If you tell your team you were against it, the team does it half-heartedly. And without new facts another explanation changes nothing."
        },
        {
          "q": "Someone senior to you makes a decision that you disagree with. Usually you say so and then accept it. When do you take it to someone above him after all?",
          "options": [
            "When you are completely sure that you are right",
            "When someone is in danger or there is cheating",
            "When your own manager would disagree with it too",
            "When the decision costs the client a lot of money"
          ],
          "answer": "When someone is in danger or there is cheating",
          "why": "Then someone can get hurt or people are being deceived, and it doesn’t matter who the boss is. With other decisions he may choose, even if it costs money or you are sure it could be better. Say once, clearly, what you think of it, and then help to make it work."
        },
        {
          "q": "In a project meeting you said the go-live date looks hard to reach. The director answers sharply, in front of her team: “That date stands. We have planned this carefully.” How do you respond?",
          "options": [
            "Answer firmly and at once, and ask to go through it with her alone afterwards",
            "Answer slowly and quietly, and ask to go through it with her alone afterwards",
            "Answer slowly and quietly, and take her through your data while they listen",
            "Answer firmly and at once, and take her through your data with the team present"
          ],
          "answer": "Answer slowly and quietly, and ask to go through it with her alone afterwards",
          "hint": "Picture how this feels for her while her team is watching.",
          "why": "She has stated her view in front of her team, so a second round in the room would make her defend it. A calm, low answer reads as confident, and a talk alone lets her take in your concern without losing face."
        },
        {
          "q": "In the steering committee the director says something that is wrong. In front of the whole group you show with figures that he is mistaken. The figures are right. What is the risk?",
          "options": [
            "He looks foolish, and may work against you later",
            "The group starts doubting your other figures as well",
            "The group expects you to correct mistakes from now on",
            "The meeting runs over, and your own point drops off"
          ],
          "answer": "He looks foolish, and may work against you later",
          "why": "He remembers being wrong in front of his colleagues longer than your figures. He may block your next proposal. The group does not doubt you: the figures were right. Ask a question instead, or show him the figures in private. Then he can correct it himself."
        }
      ],
      "practice": [
        {
          "q": "You tell a manager that you disagree, in three parts. Which sentence belongs to which part?",
          "kind": "match",
          "pairs": [
            [
              "Fact",
              "“Last month’s measurements show the pump stopping more often.”"
            ],
            [
              "View",
              "“I think this is mostly down to the maintenance schedule.”"
            ],
            [
              "Request",
              "“Shall we check the schedule first before we decide?”"
            ]
          ],
          "why": "The fact can be checked, the view is your reading and the request says what you want to happen."
        },
        {
          "q": "Which of these are traps when you disagree with someone more senior? Select all that apply.",
          "kind": "all",
          "options": [
            "Hinting so softly that nobody notices",
            "Asking a question that brings in the data",
            "Going to someone’s boss behind their back",
            "Talking one-on-one first when the disagreement is big",
            "Making your request clear"
          ],
          "answers": [
            "Hinting so softly that nobody notices",
            "Going to someone’s boss behind their back"
          ],
          "why": "Hinting too softly is missed, and going behind someone’s back breaks trust. A question, a private talk and a clear request help instead."
        }
      ],
      "situation": {
        "scene": "A grid operator. In a one-on-one, the head of the region tells you to drop the crews’ survey from your report: “They always complain. It’ll only cause unrest.” The survey shows that 60% of crew leads say they get jobs that aren’t ready.",
        "ask": "How do you respond?",
        "model": "I’d say I understand he doesn’t want unrest. Then the fact: “60% of crew leads say they get jobs that aren’t ready, and that matches the cancellation data.” My view: leaving it out means the board misses the main cause. My request: “Can we keep it in, with your response and the actions next to it? Then it shows you’re already on it.”",
        "rubric": [
          "Acknowledges his concern",
          "Separates fact, view and request",
          "Proposes a way to keep the finding that works for him"
        ],
        "pushback": {
          "lines": [
            "I’ve run this region for fifteen years. I know my crews better than a survey does.",
            "I’m the client here. If I say it goes out, it goes out."
          ],
          "model": "You do know your crews far better than I do, and I value that. The survey isn’t meant to replace that; it supports what the cancellation data shows. It’s your report, and you decide. My advice is to keep it in, with your actions next to it. If you still want it out, I’ll note my advice in the project file. Shall I draft the version with your response?",
          "rubric": [
            "Acknowledges his experience and his right to decide",
            "Restates the advice and the reason once, calmly",
            "Proposes drafting the version with his response"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds how to disagree with a senior client calmly and when to let it go.",
      "terms": [
        {
          "term": "Psychological safety",
          "def": "A shared belief that it is safe to speak up, ask and disagree (Edmondson)."
        },
        {
          "term": "Disagree and commit",
          "def": "Make your case, and once the decision is made, carry it out fully."
        },
        {
          "term": "Fact-view-request",
          "def": "Three things you keep apart when you disagree: the fact anyone can check, your view of what it means, and the concrete next step you ask for."
        },
        {
          "term": "Escalation path",
          "def": "Taking an issue openly to the next level up, after telling the person first; for safety or integrity, not for a difference of taste."
        }
      ]
    },
    {
      "id": "pm.negotiate.escalate",
      "gist": "Under pressure, name a time instead of deciding in the room; escalate openly and jointly, and build a golden bridge.",
      "title": "Under pressure: escalating without burning bridges",
      "pre": [
        {
          "q": "A client director presses you in a meeting to agree on the spot to a change that is outside your authority. What is best?",
          "options": [
            "Say when you will answer, after checking with whoever decides",
            "Say yes, on condition that your boss agrees with it",
            "Say no, and explain why the change does not fit the contract",
            "Say that it is not up to you, and go on with the agenda"
          ],
          "answer": "Say when you will answer, after checking with whoever decides",
          "why": "By naming a time you take the pressure off, and he knows where he stands. The room hears a conditional yes as a yes, and you may not be able to keep it. If you just say it is not up to you, he will be back tomorrow."
        }
      ],
      "parts": [
        {
          "id": "time",
          "title": "Naming a time",
          "teach": [
            "Under pressure, the first skill is not to decide in the room. Name a time instead: “I’ll come back to you by four.” Pressure works by shrinking time; you give it back.\n\nThe broken record technique, from Manuel Smith’s When I Say No, I Feel Guilty (1975), is calmly repeating the same short line instead of new arguments: “I understand. I’ll come back to you by four.”"
          ],
          "why": [
            "Pressure works by shrinking time, and whoever must decide then decides on autopilot. Naming a time and calmly repeating the same line gives you room to think."
          ],
          "simpler": [
            "Think of an estate agent who, on receiving a bid, says at once that the sellers will discuss it and answer before the evening. The pressure of the moment disappears and there is time to calculate."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "joint",
          "title": "Escalating, jointly and openly",
          "teach": [
            "Escalation is taking a disagreement openly to someone with more authority, because the two of you can’t solve it. Done in the open, it is not a betrayal.\n\nAt this level the craft is escalating without burning bridges: the working relationship should come out of it intact.",
            "Joint escalation, common practitioner advice, means both sides take the disagreement up together, with one shared description of the problem and both options. “We see it differently; let’s put both views to the sponsor on one page.” Neither side loses face, and the person who decides sees a fair picture.\n\nAlways tell the other person first: “I don’t think we’ll solve this between us. Shall we take it to the sponsor together?”"
          ],
          "why": [
            "A disagreement two people cannot solve needs someone with more authority. Doing that openly, with the other person present, is not betrayal but a way to solve it.",
            "A shared description with both options shows the decider a fair picture. Because the other side hears it beforehand, nobody has anything to hide and nobody loses face."
          ],
          "simpler": [
            "Think of members of a society who cannot agree on the fees and go to the board together. Nobody complains behind anyone’s back, and the board hears the whole story.",
            "Think of children who quarrel and go to the teacher together. They each tell their side, so nobody feels they have been told on, and the teacher sees the whole story."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "bridge",
          "title": "Building a golden bridge",
          "model": { "id": "pm.negotiate.escalate.bridge", "after": 0 },
          "teach": [
            "Build a golden bridge, an image Ury uses in Getting Past No (1991): make it easy for the other side to say yes without losing face. Credit their concerns, leave them a way to change their mind (“with the new data it makes sense to look again”), and let them announce the decision.\n\nAfter the decision, close the loop: thank them, carry it out fully, and don’t replay the argument."
          ],
          "why": [
            "Whoever can change their mind without losing face does so sooner. Acknowledging their concerns, offering new information as a reason and letting them announce the decision makes saying yes safe."
          ],
          "simpler": [
            "Think of a child who will not come off the slide. If you say: if you come down now, you can be at the front again later, the child can come down without losing. It gets a way out that feels good."
          ],
          "example": {
            "kind": "faded",
            "text": "You and the client’s maintenance lead disagree on the pilot plan for a packaging line. He wants to stop the line for two full days; you want four half-days, so production keeps running. You have talked twice and neither of you has moved. The steering committee meets on Thursday.",
            "ask": "How do you escalate without burning the bridge?",
            "reveal": "Tell him first: “I don’t think we’ll solve this between us. Shall we put both options to the steering committee together?” Write one page together: the problem, both options, and the cost and risk of each.\n\nLet him present his option himself. Whatever is decided, thank him and carry it out fully. If his option wins, back it in front of the team."
          },
          "ask": [
            "r2"
          ]
        },
        {
          "id": "rare",
          "title": "Escalation is rare",
          "teach": [
            "What you see: juniors who escalate by forwarding an angry email to their boss, or who never escalate and let a bad call stand. Another failure: escalating every small difference, so your escalations lose weight.\n\nExperts differ on when to go over someone’s head without asking; most reserve it for safety, integrity or a legal breach. A sharp question: “Will our working relationship be better or worse after this, and what can I do now to make it better?”"
          ],
          "why": [
            "An escalation carries weight because it is rare, so escalating every small difference makes the signal worthless. Forwarding an angry email is an attack; openly putting the disagreement forward is a request."
          ],
          "simpler": [
            "Think of a smoke alarm that goes off at every fried egg. After a while nobody listens. Whoever raises the alarm only in real danger is taken seriously."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "What you hear in projects: “We see this differently. Let’s put both options on one page and let the sponsor decide.”",
      "recall": [
        {
          "q": "The client presses for a discount for the third time and you have already explained why that is not possible. What does the broken record technique do here?",
          "hint": "The name is a picture of a sound. Check what each option does to your message.",
          "options": [
            "You give your strongest argument again, with an example",
            "You write down his objection and come back to it later",
            "You calmly say the same short sentence once more",
            "You calmly ask why that discount matters so much"
          ],
          "answer": "You calmly say the same short sentence once more",
          "why": "For example: “I understand, and the price stays as it is.” If you give a new example or argument, the client has something to push against again. Asking why is often good, but after three times it reopens the discussion. If you come back to it later, he keeps hoping for a discount."
        },
        {
          "q": "After three talks you and the client’s manager still disagree about extra work. Only the sponsor may decide on that. You will work together for another year. How do you put it to him?",
          "hint": "Ask what each option does to your relationship with that manager afterwards.",
          "options": [
            "Make one page together, with both points of view on it",
            "Make two separate pages, and send them at the same time",
            "Call him yourself first, and let the manager respond later",
            "Have a colleague from outside explain it for you both"
          ],
          "answer": "Make one page together, with both points of view on it",
          "why": "With one page you at least agree on the problem, and the sponsor sees a fair picture. Two pages seem fair too, but then he has to work out where they clash. If you call first, the other feels bypassed. This is called a joint escalation."
        },
        {
          "q": "A manager at the client told his team that your proposal will not go ahead. Now he likes it after all, but he does not dare to back down. How do you build a “golden bridge” for him?",
          "options": [
            "By explaining your proposal to his whole team once more",
            "By asking his director to take the decision",
            "By giving him a few weeks to get used to your proposal",
            "By changing one point of your proposal at his request"
          ],
          "answer": "By changing one point of your proposal at his request",
          "why": "He can then say: “Now it is right.” That way he changes his mind without his team thinking he lost. If you explain it to his team, or his director decides, he looks like the loser. With just more time he still has no reason to go back on his no. The image comes from William Ury."
        },
        {
          "q": "You want to take something about a manager to his boss. Normally you tell him first. In which case may you skip that?",
          "options": [
            "His decision costs the project money, and you can prove it",
            "He signs off machine inspections that were never done",
            "You talked twice without result, and time is short",
            "He got angry the last time you criticised something"
          ],
          "answer": "He signs off machine inspections that were never done",
          "why": "A machine that was not inspected can injure someone, and if you warn him first, he can wipe out traces. In the other cases it is a disagreement. Then you may go to his boss, but tell him first. If he hears later that you went behind his back, he no longer trusts you."
        }
      ],
      "practice": [
        {
          "q": "You and a colleague at the client cannot agree. Put the steps of a joint escalation in the right order.",
          "kind": "order",
          "items": [
            "Tell the other person you cannot solve it between you",
            "Write one page together with the problem and both options",
            "Put the page to whoever decides",
            "Carry out the decision fully and thank the other person"
          ],
          "why": "The other person hears it from you first, so he does not feel passed over. Because you write the page together, the decision maker gets one fair story and not two. If you then carry out the decision well, even if you lost, you can go on working together."
        },
        {
          "q": "You and a client cannot agree. Which explanation goes with which technique for getting there?",
          "kind": "match",
          "pairs": [
            [
              "Broken record technique",
              "Calmly repeating the same short line"
            ],
            [
              "Joint escalation",
              "Putting the disagreement forward together with one description"
            ],
            [
              "Golden bridge",
              "Making it easy to say yes without losing face"
            ],
            [
              "Close the loop",
              "Thanking them and carrying out the decision fully"
            ]
          ],
          "why": "The broken record keeps you calm under pressure, joint escalation puts the difference forward openly, a golden bridge makes yes safe and closing the loop rounds it off."
        }
      ],
      "situation": {
        "scene": "A client’s plant manager wants to roll your pilot out to all five lines next month. Your data says the pilot hasn’t stabilised yet: scrap went down in week 2 and back up in week 4. He says: “I’ve decided. Don’t make this difficult.”",
        "ask": "How do you respond?",
        "model": "I’d acknowledge that the decision is his and that he wants to move fast. Then the fact: scrap rose again in week 4. My view: rolling out now spreads an unstable process. My request: two more weeks, or one line first. If he still says no, I’d ask whether we can take both options to the sponsor together, on one page.",
        "rubric": [
          "Acknowledges his authority and his goal",
          "Brings fact, view and request",
          "Proposes joint escalation if he won’t move"
        ],
        "pushback": {
          "lines": [
            "Joint escalation? You mean going to my boss. That’s not how we work here.",
            "You’re a consultant. You advise, I decide."
          ],
          "model": "You decide, and I won’t go around you. If you choose to roll out now, I’ll help make it work and note my advice. I only suggested the sponsor because she asked to see big roll-out choices. Could we at least start with one line for two weeks, then do the other four?",
          "rubric": [
            "Confirms his right to decide and not going around him",
            "Restates the advice once, calmly",
            "Offers a smaller step that keeps his direction"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds how you escalate a disagreement so the working relationship survives it.",
      "terms": [
        {
          "term": "Broken record technique",
          "def": "Calmly repeating the same short line instead of adding new arguments (Smith)."
        },
        {
          "term": "Joint escalation",
          "def": "Both sides taking a disagreement up together, with one shared description and both options."
        },
        {
          "term": "Golden bridge",
          "def": "Making it easy for the other side to say yes without losing face (Ury)."
        },
        {
          "term": "Close the loop",
          "def": "After a decision: thank, carry it out fully and don’t replay the argument."
        }
      ]
    }
  ]
};
