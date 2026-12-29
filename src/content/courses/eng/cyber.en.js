// eng.cyber (EN): Cybersecurity, in 4 topics × 4 levels: the basics, OT security with IEC 62443, the rules (NIS2 and the Dutch Cybersecurity Act) and incident response.
export default {
  "lessons": [
    {
      "id": "eng.cyber.cia",
      "gist": "Security protects confidentiality, integrity and availability; in the plant, availability and safety come first, with integrity right behind.",
      "title": "Confidentiality, integrity and availability",
      "pre": [
        {
          "q": "Someone quietly changes the temperature setting of an injection moulding machine from 230 to 260 °C. Nothing leaks and the machine keeps running. What has mainly been hit?",
          "options": [
            "Integrity: the setting is no longer correct",
            "The availability of the machine for production",
            "The confidentiality of the machine’s process data",
            "Nothing, as long as the machine keeps producing"
          ],
          "answer": "Integrity: the setting is no longer correct",
          "why": "Integrity means data and settings are correct and have not been changed unnoticed. The machine still runs, but may now make scrap, or worse."
        }
      ],
      "parts": [
        {
          "id": "triad",
          "title": "Three properties",
          "teach": [
            "Security is about three things, together the CIA triad. Confidentiality: only those allowed can see it, such as recipes, drawings and customer prices. Integrity: data and settings are correct and have not been changed unnoticed, such as a PLC program (the software that controls a machine) or a recipe. Availability: systems work when you need them, such as the MES (the system that tracks orders on the shop floor) and the line itself."
          ],
          "why": [
            "A system can fail in three different ways: others see what they should not, the content is changed, or it stops working. Each way needs a different defence, so security keeps them apart."
          ],
          "simpler": [
            "Think of a diary on your desk. Confidentiality means only you may read it. Integrity means nobody has secretly rewritten a page. Availability means the diary is there and opens when you want to write in it. A diary can fail in each of those ways."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "priority",
          "model": { "id": "eng.cyber.cia.priority", "after": 0 },
          "title": "What counts in a plant",
          "teach": [
            "In the office, confidentiality often comes first. In the plant, availability and safety come first, with integrity close behind: a stopped or wrongly controlled machine costs output and sometimes safety. That is why the OT network (the separate network for machines and their controls, operational technology) is kept apart from the office network.\n\nRansomware (software that encrypts files for a ransom) hits availability. A tampered recipe hits integrity. Leaked drawings hit confidentiality."
          ],
          "why": [
            "In an office a leak mostly costs reputation, so secrecy leads. In a plant, stopped or wrongly steered machines cost output at once and can hurt people, so working and correct come first."
          ],
          "simpler": [
            "Think of a concert hall during the show. Whether the ticket price list stays secret hardly matters then. What counts is that the lights stay on and the scenery is fixed firmly. A plant works the same way: running and being correct come before secrecy."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "words",
          "title": "Threat, weak spot, risk",
          "teach": [
            "Three words security people use all the time. A threat is who or what can do harm: a criminal group with ransomware, but also a power cut. A vulnerability is a weak spot the threat can get through: a server without updates, a shared password. Risk is the chance that it goes wrong times the damage if it does.\n\nWithout a vulnerability a threat does not get in; that is why so much security work is about closing weak spots."
          ],
          "why": [
            "Harm needs both a source and a way in. If the weak spot is closed, the threat has nothing to use, so closing weak spots lowers risk. Risk weighs how likely a hit is against what it costs."
          ],
          "simpler": [
            "Think of a tent in the rain. The rain is the threat: it falls whether you like it or not. A tear in the canvas is the weak spot. The soaked sleeping bag is the damage. Sew up the tear and the same rain does hardly any harm."
          ],
          "ask": [
            "r2",
            "r5"
          ]
        },
        {
          "id": "expected",
          "title": "Risk as an amount",
          "teach": [
            "You can calculate with risk. Say the chance of a ransomware attack that stops the plant is 10% per year, and the damage is then €2 million. The expected loss is €200,000 per year. A measure costing €50,000 per year that halves that chance is worth the money.\n\nPeople are almost always involved: according to Verizon’s 2025 data breach report, about 60% of the breaches studied involved a human action, such as a click or a mistake."
          ],
          "why": [
            "Multiplying chance and damage turns a vague worry into an amount per year that you can set next to the price of a measure. People are almost always in the route, because they click, type and configure."
          ],
          "simpler": [
            "Think of hail cover for an orchard. The grower asks how likely a hailstorm is and what the ruined harvest would cost. A rare storm that ruins a lot and a frequent one that ruins little can come to the same amount. A hail net pays off when the loss it prevents each year is larger than what it costs."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "plan",
          "title": "The right first step",
          "teach": [
            "Typical mistake: seeing security as secrecy only, so antivirus and encryption, while what stops the plant is an availability problem.\n\nSharp question for management: “Which three systems stop the line within an hour if they fail, and what does an hour of downtime cost?” A sensible plan follows this order: name those systems, price an hour of downtime, guess the chance honestly, and only then choose measures."
          ],
          "why": [
            "A plan built around secrecy defends the wrong thing when the real loss is a line standing still. Asking which systems stop the line within an hour points security at what really costs money."
          ],
          "simpler": [
            "Think of a beekeeper who puts all the effort into a fence against thieves, while the bees mostly die of heat in summer. The effort goes to the wrong danger. Find out what really threatens the hive and protect that."
          ],
          "example": {
            "kind": "worked",
            "text": "At a dairy plant, three things happen in one month. A: an employee accidentally emails the customer price list to a competitor. B: ransomware encrypts the planning server, and the filling line waits for orders. C: someone changes the pasteurisation temperature in the recipe.\n\nStep 1: A hits confidentiality, B availability, C integrity. Step 2: the effects: A costs margin, B costs hours of output, C can produce unsafe product. Step 3: C weighs most, because it touches food safety and shows up late. So that is where you want checks on changes."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What the security manager says: “Secret recipes are nice, but what really hurts us is a line standing still for three days.”",
      "recall": [
        {
          "q": "Ransomware encrypts the production system (MES), and nobody can report orders as finished any more. Which property of information security is mainly hit?",
          "options": [
            "The confidentiality of the order data in the MES",
            "The availability of data and systems",
            "The integrity of the recipes in the machines",
            "The safety of the operators on the line"
          ],
          "answer": "The availability of data and systems",
          "why": "The data is still there, but nobody can get at it, and so the work stops. That is availability. Confidentiality is hit if someone can read the orders, integrity if someone changes them unnoticed. In a plant standing still is often what costs most, so talks about security usually start there."
        },
        {
          "q": "A supplier offers a monitoring service against hackers. The yearly price is far below the damage of one big attack. A colleague says: “Then it pays for itself.” What do you answer?",
          "options": [
            "Right, because one attack costs far more than the service",
            "Right, because with that service no attack will come",
            "That depends on how much damage a year the service saves",
            "You will know once there has been an attack"
          ],
          "answer": "That depends on how much damage a year the service saves",
          "hint": "What is different about the plant’s risk once the service is running?",
          "why": "Compare the price with what the service takes off the expected loss: the chance times the damage per year. If the service changes little about the chance or the damage, it costs more than it brings, however expensive one attack is."
        },
        {
          "q": "A server in the plant has a known flaw that has not been fixed for two years. What do you call that flaw?",
          "options": [
            "A threat, because it can do harm",
            "A risk, because it costs money",
            "A vulnerability: a weak spot",
            "An incident, because something is already wrong"
          ],
          "answer": "A vulnerability: a weak spot",
          "why": "Compare it with a door that will not lock. The door is the vulnerability, the burglar is the threat. The risk is how likely he is to come and what that would cost. It is only an incident once someone has really been inside. Here only the door is open."
        },
        {
          "q": "Security is about secrecy, correctness (integrity) and availability. Why does integrity often rank next to availability at the top in the technology of the shop floor (OT)?",
          "options": [
            "Because confidentiality stops mattering in OT once the OT network is separate",
            "Because integrity is the easiest to measure with the monitoring already there",
            "Because the law prescribes integrity checks on OT systems",
            "Because a wrong setting can harm product or people"
          ],
          "answer": "Because a wrong setting can harm product or people",
          "why": "If a temperature or pressure is wrong without anyone noticing, the machine makes scrap, breaks down or injures someone. Often nobody sees it at once, because everything seems to run normally. In the office a wrong number is a nuisance; on the floor steel moves with it."
        },
        {
          "q": "A new plant manager makes a first security plan. Put the steps so that each one uses the one before.",
          "kind": "order",
          "items": [
            "Name the systems that stop the line within an hour",
            "Work out what an hour of downtime of those systems costs",
            "Make an honest guess at the chance of losing that amount",
            "Choose measures that are worth it against that risk"
          ],
          "why": "Start with the line, not with the technology. First you know which systems stop it, then what an hour costs, and then how big the chance is. Cost and chance together make the risk. Only then can you see whether a measure of €50,000 is a lot or a little for what it prevents."
        },
        {
          "q": "A threat comes at you, a weak spot (vulnerability) lets it in. Which of these are weak spots? Select all that apply.",
          "kind": "all",
          "options": [
            "A server that has not been updated",
            "A criminal group with ransomware",
            "A password the whole shift shares",
            "A power cut in the plant"
          ],
          "answers": [
            "A server that has not been updated",
            "A password the whole shift shares"
          ],
          "why": "A weak spot sits in your own plant, so you can do something about it yourself: update, and give each person their own password. That criminals exist or that the power fails, you cannot prevent. You can see to it that they do less harm."
        }
      ],
      "situation": {
        "scene": "At a metalworking company, the managing director says during your OEE project: “We have nothing secret. Hackers are not a problem for us.”",
        "ask": "What do you say, without preaching?",
        "model": "Secrets are only one side. Criminals mostly want your line to stop, because then you pay. What does a day of downtime cost here? If we know that number and make an honest guess at the chance, we know what security is worth to us. Shall we write down the three systems without which the line stops within an hour?",
        "rubric": [
          "Explains that availability is the biggest concern, not just secrecy",
          "Asks about the cost of downtime",
          "Proposes a concrete first step: naming the critical systems"
        ]
      },
      "sayIt": "Explain to a production manager in 60 seconds what confidentiality, integrity and availability mean in the plant.",
      "terms": [
        {
          "term": "Confidentiality",
          "def": "Only those allowed can see data, such as recipes and customer prices."
        },
        {
          "term": "Integrity",
          "def": "Data and settings are correct and have not been changed unnoticed."
        },
        {
          "term": "Availability",
          "def": "Systems and machines work at the moment you need them."
        },
        {
          "term": "Threat",
          "def": "Who or what can do harm, such as a criminal group or a power cut."
        },
        {
          "term": "Vulnerability",
          "def": "A weak spot a threat can get through, such as software without updates."
        },
        {
          "term": "Risk",
          "def": "The chance that something goes wrong times the damage if it does."
        }
      ]
    },
    {
      "id": "eng.cyber.phishing",
      "gist": "Phishing works on people: for a new account number, call back on a number you already had, and report even if you already clicked.",
      "title": "Phishing and social engineering",
      "pre": [
        {
          "q": "You get an email from “the managing director”: “In a meeting. Transfer €48,000 today to this new supplier. Confidential, don’t call.” What do you do?",
          "options": [
            "Transfer it, because the director is in a hurry and it is the director’s decision",
            "Call the director on the number you already had, and report the email",
            "Reply by email to ask whether it is really true, then transfer",
            "Delete the email and not talk to anyone about it"
          ],
          "answer": "Call the director on the number you already had, and report the email",
          "why": "Urgency, secrecy and “don’t call” are classic signs. Replying does not help: you would be answering the fraudster. Call a known number."
        }
      ],
      "parts": [
        {
          "id": "signs",
          "title": "Signs of a fake message",
          "teach": [
            "Phishing is a fake message, by email, text, Teams or phone, that tries to make you click a link, open an attachment or give your password. It is the most common way in, because it is cheap.\n\nSigns: urgency (“today”), something you do not expect, a sender that is almost right (steel-brouwer.co instead of .com), and a link that points to a different site than the text says. Hover over the link without clicking."
          ],
          "why": [
            "Fraudsters send the same message to thousands of people, so it must work without knowing you. Pressure and a nearly right sender are cheap tricks that make people act before they check."
          ],
          "simpler": [
            "Think of a stranger at your door who says: sign here quickly, the offer ends today. The rush is meant to stop you from checking. A message that pushes you to act now, was not expected, or comes from a name that is slightly off is that stranger on your screen."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "spear",
          "title": "Aimed at you",
          "teach": [
            "Spear phishing is phishing aimed at one person or role, using knowledge the attacker gathered first, for example on LinkedIn: “buyer at a machine builder”. Such an email looks like a real invoice from a real supplier.\n\nSocial engineering is the wider term: manipulating people instead of cracking technology. A call “from the helpdesk” asking for your code, or someone in a hi-vis vest who follows you through the gate (tailgating)."
          ],
          "why": [
            "Learning a name, a role and a supplier costs the attacker an hour on LinkedIn. In return the message fits so well that the usual signs of a fake are missing."
          ],
          "simpler": [
            "Think of a pickpocket who first watches which tram you take and where you step off. Because the pickpocket knows your habits, the pickpocket strikes at the right moment. Spear phishing works the same way: the attacker studies you first, so the message fits your day."
          ],
          "ask": [
            "r0",
            "r5"
          ]
        },
        {
          "id": "ceo",
          "title": "CEO fraud",
          "teach": [
            "CEO fraud, also called business email compromise, is an email or call in which someone poses as a director or supplier, usually to get money transferred or a bank account changed. According to the FBI it costs businesses billions of dollars worldwide each year.\n\nThe best defence is a fixed procedure: always check a bank account change by calling back on a number you already had, and require two signatures for large payments."
          ],
          "why": [
            "Nothing is hacked here: the money leaves because someone with payment rights trusts the sender. So the defence must be a check that does not depend on that trust, such as another channel and a second signature."
          ],
          "simpler": [
            "Think of a caller at your door in a police uniform asking for your bank card. The uniform is fake but your trust is real. The safe move is to close the door and call the police on a number you looked up yourself. Treat every changed bank account that way."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "report",
          "title": "Report, do not hide",
          "teach": [
            "Everyone clicks sometimes. So what counts most is how quickly someone reports it. With a report button in Outlook you send a suspicious email to IT in one click. One report can be enough to remove the same email from every mailbox.\n\nReport it even if you already clicked. A culture where reporting carries no punishment beats one where people stay silent out of shame."
          ],
          "why": [
            "A quick report lets IT act for everyone at once: remove the email from all mailboxes and block the sender before a second person clicks. Shame only delays the report."
          ],
          "simpler": [
            "Think of a fire alarm in a building. The first person who smells smoke pulls it and everybody gets out in time. Nobody is punished for pulling it. A report button is that alarm for a suspicious email: one quick pull can protect the whole office."
          ],
          "example": {
            "kind": "worked",
            "text": "The buyer gets an email: “Invoice 2026-118, Brouwer Steel. Note: our bank account has changed. Please pay today because of delivery.”\n\nStep 1: check the sender: info@brouwer-steel.co, while the real supplier uses .com. Step 2: signs: urgency and a new bank account. Step 3: do not click and pay nothing, report the email with the report button. Step 4: call the supplier on the number in the ERP (the business system for orders and payments), not the number in the email. Step 5: if it is fake, IT warns the rest of purchasing."
          },
          "ask": [
            "r3"
          ]
        },
        {
          "id": "test",
          "title": "Measuring what helps",
          "teach": [
            "Companies test this with fake phishing emails (phishing simulations). Experts disagree on their value: they measure something, but can also make people angry. More and more, people look at the report rate instead of the click rate.\n\nTypical mistake: one mandatory training a year, tick the box and done. New are QR codes in emails that lead to a fake site. Sharp question: “How fast after a report does IT remove the same email from every mailbox?”"
          ],
          "why": [
            "A click rate only shows who got caught. A report rate shows how many people act when they notice something, and that is what stops a real attack. Punishing clickers makes people hide their clicks."
          ],
          "simpler": [
            "Think of a fire drill. You do not grade people on who fell for the smoke machine; you watch how fast the building empties. With phishing tests the number that matters is how many people reported, not how many clicked."
          ],
          "ask": [
            "r1"
          ]
        }
      ],
      "said": "What the IT helpdesk says: “Thanks for reporting it. Even if you already clicked: better now than in a week.”",
      "recall": [
        {
          hint: 'Compare fishing with a wide net and fishing with a spear. What does the fisher do differently?',
          "q": "A buyer gets a false email, a case of spear phishing. How can you tell it is not ordinary phishing?",
          "options": [
            "The email starts with “Dear customer” and went to thousands of people",
            "The email asks her to call a phone number",
            "The email names her supplier and yesterday’s order",
            "The email has an attachment instead of a link"
          ],
          "answer": "The email names her supplier and yesterday’s order",
          "why": "Ordinary phishing is a net: the same email to thousands of people. Spear phishing is a spear: one email for you. The attacker first found out what you do and who you work with, and names a supplier you really have, for example. So the familiar signs, such as an odd greeting, are often missing."
        },
        {
          "q": "After a phishing simulation, 72 of 800 employees clicked and 200 reported the email. What does the report number tell you most usefully?",
          "options": [
            "That 200 people noticed something odd and acted on it",
            "That the employees who clicked should receive an official warning",
            "That 200 employees clicked more than once",
            "That the simulation was too easy for most staff"
          ],
          "answer": "That 200 people noticed something odd and acted on it",
          "why": "Reporting is the action that stops a real attack: IT can pull the mail from every mailbox. A warning for clickers would make people hide the next click."
        },
        {
          "q": "In an email a fraudster poses as the director and asks someone to transfer money to a new bank account. This is called CEO fraud. What is the best fixed measure against it?",
          "options": [
            "Marking external emails with a red warning banner",
            "A stronger password and a second login step for the finance mailbox",
            "New antivirus software that detects CEO fraud emails",
            "Call back on a known number, plus two signatures"
          ],
          "answer": "Call back on a known number, plus two signatures",
          "why": "The email itself can look perfect, certainly if the director’s mailbox has been hijacked. So you check outside email: call the number you already had, not the one in the email. With two signatures the fraudster also has to convince a second person. A warning above the email helps, but people read past it."
        },
        {
          "q": "You clicked a link and entered your password. Then you have doubts. What do you do?",
          "options": [
            "Report it to IT straight away, even if you are not sure",
            "Wait first to see whether anything odd happens with your account",
            "Change your password yourself straight away and say nothing more",
            "Delete the email, so colleagues do not click on it"
          ],
          "answer": "Report it to IT straight away, even if you are not sure",
          "why": "Every minute counts. IT can end your sessions, check login attempts and warn colleagues. Changing it yourself leaves the rest open."
        },
        {
          "q": "You get an unexpected mail. Which things point to phishing, so to a scammer who wants you to do something? Select all that apply.",
          "kind": "all",
          "options": [
            "You have to do something today",
            "The mail is about this morning’s meeting",
            "The sender’s address is not quite right",
            "The link goes to another address than it shows"
          ],
          "answers": [
            "You have to do something today",
            "The sender’s address is not quite right",
            "The link goes to another address than it shows"
          ],
          "why": "Urgency, a nearly right sender and a link that leads elsewhere are the classic signs. A mail about a meeting you attended yourself is not suspicious in itself."
        },
        {
          "q": "Attackers try to fool you in different ways. Which name fits each situation best?",
          "kind": "match",
          "pairs": [
            [
              "A caller from “the helpdesk” asks for your login code",
              "Social engineering"
            ],
            [
              "A mail that looks like an invoice from a supplier, aimed at one buyer",
              "Spear phishing"
            ],
            [
              "A “director” urgently wants money moved to a new account",
              "CEO fraud"
            ],
            [
              "A mass mail with a fake parcel link",
              "Phishing"
            ]
          ],
          "why": "Look at how much the attacker knows about you and what he wants. A mass mail knows nothing about you: phishing. A fake invoice for exactly that one buyer is spear phishing. If he plays the boss to get money, it is CEO fraud. Social engineering is the broad name for playing people, on the phone too."
        }
      ],
      "situation": {
        "scene": "After a phishing simulation, the plant manager of a food company wants to give the 40 employees who clicked an official warning. “That will teach them.”",
        "ask": "What do you advise him?",
        "model": "I understand the frustration, but punishment backfires: people then stay silent when they really click, and that reporting is exactly what we need. Let us make the report rate the target, give the clickers a short explanation, and publicly thank the people who reported quickly.",
        "rubric": [
          "Explains that punishment slows reporting",
          "Proposes the report rate as the better measure",
          "Proposes a positive approach instead of punishment"
        ]
      },
      "sayIt": "Explain to a buyer in 60 seconds how to recognise a fake invoice and what to do then.",
      "terms": [
        {
          "term": "Phishing",
          "def": "A fake message that tries to make you click, open an attachment or give your password."
        },
        {
          "term": "Spear phishing",
          "def": "Phishing aimed at one person or role, using knowledge gathered first."
        },
        {
          "term": "Social engineering",
          "def": "Manipulating people to get access or information, instead of cracking technology."
        },
        {
          "term": "CEO fraud",
          "def": "Posing as a director or supplier to get money transferred."
        },
        {
          "term": "Report button",
          "def": "Button in the email program that sends a suspicious email to IT in one click."
        }
      ]
    },
    {
      "id": "eng.cyber.mfa",
      "gist": "A long, unique password per site plus MFA; a passkey is tied to the real web address, so a fake site gets nothing from it.",
      "title": "Passwords and MFA",
      "pre": [
        {
          "q": "A fraudster copies your login page and lures a colleague there. She enters her password. Which second login step stops the fraudster best?",
          "options": [
            "A code from a text message, which she types on the page",
            "A notification on her phone, which she approves",
            "A physical security key, or a passkey on her device",
            "A second password, which she enters next to the first"
          ],
          "answer": "A physical security key, or a passkey on her device",
          "why": "A key or passkey (FIDO2) is tied to the real web address. A fake site gets nothing usable. Text codes and push approvals can be handed to a fraudster."
        }
      ],
      "parts": [
        {
          "id": "stuffing",
          "title": "Reused passwords",
          "teach": [
            "Passwords are attacked at scale. In credential stuffing, attackers automatically try leaked username and password pairs from other sites. It works because people reuse passwords.\n\nSo: a different password for each site, kept in a password manager, a program that stores them encrypted and fills them in. For what you must remember, use a passphrase: a few random words in a row. The US guideline NIST SP 800-63B (latest version 2025) says length counts more than odd characters, and only force a change after signs of a leak."
          ],
          "why": [
            "Attackers do not guess here, they replay. A pair stolen from one site costs nothing to try on other sites, so it only works on people who reuse. A unique password per site keeps one leak a single leak."
          ],
          "simpler": [
            "Think of one key that opens your front door, your shed and your office. If a thief copies it in one place, he can walk into all three. Credential stuffing is that thief trying the copied key on every door in town. A different key per door stops him."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "length",
          "title": "Length beats tricks",
          "teach": [
            "Why length wins. Every extra character multiplies the number of combinations an attacker has to try. A powerful cracking rig makes billions of guesses per second (possible when a stolen password file is weakly protected). At that speed eight random lowercase letters fall in well under a minute.\n\nEach extra random word from a list of several thousand words multiplies the combinations again, by thousands. Four such words hold out for days, five for decades. A passphrase gets strong quickly while it stays memorable."
          ],
          "why": [
            "The number of possible passwords multiplies with every extra character, so length makes the attacker’s work grow far faster than swapping letters for symbols in a short password."
          ],
          "simpler": [
            "Think of a bike lock with number wheels. Swapping one digit for a letter adds a few tries. Adding a whole extra wheel multiplies the tries. Length adds wheels, which is why a long phrase beats a short, odd-looking password."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "mfa",
          "title": "A second proof",
          "teach": [
            "MFA (multi-factor authentication) asks for a second proof besides your password: something you have, like your phone or a key, or something you are, like your fingerprint. According to Microsoft’s own research, MFA stops more than 99% of account takeover attacks.\n\nBut not all MFA is equally strong. Text codes can be intercepted. Push notifications can be abused through MFA fatigue: the attacker sends dozens of prompts, often at night, until someone taps “approve” out of irritation. That is how attackers got into Uber in 2022."
          ],
          "why": [
            "A stolen password alone no longer works, because the attacker also needs something only you have. But a prompt you can approve with one tap can be worn out of you by sheer annoyance."
          ],
          "simpler": [
            "Think of a bank card and its PIN. A thief with only the card gets nothing, and so does one with only the PIN. MFA asks for two things. The weak spot is a doorbell that rings all night: someone tired may open just to make it stop."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "strong",
          "title": "Phishing-resistant MFA",
          "teach": [
            "Phishing-resistant MFA, such as a physical key or a passkey (both under the FIDO2 standard), is tied to the real web address. On a fake site it simply does not work. The US cyber agency CISA calls this the gold standard.\n\nAn intermediate step is number matching: you have to type a number from the screen into the app. That makes blind approval hard."
          ],
          "why": [
            "A fake site can pass on whatever you type, and a code or a tap too. A key or passkey answers only for the real web address, so on a fake site it has nothing to hand over."
          ],
          "simpler": [
            "Think of a stamp that only prints at the real post office. A fake office can ask for your stamp, but a stamp that only works at the real counter gives it nothing. A passkey is checked against the real web address, so a copied site gets nothing from it."
          ],
          "ask": [
            "r2",
            "r5"
          ]
        },
        {
          "id": "plant",
          "title": "MFA in the plant",
          "teach": [
            "In the plant: HMIs (operator screens) with a shared login and no MFA. MFA belongs at least on access from outside: VPN, the machine builder’s access, email and admin accounts. On the floor itself people debate: gloves and speed clash with login steps; a badge is often the compromise.\n\nTypical mistake: MFA on email, but not on the machine builder’s VPN. Sharp question: “Which access from outside still has no MFA?”"
          ],
          "why": [
            "Access from outside is the easiest route for someone with a stolen password, so a second step buys the most there. A shared login on the floor is harder to fix: gloves and speed clash with it."
          ],
          "simpler": [
            "Think of a factory with a locked main gate and a side door where anyone can walk in. Guarding the gate achieves little. MFA belongs first on the doors that face the outside: remote access, email and admin accounts, before the machine on the floor."
          ],
          "example": {
            "kind": "faded",
            "text": "A password of eight random lowercase letters falls to a strong cracking rig in well under a minute. Now take a passphrase of four random words from a list of several thousand words.",
            "ask": "Roughly how long would the same rig need for that passphrase, and what changes if the account also has MFA?",
            "reveal": "At that speed four random words hold out for days, and five words for decades. Every extra word multiplies the work.\n\nWith MFA a cracked password alone is not enough: the attacker also needs your phone or key. That is why length and MFA together are the basis."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What the IT manager says: “Text codes were a start. For admins and the VPN we are moving to keys.”",
      "recall": [
        {
          "q": "A web shop has been hacked and its list of email addresses and passwords is out in the open. An attacker lets a program try that whole list on your customer portal. What is this attack called, and what is he counting on?",
          "options": [
            "Brute force: he counts on random guessing hitting a short password some day",
            "Phishing: he counts on a customer typing the password into a fake site",
            "MFA fatigue: he counts on a customer approving a prompt out of annoyance",
            "Credential stuffing: he counts on customers using the same password everywhere"
          ],
          "answer": "Credential stuffing: he counts on customers using the same password everywhere",
          "why": "The attacker does not have to guess: he has real combinations. If someone uses the same password at the web shop and with you, he is straight in. A separate password per site or a second login step stops this. With brute force the attacker does not know the password yet."
        },
        {
          "q": "A cracking rig makes billions of guesses per second. Which password does it have the hardest time with?",
          "options": [
            "Eight random lowercase letters",
            "A short word with a capital, a digit and an exclamation mark",
            "Four random words in a row",
            "Last year’s password with one digit changed"
          ],
          "answer": "Four random words in a row",
          "why": "Length multiplies the work. Four random words hold out for days, while eight random letters fall quickly and a changed digit adds almost nothing. At the other end of the scale: in 2019 the British cyber centre NCSC counted 23.2 million breached accounts with the password 123456. No cracking rig needed for that one."
        },
        {
          hint: 'The fake site passes on at once whatever you give it. With which kind of proof does that get the attacker nowhere?',
          "q": "An employee enters name and password on a perfectly copied login page. Which second login step (MFA) still stops the attacker?",
          "options": [
            "A security key or passkey that only works on the real web address",
            "A push notification, because the employee must tap approve personally",
            "A text code, because it goes to the employee’s own phone",
            "None of them: with the right password an attacker gets in"
          ],
          "answer": "A security key or passkey that only works on the real web address",
          "why": "A text code or push can be passed on to the fake site or approved by the employee. A FIDO2 key checks the web address itself."
        },
        {
          "q": "An operator logs in with a password and then approves a prompt on the phone. At 2 a.m. fifteen of those prompts arrive, while the operator is asleep and not logging in anywhere. What is probably going on?",
          "options": [
            "A fault in the phone that makes old prompts appear once more",
            "Someone has the password and hopes the operator approves out of annoyance",
            "A night-shift colleague is working on the operator’s account for a while",
            "An update of the login system that makes the phone pair again"
          ],
          "answer": "Someone has the password and hopes the operator approves out of annoyance",
          "why": "Such a prompt only comes after a correct password, so the password has leaked. The attacker keeps trying until you get tired and tap ‘yes’; that is called MFA fatigue. Approve nothing, report it to IT and have the password replaced. A colleague should not be logging in on your account either."
        },
        {
          "q": "You do not introduce two-step verification (MFA) everywhere at once. Which accesses get it first? Select all that apply.",
          "kind": "all",
          "options": [
            "The machine builder’s remote access into the plant",
            "An operator screen (HMI) reachable just from the shop floor itself",
            "The email accounts of the plant staff",
            "Administrator accounts of the IT systems"
          ],
          "answers": [
            "The machine builder’s remote access into the plant",
            "The email accounts of the plant staff",
            "Administrator accounts of the IT systems"
          ],
          "why": "Access from outside, email and admin accounts are the doors an attacker with a stolen password uses first. A screen on the floor itself is the one people still debate."
        },
        {
          "q": "After your password you have to prove a second time that it is you. There are four ways to do that. What is the weak or strong side of each?",
          "kind": "match",
          "pairs": [
            [
              "A code by text message",
              "Weak: someone can intercept the message"
            ],
            [
              "A prompt where you tap “approve”",
              "Weak: after ten times someone taps yes out of annoyance"
            ],
            [
              "A prompt where you type in the number on the login screen",
              "Stronger: approving fails if you cannot see the screen"
            ],
            [
              "A passkey or physical key",
              "Strongest: does not work on a fake website"
            ]
          ],
          "why": "The question each time is: what can a fraudster do with it? You can hand him a text code by mistake, and approving a prompt happens by itself when you are tired. Typing in a number works only if you are logging in yourself. A key checks the web address itself, so your own mistake plays no part."
        }
      ],
      "situation": {
        "scene": "The machine builder of a new packaging line does not want MFA on the remote access: “Too much hassle when there is a breakdown at night.”",
        "ask": "What do you answer, and what compromise do you offer?",
        "model": "At night especially, access without MFA is a risk: one leaked password and someone else is in our line. MFA costs you ten seconds. We will set up an app with number matching or a key for your service team, and a fixed contact who also releases the session at night.",
        "rubric": [
          "Explains why outside access without MFA is a big risk",
          "Offers a workable form of MFA for the service team",
          "Arranges how night-time access can still be quick"
        ]
      },
      "sayIt": "Explain to a colleague in 60 seconds why a long passphrase plus MFA beats a short, complicated password.",
      "terms": [
        {
          "term": "Credential stuffing",
          "def": "Automatically logging in with leaked username and password pairs from other sites."
        },
        {
          "term": "Password manager",
          "def": "Program that stores a separate password for each site, encrypted, and fills it in."
        },
        {
          "term": "Passphrase",
          "def": "A password made of a few random words: long, strong and memorable."
        },
        {
          "term": "MFA",
          "def": "Multi-factor authentication: a second proof besides your password, such as a phone or key."
        },
        {
          "term": "MFA fatigue",
          "def": "Attack in which someone is bombarded with login prompts until one is approved."
        },
        {
          "term": "Phishing-resistant MFA",
          "def": "MFA that only works on the real web address, such as a FIDO2 key or passkey."
        }
      ]
    },
    {
      "id": "eng.cyber.leastpriv",
      "gist": "Give only the rights the task needs; a change of role removes the old ones, and an access review catches privilege creep.",
      "title": "Least privilege and account management",
      "pre": [
        {
          "q": "A process engineer reads his email and manages servers with the same personal account. The password is long and nobody else knows it. You give him a second account, for management work. What does the plant mainly gain from that?",
          "options": [
            "Fewer false emails end up in his mailbox",
            "His password is harder for an attacker to guess",
            "You can see better that he changed something on a server",
            "A click on a false email no longer gives admin rights"
          ],
          "answer": "A click on a false email no longer gives admin rights",
          "why": "Malicious software works with the rights of whoever clicks. With one account an attacker gets the servers straight away through the email; a long password does not help against that. That he changed something you could already see, because the account was personal. With a shared account that would be the gain."
        }
      ],
      "parts": [
        {
          "id": "principle",
          "title": "Only what the task needs",
          "teach": [
            "The principle of least privilege: every person and every system gets only the rights needed for the task, no more, and only for as long as needed.\n\nThat matters because attackers and ransomware spread with the rights of the account they take over. If an attacker takes over the account of an operator who may only use their own HMI, the damage is small. If the attacker takes over an account that can reach everything, the whole plant is open."
          ],
          "why": [
            "An attacker or ransomware can do exactly what the stolen account may do, no more. The smaller the rights, the smaller the damage when an account falls."
          ],
          "simpler": [
            "Think of a hotel key card that only opens your own room. If someone steals it, the thief can enter one room, not the whole hotel. Giving people only the rights they need makes a stolen account worth little."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "roles",
          "title": "Rights follow the role",
          "teach": [
            "Role-based access (role-based access control, RBAC) ties rights to roles, not to people: operator, team leader, process engineer, maintenance technician. Someone gets a role and with it the rights.\n\nThat only works with a good joiner-mover-leaver process: a new hire gets the role for the job, someone who changes jobs gets the new role and loses the old one, and a leaver loses everything on the last working day. Link it to HR, otherwise someone forgets."
          ],
          "why": [
            "Rights tied to a role are given and taken away in one step. Without that link rights pile up person by person and nobody knows who has what. The HR link makes the change happen on the right day."
          ],
          "simpler": [
            "Think of a uniform in a shop. When you start you get the uniform for your job. When you move to another department you hand it in and get the new one. When you leave you return it. The role is the uniform, not the person."
          ],
          "ask": [
            "r2",
            "r5"
          ]
        },
        {
          "id": "creep",
          "title": "Privilege creep",
          "teach": [
            "Privilege creep happens when people get new rights at every job change and keep the old ones. After ten years, the team leader who was once a planner and an engineer can reach everything.\n\nThe remedy is an access review: the owner of a system regularly checks, for example every quarter or year, who has which rights, and removes what is no longer needed. It is dull work, which is why it is often skipped."
          ],
          "why": [
            "Every job change adds rights, but nobody is paid to remove the old ones, so they only pile up. A regular review is the one moment someone looks at the whole pile."
          ],
          "simpler": [
            "Think of a key ring that gets a new key at every job and never loses one. After many years it is heavy and opens everything. An access review is the moment someone empties the ring and puts back only the keys still needed."
          ],
          "example": {
            "kind": "faded",
            "text": "An access review of the group “OT-Engineering” in a plant’s network finds 120 accounts. Of these, 14 belong to people who have left, 23 to people who changed jobs and no longer need the rights, and 6 to machine builders who have not logged in for over a year. The other 77 are active engineers.",
            "ask": "How many accounts must be removed or changed, what share of the total is that, and which three process failures does this show?",
            "reveal": "14 + 23 + 6 = 43 accounts, over a third (43 / 120 is about 36%).\n\nThe process failures: the leaver process is not linked to HR (14), old rights are not withdrawn at a job change (23, privilege creep), and supplier accounts have no end date (6). The fix is not only cleaning up, but repairing those three processes and repeating the review every quarter."
          },
          "ask": [
            "r0"
          ]
        },
        {
          "id": "admin",
          "title": "Separate admin accounts",
          "teach": [
            "An admin account is a separate account with admin rights, only for admin work; email and browsing you do with your ordinary account. The fewer people at the highest level (domain admin), the better.\n\nIn 2017 NotPetya pulled admin passwords from the memory of infected PCs and moved on with them. Large companies use privileged access management (PAM) software that hands out admin passwords per use."
          ],
          "why": [
            "Email and browsing are where accounts get tricked. An account that never does either has fewer ways to be taken over, so its high rights stay safer. Fewer admin accounts also means fewer targets."
          ],
          "simpler": [
            "Think of a bank where the vault key stays in the safe and never goes to the canteen. A daily key can be lost without much harm. A separate admin account is the vault key: used only for admin work, never for email or browsing."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "ot",
          "title": "Shared logins in OT",
          "teach": [
            "In OT you see a shared account on HMIs (“operator / operator”), an engineering workstation from which anyone can change PLC programs, and machine builder accounts that stay active for years. Experts debate: a shared login on the floor is practical; a common compromise is shared for viewing, personal (badge) for changing settings.\n\nSharp question: “Who can change a PLC program today, and how would we notice?”"
          ],
          "why": [
            "A shared login hides who changed what, so a wrong setting cannot be traced and an intruder goes unnoticed. A personal login only where something is changed costs little and brings the trace back."
          ],
          "simpler": [
            "Think of a shared coffee mug next to a signed logbook. Everybody may use the mug and nobody minds who. A change to a machine setting is like a line in the logbook: it needs a name next to it, or nobody can tell who changed what."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What the OT engineer says: “That machine builder still has an account from commissioning in 2019. Nobody knows who knows that password.”",
      "recall": [
        {
          "q": "An operator first worked on the line, then in planning and now in maintenance. After four years this person can still get into the systems of all three departments. What is this called, and what went wrong?",
          "options": [
            "Privilege creep: at each move access was added and none was taken away",
            "Account sharing: colleagues from three departments used one account",
            "Role duplication: too many people in three departments got the same job",
            "Password reuse: the same password was set on three systems"
          ],
          "answer": "Privilege creep: at each move access was added and none was taken away",
          "why": "People ask for new access themselves, because they cannot work without it. Nobody asks for old access to be removed. If this account is stolen, an attacker gets into three departments at once. So withdraw old rights on the day of the move."
        },
        {
          hint: 'Ask two things of every account: who needs it, and can you see afterwards who used it?',
          "q": "A plant finds 40 admin accounts, while only 6 people really do admin work. What is the cleanest fix?",
          "options": [
            "Give each of the six a separate account for admin work, remove the rest",
            "Let the six share one admin account together, and remove the rest",
            "Give the six admin rights on their normal account, and remove the rest",
            "Leave the 40 accounts, with a longer password and another name"
          ],
          "answer": "Give each of the six a separate account for admin work, remove the rest",
          "why": "That way someone uses admin rights only for admin work, and you can see afterwards who did what. With a shared account you cannot. And with admin rights on the normal account, one click on a bad email gives an attacker everything at once."
        },
        {
          "q": "An operator retires after twenty years. When do you close the account and who makes sure it happens?",
          "options": [
            "At the next yearly access review of the system",
            "On the last working day, automatically from the HR process",
            "As soon as the administrator of the system has time for it",
            "After three months, once the account is no longer used"
          ],
          "answer": "On the last working day, automatically from the HR process",
          "why": "Nobody keeps an eye on the account of someone who has left. If another person uses it, it goes unnoticed. HR is the first to know who is leaving and when. If the closing follows from that date automatically, nobody has to remember it."
        },
        {
          "q": "Operators of a line share one login on the control screen. You want to be able to see who changed a setting. Writing down changes was forgotten, and looking at the screen has to stay quick. What do you choose?",
          "options": [
            "A personal login for everybody, also for viewing",
            "A shared login, with a list to sign off changes",
            "A shared login for viewing, a badge for changing",
            "A shared login per shift, with its own password"
          ],
          "answer": "A shared login for viewing, a badge for changing",
          "why": "Whoever looks cannot change anything and so does not have to log in all the time. Whoever changes a setting must be traceable later, because that is how you find the cause of rejects. A personal login for everything gives names too, but makes viewing slow. A login per shift does not tell you which person it was."
        },
        {
          "q": "A plant starts working with least privilege: you get what your task needs, for as long as it is needed. What fits that? Select all that apply.",
          "kind": "all",
          "options": [
            "An operator gets the rights for their own line, not for the whole plant",
            "Everyone in engineering gets the same broad rights, so nobody is blocked",
            "A supplier’s technician gets access for the time of the job, then it ends",
            "With a stolen account the damage stays within what that person was allowed"
          ],
          "answers": [
            "An operator gets the rights for their own line, not for the whole plant",
            "A supplier’s technician gets access for the time of the job, then it ends",
            "With a stolen account the damage stays within what that person was allowed"
          ],
          "why": "An intruder with a stolen account can do as much as its owner. The less the owner was allowed, the less can be broken. Broad rights for a whole department are handy, until one account falls into the wrong hands: then everything lies open."
        },
        {
          "q": "An account gives access to systems. People start, change departments and leave. What should happen to their access at each moment?",
          "kind": "match",
          "pairs": [
            [
              "A new hire starts",
              "Give access to what this job needs"
            ],
            [
              "Someone moves to another department",
              "Give new access and take away the old"
            ],
            [
              "An employee leaves",
              "Stop all access on the last working day"
            ],
            [
              "Once a quarter a system owner goes through the list",
              "Remove access nobody uses any more"
            ]
          ],
          "why": "People need access for today’s work, not for last year’s. Whatever stays in place can be used by an attacker without anyone noticing. The quarterly check is the safety net: it finds what was forgotten at a move or departure after all."
        }
      ],
      "situation": {
        "scene": "The plant manager of a plastics processor wants the machine builder to keep a permanent admin account on the new line: “Handy for breakdowns, then the technician doesn’t have to wait.”",
        "ask": "What do you say, and what do you propose?",
        "model": "I want quick help with breakdowns too. But a permanent admin account that is always open is exactly what attackers look for, and after a few years nobody knows who knows the password. Let us create a personal account per technician, with MFA, only for this line, which we release per session, with an end date in the contract.",
        "rubric": [
          "Acknowledges the need for quick help with breakdowns",
          "Explains the risk of a permanent account with broad rights",
          "Proposes personal, limited and temporary access"
        ]
      },
      "sayIt": "Explain to a plant manager in 60 seconds what least privilege is and why it limits the damage of an attack.",
      "terms": [
        {
          "term": "Least privilege",
          "def": "Principle: everyone gets only the rights needed for the task, and no longer than needed."
        },
        {
          "term": "Role-based access",
          "def": "Rights tied to roles such as operator or engineer, instead of to people."
        },
        {
          "term": "Privilege creep",
          "def": "Old rights that stay in place when someone changes jobs."
        },
        {
          "term": "Access review",
          "def": "Periodic check by the owner of who has which rights."
        },
        {
          "term": "Admin account",
          "def": "Separate account with admin rights, only for admin work, not for email or browsing."
        },
        {
          "term": "Shared account",
          "def": "One login used by several people, so you cannot see who did what."
        }
      ]
    },
    {
      "id": "eng.cyber.iec62443",
      "gist": "IEC 62443 splits OT security over asset owner, service provider and product supplier, and asks for defence in depth: never rely on one measure.",
      "title": "OT security and IEC 62443",
      "pre": [
        {
          hint: 'Follow the line from the first drawing to daily use. At which moments can its security go wrong, and who is involved then?',
          "q": "A plant buys a new line. Who is responsible for its security under IEC 62443?",
          "options": [
            "Plant, integrator and supplier, each for its own part",
            "The plant’s IT department alone, since it runs the network and the servers",
            "The system integrator alone, who builds and connects the line",
            "The supplier of the PLCs and the screens alone, through its product warranty"
          ],
          "answer": "Plant, integrator and supplier, each for its own part",
          "why": "All three can leave a gap: the supplier in the PLC, the integrator in the way everything is connected, the plant by not keeping it up afterwards. So the standard gives each its own tasks. If it goes wrong, though, it is your line that stops. So set your requirements at the purchasing stage."
        }
      ],
      "parts": [
        {
          "id": "differs",
          "title": "Why OT is different",
          "teach": [
            "OT security is a field of its own. Installations last 15 to 25 years, old protocols (the agreed languages between machines) often have no password check, and the consequences are physical: broken machines, environmental damage, danger to people.\n\nWell-known examples: Stuxnet (discovered in 2010) sabotaged centrifuges in Iran by manipulating PLCs. TRITON (2017) targeted the safety system of a petrochemical plant in Saudi Arabia: the system that shuts an installation down safely when things go wrong."
          ],
          "why": [
            "A plant machine is built to run for decades and to behave safely, not to be updated often. When it fails it breaks things or hurts people, so quick IT habits such as frequent patching do not simply carry over."
          ],
          "simpler": [
            "Think of a lighthouse next to a phone. A phone is replaced every few years and updated every week. A lighthouse stands for generations, cannot be switched off for a night, and when it fails ships are in danger. OT is the lighthouse, so it needs its own way of staying safe."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "standard",
          "title": "The standard series",
          "teach": [
            "IEC 62443 is the international series of standards for securing an industrial automation and control system (IACS): PLCs, HMIs, SCADA and the networks between them. It comes from the US ISA99 committee and the IEC.\n\nThe series has four groups: general (part 1), policies and procedures for the plant (part 2), system requirements (part 3) and component requirements (part 4). You do not need the numbers; you do need who does what."
          ],
          "why": [
            "A plant is a chain of owner, builders and makers. One series with a part for each link lets every party ask the next one for the same things, in the same words."
          ],
          "simpler": [
            "Think of a building code. The owner, the builder and the maker of doors and windows all follow one rulebook, each with their own chapter. IEC 62443 is that rulebook for plant security, so you can ask each party for exactly what you need."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "roles",
          "title": "Three roles",
          "teach": [
            "Three roles share the work, and each delivers something different. The asset owner, the plant, owns the installation and runs a security programme (part 2-1). The service provider, such as the system integrator or maintenance firm, builds or maintains the installation; part 2-4 describes what you may require of a service provider. The product supplier makes the PLCs, HMIs and software: a secure development process (part 4-1) and components that meet part 4-2.\n\nSo in a purchase contract you can ask for exactly what you need."
          ],
          "why": [
            "Security can fail in what is made, in how it is built and in how it is run, and each sits in other hands. Naming who delivers what lets you write it into a contract."
          ],
          "simpler": [
            "Think of a restaurant. The maker builds safe ovens, the installer fits them properly, and the owner keeps the kitchen clean and follows the rules. If it is unclear who does which, nobody can be held to account. The three roles make that clear."
          ],
          "ask": [
            "r1",
            "r5"
          ]
        },
        {
          "id": "depth",
          "model": { "id": "eng.cyber.iec62443.depth", "after": 0 },
          "title": "Defence in depth",
          "teach": [
            "The core idea is defence in depth: never rely on one measure. Layers are, for example, a locked cabinet (physical), zones and firewalls (network), personal accounts, switching off unused services and USB ports (hardening), monitoring and procedures.\n\nIf one layer fails, the next still holds the attacker up. For the consultant this means: security belongs in the machine specification (URS, user requirement specification), not only at handover."
          ],
          "why": [
            "No single measure is perfect, and attackers look for the gap in whichever one you pick. With several different layers the gap in one is covered by another, so the attacker has to get through all of them."
          ],
          "simpler": [
            "Think of a castle with a moat, a wall, a gate, guards and an inner keep. One layer may be crossed, but the next one stops the intruder and gives the guards time to notice. Plant security stacks layers in the same way."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "purchase",
          "model": { "id": "eng.cyber.iec62443.purchase", "after": 0 },
          "title": "Security in the purchase",
          "teach": [
            "Experts debate certification. There are certificates for components and development processes (such as ISASecure), but many plants mainly use the standard as a purchasing checklist.\n\nTypical mistake: buying a new line and only starting on security at the factory acceptance test (FAT). By then default passwords and open ports are built in. Sharp question: “Does our machine specification say which IEC 62443 requirements the supplier must meet?”"
          ],
          "why": [
            "Default passwords and open ports get built in at the factory, where avoiding them is cheap. Once the line stands, removing them costs a lot, so the demand belongs in the specification before the order."
          ],
          "simpler": [
            "Think of building a house. Asking for a good lock on the door while it is being built is easy and cheap. Cutting out the door later to fit one is expensive. Writing the security demands in the specification is asking for the lock before the builder starts."
          ],
          "example": {
            "kind": "worked",
            "text": "A plant writes the specification (URS) for a new packaging line.\n\nStep 1: the plant is the asset owner and decides which zone the line goes into and how strictly that zone must be secured. Step 2: the system integrator, as service provider, must work to IEC 62443-2-4: no default passwords, unused ports closed, a list of all connections. Step 3: the components must demonstrably meet IEC 62443-4-2, or the supplier explains what is missing. Step 4: remote access only through the plant’s jump host. Step 5: all of this is tested at the FAT."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What the OT engineer says: “If it is not in the URS, we get default passwords and an open USB port. Afterwards we pay for extras.”",
      "recall": [
        {
          hint: 'Look at the three letters in front of the number. What kind of organisation is that, and what can it oblige you to do?',
          "q": "A buyer asks whether IEC 62443 is a law your plant must comply with. What is the right answer?",
          "options": [
            "A European law that requires plants to report security incidents",
            "No: a series of standards for securing industrial automation",
            "A safety standard for machines and their guarding",
            "A certificate that a company’s IT department can obtain"
          ],
          "answer": "No: a series of standards for securing industrial automation",
          "why": "IEC 62443 describes requirements for plant, integrator and supplier. It is a standard, not a law; laws such as NIS2 can refer to it."
        },
        {
          hint: 'Of all the parties around a new line, whose work is largely done before your plant is even in the picture?',
          "q": "IEC 62443, the standard for securing plant systems, divides responsibility over roles. What does the product supplier do?",
          "options": [
            "He owns the installation and carries the risk",
            "He designs and connects the line on site at the plant",
            "He makes the components, with a secure development process",
            "He checks on behalf of the government that plants are secure"
          ],
          "answer": "He makes the components, with a secure development process",
          "why": "The supplier makes the PLCs, screens and software, and must make sure there are no holes in them. The plant is the owner, and an integrator builds the parts into a line. The standard is not a law, so the supplier does not check anyone on behalf of the government either."
        },
        {
          "q": "The screens that operators use to run a line work on Windows 7. Free updates for it stopped in 2020. The line has to last until 2032. What does that mean for its security?",
          "options": [
            "The line must be shielded extra well from other networks",
            "Little: an old system is no target for attackers",
            "The line must stop, because Windows 7 is forbidden",
            "The supplier of the line must update Windows 7"
          ],
          "answer": "The line must be shielded extra well from other networks",
          "why": "New holes are no longer closed. In a plant you often cannot replace such screens quickly. Then shielding becomes the main defence: the line in its own part of the network, with a firewall in front."
        },
        {
          hint: 'Why would the builders of a castle add a moat and a keep, instead of only making the wall higher?',
          "q": "Management wants to secure the plant mainly with one strong firewall. What is the objection from defence in depth?",
          "options": [
            "A strict firewall slows the plant network down too much",
            "A firewall cannot stop attacks that come from outside the plant",
            "A separate firewall per floor of the building works better",
            "If that one layer fails, nothing else stops the attacker"
          ],
          "answer": "If that one layer fails, nothing else stops the attacker",
          "why": "A firewall can be set up wrongly, or someone walks around it with a USB stick. If you also have locks on the cabinets, personal accounts, updated systems and monitoring, the attacker still gets stuck further on. So one layer is allowed to fail once."
        },
        {
          "q": "A plant buys a new packaging line and wants it secure under IEC 62443, the standard for plant systems. Put the steps in order.",
          "kind": "order",
          "items": [
            "The plant decides which zone the line goes in and how strict it must be",
            "Requirements for builder, parts and remote access go into the purchase spec",
            "Everything is checked at the test in the builder’s factory"
          ],
          "why": "The asset owner starts, because the zone and its strictness set the requirements. Those requirements belong in the specification before anything is ordered, and the test at the end checks they were delivered."
        },
        {
          "q": "IEC 62443, the standard for securing plant systems, has roles and the idea of defence in depth. What goes with each?",
          "kind": "match",
          "pairs": [
            [
              "Asset owner",
              "Owns the installation and runs a security programme"
            ],
            [
              "Service provider",
              "Builds or maintains the system for the owner"
            ],
            [
              "Product supplier",
              "Makes the PLCs, HMIs and software"
            ],
            [
              "Defence in depth",
              "Several layers, so one failure does not open everything up"
            ]
          ],
          "why": "When you buy a line, the supplier makes the parts, someone else builds them in, and you as the owner are left with the risk. That is why you must keep the overview. Defence in depth fits that: if one of them makes a mistake, there is still another layer that stops the attack."
        }
      ],
      "situation": {
        "scene": "Purchasing wants to buy a cheaper packaging line. The supplier says: “Security is for your IT, we deliver a working machine.”",
        "ask": "What do you advise purchasing?",
        "model": "Under IEC 62443 part of the security lies with the supplier: no default passwords, closed ports, a list of connections, secure updates. Let us put those requirements in the URS and the contract, and compare prices with those requirements included. Locking it down afterwards costs more than buying it right.",
        "rubric": [
          "Explains that the supplier has its own role under IEC 62443",
          "Proposes putting requirements in URS and contract",
          "Compares the cost of fixing later with buying it right"
        ]
      },
      "sayIt": "Explain to a buyer in 60 seconds what IEC 62443 is and which three roles it names.",
      "terms": [
        {
          "term": "IEC 62443",
          "def": "International series of standards for securing industrial automation, for plant, integrator and supplier."
        },
        {
          "term": "Industrial automation and control system",
          "def": "IACS: the PLCs, HMIs, SCADA and networks that together control an installation."
        },
        {
          "term": "Asset owner",
          "def": "IEC 62443: the company that owns and operates the installation, usually the plant, and stays ultimately responsible."
        },
        {
          "term": "Service provider",
          "def": "IEC 62443: builds or maintains the installation, such as a system integrator; part 2-4 sets its requirements."
        },
        {
          "term": "Product supplier",
          "def": "IEC 62443: makes components such as PLCs, HMIs and software; parts 4-1 and 4-2 set its requirements."
        },
        {
          "term": "Defence in depth",
          "def": "Several layers of measures, so one failing layer does not give an attacker a free run."
        }
      ]
    },
    {
      "id": "eng.cyber.zones",
      "gist": "Group devices into zones with the same security needs, and fix per conduit which protocols, ports and direction are allowed.",
      "title": "Dividing into zones and conduits",
      "pre": [
        {
          "q": "A factory divides its network into shielded parts: zones. One system shuts the installation down when there is danger. In which zone do you put that safety system?",
          "options": [
            "In that of the normal control system, as it belongs to the same machine",
            "In a zone of its own, separate from the normal control system",
            "In the zone between office and factory, so the office can monitor it",
            "In the office zone, where IT can update it quickly"
          ],
          "answer": "In a zone of its own, separate from the normal control system",
          "why": "If something goes wrong in the control system, this system must still be able to stop the installation safely. If it sits in the same part of the network, one attack can hit both, and that is dangerous. So it gets a part of its own with stricter guarding, not a place the office can reach."
        }
      ],
      "parts": [
        {
          "id": "method",
          "title": "The method in five steps",
          "teach": [
            "Zones and conduits are groups of devices and the controlled connections between them. IEC 62443-3-2 gives a fixed method to work them out, in short:\n\nStep 1: define the system under consideration: what belongs to it and where does it end? Step 2: an initial risk assessment: what is the worst that can happen? Step 3: divide into zones and conduits. Step 4: a detailed risk assessment per zone, which sets its strictness (the security level). Step 5: record the requirements; the asset owner approves them."
          ],
          "why": [
            "Risk decides how strict a zone must be, but you can only judge risk once you know what the system is. So the method goes from scope to a first risk check, to zones, and back to risk in detail."
          ],
          "simpler": [
            "Think of planning the fire safety of a site. You first decide which buildings you mean, then what could burn, then divide them into fire compartments, then check each compartment closely. The zones method follows the same order."
          ],
          "ask": [
            "r0",
            "r5"
          ]
        },
        {
          "id": "zone",
          "title": "What belongs in a zone",
          "teach": [
            "A zone is a group of devices with the same security requirements. Rules of thumb for grouping: group what has the same function, the same risk and the same owner. Keep the office (IT) and control (OT) apart.\n\nPut a safety system (safety instrumented system, SIS) in a zone of its own. Treat wireless devices and service technicians’ temporarily connected laptops separately, as well as devices of outside parties."
          ],
          "why": [
            "What shares a function, a risk and an owner can share one set of rules and defences. Mixing things with different risks forces the strictest rule on everything, or leaves weak spots open."
          ],
          "simpler": [
            "Think of the rooms of a hospital. Operating theatres, wards and the canteen each have their own rules for who may enter. Putting them in one open room would force everybody to follow either every rule or none. A zone groups what needs the same protection."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "conduit",
          "title": "Conduits and data diodes",
          "teach": [
            "A conduit is the connection between two zones. For each conduit you record: which zones, which protocols and ports, which direction, and who the owner is. The fewer conduits, the less there is to manage.\n\nThe strictest form is a data diode: hardware that literally lets traffic go one way only, for example measurements from OT to the office. Nothing can physically get back through."
          ],
          "why": [
            "Every connection between zones is a way in or out. Few connections, each with fixed ports and direction, leave fewer places to watch. A data diode makes the other direction physically impossible."
          ],
          "simpler": [
            "Think of a castle with a few gates, each with a guard who knows which carts may pass. More gates need more guards. A data diode is a gate with a one-way turnstile: things can go out, and nothing can come back in."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "layout",
          "model": { "id": "eng.cyber.zones.layout", "after": 0 },
          "title": "A typical plant layout",
          "teach": [
            "A common layout in a plant: an office zone, a DMZ (in-between network), a zone for plant-wide systems such as MES, historian and SCADA server, a cell zone per line with PLCs and HMIs, and a zone of its own for the safety system.\n\nZones do not have to follow the layers of a plant model, such as the well-known Purdue model: they follow the risk."
          ],
          "why": [
            "Several layers should stand between the internet and the machines. The in-between network and the plant-wide systems zone keep the cells from being reached straight from the office. Zones follow risk, not the layers on a drawing."
          ],
          "simpler": [
            "Think of a harbour with an outer gate, a customs area, a warehouse zone and then the quays. A truck passes each checkpoint in turn. The plant layout works the same way: office, in-between network, plant systems and then the cells with the machines."
          ],
          "example": {
            "kind": "worked",
            "text": "A food plant has an office, a DMZ, plant-wide systems (MES, historian), three production lines and an ammonia cooling plant with a safety system.\n\nStep 1, zones: office, DMZ, plant systems, line 1, line 2, line 3, cooling, safety system of the cooling: eight zones. Step 2, conduits: office–DMZ, DMZ–plant systems, plant systems to each line (three), plant systems–cooling, cooling–safety system: seven conduits. Step 3: the cooling only sends measurements out, so it gets a data diode. Step 4: for each conduit, note which ports and which direction."
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "finer",
          "title": "How fine, and hidden paths",
          "teach": [
            "Experts debate how fine to go: one zone per line or per hall? Finer gives more control, but more conduits and rules to maintain.\n\nTypical mistake: zones on paper, while in reality everything hangs on one switch in one VLAN (virtual network). Or USB sticks and a 4G modem as invisible conduits. Sharp question: “Which connections really go in and out of this zone, including USB and 4G?”"
          ],
          "why": [
            "A zone only exists if its boundary is real. A shared switch, a USB stick or a 4G modem goes around the boundary and turns the zone into a drawing. Finer zones give more control but add rules to maintain."
          ],
          "simpler": [
            "Think of a house with a fence drawn on the plan. If the fence has a gap, or a ladder leans against it, the fence on paper protects nothing. USB sticks and 4G modems are the gaps and ladders of a plant, so they have to be counted too."
          ],
          "ask": [
            "r2"
          ]
        }
      ],
      "said": "What the OT engineer says: “Nice drawing, but the service technician just plugs a laptop into the line 2 switch. That is a conduit too.”",
      "recall": [
        {
          "q": "IEC 62443, the standard for securing plant systems, divides a network into zones (shielded parts). What is the first step in doing that?",
          "options": [
            "Buying a firewall for the production lines with the most PLCs",
            "Replacing the line’s PLCs with newer models that have security built in",
            "Defining and bounding the system under consideration",
            "Copying the zones from the layers of the Purdue model"
          ],
          "answer": "Defining and bounding the system under consideration",
          "why": "First know what you are looking at and where it ends; then the risks, and only then the zones and conduits."
        },
        {
          hint: 'Draw it: what is new on the drawing, and what ties it to the rest?',
          "q": "A food plant has divided its network into shielded parts (zones). Between two zones runs a guarded passage. A sixth production line is added that only needs to talk to the zone of the plant-wide systems. What do you add to the drawing?",
          "options": [
            "A zone for the line and a guarded passage to those systems",
            "A zone for the line; the passage is there already for the other lines",
            "A guarded passage; the line goes into the zone of the plant systems",
            "Nothing: the line hangs on the same switch as the five other lines"
          ],
          "answer": "A zone for the line and a guarded passage to those systems",
          "why": "The line gets its own zone, so that an infection on line 6 does not hit every line at once. Its passage, a conduit, you record separately: which traffic may pass, in which direction and who owns it. A shared switch only says where the cable goes, not what is shielded."
        },
        {
          "q": "You are drawing how the plant network is divided into shielded parts and which connections run between them. A colleague says: “Put the technicians’ USB sticks on it too.” Why is he right?",
          "options": [
            "A stick makes the network in that part noticeably slower",
            "A stick can power a controller and upset it",
            "The standard for plant security bans sticks in such a part",
            "A stick carries data inside, around the firewall"
          ],
          "answer": "A stick carries data inside, around the firewall",
          "why": "A firewall only checks what comes over the network. A technician simply walks in with the stick, and any virus on it comes along. So it is a connection too, and you have to manage it: by scanning it on a separate PC first, for example. The standard does not ban sticks."
        },
        {
          hint: 'Think of the diode from electronics. Which of its properties would be useful between two networks?',
          "q": "A water company wants to send readings from the installation to the office. Nobody from outside may get into the installation through that cable. It puts a data diode in between. What does that device do?",
          "options": [
            "It physically lets data go one way only",
            "It encrypts the data between the two parts",
            "It splits the data over two cables",
            "It stores the data for later investigation"
          ],
          "answer": "It physically lets data go one way only",
          "why": "A firewall is software with rules, and there can be a mistake in those. A data diode has just a transmitter on one side and a receiver on the other. So the readings do reach the office, but an attacker cannot send anything back that way."
        },
        {
          "q": "You divide a plant network into shielded zones. Which of these get a zone of their own, or are kept apart? Select all that apply.",
          "kind": "all",
          "options": [
            "The safety system (SIS) of the plant",
            "Wireless devices on the plant floor",
            "Three PLCs of one line, same owner, same risk",
            "Devices of outside parties"
          ],
          "answers": [
            "The safety system (SIS) of the plant",
            "Wireless devices on the plant floor",
            "Devices of outside parties"
          ],
          "why": "A safety system, wireless devices and outside parties each carry their own risk. Devices with the same function, risk and owner belong together."
        },
        {
          "q": "The IEC 62443 standard describes how to divide a plant network into shielded parts (zones) with guarded passages (conduits). Put the steps in order.",
          "kind": "order",
          "items": [
            "Decide which system you are looking at and where it ends",
            "Make a first, rough risk assessment",
            "Divide the system into shielded parts and passages",
            "Assess the risk of each part in detail",
            "Record the requirements and have the owner approve them"
          ],
          "why": "If you do not know which system you are looking at, you cannot judge any risk. The first, rough assessment shows what is dangerous and so must be kept apart; that gives you the division. Only once the parts exist can you look at each in detail. The requirements follow from those details."
        }
      ],
      "situation": {
        "scene": "The OT engineer of a chemical company has drawn a zone layout with six zones. The network administrator says: “I’ll just put everything in VLAN 20, that keeps it simple.”",
        "ask": "How do you help the two of them meet?",
        "model": "One VLAN is simple, but then everything can reach everything and the drawing is just paper. Can we give each zone its own VLAN, with the firewall between them as the conduit? Then we make a list together per conduit: which ports, which direction, who owns it. That stays manageable and matches the drawing.",
        "rubric": [
          "Explains that one VLAN cancels out the zones",
          "Proposes a VLAN per zone with the firewall as conduit",
          "Proposes a shared conduit list with owners"
        ]
      },
      "sayIt": "Explain to a network administrator in 60 seconds how you divide a plant into zones and conduits.",
      "terms": [
        {
          "term": "System under consideration",
          "def": "The bounded installation you assess: what belongs to it and where it ends."
        },
        {
          "term": "Risk assessment",
          "def": "Working out what can go wrong, how likely it is and what the consequences are."
        },
        {
          "term": "Zone",
          "def": "Group of devices with the same security requirements, such as one production line."
        },
        {
          "term": "Conduit",
          "def": "Controlled connection between two zones, with recorded ports, direction and owner."
        },
        {
          "term": "Safety system",
          "def": "SIS: system that automatically shuts an installation down safely in danger."
        },
        {
          "term": "Data diode",
          "def": "Hardware that physically lets traffic go one way only."
        }
      ]
    },
    {
      "id": "eng.cyber.seclevels",
      "gist": "A security level says which attacker a zone must withstand; compare target (SL-T) and achieved level (SL-A) for each foundational requirement.",
      "title": "Security levels: how strict per zone",
      "pre": [
        {
          "q": "The IEC 62443 standard gives each part of a plant network a security level (SL), from 1 to 4. The higher it is, the stronger the attacker you want to stop. How does level 3 differ from level 2?",
          "options": [
            "Level 3 is for parts with a firewall, level 2 for parts without",
            "Level 3 asks for a second firewall and a longer password",
            "Level 3 assumes an attacker who knows plant technology",
            "Level 3 is for a part with more devices than level 2"
          ],
          "answer": "Level 3 assumes an attacker who knows plant technology",
          "why": "At level 2 you think of someone who wants to get in on purpose with simple means. At level 3 the attacker knows how a PLC works and has more money and time. So the level does not prescribe a number of firewalls: it says whom you are arming yourself against."
        }
      ],
      "parts": [
        {
          "id": "levels",
          "model": { "id": "eng.cyber.seclevels.levels", "after": 0 },
          "title": "Four levels of attacker",
          "teach": [
            "A security level (SL) says how strong an attacker a zone must withstand. SL 1: accidental or casual misuse, such as a technician plugging in the wrong laptop. SL 2: deliberate, with simple means and general skills. SL 3: deliberate, with sophisticated means, knowledge of industrial systems and moderate resources, such as an organised criminal group. SL 4: the same with extensive resources and high motivation, such as a state."
          ],
          "why": [
            "Plants face different attackers, so the standard names the attacker a zone must hold off. That turns “how secure is secure enough” into a concrete choice for each zone."
          ],
          "simpler": [
            "Think of bike locks. A thin lock stops a passer-by with a sudden idea. A thick one stops a thief with a tool. A garage vault is meant for a professional crew. A security level says which kind of intruder you design the lock for."
          ],
          "ask": [
            "r2",
            "r5"
          ]
        },
        {
          "id": "kinds",
          "title": "Target, capability, achieved",
          "teach": [
            "There are three kinds. The target level (SL-T) follows from the risk assessment: this is how strict this zone must be. The capability level (SL-C) is what a component or system can deliver, if it is set up correctly. The achieved level (SL-A) is what you have really reached in practice.\n\nIf the achieved level is below the target, you have a gap and need extra measures."
          ],
          "why": [
            "Three levels answer three questions: what the zone needs, what a product can do, and what you really have. Comparing them shows where the gap is."
          ],
          "simpler": [
            "Think of an exam. The target is the pass mark, the capability is what the student can do on a good day, and the achieved level is the actual result. The gap between result and pass mark shows what still needs extra measures."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "vector",
          "title": "A row of seven",
          "teach": [
            "An SL is not one number but a row of seven: one per foundational requirement. The seven are: identification and authentication, use control, system integrity, data confidentiality, restricted data flow, timely response to events and resource availability.\n\nA cell zone may, for example, have target 2 for most requirements, but 3 for restricted data flow, because a vulnerable safety system sits behind it."
          ],
          "why": [
            "A zone can be strong in one respect and weak in another, such as good at login but poor at limiting data flow. One number would hide that, so each requirement gets its own level."
          ],
          "simpler": [
            "Think of a school report with a grade per subject instead of one average. A student can score high in maths and low in languages. The row of seven levels shows where a zone is strong and where it falls short."
          ],
          "example": {
            "kind": "faded",
            "text": "A cell zone has as its target level, per foundational requirement 1 to 7: 2, 2, 2, 1, 3, 2, 2. The new HMI you want to install has as its capability level: 1, 2, 2, 1, 2, 2, 2. Requirement 1 (identification and authentication) falls short because the HMI only knows a shared login.",
            "ask": "On which foundational requirements does the HMI fall short, and which measure fits each?",
            "reveal": "Two gaps: requirement 1 (capability 1, target 2) and requirement 5, restricted data flow (capability 2, target 3).\n\nRequirement 1: personal logins through a central service, or a compensating control such as badge login on a layer in front of it. Requirement 5: solve it at zone level, with a conduit with strict firewall rules or a data diode. The other five requirements are met."
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "choose",
          "title": "Choosing levels in practice",
          "teach": [
            "In practice many plants choose target 2 for ordinary cell zones and 3 for critical parts; target 4 is rare and expensive. Ask suppliers for the capability level per component, preferably shown with a certificate under IEC 62443-4-2 (such as ISASecure), otherwise with their own declaration.\n\nIf a component has a lower capability level than the zone’s target, you make up for it with measures at zone level, such as a stricter conduit."
          ],
          "why": [
            "Higher levels ask for more protection and cost more, and most plants face attackers of ordinary skill. So a level is raised only where the risk is high, and the rest is made up at zone level."
          ],
          "simpler": [
            "Think of the locks of a house. The front door gets a strong lock, the garden shed a simple one, and a weak window latch is secured with a bar. Plants choose levels the same way: strict where the risk is high, and extra measures around a weak part."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "marketing",
          "title": "Reading a supplier’s claim",
          "teach": [
            "Experts warn about marketing: “our PLC is SL 2” means at most capability level 2, and only if set up correctly. It says nothing about your zone.\n\nTypical mistakes: demanding target 4 everywhere, which is unaffordable, or picking a target level without a risk assessment behind it. Sharp question: “Which target level belongs to this zone, and which risk assessment is it based on?”"
          ],
          "why": [
            "A product’s level only says what it could deliver in the best set-up. Your zone also depends on how it is configured and what surrounds it, so the label on a product cannot answer for the zone."
          ],
          "simpler": [
            "Think of a car sold as five-star safe. The rating describes the car under test conditions, not how you drive it and not whether the belts are on. A component with a security level is the same: the zone only reaches that level if everything around it is set up well."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What the supplier says: “Our PLC is certified for SL 2.” What the OT engineer says back: “Good. And how do I set it up so my zone reaches that too?”",
      "recall": [
        {
          hint: 'The supplier states this number before the component is in your plant. What can the supplier know at that moment, and what not?',
          "q": "A supplier says that its machine controller (PLC) can handle security level 2. The IEC 62443 standard calls that the capability level (SL-C). What do you then know about your installation?",
          "options": [
            "Which level your part of the network really reaches now",
            "How many attacks on the installation it stops a year",
            "Which level your part of the network needs to have",
            "What the component can reach, if you set it up properly"
          ],
          "answer": "What the component can reach, if you set it up properly",
          "why": "The number is about the product, not about your plant. If you leave the default password in place, you do not reach the level. What a part of your network really achieves (SL-A) therefore also depends on the settings and on the devices around it."
        },
        {
          "q": "IEC 62443 works with target levels for security. A production cell is above target on integrity and availability, and below it on keeping data secret. A manager says: “On balance we meet the target.” What is the right reply?",
          "options": [
            "Agreed: two above target make up for one below it, so the zone passes",
            "Agreed: a plant puts availability first, so a confidentiality gap does not count",
            "Not so: a requirement is met or missed on its own, so secrecy is still a gap",
            "Not so: a zone is rated at its weakest point, so the other two drop to that level too"
          ],
          "answer": "Not so: a requirement is met or missed on its own, so secrecy is still a gap",
          "hint": "What does strength in one area do for another?",
          "why": "The standard sets seven kinds of requirements, and each kind has its own target. That the cell keeps running does not help if someone copies the recipes. So the gap in secrecy needs its own measure, such as encryption or giving fewer people access."
        },
        {
          "q": "The IEC 62443 standard has security levels from 1 (against mistakes) to 4 (against the heaviest attackers). A dismissed driver wants revenge. He tries to get into the plant network with a password he still remembers. He knows nothing about machine controls. What is the lowest level that is meant to stop someone like him?",
          "options": [
            "Level 2: he means harm, and his means are simple",
            "Level 4: he has a strong reason to keep on trying",
            "Level 1: he is no hacker and he works on his own",
            "Level 3: he knows the company and its people from inside"
          ],
          "answer": "Level 2: he means harm, and his means are simple",
          "why": "He comes on purpose, so this is more than the mistake of level 1. His means is an old password: level 2. For level 3 an attacker has to know the technology of the plant, not just the people. Level 4 adds a great deal of money and time; a strong reason alone is not enough."
        },
        {
          "q": "A supplier says: “Our machine controller is certified for security level 2, so your part of the network now reaches level 2 as well.” What is wrong with that?",
          "options": [
            "A supplier may not judge a product of its own",
            "One component does not speak for the whole part",
            "The standard is for networks and not for devices",
            "The controller has to be tested again at your plant"
          ],
          "answer": "One component does not speak for the whole part",
          "why": "The controller (PLC) is one device, and its certificate may well be right. Whether the whole part of the network, a zone, reaches level 2 also depends on the other devices, the passages and the settings. A certified PLC that still has its default password hardly stops an attacker."
        },
        {
          "q": "A plant chooses for each part of its network how strongly it must be secured: from 1 (against mistakes) to 4 (against attackers with very large means). What is sensible? Select all that apply.",
          "kind": "all",
          "options": [
            "Level 2 for ordinary lines, level 3 for the most critical ones",
            "Choosing level 4 everywhere, to be on the safe side",
            "Asking suppliers which level their device can handle",
            "Putting a weaker device behind a stricter firewall"
          ],
          "answers": [
            "Level 2 for ordinary lines, level 3 for the most critical ones",
            "Asking suppliers which level their device can handle",
            "Putting a weaker device behind a stricter firewall"
          ],
          "why": "You choose per part, by what can go wrong there. Level 4 everywhere costs a great deal of money without the risk calling for it. Only the supplier knows what a device itself can handle. If that is too little, you need not replace it at once: you can guard the way to it more strictly."
        },
        {
          "q": "The IEC 62443 standard has four security levels (SL), each against a stronger attacker. Four plants say whom they want to keep out. Which level fits whom?",
          "kind": "match",
          "pairs": [
            [
              "SL 1",
              "A colleague who changes a setting on the wrong screen by accident"
            ],
            [
              "SL 2",
              "A schoolboy who logs in on purpose with a password he found online"
            ],
            [
              "SL 3",
              "A gang that wants a ransom and knows how a PLC works"
            ],
            [
              "SL 4",
              "A foreign service that knows the installation and spends years on it"
            ]
          ],
          "why": "The levels rise in intent, knowledge and means. Against a mistake a password on the screen already helps; against a state you need far more. So for each part of the plant you choose a level that fits whom you can really expect."
        }
      ],
      "situation": {
        "scene": "At a pharmaceutical company, the new security manager wants target level 4 for every zone. The OT manager finds that unaffordable and wants to record “nothing at all”.",
        "ask": "How do you help them to a defensible choice?",
        "model": "Target 4 everywhere is unaffordable, and recording nothing gives no footing. Let us do a short risk assessment per zone: what is the worst outcome and who would try it? That will probably give 2 for ordinary lines and 3 for the critical parts. That choice we can explain to a regulator or auditor.",
        "rubric": [
          "Acknowledges both positions",
          "Proposes a risk assessment per zone as the basis",
          "Arrives at a differentiated target level that can be defended"
        ]
      },
      "sayIt": "Explain to an OT manager in 60 seconds the difference between target level, capability level and achieved level.",
      "terms": [
        {
          "term": "Security level",
          "def": "Level 1 to 4 saying how strong an attacker a zone must withstand."
        },
        {
          "term": "Target level",
          "def": "SL-T: the security level a zone must reach according to the risk assessment."
        },
        {
          "term": "Capability level",
          "def": "SL-C: the security level a component can deliver if set up correctly."
        },
        {
          "term": "Achieved level",
          "def": "SL-A: the security level a zone really reaches in practice."
        },
        {
          "term": "Foundational requirement",
          "def": "One of IEC 62443’s seven security areas, such as identification or restricted data flow."
        }
      ]
    },
    {
      "id": "eng.cyber.otpatch",
      "gist": "Patch in OT by risk: first what is reachable and actually exploited; while patching is not possible, a compensating control reduces the risk.",
      "title": "Remote access and patching in OT",
      "pre": [
        {
          "q": "The operating screens of a line have a flaw with a severity score of 9.8 out of 10. The machine builder has not approved the update yet, and the line cannot stop until August. What do you do now?",
          "options": [
            "Update today, even without approval, because 9.8 is critical",
            "Wait: without the builder’s approval you cannot do anything yet",
            "Disconnect the screens and run the line by hand until August",
            "Limit access to the screens now, and update them in August"
          ],
          "answer": "Limit access to the screens now, and update them in August",
          "why": "An update the builder has not tested can stop the line. Just waiting leaves the hole open for months. So let the firewall pass only the necessary traffic to the screens now: a compensating control. In August you install the update, once the builder has approved it."
        }
      ],
      "parts": [
        {
          "id": "remote",
          "title": "Safe remote access",
          "teach": [
            "Remote access runs through a jump host, a controlled stepping-stone computer in the plant network that outside technicians must pass. Good practice on top: a personal account per technician, MFA, a session the plant releases each time and then closes again, a time window, recording or logging of what happens, and access to only that one machine.\n\nIn incident reports, poorly secured remote access keeps coming back as a way in, often through software that is always on."
          ],
          "why": [
            "Remote access is a door that is open to the outside by design. Tying it to a person, a session and a log keeps the door shut when nobody needs it, and shows who went through."
          ],
          "simpler": [
            "Think of a builder who must work in your house while you are away. You do not give the builder a key for good. You open the door for the job, note who came in and when, and lock up when he leaves."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "cvss",
          "title": "CVE, CVSS and KEV",
          "teach": [
            "A CVE (Common Vulnerabilities and Exposures) is the public number of a known vulnerability, such as CVE-2017-0144: the Windows flaw NotPetya used in 2017. The CVSS score (Common Vulnerability Scoring System) gives the severity from 0 to 10.\n\nBut in OT the score alone is not enough. What counts is: can an attacker reach the flaw from where that attacker is, and is it already being exploited? CISA’s KEV catalogue (known exploited vulnerabilities) lists flaws that are demonstrably exploited: a stronger signal than the score."
          ],
          "why": [
            "A score measures how bad a flaw could be in general, not whether anyone can reach it in your plant or is using it. Reachability and actual use decide the real risk."
          ],
          "simpler": [
            "Think of a storm warning that says the storm is very severe. It does not tell you whether it will pass over your village. For a flaw, the score is how severe the storm is. You still ask: can it reach us, and is it already hitting others?"
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "process",
          "title": "The patch process",
          "teach": [
            "IEC TR 62443-2-3 describes the patch process in steps. Know what you have (the asset inventory). Follow advisories from suppliers and from CISA (ICS advisories). Assess whether the flaw affects you. Wait for the qualified patch: the supplier’s approval for your system. Test on a test system or one line. Install in the patch window, a planned stop. Make sure you can go back (back-out plan)."
          ],
          "why": [
            "A patch can break a machine as easily as fix it. So each step guards against that: know what is affected, wait for approval, test, and keep a way back before touching a running line."
          ],
          "simpler": [
            "Think of a pilot before take-off: which plane, read the notices, test the controls, and only then go, with a plan for if something fails. Patching a plant follows that routine, because a line cannot simply be restarted when a patch goes wrong."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "compensate",
          "title": "Compensating controls",
          "teach": [
            "While patching is not possible, or not yet, a compensating control lowers the risk. Examples: a stricter firewall rule, switching off an unused service or port, letting only approved programs run (application whitelisting), removing the route to the internet, or extra monitoring.\n\nA stronger form is virtual patching: an intrusion prevention system in the network that recognises and blocks attacks on that specific flaw. Record every such control with an end date, otherwise temporary becomes permanent."
          ],
          "why": [
            "A flaw can only be abused if the attacker can reach it. Blocking the route, switching off the service or watching the traffic lowers the risk without touching the machine itself."
          ],
          "simpler": [
            "Think of a broken lock on a shed that cannot be replaced until spring. Meanwhile you put a bar across the door, a light on the path and a note to check it. Compensating controls are the bar and the light: they lower the risk until the real fix, and you note when to remove them."
          ],
          "ask": [
            "r1",
            "r5"
          ]
        },
        {
          "id": "balance",
          "title": "Patch by risk",
          "teach": [
            "Experts clash between “patch everything” and “if it runs, leave it”. The sensible middle is risk-based: first what is reachable and really exploited, the rest in ordinary stops.\n\nTypical mistakes: no asset inventory, so when an advisory comes nobody knows whether you are affected; and the builder’s remote support software that is always on. Sharp question: “How long from a critical advisory to the patch on our lines, and what do we do in the meantime?”"
          ],
          "why": [
            "Patching everything at once is impossible with few planned stops, and doing nothing leaves exploited flaws open. Ordering by reach and use spends the few stops where an attacker would really strike."
          ],
          "simpler": [
            "Think of a fire chief with only a few trucks on a hot summer day. The chief sends them first to the buildings that are most exposed and already smoking, not to the ones that merely look old. Patching in OT works that way: the few stops go to the most exposed and exploited flaws."
          ],
          "example": {
            "kind": "faded",
            "text": "36 HMIs need a security patch. Each planned stop allows 6 of them: test, install, restart and check. There is a planned stop every 6 weeks.\n\nThe HMIs reachable from the DMZ carry the most risk.",
            "ask": "How long until all 36 HMIs are patched, and what do you do until then?",
            "reveal": "36 / 6 = 6 stops; 6 × 6 weeks = 36 weeks, about eight months.\n\nIn the meantime: patch the HMIs reachable from the DMZ first, block the flaw’s port from outside the zone (a compensating control, with an end date), and watch traffic to that port more closely. Also ask whether one extra short stop could halve the lead time."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What the machine builder says: “We haven’t tested that patch on your version yet. Give us two weeks; until then, block port 445 from outside the zone.”",
      "recall": [
        {
          "q": "A supplier reports a flaw in a device you have too. The severity score (CVSS) is 9.8 out of 10. Your boss asks whether the plant is in great danger now. What can you say on the basis of that score?",
          "options": [
            "That the flaw itself is severe; our own risk still has to be checked",
            "That attackers are using the flaw at other companies right now",
            "That the plant is in great danger and the device must go off today",
            "That the supplier already has an approved update ready for us"
          ],
          "answer": "That the flaw itself is severe; our own risk still has to be checked",
          "why": "The score looks only at the flaw: how easy is it to abuse, and what damage does it do? It does not know whether your device sits behind a firewall. So check yourself whether an attacker can reach it, and in the KEV list whether the flaw is really being abused."
        },
        {
          "q": "The controller (PLC) of a line has a critical flaw. The supplier has an update, but it cannot be installed until the yearly stop, eight months away. What do you do in the meantime?",
          "options": [
            "Limit access to the PLC, with an end date attached",
            "Nothing, because the flaw goes away at the yearly stop",
            "Shut the line down and wait for the yearly stop",
            "Install the update now anyway, while the line is running"
          ],
          "answer": "Limit access to the PLC, with an end date attached",
          "why": "A compensating control, such as a stricter firewall rule, makes abuse harder while the flaw is still there. Without an end date everyone forgets that an update still has to come. Updating while the line runs can make the machine stop or move unexpectedly."
        },
        {
          "q": "The machine builder sometimes has to get into your machine from his office, to solve a fault. Hackers often come in through such a connection. Which arrangement is safest?",
          "options": [
            "One account with two-step login, that stays open for convenience",
            "An account per technician with two-step login, that you open each time",
            "Support software on the operator screen that stays on, for quick help",
            "A separate 4G modem in the cabinet, outside the plant network"
          ],
          "answer": "An account per technician with two-step login, that you open each time",
          "why": "That way you know who is in, when and what the technician did, and the door is only open when needed. An account that stays open, support software that stays on or a separate modem is also a way in when nobody has asked for help. IT often does not even know that a modem in the cabinet is there."
        },
        {
          hint: 'You can only patch a few flaws this quarter and many score high. What would help you choose?',
          "q": "CISA, the US cyber agency, keeps a list of flaws: the KEV catalogue. Why does it often tell a plant more than the severity score (CVSS) of a flaw alone?",
          "options": [
            "It gives a higher score than CVSS for OT flaws",
            "It lists flaws that were found in European products and systems",
            "It shows which flaws are demonstrably being exploited",
            "It replaces the supplier’s approval for a patch"
          ],
          "answer": "It shows which flaws are demonstrably being exploited",
          "why": "With few stops you want to close the flaws attackers really use first. A high score on an unreachable flaw can wait."
        },
        {
          "q": "A new flaw is known in devices like the ones in your plant. Put the steps of updating (patching) in order.",
          "kind": "order",
          "items": [
            "Know what you have: the asset inventory",
            "Assess whether the flaw affects you",
            "Wait for the supplier’s approval",
            "Test on a test system or one line",
            "Install in the patch window, with a way back"
          ],
          "why": "Without a list you do not know whether you have that device. If the flaw does not affect you, it ends there and you save a stop. An update the supplier has not approved need not be tested. And only after a successful test do you dare put it on the line, with a way to go back."
        },
        {
          "q": "A supplier reports a flaw in a device you use. Four terms come up in the message and in your talk about it. What does each mean?",
          "kind": "match",
          "pairs": [
            [
              "CVE",
              "The public number of a known vulnerability"
            ],
            [
              "CVSS",
              "A severity score from 0 to 10"
            ],
            [
              "KEV catalogue",
              "A list of flaws that are demonstrably exploited"
            ],
            [
              "Virtual patching",
              "Stopping attacks on the flaw in the network, without an update"
            ]
          ],
          "why": "A CVE names the flaw and CVSS scores it in general. The KEV list shows what is really exploited, and virtual patching blocks that in the network while the machine stays as it is."
        }
      ],
      "situation": {
        "scene": "A robot cell supplier wants remote support software running permanently on the HMIs: “Then we can fix breakdowns at once, at night too.”",
        "ask": "What do you say, and what do you offer?",
        "model": "We want quick help too. But software that is always on is an open door to our line. We offer access through our jump host: a personal account per technician with MFA, a session our service desk releases within five minutes, at night too, with logging. We put that in the service contract.",
        "rubric": [
          "Acknowledges the wish for quick help",
          "Explains why always-on access is a risk",
          "Offers access through a jump host with MFA, per-session release and logging"
        ]
      },
      "sayIt": "Explain to a production manager in 60 seconds why in OT you do not install every patch at once, and what you do in the meantime.",
      "terms": [
        {
          "term": "Remote access",
          "def": "Logging in to systems from outside, for example by a machine builder."
        },
        {
          "term": "CVE",
          "def": "Public number of a known vulnerability, such as CVE-2017-0144."
        },
        {
          "term": "CVSS",
          "def": "Score from 0 to 10 for the severity of a vulnerability."
        },
        {
          "term": "KEV catalogue",
          "def": "CISA’s list of vulnerabilities that are demonstrably being exploited."
        },
        {
          "term": "Virtual patching",
          "def": "Blocking attacks on one known flaw in the network, for example with an intrusion prevention system, until the real patch is in."
        },
        {
          "term": "Compensating control",
          "def": "Another protection that lowers the risk while a system cannot be patched (yet); record it with an end date."
        }
      ]
    },
    {
      "id": "eng.cyber.nis2",
      "gist": "NIS2 is the European cybersecurity directive; in the Netherlands it became the Cyberbeveiligingswet, with a duty of care, reporting, registration and supervision.",
      "title": "NIS2 and the Dutch Cybersecurity Act",
      "pre": [
        {
          "q": "In the autumn of 2026 a director says: “That Dutch cyber act is not coming until 2028. We have plenty of time.” What is right?",
          "options": [
            "The Dutch act has applied since August 2026",
            "The Dutch act starts sooner, in early 2027",
            "The Dutch act has applied since October 2024",
            "The Dutch act does indeed start in 2028"
          ],
          "answer": "The Dutch act has applied since August 2026",
          "why": "Countries had to put the European rules of NIS2 into their own law by 17 October 2024, but the Netherlands was late. The Cybersecurity Act took effect on 15 August 2026. So a company it covers must already report incidents and register."
        }
      ],
      "parts": [
        {
          "id": "directive",
          "title": "A directive, not a law",
          "teach": [
            "NIS2 is a European directive (Directive (EU) 2022/2555) on the cybersecurity of important organisations. It follows the first NIS directive of 2016 and covers many more sectors and companies.\n\nA directive does not work directly: each country must turn it into its own law. The deadline for that was 17 October 2024. Many countries, the Netherlands among them, were late."
          ],
          "why": [
            "An EU directive sets a goal and leaves the route to each member state, so it binds nobody until a national law exists. That is why deadlines and national laws can differ."
          ],
          "simpler": [
            "Think of a head office sending every branch the same instruction: reach this result by this date. Each branch writes its own local rules to get there. The directive is the instruction, and each country’s law is the branch’s version."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "dutch",
          "title": "The Dutch act and its date",
          "teach": [
            "In the Netherlands that law is the Dutch Cybersecurity Act. It replaces the older Network and Information Systems Security Act. The House of Representatives passed it on 15 April 2026, the Senate on 7 July 2026, and according to the official Bulletin of Acts and Decrees (2026, 187 and 189) it has applied since 15 August 2026.\n\nThe details are in a supporting decree and ministerial regulations. Legislation can still be adjusted: check the current state with the NCSC."
          ],
          "why": [
            "A law takes several steps: both chambers vote and a supporting decree fills in the details. So the date it applies can lag the European deadline, and the details can still change."
          ],
          "simpler": [
            "Think of a road project. The plan is approved by council and province, and the exact rules for the crossings are written afterwards. Until the last paper is signed, a detail can still shift. That is why you check the current state with the NCSC."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "four",
          "title": "Four obligations",
          "teach": [
            "The act imposes four things. The duty of care: take appropriate measures to secure your systems. The reporting obligation: report serious incidents quickly. The registration obligation: register with the NCSC (National Cyber Security Centre) with your details and sector. And supervision: per sector a regulator checks that you do it; for makers of electronics, electrical equipment, machinery and vehicles that is the Dutch Authority for Digital Infrastructure (RDI).\n\nOn top of that, the board itself is responsible."
          ],
          "why": [
            "A rule works only if someone must act, can be found, tells what went wrong and is checked. The four obligations cover exactly that: care, registration, reporting and supervision."
          ],
          "simpler": [
            "Think of a restaurant. It must keep the kitchen clean, report a food poisoning at once, be in the register of the food authority, and be inspected now and then. The act asks the same four things of a plant: care, reporting, registration and supervision."
          ],
          "ask": [
            "r2",
            "r5"
          ]
        },
        {
          "id": "reach",
          "title": "Who feels it",
          "teach": [
            "For manufacturing this is new. According to reports from August 2026, an estimated 8,000-plus Dutch organisations fall under the act, and shortly after the start fewer than half had registered.\n\nEven those not covered feel it: customers who are covered must assess their suppliers. So a supplier gets questionnaires and contract requirements on security."
          ],
          "why": [
            "A covered customer is itself answerable for its suppliers, so it passes the demands down the chain. A supplier can feel the law without falling under it."
          ],
          "simpler": [
            "Think of a restaurant that must prove its kitchen is clean. It also asks its vegetable supplier how it washes and stores the produce. The supplier is not inspected by the authority, but he still gets the questions. Suppliers of covered customers feel the act in the same way."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "board",
          "title": "Not just an IT project",
          "teach": [
            "Experts debate the burden on mid-sized companies against the need, now that ransomware stops plants.\n\nTypical mistake: treating it as an IT project. The act puts responsibility with the board, and the measures also touch purchasing, production and HR. Sharp question: “Have we established whether the Dutch Cybersecurity Act covers us, and are we registered with the NCSC?”"
          ],
          "why": [
            "The measures touch purchasing, production and HR, and only the board can decide across those. So the law puts responsibility with the board, and an IT-only approach falls short."
          ],
          "simpler": [
            "Think of safety at work. It does not belong to one department; the director is answerable and every department takes part. The cyber act treats security the same way: the board is responsible, and the first steps are about who owns it and what is missing."
          ],
          "example": {
            "kind": "worked",
            "text": "After an article about the new act, the managing director of a machine builder asks: “What do we need to do this month?”\n\nStep 1: establish whether we are covered, based on sector and size. Step 2: if so, register with the NCSC through its portal, mijn.ncsc.nl. Step 3: appoint one owner who reports to the board. Step 4: a first scan of the duty of care: what do we have, what is missing? Step 5: test the reporting route: who reports, within what time, where? Step 6: have the board approve the measures."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What the compliance officer says: “This is not an IT project. The board signs off the measures and must take a training itself.”",
      "recall": [
        {
          hint: 'The rule comes from Brussels. Does every kind of EU rule apply in a country straight away, or are there differences?',
          "q": "NIS2 comes from the European Union. Still, the Netherlands made its own law for it: the Cybersecurity Act. A colleague asks why that was needed. What do you say?",
          "options": [
            "NIS2 is for other sectors, and ours are covered in our own law",
            "NIS2 is a directive, and countries must turn it into their own law",
            "NIS2 is a regulation, and it applies once a country agrees to it",
            "NIS2 is a certificate, and our own law obliges companies to get it"
          ],
          "answer": "NIS2 is a directive, and countries must turn it into their own law",
          "why": "A directive says what countries must achieve; each country arranges that in its own law. So you read in the Dutch act what your company must do. A regulation, such as the GDPR on privacy, does apply in every country straight away."
        },
        {
          "q": "NIS2 is an EU directive that countries had to put into their own law by 17 October 2024. The Dutch act only applies from 15 August 2026. What does that tell you?",
          "options": [
            "The Netherlands was late, and details can still change",
            "Companies had no security duties whatsoever before August 2026",
            "The directive applied directly in the Netherlands in the meantime",
            "The EU moved its deadline to 2026"
          ],
          "answer": "The Netherlands was late, and details can still change",
          "why": "A directive needs a national law, and the Dutch one came about two years after the deadline. The dates come from the Bulletin of Acts and Decrees; details can still be adjusted."
        },
        {
          hint: 'Think of the NCSC on the day something goes wrong at your plant. What should it already have on file?',
          "q": "A plant finds out that it falls under the Cybersecurity Act. It now has to register. What does that involve?",
          "options": [
            "Putting incidents in its own logbook within 24 hours",
            "Signing up the employees who have access to the machines",
            "Signing up with the national cyber centre (NCSC)",
            "Getting a certificate and sending it to the regulator"
          ],
          "answer": "Signing up with the national cyber centre (NCSC)",
          "why": "The government does not automatically know which companies fall under the act. So you sign up with the NCSC, with your details and sector. The supervisor then knows you exist and the NCSC can reach you. Reporting incidents is a separate duty, and the act does not ask for a certificate here."
        },
        {
          "q": "A supplier is not covered by the Cybersecurity Act itself, but its customer is. What will the supplier probably notice?",
          "options": [
            "Nothing, because the act applies to organisations that are covered themselves",
            "A mandatory registration with the NCSC through its customer",
            "A fine if its customer has an incident",
            "Questionnaires and security requirements from its customer"
          ],
          "answer": "Questionnaires and security requirements from its customer",
          "why": "The customer has to keep its suppliers secure too, because an attacker can come in through a supplier. So the customer asks: how do you log in to our systems, how do you report a leak? You do not get a fine or a duty to register from that. You can, however, lose an order if you have no answer."
        },
        {
          "q": "Your company wants to start complying with the Cybersecurity Act. Put the first steps in order.",
          "kind": "order",
          "items": [
            "Establish whether we are covered, by sector and size",
            "If we are: register with the NCSC",
            "Give the duties that come with that registration to one owner",
            "That owner has us check what we have and what is missing",
            "With what comes out of that, rehearse the reporting route"
          ],
          "why": "You can only sign up once you know that you fall under the act. After that someone must be responsible, otherwise nobody checks what is missing. And you practise the reporting route only when you know what you already have, or you would be practising a plan that still has gaps."
        },
        {
          "q": "A machine factory hears that it falls under the Dutch Cybersecurity Act. The director asks you what he is now obliged to arrange. What do you say? Select all that apply.",
          "kind": "all",
          "options": [
            "Take appropriate measures to secure the systems",
            "Get the control systems of the machines certified",
            "Register the factory with the NCSC, the national cyber centre",
            "Report serious incidents quickly"
          ],
          "answers": [
            "Take appropriate measures to secure the systems",
            "Register the factory with the NCSC, the national cyber centre",
            "Report serious incidents quickly"
          ],
          "why": "These are the duty to register, the duty of care and the duty to report. That way the government knows you exist, you prevent as much as you can and it hears when things still go seriously wrong. A supervisor checks this. How you arrange security is up to you: the act does not demand a certificate for your controls."
        }
      ],
      "situation": {
        "scene": "During a board meeting at a maker of electrical equipment, the CFO says: “NIS2 is for energy companies and hospitals. We make switchgear cabinets.”",
        "ask": "How do you respond?",
        "model": "I thought so at first too, but the new act also covers parts of manufacturing, including electrical equipment, from medium-sized companies upwards. It has applied since 15 August 2026. Shall we have it checked this week whether we are covered? If so, we must register with the NCSC and the board must approve the measures.",
        "rubric": [
          "Corrects the idea that only critical sectors are covered",
          "Names the entry into force and the first obligations",
          "Proposes a concrete first step: checking whether the company is covered"
        ]
      },
      "sayIt": "Explain to a managing director in 60 seconds what NIS2 and the Dutch Cybersecurity Act are and which four things they impose.",
      "terms": [
        {
          "term": "NIS2",
          "def": "EU Directive 2022/2555 on cybersecurity of important organisations, implemented in national laws."
        },
        {
          "term": "Dutch Cybersecurity Act",
          "def": "The Dutch law implementing NIS2, in force since 15 August 2026."
        },
        {
          "term": "Duty of care",
          "def": "The obligation to take appropriate measures to secure your systems."
        },
        {
          "term": "Reporting obligation",
          "def": "The obligation to report serious incidents within fixed deadlines."
        },
        {
          "term": "Registration obligation",
          "def": "The obligation to register as an organisation with the NCSC."
        },
        {
          "term": "NCSC",
          "def": "National Cyber Security Centre: the Dutch government’s central point of contact for cybersecurity."
        }
      ]
    },
    {
      "id": "eng.cyber.scope",
      "gist": "You fall under the law in a listed sector with 50 or more employees, or with turnover and balance sheet each above €10 million.",
      "title": "Who is covered: sectors and size",
      "pre": [
        {
          "q": "A plastic injection moulding company with 120 employees makes packaging for the food industry. Is it covered by the Dutch Cybersecurity Act itself?",
          "options": [
            "Yes, because a company with more than 50 employees is covered",
            "That is not clear at once: have the sector checked",
            "Yes, because it supplies the food industry",
            "No, because plastics are expressly excluded in the act"
          ],
          "answer": "That is not clear at once: have the sector checked",
          "why": "Size alone is not enough: the sector must also be in the act. Plastics are not listed under manufacturing, but under chemicals the act also names companies that make articles from substances or mixtures. An injection moulder may fall under that. Its customers may set requirements too."
        }
      ],
      "parts": [
        {
          "id": "tests",
          "title": "Two tests: sector and size",
          "teach": [
            "Whether you are covered depends on two tests: sector and size. The sectors are in two annexes of NIS2.\n\nAnnex I lists sectors of high criticality, such as energy, transport, banking, health care, drinking water and digital infrastructure. Annex II lists other critical sectors, such as postal services, waste management, chemicals, food, manufacturing of certain products, digital providers and research."
          ],
          "why": [
            "The law targets sectors whose failure would hurt society, and organisations big enough to matter. So it uses a sector test and a size test, and you must pass both."
          ],
          "simpler": [
            "Think of a club with two entry rules: you must be in the right line of business and be big enough. Pass one and not the other and you stay out. The annexes list the lines of business, and the size rule is the second gate."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "manuf",
          "title": "Which manufacturing counts",
          "teach": [
            "Manufacturing in Annex II covers making: medical devices; computer, electronic and optical products; electrical equipment; machinery; motor vehicles and trailers; and other transport equipment. Chemicals and food (industrial production and processing, and wholesale) are separate sectors.\n\nPlastics, metal products and paper are not on that list. Yet such makers are not certainly outside: under chemicals the act also names companies that make articles from substances or mixtures. How far that reaches is not always clear. Start with your activity code (Chamber of Commerce) and the NCSC’s referral chart."
          ],
          "why": [
            "The list follows a fixed European classification of activities, so what counts depends on what you make, not on what you call yourself. A product on the list brings you in."
          ],
          "simpler": [
            "Think of a library that sorts books by a fixed code. A book goes on the shelf for its subject, not for what the cover says. A company is sorted by the activity code in its Chamber of Commerce registration, so you check the code, not the name on the door."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "size",
          "title": "The size test",
          "teach": [
            "Then size. From a medium-sized enterprise you are covered: 50 or more employees, or annual turnover and balance sheet total both above €10 million. Small and micro companies are generally outside the act, with a few exceptions, such as certain digital services.\n\nLarge is 250 or more employees, or turnover above €50 million and balance sheet above €43 million. Note: in a group, linked companies often count too, under the European SME definition."
          ],
          "why": [
            "Bigger organisations do more damage when they fail and can afford more protection. The law uses the European size definition so everyone counts the same way, including linked companies."
          ],
          "simpler": [
            "Think of a sports league that groups clubs by size. A club’s size is not only the team in your town: if it is part of a bigger club, the whole club counts. The act counts companies in the same way, so a small subsidiary of a big group may not be small."
          ],
          "ask": [
            "r0",
            "r3"
          ]
        },
        {
          "id": "entity",
          "title": "Essential or important",
          "teach": [
            "Whoever is covered is an essential entity or an important entity. Essential are mainly large organisations in Annex I. Important is the rest, including large manufacturers in Annex II, such as a big machine builder or food plant.\n\nThe obligations are the same: duty of care, reporting, registration. The difference is in supervision and the level of fines: for essential entities the regulator checks on its own initiative, for important ones usually only after a signal."
          ],
          "why": [
            "Failure at large providers of vital services hurts most, so regulators watch those without waiting for a problem. For the rest a check after a signal is enough. The duties are the same; only the oversight differs."
          ],
          "simpler": [
            "Think of an inspector for health. A large hospital gets a visit every year without any reason. A small bakery is checked mostly after a complaint. The rules for both are the same; the amount of inspection and the size of the fine differ."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "supply",
          "title": "Still in the chain",
          "teach": [
            "Those outside the act can still get requirements as a supply chain partner: a covered customer must assess its suppliers.\n\nTypical mistakes: counting only the Dutch subsidiary while the group is much larger, or thinking “we make parts, so not us” when it is electrical equipment. Experts point out the boundary is sometimes unclear; if in doubt, get legal advice. Sharp question: “What is our activity code, and how big are we including the group?”"
          ],
          "why": [
            "Attackers reach a big target through small suppliers, so covered customers must check their chain. A supplier outside the act still gets requirements through the contract."
          ],
          "simpler": [
            "Think of a chain, which is only as strong as its weakest link. A covered customer must show the whole chain holds, so it tests each link. A supplier that is not covered by the law is still tested, through questions and contract terms."
          ],
          "example": {
            "kind": "worked",
            "text": "Three companies, all three independent.\n\nA makes electric motors, 140 employees. Step 1, sector: electrical equipment, Annex II. Step 2, size: 140 is medium-sized. So: important entity.\n\nB is a food producer with 400 employees and €120 million turnover. Sector: food, Annex II. Size: large. Still an important entity, because food is in Annex II.\n\nC is a maintenance company with 80 employees that repairs machines at car makers. Sector: repair, not in the annexes. So not itself, but as a supply chain partner of the car maker, C may still get requirements."
          },
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "What the lawyer says: “First the activity code, then the size with the whole group included. Only then do we know if we are important, essential or neither.”",
      "recall": [
        {
          "q": "A company is in a sector named in the act. From what size does it fall under the Dutch Cybersecurity Act itself?",
          "options": [
            "From 10 employees, regardless of turnover and balance sheet",
            "From 250 employees, or more than €50 million turnover and €43 million balance sheet",
            "From 50 staff, or turnover and balance both over €10M",
            "A company in the sector, however small"
          ],
          "answer": "From 50 staff, or turnover and balance both over €10M",
          "why": "The act looks at companies big enough to affect many people if they fail. The line is at medium-sized. It is one or the other: 50 staff is enough, even with little turnover. The line of 250 is for large companies. Small companies are generally outside the act."
        },
        {
          "q": "The Cybersecurity Act has a list of kinds of manufacturers (Annex II of NIS2). Which of these companies are on it? Select all that apply.",
          "kind": "all",
          "options": [
            "A maker of medical devices",
            "A painting company",
            "A maker of machinery",
            "An architecture company",
            "A maker of electrical equipment"
          ],
          "answers": [
            "A maker of medical devices",
            "A maker of machinery",
            "A maker of electrical equipment"
          ],
          "why": "Medical devices, machinery and electrical equipment are listed. A painting company and an architecture company make none of those products, although they may supply a customer that is covered."
        },
        {
          "q": "The Cybersecurity Act has two lists of sectors. Energy is on the first, food on the second. A food plant with 500 employees asks: “Will the supervisor come and check us without a reason?” What do you answer?",
          "options": [
            "“Yes, because with 500 employees you are a large company.”",
            "“No, because a food plant does not fall under this act.”",
            "“Yes, because food is of vital importance to everyone.”",
            "“Usually not, that happens mainly after an incident.”"
          ],
          "answer": "“Usually not, that happens mainly after an incident.”",
          "why": "Large companies on the first list are as a rule essential: those are also checked without a reason. On the second list you are important, even if you are large. Then the supervisor usually comes after an incident or a signal. The duties are largely the same, though."
        },
        {
          "q": "The finance director says: “Our Dutch subsidiary has 48 employees, so the Cybersecurity Act does not cover us.” It belongs to a German group with 600 employees. What do you say?",
          "options": [
            "Have it checked: linked companies often count too",
            "Right, because the German group falls under German law",
            "Wrong, because 48 employees is big enough to be covered on its own",
            "Right, for the act the Dutch subsidiary counts on its own"
          ],
          "answer": "Have it checked: linked companies often count too",
          "why": "For size, the act follows the European SME definition, in which linked and partner companies often count. Then the subsidiary may still be above the threshold."
        },
        {
          "q": "Which of these organisations are in a sector that the Cybersecurity Act names? Select all that apply.",
          "kind": "all",
          "options": [
            "A drinking water company",
            "A gym",
            "A waste processor",
            "A clothing chain",
            "A food producer"
          ],
          "answers": [
            "A drinking water company",
            "A waste processor",
            "A food producer"
          ],
          "why": "Drinking water is in Annex I; waste management and food are in Annex II. A gym and a clothing chain are in neither annex."
        },
        {
          "q": "How does the Cybersecurity Act treat each of these companies?",
          "kind": "match",
          "pairs": [
            [
              "Electric motor maker with 140 staff",
              "Important entity, covered itself"
            ],
            [
              "Company with 80 staff that repairs machines at car makers",
              "Not covered itself, but gets supplier requirements"
            ],
            [
              "A large hospital group",
              "Essential entity"
            ],
            [
              "An electronics assembler with 40 staff and a small balance sheet",
              "Small, so generally outside the act"
            ]
          ],
          "why": "Sector and size decide. Electrical equipment is in Annex II and 140 staff is medium-sized; a large organisation in Annex I is essential; repairing machines is not in the annexes; small companies are generally outside."
        }
      ],
      "situation": {
        "scene": "A supplier of wiring harnesses for trucks, 70 employees, asks you: “Do we have to do anything with that new cyber law or not?”",
        "ask": "How do you help him find out?",
        "model": "Two questions. Sector: wiring harnesses can fall under electrical equipment or under parts for motor vehicles; your activity code shows that, and the NCSC has a referral chart per sector. Size: with 70 employees you are above the threshold of 50. If you find you are covered, register with the NCSC. If not, still expect requirements from your customers, because they are covered.",
        "rubric": [
          "Tests both sector and size",
          "Refers to the activity code and the NCSC referral chart",
          "Names the supply chain side if the company is not covered itself"
        ]
      },
      "sayIt": "Explain to a managing director in 60 seconds how you determine whether a plant is covered by the Dutch Cybersecurity Act.",
      "terms": [
        {
          "term": "Annex I",
          "def": "List in NIS2 of sectors of high criticality, such as energy, transport and drinking water."
        },
        {
          "term": "Annex II",
          "def": "List in NIS2 of other critical sectors, including parts of manufacturing, chemicals and food."
        },
        {
          "term": "Medium-sized enterprise",
          "def": "Company with 50 or more employees, or turnover and balance sheet both above €10 million; the lower limit for the act."
        },
        {
          "term": "Essential entity",
          "def": "Mainly large organisations in Annex I; the regulator checks them even without cause."
        },
        {
          "term": "Important entity",
          "def": "Covered organisation that is not essential; usually supervised only after a signal."
        },
        {
          "term": "Supply chain partner",
          "def": "Supplier or customer in the chain, which can get security requirements through contracts."
        }
      ]
    },
    {
      "id": "eng.cyber.dutyofcare",
      "gist": "Appropriate measures match the risk, the size and the cost; the board approves them and can be held to account for them.",
      "title": "The duty of care in practice",
      "pre": [
        {
          "q": "Under the Dutch Cybersecurity Act, who is ultimately responsible for a company’s security measures?",
          "options": [
            "The IT manager, because that person runs the systems",
            "The external IT supplier that manages the network",
            "The board, which approves them and oversees them",
            "The regulator, which prescribes the measures"
          ],
          "answer": "The board, which approves them and oversees them",
          "why": "Security costs money and sometimes downtime, and the board decides about that. So the act puts the responsibility there: approving measures, watching that they are carried out and taking training themselves. The IT manager or a supplier may do the work, but does not take over that responsibility."
        }
      ],
      "parts": [
        {
          "id": "appropriate",
          "title": "What “appropriate” means",
          "teach": [
            "The duty of care asks for appropriate measures: technical, operational and organisational, to manage the risks to your network and information systems and to prevent or limit the impact of incidents.\n\nAn appropriate measure is in proportion to the risk, the size of the company and the cost. A mid-sized plant does not have to do what a bank does. The approach is broad (all-hazards): fire or a power cut count too."
          ],
          "why": [
            "Risks differ from plant to plant, so a fixed list of measures would be too heavy for some and too light for others. Asking for proportion makes you justify the choice you made."
          ],
          "simpler": [
            "Think of the lock on a house. A cottage in a quiet village needs a decent lock, a jeweller needs a vault. Neither is wrong: the lock matches what is inside and what it costs. The duty of care asks the same of a plant."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "ten",
          "title": "The ten topics",
          "teach": [
            "NIS2 (Article 21) names ten topics you must at least cover: risk analysis and policy; incident handling; business continuity, with backups, recovery and crisis management; supply chain security (managing the risks of suppliers); security in acquisition, development and maintenance, including vulnerabilities; testing whether the measures work; basic hygiene and training; encryption (cryptography); personnel, access control and asset management; and MFA and secured communication.\n\nIn the Netherlands a supporting decree works this out further."
          ],
          "why": [
            "A plant can fail through many routes, from a bad supplier to a missing backup. Naming ten areas keeps you from guarding one door while another stands open."
          ],
          "simpler": [
            "Think of a safety check of a house. You look at the doors, windows, smoke alarm, fuse box and insurance, not only the front door. The ten topics are that checklist for cyber risks, so no area is forgotten."
          ],
          "ask": [
            "r3",
            "r4"
          ]
        },
        {
          "id": "board",
          "title": "The board is answerable",
          "teach": [
            "Management accountability is new and sharp. The board approves the measures, oversees the implementation and takes training itself so it can judge risks. Board members can be held to account: the Dutch act allows a personal fine of up to €25,000, for example if they skip that training, and for essential entities the regulator can, as a last resort, ask a court to suspend a director.\n\nFor the consultant: this is a topic for the board meeting, not only for IT."
          ],
          "why": [
            "Measures cost money and touch every department, and only the board can allocate both. By making the board answerable, the law has security decided where the budget is."
          ],
          "simpler": [
            "Think of a ship. The crew does the daily work, but the captain is answerable for the voyage and must know the risks. A board approves, oversees and learns like a captain, because it cannot hand its answerability to the engine room."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "supervision",
          "title": "Supervision and fines",
          "teach": [
            "Supervision differs. For essential entities the regulator checks even without cause. For important entities there is ex post supervision: usually only after an incident or signal.\n\nNIS2 sets maximum fines of at least €10 million or 2% of worldwide annual turnover for essential entities, and €7 million or 1.4% for important ones, whichever is higher. The Dutch act uses exactly these maxima for breaches of the duty of care and the reporting obligation, and up to €1 million for other breaches."
          ],
          "why": [
            "A regulator cannot check everyone all the time. The regulator looks ahead at sectors where failure hurts most, and reacts after a signal for the rest. Fines are tied to turnover so they sting large companies too."
          ],
          "simpler": [
            "Think of a fire brigade that inspects hospitals every year, but visits a small shop only after a complaint. The rules are the same; the checks differ. Large fines are scaled to turnover, so they also sting a big company."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "practice",
          "title": "Compliance is not a tool",
          "teach": [
            "In practice: lay the ten topics next to what exists, such as a quality system with PDCA (plan-do-check-act). ISO 27001 or IEC 62443-2-1 can serve as a framework; certification is not mandatory for most companies, and advisers disagree on it.\n\nTypical mistakes: buying a tool and calling it compliance, or a 200-page policy nobody reads. Sharp question: “Which of the ten topics can we show with evidence today?”"
          ],
          "why": [
            "A tool is one measure, while the duty of care covers ten topics and needs evidence you can show. Laying the topics next to what you already have reveals the gaps."
          ],
          "simpler": [
            "Think of a school report. Buying one expensive book is not passing the year. You go through each subject, see which are fine and which are weak, and make a plan. The first scan does that for the ten topics: what is in order, half done or missing."
          ],
          "example": {
            "kind": "faded",
            "text": "A machine builder with 180 employees, an important entity, does a first scan of the ten topics. In order: MFA on email, offline backups, an asset list for the office. Half: a policy without a risk analysis, training only for new staff. Missing: an incident procedure with reporting deadlines, requirements for suppliers with remote access, a restore test of the backups, and an asset list for the plant.",
            "ask": "Which three things do you tackle first, and why those?",
            "reveal": "First the incident procedure with reporting deadlines: the reporting obligation applies at once, and without a procedure you will not make 24 hours. Then supply chain security for remote access: a much-used way in. Then the restore test: a backup that has never been restored is a hope, not a measure.\n\nAfter that the risk analysis, because it underpins everything, and the plant asset list."
          },
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "What the managing director says: “I have to sign for this? Then I want an overview every quarter of where we stand.”",
      "recall": [
        {
          "q": "The Cybersecurity Act demands “appropriate” security measures, the duty of care. The director of a mid-sized plant asks what that means for them. What do you say?",
          "options": [
            "The same measures as a bank or energy company takes",
            "What is technically possible, whatever the cost",
            "Whatever the IT supplier offers in its standard package",
            "In proportion to the risk, the size and the cost"
          ],
          "answer": "In proportion to the risk, the size and the cost",
          "why": "Proportionality is in the law: a mid-sized plant does not have to do what a bank does, but must manage its own risks."
        },
        {
          "q": "For poor security the cyber act names two amounts as the highest fine for your kind of company: € 7 million, or 1.4% of annual turnover. Your turnover is € 100 million. A director says: “So € 1.4 million.” Right?",
          "options": [
            "Yes, because a percentage fits the size of a company",
            "Yes, because the € 7 million is for much larger companies",
            "No, because the higher of the two applies, so € 7 million",
            "No, because together it is € 8.4 million for you"
          ],
          "answer": "No, because the higher of the two applies, so € 7 million",
          "hint": "Think about why a fixed figure stands next to the percentage.",
          "why": "The act takes the higher of the two, so that a smaller company can also get a serious fine. Only with a turnover above € 500 million does 1.4% rise above € 7 million. It remains a maximum: how high a fine really is depends on what was wrong."
        },
        {
          "q": "A board member asks what the Cybersecurity Act demands of the board itself, besides the work of the IT department. What do you say?",
          "options": [
            "Approve it, oversee it and follow training",
            "Run a monthly phishing test on the staff yourself",
            "Approve and sign the IT supplier’s annual accounts",
            "Personally report the incidents to the NCSC"
          ],
          "answer": "Approve it, oversee it and follow training",
          "why": "The board decides about money and risk, so that is where the act puts the responsibility. Approving without understanding what it is about is worth little; that is why training is part of it. Overseeing means to keep asking whether it really happens. Others may run phishing tests and send reports for them."
        },
        {
          "q": "You go through the security duties (duty of care) with the management of a plant. Which of these measures falls under supply chain security?",
          "options": [
            "Placing an extra firewall between office and plant",
            "Rules for the machine builder’s remote access",
            "Making the director’s password longer",
            "Fitting a burglar alarm on the plant’s server room"
          ],
          "answer": "Rules for the machine builder’s remote access",
          "why": "Supply chain security is about the risks from suppliers and service providers, such as their access to your systems."
        },
        {
          "q": "Which of these belong to the ten topics of the duty of care (Article 21)? Select all that apply.",
          "kind": "all",
          "options": [
            "Business continuity, with backups and crisis management",
            "A mandatory ISO 27001 certificate for the duty of care",
            "Supply chain security",
            "One fixed antivirus brand for the duty of care",
            "MFA and secured communication"
          ],
          "answers": [
            "Business continuity, with backups and crisis management",
            "Supply chain security",
            "MFA and secured communication"
          ],
          "why": "The act names subjects you must have arranged, such as carrying on after an attack, secure login and suppliers. How you do it is up to you. That is why it names no brand and no mandatory certificate. An ISO 27001 certificate can help to show what you have arranged."
        },
        {
          "q": "A plant director buys an expensive tool that monitors the network and says: “Now we comply with the duty of care in the cyber act.” What is the problem?",
          "options": [
            "The duty of care covers ten topics and needs evidence; one tool is one measure",
            "The tool must first be certified by the NCSC",
            "Nothing: for a mid-sized plant one good tool is enough to comply with the duty of care",
            "The tool should be replaced yearly to comply"
          ],
          "answer": "The duty of care covers ten topics and needs evidence; one tool is one measure",
          "why": "Compliance is shown by laying the ten topics next to what exists and keeping evidence. A single tool leaves most of the topics untouched."
        }
      ],
      "practice": [
        {
          "q": "You meet these terms with the Cybersecurity Act. What goes with each?",
          "kind": "match",
          "pairs": [
            [
              "Essential entity",
              "The regulator checks even without cause"
            ],
            [
              "Important entity",
              "Checked mainly after an incident or signal"
            ],
            [
              "Board member",
              "Can be fined personally, up to €25,000"
            ],
            [
              "Appropriate measure",
              "In proportion to risk, size and cost"
            ]
          ],
          "why": "If an essential company fails, such as a drinking water company, many people notice at once; that is why the supervisor may visit there without a reason too. A director can be fined for not having the required knowledge and training in order. ‘Appropriate’ keeps it feasible: a small plant need not do what a bank does."
        }
      ],
      "situation": {
        "scene": "The managing director of a food company says: “We’ll buy that NIS2 package from our IT supplier, then we’re compliant.”",
        "ask": "What do you say?",
        "model": "Such a package can help, but the act asks for appropriate measures for our risks, and the board must approve and monitor them. A tool does not cover a reporting procedure, supplier requirements or a restore test. Let us first lay the ten topics next to what we already have; then we see what the package really solves.",
        "rubric": [
          "Explains that a tool alone is not compliance",
          "Names the board’s role",
          "Proposes a scan of the ten topics as the first step"
        ]
      },
      "sayIt": "Explain to a managing director in 60 seconds what the duty of care asks of the board, and what the fines can be.",
      "terms": [
        {
          "term": "Appropriate measure",
          "def": "Measure in proportion to the risk, the size of the company and the cost."
        },
        {
          "term": "Business continuity",
          "def": "Being able to keep working or recover quickly after a disruption: backups, recovery and crisis management."
        },
        {
          "term": "Supply chain security",
          "def": "Managing the risks from suppliers and service providers, such as their access to your systems."
        },
        {
          "term": "Management accountability",
          "def": "The board approves the measures, oversees the implementation and takes training itself."
        },
        {
          "term": "Ex post supervision",
          "def": "Supervision that usually starts only after an incident or signal; applies to important entities."
        }
      ]
    },
    {
      "id": "eng.cyber.reporting",
      "gist": "A significant incident is reported in three steps: early warning within 24 hours, notification within 72 hours, final report within a month of the notification.",
      "title": "Reporting incidents: 24 hours, 72 hours, one month",
      "pre": [
        {
          "q": "On Sunday at 03:00 the on-call team finds ransomware encrypting the planning servers. Under the Cybersecurity Act, when must the first report be in at the latest?",
          "options": [
            "Sunday at 06:00, within three hours",
            "In a month, when the investigation is done",
            "Wednesday at 03:00, within 72 hours",
            "Monday at 03:00, within 24 hours"
          ],
          "answer": "Monday at 03:00, within 24 hours",
          "why": "The early warning is due within 24 hours of becoming aware of a significant incident. The clock runs at weekends too."
        }
      ],
      "parts": [
        {
          "id": "significant",
          "title": "What is significant",
          "teach": [
            "The reporting obligation applies to a significant incident: one that causes or can cause severe disruption of your service or financial loss, or can cause considerable damage to others. A ministerial regulation sets thresholds that decide when that is the case.\n\nIn practice, ransomware that stops a production line or deliveries is almost always significant. When in doubt, most lawyers advise: report."
          ],
          "why": [
            "The law wants to hear about incidents that can spread or hurt others, not every virus alert. Severe disruption or financial loss is the line between routine noise and something an authority must see."
          ],
          "simpler": [
            "Think of a fire brigade that wants a call for a real fire, not for burnt toast. A significant incident is the real fire: a hit that can stop your service or cost serious money. A small, contained annoyance does not count."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "three",
          "title": "Three reports",
          "teach": [
            "NIS2 (Article 23) has three steps. The early warning: within 24 hours of becoming aware of the incident, saying whether malicious intent is suspected and whether other countries may be affected. The incident notification: within 72 hours, with a first assessment of severity and impact and, if you have them, traces of the attack (indicators of compromise).\n\nThe final report: within one month of the incident notification, with description, cause, measures and any cross-border effects."
          ],
          "why": [
            "Early on little is known but others may be at risk, so the first step is a quick warning. Details come only after investigation, so the law spreads the reports over three steps instead of waiting."
          ],
          "simpler": [
            "Think of a car accident. First you call the emergency number at once: there has been an accident. A bit later you give the police a first description. Weeks later you write the full report with the cause. The three reports work the same way."
          ],
          "ask": [
            "r0",
            "r1"
          ]
        },
        {
          "id": "progress",
          "model": { "id": "eng.cyber.reporting.progress", "after": 0 },
          "title": "Progress and interim reports",
          "teach": [
            "If the incident is not over after a month, you send a progress report, and the final report within a month after it has been handled. If the CSIRT or regulator asks, you also send an interim report in between.\n\nYou report to your CSIRT (the team that helps with incidents; for most manufacturers the NCSC) and to your regulator, through the government’s reporting portal. If the incident affects your customers, you must also inform them without delay where needed."
          ],
          "why": [
            "Some incidents run on for weeks. A progress report keeps the authority informed while it lasts, and the final report waits until it is handled. An interim report is sent only when asked."
          ],
          "simpler": [
            "Think of a building site delayed by a flood. The owner gets a progress note while the work lasts, and a final report once it is finished. If the municipality asks for an update in between, you send that too."
          ],
          "ask": [
            "r5"
          ]
        },
        {
          "id": "others",
          "title": "Other reports alongside",
          "teach": [
            "Other obligations often run alongside. If personal data leaked, it is also a personal data breach, which under the GDPR you report within 72 hours to the Dutch Data Protection Authority, unless it is unlikely to harm the people involved. On top: a police report, your insurer, which often has its own deadline, and customers under contract.\n\nThe clock starts when you become aware of the incident, not when the investigation is finished."
          ],
          "why": [
            "One incident can break several rules at once, each with its own authority and clock. Running them side by side is faster than one after another, and every clock starts when you become aware."
          ],
          "simpler": [
            "Think of a burglary at a shop. You inform the police, the insurer and the landlord, each with its own form and deadline. A cyber incident also reaches several parties at once, and the clocks start when you notice it."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "prepare",
          "title": "Prepare before it happens",
          "teach": [
            "Preparation is everything. Record who decides whether something is significant, who reports, where the login for the reporting portal is kept, and make sure that works at weekends too. Experts debate reporting early with half the information against waiting for certainty; the law chooses early.\n\nTypical mistake: finding out at hour 60 that nobody knows how to report. Sharp question: “Who decides within a few hours whether an incident is significant, on a Sunday too?”"
          ],
          "why": [
            "The first 72 hours pass quickly, often at an awkward moment such as a weekend. If roles and logins are arranged beforehand, nobody has to invent the procedure in the middle of a crisis."
          ],
          "simpler": [
            "Think of a fire drill. On the day of a real fire you do not read the plan; everybody already knows who calls, who leads and where to meet. A reporting plan with named people and a working login does the same for a cyber incident."
          ],
          "example": {
            "kind": "faded",
            "text": "Thursday 15:00 an operator sees that files on an HMI no longer open. Thursday 18:00 IT confirms: ransomware, and the line has stopped. At that moment the company is aware of a significant incident.\n\nSo the early warning must be in by Friday 18:00 at the latest, the incident notification by Sunday 18:00. The company sends the incident notification on Saturday at 11:00. The incident is handled after ten days.",
            "ask": "When must the final report be in at the latest, and which other report do you check if customer data was encrypted too?",
            "reveal": "One month after the incident notification of Saturday 11:00: at the latest on the same date a month later. Because the incident was handled within that month, no progress report is needed.\n\nIf personal data was also affected, it is a personal data breach: report it within 72 hours of discovery to the Dutch Data Protection Authority, separately from the report under the Dutch Cybersecurity Act."
          },
          "ask": [
            "r2"
          ]
        }
      ],
      "said": "What the crisis manager says: “The investigation is still running, but the 24-hour report goes out now. We can add to it later.”",
      "recall": [
        {
          hint: 'After 24 hours you know very little. What can you already say that helps others watch out?',
          "q": "Your company was hit by a serious cyber attack a few hours ago. Within 24 hours a first warning must go to the NCSC, the national cyber centre. The investigation has only just begun. What do you already put in it?",
          "options": [
            "Whether you suspect malice, and whether it may affect other countries",
            "What the cause was, and which measures have solved it",
            "How much the damage is so far, per line and per day of downtime",
            "Which employees caused the incident with their mistakes"
          ],
          "answer": "Whether you suspect malice, and whether it may affect other countries",
          "why": "The first report must above all be fast, so that the NCSC can warn others. A suspicion is enough then. A first assessment of severity and impact follows within 72 hours, and the cause with the measures goes in the final report. Names of employees help nobody to watch out."
        },
        {
          "q": "A machine builder has ransomware. The first warning has gone out, the incident notification (72 hours) not yet. The team has the attacker’s addresses and fingerprints of the files, not the cause. The IT lead wants to save these for the final report. What do you advise?",
          "options": [
            "Put them in the incident notification, so others can look for the same things early",
            "Keep them for the final report, so they can be verified and tied to a proven cause",
            "Leave them out of the reports, since others have little use for details from your network",
            "Give them to the police instead, as the notification covers severity and impact, not technology"
          ],
          "answer": "Put them in the incident notification, so others can look for the same things early",
          "hint": "What is the second report for, compared with the last one?",
          "why": "The incident notification, due within 72 hours, carries a first assessment of severity and impact and, if you have them, indicators of compromise, such as attacker addresses and file fingerprints. Others can check their own networks with them, so they do not wait for the cause. The final report adds cause and measures."
        },
        {
          "q": "Ransomware was found on Friday evening and the investigation is still running. When does the clock of the reporting obligation start?",
          "options": [
            "When the investigation into the cause is completely finished",
            "On becoming aware of a significant incident",
            "When the regulator asks you for information",
            "On the first working day after the incident"
          ],
          "answer": "On becoming aware of a significant incident",
          "why": "The clock runs from the moment you know something serious is going on, not from the end of the investigation. So Friday evening counts, and the weekend too. The first report may be short: it is a warning. Agree beforehand who may decide outside office hours whether something is serious enough."
        },
        {
          "q": "In a ransomware attack, copies of employees' passports were stolen too. The attack itself has already been reported under the Cyberbeveiligingswet (the Dutch cybersecurity act). Which report must be added because of those stolen copies?",
          "options": [
            "An addition to the report to the NCSC, the cyber centre",
            "A message to the employees, instead of a report",
            "A data breach report to the data protection authority",
            "A report to the police, within 72 hours of the attack"
          ],
          "answer": "A data breach report to the data protection authority",
          "why": "Passports are personal data, so this is a data breach too. The privacy law (GDPR) applies to that, with its own report within 72 hours. It runs alongside the first report. Warning the employees is needed here as well, but does not replace the report. Going to the police is wise, but does not follow from the privacy law."
        },
        {
          "q": "An incident that is “significant” under the Cybersecurity Act has to be reported. Which of these probably are? Select all that apply.",
          "kind": "all",
          "options": [
            "An incident in which ransomware stops a production line",
            "An incident in which a spam filter blocks a phishing email",
            "An incident that stops deliveries to customers for days",
            "An incident in which an employee resets a forgotten password"
          ],
          "answers": [
            "An incident in which ransomware stops a production line",
            "An incident that stops deliveries to customers for days"
          ],
          "why": "A significant incident causes or can cause severe disruption or financial loss. A blocked phishing email or a password reset is routine."
        },
        {
          "q": "An electronics plant has a serious cyber incident and must report it under the Dutch Cybersecurity Act, the Dutch version of the European NIS2 rules. Which report fits which moment?",
          "kind": "match",
          "pairs": [
            [
              "Early warning",
              "You have known since this morning, and not yet what caused it"
            ],
            [
              "Incident notification",
              "Two days later you know which lines are down and how bad it is"
            ],
            [
              "Final report",
              "Within a month everything is restored and the cause is known"
            ],
            [
              "Progress report",
              "A month after your second report the attacker is still in the network"
            ]
          ],
          "why": "At the start you know little, so the first report is only a warning. After three days you can say something about severity and impact, and after a month usually about the cause. If it is not over by then, you report where things stand; the final report follows later."
        }
      ],
      "situation": {
        "scene": "Friday afternoon at a machine builder: IT suspects an attacker is in, but is not yet sure. The IT manager wants to decide only on Monday whether to report: “Certainty first.”",
        "ask": "What do you advise?",
        "model": "Waiting until Monday is no option: as soon as we know the incident is significant, the 24-hour clock runs, also at the weekend. Let us decide now with management and IT whether it may be significant. If so, we send a short early warning today; it may be incomplete and we add to it within 72 hours.",
        "rubric": [
          "Explains that the clock runs from awareness",
          "Proposes a quick decision on significance, with management",
          "Explains that a first report may be incomplete"
        ]
      },
      "sayIt": "Explain to a crisis team in 60 seconds the three reporting deadlines and what goes in each report.",
      "terms": [
        {
          "term": "Significant incident",
          "def": "Incident that causes or can cause severe disruption or financial loss, or considerable damage to others."
        },
        {
          "term": "Early warning",
          "def": "First report within 24 hours: suspected malicious intent and possible cross-border effects."
        },
        {
          "term": "Incident notification",
          "def": "Report within 72 hours with a first assessment of severity, impact and traces of the attack."
        },
        {
          "term": "Final report",
          "def": "Report within one month of the incident notification, with cause, measures and effects."
        },
        {
          "term": "CSIRT",
          "def": "Team that helps organisations with incidents and receives reports, such as the NCSC."
        },
        {
          "term": "Personal data breach",
          "def": "Incident in which personal data has leaked; under the GDPR to be reported within 72 hours."
        }
      ]
    },
    {
      "id": "eng.cyber.ircycle",
      "gist": "Incident response follows set phases: prepare, detect, contain, eradicate, recover and review; the sooner you notice, the smaller the damage.",
      "title": "The incident response cycle",
      "pre": [
        {
          "q": "A ransom note appears on a planning PC. What do you do first?",
          "options": [
            "Unplug the network and Wi-Fi, leave it on, report",
            "Switch the PC off and restart it to clear the infection",
            "Pay the ransom to get the files back",
            "Restore a backup on the PC straight away and carry on working as normal"
          ],
          "answer": "Unplug the network and Wi-Fi, leave it on, report",
          "why": "Disconnecting stops the spread. Leaving it on keeps traces in memory. Reporting at once sets the rest in motion."
        }
      ],
      "parts": [
        {
          "id": "cycle",
          "title": "The cycle",
          "teach": [
            "Incident response is the fixed way of handling a security incident. The best-known breakdown is the classic cycle of NIST (the US standards body), from its guide SP 800-61 of 2012: preparation; detection and analysis; containment, eradication and recovery; and post-incident activity, or lessons learned. What you learn goes back into preparation.\n\nThe current version (Rev. 3, 2025) replaces that cycle with the six functions of the NIST Cybersecurity Framework 2.0. Most plans and people still talk in the classic phases, so this lesson uses them."
          ],
          "why": [
            "A fixed order stops people from improvising under stress, and because the last phase feeds the first, each incident leaves you better prepared for the next."
          ],
          "simpler": [
            "Think of a fire brigade that also reviews after every real fire. First it prepares, then it spots the smoke, stops the fire spreading, puts it out and rebuilds, and finally asks what to do better. The cycle runs in a loop."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "detect",
          "title": "Prepare and detect",
          "teach": [
            "Preparation is everything you arrange in advance: a plan, roles, a contact list on paper, offline backups and practice.\n\nDetection is noticing that something is wrong and working out what: an antivirus alert, strange behaviour of an HMI, a call from a customer who gets odd emails from you. The sooner you notice, the smaller the damage."
          ],
          "why": [
            "Malware keeps spreading while nobody notices it, so every hour before detection adds damage. Preparation is what makes noticing and acting fast possible."
          ],
          "simpler": [
            "Think of a leak in a ceiling. A damp spot noticed early costs a bucket and a bit of paint. The same leak noticed after a week brings the ceiling down. Early detection keeps an attack a damp spot, and preparation is knowing where the bucket is."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "contain",
          "title": "Contain, eradicate, recover",
          "teach": [
            "Containment is stopping the spread: isolating a PC or part of the network, blocking an account, or closing the connection between office and plant. Then eradication: removing the cause, such as the malware and the flaw it came in through.\n\nThen recovery: putting systems back clean, reconnecting them and watching them extra closely."
          ],
          "why": [
            "Cutting connections stops the spread before you know everything. Removing the cause and rebuilding come after, when the attack can no longer move on to other machines."
          ],
          "simpler": [
            "Think of a fire door. First you close the door so the fire cannot reach other rooms. Only then do you put out the fire and repair the room. Containment is closing the door, and eradication and recovery come after it."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "learn",
          "model": { "id": "eng.cyber.ircycle.learn", "after": 0 },
          "title": "Lessons learned",
          "teach": [
            "The last phase is lessons learned: within a few weeks, looking back with everyone involved. What went well, what did not, what was the cause, and which actions follow, with owner and date.\n\nFor a Lean consultant this feels familiar: it is an A3 or 5 whys, applied to a cyber incident."
          ],
          "why": [
            "The weak spot that let the attack in will still be there next time unless someone removes it. A review with owners and dates turns what you learned into a fixed action."
          ],
          "simpler": [
            "Think of a football team watching the video after a lost match. They see what went wrong, who is to fix it and by when, and then they train it. A lessons-learned meeting is that video session after a cyber incident."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "floor",
          "title": "What to do on the floor",
          "teach": [
            "On the floor: an operator who sees something odd does not restart, notes the time and calls. Typical mistakes: everyone restarts their PC, which wipes traces; or IT takes down the OT network without talking to production, while an installation needs a controlled stop.\n\nSharp question: “Who may close the connection between office and plant in a cyber incident, and does production then know what to do?”"
          ],
          "why": [
            "Restarting or switching off wipes traces in memory, and an installation switched off in a hurry may stop in an unsafe way. So the first move on the floor is to leave things alone, note the time and call."
          ],
          "simpler": [
            "Think of a crime scene. The first person there does not tidy up: they leave everything as it is, note the time and call the police. An operator who sees something odd does the same: no restart, note the time, call for help."
          ],
          "example": {
            "kind": "worked",
            "text": "Monday 06:40 the planner at a bakery sees a ransom note on the PC.\n\nStep 1, detection: the planner pulls the network cable, leaves the PC on, notes the time and calls the IT service line. Step 2, analysis: IT sees that the file server is being encrypted too. Step 3, containment: IT closes the connection between the office and the baking lines; production carries on with the latest recipes. Step 4, eradication and recovery: the cause is found and removed, then the server goes back clean. Step 5, lessons learned: two weeks later, a look back with everyone involved."
          },
          "ask": [
            "r3",
            "r5"
          ]
        }
      ],
      "said": "What the IT manager says: “Don’t restart, pull the cable, call me. Those three things now hang next to every PC.”",
      "recall": [
        {
          hint: 'Walk through a fire in your head: what do you do before, during and after?',
          "q": "You tackle a cyber attack in fixed phases, a bit like a fire. The American institute NIST described them as a cycle that keeps starting again. Which order is right?",
          "options": [
            "Recover, detect, stop, and then prepare for the next one",
            "Prepare, detect, stop and recover, and then learn from it",
            "Detect, learn from it, prepare, and then stop and recover",
            "Learn from it, prepare, stop and recover, and then detect"
          ],
          "answer": "Prepare, detect, stop and recover, and then learn from it",
          "why": "Without preparation nobody knows whom to call when something is detected. You stop the spread first, because otherwise what you recover gets infected again. You can only learn once you know what happened, and what you learn improves the preparation for next time."
        },
        {
          hint: 'Think of a leak at home: what do you do before the plumber has repaired anything?',
          "q": "A cyber attack is under way in the plant. The first concern now is containment. Which action belongs to that?",
          "options": [
            "Holding a review with those involved",
            "Making a paper contact list for next time",
            "Closing the connection between office and plant",
            "Buying new antivirus software for the PCs next year"
          ],
          "answer": "Closing the connection between office and plant",
          "why": "Containing means making sure the attack gets no further. With the connection closed, the malware cannot move from the office to the machines. A contact list is made beforehand, a review is held afterwards, and next year’s antivirus does not help today."
        },
        {
          "q": "Ransomware spreads through a plant’s PCs. Why does it save a lot of recovery work if you find out after two hours and not after ten?",
          "options": [
            "Fewer PCs are infected by then",
            "The ransom for a plant is lower by then",
            "An infected PC then needs less recovery work",
            "The insurer then pays for the recovery work"
          ],
          "answer": "Fewer PCs are infected by then",
          "why": "Every hour more PCs get infected, and each one needs recovery work. Finding out early keeps the number small. One infected PC takes just as much work, early or late."
        },
        {
          "q": "A PC in the planning office turns out to have a virus. A colleague wants to switch it off at once. Why do you say: leave it on?",
          "options": [
            "Because the PC will not start again afterwards",
            "Because you can then no longer restore it from the backup",
            "Because the virus then jumps to another PC",
            "Because you then lose traces in the memory"
          ],
          "answer": "Because you then lose traces in the memory",
          "why": "The working memory holds what is running now: the malware too, and who it talks to. If the power goes off, that is gone, and you may never know how the attacker got in. Better to pull the network cable and switch off the wifi. Then it cannot spread and the traces stay."
        },
        {
          "q": "A plant handles a cyber attack in phases. Which action belongs to which phase?",
          "kind": "match",
          "pairs": [
            [
              "Preparation",
              "Practising twice a year who calls whom when something goes wrong"
            ],
            [
              "Lessons learned",
              "Finding out why it took three hours before anyone called"
            ],
            [
              "Containment",
              "Taking the infected laptop off the network at once"
            ],
            [
              "Eradication",
              "Closing the flaw the attacker came in through"
            ]
          ],
          "why": "Your preparation decides how fast you can act. During the attack you first stop the spread, even though the malware is still there: containment. Then you remove it and close the hole: eradication. The review produces improvements, and those go back into the preparation."
        },
        {
          "q": "On Monday morning the planner of a bakery sees a ransom message on the PC. Put what happens next in order.",
          "kind": "order",
          "items": [
            "The planner pulls the network cable, leaves the PC on and calls IT",
            "IT looks into that call: the file server is being encrypted too",
            "Because it is spreading, IT closes the connection to the baking lines",
            "With it contained, the cause is removed and the server goes back clean",
            "Two weeks later everyone looks back"
          ],
          "why": "IT can only investigate once someone reports it. Only that investigation shows that it is spreading, and so that the bakery lines must be cut off. Cleaning up makes sense only when nothing new is being hit. You look back when it is over and you know what worked and what did not."
        }
      ],
      "situation": {
        "scene": "At a metalworking company the production manager says: “If there is ever a virus, we just pull every plug. Simple.”",
        "ask": "What do you say?",
        "model": "Isolating quickly is good, but pulling every plug can stop an installation uncontrolled and wipes traces we need. Let us agree in advance who closes which connection, how the lines then stop safely or keep running, and that PCs stay on but come off the network.",
        "rubric": [
          "Acknowledges that isolating quickly is good",
          "Names the risks for safety and traces",
          "Proposes roles and steps agreed in advance"
        ]
      },
      "sayIt": "Explain to an operator in 60 seconds what to do on seeing a ransom note, and why.",
      "terms": [
        {
          "term": "Incident response",
          "def": "The fixed way of handling a security incident, from preparation to lessons learned."
        },
        {
          "term": "Preparation",
          "def": "Everything arranged in advance: plan, roles, contact list, backups and practice."
        },
        {
          "term": "Detection",
          "def": "Noticing that something is wrong and working out what is going on."
        },
        {
          "term": "Containment",
          "def": "Stopping the spread, for example by isolating a PC, account or connection."
        },
        {
          "term": "Recovery",
          "def": "Putting systems back clean, reconnecting them and watching them closely."
        },
        {
          "term": "Lessons learned",
          "def": "Looking back afterwards: cause, what worked, what did not, and improvement actions."
        }
      ]
    },
    {
      "id": "eng.cyber.prepare",
      "gist": "What you work out beforehand you need not invent under pressure: a plan, a paper contact list, playbooks per scenario and practice.",
      "title": "Preparing: plan, exercise and running by hand",
      "pre": [
        {
          "q": "In March 2019 aluminium company Norsk Hydro was hit by ransomware. Its approach is still used as an example for other companies. What did it do?",
          "options": [
            "It paid the ransom and was back to normal within a day",
            "No ransom, manual work where possible, open communication",
            "It closed the plants until the systems worked again weeks later",
            "It kept the attack secret from customers and press for months"
          ],
          "answer": "No ransom, manual work where possible, open communication",
          "why": "Hydro disconnected its plants, carried on by hand where it could and restored backups. So it did not have to pay the attackers. Customers, press and investors heard every day how things stood, and that kept their trust."
        }
      ],
      "parts": [
        {
          "id": "hydro",
          "title": "Norsk Hydro",
          "teach": [
            "The Norsk Hydro example: on 19 March 2019, the LockerGoga ransomware encrypted, according to later analyses, about 22,000 computers at 170 sites. Hydro disconnected plants and switched to manual work where possible; some lines stopped.\n\nThe company paid no ransom, restored from backups and communicated openly, with daily press briefings. Hydro later estimated the damage at about 800 million Norwegian kroner, roughly €80 million; earlier estimates were lower."
          ],
          "why": [
            "Hydro could keep working because it had backups that were not encrypted, people who still knew the manual way and a decision not to pay. Open news kept trust while systems were down."
          ],
          "simpler": [
            "Think of a shop whose till system fails during a sale. A team that still knows how to write receipts by hand keeps selling, and the shop tells customers what is going on. Hydro did the same at huge scale: manual work, honest news and recovery from backups."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "plan",
          "title": "The plan and the crisis team",
          "teach": [
            "An incident response plan sets out in advance who decides what. Who leads (the incident manager), when the crisis team starts, and who is on it: management, IT, OT, production, communications, legal. Plus a contact list with outside parties: insurer, forensic firm, NCSC, key customers.\n\nKeep it on paper and arrange out-of-band communication: a channel that does not depend on your own network, such as a separate phone tree. Email and Teams may be down or read by the attacker."
          ],
          "why": [
            "In a crisis the usual channels may be down or watched by the attacker, and nobody has time to decide who leads. A plan on paper with a separate channel settles these things in advance."
          ],
          "simpler": [
            "Think of an evacuation plan pinned to the wall. In a fire nobody wants to discuss who gives orders or how to reach the family. The plan says it all beforehand, even when the power and the phones are out. A response plan does the same for a cyber attack."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "playbook",
          "title": "Playbooks",
          "teach": [
            "A playbook is a step-by-step plan per scenario: ransomware, a taken-over account, malware in OT, a stolen laptop. Who does what, in which order, with which decision points.\n\nFor a Lean consultant: it is standard work for a crisis. As with changeovers: what you work out in advance, you do not have to invent under pressure."
          ],
          "why": [
            "People under stress forget steps and argue about order. A playbook per scenario puts steps and decision points on paper in advance, as standard work does on the line."
          ],
          "simpler": [
            "Think of a recipe card for each dish. In a hectic kitchen the cook does not invent the steps but follows the card. A playbook is the card for one kind of attack: ransomware, a stolen laptop, malware in a machine."
          ],
          "ask": [
            "r5"
          ]
        },
        {
          "id": "fallback",
          "title": "Running by hand",
          "teach": [
            "A manual fallback procedure describes how production carries on without MES or ERP: paper work orders, printed bills of materials and recipes, handwritten labels, counting on paper. Hydro could partly do this because experienced people still knew the old manual way.\n\nAlso ask: which customers get priority if you can only make half? You do not want to make that choice for the first time in the middle of the night."
          ],
          "why": [
            "When MES and ERP are down, production can still run if people know the manual way and have forms ready. Without practice that knowledge is lost, and the first try happens in the crisis."
          ],
          "simpler": [
            "Think of cooking without electricity. If you have practised on a camping stove, you can still serve dinner, just slower. If you never tried, you stand in the dark with raw food. A manual fallback is the camping stove of the plant."
          ],
          "example": {
            "kind": "worked",
            "text": "A line normally makes 400 pieces per hour. In the manual fallback procedure, with paper orders and manual checks, it reaches 55% of that. Recovering MES and ERP is expected to take two weeks of five days with 16 production hours a day. The margin is €4 per piece.\n\nStep 1: by hand the line makes 220 pieces per hour, so it loses 180 pieces per hour. Step 2: over 160 hours that is about 29,000 pieces, roughly €115,000 of lost margin. Step 3: without any fallback the line would lose all 400 per hour for 160 hours, about €256,000: practice pays."
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "tabletop",
          "title": "The tabletop exercise",
          "teach": [
            "A tabletop exercise is a scenario the crisis team talks through at a table, in two to three hours, without touching systems. Many companies do one at least once a year.\n\nTypical mistakes: the plan sits in a drawer; the fallback procedure is assumed but never tried; the backups sit in the same domain and get encrypted too. Sharp question: “How many hours can we deliver without MES and ERP, and have we ever practised it?”"
          ],
          "why": [
            "A plan looks complete until someone has to use it. Talking a scenario through shows missing roles, unclear decisions and unreachable people before a real incident does, with no risk to production."
          ],
          "simpler": [
            "Think of a board game version of a fire: the team sits around the table, someone reads out what happens, and everybody says what they would do. The gaps show up in a safe setting. A tabletop exercise is that game for a cyber incident."
          ],
          "ask": [
            "r2",
            "r4"
          ]
        }
      ],
      "said": "What the crisis manager says: “The plan is on paper in the gatehouse safe. If Teams is down, we use the phone tree.”",
      "recall": [
        {
          "q": "A factory makes a plan for when it gets hacked. The phone numbers of the crisis team are neatly in a file. Why should there also be a list on paper?",
          "options": [
            "The insurer asks for that in the policy",
            "Paper is easier to secure than a file",
            "The file and the email may be out of reach then",
            "The law prescribes paper lists for a crisis team"
          ],
          "answer": "The file and the email may be out of reach then",
          "why": "Just when you need the list, the file may be on a locked server. And if you email each other about the approach, the attacker may be reading along. With a paper list you can phone. Do print it again when a number changes."
        },
        {
          hint: 'Picture the same outage at two companies, one of which has practised with paper. What happens on the floor?',
          "q": "The systems for production (MES) and administration (ERP) are out for two weeks. Why does a company with a practised manual fallback procedure lose less margin after such an outage?",
          "options": [
            "Production carries on at a reduced rate instead of stopping",
            "The outage ends sooner, because the fallback speeds up the recovery",
            "The insurer pays the lost margin when a fallback exists",
            "The ERP is no longer needed after the outage"
          ],
          "answer": "Production carries on at a reduced rate instead of stopping",
          "why": "With paper orders and practised people a line still makes part of its normal output. Without a fallback all of it is lost for the whole outage."
        },
        {
          "q": "A plant has a plan for when it gets hacked. Management wants to check that people know what they must then decide and whom to call. Production keeps running. Which exercise fits?",
          "options": [
            "Having the departments read the plan and sign it off",
            "Having an outside firm try to break in",
            "Restoring the backups on a test server, apart from the plant",
            "Talking an invented attack through with the crisis team"
          ],
          "answer": "Talking an invented attack through with the crisis team",
          "why": "This is called a tabletop exercise. While talking you notice where the plan falters and which decision nobody dares to take, with no risk to production. Someone who has read the plan has not worked with it yet. Breaking in and restoring backups test the technology, not the people."
        },
        {
          "q": "Aluminium company Norsk Hydro was hit by ransomware in 2019. What does its approach teach about dealing with customers and press during an incident?",
          "options": [
            "Open and frequent updates kept the trust of customers",
            "Telling press and customers suspicions as soon as they come up",
            "Staying silent until the systems are restored prevents customer panic",
            "Communication is best left to the insurer and its own crisis lawyers"
          ],
          "answer": "Open and frequent updates kept the trust of customers",
          "why": "If you say nothing, customers and press fill in the gaps themselves, and if it comes out later they no longer trust you. Hydro told them every day what it knew and what it did not know yet. Suspicions are better not shared: if you have to take them back, you lose trust instead."
        },
        {
          "q": "A plant prepares for a cyber incident. What is each of these for?",
          "kind": "match",
          "pairs": [
            [
              "Incident response plan",
              "Who decides what, and when the crisis team starts"
            ],
            [
              "Playbook",
              "Step-by-step plan for one scenario"
            ],
            [
              "Manual fallback procedure",
              "How production carries on without MES or ERP"
            ],
            [
              "Tabletop exercise",
              "Talking a scenario through without touching systems"
            ]
          ],
          "why": "During an attack there is no time to work out who decides: that is in the incident plan. The playbook says what you then do in the case of ransomware, for example. The manual procedure keeps the line running meanwhile. And by practising you find out on a quiet day what is still missing."
        },
        {
          "q": "For which of these would you write a playbook, because you must act under pressure? Select all that apply.",
          "kind": "all",
          "options": [
            "Ransomware on the office network",
            "A planned maintenance stop of a line",
            "Malware found in the OT network",
            "A stolen laptop",
            "A routine software update on a laptop"
          ],
          "answers": [
            "Ransomware on the office network",
            "Malware found in the OT network",
            "A stolen laptop"
          ],
          "why": "A playbook is for moments when you have no time to think: ransomware, malware at the machines, a laptop that is gone. Every hour counts then. You know about a planned stop or an ordinary update beforehand. A normal work instruction is enough for that."
        }
      ],
      "situation": {
        "scene": "At a building materials producer, the operations director says: “A fallback procedure without MES? We don’t need one, our IT is good.”",
        "ask": "How do you convince him?",
        "model": "Good IT lowers the chance, but not to zero; Norsk Hydro had good IT too. What does a week without MES cost if we have prepared nothing, against a week with paper orders? Let us do one tabletop exercise with you, IT and production. In three hours we will see whether we are missing anything.",
        "rubric": [
          "Acknowledges that IT is good, but the chance is not zero",
          "Makes the cost of having no fallback concrete",
          "Proposes a small first step: a tabletop exercise"
        ]
      },
      "sayIt": "Tell a management team in 60 seconds what Norsk Hydro did in 2019 and what they can learn from it.",
      "terms": [
        {
          "term": "Incident response plan",
          "def": "Plan that sets out in advance who decides and does what in an incident."
        },
        {
          "term": "Crisis team",
          "def": "Group of management, IT, OT, production, communications and legal that leads a major incident."
        },
        {
          "term": "Out-of-band communication",
          "def": "Communication through a channel that does not depend on your own network, such as a phone tree."
        },
        {
          "term": "Playbook",
          "def": "Step-by-step plan per scenario: who does what, in which order."
        },
        {
          "term": "Manual fallback procedure",
          "def": "Written way to keep producing without MES or ERP, for example on paper."
        },
        {
          "term": "Tabletop exercise",
          "def": "Talking a scenario through at a table with the crisis team, without touching systems."
        }
      ]
    },
    {
      "id": "eng.cyber.contain",
      "gist": "Detect and contain with tools and agreements set up beforehand: isolate, block accounts, close conduits and keep evidence before you reinstall.",
      "title": "Detecting and containing: the NotPetya lesson",
      "pre": [
        {
          "q": "In June 2017 the NotPetya malware took down many companies in Ukraine at the same time. The first victims used the same accounting program, and nobody had to click anything. How did the malware get in there?",
          "options": [
            "Through an infected USB stick that an employee found",
            "Through a phishing email with the malware attached",
            "Through an update that the attackers had hijacked",
            "Through a weak password on those companies’ firewalls"
          ],
          "answer": "Through an update that the attackers had hijacked",
          "why": "The attackers had broken into the maker of the program, M.E.Doc, and put their malware in an ordinary update. After that NotPetya spread to other computers by itself. So a supplier you trust can still be the way in."
        }
      ],
      "parts": [
        {
          "id": "notpetya",
          "title": "NotPetya",
          "teach": [
            "NotPetya, 27 June 2017: the malware came in through a hijacked update of M.E.Doc, Ukrainian tax software. Then it spread by itself, through the Windows flaw EternalBlue (the patch had existed since March 2017) and through admin passwords it pulled from memory.\n\nIt looked like ransomware, but was a wiper: software that destroys data beyond recovery. Shipping company Maersk reinstalled 45,000 PCs and 4,000 servers in about ten days. Total damage is estimated at more than 10 billion dollars."
          ],
          "why": [
            "A trusted update channel gets past the usual defences, and a known flaw plus stolen admin passwords let the malware move between machines by itself. A wiper has no unlock, so paying changes nothing."
          ],
          "simpler": [
            "Think of a poisoned parcel delivered by a trusted courier. You open it because you trust the sender, and then it spreads through the house on its own. And it was not a thief asking for money but vandalism: nothing could be bought back. Backups were the only way out."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "tools",
          "title": "Tools that see attacks",
          "teach": [
            "To see attacks you need tools. EDR (endpoint detection and response) is software on PCs and servers that watches behaviour and can isolate an infected machine. A SIEM (security information and event management) collects logs centrally and looks for links.\n\nIn OT you use passive network monitoring: a system that listens in through a mirror port without disturbing PLCs. An indicator of compromise is a trace of an attack: a file fingerprint (hash), an IP address, an unknown account."
          ],
          "why": [
            "No person can watch every PC and network all day, so software watches for odd behaviour and gathers traces. In OT, listening quietly is safer than probing, because a scan can upset fragile PLCs."
          ],
          "simpler": [
            "Think of a building with cameras and a control room. A camera on each door watches who moves around and can lock the door by itself, while the control room collects all the recordings and spots patterns. In a plant the camera must only watch quietly, so it does not disturb the machines."
          ],
          "ask": [
            "r0",
            "r4"
          ]
        },
        {
          "id": "contain",
          "title": "Containing and keeping evidence",
          "teach": [
            "Containing calls for quick decisions agreed in advance: isolate infected machines, block accounts, close the conduits between zones, especially between office and plant. In OT do not just switch off: an installation must stop in a controlled way, or can keep running safely in isolation.\n\nKeep forensic evidence before you reinstall: a copy of memory and disk, and the logs. You need it for the cause, the insurer, the police and the final report."
          ],
          "why": [
            "Cutting connections stops the spread before you know everything, and traces in memory and logs vanish once you reinstall. So stop first, copy what investigators need, and only then rebuild."
          ],
          "simpler": [
            "Think of a leak from a pipe. You close the main tap first and take a photo of the damage for the insurer before you start cleaning. Containment is closing the tap, and keeping evidence is taking the photo before you repair."
          ],
          "ask": [
            "r5"
          ]
        },
        {
          "id": "eradicate",
          "title": "Eradicating the cause",
          "teach": [
            "Eradication means removing the cause: the malware, but also the flaw and the stolen passwords. Reset all admin passwords and close the hole the attacker came in through. Otherwise you put clean systems back into an infected network and it starts again.\n\nAttackers are often inside for a while before anyone notices; in Mandiant’s yearly reports the median was 10 to 11 days in 2023–2024 and 14 days in 2025, and often much longer."
          ],
          "why": [
            "If the flaw or the stolen passwords still work, the attacker walks back into clean systems. Removal means closing the way in, not only deleting the malware."
          ],
          "simpler": [
            "Think of a house burgled through a broken window. You can clear the mess and replace the stolen things, but if the window stays broken the burglar returns. Eradication fixes the window and changes the keys, not only the tidying."
          ],
          "example": {
            "kind": "faded",
            "text": "After an attack a plant must reinstall 25 servers and 300 PCs. The servers go first, because accounts, files and the MES depend on them. The team does 5 servers a day, and after that 40 PCs a day.\n\nSo the servers are done after 25 / 5 = 5 days.",
            "ask": "After how many days is everything rebuilt, and what does the comparison with Maersk teach?",
            "reveal": "PCs: 300 / 40 = 7.5 days. Total 5 + 7.5 = 12.5 days, so about 13 working days.\n\nMaersk did 45,000 PCs in about ten days, roughly 4,500 a day, with hundreds of extra people and full effort. A mid-sized plant does not have that. Hence: know in advance what goes first, and make arrangements with a recovery partner in advance."
          },
          "ask": [
            "r2"
          ]
        },
        {
          "id": "floor",
          "title": "Agreeing it in advance",
          "teach": [
            "Experts debate speed against damage: separating office and plant early costs output, separating too late can cost the plant. That is why you agree it in advance.\n\nTypical mistakes: restoring backups before the way in is closed, and keeping logs for only a week, so you cannot look back to the first entry. Sharp question: “How long do we keep logs, and is that long enough to trace an attacker back to the first step?”"
          ],
          "why": [
            "Speed and damage pull in opposite directions, and nobody can settle that in the middle of the night. If decisions are agreed and logs kept long enough, the choice is quick and the story can be traced."
          ],
          "simpler": [
            "Think of a ship’s rules for closing the watertight doors. Closing early may flood a small cabin; closing late may sink the ship. The captain decides the rule beforehand, and the logbook keeps the story. A plant agrees in advance when to cut office from plant, and keeps logs long enough."
          ],
          "ask": [
            "r1"
          ]
        }
      ],
      "said": "What the forensic investigator says: “Don’t reinstall before we have a copy. And reset all admin passwords first, or they will be back tomorrow.”",
      "recall": [
        {
          "q": "An infected PC in the plant must be cut off from the network within a minute, without anyone walking over. Which tool does that?",
          "options": [
            "A backup system that copies the servers overnight",
            "A firewall that blocks traffic between zones with fixed rules",
            "A SIEM that collects the systems’ logs in one place",
            "EDR, which watches PCs and servers and can isolate them"
          ],
          "answer": "EDR, which watches PCs and servers and can isolate them",
          "why": "EDR runs on the machine itself. A SIEM collects logs centrally; a firewall controls traffic between zones."
        },
        {
          "q": "An attacker got in 23 days before it was discovered, and logs are kept for 14 days. What is the problem?",
          "options": [
            "The logs no longer show the first entry, so the way in cannot be traced",
            "The last 14 days of logs are enough for an investigator, so there is no problem",
            "The logs are too long to search quickly",
            "Nothing, because the backups hold the same information"
          ],
          "answer": "The logs no longer show the first entry, so the way in cannot be traced",
          "why": "Without the first step you do not know which flaw or account to close. That is why many companies keep logs for at least several months."
        },
        {
          "q": "A hacker got into a factory with the password of a maintenance company. The infected PCs have now been wiped and the backups are clean. What do you do first, before you restore the backups?",
          "options": [
            "Changing that password and closing that access",
            "Updating the virus scanner on the wiped PCs",
            "Keeping the backups in a second place as well",
            "Starting the factory by hand in order to save time"
          ],
          "answer": "Changing that password and closing that access",
          "why": "Wiping PCs removes the malware, but not the way in. With the same password the hacker walks straight back in, now into your clean systems. A virus scanner often does not see someone with a valid password. A second copy is sensible, but it does not close the door."
        },
        {
          "q": "In 2017 the NotPetya malware made computers unusable at many companies. The screen showed a ransom message. One company considered paying to get its data back. Why was there no point?",
          "options": [
            "The ransom was higher than the value of the data",
            "The data was destroyed and no key could bring it back",
            "The ransom differed per company, so paying failed",
            "The attackers gave the key to companies in Ukraine"
          ],
          "answer": "The data was destroyed and no key could bring it back",
          "why": "NotPetya looked like ransomware but was made to destroy: a wiper. There was no working way to get the data back, so paying achieved nothing. Companies had to reinstall their computers and fall back on backups."
        },
        {
          "q": "A plant wants to notice a cyber attack in time. Four terms come up in the talk with the IT supplier. What does each mean?",
          "kind": "match",
          "pairs": [
            [
              "EDR",
              "Watches PCs and servers and can cut off an infected PC"
            ],
            [
              "SIEM",
              "Collects reports from all systems and looks for links"
            ],
            [
              "Passive network monitoring",
              "Listens in on the network, without disturbing the PLCs"
            ],
            [
              "Indicator of compromise",
              "A trace of an attack, such as the fingerprint of a file"
            ]
          ],
          "why": "You can put monitoring software (EDR) on an office PC, but usually not on a PLC. So there you listen in on the network without touching anything. A SIEM puts all reports side by side, so you see a pattern. A trace of a known attack tells you what to look for."
        },
        {
          "q": "A cyber attack is under way. You contain it first: you make sure it does not spread any further. Removing the cause comes after that. Which actions belong to containment? Select all that apply.",
          "kind": "all",
          "options": [
            "Isolating infected machines",
            "Resetting admin passwords and closing the hole used",
            "Blocking compromised accounts",
            "Closing the connection between office and plant"
          ],
          "answers": [
            "Isolating infected machines",
            "Blocking compromised accounts",
            "Closing the connection between office and plant"
          ],
          "why": "Taking a machine off the network, blocking a hijacked account and closing the connection to the plant each cut off a way for the attacker. New passwords and closing the hole remove the cause. That is the next phase, eradication."
        }
      ],
      "situation": {
        "scene": "During an attack at a packaging company, the IT manager wants to restore the infected servers from backups at once: “The sooner we run, the better.”",
        "ask": "What do you say?",
        "model": "Everyone wants to run quickly. But if we restore before we know how they got in, they will be in the clean servers again tomorrow. Let us first make a copy for the investigation, reset all admin passwords and close the way in. Then we restore, in the order that gives production the most.",
        "rubric": [
          "Acknowledges the pressure to recover quickly",
          "Explains the risk of reinfection",
          "Names keeping evidence, resetting passwords and closing the way in before recovery"
        ]
      },
      "sayIt": "Tell a management team in 60 seconds how NotPetya got in, why it went so fast and what that teaches about containment.",
      "terms": [
        {
          "term": "Wiper",
          "def": "Malware that destroys data beyond recovery, even if it poses as ransomware."
        },
        {
          "term": "EDR",
          "def": "Endpoint detection and response: software on PCs and servers that watches behaviour and can isolate."
        },
        {
          "term": "SIEM",
          "def": "System that collects logs centrally and looks for links to spot attacks."
        },
        {
          "term": "Indicator of compromise",
          "def": "Trace of an attack, such as a file fingerprint, IP address or unknown account."
        },
        {
          "term": "Forensic evidence",
          "def": "Copies of memory, disks and logs, kept for investigating the attack."
        },
        {
          "term": "Eradication",
          "def": "Removing the cause: malware, the flaw and stolen passwords."
        }
      ]
    },
    {
      "id": "eng.cyber.recover",
      "gist": "Restore the base first, then what feeds the bottleneck and the orders, from a clean backup from before the infection; review without blame.",
      "title": "Recovering and learning",
      "pre": [
        {
          "q": "After a ransomware attack the way in has been closed. In what order do you restore systems?",
          "options": [
            "Email first, so people can talk to customers again",
            "Management’s systems first, then the rest",
            "In the order in which they failed, so nobody has to wait",
            "Network and login first, then by value"
          ],
          "answer": "Network and login first, then by value",
          "why": "If the MES is back, nobody can log in while the network and the accounts do not work yet. So that foundation comes first. After that you choose by what downtime costs: first what affects the customer and the bottleneck, the slowest point of the plant. Being easy to restore is not a reason."
        }
      ],
      "parts": [
        {
          "id": "order",
          "title": "The recovery order",
          "teach": [
            "The recovery order starts with the basics: network, the login system (Active Directory, which everyone logs in through) and the backup environment. Then systems by business value: what feeds the bottleneck and the customer orders, first.\n\nFor a Lean consultant this is a value stream question. Maersk could rebuild its login system because one server happened to be offline due to a power cut, and so was not hit. You do not want to count on such luck: keep an offline or immutable copy."
          ],
          "why": [
            "Nothing works without network and logins, and nothing is clean without a backup environment. After that, value decides: what feeds the bottleneck and the customer orders goes first."
          ],
          "simpler": [
            "Think of rebuilding a house after a fire. First the foundations, the water and the power, then the kitchen and bedrooms you need to live in, and only later the guest room. Recovery follows that order: basics, then what keeps income flowing, then the rest."
          ],
          "example": {
            "kind": "faded",
            "text": "After an attack a plant must recover. Network and login system are the basis. Then the choice between: the MES for the two bottleneck lines (€12,000 margin per hour of downtime), the ERP for shipping (€5,000 per hour, customers waiting), email (awkward, but production runs without it) and the HR system (the payroll run is in three weeks).",
            "ask": "In what order do you recover, and why?",
            "reveal": "Network and login system, then the MES for the bottleneck lines (€12,000 per hour), then the ERP for shipping (€5,000 per hour and customer trust), then email, and last HR, which has three weeks of slack.\n\nThe order follows the value stream and the cost per hour, not who shouts loudest. Record such an order in the plan in advance."
          },
          "ask": [
            "r4"
          ]
        },
        {
          "id": "clean",
          "title": "A clean restore",
          "teach": [
            "Clean restore means: restoring from a backup made before the infection, checking that the backup itself is clean, rebuilding rather than cleaning, and reconnecting step by step with extra monitoring.\n\nIn OT: compare PLC programs and recipes with a known good version before starting up. An attacker may have changed logic; that is integrity. Start up with production and safety together."
          ],
          "why": [
            "Restoring a backup that already holds the malware, or the attacker’s changes, brings the attack back. So you restore from before the infection, rebuild rather than clean, and check that program logic is still the original."
          ],
          "simpler": [
            "Think of replacing a spoiled batch of paint. You do not stir fresh paint into the old can: you start in a clean can and test a sample. Restoring clean means starting from a backup made before the infection, and comparing PLC programs with a known good copy."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "review",
          "title": "The blameless review",
          "teach": [
            "The review afterwards works best as a blameless review: without blame, so people say honestly what happened. Do it within a few weeks. Build a timeline of facts, find the root cause with 5 whys, and record each improvement action with owner and date.\n\nFollow them up like any Lean action. A review without follow-up is theatre."
          ],
          "why": [
            "People hide mistakes when they expect blame, and then the process that allowed the mistake stays broken. A blameless timeline and 5 whys reach the cause in the system, and an owner and date make it get fixed."
          ],
          "simpler": [
            "Think of a pilot talking after a near miss. If the pilot may speak freely, the airline learns what in the cockpit design or the procedure made the slip easy, and changes it. Blame would silence the pilot, so the same slip would happen again."
          ],
          "ask": [
            "r0",
            "r5"
          ]
        },
        {
          "id": "cost",
          "title": "Cost and insurance",
          "teach": [
            "The costs are large: lost production, investigation and overtime, minus what insurance pays. Norsk Hydro estimated its damage at about 800 million Norwegian kroner; insurance covered part of it. After NotPetya, insurer Zurich refused Mondelez’s claim by invoking an exclusion for acts of war; the case was settled in 2022. Merck won its court case against its insurers.\n\nLesson: read the exclusions of your cyber insurance, and know what it requires in advance, such as MFA and offline backups."
          ],
          "why": [
            "Damage is lost production plus investigation and overtime, minus what insurance pays, and the policy pays only within its terms. So the exclusions decide whether a big claim is paid."
          ],
          "simpler": [
            "Think of a car policy with a clause that excludes damage in wartime. You find out after the accident that the small print removed the cover. Read the exclusions of a cyber policy beforehand, and know what the insurer requires, such as MFA."
          ],
          "ask": [
            "r1",
            "r3"
          ]
        },
        {
          "id": "ransom",
          "title": "Pay the ransom?",
          "teach": [
            "Pay the ransom? Police and the NCSC advise against it: there is no guarantee you get your data back, and you fund the next attack. Hydro did not pay. Still, some companies pay when there is no backup; that remains a board decision with legal advice.\n\nTypical mistakes: going back to the old situation without fixing the cause, and actions without an owner. Sharp question: “Which three improvement actions from the last incident or exercise are really done?”"
          ],
          "why": [
            "Paying does not guarantee the data back, and it funds the next attack. Tested backups remove the pressure to pay, so the decision rests on preparation more than on the ransom note."
          ],
          "simpler": [
            "Think of a kidnapper who may or may not return what you pay for, and who will remember you as someone who pays. Authorities advise against paying. The best protection is your own copy, so you never have to negotiate."
          ],
          "ask": [
            "r6"
          ]
        }
      ],
      "said": "What the plant manager says in the review: “We’re not looking for someone to blame. We’re looking for why it could happen, and who takes which action.”",
      "recall": [
        {
          "q": "After a cyberattack the director wants to know who made the mistake, “because this must not happen again”. You propose a review without blame. What is your strongest argument for him?",
          "options": [
            "“Then people tell honestly what happened.”",
            "“Then the review is finished with fewer meetings.”",
            "“Then the insurer pays out the damage sooner.”",
            "“Then the mood in the team stays good after the attack.”"
          ],
          "answer": "“Then people tell honestly what happened.”",
          "why": "The director wants to prevent a repeat, and for that he has to know what really happened. Whoever expects punishment keeps things quiet, and then a missing check, for example, stays missing. A good mood is pleasant, but does not answer his concern. The improvement actions still get an owner and a date."
        },
        {
          "q": "A cyber attack stops the plant for three days. The director wants to know what it costs the company in total. Which sum is right?",
          "options": [
            "Downtime, investigation and overtime together, minus what the insurance pays",
            "The lost margin; investigation and overtime belong to the normal budget",
            "Downtime, investigation and overtime together, plus what the insurance pays",
            "The costs up to the day the systems run again, and nothing after that"
          ],
          "answer": "Downtime, investigation and overtime together, minus what the insurance pays",
          "why": "During an attack you earn less and spend more: on investigators and on overtime to catch up. What the insurance pays out makes the loss smaller. The meter does not stop at the restart either, because a customer may still walk away later."
        },
        {
          "q": "After a cyber attack the servers are clean again and the line shows no error. The production manager wants to start. The engineer first wants to compare the machine programs with a version from before the attack. Who is right?",
          "options": [
            "The production manager: from a clean server the line is safe",
            "The engineer: a changed setting does not give an error",
            "The production manager: scrap soon shows you a wrong recipe",
            "The engineer: after a stop, machines have often lost their program"
          ],
          "answer": "The engineer: a changed setting does not give an error",
          "why": "An attacker who got into the controls may have changed a limit or a recipe unnoticed. The machine then neatly does what it says. Waiting until you see it in the scrap is dangerous: if a safety limit has been changed, someone can get hurt. Comparing shows such a difference before the line starts."
        },
        {
          "q": "In 2017 the malware NotPetya brought down the food company Mondelez. Insurer Zurich refused to pay: to them it was an act of war, which the policy excluded. The dispute took years. What do you do for your company?",
          "options": [
            "Look for a policy that also covers ransom you pay",
            "Make a playbook to record the damage quickly",
            "Check now which kinds of attacks the policy excludes",
            "Check now whether your backups meet the policy"
          ],
          "answer": "Check now which kinds of attacks the policy excludes",
          "why": "It was not about the size of the damage or about poor security, but about an exclusion in the policy. So find out now which damage you have to bear yourself. Checking whether your backups comply is wise too, because many policies demand that, but it would have changed nothing in this dispute."
        },
        {
          "q": "After ransomware you bring the systems back. Put them in the right order.",
          "kind": "order",
          "items": [
            "The basics: network, login system and backup environment",
            "The systems that feed the bottleneck and the customer orders",
            "Systems that can wait, such as a payroll run three weeks away"
          ],
          "why": "Without a network and login system no other system will start, so that is where you begin. After that, each hour of downtime on the machine that sets the pace costs revenue. The salaries are not due for three weeks, so they can wait without bothering anyone."
        },
        {
          "q": "After a cyber incident you want to recover cleanly and learn from it. What goes with each term?",
          "kind": "match",
          "pairs": [
            [
              "Clean restore",
              "From a backup made before the infection, rebuilt rather than cleaned"
            ],
            [
              "Blameless review",
              "An honest account of what happened, to find the system cause"
            ],
            [
              "Root cause",
              "Found with 5 whys"
            ],
            [
              "Improvement action",
              "Recorded with an owner and a date"
            ]
          ],
          "why": "Cleaning an infected PC is risky, because you never know for certain that you found everything; rebuilding is safer. People only tell honestly what went wrong if they do not expect punishment. By asking why again and again you find the root cause, and without an owner and a date an improvement is left lying."
        },
        {
          "q": "Ransomware has encrypted all the files of a company, and there are no usable backups. Management is considering paying the ransom. What do the police and the NCSC, the national cyber centre, advise?",
          "options": [
            "Do not pay: you cannot know whether the files come back",
            "Do not pay: it is forbidden by law for companies in the Netherlands",
            "Do pay, if the attacker first returns a sample file",
            "Do pay, if the insurer approves the amount beforehand"
          ],
          "answer": "Do not pay: you cannot know whether the files come back",
          "why": "Getting one file back does not prove that the rest will follow, and the money funds the next attack. Paying is not forbidden for companies: the Dutch government urgently advises against it, and the company weighs it up itself (as of April 2026). That remains a decision for management, with legal advice."
        }
      ],
      "situation": {
        "scene": "Two months after a ransomware attack at a plastics processor, everything runs again. The managing director wants to “close the chapter” and skip the review: “Everyone is tired.”",
        "ask": "What do you say?",
        "model": "Understandable, everyone has worked extremely hard. But without a review we leave the same door open. Let us take one afternoon, without blame: timeline, root cause with 5 whys, and at most five actions with owner and date. We follow them up in the normal action meeting.",
        "rubric": [
          "Acknowledges the fatigue and the effort",
          "Explains why the review is needed",
          "Proposes a short, blameless review with follow-up"
        ]
      },
      "sayIt": "Explain to a managing director in 60 seconds in what order you recover after an attack and why you review afterwards.",
      "terms": [
        {
          "term": "Recovery order",
          "def": "The order in which you restore systems: the basics first, then by business value."
        },
        {
          "term": "Clean restore",
          "def": "Restoring from a clean backup made before the infection, with checks and extra monitoring."
        },
        {
          "term": "Blameless review",
          "def": "Looking back on an incident without blame, to find the real causes."
        },
        {
          "term": "Root cause",
          "def": "The underlying cause that let the incident happen."
        },
        {
          "term": "Improvement action",
          "def": "Action from the review, with owner and date, that prevents a repeat."
        },
        {
          "term": "Cyber insurance",
          "def": "Insurance that partly covers damage from cyber incidents, with its own conditions and exclusions."
        }
      ]
    }
  ]
};
