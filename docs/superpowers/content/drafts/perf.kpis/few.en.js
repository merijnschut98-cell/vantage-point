// perf.kpis (English), topic K1 The few that matter: three new lessons (Werkkennis, Gevorderd, Expert). Draft, not registered anywhere yet.
export default {
  lessons: [
    {
      id: 'perf.kpis.choose',
      gist: 'Keep the numbers a team can move, that change a decision and that have an owner.',
      title: 'Choosing and retiring numbers',
      pre: [
        {
          q: 'A team that runs a press in a plant has twelve numbers on its board and the team lead wants to keep five. Which question helps most in choosing?',
          options: ['Which number does management mention most often in meetings?', 'Which number is the easiest to pull from the systems and show?', 'For which number does the team act differently when it moves?', 'Which number has been on the team board the longest?'],
          answer: 'For which number does the team act differently when it moves?',
          why: 'A number steers only when someone acts differently because of it. How often management mentions it, how easy it is to measure and how long it has been there say nothing about that.',
        },
      ],
      parts: [
        {
          id: 'tests',
          title: 'Three tests for each number',
          teach: [
            'At Basis level you learned that a number nobody acts on is a reporting number. Now you choose. A press team at a parts manufacturer has a long list and you pick the few that steer. Use three tests per number. One: can this team move it this week? Two: does a decision change when it rises or falls? Three: does someone with a name answer for it?',
            'If a number passes all three, it is a steering number for this team. If it fails the first test, someone else steers on it and it goes to the report. If it fails the second, nobody would miss it and it can go. If it has no owner, find one first. The second test fits Hubbard’s (2014) idea: a measurement matters because it can change a decision.',
          ],
          why: [
            'Each test covers a different gap. What the team cannot move leaves it helpless, what changes no decision is noise, and what has no owner gets left lying.',
            'This way every number lands where someone can do something with it. No information is lost, it just reaches the person who can act on it.',
          ],
          simpler: [
            'Think of a car dashboard. The driver watches speed and fuel, not the tyre pressure of three years ago. What you can do now, what changes a choice and who is responsible: those are the three questions.',
            'Think of a letter in the wrong mailbox. The information exists, but at the wrong neighbour. You hand it to whoever can act on it, and bin it if nobody wants it.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'twelve',
          title: 'From twelve to five',
          teach: [
            'Sort a long list into three bins: steer, report and drop. Run each number through the three tests and put it in the bin that fits. Then look at the steer bin. If it holds ten numbers, you were too lenient: a rule of thumb from practice says a team steers on about three to seven numbers. Test those ten again with the question of which really gives a different decision.',
          ],
          why: [
            'A rough sort into three bins is faster than discussing every number separately and forces a choice. A large steer bin shows that the tests were applied too leniently.',
          ],
          simpler: [
            'Think of clearing out a cupboard. You make three piles: keep, attic and bin. If almost everything is still in the keep pile, you were not strict enough and you start again.',
          ],
          example: {
            kind: 'worked',
            text: 'The press team of a parts manufacturer has twelve numbers on its board. Each week a quarter of an hour of the meeting goes on reading them out.\n\nSteer, five numbers: unplanned downtime in minutes per day, first-time-right in percent, the share of jobs that start with material and tooling ready, adherence to the press schedule and changeover time per tool change. The team can move them this week, they change a decision and a shift lead owns each one.\n\nReport, four of the twelve numbers: delivery reliability to the customer, energy use, complaints per quarter and revenue. Planning, facilities and sales steer on these. The team sees them in the report.\n\nDrop, three numbers: total run hours, number of meetings and average hall temperature. Nobody does anything differently when they move.\n\nFive steering numbers sit within the rule of thumb, and the weekly meeting now covers what there is to do.',
            split: 'Report, four of',
          },
          ask: ['r1', 'r4', 'c1'],
        },
        {
          id: 'retire',
          title: 'Retiring a number',
          teach: [
            'There are two ways to take a number off the board. It goes to the report if someone else needs it: management, a customer, a regulator or the department that can move it. It goes altogether if nobody does anything with it. Ask two questions about each number: who reads this, and what do they do differently because of it? No answer means the number goes.',
            'Keep a short list of what leaves, with the date, the reason and the owner’s name. Then anyone who misses a number can find it and knows why it went. Tell the owner before the board changes, not only in the meeting. That way nobody learns the news from an empty slot on the wall.',
          ],
          why: [
            'This way you lose no information that someone really needs and you remove the noise nobody uses. The two questions quickly show which of the two it is.',
            'A list with a date and a reason removes the fear that the number is gone for good. An owner who hears it from you feels included and not bypassed.',
          ],
          simpler: [
            'Think of the drawer of old cables. If a cable fits a device someone uses, it goes in the box with that device. If it fits nothing, it goes in the bin.',
            'Think of moving house. You write down which box holds what, so you know later where the scissors are. And you tell the neighbours beforehand that the van is coming, instead of surprising them.',
          ],
          ask: ['r2', 'c2'],
        },
        {
          id: 'no',
          title: 'Who says no, and why',
          teach: [
            'Say you propose dropping a number and the shift lead says: “It belongs there.” Do not argue about the tests. Ask: “What do you do differently when this number rises or falls?” Usually one of three answers comes. Someone outside asks for it, so it goes to the report. It is there to be safe, so it can leave the board with a way back. Or there is no answer: then it does not steer, and it goes to the report if someone else reads it, or else it goes.',
            'When in doubt, a trial often works well, though it is not the only way: for example six weeks off the board, still in the report, and then see whether anyone misses it. That way the decision is not final. This is about one team’s board and one shift lead. How to clean up a director’s whole board, where owners lose visibility, you learn at Expert level.',
          ],
          why: [
            'A question about what someone else will do moves the talk from taste to behaviour. The answer shows whether a number steers, is asked for or does nothing.',
            'A trial makes the decision small and reversible, and lets the shift lead see for themselves whether they miss the number. Experience convinces more than an argument.',
          ],
          simpler: [
            'Think of a colleague who says the old printer must stay. You do not ask whether it is needed, but who used it last month. A name or an empty spot gives the answer.',
            'Think of a trial subscription. You do not cancel for good, you try a while without and see whether you miss it. If you miss nothing, you cancel. If you miss something, you put it back.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What you hear in the plant: “Somebody once asked for every number on that board. So which one do you want to remove?”',
      recall: [
        {
          q: 'A team that runs a press in a plant is given the number “delivery reliability to the customer, % per month”. The planning and transport departments determine most of it. What do you do with this number for the team board?',
          options: ['Keep it on the board, because it directly affects the customer', 'Move it to the report, because the team cannot move it', 'Drop it, because the team does not own it', 'Keep it on the board and name planning as owner'],
          answer: 'Move it to the report, because the team cannot move it',
          why: 'The team cannot move this number: planning and transport steer on it. In the report the team still sees it. Leaving it on the board makes the team responsible for something it has no grip on.',
        },
        {
          q: 'From twelve numbers on a team board you picked ten as numbers to steer on. That is too many to really follow in a weekly meeting. What is the wisest next step?',
          options: ['Keep the ten, because they came through your first selection', 'Look for two more numbers that the team can move', 'Split the board in two, with five numbers per board', 'Choose more strictly: which number really gives a different decision?'],
          answer: 'Choose more strictly: which number really gives a different decision?',
          why: 'Ten numbers to steer on is a lot for one team: you probably chose too leniently. Looking more strictly at which number really changes someone’s decision sharpens the choice. Splitting hides the problem, and adding more makes it worse.',
        },
        {
          q: 'The number “energy use per month” sits on the board of the team that runs the press. The facilities department already reports it to management and the team cannot move it. What do you do with it?',
          options: ['Move it from the board to the report, where management reads it', 'Remove it from the board and the report, because the team does not miss it', 'Leave it on the board and name facilities as owner of the number', 'Leave it on the board, with a target and an owner next to it'],
          answer: 'Move it from the board to the report, where management reads it',
          why: 'Someone else needs this number, so it goes to the report and not away. A target or another owner does not change the fact that the team cannot move it.',
        },
        {
          kind: 'best',
          q: 'The shift lead wants to keep the number “meetings per month” on the team board: “It belongs there.” What is the best reaction?',
          options: ['Explain that the number does not meet the demands for the board', 'Ask what they do differently when the number rises or falls', 'Take it off the board for six weeks and see whether anyone misses it', 'Leave the number and drop a different one'],
          answer: 'Ask what they do differently when the number rises or falls',
          close: 'Take it off the board for six weeks and see whether anyone misses it',
          why: 'The question lets them see for themselves whether a decision hangs on this number, without a fight about rules. The six-week trial is almost as good and wins if they hold their ground.',
        },
        {
          q: 'A good number for a team: the team can move it this week, a decision hangs on it and someone owns it. The shift lead of the press team is the owner. Which number qualifies?',
          options: ['Unplanned downtime of the press per day', 'Customer complaints about the plant per quarter', 'Revenue of the plant in euros per month', 'Total run hours of the press per month'],
          answer: 'Unplanned downtime of the press per day',
          why: 'The team can move downtime this week, a decision hangs on it and the shift lead owns it. Complaints and revenue are driven by others, and run hours change nothing about what anyone does.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'You check for each number whether it belongs on the team board. Some numbers lack something. What do you do with the number in each situation?',
          pairs: [
            ['The team cannot move it, but another department steers on it', 'To the report'],
            ['Nobody, in or outside the team, decides anything differently because of it', 'Drop it'],
            ['There is no name next to it', 'Find an owner first'],
            ['None of those three things is lacking', 'Keep it as a steering number'],
          ],
          why: 'If the team cannot move it, someone else steers on it and it goes to the report. If no decision changes, it can go. Without a name nobody looks at it, so find an owner first. When all is in order, the team can steer on it.',
        },
        {
          kind: 'all',
          lintOk: 'select-all: each option is judged on its own, the wording differs on purpose',
          q: 'The team that runs a press in a plant is given six more numbers. Which of them can the team steer on itself? Choose all the correct answers.',
          options: [
            'Share of jobs that start with material ready',
            'Revenue per quarter',
            'Press scrap in percent per shift',
            'Number of customer complaints per year',
            'Average temperature in the hall',
            'Energy use of the plant per month',
          ],
          answers: ['Share of jobs that start with material ready', 'Press scrap in percent per shift'],
          why: 'The team can move material ready at the start and scrap this week and a decision hangs on both. Revenue, complaints and energy are driven elsewhere, and hall temperature changes no decision.',
        },
        {
          kind: 'order',
          q: 'You take a number off the board. Put the steps in the right order.',
          items: [
            'Ask who reads it and what they do differently because of it',
            'Decide: to the report or gone',
            'Tell the owner before the board changes',
            'Take it off the board and add it to the list of what left',
          ],
          why: 'First you know who uses it, then you choose where it goes, then the owner hears it from you and only then does the board change, with a note so it can be found again.',
        },
      ],
      situation: {
        scene: 'You are at a grid operator, helping the team that plans new connections. The board has fourteen numbers, from number of requests to customer satisfaction per year. The team lead says half of the weekly meeting goes on reading them out.',
        ask: 'How do you get the team to a shorter board?',
        model: 'I go through the fourteen numbers with the team lead using three questions: can the team move it this week, does a decision change and is there a name next to it? What passes stays on the board, I expect five or six. What someone else steers or what is required goes to the report. The rest we remove, with a list of what left and why. First I talk to the owners, then comes the meeting.',
        rubric: [
          'Uses the three tests to sort into steer, report and drop',
          'Keeps a small number of steering numbers, each with a name next to it',
          'Records what leaves and talks to the owners first',
        ],
        pushback: {
          lines: [
            '“The regional manager asks about customer satisfaction. If you take it off, I will get questions about it.”',
            '“The material number belongs to purchasing, not to us. But if it is not on our board, nobody watches it.”',
          ],
          model: '“Customer satisfaction does not disappear. It goes to the report, because the team can do nothing about it this week, and there you can show it to the regional manager. For the material number I ask purchasing who acts on it, and we still see it in the report. If a shortage hits your week, we agree that this person raises it in the weekly meeting.”',
          rubric: [
            'Says where the number goes instead of letting it vanish',
            'Ties the choice to what the team can move this week',
            'Gets a name next to the number that someone else steers',
          ],
        },
      },
      sayIt: 'Explain to a shift lead in 60 seconds how you pick, from twelve numbers, the few the team steers on.',
      terms: [
        { term: 'Steering number', def: 'A number that passes the three tests: the team can move it, it changes a decision and it has an owner.' },
        { term: 'Reporting number', def: 'A number someone else needs or drives; the team sees it in the report but does not steer on it.' },
        { term: 'Three tests', def: 'Can the team move it this week, does a decision change, and is there a name next to it?' },
      ],
    },
    {
      id: 'perf.kpis.basket',
      gist: 'Decide the set, not one number: give every push number a guard and let the sets per level connect.',
      title: 'A set that guards itself',
      pre: [
        {
          q: 'A plant director has ten teams that each do very different work. They want all of them to get the same set of five numbers. What is the biggest risk of that choice?',
          options: ['The teams become harder to compare side by side', 'The sets soon grow back into a long board', 'Teams start to count a number with the same name differently', 'Teams steer on numbers they cannot move'],
          answer: 'Teams steer on numbers they cannot move',
          why: 'A standard set does not fit every team, so some of the numbers lie outside what the team can move. Comparing actually gets easier, and growing back and own counting rules are the risks of local sets.',
        },
      ],
      parts: [
        {
          id: 'guard',
          title: 'Every push number a guard',
          teach: [
            'A number a team is steered on is a push number: it pulls the work one way. For each push number ask: how can I improve this number without improving the work? With parts per hour that is working faster with more scrap. The number that shows it is the guard. Standard pairs are output with quality, speed with safety and cost with service. So you choose the guard for the push number, not the other way round.',
            'A guard is more reliable if someone other than the person judged on the push number measures it: let the next step or the quality department count the scrap. Also agree beforehand what red means for the guard: a green push number with a red guard does not count as green. In a project this is called a balancing measure (Projects, Measure). On a team board it stays and has an owner.',
          ],
          why: [
            'A push number can turn green in two ways: by better work or by pushing something aside. The guard shows which of the two it is.',
            'Whoever is judged on the push number has an interest in a good-looking guard. And without an agreement about red, the guard loses to the push number as soon as it gets busy.',
          ],
          simpler: [
            'Think of a pupil who wants to finish a test as fast as possible. Finishing quickly says nothing as long as nobody counts the mistakes. The number of mistakes guards the speed.',
            'Think of a cook who judges whether their own food looks good enough. A guest at the table judges more honestly. And agreeing what happens when the guest complains avoids an argument afterwards.',
          ],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'levels',
          title: 'A set per level',
          teach: [
            'A director, a regional manager and a team each have their own set. The director of a grid operator watches customer minutes lost. The regional manager watches the share of outages restored within the agreed repair time. The team watches what it can move this week. Each set holds different numbers, not the same numbers in a smaller size.',
            'The sets still connect. Each team number explains part of the number above it. The outage crew watches the time to the first technician on site, with repeat outages within thirty days as the guard. Planning watches jobs done on the planned day and the maintenance crew watches preventive maintenance on time. That draws a line from team to director. How goals run along that line belongs to Goals and targets.',
          ],
          why: [
            'A director decides about the whole region and a team about the coming week. Each level therefore needs numbers that fit its own decisions.',
            'A team number that has nothing to do with the number above it can be green while the goal does not move. Connection shows whether the team’s work counts.',
          ],
          simpler: [
            'Think of a bus with a driver, a road manager and a passenger. The passenger looks at the arrival time, the driver at the road ahead. They need different numbers and still share the same journey.',
            'Think of a relay race. Each runner runs their own stretch, but the stretches add up to the finishing time. A runner who runs somewhere else does not help the team.',
          ],
          pictures: [
            {
              id: 'perf.kpis.basket.levels',
              alt: 'Tree with customer minutes lost at the top and three teams below it, each with their own numbers: outage crew, planning and maintenance crew.',
            },
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'standard',
          title: 'Standard or local',
          teach: [
            'A standard set for all teams makes comparing and adding up easy, and you build it only once. The drawback: a team may steer on numbers it cannot move and does not feel them as its own. A local set is owned and movable, but you cannot lay the teams side by side and the sets grow back into a long board. So you choose between comparable and the team’s own.',
            'A common middle way: a small common core of two or three numbers for comparison, plus a few local numbers with their guards. First ask what the board above needs in order to add up and what the team can move itself. What must add up becomes the core. The rest may be local.',
          ],
          why: [
            'The choice is a trade, not right or wrong. Whoever wants more comparability gives up ownership, and the other way round.',
            'A small core gives the director what they need to compare and leaves the teams room for what they really move. You separate the two wishes instead of choosing one.',
          ],
          simpler: [
            'Think of a national test at school. It lets you compare schools, but says little about what a class should learn this week. A teacher also needs their own assignments.',
            'Think of basic kit for hikers: map, water, jacket. On top of that everyone packs what their own route needs. That way the groups are comparable and still prepared.',
          ],
          example: {
            kind: 'faded',
            text: 'A grid operator has three outage teams in three regions. Each region has its own set of eight to twelve numbers. The regional director wants one standard set of five numbers so they can compare the teams. The teams say that three of the five are determined by the grid layout and the customer mix and that they can do nothing about them.',
            ask: 'Which set do you propose, and what do you do about the guards?',
            reveal: 'Propose a core of two that adds up and that the team can influence itself, for example the share of outages within the repair time and the time to the first technician on site. Add two or three local numbers per team that the team can move, each with a guard such as repeat outages. The three numbers that the grid layout determines go to the director’s report. Agree who may change the core and check after a quarter whether the teams do anything with it.',
          },
          ask: ['r3', 'c2'],
        },
        {
          id: 'test',
          title: 'How to test a set',
          teach: [
            'Neely, Gregory and Platts (1995) look at a measurement system on three levels: the single measure, the set as a whole and how that set fits the environment it works in. A list of good single numbers is therefore not yet a good set. Test the set itself. One: can the team turn everything green while the goal above does not move? Then a number is missing. Two: can a push number improve without a guard noticing? Then a guard is missing.',
            'Three: does a decision get worse if you remove a number? If not, it can go. Repeat these tests after a quarter, because teams learn to play a set. How that works belongs to Behaviour and incentives. A test you do only once does not last long.',
          ],
          why: [
            'A set can consist of good numbers and still show the wrong thing. Only the set as a whole answers the question of whether the team is doing the right thing.',
            'Teams quickly learn which numbers count and adjust their work to them. A set that is right today can have gaps in a quarter.',
          ],
          simpler: [
            'Think of a shopping list that has everything you wanted to buy, yet no dinner can come out of it. Every item is fine, but the list as a whole is not. So look at the list, not at each item separately.',
            'Think of a timetable that was right last year. This year the lessons have moved and suddenly there are gaps. So look at it again each season.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What you hear in the meeting: “One set for all teams, then I can lay them side by side.”',
      recall: [
        {
          q: 'The planning team of a grid operator steers on “jobs done per week” and the team lead wants that number even higher. You want to see whether that comes at a cost. Which second number do you put beside it?',
          options: ['The number of jobs scheduled for next week', 'The average travel time of the technicians per job', 'The number of repeat visits for unfinished work', 'The number of technicians employed'],
          answer: 'The number of repeat visits for unfinished work',
          why: 'Doing more jobs can come at the cost of finished work, and repeat visits show that. Travel time and headcount say nothing about it. Such a second number is called a guard.',
        },
        {
          q: 'A press team is judged on parts per hour. As a check number against careless work, scrap stands beside it, the rejected parts in percent. The operators count that scrap themselves. What is the problem here?', hint: 'Look at who counts what, and who gains from the result.',
          options: ['Those judged on parts per hour count the check number themselves', 'Scrap is a number that comes too late to steer with in the same week', 'A check number must be an average over a shift and not a percentage', 'Two numbers for one team are too many to follow in a meeting'],
          answer: 'Those judged on parts per hour count the check number themselves',
          why: 'As long as the operators count the scrap themselves, it can look better than the work is. Another counter, such as the quality department, solves that. Such a check number is called a guard, and it is needed.',
        },
        {
          kind: 'best',
          q: 'The regional director steers on customer minutes lost: the minutes customers are without power. The outage team wants to take over exactly that one number, so that everyone speaks the same language. Which answer is best?',
          options: ['Take the same number, so team and director speak the same language', 'Choose an own team number that explains customer minutes, with a check', 'Let the team choose a free number that it finds convenient', 'Split customer minutes per crew and judge the crew leads on it'],
          answer: 'Choose an own team number that explains customer minutes, with a check',
          close: 'Take the same number, so team and director speak the same language',
          why: 'Customer minutes depend on weather, grid layout and other crews. A team number such as the time to the first technician on site does move with the team and explains part of it. The shared number wins if the team is small and largely determines customer minutes itself.',
        },
        {
          q: 'Four regions of a grid operator each want their own set. The director wants to compare, but the regions differ strongly in grid type and customer mix. Which approach fits best?',
          options: ['One standard set for the regions, because comparing comes first', 'A set per region; the director compares them afterwards by hand', 'The same set for the regions for a year and then their own numbers', 'A small core for comparison and a few own numbers per region'],
          answer: 'A small core for comparison and a few own numbers per region',
          why: 'The core gives the director the comparison and the own numbers keep the regions owners of what they can move. A standard set ignores the differences, a fully separate set makes comparing impossible.',
        },
        {
          q: 'A team gets green on all its numbers for four weeks in a row, but the region’s goal gets no closer. What is your first conclusion about the team’s numbers?',
          options: ['The team is probably not working hard enough to reach it', 'The region should get a lower goal for this year', 'They lack a number that really moves the region’s goal', 'The limits for green were chosen too strictly for this team'],
          answer: 'They lack a number that really moves the region’s goal',
          why: 'Everything green while the region’s goal stands still means the team measures the wrong things. More effort, a lower goal or other limits do not close that gap.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'A team pushes hard on one number. You choose a second number beside it that shows whether this goes wrong. Put the steps in the right order.',
          items: [
            'Choose the number the team is going to push',
            'Ask how that number can improve without better work',
            'Choose a second number that would show that',
            'Let someone outside the team measure that second number',
            'Agree with that person when the outcome counts as red',
          ],
          why: 'First the number you push, then the question of how it can improve the wrong way, then the second number that shows it, the guard. After that the independent counter and finally the rule for red.',
        },
        {
          kind: 'match',
          q: 'Match each level to a number that fits it.',
          pairs: [
            ['Director of the grid operator', 'Customer minutes lost per year'],
            ['Regional manager', 'Share of outages within the agreed repair time'],
            ['Outage crew', 'Time to the first technician on site'],
          ],
          why: 'Each level steers on the number that fits its decisions, and each number explains part of the number above it.',
        },
        {
          kind: 'all',
          q: 'You are considering a common core: a few numbers that each team measures the same way. Which reasons speak for it? Choose all the correct answers.',
          options: [
            'Management wants to lay teams side by side',
            'A standard number feels more like the team’s own',
            'The number must be able to add up to the level above',
            'With a core, a team needs no check number of its own',
            'One fixed definition reduces argument about what counts',
          ],
          answers: [
            'Management wants to lay teams side by side',
            'The number must be able to add up to the level above',
            'One fixed definition reduces argument about what counts',
          ],
          why: 'Comparing, adding up and a shared definition are reasons for a core. Ownership is actually an advantage of local numbers, and a check number stays needed as soon as a team pushes a number.',
        },
      ],
      situation: {
        scene: 'You are an adviser at a parts manufacturer. The presses and the paint line each have their own board. The plant director wants both boards to show the same six numbers so they can compare them. The shift leads say that three of the six are not moved by them.',
        ask: 'What do you propose?',
        model: 'I propose a core of two numbers that both teams can move and the director can add up, such as first-time-right and adherence to the production schedule. On top of that each team gets two or three of its own numbers, each with a guard that someone outside the team measures. The three numbers the teams do not move go to the report. After a quarter we test whether the set still holds.',
        rubric: [
          'Chooses a small common core for comparison',
          'Gives each push number an independently measured guard',
          'Puts numbers the team does not move in the report and plans a test after a quarter',
        ],
        pushback: {
          lines: [
            '“With separate numbers per team I cannot put the presses and the paint line side by side.”',
            '“Having someone else measure costs extra work. Just let the crew count its own scrap.”',
          ],
          model: '“You can compare on the core: those two numbers are the same for both teams. The local numbers are for steering, not for ranking. A crew that is judged on a number and counts its own guard can make it look better than the work is. The count by someone else can stay small, for example what the next step rejects.”',
          rubric: [
            'Points to the core as the place to compare',
            'Explains why someone else measures the guard',
            'Keeps the extra work small with a count that is easy to do',
          ],
        },
      },
      sayIt: 'Explain to a plant director in 60 seconds why a team needs two numbers instead of one, and who measures the second.',
      terms: [
        { term: 'Push number', def: 'A number a team is steered on and that pulls the work one way.' },
        { term: 'Guard', def: 'The number that shows whether a push number was improved at the cost of something else, measured by someone other than whoever is judged on the push number.' },
        { term: 'Common core', def: 'A few numbers that all teams share so they are comparable and can be added up; on top of that teams may choose local numbers.' },
      ],
    },
    {
      id: 'perf.kpis.prune',
      gist: 'Pruning is political: every number has an owner who loses visibility, so start with what happened when it went red.',
      title: 'An inherited board of 46 numbers',
      pre: [
        {
          q: 'A new manager wants to cut a board of 46 numbers to nine. Where is she most likely to meet resistance?',
          options: ['People feel their own work becomes less visible', 'The numbers are hard to remove from the system', 'She has too little data to choose the right nine', 'Management wants a new dashboard, not a shorter list'],
          answer: 'People feel their own work becomes less visible',
          why: 'A number is also a bit of status for its owner. Resistance is therefore often about visibility and recognition, not about technology.',
        },
      ],
      parts: [
        {
          id: 'grow',
          title: 'Why boards grow',
          teach: [
            'Boards grow because adding is cheap and removing feels risky. After an incident a number is added, after a new manager another, a new system supplies dozens for free and a regulator demands a few. Each number had a good reason at the moment it arrived. Nobody is given the job of making the whole smaller.',
            'So a senior’s first question about an inherited board is not “what can go?” but “who is in charge of the board as a whole?” Usually the answer is: nobody. First agree who is board manager: one name, who also watches the limit on the number of numbers. Without that agreement the board grows back after your cleanup.',
          ],
          why: [
            'Adding costs nothing and gives a feeling of control, removing can turn into a missed warning. That difference in risk keeps pushing a board in one direction.',
            'Whoever does not manage the whole cannot remove anything without someone feeling ambushed. A manager with a limit makes a cleanup last.',
          ],
          simpler: [
            'Think of an attic. Putting something up there takes a minute. Taking something down takes an afternoon and the fear that you will need it tomorrow. That is why it fills up.',
            'Think of a shared office fridge. Nobody cleans it because nobody is in charge. Only when someone is given that job does it stay clean.',
          ],
          ask: ['r0'],
        },
        {
          id: 'question',
          title: 'The question for each number',
          teach: [
            'Ask the pruning question about every number: “When this number went red last time, what did someone do?” If the owner names an action with a name, the number steers and stays. If they say it was discussed, it is a reporting number: it keeps people informed but steers nothing. If nobody knows, it is a candidate to drop.',
            'A second question helps when the first answer stays vague: “Who would notice if this number were gone tomorrow?” A name means someone uses it and you speak to that person beforehand. No name means it can go. Ask both without judgement: it is about the number, not the owner, and an honest “I don’t know” is a useful answer.',
          ],
          why: [
            'A number that never led to an action has never steered, however often it was looked at. The past is the evidence you can check.',
            'The question of who would miss it shows whom you must talk to and whom not. Without judgement people dare to say that they do not use a number themselves.',
          ],
          simpler: [
            'Think of a smoke alarm that beeps often but that nobody ever reacts to. Then it protects nobody. Ask what happened the last time it went off.',
            'Think of a subscription you cancel. The question of who will miss it names the people you need to call. If it stays quiet, you simply cancel.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'lose',
          title: 'Who loses what',
          teach: [
            'Behind every number is someone who loses something when it goes. The owner loses visibility: the quality manager’s number is partly the reason quality has a seat at the table. Whoever demands a number, a regulator or a customer, loses certainty. The user loses a signal they trust. For some, dropping a number therefore feels like a verdict on their role, even when you do not mean it that way.',
            'Make a short list per number: who owns it, who demands it, who uses it. Talk to each owner separately beforehand, before the meeting and not in it. Show where the number goes: to the report or to another board, not simply away. Taking it off the board is not the same as stopping the measuring.',
          ],
          why: [
            'A number is also a bit of status. Whoever underestimates that meets resistance that is about the role and not about the number.',
            'An owner who hears the news in a full room has to save face. Hearing it separately gives them time to think along and not feel attacked.',
          ],
          simpler: [
            'Think of a notice board with a sports club’s results. If you take a team off it, the coach feels it as a verdict on their work. It is then not about the board but about recognition.',
            'Think of a colleague you give a poor review. Say it in private and they can think about it for an hour. Say it in the meeting and there is only defence and shame.',
          ],
          ask: ['r2'],
        },
        {
          id: 'prune',
          title: 'Pruning without a fight',
          teach: [
            'A workable order. Sort each number with the question and the three tests. Talk to each owner separately. Put the proposal to whoever decides about the board. Move relocated numbers to the report for a while, for example a quarter: one sensible approach, not a rule. Then drop what nobody asked for. Record what left and why, so a number can come back with a reason.',
            'That way you lose nobody on the way. That period is a quarter trial: if nobody asks for it in that time, it was a reporting number without a reader. What a regulator demands stays in the report, however small the board becomes. Make sure those numbers keep the definition and source that belong to them.',
          ],
          why: [
            'Each step removes a reason for resistance: the question gives grounds, the conversation prevents the ambush and the quarter reduces the risk. Together they make the proposal hard to refuse.',
            'The quarter gives use an honest chance to show itself, so the decision rests on behaviour and not on opinions.',
          ],
          simpler: [
            'Think of moving house. You sort first, talk with the housemates about who takes what and put doubtful boxes in the garage for a while. What nobody opens in that time goes.',
            'Think of a trial period for a new system. The old one keeps running for a while. If nobody misses it, it is switched off. If someone misses it, you know why.',
          ],
          example: {
            kind: 'faded',
            text: 'A new regional manager inherits the board of a grid operator with 46 numbers. After sorting with the question and the three tests it turns out: nine numbers steer, fourteen are demanded by a regulator or contract, fifteen are only information and eight nobody can explain. The quality manager owns five numbers and says her field is disappearing from view. The director wants the board to look different next month.',
            ask: 'How do you get from 46 to about nine without a fight?',
            reveal: 'The nine steering numbers stay on the board. The fourteen required numbers go to the report and stay there. The fifteen information numbers go to the report for a quarter and disappear if nobody asks for them. The eight that nobody can explain go, with a note. First you talk separately to each owner, to the quality manager first: two of her five stay steering numbers, the rest are in the report. Then you put the proposal to whoever decides about the board, with the agreement that they also watch the count.',
          },
          ask: ['r3', 'c1'],
        },
        {
          id: 'back',
          title: 'When management wants them back',
          teach: [
            'After the cleanup the director says: “I want to be able to see everything again.” Do not defend the decision and do not argue the numbers. Ask which decision they want to take with which number. Often they want to see it, not steer on it, and then it is already in the report, one click away. Show that.',
            'Sometimes they are right and a number comes back. Propose a rule for that: a number comes onto the board with an owner and an action, and only if another number leaves for it, so the count stays within the limit. That keeps the board small and the director taken seriously. The questions that make you credible stay the same: which decision, who is the owner, what does someone do when it is red?',
          ],
          why: [
            'Whoever defends a decision gets an opponent. Whoever asks about the decision turns the director into a partner who helps shape the choice.',
            'A rule where every return costs a departure keeps the board small, without anyone feeling that nothing may ever be added again.',
          ],
          simpler: [
            'Think of a customer who says they want the old menu back. You ask which dish they miss. Usually it is already on the menu, just in a different place.',
            'Think of a cupboard with a fixed number of shelves. If you want to add something, you take something out. That keeps the cupboard usable and the rule fair.',
          ],
          ask: ['r4', 'c2'],
        },
      ],
      said: 'What you hear at a handover: “That board just grew. Every number has its own reason and I don’t dare touch it.”',
      recall: [
        {
          q: 'In the first meeting the new regional manager asks who manages the board of 46 numbers as a whole and nobody responds. What does that say, and what does it mean for her plan?',
          options: ['The numbers were badly chosen, so she starts a new set', 'Nobody manages the whole, so she first agrees who will', 'The board is not used, so she can drop most of it at once', 'The owners are unsure, so she goes to the director first'],
          answer: 'Nobody manages the whole, so she first agrees who will',
          why: 'A board grows because nobody is in charge of the whole. Without a manager and a limit it comes back after a cleanup. Dropping at once or starting a new set skips the owners and invites resistance.',
        },
        {
          q: 'For the number “inspections per month” you ask what happened when it last went red. The owner says: “Then we discuss it in the meeting.” How do you read that answer?',
          options: ['The number steers, because it is discussed in the meeting', 'The number must go at once, because there is no action', 'It is a reporting number: it informs but triggers no action', 'The number is proven useful, because the owner knows the story behind it'],
          answer: 'It is a reporting number: it informs but triggers no action',
          why: 'Discussing is not an action with a name, so the number does not steer. It does keep people informed, so it goes to the report and not straight away.',
        },
        {
          kind: 'best',
          q: 'You propose to shorten a board of 46 numbers a lot. The quality manager owns five of them and says this takes quality out of view. What is the best first step?',
          options: ['Leave the five alone and start with the other owners', 'Ask her which of the five she would drop herself', 'Put the proposal in the meeting first so the team can think along', 'Talk to her separately and show where each of the five stays visible'],
          answer: 'Talk to her separately and show where each of the five stays visible',
          close: 'Ask her which of the five she would drop herself',
          why: 'Talking separately and showing that quality stays visible addresses her fear directly. Letting her choose herself is almost as good and wins if she is already open to dropping some.',
        },
        {
          q: 'You want to take fifteen numbers that are on a board for information only off it, without anyone losing anything. Which agreement helps most?',
          options: ['Stop measuring them at once so the board is really empty and stays empty', 'Keep them in the report for a set period and see who asks for them', 'Leave them until the next change of management and then look again', 'Move them to a second board that the owners keep up themselves'],
          answer: 'Keep them in the report for a set period and see who asks for them',
          why: 'In the report nobody loses anything and the period, for example a quarter, shows whether anyone uses them. Stopping at once or hiding them on a second board invites resistance or a new dumping ground.',
        },
        {
          kind: 'best',
          q: 'The director sees the new board with nine numbers and says: “I want to see everything again.” What is the best reaction?',
          options: ['Ask which decision they want to take and show that the report holds it all', 'Defend the nine numbers with the results of the three tests and the question', 'Propose a rule where a number that returns replaces another number', 'Put the whole board back and judge it again on use after a quarter'],
          answer: 'Ask which decision they want to take and show that the report holds it all',
          close: 'Propose a rule where a number that returns replaces another number',
          why: 'Asking about the decision makes them a partner, and often they only want to be able to look. The swap rule is almost as good and wins as soon as they really want a number to return.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'You are clearing a team board. For each number you ask: what happened the last time it was bad? What do you do with the number for each answer?',
          pairs: [
            ['“I called the shift lead and we fixed it the same day”', 'Keep it on the board'],
            ['“We discussed it, so that everyone was informed”', 'A quarter in the report, then look again'],
            ['“A regulator demands this number”', 'Stays in the report, with definition and source'],
            ['“Nobody remembers”', 'Candidate to drop'],
          ],
          why: 'An action with a name means the number steers. Only discussing points to a number that mostly informs, and you test that for a quarter in the report. A demand from outside stays in the report, and if nobody knows, it can go.',
        },
        {
          kind: 'order',
          q: 'You inherit an overfull team board from your predecessor and clean it up. Put the steps in the right order.',
          items: [
            'Judge each number: does someone steer on it, does it belong in a report or can it go?',
            'Talk through your judgement separately with each owner',
            'Put your proposal, with what the owners said, to whoever decides about the board',
            'Move what may leave the board to the report for a quarter',
            'Drop what nobody asked for there',
          ],
          why: 'First you know what each number does, then each owner hears it separately, then whoever is in charge of the board decides. After that comes the quarter trial and only then the dropping.',
        },
        {
          kind: 'all',
          lintOk: 'select-all: each option is judged on its own, the wording differs on purpose',
          q: 'You took a number off the board and the director wants it back. What makes it all right to return it? Choose all the correct answers.',
          options: [
            'They remember it was once important',
            'There is now a decision that needs it, with an owner',
            'A department feels it is otherwise too little visible',
            'Another number leaves the board in its place',
            'The number is easy to pull from the system',
          ],
          answers: [
            'There is now a decision that needs it, with an owner',
            'Another number leaves the board in its place',
          ],
          why: 'A number returns with a decision, an owner and a swap. Memory, visibility and convenience are the reasons boards grow.',
        },
      ],
      situation: {
        scene: 'You are an adviser at a department of a grid operator that inherited a board of 38 numbers from two predecessors. The department head wants to keep ten at most and asks you to prepare the proposal for the management team.',
        ask: 'How do you go about it?',
        model: 'I start by asking who is in charge of the board and agree a limit. Then I go through every number with: what did someone do the last time it went red? I talk to each owner separately beforehand and make clear per number where it goes: steering number, report or gone. Required numbers stay in the report with source and definition, information numbers go to the report for a quarter. Only then do I put the proposal to the management team.',
        rubric: [
          'First agrees who is in charge of the board and a limit on the count',
          'Uses the question about the last time it went red and talks to the owners separately beforehand',
          'Moves numbers to the report with a quarter trial instead of dropping them at once',
        ],
        pushback: {
          lines: [
            '“Why a quarter in the report first? I want those numbers gone now.”',
            '“Do not go and see every owner first. It takes weeks and everyone defends their own number.”',
          ],
          model: '“We can take them off the board right away. I would only stop measuring later: in the report you will notice whether anyone misses the number. The talks can be short. An owner who first hears it in the meeting will fight there, and that takes longer. The talks also show what is required.”',
          rubric: [
            'Separates taking a number off the board from stopping the measuring',
            'Explains what a separate talk beforehand prevents',
            'Holds on to the aim of a small board',
          ],
        },
      },
      sayIt: 'Explain to a department head in 60 seconds why you talk to each owner separately before you take numbers off a board.',
      terms: [
        { term: 'Pruning question', def: 'The question “when this number went red last time, what did someone do?”' },
        { term: 'Quarter trial', def: 'A relocated number stays in the report for a while, for example a quarter; if nobody asks for it, the measuring stops.' },
        { term: 'Board manager', def: 'One person in charge of the board as a whole, who guards the limit on the number of numbers.' },
      ],
    },
  ],
};
