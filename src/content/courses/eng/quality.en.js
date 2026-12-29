// eng.quality (EN): Quality basics: tolerances and measurement, variation and capability, SPC and control charts, risk and control (4 topics × 4 levels).
export default {
  lessons: [
    {
      id: "eng.quality.tolerance",
      gist: "A tolerance bounds a dimension between LSL and USL; tighter costs money, and a defect costs roughly ten times more at each step further on.",
      title: "Nominal, tolerance and spec limits",
      pre: [
        {
          q: "A shaft is drawn as Ø20 ±0.05 mm: 20 mm thick, and 0.05 mm more or less is allowed. It measures 20.06 mm. What is your verdict?",
          options: [
            "Good: it is just 0.06 mm off",
            "Bad: it is 0.01 mm thicker than allowed",
            "Good: the tolerance is 0.1 mm in total",
            "Bad: a 20 mm shaft has to be 20 mm",
          ],
          answer: "Bad: it is 0.01 mm thicker than allowed",
          why: "The largest size allowed is 20.05 mm. This shaft is thicker, however small the difference. You reject it, or ask the customer for permission. The 0.1 mm is the room between the smallest and largest size, not what you may add on one side.",
        },
      ],
      parts: [
        {
          id: "nominal",
          title: "Nominal and tolerance",
          model: { id: 'eng.quality.tolerance.nominal', after: 0 },
          teach: [
            "Nominal is the target value of a dimension on the drawing. Ø stands for diameter, so Ø20 is something round, 20 mm across.\n\nTolerance is how far a part may deviate and still work. Ø20 ±0.05 gives a lower spec limit (LSL) of 19.95 and an upper spec limit (USL) of 20.05: a tolerance band of 0.10 mm. Spec is short for specification. The two spec limits are the edges of what the customer accepts.",
          ],
          why: [
            "No part is ever exactly the target size, so the drawing has to say how far it may stray. Those limits turn roughly fine into a clear yes or no.",
          ],
          simpler: [
            "Think of the front door of your house and its frame. The door does not need the exact size of the opening. It must fit in and not hang loose. The edges of that frame are the spec limits.",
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
          why: "A dimension without its own tolerance is not free. The corner of the drawing states a general tolerance, often as a standard such as ISO 2768-m. It applies to every dimension with nothing next to it, so also to this hole.",
        },
        {
          q: "A designer wants every tolerance twice as tight, to be safe. Why is that usually not a good plan?",
          options: [
            "The drawing software does not allow such limits",
            "Customers do not look at tolerances on drawings",
            "A tighter tolerance makes the parts differ more",
            "Tighter sizes cost more machining and measuring",
          ],
          answer: "Tighter sizes cost more machining and measuring",
          why: "A tolerance should follow from what the part has to do. If it already fits and works, tighter does not make the product better, but it does cost more: slower machining, more measuring and more scrap. So keep only the sizes tight that really matter.",
        },
        {
          q: "A part measures just outside the limits on the drawing. What can you do with that part? Select all that apply.",
          kind: "all",
          options: [
            "Reject the part and scrap it",
            "Widen the limit on the drawing yourself",
            "Rework the part until it fits again",
            "Ship the part anyway without saying anything",
            "Use it as it is, if the customer approves that in writing",
          ],
          answers: [
            "Reject the part and scrap it",
            "Rework the part until it fits again",
            "Use it as it is, if the customer approves that in writing",
          ],
          why: "The limits are an agreement with the customer. So you make the part meet them again, you scrap it, or you ask the customer for permission (a deviation). Changing the drawing yourself or keeping quiet breaks that agreement.",
        },
        {
          q: "A shaft has been turned too thick. What it costs to put that right depends on where someone finds out. Put the places in order, from cheap to expensive.",
          kind: "order",
          items: ["At the machine, straight after turning", "At assembly, when the shaft does not fit the bearing", "At the customer, when the product is already in use"],
          why: "At the machine you throw away one shaft. At assembly the line stops and something has to be taken apart. At the customer, transport, mechanics and lost trust are added. As a rule of thumb each step costs ten times as much: 1, 10, 100.",
        },
      ],
      practice: [
        {
          q: "A drawing shows a size of 20 ±0.05 mm. An engineer uses four words for it. What does each word mean?",
          kind: "match",
          pairs: [
            ["Nominal", "The size you aim for: 20 mm"],
            ["Lower spec limit (LSL)", "The smallest size that is still good: 19.95 mm"],
            ["Upper spec limit (USL)", "The largest size that is still good: 20.05 mm"],
            ["Tolerance band", "The room between the smallest and largest size: 0.1 mm"],
          ],
          why: "No machine makes each part exactly 20 mm. That is why the drawing gives a target with some room around it. So a part of 20.03 is simply good. The smaller that room, the more expensive the making and the measuring.",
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
          q: "A shaft must be Ø10 ±0.01 mm: there is 0.02 mm of room between the smallest and largest size. Your digital caliper (a measuring rule with a sliding jaw) shows steps of 0.01 mm. Is it good enough?",
          options: [
            "Yes, one step fits inside that room",
            "No, one step is already half of that room",
            "Yes, if you measure three times and average",
            "No, a caliper is not meant for round parts",
          ],
          answer: "No, one step is already half of that room",
          why: "Rule of ten: the smallest step is at most a tenth of the room, here 0.002 mm. A caliper with steps of 0.01 mm cannot see the difference between good and bad. Measuring three times does not make the steps smaller. Round parts are fine for a caliper, when there is more room.",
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
          q: "There are four measuring tools in a workshop. What do you get to see when you check a part with each of them?",
          kind: "match",
          pairs: [
            ["Caliper", "A size, down to a hundredth of a millimetre"],
            ["Micrometer", "A size, down to a thousandth of a millimetre"],
            ["Go/no-go gauge", "Whether it fits or not, without a number"],
            ["Coordinate measuring machine", "A calculated shape, from points it touches"],
          ],
          why: "You choose the tool to fit the question. For a rough size a caliper is quick enough, for a fine size you need a micrometer. A go/no-go gauge is quickest, but you do not see whether you are slowly drifting. The measuring machine is for form and position.",
        },
        {
          q: "A digital gauge shows four decimals. Yet each result is 0.02 mm off. How do you describe such a gauge?",
          options: [
            "Fine resolution, but poor accuracy",
            "Coarse resolution, but good accuracy",
            "Good calibration, but poor repeatability",
            "A measuring error of the rule of ten",
          ],
          answer: "Fine resolution, but poor accuracy",
          why: "Resolution is how finely you can read, accuracy is how close you are to the true value. Many digits look reliable, but the gauge can still be off. You notice only when you measure a block whose size you know.",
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
          q: "The smallest and largest size a shaft may have are 0.06 mm apart. Rule of thumb: a measuring tool reads in steps of at most a tenth of that. Which tool is fine enough?",
          options: [
            "A caliper with a reading step of 0.05 mm",
            "A micrometer with a reading step of 0.001 mm",
            "A digital caliper with a reading step of 0.01 mm",
            "A caliper with a reading step of 0.02 mm",
          ],
          answer: "A micrometer with a reading step of 0.001 mm",
          why: "A tenth of 0.06 is 0.006 mm, and the micrometer reads much finer than that. With steps of 0.01 mm the caliper has only six steps between small and large. Close to a limit you then do not know whether the shaft is good or bad.",
        },
      ],
      practice: [
        {
          q: "A calliper is being calibrated: you check whether it still measures well. What belongs to that? Select all that apply.",
          kind: "all",
          options: [
            "Measuring a block whose size is certain",
            "The operator adjusts it until it feels right",
            "The reference can be traced to a national or international standard",
            "Measuring at purchase is enough, after that it is not needed",
          ],
          answers: [
            "Measuring a block whose size is certain",
            "The reference can be traced to a national or international standard",
          ],
          why: "You only see how far off your gauge is when you measure something whose size you know for sure. That certainty comes from a chain: the block itself was compared with a better one, up to the national standard. Gauges wear, so you repeat it. Adjusting by feel only makes it less certain.",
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
          q: "The drawing of a lid says the top surface must have a flatness of 0.05 mm. What does that mean?",
          hint: 'Picture the surface strongly magnified, with bumps and hollows. What do you want to limit there, without looking at any other surface?',
          options: [
            "The lid may be 0.05 mm thinner there than the stated size",
            "The surface may be 0.05 mm out of square with the side",
            "The surface must feel as smooth as a ground surface",
            "Bumps and hollows fit between two plates 0.05 mm apart",
          ],
          answer: "Bumps and hollows fit between two plates 0.05 mm apart",
          why: "Picture those plates as straight glass, with the surface in between. The surface as a whole may well be tilted: you control that with another demand, which needs a datum, such as the side. Thickness and smoothness are also stated separately on the drawing.",
        },
        {
          q: "A hole may be 12.0 to 12.3 mm. At its smallest, the centre may be off by Ø0.1. If the hole is bigger, the bolt has more room and that difference is added. This hole is 12.2 mm. How far may the centre be off?",
          options: [
            "Ø0.1, because the value on the drawing still applies",
            "Ø0.2, because the difference replaces the 0.1",
            "Ø0.3, because the hole is 0.2 mm bigger than the smallest",
            "Ø0.4, because the largest difference of 0.3 is added",
          ],
          answer: "Ø0.3, because the hole is 0.2 mm bigger than the smallest",
          why: "A hole of 12.2 is 0.2 bigger than the smallest hole of 12.0. That 0.2 comes on top of the 0.1. This way you do not reject parts that simply fit. The extra is called the bonus, and the smallest hole is called MMC: it has the most material around it.",
        },
        {
          q: "An American customer rejects shafts that your own measuring room approves. The drawing is the same and the thickness is right everywhere. The shafts are slightly bent, though. How can that difference arise?",
          options: [
            "The American standard has no datum surfaces and ours does",
            "The American standard counts form as part of size, ours does not",
            "The American standard works without ± sizes and ours with them",
            "The American standard has another symbol for flatness than ours",
          ],
          answer: "The American standard counts form as part of size, ours does not",
          why: "Under ASME, the American standard, a shaft at its thickest must also be straight, so that it is sure to fit (the envelope rule). Under ISO 8015, size and form are two separate requirements. So agree beforehand which standard applies, and you avoid this dispute.",
        },
        {
          q: "The centre of a hole may be off by Ø0.2 when the hole is at its smallest: 8.0 mm. If the hole is bigger, that difference may be added. This hole measures 8.05 mm and its centre is off by Ø0.22. Is the part good?",
          options: [
            "Good: 0.05 may be added, so Ø0.25 is allowed",
            "Reject: 0.22 is more than the 0.2 on the drawing",
            "Reject: the hole is bigger than 8.0 mm",
            "Good: a deviation starts to count at Ø0.5",
          ],
          answer: "Good: 0.05 may be added, so Ø0.25 is allowed",
          why: "In a bigger hole the bolt has more room, so the hole may sit a little further from its place. The extra room is called the bonus. On a drawing you see this by the letter M (MMC): the tolerance applies to the hole with the most material around it.",
        },
      ],
      practice: [
        {
          q: "You are going to measure a block. It has to lie the same way for everyone, or each person gets a different result. In what order do you put the block down?",
          kind: "order",
          items: [
            "Lay the block on the table so that it rests on three points",
            "Slide the lying block with two points against a rail",
            "Slide it along that rail until one point touches a stop",
          ],
          why: "On three points the block no longer wobbles. The rail keeps it from turning, and the stop keeps it from sliding. The other way round, the block comes loose again at the next step. On the drawing these surfaces are called A, B and C.",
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
          why: "Flatness is about the shape of one surface: that needs no starting point. A place does, because “in the right place” is always relative to something: the datum. The frame puts it all together, so that everyone measures the part in the same way.",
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
          model: { id: 'eng.quality.stackup.rss', after: 0 },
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
          why: "Worst case adds all tolerances, so with many parts each part has to be tight. That covers a chance that is almost zero for centred processes. Ten times “just a tenth” is still a whole millimetre.",
        },
        {
          q: "You stack ten parts of ±0.1 mm. Worked out statistically (RSS), the stack comes to ±0.32 mm. The processes are centred, and every tolerance is ±3σ. A colleague says: “Then not a single stack falls outside.” Is that right?",
          options: [
            "Yes, because the parts are within their own tolerance",
            "Yes, because in stable processes deviations cancel out",
            "No, a few stacks in a thousand still fall outside",
            "No, about one stack in three still falls outside",
          ],
          answer: "No, a few stacks in a thousand still fall outside",
          why: "RSS gives a probability, not a guarantee. The result is three standard deviations wide too, so about 99.7% of the stacks fall inside. Only worst case, here ±1.0 mm, rules everything out as long as every part is good. So agree whether a few in a thousand is acceptable, certainly where safety is at stake.",
        },
        {
          q: "You stack four plates. In the worst case the stack is off by 0.8 mm. If you count on deviations cancelling out, it is 0.4 mm. That is a little too kind, so you multiply the 0.4 by 1.5. Where do you end up?",
          options: [
            "Between the 0.4 and the 0.8, as a careful middle way",
            "Below the 0.4, because you corrected for the deviations",
            "Above the 0.8 of the worst case, for extra certainty",
            "At the 0.8, the same as the worst case",
          ],
          answer: "Between the 0.4 and the 0.8, as a careful middle way",
          why: "0.4 times 1.5 is 0.6. That way you allow for plates that often come out slightly too thick or too thin. You do not have to make them as tight and expensive as the worst case demands. Counting on cancelling out is called RSS.",
        },
        {
          q: "You add up the sizes of parts in a row to see how much play is left. Which of these things are mistakes? Select all that apply.",
          kind: "all",
          options: [
            "Forgetting a size, such as the thickness of a gasket",
            "Assuming the worst case when safety is at stake",
            "Adding a size that you should have subtracted",
            "Asking the supplier how much their sizes vary",
            "Counting on deviations cancelling out while the parts are mostly too big",
            "Not counting the play in a bearing",
          ],
          answers: [
            "Forgetting a size, such as the thickness of a gasket",
            "Adding a size that you should have subtracted",
            "Counting on deviations cancelling out while the parts are mostly too big",
            "Not counting the play in a bearing",
          ],
          why: "One forgotten or reversed size makes the whole result wrong. And if the parts are mostly too big, the deviations do not cancel out but add up. Calculating carefully for safety and asking for figures are good habits.",
        },
        {
          q: "At least 0.2 mm of play must remain in a motor housing. In the worst case 0.05 mm is left. If you count on deviations partly cancelling out, it is 0.19 mm. What do you say about this design?",
          options: [
            "Good: 0.19 mm of play is close enough to the requirement",
            "Good: the worst case does not happen in reality",
            "Good: with an extra safety factor you do reach 0.2 mm",
            "Not good: neither method reaches the 0.2 mm",
          ],
          answer: "Not good: neither method reaches the 0.2 mm",
          why: "Even the kinder way of calculating comes out too low. A safety factor makes the deviation bigger, so even less play is left. The housing has to be made more accurately, or the requirement has to be discussed with the customer.",
        },
      ],
      practice: [
        {
          q: "A few parts sit in a row inside a housing. You work out how much play is left. What does each of these terms mean?",
          kind: "match",
          pairs: [
            ["Dimension chain", "The row of sizes that together decide the play"],
            ["Closing dimension", "The play that is left at the end"],
            ["Worst case", "Calculating as if all sizes are at their worst at once"],
            ["RSS", "Calculating with the chance that deviations cancel out"],
          ],
          why: "First you go along all the sizes in the row, or you miss one. The play is what is then left. With the worst case you are on the safe side, but it makes parts expensive. RSS is cheaper, but is only right if the sizes lie around the middle.",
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
          why: "Every part differs a little from the average. The larger that spread, the more often a part falls outside 9.95 to 10.05 mm. So a good average does not say enough: you also need to know how far the parts lie apart.",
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
          q: "An operator says his parts average 10.00 mm, with a standard deviation (σ, sigma) of 0.01 mm. What does that σ tell you about the process?",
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
          q: "The sizes of a part form a bell curve (a normal distribution). How many of the parts then lie at most three standard deviations (3σ) from the mean?",
          hint: 'Draw the bell curve and mark 1, 2 and 3 sigma. How much of the tails do you still see beyond the outermost mark?',
          options: ["About 68%", "About 95%", "About 99.7%", "About 50%"],
          answer: "About 99.7%",
          why: "Within 1σ lies 68%, within 2σ 95% and within 3σ 99.7%. So only three in a thousand parts fall outside. If you do see such a part, something has probably changed.",
        },
        {
          q: "A process runs steadily, with small differences between the parts. An operator adjusts the machine after every part, based on the last measurement. What happens?",
          options: [
            "The spread gets bigger",
            "The spread gets smaller",
            "The process stays the same",
            "The mean shifts, the spread does not",
          ],
          answer: "The spread gets bigger",
          why: "Those small differences are chance. Adjust the machine to them and you shift a process that was set right, and the next bit of chance comes on top. That is called tampering. Adjust only when the readings show that something has really changed.",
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
          why: "A new coil is one event that you can point to and that can shift the process. The other three are there every day and together give the normal spread. A special cause you track down; for less normal spread you have to improve the process itself.",
        },
        {
          q: "No two shafts come out exactly equally thick. Common causes of that are there every day and belong to the process. Which of these are common causes? Select all that apply.",
          kind: "all",
          options: [
            "Small swings in temperature",
            "A broken cutting tool",
            "A new coil of steel from another supplier",
            "A machine that is still cold after a breakdown",
            "Play in the spindle",
          ],
          answers: ["Small swings in temperature", "Play in the spindle"],
          why: "Small swings in temperature and a bit of play are always there. A broken tool, a new supplier and a cold start after a breakdown can be pinned to a date: those are special causes. You track those down. Common causes only shrink when you improve the process itself.",
        },
        {
          q: "On Tuesday the average of the shafts suddenly jumps up, just after a new coil of steel has arrived. What is the best reaction?",
          kind: "best",
          options: [
            "Adjust the machine until the average is right again",
            "Treat the jump as ordinary scatter and carry on",
            "Accept the new average as normal",
            "Look for what has changed, and fix or prevent it",
          ],
          answer: "Look for what has changed, and fix or prevent it",
          close: "Adjust the machine until the average is right again",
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
          why: "The place and the width are two separate things. If the middle is wrong, you adjust the machine. If the spread is too wide, adjusting does not help and even makes it bigger: you are then reacting to chance. That is called tampering.",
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
          q: "A process sits exactly in the middle of the tolerance. The spread only just fits: 99.73% of the parts are good. That is called a Cpk of 1.0. How many parts per million are then bad?",
          options: ["About 3", "About 60", "About 27,000", "About 2,700"],
          answer: "About 2,700",
          why: "Bad is 0.27%, and that is 2,700 out of a million. It sounds small, but at high volumes it gives rejects every day. That is why customers usually ask for a higher Cpk: there is then more room between the spread and the limits.",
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
          q: "Cp compares the room on the drawing (the tolerance) with the spread of a process. At 1.0 the spread only just fits. Your process has a Cp of 0.8. What does that mean?",
          options: [
            "The process fits easily, because its spread is narrower than the tolerance",
            "There will be rejects, even if the average sits exactly in the middle",
            "The spread does fit, but the average sits too far from the middle",
            "The process is fine, as long as the average sits in the middle",
          ],
          answer: "There will be rejects, even if the average sits exactly in the middle",
          hint: "Cp compares the spread of the process with the width of the tolerance. What does a value below 1 say about which is wider?",
          why: "Below 1.0 the spread is wider than the tolerance. Then something always sticks out, wherever you put the average. So adjusting does not help enough: the spread has to get smaller. Whether the average is in the right place shows in another score, Cpk.",
        },
        {
          q: "Cpk is a score for how safely a process stays within the tolerance. Your average lies close to the upper limit. Which distance counts for the Cpk?",
          options: [
            "From the average to the nearest limit",
            "From the lower limit to the upper limit",
            "From the average to the nominal size",
            "From the average to the limit that is furthest away",
          ],
          answer: "From the average to the nearest limit",
          why: "The first rejects come on the tight side, so that side decides the score. You divide that distance by three standard deviations. The full width from lower to upper limit is used for another score, Cp. That one does not see that you are running too high.",
        },
        {
          q: "Cp says whether the spread of a process would fit within the tolerance. Cpk says whether it also fits where the average is now. Your Cp is 1.8, plenty. The Cpk is 0.9, too low. What do you do first?",
          hint: 'Compare the two numbers: the spread would fit easily, yet the actual result is low. What is causing that?',
          options: [
            "Buy a more accurate machine",
            "Bring the average back to the middle",
            "Widen the tolerance on the drawing",
            "Introduce 100% inspection and leave it at that",
          ],
          answer: "Bring the average back to the middle",
          why: "The spread fits almost twice, so the machine is accurate enough. The low Cpk is because the average lies too close to one limit. Adjusting costs little. A new machine or checking everything solves something that is not the problem.",
        },
        {
          q: "Cpk is a score for how much room a process has left within the tolerance. At 1.00 the normal spread only just fits. Which Cpk does a customer usually ask for as a minimum in running production?",
          options: ["0.67", "1.00", "1.33", "3.00"],
          answer: "1.33",
          why: "At 1.00 there is no reserve: a small shift already gives rejects. With 1.33 there is a third more room. For a new process or a safety characteristic, customers often ask for 1.67. A requirement of 3.00 would be needlessly expensive.",
        },
        {
          q: "A process gets two scores for how well it stays within the tolerance. For parts made shortly after each other the score is 1.6: good. For all the parts of a month it is 1.0: poor. What does that difference say?",
          options: [
            "The average sits off the nominal size",
            "The process shifts in the course of time",
            "The tolerance is drawn too tight",
            "The spread is too big in the short term too",
          ],
          answer: "The process shifts in the course of time",
          why: "Shortly after each other the parts are alike, so the machine can do it. Over a month they drift apart, for example through wear or other material. That is where to look. The score for the short term is called Cpk, the one for the long term Ppk.",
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
          q: "Three processes sit exactly in the middle of their tolerance. Cpk says how much room there is between the spread and the limits. Put them in order, from the most to the fewest rejects.",
          kind: "order",
          items: ["The process with a Cpk of 1.0", "The process with a Cpk of 1.33", "The process with a Cpk of 1.67"],
          why: "The more room up to the limit, the rarer a part that falls outside it. It drops fast: at 1.0 it is about 2,700 parts per million, at 1.33 about 63 and at 1.67 less than one. So a small difference in Cpk makes a big difference in rejects.",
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
          q: "A customer requires a process to score at least 1.33 on Cpk: enough room within the tolerance. A supplier measures 25 parts in one morning and gets 1.40. How strong is that evidence?",
          options: [
            "Strong: 1.40 is clearly above the 1.33 requirement",
            "Weak: with 25 parts the score can be well off",
            "Strong, because the 25 parts were in spec",
            "That depends on how well you know the supplier",
          ],
          answer: "Weak: with 25 parts the score can be well off",
          why: "With 25 other parts he might just as well have found 1.1 or 1.7. So the true value may be below the requirement. And one morning does not show what happens with another shift or other material. Ask for more parts, over several days.",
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
          why: "If person, material and tool stay the same, the spread you still see comes from the machine itself. That tells you what it can do at its best. What happens over weeks, with other shifts, this study does not show. It is called a machine study; the score is the Cmk.",
        },
        {
          q: "You want to show with figures that a process fits well within the tolerance. Put the steps in order.",
          kind: "order",
          items: [
            "Check that the measuring tool is accurate enough",
            "Measure parts with it and note the order in which they were made",
            "Put those readings in a graph: is the process stable?",
            "For the stable process, calculate the score, the Cpk",
          ],
          why: "With a poor measuring tool you mostly measure noise, and then all the work after it is for nothing. You need the order of making to see whether the process drifts. And a score for a process that is different every day says nothing about tomorrow.",
        },
        {
          q: "A supplier measures 30 parts and gives his process a score of 1.33. Around it is a band in which the true score probably lies. Then he measures 300 and gets 1.33 again. What happens to that band?",
          options: [
            "The band stays the same, because the score does",
            "The band gets wider, because it holds more data",
            "The band moves up, because the average is better",
            "The band gets narrower, because you are more certain",
          ],
          answer: "The band gets narrower, because you are more certain",
          why: "With few parts, chance can easily fool you; with many parts, less so. William Gosset of the Guinness brewery worked that out in 1908. He was not allowed to mention the brewery, so he published as “Student”. The band is called a confidence interval.",
        },
        {
          q: "A customer wants to know whether you keep making a new part well over weeks, with other shifts and other material. Which measurements show that best?",
          hint: 'The customer wants to know more than what the machine can do. So which changes should the study get to see?',
          options: [
            "The parts from one morning, measured straight after one another",
            "At least 100 readings in 25 small groups, spread over days",
            "50 parts with one operator, one batch and one tool",
            "The average of three months from an older part",
          ],
          answer: "At least 100 readings in 25 small groups, spread over days",
          why: "Over a few days the shift, material and temperature change by themselves. So you see whether the sizes still stay good. If you measure everything in a row, you only see what the machine can do at its best. The first is called a process study, the second a machine study.",
        },
        {
          q: "Fifty parts that come off a machine one after another already differ too much. Measured over a whole week the difference is too big as well. Where do you look for the cause first?",
          options: [
            "In the machine, or in how the part is held",
            "In the shifts, which set the machine differently",
            "In the material, which varies a bit per batch",
            "In the tool, which wears a good deal in a week",
          ],
          answer: "In the machine, or in how the part is held",
          why: "Nothing changed during those fifty parts: same shift, same batch, and the tool hardly wore. Yet the difference was already too big, so it is in the machine or the fixture. If only the week had been bad, you would look at the shifts, the batches or the wear.",
        },
        {
          q: "A supplier measures 50 parts that come off a new press straight after one another. The Cmk, which says how comfortably the press itself fits within the tolerance, is 1.9. That is good. What does this machine study not show yet?",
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
            ["Cmk", "Score of the machine itself, from parts made one after another"],
            ["Process study", "Measuring over days or weeks, with all the usual changes"],
            ["Confidence interval", "The band in which the true value probably lies"],
            ["One-sided specification", "A requirement with only one limit, such as “at most 5 mm”"],
          ],
          why: "A good machine is not yet a good process: over weeks, shifts, material and tools change. That is why a customer asks for both. The interval shows how certain a score is. With one limit you only look at one side.",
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
          q: "A process sits exactly between the limits, with six sigma of room on both sides. You often hear: “Six sigma means 3.4 defects per million.” That number assumes that the average shifts later. Is 3.4 right for this process as it is now?",
          options: [
            "Yes, it is about 3.4 per million",
            "No, far more: about 2,700 per million",
            "No, more: about 63 per million",
            "No, far fewer: almost zero per million",
          ],
          answer: "No, far fewer: almost zero per million",
          why: "Six sigma is six times the standard deviation, and hardly any part ends up that far from the middle: about 0.002 per million. If the average shifts by 1.5 sigma, 4.5 is left on one side. That is what the 3.4 goes with.",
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
          model: { id: 'eng.quality.sigma.shift', after: 0 },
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
          model: { id: 'eng.quality.sigma.rty', after: 0 },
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
          q: "A manager says proudly: “This line is at 4 sigma.” That 4 counts something. What?",
          hint: 'Higher is better, and it is not a count of defects. What in the histogram shows that a line has room to spare?',
          options: [
            "Into how many steps the process is split on paper",
            "How many bad parts the line makes per million",
            "How often the usual spread fits between middle and limit",
            "How often it was measured to work out the spread",
          ],
          answer: "How often the usual spread fits between middle and limit",
          why: "The usual spread of the process is called the standard deviation, or sigma. The more often it fits between the average and the nearest limit, the rarer a bad part. So sigma measures room. The number of defects per million follows from it, but is a different figure.",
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
          q: "In the short term a process has five sigma (standard deviations) of room up to the nearest spec limit. You use Motorola’s assumption about the long term. How much room is left then?",
          options: [
            "3.5 sigma, because the average moves towards a limit",
            "4.5 sigma, because that is what is left in the long term",
            "5 sigma, because the average stays put in the long term",
            "2 sigma, because the average moves to both sides",
          ],
          answer: "3.5 sigma, because the average moves towards a limit",
          why: "Motorola assumed that over time an average moves up to 1.5 sigma towards a limit: tools wear and material changes. From 5 that leaves 3.5. The well-known 4.5 belongs to a process that started with 6. The 1.5 is an assumption from experience: your process may drift more or less.",
        },
        {
          q: "Your process has been stable for years and is monitored with a control chart. A trainer still counts in a long-term drift of 1.5 sigma, “because that is how any process works”. What do you say to him?",
          options: [
            "That is right: a stable process also drifts about that much",
            "That is an assumption: this process probably drifts less",
            "That is too little: a control chart shows more drift than that",
            "That is wrong: a stable process does not drift",
          ],
          answer: "That is an assumption: this process probably drifts less",
          why: "The 1.5 is a figure from experience at Motorola, not a law of nature. A process that is monitored well may drift much less, and a process that nobody watches may drift more. No drift at all is not certain either. So rather look at what you measure over a longer time.",
        },
        {
          q: "Three assembly steps for a pump each get 90% right first time. Repaired pumps count as good at final inspection, which reports 99% good. What is true? Select all that apply.",
          kind: "all",
          options: [
            "The rolled throughput yield is about 73%, lower than any single step",
            "A pump repaired along the way does not count in that 73%",
            "The rolled throughput yield is 90%, the same as the last step",
            "The rolled throughput yield is 90%, the average of the three steps",
            "The 99% hides repair work: a hidden factory",
          ],
          answers: [
            "The rolled throughput yield is about 73%, lower than any single step",
            "A pump repaired along the way does not count in that 73%",
            "The 99% hides repair work: a hidden factory",
          ],
          why: "You multiply the steps: 0.9 × 0.9 × 0.9 is about 0.73, so not the last step and not the average. A repaired pump was not right first time. The 99% does not show that repair work: that is the hidden factory.",
        },
        {
          q: "A plant reports that 98 percent of its products are good. Products are repaired at several steps, and those simply count as good. You want to know where in the line the errors arise. Which figure do you ask for?",
          options: [
            "How many products are repaired per day",
            "How many complaints come in per product",
            "How many go right first time at each step",
            "How much time a repair takes on average",
          ],
          answer: "How many go right first time at each step",
          why: "The 98 percent hides the repairs. Per step you see where products are not good straight away; that is called first pass yield. The number of repairs per day shows how big the problem is, and that helps to get attention, but not at which step you should start.",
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
          why: "First-pass yield looks at one step: what comes out right straight away. What had to be repaired does not count. At the end of the line all looks good, but that repair did cost hours. That is why it is called a hidden factory.",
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
          model: { id: 'eng.quality.datatools.histogram', after: 0 },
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
          q: "You make a histogram of the weight of 200 bags of flour. You see one narrow bell, close to the lower limit. A few bags are too light. There is plenty of room up to the upper limit. What do you do first?",
          hint: "A bell tells you two things: how wide it is, and where it sits. Which of the two causes the problem here?",
          options: [
            "Split the weights, because two filling machines are mixed together",
            "Set the filling machine a little heavier, so that the whole bell moves up",
            "Make the differences between the bags smaller, because the spread is too big",
            "Nothing yet, because one neat bell means that the process is good",
          ],
          answer: "Set the filling machine a little heavier, so that the whole bell moves up",
          why: "The bell is narrow, so the bags differ little. They only sit too close to the lower limit. Set the machine a little heavier and there is room on both sides. Splitting helps with two humps. And a neat shape does not yet say that the bell sits in a good place between the limits.",
        },
        {
          q: "Put these defect types in the order of a Pareto chart, from large to small.",
          kind: "order",
          items: ["Scratch (36)", "Dent (20)", "Size out of spec (12)", "Wrong label (7)"],
          why: "The Pareto chart puts the defect types from large to small. Juran later admitted himself that he had picked the wrong name: Pareto had studied how wealth is spread, not quality faults. The name stuck anyway.",
        },
        {
          q: "You plot each day’s rejects as a point on a chart. A line marks the middle: normally half the points lie above it. Now there are seven in a row above it. What is probably going on?",
          options: [
            "The middle line was calculated wrongly",
            "The points are simply there by chance",
            "You cannot say that without control limits",
            "Something has changed in the process",
          ],
          answer: "Something has changed in the process",
          why: "Seven in a row on one side is like tossing heads seven times running: possible, but you do not believe it. From six points on you therefore look for what has changed. Such a chart over time is called a run chart; the middle line is the median.",
        },
        {
          q: "A line rejected parts five days in a row: 4, 9, 2, 7 and 5. You want to know what an ordinary day is, without one bad day counting. What is the median?",
          options: ["5.4", "7", "5", "9"],
          answer: "5",
          why: "Put them in order: 2, 4, 5, 7, 9. The median is the middle one. Had the worst day been 90 instead of 9, it would have stayed the same. The average is 5.4 here and would then shoot up.",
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
          why: "3% can be 3% each day, or almost nothing with one very bad day. That calls for a very different approach. Comparing with last month is useful if you want to know whether things improve, but it does not show where to look.",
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
          why: "Usual variation goes up and down. Here it gets worse in one go and stays that way. So something has changed: another tool, a new roll of material, a setting. Ask the shift what happened that day.",
        },
      ],
      practice: [
        {
          q: "A crew wants to understand its rejects better and gets four tools. What does each tool look like?",
          kind: "match",
          pairs: [
            ["Check sheet", "A form with a tally mark per defect"],
            ["Histogram", "Bars that show how often each size occurs"],
            ["Pareto chart", "Bars per type of fault, from large to small"],
            ["Run chart", "Points over time, with a line through the middle"],
          ],
          why: "You start with tallying, or you have no figures. The Pareto chart shows which fault to tackle first. The run chart shows when something changed, the histogram how far apart the sizes are.",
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
          q: "A control chart has two control limits, calculated from the process’s own data. The process becomes less steady: the readings fluctuate more. You calculate the limits again. What happens to them?",
          options: [
            "They stay equal to the spec limits",
            "They stay where the customer put them",
            "They move further apart",
            "They move closer together",
          ],
          answer: "They move further apart",
          why: "Control limits lie three standard deviations (3σ) above and below the average of the process itself. If the process fluctuates more, they get wider. The spec limits, which come from the customer, do not change because of that.",
        },
        {
          q: "A control chart has limits within which a process normally fluctuates. A point falls outside them, but the part is still good according to the drawing. What do you do?",
          options: [
            "Nothing, the part is good enough",
            "Find out now what has changed",
            "Widen the limits on the chart",
            "Reject the parts from that subgroup",
          ],
          answer: "Find out now what has changed",
          why: "Such a point is rarely chance: something has changed, and that is called a special cause. Find it now and you prevent bad parts. Do nothing because the part is still good, and you only start looking once there is scrap.",
        },
        {
          q: "On a control chart, a graph that follows a process, nine points in a row lie above the centre line. None of those points goes outside the alarm limits. What does that probably mean?",
          options: [
            "The control chart is drawn wrongly",
            "It is noise, because the points stay inside the limits",
            "The process meets the customer’s requirements well",
            "The average of the process has shifted",
          ],
          answer: "The average of the process has shifted",
          why: "Normally a point is above the centre line as often as below it. Nine times in a row above it is almost never chance. So something has changed, even if no point has crossed the limit yet. Look for it now and you are in time.",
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
          q: "An X-bar/R chart shows whether a process shifts and whether it becomes less steady. Every hour you measure a few parts straight after one another. Which two figures do you plot per subgroup?",
          options: [
            "The number of parts and the percentage defective",
            "The highest and the lowest subgroup",
            "The average and the tolerance",
            "The average and the spread (range)",
          ],
          answer: "The average and the spread (range)",
          why: "X-bar is the average of the subgroup: it shows whether the process shifts. R is the range, largest minus smallest: it shows whether the parts start to differ more from each other. The tolerance comes from the customer and does not belong on this chart.",
        },
        {
          q: "A control chart raises the alarm: the size is drifting. The reaction plan says what has to happen then. What belongs in it? Select all that apply.",
          kind: "all",
          options: [
            "Whom the operator calls",
            "Who designed the control chart",
            "What the operator does first",
            "Which operator gets the blame",
            "What happens to the parts since the last good check",
          ],
          answers: [
            "Whom the operator calls",
            "What the operator does first",
            "What happens to the parts since the last good check",
          ],
          why: "When the alarm goes, there is no time to discuss. So it is settled beforehand. The parts since the last good check may already be bad, so they belong in it. If you look for someone to blame, you get operators who keep quiet about alarms.",
        },
        {
          q: "On a control chart you plot the average of a few parts every hour. Seven averages rise in a row, all inside the control limits and far inside the tolerance. What is a good reaction?",
          options: [
            "Wait until a point falls outside the control limit, then act",
            "Widen the control limits",
            "Look for the cause of the trend before there is scrap",
            "Make the subgroup smaller",
          ],
          answer: "Look for the cause of the trend before there is scrap",
          why: "By chance, averages go up and down; seven rises in a row point to something that continues, such as a wearing tool. Look now and no bad part has been made yet. Wait for a point outside the limit and you are later than you need to be.",
        },
        {
          q: "A control chart shows readings in time order, with limits for what is normal. Why do you monitor a process with it instead of inspecting the parts afterwards?",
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
          why: "Do not mix up the first two. A process can run quietly within its own limits and still make parts the customer does not want. And the other way round: a point outside the control limit can still be a good part, but something has changed.",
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
            "Attribute data: each panel is good or bad",
            "Variables data, because the result is a number",
            "Variables data, because the number differs from day to day",
            "Attribute data, because the panels are all the same",
          ],
          answer: "Attribute data: each panel is good or bad",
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
          model: { id: 'eng.quality.chartchoice.tree', after: 0 },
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
          q: "A plant makes one batch a day and measures its density once. The operator puts that reading on a graph, and also the difference from yesterday. Which control chart is that?",
          options: ["X-bar/R: averages of small subgroups", "I-MR: single readings and their difference", "p chart: the percentage that is bad", "c chart: the number of defects per piece"],
          answer: "I-MR: single readings and their difference",
          why: "There is only one reading a day, so there is nothing to average. The difference from the previous reading then shows how much the process usually varies. The I stands for individual, MR for moving range: the difference that moves along each time.",
        },
        {
          q: "A printer inspects a stack of sheets every day: a sheet is good or bad. It also counts the stains on a 100-metre paper roll. What does it put on its control charts, the graphs that follow a process?",
          options: [
            "Sheets: single readings (I-MR). Stains: an average (X-bar/R)",
            "Sheets: an average (X-bar/R). Stains: a percentage (p chart)",
            "Sheets: a percentage (p chart). Stains: a count (c chart)",
            "Sheets: a count (c chart). Stains: single readings (I-MR)",
          ],
          answer: "Sheets: a percentage (p chart). Stains: a count (c chart)",
          why: "A sheet is either good or bad, so you follow what share of the stack is bad. A roll can have many stains, so there you follow the number. That works because the rolls are equally long. Averages and single readings go with measured sizes.",
        },
        {
          q: "A plant follows its processes with charts. In which cases does such a chart give a wrong picture? Select all that apply.",
          kind: "all",
          options: [
            "It follows the percentage bad, and that is zero almost every day",
            "It makes the limits wider on days with fewer pieces",
            "It counts scratches on car roofs that are the same size",
            "It follows single readings that are skewed, and nobody has looked at that",
            "It follows the average of small groups of five parts",
          ],
          answers: [
            "It follows the percentage bad, and that is zero almost every day",
            "It follows single readings that are skewed, and nobody has looked at that",
          ],
          why: "A row of zeros only shows something when it is already going wrong. With skewed data, ordinary readings fall outside the limits, so you get false alarms; a histogram shows that beforehand. Wider limits with fewer pieces are correct: a percentage from few pieces varies more.",
        },
        {
          q: "Every day a web shop checks all the boxes it sends: damaged or not damaged. Nobody notes how many dents a box has. One day there are 200 boxes, another day 900. Which control chart fits?",
          options: [
            "A u chart: the number of dents per box, because the numbers differ from day to day",
            "A c chart: the number of damaged boxes a day",
            "An X-bar/R chart: the average of a large sample",
            "A p chart: the percentage of damaged boxes, with limits that move along",
          ],
          answer: "A p chart: the percentage of damaged boxes, with limits that move along",
          why: "Each box is good or bad, so you follow what share of the boxes is bad. On a day with few boxes the limits lie further apart. A c chart of the number cannot compare fairly: out of 900 boxes more will be bad anyway. A u chart only fits if you count the dents themselves.",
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
          why: "With 100 panels one defective panel moves the percentage by a whole point, with 400 by just a quarter. So a small sample fluctuates more by chance. That is why the limits get wider, or you would get an alarm with nothing wrong.",
        },
      ],
      practice: [
        {
          q: "A bakery follows four things, each on its own control chart: a graph that shows when a process changes. What goes on which chart?",
          kind: "match",
          pairs: [
            ["X-bar/R chart", "Every hour the length of four baguettes in a row"],
            ["I-MR chart", "Every morning the temperature of the dough, once"],
            ["p chart", "Every day the share of the cakes that was rejected"],
            ["c chart", "Per baking tray, always the same size, how many spots are burnt"],
          ],
          why: "Length and temperature you measure. Four baguettes in a row are a subgroup: X-bar/R. One reading a day belongs on an I-MR chart. Cakes and spots you count. A cake is good or bad, so there you follow the percentage. One tray can have many spots, so there you follow the number.",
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
          q: "A control chart raises an alarm when a point falls outside the limits. In a process where nothing changes, 99.73% of the points fall inside. How often do you still get a false alarm on average?",
          options: [
            "Once every 370 points",
            "Once every 20 points",
            "Once every 100 points",
            "Not at all: nothing changes",
          ],
          answer: "Once every 370 points",
          why: "Outside the limits falls 0.27% of the points: one in 370 on average. That is the price of an alarm. With narrower limits you get false alarms more often, with wider ones you miss real changes. Hence this choice, at three standard deviations from the average.",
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
          model: { id: 'eng.quality.spcpractice.precontrol', after: 0 },
          teach: [
            "Pre-control is a simple alternative: green is the middle half of the tolerance, yellow the outer quarters, red out of spec. Two yellows in a row, or one red: stop. Two yellows on the same side: adjust. One on each side: too much spread, and then adjusting does not help. Devised at the consultancy Rath & Strong (1954), later promoted by Dorian Shainin.\n\nCritics, including Ledolter and Swersey (1997), find it mainly useful for very capable processes; with a mediocre Cpk it leads to adjusting on noise.",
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
          q: "An operator follows a machine on a chart with two alarm limits. The team leader recalculates those limits every Monday, from last week’s readings. The machine is slowly wearing. What happens?",
          options: [
            "The chart gets more accurate over the weeks",
            "The wear does not show up on the chart",
            "The chart gives false alarms far more often",
            "Nothing special, as long as the formula is right",
          ],
          answer: "The wear does not show up on the chart",
          why: "The limits move along with the wear every week, so no point falls outside. Work out the limits once in a quiet period and leave them. Then you see the readings slowly drift away.",
        },
        {
          q: "A control chart gives an alarm when a point falls outside the limits. A plant also switches on all the extra rules, such as “seven points rising in a row”. The process itself does not change. Why do false alarms still appear more often?",
          options: [
            "Each rule adds its own chance of a false alarm",
            "The rules re-measure the spread of the process",
            "The limits become narrower because of the extra rules",
            "Operators pay better attention because of the rules",
          ],
          answer: "Each rule adds its own chance of a false alarm",
          why: "Each rule sometimes goes off by pure chance. Switch on more of them and those chances add up. People then keep searching for nothing and stop believing the chart. So choose the rules that fit what can go wrong in this process.",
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
          why: "Each extra rule sometimes goes off by chance too. If you have many, on many charts, nobody hears the real alarm any more. Wide limits also bring quiet, but then you miss what really changes. Limits that shift along weekly hide a slow decline.",
        },
        {
          q: "You monitor a size of 50 ±0.4 mm with pre-control, a method with the zones green, yellow and red. One part measures 50.3 mm. The next part measures 50.1 mm. What do you do?",
          hint: "First work out the colour of each part. Green is not the whole tolerance.",
          options: [
            "Stop, because 50.3 mm lies outside the green zone",
            "Adjust, because both parts are thicker than 50 mm",
            "Carry on, because yellow was followed by green at once",
            "Carry on, because both parts fall in the green zone",
          ],
          answer: "Carry on, because yellow was followed by green at once",
          why: "Green is the middle half of the tolerance: 49.8 to 50.2 mm. So 50.3 is yellow. Then you measure the next part at once, and that is green, so you carry on. You only stop at two yellows in a row or one red. If you adjust sooner, you react to chance.",
        },
        {
          q: "A sensor measures a temperature every second. The limits on the control chart were calculated as for one sample an hour. The chart gives alarm all day, while the product is fine. What is the likely reason?",
          options: [
            "The sensor has to be calibrated",
            "The limits were calculated with the wrong constant",
            "The process is unstable and has to stop",
            "Consecutive readings are related",
          ],
          answer: "Consecutive readings are related",
          why: "After one second the temperature is almost equal to the one before; that is called autocorrelation. The limits come from those small differences and end up too narrow, while the temperature simply rises and falls over the day. Measure less often, or choose a method made for this.",
        },
        {
          q: "Control charts hang on a line: graphs that raise an alarm when a process changes. They often do so when nothing is wrong. The operators no longer look at them. What is the danger of that?",
          options: [
            "The limits on the chart get wider by themselves",
            "A real signal no longer catches anyone’s eye",
            "The chart itself starts to give fewer alarms",
            "The rules on the chart switch themselves off",
          ],
          answer: "A real signal no longer catches anyone’s eye",
          why: "It is like a car alarm that goes off every night: nobody looks out of the window any more. If something really changes, you only notice it from the rejects. So use fewer charts and fewer rules, so that an alarm means something again.",
        },
      ],
      practice: [
        {
          q: "You are setting up a control chart: a graph that raises the alarm when a process changes. What does each term you come across mean?",
          kind: "match",
          pairs: [
            ["Rational subgroup", "A small group of parts, made under conditions as alike as possible"],
            ["Phase I study", "First measuring for a period to determine the limits and fix them"],
            ["ARL (average run length)", "How many points it takes on average until the alarm goes"],
            ["Autocorrelation", "Readings in a row that resemble each other, as in slow heating"],
          ],
          why: "A chart only raises good alarms if you know what is normal. So you take parts made under equal conditions and fix the limits in a quiet period. The ARL says how soon you notice something. If readings closely resemble the previous ones, ordinary limits are not right.",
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
          why: "A bad part often looks like a good one. If it lies loose at the machine, someone easily takes it along. In a fixed place with a label that cannot happen. What becomes of it you decide afterwards, with a report.",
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
          why: "Looking for a cause can take weeks, and all that time bad parts can go to the customer. So first you hold suspect parts and sort them. That solves nothing, but it gives you time to search well.",
        },
        {
          q: "You find a bin of parts that are not right and write a nonconformance report. What do you put in it? Select all that apply.",
          kind: "all",
          options: [
            "What is wrong, and with how many parts",
            "The selling price of the part",
            "The order number",
            "Who found the fault",
            "Who is to blame for the deviation, in your view",
            "What was decided about the parts",
          ],
          answers: [
            "What is wrong, and with how many parts",
            "The order number",
            "Who found the fault",
            "What was decided about the parts",
          ],
          why: "Someone else must be able to see later which parts are involved, what is wrong with them and what was decided. The finder is named because you can ask them questions. Naming a culprit is a guess, and after that nobody reports anything. The selling price does not help here.",
        },
        {
          q: "A batch of parts deviates on a point that affects safety. Quality, production and engineering together want to use them anyway. Who has to approve that first?",
          hint: 'The parts do not meet the requirement. Whose requirement is it, and how do you record their answer?',
          options: [
            "The shift leader who assessed the deviation",
            "The buyer who ordered the deviating parts",
            "The customer, who allows the deviation in writing",
            "The operator who found the deviation",
          ],
          answer: "The customer, who allows the deviation in writing",
          why: "The customer set the requirement and uses the product. Only they know what can go wrong with a deviating part. So the company’s own team (the MRB) may propose using the parts, but where safety is concerned it does not decide. The permission is itself called a deviation.",
        },
        {
          q: "The red cage, the locked area for suspect parts, has been full for weeks. Which question to the department gets it empty the fastest?",
          options: [
            "“Which fault sends most of the parts here?”",
            "“Who decides on the oldest part, and on what day?”",
            "“Can the cage be bigger, so there is room again?”",
            "“Who put these parts here, and why?”",
          ],
          answer: "“Who decides on the oldest part, and on what day?”",
          why: "Parts stay there because nobody takes a decision. A name and a date force one, before people have forgotten which machine they came from. Looking for the cause is good for later: fewer parts will come in, but these are still there.",
        },
        {
          q: "An operator measures a part that is not good. He does not know since when things have been going wrong. In what order does he deal with it?",
          kind: "order",
          items: [
            "Put the part in quarantine",
            "Go back to the last good measurement and quarantine everything after it",
            "Sort the suspect parts",
            "Make a nonconformance report with the decision",
          ],
          why: "First you make sure this part goes no further. Then you find out which other parts may be bad: everything after the last good reading. Only once those are set aside can you sort them. And only after sorting do you know what to decide in the report.",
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
          why: "First the part has to stay put, so that it does not move on by accident. Then you look wider: could the customer have some of these too? Only then do you decide about the parts themselves. A small group does that together, because each sees something different: quality, cost, engineering.",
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
          model: { id: 'eng.quality.fmea.levers', after: 0 },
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
          q: "In a risk analysis (FMEA) every fault gets a score from 1 to 10 for detection. A forgotten washer is not checked anywhere; very rarely an operator happens to see it. Which score fits?",
          options: [
            "Around 2, because the chance that anyone sees it is small",
            "Around 1, because a forgotten washer has little effect",
            "Around 8, because the chance that anyone sees it is small",
            "Around 5, because sometimes someone sees it, sometimes not",
          ],
          answer: "Around 8, because the chance that anyone sees it is small",
          hint: "Detection scores the controls that exist today. How reliable is a chance glance, and which way does the scale run?",
          why: "With detection the scale runs the other way round from what you think: the smaller the chance that we find the fault, the higher the number. So a fault you do not see coming weighs more in the risk. How bad the effects are belongs to another score: severity.",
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
          why: "With a 1 the check almost certainly finds the failure before it reaches the customer. With a 10 nobody sees it. That way a high figure always means more risk. How often it happens and how bad it is sits in the two other scores.",
        },
        {
          q: "The glass in an oven door can break, and the shards can cut someone. In the risk analysis (FMEA) severity scores 9. Which action can lower that 9?",
          hint: "Severity is about the effect once the glass breaks. Which action touches that effect, not the chance or the check?",
          options: [
            "Check the glass with a camera at final inspection",
            "Train the assemblers to fit the pane carefully",
            "Choose thicker glass that breaks less easily",
            "Choose glass that breaks into small blunt pieces",
          ],
          answer: "Choose glass that breaks into small blunt pieces",
          why: "Severity is how bad it is when the glass does break. A camera improves detection, training reduces the chance. Thicker glass is a design change too, but if it does break, the shards are just as sharp. Glass that breaks into blunt pieces makes the consequence itself less bad.",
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
          why: "On paper you change a design or process quickly and cheaply. Once the machines have been bought, the same change costs far more. And after a complaint the damage is done. An FMEA filled in just for the approval file no longer prevents much.",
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
          why: "The three questions “how does it go wrong, what is the effect, what do we do about it” are the core of an FMEA. Here it goes per process step, so it is a process FMEA. The other three work with measurements; here a team thinks ahead, before anything goes wrong.",
        },
        {
          q: "A team multiplies severity, occurrence and detection into a risk number (RPN). A fault that can injure someone and a scratch both get 40. A colleague wants to use Action Priority (AP). What is true? Select all that apply.",
          kind: "all",
          options: [
            "A rare injury and a scratch that is common can score the same",
            "With AP the two faults get the same number again",
            "AP gives high, medium or low instead of a number",
            "AP looks at severity first, so the injury weighs more",
            "A score of 40 is low, so both faults may stay",
          ],
          answers: [
            "A rare injury and a scratch that is common can score the same",
            "AP gives high, medium or low instead of a number",
            "AP looks at severity first, so the injury weighs more",
          ],
          why: "A serious fault that is rare can end up at the same number as a scratch that is common. Leaving it because the number is low is dangerous: someone can get hurt. AP reads the outcome from a table that starts with severity. That way such a risk does not vanish at the bottom of the list.",
        },
        {
          q: "A fault gets three scores from 1 to 10: severity 9, occurrence 3 and detection 8. A high detection score means the fault is easily missed. At present someone only checks it by eye. What is the best next step?",
          options: [
            "Leave the fault, because the chance of it is small",
            "Train the operators to look more carefully",
            "Lower the severity score on paper",
            "Let a sensor do the check instead of a person",
          ],
          answer: "Let a sensor do the check instead of a person",
          why: "The consequences are serious and eyes miss things now and then, even after training. A sensor looks just as sharply at every part. Better still is a device that stops the fault from arising: a poka-yoke. Another number on paper does not change the risk.",
        },
      ],
      practice: [
        {
          q: "In an FMEA (risk analysis) a possible fault gets three scores. You take three actions. Which score does each action lower?",
          kind: "match",
          pairs: [
            ["Changing the design, so that a part that comes loose stays hanging and does not fall", "Severity: how bad the consequence is"],
            ["A jig the part fits into in only one way", "Occurrence: how often the fault happens"],
            ["A camera that checks each part", "Detection: how well you find the fault"],
          ],
          why: "If the loose part stays hanging, the fault is still there, but nothing falls on anyone. The jig makes it almost impossible to make the fault. The camera prevents nothing: it only finds the fault sooner.",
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
          q: "With a test you find out how much a measuring instrument itself varies (gauge R&R). The result is 45% of the tolerance. A part measures just inside the limit. What do you know about that part now?",
          hint: 'How far off can a single reading be, compared with the room the part has?',
          options: [
            "It is good, because the reading is inside the limit",
            "It is good, once a second operator approves it",
            "It may in reality be outside the limit after all",
            "It is bad, because 45% calls for a stricter limit",
          ],
          answer: "It may in reality be outside the limit after all",
          why: "Measure the same part again, and the result can be quite different. So close to a limit you do not know whether it is good or bad. A second operator measures with the same variation. Above 30% a gauge counts as not acceptable. So improve the measurement first.",
        },
      ],
      parts: [
        {
          id: "plan",
          title: "The control plan",
          model: { id: 'eng.quality.controlplan.plan', after: 0 },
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
          q: "A supplier makes pins of 8 ±0.015 mm and says they hardly vary. He measured them with a calibrated caliper that reads in steps of 0.01 mm. Almost every reading is 8.00. Do you believe him?",
          options: [
            "Yes, because the caliper is calibrated, so the readings are right",
            "Yes, because most pins are on the nominal size",
            "No, because a few readings are off, so the process is unsteady",
            "No, because this caliper cannot see small differences between pins",
          ],
          answer: "No, because this caliper cannot see small differences between pins",
          hint: "What would this caliper show for two pins that differ by three thousandths of a millimetre?",
          why: "A pin of 7.996 and one of 8.004 both read 8.00. So the spread looks smaller than it is. Rule of thumb: read in steps of at most a tenth of the tolerance, here 0.003 mm. Calibrated means it reads correctly, not that it reads finely enough.",
        },
        {
          q: "A test shows that a measuring tool itself adds noise worth 20% of the tolerance. Up to 10% is good, above 30% is unusable. A better tool is expensive. What is the best conclusion?",
          options: [
            "It is unusable for separating good from bad",
            "It is good, because it is under 30%",
            "It will not do, because it is above 10%",
            "It will do, if the size is not too important",
          ],
          answer: "It will do, if the size is not too important",
          why: "Between 10 and 30% it is a trade-off. For a size that little depends on, an expensive tool is a waste. For a size that affects safety you do pay for it: you do not want to approve a bad part there. The test is called a gauge R&R.",
        },
        {
          q: "A control plan says what you check at a process step. One line reads: every hour the operator checks a thread with a thread ring gauge. At night the ring does not fit, and everyone does something different. What is missing from that line?",
          hint: "The operator did measure, and found something wrong. What must the line tell him then?",
          options: [
            "A finer measuring instrument than a thread ring gauge",
            "A reaction plan: what to stop, set aside and whom to call",
            "A higher frequency, for instance six times an hour",
            "A second operator who checks the threads again",
          ],
          answer: "A reaction plan: what to stop, set aside and whom to call",
          why: "The reaction plan says what happens on a deviation. Measuring more often or more finely does not help if nobody knows what to do with a wrong part. So write it in the same line, and people can carry on with it even in the middle of the night.",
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
          why: "One good trial part says little. The customer wants to know whether it works a thousand times, on the real machines and at the real pace. That is why it contains measurements, a risk analysis and a control plan. Price and certificate are arranged elsewhere.",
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
          why: "The rule of thumb: read to a tenth of the tolerance, here 0.01 mm. With steps of 0.05 mm you see just two steps in the whole range. Repeating and averaging helps if readings vary by chance, but it does not make the steps smaller.",
        },
      ],
      practice: [
        {
          q: "You are looking through a supplier’s quality papers for a new part. What does each of these terms mean?",
          kind: "match",
          pairs: [
            ["Repeatability", "How much one person varies when measuring the same part again"],
            ["Reproducibility", "How much people differ from each other on the same part"],
            ["PSW", "The sheet the supplier signs to say the requirements are met"],
            ["Control plan", "The table of what you check and what you do about a deviation"],
          ],
          why: "If one person already differs from themselves, it is often the measuring tool. If people differ from each other, they do not measure in the same way. Only when the measuring is right does the control plan mean anything. With the PSW the supplier vouches for the whole package.",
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
          q: "A customer received a part without a bolt. The report gives as cause: “operator forgot the bolt”, and as measure: “operator retrained”. The operator is experienced and knew the instruction well. Which question do you ask the team?",
          options: [
            "“How do we know the training was understood?”",
            "“Will the other operators get this training too?”",
            "“How could this happen, and why did nothing notice?”",
            "“Is the bolt clear enough in the instruction?”",
          ],
          answer: "“How could this happen, and why did nothing notice?”",
          why: "An experienced operator who knows the instruction can still forget something. Training does not change that, for him or for the others. So look in the process: why was it possible, and why did nothing stop the part? Checking the instruction fits when people did not know the step.",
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
          model: { id: 'eng.quality.eightd.whys', after: 0 },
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
          why: "Finding the cause can take weeks. During that time the customer must not get any more bad parts. So first you sort or block the stock: that is step D3. It does not solve the problem, but it gives you time to search properly.",
        },
        {
          q: "A customer complains about scratches. Before your team looks for a cause, it first describes the problem. What belongs in that description? Select all that apply.",
          kind: "all",
          options: [
            "Where and when the scratches arise",
            "Who is to blame for the scratches",
            "Where there are no scratches, though you would expect them",
            "Which action you are going to take",
            "How many parts have scratches",
          ],
          answers: [
            "Where and when the scratches arise",
            "Where there are no scratches, though you would expect them",
            "How many parts have scratches",
          ],
          why: "If the parts from machine 1 have scratches and those from machine 2 do not, you already know where to look. That is why you also write down where the problem is not. Someone to blame or an action is too early now: you do not know the cause yet.",
        },
        {
          q: "In a plant a hole is drilled too big. The operator measures every hole straight after drilling. Then there is a final inspection of a sample. Still, it is the customer who finds the defect. Which place is the escape point?",
          hint: "Two questions: where did the defect arise, and why did it still reach the customer? The escape point belongs to one of them.",
          options: [
            "The drilling machine, which made the hole too big",
            "The measurement by the operator, straight after drilling",
            "The final inspection, which takes a sample",
            "The check at the customer, which found the defect",
          ],
          answer: "The measurement by the operator, straight after drilling",
          why: "The defect arose at the drilling, but the escape point is the first check that should have found it and let it through. That is the measurement straight after drilling. The final inspection missed it too, but only takes a sample. A good 8D improves both: where the defect arose and where it slipped away.",
        },
        {
          q: "A tap is the tool that cuts screw thread. The team thinks a worn tap causes the missing thread. When is that cause proven?",
          options: [
            "When everyone in the team agrees",
            "When the supplier of the tap admits the cause",
            "When 5 whys end at the operator",
            "When the tap switches the defect on and off",
          ],
          answer: "When the tap switches the defect on and off",
          why: "With the worn tap the defect comes back, with a new tap it stays away. That shows that the tap really does it. If everyone agrees, or the supplier admits it, what you have is still a hunch.",
        },
        {
          q: "In manual assembly a cap sometimes ends up upside down on a pump. The design of the cap may still be changed. The team wants the error to stop occurring. Which measure is the strongest?",
          options: [
            "A training with photos of a right and a wrong cap",
            "A camera that stops a pump with a wrong cap",
            "A notch so that the cap fits in just one way",
            "A second operator who checks the caps after assembly",
          ],
          answer: "A notch so that the cap fits in just one way",
          why: "With a notch the cap cannot go on the wrong way, even when someone is tired or new. Such a feature is called a poka-yoke. A camera is the best second choice, for example if the design is fixed, but it finds the error once it has been made. Training and checking depend on attention.",
        },
        {
          q: "A customer gets parts that do not fit. You solve that in fixed steps. What is the right order?",
          kind: "order",
          items: [
            "Describe what is wrong, and where and how often",
            "Make sure the customer gets no parts with this problem for now",
            "With the customer protected, look for the cause",
            "Choose an action that takes away this cause",
            "Carry out that action and check that it works",
          ],
          why: "Without a description you do not know which parts to hold back. Searching takes time, so you protect the customer first. Choosing an action before you know the cause is guessing. This approach is called 8D; these are steps D2 to D6.",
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
          why: "There are two questions: why did the fault arise, and why did nobody stop it? By asking on you find the cause, with the escape point the gap in your checks. Then you take away the cause. A poka-yoke does that best, because it does not depend on attention.",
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
