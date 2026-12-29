// eng.spc (EN): Measurement and SPC in depth: measurement systems, control charts, capability, SPC on the shop floor (4 topics × 4 levels).
export default {
  "lessons": [
    {
      "id": "eng.spc.measerror",
      "gist": "Every measurement carries error, in location and in spread, and because variances add, a noisy gauge makes the process look wider than it is.",
      "title": "Measurement error: what every reading carries",
      "pre": [
        {
          "q": "Two operators measure the same part with the same gauge and read it 0.01 mm apart. What does that tell you most likely?",
          "options": [
            "Measuring always gives small differences, so this is normal",
            "One of the two measures wrongly and needs training",
            "The part is outside the tolerance",
            "The gauge is worn out and has to be replaced"
          ],
          "answer": "Measuring always gives small differences, so this is normal",
          "why": "Measuring is a process with its own variation: the person, the gauge and the method all add a little. Two honest readings that differ a bit are normal, and a gauge study tells you how big the scatter is."
        }
      ],
      "parts": [
        {
          "id": "error",
          "title": "Location and width errors",
          "teach": [
            "Every reading is the true value plus a measurement error: the part of the reading that comes from the gauge, the person and the method, not from the part. Measuring is a process with its own variation, just like machining.\n\nThe AIAG MSA manual (Measurement Systems Analysis, the automotive reference) sorts the errors into two families. Location errors: does the gauge read too high or too low on average? Width errors: how much do repeated readings scatter?",
            "Location first. Bias is the average reading minus the reference value, measured on a master part or setting ring whose size is known from calibration. A gauge that reads 0.004 mm high on average has a bias of +0.004 mm.\n\nLinearity is bias that changes over the measuring range: right at 10 mm, 0.01 mm high at 90 mm. Stability is bias that drifts over time; you check it by measuring the same master every day and plotting it."
          ],
          "why": [
            "A reading is made of the part and of the measuring itself, and the number does not say which share comes from where. Splitting the error by kind lets you look for the cause in the right place.",
            "A steady offset comes from the set-up of the gauge or its master, not from chance. It pushes every reading the same way, so more readings never average it away."
          ],
          "simpler": [
            "Think of the scale in the bathroom. The number you read is your real weight plus whatever the scale adds. It can read a bit high every time, or jump around from try to try. Those are different faults of the scale, not of you.",
            "Think of a wristwatch that shows the wrong time. If it runs ahead by the same amount all day, that is a steady offset. If it gets further ahead as the weeks pass, the offset drifts. It is about where the reading sits, not how much it jumps."
          ],
          "ask": [
            "r1",
            "r2"
          ]
        },
        {
          "id": "width",
          "model": {
            "id": "eng.spc.measerror.width",
            "after": 0
          },
          "title": "Repeatability and reproducibility",
          "teach": [
            "Width next. Repeatability is the scatter when one person measures the same part with the same gauge several times. Reproducibility is the difference between people, or between gauges or fixtures.\n\nTogether they are the gauge R&R (repeatability and reproducibility). A study lets every operator measure every part a few times, usually with 10 parts, 3 operators and 3 repeats, and then splits the total scatter into the two kinds."
          ],
          "why": [
            "Scatter has two sources: the gauge not repeating itself exactly, and the people or fixtures that use it differently. Each shows up in a different comparison, so they can be told apart."
          ],
          "simpler": [
            "Think of archers at a target. Each archer puts the arrows in a small or wide group: that is how steady that archer is. When the groups of different archers sit in different places, the people differ from each other. These show up differently and need different fixes."
          ],
          "ask": [
            "r4",
            "c0"
          ]
        },
        {
          "id": "adds",
          "title": "Why gauge noise adds",
          "teach": [
            "Width errors make the process look wider than it is, because variances (squared spreads) add up. A process spread of 0.008 mm and a gauge spread of 0.006 mm show up together as 0.010 mm: a quarter wider than the process alone.\n\nSo a noisy gauge lowers the reported Cpk and widens control limits, without anything changing at the machine. A gauge with half the process spread adds only about 12%: the damage grows fast after that."
          ],
          "why": [
            "Random errors do not cancel but pile up: independent spreads combine through their squares. So even a gauge clearly smaller than the process widens it, and a big gauge swamps it."
          ],
          "simpler": [
            "Think of a photo of a running dog taken with shaky hands. The blur of the dog and the blur of the hands pile up, so the photo looks worse than the dog really is. Gauge noise makes the process look wider in the same way."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "floor",
          "title": "On the floor: retaking readings",
          "teach": [
            "What you see on the floor: two people measure the same part 0.01 mm apart; an operator measures a borderline part again until it reads good. That habit lets bad parts through, because sooner or later noise gives a good reading.\n\nSharp question: “If I measure this same part ten times, how much do the readings vary, and against which master was this gauge last checked?”"
          ],
          "why": [
            "Noise makes every reading land a little differently. Whoever repeats until the outcome is good will sooner or later get a good number, even on a bad part."
          ],
          "simpler": [
            "Think of throwing dice until the number you want comes up. Keep trying and it will come, but the dice did not get better. Measuring a doubtful part again and again until it reads good is the same: you collect luck, not information."
          ],
          "example": {
            "kind": "worked",
            "text": "A shaft of Ø20 ±0.03 mm (Ø means diameter), so a tolerance band of 0.06 mm. The capability report shows an observed σ of 0.010 mm, which gives a Cp of 1.00 (the band is just as wide as six sigma). Not good enough against a target of 1.33.\n\nA gauge study finds a gauge σ of 0.006 mm. Take that out of the observed spread and the true process σ is 0.008 mm, so the true Cp is 1.25.\n\nConclusion: a better gauge, such as a micrometer instead of a caliper, raises the reported Cp from 1.00 to about 1.25 without touching the machine. Fix the measurement before buying a machine."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What engineers say: “Before we touch the machine, let’s see how much of that spread is the gauge.”",
      "recall": [
        {
          "q": "The parts from a machine really differ a little from each other: the spread is 0.012 mm. The gauge itself has a spread too, of 0.005 mm. What spread do you see in your readings?",
          "options": [
            "0.017 mm: you simply add the two together",
            "About 0.013 mm: a little more than the parts",
            "0.007 mm: the gauge error still comes off",
            "0.012 mm: the gauge error averages itself out"
          ],
          "answer": "About 0.013 mm: a little more than the parts",
          "why": "Sometimes the two add up, sometimes they partly cancel. That is why you add the squares, which gives 0.013 mm. So simply adding is too much. Nor does the gauge error average out: each single reading keeps it."
        },
        {
          "q": "A ring is 50.000 mm wide. You measure it ten times with a bore gauge: sometimes 50.003, sometimes 50.005 mm, overall 50.004 mm. Which kind of measurement error stands out most here?",
          "options": [
            "Bias: the average lies away from the real value",
            "Repeatability: the same person gets widely varying readings",
            "Reproducibility: two people get different readings",
            "Linearity: the error grows with the size you measure"
          ],
          "answer": "Bias: the average lies away from the real value",
          "why": "The average lies 0.004 mm away from the real size, and that is called bias. Measuring more often does not help: each reading is off by the same amount. You solve it by adjusting the gauge."
        },
        {
          "q": "A height gauge reads a 10 mm block correctly, but a 90 mm block 0.01 mm too high. Which kind of measurement error is that?",
          "options": [
            "Repeatability: the same person keeps reading something else",
            "Reproducibility: two people read something different",
            "Stability: the error builds up over the weeks",
            "Linearity: the error depends on the size measured"
          ],
          "answer": "Linearity: the error depends on the size measured",
          "why": "The error is small at small sizes and larger at big ones. That is called a linearity error. So check a gauge over the whole range you use: a check at 10 mm would have missed this error."
        },
        {
          "q": "A part is right on the limit. An operator measures it again and again, until the number falls inside the limits, and then approves it. What is the result?",
          "options": [
            "The measurement gets better, as he measures more often",
            "It takes time, but the decision stays the same",
            "Bad parts get through on a lucky reading",
            "Good parts get rejected on an unlucky reading"
          ],
          "answer": "Bad parts get through on a lucky reading",
          "why": "Readings always vary a little. If you measure long enough, one of them will come out right. Measuring more often helps once you agree beforehand how often, and then take the average."
        },
        {
          "q": "You measure the same reference piece many times, and the readings differ more than expected. Which kinds of measurement error cause such scatter? Select all that apply.",
          "kind": "all",
          "options": [
            "Repeatability: one person gets something else each time",
            "Bias: the average lies a fixed amount off the real size",
            "Reproducibility: different people get different readings",
            "Stability: the average creeps slowly over the weeks",
            "Linearity: large sizes are further off than small ones"
          ],
          "answers": [
            "Repeatability: one person gets something else each time",
            "Reproducibility: different people get different readings"
          ],
          "why": "Repeatability and reproducibility say how far readings lie apart. The other three say how far the average is off. That matters: a fixed offset can be adjusted away, scatter cannot."
        }
      ],
      "practice": [
        {
          "q": "A gauge, such as a caliper or a dial indicator, can be wrong in more than one way. What does each kind of error describe?",
          "kind": "match",
          "pairs": [
            [
              "Linearity",
              "The offset changes with the size measured"
            ],
            [
              "Stability",
              "The offset drifts as the weeks pass"
            ],
            [
              "Reproducibility",
              "Readings differ between people or fixtures"
            ],
            [
              "Repeatability",
              "Scatter when the same person measures again"
            ]
          ],
          "why": "The first two are offsets: you can often adjust them away, if you check them over the whole range and every few weeks. The other two are scatter. You reduce that with a better gauge (repeatability) or a fixed way of working (reproducibility)."
        }
      ],
      "situation": {
        "scene": "You are at a metal parts plant. The plant manager wants to buy a new grinding machine for €400,000 because the Cp of a shaft diameter is 1.0. Nobody can tell you when the gauge was last studied.",
        "ask": "What do you ask before the investment?",
        "model": "How much of that spread is the gauge? Can we run a gauge R&R and a bias check against a master, with the people who measure every day? If the gauge spread is close to the process spread, a better gauge raises the Cp without a new machine. Only when we know the true process spread can we judge whether the grinder is the problem.",
        "rubric": [
          "Asks how much of the observed spread comes from measurement",
          "Proposes a gauge R&R and a bias check before the investment",
          "Links measurement noise to the reported Cp"
        ]
      },
      "sayIt": "Explain to a production manager in 60 seconds why a noisy gauge makes a good process look bad.",
      "terms": [
        {
          "term": "Measurement error",
          "def": "The part of a reading that comes from the gauge, the person and the method, not from the part itself."
        },
        {
          "term": "Bias",
          "def": "The average difference between what the gauge reads and the reference value of a master part."
        },
        {
          "term": "Linearity",
          "def": "Bias that changes over the measuring range of a gauge."
        },
        {
          "term": "Repeatability",
          "def": "EV (equipment variation): scatter when one person measures the same part with the same gauge several times."
        },
        {
          "term": "Reproducibility",
          "def": "AV (appraiser variation): spread caused by differences between operators, or between gauges or fixtures."
        },
        {
          "term": "Gauge R&R",
          "def": "Repeatability and reproducibility together: the random spread of the measurement system."
        }
      ]
    },
    {
      "id": "eng.spc.msa",
      "gist": "A gauge R&R gives two figures: % of tolerance shows whether it separates good from bad, % of study variation whether it tells parts apart.",
      "title": "Gauge studies beyond the headline number",
      "pre": [
        {
          "q": "You test a gauge on ten parts from the same hour. Its error is small next to the tolerance, the room a size gets: 8%. Next to the differences between those parts it is large: 35%. What is the likely reason?",
          "options": [
            "The gauge is worn and has to be repaired",
            "The people measured at different spots",
            "The tolerance on the drawing is far too tight",
            "The ten parts hardly differ from one another"
          ],
          "answer": "The ten parts hardly differ from one another",
          "why": "Parts from one hour are almost identical. Next to such small differences any measuring error looks large. Take parts from different days and lots for a fair comparison. The gauge is not worn, because 8% of the tolerance is good."
        }
      ],
      "parts": [
        {
          "id": "twoways",
          "title": "Two ways to report R&R",
          "teach": [
            "A gauge R&R splits the random measurement spread into repeatability (one person, same part, again) and reproducibility (differences between people).\n\nThe result is given two ways: as % of tolerance, the gauge’s spread (6σ, six standard deviations) divided by the tolerance width, or as % of study variation, the gauge’s spread divided by the total spread of the parts in the study.",
            "The two answer different questions. % of tolerance: can I tell good from bad against the spec (the specification limits)? % of study variation: can I see differences between parts, which you need for SPC (statistical process control: following a process with control charts) and improvement work?\n\nThe common AIAG limits apply to both: under 10% good, 10 to 30% acceptable depending on use and cost, over 30% not acceptable. Many customers have their own rules, so check the customer manual."
          ],
          "why": [
            "Scatter only means something against a yardstick: the tolerance or the spread of the parts. The same gauge scores differently against each, because the two yardsticks are not equally wide.",
            "Telling good from bad needs a gauge that is small next to the tolerance; telling parts apart needs it small next to the part spread. Different jobs, different yardsticks: one gauge can pass the first and fail the second."
          ],
          "simpler": [
            "Think of judging lap times of a runner. The same jitter of the stopwatch hardly matters in a marathon but matters a lot in a sprint. The scatter of a gauge is also judged against something: the allowed band, or the spread of the parts.",
            "Think of a ruler and some planks. To see whether a plank fits the gap, the ruler must be fine enough for that gap. To tell apart planks that are nearly alike, it must be fine enough for those small differences. Different job, different demand."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "parts",
          "title": "Which parts you pick",
          "teach": [
            "Study variation depends on which parts you pick. Ten parts from one hour barely differ, so even a good gauge looks poor next to them. Pick parts that cover the real process spread, across days and lots.\n\nThe ndc, the number of distinct categories, says how many groups the gauge can tell apart within that spread; AIAG asks for at least 5. With an ndc of 2, the gauge can only say “big” or “small”, which is useless on a control chart."
          ],
          "why": [
            "Study variation is a ratio, so it depends on its denominator: the spread of the chosen parts. Alike parts make that denominator tiny, so any gauge noise looks large; parts from across the real spread make it fair."
          ],
          "simpler": [
            "Think of testing a thermometer on days that are all about equally warm. Every value looks the same, so every wobble of the thermometer stands out. Test across cold mornings and hot afternoons and the same wobble is small next to the real differences."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "split",
          "title": "Reading the split",
          "teach": [
            "Read the split, because the fixes differ completely. High repeatability points to the gauge or fixture (the device that holds the part): play, poor clamping, the wrong stylus (the tip that touches the part), dirt on the part.\n\nHigh reproducibility points to method: different technique, different measuring spots, an unclear instruction. What you hear on the floor: “the night shift measures differently”. Usually the instruction never said where to measure."
          ],
          "why": [
            "The two sources have different causes: repeatability comes from the equipment and the set-up, reproducibility from how people apply the method. Knowing which dominates tells you which to fix."
          ],
          "simpler": [
            "Think of a wobbly table. If it rocks because the legs are uneven, you repair the table. If it rocks only when certain people lean on it, you look at how they use it. Where the wobble comes from decides what you fix."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "truth",
          "model": {
            "id": "eng.spc.msa.truth",
            "after": 0
          },
          "title": "Spread is not truth",
          "teach": [
            "R&R is about spread, not truth: bias, linearity and stability need their own checks against a master. And the gauge must show small enough steps. Resolution, the smallest step on the readout, should be at most a tenth of the tolerance: the rule of ten.\n\nSharp question: “Was this study done with parts from across the process spread, by the people who measure every day?” A study with hand-picked parts and the lab technician says little about the floor."
          ],
          "why": [
            "R&R only measures how readings scatter around their own average, so an offset of that average never shows up. A readout with coarse steps also hides small differences, whatever the scatter."
          ],
          "simpler": [
            "Think of an oven that holds its temperature perfectly but is set too hot, with a dial that only has big steps. The steadiness hides the offset, and the big steps hide small changes. Little scatter does not prove a gauge is right."
          ],
          "example": {
            "kind": "worked",
            "text": "A bore (a precise hole) of Ø12 ±0.02 mm, so a tolerance band of 0.04 mm. Study: 10 parts, 3 operators, 3 repeats each, 90 readings. Result: R&R 28% of tolerance, almost all repeatability; reproducibility small; ndc 3. The quality engineer wants to sign it off: “Under 30%.”\n\nReading it: 28% is at the edge, and an ndc of 3 means the gauge barely tells parts apart, so an SPC chart on this bore would mostly show gauge noise. The split points at the gauge, not the operators: check the fixture, the stylus, clean parts and the resolution (the rule of ten). Fix that, then repeat the study with parts covering the full process spread."
          },
          "ask": [
            "r2",
            "r3"
          ]
        }
      ],
      "said": "What engineers say: “It passes on tolerance, but the ndc is three. I wouldn’t run SPC on that.”",
      "recall": [
        {
          "q": "Two people measure with the same gauge. When one of them measures the same part again, he gets a different number each time. On average the two do agree. Where do you look first?",
          "options": [
            "At the training of the two people",
            "At the gauge and how the part is held",
            "At the tolerance on the drawing",
            "At the number of parts measured"
          ],
          "answer": "At the gauge and how the part is held",
          "why": "The same person keeps getting something different: repeatability is poor. Between the people there is little difference: reproducibility is good. So training helps little. Check whether the part is held firmly, whether the gauge has play, and whether people measure at the same spot."
        },
        {
          "q": "You test a gauge twice, with the same people. With ten parts from today its error looks large next to the differences between the parts. With ten from the whole month it looks small. What is the most likely explanation?",
          "options": [
            "The parts in the second test differ more from each other",
            "The gauge had become more precise by the second test",
            "The tolerance on the drawing was widened in between",
            "The gauge was reading too high in the first test"
          ],
          "answer": "The parts in the second test differ more from each other",
          "why": "The gauge error is about the same both times; only what you compare it with changes. Parts from one day are much alike, and then any error looks large. So first check which parts were tested before you buy a new gauge."
        },
        {
          "q": "A gauge shows large steps: each is a quarter of the room the size gets. Measure a part again, and you see almost the same number each time. So in a test it scores very well. What do you do?",
          "options": [
            "Doubt the score and test a finer gauge instead",
            "Accept the score, because measuring again gives the same",
            "Measure more often and average, which is more precise",
            "Repeat the test with more people and more parts"
          ],
          "answer": "Doubt the score and test a finer gauge instead",
          "why": "Small differences vanish in the rounding, so the gauge looks better than it is. As a rule of thumb a step is at most a tenth of the tolerance. Averaging does not help if the display keeps showing the same, and with more people or parts the steps stay just as large."
        },
        {
          "q": "In a test three people measure the same ten parts, a few times each. Their readings lie close together, and the gauge gets a good score. What can still be wrong with the gauge?",
          "options": [
            "Nothing is wrong, because a good score proves it is right",
            "It can be off the true size by the same amount each time",
            "It can give a different number when you measure again",
            "It can give a different number for one person or another"
          ],
          "answer": "It can be off the true size by the same amount each time",
          "why": "The test (gauge R&R) looks at how far repeated readings lie apart. If the gauge always reads 0.1 mm too high, the readings agree nicely and are still all wrong. That fixed error is called bias. You only see it when you measure a piece whose real size you know."
        },
        {
          "q": "You test four gauges. You compare the gauge error with the tolerance (the room a size is given) or with the differences between your parts. What do you know from each result?",
          "kind": "match",
          "pairs": [
            [
              "8% of the tolerance",
              "You can tell good parts from bad ones with it"
            ],
            [
              "8% of the differences between parts",
              "You can see a small improvement with it"
            ],
            [
              "20% of the tolerance",
              "It depends on the use and the cost"
            ],
            [
              "35% of the tolerance",
              "The gauge is not good enough for inspection"
            ]
          ],
          "why": "For inspection the tolerance counts, for improving it is the differences between parts. Under 10% is good, over 30% not acceptable. So first ask what you use the gauge for: it can be good enough for inspection and too coarse to see an improvement."
        }
      ],
      "practice": [
        {
          "q": "You want to know whether a gauge can show the differences between parts from your process. To find out, you have a few people measure the same ten parts. Which parts do you choose? Select all that apply.",
          "kind": "all",
          "options": [
            "Parts made on several different days",
            "Ten parts made in the same hour",
            "Parts from different lots of material",
            "Parts that sit in the middle of the tolerance",
            "Small, middling and large ones"
          ],
          "answers": [
            "Parts made on several different days",
            "Parts from different lots of material",
            "Small, middling and large ones"
          ],
          "why": "You compare the error of the gauge with the differences between the ten parts. So these must differ as much as in real production. Parts from one hour or from the middle of the tolerance are too much alike, and then every gauge looks bad."
        }
      ],
      "situation": {
        "scene": "You’re at an automotive supplier. The customer finds oversized parts, but the supplier’s own measurements say every part was in spec. The plant manager says the customer measures wrongly.",
        "ask": "What do you ask?",
        "model": "Have we compared our gauge with the customer’s on the same parts, a correlation study? What do our R&R and bias checks say, when were they done, and with parts across the range? Do we measure at the same spot, temperature and method as the customer? If our gauge reads 0.01 mm low, parts just under the upper limit pass here and fail there.",
        "rubric": [
          "Proposes measuring the same parts on both gauges (correlation)",
          "Asks for R&R and bias results, not just whether the gauge “passed”",
          "Checks measuring method, location and temperature"
        ]
      },
      "sayIt": "Explain to a production manager in 60 seconds why “the gauge passed its R&R” doesn’t mean the measurement is right.",
      "terms": [
        {
          "term": "Study variation",
          "def": "The total spread of the parts in a gauge study; % of study variation compares the gauge spread with it."
        },
        {
          "term": "ndc",
          "def": "Number of distinct categories the gauge can separate within the process spread; at least 5 is the usual requirement."
        },
        {
          "term": "Resolution",
          "def": "The smallest step a gauge can show."
        },
        {
          "term": "Rule of ten",
          "def": "The gauge resolution should be at most a tenth of the tolerance band."
        }
      ]
    },
    {
      "id": "eng.spc.attribute",
      "gist": "Pass-fail inspection needs a measurement study too: check whether inspectors agree with themselves, each other and the expert, and count escapes and false rejects separately.",
      "title": "Visual inspection and attribute agreement",
      "pre": [
        {
          "q": "Trained inspectors check every part for a known defect all day long. According to studies, about what share of the bad parts do they find on average?",
          "options": [
            "About 95%: inspectors with training make few misses",
            "About 99%: the parts do go past an inspector one by one",
            "About 80%: attention slackens during the day",
            "About 50%: looking is as good as tossing a coin"
          ],
          "answer": "About 80%: attention slackens during the day",
          "why": "Nobody can keep looking at the same thing for hours: in many studies about one in five bad parts slips through. With fatigue, a fast line or rare defects it is more. So do not count on looking to protect the customer fully."
        }
      ],
      "parts": [
        {
          "id": "study",
          "title": "The attribute agreement study",
          "teach": [
            "Many checks are pass or fail, not a number: scratches, colour, burrs (sharp leftover edges), labels, weld appearance. These are attribute checks, and they need a measurement study too: an attribute agreement analysis.\n\nTypically 30 to 50 parts, a mix of good, bad and borderline whose status an expert has settled. Each inspector judges each part two or three times, blind and in random order, so nobody remembers their earlier answer.",
            "The study asks three questions. Does each inspector agree with themselves (their repeatability)? Do the inspectors agree with each other? Do they agree with the expert standard?\n\nAgreement is often expressed as kappa, a score corrected for what you would get by pure guessing: 1 is perfect, 0 is no better than chance. AIAG guidance: above 0.75 good, below 0.4 poor. Ninety percent agreement can still be a poor kappa when almost every part is good."
          ],
          "why": [
            "Judgements are only independent when the parts come blind and in random order, so nobody leans on an earlier answer. Parts with a settled status give those judgements something to be compared against.",
            "Kappa subtracts the agreement that pure chance would give. When nearly every part is good, even guessing “good” agrees often, so a high raw percentage can hide poor real agreement."
          ],
          "simpler": [
            "Think of a wine tasting where the glasses are poured blind and in shuffled order. Nobody can lean on what they said before. Only because the true wines are known can you tell who judges well.",
            "Think of a quiz in which almost every answer is “yes”. Anyone who always says yes scores high without knowing anything. Kappa takes that free score off, so only real agreement is left."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "errors",
          "model": {
            "id": "eng.spc.attribute.errors",
            "after": 0
          },
          "title": "Escapes and false rejects",
          "teach": [
            "Look at both error types. An escape is a bad part that passes: the customer’s risk. A false reject is a good part that is rejected: your own cost, in scrap and rework.\n\nInspectors drift towards one side under pressure. After a customer complaint, false rejects climb; at the end of a long shift, escapes climb. Ask for both numbers separately; one “accuracy” figure hides which way the errors go."
          ],
          "why": [
            "A bad part that passes and a good part that is rejected are different mistakes with different costs and different victims. A single accuracy figure adds them together and hides which way the errors lean."
          ],
          "simpler": [
            "Think of the security check at an airport. Letting a dangerous item through is bad for the passengers; stopping harmless bags only costs time and annoyance. Counting them together as “mistakes” hides which kind you really make."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "eighty",
          "title": "Even good inspectors miss defects",
          "teach": [
            "Even good people miss defects. Studies of 100% visual inspection often report that about 80% of defects are found, with a wide range of roughly 70 to 90%, and less with fatigue, rare defects and fast lines.\n\nA second inspector helps but doesn’t make it perfect. That is why “we added 100% inspection” is containment: a temporary measure that protects the customer while you find the cause, not a fix."
          ],
          "why": [
            "People tire, defects are rare, and rare things are easy to overlook while scanning. So even careful inspectors miss some, and a second inspector only catches part of what remains."
          ],
          "simpler": [
            "Think of proofreading a long page, line after line. However careful you are, some typos slip through, and a rare typo is easy to read straight past. Reading it again helps but never catches everything."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "samples",
          "title": "Boundary samples",
          "teach": [
            "Make the defect judgeable. A boundary sample, also called a limit sample, is an agreed physical example of the edge between acceptable and not acceptable. Add good lighting, a fixed viewing distance and time, and a defect catalogue with photos. Then repeat the study.\n\nIf agreement stays low, the spec itself is vague: agree it with the customer. Sharp question: “Who signed these boundary samples, and does the customer have the same ones?”"
          ],
          "why": [
            "Poor agreement usually means people hold different pictures of where acceptable ends. A physical sample and fixed viewing conditions replace those private pictures with the same reference."
          ],
          "simpler": [
            "Think of the height mark on the wall at a fairground ride. Nobody argues by eye who is tall enough: the mark decides. A boundary sample does that for the edge between good and not good."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "paint",
          "title": "Example: the paint line",
          "example": {
            "kind": "faded",
            "text": "A paint line rejects 6% of panels for “orange peel”, a bumpy paint surface like the skin of an orange. An attribute study: 40 panels, 3 inspectors, 2 rounds each. Each inspector agrees with themselves on about 90% of panels.\n\nBut against the expert, inspector A rejects 4 good panels and inspector C passes 5 bad ones. Production says the paint process is the problem and wants a new spray robot.",
            "ask": "What would you do next?",
            "reveal": "Fix the measurement first. A and C use different limits: A over-rejects (cost), C lets defects through (customer risk). Make boundary samples agreed with the customer, fix lighting and viewing distance, train, and repeat the study.\n\nOnly then is the 6% a real number to work on in the paint process; part of it may disappear on its own. Buying a robot on a number nobody can measure consistently is a gamble."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What engineers say: “Before we touch the paint process, those three inspectors need to agree on what orange peel is.”",
      "recall": [
        {
          "q": "An inspector approves parts that the experts say are bad. Who suffers from that error?",
          "options": [
            "The supplier itself, since it scraps good parts",
            "The customer, since bad parts end up there",
            "Nobody, since the errors average out over time",
            "The inspector, because of the extra paperwork"
          ],
          "answer": "The customer, since bad parts end up there",
          "why": "A bad part that gets through inspection is called an escape. The customer builds it in and only notices later. The opposite error, rejecting a good part, costs you money instead. Lowering one of the two often raises the other, so always look at both."
        },
        {
          "q": "An attribute agreement study gives a kappa (agreement corrected for chance, from 0 to 1) of 0.35 between inspectors. What does that mean?",
          "hint": "Zero means no better than guessing and 1 means always agreeing. Where on that scale is 0.35, and what does guidance say there?",
          "options": [
            "Excellent agreement between the inspectors",
            "Poor: barely more agreement than chance",
            "35% of the parts in the study are bad",
            "The inspectors work 35% faster than standard"
          ],
          "answer": "Poor: barely more agreement than chance",
          "why": "Two people tossing coins also agree often. Kappa takes that chance out: 0 is no better than the coin, 1 is always agreeing. Below about 0.4 counts as poor. First agree what is good and bad, with examples, and then test again."
        },
        {
          "q": "Customers complained about scratches. Now inspectors check each product. A month later the customer still finds a few. Why is that, and what do you do?",
          "options": [
            "The inspectors are careless: retrain them",
            "Inspectors always miss some: tackle the cause",
            "One inspector is too few: add a second one",
            "A few scratches are normal: keep it this way"
          ],
          "answer": "Inspectors always miss some: tackle the cause",
          "why": "Even good inspectors miss part of them, around 20% in many studies, and more when tired. A second one helps, but does not make it perfect. So checking everything protects the customer for a while, as you find and remove the cause in the process."
        },
        {
          "q": "Inspectors judge the same painted panels. One rejects scratches that the other finds acceptable. What is the best first step?",
          "options": [
            "Add a second inspector per shift who rechecks the first judgement",
            "Agree examples of just good and just bad, under fixed light",
            "Tighten the defect limit so that fewer doubtful parts pass inspection",
            "Replace the inspectors with the most experienced people available"
          ],
          "answer": "Agree examples of just good and just bad, under fixed light",
          "why": "Each of them now draws a limit of their own. With examples (boundary samples) and the same light they all look at the same limit. Then let them judge again to see whether it helped. Without those examples an extra or more experienced inspector has yet another limit."
        },
        {
          "q": "You want to know whether inspectors who pass or fail parts agree with each other and with an expert. In what order do you run that agreement study?",
          "kind": "order",
          "items": [
            "An expert records for every test part whether it is good or bad",
            "Each inspector judges those parts without seeing the expert’s call",
            "Each inspector judges them once more, in a new order",
            "The judgements are compared: between rounds, with each other and with the expert"
          ],
          "why": "Without the expert’s judgement you do not know who is right. The inspectors must not see it, or they will simply repeat it. The second round shows whether someone agrees with themselves, so only then can you compare everything."
        }
      ],
      "practice": [
        {
          "q": "These terms come up when parts are inspected. What does each one mean?",
          "kind": "match",
          "pairs": [
            [
              "Escape",
              "A bad part that passes: the customer’s risk"
            ],
            [
              "False reject",
              "A good part that is rejected: your own cost"
            ],
            [
              "Containment",
              "A temporary measure that protects the customer"
            ],
            [
              "Boundary sample",
              "An agreed example of the edge between good and not good"
            ]
          ],
          "why": "The two errors do different harm: an escape hits the customer, a false reject costs you good parts. With a boundary sample beside them, inspectors make fewer of both. Containment, such as checking everything, stays only until the cause is gone."
        }
      ],
      "situation": {
        "scene": "You’re at a supplier of plastic housings. The customer complains about scratches. The quality manager promises the customer a second visual inspector on every shift.",
        "ask": "What do you ask?",
        "model": "How well do our inspectors agree now, with each other and with the customer’s standard: is there an attribute study? Do we have boundary samples agreed with the customer? A second inspector still misses defects and is containment, not a fix: where in the process do the scratches happen, and what would stop them there?",
        "rubric": [
          "Asks for an attribute agreement study or its results",
          "Asks for boundary samples agreed with the customer",
          "Treats extra inspection as containment and asks for the source of the scratches"
        ]
      },
      "sayIt": "Explain to a plant manager in 60 seconds why “100% inspection” doesn’t catch 100% of defects.",
      "terms": [
        {
          "term": "Attribute agreement analysis",
          "def": "A study of how consistently inspectors judge pass or fail: with themselves, with each other and against an expert standard."
        },
        {
          "term": "Kappa",
          "def": "An agreement score corrected for chance; above 0.75 good, below 0.4 poor (AIAG guidance)."
        },
        {
          "term": "Escape",
          "def": "A bad part that passes inspection and reaches the customer: the customer’s risk."
        },
        {
          "term": "False reject",
          "def": "A good part that is rejected: your own cost in scrap, rework and capacity."
        },
        {
          "term": "Containment",
          "def": "A temporary measure, such as extra inspection, that protects the customer while the cause is found and fixed."
        },
        {
          "term": "Boundary sample",
          "def": "A real product that all have agreed is only just good, or only just not; inspectors hold doubtful cases next to it."
        }
      ]
    },
    {
      "id": "eng.spc.uncertainty",
      "gist": "A type-1 study checks the gauge alone; in destructive testing the choice of test pieces decides whether the study means anything, and Wheeler criticises %GRR.",
      "title": "Type-1 studies, destructive tests and the %GRR debate",
      "pre": [
        {
          "q": "You want to know whether three operators measure the same. Normally all three measure the same part a few times (a gauge R&R). Now it is a tensile test, and that breaks the part. How do you go about it?",
          "options": [
            "Give each operator samples of their own that are nearly alike",
            "Have the three operators test the same sample together",
            "Have one fixed operator do the tensile tests from now on",
            "Skip the check: here the machine measures, not the operator"
          ],
          "answer": "Give each operator samples of their own that are nearly alike",
          "why": "You cannot measure a broken sample again. So each operator gets samples of their own, for instance from the same batch, that you treat as identical. That is called a nested study. With one fixed operator you still do not know whether the three differ, and in a tensile test too one person can clamp differently from another."
        }
      ],
      "parts": [
        {
          "id": "type1",
          "title": "The type-1 study",
          "teach": [
            "Before people and parts come in, many German customers ask for a type-1 study (Bosch booklet 10): one operator measures one master part 50 times (at least 25). It checks the gauge alone.\n\nTwo indices come out of it. Cg compares the scatter of the readings with a slice of the tolerance, so it says whether the gauge repeats well enough. Cgk also counts how far the average sits from the master, so it punishes a gauge that reads off. Bosch is read as asking 1.33 or more for both."
          ],
          "why": [
            "The scatter of repeated readings of one master shows how well the gauge repeats, and their average shows where it sits. Cg uses the first, Cgk uses both, so a gauge can pass one and fail the other."
          ],
          "simpler": [
            "Think of a dart player who puts the darts in the same tight spot, but beside the bullseye. The tight spot shows the throw is steady, the miss shows the aim is off. Cg looks at the steadiness, Cgk at the miss as well."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "nested",
          "title": "Destructive tests",
          "teach": [
            "Destructive and non-repeatable tests need another layout: tensile and peel tests, burst pressure, weld-nugget size, chemical analysis. In a nested study each operator gets their own samples, taken so they are as alike as possible: consecutive parts, one batch of material.\n\nThe catch: real differences between samples now count as measurement spread, so the result looks worse than the gauge is. Sample choice decides whether the study means anything."
          ],
          "why": [
            "A broken sample cannot be measured again, so each operator must test different samples. Whatever really differs between those samples then ends up in the result as if the gauge had caused it."
          ],
          "simpler": [
            "Think of testing how hard eggs crack: every egg breaks, so every tester gets their own eggs. If the eggs differ in shell, that difference shows up as a difference between testers, though nobody did anything different."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "wheeler",
          "title": "The %GRR debate",
          "teach": [
            "Statistician Donald Wheeler criticises %GRR (“An Honest Gauge R&R Study”). It is a ratio of standard deviations, but standard deviations don’t add; variances do. At 30% GRR the gauge holds only about 9% of the variance; the parts still hold 91%.\n\nWheeler uses the intraclass correlation, the share of the variance that comes from the parts, and by his reading the AIAG bands are too strict. Most plants keep the AIAG numbers because the customer manual requires them."
          ],
          "why": [
            "Spreads do not add, variances do, so the share of variance a gauge uses is its ratio squared. A gauge at 30% of the spread therefore claims well under a tenth of the variance."
          ],
          "simpler": [
            "Think of a loud choir with a quiet hiss in the background. The hiss sounds like a fair fraction of the choir, yet it adds very little to the total noise, because loudness piles up in squares. A gauge works like that next to the parts."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "guard",
          "model": {
            "id": "eng.spc.uncertainty.guard",
            "after": 0
          },
          "title": "Uncertainty and guard bands",
          "teach": [
            "Measurement uncertainty (VDA 5, ISO 22514-7, GUM) adds up sources such as gauge and temperature into an expanded uncertainty U (usually 95% confident).\n\nISO 14253-1 sets a guard band: a strip comes off the spec at both ends, and a reading inside the rest proves a part good. That strip used to be U wide by default. Since 2017 the default is 95% certainty, and just over 80% of U is usually enough. The full U is safer: 10.00 ±0.02 with U = 0.003 mm becomes 9.983 to 10.017 mm."
          ],
          "why": [
            "Every source of doubt adds to the total uncertainty. To be sure a part is good, the reading must lie far enough inside the limit that the uncertainty cannot push the true value across it."
          ],
          "simpler": [
            "Think of a lift with a maximum-load sign, while the meter that shows the load may be slightly off. To be sure you never overload, you stop a little under the sign, by about the size of that doubt. A guard band does the same with a measurement limit."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "expert",
          "title": "What an expert weighs",
          "teach": [
            "What an expert weighs: which method the customer manual demands (AIAG MSA in most of automotive, VDA 5 at German car makers), and what to do with parts inside the guard band: scrap, re-measure on a better gauge, or agree a rule with the customer. A better gauge is often cheaper than a permanent guard band on a tight tolerance.\n\nSharp question: “Which standard does our customer require, and what happens to a part that reads just inside the limit?”"
          ],
          "why": [
            "The customer manual decides which method counts, and a reading inside the guard band is genuinely undecided. So the real choice is between better measuring, scrapping, or a rule agreed in advance."
          ],
          "simpler": [
            "Think of neighbours who dispute where the fence should stand. A surveyor costs less than years of arguing, but the signed deed settles it. Better measuring is often cheaper than quarrels over borderline parts, but the agreement with the customer decides what counts."
          ],
          "example": {
            "kind": "faded",
            "text": "A bore of Ø12 ±0.010 mm, tolerance T = 0.020 mm, measured on an air gauge (a gauge that reads the bore through air pressure). Type-1 study on a master of 12.0030 mm: 50 readings, mean 12.0042 mm.\n\nCg works out at 1.67: the readings scatter very little. The average sits 0.0012 mm above the master. Cgk, which counts that offset as well, comes out at 0.67.",
            "ask": "Does the gauge pass, and what do you do?",
            "reveal": "Cg passes, Cgk fails: the gauge repeats well but reads 1.2 µm (thousandths of a millimetre) high.\n\nCheck the master’s certificate and temperature, re-zero the gauge on the master, and repeat the type-1 study. Only then run the R&R with the operators; a gauge study with an offset gauge measures the wrong thing very consistently."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "What engineers say: “Cg is fine, Cgk isn’t. It repeats beautifully, it’s just reading high. Re-zero it before anyone runs an R&R.”",
      "recall": [
        {
          "q": "You measure a reference piece of known size fifty times. The score for how close the readings lie together is good. The score that also counts the distance to the real size is too low. What does that say about the gauge?",
          "options": [
            "It gives very different numbers from one time to the next",
            "The people measuring with it do so differently",
            "It gives nearly the same reading, but it is off",
            "The tolerance is too tight for this gauge"
          ],
          "answer": "It gives nearly the same reading, but it is off",
          "why": "Scatter is not the problem, because the first score is good. So what remains is that all the readings are off by about the same amount. You can usually adjust that. The scores are called Cg (scatter only) and Cgk (scatter and offset)."
        },
        {
          "q": "A report says: the gauge gives 30% of the spread, counted in standard deviations. A colleague thinks: “So 70% comes from the parts.” But only squares (variances) add up to 100%. Which share comes from the parts, in squares?",
          "options": [
            "About 70%, because together the shares must make 100%",
            "About 45%, because a small share gets bigger in squares",
            "About 90%, because a small share gets smaller in squares",
            "About 40%, because the gauge counts double in squares"
          ],
          "answer": "About 90%, because a small share gets smaller in squares",
          "why": "The square of 0.3 is 0.09. So just 9% comes from the gauge, and 91% from the parts. With shares that you may simply add up, the colleague would be right. A gauge at “30%” is therefore less bad than it sounds. Still, many customers reject anything above 30%, because their manual sets that limit."
        },
        {
          "q": "In a tensile test each sample breaks, so you can measure it only once. So each operator tests samples of their own that are nearly the same. Why does the gauge then often look worse than it is?",
          "options": [
            "Operators take less care with samples that break anyway",
            "The offset from the real value is counted twice this way",
            "The test machine wears faster because samples break on it",
            "Differences between samples count as measurement error"
          ],
          "answer": "Differences between samples count as measurement error",
          "why": "If you measure 510 and then 520, you cannot tell whether the sample was stronger or the reading came out differently. In this set-up, a nested study, it is all put down to the gauge. So use samples that are as alike as possible."
        },
        {
          "q": "A dimension must lie between 9.960 and 10.040 mm. Each reading can be 0.005 mm off, up or down. With which readings do you know that the part is really good?",
          "options": [
            "9.965 to 10.035 mm",
            "9.960 to 10.040 mm",
            "9.955 to 10.045 mm",
            "9.995 to 10.005 mm"
          ],
          "answer": "9.965 to 10.035 mm",
          "why": "If you read 9.962, the real size may be 9.957, and that is too small. So you take 0.005 mm off the tolerance on both sides. That free strip is called the guard band; the standard ISO 14253-1 gives rules for it."
        },
        {
          "q": "Because every reading is uncertain, you keep a strip free just inside the tolerance limit: the guard band. A part reads right in that strip. What may you do with it? Select all that apply.",
          "kind": "all",
          "options": [
            "Re-measure it on a better gauge",
            "Ship it and say nothing about the guard band",
            "Scrap the part",
            "Agree a rule for such parts with the customer",
            "Widen the limit on the drawing"
          ],
          "answers": [
            "Re-measure it on a better gauge",
            "Scrap the part",
            "Agree a rule for such parts with the customer"
          ],
          "why": "In that strip the part may be good, but because of the measurement error also just bad. A better gauge gives more certainty, scrapping rules out the risk, and with an agreement the customer knows. Shipping silently shifts the risk to the customer."
        }
      ],
      "practice": [
        {
          "q": "When judging gauges and measurement uncertainty you meet these methods and tools. What is each one about?",
          "kind": "match",
          "pairs": [
            [
              "Type-1 study",
              "One person keeps measuring the same reference piece with it"
            ],
            [
              "Nested study",
              "Each operator tests their own, near-identical samples"
            ],
            [
              "Guard band",
              "A strip inside the tolerance limit that you keep free"
            ],
            [
              "VDA 5",
              "The method for uncertainty that German car makers ask for"
            ]
          ],
          "why": "Start with the type-1 study: if the gauge alone is no good, a study with people makes no sense. You use a nested study when the sample is destroyed. The guard band keeps a measurement error from passing a bad part."
        }
      ],
      "situation": {
        "scene": "You’re at a supplier of brake hoses. The burst-pressure test (pressing a hose until it bursts) failed its gauge R&R at 45%, and the German customer now also asks for a measurement uncertainty statement to VDA 5. The quality engineer wants to buy a new test bench.",
        "ask": "What do you ask before the purchase?",
        "model": "Burst testing is destructive, so how were the samples chosen for the nested study: consecutive hoses from one batch, or a mix? Sample differences may be inflating the 45%. What does a type-1 style check on the bench’s pressure sensor show? And what does VDA 5 need from us: an uncertainty budget, then a guard band? Only then do we know whether the bench is the problem.",
        "rubric": [
          "Questions the sample choice in the nested study",
          "Separates the instrument check from the sample effect",
          "Asks what the customer’s standard actually requires"
        ]
      },
      "sayIt": "Explain to a quality manager in 60 seconds why 30% GRR does not mean the gauge eats 30% of what you see.",
      "terms": [
        {
          "term": "Type-1 study",
          "def": "One operator measures one master part about 50 times, to check the gauge alone with Cg and Cgk."
        },
        {
          "term": "Cgk",
          "def": "Gauge capability that also counts bias: (0.1 × T − |bias|) / (3 × s); 1.33 or more is the usual requirement."
        },
        {
          "term": "Nested study",
          "def": "A gauge study for destructive tests where each operator measures their own set of near-identical samples."
        },
        {
          "term": "Intraclass correlation",
          "def": "The share of the observed variance that comes from the parts rather than the measurement; Wheeler’s measure of a gauge."
        },
        {
          "term": "Measurement uncertainty",
          "def": "A budget of all error sources combined into an expanded uncertainty U, usually at about 95% confidence."
        },
        {
          "term": "Guard band",
          "def": "The margin by which the spec is narrowed at each end, by the measurement uncertainty, before a reading counts as proof."
        }
      ]
    },
    {
      "id": "eng.spc.limits",
      "gist": "Control limits are the voice of the process, calculated from short-term variation, not from all the data and not from the spec.",
      "title": "Where control limits come from",
      "pre": [
        {
          "q": "A plant works out the limits of a control chart from the spread of all last month’s readings. Halfway through that month the process shifted. What happens to the limits?",
          "options": [
            "They become too narrow and give false alarms",
            "They stay right, because there are enough readings",
            "They become too narrow and hide the shift",
            "They become too wide and hide the shift"
          ],
          "answer": "They become too wide and hide the shift",
          "why": "The readings from before and after the shift lie apart. So together the spread looks bigger than the process really has, and the limits become too wide. The change they should reveal then falls inside them."
        }
      ],
      "parts": [
        {
          "id": "voice",
          "title": "Voice of the process",
          "teach": [
            "A control chart plots a result over time with a centre line and two control limits. The limits are the voice of the process: what this process does by itself, computed from its own data. They are not the spec, the voice of the customer.\n\nW. Edwards Deming named two mistakes. Mistake 1: reacting to routine noise as if something changed. Mistake 2: missing a real change. Every limit is a trade-off between the two.",
            "Walter Shewhart chose three-sigma limits in the 1920s at Bell Labs (Economic Control of Quality of Manufactured Product, 1931) as an economic compromise: wide enough that a stable process rarely crosses them, about 3 points in 1,000 for normal data, narrow enough to catch real changes.\n\nHe meant it as a practical rule, not an exact probability. Wheeler stresses that it works well for most data shapes."
          ],
          "why": [
            "The process makes its own pattern of variation whatever the customer wants, and only its own data can describe that. Spec limits come from needs, so they say nothing about when something changed.",
            "Wide limits rarely alarm by chance but miss small changes; narrow limits catch more but cry wolf. Three sigma is a workable balance where a stable process seldom crosses by accident."
          ],
          "simpler": [
            "Think of the normal weather of a town. The record of past temperatures tells what is usual there, which is a separate question from what the school trip needs. A cold day for the trip may be quite normal for the town.",
            "Think of the smoke alarm in a kitchen. Too sensitive and it beeps at toast, too dull and it sleeps through a fire. The limit is set where false alarms are rare yet a real fire still gets noticed."
          ],
          "ask": [
            "r0",
            "r3"
          ]
        },
        {
          "id": "short",
          "model": {
            "id": "eng.spc.limits.short",
            "after": 0
          },
          "title": "Short-term variation",
          "teach": [
            "The key choice is which sigma. Limits come from short-term variation: the spread within subgroups, or between consecutive values. Not from the standard deviation of all the data, because that already contains the shifts and drift you want to find.\n\nFor one value at a time, the I-MR chart (individuals and moving range, also called XmR) uses the moving range: the difference between each value and the one before it, ignoring the sign."
          ],
          "why": [
            "Shifts and drift add to the overall spread, so limits built on all the data are widened by the very changes they should reveal. Neighbouring values are made under nearly the same conditions, so their differences show only everyday noise."
          ],
          "simpler": [
            "Think of the depth of a river, measured every day. To learn the ordinary daily ripple, compare each day with the day before. Use the whole season instead and floods and dry spells swell the ripple and hide real changes."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "constants",
          "title": "The fixed constants",
          "teach": [
            "The natural process limits of the individuals chart are the average ± 2.66 × the average moving range. The 2.66 is 3 / 1.128, a fixed table constant. The moving range chart gets an upper limit of 3.27 × the average moving range.\n\nThese are Wheeler’s numbers for the XmR chart, also used for weekly KPIs; the 3.27 appears unrounded as 3.268."
          ],
          "why": [
            "An average moving range runs smaller than the real spread by a fixed factor that statisticians have tabulated for pairs of values. The constants simply turn it back into a three-sigma width."
          ],
          "simpler": [
            "Think of the rate at a currency desk. What you can see is the average step between neighbouring values; a fixed rate turns it into the width you want. Nobody works the rate out again each time."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "signals",
          "title": "Reading a signal",
          "teach": [
            "A signal is a point outside a limit, or a long run on one side of the centre line (7, 8 or 9 in a row, depending on the rule set: AIAG, Western Electric or Nelson). More rules catch more changes but also give more false alarms.\n\nWith fewer than about 20 values, treat limits as provisional. Sharp question: “Where did these limits come from, and from which period?”"
          ],
          "why": [
            "Chance rarely puts a long row of points on one side of the centre line, so such a run shows the centre has moved even when no point crosses a limit. Limits built on few values stay provisional."
          ],
          "simpler": [
            "Think of tossing a coin. Landing on the same side now and then is normal, but a long streak makes you doubt the coin. A long run on the same side of the centre line is that kind of streak."
          ],
          "example": {
            "kind": "worked",
            "text": "A heat-treatment furnace gives one hardness reading per batch, in HRC (Rockwell C, a hardness scale). Ten batches: 58, 60, 59, 61, 60, 58, 59, 62, 61, 60. The average is 59.8 HRC.\n\nThe batch-to-batch jumps are small, about 1.6 HRC on average. The limits of the individuals chart then run from about 55.7 to 63.9 HRC, and the moving range limit sits at about 5.1.\n\nConclusion: no signal; this furnace varies by about ±4 HRC by itself. A batch at 56 is not a reason to adjust it; a batch at 55 is a signal to look for the cause. With only ten values, these limits are provisional."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What engineers say: “Those limits are from the whole year, shift included. No wonder the chart never says anything.”",
      "recall": [
        {
          "q": "On a control chart of a tightening torque, a reading falls below the lower control limit while the part is still inside the spec. How do you read that point?",
          "options": [
            "As noise: the part is inside the spec, so nothing needs doing",
            "As a signal: the process did something, so look for the cause",
            "As proof that the spec limits should be moved to the control limits",
            "As scrap: the part has to be sorted out and rejected"
          ],
          "answer": "As a signal: the process did something, so look for the cause",
          "why": "A control limit shows how far apart readings normally lie. If a point falls outside, something has probably changed, even though this part is still good. If you look now, you are often there before there are rejects. This part need not be scrapped."
        },
        {
          "q": "Next to a control chart of single readings you keep a second chart, with the jump between each two readings in a row. Where is the upper limit of that second chart, if only an unusually big jump should stand out?",
          "options": [
            "Just below the average jump, so that you are there early",
            "A good three times as high as the average jump",
            "At the average jump itself, so a bigger one stands out",
            "At the largest size that the customer still accepts"
          ],
          "answer": "A good three times as high as the average jump",
          "why": "Nearly half of all jumps are bigger than the average, so a limit there would keep giving false alarms. Statistically the limit works out at 3.27 times the average jump. The customer’s requirement is about sizes, not about jumps."
        },
        {
          "q": "For the limits of a control chart you look at how much parts differ that are made right after each other. Why do you not use the spread of all the month’s readings?",
          "options": [
            "A few parts in a row are easier to work out by hand",
            "The customer’s requirement is about parts made in a row",
            "That month also holds the very shifts you want to see",
            "Measured over the whole month the limits get far too narrow"
          ],
          "answer": "That month also holds the very shifts you want to see",
          "why": "Right after each other, parts differ only by chance, and that is exactly the room the limits should give. If the process shifted during that month, the spread over the month is larger. The limits then get so wide that you no longer see such a shift."
        },
        {
          "q": "Deming named two mistakes in reacting to readings. The first: you see a change that is not there. The second: you miss a change that is there. Which behaviour fits the first mistake?",
          "options": [
            "You step in while the process is just swinging a little",
            "You wait to step in until the customer reports mistakes",
            "You draw the customer’s limits on the control chart",
            "You keep moving the limits to follow the latest points"
          ],
          "answer": "You step in while the process is just swinging a little",
          "why": "Readings always swing a little. If you adjust the machine when nothing has changed, you make the process less steady. That is mistake 1. Someone who never reacts makes mistake 2. Control limits tell you when reacting makes sense, and balance the two."
        },
        {
          "q": "On a control chart you keep plotting new readings as points, to see whether the process changes. What on the chart is a signal that something has changed? Select all that apply.",
          "kind": "all",
          "options": [
            "A point near the spec limit but inside the control limits",
            "A point outside a control limit",
            "A point that looks odd to the operator",
            "The twentieth point on the chart",
            "A long run on one side of the centre line"
          ],
          "answers": [
            "A point outside a control limit",
            "A long run on one side of the centre line"
          ],
          "why": "When a process simply runs on, points fall now above and now below the centre line, and hardly ever outside the control limits. If that does happen, or they stay on one side for long, something has probably changed. The spec limit comes from the customer and says nothing about a change in the process."
        }
      ],
      "practice": [
        {
          "q": "Control charts watch a process, using these terms. What is each of them?",
          "kind": "match",
          "pairs": [
            [
              "I-MR chart",
              "Plots one single reading at a time"
            ],
            [
              "Moving range",
              "The difference from the previous reading"
            ],
            [
              "Natural process limits",
              "The room in which the process swings by itself"
            ],
            [
              "Spec limits",
              "What the customer still accepts"
            ]
          ],
          "why": "Control limits come from the process and spec limits from the customer. So a process can run very steadily and still make rejects. Do not put both on one chart, or someone will react to the wrong limit."
        }
      ],
      "situation": {
        "scene": "You’re at a food packaging plant. The process engineer shows you an I-MR chart of seal strength, with limits taken from the spec: 18 to 30 N. No point has ever been outside.",
        "ask": "What do you ask or suggest?",
        "model": "Those are spec limits, the customer’s voice, not control limits. What does the process itself do? Let’s compute the natural process limits from the average moving range of a stable period. If they turn out to be 22 to 26 N, a reading of 20 N is a signal long before it reaches the spec. Which period would we use, and who reacts to a signal?",
        "rubric": [
          "Separates spec limits from control limits",
          "Proposes limits from the moving range of a stable period",
          "Shows that real limits warn before the spec is reached"
        ]
      },
      "sayIt": "Explain to an operator in 60 seconds why control limits come from the process and not from the drawing.",
      "terms": [
        {
          "term": "Voice of the process",
          "def": "What a process does by itself, shown by control limits computed from its own data; the spec is the voice of the customer."
        },
        {
          "term": "Three-sigma limits",
          "def": "Shewhart’s economic choice for control limits: wide enough for few false alarms, narrow enough to catch real changes."
        },
        {
          "term": "I-MR chart",
          "def": "Control chart for one value at a time: individuals plus the moving range between consecutive values; also XmR."
        },
        {
          "term": "Moving range",
          "def": "The difference between a value and the one before it, ignoring the sign."
        },
        {
          "term": "Natural process limits",
          "def": "The average ± 2.66 × the average moving range: the range a stable process produces by itself."
        }
      ]
    },
    {
      "id": "eng.spc.charts",
      "gist": "Pick the control chart by data type, measurement or count, and build subgroups from parts made right after each other from a single stream.",
      "title": "Choosing the right control chart",
      "pre": [
        {
          "q": "A plant measures once for each batch of paint how thick it is. There is one batch a day. What do you put on your control chart?",
          "options": [
            "The average of five batches (X-bar and R chart)",
            "The share rejected per month (p chart)",
            "Each reading, and the difference from the last (I-MR chart)",
            "The number of defects per batch (c chart)"
          ],
          "answer": "Each reading, and the difference from the last (I-MR chart)",
          "why": "There is only one number a day, so there is no small group to average. So you plot each result itself, plus the difference from the one before. You could group five days, but then you would see a problem only after a week."
        }
      ],
      "parts": [
        {
          "id": "data",
          "title": "Choose the chart by the data",
          "teach": [
            "Pick the chart from the data. For measured values: X-bar and R (subgroup averages and ranges, highest minus lowest) with subgroups of 2 to 9 parts made close together; X-bar and S (standard deviation instead of range) for subgroups of about 10 or more.\n\nAn I-MR chart, individuals and moving range, plots one value at a time and the jump from the previous one: a batch result, a daily lab test.",
            "For counts there are four. A p chart plots the fraction defective, and copes with a sample size that varies. An np chart plots the number defective with a fixed sample size.\n\nA c chart plots the number of defects per unit, such as scratches per panel, when units are the same size. A u chart plots defects per unit when unit size varies, such as defects per square metre of fabric."
          ],
          "why": [
            "The chart must match how the data is born: a measured value varies on a scale, a count comes in whole numbers. Averages and ranges need several parts made together; a single value has no such neighbours.",
            "Counting defective parts and counting defects on a part are different things, and the sample size may or may not stay fixed. Each combination changes the arithmetic of the limits, hence four count charts."
          ],
          "simpler": [
            "Think of a library. The weight of each book is measured on a scale, the number of books lent out is counted. Data of different kinds are shown in different ways, and looking at book after book needs its own approach.",
            "Think of marking exams. You can count how many students failed, or how many mistakes each paper has. When papers are equally long you compare the counts directly; when they differ you compare per page."
          ],
          "pictures": [
            {
              "id": "eng.spc.charts.choice",
              "alt": "Table: which control chart for which data. Subgroups of 2 to 9 give X-bar and R, 10 or more X-bar and S, counts a p, np, c or u chart."
            }
          ],
          "ask": [
            "r0",
            "r1",
            "c0"
          ]
        },
        {
          "id": "plimits",
          "title": "p chart limits and small samples",
          "teach": [
            "The p chart limits sit three sigma either side of the average fraction defective, so they depend on the sample size: smaller samples, wider limits. With low defect rates you need large samples: at 1% defective and samples of 50, the lower limit is zero and the upper about 5.2%, so even two bad parts in one sample (4%) stay inside.\n\nCount charts react late. Where you can measure the characteristic as a number, a chart of measured values usually tells you more, earlier."
          ],
          "why": [
            "A fraction defective from a small sample jumps around because each part is a large share of it. With few defects the lower limit drops below zero, so it sits at zero and one extra bad part barely stands out."
          ],
          "simpler": [
            "Think of the share of winning tickets in a small box of raffle tickets. A handful drawn can show no winner or many, purely by luck. Only with big draws does the share show the real rate, which is why rare defects need large samples."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "subgroup",
          "title": "Rational subgroups",
          "teach": [
            "A rational subgroup is a set of parts made close together, so only common cause (the everyday background noise) acts within it: five in a row from one cavity of a mould (one of the part-shaped hollows), not five spread over the shift.\n\nMixing four cavities or two spindles (the rotating shafts that hold tool or part) in one subgroup inflates the range, widens the limits and hides real signals. Chart each stream separately, or know you are mixing them. Sharp question: “What is in one subgroup, and why?”"
          ],
          "why": [
            "Within a subgroup only everyday noise should act, so differences between subgroups point to real changes. Mixing streams puts the difference between streams inside the subgroup, which inflates the range and the limits."
          ],
          "simpler": [
            "Think of weighing apples from the same tree together, against mixing baskets from different orchards. Apples of the same tree show the normal variation; mixed baskets show orchard differences as if they were noise."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "freeze",
          "model": {
            "id": "eng.spc.charts.freeze",
            "after": 0
          },
          "title": "Freezing the limits",
          "teach": [
            "Control limits come from the process in a stable period, usually 20 to 25 subgroups, and are then frozen. Recalculate only after a known, deliberate change, such as a new tool design or material.\n\nLimits recalculated every week drift along with the problem they should reveal. Also never draw spec limits on an X-bar chart: averages spread less than single parts, so the chart looks safe while single parts are out of tolerance."
          ],
          "why": [
            "Limits are meant to describe a stable process, so a signal must be judged against a fixed yardstick. Recalculating them whenever trouble appears moves the yardstick along with the trouble, and the signal disappears."
          ],
          "simpler": [
            "Think of the boundary line painted on a sports field. The line stays while the game moves. Move the line to follow the ball and nothing is ever out. Control limits must stay put in the same way."
          ],
          "example": {
            "kind": "worked",
            "text": "A 4-cavity mould (one shot makes four parts, one per cavity). Every hour, one part from each cavity forms a subgroup of 4 on an X-bar and R chart for wall thickness. The R chart is wide, the X-bar chart never shows a signal, yet the customer finds thin walls, all from cavity 3.\n\nReading it: the subgroup mixes four cavities, so the range measures the difference between cavities, not short-term noise. That blows up the limits and hides cavity 3’s drift.\n\nThe fix: chart per cavity, with subgroups of consecutive parts from one cavity, and treat the fixed offset between cavities as a tooling issue to correct in the mould."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What engineers say: “You’ve got four cavities in one subgroup. Your range chart is just measuring the mould.”",
      "recall": [
        {
          "q": "Every day you take 200 screws and count how many are bad. On which control chart do you plot that number?",
          "options": [
            "The chart for bad parts in a fixed sample (np)",
            "The chart for the number of flaws on one part (c)",
            "The chart for one measured value at a time (I-MR)",
            "The chart for the average of a small group of readings (X-bar and S)"
          ],
          "answer": "The chart for bad parts in a fixed sample (np)",
          "why": "You judge a screw good or bad, and the sample is 200 each time. Then you can compare the numbers directly. If you take 150 one day and 300 the next, you need the percentage: the p chart. If you count several flaws on one part, the c chart."
        },
        {
          "q": "You count how many scratches there are on each painted panel. All panels are the same size. Which control chart fits?",
          "options": [
            "p chart: the percentage of bad parts in a sample",
            "c chart: the number of defects on items of equal size",
            "X-bar and R chart: the average of a small group of readings",
            "np chart: the number of bad parts in a fixed sample"
          ],
          "answer": "c chart: the number of defects on items of equal size",
          "why": "You count scratches, not bad panels: one panel can have five of them. Because the panels are the same size, you may compare those counts. With varying sizes you convert to scratches per square metre: the u chart."
        },
        {
          "q": "A line makes 1% bad parts on average. You take samples of 50 and plot the percentage of bad parts on a control chart. One sample has 2 bad parts, so 4%. What does the chart say?",
          "options": [
            "No signal: with 50 parts this can be chance",
            "A signal, because 4% is four times the average",
            "A signal, because the lower limit is zero bad parts",
            "A signal, because the sample was too small"
          ],
          "answer": "No signal: with 50 parts this can be chance",
          "why": "In such a small sample one bad part is already 2%, so the percentage jumps by itself. That is why the upper limit is high, at about 5.2%. To see a change when faults are rare, you need bigger samples."
        },
        {
          "q": "A machine has two spindles that make slightly different sizes. Each time you measure two parts, one from each spindle. The limits of your control chart come from the difference within each pair. What happens to the chart?",
          "options": [
            "It becomes more sensitive to small shifts",
            "The limits get too wide and hide real shifts",
            "Nothing changes, because a group is still two parts",
            "The centre line moves toward the better spindle"
          ],
          "answer": "The limits get too wide and hide real shifts",
          "why": "Each pair contains the fixed difference between the spindles. The chart takes that for ordinary variation and puts the limits too far apart. When the process really shifts, the point stays inside. So give each spindle a chart of its own."
        },
        {
          "q": "You work out the limits of a control chart from a period in which the process ran steadily. Then you freeze them. When is it right to work them out again after all? Select all that apply.",
          "kind": "all",
          "options": [
            "On a fixed weekly schedule, to keep the control limits fresh",
            "After switching to a new design of the tool",
            "When a point falls outside the limits",
            "After switching to a different material",
            "When the chart gives too many signals"
          ],
          "answers": [
            "After switching to a new design of the tool",
            "After switching to a different material"
          ],
          "why": "After a deliberate change it is a different process, so it needs new limits. If you recalculate because there is a signal, the limits adapt to the problem and you no longer see it."
        }
      ],
      "practice": [
        {
          "q": "Sometimes you do not measure but count: bad parts, or defects such as scratches. There are four control charts for that. What does each chart plot?",
          "kind": "match",
          "pairs": [
            [
              "p chart",
              "The percentage of bad parts, with varying samples"
            ],
            [
              "np chart",
              "The number of bad parts, with the same sample each time"
            ],
            [
              "c chart",
              "The number of defects per item, with items of equal size"
            ],
            [
              "u chart",
              "The number of defects per item, converted for varying size"
            ]
          ],
          "why": "Are you counting bad parts (p and np) or single defects (c and u)? One panel is one bad part but can have five scratches. If the size of your sample or panel changes, counts cannot be compared fairly and you convert: p or u."
        }
      ],
      "situation": {
        "scene": "You’re at a packaging client. The process engineer wants to start SPC on daily scrap percentage per line. Daily output varies between 8,000 and 20,000 packs.",
        "ask": "What do you ask or suggest?",
        "model": "Scrap is a fraction defective with a varying sample size, so a p chart, with limits that change with each day’s output. Are we counting scrap the same way every day? Should we split by product or defect type, since a mix of causes in one chart hides signals? And who reacts when a point goes out, with what plan?",
        "rubric": [
          "Picks a p chart because the sample size varies",
          "Checks consistent counting and considers stratifying by product or defect",
          "Asks for a reaction plan"
        ]
      },
      "sayIt": "Explain to a quality technician in 60 seconds how to choose between an I-MR, an X-bar and R, and a p chart.",
      "terms": [
        {
          "term": "p chart",
          "def": "Chart for the fraction defective; the limits adjust when the sample size varies."
        },
        {
          "term": "np chart",
          "def": "Chart for the number of defective parts in a sample of fixed size."
        },
        {
          "term": "c chart",
          "def": "Chart for the number of defects per unit, when every unit is the same size."
        },
        {
          "term": "u chart",
          "def": "Chart for defects per unit of size, when the unit size varies."
        },
        {
          "term": "Rational subgroup",
          "def": "Parts made close together, so that only common cause acts within the subgroup."
        }
      ]
    },
    {
      "id": "eng.spc.smallshift",
      "gist": "A Shewhart chart is slow on small shifts; CUSUM and EWMA have memory and catch them sooner, but react more slowly to big jumps.",
      "title": "Small shifts: CUSUM and EWMA",
      "pre": [
        {
          "q": "A process shifts a little and stays there. On the control chart just 2.3% of the points then fall outside the limits. How many points does it take on average before you notice?",
          "options": [
            "About 44 points",
            "About 3 points",
            "About 370 points",
            "About 1 point"
          ],
          "answer": "About 44 points",
          "why": "2.3% is about 1 in 44. With one reading an hour you run on for nearly two days before the chart shows anything. That is why there are charts that remember earlier points: they find a small shift sooner."
        }
      ],
      "parts": [
        {
          "id": "arl",
          "title": "Why Shewhart is slow",
          "teach": [
            "A Shewhart chart judges each point on its own, so it is quick on big jumps and slow on small shifts. The ARL (average run length) is how many points it takes on average to signal. After a 1σ shift an individuals chart needs about 44 points (Montgomery, Introduction to Statistical Quality Control).\n\nExtra run rules help but add false alarms. When a small shift matters, such as a filling weight on a high-volume line, use a chart with memory."
          ],
          "why": [
            "A Shewhart chart judges each point alone, so a small shift moves the points only slightly and rarely pushes one across a limit. It then takes many points before chance delivers one outside."
          ],
          "simpler": [
            "Think of a slowly dripping tap. No drop gets your attention, yet the bucket fills. A chart that judges each point alone sees every drop as unremarkable; a chart with memory adds the drops up."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "cusum",
          "model": {
            "id": "eng.spc.smallshift.cusum",
            "after": 0
          },
          "title": "CUSUM adds up deviations",
          "teach": [
            "The CUSUM (cumulative sum; E. S. Page, 1954) adds up deviations from the target, each minus a slack k, and signals when the sum passes a decision value h. A reading below target plus slack pulls the sum down, never below zero.\n\nCommon: slack half a sigma, decision value 4 or 5 sigma. With 5 sigma, a two-sided CUSUM on a stable process gives a false alarm about once in 465 points, yet a 1σ shift is caught in about 10 points (Montgomery’s ARL tables)."
          ],
          "why": [
            "Small deviations above target are normal one by one, but they keep the same sign when the mean has shifted. Adding them up lets them pile up while random noise cancels, until the sum crosses the decision value."
          ],
          "simpler": [
            "Think of a savings jar that gets the small difference between what you earn and the budget. A real overspend slowly fills the jar, while random ups and downs cancel out. When the jar is full enough you act."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "ewma",
          "title": "EWMA lets old values fade",
          "teach": [
            "The EWMA (exponentially weighted moving average; S. W. Roberts, 1959) plots z = λ × x + (1 − λ) × previous z. The smoothing constant λ, usually 0.05 to 0.25, sets how much each new value counts; old values fade.\n\nBecause z averages, its limits are narrower: in the long run only ±1σ at λ = 0.2. EWMA copes well with data that is not bell-shaped."
          ],
          "why": [
            "Each plotted value mixes the newest reading with what was plotted before, so a lasting shift keeps pulling the line the same way while single noise fades. The averaging also steadies the line, so the limits are narrower."
          ],
          "simpler": [
            "Think of a stock price shown as a smooth moving line. Yesterday’s price still counts, but less each day. A real trend bends the line; a wild day hardly moves it."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "price",
          "model": {
            "id": "eng.spc.smallshift.price",
            "after": 0
          },
          "title": "The price of memory",
          "teach": [
            "The price. Both react more slowly to a big sudden jump than a Shewhart chart, so many plants run both. They need a target and a good σ estimate, and software. The chart no longer shows raw readings, so operators find it harder to read.\n\nA useful extra: when a CUSUM signals, the last point where the sum was zero estimates when the shift began. That narrows the search for the cause and the suspect parts."
          ],
          "why": [
            "Memory cuts both ways: a single large jump is spread over the following points, so it is noticed more slowly. Both charts also need a target and a good estimate of sigma, and software to do the sums."
          ],
          "simpler": [
            "Think of a thermostat that averages the room temperature over the past hour. A slow warming is noticed early, but a window flung open for a moment hardly shows. Memory helps with slow changes and slows the reaction to sudden ones."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "choose",
          "title": "Choosing with numbers",
          "teach": [
            "The process engineer decides with numbers: what shift, in σ, costs money, and within how many points must we see it? Compare the ARLs of the options before choosing.\n\nCUSUM and EWMA are common in process industries, such as chemicals and food, where drift is slow and every sample is costly. Sharp question: “What size of shift do we need to catch, and in how many samples?”"
          ],
          "why": [
            "How fast a chart signals depends on the size of the shift, so the choice of chart follows from the shift that costs money. Comparing the average run lengths of the options turns that choice into a number."
          ],
          "simpler": [
            "Think of choosing a net for fishing. A fine net catches small fish but is slow to haul; a wide net is quick but lets small fish through. Decide which fish you need before you pick the net."
          ],
          "example": {
            "kind": "faded",
            "text": "A filler fills bags of 500 g; σ is 2 g. A CUSUM adds up how far each bag is above the target, minus a slack of 1 g. The decision value is 10 g. Nine readings: 502, 503, 502, 503, 499, 502, 504, 502 and 503 g.\n\nThe sum: 1, 3, 4, 6, 4, 5, 8, 9 and 11 g. It never returns to zero. The individuals chart, with limits of 494 and 506 g, shows nothing.",
            "ask": "What does the CUSUM tell you, and what do you do?",
            "reveal": "At the ninth bag the sum reaches 11 g, past the decision value of 10 g: a signal. Each single bag looks ordinary, but almost all of them are a little too heavy, about 2 g on average. That is a shift of about 1σ, which the individuals chart needs some 44 points on average to catch.\n\nThe sum never fell back to zero, so the shift was there from the first reading or earlier. Check the filler setting and the product density, and the bags filled since then for giveaway (product given away above the target)."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What engineers say: “The Shewhart chart is fine for the big stuff. For a one-sigma drift on the filler, put a CUSUM next to it.”",
      "recall": [
        {
          "q": "A CUSUM chart adds up how far readings lie above the target. So the sum grows when a process stays too high. The sum is now 1.2. The next reading lies below the target. What does the sum do?",
          "options": [
            "It drops below zero, because the reading is too low",
            "It goes straight to zero, because one reading is below the target",
            "It drops, but it stops when it reaches zero",
            "It stays at 1.2 until another high reading comes"
          ],
          "answer": "It drops, but it stops when it reaches zero",
          "why": "The low reading takes some off the 1.2. The floor of zero is on purpose: otherwise the chart saves up low readings, and notices a later rise only when that credit is used up. For values that are too low the chart keeps a second sum."
        },
        {
          "q": "An EWMA chart plots a running average. A factor sets how heavily the newest reading counts. You lower that factor from 0.2 to 0.05. Then one very high reading comes in. What does the line do, compared with before?",
          "options": [
            "It jumps up more, and drops back faster after that",
            "It jumps along to that reading, and then stays there",
            "It stays flat, because single readings no longer count",
            "It goes up less, and drops back more slowly after that"
          ],
          "answer": "It goes up less, and drops back more slowly after that",
          "why": "The high reading now counts for 5% instead of 20%. So the line gets calmer, but remembers the past for longer. That way you see a small, lasting shift better. The price: it reacts more slowly to a big jump."
        },
        {
          "q": "An ordinary control chart looks at each point on its own. A CUSUM or EWMA chart also remembers the points before it. When is such a chart with a memory clearly better?",
          "options": [
            "When one point suddenly falls far outside the limits",
            "When the operators want to see the raw readings",
            "When there is no target and you do not know the spread",
            "When the process shifts a little and then stays there"
          ],
          "answer": "When the process shifts a little and then stays there",
          "why": "One point that is slightly high does not stand out, but twenty in a row do when you add them up. That is what a chart with a memory does. An ordinary chart sees a big jump at once, so you gain nothing there."
        },
        {
          "q": "A plant replaces an ordinary control chart with one that also counts earlier points (CUSUM or EWMA). That way it sees small shifts sooner. Which weakness of the new chart must it watch for?",
          "options": [
            "It gives far more false alarms on a stable process",
            "It does not work when you count bad parts instead of measuring",
            "It reacts more slowly to a big sudden jump",
            "It needs a group of at least ten parts per point"
          ],
          "answer": "It reacts more slowly to a big sudden jump",
          "why": "One extreme point is damped by all the ordinary points before it. If a tool breaks, an ordinary chart sounds the alarm at once and this one only later. That is why plants often keep the ordinary chart running next to it."
        },
        {
          "q": "A chemical plant works with ordinary control charts. An engineer proposes a chart that adds up the deviations from the target (CUSUM or EWMA). What can the team expect? Select all that apply.",
          "kind": "all",
          "options": [
            "Operators see the raw readings on that chart",
            "You need a target and an estimate of the spread",
            "It shows a big jump sooner than the ordinary chart",
            "It shows a slow drift sooner than the ordinary chart",
            "The chart stops working when the readings are not bell-shaped"
          ],
          "answers": [
            "You need a target and an estimate of the spread",
            "It shows a slow drift sooner than the ordinary chart"
          ],
          "why": "The chart adds up small deviations from the target, so a slow drift stands out soon. The ordinary chart usually sees a big jump at least as fast. Without a target you don’t know what you deviate from, and without the spread not what is a lot. Operators see a sum or average, so the chart needs explaining."
        }
      ],
      "practice": [
        {
          "q": "A filling machine very slowly starts to fill slightly too much. There are control charts that notice such a small change sooner. What does each word mean?",
          "kind": "match",
          "pairs": [
            [
              "ARL",
              "How many points it takes on average until the alarm goes"
            ],
            [
              "CUSUM",
              "A chart that adds up the deviations from the target"
            ],
            [
              "EWMA",
              "A chart in which old readings count less and less"
            ],
            [
              "Smoothing constant",
              "How heavily the newest reading counts"
            ]
          ],
          "why": "CUSUM and EWMA remember earlier points. Many small deviations to the same side then add up, while an ordinary chart looks at each point on its own. With the ARL you compare charts: the lower after a change, the sooner the alarm. A small smoothing constant gives a long memory."
        }
      ],
      "situation": {
        "scene": "You’re at a dairy plant. Yoghurt cups are overfilled by about 1 g on average, which costs €80,000 a year in giveaway. The Shewhart chart on fill weight never signals. The line manager says the process is in control, so nothing can be done.",
        "ask": "What do you ask or suggest?",
        "model": "A shift of a gram may be well under 1σ, which a Shewhart chart catches only after dozens of points. What is σ, and what shift do we need to see? A CUSUM or EWMA on the same data would show a small lasting offset quickly. Then the question becomes why the filler runs high: setting, density, or a deliberate safety margin someone added.",
        "rubric": [
          "Explains why a Shewhart chart misses a small shift",
          "Proposes a CUSUM or EWMA with a target and σ",
          "Asks what causes the offset, including deliberate margins"
        ]
      },
      "sayIt": "Explain to a line manager in 60 seconds why “no signals” does not mean “no shift”, and what a CUSUM adds.",
      "terms": [
        {
          "term": "ARL",
          "def": "Average run length: the average number of points before a chart signals, for a stable or a shifted process."
        },
        {
          "term": "CUSUM",
          "def": "Cumulative sum chart: adds up deviations from target beyond a slack k, and signals when the sum passes h."
        },
        {
          "term": "EWMA",
          "def": "Exponentially weighted moving average chart: each new value counts by λ, older values fade."
        },
        {
          "term": "Smoothing constant",
          "def": "λ in an EWMA, usually 0.05 to 0.25: small means more memory and more sensitivity to small shifts."
        }
      ]
    },
    {
      "id": "eng.spc.shortrun",
      "gist": "With short runs, follow the process, not the part number, for example with a DNOM chart; with correlated automatic data, ordinary limits give false alarms.",
      "title": "Short runs, many part numbers and automatic data",
      "pre": [
        {
          "q": "A plant makes 30 different parts on one lathe, in batches of 20 to 50. For the limits of a control chart you need about 20 groups of 5 parts. Why does a separate chart for each part number work badly?",
          "hint": "Count how many parts one part number gives in one batch. What does a chart need before you can work out limits?",
          "options": [
            "The lathe changes too much between two batches",
            "Batches that small are unstable by nature",
            "Operators cannot keep that many charts by hand",
            "The batch is done before you can work out limits"
          ],
          "answer": "The batch is done before you can work out limits",
          "why": "20 groups of 5 is 100 parts, and a batch has at most 50. So you still have no limits when the batch is finished. The solution: plot how far each part is from its own target, together on one chart."
        }
      ],
      "parts": [
        {
          "id": "dnom",
          "title": "Short runs and the DNOM chart",
          "teach": [
            "Setting limits needs 20 to 25 subgroups. A batch of 40 is gone before you have them, and the next batch of that part comes months later. A short run is such a small batch. The answer is to chart the process, not the part: the same machine and operation, across part numbers.\n\nThe AIAG SPC manual (2nd edition, 2005) and Montgomery describe the usual options.",
            "The DNOM chart (deviation from nominal) plots each reading minus its target: a 20 mm, a 35 mm and a 50 mm shaft all land around zero on one chart. Mark each part-number change on it.\n\nIt works when the part numbers have a similar spread. Use the middle of the tolerance as target when the tolerance is asymmetric, such as +0.03/0, or the deviations will all look high."
          ],
          "why": [
            "Limits need many subgroups from one stable stream, and a short batch ends before they exist. Charting the machine instead of the part number keeps one continuous stream.",
            "Subtracting each part’s own target puts every size around zero, so different parts can share one scale. That only works when the parts scatter about equally and the target is the middle of the band they are made around."
          ],
          "simpler": [
            "Think of a taxi company judging its punctuality. The trips of a customer on their own say little, but the trips of the whole fleet form a pattern quickly. Following the machine instead of the part collects enough.",
            "Think of the water level in harbours, measured against each harbour’s own normal line. Subtracting that line puts all harbours on the same scale of above or below. It is fair only if the normal line sits in the right place."
          ],
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "zchart",
          "title": "The standardised chart",
          "teach": [
            "When spreads differ, a standardised chart (also Z chart) divides each deviation by that part number’s own σ: z = (x − target) / σ part. Every part then has limits of ±3. It needs a σ per part number from history, which a short-run shop must build up.\n\nAnother check is a first-off check per batch with a narrow window, but that tests the setup, not the stability of the process."
          ],
          "why": [
            "Dividing by each part number’s own sigma removes the difference in spread, so every part gets the same limits of three. The price is that you need a reliable sigma for each part number."
          ],
          "simpler": [
            "Think of swimmers compared by how far they beat their own usual time, in units of their own usual variation. A sprinter with tiny variation and a distance swimmer with big variation become comparable as soon as each is measured in their own units."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "auto",
          "title": "Automatic data",
          "teach": [
            "Automatic data brings the opposite problem: thousands of readings. Consecutive readings hang together (autocorrelation: each value resembles the one before), and normal limits raise alarms all day.\n\nOptions: sample less often, so points are independent; or model the pattern and chart the residuals, what is left after the model. Where a controller adjusts automatically, chart what the controller does: a steadily growing correction is the signal."
          ],
          "why": [
            "When consecutive readings resemble each other, a point is not independent of the one before, so the chart sees patterns that are only the memory of the process. Fewer samples or a model that removes the pattern restores independence."
          ],
          "simpler": [
            "Think of the wave in a stadium crowd: each person copies the person alongside, so the wave looks like news but is just copying. Look now and then, not every moment, and you see the real changes."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "share",
          "title": "Which parts share a chart",
          "teach": [
            "What the manufacturing engineer weighs: which parts may share a chart (same machine, material and operation, similar size and spread), and whether the cost of SPC pays on parts made twice a year.\n\nFor many job shops, a DNOM chart per machine plus first-off checks is the sound middle. Sharp question: “Which part numbers share a spread, so they can share a chart?”"
          ],
          "why": [
            "A shared chart only makes sense when parts behave alike on the same machine and material. Beyond that, the cost of SPC must be set against what a rarely made part is worth."
          ],
          "simpler": [
            "Think of a shared allotment bed. Vegetables that need the same sun and water do well side by side. Mix thirsty plants with drought lovers and the care that suits the bed suits none of them."
          ],
          "example": {
            "kind": "faded",
            "text": "A CNC lathe (a computer-controlled lathe) runs three part numbers on one DNOM chart of diameter, targets at mid-tolerance. The average moving range is 0.004 mm for all three, so the limits are about ±0.011 mm.\n\nDeviations over recent batches: part A +0.002, −0.001, +0.003; part B +0.006, +0.008, +0.007; part C +0.001, 0.000, +0.002 mm. Part B has run high in each of its last five batches as well.",
            "ask": "Can these three share one chart, and what does part B tell you?",
            "reveal": "Yes: similar moving ranges mean similar spreads, so DNOM is fair. No point is outside, but part B sits about +0.007 mm above target batch after batch: a run on one side.\n\nThat points at something specific to B, such as a tool offset in its program or a different insert (the replaceable cutting tip), not at the machine. Correct it in B’s program. Had the targets been nominal instead of mid-tolerance, every part with an asymmetric tolerance would have looked like B."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What engineers say: “We don’t chart the part, we chart the machine. Thirty part numbers, one DNOM chart.”",
      "recall": [
        {
          "q": "A DNOM chart plots how far each reading is from a target, so several part numbers fit on one chart. A size is 35.000 +0.030/0 mm. Why take the middle of the tolerance as the target and not 35.000?",
          "options": [
            "With 35.000 as target, nearly all deviations look high",
            "It makes the spread of the process look smaller than it is",
            "It lets part numbers with different spreads share one chart",
            "It removes the need to mark each part-number change"
          ],
          "answer": "With 35.000 as target, nearly all deviations look high",
          "why": "The size may run from 35.000 to 35.030, so the machinist aims at the middle: 35.015. If you count from 35.000, almost every point lies above zero, even when all is well. The chart then seems to show a shift all the time."
        },
        {
          "q": "One control chart shows different parts. From each reading you subtract the target and you divide by sigma, the ordinary spread of that part. A reading lies three sigma above its target. Where does it land on the chart?",
          "options": [
            "At +3, right on the upper limit",
            "At +1, well inside the limits",
            "At +9, far outside the limits",
            "At 0, as the target is taken off"
          ],
          "answer": "At +3, right on the upper limit",
          "why": "You divide the deviation of three sigma by one sigma, and that is 3. So +3 means the same for every part, even if one varies much more than another. That is why one chart with limits at +3 and −3 can serve all the parts."
        },
        {
          "q": "A plant puts several part numbers on one DNOM chart, which plots only the deviation from each target. When is that one chart not fair to all the part numbers?",
          "hint": "All part numbers share the same limits on this chart. What then has to be about the same for those part numbers?",
          "options": [
            "When the part numbers have clearly different spreads",
            "When the part numbers have quite different nominal sizes",
            "When batches are under about 50 pieces",
            "When the parts are made on the same machine"
          ],
          "answer": "When the part numbers have clearly different spreads",
          "why": "The chart has one set of limits for all part numbers. A part that varies a lot keeps giving false alarms, and a steady one can shift far without anyone noticing. Then divide each deviation by the ordinary spread of that part: the standardised chart."
        },
        {
          "q": "A sensor measures a temperature every second. Each reading looks a lot like the one before, because the product does not change that fast. So an ordinary control chart gives many false alarms. Which approach fits?",
          "options": [
            "Measure more often, and plot the average of five readings",
            "Choose wider limits, until the false alarms stop",
            "Measure less often, or plot the gap from a prediction",
            "Use fewer rules, and skip the small signals"
          ],
          "answer": "Measure less often, or plot the gap from a prediction",
          "why": "Readings right after each other differ little, so the chart gets limits that are too narrow. If you measure less often, you see the real variation. A model can also predict the next value; you then plot what is left over, the residual. Averaging five readings in a row solves nothing: they still resemble each other."
        },
        {
          "q": "On a DNOM chart part numbers share one chart: for each you plot the deviation from its own target. Which part numbers may share such a chart? Select all that apply.",
          "kind": "all",
          "options": [
            "Made for the same customer",
            "Same machine, material and operation",
            "Made in the same week",
            "Similar size and spread",
            "Same prefix in the drawing number"
          ],
          "answers": [
            "Same machine, material and operation",
            "Similar size and spread"
          ],
          "why": "The chart has one set of limits for all part numbers. That is only right if they vary about equally, and they do when machine, material, operation and size are alike. Customer, week and drawing number say nothing about how much a size varies."
        }
      ],
      "practice": [
        {
          "q": "A workshop makes many part numbers in small quantities and still wants control charts. What does each term mean?",
          "kind": "match",
          "pairs": [
            [
              "Short run",
              "A batch too small to set limits on"
            ],
            [
              "DNOM chart",
              "Each reading minus its own target"
            ],
            [
              "Standardised chart",
              "The deviation divided by that part number’s sigma"
            ],
            [
              "Residual chart",
              "The difference between the reading and what a model predicted"
            ]
          ],
          "why": "One small batch is too short for limits of its own, so you put parts together on a DNOM chart. If one part varies much more than another, you also divide by sigma. You use a residual when readings look a lot like the one before."
        }
      ],
      "situation": {
        "scene": "You’re at a precision job shop with 400 active part numbers, most made twice a year. A big customer demands “SPC on all critical dimensions”. The quality manager fears 400 charts that never get past 10 points.",
        "ask": "What do you suggest?",
        "model": "Chart the processes, not the parts: a DNOM chart per machine and operation, grouping parts with a similar spread, and a standardised chart where spreads differ. Add first-off checks per batch for the setup. Can we show the customer that approach, with the reasoning, instead of 400 charts? And which dimensions are truly critical for them?",
        "rubric": [
          "Proposes charting per process with DNOM or standardised charts",
          "Groups parts by similar spread",
          "Combines it with first-off checks and agrees the approach with the customer"
        ]
      },
      "sayIt": "Explain to a job-shop owner in 60 seconds how SPC can work when no part number runs more than 50 pieces.",
      "terms": [
        {
          "term": "Short run",
          "def": "A batch too small to give the 20 to 25 subgroups needed for normal control limits."
        },
        {
          "term": "DNOM chart",
          "def": "Deviation-from-nominal chart: reading minus target, so several part numbers with a similar spread share one chart."
        },
        {
          "term": "Standardised chart",
          "def": "Chart of (reading − target) / σ of that part number, with limits ±3; for parts with different spreads."
        },
        {
          "term": "Residual",
          "def": "What is left of a reading after a model of the pattern is subtracted; charted when raw data hang together."
        }
      ]
    },
    {
      "id": "eng.spc.capread",
      "gist": "Zero out of spec in a small sample proves little; read the capability report with expected ppm, the two curves and the histogram alongside.",
      "title": "Reading a capability report",
      "pre": [
        {
          "q": "Of 125 measured parts, none falls outside the requirements. The report also looks at how widely the readings spread, and so expects 900 bad parts per million. Which number tells you more about next month?",
          "options": [
            "The 900 per million, because it uses the whole spread",
            "The 0, because at least those parts were really measured",
            "Neither of them, because 125 parts tell you nothing",
            "Both equally, because they come from the same parts"
          ],
          "answer": "The 900 per million, because it uses the whole spread",
          "why": "At 900 per million you would not expect a single bad part in 125, so that 0 proves little. The spread shows how close the readings come to the limit. The prediction only holds if the process stays stable and the curve fits."
        }
      ],
      "parts": [
        {
          "id": "report",
          "title": "The report and its ppm figures",
          "teach": [
            "Capability compares the process spread with the tolerance. A capability report from SPC software shows a histogram, a bar chart of how often each size occurs, with the spec limits and target drawn in.\n\nOver it lie two fitted curves: within (short-term spread inside subgroups) and overall (all the data). Beside them: Cp and Cpk (numbers that say how well the spread fits inside the tolerance) from the within spread, Pp and Ppk from the overall spread, and three ppm figures.",
            "Observed ppm counts the parts in the sample that were really out of spec. With 125 parts, zero out of spec proves little. The rule of three: with zero failures in n parts, the true rate is below about 3 / n with 95% confidence (Hanley and Lippman-Hand, 1983). For 125 parts that is 2.4%, or 24,000 ppm.\n\nExpected ppm comes from the fitted curve: what the spread predicts beyond the limits. It is only as good as the curve and the stability."
          ],
          "why": [
            "Capability is one picture built from several pieces: the data, two fitted curves and the limits. Each piece answers a different question, so no single number says it all.",
            "A small sample can show no bad part while the true rate is still sizeable, because rare events have not come up yet. The fitted curve predicts the tails, but only for a stable process and a good fit."
          ],
          "simpler": [
            "Think of the chart at the end of a hospital bed: a curve for temperature, a band for what is normal and some numbers. You read the curve, the band and the numbers together, never by themselves.",
            "Think of a night watchman who saw no burglary for a week in a quiet street. A quiet week proves little about the next month; the usual crime rate of the area says more."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "curves",
          "title": "Curves and histogram shapes",
          "teach": [
            "Compare the two curves. An overall curve much wider than the within curve means the process moves between subgroups: lots, setups, shifts.\n\nRead the histogram shape too: two humps (two streams mixed), a cliff at a spec limit with nothing beyond it (bad parts sorted out before measuring), or a comb with gaps (the gauge rounds to coarse steps)."
          ],
          "why": [
            "Real process data leave tell-tale shapes. A wide overall curve, two humps, a cliff or a comb each follow from a specific cause, so the shape points straight at where to look."
          ],
          "simpler": [
            "Think of tracks in the sand. Different sets of footprints mean different walkers, an edge where the prints stop dead means someone swept the rest away, and prints with gaps at regular steps point to a coarse stamp."
          ],
          "ask": [
            "r1",
            "r2",
            "r3"
          ]
        },
        {
          "id": "before",
          "title": "Check first, then believe",
          "teach": [
            "Before any number, check the boxes on the report: how many parts and subgroups, over what period; the control chart beside it (stable?); which spec and target were typed in. A wrong spec in the software is a common, embarrassing error.\n\nAnd the gauge: was its error studied (a gauge R&R)? A noisy gauge makes every index look worse.",
            "What experts argue about: expected ppm leans on the far tails of the curve, the part of the distribution you have least data on. Wheeler warns against reading ppm to three digits from 125 parts. Say “Ppk about 1.4, from 125 parts over three weeks” rather than “7 ppm”.\n\nSharp question: “Is that observed or expected, and from how many parts over how long?”"
          ],
          "why": [
            "An index is only as good as what went into it: the parts, the period, the typed-in spec and the gauge. Any error there passes straight into every number on the report.",
            "Expected ppm leans on the far tails, where there is least data to support the curve. A small error in the fit then becomes a large error in ppm."
          ],
          "simpler": [
            "Think of the checklist a pilot goes through before take-off. Before judging the flight you check the aircraft, the route and the settings that were typed in. A wrong setting spoils everything that follows.",
            "Think of predicting the highest wave from a day of small waves. The middle of the sea you know well, the rare giant wave you have hardly seen, so predictions out there are shaky."
          ],
          "example": {
            "kind": "worked",
            "text": "Report: spec 10.00 ±0.05 mm, 125 parts in 25 subgroups of 5 over three weeks. Mean 10.012 mm, within σ 0.010 mm, overall σ 0.013 mm. Observed: 0 ppm.\n\nThe nearest limit is 10.05, 0.038 mm away. That gives a Cpk of 1.27 and a Ppk of 0.97. The expected overall ppm above the limit is about 1,700, because the limit sits only 2.9σ away. The rule of three allows up to 24,000 ppm, so “zero out of spec” fits.\n\nConclusion: not capable on a Ppk target of 1.33, and the gap between within and overall says the process moves. Next step: find what changes between subgroups."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What engineers say: “Zero rejects in 125 parts, fine. But expected overall says about 1,700 ppm, and that’s what the customer will see.”",
      "recall": [
        {
          "q": "Two samples were measured from the same process: one of 60 parts and one of 600. Both had 0 bad parts. What can you say about that?",
          "options": [
            "Both prove that the process makes no bad parts",
            "Neither proves zero, but 600 says more than 60",
            "The 600 proves that it is good, the 60 does not",
            "They say the same, because it is the same process"
          ],
          "answer": "Neither proves zero, but 600 says more than 60",
          "why": "Zero found is not zero true. By the rule of three the true rate stays, with 95% confidence, below about 3 divided by the number of parts: about 5% for 60 parts but 0.5% for 600. A larger sample lowers that ceiling; it never proves zero."
        },
        {
          "q": "A chart shows how often each size occurs. The bars run on up to the customer’s upper limit and stop there suddenly. What is the most likely reason?",
          "hint": "A natural process tails off gradually. Does a straight wall come from the process, the measuring, or something in between?",
          "options": [
            "The process sits nicely in the middle of the tolerance",
            "The gauge measures in steps that are too small",
            "The tolerance is wider than it needs to be",
            "Parts that were too big were taken out before measuring"
          ],
          "answer": "Parts that were too big were taken out before measuring",
          "why": "A process does not know where the limit is: sizes tail off slowly, with fewer and fewer parts further out. If it stops exactly at the limit, someone took the rest out. Do not work out a capability from such data, because it shows a better process than you have."
        },
        {
          "q": "The histogram looks like a comb: readings only at 10.00, 10.01, 10.02 mm and so on, with empty bars between. What does that point to?",
          "hint": "The parts themselves can have any size in between. So look at what sits between the part and the number.",
          "options": [
            "Two process streams are mixed together",
            "Tool wear is moving the mean slowly",
            "The gauge rounds to coarse steps",
            "The parts were made on different days"
          ],
          "answer": "The gauge rounds to coarse steps",
          "why": "The parts themselves also have sizes in between, such as 10.004 mm. But the gauge only shows whole hundredths, so each reading jumps to the nearest step. With two mixed streams you would sooner see two humps."
        },
        {
          "q": "A capability report draws two curves: the within curve, for the short term, and the overall curve, for all the data. The overall one is much wider. What do you look for?",
          "options": [
            "What changes between subgroups: lots, setups, shifts",
            "A gauge that reads too high on average",
            "A tolerance that was typed in too wide",
            "Parts that were measured twice by mistake in the same subgroup"
          ],
          "answer": "What changes between subgroups: lots, setups, shifts",
          "why": "Parts made in a row are alike; over the whole period they differ far more. So something changes in between. Put the times next to the log and look at lots, changeovers and shifts. A gauge that always reads too high moves both curves but does not widen them."
        },
        {
          "q": "A capability report uses a figure, such as a Cpk of 1.5, to say how comfortably a process fits within the requirements. What do you check before you believe such a figure? Select all that apply.",
          "kind": "all",
          "options": [
            "The colour scheme and logo of the report",
            "Which requirement and which target were typed in",
            "Whether the control chart shows a stable process",
            "The brand of the software that made it",
            "How many parts were measured, and over what period"
          ],
          "answers": [
            "Which requirement and which target were typed in",
            "Whether the control chart shows a stable process",
            "How many parts were measured, and over what period"
          ],
          "why": "A fine figure from half an hour of production says little about a month. If the process jumps around, the figure predicts nothing. And with a wrong limit typed in, the whole calculation is off. Brand and colours do not change the figure."
        }
      ],
      "practice": [
        {
          "q": "A capability report shows two kinds of ppm (parts per million out of spec) and two curves. What does each part show?",
          "kind": "match",
          "pairs": [
            [
              "Observed ppm",
              "Parts in the sample that were really out of spec"
            ],
            [
              "Expected ppm",
              "A prediction: the part of the curve beyond the limits"
            ],
            [
              "Within curve",
              "The spread between parts made right after each other"
            ],
            [
              "Overall curve",
              "The spread of all the data over the whole period"
            ]
          ],
          "why": "Even if you found no bad part, the expected ppm can be high: the curve then runs on past the limit. If the overall curve is much wider than the within curve, something changes over time, such as a lot or a setting."
        }
      ],
      "situation": {
        "scene": "You’re in a launch meeting at a supplier of steering parts. The quality engineer presents a capability report: “Zero rejects in 125 parts, so we’re capable.” The Ppk on the report is 1.05.",
        "ask": "What do you ask?",
        "model": "Zero out of 125 only tells us the rate is probably under 2.4%. The report’s Ppk of 1.05 says the spread uses almost the whole tolerance, which predicts roughly a thousand ppm or more. Over what period and how many lots were these parts made? Is the chart beside it stable? And why is the overall spread wider than the within spread?",
        "rubric": [
          "Explains why zero rejects in a small sample proves little",
          "Points to the Ppk and the expected ppm",
          "Asks about period, lots and the gap between within and overall spread"
        ]
      },
      "sayIt": "Explain to a project manager in 60 seconds why “zero rejects in the sample” is not the same as “capable”.",
      "terms": [
        {
          "term": "Capability report",
          "def": "Software output with histogram, fitted curves, Cp/Cpk, Pp/Ppk and observed and expected ppm."
        },
        {
          "term": "Histogram",
          "def": "A bar chart of how often each size occurs; its shape shows mixing, sorting or rounding."
        },
        {
          "term": "Observed ppm",
          "def": "Parts per million in the sample that were really out of spec."
        },
        {
          "term": "Expected ppm",
          "def": "Parts per million out of spec predicted by the fitted curve, within or overall."
        },
        {
          "term": "Rule of three",
          "def": "With zero failures in n parts, the true rate is below about 3 / n with 95% confidence."
        }
      ]
    },
    {
      "id": "eng.spc.ppk",
      "gist": "Cpk uses within-subgroup spread, Ppk overall spread; a big gap is the finding, and capability only means something for a stable process.",
      "title": "Cpk versus Ppk, and stable before capable",
      "pre": [
        {
          "q": "A supplier reports Cpk 1.8 and Ppk 0.9 for the same process. Both say how comfortably it fits within the requirements. Cpk looks at parts made right after each other, Ppk at all parts over the whole period. What does the difference say?",
          "options": [
            "The process mean is too close to the nearest limit",
            "The gauge measures so badly that both figures are useless",
            "The requirements are so wide that both figures say nothing",
            "The process shifts: fine for a while, not in the long run"
          ],
          "answer": "The process shifts: fine for a while, not in the long run",
          "why": "Parts made right after each other are very alike, but over the whole period they differ a lot. So something changes over time, such as a lot, a setting or a shift. An average too close to the limit would lower both figures."
        }
      ],
      "parts": [
        {
          "id": "cpk",
          "title": "Cpk and the within sigma",
          "teach": [
            "Cpk is the distance from the process mean to the nearest spec limit, divided by 3 sigma (sigma, σ, is the standard deviation: how wide the process spreads). Ppk divides the same distance by a different sigma.\n\nCpk uses the within sigma: the short-term spread inside subgroups, estimated from the average range of the subgroups with a table constant. It describes the process as if it never moved."
          ],
          "why": [
            "Inside one subgroup the parts are made almost at the same moment, so their spread leaves out everything that moves between subgroups. Cpk built on it shows the process at its best behaviour, as if it never moved."
          ],
          "simpler": [
            "Think of judging a dancer by a held pose. Everything looks steady and balanced, as if the dancer never moved. Cpk looks at the process in that frozen way."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "ppk",
          "title": "Ppk and the gap",
          "teach": [
            "Ppk uses the overall sigma: the ordinary standard deviation of all the data, so shifts, drift, setups and material lots are included.\n\nA big gap between Cpk and Ppk means the process moves between subgroups. That gap is itself the finding: it tells you to hunt for what changes between hours, shifts or lots, not to tighten the machine."
          ],
          "why": [
            "The overall sigma includes every shift, setup and lot, so it is normally at least as large as the within sigma. The size of the difference tells how much of the variation arises between subgroups."
          ],
          "simpler": [
            "Think of a delivery round: the speed on a clear road against the average speed including traffic jams. The gap between them says the jams, not the van, cost the time."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "stable",
          "model": {
            "id": "eng.spc.ppk.stable",
            "after": 0
          },
          "title": "Stable before capable",
          "teach": [
            "Capability only means something for a stable process: one with only common-cause variation, the everyday background noise, and no special-cause signals on the control chart: points showing something specific changed. If the chart shows special causes, next month may look nothing like last month.\n\nThe order: make it stable, then measure capability, then improve centring and spread. A capability index on an unstable process describes a process that no longer exists."
          ],
          "why": [
            "A capability index predicts the future from the past, and that only works when one steady process produced the past. With special causes at work, the next period comes from a different process."
          ],
          "simpler": [
            "Think of a freshly poured glass of beer. While the foam is still rising and sinking, looking at how full the glass is says little. Wait until it has settled, then judge."
          ],
          "ask": [
            "r2",
            "c1"
          ]
        },
        {
          "id": "targets",
          "title": "Targets and the ppm guide",
          "teach": [
            "Typical automotive demands (AIAG PPAP, the part approval manual; customers set their own): Ppk ≥ 1.67 in the initial process study before launch, Cpk ≥ 1.33 in ongoing production. A machine study (the machine alone, over a short run) usually wants at least 50 parts; a process study about 100 readings in 25 subgroups.\n\nAs a rough guide for centred, normal data: Cpk 1.0 means about 2,700 ppm (parts per million) outside spec, 1.33 about 63 ppm, 1.67 under 1 ppm."
          ],
          "why": [
            "For a centred normal curve, the capability index fixes how many sigma fit between the mean and the limit, and the bell curve turns that into a share outside. That is why each index value maps to a ppm figure."
          ],
          "simpler": [
            "Think of the chart that converts foot length into shoe size. A rough table turns a measure into another you care about. The ppm table does that for capability and the share of bad parts."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "flatter",
          "title": "Numbers are easy to flatter",
          "teach": [
            "Capability numbers are easy to flatter: 30 parts from one good hour, removing “outliers”, one narrow material lot, a gauge that rounds. Statisticians also warn that a Cpk of 1.33 from 30 parts has a 95% confidence range of roughly ±0.35.\n\nAsk how many parts, over what period, how many lots and setups, and whether the data was checked for normality: does it follow the bell curve? A Ppk over a few weeks of production says more than a Cpk from one morning."
          ],
          "why": [
            "A small or hand-picked sample hides the variation that only appears over time and across lots. The smaller the sample, the wider the uncertainty of the index itself."
          ],
          "simpler": [
            "Think of rating a restaurant by its best evening, in perfect light. A quiet evening in the kitchen says little about a busy Saturday. A rating over many nights is worth more."
          ],
          "example": {
            "kind": "worked",
            "text": "A supplier’s approval package shows Cpk 2.1 on a critical diameter, from 30 consecutive parts made in one morning. Three months into series production, the customer measures 125 parts spread over 5 weeks and finds Ppk 1.05.\n\nReading it: both numbers can be true. One morning has no lot changes, tool wear, setups or temperature swings; five weeks have all of them. The 1.05 is the real performance.\n\nNext steps: ask for the control chart over the five weeks to see where the extra variation comes from, shifts between lots or setups or drift with tool wear. Remove that, then repeat the study over a longer period with several lots."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What engineers say: “Cpk two from one morning means nothing. Show me Ppk over five weeks and three lots.”",
      "recall": [
        {
          "q": "Ppk is a figure for what the customer gets over a longer time: how comfortably does the process fit within its requirements? Which standard deviation do you use for it?",
          "hint": "The customer does not only get the parts of one quiet hour. So which parts all belong to it?",
          "options": [
            "The one within groups of parts made right after each other",
            "The one of all the readings together, over the whole period",
            "The width of the tolerance, divided by six",
            "The one of the gauge, from a separate gauge study"
          ],
          "answer": "The one of all the readings together, over the whole period",
          "why": "The customer gets all the parts, also those made after a changeover or from another lot. That difference shows only in the spread over the whole period. If you take groups made right after each other you miss it: that is what Cpk does."
        },
        {
          "q": "A shaft may be 9.70 to 10.30 mm thick. On average it is 10.10 mm. The figure Cpk says how much room there is to a limit, compared with the spread. Which distance do you use?",
          "hint": "Cpk looks at the side where things go wrong first. Which limit is that with this mean?",
          "options": [
            "0.60 mm, from one limit to the other",
            "0.40 mm, from the average to the lower limit",
            "0.20 mm, from the average to the upper limit",
            "0.10 mm, from the average to the middle"
          ],
          "answer": "0.20 mm, from the average to the upper limit",
          "why": "The upper limit is the closest: 10.30 − 10.10 = 0.20 mm. That is where it goes wrong first if the process shifts, so that side sets the figure. If you move the mean to the middle, 10.00, Cpk rises without any change in the spread."
        },
        {
          "q": "The control chart of a dimension gives several signals: something keeps changing in the process. The customer asks for a Cpk, a figure for how well the process fits within the requirements. What do you do first?",
          "options": [
            "Give the Cpk, and add that the chart showed signals",
            "Find out what keeps changing, and remove that",
            "Take out the signal points, and then work out the Cpk",
            "Measure a month longer, so that the signals average out"
          ],
          "answer": "Find out what keeps changing, and remove that",
          "why": "A Cpk predicts something only if the process does the same tomorrow as today. Adding a remark is honest, but the figure is still worthless. Without the signal points it looks better, while the cause comes back. Measuring longer brings more changes. Tell the customer that you will first make the process calm."
        },
        {
          "q": "Cpk says how comfortably a process fits within the requirements. At Cpk 1 about 2,700 parts per million fall outside. With Cpk 1.33 each side gets one standard deviation of extra room. What does that do to the number of bad parts?",
          "options": [
            "It stays around 2,700, because the spread itself does not change",
            "It drops to about 63, because hardly anything lies far from the middle",
            "It drops to 0, because a part does not get that far from the middle",
            "It drops to 2,030 parts, because 1.33 is a third more than 1"
          ],
          "answer": "It drops to about 63, because hardly anything lies far from the middle",
          "why": "The readings form a bell, and at the edges a bell runs empty very fast. So one standard deviation further out there is almost nothing left outside: about 63 per million. That is why customers ask for 1.33: a slightly higher figure saves many faults."
        },
        {
          "q": "A Cpk of 1.33 from 120 parts can be off by about 0.18. Only with four times as many parts does that margin halve. Your Cpk of 1.33 comes from just 30 parts. How big is the margin then?",
          "options": [
            "About 1.00",
            "About 0.01",
            "About 0.05",
            "About 0.35"
          ],
          "answer": "About 0.35",
          "why": "A quarter of the parts gives double the margin: roughly 0.35. The real Cpk then lies somewhere between 1.0 and 1.7, so from mediocre to excellent. So whenever you see a Cpk, ask how many parts were measured."
        }
      ],
      "practice": [
        {
          "q": "Customers in the car industry want proof that a process fits comfortably within the requirements. Ppk and Cpk express that: higher is better. What do they usually ask for in each situation?",
          "kind": "match",
          "pairs": [
            [
              "The first trial, before production starts",
              "Ppk of 1.67 or more"
            ],
            [
              "A production that has been running for a while",
              "Cpk of 1.33 or more"
            ],
            [
              "A short test of the machine alone",
              "At least 50 parts in a row"
            ],
            [
              "A trial of the whole process, over a longer time",
              "About 100 readings, spread over 25 moments"
            ]
          ],
          "why": "Before launch there is little experience, so the bar is higher. A machine test is short: only the machine counts. A process trial must also see shifts, lots and changeovers, so you spread it over many moments."
        },
        {
          "q": "The sizes from your process sometimes jump around for no clear reason, and there are too many rejects as well. In what order do you tackle that?",
          "kind": "order",
          "items": [
            "Remove the causes of the jumps, so the process becomes predictable",
            "Measure how comfortably that predictable process fits the requirements",
            "Move the mean or reduce the spread if that room is too small"
          ],
          "why": "As long as the process jumps, a measurement from today no longer holds tomorrow. So first you remove the causes of the jumps. Only then does the capability say something, and you see whether to move the mean or reduce the spread."
        }
      ],
      "situation": {
        "scene": "You’re at a supplier. The customer demands Cpk ≥ 1.33 on 20 characteristics for a new part. The quality engineer plans to run 30 parts on Friday and report the numbers on Monday.",
        "ask": "What do you ask or suggest?",
        "model": "Are these characteristics stable: do we have control charts? 30 parts from one run shows short-term capability only; what will the customer see after lot changes, tool wear and setups? Can we plan a longer study with several lots and setups and report Ppk too? And are the gauges good enough, with an R&R, for the characteristics with tight tolerances?",
        "rubric": [
          "Asks for stability (control charts) before capability",
          "Points out that one short run inflates capability; proposes a longer, multi-lot study",
          "Checks the measurement system for the tight characteristics"
        ]
      },
      "sayIt": "Explain the difference between Cpk and Ppk to a purchasing manager in 60 seconds.",
      "terms": [
        {
          "term": "Cpk",
          "def": "Capability using the within (short-term) sigma: distance from the mean to the nearest limit over 3 sigma."
        },
        {
          "term": "Ppk",
          "def": "Capability using the overall sigma of all data, including shifts and drift."
        },
        {
          "term": "Within sigma",
          "def": "Short-term spread inside subgroups, estimated from the average range of the subgroups."
        },
        {
          "term": "Overall sigma",
          "def": "The standard deviation of all the data together, including variation between subgroups."
        },
        {
          "term": "Stable process",
          "def": "A process with only common-cause variation, so its future is predictable."
        },
        {
          "term": "Process study",
          "def": "A capability study over a longer run, typically about 100 readings in 25 subgroups, reported as Ppk."
        }
      ]
    },
    {
      "id": "eng.spc.nonnormal",
      "gist": "Capability formulas assume a normal distribution; with skewed data such as runout, look at the probability plot first and choose a method that fits.",
      "title": "Non-normal data and one-sided specs",
      "pre": [
        {
          "q": "A plate may be at most 0.05 mm out of flat. Most plates are close to zero, but a few are much higher. You use the usual formula (Cpk) to judge the process. What is the result worth?",
          "options": [
            "It is right, because the formula uses the average",
            "It is too strict, so you are on the safe side",
            "It can mislead, because the formula expects a bell shape",
            "It is usable, because most plates are close to zero"
          ],
          "answer": "It can mislead, because the formula expects a bell shape",
          "why": "The formula acts as if the readings form a neat bell, with equal tails on both sides. Here the long tail is on the side of the limit. So usually more plates fall outside than the figure promises: that is not the safe side."
        }
      ],
      "parts": [
        {
          "id": "skew",
          "title": "Skewed characteristics",
          "teach": [
            "Capability formulas and ppm estimates assume a normal distribution: the symmetric bell curve. Many characteristics aren’t normal. Flatness, roundness, runout (how much a turning shaft wobbles), parallelism and surface roughness can’t go below zero and pile up near it, with a long tail upward. That is a skewed distribution. Impurity levels, leak rates and cycle times often look the same."
          ],
          "why": [
            "A quantity that cannot go below zero has a wall on one side. Values pile up against the wall and the rare large ones stretch a long tail away from it, which no symmetric bell curve can mimic."
          ],
          "simpler": [
            "Think of waiting times at a counter. They can never be below zero, most people wait briefly and the occasional person waits very long. A symmetric bell curve is the wrong picture of that."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "oneside",
          "title": "One-sided specs and Cpu",
          "teach": [
            "These usually have a one-sided spec: an upper limit only, because less is always better. Then only the upper index counts, Cpu: the distance from the mean to the upper limit, over three sigma.\n\nForcing a normal curve onto skewed data misjudges the tail, the very part you care about. The estimated ppm above the limit can be off by a large factor, in either direction. Cpk from software that silently assumes normal data is the usual trap."
          ],
          "why": [
            "With only an upper limit nothing is lost on the low side, so only the distance to the upper limit matters. A normal curve forced on skewed data gets the tail wrong, and the tail sets the ppm."
          ],
          "simpler": [
            "Think of a speed limit. Only driving too fast is a problem; driving slowly breaks no rule. So only the distance to the upper limit tells you how much room you have."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "plot",
          "title": "The probability plot",
          "teach": [
            "First look. A probability plot puts the data against the expected shape of a chosen distribution; a straight line means a good fit, a curve bending off at the top means the tail is not what the model expects.\n\nA histogram helps too, but with 30 parts every histogram looks rough. With 100 or more it starts to mean something."
          ],
          "why": [
            "A probability plot stretches the scale so that data from the chosen distribution fall on a straight line. Any bend shows exactly where the data stop behaving like the model, typically in the tail."
          ],
          "simpler": [
            "Think of a spirit level on a shelf. If the bubble stays in the middle the shelf is level; if it drifts to an end you see which side is low. The plot is a straight-edge for your data."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "fit",
          "title": "Fitting a better curve",
          "teach": [
            "Better options: fit a distribution that matches, such as lognormal or Weibull (curve shapes with a long tail), and compute capability from it. Or use the percentile method from ISO 22514, the standard on capability: the spread is the distance between the 0.135% and 99.865% points of the fitted distribution, which for normal data equals 6σ.\n\nSoftware does this in seconds, but someone must check the fit. Statisticians argue about transforming data (for example taking logarithms) versus fitting; both are fine when the fit is checked."
          ],
          "why": [
            "A fitted distribution with the right tail shape predicts the share beyond the limit better than a normal one. The percentile spread keeps the meaning of six sigma without assuming a bell curve."
          ],
          "simpler": [
            "Think of a tailor who cuts the pattern to fit the person instead of forcing everyone into a standard size. A curve that matches the data gives a truer picture than the bell shape forced on it."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "why",
          "model": {
            "id": "eng.spc.nonnormal.why",
            "after": 0
          },
          "title": "Why is the data not normal?",
          "teach": [
            "Before fitting anything, ask why the data isn’t normal. Two machines or cavities mixed, a shift halfway, data cut off by sorting out bad parts, or a gauge that rounds to coarse steps all look non-normal too.\n\nThose are process or measurement problems, not a choice of distribution. Sharp question: “Is this one process, or two mixed together?”"
          ],
          "why": [
            "Mixtures, shifts, cut-off data and coarse rounding all bend a histogram away from a bell. They are faults of the process or the measurement, so no choice of curve can repair them."
          ],
          "simpler": [
            "Think of radio stations sharing a frequency. The crackle is not the nature of the music; it comes from sources mixed together. Before you tune the receiver, find out whether you are hearing mixed sources."
          ],
          "example": {
            "kind": "faded",
            "text": "Runout on a shaft: USL 0.040 mm, no lower limit. 100 parts: mean 0.012 mm, σ 0.006 mm, clearly skewed to the right with a few parts at 0.030 to 0.034 mm. The normal calculation gives a Cpu of 1.56, and the team reports “capable”.",
            "ask": "What would you do next?",
            "reveal": "Plot it first: a probability plot will show the normal fit failing in the upper tail, exactly where the limit is. Fit a lognormal or Weibull and compute capability with the percentile method; the upper tail is heavier than the normal curve predicts, so capability will usually come out lower.\n\nAlso check whether the tail has a separate cause, such as one spindle, one fixture or a clamping issue. Fixing that cause beats any statistics."
          },
          "ask": [
            "r2",
            "c1"
          ]
        }
      ],
      "said": "What engineers say: “Runout is never normal. Show me the probability plot before you show me a Cpk.”",
      "recall": [
        {
          "q": "The roughness of a surface may be at most 1.6 µm; smoother is always fine. You want one figure for how comfortably the process fits within that requirement. Which figure do you take?",
          "options": [
            "Cp, the distance between two limits over six sigma",
            "Cpk, with zero as an invented lower limit for roughness",
            "Cpu, the distance from the mean to the upper limit",
            "Cpm, which counts the distance to a target in the middle"
          ],
          "answer": "Cpu, the distance from the mean to the upper limit",
          "why": "There is only one side where it can go wrong: above 1.6. So only the room between the mean and that upper limit counts, and Cpu measures that (the u for upper). Cp needs two limits, and inventing a lower limit of zero punishes the smooth parts."
        },
        {
          "q": "You get a bell shape when a size can turn out slightly too big as easily as slightly too small. A plant monitors four characteristics. Which one usually does not give a bell shape?",
          "options": [
            "The diameter of a steel shaft that is turned on a lathe",
            "How far a milled surface deviates from perfectly flat",
            "The length of a bar that is sawn to size",
            "How much a filled bag weighs, slightly more or less"
          ],
          "answer": "How far a milled surface deviates from perfectly flat",
          "why": "Better than perfectly flat does not exist, so that deviation never drops below zero. Most parts sit close to zero and a few far above it: a skewed shape. A diameter, length or weight can turn out either way."
        },
        {
          "q": "You put hundreds of readings of one dimension in a bar chart (histogram). You see not one hump but two. What is the most likely explanation?",
          "hint": "One way of working usually gives one hump. With two, what would you ask about where the parts came from?",
          "options": [
            "The dimension naturally follows a skewed curve",
            "Parts from two sources, such as machines, are mixed",
            "The tolerance is too tight for this process",
            "The sample is too small to show the real shape"
          ],
          "answer": "Parts from two sources, such as machines, are mixed",
          "why": "One way of working usually gives one hump, around the average. Two humps mean two averages, for example from two machines or moulds. Split the readings by where they came from and see whether each group leaves one hump."
        },
        {
          "q": "With bell-shaped data, 99.73% of the parts lie within three sigma on either side of the middle. The percentile method measures the width from the 0.135% point to the 99.865% point. How wide is that with such data?",
          "options": [
            "2σ",
            "4σ",
            "6σ",
            "8σ"
          ],
          "answer": "6σ",
          "why": "Between those two points lie 99.865 − 0.135 = 99.73% of the parts. That is three sigma to the left and three to the right, six together. The method also works with skewed data, because there you look up the same points instead of using sigma."
        },
        {
          "q": "You choose a curve to predict how many parts will be too big. In a check plot (probability plot), readings that fit the curve lie on a straight line. The largest readings bend away from the line. What does that say?",
          "options": [
            "The curve does not fit the largest parts",
            "The readings fit the curve well",
            "The gauge rounds off too coarsely",
            "There are too few readings for a plot"
          ],
          "answer": "The curve does not fit the largest parts",
          "why": "It is the largest parts that decide how many fall outside the upper limit. If the curve is wrong there, your prediction of the rejects is wrong too, even if the middle fits well. Then choose another curve."
        }
      ],
      "practice": [
        {
          "q": "A repair usually takes an hour, but sometimes a whole day. Such figures do not form a bell curve. What does each term you then come across mean?",
          "kind": "match",
          "pairs": [
            [
              "Lognormal or Weibull",
              "Shapes with a long tail to one side"
            ],
            [
              "Percentile method",
              "Taking the spread between the 0.135% point and the 99.865% point"
            ],
            [
              "Probability plot",
              "A graph in which a straight line says the chosen shape fits"
            ],
            [
              "One-sided spec",
              "There is one limit, for example a maximum without a minimum"
            ]
          ],
          "why": "If your data has a long tail, a bell curve predicts the rejects wrongly. You choose a shape that does fit and check it with a probability plot. Or you take the percentiles, because they work with any shape."
        },
        {
          "q": "The variation of a process itself has the ordinary bell shape (normally distributed). What can still make the measured data look different? Select all that apply.",
          "kind": "all",
          "options": [
            "A tight tolerance on the process",
            "A shift halfway through the data",
            "A gauge that rounds to coarse steps",
            "Data cut off by sorting out bad parts",
            "A long production run without a break"
          ],
          "answers": [
            "A shift halfway through the data",
            "A gauge that rounds to coarse steps",
            "Data cut off by sorting out bad parts"
          ],
          "why": "If the process shifts, you see two bells mixed together. If the gauge rounds coarsely, you get separate bars. If bad parts were taken out, a piece is missing at the edge. A tight tolerance is a requirement on paper and changes no size at all."
        }
      ],
      "situation": {
        "scene": "You’re at a supplier of hydraulic valves. The leak test results per valve are strongly skewed: most valves leak almost nothing, a few leak a lot. The supplier reports Cpk 2.0 against the maximum leak rate.",
        "ask": "What do you ask?",
        "model": "Was that Cpk calculated assuming a normal distribution? With skewed leak data, the normal curve can badly misjudge the upper tail, which is where the limit is. Can we see a probability plot and a capability from a fitted distribution or the percentile method? And what is behind the few high leakers: a separate cause, such as one seat-machining station or one assembler?",
        "rubric": [
          "Questions the normal assumption for skewed data",
          "Asks for a probability plot and a fitted-distribution or percentile capability",
          "Looks for a separate cause behind the tail"
        ]
      },
      "sayIt": "Explain to a quality manager in 60 seconds why a Cpk on flatness or runout can be misleading.",
      "terms": [
        {
          "term": "Skewed distribution",
          "def": "An uneven distribution with a long tail on one side, typical for values bounded at zero."
        },
        {
          "term": "One-sided spec",
          "def": "A specification with only an upper (or only a lower) limit, such as a maximum flatness."
        },
        {
          "term": "Cpu",
          "def": "Capability against an upper limit only: (USL − mean) / 3σ."
        },
        {
          "term": "Probability plot",
          "def": "A plot that shows whether data follows a chosen distribution; a straight line means a good fit."
        },
        {
          "term": "Percentile method",
          "def": "Capability from the 0.135% and 99.865% points of a fitted distribution (ISO 22514)."
        }
      ]
    },
    {
      "id": "eng.spc.capspec",
      "gist": "A capability requirement names the characteristics, the index, the sample and period, and the consequence of missing the target; a sigma label hides a convention.",
      "title": "Capability requirements: what to ask and what to believe",
      "pre": [
        {
          "q": "A supplier calls its process “six sigma”: from the mean to the limit is six standard deviations (σ). The convention is that in the long run the mean shifts 1.5σ towards that limit. How far away is the limit then?",
          "options": [
            "4.5σ",
            "3σ",
            "6σ",
            "7.5σ"
          ],
          "answer": "4.5σ",
          "why": "6 − 1.5 = 4.5σ. At that distance 3.4 per million fall outside the limit, the well-known figure from the adverts. Without the shift it would be far fewer. So ask a supplier whether the shift was measured or assumed."
        }
      ],
      "parts": [
        {
          "id": "ask",
          "title": "What a requirement names",
          "teach": [
            "A capability requirement is more than a number. It names the characteristics: the special characteristics, marked on the drawing or from the FMEA (the risk analysis) because they affect safety, law or function. It names the index, the minimum sample and period, and what happens if the target is missed.\n\nAIAG PPAP typically asks Ppk for the launch study and Cpk for running production. A bare “Cpk ≥ 1.33” invites a flattering study of one good morning."
          ],
          "why": [
            "An index is only meaningful for specific characteristics, from a specific sample, over a specific period. Leaving any of these open lets a flattering study meet the number without meeting the intent."
          ],
          "simpler": [
            "Think of a rental contract. It names the item, the period, the deposit and what happens in case of damage. A vague contract invites quarrels, and a vague capability requirement does the same."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "sigma",
          "title": "Sigma labels hide a convention",
          "teach": [
            "Sigma levels hide a convention. Motorola assumed the mean drifts by up to 1.5σ in the long run (the 1.5-sigma shift). Quoted level minus 1.5, divided by 3, gives roughly the long-term Ppk: “six sigma” is about Ppk 1.5, “five sigma” about 1.17.\n\nWheeler and others argue the fixed 1.5 has no sound basis: a well-controlled process drifts less, an uncontrolled one more. Ask for a measured Ppk and ppm instead of a sigma label."
          ],
          "why": [
            "A sigma level only translates to a ppm figure once you assume how far the mean drifts. The assumed 1.5 sigma is a convention, not a measurement, so the label cannot replace measured data."
          ],
          "simpler": [
            "Think of clothing size labels that differ between shops. The letter hides a convention. Ask for the measured chest width instead of the label, and the comparison becomes honest."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "time",
          "title": "Time-dependent processes",
          "teach": [
            "Not every process is one bell curve. With tool wear the mean moves on purpose within each tool life, then jumps back at the tool change. ISO 22514-2 calls these time-dependent models: it sorts processes by how their location and spread change over time and computes capability from the percentiles of the whole.\n\nFor such a process, Ppk or the percentile spread is the honest figure. Agree the model with the customer before the study."
          ],
          "why": [
            "When the mean moves on purpose and jumps back, no single bell curve describes the process. Capability then has to come from the percentiles of the whole pattern over complete tool lives."
          ],
          "simpler": [
            "Think of a candle burning down. The candle gets shorter and shorter, then you replace it and the height jumps back. A snapshot of a short moment hides that cycle; you must look over the whole life of the candle."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "cpm",
          "title": "Cpm: distance from target",
          "teach": [
            "Cpm, the Taguchi index, also punishes distance from the target, not just from the limit: it divides the tolerance by six times a spread that grows when the mean sits off target. It is used where sitting off-centre costs money even inside the spec, as in fits and assemblies.\n\nExample: tolerance 0.06 mm, σ 0.008 mm, mean 0.006 mm off target. The off-centre mean raises the effective spread to 0.010 mm, so Cpm is 1.0, while Cp is 1.25."
          ],
          "why": [
            "Cpm adds the distance between the mean and the target to the spread. An off-centre mean then lowers it even when every part is inside the spec, which matches the cost of poor fits."
          ],
          "simpler": [
            "Think of a seesaw balanced slightly off-centre. Nobody falls off, yet the ride is rougher. Cpm punishes that off-centre balance even when everything stays inside the spec."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "manager",
          "model": {
            "id": "eng.spc.capspec.manager",
            "after": 0
          },
          "title": "What a manager weighs",
          "teach": [
            "What a manager weighs: the cost of reaching 1.67 against automatic 100% inspection; whether the customer accepts 1.33 to 1.67 with a plan; that on parts made a few hundred a year capability cannot be shown statistically, so a machine study and a strong control plan must do. Never accept capability from sorted data.\n\nSharp question: “Which index, from how many parts over what period, and what happens if we miss it?”"
          ],
          "why": [
            "Capability costs money to reach and to prove. For rarely made parts the statistics cannot be shown at all, so the demand has to be traded against inspection or a strong control plan."
          ],
          "simpler": [
            "Think of fencing a rarely used pond against paying for a full-time supervisor. You compare cost with risk, and for the quiet pond a fence and clear rules may be all you need."
          ],
          "example": {
            "kind": "faded",
            "text": "A customer’s request for quotation demands “Cpk ≥ 1.67 on all 48 dimensions, from 30 parts”. One of them is a bore machined with planned tool wear: each tool life moves the diameter up through the tolerance, then the tool is changed. Tolerance 0.040 mm, centred. Within σ 0.002 mm, overall σ over several tool lives 0.004 mm.\n\nCp within is 3.33. Pp overall is 1.67.",
            "ask": "What do you propose to the customer?",
            "reveal": "Narrow the 48 to the special characteristics and a few key dimensions; the rest go to the control plan without a capability demand. Ask for Ppk over several lots and tool lives rather than Cpk from 30 parts.\n\nFor the bore, 30 consecutive parts cover a sliver of one tool life and show a flattering Cp of 3.33. Agree a time-dependent model, judge it on Pp or Ppk over whole tool lives (Pp 1.67 here), and document the wear compensation."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What engineers say: “Cpk on 48 dimensions from 30 parts? Let’s agree which ones matter and judge them on Ppk over real production.”",
      "recall": [
        {
          "q": "All parts fall within the requirements, but the mean lies far from the target. The figure that looks only at the spread is good (Cp 1.50). The figure that also counts the distance to the target is low (Cpm 1.0). What do you learn from that?",
          "hint": "Everything is inside spec, yet one index scores lower. What does that index see that the other does not?",
          "options": [
            "The process was measured too briefly to trust the 1.50",
            "The second figure counts rejected parts twice",
            "Running off target costs quality, even without rejects",
            "The 1.50 was worked out with the wrong tolerance"
          ],
          "answer": "Running off target costs quality, even without rejects",
          "why": "A part close to the limit is accepted, but it often fits or works less well than one on target. Cpm shows that, Cp does not. The spread is already small here, so moving the mean is enough."
        },
        {
          "q": "A customer demands that in the long run 4σ (four standard deviations) still fit between the mean and the limit. At your supplier it is 5σ now, but its mean will later shift 1.5σ towards the limit. Does it meet the demand?",
          "options": [
            "Yes: 5σ is well over the customer’s 4σ",
            "No: after the shift 3.5σ is left",
            "Yes: after the shift 6.5σ is left",
            "No: with a shifting mean you cannot say anything"
          ],
          "answer": "No: after the shift 3.5σ is left",
          "why": "The supplier’s “five sigma” holds for the short term. After the shift 3.5σ is left, and that is too little. As a Ppk: about 1.2 where 1.33 is needed. So ask whether such a number is about the short or the long term."
        },
        {
          "q": "A tool makes holes and wears as planned; it is changed after 500 parts. A supplier measures 30 parts in a row, and they fit well within the requirements. What is the main objection to that result?",
          "options": [
            "Thirty parts is too few; fifty in a row would have been enough",
            "With a tool that wears, measuring the size tells you little",
            "Parts made in a row differ more from one another than usual",
            "Just before the tool change the size may be very different"
          ],
          "answer": "Just before the tool change the size may be very different",
          "why": "In 30 parts the tool hardly wears, so they are alike and the result looks good. With fifty in a row that is still so. Over 500 parts the size shifts much further. So measure parts from just after one change to just before the next."
        },
        {
          "q": "In the contract a customer demands “Cpk at least 1.33”: how comfortably a process fits within the requirements. The supplier proves it himself. What must be added, so that the figure says something about deliveries during the whole year?",
          "options": [
            "Which figure applies next year, and the year after",
            "How many bad parts go with it, and who sorts them",
            "How many parts he measures, and over what period",
            "How good his gauge is, and when it was last calibrated"
          ],
          "answer": "How many parts he measures, and over what period",
          "why": "A supplier who measures 30 parts on his best morning almost certainly reaches the 1.33, with a calibrated gauge too. With a number and a period, other shifts and batches count as well. Who sorts out bad parts is a good agreement too, but does not make the figure more reliable."
        },
        {
          "q": "A customer demands a Cpk of 1.67. That figure says how comfortably your sizes stay within the limits. You just miss it and make only 300 parts a year. Which proposals are sensible? Select all that apply.",
          "kind": "all",
          "options": [
            "Agree on a slightly lower Cpk, with a plan for extra checks",
            "Take out the bad parts first and only then measure the Cpk",
            "Test the machine separately and check strictly during production",
            "Show a Cpk from 30 parts, as hard proof",
            "Measure every part, if that is cheaper than reaching 1.67"
          ],
          "answers": [
            "Agree on a slightly lower Cpk, with a plan for extra checks",
            "Test the machine separately and check strictly during production",
            "Measure every part, if that is cheaper than reaching 1.67"
          ],
          "why": "A Cpk from few parts is uncertain, certainly from 30. A machine test and strict checks give more to hold on to. Sometimes the customer accepts a little less, if a plan comes with it. Measuring every part protects the customer too. If you take out the bad parts first, the figure describes a process that does not exist."
        }
      ],
      "practice": [
        {
          "q": "A car maker wants proof that your process stays within the limits. What does each term from its requirements mean?",
          "kind": "match",
          "pairs": [
            [
              "Special characteristic",
              "A dimension that affects safety, the law or how it works"
            ],
            [
              "1.5-sigma shift",
              "The convention that the mean drifts a little in the long term"
            ],
            [
              "Time-dependent model",
              "For a process whose mean shifts in a predictable way, as with wear"
            ],
            [
              "Cpm",
              "A figure that also drops when you run off target"
            ]
          ],
          "why": "If a special characteristic goes wrong, it touches safety or the law, so that is where the customer asks for the most proof. The 1.5 sigma is a convention, not a measurement. Cpm drops when you run off target, even without rejects."
        }
      ],
      "situation": {
        "scene": "You’re at a supplier negotiating a new contract. Purchasing has already agreed “six sigma quality” with the customer, and the plant manager asks what that means for the factory.",
        "ask": "What do you ask or advise?",
        "model": "Six sigma as a label usually means 3.4 ppm with the 1.5σ shift, roughly Ppk 1.5. Which characteristics does it apply to: all, or the special characteristics? Measured how, over what period, and what happens if we miss it? Let’s turn the label into a written requirement: Ppk targets on named characteristics, a sample plan and a reaction.",
        "rubric": [
          "Translates the sigma label into Ppk and ppm",
          "Asks which characteristics and what sample and period",
          "Proposes turning the label into a written requirement"
        ]
      },
      "sayIt": "Explain to a purchasing manager in 60 seconds why “six sigma quality” in a contract needs more words.",
      "terms": [
        {
          "term": "Special characteristic",
          "def": "A characteristic marked on the drawing or from the FMEA because it affects safety, law or function; it gets extra control."
        },
        {
          "term": "1.5-sigma shift",
          "def": "Motorola’s convention that the mean drifts up to 1.5σ in the long run; disputed by Wheeler and others."
        },
        {
          "term": "Time-dependent model",
          "def": "ISO 22514-2 description of how a process’s location and spread change over time, such as planned tool wear."
        },
        {
          "term": "Cpm",
          "def": "Taguchi capability index that also counts the distance of the mean from the target."
        }
      ]
    },
    {
      "id": "eng.spc.floor",
      "gist": "After a signal, everything since the last good check is suspect, so weigh sampling frequency against the parts at risk.",
      "title": "SPC at the machine: what, who and how often",
      "pre": [
        {
          "q": "You can measure 10 parts an hour. Plan A measures 10 at a time, once an hour. Plan B measures 2 at a time, five times an hour. Which plan usually shows you sooner that the process is slowly shifting?",
          "options": [
            "Plan A, because 10 parts at a time give a better picture",
            "Plan B, because you look more often, though at fewer parts",
            "Both as fast, because it is 10 parts an hour",
            "Neither, because 10 parts an hour is too few"
          ],
          "answer": "Plan B, because you look more often, though at fewer parts",
          "why": "A drift is found at the next check after it starts, so more frequent checks catch it sooner. Small subgroups taken often usually beat big ones taken rarely, because fewer parts are at risk between checks."
        }
      ],
      "parts": [
        {
          "id": "board",
          "title": "The routine and what to chart",
          "teach": [
            "On the floor SPC is a routine. The control plan, the document that lists how each characteristic is checked, has a line saying which characteristic, which gauge, how many parts and how often. The operator measures, plots the point or keys it into a terminal, checks the rules, and reacts.\n\nPaper charts at the machine or SPC software: software computes the limits and rules, but a hand-drawn point makes people look. Many plants use software with a big screen at the line.",
            "You can chart the part or the process. A product characteristic is measured on the part, such as a diameter or a wall thickness: it tells you what the customer gets. A process parameter is a setting or condition that drives it, such as press force, melt temperature or weld current: it often signals earlier, and machines can log it every cycle.\n\nGood plans chart a few of each, chosen with the process engineer."
          ],
          "why": [
            "A hand-drawn point makes the person look at the process each time, while software only shows the result. Either way the routine works only when the operator reacts to the rules.",
            "A product characteristic shows what the customer already got, while a process parameter shows the conditions that make the part. Conditions move before the part does, so parameters warn earlier."
          ],
          "simpler": [
            "Think of writing a shopping list by hand against ticking items on a phone. Writing each item makes you look at it. In the same way, plotting a point yourself keeps your eyes on the process.",
            "Think of a pot plant. The colour of its leaves tells you how it already did, while the dryness of the soil tells you early what is coming. By watching the soil you can water in time."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "frequency",
          "title": "How often to measure",
          "teach": [
            "The sampling frequency balances the cost of measuring against parts at risk. When a signal comes, everything made since the last good check is suspect. At 600 parts an hour and a check every two hours, that is up to 1,200 parts.\n\nSample more often where changes happen: after a tool change, at start-up, at a new material lot. A first-off check, measuring the first part after a setup before the run continues, catches setup errors before they multiply."
          ],
          "why": [
            "Measuring costs time, but every part made since the last good check is at risk when a signal comes. Checking after changes catches shifts before they multiply."
          ],
          "simpler": [
            "Think of a photocopier whose toner runs dry right after you looked at the output tray. All sheets since then come out faded, and you only find out at the next look. Looking more often, and after each refill, limits the damage."
          ],
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "subgroup",
          "title": "Subgroup size",
          "teach": [
            "Subgroups are usually 3 to 5 consecutive parts, from one stream (the rational subgroup: parts made under the same conditions). Bigger subgroups see smaller shifts but cost more measuring time. Montgomery notes that small subgroups taken often usually beat big ones taken rarely.\n\nAgree the frequency, then check it: how many suspect parts could you live with if a signal came now?"
          ],
          "why": [
            "Small groups taken often follow the process closely and show a shift soon. A big group taken rarely costs more and leaves long gaps in which a shift can run unseen."
          ],
          "simpler": [
            "Think of a shepherd who glances at the flock often during the day. A missing sheep shows up soon. Counting the whole flock only at dusk costs more time, and the loss is found hours late."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "strong",
          "title": "Weak and strong plants",
          "teach": [
            "What you see in weak plants: charts filled in at the end of the shift from memory, neat points without a single note, operators who cannot say what the lines mean. In strong plants the operator explains the last signal and what was done.\n\nSharp question at the board: “What did you do the last time a point went outside, and who did you call?”"
          ],
          "why": [
            "A chart filled in afterwards, without notes, shows that nobody uses it to steer. A chart in use leaves traces of reactions, because the operator can explain the latest signal."
          ],
          "simpler": [
            "Think of a diary written in bulk on Sunday evening. The pages look neat but hold no real detail, because nothing was written when it happened. A diary kept daily is full of small notes."
          ],
          "example": {
            "kind": "worked",
            "text": "An injection moulding cell (molten plastic is injected into a steel mould) makes 240 shots an hour with a 4-cavity mould: 960 parts an hour. The control plan says: wall thickness, 5 parts every 4 hours.\n\nThen a check of the wall thickness gives a signal. Everything since the last good check is suspect: 4 × 960 = 3,840 parts to hold and sort.\n\nThe change: the machine logs melt temperature and cushion (the small rest of plastic left in front of the screw) every shot, with limits, and the operator measures one shot every hour, charted per cavity, plus a first-off check after every mould start and material change. Suspect parts after a signal: at most 960."
          },
          "ask": [
            "r3",
            "c0"
          ]
        }
      ],
      "said": "What engineers say: “Every four hours is 3,840 parts in quarantine when it goes wrong. Measure hourly and let the machine watch the cushion.”",
      "recall": [
        {
          "q": "A lathe is checked once an hour. At 09:00 the reading is good. At 10:00 it is outside the limits, but the operator runs on. At 11:00 it is wrong again and the line stops. From when are parts suspect?",
          "options": [
            "From 09:00, as it went wrong somewhere after that",
            "From 10:00, as that was the first bad reading",
            "From 11:00, as it takes a second reading as proof",
            "From 09:30, halfway between the good and the bad reading"
          ],
          "answer": "From 09:00, as it went wrong somewhere after that",
          "why": "The 10:00 reading was already a signal: the process changed somewhere between 09:00 and 10:00. The 09:00 reading was the last good one, so you hold the parts from then on. Starting halfway is a guess that can let bad parts through. One reading outside the limits is enough to stop."
        },
        {
          "q": "You measure a characteristic on the product once it is finished. A process parameter you set on the machine, so there you can step in before there is a bad part. Which of these is a process parameter?",
          "options": [
            "The holding pressure after filling in injection moulding",
            "The wall thickness of the moulded plastic part",
            "The outside diameter of a shaft turned on a lathe",
            "The weight of a filled bag"
          ],
          "answer": "The holding pressure after filling in injection moulding",
          "why": "You set the holding pressure on the injection moulding machine. If it drops, you know the parts will turn out too light or too thin, before you measure any. Weight, diameter and wall thickness only show once the part exists."
        },
        {
          "q": "A line is checked by sampling. When is an extra measurement most useful?",
          "options": [
            "At random moments spread over the shift",
            "Halfway through a long, stable run with no changes",
            "Right after a tool change or a new material lot",
            "At the end of the shift, at handover"
          ],
          "answer": "Right after a tool change or a new material lot",
          "why": "A process usually changes when you change something: a different tool, a new lot, a setting. If you measure right after that, you find a fault after a few parts. At the end of the shift there is already a whole pile."
        },
        {
          "q": "You walk past a machine with a control chart beside it. What shows you that the chart is filled in, but not used to steer the process?",
          "options": [
            "A signal circled in red, with a note of what was done about it",
            "Control limits that were last set over a year ago",
            "An operator who explains the last signal and what was done",
            "Neat points for the whole shift, but no notes at all"
          ],
          "answer": "Neat points for the whole shift, but no notes at all",
          "why": "People who use a chart write down what they saw and did. A whole shift of points without a single word often means nobody looked, or the chart was filled in afterwards. Old limits are no sign: they may stay as long as the process stays the same."
        },
        {
          "q": "An operator measures five parts an hour and puts the average on a control chart. That way he wants to see whether the machine drifts. Colleagues give tips. Which are right? Select all that apply.",
          "kind": "all",
          "options": [
            "“Measure ten at a time, then you also see a smaller shift”",
            "“Take them from three machines mixed, then you have a fair picture”",
            "“If you measure ten, it does take you longer”",
            "“Spread the five over the whole hour, then you miss nothing”",
            "“Take five that come from one machine in a row”"
          ],
          "answers": [
            "“Measure ten at a time, then you also see a smaller shift”",
            "“If you measure ten, it does take you longer”",
            "“Take five that come from one machine in a row”"
          ],
          "why": "Parts that come from one machine in a row differ by chance. If something changes, you see it between one hour and the next. If you mix machines or a whole hour, that change is already inside the group and no longer stands out."
        }
      ],
      "practice": [
        {
          "q": "A plant presses parts and checks them by sampling. You meet these terms there. What goes with each one?",
          "kind": "match",
          "pairs": [
            [
              "Product characteristic",
              "Measured on the part, shows what the customer gets"
            ],
            [
              "Process parameter",
              "A setting such as press force, often logged each cycle"
            ],
            [
              "Sampling frequency",
              "Sets how many parts are suspect after a signal"
            ],
            [
              "First-off check",
              "The first part after a setup, measured before the run continues"
            ]
          ],
          "why": "A parameter such as press force can be corrected before there is a bad part; a characteristic only shows on the product. If you measure once an hour, a whole hour of production is suspect after a signal. The first-piece check finds a setting error after one part."
        }
      ],
      "situation": {
        "scene": "You’re on a gemba walk (a walk on the shop floor to see the work) at a metal stamping plant. The SPC board at press 7 is full of neat points; the last note is from four months ago. The press makes 1,500 parts an hour, checked every 3 hours.",
        "ask": "What do you ask the team leader?",
        "model": "When did this chart last signal, and what happened? If something goes wrong just after a check, 4,500 parts are suspect: is that acceptable? Could we check more often, or after tool and coil changes? And does the press log its force every stroke? That could warn us between checks.",
        "rubric": [
          "Asks about the last signal and the reaction",
          "Works out the suspect parts from output and frequency",
          "Suggests event-based checks or a process parameter"
        ]
      },
      "sayIt": "Explain to a team leader in 60 seconds why how often you measure decides how many parts you may have to sort.",
      "terms": [
        {
          "term": "Product characteristic",
          "def": "A feature measured on the part, such as a diameter; it shows what the customer gets."
        },
        {
          "term": "Process parameter",
          "def": "A setting or condition that drives the part, such as press force or melt temperature; often logged every cycle."
        },
        {
          "term": "Sampling frequency",
          "def": "How often a subgroup is measured; it sets how many parts are suspect when a signal comes."
        },
        {
          "term": "First-off check",
          "def": "Measuring the first part after a setup before the run continues, to catch setup errors."
        }
      ]
    },
    {
      "id": "eng.spc.tampering",
      "gist": "Adjusting on random variation makes a stable process worse; adjust only on a signal, plan for known drift and record a reaction plan.",
      "title": "Over-adjustment and reaction plans",
      "film": "eng.spc.tampering",
      "pre": [
        {
          "q": "An operator measures every part and adjusts the machine by the full deviation of that part from nominal (the target value), each time. The process was stable. What happens to the variation?",
          "options": [
            "The spread gets bigger",
            "The spread drops to nearly zero",
            "The spread stays the same",
            "The mean moves, the spread does not"
          ],
          "answer": "The spread gets bigger",
          "why": "The deviation of one part is chance here: the next one would have come out differently anyway. If you still adjust, you move a machine that was set right. Each part then gets its own chance error plus that of the one before."
        }
      ],
      "parts": [
        {
          "id": "noise",
          "title": "Why adjusting adds noise",
          "teach": [
            "Tampering is adjusting a stable process in response to random variation. After every part the operator moves the setting by that part’s deviation. But each deviation is mostly random noise, so correcting for it adds a second noise on top.\n\nOperators do it with the best intentions, especially with a tight tolerance and a digital readout showing three decimals. What you see on the chart: a zig-zag from part to part, and more spread than the gauge study explains."
          ],
          "why": [
            "Each part’s deviation is mostly random noise, not a real shift. Moving the setting to cancel it adds a second dose of noise on top of the first."
          ],
          "simpler": [
            "Think of handwriting. If you correct every tiny wobble of the pen, you add new wobbles of your own and the line gets shakier. A calm hand that ignores the small tremors writes a smoother line."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "funnel",
          "title": "The funnel experiment",
          "teach": [
            "The funnel experiment, popularised by W. Edwards Deming in Out of the Crisis (1986), shows it. Drop marbles through a funnel onto a target; moving the funnel after each drop to correct the last miss raises the standard deviation by about 41%: the variance (sigma squared) doubles.\n\nOther rules in the experiment, such as aiming the funnel over the last drop, are worse still: the pattern wanders off."
          ],
          "why": [
            "Each fresh correction starts from the previous miss, which was partly luck. The new spot carries the old luck plus new luck, so the cloud of results widens."
          ],
          "simpler": [
            "Think of bowling. If you shift your stance after every random gutter ball, your throws scatter more widely than if you keep your stance and accept the small misses. Each shift adds its own error."
          ],
          "film": true,
          "ask": [
            "r0"
          ]
        },
        {
          "id": "signal",
          "title": "Adjust only on a signal",
          "teach": [
            "The rule: adjust only on a signal. A control chart tells you when a shift is real; between signals, leave the machine alone.\n\nFor known drift, such as tool or grinding-wheel wear, plan the wear compensation: a fixed offset after a set number of parts, or an adjustment when the average crosses a pre-set line. That handles the predictable part without chasing noise."
          ],
          "why": [
            "A chart signal means a change that is real, so an adjustment fixes something. Between signals the movement is only noise, and known wear can be offset by a plan without reacting to single parts."
          ],
          "simpler": [
            "Think of a garden hedge that grows at a steady pace. You trim it on a schedule, not after every gust of wind that bends a twig. Trim for growth that is certain, and leave the wobble caused by wind alone."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "reaction",
          "title": "Reaction plans",
          "teach": [
            "A reaction plan turns a signal into action: who does what, and how fast. Stop or not; what to check (tool, material lot, temperature, setting); who to call; how to record it.\n\nIt must also say what happens to the suspect parts: everything made since the last good check, because the cause may have started any time after it. Hold them and check them. Without a reaction plan, charts collect points and nobody moves."
          ],
          "why": [
            "A signal only helps if someone acts on it quickly and the same way each time. Parts made since the last good check may share the cause, so they are held until checked."
          ],
          "simpler": [
            "Think of an emergency poster on the wall. It tells who to call and what to do, in plain steps, so nobody has to think in a panic. A chart with such a poster leads to action, and without it people just watch."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "auto",
          "title": "Automatic correction needs filtering",
          "teach": [
            "Automatic feedback, such as in-process gauging that corrects a CNC offset (the computer-controlled machine’s tool position), follows the same logic. It needs filtering: adjust on a trend or on the average of several parts, not on one reading.\n\nSharp question for the automation engineer: “What is the correction rule, how often does it fire, and has anyone compared the spread with it switched off?”"
          ],
          "why": [
            "A machine can chase noise faster than any person, because it measures and corrects every cycle. Filtering means reacting to an average or a trend, which hold the real movement and drop most of the noise."
          ],
          "simpler": [
            "Think of an automatic window blind. If it moves for every cloud that passes, it keeps going up and down all day. If it reacts only to a lasting change in light, it stays calm and still does its job."
          ],
          "example": {
            "kind": "worked",
            "text": "A grinding operator measures every shaft on a digital gauge and nudges the offset by each part’s deviation: “I keep it on nominal.” The chart of individual parts shows a wider spread than the gauge study would explain, and a zig-zag pattern from part to part.\n\nReading it: this is tampering; the corrections chase noise. The agreement: no adjustments unless the chart gives a signal or the average of five parts crosses a set line, plus a planned offset for wheel wear. Explain it with the funnel, not as blame.\n\nCheck after two weeks: if tampering was the main extra source, the standard deviation should drop by roughly 30% (1 − 1/√2 = 29%)."
          },
          "ask": [
            "r3",
            "c0"
          ]
        }
      ],
      "said": "What engineers say: “Stop touching it every part. You’re adding your own variation on top of the machine’s.”",
      "recall": [
        {
          "q": "You drop marbles through a funnel onto a point. After each drop you move the funnel to make up for the last miss. As a result the marbles land further apart. How can that be?",
          "options": [
            "The moving works the funnel loose, so that it starts to shake",
            "You move the funnel too little, so part of the miss remains",
            "You add the chance of the last drop to that of the next one",
            "You move the funnel too late: after the drop instead of before"
          ],
          "answer": "You add the chance of the last drop to that of the next one",
          "why": "A miss is chance: the next marble falls differently anyway. If you move the funnel, the chance of the last drop comes on top of that of the new one. The standard deviation grows by about 41%. The same happens when you adjust a machine after each part."
        },
        {
          "q": "A lathe makes shafts and the control chart is quiet. When should the operator adjust the machine?",
          "options": [
            "As soon as one shaft has a size that differs a little from the average",
            "When the chart gives an alarm, or as planned for wear",
            "When the customer complains about deviating shafts",
            "At the shift change, to be sure about the shafts"
          ],
          "answer": "When the chart gives an alarm, or as planned for wear",
          "why": "On a quiet chart the difference between shafts is chance. If you adjust after one shaft, you chase chance and the spread gets bigger. An alarm points to a real change. And if you know that the tool wears a little every hundred shafts, you may correct that as planned. Leaving the machine alone is sometimes skilled work."
        },
        {
          "q": "A point on the control chart falls outside the limits. You check every hour, and the previous point was fine. What do you do with the parts made since that good point, and why?",
          "options": [
            "You check the last part, since there was no signal before it",
            "You set them apart and measure them, as it may have gone wrong earlier",
            "You scrap them, since they were made after the good check",
            "You ship them as usual, since the fault starts at the point outside"
          ],
          "answer": "You set them apart and measure them, as it may have gone wrong earlier",
          "why": "All you know is that something changed between the two checks, not when. So any part from that hour may be bad. Scrapping everything is not needed either: some were probably made before it went wrong."
        },
        {
          "q": "A lathe is running steadily. From now on a gauge in the machine adjusts it automatically after each part, based on that one reading. What is the risk?",
          "options": [
            "Little, because the machine measures better than a person",
            "The correction follows chance and makes the spread bigger",
            "It costs time per part, but the size stays just as good",
            "The gauge wears faster, because it touches the parts"
          ],
          "answer": "The correction follows chance and makes the spread bigger",
          "why": "One part is usually off by chance. If you adjust for that, you shift a process that was fine, a thousand times a day. Let the automation step in only when several readings point the same way."
        },
        {
          "q": "Tampering is adjusting a process that only varies by chance. A machine is running steadily. What would be tampering there? Select all that apply.",
          "kind": "all",
          "options": [
            "Adjusting the machine after each part by the measured deviation",
            "Leaving the setting alone while the readings vary a little",
            "Adjusting the machine after a single odd reading",
            "Checking the gauge against its master",
            "Measuring the parts and writing the results down without touching the machine"
          ],
          "answers": [
            "Adjusting the machine after each part by the measured deviation",
            "Adjusting the machine after a single odd reading"
          ],
          "why": "With a stable process one part tells you nothing: the next comes out differently by itself. If you still adjust for it, you make the spread bigger. Measuring, noting and checking the gauge do no harm, because nothing on the machine changes."
        }
      ],
      "practice": [
        {
          "q": "You meet these terms when a machine is adjusted. What does each one mean?",
          "kind": "match",
          "pairs": [
            [
              "Tampering",
              "Adjusting a stable process on random variation"
            ],
            [
              "Funnel experiment",
              "A test with marbles that shows how adjusting after each miss increases the spread"
            ],
            [
              "Wear compensation",
              "A planned adjustment, because you know how fast the tool wears"
            ],
            [
              "Reaction plan",
              "Who does what, and how fast, after a signal"
            ]
          ],
          "why": "A stable process gets worse when you adjust after every miss; the funnel experiment shows that. Wear is not chance but a known drift, so for that you may correct. After a signal the reaction plan says what you do."
        }
      ],
      "situation": {
        "scene": "You’re at a machining client. The plant manager wants operators to “keep every dimension on nominal” and to adjust the machines every hour based on the last part.",
        "ask": "What do you say or ask?",
        "model": "Adjusting on one part chases noise and usually increases the spread. What do the control charts show: is the process stable, and are there real shifts? I’d suggest adjusting only on chart signals, plus planned compensation for tool wear, with a clear reaction plan. Can we test that on one machine for two weeks and compare the spread?",
        "rubric": [
          "Explains that adjusting on single parts increases variation",
          "Proposes adjusting only on signals plus planned compensation",
          "Suggests a measured trial to show the effect"
        ]
      },
      "sayIt": "Explain the funnel experiment to an operator in 60 seconds, without making it sound like blame.",
      "terms": [
        {
          "term": "Tampering",
          "def": "Adjusting a stable process in response to random variation, which increases the spread."
        },
        {
          "term": "Funnel experiment",
          "def": "Deming’s demonstration that correcting after every result by its deviation doubles the variance."
        },
        {
          "term": "Wear compensation",
          "def": "A planned adjustment for known drift such as tool wear, instead of reacting to each part."
        },
        {
          "term": "Reaction plan",
          "def": "What to do, by whom and how fast, when a control chart signals."
        },
        {
          "term": "Suspect parts",
          "def": "Everything made since the last good check after a signal; held and checked before release."
        }
      ]
    },
    {
      "id": "eng.spc.patterns",
      "gist": "Patterns on the chart, such as a shift, trend or cycle, hint at the cause; split the data and keep a process log.",
      "title": "Reading patterns and finding the cause",
      "pre": [
        {
          "q": "On a control chart of averages, almost every point lies close to the centre for weeks. The limits have just been recalculated from the differences within each group of measured parts. What is the most likely explanation?",
          "options": [
            "The process is calmer than when the limits were set",
            "The operators adjust the machine a little after each group",
            "Each group is made up of parts from two different machines",
            "Each group is made up of parts made right after one another"
          ],
          "answer": "Each group is made up of parts from two different machines",
          "why": "If two machines make a slightly different size, that fixed difference sits in every group. So the limits end up too far away, and all points look calm. If the process itself is calmer, new limits are narrower too. Such a chart looks good but misses a real shift."
        }
      ],
      "parts": [
        {
          "id": "shape",
          "title": "Shifts and trends",
          "teach": [
            "Signal rules tell you that something changed; the pattern hints at what. The Western Electric Statistical Quality Control Handbook (1956) names the classic patterns.\n\nA sudden shift: something changed at one moment, such as a tool, a material lot, an operator or a setting. A trend, a steady climb or fall: something wears or warms up, such as a cutting tool, a grinding wheel or a clogging filter."
          ],
          "why": [
            "A sudden shift means something changed at one moment, while a trend means something slowly wears or warms up. The shape of the pattern in time points to the kind of cause."
          ],
          "simpler": [
            "Think of a balloon. A pin makes the balloon burst suddenly, a slow leak makes it sag steadily. The shape of the change tells you which cause is behind it."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "rhythm",
          "title": "Cycles and mixtures",
          "teach": [
            "Cycles: up and down in a repeating rhythm, with the shifts, the day’s temperature or a rotating set of fixtures. Stratification, as the handbook calls it: points hug the centre line, because each subgroup holds several streams, so the range is inflated (for example, the four cavities of one mould measured together as a subgroup).\n\nMixture: points avoid the centre and cluster near both limits, because two streams take turns between subgroups, such as two machines feeding one chart."
          ],
          "why": [
            "Cycles follow something that repeats, such as shifts or the temperature over the day. Streams that take turns, or sit together in a subgroup, produce patterns that avoid or hug the centre line."
          ],
          "simpler": [
            "Think of a supermarket till where cashiers take turns, with quick and slow ones alternating. Customers are served fast, then slow, then fast again. The rhythm betrays that different streams share the line."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "split",
          "model": {
            "id": "eng.spc.patterns.split",
            "after": 0
          },
          "title": "Splitting data and a process log",
          "teach": [
            "Then split the data: by machine, cavity, spindle, shift, lot and operator, and plot each one. And keep a process log beside the chart: every change noted with its time, such as a tool change, a new lot or an adjustment.\n\nWithout those notes nobody can link a point to its cause a week later. With them, the cause is often the last entry before the first odd point."
          ],
          "why": [
            "Plotting each machine, cavity or lot apart shows which stream carries the pattern. A timed log of changes lets you link a point to its cause long after it happened."
          ],
          "simpler": [
            "Think of the black box of an aircraft. It records what happened with the time attached, so investigators can match a failure to the event just before it. A process log does the same for a chart."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "ocap",
          "model": {
            "id": "eng.spc.patterns.ocap",
            "after": 0
          },
          "title": "The OCAP and its notes",
          "teach": [
            "An OCAP (out-of-control action plan) is a flowchart per chart: the first checks, in order of speed and likelihood (re-measure the part, check the gauge on its master, look at the last tool change), the decisions, and who escalates when.\n\nEvery signal ends in a note: what was found and what was done. After a few months those notes give a Pareto (a ranking by frequency) of real causes."
          ],
          "why": [
            "Checks in order of speed and likelihood find the usual cause quickly. A note on every signal builds a record that shows which causes keep returning."
          ],
          "simpler": [
            "Think of a torch that does not light. You check the switch, then the battery, then the bulb: quick and likely causes before slow and rare ones. Writing down what fixed it shows what fails most often."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "weigh",
          "title": "What the engineer weighs",
          "teach": [
            "What the process engineer weighs: stopping the line at every signal or running on with the suspect parts held; how many false alarms the chosen rules give, since every extra rule adds some; and never recalculating limits to make a signal disappear.\n\nSharp question: “What changed just before the first point of this pattern?”"
          ],
          "why": [
            "Stopping or running on is a trade between cost and risk, and every extra rule adds false alarms. Moving the limits to hide a signal removes the warning but not the cause."
          ],
          "simpler": [
            "Think of painting over a damp stain on a wall. The stain vanishes from view but the leak keeps going. Moving chart limits to hide a signal does the same: the problem stays, only the warning is gone."
          ],
          "example": {
            "kind": "faded",
            "text": "A CNC lathe, X-bar chart of a diameter, subgroups of 4 every hour. The averages climb steadily for about three hours, then drop sharply, then climb again: a sawtooth. On top of that, the first subgroup each morning at 06:00 sits high, and then settles within an hour.\n\nThe process log shows insert changes at 09:10, 12:05 and 15:00.",
            "ask": "What do you read in the chart, and what do you do?",
            "reveal": "The sawtooth is tool wear: the diameter grows as the insert wears, and drops at each insert change, matching the log. That is expected; handle it with planned wear compensation and a rule for when to change, not by adjusting on single points.\n\nThe 06:00 jump is a special cause: the machine is cold after standing still and grows as it warms. A warm-up program before the first part removes it. Two patterns, two different causes."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What engineers say: “That sawtooth is the inserts, fine. The six o’clock jump is the machine waking up. Give it a warm-up.”",
      "recall": [
        {
          "q": "On a control chart the points keep lying close to the upper or the lower limit, and hardly ever in the middle. What is the most likely cause?",
          "options": [
            "The gauge reads much more finely than needed",
            "The process is very stable and well within the requirements",
            "A tool is slowly wearing while it works",
            "The parts come in turn from two different machines"
          ],
          "answer": "The parts come in turn from two different machines",
          "why": "One machine keeps making parts slightly too big, the other slightly too small. Their points alternate: high, low, high. There is almost nothing in the middle, because neither runs there. Give each machine a chart of its own."
        },
        {
          "q": "On a chart of averages the line climbs steadily for hours, then drops at each tool change. What is the most likely cause?",
          "options": [
            "The tool wears while it is working",
            "The gauge drifts in the course of the day",
            "Parts from two machines are mixed up",
            "The operator gets tired during the shift"
          ],
          "answer": "The tool wears while it is working",
          "why": "The size climbs slowly and jumps back as soon as a new tool goes in. So it is the tool: the cutting edge wears and removes a little less each time. Fatigue or a drifting gauge would not stop at a tool change."
        },
        {
          "q": "A team writes down briefly what it found and did for every signal on the control chart. What do those notes give after a few months?",
          "options": [
            "New control limits to update the chart with",
            "A list of the causes that come back most often",
            "A list of operators who need extra training",
            "New rules for what counts as a signal"
          ],
          "answer": "A list of the causes that come back most often",
          "why": "One note solves one signal. Count them after a few months and you see, for example, that half arose at material changes. Such a list in order of number is called a Pareto, and it tells you where improving pays off most."
        },
        {
          "q": "A chart shows a signal and nobody knows why. Why keep a process log beside the control chart?",
          "hint": "A chart shows when something changed, not what. What do you need next to that moment?",
          "options": [
            "Because the customer wants to see the log as proof at delivery",
            "To recalculate the control limits from the log",
            "To link a signal to the change just before it",
            "To show which operator caused a signal"
          ],
          "answer": "To link a signal to the change just before it",
          "why": "A process seldom changes by itself: usually there was a new lot, tool or setting. If the log says the lot changed at 10:40 and the signal comes at 11:00, you know where to start looking."
        },
        {
          "q": "On the control chart of a machine a point falls outside the limits, and nobody knows why. Which responses fit? Select all that apply.",
          "kind": "all",
          "options": [
            "Recalculate the limits so the point falls inside",
            "Ask what changed just before the first odd point",
            "Write “checked, OK” for the signal and carry on",
            "Note what was found and what was done",
            "Decide on purpose whether to stop the line or run on with the suspect parts held"
          ],
          "answers": [
            "Ask what changed just before the first odd point",
            "Note what was found and what was done",
            "Decide on purpose whether to stop the line or run on with the suspect parts held"
          ],
          "why": "The cause is usually a change from just before, so you ask about that. If you write it down, you recognise it next time. And if you run on, keep the parts apart. If you widen the limits, the signal goes away but the problem does not."
        }
      ],
      "practice": [
        {
          "q": "On a control chart the points sometimes form a pattern. The shape tells you where to look for the cause. Which cause fits each pattern?",
          "kind": "match",
          "pairs": [
            [
              "Sudden shift",
              "Something changed at one moment"
            ],
            [
              "Steady trend",
              "Something wears or warms up"
            ],
            [
              "Cycle",
              "A repeating rhythm such as shifts or temperature"
            ],
            [
              "Points keep jumping from high to low",
              "Two machines take turns supplying the measured parts"
            ]
          ],
          "why": "The shape tells you where to look. With a jump you ask what changed at that moment, with a trend what wears or warms up. If the pattern keeps returning, look for something with the same rhythm, such as the shift change."
        }
      ],
      "situation": {
        "scene": "You’re at an automotive supplier. The X-bar chart of a bearing seat has signalled three times this week. Each time the team leader wrote “checked, OK” and production carried on. Nobody keeps a log of tool or lot changes.",
        "ask": "What do you ask or propose?",
        "model": "What pattern do the three signals show: a shift, a trend, a cycle? What changed just before each one: a tool, a lot, a setting? Without a log we can’t tell. Can we start a simple process log at the machine and an OCAP with the first checks in order? Then every signal ends in a cause, and after a few weeks we see which causes come back.",
        "rubric": [
          "Asks what pattern the signals form",
          "Proposes a process log of changes",
          "Proposes an OCAP so each signal ends in a cause"
        ]
      },
      "sayIt": "Explain to a team leader in 60 seconds why “checked, OK” is not a reaction to a signal.",
      "terms": [
        {
          "term": "Stratification",
          "def": "Western Electric pattern: points hug the centre line because each subgroup holds several streams."
        },
        {
          "term": "Mixture",
          "def": "Western Electric pattern: points avoid the centre and cluster near both limits, from two streams taking turns."
        },
        {
          "term": "Process log",
          "def": "A timed record of every change at the machine, kept beside the chart to link signals to causes."
        },
        {
          "term": "OCAP",
          "def": "Out-of-control action plan: a flowchart of first checks, decisions and escalation for one chart."
        }
      ]
    },
    {
      "id": "eng.spc.programme",
      "gist": "A chart nobody reacts to wastes time and teaches people to ignore charts; choose charts for high risks and measure the reaction rate.",
      "title": "Running an SPC programme",
      "pre": [
        {
          "q": "A plant has 120 control charts. In three months, for just 9% of the signals someone wrote down what was done. What is the best first step?",
          "options": [
            "A second checker who goes through the 120 charts weekly",
            "Set the limits wider, so that fewer signals come",
            "Train the operators in reading control charts well",
            "Keep the useful charts, and note what is done at a signal"
          ],
          "answer": "Keep the useful charts, and note what is done at a signal",
          "why": "With 120 charts there are more signals than anyone can look into, so people learn to ignore them. With fewer charts a signal does get attention. Training or an extra checker makes signals easier to spot, but nobody has the time to solve them. Wider limits hide real problems."
        }
      ],
      "parts": [
        {
          "id": "law",
          "title": "What the standard asks",
          "teach": [
            "In automotive, IATF 16949 (the quality-system standard for car suppliers, clause 9.1.1.1) asks for process studies on every new manufacturing process, capability kept at the level approved in PPAP, and reaction plans from the control plan when a characteristic is unstable or not capable. The AIAG SPC manual is the usual reference.\n\nAuditors ask for the chart and the evidence of reaction, not just the chart."
          ],
          "why": [
            "A standard cannot see inside a chart, so it asks for evidence. Showing a chart proves it exists; showing the reaction to each signal proves it is used."
          ],
          "simpler": [
            "Think of a tax return. Reporting totals is not enough; the tax office wants receipts that back the numbers. An auditor likewise wants the record of what was done, not only the chart."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "choose",
          "title": "Choosing and retiring charts",
          "teach": [
            "Choosing charts starts from the special characteristics and the high-risk FMEA items, preferring process parameters upstream. Retire a chart when the characteristic has been stable and highly capable for a long time, say Ppk above 2 for a year: move it to a periodic audit, a check every week or month. Agree that with the customer if the control plan names the chart.\n\nA chart nobody reacts to costs time and teaches people to ignore all charts."
          ],
          "why": [
            "Charts belong where risk is highest. A stable, very capable characteristic rarely signals, and every idle chart makes people look at all charts less."
          ],
          "simpler": [
            "Think of a notice board crowded with old notices. People stop reading the board, and the notice that matters goes unseen. Taking down the outdated ones makes the rest worth reading again."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "measure",
          "title": "Measuring the programme",
          "teach": [
            "Measure the programme itself. The reaction rate is the share of signals with a recorded reaction and cause. Add the time from signal to reaction, the capability trend of key characteristics, and complaints on charted characteristics.\n\nAs a rough guide, a reaction rate near 9% means the charts are decoration; above 90% they steer. Review signals briefly in the daily or weekly shop-floor meeting, so team leaders see that reactions matter."
          ],
          "why": [
            "A chart is only useful if signals lead to action. The share of signals with a recorded reaction shows whether the charts steer or merely hang on the wall."
          ],
          "simpler": [
            "Think of an inbox of customer letters. Counting the letters received says little; counting how many got an answer shows whether anyone cares. The reaction rate does that for signals."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "software",
          "title": "Software and alarms",
          "teach": [
            "SPC software linked to the gauges collects data, applies rules and pushes alarms. The risks: thousands of charts that nobody opens, all rules switched on everywhere, which multiplies false alarms, and operators who lose the feel for their process.\n\nKeep a person in the loop: every alarm goes to someone with the authority to stop the machine, and the software records what they did."
          ],
          "why": [
            "Software multiplies charts and alarms faster than people can follow. When most alarms are false, people learn to ignore all of them, so a person with authority must stay in the loop."
          ],
          "simpler": [
            "Think of a phone that buzzes all day with notifications. After a while you stop looking, and the message that really matters slips by. Alarms only work when the number sent stays small and someone acts on each."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "thinking",
          "title": "SPC as a way of thinking",
          "teach": [
            "Deming and Wheeler both say SPC is a way of thinking more than a set of charts. Management must stop asking operators to explain noise (random ups and downs that mean nothing), give time to investigate signals, and fund system changes when a process is stable but not capable.\n\nSharp question for the plant manager: “Who stopped a machine because of a chart this month, and what happened to them?”"
          ],
          "why": [
            "Most variation comes from the system, which only management can change. Asking operators to explain noise wastes their time and hides the real lever."
          ],
          "simpler": [
            "Think of a sailing boat in a storm. The crew cannot be blamed for each wave; if the boat is too small for the sea, the owner has to pay for a bigger boat. Likewise stable but not capable needs system changes."
          ],
          "example": {
            "kind": "faded",
            "text": "An automotive supplier with 3 lines and 140 charts gets an IATF audit finding: “reaction to out-of-control conditions not evidenced”. The data over three months: 420 signals, 38 with a recorded reaction, so 38 / 420 = 9%. Sixty charts are on characteristics with a Ppk above 3 and never signalled.",
            "ask": "Draw up the plan for the next three months.",
            "reveal": "Cut first: move the 60 very capable characteristics to periodic audit, with customer agreement where the control plan names them. On the remaining charts, set the rules per chart and write an OCAP for each.\n\nThen make reaction visible: every signal gets a note in the system, signals are reviewed daily at the line board, and the reaction rate is a plant KPI with a target above 90%. Train the team leaders, and re-audit internally after three months with the same numbers."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "What engineers say: “A hundred and forty charts and nine percent reaction. Let’s run eighty charts that people actually react to.”",
      "recall": [
        {
          "q": "A plant counts for how many signals on its control charts someone wrote down what the cause was and what was done. It is 95%. What may you conclude from that?",
          "hint": "Read exactly which two things are counted and divided. Which conclusion needs no other figure?",
          "options": [
            "The process is stable, because signals are solved quickly",
            "The limits are right, because there are few false alarms",
            "The charts are used, because signals lead to action",
            "The product is good, because 95% of the signals were solved"
          ],
          "answer": "The charts are used, because signals lead to action",
          "why": "At nearly every signal someone went to look and did something about it. That is what a chart is for. About the process itself this percentage says nothing: there may have been many or few signals. Whether the process is stable you see from the number of signals on the chart."
        },
        {
          "q": "A plant wants to replace the control chart of one characteristic with a check now and then. Ppk says how comfortably a process fits within the requirements; 1.33 is common. For which characteristic is that best?",
          "hint": "A periodic audit looks far less often. For which characteristic is the risk of that smallest?",
          "options": [
            "A characteristic stable for a year with Ppk above 2",
            "A safety characteristic that signalled last month",
            "A new process that started up two weeks ago",
            "A characteristic with a Ppk of 1.1 and frequent signals"
          ],
          "answer": "A characteristic stable for a year with Ppk above 2",
          "why": "A year without change and plenty of room to the limit: there the chart tells you almost nothing new. With the others things can go wrong quickly. A safety characteristic with a signal or a new process needs looking at often."
        },
        {
          "q": "IATF 16949 is the quality standard for car suppliers. An auditor looks at one of your control charts. It shows three signals: points outside the limits. What does he ask for because of those signals?",
          "hint": "The auditor wants to know whether the chart is more than paper on the wall. What trace shows that people work with it?",
          "options": [
            "The calculation that the limits on the chart come from",
            "The training record of whoever plotted the points",
            "The list of customer complaints over those weeks",
            "The notes of what was done after those points"
          ],
          "answer": "The notes of what was done after those points",
          "why": "A control chart only helps if someone steps in after a signal. So the standard asks for a reaction plan, and for proof that you follow it: what was the cause, what was done, and what happened to the suspect parts? The calculation of the limits may come up too, but does not show that anyone reacted."
        },
        {
          "q": "Software can watch control charts and sound an alarm by eight different rules. A plant switches on all the rules, for every dimension of every part. What is the biggest risk?",
          "options": [
            "After a while people stop reacting to the software",
            "The rules widen the limits so far that shifts stay unseen",
            "The rules contradict one another, so no alarm sounds",
            "Operators adjust the machine before a rule reacts"
          ],
          "answer": "After a while people stop reacting to the software",
          "why": "Every rule gives a false alarm now and then. With eight rules on hundreds of dimensions, something comes in all day where nothing is wrong. After a week nobody looks any more, not even when something really is wrong. The limits themselves do not change."
        },
        {
          "q": "A plant uses control charts to see in time that a process is changing. What must management do to make that work? Select all that apply.",
          "kind": "all",
          "options": [
            "Ask operators to explain chance variation",
            "Give people time to look into signals",
            "Pay for a better process when it runs steadily but makes too many rejects",
            "Tighten the limits until most points signal",
            "Value people who dared to stop a machine because of a signal"
          ],
          "answers": [
            "Give people time to look into signals",
            "Pay for a better process when it runs steadily but makes too many rejects",
            "Value people who dared to stop a machine because of a signal"
          ],
          "why": "Without time and backing, the floor ignores every signal. If a process varies only by chance but makes too many rejects, an operator cannot solve that: it takes money for a different machine or method. Asking for explanations of chance produces invented causes."
        }
      ],
      "practice": [
        {
          "q": "A plant wants its control charts to be really used. What does each of these terms mean?",
          "kind": "match",
          "pairs": [
            [
              "Reaction rate",
              "Share of signals with a recorded reaction and cause"
            ],
            [
              "Periodic audit",
              "A weekly or monthly check instead of a chart"
            ],
            [
              "Person in the loop",
              "Each alarm goes to someone who may stop the machine"
            ],
            [
              "IATF 16949",
              "Asks for reaction plans, not just charts"
            ]
          ],
          "why": "The reaction rate shows whether charts are used: a low figure means plotting points for show. If a process has long been stable, an audit is enough. An alarm only helps if someone is allowed to step in, and the standard asks for proof of that."
        }
      ],
      "situation": {
        "scene": "You’re asked by the plant director of a castings plant to “get SPC working” after a customer complaint. There are 200 charts in the SPC software; the team leaders say they have no time to look at them.",
        "ask": "What do you propose in the first meeting?",
        "model": "Start with numbers: how many signals a week, and what share got a recorded reaction? Then cut to the charts that matter, from the special characteristics and the FMEA, and retire the very capable ones to periodic audit with customer agreement. Every remaining signal gets an OCAP and a note, reviewed at the daily board. And we track the reaction rate as a KPI, so we see whether it works.",
        "rubric": [
          "Measures the current reaction rate first",
          "Cuts the charts to those that matter, with customer agreement",
          "Builds reaction into the daily routine and tracks it"
        ]
      },
      "sayIt": "Explain to a plant director in 60 seconds why fewer charts can mean better process control.",
      "terms": [
        {
          "term": "IATF 16949",
          "def": "The quality-system standard for automotive suppliers; it requires process studies and reaction plans."
        },
        {
          "term": "Periodic audit",
          "def": "A check every week or month instead of a running chart, for characteristics that are stable and highly capable."
        },
        {
          "term": "Reaction rate",
          "def": "The share of signals with a recorded reaction and cause; a measure of whether SPC is used."
        },
        {
          "term": "SPC software",
          "def": "Software linked to gauges that collects data, applies rules and pushes alarms."
        }
      ]
    }
  ]
};
