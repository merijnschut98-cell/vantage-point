// eng.quality (EN): Quality basics: tolerances and measurement, variation and capability, SPC and control charts, risk and control (4 topics × 4 levels).
export default {
  lessons: [
    {
      id: "eng.quality.tolerance",
      gist: "A tolerance bounds a dimension between LSL and USL; tighter costs money, and a defect costs roughly ten times more at each step further on.",
      title: "Nominal, tolerance and spec limits",
      pre: [
        {
          q: "A shaft is drawn as Ø20 ±0.05 mm: a diameter of 20 mm, allowed to be 0.05 mm bigger or smaller. It measures 20.06 mm. What is it?",
          options: [
            "Good: it’s just 0.06 off nominal",
            "Out of spec: scrap or ask for a deviation",
            "Good, because the total tolerance is 0.1 mm",
            "Good, as long as the next part is in",
          ],
          answer: "Out of spec: scrap or ask for a deviation",
          why: "The upper limit is 20.05. Anything above it is nonconforming, however small the miss.",
        },
      ],
      parts: [
        {
          id: "nominal",
          title: "Nominal and tolerance",
          teach: [
            "Nominal is the target value of a dimension on the drawing. Ø stands for diameter, so Ø20 is something round, 20 mm across.\n\nTolerance is how far a part may deviate and still work. Ø20 ±0.05 gives a lower spec limit (LSL) of 19.95 and an upper spec limit (USL) of 20.05: a tolerance band of 0.10 mm. Spec is short for specification. The two spec limits are the edges of what the customer accepts.",
          ],
          why: [
            "No part is ever exactly the target size, so the drawing has to say how far it may stray. Those limits turn roughly fine into a clear yes or no.",
          ],
          simpler: [
            "Think of the front door of your house and its frame. The door does not need the exact size of the opening. It must fit in and not hang loose. The edges of that frame are the spec limits.",
          ],
          pictures: [
            {
              id: "eng.quality.tolerance.limits",
              alt: "Table with two tolerances as limits: Ø20 ±0.05 runs from 19.95 to 20.05, Ø12 +0.018/0 from 12.000 to 12.018.",
            },
          ],
          ask: ["r0", "c0"],
        },
        {
          id: "unequal",
          title: "Unequal tolerances",
          teach: [
            "Tolerances can be unequal. Ø12 +0.018/0 runs from 12.000 to 12.018: the hole may be a little bigger, never smaller. Machinists talk in microns (thousandths of a millimetre), so they say “zero to plus eighteen”.\n\nFor scale: a human hair is about 70 microns thick. A tolerance of ±0.01 mm is a seventh of a hair either way.",
          ],
          why: [
            "A shaft has to go into a hole: too small and nothing fits, a little too big often still works. The allowed deviation follows what the function can take, sometimes in one direction only.",
          ],
          simpler: [
            "Think of your shoes. Slightly too roomy still walks fine, but too tight pinches and cannot be worn. So the size may stray to the roomy side and preferably not to the tight side. A hole with tolerance toward the roomy side works the same way.",
          ],
          ask: ["r1"],
        },
        {
          id: "general",
          title: "The general tolerance",
          teach: [
            "Every dimension that matters for fit or function has a tolerance. Dimensions without one fall under the general tolerance in the title block (the box in the bottom-right corner of the drawing), often ISO 2768-m: ±0.2 mm for sizes over 6 up to 30 mm.\n\nSo “there was no tolerance on it” is almost never true. Sharp question: “Which general tolerance does this drawing use?”",
          ],
          why: [
            "A drawing cannot write its own tolerance next to every dimension. A default rule in the corner catches the rest, so no dimension is left free.",
          ],
          simpler: [
            "Think of the house rules at a campsite. No separate sign hangs at every pitch, but the rules at the gate apply wherever nothing else is posted. The general tolerance in the corner of the drawing works that way for all dimensions without a sign of their own.",
          ],
          ask: ["r2"],
        },
        {
          id: "cost",
          title: "Tighter costs money",
          teach: [
            "Tighter costs money. Halving a tolerance can call for a better machine, slower cutting, an extra grinding step and more measuring.\n\nA bearing seat (the diameter a ball bearing sits on) may need ±0.01 mm; a hole in a cover plate is fine at ±0.2. Designers and production argue about this all the time: designers add decimals “to be safe”, production pays for them. Good engineers ask what the function needs.",
          ],
          why: [
            "A smaller tolerance needs a steadier machine, slower work and more checking. Each of those costs time or equipment, so the price climbs with the accuracy.",
          ],
          simpler: [
            "Think of hanging pictures on a wall. Slightly crooked hardly shows and goes fast. If you want them perfectly straight, you get the spirit level, measure generously and often rehang them. More accuracy costs more and more effort.",
          ],
          ask: ["r3"],
        },
        {
          id: "outspec",
          title: "Out of spec: now what?",
          teach: [
            "A part outside the limits is nonconforming: scrap it, rework it, or use it as is with a written deviation (also called a concession) from the customer.\n\nCost grows roughly tenfold at every step it travels, the “1-10-100 rule”: €1 at the machine, €10 at assembly, €100 at the customer, and a recall costs far more. So ask: “Where would we catch this, and how fast?”",
          ],
          why: [
            "Every next step builds on the faulty part, and at the customer sorting, complaints and damage come on top. That is why finding it early pays so well.",
          ],
          simpler: [
            "Think of the crack in the egg you notice while breaking it: throwing it away costs almost nothing. Notice it only when the batter is ready and all the work around it is lost. The later you see the fault, the more has been built on it.",
          ],
          pictures: [
            {
              id: "eng.quality.tolerance.cost",
              alt: "Three steps: the same fault costs €1 at the machine, €10 at assembly and €100 at the customer.",
            },
          ],
          ask: ["r4"],
        },
        {
          id: "batch",
          title: "Example: the batch of bushings",
          example: {
            kind: "worked",
            text: "A bushing (a short metal tube) has a bore, a precise hole, of Ø12 +0.018/0, so it must be between 12.000 and 12.018 mm. In a batch of 500, 15 bores measure 12.021: 3% out. Caught at the machine, that is 15 scrapped bushings, roughly €67.50 of material and work.\n\nThe same 15 caught at the customer: they block the whole lot, a sorting company checks all 500 at €0.80 each (€400), the complaint fee is €250, and you write an 8D (a formal problem-solving report for the customer). Together well over €700: about ten times as much, plus a dent in your supplier rating (the customer’s score of your quality and delivery).",
          },
          ask: ["r5"],
        },
      ],
      said: "What engineers say: “It’s 20.06 on a twenty plus-minus fifty microns, so it’s out. Either we scrap it or quality asks the customer for a deviation.”",
      recall: [
        {
          q: "A batch of shafts is drawn as Ø20 ±0.05 mm. Every shaft measures between 20.02 and 20.04 mm, and none reads 20.00. A new colleague wants to reject the batch. What is the right call?",
          options: [
            "Accept it: parts must lie between the spec limits; nominal is the aim, not the rule",
            "Reject it: parts must be made on nominal, and the ± is there to cover measuring error",
            "Reject it: a batch on one side of nominal has used up that side of the tolerance",
            "Accept it, but with a written deviation from the customer, since nominal was not hit",
          ],
          answer: "Accept it: parts must lie between the spec limits; nominal is the aim, not the rule",
          hint: "What decides whether a part conforms: reaching the nominal, or lying inside the limits?",
          why: "The nominal is the target on the drawing; the spec limits are the edges of what the customer accepts. Parts between 19.95 and 20.05 conform, wherever they sit in the band. A deviation is for parts outside the limits. A batch that sits to one side is a reason to look at centring, not to reject.",
        },
        {
          q: "A dimension is 25 +0.05/−0.02 mm. What is the lower spec limit of that dimension?",
          options: ["24.98 mm", "25.02 mm", "24.95 mm", "25.05 mm"],
          answer: "24.98 mm",
          why: "The minus side is 0.02, so the lower limit is 25 − 0.02 = 24.98 mm. The 25.05 mm is the upper limit.",
        },
        {
          q: "A drilled hole on the drawing has no tolerance of its own. Which limit applies to that dimension?",
          options: [
            "No limit applies, the dimension is free",
            "The general tolerance in the corner of the drawing",
            "The tightest tolerance written elsewhere on the drawing",
            "Whatever the machine happens to do that day",
          ],
          answer: "The general tolerance in the corner of the drawing",
          why: "Dimensions without their own tolerance fall under the general tolerance, for example ISO 2768-m.",
        },
        {
          q: "A designer wants every tolerance twice as tight, to be safe. Why is that usually not a good plan?",
          options: [
            "The drawing software does not allow such limits",
            "Customers do not look at tolerances on drawings",
            "The quality of the part does not change",
            "Tighter sizes cost more machining and measuring",
          ],
          answer: "Tighter sizes cost more machining and measuring",
          why: "Tolerance should follow function; every extra decimal costs money.",
        },
        {
          q: "A part measures outside the spec limits. Which decisions can follow? Select all that apply.",
          kind: "all",
          options: [
            "Scrap the part",
            "Widen the lower limit on the drawing itself",
            "Rework it until it fits again",
            "Ship the part anyway without saying anything",
            "Use it as is, with a written deviation from the customer",
          ],
          answers: [
            "Scrap the part",
            "Rework it until it fits again",
            "Use it as is, with a written deviation from the customer",
          ],
          why: "Scrap, rework, or use with a customer deviation: those are the routes. Changing the drawing or shipping silently is not one of them.",
        },
        {
          q: "Put the places where you find a fault in order from cheapest to most expensive.",
          kind: "order",
          items: ["At the machine", "At assembly", "At the customer"],
          why: "By the 1-10-100 rule the same fault costs least at the machine, more at assembly and most at the customer.",
        },
      ],
      practice: [
        {
          q: "Match each term to what it means.",
          kind: "match",
          pairs: [
            ["Nominal", "The target value of the dimension on the drawing"],
            ["Lower spec limit (LSL)", "The smallest size that is still good"],
            ["Upper spec limit (USL)", "The largest size that is still good"],
            ["Tolerance band", "The distance between lower and upper limit"],
          ],
          why: "Nominal is the target, the spec limits are the edges, and the band between them is the tolerance.",
        },
      ],
      situation: {
        scene: "You’re at a machining supplier (a shop that cuts metal parts on machines) after a customer complaint: 40 housings with a bore 0.01 mm over the upper limit. The quality manager wants to halve the internal tolerance on every bore “to be safe”.",
        ask: "What do you ask before everyone accepts that plan?",
        model: "How many parts were out, by how much, and from which machine and shift: is this one cause or a general spread problem? Halving every bore tolerance raises cost everywhere for one dimension. And is that bore functional at this tolerance, or could we ask the customer whether it can be opened up?",
        rubric: [
          "Asks for the facts: how many, how far out, where and when",
          "Questions a blanket tightening because of its cost",
          "Asks whether the tolerance itself matches the function (and could be discussed with the customer)",
        ],
      },
      sayIt: "Explain to a new planner in 60 seconds what nominal, tolerance and spec limits are, and why out of spec gets expensive fast.",
      terms: [
        {
          term: "Nominal",
          def: "The target value of a dimension on the drawing.",
        },
        {
          term: "Tolerance",
          def: "The allowed deviation from nominal; the width between the spec limits.",
        },
        {
          term: "Spec limits",
          def: "Upper and lower spec limit (USL, LSL): the edges of what is acceptable.",
        },
        {
          term: "General tolerance",
          def: "The tolerance in the title block that applies to every dimension without its own.",
        },
        {
          term: "Nonconforming",
          def: "Outside the spec limits: to be scrapped, reworked or released with a deviation.",
        },
        {
          term: "Deviation",
          def: "Written customer approval to use nonconforming parts as they are; also called a concession.",
        },
      ],
    },
    {
      id: "eng.quality.gauges",
      gist: "Choose the gauge for the tolerance: its resolution is at most a tenth of the tolerance field, and calibration and temperature (20 °C) count.",
      title: "Gauges: caliper, micrometer and calibration",
      pre: [
        {
          q: "A digital caliper (a measuring rule with a sliding jaw) reads to 0.01 mm. You have to check a shaft of Ø10 ±0.01 mm, so a tolerance band 0.02 mm wide. Is that gauge good enough?",
          options: [
            "Yes, the reading step fits inside the tolerance",
            "No, one reading step is already half of the tolerance band",
            "Yes, if you measure the part three times and take the average",
            "Yes, as long as the caliper was calibrated this month",
          ],
          answer: "No, one reading step is already half of the tolerance band",
          why: "Rule of ten: the smallest reading step is at most a tenth of the tolerance band, here 0.002 mm. A 0.01 mm caliper cannot see the difference between good and bad. Measuring three times or calibrating does not make the steps smaller.",
        },
      ],
      parts: [
        {
          id: "tools",
          title: "Caliper and micrometer",
          teach: [
            "Every dimension on the drawing has to be measurable, and you choose the gauge to suit the tolerance. The caliper is the pocket knife of the shop floor: two jaws and a sliding rule, for outside, inside and depth dimensions. A digital one reads to 0.01 mm.\n\nThe micrometer clamps the part between two small anvils with a fine screw and reads to 0.001 mm. It measures over a small range, for example 25 to 50 mm.",
          ],
          why: [
            "Each gauge measures in a different way and over a different range. The right choice depends on what you measure and how small a difference matters.",
          ],
          simpler: [
            "Think of the toolbox at home, with folding ruler and tape measure. For the plank you take the folding ruler, for the whole room the tape. Each gauge suits a range and an accuracy, and you choose it for the job.",
          ],
          ask: ["r0"],
        },
        {
          id: "holes",
          title: "Measuring holes and shapes",
          teach: [
            "For holes you use a bore gauge that you first zero in a setting ring, or a fixed plug or ring gauge that either fits or not (go/no-go). A go/no-go gauge only says good or bad, no number, but it is fast and hard to use wrongly.\n\nFor shapes and the position of holes relative to each other, the part goes to the measuring room, onto a coordinate measuring machine (CMM): a probe that touches points and calculates the shape in 3D.",
          ],
          why: [
            "You cannot measure a hole with ordinary jaws, and a gauge answers just one question. Good or bad is fast and hard to get wrong; a number or a shape takes more time and equipment.",
          ],
          simpler: [
            "Think of the shape sorter of a toddler. A block either goes through its hole or it does not. You do not know how much play there is, but you know at once that it fits. A go/no-go gauge works like such a hole.",
          ],
          ask: ["r1"],
        },
        {
          id: "rule",
          title: "Resolution and the rule of ten",
          teach: [
            "Resolution is the smallest step the gauge can show. Accuracy is how close the reading is to the true value. A cheap digital caliper shows 0.01 mm but can easily be 0.02 off, especially if you squeeze hard.\n\nRule of ten: the resolution is at most a tenth of the tolerance band. For a band of 0.04 mm you want 0.004 mm or finer. More digits on the display are no guarantee of a better measurement.",
          ],
          why: [
            "A gauge only sees differences larger than its own reading step. If that step is coarse next to the tolerance, you can no longer tell good from bad.",
          ],
          simpler: [
            "Think of the bathroom scale that reads only in kilos. The sip of water you drink never shows on that scale. For small differences you need a finer scale, and a screen with many digits does not fix that.",
          ],
          ask: ["r2"],
        },
        {
          id: "calibrate",
          title: "Calibration",
          teach: [
            "Calibration is comparing the gauge with a reference of known size, such as a gauge block (a steel block with a very precise thickness), in a chain that can be traced back to a national or international standard. Every gauge has a number and a next calibration date.\n\nISO 9001 (clause 7.1.5.2) also requires that when a gauge fails, you check whether earlier acceptances can still be trusted. Factories often forget that last part.",
          ],
          why: [
            "A gauge drifts slowly through wear and knocks, without the display showing it. Only comparing it with a known reference shows how far off it is.",
          ],
          simpler: [
            "Think of the kitchen clock that slowly runs fast. You only see it when you put the clock next to the time signal on the radio. Calibrating is comparing like that with a source whose true value you know, and writing down how far off it was.",
          ],
          ask: ["r3", "c0"],
        },
        {
          id: "warm",
          title: "Temperature counts",
          teach: [
            "Temperature matters. Drawing dimensions apply at 20 °C (ISO 1). Steel expands about 0.0115 mm per metre of length per degree. A 100 mm shaft that comes out of the machine 10 degrees too warm therefore measures just over 0.01 mm too large. On a tolerance of ±0.01 mm that is the whole difference.\n\nSharp question at the machine: “Do you measure it straight away, still warm, or after it cools, and does the measuring room know?”",
          ],
          why: [
            "Metal expands as it warms. A part that comes warm from the machine really is a little bigger than intended, even when the gauge is fine.",
          ],
          simpler: [
            "Think of the bridge deck with expansion joints. In summer sun the bridge gets longer, which is why there are gaps in the road surface. Metal in a warm part does the same, so you measure only after the part has cooled to the reference temperature.",
          ],
          ask: ["r4"],
        },
        {
          id: "bushing",
          title: "Example: the Ø30 bushing",
          example: {
            kind: "worked",
            text: "A bushing (a short metal tube) has an outside diameter of Ø30 ±0.015 mm: a tolerance band of 0.030 mm. Rule of ten: you need a resolution of 0.003 mm or finer. The caliper (0.01 mm) is out; a micrometer of 25 to 50 mm (0.001 mm) fits.\n\nThe operator measures straight from the machine, when the part is about 8 degrees warmer than 20 °C. The part therefore measures about 0.0028 mm too big: almost a tenth of the tolerance band. Agreement: let the part cool to shop temperature first, say ten minutes on a steel plate in the measuring room, and then measure.",
          },
          ask: ["r5"],
        },
      ],
      said: "What engineers say: “You’re not going to measure plus-minus fifteen microns with a caliper. Grab the micrometer, and let it cool down first.”",
      recall: [
        {
          q: "In the shop an outside dimension must be read to a thousandth of a millimetre. Which gauge fits that?",
          options: ["A digital caliper", "A go/no-go gauge", "A micrometer", "A coordinate measuring machine"],
          answer: "A micrometer",
          why: "A micrometer reads to 0.001 mm. The caliper reads 0.01 mm, the go/no-go gauge gives no number and the CMM is for shape and position.",
        },
        {
          q: "Match each gauge to what it gives you.",
          kind: "match",
          pairs: [
            ["Caliper", "A reading to 0.01 mm"],
            ["Micrometer", "A reading to 0.001 mm"],
            ["Go/no-go gauge", "A verdict, with no number"],
            ["Coordinate measuring machine", "Points touched and a shape calculated in 3D"],
          ],
          why: "A caliper and a micrometer give readings of different fineness, a go/no-go gauge only a verdict, and a CMM a calculated shape.",
        },
        {
          q: "A digital gauge shows four decimals, yet is 0.02 mm off. What is that?",
          options: [
            "Fine resolution, but poor accuracy",
            "Coarse resolution, but good accuracy",
            "Good calibration, but poor repeatability",
            "A measuring error of the rule of ten",
          ],
          answer: "Fine resolution, but poor accuracy",
          why: "Resolution is how finely you read, accuracy is how close you are to the true value. Many digits do not guarantee the second.",
        },
        {
          q: "At the yearly calibration a bore gauge turns out to read 0.008 mm wrong. What does ISO 9001 then require, besides adjusting it?",
          options: [
            "A new sticker with the next calibration date is enough",
            "Checking if parts approved earlier are still good",
            "Writing the gauge off and buying a new one",
            "Nothing, since calibration is optional in ISO 9001",
          ],
          answer: "Checking if parts approved earlier are still good",
          why: "Clause 7.1.5.2 asks you to judge whether earlier measurement results are still valid, and to act on those parts if needed. Calibration often uses gauge blocks: ground blocks of a precisely known size. The Swede C.E. Johansson finished his first set around 1896 partly at home, on his wife’s sewing machine fitted with a grinding wheel.",
        },
        {
          q: "A steel part comes warm from the machine and is measured at once. What happens to the reading?",
          options: [
            "The part reads too small, since warm steel shrinks",
            "The part reads right, since the gauge corrects for it",
            "The reading stays the same, since steel ignores heat",
            "The part reads too big, since warm steel expands",
          ],
          answer: "The part reads too big, since warm steel expands",
          why: "Steel expands with heat, so a warm part reads bigger than at 20 °C. Let it cool first.",
        },
        {
          q: "A shaft has a tolerance band of 0.06 mm. Which gauge is fine enough by the rule of ten?",
          options: [
            "A caliper with a reading step of 0.05 mm",
            "A micrometer with a reading step of 0.001 mm",
            "A digital caliper with a reading step of 0.01 mm",
            "A caliper with a reading step of 0.02 mm",
          ],
          answer: "A micrometer with a reading step of 0.001 mm",
          why: "A tenth of 0.06 mm is 0.006 mm: only the micrometer reads that finely. The digital caliper at 0.01 mm is just too coarse.",
        },
      ],
      practice: [
        {
          q: "What belongs to calibration of a gauge? Select all that apply.",
          kind: "all",
          options: [
            "Comparing with a reference, such as a gauge block",
            "The operator adjusts the gauge to personal taste",
            "A chain that traces back to a national or international standard",
            "The gauge stays in the cupboard until it breaks",
          ],
          answers: [
            "Comparing with a reference, such as a gauge block",
            "A chain that traces back to a national or international standard",
          ],
          why: "Calibration compares with a known reference, through a traceable chain. Adjusting to taste or never checking is not calibration.",
        },
      ],
      situation: {
        scene: "As a junior Lean consultant you are running a project at a machining company to cut waiting time. Operators wait 40 minutes on average for the measuring room before they may start a new order. The quality manager wants to buy a second coordinate measuring machine, costing about €150,000.",
        ask: "What do you ask before that investment goes ahead?",
        model: "Which characteristics really need the CMM, and which can be checked at the machine with a micrometer or a go/no-go gauge? Is every first piece measured in full, or only the critical dimensions? Are the gauges at the machine calibrated and fine enough by the rule of ten? If half the measurements can move to the machine, the queue may disappear without a second CMM.",
        rubric: [
          "Asks which characteristics really need a CMM",
          "Asks whether measuring at the machine is possible, with suitable and calibrated gauges",
          "Links it to the waiting time instead of jumping to an investment",
        ],
      },
      sayIt: "Explain to a new operator in 60 seconds how he chooses between a caliper and a micrometer, and why the temperature of the part matters.",
      terms: [
        {
          term: "Caliper",
          def: "Measuring rule with a sliding jaw for outside, inside and depth dimensions; digital ones usually read to 0.01 mm.",
        },
        {
          term: "Micrometer",
          def: "Clamps the part with a fine screw and reads to 0.001 mm, over a small range.",
        },
        {
          term: "Resolution",
          def: "The smallest step a gauge can show; at most a tenth of the tolerance band.",
        },
        {
          term: "Accuracy",
          def: "How close the reading is to the true value.",
        },
        {
          term: "Calibration",
          def: "Comparing a gauge with a known reference, traceable to a national or international standard.",
        },
        {
          term: "Rule of ten",
          def: "The gauge resolution is at most a tenth of the tolerance band.",
        },
      ],
    },
    {
      id: "eng.quality.gdt",
      gist: "A ± size does not say everything: GD&T bounds form, orientation and location from datums, and a position tolerance at MMC gives bonus tolerance.",
      title: "Geometric tolerancing (GD&T)",
      pre: [
        {
          q: "Next to a hole on a drawing there is a small box with the position symbol, “Ø0.1” and the letters A, B and C. Roughly, what does it mean?",
          hint: 'The small box belongs to the hole. What kind of requirement does the word position point to, and what does the Ø add?',
          options: [
            "The hole may be up to 0.1 mm larger than nominal",
            "The hole may be 0.1 mm shallower than drawn",
            "The hole’s centre lies within Ø0.1 of the ideal spot",
            "The hole may be up to 0.1 mm out of round",
          ],
          answer: "The hole’s centre lies within Ø0.1 of the ideal spot",
          why: "A position tolerance is about where the centre of the hole is, measured from datums A, B and C. The size of the hole itself is separate.",
        },
      ],
      parts: [
        {
          id: "beyond",
          title: "Why ± is not enough",
          teach: [
            "A ± dimension doesn’t say everything. A shaft can measure Ø20.00 everywhere and still be bent; a hole can have the right size and be in the wrong place. That is why there is GD&T (geometric dimensioning and tolerancing): symbols for form (flatness, roundness), orientation (perpendicularity, parallelism) and location (position).\n\nThere are two families of standards: ASME Y14.5 (edition of 2018) in America, and ISO 1101 with the ISO GPS standards in Europe. They look alike but differ in the details.",
          ],
          why: [
            "A size only says something about the diameter or length, not about the shape or the place. A shaft can be equally thick everywhere and still bent, so shape and position need rules of their own.",
          ],
          simpler: [
            "Think of the plank from the hardware store that is equally thick everywhere but lies bent. With only the thickness you do not reject the plank, yet it is useless as a floorboard. That is why you also check whether the wood lies straight.",
          ],
          ask: ["r0"],
        },
        {
          id: "frame",
          title: "Frame and datums",
          teach: [
            "Every geometric characteristic sits in a feature control frame: a row of boxes with the symbol, the tolerance value and the references. A datum is a surface or axis you measure from, with a letter: A, B, C.\n\nThe order matters: the part rests first on three points on A, then against two points on B, then against one on C. That way the designer, the machinist and the measuring room all set the part down the same way. A different order gives a different result.",
          ],
          why: [
            "A part has no fixed place to measure from unless the drawing points one out. By fixing the order of the datums, every party lays the part down the same way and reaches the same result.",
          ],
          simpler: [
            "Think of laying a tile floor. You push the tiles against the back wall and then against the side wall. Start from another wall and every tile ends up in a different place. Datums work like that: the order decides how the part lies.",
          ],
          ask: ["r1", "c0"],
        },
        {
          id: "flatpos",
          title: "Flatness and position",
          teach: [
            "Flatness says how much a surface may undulate: all points lie between two parallel planes, for example 0.05 mm apart. It takes no datum.\n\nPosition tolerance is the most important one in practice: the centre of a hole lies within a small cylinder around the ideal spot. With ±0.1 in X and Y you get a square of 0.2 × 0.2 mm. A round zone of Ø0.28 fits around that square and gives about 57% more room for the same function.",
          ],
          why: [
            "Flatness limits how the surface itself undulates, apart from where it stands. Position limits where the centre of a hole sits; a round zone fits how a bolt or pin goes in better than a square does.",
          ],
          simpler: [
            "Think of the table you put a plate on. The table must be flat, or the plate wobbles. But where the hole for the parasol sits is something else again: that hole must be where the parasol fits.",
          ],
          ask: ["r2", "c1"],
        },
        {
          id: "mmc",
          title: "MMC and bonus tolerance",
          teach: [
            "MMC (maximum material condition) is the size at which there is the most material: the smallest hole or the thickest shaft. If a circled M follows the position tolerance, you get bonus tolerance: the further the hole is from MMC, the more it may shift, because the bolt still fits through.\n\nExample: hole Ø10.0 to 10.2 mm with position Ø0.1 at MMC. If the hole measures 10.15 mm, the position may be off by Ø0.25.",
          ],
          why: [
            "A hole larger than the smallest allowed hole gives a bolt more room to move. That extra room can therefore be given to the position without the bolt jamming.",
          ],
          simpler: [
            "Think of the letterbox that is roomier than the letter. The bigger the slot, the more carelessly you can push the envelope in. In the same way the larger hole leaves more room for a position that strays, and the bolt still fits.",
          ],
          ask: ["r3"],
        },
        {
          id: "norms",
          title: "ASME or ISO: which standard?",
          teach: [
            "What experts argue about: ASME assumes the envelope rule by default (Rule #1): at MMC the form must be perfect. ISO 8015 assumes independency: size and form are checked separately unless the drawing explicitly asks for the envelope. Reading a European drawing with American eyes, or the other way round, causes arguments about rejects.\n\nSharp question: “Which standard was this drawing made to, and does the measuring room measure to it as well?”",
          ],
          why: [
            "Both standards aim at the same thing, but differ in their default assumption about size and form. Whoever does not know which standard applies measures the same part another way and reaches another result.",
          ],
          simpler: [
            "Think of a date written with slashes. In America the month comes before the day, in Europe the other way round. The same writing gets another meaning, so you must know which standard the writer used.",
          ],
          ask: ["r4"],
        },
        {
          id: "plate",
          title: "Example: the cover plate",
          example: {
            kind: "faded",
            text: "A cover plate has four holes of Ø8.0 to 8.2 mm, with position Ø0.2 at MMC relative to A, B and C. At hole 3 the CMM measures a diameter of 8.15 mm and a position error of Ø0.30: the centre is 0.09 mm too far in X and 0.12 mm too far in Y, and the CMM converts those two into one number itself.\n\nWithout a bonus that is a reject, because 0.30 is more than 0.2.",
            ask: "How much position tolerance does hole 3 have with the MMC bonus, and is the part good?",
            reveal: "MMC of the hole is the smallest hole: 8.0 mm. The hole measures 8.15 mm, so 0.15 mm bonus. Allowed: Ø0.2 + 0.15 = Ø0.35. Measured 0.30: good, with 0.05 mm margin.\n\nThe bonus is not free money: the hole is well off, especially in Y. Agreement with production: accept it, and correct the zero offset of the drilling program in Y before the next hole comes out smaller and the bonus disappears.",
          },
          ask: ["r5"],
        },
      ],
      said: "What engineers say: “Position point two at MMC, and that hole is 8.15: then you’ve got fifteen hundredths of bonus. It’s good, but do pull the offset in Y back.”",
      recall: [
        {
          q: "A hole has exactly the right diameter, but its centre sits 0.3 mm away from the place on the drawing. Which tolerance catches such a fault?",
          options: [
            "The ± tolerance on the diameter of the hole",
            "A position tolerance relative to the datums",
            "The flatness of the surface around it",
            "The general tolerance in the title block of the drawing",
          ],
          answer: "A position tolerance relative to the datums",
          why: "A ± size says nothing about the place. A position tolerance limits where the centre of the hole sits, measured from the datums.",
        },
        {
          q: "A drawing says how far a hole may be from its ideal place, measured from three surfaces: first A, then B, then C. Why is that order fixed?",
          options: [
            "During measuring the part rests on A first, then on B, then on C",
            "A is the most expensive surface to make and C the cheapest",
            "It is alphabetical, so the order makes no difference to measuring",
            "The machinist has to mill the surfaces in that order",
          ],
          answer: "During measuring the part rests on A first, then on B, then on C",
          why: "The order decides how the part is aligned during measuring. A different order can give a different result.",
        },
        {
          q: "A surface has a flatness tolerance of 0.05 mm. What does that say about the points of that surface?",
          hint: 'Picture the surface strongly magnified, with bumps and hollows. What do you want to limit there, without looking at any other surface?',
          options: [
            "The part may be 0.05 mm thinner at that spot",
            "They may be 0.05 mm out of square relative to datum A",
            "The roughness of the surface is at most 0.05 mm anywhere",
            "They lie between two parallel planes 0.05 mm apart",
          ],
          answer: "They lie between two parallel planes 0.05 mm apart",
          why: "Flatness is a form tolerance without a datum: how much the surface may undulate, not how it is oriented.",
        },
        {
          q: "A hole of Ø12.0 to 12.3 mm has a position tolerance of Ø0.1 at MMC, the size with the most material. The hole measures 12.2 mm. How far may the position be off now?",
          options: [
            "Ø0.1, because the bonus does not apply here",
            "Ø0.2, because the bonus is half the hole difference",
            "Ø0.3, because the bonus is the gap to the MMC size",
            "Ø0.4, because the bonus comes on top of the hole size",
          ],
          answer: "Ø0.3, because the bonus is the gap to the MMC size",
          why: "MMC is the smallest hole, 12.0 mm. The hole is 0.2 mm larger, so 0.2 mm of bonus on top of 0.1: Ø0.3.",
        },
        {
          q: "An American customer supplies the drawing. Your European measuring room checks size and form separately, and now there is a dispute about rejected parts. What could cause that?",
          options: [
            "ASME has no datums and ISO does, so a position cannot be measured",
            "ASME assumes the envelope rule, ISO 8015 assumes independence of size and form",
            "ISO relies on ± sizes and ASME on position tolerances, so they cannot be compared",
            "The two standards use a different symbol for flatness, nothing else",
          ],
          answer: "ASME assumes the envelope rule, ISO 8015 assumes independence of size and form",
          why: "ASME asks for perfect form at MMC by default, ISO checks size and form separately. The same drawing can thus lead to different rejects.",
        },
        {
          q: "A hole of Ø8.0 to 8.2 mm has a position tolerance of Ø0.2 at MMC, the size with the most material. It measures 8.05 mm and its centre is off by Ø0.22. Is the part good?",
          options: [
            "Good: with a 0.05 bonus, Ø0.25 is allowed",
            "Reject: 0.22 is more than the drawn 0.2",
            "Reject: the hole is larger than the smallest hole",
            "Good: a position tolerance applies above Ø0.5",
          ],
          answer: "Good: with a 0.05 bonus, Ø0.25 is allowed",
          why: "MMC is 8.0 mm, the hole measures 8.05, so 0.05 bonus: allowed Ø0.25. The measured 0.22 falls inside.",
        },
      ],
      practice: [
        {
          q: "Put the steps by which a part is laid onto datums A, B and C for measuring in the right order.",
          kind: "order",
          items: [
            "The part rests on A with three points",
            "The part goes against B with two points",
            "The part goes against C with one point",
          ],
          why: "A with three points, then B with two, then C with one: every step fixes one direction.",
        },
        {
          q: "A technical drawing sets demands on form and position. What does each of these terms mean there?",
          kind: "match",
          pairs: [
            ["Flatness", "How much a surface may undulate"],
            ["Position tolerance", "Where the centre of a hole sits, inside a small cylinder"],
            ["Datum", "The plane or axis the measurement starts from"],
            ["Feature control frame", "The boxes with symbol, value and datums"],
          ],
          why: "Each term has its own job on the drawing: form, place, starting point and the frame that brings them together.",
        },
      ],
      situation: {
        scene: "You are running a Lean project at a sheet-metal shop that welds frames and then mills them. The measuring room rejects 1 in 8 frames on the position of the mounting holes; production says the bolts “just fit” at the customer. The drawing comes from an American customer.",
        ask: "What do you ask?",
        model: "Which standard was the drawing made to, ASME Y14.5 or ISO, and is there an MMC symbol after the position tolerance? Does the measuring room include that bonus tolerance? And how is the frame aligned on A, B and C when it is measured: is that the same as in the fixture during milling? If the bonus isn’t counted, we may be rejecting good frames.",
        rubric: [
          "Asks about the standard (ASME or ISO) and whether MMC applies",
          "Asks whether the measuring room includes the bonus tolerance",
          "Asks about alignment on the datums when measuring and making",
        ],
      },
      sayIt: "Explain to a buyer in 60 seconds what a position tolerance at MMC is, and why it can be cheaper than ± dimensions.",
      terms: [
        {
          term: "GD&T",
          def: "Geometric dimensioning and tolerancing: symbols for form, orientation and location on a drawing.",
        },
        {
          term: "Feature control frame",
          def: "The row of boxes with symbol, tolerance value and references of a geometric characteristic.",
        },
        {
          term: "Datum",
          def: "A surface or axis with a letter (A, B, C) that you measure from, in a fixed order.",
        },
        {
          term: "Flatness",
          def: "All points of a surface lie between two parallel planes at the tolerance distance.",
        },
        {
          term: "Position tolerance",
          def: "The centre of a hole or pin lies within a small cylinder around the ideal spot.",
        },
        {
          term: "MMC",
          def: "Maximum material condition: smallest hole or thickest shaft; departure from that size gives bonus tolerance at MMC.",
        },
      ],
    },
    {
      id: "eng.quality.stackup",
      gist: "Worst case adds tolerances, RSS takes the root of the sum of squares; RSS suits centred, stable processes with a monitored Cpk.",
      title: "Tolerance stack-up: worst case and RSS",
      pre: [
        {
          q: "Four rings, each 10 ±0.1 mm thick, are stacked on a shaft. In the worst case, how far can the total length of 40 mm be off?",
          options: ["±0.4 mm", "±0.1 mm", "±0.2 mm", "±0.04 mm"],
          answer: "±0.4 mm",
          why: "In the worst case all four sit at the same limit at once: 4 × 0.1 = ±0.4 mm.",
        },
      ],
      parts: [
        {
          id: "chain",
          title: "Dimension chain and closing dimension",
          teach: [
            "A tolerance stack-up calculates what the tolerances of individual parts do together in an assembly. You follow a dimension chain: a row of dimensions from one surface to the next, around the gap or overlap you want to know.\n\nThat gap or overlap is the closing dimension: the play between a bearing and a circlip, the gap between a door and its frame. It is often on no drawing at all, but that is where the customer notices it.",
          ],
          why: [
            "Single parts each have their own spread, but the customer notices the gap that results. That gap is the sum of dimensions from different drawings, so you have to follow the whole chain.",
          ],
          simpler: [
            "Think of the kitchen cabinets under the worktop. Each cabinet strays a little in height, and the gap between cabinet and worktop is the sum of all the small deviations along the way. To predict that gap, you count all the dimensions in the row.",
          ],
          ask: ["r0"],
        },
        {
          id: "worst",
          title: "Worst case: everything bad at once",
          teach: [
            "The worst case method simply adds up all tolerances: every part at its worst limit at the same time. Four parts of ±0.1 mm give ±0.4 mm. That is certain: if every part is in spec, the assembly always fits.\n\nThe drawback: with many parts the tolerance per part becomes unaffordably tight, because you are covering a near-zero chance. All parts sitting at their upper limit at once practically never happens with centred processes.",
          ],
          why: [
            "If all parts sit at their worst limit at once, the result is the worst possible. Whoever designs for that knows it will fit, but pays for a coincidence that almost never happens.",
          ],
          simpler: [
            "Think of the travel time to the airport. You plan for all the traffic jams at once, plus long queues at the desk and a missed bus, and leave far earlier. You are always on time, but you pay with a lot of waiting. Worst case works like that.",
          ],
          ask: ["r1"],
        },
        {
          id: "rss",
          title: "RSS: the statistical method",
          teach: [
            "The statistical method, RSS (root sum of squares), adds up spreads the way probabilities do: four parts of ±0.1 mm together give ±0.2 mm. Half as wide as worst case.\n\nThe assumptions: every part comes from a centred, stable process with a normal distribution, and every tolerance is ±3σ. Then about 99.7% of assemblies fall within ±0.2. With ten parts of ±0.1, RSS gains even more: ±0.32 versus ±1.0.",
          ],
          why: [
            "Deviations of single parts often cancel each other partly: one part is too big, another too small. So the sum of many parts usually comes out narrower than adding up the limits.",
          ],
          simpler: [
            "Think of stacking books on the shelf. Some books are a bit thicker, others a bit thinner. Usually that evens out, so the whole stack strays far less than if all the books were too thick at the same time.",
          ],
          ask: ["r2", "c0"],
        },
        {
          id: "bender",
          title: "The 1.5 correction factor",
          teach: [
            "What experts argue about: real processes are rarely exactly centred. So many engineers multiply the RSS result by a correction factor, often 1.5. It is often credited to Arthur Bender, in the 1960s, who found pure RSS too optimistic in practice: a factor from experience, not from theory. Four parts then give ±0.3: between RSS and worst case.\n\nA rule of thumb, not a law: worst case with few parts or for safety; RSS only when you know and monitor the suppliers’ process capability.",
          ],
          why: [
            "The calculation assumes every process sits exactly in the middle, and that is rarely so. The factor is a rule of experience that covers that gap without calculating it.",
          ],
          simpler: [
            "Think of the weather forecast that says sunny, while you still take the extra jacket. The forecast is usually right, but it works with averages. That factor is the extra jacket: a rough safety margin because reality is messier.",
          ],
          ask: ["r3"],
        },
        {
          id: "traps",
          title: "Pitfalls in a stack-up",
          teach: [
            "Typical mistakes: forgetting a dimension in the chain, such as the thickness of a gasket or the play in a bearing; getting the direction wrong (a dimension that makes the gap bigger counts plus, one that makes it smaller counts minus); and using RSS with parts from a supplier who sits against the upper limit all the time.\n\nSharp question for the designer: “Is this stack-up worst case or RSS, and what Cpk did you assume?”",
          ],
          why: [
            "A stack-up is only as good as the list of dimensions in it. If a dimension is missing, a sign is wrong or the assumption about the process fails, the result looks reliable while it is not.",
          ],
          simpler: [
            "Think of the household account book. If you forget the subscriptions, put an expense under income or guess the groceries too low, the final amount is wrong, however neatly you add up.",
          ],
          ask: ["r4"],
        },
        {
          id: "motor",
          title: "Example: the motor housing",
          example: {
            kind: "faded",
            text: "An electric motor: in a housing 60.0 ±0.10 mm deep sit a bearing of 20.0 ±0.05, a spacer of 25.0 ±0.05 and a second bearing of 14.5 ±0.05 mm. The closing dimension, axial play, is 0.5 mm nominal. The designer demands at least 0.2 mm, otherwise the bearing runs hot.\n\nWorst case gives 0.25 to 0.75 mm of play: always at least 0.2, so safe.",
            ask: "The buyer wants to open up the housing to ±0.20 mm, which saves €1.10 per part. The designer calculates: worst case gives at least 0.15 mm of play, RSS about 0.28 mm and RSS with factor 1.5 about 0.17 mm. Which method meets the 0.2 mm requirement, and what do you ask then?",
            reveal: "Only pure RSS meets the 0.2 mm; worst case and RSS with factor 1.5 are too tight. That holds only with a proven centred housing. So first ask the housing supplier for a Cpk of at least 1.33 on that depth, and weigh €1.10 against the risk of hot-running bearings.",
          },
          ask: ["r5"],
        },
      ],
      said: "What engineers say: “Worst case you end up at fifteen hundredths of play, that’s too tight. With RSS it works, but only if those housings really sit in the middle. Show me the Cpk.”",
      recall: [
        {
          q: "Parts sit in a row inside a housing. Between a bearing and a retaining ring some play is left that is on no drawing, yet the customer notices it. What is that dimension called?",
          options: [
            "The nominal dimension",
            "The general tolerance",
            "The closing dimension",
            "The reference dimension",
          ],
          answer: "The closing dimension",
          why: "The closing dimension is the gap or overlap at the end of the chain. The single dimensions are on the drawings, the closing dimension itself usually is not.",
        },
        {
          q: "Many parts sit in a row and together their sizes decide the play. The designer uses worst case: as if every size were at its worst limit at once. What does that mean for the part tolerances?",
          options: [
            "They may be wider, since worst case is statistically favourable",
            "They become tight and expensive, just to cover a rare case",
            "They do not change, since the method looks at the closing dimension",
            "They lapse, since the closing dimension is inspected separately",
          ],
          answer: "They become tight and expensive, just to cover a rare case",
          why: "Worst case adds all tolerances, so with many parts each part has to be tight. That covers a chance that is almost zero for centred processes.",
        },
        {
          q: "A designer adds up the tolerances of parts. He can use worst case (everything at its worst limit) or RSS (adding statistically, with a friendlier result). When is RSS a responsible choice?",
          options: [
            "For a safety characteristic with few parts",
            "When the supplier proposes RSS in the quotation",
            "With centred, stable processes with a monitored Cpk",
            "When the result has to come out as small as possible",
          ],
          answer: "With centred, stable processes with a monitored Cpk",
          why: "RSS assumes the parts are centred and normally distributed. If that fails, the result is too optimistic.",
        },
        {
          q: "You add the tolerances of four equal parts statistically (RSS). Because processes are rarely exactly centred, you multiply the result by 1.5. Where does it then sit, compared with RSS and with everything at its worst limit?",
          options: [
            "Between the RSS result and the worst-case result",
            "Below the RSS result, since the factor corrects for centring",
            "Above the worst-case result, to be extra safe",
            "At the worst-case result",
          ],
          answer: "Between the RSS result and the worst-case result",
          why: "The factor widens the RSS result but stays under worst case: four parts of ±0.1 mm give ±0.2 mm by RSS, ±0.3 mm corrected and ±0.4 mm by worst case.",
        },
        {
          q: "You add up the sizes of parts in a row to see how much play is left, a tolerance stack-up. What often goes wrong in this? Select all that apply.",
          kind: "all",
          options: [
            "Leaving a dimension out of the chain, such as the thickness of a gasket",
            "Using worst case for a safety characteristic",
            "Counting a dimension in the wrong direction",
            "Asking for the supplier’s Cpk",
            "Using RSS with parts that sit structurally near the upper limit",
            "Leaving the play in a bearing out of the chain",
          ],
          answers: [
            "Leaving a dimension out of the chain, such as the thickness of a gasket",
            "Counting a dimension in the wrong direction",
            "Using RSS with parts that sit structurally near the upper limit",
            "Leaving the play in a bearing out of the chain",
          ],
          why: "A forgotten dimension, a wrong sign and RSS with off-centre parts are the known mistakes. Worst case for safety and asking for the Cpk are good habits.",
        },
        {
          q: "Two bearings and a spacer sit in a motor housing. At least 0.2 mm of play must remain. With a looser housing of ±0.30 mm, worst case gives at least 0.05 mm and statistical adding (RSS) about 0.19 mm. What do you conclude?",
          options: [
            "Fine: RSS comes close to the 0.2 mm of play and that is enough",
            "Fine: worst case does not count here",
            "Fine, once the correction factor is put on RSS",
            "Reject: with worst case and with RSS the requirement is not met",
          ],
          answer: "Reject: with worst case and with RSS the requirement is not met",
          why: "Neither method reaches 0.2 mm, and the 1.5 factor widens the RSS spread, so the play gets even smaller. The housing must be tighter or the requirement lower.",
        },
      ],
      practice: [
        {
          q: "You work out how much play is left when parts sit in a row. What does each of these terms mean?",
          kind: "match",
          pairs: [
            ["Dimension chain", "The row of dimensions from surface to surface around the gap"],
            ["Closing dimension", "The gap or overlap at the end of the chain"],
            ["Worst case", "All tolerances at their worst limit at once"],
            ["RSS", "The root of the sum of the squares"],
          ],
          why: "The chain runs from surface to surface, the closing dimension sits at the end, and worst case and RSS are two ways of combining the tolerances.",
        },
      ],
      situation: {
        scene: "You are at a machine builder in a meeting about a cost-reduction project. The buyer proposes opening the tolerances on ten milled parts in one assembly from ±0.05 to ±0.1 mm, “because the RSS says it fits”. A gap in that assembly is visible to the customer.",
        ask: "What do you ask before the project goes ahead?",
        model: "What is the requirement on that gap, and what does the dimension chain look like: are there dimensions without their own tolerance, such as a gasket? What Cpk is the RSS based on, and are the suppliers really centred now? Was a correction factor such as 1.5 used? And can we measure a trial batch before we change the drawings?",
        rubric: [
          "Asks about the requirement on the closing dimension and whether the chain is complete",
          "Asks what Cpk and assumptions the RSS is based on",
          "Proposes a check (correction factor, trial batch) before drawings change",
        ],
      },
      sayIt: "Explain to a buyer in 60 seconds the difference between worst case and RSS, and when you may use RSS.",
      terms: [
        {
          term: "Tolerance stack-up",
          def: "Calculating what the tolerances of individual parts do together in an assembly.",
        },
        {
          term: "Dimension chain",
          def: "The row of dimensions from surface to surface around the gap or overlap you want to know.",
        },
        {
          term: "Closing dimension",
          def: "The gap or overlap at the end of the dimension chain, such as an axial play.",
        },
        {
          term: "Worst case",
          def: "Adding all tolerances as if every part sits at its worst limit at the same time.",
        },
        {
          term: "RSS",
          def: "Root sum of squares: the square root of the sum of the squared tolerances; assumes centred processes.",
        },
      ],
    },
    {
      id: "eng.quality.variation",
      gist: "Common causes give stable variation that only changes with the system; you track down special causes, and adjusting on noise increases variation.",
      film: "eng.quality.variation",
      title: "Variation: common and special cause",
      pre: [
        {
          q: "Two machines make a 10 ±0.05 mm part. Both average exactly 10.00 mm. Which makes more scrap?",
          options: [
            "Neither, the average is on target",
            "The newest one",
            "The one with the larger spread",
            "The faster one",
          ],
          answer: "The one with the larger spread",
          why: "With the same average, a wider spread pushes more parts past the limits.",
        },
      ],
      parts: [
        {
          id: "meansd",
          title: "Mean and standard deviation",
          teach: [
            "No two parts are identical, even from the same machine a minute apart. Engineers describe that variation with two numbers.\n\nThe mean is the average: where the process is centred. The standard deviation (σ, the Greek letter sigma) is the typical distance of a part from the mean: how wide the process spreads. Small σ, parts close together; big σ, parts all over the place.",
          ],
          why: [
            "No process makes two identical parts. With the mean and the standard deviation you describe where the process sits and how widely it spreads, without naming every part.",
          ],
          simpler: [
            "Think of the darts you throw at the dartboard. The centre of all the darts shows where you aim, the width of the cloud shows how wildly you throw. Many darts together say more than each dart alone.",
          ],
          ask: ["r0"],
        },
        {
          id: "bell",
          title: "The bell curve",
          teach: [
            "Many measurements follow a normal distribution: the bell curve, with most parts near the mean and fewer further out. Then about 68% of parts fall within ±1σ of the mean, 95% within ±2σ and 99.7% within ±3σ.\n\nA mean of 10.00 mm with σ 0.01 puts nearly every part between 9.97 and 10.03. Real data is not always a neat bell: tool wear gives a slope, two machines mixed give two humps.",
          ],
          why: [
            "Many small influences that partly cancel usually give a bell shape: most parts fall near the middle, few far away. That is why distances in σ come with fixed percentages.",
          ],
          simpler: [
            "Think of the height of the people at the market. Most are near the average, very short and very tall people you rarely see. Part sizes fall that way too: many in the middle, few at the edges.",
          ],
          ask: ["r1", "c0"],
        },
        {
          id: "common",
          title: "Common causes",
          teach: [
            "Common cause variation comes from many small sources that are always there: material, temperature, spindle play (tiny looseness in the rotating shaft), operator technique. It gives a stable, predictable spread.\n\nYou only reduce it by changing the system: a better machine, fixture (the device that holds the part) or method. That is a management decision, not something the operator can fix at the machine.",
          ],
          why: [
            "Common variation comes from influences that belong to the system: material, temperature, play. As long as you do not tackle those, the spread stays the same, however well the operator works.",
          ],
          simpler: [
            "Think of the toaster, where the bread comes out slightly darker or lighter because of small differences in the bread and the setting. To shrink that scatter you need better equipment, not more attention at every slice.",
          ],
          ask: ["r4"],
        },
        {
          id: "special",
          title: "Special causes",
          teach: [
            "Special cause variation comes from a specific event: a broken tool, a new coil of steel, a cold machine on Monday morning, a new operator. It shows as a jump, a trend or an outlier (one point far from the rest). You find it, fix it and stop it coming back.\n\nW. Edwards Deming, the American quality pioneer, argued that most problems belong to the system, not to people; the share is often put at 85 to 94%.",
          ],
          why: [
            "A special cause is a concrete event that moves the process. Because it can be pointed at, you can find and remove it, unlike the background noise of common causes.",
          ],
          simpler: [
            "Think of the kettle that suddenly takes much longer to boil. That is not chance but limescale. Such a clear cause gives a jump in behaviour, and that you can track down and fix.",
          ],
          ask: ["r3"],
        },
        {
          id: "tamper",
          title: "Chasing noise",
          teach: [
            "Treating common cause as special makes things worse. An operator who adjusts the offset (the correction value in the machine program) after every part, chasing normal noise, increases the spread by about 40%: that is called tampering.\n\nSo the first question is always: did something change, or is this just how wide the process is?",
          ],
          why: [
            "Every adjustment based on the last measurement adds the noise of that measurement to the process. The noise sources pile up, and the spread grows.",
          ],
          simpler: [
            "Think of the shower tap that you adjust constantly because the water feels briefly warmer or colder. You chase the fluctuations and the water gets more restless. Leave the tap alone unless the temperature really changes for good.",
          ],
          film: true,
          ask: ["r2"],
        },
        {
          id: "monday",
          title: "Example: Monday morning",
          example: {
            kind: "worked",
            text: "A lathe (a machine that spins the part against a cutting tool) makes Ø20 ±0.05 shafts. 25 parts on Thursday: mean 20.003, σ 0.008. Three sigma is 0.024, so nearly all parts lie between 19.979 and 20.027: well inside 19.95 to 20.05. That is common cause; leave the machine alone.\n\nMonday 06:00, the first 10 parts average 20.025, then drift back to 20.005 by 07:00. That jump is special cause: the machine is cold after the weekend and its parts move as it warms up. The fix is a 20-minute warm-up program, not adjusting offsets every hour.",
          },
          ask: ["r5"],
        },
      ],
      said: "What engineers say: “That’s just the normal spread, don’t touch it. But that jump on Monday morning, that’s something. What changed?”",
      recall: [
        {
          q: "An operator says the process averages 10.00 mm with a σ of 0.01 mm. What does that σ tell you about the process?",
          options: [
            "The typical distance of a part from the mean",
            "The number of parts that fall outside the spec limits",
            "How far the mean is from the nominal size",
            "How many parts the process makes per minute",
          ],
          answer: "The typical distance of a part from the mean",
          why: "σ says how widely the process spreads around the mean. The mean itself says where the process sits; σ says nothing about the limits on the drawing.",
        },
        {
          q: "A process follows a normal distribution. About what share of the parts then falls within ±3σ of the mean?",
          hint: 'Draw the bell curve and mark 1, 2 and 3 sigma. How much of the tails do you still see beyond the outermost mark?',
          options: ["About 68%", "About 95%", "About 99.7%", "About 50%"],
          answer: "About 99.7%",
          why: "68% falls within 1σ, 95% within 2σ and 99.7% within 3σ. The wider the band, the more parts fall inside.",
        },
        {
          q: "A stable process is running. An operator adjusts the tool offset after every part, based on the last measurement. What happens?",
          options: [
            "The spread gets bigger",
            "The spread gets smaller",
            "The process stays the same",
            "The mean shifts, the spread does not",
          ],
          answer: "The spread gets bigger",
          why: "Reacting to common noise adds spread: tampering.",
        },
        {
          q: "Every size coming out of a process varies a little. You separate common causes from special causes. Which of these is a special cause?",
          options: [
            "Small temperature swings over the day",
            "Normal play in the spindle bearings",
            "A new coil from another steel supplier",
            "The usual difference between parts in one batch",
          ],
          answer: "A new coil from another steel supplier",
          why: "It is a concrete, identifiable event that shifts the process.",
        },
        {
          q: "Which sources of variation are common causes? Select all that apply.",
          kind: "all",
          options: [
            "Small swings in temperature",
            "A broken cutting tool",
            "A new coil of steel from another supplier",
            "A cold machine on Monday morning",
            "Play in the spindle",
          ],
          answers: ["Small swings in temperature", "Play in the spindle"],
          why: "Temperature swings and play are always there and belong to the system. A broken tool, a new coil and a cold machine are concrete events.",
        },
        {
          q: "On Tuesday the average of the shafts suddenly jumps up, just after a new coil of steel has arrived. What is the best reaction?",
          kind: "best",
          options: [
            "Adjust the offset toward the new average",
            "Treat the jump as ordinary scatter and carry on",
            "Accept the new average as normal",
            "Look for what has changed, and fix or prevent it",
          ],
          answer: "Look for what has changed, and fix or prevent it",
          close: "Adjust the offset toward the new average",
          why: "The jump came just after the new coil of steel, so there is a cause you can point at. You track it down, or it will come back. Adjusting without knowing why can increase the spread. It is right, though, when you know the cause and it stays, for instance because this steel is here to stay.",
        },
      ],
      practice: [
        {
          q: "An engineer explains how the sizes coming out of a machine are spread. What does he mean by each of these words?",
          kind: "match",
          pairs: [
            ["Mean", "Where the process sits"],
            ["Standard deviation", "How widely the process spreads"],
            ["Normal distribution", "The bell shape with most parts in the middle"],
            ["Tampering", "Chasing noise, so the spread grows"],
          ],
          why: "The mean is the place, σ the width, the normal distribution the shape and tampering the mistake of chasing noise.",
        },
      ],
      situation: {
        scene: "You’re at a sheet metal plant. Scrap on one press brake (a machine that bends sheet metal) went from 1% to 4% over two weeks. The operator says: “It’s just normal variation, the material is never the same.”",
        ask: "What do you ask to tell special cause from common cause?",
        model: "Did the scrap jump at a specific moment, or has it been creeping up? What changed around then: a new material batch, tooling, operator, program? If we plot the bend angle per hour for the last two weeks, we’ll see whether it’s a shift or just wider spread, and that decides whether we hunt for an event or change the process.",
        rubric: [
          "Asks when it changed: a jump or a gradual drift",
          "Asks what changed in material, tooling, people or program",
          "Proposes plotting the data over time to separate the two",
        ],
      },
      sayIt: "Explain to a team leader in 60 seconds the difference between common and special cause, and why adjusting after every part is a bad idea.",
      terms: [
        {
          term: "Mean",
          def: "The average value: where the process is centred.",
        },
        {
          term: "Standard deviation",
          def: "σ (sigma): how wide the process spreads around the mean.",
        },
        {
          term: "Normal distribution",
          def: "The bell curve: 68% within ±1σ, 95% within ±2σ, 99.7% within ±3σ.",
        },
        {
          term: "Common cause",
          def: "Variation from many small sources always present; change the system to reduce it.",
        },
        {
          term: "Special cause",
          def: "Variation from a specific event; find it and remove it.",
        },
        {
          term: "Tampering",
          def: "Adjusting a stable process after every part; it makes the spread wider.",
        },
      ],
    },
    {
      id: "eng.quality.capability",
      gist: "Cp compares spread with tolerance, Cpk also counts centring; 1.33 is a common minimum for running production.",
      film: "eng.quality.capability",
      figure: "eng.quality.capability",
      title: "Capability: Cp and Cpk",
      pre: [
        {
          q: "A perfectly centred process has Cpk = 1.0 (a score for how well the spread fits inside the tolerance; higher is better). Roughly how many parts per million fall outside the spec?",
          options: ["About 3", "About 60", "About 27,000", "About 2,700"],
          answer: "About 2,700",
          why: "Cpk 1.0 means the spec limits sit at ±3σ, so 0.3% of parts fall outside: 2,700 ppm.",
        },
      ],
      parts: [
        {
          id: "cp",
          title: "Cp: does the spread fit?",
          teach: [
            "Capability says whether a process can stay inside the tolerance: it compares the spread of the process with the width of the tolerance.\n\nCp = tolerance width / 6σ, because ±3σ, six sigma wide, holds 99.7% of parts. With a tolerance of 0.10 mm and σ of 0.0125 mm, 6σ is 0.075, so Cp = 1.33: the spread uses three quarters of the tolerance. Cp only says whether the process would fit if it were perfectly centred.",
          ],
          why: [
            "Cp puts the width of the process next to the width of the tolerance. If the wide spread fits comfortably in the band, the process can stay within the limits, provided it is centred.",
          ],
          simpler: [
            "Think of the car and the parking space. If the car is narrower than the space, it fits in principle. Cp compares the width of the car with that of the space, and does not yet say whether you are parked in the middle.",
          ],
          ask: ["r0"],
        },
        {
          id: "cpk",
          title: "Cpk: the centre counts too",
          teach: [
            "Cpk adds the centring: the distance from the mean to the nearest spec limit, divided by 3σ.\n\nMove that same process 0.025 mm towards the upper limit and it has 0.025 mm left to the limit: Cpk = 0.025 / 0.0375 = 0.67. Cp is still 1.33, but now it makes scrap. Cpk is never higher than Cp; the two are equal only when the process is centred.",
          ],
          why: [
            "A process that rubs against one limit makes scrap there, even when the spread is small. Cpk therefore looks at the smallest room to a limit, the place where it goes wrong.",
          ],
          simpler: [
            "Think of the boat in the lock. The boat is narrower than the lock, but lies against the wall on the left. Then the hull scrapes, however much room there is on the right. The room on the tight side counts.",
          ],
          film: true,
          ask: ["r1"],
        },
        {
          id: "targets",
          title: "Targets: 1.33 and 1.67",
          teach: [
            "Targets: 1.33 is a common minimum for running production (your customer may set a different requirement). Centred, that puts the limits at ±4σ: about 63 ppm (parts per million) outside. 1.67 (±5σ, under 1 ppm) is often asked for new processes and safety characteristics.\n\nCpk 1.0 is about 2,700 ppm. Below 1.0 you make scrap every day and usually need 100% inspection.",
          ],
          why: [
            "The more sigmas fit between the centre and the limit, the smaller the piece of the bell that falls outside. That is why every Cpk comes with a fixed number of rejects per million.",
          ],
          simpler: [
            "Think of the dike along the river. The higher the dike above the usual water level, the rarer the flood. A higher Cpk is such a higher dike: it goes wrong far less often.",
          ],
          ask: ["r3", "c0"],
        },
        {
          id: "ppk",
          title: "Ppk: over days",
          teach: [
            "Cp and Cpk use the short-term spread: within small groups of parts made one after another. Ppk uses the overall spread of all parts measured, including drift between hours and days. Customers ask for it in launch studies, often Ppk of at least 1.67.\n\nIf Ppk is much lower than Cpk, the process wanders over time. And none of these numbers says anything unless the process was stable while you measured.",
          ],
          why: [
            "Within a small group of parts the spread is small, because everything was made under the same conditions. Over days drift, changeovers and wear come in, so the total spread is larger.",
          ],
          simpler: [
            "Think of the temperature in the living room. Within the hour it stays almost the same. Over the whole winter it goes up and down with the weather and the heating habits. The short and the long spread therefore differ.",
          ],
          ask: ["r4"],
        },
        {
          id: "reading",
          title: "Reading the difference",
          teach: [
            "The gap between Cp and Cpk tells you the fix. Cp high and Cpk low: centre the process, often one offset. Both low: reduce the spread, which means fixture, machine or method, and costs real money.\n\nStatisticians warn that a Cpk from 30 parts has a wide margin of error. Customers typically want at least 50 parts for a machine study and about 100 or more, in 25 subgroups, for a process study. Sharp question: “How many parts, over how many days?”",
          ],
          why: [
            "Cp and Cpk together show which problem you have: too wide or too off-centre. An off-centre process you correct with an offset, a too wide process needs another machine, fixture or method.",
          ],
          simpler: [
            "Think of the wardrobe in the bedroom alcove. If the wardrobe is too wide, you have to buy a smaller wardrobe. If it stands too crooked in the alcove, you slide it over and it fits. Too wide and too crooked call for different fixes.",
          ],
          ask: ["r2"],
        },
        {
          id: "bore",
          title: "Example: the Ø30 bore",
          example: {
            kind: "worked",
            text: "A bore is Ø30 +0.04/0: limits 30.000 and 30.040, tolerance 0.040. Fifty parts give a mean of 30.026 and σ of 0.004, so 3σ = 0.012 and 6σ = 0.024. Cp = 0.040 / 0.024 = 1.67: the spread is fine.\n\nCpk = (30.040 − 30.026) / 0.012 = 1.17: not capable against a target of 1.33, because the mean sits too close to the top. A tool offset of −0.006 moves the mean to 30.020: Cpk = 0.020 / 0.012 = 1.67. One offset, no investment.",
          },
          ask: ["r5"],
        },
      ],
      said: "What engineers say: “Cp is 1.67 but Cpk is 1.17, so it’s not the spread, it’s off-centre. Shift the offset and we’re there.”",
      recall: [
        {
          q: "A process has a Cp of 0.8. Which statement is right?",
          options: [
            "It is capable, because a Cp below 1 means the spread is narrower than the tolerance",
            "Its spread is wider than the tolerance, even if perfectly centred",
            "The spread fits the tolerance, but the mean sits too far off-centre",
            "It is fine as long as the mean sits right on the nominal value",
          ],
          answer: "Its spread is wider than the tolerance, even if perfectly centred",
          hint: "Cp compares the spread of the process with the width of the tolerance. What does a value below 1 say about which is wider?",
          why: "Cp is the tolerance width divided by 6σ. Below 1.0 the 6σ spread is wider than the tolerance, so parts fall outside the limits even when the process is perfectly centred. Being off-centre is what Cpk adds.",
        },
        {
          q: "A process sits close to the upper limit of the tolerance. Which distance does Cpk use to judge that?",
          options: [
            "From the mean to the nearest spec limit, divided by 3σ",
            "The width of the tolerance, divided by 6σ",
            "From the mean to the nominal size, divided by σ",
            "From the lower limit to the upper limit, divided by the mean",
          ],
          answer: "From the mean to the nearest spec limit, divided by 3σ",
          why: "Cpk counts the centring: the smallest distance from the mean to a spec limit, divided by 3σ. The tolerance width over 6σ is Cp.",
        },
        {
          q: "A process has a Cp of 1.8 and a Cpk of 0.9. What do you do first?",
          hint: 'Compare the two numbers: the spread would fit easily, yet the actual result is low. What is causing that?',
          options: [
            "Buy a more accurate machine",
            "Centre the process",
            "Widen the tolerance",
            "Introduce 100% inspection and leave it at that",
          ],
          answer: "Centre the process",
          why: "The spread fits comfortably; the mean just sits too close to a limit.",
        },
        {
          q: "A customer asks for a minimum Cpk for running production. Which value is usual for that?",
          options: ["0.67", "1.00", "1.33", "3.00"],
          answer: "1.33",
          why: "1.33 is a common minimum; 1.67 is often asked for new processes and safety characteristics.",
        },
        {
          q: "Cpk and Ppk are two scores for how well a process stays within tolerance; each measures the spread differently. A supplier reports a Cpk of 1.6 and a Ppk of 1.0. What does that gap tell you?",
          options: [
            "The mean sits off the nominal size on the drawing",
            "The process wanders over hours and days",
            "The tolerance is drawn too tight",
            "Cp must then be low as well",
          ],
          answer: "The process wanders over hours and days",
          why: "Cpk uses the short-term spread, Ppk the total. If Ppk is far lower, the extra spread comes from drift over time.",
        },
        {
          q: "A supplier gives two scores for how well his sizes fit within tolerance: Cp and Cpk. What is true about those scores? Select all that apply.",
          kind: "all",
          options: [
            "Cpk is lower than or equal to Cp",
            "Cp counts the centring of the process",
            "For a centred process Cp and Cpk are equal",
            "Cpk uses the distance to the nominal size",
            "Cp says whether the spread would fit in the tolerance",
          ],
          answers: [
            "Cpk is lower than or equal to Cp",
            "For a centred process Cp and Cpk are equal",
            "Cp says whether the spread would fit in the tolerance",
          ],
          why: "Cp looks at width only, Cpk also counts centring, so Cpk is never higher and equal for a centred process. Cpk measures to the nearest spec limit, not to the nominal size.",
        },
      ],
      practice: [
        {
          q: "Put these Cpk values in order from most to least rejects per million, for a centred process.",
          kind: "order",
          items: ["Cpk 1.0", "Cpk 1.33", "Cpk 1.67"],
          why: "Cpk 1.0 gives about 2,700 ppm, 1.33 about 63 ppm and 1.67 less than 1 ppm.",
        },
      ],
      situation: {
        scene: "You’re at a supplier quality meeting at an automotive client. The supplier presents a Cpk of 1.52 on a safety-critical diameter and says: “So we’re capable, case closed.”",
        ask: "What do you ask before you accept that number?",
        model: "Over how many parts and how many days was that measured? Was the process stable in that period, and can we see the control chart (the measurements plotted over time)? A Cpk from 30 parts on one good morning says little. And has anyone checked the gauge itself (a gauge R&R study), because measurement noise ends up in that σ too?",
        rubric: [
          "Asks for sample size and the period of measurement",
          "Asks whether the process was stable (control chart) during the study",
          "Asks whether the measurement system was checked",
        ],
      },
      sayIt: "Explain to a production manager in 60 seconds what Cp and Cpk mean and why a high Cp with a low Cpk is good news.",
      terms: [
        {
          term: "Capability",
          def: "Whether a process can stay inside the tolerance; expressed as Cp, Cpk or Ppk.",
        },
        {
          term: "Cp",
          def: "Tolerance width divided by 6σ: could the spread fit if centred?",
        },
        {
          term: "Cpk",
          def: "Distance from mean to the nearest limit divided by 3σ: does it fit where it is?",
        },
        {
          term: "Ppk",
          def: "Like Cpk, but using the overall spread of all measured parts; asked in launch studies.",
        },
        {
          term: "ppm",
          def: "Parts per million: defects out of every million parts.",
        },
      ],
    },
    {
      id: "eng.quality.capstudy",
      gist: "A machine study (Cmk) measures at least 50 parts in a row, a process study runs over days; first check the gauge and the stability.",
      title: "Setting up and reading a capability study",
      pre: [
        {
          q: "A supplier shows a Cpk of 1.40 from 25 parts, measured in one morning. How strong is that evidence that the process meets the 1.33 requirement?",
          options: [
            "Strong: 1.40 is clearly above the 1.33 requirement",
            "Weak: the margin of error with 25 parts is large",
            "Strong, because the 25 parts were in spec",
            "That depends on the supplier of the parts",
          ],
          answer: "Weak: the margin of error with 25 parts is large",
          why: "A Cpk from 25 parts is an estimate with a wide band; the true value may be well below 1.33. And one morning doesn’t show the drift over days.",
        },
      ],
      parts: [
        {
          id: "kinds",
          title: "Machine study and process study",
          teach: [
            "A capability study is a small measuring campaign, in two kinds. A machine study measures about 50 parts made one after another, with one operator, one batch of material and one tool: what can the machine itself do? It gives the Cmk (machine capability index), for which automotive customers often ask 1.67 or more.\n\nA process study measures over days or weeks, with all the normal changes: shifts, batches, tool changes. It gives Cpk and Ppk, with 1.33 as the usual minimum.",
          ],
          why: [
            "Whoever keeps everything constant sees what the machine alone can do. Whoever lets the normal changes in sees what the customer gets in practice. Those two outcomes do not belong mixed together.",
          ],
          simpler: [
            "Think of the new bicycle that you test on a quiet, flat path. That shows what the bicycle itself can do. Only when you ride to work for months, in rain and wind, do you notice what daily practice makes of it.",
          ],
          ask: ["r0"],
        },
        {
          id: "order",
          title: "The order of the study",
          teach: [
            "The order: first check the gauge (a gauge R&R: a study of how much spread the gauge itself adds), then measure the parts and record them in sequence, then a control chart: was the process stable? Only then calculate a Cpk. Also look at the histogram, a bar chart of how often each size occurs: one neat hump, or two?\n\nTwo humps often point to two machines, two mould cavities or two shifts mixed together. One Cpk over that mixture says little; split the data.",
          ],
          why: [
            "A Cpk only makes sense if the measurement is sound and the process is stable. That is why you check the gauge and the stability before you work out a number that steers every other conversation.",
          ],
          simpler: [
            "Think of painting the wall. You tape off the edges, check the colour on the colour card and look at the weather. Only then do you roll. Turn the order around, and the paint ends up on the skirting board.",
          ],
          ask: ["r1"],
        },
        {
          id: "interval",
          title: "How sure is a Cpk?",
          teach: [
            "A Cpk from a sample is an estimate with a confidence interval: the band in which the true value probably lies. With a common approximation formula (described in the NIST e-Handbook of Statistical Methods), a measured Cpk of 1.33 from 30 parts has a 95% interval whose lower end is about 1.0. With 125 parts that lower end is around 1.16.\n\nThat is why customers ask for more parts, or a higher Cpk when there are few parts.",
          ],
          why: [
            "A sample is only part of the process, so the Cpk from it is an estimate. With more parts the estimate comes closer to the true value and the band of doubt gets narrower.",
          ],
          simpler: [
            "Think of the star rating of the restaurant on the travel app. With few votes the score can be far from reality. With many votes the score becomes more reliable, although it stays an estimate.",
          ],
          ask: ["r2"],
        },
        {
          id: "plan",
          title: "Planning for splitting and numbers",
          teach: [
            "Plan the study so you can split the data later. Record every reading in production order, with date and time, machine, mould cavity, shift, operator and material lot. Without those labels you can’t find out where a second hump comes from.\n\nHow many: at least 50 consecutive parts for a machine study. For a process study at least 100 readings in 25 or more subgroups (small groups of parts made one after another), spread over several days, as the AIAG PPAP manual asks.",
          ],
          why: [
            "Labels with every reading record what changed. Without those labels you cannot pull a mix of machines or shifts apart afterwards, and you have to repeat the study.",
          ],
          simpler: [
            "Think of the holiday photos on the phone. Without date and place you no longer know later which photo belongs to which day. With the labels you can still sort everything, even if you open the album only months later.",
          ],
          ask: ["r3"],
        },
        {
          id: "read",
          title: "Reading the outcome",
          teach: [
            "Read the result as a comparison. Cmk high, Ppk low: the machine is fine; the extra spread comes from what changes between hours and days, such as lots, tool changes and shifts. Both low: look at the machine or fixture itself.\n\nWith a one-sided specification, such as flatness at most 0.05 mm, you calculate Cpk to that one limit only. Such data are often skewed, and then the usual normal distribution fits badly: ask a statistician which distribution fits. Sharp question: “Over how many days, and was it stable?”",
          ],
          why: [
            "Cmk and Ppk side by side show where the cause lies. If the machine is good but the longer study is poor, the spread comes from what changes between hours and days.",
          ],
          simpler: [
            "Think of the printer that works fine in the test room but regularly jams in the busy department. The device is not bad, the paper and the rush change. Look for what changes between the test room and the department.",
          ],
          ask: ["r4", "c0"],
        },
        {
          id: "lathe",
          title: "Example: the new lathe",
          example: {
            kind: "faded",
            text: "A new CNC lathe (a computer-controlled lathe) turns a shaft to Ø25 ±0.020 mm. The machine study of 50 consecutive parts gives a Cmk of 1.78: above the 1.67 the customer asks.\n\nThree weeks later comes the process study: 125 readings in 25 subgroups, over all shifts and four material lots. The mean sits a little closer to the upper limit and the overall spread is larger than in the machine study. The Ppk comes out at 0.93.",
            ask: "What does the difference between Cmk and Ppk tell you, and what do you do?",
            reveal: "A Ppk of 0.93 is well below 1.33.\n\nThe machine itself can do it; the extra spread comes from what changes over the weeks. Split the readings by shift, lot and tool change, and look at the control chart for jumps. A new machine would not help; a warm-up routine, a fixed offset after a tool change or a material agreement might.",
          },
          ask: ["r5"],
        },
      ],
      said: "What engineers say: “The machine study gives a Cmk of 1.78, but over three weeks the Ppk is 0.93. It’s not the machine, it’s what changes between shifts and lots. Split the data.”",
      recall: [
        {
          q: "A supplier measures 50 parts one after another, with one operator, one batch of material and one tool. What does that study mainly show?",
          options: [
            "Whether the gauge is good enough for the tolerance",
            "How the process runs over weeks, with the shifts",
            "What the machine itself can do with few changes",
            "How well the operator is trained for the machine",
          ],
          answer: "What the machine itself can do with few changes",
          why: "A machine study keeps everything except the machine constant and gives the Cmk.",
        },
        {
          q: "Put the steps of a capability study in the right order, from the start to the end of the study.",
          kind: "order",
          items: [
            "Check the gauge",
            "Measure the parts and record them in sequence",
            "Look on a control chart to see if the process was stable",
            "Calculate the Cpk",
          ],
          why: "The gauge first, then measuring and recording, then stability and only then the Cpk.",
        },
        {
          q: "A supplier reports a Cpk of 1.33 with a confidence interval: the band in which the true value probably lies. He then measures many more parts from the same machine and gets 1.33 again. What changes about that band?",
          options: [
            "The band stays the same because the Cpk stays the same",
            "The band gets wider because more noise enters the data",
            "The Cpk itself rises because the mean improves",
            "The band gets narrower and the lower end moves up",
          ],
          answer: "The band gets narrower and the lower end moves up",
          why: "With more parts the estimate becomes more accurate; the band around the Cpk shrinks. A small sample easily fools you. A brewer knew that: William Gosset of Guinness worked out in 1908 how careful you have to be with few measurements. He was not allowed to mention the brewery, so he published as “Student”.",
        },
        {
          q: "A customer asks for a process study for a new part. Which set-up of the study fits best?",
          hint: 'The word process asks for more than the machine. Which changes should the study get to see?',
          options: [
            "The parts from one morning, measured straight after one another",
            "At least 100 readings in 25 subgroups, spread over days",
            "50 parts with one operator, one batch and one tool",
            "The average of the last three months from the archive",
          ],
          answer: "At least 100 readings in 25 subgroups, spread over days",
          why: "A process study lets the normal changes in and takes days; the set-up of 50 parts in a row is the machine study.",
        },
        {
          q: "You study a machine twice: with parts made one after another (machine study) and with parts over several days (process study). Both results are low. Where do you look for the cause?",
          options: [
            "In the machine or the fixture itself",
            "In changing shifts and batches over the weeks",
            "In the lease of the machine",
            "In the training of the operator",
          ],
          answer: "In the machine or the fixture itself",
          why: "If even the constant machine study is low, it is the machine or fixture; changes are then not the main cause.",
        },
        {
          q: "A supplier proves a new press is capable with a machine study: a Cmk of 1.9 from 50 consecutive parts. What does that evidence not show yet?",
          options: [
            "What the press itself can do when conditions stay the same",
            "How the process behaves over weeks, with shifts and lots",
            "How close the mean sits to the nearest spec limit",
            "How many standard deviations fit between mean and limit",
          ],
          answer: "How the process behaves over weeks, with shifts and lots",
          why: "A machine study keeps conditions constant on purpose, so it shows the machine at its best. What changes between shifts, lots and tool changes only shows in a process study over days or weeks.",
        },
      ],
      practice: [
        {
          q: "A supplier wants to show with figures that his process is good enough. What does each of these terms mean?",
          kind: "match",
          pairs: [
            ["Cmk", "Cpk from consecutive parts under constant conditions"],
            ["Process study", "Study over days or weeks with all normal changes"],
            ["Confidence interval", "The band in which the true value probably lies"],
            ["One-sided specification", "A characteristic with only one limit"],
          ],
          why: "Each term has its own role: Cmk for the machine, the process study for practice, the interval for the uncertainty and the one-sided specification for one limit.",
        },
      ],
      situation: {
        scene: "You are supporting an injection moulder during the launch of a new product for an automotive customer. The mould has four cavities: four parts per shot. The quality engineer shows a Ppk of 1.45 over 125 parts, but the histogram has a shoulder on the right-hand side.",
        ask: "What do you ask?",
        model: "Are the 125 parts mixed across the four cavities? Can we split the data by cavity: maybe one cavity sits apart, and the real question is whether that cavity stays in spec. Over how many production days did the study run, was the control chart stable, and was the gauge checked with a gauge R&R?",
        rubric: [
          "Recognises the shoulder as a possible mixture of cavities",
          "Proposes splitting the data by cavity",
          "Asks about period, stability and the measurement system",
        ],
      },
      sayIt: "Explain to a project manager in 60 seconds why a Cpk from 30 parts in one morning says little, and what a good study needs.",
      terms: [
        {
          term: "Cmk",
          def: "Machine capability index: Cpk from about 50 consecutive parts under constant conditions.",
        },
        {
          term: "Process study",
          def: "A capability study over days or weeks, with all the normal changes; gives Cpk and Ppk.",
        },
        {
          term: "Confidence interval",
          def: "The band in which the true value probably lies; narrower with more parts.",
        },
        {
          term: "One-sided specification",
          def: "A characteristic with only one limit, such as flatness at most 0.05 mm; you calculate Cpk to that limit only.",
        },
      ],
    },
    {
      id: "eng.quality.sigma",
      gist: "Short term, sigma level is roughly 3 × Cpk; DPMO counts defects per million opportunities; 6σ = 3.4 DPMO assumes a 1.5σ shift.",
      title: "Sigma level, DPMO and rolled throughput yield",
      pre: [
        {
          q: "A process sits exactly in the middle, with each spec limit six standard deviations (sigma) away. You often hear: six sigma means 3.4 defects per million. Is that right here?",
          options: [
            "Yes, then it is simply 3.4 per million",
            "No, then it is about 2,700 per million",
            "No, then it is about 63 per million",
            "No, far fewer: the 3.4 assumes a shift",
          ],
          answer: "No, far fewer: the 3.4 assumes a shift",
          why: "Centred at ±6σ it is about 0.002 per million. The 3.4 comes from the assumption that the mean shifts 1.5σ in the long run, which puts the limit at 4.5σ.",
        },
      ],
      parts: [
        {
          id: "level",
          title: "The sigma level",
          teach: [
            "Six Sigma started around 1986 at Motorola, with engineer Bill Smith, and later grew big at GE. The sigma level says how many standard deviations fit between the process mean and the nearest spec limit. In the short term it is roughly 3 × Cpk.\n\nIn practice someone says “we’re at 4 sigma” and is talking about a defect rate. Then you need to know how he calculates, because there are two conventions.",
          ],
          why: [
            "The more standard deviations fit between the mean and the limit, the fewer parts fall outside. The sigma level expresses that room in one number, so you can only compare it if you know how it was calculated.",
          ],
          simpler: [
            "Think of the coffee cup that you carry down the corridor. The more room between the coffee level and the rim, the less you spill. The sigma level counts such room in steps of the usual wobble.",
          ],
          ask: ["r0"],
        },
        {
          id: "dpmo",
          title: "DPMO: defects per opportunity",
          teach: [
            "DPMO (defects per million opportunities) counts defects per chance of a defect, not per product. A circuit board with 500 solder joints has 500 opportunities per piece. 1,000 boards with 35 bad joints in total give 70 DPMO.\n\nUseful for comparing unlike products, but also easy to game: count more opportunities per product and your DPMO drops while nothing gets better.",
          ],
          why: [
            "A product with many chances for a defect quickly looks worse than a simple product. Counting per opportunity compares unequal products more fairly, but whoever adds opportunities makes the figure prettier without a better process.",
          ],
          simpler: [
            "Think of the typos in newsletters. A long letter has more words and so more chances for a mistake. Comparing fairly is done per word, not per letter. Count extra words and it looks better than it is.",
          ],
          ask: ["r1"],
        },
        {
          id: "shift",
          title: "The 1.5σ shift",
          teach: [
            "The 1.5σ shift: Motorola assumed that a process mean can drift by up to 1.5σ in the long run. A “6 sigma” process is then treated in the long run as 4.5σ from the limit: 3.4 DPMO. Without that assumption, a centred 6σ process gives about 0.002 ppm.\n\nThe usual table, with the shift included: 3σ is 66,807 DPMO, 4σ is 6,210, 5σ is 233, 6σ is 3.4.",
          ],
          why: [
            "In the long run the mean of a process drifts. Motorola therefore counted with a limit that comes closer, which is why six sigma in the table stands for far more defects than a centred process would give.",
          ],
          simpler: [
            "Think of the hot-air balloon that slowly drifts off course in the wind. Whoever expects the balloon to drift far plans a wider landing field. The assumption about the drifting decides how much room you allow.",
          ],
          ask: ["r2"],
        },
        {
          id: "debate",
          title: "What experts dispute",
          teach: [
            "What experts argue about: the 1.5 is an empirical figure, not a law of nature. Statistician Donald Wheeler criticises it: there is no sound basis for it: nothing guarantees that an unpredictable process drifts no more than 1.5σ. A stable process with a good control chart may drift much less, an uncontrolled one much more.\n\nIn practice: always ask whether a sigma level was calculated with or without the shift, and prefer measured ppm and Ppk.",
          ],
          why: [
            "The 1.5 comes from experience and not from proof. How much a process really drifts depends on how well it is watched, so a fixed number does not fit every process.",
          ],
          simpler: [
            "Think of the rule of thumb that rush hour starts at the end of the afternoon. On average that holds, but not every day and not on every road. A rule of thumb is handy, until you take the rule for a law of nature.",
          ],
          ask: ["r3"],
        },
        {
          id: "rty",
          title: "Rolled throughput yield and hidden factory",
          teach: [
            "For a whole line you look at yield. First pass yield (FPY) is the share of products that go through a step without repair or scrap. Rolled throughput yield (RTY) multiplies the FPY of all steps: 95%, 98% and 97% together give about 90%.\n\nThe difference is the hidden factory: the repair station that shows up in no final figure, because a repaired product simply counts as good.",
          ],
          why: [
            "Every step that makes a product need repair removes that product from the first pass yield. Together all steps show a lower rolled throughput yield than the final figure, because repair counts as good there.",
          ],
          simpler: [
            "Think of the relay race in which every runner usually hands over the baton well. Still the baton regularly drops along the way, and together the team does not always cross the line cleanly. The final result hides the missed handovers.",
          ],
          ask: ["r4", "c0"],
        },
        {
          id: "line",
          title: "Example: the module line",
          example: {
            kind: "faded",
            text: "A line for electronic modules has four steps. FPY per step: soldering 96%, in-circuit test 92%, housing assembly 99%, final test 97%. The management report only shows the final test: “97% good”.\n\nThe rolled throughput yield of the whole line comes out at about 85%.",
            ask: "What does that rolled throughput yield say next to the 97% in the report, and where would you look first as a consultant?",
            reveal: "The report shows 97%, but of every 1,000 modules about 150 go to repair or scrap at least once.\n\nThe biggest leak is testing: 8 in 100 modules drop out there. Start there, with a Pareto chart of the fault codes; often part of them turn out to be solder defects that only show up at test.",
          },
          ask: ["r5"],
        },
      ],
      said: "What engineers say: “Is that four sigma with or without the one-and-a-half shift? And what’s the RTY? Because 97% at the end says nothing about what goes on in the repair corner.”",
      recall: [
        {
          q: "A manager asks what the sigma level of a line actually measures. Which answer fits best?",
          hint: 'Higher is better, and it is not a count of defects. What in the histogram shows that a line has room to spare?',
          options: [
            "The number of steps into which the process is divided",
            "The number of defects the process makes per million parts",
            "The number of standard deviations to the nearest spec limit",
            "The number of readings used to determine the standard deviation",
          ],
          answer: "The number of standard deviations to the nearest spec limit",
          why: "The sigma level counts how many standard deviations fit between the mean and the nearest limit.",
        },
        {
          q: "A department compares a simple product with few chances for defects and a complex product with many. Why is DPMO, a measure of defects, handy for that?",
          hint: 'The complex product has many more places per piece where something can go wrong. What makes the comparison fair?',
          options: [
            "DPMO shows which machine makes the defects",
            "DPMO counts the defects the customer sees",
            "DPMO divides the defects by the number of employees on the line",
            "Defects are counted per opportunity, so they compare fairly",
          ],
          answer: "Defects are counted per opportunity, so they compare fairly",
          why: "DPMO counts defects per million opportunities for a defect. That way a product with a hundred critical points compares fairly with one that has three. It says nothing about who or what causes the defects.",
        },
        {
          q: "Six sigma is often translated as 3.4 defects per million. Motorola assumed that the mean of a process moves. Over what term and how far?",
          options: [
            "In the long run up to 1.5σ",
            "In the short term up to 0.5σ",
            "Within a day up to 3σ",
            "With a centred process up to 6σ",
          ],
          answer: "In the long run up to 1.5σ",
          why: "The assumption is drift in the long run up to 1.5σ.",
        },
        {
          q: "Six sigma comes with the assumption that the mean of a process moves 1.5 sigma over time. A trainer calls that a law of nature. What do you say against it?",
          options: [
            "It is right, since Motorola measured it in the factories’ processes",
            "It is an empirical figure: stable processes drift less",
            "It is right for a process with many steps, but not with few steps",
            "The number is too small, it should be 3σ",
          ],
          answer: "It is an empirical figure: stable processes drift less",
          why: "The number is an assumption from experience. How well a process is controlled decides how much it drifts.",
        },
        {
          q: "At each step of a line, 92% to 99% of products are right first time, without repair. The rolled throughput yield looks at all steps together. Which statements about it are true? Select all that apply.",
          kind: "all",
          options: [
            "It is lower than the first pass yield of the separate steps",
            "A product that was repaired along the way still lowers it",
            "It equals the first pass yield of the last step",
            "It is the average of the first pass yield per step",
            "It makes the hidden factory visible",
          ],
          answers: [
            "It is lower than the first pass yield of the separate steps",
            "A product that was repaired along the way still lowers it",
            "It makes the hidden factory visible",
          ],
          why: "The rolled throughput yield multiplies all steps and is therefore lower than each step. It counts repair and so shows the hidden factory: repair work that appears in no final figure. It is not the last step and not an average.",
        },
        {
          q: "A factory reports 98% good at final inspection, while repair work happens daily at that inspection. What is the best first question?",
          options: [
            "How often the final inspection is done per day",
            "Whether the customer accepts 98% good",
            "What the first pass yield per step is, with repair",
            "How many inspectors work at the final inspection station",
          ],
          answer: "What the first pass yield per step is, with repair",
          why: "The repair is in no final figure. Looking per step shows where products drop out.",
        },
      ],
      practice: [
        {
          q: "A quality report about a production line uses these words. What does each one mean?",
          kind: "match",
          pairs: [
            ["Sigma level", "Number of standard deviations between mean and nearest limit"],
            ["DPMO", "Defects per million opportunities for a defect"],
            ["First pass yield", "Share of products that pass a step without repair"],
            ["Hidden factory", "Repair work that is visible in no final figure"],
          ],
          why: "The sigma level measures the room, DPMO counts defects per opportunity, FPY looks at one step and the hidden factory is the repair the final figure does not show.",
        },
      ],
      situation: {
        scene: "The managing director of a plastics processor proudly tells you his plant is “at 5 sigma”. You are doing a Lean scan there and see a repair corner at final inspection where three people work full time.",
        ask: "What do you ask to understand that number?",
        model: "How was that 5 sigma calculated: as DPMO with the 1.5σ shift, or from a Ppk? What counts as an opportunity? And does it come from final inspection or from every step? I’d like to see the FPY per step, including what happens in the repair corner. Those three people are a hidden factory that the final figure doesn’t show.",
        rubric: [
          "Asks how the sigma level was calculated (shift, what counts as an opportunity)",
          "Asks for FPY per step and the rolled throughput yield",
          "Names the repair corner as a hidden factory",
        ],
      },
      sayIt: "Explain to a managing director in 60 seconds why 97% good at the end of the line is not the same as rolled throughput yield.",
      terms: [
        {
          term: "Sigma level",
          def: "Number of standard deviations between the mean and the nearest limit; often converted to DPMO with a 1.5σ shift.",
        },
        {
          term: "DPMO",
          def: "Defects per million opportunities.",
        },
        {
          term: "1.5σ shift",
          def: "Motorola’s assumption that the mean drifts 1.5σ in the long run; disputed.",
        },
        {
          term: "First pass yield",
          def: "FPY: share of products that go through a step without repair or scrap.",
        },
        {
          term: "Rolled throughput yield",
          def: "RTY: the FPY of all steps multiplied together.",
        },
        {
          term: "Hidden factory",
          def: "The repair and rework that no final figure shows, because a repaired product counts as good.",
        },
      ],
    },
    {
      id: "eng.quality.datatools",
      gist: "Check sheet, histogram, Pareto and run chart show where defects occur and when; a monthly average hides everything, so look per day or shift.",
      title: "Seeing the data: check sheet, Pareto and run chart",
      pre: [
        {
          q: "A line has 200 rejected parts this month, spread over ten defect types. Where do you start?",
          options: [
            "With the defect type that happened most recently",
            "At the ten defect types at once, so it’s done quickly",
            "With the defect type that is easiest to fix",
            "With the few defect types causing most rejects",
          ],
          answer: "With the few defect types causing most rejects",
          why: "Usually a few defect types cause most of the rejects. That is where your time pays off most; a Pareto chart shows which ones they are.",
        },
      ],
      parts: [
        {
          id: "tally",
          title: "Check sheet",
          teach: [
            "Kaoru Ishikawa, a Japanese quality pioneer, named seven simple tools that he said could solve most quality problems. Three of them you use almost every week: the check sheet, the histogram and the Pareto chart.\n\nThe check sheet is the simplest: a form next to the machine on which the operator makes a tally mark for each defect he sees, and when. It only works if the defect types are clearly named in advance, otherwise everyone writes something different.",
          ],
          why: [
            "What you do not count you do not see. A check sheet captures the defects the moment they occur, with fixed names, so the tally marks of different people can be added up.",
          ],
          simpler: [
            "Think of the shopping list in the pantry where you keep track with tally marks of what has run out. It only works if everyone uses the same words: if a person writes milk and the next writes dairy, you cannot add anything up.",
          ],
          ask: ["r0"],
        },
        {
          id: "histogram",
          title: "Histogram",
          teach: [
            "The histogram is a bar chart of how often each value occurs: the measured sizes in classes of, say, 0.005 mm, with a bar per class. It shows the shape of the spread at a glance: one neat bell, skewed, or two humps.\n\nDraw the spec limits in. Does the hump sit in the middle with room on both sides, or does it rub against a limit?",
          ],
          why: [
            "An average squeezes all readings into a number and hides the shape. A histogram shows where the readings pile up, and so whether they sit together, lean to one side or fall apart in two groups.",
          ],
          simpler: [
            "Think of the jar of small change that you sort into piles per coin type. The height of the piles shows at once where most coins are and whether there are separate heaps.",
          ],
          ask: ["r1"],
        },
        {
          id: "pareto",
          title: "Pareto chart",
          teach: [
            "The Pareto chart puts the defect types in order from large to small, with a line for the cumulative percentage. Often a small number of causes gives most of the problems: the well-known 80/20 rule, which quality guru Joseph Juran named after economist Vilfredo Pareto.\n\nNote: 80/20 is a pattern, not a law; it can be 60/40. And count by cost if you can: lots of small scratches sometimes cost less than one customer complaint.",
          ],
          why: [
            "Problems are seldom spread evenly: few causes usually cause most of the damage. By ranking from large to small you point your limited time at what pays off most.",
          ],
          simpler: [
            "Think of the clear-out day in the garage. If nearly all the clutter comes from few boxes, you clear those boxes out and not each nail on its own. Ranking shows where the most gain is.",
          ],
          ask: ["r2", "c0"],
        },
        {
          id: "runchart",
          title: "Run chart",
          teach: [
            "The run chart plots a measurement over time, with the median as the centre line: the middle value, with as many points above as below. It is the forerunner of the control chart, one of Ishikawa’s seven, but without control limits.\n\nCommonly used rules, among others from the American IHI (Institute for Healthcare Improvement): 6 or more points in a row on one side of the median is a shift; 5 or more in a row going up or down is a trend. Other sources use slightly different counts.",
          ],
          why: [
            "Once readings are in time order you see patterns that vanish in a pile of numbers. The median as centre line makes runs on one side visible, without having to work out limits.",
          ],
          simpler: [
            "Think of the step counter on the phone that shows your steps every day. The line through the days shows whether you slowly walk less, or whether there is a jump after the move.",
          ],
          ask: ["r3", "r4"],
        },
        {
          id: "month",
          title: "Why time must be in it",
          teach: [
            "Why time has to be in it: a monthly average hides everything. A reject rate of about 3% a month can be 3% every day, or 1% on 27 days and 20% on three days. Those are two very different problems: the first lives in the system, the second in an event.\n\nSharp question for every monthly figure: “Can I see this by day, or by shift?”",
          ],
          why: [
            "An average over the month mixes calm and restless days into one figure. The same 3% can be a system problem or an event, and those call for a different approach.",
          ],
          simpler: [
            "Think of the average monthly temperature of the swimming pool. It can be lukewarm because the water was lukewarm every day, or because it was mostly cold and hot on some days. The average hides which explanation is true.",
          ],
          ask: ["r5"],
        },
        {
          id: "stamping",
          title: "Example: the stamping company",
          example: {
            kind: "worked",
            text: "At a stamping company (a company that punches sheet-metal parts), the operator tallies the rejects for a week: burr (a sharp edge) 62, dimension out of spec 25, scratch 14, wrong material 6, other 13. Total 120.\n\nIn the Pareto chart burr is 52% of all rejects, burr and dimension together 73%. That is where the team starts. The run chart of burr per day: Monday to Wednesday 7, 8 and 8, Thursday 18, Friday 21. On Wednesday evening the punch (the cutting tool in the press) was not sharpened, although the plan said it should be. Not a machine problem, but a maintenance agreement.",
          },
          ask: ["r6"],
        },
      ],
      said: "What engineers say: “First tally, then a Pareto. Burr is half of everything, and it peaks at the end of the week: when does that punch get sharpened?”",
      recall: [
        {
          q: "An operator tallies the rejects at the machine with tally marks. What belongs on the check sheet besides the defect type?",
          hint: 'Suppose you later want to find out what caused the rejects. What would you want to know besides the defect type?',
          options: [
            "When the defect occurred",
            "What the defect has cost",
            "How the defect is best solved",
            "Who caused the defect",
          ],
          answer: "When the defect occurred",
          why: "The check sheet counts which defect and when. The time makes a run chart possible later.",
        },
        {
          q: "What does a histogram show that an average does not?",
          hint: 'Two data sets can have the same average and still look very different. What differs between them?',
          options: [
            "The order in which the readings were taken",
            "The shape of the spread, like humps",
            "Which operator made the part",
            "The cause of the rejects",
          ],
          answer: "The shape of the spread, like humps",
          why: "A histogram shows the distribution. You do not see the order in time: for that you need a run chart.",
        },
        {
          q: "Put these defect types in the order of a Pareto chart, from large to small.",
          kind: "order",
          items: ["Scratch (36)", "Dent (20)", "Size out of spec (12)", "Wrong label (7)"],
          why: "The Pareto chart puts the defect types from large to small. Juran later admitted himself that he had picked the wrong name: Pareto had studied how wealth is spread, not quality faults. The name stuck anyway.",
        },
        {
          q: "A run chart shows 7 points in a row above the median. What does that say according to the usual rules?",
          options: [
            "The median was calculated wrongly",
            "The points in a row are just chance",
            "That says nothing, since there are no control limits on it",
            "The process has probably shifted",
          ],
          answer: "The process has probably shifted",
          why: "6 or more points on one side of the median is unlikely by chance; it points to a shift.",
        },
        {
          q: "Five days of rejects in pieces: 4, 9, 2, 7 and 5. What is the median?",
          options: ["5.4", "7", "5", "9"],
          answer: "5",
          why: "In order: 2, 4, 5, 7, 9; the middle one is 5. The average is 5.4, and that is something else.",
        },
        {
          q: "A monthly report shows 3% rejects for the whole plant. What is the best response?",
          options: [
            "Ask for the figures per day or per shift",
            "Ask everyone to pay more attention",
            "Compare the rejects in the next report with the month before",
            "Tighten the target for the whole plant",
          ],
          answer: "Ask for the figures per day or per shift",
          why: "A monthly average hides whether it is in the system or in an event. Per day or shift you see that.",
        },
        {
          q: "The rejects per day stay low for days and jump up halfway through the week and stay there. Where do you look for the cause?",
          options: [
            "In the check sheet, which was filled in wrongly",
            "In the system, since the average is fine",
            "In an event around that jump, such as a tool change",
            "In the median, which was calculated wrongly",
          ],
          answer: "In an event around that jump, such as a tool change",
          why: "A jump at a certain moment points to an event, not to the usual noise of the system.",
        },
      ],
      practice: [
        {
          q: "Match each tool to how it is drawn.",
          kind: "match",
          pairs: [
            ["Check sheet", "A form with a tally mark per defect"],
            ["Histogram", "Bars of how often each size occurs"],
            ["Pareto chart", "Defect types from large to small, with a cumulative line"],
            ["Run chart", "Readings in time order around the median"],
          ],
          why: "Each tool has its own picture: tally marks, bars per class, ranked defect types with a cumulative line, and readings over time.",
        },
      ],
      situation: {
        scene: "Your first week as a junior consultant at a metalworking company. The plant manager shows a monthly report: rejects 2.8%, target 2%. “Everyone has to pay more attention,” he says. There is no breakdown by defect type, day or shift.",
        ask: "What do you propose to start with?",
        model: "Can we put a simple check sheet at the biggest reject sources for two weeks, with fixed defect types, by shift and by day? Then we make a Pareto chart to see which two or three defects matter most, and a run chart by day to see whether it is constant or has peaks. Then we know whether it is an event or the system, instead of asking everyone to pay more attention.",
        rubric: [
          "Proposes collecting data first with fixed defect types (check sheet)",
          "Uses a Pareto chart to choose the biggest defect types",
          "Wants to see the pattern over time to separate event from system",
        ],
      },
      sayIt: "Explain to a team leader in 60 seconds how he uses a check sheet and a Pareto chart to choose which problem to tackle first.",
      terms: [
        {
          term: "Check sheet",
          def: "A form on which you tally which defect occurs when.",
        },
        {
          term: "Histogram",
          def: "Bar chart of how often each value occurs; shows the shape of the spread.",
        },
        {
          term: "Pareto chart",
          def: "Defect types from large to small, with a line for the cumulative percentage.",
        },
        {
          term: "Run chart",
          def: "Measurements over time with the median as centre line, without control limits.",
        },
        {
          term: "Median",
          def: "The middle value when you put everything in order.",
        },
      ],
    },
    {
      id: "eng.quality.spc",
      gist: "A control chart plots a measurement over time with ±3σ limits; these are not spec limits, and a chart without a reaction plan is wallpaper.",
      film: "eng.quality.spc",
      title: "Control charts (SPC)",
      pre: [
        {
          q: "An X-bar chart plots the average of a few parts measured every hour, with two control limits. Where do those control limits come from?",
          hint: 'A control limit has to say when something has changed. What do you compare a new point with then?',
          options: [
            "The control limits of another chart",
            "The customer’s requirements",
            "The machine manual",
            "The process’s own measured data",
          ],
          answer: "The process’s own measured data",
          why: "Control limits are ±3σ of what the process itself does: the voice of the process, not of the customer.",
        },
      ],
      parts: [
        {
          id: "chart",
          title: "The control chart",
          teach: [
            "SPC (statistical process control) is watching a process with simple statistics while it runs, so you see a change before it makes bad parts. Its main tool is the control chart: a measurement plotted over time, with a centre line and two control limits.\n\nWalter Shewhart invented it at Bell Labs in the 1920s. It still hangs on boards next to machines today.",
          ],
          why: [
            "Whoever follows a process while it runs sees a change coming before there is scrap. A centre line and limits turn a series of readings into a picture where you see at once what is normal and what is not.",
          ],
          simpler: [
            "Think of the heart-rate monitor on the watch that follows your run. The line through time and the usual band show that your heart rate is changing before you are out of breath. That way you step in before it goes wrong.",
          ],
          ask: ["r7"],
        },
        {
          id: "xbar",
          title: "X-bar/R chart",
          teach: [
            "The classic is the X-bar/R chart. Every hour you measure a subgroup, a small sample of say 5 parts made one after another, and plot their average (X-bar) and their range (R, largest minus smallest). X-bar shows whether the centre moves; R shows whether the spread changes.\n\nThe control limits sit at ±3σ of what is plotted: for X-bar, ±3σ of the averages, calculated from the process’s own data.",
          ],
          why: [
            "The average of a subgroup shows whether the centre moves, the range whether the spread changes. Two charts side by side therefore catch two kinds of change.",
          ],
          simpler: [
            "Think of the section speed check along the motorway. The average speed of the cars that passed says whether the traffic is moving up, the difference between fastest and slowest whether it drives calmly or erratically.",
          ],
          ask: ["r0", "r4"],
        },
        {
          id: "limits",
          title: "Control limits and spec limits",
          teach: [
            "Control limits are not spec limits. Spec limits are what the customer needs; control limits are what the process normally does.\n\nA point can be in control but out of spec (the process isn’t capable), or out of control but still in spec (something changed: act before it becomes scrap). Spec limits don’t belong on an X-bar chart, because averages spread less than single parts.",
          ],
          why: [
            "Spec limits come from the need of the customer, control limits from the behaviour of the process. So a point can lie inside the control limits and still outside spec, and the other way round.",
          ],
          simpler: [
            "Think of the fridge. The requirement for shelf life is on the packaging, but what the fridge normally does you only see if you keep track of the temperature. The requirement and the usual behaviour need not coincide.",
          ],
          ask: ["r1", "r3"],
        },
        {
          id: "rules",
          title: "Rules for a signal",
          teach: [
            "The rules that signal a special cause: one point outside a control limit; a run of 7 points in a row on one side of the centre line (some plants use 8 or 9); 6 or more points in a row steadily rising or falling; 2 out of 3 points beyond 2σ on the same side. At any of these, stop and look.\n\nThe trade-off: more rules catch more changes, but also give more false alarms.",
          ],
          why: [
            "By chance points do not make long runs on one side or in the same direction. Such a run therefore points to a cause, even if no point falls outside the limits.",
          ],
          simpler: [
            "Think of the flowers in the vase. No day stands out, but if they droop further day after day, you know the water is running out. Runs tell more than single points.",
          ],
          film: true,
          ask: ["r2"],
        },
        {
          id: "reaction",
          title: "The reaction plan",
          teach: [
            "The weak spot in most plants: the charts are filled in, but nobody reacts. Every chart needs a reaction plan: what the operator does when a rule fires, who to call, and what happens to the parts made since the last good check.\n\nA chart without reaction is wallpaper. Sharp question at the board: “When did this chart last make someone stop the machine?”",
          ],
          why: [
            "A signal only yields something if someone knows what to do. Without an agreement about action and about the parts since the good check, the chart stays a filling-in ritual.",
          ],
          simpler: [
            "Think of the smoke detector that beeps. Without an agreement about what you then do, the device hangs on the ceiling for nothing. Only with a plan for the alarm does the detector do its job.",
          ],
          ask: ["r5", "c0"],
        },
        {
          id: "shafts",
          title: "Example: the shafts",
          example: {
            kind: "worked",
            text: "Shafts Ø20 ±0.05, subgroups of 5 every hour. Grand mean (average of all subgroup averages) 20.000, average range 0.020. For n = 5 the table constant A2 is 0.577, so the limits are 20.000 ± 0.577 × 0.020: 19.9885 to 20.0115.\n\nFrom 10:00 to 16:00 the averages are 20.002, 20.004, 20.005, 20.006, 20.008, 20.009, 20.011. All inside the limits, all far inside spec, but seven rising in a row: a trend.\n\nTool wear. The operator changes the insert (the replaceable cutting tip) at 16:10, before a single part is out of spec.",
          },
          ask: ["r6"],
        },
      ],
      said: "What engineers say: “It’s still in spec, but that’s seven up in a row. That’s the insert going, change it now and we never make a bad part.”",
      recall: [
        {
          q: "A process becomes less steady and its spread grows. What happens to the control limits calculated from its own data?",
          options: [
            "They stay equal to the spec limits",
            "They stay where the customer put them",
            "They move further apart",
            "They move closer together",
          ],
          answer: "They move further apart",
          why: "Control limits are ±3σ of what the process itself does. A wider spread gives wider limits; they do not follow the customer’s wishes.",
        },
        {
          q: "A point falls outside the control limit, but the part is still within spec. What do you do?",
          options: [
            "Nothing, the part is good enough",
            "Look for the special cause now",
            "Widen the control limits",
            "Reject the parts from that subgroup",
          ],
          answer: "Look for the special cause now",
          why: "Something has changed in the process; finding it before parts go out of spec is exactly the point.",
        },
        {
          q: "Nine points in a row lie above the centre line, inside the control limits. What does that mean?",
          options: [
            "The chart is drawn wrongly",
            "That is just noise inside the limits",
            "The process is capable",
            "The process average has shifted",
          ],
          answer: "The process average has shifted",
          why: "A long run on one side is unlikely by chance; it points to a shift.",
        },
        {
          q: "Every hour an operator plots the average of five measured parts on a chart. Someone wants to add the limits the customer sets for a single part. Why is that a bad idea?",
          options: [
            "Averages of subgroups spread less than single parts",
            "Customers do not allow their limits on a chart",
            "Those limits lie in the same place as the control limits",
            "The customer’s limits are confidential",
          ],
          answer: "Averages of subgroups spread less than single parts",
          why: "The customer’s limits apply to single parts. An average can look fine while one of the five parts is outside those limits, and this chart does not show you that.",
        },
        {
          q: "Every hour parts are measured straight after one another. Which two figures do you plot per subgroup on an X-bar/R chart?",
          options: [
            "The number of parts and the percentage defective",
            "The highest and the lowest subgroup",
            "The average and the tolerance",
            "The average and the range",
          ],
          answer: "The average and the range",
          why: "X-bar is the average of the subgroup, R the range: largest minus smallest.",
        },
        {
          q: "What belongs in a reaction plan for a control chart? Select all that apply.",
          kind: "all",
          options: [
            "Who the operator calls when a rule fires",
            "The name of the supplier of the chart",
            "What the operator does when a rule fires",
            "Which picture hangs on the board",
            "What happens to parts since the good check",
          ],
          answers: [
            "Who the operator calls when a rule fires",
            "What the operator does when a rule fires",
            "What happens to parts since the good check",
          ],
          why: "A reaction plan says what the operator does, who to call and what happens to the parts since the last good check.",
        },
        {
          q: "Seven averages rise in a row, all inside the control limits and far inside spec. What is a good reaction?",
          options: [
            "Wait until a point falls outside the control limit, then act",
            "Widen the control limits",
            "Look for the cause of the trend before there is scrap",
            "Make the subgroup smaller",
          ],
          answer: "Look for the cause of the trend before there is scrap",
          why: "A trend points to a cause that continues, such as wear. Stepping in before there is scrap is the point of the chart.",
        },
        {
          q: "Why do you monitor a process with a control chart instead of inspecting the parts afterwards?",
          options: [
            "Inspecting afterwards is forbidden by law",
            "You see a change before it makes bad parts",
            "The chart replaces the tolerance on the drawing",
            "A chart makes the operator redundant",
          ],
          answer: "You see a change before it makes bad parts",
          why: "SPC follows the process while it runs, so you step in before scrap arises. The control chart started modestly: a memo of 16 May 1924, according to his boss only about a page long, a third of it a sketch of the chart. Many a steering pack is longer and delivers less.",
        },
      ],
      practice: [
        {
          q: "At the board where an operator plots his readings on a chart, you hear these words. What does each one mean?",
          kind: "match",
          pairs: [
            ["Control limits", "What the process normally does"],
            ["Spec limits", "What the customer needs"],
            ["Range (R)", "Largest minus smallest in the subgroup"],
            ["Reaction plan", "What you do and who you call at a signal"],
          ],
          why: "Control limits come from the process, spec limits from the customer, R from the subgroup and the reaction plan says what happens after a signal.",
        },
      ],
      situation: {
        scene: "You walk past the SPC board at an injection moulding client (a plant that presses molten plastic into moulds). The charts are neatly filled in.\n\nOn two of them, three points from this week sit outside the control limits. Nothing is written next to them.",
        ask: "What do you ask the team leader?",
        model: "What does the operator do when a point falls outside the limits, is there a reaction plan? Who looks at these charts, and when did someone last act on one? If the answer is nobody, we either make the reaction plan real or stop spending time filling them in.",
        rubric: [
          "Asks for the reaction plan",
          "Asks who reviews the charts and when someone last acted",
          "Names the choice: make it work or stop the ritual",
        ],
      },
      sayIt: "Explain to an operator in 60 seconds why control limits are not the same as spec limits, and what to do when a point falls outside.",
      terms: [
        {
          term: "SPC",
          def: "Statistical process control: watching a running process with control charts.",
        },
        {
          term: "Control chart",
          def: "A measurement plotted over time with a centre line and control limits.",
        },
        {
          term: "Control limits",
          def: "±3σ of what is plotted, from the process’s own data: what the process normally does.",
        },
        {
          term: "X-bar/R chart",
          def: "Chart of subgroup averages and ranges over time.",
        },
        {
          term: "Subgroup",
          def: "A small sample, say 5 parts made one after another, measured together.",
        },
        {
          term: "Reaction plan",
          def: "What to do, and who to call, when a chart signals.",
        },
      ],
    },
    {
      id: "eng.quality.chartchoice",
      gist: "Choose the chart for your data: measurements or counts, in subgroups or individual; measuring sees a change with far fewer parts than counting.",
      title: "The right chart: I-MR, p chart and c chart",
      pre: [
        {
          q: "Every day a paint line inspects all panels and writes down how many were rejected. What kind of data is that?",
          options: [
            "Attribute data: each panel is only good or bad",
            "Variables data, because the result is a number",
            "Variables data, once more than 100 panels are checked",
            "No data at all, until someone calculates a percentage",
          ],
          answer: "Attribute data: each panel is only good or bad",
          why: "Judging good or bad and counting gives attribute data. Variables data are readings on a scale, such as millimetres or degrees; they say more per piece.",
        },
      ],
      parts: [
        {
          id: "data",
          title: "Measuring or counting",
          teach: [
            "The X-bar/R chart doesn’t fit everywhere. The choice depends on two questions: what kind of data do you have, and how many readings per moment?\n\nVariables data are readings on a scale: millimetres, degrees, bar, seconds. Attribute data are counts: good or bad, number of scratches, number of errors on a form. Variables data say more per reading; with attribute data you need many more pieces to see the same change.",
          ],
          why: [
            "A reading says how much, a count only whether something was good or bad. So a reading shows a small change with far fewer pieces than a count does.",
          ],
          simpler: [
            "Think of the school exam. A mark on a fine scale shows small differences between students at once. If you only say pass or fail, you need many more students before a difference shows.",
          ],
          ask: ["r0"],
        },
        {
          id: "imr",
          title: "The I-MR chart",
          teach: [
            "The I-MR chart (individuals and moving range) is for individual readings: one batch a day, one temperature an hour, one density per tank. You plot each reading (I) and its difference from the previous one (MR, moving range).\n\nThe limits come from the mean and the average moving range, with a fixed table constant. An I-MR chart is sensitive to skewed data; look at the histogram first.",
          ],
          why: [
            "Without a subgroup there is no spread within a group to base limits on. The I-MR chart therefore uses the difference between consecutive readings as the measure of ordinary noise.",
          ],
          simpler: [
            "Think of the monthly reading of the gas meter. You have just a single value each month. How much the reading jumps from month to month tells you how restless the use normally is.",
          ],
          ask: ["r1"],
        },
        {
          id: "pc",
          title: "p chart and c chart",
          teach: [
            "The p chart follows the percentage of defective pieces per sample, for example per day: 6 bad out of 300 is p = 2%. The limits lie three standard deviations from the average percentage and depend on n, the number of pieces. If n changes by day, the limits move with it, as they should.\n\nThe c chart counts defects per unit of fixed size: scratches per car roof, leaks per 100 metres of weld. The limits follow from the average number of defects.",
          ],
          why: [
            "With counts the noise depends on how many pieces or how much space you look at. A p chart therefore works per sample with a percentage, a c chart with defects per unit of equal size.",
          ],
          simpler: [
            "Think of the potholes in the road surface. You can count the share of streets that have potholes, or the number of potholes per kilometre. What you count and how much road you look at decides which measure is fair.",
          ],
          ask: ["r2"],
        },
        {
          id: "pitfalls",
          title: "Pitfalls",
          teach: [
            "Pitfalls: a p chart with very few defects, such as 0.1% at 100 pieces a day, gives a chart full of zeros; then tracking the time between defects is more useful. An X-bar chart on individual readings, with a made-up subgroup of five consecutive batches, gives wrong limits and so false alarms or missed signals.\n\nAnd attribute charts see a change late. If you can measure instead of count, do it.",
          ],
          why: [
            "A chart only works if the data fit its assumptions. With very few defects or made-up subgroups the limits give a wrong picture, and operators learn to ignore the chart.",
          ],
          simpler: [
            "Think of the rain gauge in the garden that you empty only on some days. If it often holds nothing, its readings say little. If you pool separate showers as if they were a day, the average is wrong too.",
          ],
          ask: ["r3"],
        },
        {
          id: "tree",
          title: "The decision tree",
          teach: [
            "In good plants the decision tree hangs next to the SPC board. Readings in subgroups of 2 to 10: X-bar/R. Individual readings: I-MR. Percentage defective: p chart. Number of defects per unit: c chart, or the u chart if the units differ in size.\n\nThe module Measurement and SPC in depth adds the np and X-bar/S charts and how large a p chart sample must be. Sharp question for every chart: “Why this chart, and what happens when it raises an alarm?”",
          ],
          why: [
            "The right chart follows from the kind of data and from how the readings are grouped. With those two questions as a tree nobody has to reinvent the choice for each new chart.",
          ],
          simpler: [
            "Think of the signpost at the fork in the forest. You do not walk blind: each sign asks where you want to go and points to the path. In the same way the decision tree points from data and grouping to the chart that fits.",
          ],
          ask: ["r4", "c0"],
        },
        {
          id: "paint",
          title: "Example: the paint line",
          example: {
            kind: "faded",
            text: "A paint line at a metal goods factory. Every day all painted panels are inspected, about 400 a day. Over 20 days the average defect rate is 3.0% (spots, runs, coating too thin). The p chart for it has limits of about 0.4% and 5.6%.",
            ask: "On Tuesday there are 26 bad panels out of 400, on Friday 1 out of 400. Which days give a signal, and what do you do with each?",
            reveal: "Tuesday: 26 out of 400 is 6.5%, above 5.6%: a special cause. Find what was different that day: a new paint batch, the humidity, a clogged spray gun.\n\nFriday: 1 out of 400 is 0.25%, below 0.4%: also a signal, but in the good direction. Either something really went better (learn from it), or the inspection was less strict that day. Both are worth finding out.",
          },
          ask: ["r5"],
        },
      ],
      said: "What engineers say: “You’ve got one reading per batch, so no X-bar chart. Put it on an I-MR. And that daily reject count goes on a p chart, with limits that move with the count.”",
      recall: [
        {
          q: "You want to detect a small shift in a process with as few pieces as possible. Which kind of data do you prefer?",
          options: [
            "Readings on a scale, rather than good or bad",
            "Counts of rejected pieces per day",
            "The percentage of complaints per month",
            "The number of scratches per panel in the plant",
          ],
          answer: "Readings on a scale, rather than good or bad",
          why: "A reading says how much, a count only good or bad. So with measuring you see a shift sooner.",
        },
        {
          q: "An operator plots the density of each delivered batch, plus the difference from the previous batch. Which chart is that?",
          options: ["An X-bar/R chart", "An I-MR chart", "A p chart", "A c chart"],
          answer: "An I-MR chart",
          why: "One reading at a time and the difference from the previous one is the I-MR chart.",
        },
        {
          q: "A printer counts per day the percentage of faulty sheets out of those inspected, and the stains per 100 metres of a paper roll. Which charts fit?",
          options: [
            "I-MR for the sheets, X-bar/R for the stains",
            "X-bar/R for the sheets, p chart for the stains",
            "p chart for the sheets, c chart for the stains",
            "c chart for the sheets, I-MR for the stains",
          ],
          answer: "p chart for the sheets, c chart for the stains",
          why: "A percentage of defective pieces belongs on a p chart, defects per unit of fixed size on a c chart.",
        },
        {
          q: "Control charts are graphs with limits that track a process. Which of these practices are pitfalls? Select all that apply.",
          kind: "all",
          options: [
            "A p chart with almost no defects, full of zeros",
            "Limits that move with the number of pieces per day",
            "A c chart for scratches on car roofs of one size",
            "An I-MR chart on skewed data without looking at the histogram",
            "An X-bar/R chart for readings in subgroups",
          ],
          answers: [
            "A p chart with almost no defects, full of zeros",
            "An I-MR chart on skewed data without looking at the histogram",
          ],
          why: "A p chart full of zeros and an I-MR chart on skewed data without a histogram give a wrong picture. Limits that move, a c chart for scratches per roof and X-bar/R for subgroups are correct use.",
        },
        {
          q: "A plant counts the number of scratches per car roof, and the roofs differ in size per model. Which chart fits best?",
          options: ["An X-bar/R chart", "A p chart", "An I-MR chart", "A u chart"],
          answer: "A u chart",
          why: "Defects per unit belong on a c chart, and on a u chart if the units differ in size.",
        },
        {
          q: "On a p chart you plot every day what percentage of the inspected panels is defective. Today only 100 were inspected instead of 400. What happens to the limits on the chart?",
          options: [
            "They stay the same, since the average is the same",
            "They lie further apart, due to the smaller sample",
            "They lie closer together, because there are fewer defects",
            "The chart may not be filled in that day",
          ],
          answer: "They lie further apart, due to the smaller sample",
          why: "The limits move with the number of pieces: with fewer pieces the percentage fluctuates more, so they lie further apart.",
        },
      ],
      practice: [
        {
          q: "Several control charts hang on the shop floor, graphs that track a process. Which data goes on which chart?",
          kind: "match",
          pairs: [
            ["X-bar/R chart", "Subgroup averages and ranges"],
            ["I-MR chart", "Each reading and its difference from the previous one"],
            ["p chart", "The percentage defective per sample"],
            ["c chart", "The number of defects per unit of fixed size"],
          ],
          why: "Each chart plots its own kind of data: subgroup averages and ranges, individual readings and moving ranges, a percentage or a count per unit.",
        },
      ],
      situation: {
        scene: "You are helping a food plant with a Lean project on fill weights. There is an X-bar/R chart for the weight of crisp bags: every hour the operator weighs five bags in a row. Next to it hangs a chart of “complaints per week”, a number between 0 and 3, with X-bar chart limits on it.",
        ask: "What do you ask about the choice of charts?",
        model: "The weight chart is right: readings in subgroups of five. But the complaints chart counts events; a c chart fits there, or with so few complaints the time between complaints. Who calculated those limits, and how? And can we measure something about the complaints instead of counting, for example the weight of the returned bags?",
        rubric: [
          "Confirms the X-bar/R chart fits readings in subgroups",
          "Recognises the complaints as a count: c chart or time between complaints",
          "Looks for a reading instead of a count",
        ],
      },
      sayIt: "Explain to a quality technician in 60 seconds how he chooses between an X-bar/R, I-MR, p and c chart.",
      terms: [
        {
          term: "Variables data",
          def: "Readings on a scale, such as mm, bar or seconds.",
        },
        {
          term: "Attribute data",
          def: "Counts, such as good or bad or the number of scratches.",
        },
        {
          term: "I-MR chart",
          def: "Chart for individual readings: each reading and its difference from the previous one; the limits come from the mean and the average MR.",
        },
        {
          term: "p chart",
          def: "Chart for the percentage of defective pieces per sample; the limits move with the number of pieces.",
        },
        {
          term: "c chart",
          def: "Chart for the number of defects per unit of fixed size; the limits follow from the average number of defects.",
        },
      ],
    },
    {
      id: "eng.quality.spcpractice",
      gist: "Fix the limits from a Phase I study; each extra rule catches small shifts sooner, but gives more false alarms.",
      title: "SPC in practice: subgroups, limits and false alarms",
      pre: [
        {
          q: "A control chart uses only the rule “one point outside the ±3σ control limits”. How often does it give a false alarm on average with a stable process?",
          options: [
            "Once every 370 points",
            "Once every 20 points",
            "Once every 100 points",
            "Not at all, if the process is stable",
          ],
          answer: "Once every 370 points",
          why: "By chance 0.27% of points fall outside ±3σ: 1 / 0.0027 ≈ 370.",
        },
      ],
      parts: [
        {
          id: "setup",
          title: "Subgroup and fixed limits",
          teach: [
            "Two set-up choices make or break a chart. A rational subgroup holds parts made under conditions as alike as possible, such as five in a row from one cavity. The limits come from a Phase I study: 20 to 25 subgroups, points with a known special cause removed, then frozen. In Phase II you monitor with those fixed limits.\n\nLimits recalculated every week drift along with the problem.",
          ],
          why: [
            "A rational subgroup contains only short-term noise, so the range stays small and the limits stay sharp. Fixed limits from Phase I let a shift show instead of absorbing it.",
          ],
          simpler: [
            "Think of the height marks on the wall that track how children grow. If you move the mark to the newest height at every measurement, you never see the growth. A fixed reference makes the difference visible.",
          ],
          ask: ["r0"],
        },
        {
          id: "arl",
          title: "False alarm and ARL",
          teach: [
            "Every rule sometimes gives a false alarm: a signal while nothing has changed. The ARL (average run length) says after how many points that happens on average. With only the rule “one point outside 3σ” it is about 370 points.\n\nThe four Western Electric rules (1956) add patterns: 2 of 3 points beyond 2σ, 4 of 5 beyond 1σ, 8 in a row on one side. With all four on, the ARL drops to about 92 points (Champ and Woodall, 1987).",
          ],
          why: [
            "Every rule is sensitive to chance: sometimes a pattern looks like a signal while nothing changed. More rules catch small shifts sooner, but add up their chances of a false alarm.",
          ],
          simpler: [
            "Think of the baby monitor. Set it more sensitive and a whimper is picked up sooner, but the cat sets it off too. Sensitivity and false alarms go hand in hand.",
          ],
          ask: ["r1"],
        },
        {
          id: "falsealarm",
          title: "Keeping false alarms down",
          teach: [
            "False alarms add up across charts. Ten charts with 8 points a day each and all four rules on give almost one false alarm a day somewhere in the plant. Operators soon learn to ignore the charts.\n\nThe other side: the extra rules see a small shift much sooner than the 3σ rule alone. So switch them on where a small shift matters, such as a safety characteristic, and keep the single rule elsewhere.",
          ],
          why: [
            "False alarms add up over all charts and rules. If operators notice that most alarms yield nothing, they ignore the real alarm too, so the number of rules and charts must fit the importance.",
          ],
          simpler: [
            "Think of the shepherd who keeps crying wolf. After many false reports nobody comes to look any more, not even when the wolf is really there. An alarm that goes off too often loses its value.",
          ],
          ask: ["r2"],
        },
        {
          id: "precontrol",
          title: "Pre-control",
          teach: [
            "Pre-control is a simple alternative: green is the middle half of the tolerance, yellow the outer quarters, red out of spec. Two yellows in a row, or one red: stop and adjust. It was devised in 1954 at the consultancy Rath & Strong and later promoted by Dorian Shainin.\n\nCritics, including Ledolter and Swersey (1997), find it mainly useful for very capable processes; with a mediocre Cpk it leads to adjusting on noise.",
          ],
          why: [
            "Pre-control only looks at the place within the tolerance, not at the spread of the process. That works if the process stays well inside the tolerance; with a tight process it reacts to noise and adjusts needlessly.",
          ],
          simpler: [
            "Think of the traffic light. Green means drive on, amber pay attention, red stop. The light only looks at the state of the traffic, not at how busy the junction normally is.",
          ],
          ask: ["r3"],
        },
        {
          id: "rollout",
          title: "Roll-out and automatic measuring",
          teach: [
            "In an SPC roll-out an expert first asks: which characteristics? Not everything on a chart, only characteristics from the control plan (the document that sets out per characteristic how it is monitored) that affect the customer or show a process change first, such as a press force or a temperature.\n\nAutomatic measurement changes the game. With a reading every second, consecutive points hang together (autocorrelation), and ordinary limits raise alarms all the time. Then other methods are needed, and a statistician.",
          ],
          why: [
            "Not every characteristic deserves a chart, since each chart costs attention. With very frequent measuring consecutive values resemble each other, so ordinary limits become too tight and give alarm for no reason.",
          ],
          simpler: [
            "Think of the webcam in the garden that takes photos nonstop. Consecutive photos look much alike. If you treat them as separate observations, the smallest change looks like an event every time.",
          ],
          ask: ["r4", "c0"],
        },
        {
          id: "castings",
          title: "Example: the die-caster",
          example: {
            kind: "faded",
            text: "An aluminium die-caster (a plant that casts molten aluminium in steel moulds) has 15 X-bar/R charts, each with 8 subgroups a day and all four Western Electric rules on. That gives about 1.3 false alarms a day for a stable process.\n\nThe team leaders say “the charts always cry wolf” and have stopped reacting.",
            ask: "What changes in the number of false alarms if you use only the 3σ rule, and what do you advise?",
            reveal: "Then it is about 0.3 a day: roughly one every three days. Few enough that every alarm gets a real look.\n\nAdvice: keep all four rules only on the two or three characteristics where a small shift matters, such as the wall thickness of a pressure-tight housing; use the single 3σ rule on the rest. Check against the control plan whether all 15 charts are needed. And make every alarm end in a note: found what, did what.",
          },
          ask: ["r5"],
        },
      ],
      said: "What engineers say: “Fifteen charts with all the rules on, that’s a false alarm every day. No wonder nobody looks any more. All four rules only where a small shift hurts.”",
      recall: [
        {
          q: "A team leader recalculates the control limits every Monday with the data from the previous week. What is the consequence?",
          options: [
            "The chart becomes more accurate by the week",
            "Slow shifts are no longer seen",
            "Many more false alarms appear",
            "Nothing, as long as the formula is right",
          ],
          answer: "Slow shifts are no longer seen",
          why: "The limits move with the process, so a drift stays inside the limits.",
        },
        {
          q: "A plant switches on all rules for every chart instead of only the 3σ rule. Why do false alarms then appear more often?",
          options: [
            "Each rule adds its own chance of a false alarm",
            "The rules re-measure the spread of the process",
            "The limits become narrower because of the extra rules",
            "Operators pay better attention because of the rules",
          ],
          answer: "Each rule adds its own chance of a false alarm",
          why: "Each extra rule adds its own chance of a false alarm, so the total rises.",
        },
        {
          q: "Operators often get false alarms on their control charts: a signal while nothing has changed. What reduces that without missing real signals? Select all that apply.",
          kind: "all",
          options: [
            "Switch on the strictest rules on the charts",
            "Use extra rules only where a small shift matters",
            "Widen the limits to the spec limits",
            "Fewer charts, for characteristics that affect the customer",
            "Recalculate the limits weekly",
          ],
          answers: [
            "Use extra rules only where a small shift matters",
            "Fewer charts, for characteristics that affect the customer",
          ],
          why: "Extra rules only where a small shift matters and fewer charts, chosen on importance, reduce false alarms. Stricter rules everywhere, widened limits and weekly recalculation raise false alarms or miss real signals.",
        },
        {
          q: "With pre-control you measure a part and look at which zone of the tolerance it falls in. Which zone is green?",
          hint: 'Think of the zones as a traffic light: how much margin do you want before you simply drive on?',
          options: [
            "The whole area within spec",
            "The zone within ±3σ of the mean",
            "The middle half of the tolerance",
            "The outer quarters of the tolerance",
          ],
          answer: "The middle half of the tolerance",
          why: "Green is the middle half, yellow the outer quarters and red out of spec. Pre-control works with the tolerance, not with the spread of the process.",
        },
        {
          q: "A sensor logs a temperature every second. A chart with ordinary limits gives alarm all day, while the product is fine. What is the likely reason?",
          options: [
            "The sensor has to be calibrated",
            "The limits were calculated with the wrong constant",
            "The process is unstable and has to stop",
            "Consecutive readings are related",
          ],
          answer: "Consecutive readings are related",
          why: "With a reading per second each point lies close to the previous one (autocorrelation), so ordinary limits come out too narrow. Such data call for other methods.",
        },
        {
          q: "Operators ignore the charts because they often give false alarms anyway. What is the danger of that?",
          options: [
            "The limits automatically get wider",
            "A real signal is then ignored too",
            "The ARL of the chart rises",
            "The rules switch themselves off",
          ],
          answer: "A real signal is then ignored too",
          why: "Whoever gets used to false alarms ignores the real alarm too.",
        },
      ],
      practice: [
        {
          q: "You are helping a quality officer set up a control chart. What does each of these terms mean?",
          kind: "match",
          pairs: [
            ["Rational subgroup", "Parts made under conditions as alike as possible"],
            ["Phase I study", "Subgroups to determine the control limits and freeze them"],
            ["ARL", "After how many points a chart gives a signal on average"],
            ["Autocorrelation", "Consecutive readings that are related"],
          ],
          why: "Each term belongs to its own part: the set-up of subgroups, freezing limits, the average time to a signal and related readings.",
        },
      ],
      situation: {
        scene: "A brake parts manufacturer has just introduced 40 new control charts: one on every characteristic of the drawing. The operators complain that they spend half their time filling in charts, and together the charts raise alarms several times a shift, usually with nothing to find.",
        ask: "What do you ask to make this workable?",
        model: "Which characteristics affect the customer or show a process change first, according to the control plan and the FMEA? We keep charts there; the rest moves to a lower measuring frequency. How many rules are switched on per chart? With 40 charts and all Western Electric rules you almost certainly get several false alarms per shift. And how were the subgroups and limits set?",
        rubric: [
          "Wants fewer charts, chosen through the control plan and FMEA",
          "Links the number of charts and rules to false alarms",
          "Asks how subgroups and limits were set",
        ],
      },
      sayIt: "Explain to a plant manager in 60 seconds why 40 control charts are not better than 8, and what false alarms cost.",
      terms: [
        {
          term: "Rational subgroup",
          def: "Parts made under conditions as alike as possible, so the range contains only short-term noise.",
        },
        {
          term: "Phase I study",
          def: "20 to 25 subgroups to set and freeze the control limits.",
        },
        {
          term: "False alarm",
          def: "A signal on the chart while nothing has changed. Also any other warning without a real fault.",
        },
        {
          term: "ARL",
          def: "Average run length: after how many points a chart gives a signal on average; about 370 with a single 3σ rule.",
        },
        {
          term: "Pre-control",
          def: "Adjusting with zones in the tolerance: green the middle half, yellow the outer quarters, red out of spec.",
        },
        {
          term: "Autocorrelation",
          def: "Consecutive readings that hang together, as with very frequent automatic measurement; ordinary limits then raise too many alarms.",
        },
      ],
    },
    {
      id: "eng.quality.nonconform",
      gist: "Quarantine nonconforming product, go back to the last good measurement when containing, and record the decision in a nonconformance report (NCR).",
      title: "Nonconforming product: quarantine, containment and NCR",
      pre: [
        {
          q: "At 14:00 an operator finds that a dimension is out of spec, since an unknown moment. The last good measurement was at 10:00. Which parts do you set aside?",
          options: [
            "Only the part he has just measured himself",
            "All parts since the last good measurement",
            "All parts made during today’s shifts",
            "None yet: the cause has to be found first",
          ],
          answer: "All parts since the last good measurement",
          why: "Everything after 10:00 may be bad. Secure those parts first, then look for the cause.",
        },
      ],
      parts: [
        {
          id: "quarantine",
          title: "Quarantine",
          teach: [
            "A nonconforming part that has been found must first stop moving. Quarantine means setting it aside and marking it clearly, usually with a red tag, in a red bin or in a locked cage, so nobody sends it on by mistake.\n\nISO 9001, the international standard for quality management, requires in clause 8.7 that nonconforming product is identified and controlled, so that it is not used or delivered unintentionally.",
          ],
          why: [
            "A nonconforming part that keeps moving around can be built in or shipped by mistake. By setting it aside at once and marking it visibly, you rule out confusion with good parts.",
          ],
          simpler: [
            "Think of the rotten apple in the fruit bowl. Take it out at once and the rest stays good. Leave it lying and it gets eaten with the others or infects them.",
          ],
          ask: ["r0"],
        },
        {
          id: "containment",
          title: "Containment",
          teach: [
            "Containment is the quick action to protect the customer while you don’t yet know the cause. You go back to the last good measurement and put everything after it in quarantine: at the machine, in the warehouse, in transit and at the customer.\n\nThen you sort: check every part, often with extra people or an outside sorting company. The biggest mistake is not going back far enough, “just this morning’s bin”, while the defect started yesterday.",
          ],
          why: [
            "As long as the cause is unknown, you do not know when the defect began. So you go back to the moment when things were certainly good, and take everything after it.",
          ],
          simpler: [
            "Think of the recall of baby food. You call back all jars from the date on which the fault may have started, also those already in the shop and at the customer. Recalling too little leaves dangerous jars behind.",
          ],
          ask: ["r1"],
        },
        {
          id: "ncr",
          title: "The nonconformance report",
          teach: [
            "Everything goes into a nonconformance report (NCR): what, how many, which order number, who found it, and which decision. The possible decisions: scrap, rework until the part meets the drawing again, repair until it is usable but not to drawing, or use as is with a deviation from the customer.\n\nRework and repair look alike, but only rework gives a part to drawing again.",
          ],
          why: [
            "A decision without a record cannot be traced later. The report records what there was and what happened to the part, so the customer and the team can find it again.",
          ],
          simpler: [
            "Think of the damage form of the insurer. It states what is broken, how much damage, who saw it and what is decided. Without the form there is trouble later about what really happened.",
          ],
          ask: ["r2", "c0"],
        },
        {
          id: "mrb",
          title: "Who decides: the MRB",
          teach: [
            "Who decides? In many plants an MRB (material review board): quality, production and engineering together, sometimes with purchasing. They weigh function, risk and cost. You never release a safety characteristic without the customer.\n\nSources that refer to the American quality society ASQ put the cost of poor quality as high as 15 to 20% of sales in many companies, and up to 40% in some. Those are rough second-hand estimates, but a reason to measure it.",
          ],
          why: [
            "A decision on nonconforming product touches function, risk and cost at once. Different departments at the table each look from their own angle, and a safety characteristic stays with the customer.",
          ],
          simpler: [
            "Think of the meeting of the flat residents about the broken lift. Technicians, residents and owner weigh cost and risk together. Choosing just the cheapest solution can turn out much dearer later.",
          ],
          ask: ["r3"],
        },
        {
          id: "waiting",
          title: "Waiting for a decision",
          teach: [
            "A familiar sight on a Lean scan: the red cage full of “waiting for a decision”, for weeks. Every part in it is money and space, and information that goes stale: after three weeks nobody remembers which machine it came from.\n\nSharp questions: “How old is the oldest part in quarantine? Who decides, and within how many days?”",
          ],
          why: [
            "Parts that wait cost space and money, and their history fades. A fixed deadline and an owner force a decision before the information is gone.",
          ],
          simpler: [
            "Think of the junk drawer with the broken things you want to repair later. Every item takes up room, and after years nobody remembers what it was from. Without a moment to decide, the drawer stays full.",
          ],
          ask: ["r4"],
        },
        {
          id: "turning",
          title: "Example: the turning shop",
          example: {
            kind: "worked",
            text: "At a turning shop the operator measures a bore of 12.025 mm at 14:00, while the upper limit is 12.018 mm. The last good measurement was at 10:00. The machine makes 30 parts an hour, so about 120 parts are suspect: 85 are still at the machine, 35 are already in the warehouse.\n\nContainment: stop the machine, all 120 into quarantine with a red tag, the warehouse blocks the lot in the system. Sorting with a go/no-go gauge, 30 seconds per part: an hour’s work. Result: 22 parts out of spec. NCR raised. MRB decision: rework is impossible, because the hole is already too big, so 22 parts scrap.",
          },
          ask: ["r5"],
        },
      ],
      said: "What engineers say: “Last good measurement was at ten? Then everything after that goes into quarantine, including what’s already in the warehouse. Contain first, then the cause.”",
      recall: [
        {
          q: "An operator finds a part that is out of spec. What do you do with that part right away?",
          options: [
            "Scrap the part at once without a report",
            "Send it on to the next step with a note on the part",
            "Leave it at the machine until the shift leader comes",
            "Set it aside and mark it clearly",
          ],
          answer: "Set it aside and mark it clearly",
          why: "The part must stop moving: set aside and clearly marked, so nobody sends it on.",
        },
        {
          q: "A defect has been found and nobody knows the cause. What is the aim of the containment you start at once?",
          hint: 'Containing is not solving. What can happen to the parts while the team is still searching?',
          options: [
            "Protect the customer while the cause is unknown",
            "Find the cause of the defect as quickly as possible",
            "Point out the shift with the defect",
            "Fill in the nonconformance report neatly",
          ],
          answer: "Protect the customer while the cause is unknown",
          why: "Containment is quick and temporary: secure and sort suspect parts. You look for the cause afterwards.",
        },
        {
          q: "Which details belong in a nonconformance report? Select all that apply.",
          kind: "all",
          options: [
            "What deviates and how many parts it concerns",
            "The selling price of the part",
            "The order number",
            "Who found the deviation",
            "The private details of the operator",
            "The decision about the part",
          ],
          answers: [
            "What deviates and how many parts it concerns",
            "The order number",
            "Who found the deviation",
            "The decision about the part",
          ],
          why: "A nonconformance report records what, how many, which order number, who found it and which decision. Price and private details do not belong in it.",
        },
        {
          q: "Parts have a deviation on a point that affects safety. The team that decides on such parts (the MRB) wants to use them anyway. Who has to agree to that?",
          hint: 'The parts do not meet the requirement. Whose requirement is it, and how do you record their answer?',
          options: [
            "The shift leader who assesses the deviation",
            "The buyer of the deviating parts",
            "The customer, through a deviation for it",
            "The operator who found it",
          ],
          answer: "The customer, through a deviation for it",
          why: "You never release a safety characteristic without the customer; use as is needs a deviation from the customer.",
        },
        {
          q: "The red cage, the locked area for suspect parts, has been full for weeks with parts waiting for a decision. What is the best question to ask?",
          options: [
            "Who put the parts into the cage on the shop floor",
            "How old the oldest part is, and who decides by when",
            "Whether the cage could be made bigger for these parts",
            "Which colour of label would be the best one to use",
          ],
          answer: "How old the oldest part is, and who decides by when",
          why: "Waiting parts cost money and space, and their information goes stale. A deadline and an owner make a decision enforceable.",
        },
        {
          q: "Put the actions in the right order after an operator has found a nonconforming part.",
          kind: "order",
          items: [
            "Put the part in quarantine",
            "Go back to the last good measurement and quarantine everything after it",
            "Sort the suspect parts",
            "Make a nonconformance report with the decision",
          ],
          why: "First stop moving, then contain, then sort and finally record the decision in the report.",
        },
      ],
      practice: [
        {
          q: "An operator finds a bad part and then these words come up. What does each one mean?",
          kind: "match",
          pairs: [
            ["Quarantine", "Set suspect parts aside and mark them"],
            ["Containment", "Protect the customer while the cause is unknown"],
            ["Rework", "Make the part meet the drawing again"],
            ["MRB", "Quality, production and engineering deciding together"],
          ],
          why: "Quarantine is setting aside, containment protects the customer, rework restores the part to drawing and the MRB decides together.",
        },
      ],
      situation: {
        scene: "You are doing a Lean scan at a sheet-metal shop. In the corner stand three red cages full of parts in quarantine. Some tags carry a date from seven weeks ago. Nobody knows exactly who decides about them.",
        ask: "What do you ask, and what do you propose?",
        model: "How many parts and what value are standing here, and how old is the oldest? Who decides now about release, rework or scrap? I would propose a fixed MRB, for example a quarter of an hour twice a week with quality, production and engineering, with the rule that nothing stays in quarantine longer than five working days. And every NCR gets an owner.",
        rubric: [
          "Asks about the quantity, value and age of the quarantine",
          "Asks who decides",
          "Proposes a fixed rhythm (MRB) with a deadline and an owner",
        ],
      },
      sayIt: "Explain to a new team leader in 60 seconds what he does when an operator finds a nonconforming part, from quarantine to NCR.",
      terms: [
        {
          term: "Quarantine",
          def: "Setting suspect or nonconforming parts aside and marking them, so nobody sends them on.",
        },
        {
          term: "Containment",
          def: "Quickly securing and sorting all suspect parts to protect the customer.",
        },
        {
          term: "Nonconformance report",
          def: "NCR: record of what is nonconforming, how many, and which decision.",
        },
        {
          term: "Rework",
          def: "Working a nonconforming part until it meets the drawing again.",
        },
        {
          term: "MRB",
          def: "Material review board: quality, production and engineering deciding together about nonconforming product.",
        },
      ],
    },
    {
      id: "eng.quality.fmea",
      gist: "An FMEA finds risks before the start with scores for severity, occurrence and detection; only a design change lowers the severity.",
      title: "FMEA: risk before launch",
      pre: [
        {
          q: "In a risk analysis every fault gets a score from 1 to 10 for severity, occurrence and detection. Fault 1 scores 10, 4 and 3: multiplied, 120. Fault 2 scores 4, 6 and 6: multiplied, 144. Which do you work on first?",
          options: [
            "Fault 1, because severity 10 comes first",
            "Fault 2, because its number is higher",
            "Both equally",
            "Neither, both are below 200",
          ],
          answer: "Fault 1, because severity 10 comes first",
          why: "A severity of 9 or 10 means a safety or legal risk. It gets action, however low the multiplied number (the RPN) is.",
        },
      ],
      parts: [
        {
          id: "scope",
          title: "What is an FMEA?",
          teach: [
            "FMEA (failure mode and effects analysis) is a structured team session to find risks before launch, on paper, instead of at the customer. A PFMEA (process FMEA) looks at each process step; a DFMEA (design FMEA) at each design function.\n\nPer line the team asks: how can it fail (the failure mode), what happens then (the effect), why would it happen (the cause), and what do we already do to prevent or detect it (the controls)?",
          ],
          why: [
            "On paper a defect costs nothing, at the customer a lot. By asking per step what can go wrong, what the effect is and what already happens, you find risks while changing is still cheap.",
          ],
          simpler: [
            "Think of the wedding schedule. Beforehand you work out what can go wrong, what then happens and what you already do about it. On the day itself rain on the tables is much harder to solve.",
          ],
          ask: ["r4"],
        },
        {
          id: "scores",
          title: "Severity, occurrence and detection",
          teach: [
            "Each line gets three scores from 1 to 10. Severity: how bad the effect is; 9 or 10 is a safety or legal problem. Occurrence: how likely the cause is. Detection: how likely we catch it before it leaves us.\n\nCareful: detection is inverted. 1 is almost certain to catch it, 10 is no chance. The classic risk priority number is RPN = S × O × D, from 1 to 1,000.",
          ],
          why: [
            "A risk has three sides: how bad, how often and how late you notice it. Scoring them separately shows where the weakness lies, and the inverted detection scale keeps a high number meaning bad.",
          ],
          simpler: [
            "Think of the leak in the roof. How bad is the water in the house, how often does it rain that hard, and how fast do you notice the drops in the attic? Each question is a score of its own, and together they say how dangerous the leak is.",
          ],
          ask: ["r0", "r1"],
        },
        {
          id: "rpn",
          title: "RPN and Action Priority",
          teach: [
            "RPN has problems: very different risks get the same number, and teams learn to score just under the threshold for action.\n\nThe AIAG-VDA FMEA handbook (2019, the joint American and German automotive standard) replaced it with Action Priority (AP): high, medium or low, from a table that weighs severity first, then occurrence, then detection. Many plants still show both.",
          ],
          why: [
            "A product of three scores hides which score is high. Action Priority therefore looks at severity first, so a serious risk does not vanish behind a low number.",
          ],
          simpler: [
            "Think of the colours of the travel advice: green, orange or red. The colour tells you at once how serious it is, instead of having to dig the reason out of a sum.",
          ],
          ask: ["r5"],
        },
        {
          id: "levers",
          title: "Which action lowers which score?",
          teach: [
            "Each score has its own lever. Only a design change lowers severity, because severity is about the effect. Prevention lowers occurrence: better tooling, or a poka-yoke, a device that makes the error impossible. Better checks lower detection.\n\nA typical failure: the team answers a severity-9 risk with “train the operators”. Training is one of the weakest controls; ask what changes in the machine or the product.",
          ],
          why: [
            "Each score hangs on something else: the effect, the cause or the finding. So only an action in the right place helps, and training takes hold of nothing in the product or the machine.",
          ],
          simpler: [
            "Think of the staircase with the loose tile. A soft floor beneath makes a fall less bad, a new tile prevents the fall, and a sign only lets you notice sooner. Each action works on another side.",
          ],
          ask: ["r2", "c0"],
        },
        {
          id: "timing",
          title: "Timing and team",
          teach: [
            "Timing is everything. An FMEA done before design freeze (the date after which the design may no longer change) can still change product and process. One written after start of production, just to fill the customer’s approval file (the file with which a supplier proves the process can make good parts), is paperwork.\n\nGood FMEAs have design, process engineering, quality, maintenance and an operator in the room, and are updated after every complaint.",
          ],
          why: [
            "As long as the design can still change, a finding costs little. After that the FMEA becomes paperwork, and a team without the people from the shop floor misses the risks they see.",
          ],
          simpler: [
            "Think of the moving plan. Before the moving van arrives you can still adjust the route. After that you stand with the sofa in the stairwell and no plan helps any more.",
          ],
          ask: ["r3"],
        },
        {
          id: "hub",
          title: "Example: the wheel hub",
          example: {
            kind: "worked",
            text: "Step: press a bearing into a wheel hub housing (the part the wheel turns in). Failure mode: bearing not fully seated. Effect: bearing walks out, noise, possible wheel damage: S = 8.\n\nCause: press force too low from worn tooling: O = 5. Current control: operator looks at it: D = 7. The RPN is then 280.\n\nAction: force-displacement monitoring on the press (it records force against travel) rejecting every part whose curve leaves the allowed band: D = 2. The new RPN is 80. Severity stays 8, because only a design change can make the effect less bad.",
          },
          ask: ["r6"],
        },
      ],
      said: "What engineers say: “Severity nine and we’re relying on a visual check? That’s a detection of seven at best. We need a poka-yoke there before start of production.”",
      recall: [
        {
          q: "In a risk analysis of an assembly, every fault gets a detection score from 1 to 10. A missing washer is only noticed if an operator happens to see it; there is no check. Which score fits?",
          options: [
            "Low, around 2: an operator stands at the station, so someone will notice",
            "Low, around 1: a missing washer has a small effect, so it scores low",
            "High, around 8 or 9: no reliable control is there to catch it",
            "Medium, around 5: sometimes someone sees it and sometimes not, so the odds are even",
          ],
          answer: "High, around 8 or 9: no reliable control is there to catch it",
          hint: "Detection scores the controls that exist today. How reliable is a chance glance, and which way does the scale run?",
          why: "Detection is about the chance of catching the fault before it leaves us, with the controls in place now. A glance by whoever passes is a weak control, so the chance is small and the score high: the smaller the chance of finding it, the higher the number. The size of the effect belongs to severity, not detection.",
        },
        {
          q: "In an FMEA, a risk analysis, every fault gets a detection score from 1 to 10. What does a score of 1 mean?",
          hint: 'Think about what this score adds to the risk of the line. When would you want that share to be small?',
          options: [
            "The failure is almost certainly not caught",
            "The failure is almost certainly caught",
            "The failure is rare",
            "The failure is harmless",
          ],
          answer: "The failure is almost certainly caught",
          why: "The detection scale is inverted: low is good.",
        },
        {
          q: "In a risk analysis every fault gets three scores: for severity, occurrence and detection. Which action can lower the severity score?",
          hint: 'Severity is about the effect once the failure is there. Which action touches that effect, not the chance or the check?',
          options: [
            "Add a camera check to see the effect",
            "Train the operators on the effect of the failure",
            "Do maintenance on the machine more often",
            "Change the design so the effect is less bad",
          ],
          answer: "Change the design so the effect is less bad",
          why: "Severity is about the effect; only changing the design changes the effect.",
        },
        {
          q: "An FMEA is a team session in which you list what can go wrong, how bad it is and how you would notice. When does such a session pay off most?",
          options: [
            "Before design and process are fixed",
            "Right after the first customer complaint",
            "When the approval file is put together",
            "At the start of production",
          ],
          answer: "Before design and process are fixed",
          why: "Then the findings can still change the product and the process cheaply.",
        },
        {
          q: "A team works out per process step how it goes wrong, what the effect is and what already happens to prevent it. Which session is this?",
          options: [
            "A gauge R&R study of the process step",
            "A capability study of the process step",
            "A process FMEA",
            "A control chart training",
          ],
          answer: "A process FMEA",
          why: "Finding risks per process step before launch is a process FMEA.",
        },
        {
          q: "In a risk analysis every fault gets scores for severity, occurrence and detection. To choose what comes first you use a risk number (RPN) or Action Priority (AP). Which statements are true? Select all that apply.",
          kind: "all",
          options: [
            "Very different risks can get the same RPN",
            "AP is the same calculation as the RPN under another name",
            "AP gives the outcome high, medium or low",
            "AP looks at severity first",
            "An RPN under the threshold makes a serious risk safe",
          ],
          answers: [
            "Very different risks can get the same RPN",
            "AP gives the outcome high, medium or low",
            "AP looks at severity first",
          ],
          why: "The RPN gives different risks the same number. AP gives high, medium or low from a table that looks at severity first. AP is not the same calculation and a low RPN does not make a serious risk safe.",
        },
        {
          q: "In a risk analysis a fault scores, from 1 to 10: severity 9, occurrence 3, detection 8. At present someone only checks it by eye. What is the best next step?",
          options: [
            "Leave the failure mode, the chance is low",
            "Train the operators in detection",
            "Lower the severity score on paper",
            "Introduce automatic detection or a poka-yoke",
          ],
          answer: "Introduce automatic detection or a poka-yoke",
          why: "With high severity the control counts. A poka-yoke or automatic detection does not rely on attention; training is one of the weakest measures.",
        },
      ],
      practice: [
        {
          q: "In a risk analysis a fault gets scores for severity, occurrence and detection. Which action lowers which score?",
          kind: "match",
          pairs: [
            ["Change the design", "Severity"],
            ["A poka-yoke that prevents the error", "Occurrence"],
            ["A better check", "The detection score"],
          ],
          why: "The design changes the effect, prevention lowers the occurrence and a better check lowers the detection score.",
        },
      ],
      situation: {
        scene: "You’re helping a client launch a new assembly line in six weeks. The PFMEA was copied from an older line by one quality engineer. Every RPN is below 100.",
        ask: "What do you ask?",
        model: "Who was in the session, and what is different on this line compared to the old one: new equipment, new product features, new suppliers? Which lines have severity 9 or 10, and what is the detection control there: if it’s a visual check, I’d like to see that worked on before launch. Can we get design, maintenance and an operator together for two half days?",
        rubric: [
          "Asks who made it and what is new compared to the copied line",
          "Goes straight to the high-severity items and their controls",
          "Proposes a real cross-functional session before launch",
        ],
      },
      sayIt: "Explain to a project sponsor in 60 seconds what an FMEA is and why doing it after launch is too late.",
      terms: [
        {
          term: "Failure mode",
          def: "The way something can go wrong at a step or function.",
        },
        {
          term: "Severity",
          def: "Score 1–10 for how bad the effect is; 9–10 is safety or legal.",
        },
        {
          term: "Occurrence",
          def: "Score 1–10 for how likely the cause is.",
        },
        {
          term: "Detection",
          def: "Score 1–10 for the chance the failure escapes; 1 = almost surely caught. Also simply: noticing a fault.",
        },
        {
          term: "RPN",
          def: "Risk priority number: Severity × Occurrence × Detection.",
        },
        {
          term: "Action Priority (AP)",
          def: "AIAG-VDA rating (high, medium, low) that weighs severity first.",
        },
      ],
    },
    {
      id: "eng.quality.controlplan",
      gist: "The control plan fixes per step what you check and what happens on a deviation; a gauge R&R tests the gauge itself.",
      title: "Control plan, measurement and PPAP",
      pre: [
        {
          q: "A gauge R&R study (a test of how much a measuring instrument varies) shows the measurement system uses 45% of the tolerance. What does that mean?",
          hint: 'Two readings of the same part should be equal. So where does a difference come from, and how big is it here?',
          options: [
            "The gauge is perfectly suited for this characteristic",
            "45% of the measured parts are rejected",
            "Almost half the tolerance is eaten by measurement noise",
            "The process is 45% capable according to the study",
          ],
          answer: "Almost half the tolerance is eaten by measurement noise",
          why: "Near the limits you can’t trust good/bad decisions; above 30% the gauge is not acceptable.",
        },
      ],
      parts: [
        {
          id: "plan",
          title: "The control plan",
          teach: [
            "The control plan is a table that says, for every process step, which characteristics are checked: the spec, the gauge (measuring instrument), sample size and frequency, who checks, how it’s recorded, and the reaction plan. It is the bridge from the FMEA to the shop floor.\n\nExample row: “Bore Ø30 +0.021/0, air gauge (measures the bore with air pressure), 1 part in 20, operator, SPC chart; if out: stop, quarantine back to the last good check, call the team leader.”",
          ],
          why: [
            "A risk the FMEA finds only helps if someone on the shop floor does something with it. The control plan fixes per step what you check, how, and what happens at a deviation.",
          ],
          simpler: [
            "Think of the inspection report of the MOT. Per component it states what is looked at, how, how often and what happens on a fail. That way the mechanic does not have to guess what is expected.",
          ],
          ask: ["r2"],
        },
        {
          id: "msa",
          title: "Measuring is a process too",
          teach: [
            "Measuring is a process with its own variation. MSA (measurement system analysis) checks how much.\n\nThe best-known study is gauge R&R: for example 10 parts, 3 operators, each part measured 3 times, 90 readings in total. Repeatability is the spread when the same person measures the same part with the same gauge. Reproducibility is the difference between people. R&R stands for the two together.",
          ],
          why: [
            "Every reading contains the spread of the gauge and the people. By having the same parts measured repeatedly and by different people, you separate that measurement noise from the real spread.",
          ],
          simpler: [
            "Think of the judges at a figure-skating contest. The same jump gets other scores from different judges, and even a single judge scores a replay differently. The score then says partly something about the judging, not only about the skater.",
          ],
          ask: ["r4", "c0"],
        },
        {
          id: "pct",
          title: "How much measurement noise is acceptable?",
          teach: [
            "The result is shown as % of tolerance: the measurement spread (6σ of the gauge) divided by the tolerance width. Under 10%: good. 10 to 30%: acceptable, depending on use and cost. Over 30%: not acceptable.\n\nAt 30%, a part near a limit can be called good one time and bad the next. Shifts then disagree, and people get blamed for the gauge.",
          ],
          why: [
            "If the measurement spread eats a large part of the tolerance, a part near a limit is called good one time and bad the next. So you judge the gauge by how much of the tolerance it uses.",
          ],
          simpler: [
            "Think of the fever thermometer that wobbles a lot itself. Then the reading says more about the thermometer than about the patient, especially close to the fever limit. The bigger the wobble, the less you can trust the reading.",
          ],
          ask: ["r1"],
        },
        {
          id: "rule",
          title: "Resolution: the rule of ten",
          teach: [
            "Rule of ten: the gauge resolution, the smallest step it can show, should be at most a tenth of the tolerance. A caliper (a sliding measuring tool) reading to 0.01 mm is useless on a 0.02 mm tolerance; you need a micrometer reading to 0.001 mm.\n\nSharp question before any Cpk discussion: “Has this gauge had an R&R, with the people who actually use it?”",
          ],
          why: [
            "A gauge cannot measure finer than its smallest reading step. If that step is already large compared with the tolerance, you can no longer tell good and bad parts apart.",
          ],
          simpler: [
            "Think of the stopwatch for timing sprinters. Stopwatches that only show whole minutes are useless for sprints. The device must show finer steps than the difference you are looking for.",
          ],
          ask: ["r0"],
        },
        {
          id: "ppap",
          title: "PPAP",
          teach: [
            "PPAP (Production Part Approval Process) is the automotive package a supplier submits before shipping series parts: drawing and dimensional results, FMEA, control plan, MSA, capability studies, sample parts, and a signed Part Submission Warrant (PSW), the one-page summary.\n\nLevel 3, everything submitted, is the default. Underneath the paperwork it answers one question: can this process make good parts at rate?",
          ],
          why: [
            "A customer wants to see before series production that a process can make good parts at rate. The package therefore bundles the evidence: drawing, risks, control plan, measuring system and capability.",
          ],
          simpler: [
            "Think of the dress rehearsal before the premiere. You show beforehand that everything works, at pace, with the real actors. Whoever skips the rehearsal lets the audience find the mistakes.",
          ],
          ask: ["r3"],
        },
        {
          id: "shaft",
          title: "Example: the 20 mm shaft",
          example: {
            kind: "faded",
            text: "Control plan line for a shaft with an outside diameter of 20 ±0.02 mm (tolerance 0.04 mm). The proposal is a digital caliper with 0.01 mm resolution. Rule of ten: you need 0.004 mm or better, so the caliper fails.\n\nThe alternative is a micrometer (0.001 mm). A gauge R&R of 10 parts × 3 operators × 3 repeats gives 90 readings and a measurement spread (6σ) of 0.006 mm.",
            ask: "Does the micrometer fall in an acceptable %GRR band, and what goes into the control plan?",
            reveal: "The measurement spread is 0.006 mm on a tolerance of 0.04 mm: about 15% of the tolerance. That falls in the 10 to 30% band: acceptable, depending on use and cost.\n\nIn the control plan: characteristic Ø20 ±0.02, micrometer 0.001 mm, 5 parts per hour, operator, SPC chart, and a reaction plan for a signal. Also ask whether the R&R was done by the people who actually use the gauge.",
          },
          ask: ["r5"],
        },
      ],
      said: "What engineers say: “Before we argue about the Cpk, has anyone done an R&R on that gauge? If it eats 40% of the tolerance, we’re measuring noise.”",
      recall: [
        {
          q: "A supplier reports a Cpk of 1.7 for a pin of Ø8 ±0.015 mm. The 125 readings were taken with a digital caliper that reads in steps of 0.01 mm. Nearly all read 8.00; a handful read 7.99 or 8.01. How do you judge that Cpk?",
          options: [
            "Reliable: the caliper has a valid calibration, so its readings can be trusted",
            "Reliable: most pins land right on nominal, which shows a tight and well centred process",
            "Unreliable: the readings keep jumping between three values, so the process is not stable",
            "Unreliable: pins a few thousandths apart read the same, so the real spread is hidden",
          ],
          answer: "Unreliable: pins a few thousandths apart read the same, so the real spread is hidden",
          hint: "What would this caliper show for two pins that differ by three thousandths of a millimetre?",
          why: "The band is 0.03 mm and the caliper steps in 0.01 mm, a third of it; the rule of ten asks for 0.003 mm or finer. Pins a few thousandths apart read alike, hiding the real spread. Calibration shows the caliper reads right, not that it reads finely enough. Three values mean coarse steps, not instability.",
        },
        {
          q: "A gauge R&R shows that the gauge uses 20% of the tolerance, and a better gauge costs a lot of money. What is the best conclusion?",
          options: [
            "Useless for good/bad decisions",
            "Good, since it is under 30%",
            "Not acceptable, since it is above 10%",
            "Acceptable, depending on use and cost",
          ],
          answer: "Acceptable, depending on use and cost",
          why: "Between 10 and 30% a gauge is acceptable, depending on use and cost. Under 10% it is good, over 30% not acceptable.",
        },
        {
          q: "You write a line for a bore in a control plan. Which details belong in it?",
          hint: 'Think of the operator at the machine: what does he need to know to measure, and what if it is wrong?',
          options: [
            "The cost price and selling price of the bore",
            "The gauge, the sample and the reaction plan",
            "The shift preferences and break times of the operators",
            "The turnover and payment terms of the supplier",
          ],
          answer: "The gauge, the sample and the reaction plan",
          why: "A control plan says what you check, with which gauge, how often, by whom, and what you do if it goes wrong.",
        },
        {
          q: "Before a supplier may deliver in series, he submits a PPAP: drawing, risk analysis (FMEA), control plan and capability studies. What must that package mainly show?",
          options: [
            "That the supplier has a valid ISO certificate",
            "That the drawing is right",
            "That the process can make good parts at rate",
            "That the price of the package has been agreed",
          ],
          answer: "That the process can make good parts at rate",
          why: "All the parts together show capability, control and measuring before series delivery.",
        },
        {
          q: "A gauge R&R has ten parts measured by three operators, each part three times. What can you judge with it? Select all that apply.",
          kind: "all",
          options: [
            "Whether the process is capable",
            "How well one person repeats the same part with the same gauge",
            "How fast the operators measure",
            "The difference in result between the operators",
          ],
          answers: [
            "How well one person repeats the same part with the same gauge",
            "The difference in result between the operators",
          ],
          why: "The study separates repeatability (same person, same gauge) from reproducibility (difference between people). It does not measure capability or measuring speed.",
        },
        {
          q: "A characteristic has a tolerance of 0.10 mm. The proposed gauge reads to 0.05 mm. What is the best response?",
          options: [
            "Choose a finer gauge, since the resolution is too coarse",
            "Repeat the readings and average them",
            "Widen the tolerance",
            "Accept the gauge, since it reads fine enough for this part",
          ],
          answer: "Choose a finer gauge, since the resolution is too coarse",
          why: "A tenth of 0.10 mm is 0.01 mm. A gauge of 0.05 mm is far too coarse; averaging does not make the reading step finer.",
        },
      ],
      practice: [
        {
          q: "You are looking through a supplier’s quality papers for a new part. What does each of these terms mean?",
          kind: "match",
          pairs: [
            ["Repeatability", "Spread when one person measures the same part with the same gauge"],
            ["Reproducibility", "Difference in result between people"],
            ["PSW", "The signed summary sheet of a PPAP"],
            ["Control plan", "Table of what you check and what happens at a deviation"],
          ],
          why: "Repeatability and reproducibility are the two parts of R&R, the PSW summarises the PPAP and the control plan says what you check.",
        },
      ],
      situation: {
        scene: "You’re at a plant where the day shift rejects parts that the night shift accepts. Both use the same bore gauge. The production manager blames “attitude on nights”.",
        ask: "What do you ask before this turns into a people discussion?",
        model: "Has this gauge been through a gauge R&R, including people from both shifts? Do they measure at the same spot and depth, with the same setting master (the reference ring used to zero the gauge)? If reproducibility is the problem, it’s the method or the gauge, not the attitude, and we fix it with a clear measuring instruction.",
        rubric: [
          "Asks for a gauge R&R with operators from both shifts",
          "Asks about the measuring method (where, how, setting master)",
          "Moves the discussion from blame to the measurement system",
        ],
      },
      sayIt: "Explain to a production manager in 60 seconds why you check the gauge before you trust a capability number.",
      terms: [
        {
          term: "Control plan",
          def: "Table of what is checked per step, how, how often, by whom, and the reaction plan.",
        },
        {
          term: "Gauge R&R",
          def: "Study of measurement spread: repeatability and reproducibility, as % of tolerance.",
        },
        {
          term: "Repeatability",
          def: "Spread when one person measures the same part with the same gauge several times.",
        },
        {
          term: "Reproducibility",
          def: "Difference in results between different people measuring the same parts.",
        },
        {
          term: "PPAP",
          def: "Production Part Approval Process: the supplier’s proof before series supply.",
        },
        {
          term: "PSW",
          def: "Part Submission Warrant: the signed summary page of a PPAP.",
        },
      ],
    },
    {
      id: "eng.quality.eightd",
      gist: "A strong 8D finds two causes, why the defect arose and why it escaped, and proves them by switching the defect on and off.",
      title: "8D: the real cause and the escape point",
      pre: [
        {
          q: "After a customer complaint the team writes as the cause: “human error, operator not paying attention”. Action: “operator re-instructed”. What is the problem?",
          options: [
            "Nothing: the cause and the action are in it",
            "The report is too short for the customer",
            "It stops at a person instead of the process",
            "The action should have been a warning",
          ],
          answer: "It stops at a person instead of the process",
          why: "Why could a person make that error, and why did nothing in the process catch it? Instruction alone rarely prevents a repeat.",
        },
      ],
      parts: [
        {
          id: "steps",
          title: "The steps of 8D",
          teach: [
            "8D (eight disciplines) is the standard method for solving a customer complaint structurally. Ford developed the method in the 1980s; the manual Team Oriented Problem Solving (1987) is often named as the source; later a step D0 was added, preparation and emergency actions.\n\nThe steps: D1 team, D2 describe the problem, D3 containment, D4 root cause, D5 choose the action, D6 implement and verify, D7 prevent recurrence, also on other products, and D8 thank the team and close.",
          ],
          why: [
            "A fixed series of steps stops a team from jumping straight to a solution. First the problem and protecting the customer, then the cause, then the action and finally preventing a repeat.",
          ],
          simpler: [
            "Think of a fire in the kitchen. You put out the flames and keep people safe, find out how it started, remove that cause and check whether other kitchens in the building have the same fault. Those steps have a fixed order.",
          ],
          ask: ["r0"],
        },
        {
          id: "isnot",
          title: "Problem description and fishbone",
          teach: [
            "D2 is underrated. A good problem description says what, where, when and how many, and what it is not: “bore too big, only on machine 4, only on night shift, not on machine 5 with the same program”. That “is / is not” already rules out half the causes.\n\nFor D4 you use the Ishikawa diagram, also called the fishbone: the possible causes in groups, the 6 Ms: man, machine, method, material, measurement and mother nature (the environment).",
          ],
          why: [
            "What a problem is not rules out causes: what differs on the faulty machine from the good one points to the cause. The fishbone diagram makes sure you forget no group of causes.",
          ],
          simpler: [
            "Think of working out why the lamp fails. Only in the hallway, not in the kitchen on the same fuse. What is not broken rules out causes and shows where to look.",
          ],
          ask: ["r1"],
        },
        {
          id: "whys",
          title: "5 whys and the escape point",
          teach: [
            "Then you dig deeper with the 5 whys, a method Toyota made famous: keep asking why until you reach something you can change in the process. Five is a guide, not a rule.\n\nA strong 8D has two causes: why did the defect occur, and why did it escape? The escape point is the first place in the process where the defect should have been found and wasn’t.",
          ],
          why: [
            "A defect has two causes: why it arose and why it was not found. Continuing to ask why brings you to something in the process you can change, instead of to a person.",
          ],
          simpler: [
            "Think of the child who keeps asking why. Every answer raises a new question, until you reach the real answer that you can tackle. At the escape point you ask why nobody saw it.",
          ],
          ask: ["r2"],
        },
        {
          id: "proof",
          title: "Proving a cause",
          teach: [
            "A cause is only proven when you can switch the problem on and off: cause back, defect back; cause gone, defect gone. Without that test it is a hunch.\n\nThe corrective action removes the cause permanently. That is different from containment, which only protects the customer. Customer guidelines differ, but containment often has to be in place within 24 hours and the full 8D within a few weeks.",
          ],
          why: [
            "A hunch can be chance. If you can switch the problem on and off by bringing the cause back and removing it, you know the cause really belongs to the defect.",
          ],
          simpler: [
            "Think of the washing machine that leaks as soon as the cotton programme runs. Switch that programme on and it leaks. Switch it off and it stays dry. Then you know the programme is the cause, and not the cat in the kitchen.",
          ],
          ask: ["r3"],
        },
        {
          id: "critic",
          title: "Strong and weak actions",
          teach: [
            "What experts are critical of: 8D reports that look right on paper, with “human error” as the cause and “training” as the action. That is a red flag: why could a person make that error, and why did nothing catch it?\n\nStrong actions sit high on the ladder: first change the design or add a poka-yoke (a device that makes the error impossible), then automatic detection, and only after that instruction and training.",
          ],
          why: [
            "Training and an extra check depend on attention, which drops away on a busy day. A design change or poka-yoke works even if nobody thinks of it, so it sits at the top of the ladder.",
          ],
          simpler: [
            "Think of the missed appointment with “human error” as the reason. A reminder in the diary that beeps by itself works better than promising to think of it from now on. A built-in safeguard works better than instruction.",
          ],
          ask: ["r4", "c0"],
        },
        {
          id: "brackets",
          title: "Example: the brackets",
          example: {
            kind: "faded",
            text: "A customer finds 18 brake-line brackets without a thread in the second hole, in a delivery of 6,000. D2: only brackets from the night shift of 12 March, only the second hole. D3: 24,000 brackets in stock and in transit sorted with a thread gauge; 41 found.\n\nWhy no thread? The tap (the tool that cuts the thread) was broken. Why did the machine keep running? The breakage detection was switched off. Why was it off? It gave false alarms after a program change, and was switched off.",
            ask: "What are the cause of occurrence, the escape point and the corrective actions?",
            reveal: "Occurrence: the tap broke (dig further: was it past its tool life?). The system cause is that the breakage detection could be switched off without anyone knowing.\n\nEscape point: the machine itself, because the detection that should have caught it was off. Final inspection was only a sample of 5 per 500.\n\nActions: detection reset for the new program, switching it off only with a team leader’s code, and a broken tap tested on and off. D7: all machines with breakage detection checked.",
          },
          ask: ["r5"],
        },
      ],
      said: "What engineers say: “Training is not an action. Why could that breakage detection be switched off without anyone noticing? That’s your escape point, and it has to be closed.”",
      recall: [
        {
          q: "A customer reports a fault and you work it through with 8D, an approach in fixed steps. In which step do you protect the customer with a temporary measure, before you know the cause?",
          options: ["D3, containment", "D4, find the cause", "D5, choose the action", "D7, prevent recurrence"],
          answer: "D3, containment",
          why: "D3 is containment: protecting the customer while you still look for the cause.",
        },
        {
          q: "Which details belong in a good problem description (D2)? Select all that apply.",
          kind: "all",
          options: [
            "Where and when the problem occurs",
            "Who is to blame for the problem",
            "What the problem is not, under equal circumstances",
            "Which action has already been chosen",
            "How many parts the problem affects",
          ],
          answers: [
            "Where and when the problem occurs",
            "What the problem is not, under equal circumstances",
            "How many parts the problem affects",
          ],
          why: "A good description says what, where, when and how many, and what it is not. Blame and action do not belong in it.",
        },
        {
          q: "A bore comes out too big and the customer only finds the defect, although a final inspection exists. Which place is the escape point?",
          hint: 'Two questions: where did the defect arise, and why did it still reach the customer? The escape point belongs to one of them.',
          options: [
            "The process step where the bore arose",
            "The final inspection, which should have found the defect",
            "The place at the customer where the defect was found",
            "The warehouse where the bore was stored",
          ],
          answer: "The final inspection, which should have found the defect",
          why: "The escape point is the first place where the defect should have been found and was not.",
        },
        {
          q: "The team thinks a worn tap causes the missing thread. When is that cause proven?",
          options: [
            "When everyone in the team agrees",
            "When the supplier of the tap admits the cause",
            "When 5 whys end at the operator",
            "When the tap switches the defect on and off",
          ],
          answer: "When the tap switches the defect on and off",
          why: "Cause back, defect back; cause gone, defect gone. Without that test it is a hunch.",
        },
        {
          q: "The team looks for a corrective action for a defect that keeps arising in manual assembly. Which action is usually the strongest?",
          options: [
            "Retrain the operators on the work instruction",
            "An extra visual check at the assembly",
            "A poka-yoke that makes the error impossible",
            "A warning sign at the machine",
          ],
          answer: "A poka-yoke that makes the error impossible",
          why: "A poka-yoke does not depend on attention. Training, signs and visual checks do.",
        },
        {
          q: "After a customer complaint you work with 8D, a fixed approach. Put these steps in the right order, from start to end.",
          kind: "order",
          items: [
            "D2 describe the problem",
            "D3 containment",
            "D4 find the cause",
            "D5 choose an action",
            "D6 implement and verify",
          ],
          why: "First describe, then protect the customer, find the cause, choose an action and implement and verify it.",
        },
      ],
      practice: [
        {
          q: "After a complaint you find out how a fault could arise and still leave the building. What does each term mean?",
          kind: "match",
          pairs: [
            ["Escape point", "The first place where the defect should have been found"],
            ["5 whys", "Keep asking why until you reach a cause in the process"],
            ["Poka-yoke", "A device that makes the error impossible"],
            ["Corrective action", "Removes the cause permanently"],
          ],
          why: "The escape point explains why the defect escaped, 5 whys seeks the cause, a poka-yoke prevents the error and a corrective action removes the cause.",
        },
      ],
      situation: {
        scene: "As a junior consultant at a supplier of steel brackets, you sit in the review of an 8D for a large automotive customer. D4 says: “cause: operator forgot the measurement”. D5: “operator re-instructed, extra check at final inspection”. The customer has rejected the report.",
        ask: "Which questions do you ask to make the 8D stronger?",
        model: "Why could the measurement be forgotten: is it mandatory in the work instruction, and does the system track whether it was done? Why did nothing after that catch the bad part: that is the escape point. Can we switch the cause on and off to prove it? And which action makes the error impossible or automatically visible, instead of an extra check that can be forgotten just as easily?",
        rubric: [
          "Asks past the person to the process (why could it happen)",
          "Asks about the escape point and how the cause was proven",
          "Looks for a stronger action than instruction or an extra check",
        ],
      },
      sayIt: "Explain to a production manager in 60 seconds why an 8D needs two causes, and why training is rarely the answer.",
      terms: [
        {
          term: "8D",
          def: "Eight disciplines: an eight-step method (plus D0) for solving a customer complaint structurally.",
        },
        {
          term: "Ishikawa diagram",
          def: "Fishbone: possible causes in groups, such as man, machine, method, material, measurement and environment.",
        },
        {
          term: "5 whys",
          def: "Keep asking why until you reach a cause you can change in the process.",
        },
        {
          term: "Escape point",
          def: "The first place where the defect should have been found and wasn’t.",
        },
        {
          term: "Corrective action",
          def: "Removes the cause permanently; different from containment, which only protects the customer.",
        },
        {
          term: "Poka-yoke",
          def: "A device or design that makes an error impossible, or makes it show at once.",
        },
      ],
    },
  ],
};
