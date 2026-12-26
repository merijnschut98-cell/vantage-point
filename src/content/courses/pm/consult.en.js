// pm.consult (EN): The consulting craft, as four topics of four levels: proposal and price, the trusted-advisor relationship, ethics and independence, and growing the client and your practice.
export default {
  lessons: [
    {
      id: 'pm.consult.proposal',
      gist: 'A proposal wins on its first page: start with the client\'s problem in their numbers, and offer two or three options.',
      title: 'A proposal that wins',
      pre: [
        {
          q: 'A client reads your eight-page proposal (the document that offers your work and its price). Which part most decides whether you win?',
          options: ['Your method, models and the phases of the approach', 'Your CV, references and similar projects you did', 'Page one: their problem, in their own numbers', 'The layout and the number of pages of the proposal'],
          answer: 'Page one: their problem, in their own numbers',
          why: 'Nobody buys a method. They buy their own problem solved, and they decide on the first page whether you understood it.',
        },
      ],
      parts: [
        {
          id: 'first',
          title: 'Page one: their problem',
          teach: [
            'A proposal is the document in which you offer what you will do and what it costs. It wins or loses on the first page.\n\nSo open with the client’s problem, in their own words and numbers: “14% of the planned jobs are cancelled, every cancellation costs a crew day, the target is 8% in Q4.” If the sponsor, the manager who pays for the project and owns it, thinks “yes, exactly that”, you are already a long way there. Your approach comes later.',
            'Next the outcome and how you know you are there. The measure is the number that shows whether it worked, such as the percentage of cancelled jobs. The baseline (nulmeting) is that number today, measured before you start. Then the target, and who owns the number.\n\nWithout a baseline you cannot show later that your work changed anything.',
          ],
          why: [
            'People do not buy a method, they buy their own problem solved. Only when they see you understood it do they keep reading.',
            'A result can only be proven against a starting point. Without a baseline, “it got better” becomes an opinion, and an opinion can be argued.',
          ],
          simpler: [
            'Think of a family doctor. You only trust them once they sum up your complaint well, before they prescribe anything. A proposal that opens with the client’s problem does the same: it shows you listened, before you say what you will do.',
            'Someone who wants to lose weight steps on the scale first. Without that starting point the number after three months says nothing, because you do not know where you came from. With a measure and a baseline you can show later that it really got better.',
          ],
          ask: ['r4'],
        },
        {
          id: 'phase',
          title: 'A short diagnosis first',
          teach: [
            'Then the approach, in phases. A good first phase is a diagnostic phase: short and cheap, for example three weeks with 12 consulting days at € 1,200. That is € 14,400. It ends with a go/no-go decision: the client chooses between continuing, adjusting or stopping.\n\nYou price the rest of the work only once you have seen the data. That lowers the risk for both sides.',
          ],
          why: [
            'Only with real data do you know what the work costs. A small first step lets the client decide on facts instead of on your guess.',
          ],
          simpler: [
            'A builder who first comes to look at your broken roof for a small fee names a price for the whole job only afterwards. That is fairer than naming an amount blind, for both sides. A diagnostic phase works the same way.',
          ],
          ask: ['r0', 'r3', 'r6'],
        },
        {
          id: 'needs',
          title: 'What the client must deliver',
          teach: [
            'Write down the client commitments, what the client must deliver: the sponsor one hour every two weeks, a fixed contact person (counterpart, one person on their side) one day a week, access to the planning data in week 1.\n\nThis is not small print. Many projects overrun because the client side did not deliver. Name it up front and it is a shared agreement. Skip it and it becomes an excuse later.',
          ],
          why: [
            'What is written down gets scheduled; what is not written down gets dropped when things get busy. People can only deliver what they were asked for.',
          ],
          simpler: [
            'Before a house move you agree: I bring the boxes, you bring the van. If that is not settled, nobody is ready on the day and everyone points at the other. A proposal settles the same thing: who delivers what, before the work starts.',
          ],
          ask: ['r2'],
        },
        {
          id: 'options',
          title: 'Options and a pre-talk',
          teach: [
            'Offer two or three options, not one: the diagnosis only; the diagnosis plus a pilot (a small-scale trial) in one region; the full programme. One option asks for yes or no. Options ask for a choice between yeses.\n\nWalk the sponsor through the outline by phone before you send it, so the document confirms a conversation. Ask early how the choice will be made, and by whom. Purchasing often compares proposals on day rate alone.',
          ],
          why: [
            'Someone choosing between three things compares them and is already thinking about working together. Someone given one thing looks for a reason to say no.',
          ],
          simpler: [
            'A restaurant with one dish asks: do you want this or not? With three dishes you choose what to order, and you stay at the table. Options in a proposal let the client choose how to work with you, instead of whether.',
          ],
          example: {
            kind: 'worked',
            text: 'An operations director at a packaging plant calls Vantage. Changeover (rebuilding a line for the next product) on her two thermoforming lines is slow. Her OEE, the share of planned time that a line makes good pieces at full speed, is around 58%. She has a € 60k budget. A big customer threatens to leave unless on-time delivery (the share of orders that arrive on time) gets above 85%. Purchasing wants three proposals and “a clear plan with a fixed price”.\n\nPage one of your proposal to the operations director: her problem, the customer threatening to leave, with the OEE as the likely cause. Then the outcome: on-time delivery above 95% by a concrete date. Phase 1: a three-week diagnosis, 12 days, € 14,400 fixed. Phase 2: two options with a price range.\n\nPut in what you need: line data from the MES (the system that records what the lines do), one day a week from the production engineer, the sponsor every two weeks. Stay within € 60k. Call her before you send it and ask how purchasing will compare.',
            split: 'Page one',
          },
          ask: ['r1', 'r5'],
        },
      ],
      said: 'What you hear in projects: “Nice document. But what exactly are we buying?”',
      recall: [
        {
          q: 'Your proposal has a diagnosis of 13 consultant days, spread over three weeks. After it comes a redesign of roughly 23 days, but you will only know its real size after the diagnosis. Your day rate is €1,050. Which fixed price do you put in the proposal now?',
          options: ['€13,650', '€15,750', '€24,150', '€37,800'],
          answer: '€13,650',
          hint: 'Think about what you know today and what you still have to find out.',
          why: 'Only the diagnosis is priced now: 13 × €1,050 = €13,650. The redesign is priced after you have seen the data, and you charge consulting days, not the 15 weekdays in three weeks.',
        },
        {
          q: 'Your proposal contains not one plan but three: a small, a medium and an extensive approach, each with its price. Why does that often work better?',
          options: ['It makes the proposal look more substantial and complete', 'The question becomes which plan, no longer yes or no', 'Purchasing departments often prescribe at least two', 'It hides your real price among several numbers'],
          answer: 'The question becomes which plan, no longer yes or no',
          why: 'With one plan the client wonders: do we do this, yes or no? With three it becomes: which one suits us? Someone who finds the largest too expensive can still go ahead with you. You are not hiding your price, because every approach shows a clear amount.',
        },
        {
          q: 'In your proposal you also write what the client has to provide: the data in week 1 and a team leader for one day a week. Why do you put that in?',
          options: ['To cover yourself legally if the project goes wrong', 'To make the price look lower than it really is', 'To show the client you are well organised', 'Because work often runs late when the client delivers late'],
          answer: 'Because work often runs late when the client delivers late',
          why: 'If it is in the proposal, the client plans for it. If it is not, you are still waiting for data in week three and it looks as if you are slow. Legal cover is a side issue: you want the work to keep going on time.',
        },
        {
          q: 'A client doesn’t know you well yet. You offer a large project in phases, so that he doesn’t have to buy everything at once. What do you make the first phase like?',
          options: [
            'Short and cheap, ending in a choice: go on or stop',
            'The whole project, at a discount to win the work',
            'Free of charge, to build goodwill with the sponsor',
            'As long as possible, so the first phase covers the whole job',
          ],
          answer: 'Short and cheap, ending in a choice: go on or stop',
          why: 'The client doesn’t know you well yet and says yes more easily to something small. Meanwhile you see what his data and people are really like. After that you can estimate the rest better, and you can both stop without a fight if it doesn’t fit.',
        },
        {
          q: 'You are writing a proposal for a grid operator. In the talk the manager mostly grumbled about jobs that fall through at the last moment, and gave you the figures. With which sentence do you begin?',
          options: [
            '“We have helped grid operators with their planning for ten years.”',
            '“14% of your jobs fall through, each costing a crew day.”',
            '“With our five-phase approach you get a grip on your planning.”',
            '“Thank you very much for the pleasant conversation last week.”',
          ],
          answer: '“14% of your jobs fall through, each costing a crew day.”',
          why: 'The manager reads his own problem, with his own number, and wants to know how it goes on. A thank-you is polite, but fits better in the mail that goes with it. Who you are and how you work only interests him once he sees that you understand his problem.',
        },
        {
          q: 'You write a proposal for a client whose deliveries are often late. In which order do you put the parts in it?',
          kind: 'order',
          items: ['The client’s problem, in their numbers', 'The outcome and the measure with its baseline', 'The approach, in phases', 'What you need from the client for that approach', 'The price, as two or three options to choose from'],
          why: 'The client first reads whether you understand his problem and what he gains. Then he wants to know how you will do it and what it asks of him. Only then can he judge whether the price is fair. With the price up front, he sees only an amount.',
        },
        {
          q: 'You meet these four terms when you propose a project to a client. Which description goes with which term?',
          kind: 'match',
          pairs: [
            ['Sponsor', 'The manager who pays for the project and owns it'],
            ['Measure', 'The number that shows whether it worked'],
            ['Baseline', 'That number today, measured before you start'],
            ['Go/no-go decision', 'The choice at the end of a phase'],
          ],
          why: 'Without these four, nobody knows later whether the project worked. If you don’t measure beforehand how things stand, you can’t show an improvement. And if there is no moment to stop and nobody who may decide, a project runs on, even if it delivers nothing.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator, after a good intake with a regional manager. She says: “Send me something by Friday. Keep it short; my director has to sign it.”',
        ask: 'What goes on the first page, and what do you do before Friday?',
        model: 'On page one: her problem with her numbers, the outcome we aim for and how we measure it, and the decision her director needs to take, with the price of phase 1. Before Friday I’d call her: “Can I walk you through the outline in ten minutes, so it says what your director needs to hear?” I’d ask what usually makes him say no, and whether I could join for fifteen minutes when she presents it.',
        rubric: [
          'Opens with the client’s problem and numbers, not with Vantage',
          'Makes the decision and the phase-1 price visible on page one',
          'Checks the outline with her before sending it',
        ],
        pushback: {
          lines: [
            '“Why do you want to meet the director? Just send me the document; I’ll handle him.”',
            '“And keep the price off the first page. He gets nervous when he sees numbers first.”',
          ],
          model: '“Fine if you take it to him yourself. A fifteen-minute call would help me write it in his words, so you don’t have to translate. If that’s not possible, tell me his two biggest worries. The price goes on page one next to what it delivers, so he can weigh the two together.”',
          rubric: [
            'Acknowledges her role with the director',
            'Holds to what the proposal needs: his concerns and an honest price',
            'Proposes a concrete alternative if a meeting is not possible',
          ],
        },
      },
      sayIt: 'Explain to a new client in 60 seconds why you propose a short paid diagnostic before the full project.',
      terms: [
        {
          term: 'Baseline',
          def: 'Today’s level of the measure, taken before the work starts, so the result can be shown later.',
        },
        {
          term: 'Diagnostic phase',
          def: 'A short, fixed first phase that tests the problem and ends in a go or no-go.',
        },
        {
          term: 'Go/no-go decision',
          def: 'The moment at the end of a phase where the client chooses to continue, change course or stop.',
        },
        {
          term: 'Client commitments',
          def: 'What the client must provide, such as people, data and sponsor time, written into the proposal.',
        },
        {
          term: 'Options',
          def: 'Choices put side by side. In a proposal: two or three ways to buy the work, so the client chooses how rather than whether.',
        },
      ],
    },
    {
      id: 'pm.consult.pricing',
      gist: 'Price by day rate, value or fixed price, add a risk margin to fixed bids, put extra work in writing, and trade discounts for something.',
      title: 'Pricing and scope',
      pre: [
        {
          q: 'A client asks for 10% off your €1,200 day rate. You say yes straight away and ask for nothing in return. What does the client usually learn from that?',
          options: [
            'That there was room in your price, so haggling pays off',
            'That you have a sharp price and are easy to do business with',
            'Nothing much; small discounts are normal in this market',
            'That you value the client more than your own price',
          ],
          answer: 'That there was room in your price, so haggling pays off',
          why: 'If €120 can come off that easily, the client thinks you asked too much in the first place. So next time he will ask for a discount again. Trade a discount for something, such as less work or a reference. Then it stays clear that your price is right.',
        },
      ],
      parts: [
        {
          id: 'forms',
          title: 'Three ways to price',
          teach: [
            'There are three ways to price. With a day rate you charge per day worked, for example € 1,200. That is simple, but you are paid for time and not for results, and when the work overruns the client pays more.\n\nWith a fixed price you agree one amount for an agreed scope: the list of what you deliver. The client knows what it costs. You carry the risk if it turns out to be more work.',
            'With value-based pricing your fee, the amount you charge, depends on what the result is worth to the client. For example € 80k for a change worth € 900k a year.\n\nThat only works if the value is measurable, you agree the baseline with the client (today’s level), and you have enough influence on the result. It works best with a client who already trusts you.',
          ],
          why: [
            'Whoever carries the risk wants a price for it. With a day rate the client carries the overrun, with a fixed price you do.',
            'A value fee only holds if you can measure and influence the result. Otherwise the client pays for something you did little to cause, or you work for an outcome you do not control.',
          ],
          simpler: [
            'A taxi meter charges per minute: if the taxi sits in traffic, you pay more. A ride price agreed in advance makes the traffic the driver’s problem. Day rate and fixed price differ in the same way: who carries the risk of overrun?',
            'Think of a salesperson who gets a share of what they sell. They earn more when the business earns more, but it is only fair if they can really influence that revenue. A value fee works like that: the reward follows the outcome.',
          ],
          model: { id: 'pm.consult.pricing.forms', after: 1 },
          ask: ['r1', 'r4'],
        },
        {
          id: 'fixed',
          title: 'A fixed price is a gamble',
          teach: [
            'A fixed price is a bet on your estimate. If you estimate 40 days, charge € 48k and it takes 50, your real rate drops to € 960 a day.\n\nSo add a risk margin: often 15 to 25% on top for what you do not know yet. Write the scope tightly: what you deliver, how many sessions, what falls outside. Every assumption you write down, such as “data available in week 1”, is a ground for extra work if it turns out wrong.',
          ],
          why: [
            'With a fixed price you pay every extra day yourself. A margin works like an insurance premium: you charge up front what overrun costs on average.',
          ],
          simpler: [
            'A builder who takes on a renovation for a fixed sum keeps a buffer for whatever turns up behind the wall. Without one, they pay for the surprise out of their own pocket. A risk margin is that buffer.',
          ],
          ask: ['r0'],
        },
        {
          id: 'extra',
          title: 'Extra work: yes, with a price',
          teach: [
            'Extra work is work outside the scope. Put it in a short written agreement (change request): what is added or what drops out, with days and price. Guard the scope in the moment, in a friendly way.\n\nIf the client asks for “one more analysis”, say: “Happy to. It falls outside what we agreed and is about three days. Shall I add it as extra work, or swap it for the second workshop?”',
          ],
          why: [
            'People count on what worked last time. If the client gets something free once, they expect it again. A clear price in the moment prevents an argument afterwards.',
          ],
          simpler: [
            'In a building meeting the contractor says: an extra window is possible, it costs this, or we drop the dormer. They are friendly and clear at once. Extra work should go the same way: say yes, name the cost and leave the choice with the client.',
          ],
          ask: ['r2'],
        },
        {
          id: 'discount',
          title: 'Discount only for a trade',
          teach: [
            'A 10% discount looks small, but you have to work some 11% more days to earn the same.\n\nIf you give a discount, trade it: a longer assignment, a named reference case, faster payment or less scope. A bare discount teaches the client that your price is the start of a negotiation. A good counter-question when someone asks for a discount: “What do you want to leave out?”',
          ],
          why: [
            'A discount with nothing in return tells the client there was air in your price. What they get once, they ask for again next time.',
          ],
          simpler: [
            'A market trader does not just hand out discounts. They say: take two and the price drops. That keeps their price credible, because the customer gives something back. A free discount teaches the buyer that the first price was only an opening bid.',
          ],
          ask: ['r3'],
        },
        {
          id: 'case',
          title: 'Pricing for a plant director',
          example: {
            kind: 'worked',
            text: 'A plant director wants Vantage to reduce scrap on an extrusion line. That line presses hot plastic through a die to make profiles. The scrap costs about € 400k a year. He asks for a fixed price.\n\nYou estimate 30 days if the quality data is clean and 45 if not; you only find out in week 2. Your day rate is € 1,200. He lets slip that a competitor quoted € 30k.\n\nDo not bet on the scenario with clean quality data. Split it: phase 1 of 8 days for a fixed € 9,600, with a data check. Then a fixed price for phase 2: 22 days if the data is clean, otherwise 37, plus a 15% margin.\n\nOr offer a value option: a lower fixed fee plus a bonus if scrap falls by an agreed amount, measured by the plant director’s controller (who guards the figures in finance).\n\nAbout the competitor’s € 30k: “I cannot judge their scope. Let us compare what each proposal delivers, and who carries the risk of bad data.” Do not slide blindly to that amount.',
            split: 'Do not bet',
          },
          ask: ['r5'],
        },
      ],
      said: 'What you hear in projects: “Can you do it for a fixed price? And maybe a bit sharper?”',
      recall: [
        {
          q: 'You agreed a fixed fee of €30,800 for a job you estimated at 28 days. In the end it takes 35 days. What did you earn per day worked?',
          options: ['€825', '€880', '€1,100', '€1,375'],
          answer: '€880',
          hint: 'Think about how many days this money ended up paying for.',
          why: '€30,800 / 35 days = €880. The €1,100 is what you planned on 28 days. The job ran 25% over, but taking 25% off that rate (€825) is the wrong sum.',
        },
        {
          q: 'With value-based pricing your fee depends on what your work brings the client, not on your days. When does such a price fit well?',
          options: ['When the scope is still unclear and likely to change', 'When you have more experience than your day rate shows', 'When the client has little budget and expects a lot', 'When you can measure and influence the gain'],
          answer: 'When you can measure and influence the gain',
          why: 'If you cannot measure the gain, you end up arguing about the amount. If you have little influence on it, you may get nothing for good work. And while the assignment is still vague, neither of you knows which gain to agree on.',
        },
        {
          q: 'Halfway through a project the client asks for “one more analysis”. It is not part of what you agreed. What is the best response?',
          options: [
            'Do it at no cost, and add that it is a one-off',
            'Say that it costs three days, and let the client choose',
            'Say that it cannot be done, as it is not in the agreement',
            'Do it, and explain the three days on the final invoice',
          ],
          answer: 'Say that it costs three days, and let the client choose',
          why: 'Ask, for example: “Will you pay extra, or do we drop something?” You do not refuse and you give nothing away. If you do it for free as a “one-off”, the next request soon follows. And if the client first hears the price on the invoice, they are rightly surprised.',
        },
        {
          q: 'A client asks for a discount, and you are willing to give one. Afterwards he must still believe that your first price was right. What do you ask in return?',
          options: [
            'Something of value, such as a reference or less scope',
            'Nothing; it is a goodwill gesture to the client, freely given',
            'A verbal hint that more work will follow later',
            'A better atmosphere in the project and less pressure on your rate',
          ],
          answer: 'Something of value, such as a reference or less scope',
          why: 'If you ask for nothing back, the client thinks your price was too high at first, and he asks for a discount again next time. If you do less work or get a reference, your price still holds. A vague promise of later work is worth nothing: you can’t hold him to it.',
        },
        {
          q: 'A job can take longer than expected. There are three ways to charge for your work. What goes with which way?',
          kind: 'match',
          pairs: [
            ['Day rate', 'The client carries the overrun risk'],
            ['Fixed price', 'The consultant carries the overrun risk'],
            ['Value fee', 'The reward follows the measured result'],
          ],
          why: 'With any price, ask: who pays if it takes longer? If you charge per day, the client does. If the price is fixed, you do. If your pay depends on the result, you earn well only if the result comes, however many days it takes.',
        },
        {
          q: 'A plant director asks for one fixed price to reduce scrap in his factory. You have not seen his data, a competitor offers €30,000, and you estimate 30 days if everything goes well. What is sensible here? Select all that apply.',
          kind: 'all',
          options: [
            'A short phase 1 at a fixed price, including checking the data',
            'Drop to the €30,000 to win the work',
            'Set a fixed price for phase 2 once you have seen the data, with a margin',
            'Offer a value option: lower fixed fee plus a bonus on the result',
            'Price the whole job fixed on those 30 days',
          ],
          answers: [
            'A short phase 1 at a fixed price, including checking the data',
            'Set a fixed price for phase 2 once you have seen the data, with a margin',
            'Offer a value option: lower fixed fee plus a bonus on the result',
          ],
          why: 'First look at his data for a small fixed price. After that you know how much work the rest is, and you can name that amount too. If you count on 30 days now or drop to €30,000, you pay for every setback yourself.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturer in week 4 of a fixed-price project at €1,200 a day. The sponsor asks you to “quickly” include the second site in the analysis.',
        ask: 'What do you say?',
        model: '“Good idea, and I can see why. It’s outside our fixed scope: the second site is about six extra days, so €7,200. We can add it as a change, or swap it for the third workshop and keep the price. Which works better for you?” I’d confirm his choice by e-mail the same day.',
        rubric: [
          'Welcomes the idea but says clearly that it is outside the scope',
          'Puts a number of days and euros on it',
          'Offers a choice and confirms it in writing',
        ],
        pushback: {
          lines: [
            '“It’s the same process at the other site. Just copy the analysis; it can’t be that much work.”',
            '“We agreed a fixed price. I assumed that meant you’d be flexible on the details.”',
          ],
          model: '“It may well be similar, and I’d like to include it. A second site does mean new data and new interviews, about six extra days. Two options: we add it for a fixed amount, or we swap it for something in the current scope. Which do you prefer?”',
          rubric: ['Acknowledges the request and his assumption', 'Makes clear what the fixed price covers', 'Offers concrete options: an extra fee or a trade'],
        },
      },
      sayIt: 'Explain to a client in 60 seconds the difference between a day rate and a fixed price, and who carries the risk in each.',
      terms: [
        {
          term: 'Day rate',
          def: 'A fee per day worked; the client carries the risk if the work takes longer.',
        },
        {
          term: 'Fixed price',
          def: 'An agreed fee for an agreed scope; the consultant carries the risk of overrun.',
        },
        {
          term: 'Value-based pricing',
          def: 'A fee linked to the measurable value of the result, not to the days worked.',
        },
        {
          term: 'Risk margin',
          def: 'An extra 15–25% on a fixed price to cover what you can’t yet know.',
        },
        {
          term: 'Scope',
          def: 'The written list of what you will deliver, and what you won’t.',
        },
        {
          term: 'Change request',
          def: 'A written agreement to add or swap scope, with its days and price.',
        },
      ],
    },
    {
      id: 'pm.consult.valuefee',
      gist: 'In value pricing the worth of the result sets the fee, after a value conversation; the criticism is that attribution is hard.',
      title: 'Value pricing and its critics',
      pre: [
        {
          q: 'A client asks what your project costs. You don’t want to charge a day rate, but a price that fits the value of your work. What do you need to know from him first?',
          options: ['How many days a week he thinks he needs you', 'How much he paid the last adviser for such work', 'How much it saves him a year if the project succeeds', 'How much budget he has set aside for this project'],
          answer: 'How much it saves him a year if the project succeeds',
          why: 'If it saves him € 300,000 a year, that is where the talk about your price starts, even if it takes you just 15 days. His budget and the last bill tell you what he is used to paying, not what the result is worth.',
        },
      ],
      parts: [
        {
          id: 'worth',
          title: 'The fee follows the value',
          teach: [
            'In value pricing the worth of the result sets the fee, not the number of days. Alan Weiss, the best-known advocate, gives a rule of thumb: the client should earn the fee back at least ten times. That is the return on investment (ROI): what the client gets out of it, divided by the fee.\n\nCalculate cautiously: count only part of the expected benefit, agreed with the controller, the person in finance who guards the figures.',
          ],
          why: [
            'For the client a fee is only an investment if much more comes back. A tenfold return leaves room for disappointments, such as a benefit that turns out lower than hoped.',
          ],
          simpler: [
            'A farmer buys a seed drill only if it brings in far more than it costs, even in a bad year. That is how a client looks at a fee. The surer and higher the return, the more easily he pays.',
          ],
          ask: ['r0'],
        },
        {
          id: 'talk',
          title: 'The value conversation',
          teach: [
            'It starts with the value conversation, before any price. What are the goals? How do we measure whether it worked? What is that worth to you? “If cancellations go from 14% to 9%, what does that mean in crew days and euros?”\n\nThen offer two or three options at different value levels. The client then chooses how much value to buy, instead of whether to accept a price.',
          ],
          why: [
            'When the client names what the result is worth, the amount is their own estimate and not your demand. That makes a higher fee feel more reasonable.',
          ],
          simpler: [
            'A hairdresser first asks what you want: a quick trim or a colour treatment for a wedding. Only then do they name a price. Value works the same: first ask what the result means for the client, only then an amount.',
          ],
          ask: ['r3'],
        },
        {
          id: 'share',
          title: 'Sharing the risk',
          teach: [
            'Variants share the risk. With a success fee part of the fee depends on the measured result, for example € 20k fixed plus € 10k if scrap stays below an agreed level for three months. A hybrid fee is that kind of mix of fixed and variable.\n\nAll variants need a baseline, a measuring period and one person who measures, such as the controller.',
          ],
          why: [
            'Someone who is paid partly on the outcome shows they believe in it and shares the risk. Without a measurement agreed in advance, the outcome becomes a source of dispute.',
          ],
          simpler: [
            'A football coach sometimes gets a base salary plus a bonus if the club wins the league. Coach and club share the risk. What counts as winning must be settled beforehand, or the quarrel starts after the season.',
          ],
          ask: ['r4'],
        },
        {
          id: 'critique',
          title: 'The critique: who did it?',
          teach: [
            'The critics have a point. Attribution is hard: showing which part of the result came from you. A new machine, a dip in demand or a second supplier changes the same number. The trouble then comes at the end, just when the relationship should be at its best.\n\nThe benefits also often arrive after the contract, and purchasing prefers to compare day rates.',
            'A large success fee also puts your independence under pressure. Your income then depends on a number you help to measure. A higher savings figure earns you more, so your analysis of it is no longer neutral.\n\nMany freelancers therefore choose a hybrid: a fixed fee for the work they control, and a modest bonus for the result they share.',
          ],
          why: [
            'A result figure moves because of many things at once. Anyone who must prove their share ends up in a discussion with the client over something nobody can separate cleanly.',
            'If you earn from a higher figure, you start reading that figure more kindly without noticing. A client who suspects it believes your analysis less.',
          ],
          simpler: [
            'When a club wins the league, the coach credits their tactics, the striker their goals and the keeper their saves. Everyone has a point, and nobody can prove their exact share. The same goes for a saved amount: who did it?',
            'A referee who earns part of their pay when the home team wins whistles differently. Even if they want to be fair, their interest weighs in. A consultant with a success fee on a figure they measure themselves is in the same position.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'case',
          title: 'A proposal to assess',
          example: {
            kind: 'faded',
            text: 'A dairy plant loses film and product on the cup filling line, the line that fills and seals yoghurt cups: about € 600k a year in waste. The target is to halve it, so about € 300k a year.\n\nThe operations director proposes: “No cure, no pay. You get 20% of what we save over two years.” In the same months purchasing switches to a new film supplier, and in summer volumes are always higher.',
            ask: 'How do you respond, and what do you propose?',
            reveal: 'First the numbers: 20% of € 300k over two years is up to € 120k if it fully works, nothing if it does not. Weiss’ ten to one, on one year’s value, puts the fee at no more than about € 30k.\n\nThen the problems: the film supplier and summer volumes change the same waste figure, so attribution becomes a discussion. And with 20% of the saving at stake, your analysis of that saving is no longer neutral.\n\nPropose a hybrid: € 20k fixed for the diagnosis and the changes you control, plus € 10k if waste per thousand cups stays below an agreed level for three months, volume-corrected and measured by the controller. Together at most € 30k.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What you hear in projects: “If you’re so sure it works, why not take a share of the savings?”',
      recall: [
        {
          q: 'A client expects a change to be worth €460,000 a year. You and the controller agree to count 70% of it. Weiss’s rule of thumb asks for at least ten times the fee back from one year’s value. What is the highest fee you would ask?',
          options: ['€13,800', '€32,200', '€46,000', '€64,400'],
          answer: '€32,200',
          hint: 'Start with how much of the client’s figure you agreed to count.',
          why: '70% × €460,000 = €322,000 a year, and a tenth of that is €32,200. €46,000 skips the cautious share, €13,800 uses the part you left out and €64,400 counts two years.',
        },
        {
          q: 'A consultant wants a factory to pay him according to the savings his work brings. In the same year the factory buys new machines and changes the shift roster. What is the main objection to such a fee?',
          options: [
            'It yields less on average than a fixed day rate',
            'The client does not want to discuss money with a consultant',
            'His fee then depends on the client’s budget',
            'He can hardly prove which part comes from him',
          ],
          answer: 'He can hardly prove which part comes from him',
          why: 'The machines and the roster change the same figure as his work does. In the end he and the client argue about who made the savings. With a day rate that argument does not arise, because the work is what counts.',
        },
        {
          q: 'You get a bonus if your project saves the client more than € 100,000. You calculate the saving and arrive at € 101,000. According to you that is right. What is the best thing to do with that number?',
          options: ['Have the client’s controller determine the saving himself', 'Send your calculation along, so that the client can look at it', 'Go through the calculation once more, and then send it', 'Round it to € 100,000, and let the bonus go'],
          answer: 'Have the client’s controller determine the saving himself',
          why: 'You earn from this number, so you look at it less strictly, even if you don’t notice it yourself. Checking your own sums again does not help against that. Sending them along is decent, but who then checks them? Someone with no interest in the bonus does. Rounding turns a measurement into an invented number.',
        },
        {
          q: 'You want to ask a price that fits what your work brings the client. So you have a value conversation before you name an amount. What do you agree with the client in it?',
          hint: 'Think about what must be clear before the client can call an amount high or low.',
          options: ['Your day rate, the number of days and travel costs', 'What the goals are, how to measure them and their worth', 'What the client paid consultants in the past', 'How the fee is invoiced and when it is paid'],
          answer: 'What the goals are, how to measure them and their worth',
          why: 'If you both agree that a goal is worth, say, €300,000 a year, the client sets your amount against that. If you name the amount first, he compares it with a day rate and it soon looks too high.',
        },
        {
          q: 'You talk with a client about a price that depends on what the work brings them. Which description goes with which term?',
          kind: 'match',
          pairs: [
            ['Return on investment', 'What the client gets, divided by the fee'],
            ['Value conversation', 'Goals, measurement and worth, discussed before the price'],
            ['Success fee', 'Part of the fee depends on the result'],
            ['Attribution', 'Showing which part of the result was yours'],
          ],
          why: 'First you talk about what it brings the client, and only then about money. If it brings in ten times your price, that price sounds small. If your pay depends on the result, also agree how you show which part was yours. Otherwise you will argue about it later.',
        },
        {
          q: 'A manufacturer wants to pay you only with 20% of what he saves on packaging film over two years, with no fixed fee. Which objections are fair? Select all that apply.',
          kind: 'all',
          options: [
            'A new film supplier changes that figure too, so your share becomes a discussion',
            'The client wants to pay for results instead of days',
            'With 20% at stake your own analysis of the saving is no longer neutral',
            'The client has a controller who measures the figures',
            'A success fee is not allowed in the Netherlands',
          ],
          answers: [
            'A new film supplier changes that figure too, so your share becomes a discussion',
            'With 20% at stake your own analysis of the saving is no longer neutral',
          ],
          why: 'If the film gets cheaper through another supplier, the figure falls without you too, and you end up arguing about that. And you earn more if the saving looks high, so nobody trusts your calculation. A controller who measures is an advantage, in fact.',
        },
      ],
      situation: {
        scene: 'You’re at a food plant. After a good intake the sponsor says: “Let’s do it on no cure, no pay. You get 25% of whatever we save in the first year.”',
        ask: 'What do you say?',
        model: '“I appreciate the confidence. Two things worry me: other changes this year will move the same numbers, and if a quarter of the savings is mine, my analysis of those savings is no longer neutral. I’d propose a fixed fee for the work I control, plus a modest bonus if waste stays below a level we agree now, measured by your controller.”',
        rubric: [
          'Welcomes the offer without accepting it',
          'Names attribution and independence as the problems',
          'Proposes a hybrid with an agreed baseline and a neutral measurer',
        ],
        pushback: {
          lines: ['“So you don’t really believe in your own results?”', '“The last firm worked on success fees. It was very simple.”'],
          model: '“I do believe in them, which is why I’ll put part of my fee on the result. But I want us to agree now how we measure it, so we don’t argue about it in a year. How did you settle the savings figure with the last firm?”',
          rubric: ['Stays calm when his confidence is questioned', 'Keeps part of the fee at risk to show commitment', 'Asks how the last arrangement was measured'],
        },
      },
      sayIt: 'Explain to a fellow consultant in 60 seconds when value pricing works and why critics distrust it.',
      terms: [
        {
          term: 'Return on investment',
          def: 'The value the client gets divided by what they pay; Weiss aims for at least ten to one.',
        },
        {
          term: 'Value conversation',
          def: 'The talk before any price about objectives, how success is measured and what it is worth.',
        },
        {
          term: 'Success fee',
          def: 'The part of a fee that depends on a measured result.',
        },
        {
          term: 'Hybrid fee',
          def: 'A mix of a fixed fee for the work and a variable part for the result.',
        },
        {
          term: 'Attribution',
          def: 'Showing which part of a result came from your work and not from other changes.',
        },
      ],
    },
    {
      id: 'pm.consult.bid',
      gist: 'In a fixed bid, price the risks separately as probability times extra days, move what you cannot price, and know your walk-away price.',
      title: 'Pricing the risk in a fixed bid',
      pre: [
        {
          q: 'You give clients one fixed price. To cover setbacks you add 20% on every project; on average that is enough. The client sees just the total and compares it with other firms. What goes wrong after a while?',
          options: ['You have money left, as most projects go well', 'You run short, as most projects go badly', 'Clients cross out the 20% when reading the bid', 'You lose the easy jobs and win the risky ones'],
          answer: 'You lose the easy jobs and win the risky ones',
          why: 'For an easy job you are too expensive, so it goes to someone else. For a risky job you are in fact cheap, so you get that one, and there 20% is too little. The average then no longer holds. So estimate per project which setbacks may come and what they cost.',
        },
      ],
      parts: [
        {
          id: 'risk',
          title: 'Pricing the risk separately',
          teach: [
            'A fixed bid, the price you offer for an agreed scope, has three layers. The base estimate is days times rate, for example 30 days at € 1,200. On top comes a risk allowance for what might go wrong. The third layer is terms that put the risk with whoever can best carry it.\n\nThis lesson is about the allowance and the terms.',
            'Price the risks one by one instead of with a flat margin. For each risk estimate the chance and the extra days. The expected days are chance times extra days: a 40% chance of 10 extra days because of messy data is 4 expected days.\n\nAdd them up for the allowance. For a clear job that may be 5% of the base, for a messy project 30%.',
          ],
          why: [
            'A fixed price only covers what you can foresee. Whatever goes wrong, you pay for, so it helps to see the layers separately.',
            'A flat margin is too much for a clear job and too little for a risky project. Chance times extra days adds up, per project, what surprises cost on average.',
          ],
          simpler: [
            'Someone booking a trip counts the flight and the hotel. Then they add an amount for the unexpected, such as a missed train. A bid is built the same way: first what you know for sure, then a separate amount for what could go wrong.',
            'A weather forecast says: forty percent chance of rain. Someone working outdoors takes a raincoat then, but not a tent. That is how you weigh each risk: how big is the chance, and what does it cost if it happens?',
          ],
          ask: ['r0'],
        },
        {
          id: 'shift',
          title: 'Moving or sharing risk',
          teach: [
            'Some risks are better moved than priced. Write them down as an assumption: “data available in week 1”. If that is not true, extra work follows.\n\nOr choose a contract form that shares the risk. Time and materials with a cap (not-to-exceed) means you charge the days worked at your rate up to a maximum, above which you stop or agree again. Alternatives: a fixed price per phase, or shared overrun, where above an agreed amount the client pays half of your rate.',
          ],
          why: [
            'Risk belongs with whoever can do most about it. The client controls their own data, so it is fairer and cheaper if they carry that risk than if you cover it with a margin.',
          ],
          simpler: [
            'A courier says: I deliver tomorrow if someone is home. If nobody opens the door, you pay for the second trip. The risk sits with the person who knows whether they will be home. An assumption in a bid works the same way: what the client must arrange stays with the client.',
          ],
          ask: ['r1', 'r5'],
        },
        {
          id: 'terms',
          title: 'Terms that protect you',
          teach: [
            'Then the terms. A payment schedule, partly up front and partly per milestone (an agreed stage of the work), protects a one-person firm from months of unpaid work. By law (article 6:119a of the Dutch Civil Code), since 1 July 2022 (older contracts: 1 July 2023), a large company must pay a small supplier, such as a freelancer, within 30 days; a longer agreed term is void.\n\nAlso add a cancellation clause and a cap on what the client can claim from you after a mistake.',
          ],
          why: [
            'A one-person firm has little buffer, so every month of unpaid work squeezes the cash. Paying per milestone keeps the risk small for both sides.',
          ],
          simpler: [
            'A builder asks for an advance for materials and a second payment when the shell is done. Not because they distrust you, but because they would otherwise pre-finance for months. A payment schedule in a bid works the same way.',
          ],
          ask: ['r2'],
        },
        {
          id: 'floor',
          title: 'Your floor and the bid',
          teach: [
            'Before the pricing talk, set your floor (walk-away price): the lowest price you accept, below which you say no. It follows from your alternatives: what else you would earn with those days.\n\nYou can show the risk allowance openly, to discuss who carries which risk. Or you keep it inside the price, because a visible line invites cutting. A sharp question: “Which risk in this bid would I rather hand back to the client?”',
          ],
          why: [
            'Under pressure in the conversation you agree to a bad price more easily. A limit you set calmly beforehand holds you up when the other side pushes.',
          ],
          simpler: [
            'Someone going to buy a second-hand car decides beforehand the most they will pay. Once they stand at the dealer, every extra amount looks small. A consultant’s floor is that same limit from the other side: a line drawn at home.',
          ],
          ask: ['r3'],
        },
        {
          id: 'case',
          title: 'Building a fixed price',
          example: {
            kind: 'faded',
            text: 'A grid operator asks Vantage for a fixed price: a diagnosis and redesign of work planning in three regions. Your base estimate is 36 days at € 1,200, so € 43,200.\n\nTwo risks: a 60% chance that the work-order data sits in two systems that must be merged, worth 8 extra days; and a 25% chance that the works council, which represents the employees, wants extra sessions, worth 4 days. Purchasing wants one number and payment at the end.',
            ask: 'How do you build the bid and the terms?',
            reveal: 'Expected days: 0.6 × 8 = 4.8 and 0.25 × 4 = 1, so about 6 days, € 7,200. The bid comes to around € 50,400.\n\nMove what you can: write “one data source per region, available in week 1” as an assumption, so merging becomes extra work. Or let the client do the merging themselves at a lower price.\n\nTerms: payment per region, for example 30/40/30%, not at the end. Offer as an option time and materials with a cap of € 52,000. Decide beforehand that you will not go below about € 46,000.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What you hear in projects: “Your price is higher than the other bid. Can you take out the risk part?”',
      recall: [
        {
          q: 'You give a fixed price for a job estimated at 24 days, at €950 a day. You count two setbacks according to how likely they are: a 60% chance of 5 extra days and a 15% chance of 20 extra days. What price do you ask?',
          options: ['€22,800', '€27,360', '€28,500', '€46,550'],
          answer: '€28,500',
          hint: 'Ask yourself how likely each setback is.',
          why: 'Chance times days: 0.6 × 5 = 3 and 0.15 × 20 = 3. Together that is 6 extra days, so 30 days × €950 = €28,500. €22,800 leaves out the setbacks, €27,360 adds a flat 20% and €46,550 acts as if all 25 extra days are certain.',
        },
        {
          q: 'The client wants to keep the scope open but cap the costs. How does a not-to-exceed contract work for you then?',
          options: ['You fix the fee whatever the scope turns out to be', 'Extra days are billed at a lower rate', 'You bill the days worked, up to an agreed maximum', 'The whole fee hangs on the client’s measured savings'],
          answer: 'You bill the days worked, up to an agreed maximum',
          why: 'If it takes fewer days than expected, the client pays less too. If it takes more, he pays up to the agreed maximum. After that the cost is yours, or you agree something new together. With a fixed price the amount is set beforehand.',
        },
        {
          q: 'You work alone and spend half a year on one project, for a fixed price. The client is reliable and always pays on time. Your savings last for two months. Which agreement do you need most?',
          options: [
            'A cap on what the client can claim for a mistake',
            'A payment after each part that you have finished',
            'A payment term of 30 days after the final invoice',
            'A fee if the client wants to stop earlier',
          ],
          answer: 'A payment after each part that you have finished',
          why: 'If the client only pays at the end, you go four months without money, however decent he is. With a payment per part, a payment schedule, you carry that risk over one part at most. The other agreements belong in the proposal too, but bring in no income halfway.',
        },
        {
          kind: 'best',
          q: 'Tomorrow you discuss a fixed price, and this client likes to haggle. For the same weeks you could also get another job. What is the best thing to decide first?',
          options: ['Below which amount you let the job go', 'Which work you can drop for a lower price', 'With which amount you want to open the talk', 'How much discount you want to offer yourself'],
          answer: 'Below which amount you let the job go',
          close: 'Which work you can drop for a lower price',
          why: 'The other job shows what your weeks are worth. Your walk-away price follows from that, and without it you do not know when to get up from the table. Dropping work is the best move after that, when the client stays below your price but you do want the job.',
        },
        {
          q: 'You build a fixed price for a proposal, from your first estimate to the payment. Put the steps in the right order.',
          kind: 'order',
          items: ['Make the base estimate: days times rate', 'Estimate chance and extra days per risk', 'Add up chance times days into a risk allowance', 'Move out of that allowance what the client is better placed to carry', 'Agree in which parts the client pays the final amount'],
          why: 'Without a base estimate you do not know how many extra days something costs. Without chance and days there is no reserve to add up. And only when that is there do you see what the client can better carry. You then agree the payment of the amount that is left.',
        },
        {
          q: 'You write a fixed-price proposal and do not want to carry every risk yourself, such as messy data. Which agreements move or share risk with the client? Select all that apply.',
          kind: 'all',
          options: ['Write down that you count on complete data in week 1', 'Put a flat 20% margin on the bid', 'Charge the days worked, up to an agreed maximum', 'A fixed price per phase', 'Say nothing about the risk and hope it goes well', 'The client pays part of the overrun above an agreed amount'],
          answers: ['Write down that you count on complete data in week 1', 'Charge the days worked, up to an agreed maximum', 'A fixed price per phase', 'The client pays part of the overrun above an agreed amount'],
          why: 'If you state that the data must be ready in week 1, a delay there is not your cost. With a price per phase, days up to a maximum or shared overrun, the client pays part too. With a 20% markup or silence, you pay for any setback that is bigger.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturer. The purchasing manager says: “Your fixed price is €8,000 above the other bid. I see you added a risk allowance. Take that out and we have a deal.”',
        ask: 'What do you say?',
        model: '“That allowance covers two real risks: the data may need merging, and the second site may need extra interviews. I can take it out if we move those risks: you deliver the data in one file in week 1, and the second site becomes an option. Or we switch to time and materials with a ceiling. Which suits you?”',
        rubric: ['Explains what the allowance covers in concrete terms', 'Offers to remove it only by moving the risk', 'Gives a choice of contract forms'],
        pushback: {
          lines: [
            '“The other firm didn’t need any allowance. Why do you?”',
            '“Risks are your business, not ours. That’s why it’s a fixed price.”',
          ],
          model: '“Maybe they priced it into the days, or they will send change requests later. I’d rather show you. If you want me to carry all the risk, the allowance stays. If you can carry part of it, the price drops. You choose.”',
          rubric: [
            'Doesn’t criticise the other firm, but names how it may differ',
            'Makes the link between risk and price explicit',
            'Leaves the choice with the client',
          ],
        },
      },
      sayIt: 'Explain to a purchasing manager in 60 seconds what a risk allowance is and how he can lower it.',
      terms: [
        {
          term: 'Fixed bid',
          def: 'The price you offer for an agreed scope, built from a base estimate, a risk allowance and terms.',
        },
        {
          term: 'Risk allowance',
          def: 'The days or euros added for the risks of this project, priced one by one.',
        },
        {
          term: 'Expected days',
          def: 'The chance of a risk times the extra days it would cost.',
        },
        {
          term: 'Not-to-exceed',
          def: 'A time-and-materials contract with a ceiling above which you stop or agree more.',
        },
        {
          term: 'Payment schedule',
          def: 'When the client pays: at the start, per milestone or monthly.',
        },
        {
          term: 'Walk-away price',
          def: 'The lowest bid you will accept; below it you decline.',
        },
      ],
    },
    {
      id: 'pm.consult.trust',
      gist: 'Trust is credibility plus reliability plus intimacy, divided by self-orientation; use the formula to see which part is weak.',
      title: 'The trusted advisor',
      pre: [
        {
          q: 'You start at a client you do not know yet. He cannot judge yet whether you are good at your job. What makes him trust you fastest in the first weeks?',
          options: ['You show in the meeting how much you know', 'You deliver small things on the day you named', 'You answer within an hour, even while still finding out', 'You have a satisfied former client call him'],
          answer: 'You deliver small things on the day you named',
          why: 'Whether your advice is good, he only knows later. Whether you do what you say, he sees at once. Send something three times on the day you named, and he counts on you. Every adviser shows off knowledge, and a former client talks about another project.',
        },
      ],
      parts: [
        {
          id: 'equation',
          title: 'What trust is made of',
          teach: [
            'What is trust made of? The book The Trusted Advisor (2000) by Maister, Green and Galford offers a way of thinking, the trust equation: trust = (credibility + reliability + intimacy) divided by self-orientation.\n\nThe scores you put in are estimates. You use the formula to see which part is weak.',
            'Four words, four questions. Credibility: do you know what you are talking about? Reliability: do you do what you say? Intimacy: do they dare tell you what really worries them? Self-orientation: are you busy with them, or with yourself, your fee and looking clever?\n\nSelf-orientation is under the line. If it is large, it makes everything else small.',
          ],
          why: [
            'Trust is the feeling that someone means well by you and is able to deliver. That is why skill and deeds count, and self-interest acts as a brake.',
            'A divisor acts as a brake: even if the rest is high, the total gets small once self-orientation is large. A client who suspects your own interest comes first starts to doubt everything else you say.',
          ],
          simpler: [
            'Think of your car mechanic. You trust them when they know their trade, do what they promise and are honest about what is needed. But if you suspect they mainly want to sell extra parts, their skill suddenly stops counting.',
            'Think of a neighbour who keeps the key to your house. They know the house, gives the key back and listens to your worries. But if they keep talking about themselves and what they get out of it, those three things weigh far less.',
          ],
          model: { id: 'pm.consult.trust.equation', after: 1 },
          ask: ['r0', 'r4'],
        },
        {
          id: 'reliable',
          title: 'Reliable in small things',
          teach: [
            'You build reliability in small things, and early. Send the minutes the same day. Come with the numbers you promised. If you said Thursday, it is Thursday, or you call on Wednesday.\n\nClients judge this first, because they cannot yet judge your method. Ten small kept promises do more than one brilliant analysis.',
          ],
          why: [
            'A client cannot yet judge your analysis, but can see whether you promise and deliver. Every kept promise is a small proof, and proofs add up.',
          ],
          simpler: [
            'A new neighbour who brings your parcel at the agreed time every time wins your trust faster than a neighbour who gives one lovely gift. Small, repeated proofs weigh more than one big gesture.',
          ],
          ask: ['r5'],
        },
        {
          id: 'intimacy',
          title: 'Intimacy: what they confide',
          teach: [
            'Intimacy is the hardest and the most valuable. You notice it when the sponsor says: “Between us, I do not know whether my plant manager can handle this.”\n\nYou earn it by keeping things to yourself, by being honest about your own doubts, and by genuine interest in the person: “When would this be a good year for you?” Never use what they tell you against anyone.',
          ],
          why: [
            'People tell something vulnerable only to someone who will not use it against them. One repeated secret closes the door on everything else.',
          ],
          simpler: [
            'A hairdresser or a neighbour you can tell things because you know they stay there: that is intimacy. Whoever repeats a secret once hears nothing afterwards. Being able to talk safely is the core.',
          ],
          ask: ['r1'],
        },
        {
          id: 'self',
          title: 'Self-orientation and the remedy',
          teach: [
            'You see self-orientation in small things: steering every conversation to your next phase, talking about Vantage, wanting to be right, finishing their sentences. The remedy is easy to say and hard to do: listen longer, ask one more question, and sometimes advise less work than you could sell.\n\n“You do not need us for this part; your planner can do it.” That sentence pays itself back many times.',
            'The formula is a way of thinking, not a measurement. Use it to diagnose: if trust is low, ask which part is weak.\n\nWhat junior consultants get wrong most often: they invest in credibility, more slides and more analysis, while the client is waiting for reliability and a listening ear. A sharp question after a meeting: “Who talked the most, and about whose problem?”',
          ],
          why: [
            'The other person feels self-orientation when they notice the conversation is really about you. Someone thinking mainly of their next phase listens less, and the client hears it.',
            'You prefer to invest in what you already do well, such as analysis, because it feels safe. But extra analysis helps little when reliability or self-orientation is what holds trust back.',
          ],
          simpler: [
            'A salesperson who keeps pushing the most expensive model, even when you ask for something simple, you notice at once. A salesperson who says: you do not need to buy this, gets your trust. That second one is what builds trust.',
            'If a car will not start, you do not replace the nicest part but look for the broken link. The trust equation works the same: see which part is weak and invest there, not in what you already do well.',
          ],
          ask: ['r2'],
        },
        {
          id: 'case',
          title: 'A relationship that wobbles',
          example: {
            kind: 'worked',
            text: 'Six weeks into a project at a grid operator. Your analysis is strong. But the sponsor has cancelled two of your fortnightly meetings, and a team leader tells you she called your last report “a lot of slides”. Looking back, you sent 25-page presentations two days late, and in meetings you mostly presented.\n\nWhat you do now, with a sponsor who cancelled two meetings. Credibility is not the problem; reliability and intimacy are, and in your long presentations sits self-orientation.\n\nChange the rhythm: a one-page update, the same day, every time. Ask the sponsor for 30 minutes, not to present but to listen: “I have the feeling our updates are not helping you. What would be useful?” Then ask what is on her mind outside this project. Keep the next three promises small and on time. Ask her again in a month.',
            split: 'What you do now',
          },
          ask: ['r3'],
        },
      ],
      said: 'What you hear in projects: “He’s clever, but I’m never quite sure whose side he’s on.”',
      recall: [
        {
          q: 'An adviser knows a lot and does what he says, but the client notices that he mainly thinks about his own gain. What happens to trust?',
          options: [
            'It rises, because self-confidence adds to his credibility',
            'It falls, because self-interest also drags down his strong points',
            'It stays the same, because this counts mainly in sales meetings',
            'It depends mostly on his expertise in the client’s own field',
          ],
          answer: 'It falls, because self-interest also drags down his strong points',
          why: 'In the trust equation self-orientation sits below the line: it divides everything else. A client who senses you work for yourself holds back, however good you are.',
        },
        {
          q: 'The manager who hired you tells you in confidence that she doubts her plant manager. What do you do, so that she dares to tell you things next time too?',
          options: ['Pass it on to her own manager, so they can step in', 'Mention it to the plant manager, so he can improve', 'Check with the plant manager whether she is right', 'Keep it to yourself and only use it in your own approach'],
          answer: 'Keep it to yourself and only use it in your own approach',
          why: 'If she hears that you passed it on, she will never again tell you what is really going on. Asking the plant manager gives her away too. If you keep it to yourself, you can still take it into account in your approach.',
        },
        {
          q: 'You want a client to trust you. What shows them most clearly that you are mainly busy with your own interest?',
          options: ['Asking the client about their goals for the year', 'Sending the minutes the same day', 'Turning each meeting toward your next phase', 'Admitting you don’t know a number'],
          answer: 'Turning each meeting toward your next phase',
          why: 'He wants to talk about his problem and you start on your next assignment. Then with every piece of advice he wonders what you earn from it. If you honestly say you don’t know a number, he believes the numbers you do give.',
        },
        {
          q: 'Sometimes you advise a client to buy less paid work than he asks for. Why can that very thing lead to you working for him longer and more often?',
          options: [
            'The client then sees that his interest comes before your fee',
            'It gives the client the feeling that he gets a discount on your next project',
            'Clients prefer cheap consultants who keep invoices small',
            'It lets you avoid the difficult parts of the work',
          ],
          answer: 'The client then sees that his interest comes before your fee',
          why: 'Most people expect a consultant to sell as many days as possible. If you don’t, the client believes your next advice too. That he pays less now matters less: he calls you again, precisely because he knows you say honestly what is needed.',
        },
        {
          q: 'According to a well-known equation, whether a client trusts you depends on four things. Which question goes with which?',
          kind: 'match',
          pairs: [
            ['Credibility', 'Do you know what you are talking about?'],
            ['Reliability', 'Do you do what you say?'],
            ['Intimacy', 'Does the client dare to tell you what worries them?'],
            ['Self-orientation', 'Are you busy with yourself instead of with the client?'],
          ],
          why: 'If a client holds something back, this shows you where the problem is. Showing more knowledge doesn’t help if you forget your agreements. And if he thinks you are there mainly for yourself, the other three make little difference: that weighs most in the formula.',
        },
        {
          q: 'A client has to notice that he can count on you: you do what you say. Which habits show that? Select all that apply.',
          kind: 'all',
          options: ['Send the minutes the same day', 'Deliver a brilliant 25-page analysis', 'Call on Wednesday if you will miss the number on Thursday', 'Show your knowledge in the presentation', 'Come with the numbers you promised'],
          answers: ['Send the minutes the same day', 'Call on Wednesday if you will miss the number on Thursday', 'Come with the numbers you promised'],
          why: 'You promise something small and you do it, or you call in time if you can’t. That is how the client learns that your word is good (reliability). A brilliant analysis shows that you know a lot. That is credibility, and you need it too.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturer. In the corridor, the operations director says: “Honestly, I’m not sure this whole programme will survive the reorganisation.” Your second phase depends on it.',
        ask: 'What do you say?',
        model: '“Thanks for telling me. What would it take for it to survive, and what would you need from me?” I’d listen first and not defend my phase 2. If the honest answer is that the programme should pause, I’d help him plan that well, because that is what he will remember.',
        rubric: ['Listens and asks before defending his own work', 'Treats what was said in confidence with care', 'Puts the client’s interest before the next phase'],
        pushback: {
          lines: [
            '“Don’t get me wrong, I’m not saying it’s over. But I can’t promise you anything about phase two.”',
            '“Why do you care so much? You’ll get paid for phase one either way.”',
          ],
          model: '“I don’t need a promise. I care because the results only last if someone owns them after the reorganisation. Who will own the lines then? If you like, I’ll write a one-page handover that works whoever it is, and we look at phase two once that’s clear.”',
          rubric: ['Acknowledges his uncertainty without pushing for a promise', 'Makes clear it is about the client’s results, not the fee', 'Proposes a concrete step that helps in any outcome'],
        },
      },
      sayIt: 'Explain to a junior consultant in 60 seconds what the trust equation is and which part most consultants get wrong.',
      terms: [
        {
          term: 'Trust equation',
          def: 'Credibility plus reliability plus intimacy, divided by self-orientation (Maister, Green and Galford, 2000).',
        },
        {
          term: 'Credibility',
          def: 'Whether the client believes you know what you’re talking about.',
        },
        {
          term: 'Reliability',
          def: 'Whether you do what you say, when you said it.',
        },
        {
          term: 'Intimacy',
          def: 'How safe the client feels telling you what really worries them.',
        },
        {
          term: 'Self-orientation',
          def: 'How much you focus on yourself, your fee and being right instead of on the client.',
        },
      ],
    },
    {
      id: 'pm.consult.roles',
      gist: 'As expert, pair of hands or collaborator you help differently, and each role has a price; say aloud which role you are playing.',
      title: 'Which helper are you? Roles per Block and Schein',
      pre: [
        {
          q: 'A client says: “Just tell us what to do, you know this best.” Which role is he offering you?',
          options: ['Pair of hands: he makes the plan and you carry it out', 'Expert role: he gives the problem and you the solution', 'Collaborative role: you look for a solution together', 'Process consultant: you ask questions, he finds the answer'],
          answer: 'Expert role: he gives the problem and you the solution',
          why: 'He puts both the problem and the answer with you. That sounds like trust, but he does no thinking himself. So it stays your solution, and if it disappoints, your fault. In a collaboration he would help search, and he is not asking for that here.',
        },
      ],
      parts: [
        {
          id: 'block',
          title: 'Block’s three roles',
          teach: [
            'Peter Block, author of Flawless Consulting, distinguishes three roles. In the expert role the client hands you the problem and you solve it. As a pair of hands you do what the client asks: they keep the direction, you supply capacity. In the collaborative role you solve it together: the client brings knowledge of their business, you bring the method, and you decide together.',
            'Every role has a price. The expert’s solution is often not owned by the client. A pair of hands becomes hired capacity with little influence. The collaborative role starts slower, because you involve people, but more stays when you leave. According to Block that role leaves the most behind.',
          ],
          why: [
            'People who work out the solution themselves feel they own it. The role decides who does the thinking, and so who makes sure it keeps working afterwards.',
            'What the client helped build, they can run and adjust it themselves after you leave. What was handed to them remains yours and disappears with you.',
          ],
          simpler: [
            'Think of a garden. A gardener can lay it out for you (expert), carry out your instructions (pair of hands) or design and plant it together with you (collaborating). The more you take part yourself, the better you know the garden.',
            'Someone who helped build a cabinet knows how it is made and can repair it later. A cabinet delivered ready-made you can only phone about. A solution the client builds with you stays with him.',
          ],
          model: { id: 'pm.consult.roles.block', after: 1 },
          ask: ['r0', 'r2', 'r4'],
        },
        {
          id: 'schein',
          title: 'How you help, according to Schein',
          teach: [
            'Edgar Schein (Helping, 2009) sees three ways of helping. The expert supplies information or a service. In the doctor role you make a diagnosis and prescribe something. As a process consultant you help the client see and solve the problem themselves.\n\nSchein advises starting as a process consultant: ask more than you tell, because at the start you do not yet know what is really wrong. The doctor risks a diagnosis the client does not accept.',
          ],
          why: [
            'Someone who gives a verdict early builds it on too little knowledge. And a diagnosis the client did not take part in feels imposed on him, so he resists it.',
          ],
          simpler: [
            'A good family doctor starts with questions: since when, where, what helps? Only once they have the picture do they prescribe. Someone who hands out a prescription at once often misses the real cause. A process consultant does in a company what that doctor does in their consulting room.',
          ],
          model: { id: 'pm.consult.roles.schein', after: 0 },
          ask: ['r1', 'r3'],
        },
        {
          id: 'offered',
          title: 'Which role are you offered?',
          teach: [
            'Listen for the role you are being offered. “Just tell us what to do” asks for the expert. “We are looking for someone to fill in the report” asks for a pair of hands. Say it aloud and agree the role: “I can do this for you, or we do it together. Together takes a bit more time from your people, and then they can run it when I am gone.”',
            'Where people differ: Block clearly chooses collaboration. Others find the expert role fine when the client lacks the knowledge and the time, as in a crisis. Most assignments mix roles over time.\n\nA common junior mistake: taking the pair-of-hands role to be liked, and then being surprised that nobody follows your advice. A sharp question: “Who owns this solution when I am gone?”',
          ],
          why: [
            'A client seldom says which role they want, but their sentences give it away. If you do not agree the role, you slide into the role they expect, and that is usually the one with the least influence.',
            'Someone taking the pair-of-hands role is in effect saying the client is right. A client follows the advice of someone they see as an equal or a specialist, not of a hired hand.',
          ],
          simpler: [
            'Someone who walks into a garage and says: replace the brakes gets exactly that. If they say: the car pulls to one side, what do you think?, they get an opinion. The sentence you open with decides which role the other expects of you.',
            'A stand-in who says yes to everything is treated as a stand-in. Someone who presents themselves as a partner is taken seriously. In consulting it is the same: the role you accept decides how much weight your words get.',
          ],
          ask: ['r5'],
        },
        {
          id: 'case',
          title: 'A dashboard request',
          example: {
            kind: 'worked',
            text: 'A plant manager at a metalworking company asks Vantage: “Just build us an OEE dashboard. Then we take over.” OEE (overall equipment effectiveness) is the share of planned time that a machine makes good pieces at full speed. On your first walk-round you see that nobody discusses the figures they already have.\n\nAsking for an OEE dashboard is here asking for a pair of hands, for a problem a dashboard alone does not solve. You say so: “I can build the dashboard. My concern is that it ends up like the current reports: unread.”\n\nYou propose the collaborative role: two sessions in which you build the first version with the line 3 team leader, who then runs a weekly 15-minute meeting with it. You attend the first three. The price barely changes. The plant manager agrees, because the team leader can sustain it.',
            split: 'Asking for an OEE',
          },
          ask: ['r6'],
        },
      ],
      said: 'What you hear in projects: “We don’t need a workshop. Just tell us what to do.”',
      recall: [
        {
          q: 'A client wants you to simply carry out what he has thought up, and he keeps control himself. What is the main risk if you take that role?',
          options: ['You get the blame if the client’s plan costs too much', 'You do not get to know the client’s organisation well', 'You become extra capacity with little influence', 'You have no more work as soon as the client has his plan'],
          answer: 'You become extra capacity with little influence',
          why: 'This is called the pair-of-hands role. The client keeps control and uses your time. If you see that his plan is wrong, your advice carries little weight. You do get to know the organisation this way. Sometimes this role fits, but then choose it on purpose.',
        },
        {
          q: 'Edgar Schein, who wrote about helping, advises mainly asking questions in a first conversation, not yet telling the client what to do. Why?',
          options: ['Clients pay more for a lot of questions', 'Giving advice quickly comes across as arrogant', 'You get faster access to the client’s management that way', 'You don’t yet know what is really wrong'],
          answer: 'You don’t yet know what is really wrong',
          why: 'What the client mentions first is often not the real problem. If you give advice at once, he may solve the wrong thing and only notice later. A few more questions cost little time and make him think for himself as well.',
        },
        {
          q: 'You run an improvement project together with the client and you make the decisions together. In such a collaboration, who brings what?',
          options: [
            'The client brings knowledge of the business, you the method',
            'You bring the content, and the client decides without thinking along',
            'The client brings the content, and you write down what he says',
            'You and the client bring the same expertise, so nobody needs to lead',
          ],
          answer: 'The client brings knowledge of the business, you the method',
          why: 'The client knows how things really work there, you know how to tackle a problem step by step. Without one of the two, the solution doesn’t fit or never comes. And because he shares the decisions, the plan feels like his as well.',
        },
        {
          q: 'You work like a doctor: you find out yourself what is wrong at the client and then tell him what to do. He took no part in the research. What is your main risk?',
          options: ['That he starts to interfere too much with the analysis', 'That you get no room to give your own opinion', 'That he rejects your diagnosis and does nothing with it', 'That the client expects you to do the implementation too'],
          answer: 'That he rejects your diagnosis and does nothing with it',
          why: 'He hears a verdict on his company without seeing how you got there. It is then easy for him to say that things are different here, and your advice is left lying. So let him look along while you investigate: people believe what they saw themselves.',
        },
        {
          q: 'A client can use you in different ways. Which description goes with which role?',
          kind: 'match',
          pairs: [
            ['Expert role', 'The client hands you the problem and you solve it'],
            ['Pair of hands', 'You do what the client asks; he keeps the direction'],
            [
              'Collaborative role',
              'You solve it together: the client brings the business, you the method',
            ],
            ['Doctor role', 'You diagnose and prescribe'],
          ],
          why: 'Agree in advance which role you have, because the client does something different in each. With extra hands he decides and you work. With the expert and the doctor you do the thinking, and then he may do nothing with it later. If you search together, it is his solution too.',
        },
        {
          q: 'A director says: “We are looking for someone to fill in this report for us.” After that his team has to make the report itself every month, but it cannot do that yet. What is the best answer?',
          kind: 'best',
          options: [
            'First ask who will continue with the report afterwards',
            'Fill in the report and deliver it as fast as possible',
            'Offer to make the first report together with the team',
            'Refuse, because filling in a report is not real consulting work',
          ],
          answer: 'Offer to make the first report together with the team',
          close: 'First ask who will continue with the report afterwards',
          why: 'If you fill it in yourself, the team is stuck next month. By making it together, the report gets done and the team can carry on. Asking who will continue with it is best when you do not yet know whether anyone takes over. Here you already know.',
        },
        {
          q: 'A plant manager asks: “Build us a dashboard with the machine figures, and we will take it from there.” You see that nobody discusses the figures that already exist. Which statements are right? Select all that apply.',
          kind: 'all',
          options: [
            'He is asking for a pair of hands: you build, he decides',
            'With a dashboard the figures will get discussed by themselves',
            'If you build it with a team leader, they can carry on with it alone',
            'Building it with a team leader makes the job much more expensive',
          ],
          answers: [
            'He is asking for a pair of hands: you build, he decides',
            'If you build it with a team leader, they can carry on with it alone',
          ],
          why: 'There are figures already and nobody talks about them, so a new screen won’t change that. If a team leader helps to build it, he understands the dashboard and can use it in his meeting. That doesn’t make it much more expensive.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. A planning team lead says: “We don’t need workshops. Just give us the new planning rules and we’ll implement them.”',
        ask: 'What do you say?',
        model: '“I understand, your team is stretched. I’ll draft the rules myself. Then I’d like two of your planners to test them on next week’s jobs, and we adjust them together in one hour on Friday. That way they’re your rules, and they’ll work on your jobs, not just on paper.”',
        rubric: [
          'Acknowledges the time pressure',
          'Offers to do the heavy lifting but keeps the client involved',
          'Proposes a small, concrete collaborative step',
        ],
        pushback: {
          lines: [
            '“We hired you because we don’t have time. Now you want our people anyway?”',
            '“Testing takes a week. Can’t you just get it right the first time?”',
          ],
          model: '“Fair. I’m asking for two planners for one hour, not a project. Rules nobody tested usually come back as exceptions within a month. One hour now saves your team those weeks later.”',
          rubric: ['Takes the objection seriously', 'Keeps the request small and concrete', 'Explains the benefit in the client’s terms'],
        },
      },
      sayIt: 'Explain to a new client in 60 seconds the difference between doing it for them and doing it with them.',
      terms: [
        {
          term: 'Expert role',
          def: 'The client hands you the problem and you solve it (Block).',
        },
        {
          term: 'Pair of hands',
          def: 'You do what the client asks; he keeps control and you add capacity (Block).',
        },
        {
          term: 'Collaborative role',
          def: 'You solve the problem together, client and consultant each bringing what they know (Block).',
        },
        {
          term: 'Doctor role',
          def: 'You diagnose the problem and prescribe the remedy (Schein).',
        },
        {
          term: 'Process consultant',
          def: 'A helper who helps the client see and solve his own problem (Schein).',
        },
      ],
    },
    {
      id: 'pm.consult.resistance',
      gist: 'Resistance is a predictable reaction to something hard: recognise its form, name it in neutral language, and then stay silent.',
      title: 'When the client resists your advice',
      pre: [
        {
          q: 'The sponsor asks for more data for the third time on a finding the data already supports. What is most likely going on?',
          options: ['Resistance to what the outcome means for them', 'They have not yet read your earlier analysis', 'The data really is too thin to decide on', 'They find the way you present the data unclear'],
          answer: 'Resistance to what the outcome means for them',
          why: 'If the data is already clear, another table gives him nothing new. He probably finds the outcome unpleasant, for example because his own department has to change. Ask about that calmly, instead of making yet another analysis.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'What resistance is',
          teach: [
            'Block sees resistance as a predictable, emotional reaction when a client has to face something difficult: fear of losing control or of looking vulnerable. It is not a logical objection, so more logic often makes it worse.\n\nA genuine objection disappears when you answer it. Resistance comes back in another form.',
          ],
          why: [
            'Resistance comes from a feeling of threat, not from a lack of information. You cannot argue a fear away: new facts only give the fear a new subject.',
          ],
          simpler: [
            'Someone afraid of the dentist does not ask for more information about drilling. They say: not right now, my diary is full. Answer the diary, and the next reason arrives. It is not about the reason but about the fear behind it.',
          ],
          ask: ['r1'],
        },
        {
          id: 'forms',
          title: 'The forms of resistance',
          teach: [
            'Block names many forms. A flood of detail, or a request for yet more detail. Time: “not right now”. Impracticality: “that will not work here”. Silence. Moralising: “people should just do their jobs”. Pressing for solutions: “just tell us what to do”. Attack.\n\nOne of the hardest is nodding along (Block calls it compliance): saying yes to everything, and then nothing changes.',
          ],
          why: [
            'A fear looks for a way out that is socially acceptable. Detail, lack of time or “that will not work here” sound reasonable, but keep the change at a distance.',
          ],
          simpler: [
            'A child who does not want to go to bed asks for another glass of water, one more story, or says it is still light outside. Each request sounds reasonable, but they all do the same thing: postpone. Resistance also has many faces with one aim.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'steps',
          title: 'Three steps and silence',
          teach: [
            'Block’s three steps. One: recognise in your own head which form the resistance takes. Two: name it in neutral language: describe what you see, without blame. “We have gone back to the data three times. My feeling is that the conclusion itself is uncomfortable.”\n\nThree: be silent. Let the client respond, however long the silence feels. Often they then say what is really bothering them.',
            'What surfaces is often about control: “If this is right, my meeting is the problem.” Then give the client real choices in how they test or introduces the change, so they keep the direction.\n\nDo not take it personally. Resistance is aimed at the situation, not at you, even when it sounds like an attack on your method.',
          ],
          why: [
            'If you describe what you see without judgement, the other does not have to defend themselves. A silence leaves room to voice the discomfort themselves, and that brings relief.',
            'Fear of losing control eases when the client has something to choose again. Someone who may decide how the change goes feels less that something is being done to him.',
          ],
          simpler: [
            'When someone gets angry, “do not be like that” does not help. If you say calmly: you sound angry, do you want to tell me why?, and then wait, the story often comes out by itself. Naming without blame and then staying silent works that way.',
            'A patient afraid of a treatment dares to say yes more readily when they may choose between two ways. Someone who still has something to choose feels they keep control. That largely removes the fear of losing it.',
          ],
          ask: ['r0', 'r2'],
        },
        {
          id: 'case',
          title: 'A sponsor wanting more data',
          teach: [
            'Where people differ: some find naming too blunt in a hierarchical setting and raise it one-to-one first, over coffee. Block’s steps still work one-to-one: a quiet talk over coffee is also naming, as long as you simply describe the behaviour.\n\nA common mistake: delivering the tenth analysis in answer to the tenth request for data. A sharp question to yourself: “What is this person afraid of losing?”',
          ],
          why: [
            'It is not about the form but about the room the other gets to say what is going on. One-to-one that room is often larger, because nobody has to fear losing face.',
          ],
          simpler: [
            'A coach who keeps giving a new drill to a player afraid of the match solves nothing. The coach had better talk to the player on their own. The same with a client who keeps asking for data: look for what lies behind it, not for the next answer.',
          ],
          example: {
            kind: 'faded',
            text: 'Week 6 at a food factory. Your data shows that most planning changes come from the sponsor’s own weekly production meeting: decisions taken there upend the schedule for the next three days. You presented it two weeks ago.\n\nSince then the sponsor has twice asked for more data, and last Friday he said: “Interesting, but not workable here. Our customers are different.” The team leaders no longer ask you about it.',
            ask: 'What would you do now?',
            reveal: 'Recognise the form: more detail, then impracticality. The finding touches his own meeting, so control and face are at stake.\n\nAsk for half an hour with him alone. Name it neutrally: “We have gone back to the data twice, and now it will not work here. My feeling is that the conclusion is uncomfortable, because it is about your meeting. Is that right?” Then be silent.\n\nIf he answers, give him the direction: “How would you like to test it? For example freeze the schedule two days ahead for four weeks, and you decide what counts as an exception.”',
          },
          ask: ['r5'],
        },
      ],
      said: 'What you hear in projects: “Interesting theory. But it won’t work here.”',
      recall: [
        {
          q: 'Your sponsor keeps asking the same question, however often you answer it. You suspect he does not want to hear the outcome. What do you do?',
          options: [
            'Explain it again, show more data and ask whether it is clear now',
            'Calmly say what you see happening and explain why you think he does it',
            'Ask for help, agree a new contract and start the project again',
            'Calmly and without blame say what you see happening, then wait in silence',
          ],
          answer: 'Calmly and without blame say what you see happening, then wait in silence',
          why: 'Say, for example: “We keep coming back to the same question.” If you are then silent, he has room to say what is bothering him. If you tell him why he does this, he starts to defend himself. More explanation does not help, because that is not the problem. This is Peter Block’s advice.',
        },
        {
          q: 'A manager keeps raising objections, even after you answer them one by one. How do you tell a genuine objection from resistance?',
          hint: 'Test each sign on a quiet sceptic and on a loud senior manager: does it still work?',
          options: ['A genuine objection usually comes from a senior', 'A genuine objection goes away when you answer it', 'Resistance is usually loud and openly hostile', 'Resistance mostly shows at the start of a project'],
          answer: 'A genuine objection goes away when you answer it',
          why: 'Someone with a real question can move on after a good answer. With resistance the objection is not the reason, so after every answer a new one comes. You cannot tell by volume: resistance can be very friendly and quiet.',
        },
        {
          q: 'The sponsor asks for the same data for the fourth time. You think something else is going on. Which sentence names what is happening, without blame?',
          options: [
            '“I think you don’t want to hear what the data says.”',
            '“Shall I calmly go through the data with you once more?”',
            '“We keep returning to the data. Is something else up?”',
            '“You are asking this for the fourth time. Don’t you trust me?”',
          ],
          answer: '“We keep returning to the data. Is something else up?”',
          why: 'You say only what keeps happening, and ask what is going on. He can answer that calmly. Going through it again is kind, but then it stays under the table. If you fill in what he thinks or feels, he starts to defend himself.',
        },
        {
          q: 'You explain a new way of working. Four colleagues respond. With whom are you most likely to think all is well, while nothing will change later on?',
          options: ['Anja, who thinks your figures are wrong', 'Bram, who thinks management should change first', 'Carla, who explains at length how the work goes now', 'Dirk, who says: “Great plan, we’ll do it”'],
          answer: 'Dirk, who says: “Great plan, we’ll do it”',
          why: 'Dirk says yes, so you think it is settled. Only weeks later do you see that nothing has happened. A quick yes can be resistance too: nodding along. What Anja, Bram and Carla say is harder to hear, but you can discuss it at once. So after a quick yes, ask who will do what, and when.',
        },
        {
          q: 'A client dreads a change but doesn’t simply say so. You notice it in other things. Which form of resistance goes with what he says or does?',
          kind: 'match',
          pairs: [
            ['“Not right now”', 'Time'],
            ['“That will not work here”', 'Impracticality'],
            ['“Just tell us what to do”', 'Pressing for a solution'],
            ['Saying yes to everything, then doing nothing', 'Nodding along'],
          ],
          why: 'Resistance hardly ever sounds like “I don’t want this”. If you recognise the form, you know what to ask: with “not now”, when it would suit, and with yes to everything, who will do what. If you answer only the words, you talk past the real objection.',
        },
        {
          q: 'A client keeps asking new questions and puts off every decision. Your answers are good, but nothing changes: he is holding it back. What helps then? Select all that apply.',
          kind: 'all',
          options: [
            'Work out how he avoids it, for example by playing for time',
            'Deliver another analysis to convince him',
            'Calmly say what you see happening and then stay silent',
            'Take it personally and defend your method',
            'Give the client real choices in how he introduces the change',
          ],
          answers: [
            'Work out how he avoids it, for example by playing for time',
            'Calmly say what you see happening and then stay silent',
            'Give the client real choices in how he introduces the change',
          ],
          why: 'Once you see how he avoids it, you can name it without blame. If you are silent after that, he can tell you what is bothering him. Real choices give him back some control. Another analysis mostly brings new questions, because the data is not the problem.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. For the third meeting running, the regional manager answers your proposal with: “Nice theory, but it won’t work here; every region is different.”',
        ask: 'What do you say?',
        model: '“This is the third time we land on ‘every region is different’. I don’t think the differences are the real issue. What worries you about trying it?” Then I stay quiet and let him answer, however long it takes.',
        rubric: ['Recognises the repeated objection as resistance', 'Names it in neutral, non-blaming words', 'Stays quiet and lets the client respond'],
        pushback: {
          lines: ['“Are you saying I’m being difficult?”', '“I’ve been doing this for twenty years. I know my regions.”'],
          model: '“No, I’m saying we keep stopping at the same point, and I’d like to understand why. You know your regions far better than I do. Which part of the proposal would hurt your region most?”',
          rubric: ['Doesn’t blame him or argue', 'Acknowledges his experience', 'Turns the objection into a concrete question'],
        },
      },
      sayIt: 'Explain to a colleague in 60 seconds why you don’t answer resistance with more analysis.',
      terms: [
        {
          term: 'Resistance',
          def: 'An emotional reaction to facing something difficult, often a fear of losing control (Block).',
        },
        {
          term: 'Genuine objection',
          def: 'A real concern that goes away once you answer it.',
        },
        {
          term: 'Neutral language',
          def: 'Describing what you see happening, without blame or interpretation.',
        },
        {
          term: 'Nodding along',
          def: 'Agreeing to everything without acting on it; a form of resistance that looks like support.',
        },
      ],
    },
    {
      id: 'pm.consult.humble',
      gist: 'Many client problems are a mess, not a puzzle; build a personal level 2 relationship, ask humbly and take small adaptive moves.',
      title: 'Humble consulting: a Level 2 relationship',
      pre: [
        {
          q: 'Edgar Schein sorts working relationships into levels. At level 1 you are mainly a role to each other: client and consultant. From level 2 on you also know each other as people. Which example fits level 1?',
          hint: 'Schein also has a level below 1 and levels above it. What fits in between?',
          options: ['He also tells you about his worries at home, and you tell him yours', 'The client makes you work for free and threatens you with a bad reference', 'You both do what was agreed and talk politely, but mainly about the work', 'You have a contract for years and he calls you when he doubts himself'],
          answer: 'You both do what was agreed and talk politely, but mainly about the work',
          why: 'At level 1 the work runs neatly, but the client does not easily tell you what is really going on. He does that sooner at level 2. A long contract says little: what counts is how well you know each other. Putting someone under pressure comes below level 1 for Schein.',
        },
      ],
      parts: [
        {
          id: 'mess',
          title: 'A mess is not a puzzle',
          teach: [
            'In Humble Consulting (2016) Schein writes that many client problems are a mess, not a puzzle. A puzzle has one solution that you can find. A mess keeps changing, has many causes and no ready-made solution. A diagnosis by the expert followed by a prescription then often fails: the situation shifts while you write your report.',
          ],
          why: [
            'In a puzzle the pieces stay where they are while you search. In a mess the situation reacts to every intervention and to time itself, so a snapshot ages quickly.',
          ],
          simpler: [
            'A jigsaw lies still while you search. A family arguing about money, school and work at once moves along with everything you say. A mess is like that family: you do not solve it in one go, you move along and see what happens.',
          ],
          ask: ['r2'],
        },
        {
          id: 'levels',
          title: 'Levels of relationship',
          teach: [
            'Edgar and Peter Schein describe four levels of relationships (Humble Leadership, 2018). Level -1 is coercion, Level 3 is very close, like good friends. For you the two in between matter most. A Level 1 relationship is role-bound and businesslike, with professional distance: the classic consultant. A Level 2 relationship is personal: you see each other as whole people and are open and trusting.\n\nEdgar Schein argues for building Level 2 from the very first contact, because clients then tell you sooner what is really going on.',
          ],
          why: [
            'People speak openly to someone who sees them as a person, not as a role. What they then tell you is often exactly the piece that stays out of a businesslike conversation.',
          ],
          simpler: [
            'To the cashier you say nothing personal, to a good colleague you do. That is the difference between a businesslike and a personal relationship. What someone tells you depends on whether they see you as a person or as a function.',
          ],
          model: { id: 'pm.consult.humble.levels', after: 0 },
          ask: ['r0'],
        },
        {
          id: 'how',
          title: 'Humble asking and small steps',
          teach: [
            'How do you build a Level 2 relationship? Personization: show something of yourself and show interest in the other as a person, not only in their role. And humble inquiry: ask questions you do not know the answer to, out of real curiosity. Schein sums up the attitude as the wish to help, curiosity and care for the other.',
            'Instead of a complete plan Schein proposes the adaptive move: a small step you take together, after which you look at the effect and choose the next. In a mess consequences are hard to predict, so the step itself is the diagnosis.',
          ],
          why: [
            'A truly open question lets the other tell their own story instead of confirming yours. Interest in the person makes them feel safe enough to do so.',
            'In a mess you cannot calculate the effect of an intervention in advance. A small step costs little if it fails and yields a lot of information, so you learn faster than with a big plan.',
          ],
          simpler: [
            'Someone discovering a new village does not pick a route on the map but walks into a street and sees what is there. Then they pick the next street. That is an adaptive move: walking a bit together and looking, instead of planning everything in advance.',
            'A taster at the baker shows whether you like it before you order the whole cake. A small step is such a taster: little risk, much information. Afterwards you decide together whether and how to go on.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'limits',
          title: 'The limits of Level 2',
          teach: [
            'The limits: the evidence consists mostly of case stories from Schein’s own practice. A Level 2 relationship takes time that purchasing may not pay for. And closeness can blur boundaries: bringing bad news is harder to someone who feels like a friend.\n\nSo stay personal and independent at the same time. A sharp question after a first conversation: “What did I learn about this person, and not only about the problem?”',
          ],
          why: [
            'The more you care about someone, the more it costs to disappoint them. So you unconsciously delay or soften bad news, which is exactly what an independent consultant must not do.',
          ],
          simpler: [
            'A doctor who is also a good friend finds it hard to give you a bad result. Closeness makes honesty harder. A consultant with a personal bond must therefore take extra care to stay independent.',
          ],
          example: {
            kind: 'faded',
            text: 'The director of a plastics company with 220 employees calls Vantage: “Our performance culture is broken. Can you design a KPI system for us?” A KPI is a key performance indicator: a number you use to track performance. Next week you have a first 45-minute conversation.\n\nFrom his tone you suspect that the KPIs are not the real problem: two directors left this year, and the monthly figures are “discussed but nothing ever happens with them”.',
            ask: 'How do you run the first conversation in Schein’s way?',
            reveal: 'Do not sell a KPI system. Start personal and curious: “Why are you calling just now?” and “What have you already tried?” Say briefly why you do this work. Listen more than you talk.\n\nYou will probably hear a mess: departed directors, figures nobody owns, a director who carries too much alone.\n\nPropose an adaptive move instead of a plan: “Let me attend your next two monthly meetings as an observer, and afterwards we talk for half an hour about what we both saw.” Then choose the next step together.',
          },
          ask: ['r3', 'r5'],
        },
      ],
      said: 'What you hear in projects: “I don’t need a chat. I need a plan.”',
      recall: [
        {
          q: 'Schein advises treating a client as a person from the very first talk, and showing something of yourself too. You do not know yet what his problem is. What does it bring you most at that moment?',
          options: [
            'The client then tells you sooner what is really going on',
            'The client then chooses your firm sooner',
            'The client then takes your advice more quickly',
            'You then notice sooner whether the client suits you',
          ],
          answer: 'The client then tells you sooner what is really going on',
          why: 'You tell someone you know more than a stranger. Doctors see this too: only with a hand on the doorknob does a patient name what is really bothering him. That he chooses or follows you sooner is a bonus, but you have no advice yet. Without the real problem you will solve the wrong one.',
        },
        {
          q: 'At a client the problems are so tangled that you cannot predict what a change will do. What is a good next move then?',
          hint: 'For each option, ask what happens if your first guess turns out wrong.',
          options: ['A full plan, with extra room for setbacks', 'Study it longer first, until you know the links', 'The approach that worked well at a similar client', 'Change something small together and see what happens'],
          answer: 'Change something small together and see what happens',
          why: 'If you change one thing, you see how the rest reacts, and only then do you know what is wise to do next. Studying longer sounds thorough, but meanwhile the situation shifts. Schein calls such a small step an adaptive move.',
        },
        {
          q: 'Some problems are a puzzle: hard, but whoever searches well finds the solution. Others are a mess, and there such a search does not work. Which client problem looks most like a mess?',
          hint: 'Hard or expensive does not make a mess. Where does the problem itself change?',
          options: ['A machine breaks down, and four experts have not found the cause', 'After a measure the same complaint turns up in another department', 'A move affects six departments and costs a yearly budget', 'A report is wrong, and the person who made it has left'],
          answer: 'After a measure the same complaint turns up in another department',
          why: 'If the problem moves along with what you do, a plan for a year is soon out of date. Then take small steps and look at what happens after each one. The machine is hard, but has a cause that stays: a puzzle, so keep looking with an expert.',
        },
        {
          q: 'You have a personal bond with a director. That helps: he tells you a lot. Now his own decision turns out to cause the delay. How can you tell that the bond is getting in the way of your advice?',
          options: [
            'You call him more often than the other people in the project',
            'You ask after his family before the two of you start work',
            'You mention his decision only in an appendix of your report',
            'You tell him that a decision of yours once went wrong too',
          ],
          answer: 'You mention his decision only in an appendix of your report',
          why: 'You do not want to disappoint someone you like. Then bad news comes later or softer, while he needs it now to change something. Calling often and telling something about yourself are part of a good bond. Stay personal and independent at the same time.',
        },
        {
          q: 'Edgar Schein describes how an adviser helps a client. Which description goes with each of his terms?',
          kind: 'match',
          pairs: [
            [
              'Personization',
              'Showing something of yourself and seeing the other as a person',
            ],
            ['Humble inquiry', 'Asking questions you do not know the answer to'],
            ['Adaptive move', 'A small step together, then looking at the effect'],
            [
              'Mess',
              'A changing problem with many causes and no ready-made solution',
            ],
          ],
          why: 'Schein uses them together. If a client tells you more because he knows you, and you ask on without already knowing the answer, you hear what is really going on. If the problem keeps changing, a big plan makes no sense and you try out something small together.',
        },
        {
          q: 'A director calls: “Our performance culture is broken, design us a system of key figures (KPIs).” You suspect there is more going on. What do you do in the first conversation? Select all that apply.',
          kind: 'all',
          options: [
            'Ask why he is calling just now and what he has already tried',
            'Offer a KPI system straight away, because that is what he asked for',
            'Show something of yourself and show interest in him as a person',
            'Propose a small step, such as sitting in on two meetings',
          ],
          answers: [
            'Ask why he is calling just now and what he has already tried',
            'Show something of yourself and show interest in him as a person',
            'Propose a small step, such as sitting in on two meetings',
          ],
          why: 'You don’t know yet why it is going wrong now, so you ask on and show who you are. If you then sit in on two meetings, you see for yourself what happens. If you sell KPIs straight away, the real problem may stay where it is.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturer. In your first meeting, the operations director cuts you off: “I don’t have time for getting to know each other. Send me your diagnosis and a plan.”',
        ask: 'What do you say?',
        model: '“Understood, your time is short. Then one question, so the diagnosis is about the right problem: what keeps you awake about this plant right now?” I listen, and then propose one small first step we take together, with a short look back after it.',
        rubric: ['Respects his time without giving up on the relationship', 'Asks one real, curious question', 'Proposes a small adaptive step instead of a full plan'],
        pushback: {
          lines: ['“That’s exactly the kind of soft question I don’t need.”', '“Other consultants come with a plan on day one.”'],
          model: '“Fair. A plan on day one is usually about the problem the consultant knows best. I’d rather start with yours. Give me two hours on the floor this week, and on Friday you get a page with what I saw and a first step.”',
          rubric: ['Stays calm and doesn’t over-explain', 'Explains briefly why a quick plan is risky', 'Offers a concrete, short next step'],
        },
      },
      sayIt: 'Explain to a junior consultant in 60 seconds what Schein means by a Level 2 relationship and why it helps.',
      terms: [
        {
          term: 'Mess',
          def: 'A changing problem with many causes and no single fix (Schein).',
        },
        {
          term: 'Level 1 relationship',
          def: 'A role-based, transactional relationship with professional distance (Schein).',
        },
        {
          term: 'Level 2 relationship',
          def: 'A personal, open and trusting relationship in which you see each other as whole people (Schein).',
        },
        {
          term: 'Personization',
          def: 'Showing something of yourself and taking an interest in the other person, not just the role.',
        },
        {
          term: 'Humble inquiry',
          def: 'Asking questions you don’t know the answer to, out of real curiosity.',
        },
        {
          term: 'Adaptive move',
          def: 'A small step taken together, after which you watch the effect and decide the next one.',
        },
      ],
    },
    {
      id: 'pm.consult.independence',
      gist: 'Your advice is only worth something if it is independent: disclose ties in writing, tell the sponsor bad news first, and keep client lessons confidential.',
      title: 'Independence and ethics',
      pre: [
        {
          q: 'You help clients choose software. A vendor offers you 10% of the price for every client who buys from them on your advice. What is the problem?',
          options: ['No problem, as long as the software really is the best fit', 'A problem once the client hears about the fee', 'You earn from one choice and are no longer independent', 'It is legally forbidden for Dutch consultants'],
          answer: 'You earn from one choice and are no longer independent',
          why: 'With that money in sight you may lean towards this vendor, and the client cannot see whether that happened. That is so even before he hears about the 10%. Even if the software fits well, you have a stake in it.',
        },
      ],
      parts: [
        {
          id: 'independent',
          title: 'Staying independent',
          teach: [
            'Your advice is only worth something if it is independent: for your advice you get money from nobody but the client. A referral fee is money from a supplier for every client you send them. It breaks your independence, because the client can no longer see whether it bent your advice.\n\nIf you have a tie to a supplier, a partner or a former employer, disclose it in writing before you advise. Disclosure up front costs nothing. Being caught later costs you the client and your name.',
          ],
          why: [
            'A client cannot look inside your head. Whether your advice is sound or bent by money they can only infer from what you tell him in advance, so trust depends on openness.',
          ],
          simpler: [
            'An estate agent who looks for a house for you but also gets a bonus from the seller can no longer advise purely. You do not know whether they recommend the house because it suits you or because it pays them. That is why such a tie must be on the table beforehand.',
          ],
          ask: ['r0'],
        },
        {
          id: 'badnews',
          title: 'Bad news first to the sponsor',
          teach: [
            'Telling the client what he does not want to hear: prepare it. First the facts, then your conclusion, then your advice. Say it first to the sponsor alone, before any group.\n\nThis is how: “I have to tell you something you will not like. The data shows the planning tool is not the reason for the many cancellations; the materials process is. I would rather tell you now than later with the board present.” Then stop and let him react.',
          ],
          why: [
            'Someone hearing bad news in front of a group has to save face and react at the same time. One-to-one they can first take it in, so they listen better and stays an ally.',
          ],
          simpler: [
            'A doctor gives a bad result in the consulting room, not in the waiting room. That way the patient can be shocked, ask questions and recover without others watching. Bad news for a sponsor needs the same protected space.',
          ],
          ask: ['r1'],
        },
        {
          id: 'conflict',
          title: 'Recognising conflicts of interest',
          teach: [
            'A conflict of interest is a situation in which your own gain can bend your advice. It also comes in quieter forms. Working for two competing manufacturers on the same subject. Being hired to “confirm” a decision already made. Advising on a later project that you would carry out yourself.\n\nThe test: would you be fine with the client putting your reasoning and your invoice side by side? If not, disclose it or step back.',
            'Professional bodies put this on paper. The Ooa, the Dutch professional association of organisation consultants, has a code of conduct on independence and confidentiality, and large clients put their own rules in the contract.\n\nWhere consultants differ: one will not work for a client’s competitor for a year; another does, with separate teams and clear walls. A sharp question: “Would I advise the same if it earned me nothing?”',
          ],
          why: [
            'Self-interest often works unconsciously: you believe you are being honest while your choices bend towards your own gain. That is why an outside test helps, such as laying your reasoning next to your invoice.',
            'A rule on paper works like an agreement you made beforehand with your profession. That makes it easier to say no under pressure, because it is not only your own choice.',
          ],
          simpler: [
            'A referee who happens to support one of the clubs can whistle ever so fairly, it still looks suspect. So they report it beforehand or leaves the match to someone else. A conflict of interest works like that: the appearance matters as much as the intention.',
            'A football association has rules about players betting, so that not every player has to decide for themselves where the line is. A code of conduct does that for consultants: it names beforehand what is not acceptable, so a no under pressure is easier.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'secret',
          title: 'Confidentiality',
          teach: [
            'Confidentiality: what you learn at one client stays there. Share lessons anonymously, never names, figures or documents. Ask permission before you use a client as a case, and let them see the text.\n\nGrid operators also have rules for grid data and security; ask on day one what you may store where.',
          ],
          why: [
            'Clients only share sensitive information with someone they expect not to pass it on. One leak at one client makes the next client hold back, even if it concerns a different company.',
          ],
          simpler: [
            'A hairdresser hears a lot, and does not tell the next customer what the last one said. If they did, nobody would tell them anything any more. A consultant is in the same position: what they hear at one client does not go to another.',
          ],
          example: {
            kind: 'worked',
            text: 'A plant director has hired Vantage to “roll out” a shift schedule he has already announced. Your analysis shows it costs about 6% output on the bottleneck line, the line that limits the output of the whole factory, because the shift handovers fall in the busiest hour. Next week he wants you to present “support for the plan” to the works council (the body elected by employees).\n\nPresent nothing you do not believe in, and do not ambush him either. The works council must agree to a new working-hours arrangement; without that agreement the decision can be annulled. A flawed plan sold as sound is therefore a risk for him too.\n\nAsk the plant director for an hour alone this week. Show your data on the schedule. Offer a way out: move the handover 45 minutes, or let the shifts overlap on the bottleneck. Then the schedule can still work.\n\nSay: “I can present the plan with this change. I cannot present it as it is and tell the works council it is sound.” If he does not accept that, you had better lose this assignment than your name.',
            split: 'Ask the plant director',
          },
          ask: ['r3', 'r5'],
        },
      ],
      said: 'What you hear in projects: “We just need you to confirm what we’ve already decided.”',
      recall: [
        {
          q: 'You may recommend a vendor to a client, and you have a link with that company yourself. When do you tell the client?',
          options: ['Before you give advice, and on paper', 'As soon as the client chooses that vendor', 'In the meeting where you explain the advice', 'If you earn money from it, and otherwise not'],
          answer: 'Before you give advice, and on paper',
          why: 'If the client knows beforehand, he can weigh your advice or ask for a second opinion. If you tell him when you explain it, your advice is already there. And a link can colour your advice without money too. If he finds out later, he wonders what else you kept quiet.',
        },
        {
          q: 'You have bad news about progress for the client’s sponsor. Where do you say it first?',
          options: ['In the steering group, so everyone hears it', 'In the final report, where the facts sit together neatly', 'In private, before any group', 'Through the client’s project manager, who can pass it on'],
          answer: 'In private, before any group',
          why: 'If the sponsor only hears it in the group, he is caught by surprise in front of everyone and may start defending himself. In private he can calmly ask questions and work out how you will tell the others together.',
        },
        {
          q: 'Sometimes your own interest pulls at your advice, for example because one choice earns you more. Which question to yourself helps you most to notice that?',
          options: [
            'Is this allowed by Dutch law and by my contract?',
            'Do other consultancies in the market do the same?',
            'Has the sponsor agreed, on paper or in a talk?',
            'Would I dare to show the client what I earn from this?',
          ],
          answer: 'Would I dare to show the client what I earn from this?',
          why: 'Suppose you hand the client your reasoning and your invoice together. If you would rather keep something quiet, your income is pulling at your advice. The law and the contract do not show that: something can be allowed and still push you one way.',
        },
        {
          q: 'You want to use a former client’s project as a case on your website. What do you do?',
          options: [
            'Use it, but leave out the numbers and names',
            'Ask permission and show them the text first',
            'Use it if the project is over a year old',
            'Use it as an anonymous example in a proposal, not on your website',
          ],
          answer: 'Ask permission and show them the text first',
          why: 'The case holds figures from his company, and those are his. Even without a name, people in the trade often recognise the factory. If you show the text first, he can say what must stay out, and later he won’t mind recommending you.',
        },
        {
          q: 'With a conflict of interest you can no longer advise fairly, because someone gains from one particular outcome: you yourself or another client. In which situations does that happen? Select all that apply.',
          kind: 'all',
          options: [
            'You work for two competing manufacturers on the same subject',
            'You charge a fixed fee for your advice',
            'You are paid to support a decision that has already been made',
            'You advise a client in a sector you know a lot about',
            'You advise on a follow-up project that you would carry out yourself',
          ],
          answers: [
            'You work for two competing manufacturers on the same subject',
            'You are paid to support a decision that has already been made',
            'You advise on a follow-up project that you would carry out yourself',
          ],
          why: 'What you do for one competitor can harm the other. Whoever is paid to support a decision, or would carry out the follow-up, earns from one outcome. A fixed fee comes in whatever you advise, and knowing a sector does not make you biased.',
        },
        {
          q: 'A plant director wants you to seek the works council’s support for his new shift schedule next week. Your figures show that the schedule costs output. Put what you do in order.',
          kind: 'order',
          items: ['Ask for an hour alone with him', 'Show your figures on the schedule', 'Propose a change, such as moving the shift handover', 'Say that you can only present the plan with that change'],
          why: 'First one to one, then the figures, then a way out. Only then do you say where your line is, so he can change course without losing face.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. The sponsor asks you to add a line to the final report saying the new contractor “performed well”. Your data shows the contractor caused about a third of the cancellations, though fewer since week 8.',
        ask: 'What do you say?',
        model: '“I understand why you’d like that line, and I don’t want to make things hard with the contractor. But the data shows they caused about a third of the cancellations, so I can’t write that. I can describe it factually and add what they have improved since week 8. Shall we look at the wording together?”',
        rubric: ['Declines to write something untrue', 'Shows the data and stays respectful', 'Offers an honest alternative wording'],
        pushback: {
          lines: [
            '“It’s one sentence. The contractor matters to us next year; I don’t want a fight.”',
            '“You’re being very rigid. Other firms understand how these things work.”',
          ],
          model: '“I understand the relationship matters, and I don’t want a fight either. I can’t write that they performed well, because our data says otherwise. I can describe it factually and add what has gone well since week 8. Then the report holds up, for you as well.”',
          rubric: ['Acknowledges the relationship and his concern', 'Holds firm on not writing what the data contradicts', 'Offers a factual alternative wording'],
        },
      },
      sayIt: 'Explain to a client in 60 seconds why you will sometimes tell them things they don’t want to hear, and why that is what they pay for.',
      terms: [
        {
          term: 'Independence',
          def: 'Being paid only by the client for your advice, with no interest in a particular answer.',
        },
        {
          term: 'Referral fee',
          def: 'Money from a vendor for each client you send to them; it makes your advice dependent.',
        },
        {
          term: 'Disclosure',
          def: 'Telling the client in writing, in advance, about any link that could affect your advice.',
        },
        {
          term: 'Conflict of interest',
          def: 'A situation where your own gain could bend the advice you give.',
        },
        {
          term: 'Confidentiality',
          def: 'Keeping what you learn at one client away from others: no names, numbers or documents.',
        },
      ],
    },
    {
      id: 'pm.consult.data',
      gist: 'Ask only for the client data your question needs, sign a processor agreement for personal data, and check whether the works council has a say.',
      title: 'Client data and confidentiality',
      pre: [
        {
          q: 'A factory gives you a list of stop times. Next to each time is the operator’s name. What kind of data is this?',
          options: [
            'Machine data of the operator, so not sensitive under the GDPR',
            'Confidential once the operator asks for it',
            'Owned by the operator, who may release them himself',
            'Personal data, protected under the GDPR',
          ],
          answer: 'Personal data, protected under the GDPR',
          why: 'You can see who it is about, so it is personal data, even if it comes from a machine. A figure about someone’s work can harm them, for example in a ranking of the slowest people. That is why privacy law (the GDPR) applies, whether they ask for it or not.',
        },
      ],
      parts: [
        {
          id: 'personal',
          title: 'Personal data and the GDPR',
          teach: [
            'You work with a lot of client data: production figures, costs, customer names and often personal data. That is anything about a person you can identify, such as an operator’s stop times, a planner’s output or someone’s sickness absence.\n\nPersonal data falls under the GDPR, the General Data Protection Regulation (AVG in Dutch). It applies to work data too, not just to private matters.',
            'If you process personal data on behalf of the client, the client usually stays responsible and you work for them. The GDPR then requires a processor agreement: what you may do with the data, how you protect it and when you delete it.\n\nMany clients also ask you to sign a non-disclosure agreement (NDA) covering all their information. Read both before week 1, not after.',
          ],
          why: [
            'A person deserves protection because data about them can harm them: a low score can affect their job. That is why everything traceable to them counts, even if it consists only of work figures.',
            'The client decides why and how the data is used, so they stay responsible. When you work on their behalf, they must be able to show you handle it with care, and you record that in an agreement.',
          ],
          simpler: [
            'A photo of a queue is not sensitive, but a photo in which you recognise someone you know is. It is about recognisability. Stop times without a name say nothing about a person, stop times with a name do, and the stricter rules then apply.',
            'A plumber in your house works under your rules: they may not rummage in your drawers and must return the key. A processor agreement fixes that for data: what you may do with it, how you keep it and when you hand it back.',
          ],
          ask: ['r0', 'r4'],
        },
        {
          id: 'minimum',
          title: 'Ask for less data',
          teach: [
            'Data minimisation: ask only for the data your question needs. To see whether changeovers cause the stops, you need stops per shift, not per named operator.\n\nIf you do need detail, pseudonymise: replace names with codes such as “operator A”. Keep data where the agreement says, usually in the client’s systems, not on your own laptop or in a free cloud tool, and delete it at the end.',
          ],
          why: [
            'Data you do not have cannot leak or be misused. A code instead of a name still lets you see patterns, while the person is not directly recognisable.',
          ],
          simpler: [
            'Someone delivering a parcel does not need to know what is inside, only the address. In the same way you ask only for the data your question needs. What you do not have you cannot lose, and that protects the client and the people in the data.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'works',
          title: 'The works council and security',
          teach: [
            'Also watch the works council, the elected representation of employees. A system that can track employee performance, or an arrangement for processing personnel data, may need the council’s consent.\n\nSo ask HR, before you build a performance dashboard per person, whether the council has to be involved. Grid operators also have security rules for grid data; ask on day one.',
          ],
          why: [
            'A system that tracks employees changes the balance of power on the shop floor. That is why the law wants their representatives to co-decide before it is introduced.',
          ],
          simpler: [
            'If a shop wants to hang cameras above the tills, it first discusses it with the staff, because it affects their work. A dashboard with scores per employee works the same: talk to their representatives before you build.',
          ],
          ask: ['r2'],
        },
        {
          id: 'share',
          title: 'What you share later',
          teach: [
            'If you share lessons later, anonymise well: in a small sector “a cable maker in Twente” can already give the client away. And do not paste client data into a public AI tool unless the client has agreed.\n\nWhere people differ: some clients want all data to stay in house; others accept a secure shared folder. A sharp question: “If this file leaks tomorrow, who gets harmed?”',
          ],
          why: [
            'A description is already recognisable if only a few companies match it. A public AI tool keeps what you enter in a place the client does not control, so control is gone.',
          ],
          simpler: [
            'In a small village everybody knows who “the baker with the red car” is, even without a name. A description that is too precise gives away a client in a small sector. And pasting something into a public tool is like leaving a letter lying in the street.',
          ],
          example: {
            kind: 'worked',
            text: 'A food factory asks Vantage to analyse three months of stop logs “per operator, so we see who is slow”. The file contains names, shifts and every stop.\n\nThe names make this personal data, and a ranking per person looks like tracking performance. You raise it before you start: “I would like to sign a processor agreement, and I suggest we first look at stops per shift and per cause. If we later do need individual data, we pseudonymise it and check with HR whether the works council has to be involved.”\n\nThe plant manager agrees to look at stops per shift and per cause first. You work in the client’s own environment. The analysis shows that 70% of the stop time is around changeovers, a process problem, not a people problem. The question “who is slow” disappears, and with it the need for names.',
            split: 'The plant manager agrees',
          },
          ask: ['r5'],
        },
      ],
      said: 'What you hear in projects: “Here’s the HR file with names. Just see what you can find.”',
      recall: [
        {
          q: 'You analyse staff data on behalf of a client. What must be arranged between you and the client under the European privacy law (GDPR)?',
          options: ['A non-compete clause in your contract', 'A contract on what you may do with the data', 'A permit from the data protection authority', 'Written consent from the employees'],
          answer: 'A contract on what you may do with the data',
          why: 'This is called a processor agreement. The client stays responsible for the data, so you both record what you use it for and how you protect it. Consent from the employees arranges nothing between you and the client, and no permit is needed here.',
        },
        {
          q: 'You are finding out why crews start late. The client offers you the whole personnel file, including home addresses and sick leave. Privacy law asks for data minimisation. What do you do?',
          hint: 'See which data says something about starting late.',
          options: ['Ask for only the data that you need for this', 'Replace the names with codes and use the file', 'Accept the file, so that nothing is missing later', 'Store the file safely, for later projects as well'],
          answer: 'Ask for only the data that you need for this',
          why: 'An address tells you nothing about starting late, so you don’t need it. And what you don’t have, you can’t lose. With codes instead of names you still have too much, and someone can still be recognised from an address or sick leave.',
        },
        {
          q: 'A client wants a dashboard that shows each operator’s performance by name. What do you check first?',
          options: ['Whether the data refreshes to the minute', 'Whether the dashboard shows enough detail per shift', 'Whether the works council has to agree to it', 'Whether IT can host it on its own internal server'],
          answer: 'Whether the works council has to agree to it',
          why: 'With such a dashboard the employer can monitor people. The works council represents the staff and often has to consent to that first. If you build it before then, the council can stop it and your work is wasted. Details and technology come later.',
        },
        {
          q: 'A client gives you files with confidential figures. Where do you keep them during the project?',
          options: ['On your own laptop, so you can keep working offline', 'In a free cloud tool that is easy to share with the client', 'In an e-mail folder, sorted per client', 'Where agreed, such as on the client’s own systems'],
          answer: 'Where agreed, such as on the client’s own systems',
          why: 'Your contract says where the data may be kept. On your own laptop, in your mail or in a free tool, a file can go missing without the client noticing. Watch your voice too: say the client’s name and figures aloud on the train and the whole carriage listens in.',
        },
        {
          q: 'You are going to work with a client’s data. Which description goes with which term?',
          kind: 'match',
          pairs: [
            ['Personal data', 'Anything about a person you can identify'],
            ['GDPR', 'The European privacy law, also for work data'],
            ['Processor agreement', 'Sets out what you may do with the client’s data'],
            ['Non-disclosure agreement', 'You sign that you keep all the client’s information secret'],
          ],
          why: 'They belong together. As soon as you can recognise someone in the data, privacy law applies. It wants you to put on paper what you do with the data. Confidentiality is something else: it also protects figures with no person in them, such as prices.',
        },
        {
          q: 'A factory asks you to analyse three months of machine stops “per operator, so we see who is slow”. The file contains names. What is wise to do? Select all that apply.',
          kind: 'all',
          options: ['Agree in a contract beforehand what you may do with the names', 'Build a ranking per named operator', 'Look at the data in the client’s own systems', 'Take the file on your own laptop'],
          answers: ['Agree in a contract beforehand what you may do with the names', 'Look at the data in the client’s own systems'],
          why: 'The file contains names, so first record what you may do with them (a processor agreement). If you work in the client’s systems, a file is less likely to go missing. A ranking points at people but does not say why a machine stops. So look per shift first.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturer. The plant manager hands you a USB stick: “This is the HR absence file, with names. See whether absence is behind the late orders.”',
        ask: 'What do you say?',
        model: '“Thanks, I’d like to look at it, but not with names. Can HR give me absence per team and per week? That answers the question. And let’s put a processor agreement in place before I take any staff data. I’ll work in your environment, not on a stick.”',
        rubric: ['Declines named data without refusing the question', 'Proposes aggregated or pseudonymised data via HR', 'Arranges a processor agreement and safe storage'],
        pushback: {
          lines: [
            '“It’s our data. I decide who sees it.”',
            '“That will take weeks with HR. I need the answer for Thursday.”',
          ],
          model: '“It is your data, and the rules on it are yours too. Team totals per week are a ten-minute query for HR; I’ll write the exact request for you today. If Thursday turns out tight, I’ll tell you on Wednesday what I can say with what I have.”',
          rubric: ['Acknowledges his ownership while holding to the rules', 'Makes the safe route quick and concrete', 'Commits to an honest update before his deadline'],
        },
      },
      sayIt: 'Explain to a plant manager in 60 seconds why you want staff data per team rather than per name.',
      terms: [
        {
          term: 'Personal data',
          def: 'Any information about a person you can identify, including work data such as stop times.',
        },
        {
          term: 'GDPR',
          def: 'The European regulation on processing personal data.',
        },
        {
          term: 'Processor agreement',
          def: 'The agreement the GDPR requires when you process personal data on the client’s behalf.',
        },
        {
          term: 'Non-disclosure agreement',
          def: 'A contract in which you promise to keep the client’s information secret.',
        },
        {
          term: 'Data minimisation',
          def: 'Asking for and keeping only the data your question needs.',
        },
        {
          term: 'Pseudonymise',
          def: 'Replacing names with codes so people can’t be identified directly.',
        },
      ],
    },
    {
      id: 'pm.consult.dilemmas',
      gist: 'In an ethical dilemma two legitimate values clash: name it in one sentence, find at least three options and talk to a peer.',
      title: 'Ethical dilemmas mid-assignment',
      pre: [
        {
          q: 'A colleague asks your advice about a hard choice at work. How can you tell that it is an ethical dilemma, and not something that is simply wrong?',
          hint: 'Compare what you would say to a colleague who asks for advice in each case.',
          options: [
            'The choice is mainly about money',
            'Two good things clash with each other',
            'It mainly affects people outside the company',
            'Neither choice is forbidden by the law',
          ],
          answer: 'Two good things clash with each other',
          why: 'Suppose you want to be loyal to your sponsor and also honest with the team. Whatever you choose, you give up something good. Falsifying figures is different: then you know what to do. And something can be legal and still simply be wrong.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'What a dilemma is',
          teach: [
            'An ethical dilemma is a choice in which two legitimate values collide: loyalty to the sponsor against honesty towards the team, helping fast against staying independent. No option is clean. Rules seldom settle it, so you need a way to think it through.\n\nSomething that is simply wrong, such as falsifying data, is not a dilemma. You just do not do it.',
          ],
          why: [
            'In a dilemma every choice gains something and costs something, because both values are justified. That is why a rule does not settle it: you must choose which loss you can best defend.',
          ],
          simpler: [
            'You promised a friend to help with a move and your child falls ill that day. Both duties are justified, and choosing one costs you something with the other. Such a choice is a dilemma. Taking money from the till is not: you simply do not do it.',
          ],
          ask: ['r4'],
        },
        {
          id: 'steps',
          title: 'Four steps to think it through',
          teach: [
            'Four steps. Name the dilemma in one sentence. List who is affected: the sponsor, the employees, another client, you. Look for at least three options, not just yes or no.\n\nThen test each option. Can I explain it to the person hit hardest? The newspaper test: could I calmly read it in tomorrow’s paper? And the invoice test: can the client lay my reasoning next to my invoice? Decide, and write down why.',
          ],
          why: [
            'Under pressure you see only two ways out, yes or no. One sentence forces you to be precise, and a list of those affected shows whom you forget. Three options break the either-or open.',
          ],
          simpler: [
            'Someone facing a difficult choice writes on a sheet: what is the problem, who does it affect, what can I do? On paper you see more options than in your head. Then you ask: can I explain this to whoever is hit hardest? That question is the test.',
          ],
          ask: ['r0', 'r5'],
        },
        {
          id: 'cases',
          title: 'Common cases',
          teach: [
            'The sponsor asks which team leader should go: you were not hired to assess people, so say so and describe what the roles demand. A supplier you might recommend offers hospitality, such as tickets for a match or a dinner: decline them while the advice is running.\n\nYou see a safety rule being broken: that is not a dilemma. You step in and report it.',
            'Quieter cases: a success fee that rewards a high savings figure you help calculate yourself; a competitor of your client who wants the same project; being asked to present a decision as more open than it is.\n\nIn any case, raise it early and give the client a real choice.',
          ],
          why: [
            'A gift creates a feeling of obligation, even when you do not want it. That works unconsciously, so the only safe time to accept anything is after your advice has ended.',
            'Quiet cases only become a problem when they surface later. Raising them early gives the client the chance to decide with you, instead of discovering afterwards that you kept something quiet.',
          ],
          simpler: [
            'A teacher who accepts a present from a pupil just before the grade is no longer unbiased, even if they say they are. So they decline or waits until after the assessment. A consultant does the same with tickets or a dinner.',
            'A quiet mistake in your bookkeeping gets bigger if you hide it and smaller if you report it at once. Interests work the same: name them early and the client decides along. Whoever waits lets the client find out afterwards that there was something.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'peer',
          title: 'Talk to a peer',
          teach: [
            'Talk to a peer before you decide. Peer consultation is a structured conversation with fellow consultants about a case. It exposes blind spots and the stories we tell ourselves. Professional bodies such as the Ooa, the Dutch professional association of organisation consultants, encourage it.\n\nWhere people differ: one wants detailed rules for every case; another says judgement does not fit on paper. A sharp question: “Which option would I choose if everyone could watch?”',
          ],
          why: [
            'Explaining aloud forces you to put your reasoning in order, and another person sees what your own interest hides from you. Your own story always sounds more reasonable from the inside than from the outside.',
          ],
          simpler: [
            'Someone writing a text no longer sees their own mistakes and has someone else read it. That person sees at once what you skim over. A colleague on an ethical choice does the same: they see the gap in your reasoning that you no longer see yourself.',
          ],
          example: {
            kind: 'faded',
            text: 'Week 9 at a plastics factory. The plant director asks you over coffee: “Between us, which of my three team leaders should I keep after the reorganisation? You have seen them work.”\n\nThe team leaders have been open with you for two months, also about their doubts. Your assignment is about changeover times, not about people. The director pays your invoice and could extend your assignment.',
            ask: 'What would you do?',
            reveal: 'Name the dilemma: loyalty to the director who hired you against the trust of the team leaders who opened up to you.\n\nOptions: refuse flatly; give him your ranking in confidence; describe what the new roles demand and what you saw in the joint work, and tell the team leaders what you share; recommend a proper assessment through HR.\n\nTest: could you explain a secret ranking to the team leaders? No. Choose the third and fourth options together: “I was not hired to assess people, and they spoke to me in confidence. I can describe what the roles demand and what worked on the floor, and suggest how HR can assess fairly.”',
          },
          ask: ['r2'],
        },
      ],
      said: 'What you hear in projects: “Between us, who would you keep?”',
      recall: [
        {
          q: 'Employees told you in confidence what is going wrong. The sponsor, who pays you, asks who said what. You want to be open with him, but also keep your word. What do you do first?',
          options: ['Ask the sponsor which solution he would like best', 'Choose whatever keeps the client happy with your work', 'Tell yourself in one sentence what clashes here', 'Look up whether by law the sponsor has a right to the names'],
          answer: 'Tell yourself in one sentence what clashes here',
          why: 'Here, being open with your sponsor clashes with your promise to the employees. Once you say that, you see what you want to protect and can think of options, such as describing the problem without giving the names. The law says what is allowed, not what is right.',
        },
        {
          q: 'A vendor you might recommend offers you tickets for a sold-out match. What is the best reaction?',
          options: ['Decline, and say why given your advice', 'Accept, because refusing would offend the vendor', 'Accept, but pay for the tickets yourself later', 'Accept and tell the vendor it won’t influence your advice'],
          answer: 'Decline, and say why given your advice',
          why: 'If you take the tickets, you may not want to disappoint the supplier, even if you don’t notice it yourself. And if the client hears about it, he no longer trusts your advice. If you explain why you decline, the supplier understands that it is not about him.',
        },
        {
          q: 'The director asks you in private which team leader could go. You feel like simply answering. Still, you first put the question to a fellow adviser, without names. What helps you most about that?',
          options: ['Your colleague knows which rule applies in such cases', 'With two advisers you stand stronger against the director', 'Your colleague can give the director a more neutral answer', 'Your colleague asks about something you overlooked'],
          answer: 'Your colleague asks about something you overlooked',
          why: 'In your head, your own story soon sounds good. A peer asks about what you skipped, such as what the team leaders told you in confidence. Often there is no rule that says exactly what to do. So the answer to the director stays yours.',
        },
        {
          q: 'During a line study you see operators bypassing a machine guard. Is this a dilemma?',
          options: ['Yes; weigh the sponsor’s interest against the operators’', 'No; safety comes first, so you stop it and report it', 'Yes; put the choice to the operators themselves', 'No; that is the client’s business, so you leave it to him'],
          answer: 'No; safety comes first, so you stop it and report it',
          why: 'Someone can get hurt today. So you say at once that it has to stop and report it to the supervisor on the floor. There are no interests to weigh up, and waiting for the client takes too long.',
        },
        {
          q: 'Four things at a client keep you busy this week. In a real dilemma there is a good reason on both sides. For which ones is that so? Select all that apply.',
          kind: 'all',
          options: ['The team asks about a plan you promised the sponsor to keep quiet', 'The sponsor wants you to make a bad figure look better', 'You can help fast, but then you no longer judge independently', 'You find a mistake in your own calculations and want to keep quiet'],
          answers: ['The team asks about a plan you promised the sponsor to keep quiet', 'You can help fast, but then you no longer judge independently'],
          why: 'In the team’s question loyalty and honesty collide. In helping out, speed and independence collide. There is no good reason for a falsified figure or a hidden mistake. That is only hard because doing the right thing costs you something.',
        },
        {
          q: 'You face an ethical dilemma: two good things clash, and you want to reach a decision you can explain. Put the steps in the right order.',
          kind: 'order',
          items: ['Say in one sentence which two things clash', 'Write down who is affected by that clash', 'Think of at least three options for those people', 'Test those options, decide and write down the reason'],
          why: 'As long as you do not know what clashes, you do not know whom it affects. Whom it affects decides which options are worth considering. Only with several options on the table can you compare fairly. If you test straight away, you often pick your first idea.',
        },
      ],
      situation: {
        scene: 'You’re at a packaging manufacturer. The sponsor says: “I hear you’re also working for our biggest competitor. Whose side are you on?” You do have a small project there, on a different topic.',
        ask: 'What do you say?',
        model: '“Good that you ask me directly. Yes, I have a small project there, on maintenance, not on changeovers. Nothing from your plant goes there, and nothing from theirs comes here: no names, no numbers, no documents. I should have told you myself; I’ll put it in writing today. If it still bothers you, let’s talk about what would make it right.”',
        rubric: ['Answers honestly and directly', 'Explains how confidentiality is kept on both sides', 'Owns the late disclosure and offers to put it in writing'],
        pushback: {
          lines: ['“How do I know you won’t use what you learned here?”', '“I want you to drop the other client.”'],
          model: '“You can’t look inside my head, so I understand the doubt. What I can do is keep the topics strictly apart and agree that I won’t work on changeovers for them for a year. Dropping them mid-project would break my word to them; I’d rather keep my word to both.”',
          rubric: ['Acknowledges his doubt as reasonable', 'Offers a concrete safeguard', 'Declines the demand while explaining why'],
        },
      },
      sayIt: 'Explain to a junior colleague in 60 seconds how you think through an ethical dilemma on a project.',
      terms: [
        {
          term: 'Ethical dilemma',
          def: 'A choice where two legitimate values clash, so no option is clean.',
        },
        {
          term: 'Newspaper test',
          def: 'Asking whether you would be at ease reading your choice in the paper tomorrow.',
        },
        {
          term: 'Hospitality',
          def: 'Gifts, dinners or tickets from a party with an interest in your advice.',
        },
        {
          term: 'Peer consultation',
          def: 'A structured talk with fellow consultants about a case, to test your thinking.',
        },
      ],
    },
    {
      id: 'pm.consult.walkaway',
      gist: 'Withdrawing is the last step: raise it in private first, put it on paper, and hand over the work done.',
      title: 'Walking away, and the professional codes',
      pre: [
        {
          q: 'In an assignment not everything goes the way you want. In which case is stopping the assignment the right step?',
          options: ['When you must sign off figures that are wrong', 'When the sponsor does not follow your main advice', 'When you find an error in your own earlier figures', 'When the client makes the study smaller halfway'],
          answer: 'When you must sign off figures that are wrong',
          why: 'The client may set your advice aside or make the work smaller, and an error of your own you repair. With your name under false figures, others decide on something you know is not true. If the client will not correct them even after a talk, you stop.',
          hint: 'Sort the situations into what you can talk about and solve, and what you cannot.',
        },
      ],
      parts: [
        {
          id: 'when',
          title: 'When you withdraw',
          teach: [
            'Sometimes the right ethical choice is to end the assignment: withdrawal. Typical reasons: the client keeps demanding that you misrepresent data, your report is used to justify a decision your evidence contradicts, or you can no longer add value.\n\nStopping a project for business reasons is something else. Here it is about you stepping out.',
          ],
          why: [
            'Your name and your judgement are what a client buys. If you have to vouch for something that is not true, you damage that for all clients, and leaving costs less than staying.',
          ],
          simpler: [
            'An accountant who must sign financial statements that are not right refuses. Their signature is their worth. A consultant puts their name under a report. If they have to defend something the data contradicts, they would rather step out of the assignment.',
          ],
          ask: ['r4'],
        },
        {
          id: 'steps',
          title: 'Withdrawing is the last step',
          teach: [
            'Withdrawing is the last step, not the first. First raise it one-to-one with the sponsor. Put your concern in writing, factually. Offer an alternative you can stand behind. Give a reasonable moment to decide.\n\nTalk to a peer before the last step. Most conflicts end earlier, because a clear, calm “I cannot sign this; I can sign that” is often enough.',
          ],
          why: [
            'A sponsor given a way out one-to-one does not have to lose face and can come round. Putting it in writing makes it serious and later shows what you said when.',
          ],
          simpler: [
            'A manager who wants to let a poorly performing colleague go first talks to them, then records in writing what is wrong and allows a chance to improve. Only then comes dismissal. Withdrawing from an assignment follows the same staircase: first talk, then write, only then leave.',
          ],
          ask: ['r0'],
        },
        {
          id: 'leave',
          title: 'How you leave',
          teach: [
            'If you do withdraw, look at the termination clause in your contract: the notice period and what you get for work done. Hand over what you have, so the client loses nothing. Write a short, factual letter, without accusations.\n\nConfidentiality continues after you have gone. No public fight, no stories at the next networking event.',
          ],
          why: [
            'The client has done nothing to deserve the loss of the work with your departure. A handover limits the damage, and staying factual protects your name when they tell the story later.',
          ],
          simpler: [
            'Someone leaving a rented house keeps to the notice period, leaves the house tidy and does not speak badly of the landlord afterwards. That keeps a door open. A consultant who withdraws hands over his work and stays confidential.',
          ],
          ask: ['r2'],
        },
        {
          id: 'codes',
          title: 'Professional codes and titles',
          teach: [
            'Professional codes help you hold the line. In the Netherlands the Ooa, the professional association of organisation consultants, has a code of conduct and a disciplinary scheme. It also offers the international title Certified Management Consultant (CMC), certified in the Netherlands by the institute CIIO.\n\nMembership is voluntary: unlike lawyer or registered accountant, organisation consultant is not a protected title. See ooa.nl for the current code.',
          ],
          why: [
            'A protected title rests on a law, a voluntary code on the will of the profession itself. Without legal force the code works mainly through reputation and mutual agreement.',
          ],
          simpler: [
            'A family doctor may only use that title with a degree and registration. Someone calling themselves a coach need not prove anything. Organisation consultant is like that second case: anyone may say it. A code of conduct is then proof that you bind yourself to rules voluntarily.',
          ],
          ask: ['r1'],
        },
        {
          id: 'protect',
          title: 'Protect yourself',
          teach: [
            'Protect yourself too. Professional liability insurance covers claims for mistakes in your advice. A liability cap in your general terms limits what a client can claim, often to the fee of the assignment.\n\nWhere people differ: one leaves early to protect their name; another stays longer to limit the damage for the client. A sharp question: “What would I have to sign that I cannot defend?”',
          ],
          why: [
            'One big claim can destroy a one-person firm, even for a small mistake. Insurance and a cap make the outcome of a mistake limited and predictable.',
          ],
          simpler: [
            'A cyclist with liability insurance knows that a fall will not cost them all their savings. Insurance and a cap in the terms do that for a consultant: the damage of one mistake stays limited, and they can keep working calmly.',
          ],
          example: {
            kind: 'faded',
            text: 'Week 10 at a grid operator. Your diagnosis shows that the contractor in the field causes about a third of the cancelled jobs. The sponsor wants to use your report to give exactly that contractor all the field planning. He asks you to drop that chapter: “Otherwise I will find a more flexible consultant.”\n\nYour contract has a 30-day notice period and payment for days worked. Twelve of the 20 days are done.',
            ask: 'What would you do?',
            reveal: 'First the steps: ask for an hour alone with him, show the data, offer a factual wording that also mentions the contractor’s recent improvement. Put your position in writing.\n\nIf he sticks to it: talk to a peer, and then withdraw. A short letter: “I cannot deliver the report without this chapter.” Give notice according to the contract, hand over the data and the analysis done, invoice the twelve days worked.\n\nAfterwards keep everything confidential. Losing the last eight days of work costs less than a report with your name on it that you cannot defend.',
          },
          ask: ['r3', 'r5'],
        },
      ],
      said: 'What you hear in projects: “If you won’t change it, I’ll find someone who will.”',
      recall: [
        {
          q: 'You are considering ending an assignment because the client keeps ignoring your advice. What usually comes first, before you withdraw?',
          options: ['Giving notice, with the agreed notice period', 'Putting it to the sponsor’s boss', 'Sending your advice once more, with better support', 'Talking about it in private, and then writing it down'],
          answer: 'Talking about it in private, and then writing it down',
          why: 'The client may not know how serious you think it is. If you say it in private, he can still change something, and after that it is on paper what you said. If you send your advice again, he does not hear that you want to stop. Giving notice comes later, and through his boss you go over his head.',
        },
        {
          q: 'A client claims that in the Netherlands you can’t simply call yourself a management consultant. Is it a protected title?',
          options: ['Yes, like lawyer, under a dedicated law', 'Yes, but it applies to members of the professional association', 'No, anyone may use the name; a professional code is voluntary', 'No, but you must show proof of consultant insurance'],
          answer: 'No, anyone may use the name; a professional code is voluntary',
          why: 'There is a law for lawyers, but not for consultants. The Ooa, a professional association, does have a code of conduct, and there is an international title, CMC. You choose those yourself. They show a client which rules you follow, but they are not compulsory.',
        },
        {
          q: 'You decide to end an assignment halfway. What protects the client most at that moment?',
          options: [
            'Recommending another adviser who can finish the work',
            'Handing over your analyses, files and agreements now',
            'A letter in which you explain why you are stopping',
            'Finishing the part of the assignment you are working on for free',
          ],
          answer: 'Handing over your analyses, files and agreements now',
          why: 'The people at the client have to go on without you. If they get what you have, someone else doesn’t have to start again. Recommending a successor is decent, but they need your work too. One finished part helps little if the rest is still on your laptop.',
        },
        {
          q: 'A client wants €200,000 from you, because there was an error in your analysis. Your general terms contain a liability cap. What does that usually mean for you?',
          options: ['You pay at most an amount that was set beforehand', 'You pay nothing, since the client approved your work', 'You may repair the error instead of paying for it', 'Your insurance pays, even with gross negligence'],
          answer: 'You pay at most an amount that was set beforehand',
          why: 'Without such a limit, one mistake can cost you more than you earn in years. The terms often say that you pay back at most the amount of the assignment. So you are not off the hook. With gross negligence the cap usually doesn’t protect you, so careful work is still needed.',
        },
        {
          q: 'You are thinking about stopping in the middle of an assignment. Which reasons are good enough for that? Select all that apply.',
          kind: 'all',
          options: [
            'The client keeps demanding that you misrepresent data',
            'The sponsor disagrees with one of your findings',
            'Your report is used for a decision your evidence contradicts',
            'The project is a week behind schedule',
            'You can no longer add value',
          ],
          answers: [
            'The client keeps demanding that you misrepresent data',
            'Your report is used for a decision your evidence contradicts',
            'You can no longer add value',
          ],
          why: 'In two of these, your name would stand under something that is not true. And if you can add nothing more, the client pays for nothing. A week’s delay or a sponsor who disagrees is part of normal work: you talk about it and adjust the plan.',
        },
        {
          q: 'A sponsor wants you to stand behind something that is not right, and you are thinking of ending the assignment. Put the steps in the right order.',
          kind: 'order',
          items: ['Raise it one-to-one with the sponsor', 'After that talk, put your concern in writing, factually', 'If that changes nothing either, talk it over with a peer', 'Give notice under the termination clause in your contract', 'After giving notice, hand over the work done'],
          why: 'First the sponsor gets the chance to put it right, without an audience. If that fails, it goes on paper and a fellow consultant checks whether you see it clearly. Only then do you give notice, because that cannot be undone. By handing over the work, the client can carry on.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturer. The sponsor says: “Either the chapter on the contractor goes, or I’ll find a consultant who’s more flexible.”',
        ask: 'What do you say?',
        model: '“I understand the pressure you’re under. I can’t deliver a report that leaves out what the data shows. I can word it factually and add what has improved since week 8. If that isn’t enough, I’ll hand over everything I’ve done so far and we end it properly under the contract. Can we look at the wording together first?”',
        rubric: ['Stays calm and acknowledges his pressure', 'States clearly what he won’t do and what he can do', 'Names an orderly exit without threatening'],
        pushback: {
          lines: [
            '“You’d really give up the rest of this assignment over one chapter?”',
            '“Nobody reads that chapter anyway. You’re making a big deal of nothing.”',
          ],
          model: '“I’d rather not, and I don’t think we need to. But if the report is used for a decision about that contractor, the chapter will be read, maybe by the people it’s about. Let me draft a factual version tonight, and you decide tomorrow.”',
          rubric: ['Confirms his position without drama', 'Shows why the chapter matters for the client too', 'Offers a concrete next step with a time'],
        },
      },
      sayIt: 'Explain to a friend in 60 seconds when a consultant should walk away from paid work, and how to do it properly.',
      terms: [
        {
          term: 'Withdrawal',
          def: 'Ending your part in an assignment because you can’t stand behind what is asked.',
        },
        {
          term: 'Termination clause',
          def: 'The part of a contract that sets the notice period and payment when it ends early.',
        },
        {
          term: 'Code of conduct',
          def: 'A professional body’s written rules on independence, confidentiality and integrity.',
        },
        {
          term: 'Certified Management Consultant',
          def: 'An international title, CMC, offered in the Netherlands through the Ooa and certified by CIIO.',
        },
        {
          term: 'Professional liability insurance',
          def: 'Insurance that covers claims for mistakes in your advice.',
        },
        {
          term: 'Liability cap',
          def: 'A limit in your general terms on what a client can claim, often the fee.',
        },
      ],
    },
    {
      id: 'pm.consult.account',
      gist: 'Growing a client means doing the work visibly well: follow up after 3 and 6 months, widen your contacts and name adjacent problems.',
      title: 'Growing an account',
      pre: [
        {
          q: 'Where does most of an established independent consultant’s new work come from?',
          options: ['Existing clients and people they refer you to', 'Cold outreach to companies they have not worked for', 'Your own website, where new clients find you themselves', 'LinkedIn posts and other social media content'],
          answer: 'Existing clients and people they refer you to',
          why: 'You can’t try out a consultant beforehand, so a client prefers someone he has already seen at work. Or he asks a colleague he trusts. Your website or a post mainly helps if he has heard your name before.',
        },
      ],
      parts: [
        {
          id: 'source',
          title: 'Where new work comes from',
          teach: [
            'An account is a client organisation you work with over a longer time, across several projects and people. Growing an account is not selling: it is doing the work so well and so visibly that the next problem comes to you by itself.\n\nA second project at a client you know takes a few hours of talking. A new client can take months of conversations and proposals. That is why most established consultants get the bulk of their work from people who already know them.',
            'The other source is a referral: a client telling a colleague elsewhere “call her”. Those come from results people can repeat in one sentence, so give them that sentence: “cancellations from 14% to 9%”.\n\nWhat goes wrong: vanishing after the last invoice, or selling something in every meeting.',
          ],
          why: [
            'A client who already knows your work no longer has to guess whether you are good. That saves them searching and you selling, so the next project is cheaper for both sides.',
            'People only recommend what they can easily retell. A result in one sentence is so easy to pass on that it spreads by itself.',
          ],
          simpler: [
            'A baker you know you choose again without asking around. A new baker takes effort to find out about. A second project at a known client works like that: it takes a few hours of talking, a new client takes months of conversations.',
            'You recommend a restaurant with a sentence that sticks: the best pasta in town. A consultant is passed on in the same way: with a result in one sentence that a client can easily retell to a colleague.',
          ],
          ask: ['r4'],
        },
        {
          id: 'followup',
          title: 'Following up after the project',
          teach: [
            'Arrange follow-up when the project is done: a call after 3 months and a visit after 6. “How is the cancellation rate holding? Is anything slipping back?” No invoice, no pitch.\n\nIt protects the result, and it is often the moment when clients name the next problem: “Now the planning works, our warehouse is a mess.” You heard it first.',
          ],
          why: [
            'A result nobody maintains often slides back to the old habit. Looking in after a while protects the work, and the client notices it is about him and not about the invoice.',
          ],
          simpler: [
            'A gardener who comes back after planting to see whether everything has taken shows that they care about the garden. That is follow-up: checking that the result lasts, without an invoice. And often the owner then tells them what else they want.',
          ],
          ask: ['r1'],
        },
        {
          id: 'adjacent',
          title: 'Raising an adjacent problem',
          teach: [
            'An adjacent problem lies close to what you solved and was something you saw during the work, such as the maintenance backlog (waiting repairs) behind the line stops, or the poor data behind the planning problems. It is the honest route to more work.\n\nNote them, and raise them once, usually at the close-out, the last meeting in which you hand over the results: “Two things I saw outside our scope that you should know.” Then let the client decide whether he wants help, and from whom.',
          ],
          why: [
            'During the work you see things the client does not see from within their busyness. Naming them once at the close-out feels like a service, while pressing again and again feels like a sales pitch.',
          ],
          simpler: [
            'A plumber who fixes a broken tap and sees a pipe further on rusting says so once and lets you decide. That is not selling but helping. An adjacent problem works like that: seen during the work, mentioned once.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'broaden',
          title: 'Knowing more people',
          teach: [
            'Broaden the relationships. If you know only the sponsor, the client relationship ends when she changes jobs. Build real contact with two or three others: the controller who guards the figures, the line manager who must deliver the yield, the IT lead. Not with lunches, but by being useful to them in the project.\n\nAnd when someone you worked with moves to another company, congratulate them: your next client often comes from there.',
          ],
          why: [
            'A relationship with only the sponsor is as strong as her job. Each extra contact is a second thread that holds when the first snaps, and being useful in the project builds that thread.',
          ],
          simpler: [
            'A bridge on one pillar collapses when that pillar goes. With more pillars it stays up. A client relationship with several people is stronger than one with only the sponsor: if one person leaves, the other contacts still exist.',
          ],
          example: {
            kind: 'worked',
            text: 'In June Vantage closed a successful project at a food producer: changeover times (the time to convert a line to the next product) became 40% shorter. Since then, nothing; it is now October.\n\nYour sponsor, the operations manager, has just become plant director. During the project you saw that their maintenance is mostly reactive, repairing only when something breaks: about 60% of the maintenance hours go to breakdowns.\n\nCongratulate your sponsor, the new plant director, personally and ask her for a coffee, not a meeting. Start with the old result: “How are the changeovers holding?” If they have slipped, offer an hour of free help.\n\nThen, if the moment is right: “During the project I saw that about 60% of the maintenance hours go to breakdowns. Is that on your list?” Bring no proposal. If she is interested, propose a short diagnosis, like last time. And get to know the new operations manager.',
            split: 'Congratulate your',
          },
          ask: ['r2', 'r5'],
        },
      ],
      said: 'What you hear in projects: “Funny you should call. We were just talking about our warehouse.”',
      recall: [
        {
          q: 'You are improving the planning at a factory. You see that new people are poorly trained on the job, but that is outside your assignment and it is not urgent. When do you raise it?',
          options: ['Halfway through the project, so your assignment grows', 'Better not, because it soon looks like selling', 'At close-out, once, and the client decides', 'A few weeks after the end, in a sales meeting'],
          answer: 'At close-out, once, and the client decides',
          why: 'At close-out your result is there, so the client knows what you can do and it does not distract from the work. If you say nothing, he misses something useful. If you keep bringing it up, he thinks you are after a new assignment.',
        },
        {
          q: 'Your project at a client finished three months ago and the bill has been paid. You call the sponsor. What do you start with?',
          options: [
            'A new project that would suit him well',
            'The result: has it held or slipped back?',
            'A recommendation from him for your next client',
            'The hours you still helped after the project',
          ],
          answer: 'The result: has it held or slipped back?',
          why: 'An improvement often fades when nobody looks at it any more, and that is where you can help him first. In such a talk he often tells you by himself what is going on now. If you start about a new project, your call feels like selling.',
        },
        {
          q: 'Your only contact at a client is the sponsor. What is the biggest risk for the relationship with that client?',
          options: ['She mainly tells you what goes well in the project', 'She asks you more often to do something extra', 'She has too little time to answer your questions', 'She gets another job at a different company'],
          answer: 'She gets another job at a different company',
          why: 'If she leaves, nobody knows you and you start from zero again. That she is busy, asks for extra work or paints too rosy a picture is awkward, but you can talk to her about that. So make sure you also know her boss and the people on the floor, and that they see what the project delivers.',
        },
        {
          q: 'At the end of a project you want to point the client to an “adjacent problem”. What kind of problem is that?',
          hint: 'For each option, ask how you would have found out about it.',
          options: ['A problem near the one you solved, seen in the work', 'A problem you saw at the client’s closest competitor', 'Any new sales opportunity you spot at the client', 'A problem the client has already solved on its own'],
          answer: 'A problem near the one you solved, seen in the work',
          why: 'While you solved one problem, you saw the other with your own eyes. So you can say exactly where it is and what it costs. That makes it useful advice and not a sales pitch, even though a new assignment may come from it.',
        },
        {
          q: 'As an adviser you are looking for a new assignment. You can call an old, satisfied client or a company you do not know. What speaks for the old client? Select all that apply.',
          kind: 'all',
          options: ['A few talks can be enough to settle an assignment', 'He can no longer compare your proposal with others', 'He has seen how you work', 'A second assignment is usually bigger than the first', 'With an unknown company you are often busy for months'],
          answers: ['A few talks can be enough to settle an assignment', 'He has seen how you work', 'With an unknown company you are often busy for months'],
          why: 'An unknown company first has to learn who you are, and that takes talks and proposals. An old client already knows. He can still compare you with others, and a second assignment is not automatically bigger.',
        },
        {
          q: 'Last year you made line changeovers faster at a food plant. You also saw that machines often broke down unexpectedly. Your contact has just become plant director and you want to get back in touch. Put the steps in order.',
          kind: 'order',
          items: ['Congratulate her and ask her out for a coffee', 'Ask over that coffee whether changeovers are still fast', 'Then tell her about the machines that often broke down', 'Propose a short study if she recognises that problem'],
          why: 'First it is about her, then about what you achieved together. She notices that you care about the plant, and the new problem fits into the talk. If you start with a proposal, your congratulations sound like a sales pitch.',
        },
      ],
      situation: {
        scene: 'It is early December. You’re at a grid operator, closing a project that brought cancelled jobs down. The regional manager says: “Great work. We’ll be in touch if we need anything.”',
        ask: 'What do you say before you leave?',
        model: '“Thank you. I’d like to call you in three months to see how the cancellation figure is holding, no strings attached. And two things I noticed outside our scope: the hand-offs with the contractor and the quality of the outage data. Neither is urgent today, but they will limit what you get from this. Happy to talk them through whenever it suits you.”',
        rubric: ['Sets a concrete follow-up moment without a sales pitch', 'Names the adjacent problems once and briefly', 'Leaves the choice with the client'],
        pushback: {
          lines: [
            '“Honestly, we have no budget for anything new this year. So there’s nothing to talk about.”',
            '“I don’t like being sold to on the last day. Let’s keep it nice.”',
          ],
          model: '“Understood, and I’m not selling anything today. I’d just like to check in three months whether the cancellation figure holds. If it does, good. If it doesn’t, we talk about why. Can I put thirty minutes in your diary for early March?”',
          rubric: ['Acknowledges the budget and the wish not to be sold to', 'Makes clear his interest is in the result lasting', 'Proposes a specific, low-pressure follow-up with a date'],
        },
      },
      sayIt: 'Explain to a fellow freelancer in 60 seconds how you grow an account without selling.',
      terms: [
        {
          term: 'Account',
          def: 'A client organisation you work with over time, across several projects and people.',
        },
        {
          term: 'Follow-up',
          def: 'Unpaid contact after a project to check the result holds, without a pitch.',
        },
        {
          term: 'Adjacent problem',
          def: 'A problem close to the one you solved, which you saw while doing the work.',
        },
        {
          term: 'Close-out',
          def: 'The final meeting of a project, where results are handed over and next steps are named.',
        },
        {
          term: 'Referral',
          def: 'A client recommending you to someone else, often at another company.',
        },
      ],
    },
    {
      id: 'pm.consult.practice',
      gist: 'Build your practice on your real capacity, a narrow position, one-page cases and a network, and say no to the wrong work.',
      title: 'Building your own practice',
      pre: [
        {
          q: 'You are an independent consultant and work 200 days a year. About 30 to 40% of that goes on finding clients, admin and learning. You are setting your day rate. How many paid days do you count on?',
          options: ['About 160 to 180', 'About 190 to 200', 'About 120 to 140', 'About 60 to 80'],
          answer: 'About 120 to 140',
          why: 'Nobody pays for finding clients and admin, so 60 to 70% of the 200 days is left: 120 to 140. Those days have to earn your whole year. If you count on 160 days or more, you charge too little per day.',
        },
      ],
      parts: [
        {
          id: 'capacity',
          title: 'Work out your capacity',
          teach: [
            'First work out your capacity. After holidays, public holidays and sickness about 200 working days remain. Acquisition (finding new work), administration, writing and learning take 30 to 40%. That leaves 120 to 140 billable days, the days a client pays for: a utilisation (occupancy rate) of 60 to 70%.\n\nAt € 1,200 a day and 130 days your revenue is € 156k, before costs and tax. Count on less in the first years. It also means three or four clients at a time, not eight.',
          ],
          why: [
            'A day of acquisition, writing a proposal or learning earns nothing that day but is needed to keep work coming. So only part of your working days ends up on an invoice.',
          ],
          simpler: [
            'A taxi driver does not drive with a customer all day: they wait, fuels up and books rides. They earn only on the rides driven. A consultant also earns only on billable days, not on all working days.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'position',
          title: 'Choose who you are for',
          teach: [
            'Positioning is choosing who you are for: “I help grid operators and manufacturers turn their performance figures into steering that management acts on.”\n\nNarrow feels risky, but a narrow position is easier to remember and to pass on. A plant director does not remember “a consultant”; they remember “the one who got our cancellation rate down”.',
          ],
          why: [
            'People remember a sharp picture and forget a broad one. Whoever gives the client one sentence is passed on; whoever does everything remains a name without a face.',
          ],
          simpler: [
            'A restaurant known for one dish gets recommended, a restaurant that serves everything does not. A narrow position works like that: people know at once what to call you for, and pass it on.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'cases',
          title: 'A one-page case',
          teach: [
            'A case history is your strongest material. One page per case: the situation in numbers, what you did, the result in numbers, and a sentence from the client, with permission. “Cancellations from 14% to 9% in six months.”\n\nThree solid cases beat a website full of services. Collect the numbers and the permission at close-out; later is too late.',
          ],
          why: [
            'A before-and-after number persuades because it is not an opinion. A sentence from the client adds someone with no stake in your sales, and that makes it credible.',
          ],
          simpler: [
            'A renovator shows before-and-after photos, plus a message from the resident. You believe it at once, because you see it and because someone else says it. A one-page case is such a before-and-after photo in words.',
          ],
          ask: ['r2', 'c2'],
        },
        {
          id: 'network',
          title: 'Network and pipeline',
          teach: [
            'Build your network deliberately: former colleagues, clients who moved on, two or three partners who send work to you and you to them.\n\nThen watch your pipeline: the conversations and proposals that will become work. If your win rate, the share of your proposals that become work, is one in three and you need six projects a year, you need about 18 proposals. Track it monthly; if it drops, the empty months arrive about a quarter later.',
          ],
          why: [
            'What you put into the pipeline now only pays months later. A dip in proposals therefore shows in your diary only when it is already too late, which is why you count ahead.',
          ],
          simpler: [
            'A farmer who sows today harvests only months later. If they sow too little they notice only at harvest. Proposals are like that: what you write now gives work only later, so you must calculate well in advance.',
          ],
          ask: ['r1', 'c3'],
        },
        {
          id: 'no',
          title: 'Saying no to the wrong work',
          teach: [
            'Say no to the wrong work: outside your position, a sponsor who wants confirmation instead of change, or a price that only works if everything goes right. This is how: “I am not the strongest at this; I will recommend someone who is.”\n\nA wrong project costs not only the days but also the case you could have built in that time. A sharp question before you say yes: “Will this be a case I want to tell?”',
          ],
          why: [
            'A wrong project occupies days you could have spent on good work and yields no case that takes you further. Saying no therefore protects your position in the long run.',
          ],
          simpler: [
            'A shop that takes every product becomes a junk shop. Whoever says no to what does not fit keeps a clear name. A consultant thus protects their position and the room for work that helps them on.',
          ],
          example: {
            kind: 'worked',
            text: 'Your first year as Vantage. For the next six months you have booked 60 billable days, at two clients.\n\nA large engineering firm offers 100 days of subcontracting (work under their contract with the end client) at € 850 a day, for project administration on an IT migration over the coming year. A grid operator you would love to work for mentions a diagnosis in three months, maybe 15 days at € 1,200.\n\nWork it out. 100 days of subcontracting at € 850 is € 85,000 of steady income, but outside your position. With 60 days booked, 100 more make 160 within about a year: more than the 120 to 140 you can bill, with almost no room for the grid operator or acquisition and no time to build cases.\n\nNegotiate it down, for example two days a week for four months: about 35 days, € 29,750, which leaves room for the diagnosis. Or say no and go for the grid operator. If money is tight, the half deal is the honest middle. Decide on your position, not just on your diary.',
            split: 'Work it out',
          },
          ask: ['r4', 'r5'],
        },
      ],
      said: 'What you hear in projects: “So what is it exactly that you do?”',
      recall: [
        {
          q: 'You have 180 working days a year, and 35% of them go on finding work, admin and learning. Your day rate is €1,100. What revenue can you expect in a year?',
          options: ['€69,300', '€128,700', '€159,500', '€198,000'],
          answer: '€128,700',
          hint: 'Think about which of your days a client will actually pay for.',
          why: '65% of 180 days is 117 billable days, and 117 × €1,100 = €128,700. €198,000 bills all your days, €69,300 bills only the unpaid share and €159,500 takes off 35 days instead of 35%.',
        },
        {
          q: 'Two in every five of your proposals become work. You need 10 new projects this year. How many proposals should you plan to write?',
          options: ['14', '20', '25', '50'],
          answer: '25',
          hint: 'Picture a batch of five proposals and see what it brings in.',
          why: 'Five proposals bring two projects, so 10 projects need 25 proposals. 14 adds 40% on top of 10, 20 counts on one win in two and 50 on one win in five.',
        },
        {
          q: 'You write a case study: a short story about a finished project, to show new clients what you can do. What makes it strong?',
          options: [
            'A list of the services the practice offers',
            'Figures from before and after, what you did, and a client quote',
            'A detailed description of the process you ran for the client',
            'The client’s logo with a short word of praise underneath',
          ],
          answer: 'Figures from before and after, what you did, and a client quote',
          why: 'A reader who doesn’t know you wants to know whether you can really do it. Figures from before and after show the difference, and a client has no reason to make you look better. A list of services says only what you think of your own work.',
        },
        {
          q: 'You are starting out as an independent consultant. A colleague advises you to focus on one type of client and one type of problem. Why is that smart?',
          options: ['It means fewer clients, so less work to do', 'It makes it easy to switch fields later on', 'It lets you charge any price you like', 'People remember which problem to call you for'],
          answer: 'People remember which problem to call you for',
          why: 'If you say “I help grid operators with cancelled jobs”, people think of you as soon as someone mentions that problem. If you do everything, nobody remembers you. That matters, because much work comes through people who recommend you. It does not by itself bring a high price.',
        },
        {
          q: 'A client wants to hire you. In which cases had you better say no? Select all that apply.',
          kind: 'all',
          options: ['The work does not fit what you focus on', 'The client is big and has a well-known name', 'The client wants to be proved right, not to change', 'The price only works if everything goes well'],
          answers: ['The work does not fit what you focus on', 'The client wants to be proved right, not to change', 'The price only works if everything goes well'],
          why: 'Work outside your field takes you longer and turns out worse. A client who only wants to be proved right does nothing with your advice. And if the price only works without setbacks, you end up paying. A famous name looks good but says nothing about the assignment.',
        },
        {
          q: 'You work alone, as a consultant. You already have 60 paid days booked this year. Now an engineering firm offers you another 100, as a subcontractor. Where will you probably get stuck?',
          options: [
            'On the law: a subcontractor may not have clients of their own',
            'On your money: a subcontractor is not paid until the end',
            'On the rest of your work: finding clients takes days too',
            'On the calendar: 160 working days do not fit in one year',
          ],
          answer: 'On the rest of your work: finding clients takes days too',
          why: 'A year does hold 160 working days, but on your own you can often bill 120 to 140. The rest goes to finding clients, administration and learning. That now moves to your evenings, and next year you have no new client. So ask whether fewer days would also do.',
        },
      ],
      practice: [
        {
          q: 'A colleague says he bills 200 days a year, because that is how much he works. What does he miss in his sum?',
          options: [
            'Public holidays and holidays do not count as working days',
            'He cannot bill for finding clients and doing paperwork',
            'A freelancer puts in more days than an employee',
            'His day rate is too low for 200 days',
          ],
          answer: 'He cannot bill for finding clients and doing paperwork',
          why: 'A talk with a new client, a proposal, the bookkeeping and learning take working days too, but you can’t send a bill for them. Together that is easily 30 to 40%. If he counts on 200 paid days, he sets his rate too low.',
        },
        {
          q: 'You start as an independent consultant. You want people to remember, after a short talk, what they can call you for. Which sentence about yourself works best then?',
          options: [
            'I help grid operators have fewer of their jobs cancelled',
            'I help industrial companies to work more efficiently',
            'I am building a broad practice in performance management',
            'I am a consultant and can help many clients',
          ],
          answer: 'I help grid operators have fewer of their jobs cancelled',
          why: 'You hear who he works for and which problem he solves. Anyone who later talks to a grid operator with cancelled jobs will think of him. A great many consultants say “work more efficiently”, so that does not stick. Choosing one kind of client and one problem like this is called your positioning.',
        },
        {
          q: 'You put a finished project on one page, to show new clients what you can do. Put the parts in the order in which a reader follows the story best.',
          kind: 'order',
          items: ['How it was at first, in numbers', 'What you did', 'The result in numbers', 'A sentence from the client, with permission'],
          why: 'Without the figures from before, the reader does not know how bad it was, and the result means nothing to him. What you did comes in between, so he sees how one led to the other. At the end the client confirms that it is true.',
        },
        {
          q: 'This month you have fewer proposals out and you win fewer of them too. Clients often take weeks to decide, and then the project still has to be planned. When do you notice the dip in your diary?',
          options: ['You do not notice; one weaker month has no effect', 'About a quarter later, when no new project starts', 'At once, the next day, because a proposal is immediate work', 'Once you have enough proposals out again, not before'],
          answer: 'About a quarter later, when no new project starts',
          why: 'You are still working on assignments you won earlier. The proposals you are missing now would have brought work only in a few months. So look for clients when your diary is full too. Once it is empty, it takes months again before anything starts.',
        },
      ],
      situation: {
        scene: 'You’re at a networking event for manufacturers. A plant manager asks: “And what does Vantage do?”',
        ask: 'What do you say?',
        model: '“I help manufacturers and grid operators turn their performance numbers into steering. At a grid operator, for example, we brought cancelled jobs down from 14% to 9% in six months. What are you working on at your plant this year?” Then I listen, and if there’s a fit, I ask whether I may call him next week.',
        rubric: ['Positions Vantage in one sentence with a clear audience', 'Gives one concrete result with numbers', 'Turns quickly to the other person’s problem'],
        pushback: {
          lines: [
            '“Performance management, everybody says that. We had a big firm in last year and nothing changed.”',
            '“And how old are you? Why would I trust my plant to a small firm?”',
          ],
          model: '“Fair; plenty of projects leave nothing behind. We work on the floor with your own people, and we stay until your team runs its performance review without us. Pick one line where the numbers keep slipping; after half a day there I’ll tell you honestly whether we can help.”',
          rubric: ['Responds calmly to his scepticism', 'Says in plain, concrete words what Vantage does', 'Proposes a small, concrete next step'],
        },
      },
      sayIt: 'Explain to a friend in 60 seconds why a consultant with 130 billable days a year should still say no to work.',
      terms: [
        {
          term: 'Billable days',
          def: 'The days a client pays for, usually 120–140 a year for an independent.',
        },
        {
          term: 'Utilisation',
          def: 'Billable days as a share of available working days, often 60–70% for an independent.',
        },
        {
          term: 'Positioning',
          def: 'A clear choice of which clients and problems you are for.',
        },
        {
          term: 'Case history',
          def: 'A one-page story of a project with numbers before and after, used with permission.',
        },
        {
          term: 'Pipeline',
          def: 'The conversations and proposals that will become your work in the coming months.',
        },
        {
          term: 'Win rate',
          def: 'The share of your proposals that turn into work, such as one in three.',
        },
      ],
    },
    {
      id: 'pm.consult.thought',
      gist: 'Thought leadership is a clear point of view, built on your own anonymised cases and budgeted as time; measure it by conversations.',
      title: 'Thought leadership: known for a point of view',
      pre: [
        {
          q: 'With thought leadership, clients know you for how you think about your field. You write a short post for that. What does the post need to work that way?',
          hint: 'Think of a consultant you would quote. What made you remember them?',
          options: ['Many likes and comments in the first hour', 'A summary of a popular book or a trend', 'A place on a well-known business site', 'A point of view that clients could dispute'],
          answer: 'A point of view that clients could dispute',
          why: 'A point of view shows how you think, and people who disagree talk about it. Anyone can write a summary, so nobody remembers that it was yours. Likes tell you it was read, not why they would call you.',
        },
      ],
      parts: [
        {
          id: 'pov',
          title: 'A view people can argue with',
          teach: [
            'Thought leadership means sharing a clear, usable point of view on a problem your clients have, so that they think of you before they need you. A point of view says something people can disagree with.\n\n“Performance management is important” is not one. “Most OEE dashboards fail because nobody owns the weekly conversation, not because of the data” is. (OEE is the share of planned time that a machine makes good pieces at full speed.)',
          ],
          why: [
            'A point of view forces the reader to choose: yes or no. Only then does it stick and a conversation start. A general truth provokes no reaction, so it is forgotten at once.',
          ],
          simpler: [
            'A reviewer who says a film was nice enough does not stick. One who says the second half ruins the film gets reactions. A point of view is a claim someone can argue against.',
          ],
          ask: ['r4'],
        },
        {
          id: 'build',
          title: 'Give away, build on cases',
          teach: [
            'Forms, from small to large: a short article a month; a talk at an industry meeting; a breakfast session for clients; a small benchmark study (a comparison between companies), for example five questions to twenty planners about how they handle cancellations.\n\nMany consultants, following authors on consulting firms such as David Maister, recommend generosity: give your ideas away. People hire you to apply them, not to hear them.',
            'Build every piece on your own cases, anonymised and with permission. With three cases you write about what you saw in those cases and where it may not hold. Do not sell a grand theory.\n\nThat is also the difference with a case: it proves a result. Thought leadership explains a pattern.',
          ],
          why: [
            'Someone who shares their ideas shows how they think, which is exactly what a client wants to know before hiring anyone. The execution in their own company they cannot do themselves anyway.',
            'Your own cases are the only thing you have real evidence for. About what you saw yourself you speak honestly, while a grand theory promises more than three cases can carry.',
          ],
          simpler: [
            'A chef who shares their recipes gets guests who want to eat at their place. The recipe itself does not make a dinner. Free ideas attract clients who want you there to make them work in their own kitchen.',
            'A traveller who writes about the three countries where they lived is credible. A traveller who describes the whole world is not. Build on what you saw yourself, and say where it may not hold.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'cost',
          title: 'It costs time: budget and measure',
          teach: [
            'It costs time. Writing and speaking come out of the 30 to 40% non-billable time, next to acquisition and administration. Budget it: two days a month is 24 days a year, about an eighth of your working days.\n\nMeasure conversations, not likes: clients who mention a piece, invitations to speak, calls that start with “I read your article”. It can take a year before that grows.',
          ],
          why: [
            'Building attention works like saving: it pays off only when people see you more often. Likes say little about who might hire you, a call from a client says it works.',
          ],
          simpler: [
            'A baker who hands out samples every Saturday sees more customers only after months. Counting how many people took a sample says little. How many new customers come says a lot. So measure conversations, not clicks.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'case',
          title: 'Common mistakes and a plan',
          teach: [
            'Where people differ: one says every independent should be visible online weekly; another finds one strong piece a quarter, shared personally with twenty clients, works better.\n\nCommon mistakes: reheated trends, posting about yourself instead of about the client’s problem, and stopping after three months. A sharp question before you publish: “Would a plant manager forward this to a colleague?”',
          ],
          why: [
            'A story gets forwarded when it says something useful about the reader’s problem. Whoever writes about themselves or reheats a trend gives nobody a reason to forward it.',
          ],
          simpler: [
            'A neighbour who keeps talking about themselves is not invited. Someone who gives handy tips is. An article is for the reader: a tip they can pass on to a colleague, without it being about the writer.',
          ],
          example: {
            kind: 'faded',
            text: 'Vantage, year 2. You have three solid cases: cancelled jobs at two grid operators, and changeovers at a food factory. Outside those clients few people know your name. A trade magazine for grid operators takes guest articles, and in spring there is an industry meeting.\n\nYou can spend about two days a month on it.',
            ask: 'What would you plan for the next six months?',
            reveal: 'Choose one point of view from your cases: “Cancelled jobs are a readiness problem, not a planning problem: the job is released before materials and permits are confirmed.”\n\nPlan: every month an article that builds on it, each with one anonymised example. In month 3 a guest article in the trade magazine. Offer a 20-minute talk for the spring meeting. A small benchmark: five questions to ten planners at different grid operators, with the results shared with everyone who took part.\n\nMeasure conversations, not clicks: aim for three new conversations with planning managers in month 6.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What you hear in projects: “I read your piece on cancelled jobs. That’s exactly us.”',
      recall: [
        {
          q: 'You want clients to know you for your ideas about your field. So you are going to write articles. Where do you get the stories and points of view?',
          options: ['From popular management books, told in your own words', 'From your own projects, without names and with permission', 'From what large firms write in their publications', 'From a firm’s well-known model, with your name on it'],
          answer: 'From your own projects, without names and with permission',
          why: 'Nobody else can tell what you went through yourself, and you can answer questions about it. Anyone can summarise a book or a known model. Do ask your client for permission and leave out the name, or the article costs you his trust.',
        },
        {
          q: 'You work part-time: 150 working days a year. You spend 2.5 days a month on writing and speaking. What share of your working days is that?',
          options: ['15%', '20%', '25%', '30%'],
          answer: '20%',
          hint: 'First see how much time this adds up to over a whole year.',
          why: '2.5 × 12 = 30 days, and 30 / 150 = 20%. 15% assumes 200 working days, 25% divides by the 120 days that remain and 30% reads the days as a percentage.',
        },
        {
          q: 'You write articles about your field for half a year. How do you best measure whether it works for your practice?',
          kind: 'best',
          options: ['Clients who bring up your articles of their own accord', 'How many new followers you gain in a month', 'How often you are asked to speak at industry meetings', 'How long clients stay on your website to read your articles'],
          answer: 'Clients who bring up your articles of their own accord',
          close: 'How often you are asked to speak at industry meetings',
          why: 'You want to know whether it helps your practice, and work comes from clients. Whoever brings up your article unprompted is already talking with you. Invitations to speak show that peers know you; that is the best measure when you mainly want to be known in your field.',
        },
        {
          q: 'You have finished three projects at small factories and are writing an article about them. What can you honestly claim in it?',
          options: ['That your approach works well at small factories', 'That companies reach their goal more often with your approach', 'What you saw there, and where it may not hold', 'What a factory that starts like this can expect'],
          answer: 'What you saw there, and where it may not hold',
          why: 'Three projects show what happened there, not how it goes at small factories in general. So add what was special about those three. If you promise more, a reader only needs to know one other example and he no longer believes the rest either.',
        },
        {
          q: 'You are looking for an opening line for an article. You want a point of view that clients could disagree with. Which lines are suitable? Select all that apply.',
          kind: 'all',
          options: [
            '“Performance management is important.”',
            '“Most dashboards fail because nobody discusses the figures every week.”',
            '“Jobs are cancelled because of poor preparation, not because of poor planning.”',
            '“Good listening is important in consulting work.”',
          ],
          answers: [
            '“Most dashboards fail because nobody discusses the figures every week.”',
            '“Jobs are cancelled because of poor preparation, not because of poor planning.”',
          ],
          why: 'The two suitable lines point to one cause. A client can say “for us it was something else”, and then you have a conversation. Everyone agrees that good listening matters. There is nothing to say about it, so nobody remembers it.',
        },
        {
          q: 'You are an independent adviser with three strong projects behind you, but few people know you. You make a six-month plan to become better known among grid operators. What goes into it? Select all that apply.',
          kind: 'all',
          options: [
            'A monthly article around one point of view, with an anonymised example',
            'Judge success by the number of likes per article',
            'A guest article in the trade magazine in month 3',
            'Write a general theory of performance management',
            'Judge success by new conversations with planning managers',
          ],
          answers: [
            'A monthly article around one point of view, with an anonymised example',
            'A guest article in the trade magazine in month 3',
            'Judge success by new conversations with planning managers',
          ],
          why: 'Articles on one subject with an example show what you can do, and in the trade journal the right people read you. You see whether it works from talks with planning managers, because they hand out the work. A like can come from anyone, and a general theory makes nobody think of you.',
        },
      ],
      situation: {
        scene: 'The editor of a trade magazine for manufacturers calls: “Could you write us a piece on the ten big Industry 4.0 trends?”',
        ask: 'What do you say?',
        model: '“Thanks for asking. Ten trends is a piece anyone could write. I’d rather write about one thing I’ve seen at three plants: why performance dashboards go unread, and what made the difference where they didn’t. It’s more specific, and your readers can use it on Monday. Would that work for you?”',
        rubric: ['Welcomes the invitation', 'Proposes a specific point of view from his own cases', 'Makes the value for the readers clear'],
        pushback: {
          lines: [
            '“Trend pieces get the most clicks. That’s what our readers want.”',
            '“You’re quite young to be telling plant managers what they do wrong.”',
          ],
          model: '“I understand clicks matter. Can I offer a title that has both: ‘The trend nobody talks about: dashboards nobody reads’? And I won’t tell them what they do wrong; I’ll show what I saw at three plants, with numbers, and let them judge.”',
          rubric: ['Takes the editor’s goal seriously', 'Finds a way to keep his point of view', 'Answers the doubt about his age with evidence, not defence'],
        },
      },
      sayIt: 'Explain to a fellow freelancer in 60 seconds the difference between posting and thought leadership.',
      terms: [
        {
          term: 'Thought leadership',
          def: 'Sharing a clear, useful point of view on a client problem, so clients think of you first.',
        },
        {
          term: 'Point of view',
          def: 'A claim about a problem that people could disagree with.',
        },
        {
          term: 'Benchmark study',
          def: 'A small survey that compares how several organisations handle the same issue.',
        },
        {
          term: 'Generosity',
          def: 'Simply publishing all you know, because clients will still hire you to apply it.',
        },
      ],
    },
    {
      id: 'pm.consult.scale',
      gist: 'Work that becomes familiar drifts from brains to procedure work; leverage gives margin, but watch client concentration and false self-employment.',
      title: 'Beyond yourself: leverage and the rules for independents',
      pre: [
        {
          q: 'David Maister sorts consulting work by what the client buys. You have made the same stock analysis twenty times. With your checklist a junior can now do it too. A new client orders one. Which kind of work is that?',
          options: ['Brains work: the client buys a new idea', 'Grey-hair work: the client buys your judgement', 'Procedure work: the client buys a smooth job', 'Custom work: the client buys his own solution'],
          answer: 'Procedure work: the client buys a smooth job',
          why: 'You have a lot of experience, but it is not needed here: a junior can do it too. So the client pays for doing it quickly and neatly. More firms can do this, and that pushes the price down. With grey-hair work he pays for your judgement in a difficult case. Custom work is not one of Maister’s kinds.',
        },
      ],
      parts: [
        {
          id: 'maister',
          title: 'Maister’s three kinds of work',
          teach: [
            'David Maister (Managing the Professional Service Firm, 1993) divides work into three kinds. Brains work: new, complex problems, high rates, few people. Grey-hair work: problems you have seen before at other clients, so this client pays for your experience. Procedure work: known, repeatable problems where the client buys efficiency.\n\nAs a kind of work becomes better known, it shifts from brains to procedure work, and prices fall.',
          ],
          why: [
            'What is new almost nobody can do, so it costs a lot. As more firms know it, the client can compare and the cheapest wins, so the price falls.',
          ],
          simpler: [
            'A new gadget is expensive because almost nobody can make it. As soon as many shops sell it, the price falls. Consulting work goes the same way: first new and expensive, later known and cheaper, and then routine takes its place.',
          ],
          model: { id: 'pm.consult.scale.maister', after: 0 },
          ask: ['r3', 'r4'],
        },
        {
          id: 'leverage',
          title: 'Leverage and what you keep',
          teach: [
            'Leverage is how much work you deliver through others: at large firms the number of juniors per partner. Procedure work lends itself well to leverage, brains work hardly.\n\nFor a one-person firm leverage means: associates, other freelancers working under your contract; a fixed product, such as a three-week diagnosis; or tools that save hours. With an associate you might charge € 1,150 a day, pay € 900 and keep € 250 for acquisition, quality and the risk you carry.',
          ],
          why: [
            'An associate delivers work you do not have to do yourself, at a lower rate than yours. The difference is your margin for the client contact, the quality and the risk.',
          ],
          simpler: [
            'A hairdresser who hires an employee keeps part of what that employee earns for the chair, the customers and the quality. That difference is not profit for nothing but the price of being responsible for someone else’s work.',
          ],
          model: { id: 'pm.consult.scale.leverage', after: 0 },
          ask: ['r0'],
        },
        {
          id: 'concentration',
          title: 'Too dependent on one client',
          teach: [
            'Client concentration is the share of your revenue that comes from your largest client. Many consultants use the rule of thumb that one client above about a third, and certainly above half, is a risk: if you lose them it hurts, and saying no to them becomes hard, which costs your independence.\n\nIt is a rule of thumb, not a law. Track it every quarter.',
          ],
          why: [
            'Someone whose income depends on one client can say no only at a price they cannot afford. So they go along sooner, even when the advice does not improve.',
          ],
          simpler: [
            'A shop that gets half its revenue from one big buyer does everything to keep them happy, even when they become unreasonable. So your freedom to say no depends on how big your largest client is.',
          ],
          ask: ['r1'],
        },
        {
          id: 'fake',
          title: 'False self-employment',
          teach: [
            'In the Netherlands there is a second risk: false self-employment, working as a freelancer while the relationship resembles employment. Signals: working long for one client, under their direction, embedded in their team.\n\nThe tax authority enforces these rules (under the DBA Act) again since 1 January 2025, with fines coming back step by step, and many clients now limit how long they hire the same freelancer. Check the current rules with a tax adviser; they keep changing.',
          ],
          why: [
            'The rules look at how the relationship is in practice, not at what the contract says. Someone who works long, under direction and embedded looks like an employee, even if he sends an invoice.',
          ],
          simpler: [
            'A duck is a duck, even if you call it a chicken. Someone working for years in a fixed place under the direction of the client behaves like an employee, even with their own company. Practice counts, not the name on the contract.',
          ],
          ask: ['r2'],
        },
        {
          id: 'choice',
          title: 'Solo or a small firm',
          teach: [
            'The choice: stay solo with brains and grey-hair work at a high rate, or build a small firm with associates and procedure work at a lower rate and more volume. Both work; mixing without choosing usually does not.\n\nWhere people differ: one says a freelancer should never take on associates, because quality is your name; another sees it as the only way to grow. A sharp question: “Which part of my work could someone else do just as well?”',
          ],
          why: [
            'A high rate suits few, experienced people; low rates require volume and a fixed way of working. Those are two different organisations, so being both at once gets in your way.',
          ],
          simpler: [
            'A three-star restaurant has few tables and high prices, a snack bar turns over volume at low prices. A mix rarely works, because the kitchen, the staff and the way of working differ. So you choose a side.',
          ],
          example: {
            kind: 'faded',
            text: 'Vantage, year 3. Revenue is € 170k, of which € 95k from one grid operator, where you have worked four days a week in the planning team for 14 months. You have a desk there and join their stand-ups.\n\nA food producer wants a three-week diagnosis, but you have no room. The grid operator offers another year on the same terms.',
            ask: 'What do you weigh up, and what do you do?',
            reveal: 'Concentration: € 95k of € 170k is about 56%, above half. Saying no to that client is now hard, and the pattern, long, four days, embedded, under their direction, is exactly what the rules on false self-employment look at.\n\nOptions: go back to two or three days with a clear deliverable instead of a place in the team; hand the routine planning support, by now procedure work, to an associate under your contract; set the diagnosis up as a fixed product, so you can sell it to the food producer in the freed-up days.\n\nTalk to a tax adviser before you sign another year.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What you hear in projects: “You’re practically part of the team. Why not just stay another year?”',
      recall: [
        {
          q: 'You hire another consultant for a job. The client pays you €1,050 a day for him, and you pay him €820 a day. He works 35 days on the job. How much is left for you in total?',
          options: ['€230', '€8,050', '€28,700', '€36,750'],
          answer: '€8,050',
          hint: 'Ask what stays with you, and over how long.',
          why: '€1,050 − €820 = €230 a day, times 35 days = €8,050. €230 is one day only, €28,700 goes to the hired consultant and €36,750 is what the client pays.',
        },
        {
          q: 'One client provides 60% of your revenue. Why is such high client concentration more than a revenue risk?',
          options: [
            'Other clients drop away because you have no time left for them',
            'Your clients notice that you value one client above them',
            'You get less insight into what other clients need',
            'It makes saying no to that client much harder',
          ],
          answer: 'It makes saying no to that client much harder',
          why: 'If you say no and this client stops, you lose more than half your income. You know that too when you have to bring bad news or want to refuse a request. Your advice becomes more careful, while the client wants to buy an honest opinion.',
        },
        {
          q: 'In false self-employment you are a business owner on paper, but an employee in practice. With which assignment is that risk biggest?',
          hint: 'Think of what separates running a business from having a job.',
          options: ['One year at one client, where the team leader hands you your tasks', 'Two years for one client, with a price per result', 'Three clients at once, with fixed days at their offices', 'One year in the office of one client, with your own people'],
          answer: 'One year at one client, where the team leader hands you your tasks',
          why: 'If a team leader at the client hands you your tasks, that person is in fact your boss. Working long for one client is a signal too, but with a price per result or your own people you decide how the work is done. The rules keep changing, so check with a tax adviser.',
        },
        {
          q: 'David Maister separates brains work (new) from procedure work (routine). More and more firms offer the same analysis and clients know it well. What usually happens to that work and its price?',
          options: ['It moves from procedure towards brains, and prices rise', 'It moves from brains towards procedure, and prices fall', 'It stays brains work for as long as clients pay', 'It then mainly stays with large firms'],
          answer: 'It moves from brains towards procedure, and prices fall',
          why: 'Once many people know the steps, the client no longer has to pay for new ideas. He then compares firms on price and speed. To stay expensive you have to find something new, because clients do not pay extra for long for what is on sale everywhere.',
        },
        {
          q: 'An advisory firm earns money in different ways. Which description goes with which term?',
          kind: 'match',
          pairs: [
            ['Brains work', 'New, complex problems, high rates'],
            ['Grey-hair work', 'Problems the firm has seen before; the client pays for that experience'],
            ['Procedure work', 'Known, repeatable problems; the client buys efficiency'],
            ['Leverage', 'Delivering work through others, such as associates'],
          ],
          why: 'The difference sets your price. For something new a client pays a lot, because hardly anyone can do it. For fixed steps he compares on price. Experience sits in between: you recognise the problem from before. If you let others do the work, you earn on their days too.',
        },
        {
          q: 'Of your €170,000 turnover, €95,000 comes from one grid operator. You have worked there four days a week in the planning team for 14 months, with your own desk. It offers you another year. What do you weigh up? Select all that apply.',
          kind: 'all',
          options: [
            'That one client is about 56% of your turnover, more than half',
            'Working this way looks like a job, while you run a business',
            'One large client is safe, so signing another year is a given',
            'A hired colleague can do the routine work, which frees days for you',
            'On days you free up, you can sell a short study to other clients',
          ],
          answers: [
            'That one client is about 56% of your turnover, more than half',
            'Working this way looks like a job, while you run a business',
            'A hired colleague can do the routine work, which frees days for you',
            'On days you free up, you can sell a short study to other clients',
          ],
          why: 'If this client stops, you lose more than half your turnover at a stroke. And someone who is that much part of the team looks employed. If a colleague does the routine work, you get time for other clients. One large client feels safe, but makes it hard to say no.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. The planning manager says: “We’d like to extend you another year, four days a week. You’re basically part of the team now.”',
        ask: 'What do you say?',
        model: '“Thank you, that means a lot. I’d like to keep helping, but not as part of the team: that’s not good for you or for me. What if we agree on a clear result for the next six months, two days a week, and I bring in an associate for the routine planning support? Then your team builds its own capability as well.”',
        rubric: ['Thanks him and shows he wants to keep helping', 'Explains why being part of the team is a problem', 'Proposes a defined result, fewer days and an associate'],
        pushback: {
          lines: ['“We don’t want a stranger. We want you.”', '“Fewer days means we lose momentum. Why change what works?”'],
          model: '“I understand; trust takes time. I’d introduce the associate myself and stay responsible for the result. And what works now depends on me being here four days; I’d rather it worked without me. Let’s plan the next six months so your planners take over step by step.”',
          rubric: ['Acknowledges the value of the relationship', 'Keeps responsibility for quality', 'Links the change to the client’s own capability'],
        },
      },
      sayIt: 'Explain to a friend in 60 seconds why being too important to one client is a risk for an independent consultant.',
      terms: [
        {
          term: 'Brains work',
          def: 'New, complex problems where the client pays for fresh thinking (Maister).',
        },
        {
          term: 'Grey-hair work',
          def: 'Problems the firm has solved before at other clients, where the client pays for experience (Maister).',
        },
        {
          term: 'Procedure work',
          def: 'Known, repeatable problems where the client buys efficiency (Maister).',
        },
        {
          term: 'Leverage',
          def: 'How much work you deliver through others, such as juniors or associates.',
        },
        {
          term: 'Client concentration',
          def: 'The share of your revenue that comes from your biggest client.',
        },
        {
          term: 'False self-employment',
          def: 'Working as an independent while the relationship looks like employment.',
        },
      ],
    },
  ],
};
