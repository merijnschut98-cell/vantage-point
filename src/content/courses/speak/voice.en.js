// speak.voice (EN): How you say it: your voice as an instrument. Topics Pace and the pause and Pitch and melody, 4 levels as micro lessons.
// Written as T(nl, en) pairs and spelled out here; the Speaking modules pilot (docs/superpowers/specs/2026-12-10-speaking-modules-design.md).
export default {
  lessons: [
    {
      id: 'speak.voice.pace',
      gist: 'Pace is how much you say per second, and a pause gives the listener time to follow you.',
      title: 'What pace is',
      pre: [
        {
          q: 'You give your team a short update and want it to stick. What do you think helps the listener most?',
          options: [
            'Repeating the whole story at the same pace',
            'Talking faster to keep it short',
            'Going quiet for a moment at the key point',
            'Talking softer so they listen harder',
          ],
          answer: 'Going quiet for a moment at the key point',
          why: 'A short silence gives the key point room and the listener time to take it in. Talking faster does the opposite.',
        },
      ],
      parts: [
        {
          id: 'words',
          model: { id: 'speak.voice.pace.words', after: 0 },
          title: 'Pace in words and syllables',
          teach: [
            'Pace is how much you say per unit of time. You can count words per minute, but Dutch words are often long, so syllables per second are fairer. Count the pauses in and it is the speaking rate. Leave the pauses out and you measure the articulation rate: how fast you talk while you are talking.\n\nThere is no norm you have to meet. You compare yourself with yourself: first your own baseline, then every new take.',
          ],
          ask: ['r0'],
        },
        {
          id: 'nerves',
          title: 'Why nerves speed you up',
          teach: [
            'Under pressure your body goes on alert. You breathe higher and shorter and you talk faster, often without noticing. You want it over with.\n\nFor the listener that is tiring: you are hard to keep up with, and a hurried pace easily comes across as doubt. That you do not hear it yourself is normal: that is why we record and look back.',
          ],
          ask: ['r1'],
        },
        {
          id: 'pause',
          title: 'What a pause does',
          teach: [
            'A pause is a silence of a quarter of a second or longer. It does three things. The listener gets time to take in what you just said. What comes before and after the pause stands out. And you can breathe and think.\n\nTo a speaker a pause of a second feels long, to the listener it is usually shorter. You do not have to fill it: just being quiet for a moment is enough.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'measure',
          title: 'Measure your pace',
          teach: [
            'Now you read a fixed text aloud at your own pace: “The North Wind and the Sun”. It is the standard text phoneticians use, so recordings of different people and different days can be compared.\n\nAfterwards the app shows your pauses, the length of your phrases and your syllables per second. This is not a test. It is your baseline, the starting point every later take is set against.',
          ],
          voice: {
            kind: 'read',
            text: 'The North Wind and the Sun were disputing which was the stronger, when a traveller came along wrapped in a warm cloak. They agreed that the one who first succeeded in making the traveller take his cloak off should be considered stronger than the other. Then the North Wind blew as hard as he could, but the more he blew the more closely did the traveller fold his cloak around him; and at last the North Wind gave up the attempt. Then the Sun shone out warmly, and immediately the traveller took off his cloak. And so the North Wind was obliged to confess that the Sun was the stronger of the two.',
            seconds: 75,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['calmPace', 'heardBack'],
            compare: 'none',
            baseline: true,
          },
          ask: ['r3'],
        },
        {
          id: 'listen',
          title: 'Listen back',
          example: {
            kind: 'worked',
            text: 'Sanne reads the text aloud and sees her picture. The pause strip has four blocks, mostly at the ends of sentences, and her longest stretch without a pause lasts nine seconds. She listens back and hears that she hardly has breath halfway through a sentence. She writes down: “My long stretch is my breath, not my pace.” A week later she reads the same text again. The question is not whether her number is good, but whether the longest stretch has become shorter.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What speakers say: “I thought I was talking calmly, until I heard myself played back.”',
      recall: [
        {
          q: 'You record yourself, and an app measures how fast you talk. You see four terms on your screen. What does each term mean?',
          kind: 'match',
          pairs: [
            ['Speaking rate', 'Syllables per second, pauses counted in'],
            ['Articulation rate', 'Syllables per second without the pauses'],
            [
              'Pause',
              'A silence of a quarter of a second or longer',
            ],
            ['Baseline', 'Your own first take, to compare with'],
          ],
          why: 'If you talk quickly but with many pauses, your speaking rate is low and your articulation rate is high. The baseline is your own starting point: you compare with yourself, not with someone else.',
        },
        {
          q: 'What do nerves usually do to your pace, and do you notice it yourself?',
          options: [
            'You talk more evenly than usual',
            'You talk slower and notice at once',
            'Your pace stays the same, your tone changes',
            'You talk faster and often do not notice',
          ],
          answer: 'You talk faster and often do not notice',
          why: 'Stress speeds up breath and speech, and you hear your own pace poorly. A recording makes it visible.',
        },
        {
          q: 'What does a short pause do for the listener? Select all that apply.',
          kind: 'all',
          options: [
            'The listener gets time to take in what you said',
            'What comes before or after the pause stands out more',
            'The listener immediately thinks you lost the thread',
            'The listener can keep up with you better',
          ],
          answers: [
            'The listener gets time to take in what you said',
            'What comes before or after the pause stands out more',
            'The listener can keep up with you better',
          ],
          why: 'A pause gives the listener time and lets the important part stand out. A short silence usually reads as calm, not as losing the thread.',
        },
        {
          q: 'You do your first pace check: you record yourself, and the app shows how fast you talk and where you pause. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Read the fixed text aloud at your own pace',
            'Look at your pauses and syllables per second',
            'Listen back for what you saw in the app',
            'Save the recording for later, with a note of what you heard',
          ],
          why: 'First you record, then you look at the figures. When you listen back, you hear whether you recognise them. You write that down with it, so you can compare your next recording with this one.',
        },
        {
          q: 'You have recorded yourself again, and the app shows how fast you talk. Your number is higher than a colleague’s. What is the best next step?',
          options: [
            'Comparing your number with that of your own previous recording',
            'Slowing down to talk as slowly as the colleague with the lower number',
            'Leaving the recording as it is and doing nothing more',
            'Stopping recording until your pace has come down a lot',
          ],
          answer: 'Comparing your number with that of your own previous recording',
          why: 'A different number can also come from a different phone, room or voice. So what your colleague gets is not a target for you. Your own previous recording does show whether you have started to talk faster or more calmly.',
        },
      ],
      practice: [
        {
          hint: 'Picture yourself listening, wanting to put the new time in your diary.',
          q: 'In an update you give a new start time and go straight on to the next point. What is likely to happen for your listener?',
          options: [
            'They remember the time better, as it is linked to your next point at once',
            'They are still busy with that time at the moment you have already moved on',
            'They miss the time mainly if you do not say it louder than the rest',
            'They hear the time and will work it out by themselves once you finish',
          ],
          answer: 'They are still busy with that time at the moment you have already moved on',
          why: 'Hearing is not yet processing. Without a pause the listener has to work on the time while you are already saying the next thing. Speaking louder or thinking it over later does not solve that.',
        },
      ],
      situation: {
        scene: 'You have just become team captain and you give your first team update. Afterwards a colleague kindly says you were hard to keep up with.',
        ask: 'What do you say, and what will you do differently with your pace next time?',
        model: 'Thanks for telling me. I notice I speed up when I am nervous. Next time I will stop for a moment after each point, and after the third point I will ask whether it is easy to follow.',
        rubric: [
          'You say thanks without defending yourself',
          'You name a cause without drama',
          'You name one concrete change, such as a pause after each point',
        ],
      },
      sayIt: 'In half a minute, say what pace is and why a pause helps the listener, as if you were explaining it to a colleague.',
      terms: [
        {
          term: 'speaking rate',
          def: 'How many syllables you say per second, pauses counted in.',
        },
        {
          term: 'articulation rate',
          def: 'How many syllables you say per second while you are talking, without the pauses.',
        },
        {
          term: 'baseline',
          def: 'Your own first recording of a fixed text, which you compare later takes with.',
        },
      ],
    },
    {
      id: 'speak.voice.pause',
      gist: 'Replace your filler with a silence, and put that silence before and after the point the listener must remember.',
      title: 'A pause instead of um',
      pre: [
        {
          q: 'You often say “um” when you think. What does a listener hear when you simply stay quiet at that spot?',
          options: ['Someone who sounds calm and sure of themselves', 'Someone who has lost the thread and is quiet', 'Someone who is quiet and getting bored', 'Someone who has nothing to say in that pause'],
          answer: 'Someone who sounds calm and sure of themselves',
          why: 'To you such a silence feels long, but the listener gets a moment to let your sentence sink in. He thinks you are choosing your words. An “um” in the same spot sounds like searching, and with many of them he starts to notice those instead of your story.',
        },
      ],
      parts: [
        {
          id: 'swap',
          title: 'The pause replaces the filler',
          teach: [
            'A filler is a sound that occupies the silence: “um”, “uh”, “so”, “you know”. You use it to keep your turn while you think.\n\nYou also keep your turn with your mouth closed. Finish your phrase, close your mouth, breathe in calmly through your nose and then start the next stretch. At first it feels long. To the listener it sounds calm and sure.',
          ],
          ask: ['r0'],
        },
        {
          id: 'keypoint',
          model: { id: 'speak.voice.pause.keypoint', after: 0 },
          title: 'Pauses around your key point',
          teach: [
            'Your key point is the sentence the listener must remember afterwards: the date, the decision, the request. Put a pause before it and a pause after it.\n\nThe silence before it signals that something important is coming. The silence after gives it time to land. That is how you show what counts without talking louder. In the text that follows, each silence is a bar: hold it for a count.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'read',
          title: 'Reading with pause bars',
          teach: [
            'Read the text aloud. At each bar you hold for a count, with your mouth closed. Between the bars, talk at a calm pace.\n\nThe point is not to get everything right. Afterwards you look at your picture: is there a pause where a bar stood? Then you are practising exactly that.',
          ],
          voice: {
            kind: 'read',
            text: 'Good morning. | Three points today. | One: the line was down for two hours yesterday. | The cause has been found, | and it can be fixed. | Two: the new operator starts on Monday. | Three, and this is the most important one: | we are missing a part for the next batch. | I need your help with that.',
            seconds: 60,
            measure: ['pauses', 'phrases', 'pace'],
            check: ['pauseAtMarks', 'calmPace'],
            compare: 'previous',
          },
          ask: ['r2'],
        },
        {
          id: 'free',
          title: 'Half a minute with pauses',
          teach: [
            'Now without a text. In half a minute, tell us what you are working on this week, and let a silence fall before the one thing you want them to remember. Say it calmly enough that you can breathe between phrases.\n\nIs there an “um” in it? That is not a mistake. Listen back for where it was and try to replace it with silence in the next take.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['pauseAtKey', 'fewFillers'],
            compare: 'previous',
          },
          ask: ['r3'],
        },
        {
          id: 'compare',
          title: 'Before and after',
          example: {
            kind: 'worked',
            text: 'Daan records his weekly update and sees two pauses, both at the end of a sentence. He listens back and hears “um” right before his most important point: that the delivery is on Friday. In the second take he finishes his sentence, closes his mouth, counts one and then says “The delivery is on Friday”. His picture now has a pause directly before that point and one directly after it. There are no more of them than before, but they sit where it counts. When he listens back, he hears the difference in the key point itself.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What colleagues say: “As soon as you go quiet for a moment, I know it is about to matter.”',
      recall: [
        {
          q: 'Put the steps in the right order to replace an “um” with a pause.',
          kind: 'order',
          items: ['Finish your phrase', 'Close your mouth', 'Breathe in calmly through your nose', 'Start the next phrase'],
          why: 'Finish first, then the silence itself, with a breath, and only then carry on. That is how you keep your turn without a sound.',
        },
        {
          q: 'You want your team to remember that the delivery is on Friday. What is the best way to say it?',
          kind: 'best',
          options: [
            'Pausing, saying “the delivery is on Friday” and pausing again',
            'Saying the sentence a lot louder and carrying on straight away',
            'Dropping it casually between two other sentences',
            'Saying “um, the delivery is um Friday”, to sound careful',
          ],
          answer: 'Pausing, saying “the delivery is on Friday” and pausing again',
          close: 'Saying the sentence a lot louder and carrying on straight away',
          why: 'A silence before and after sets the key point apart, and then it sticks. Talking louder helps a little, and is right when the back row cannot hear you. But if you carry on straight away, nobody gets time to remember the Friday.',
        },
        {
          q: 'You practise with a text to put silences where you want them. What does each of these mean while you do that?',
          kind: 'match',
          pairs: [
            ['A bar in the text', 'Hold here for a count'],
            ['An “um”', 'A filler you replace with silence'],
            ['The key point', 'The sentence they must remember'],
            ['A breath silence', 'Quiet to breathe in calmly'],
          ],
          why: 'The bar is your sign to be quiet. You replace the filler, you frame the key point, and you use the breath silence to stay calm.',
        },
        {
          q: 'You often say “um” while you think about your next sentence. You want to stop doing that. What do you do at that moment instead?',
          options: [
            'Repeating the previous sentence once more, to buy time',
            'Another filler word, such as “so” or “you know”',
            'Talking faster until you know what to say next',
            'Mouth closed and breathing calmly through your nose',
          ],
          answer: 'Mouth closed and breathing calmly through your nose',
          why: 'A short silence keeps your turn, and meanwhile you can breathe and think. Another filler word or a repeated sentence still fills the silence with something the listener doesn’t need. If you talk faster, you have even less time to think.',
        },
        {
          q: 'Daan records his weekly update twice. He talks just as fast and pauses just as often. Yet it is the second recording that makes colleagues remember that the delivery comes on Friday. What did he probably do differently?',
          options: ['He was silent just before and after that day', 'He spoke louder during the whole update', 'He held his microphone closer for the second recording', 'He took one extra deep breath beforehand'],
          answer: 'He was silent just before and after that day',
          why: 'The silence around it makes “Friday” stand out, and gives them a moment to remember it. If he speaks louder throughout, nothing stands out. He paused just as often, so it is about where the pauses are. And silence is the one thing you cannot mispronounce.',
        },
      ],
      practice: [
        {
          q: 'You practise pauses in your talk, so that your key point sticks better. Where do you put a pause? Select all that apply.',
          kind: 'all',
          options: ['Right before your key point', 'In the middle of a word in your key point', 'Between single words of a sentence', 'Directly after your key point'],
          answers: ['Right before your key point', 'Directly after your key point'],
          why: 'A pause sets the key point apart, and you place it at the ends of phrases. In the middle of a word or between single words it breaks the sentence.',
        },
      ],
      situation: {
        scene: 'You give the weekly update to your team. The most important point: a part only arrives on Friday, so the start of the new batch slips a day.',
        ask: 'Say the key point so that it sticks, with a pause before and after.',
        model: 'Now the most important thing. | The part only arrives on Friday. | So the start of the batch slips a day. | Whoever will be affected tomorrow, let me know now.',
        rubric: [
          'You put a silence right before the key point',
          'You put a silence right after the key point',
          'You do not fill that silence with “um” or “so”',
        ],
      },
      sayIt: 'In half a minute, say what you will do this week, with a clear silence before the point you want them to remember.',
      terms: [
        {
          term: 'filler',
          def: 'A sound or little word such as “um” that occupies the silence while you think.',
        },
        {
          term: 'key point',
          def: 'The sentence the listener must remember afterwards.',
        },
      ],
    },
    {
      id: 'speak.voice.chunk',
      gist: 'Speak in thought groups, slower on what counts and brisker through the context, and wait after a question.',
      title: 'Varying your pace',
      pre: [
        {
          q: 'Your update has what happened, a decision the group must take today and a question about next week’s planning. Which part do you say most slowly?',
          options: ['No part: the same calm pace throughout', 'What happened, because that is new to them', 'The question, because they have to think about it', 'The decision, because you need that today'],
          answer: 'The decision, because you need that today',
          why: 'If someone misses the decision, the group cannot choose today. If you say it more slowly than the rest, it stands out. The question is only about next week. What happened can go faster, because it only helps them understand the decision.',
        },
      ],
      parts: [
        {
          id: 'groups',
          title: 'Thought groups',
          teach: [
            'A thought group is a stretch of three to seven words that carries one thought, with a small silence or a breath after it. Listeners follow groups, not single words.\n\nSo split a long sentence on its thoughts: “Yesterday we stopped the line, | because the sensor drifted, | and that cost two hours.” It is the same words, but after each group the listener can catch up.',
          ],
          ask: ['r0'],
        },
        {
          id: 'vary',
          model: { id: 'speak.voice.chunk.vary', after: 0 },
          title: 'Slow for what counts, brisk context',
          teach: [
            'Vary your pace on purpose. Context and familiar things can go briskly: what happened, who was there. The number, the decision and the request you say more slowly, with a short silence before it.\n\nSlower is not dragging. You give the vowels a little more time and let the silence do the work. If you say everything slowly, everything sounds equally important, and then nothing stands out.',
          ],
          ask: ['r1'],
        },
        {
          id: 'wait',
          title: 'Waiting after a question',
          teach: [
            'When you are asked a question, count two in your head before you answer. That is wait time: you give yourself room to choose what you say. It sounds considered, not slow.\n\nWhen you ask the team a question, wait a good two to three seconds before you rescue yourself with an example or reword the question. People have to think. In Dutch that silence quickly feels awkward, so you will feel the urge to fill it. Hold on.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'standup',
          title: 'A stand-up, one slow key sentence',
          teach: [
            'Read the update aloud. Between the bars you talk briskly, in short groups. The bold sentence you say more slowly, with a silence before and after.\n\nThen look at your picture. Is the bold sentence slower than the rest? What matters is the difference within your own take, not a number you have to reach.',
          ],
          voice: {
            kind: 'read',
            text: 'Yesterday the line was running again. | The sensor has been replaced and tested. | Today we start the new batch. | **But note: | we check the first sixty pieces by hand.** | After that we switch back to the normal check. | You can ask questions afterwards.',
            seconds: 60,
            measure: ['pace', 'pauses', 'phrases'],
            check: ['slowKey', 'calmPace'],
            compare: 'previous',
          },
          ask: ['r3'],
        },
        {
          id: 'example',
          title: 'Worked example, half filled in',
          example: {
            kind: 'faded',
            text: 'You have two minutes in the management meeting. You open with the context, last week’s breakdown, at a brisk pace. Then you get to what you need: an extra four-hour shift for two weeks. In your recording you notice that you go as fast on that request as on the context.',
            ask: 'What do you change about your pace, and what do you do right after your request?',
            reveal: 'You put the request in a group of its own, slower and with a silence before it: “I am asking for an extra shift | of four hours | for two weeks.” Then you wait two to three seconds and say nothing. That silence lets the management team weigh the request. If you start explaining or softening straight away, you make your own request smaller. The context stays brisk.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What speakers say: “It was not the long sentence that made it hard, but that I had no breath points.”',
      recall: [
        {
          q: 'You say: “Yesterday we stopped the line because the sensor drifted and that cost two hours.” Where do you put a small silence? Select all that apply.',
          kind: 'all',
          options: ['Between “the” and “line”', 'After “yesterday we stopped the line”', 'After “because the sensor drifted”', 'In the middle of the word “sensor”'],
          answers: ['After “yesterday we stopped the line”', 'After “because the sensor drifted”'],
          why: 'In those two places a bit of your story is finished: what happened, and why. If you stop between “the” and “line” or in the middle of a word, it sounds as if you are stumbling.',
        },
        {
          q: 'You give an update with a decision you need. How do you best spread your pace over the update?',
          kind: 'best',
          options: [
            'Brisk through the context, slower with silence on the decision',
            'Calm and even throughout, so that nothing goes by too fast for them',
            'Brisk through the decision as well, so it does not drag on',
            'Slower right through the context, so they can follow it well',
          ],
          answer: 'Brisk through the context, slower with silence on the decision',
          close: 'Calm and even throughout, so that nothing goes by too fast for them',
          why: 'You need a decision, and a difference in pace shows that this is the point. Even and calm throughout beats hurried, and fits an explanation in which every part counts the same. Here your decision would not stand out.',
        },
        {
          q: 'A colleague asks in the meeting how long the changeover will take. You know roughly, but you want a moment to think how to say it. What is best to do?',
          options: [
            'Start straight away at a brisk pace, to sound sure',
            'Stay quiet for a count of two and then answer',
            'Repeat the question without adding anything to it',
            'First say that it is a good question',
          ],
          answer: 'Stay quiet for a count of two and then answer',
          why: 'A count of two is enough to choose what you say, and to the other person it sounds as if you are thinking it through. “Good question” or repeating the question gives you time too, but then you are talking while you want to think.',
        },
        {
          q: 'You give your team an update. How fast do you say each of these four parts, and where are you silent?',
          kind: 'match',
          pairs: [
            ['Yesterday’s context', 'Brisk, because most of them know this already'],
            ['The decision you need', 'Slower, with a silence before it so they pay attention'],
            [
              'A question for the team',
              'Then wait two to three seconds for an answer',
            ],
            ['A number or a date', 'Clear, with a pause after it to write it down'],
          ],
          why: 'What they already know can go fast. For the decision they have to pay attention, so you make it quiet first. After a question they need time to think of something. And a date they want to write down, so you wait a moment there.',
        },
        {
          q: 'You have two minutes with management. First you explain what is going on, then you ask for an extra shift. In your recording you say that request as fast as the rest. What is the best change?',
          kind: 'best',
          options: [
            'Say the request slower, with silence before and after it',
            'Say the context slower too, so that they can follow it easily',
            'Repeat the request a second time, to stress it a bit more',
            'Leave out the context, so the request gets shorter',
          ],
          answer: 'Say the request slower, with silence before and after it',
          close: 'Say the context slower too, so that they can follow it easily',
          why: 'The difference in pace makes the request stand out. Saying the context slower is right when it is new or hard for your audience, but then everything is at one speed again. Repeating costs time without the silence working.',
        },
      ],
      practice: [
        {
          q: 'You ask the team: “Who sees a risk?” and nobody reacts straight away. What do you do best?',
          options: [
            'Stay quiet for three seconds and look around calmly',
            'Reword the question straight away',
            'Name a risk yourself to get the discussion started',
            'Move on to the next point after a short moment',
          ],
          answer: 'Stay quiet for three seconds and look around calmly',
          why: 'People need time to think. If you fill the silence straight away, you never get their answer.',
        },
      ],
      situation: {
        scene: 'You are in the management meeting and must request an extra shift for two weeks. You have four minutes. A colleague is looking at their phone while you talk.',
        ask: 'Say your request, with your pace and your silences used on purpose.',
        model: 'Last week the line was down for three days. | That is fixed, and we will catch up on the backlog. | So I am asking for one thing. | An extra shift of four hours, | for two weeks. | I need that decision today.',
        rubric: [
          'The context goes briskly, in short groups',
          'The request comes slower and with silence before it',
          'After the request you wait without explaining',
        ],
      },
      sayIt: 'In a minute, say a short update in which one sentence clearly comes slower and with silence, and after which you wait a moment.',
      terms: [
        {
          term: 'thought group',
          def: 'A stretch of three to seven words that carries one thought, with a small silence after it.',
        },
        {
          term: 'wait time',
          def: 'The silence of two to three seconds in which you or the other person thinks before answering.',
        },
      ],
    },
    {
      id: 'speak.voice.silence',
      gist: 'Silence is a choice: after a hard question or a proposal it gives weight, and you tune it to who is listening.',
      title: 'Silence as an instrument',
      pre: [
        {
          q: 'A director unexpectedly asks you about the cause of a breakdown in a meeting. You know the cause, but not at once how to say it. How fast do you answer?',
          options: [
            'After a short moment to think, even if it feels long',
            'Within a second, because otherwise you come across as unsure',
            'After about half a minute, so you are certain of it',
            'As fast as you possibly can, to keep the mood good',
          ],
          answer: 'After a short moment to think, even if it feels long',
          why: 'Two counts of silence feel long to you but sound considered to others. An answer that comes too fast is more often imprecise.',
        },
      ],
      parts: [
        {
          id: 'silence',
          title: 'Silence after question or proposal',
          teach: [
            'A hard question puts you under pressure to answer at once. If you stay quiet for two counts, you sound considered and you set the pace of the conversation. After a proposal of yours something similar holds: say it and stop. If you fill the silence straight away by repeating or softening, you make your own proposal smaller.\n\nDo weigh it. Under time pressure, in a crisis, or with people who read silence as disapproval, you keep it short or you name it: “I am thinking for a moment.”',
          ],
          ask: ['r0'],
        },
        {
          id: 'online',
          title: 'Pace for non-native listeners and online',
          teach: [
            'Someone listening in a second language needs more time for each group. Talk a little slower, in shorter thought groups, and let your pauses last a little longer. Use few proverbs or jokes that lean on language.\n\nIn a video call there is delay and you see few reactions. Wait a little longer after a question, so you do not talk over each other, and ask now and then: “Is this easy to follow?” That is not weakness, but craft.',
          ],
          ask: ['r1'],
        },
        {
          id: 'profile',
          title: 'Your pace profile',
          teach: [
            'Your pace profile is what your takes show over the weeks: your syllables per second, the number of pauses per minute and the length of your phrases. It differs by day, by nerves and by room.\n\nThat is why you only compare with yourself, preferably with the same text. Do not look at one number but at what keeps recurring, and choose one habit to keep: for example two counts of silence before a hard answer.',
          ],
          ask: ['r2'],
        },
        {
          id: 'answer',
          title: 'Answer with two counts of silence',
          teach: [
            'Suppose someone asks sharply: “Why is the delivery a day late?” You count two in your head, with your mouth closed. Then you answer in short groups, with the cause before the apology.\n\nRecord your answer, without a text, and look at the pause at the beginning. Is there silence before your first word? If so, you have done what this exercise asks.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['twoCounts', 'calmPace'],
            compare: 'previous',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'announce',
          title: 'Example: the captain announces a change',
          example: {
            kind: 'faded',
            text: 'You announce to your team that the break times shift from Monday. You are nervous and start straight away with the reason, in one breath. After your last sentence someone says sharply: “And who decides that?”',
            ask: 'How do you use silence and pace, in the announcement and with that question?',
            reveal: 'You open with one key sentence and let silence follow: “From Monday the break times shift.” Then the reason in brisk groups, and the new time slower. With the question you stay quiet for two counts and you do not defend yourself. You say: “I decide that together with planning, and I am happy to explain why.” If the silence gets too long for the room, you name it. For people who read silence as disapproval, you keep it shorter than for a colleague you know.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What experienced speakers say: “The silence after your proposal is the hardest part, and the part that does the most work.”',
      recall: [
        {
          q: 'In the management team a colleague asks sharply: “Why is your project late?” You know the cause, but you feel attacked and your heart is pounding. What is your best first response?',
          kind: 'best',
          options: [
            'Stay quiet for two counts and then name the cause',
            'Name the cause at once, without a silence first',
            'Stay quiet for two counts and then apologise',
            'First ask him what he wants to know from you',
          ],
          answer: 'Stay quiet for two counts and then name the cause',
          close: 'Name the cause at once, without a silence first',
          why: 'The silence gives you time to choose calmly what you say. Answering at once is fine for a simple fact or when you are calm, but with a pounding heart you sound rushed. An apology comes after the cause, because that is what he asked. And his question is already clear.',
        },
        {
          q: 'You are in a video call with colleagues from other countries. You speak English, and for most it is not their own language. What helps? Select all that apply.',
          kind: 'all',
          options: ['Talk a little slower, in short stretches', 'Wait a little longer after a question', 'Talk faster, because the connection costs time', 'Ask whether it is easy to follow', 'Use sayings and jokes to keep it lively'],
          answers: ['Talk a little slower, in short stretches', 'Wait a little longer after a question', 'Ask whether it is easy to follow'],
          why: 'Listening in another language takes more time, and online the sound also arrives slightly later. Not everyone understands sayings and jokes, and talking faster makes it harder.',
        },
        {
          q: 'You want to see over the weeks how your pace and your pauses change, using your own recordings. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Read out a text and record yourself',
            'Record the same text again after a few weeks',
            'Look at what changed for you',
            'Choose one habit to keep',
          ],
          why: 'The first recording is your starting point. If you read the same text later, you see what has changed for you. One thing you want to keep is enough: that you can think of every day.',
        },
        {
          q: 'A silence can do different things in a conversation. What does it usually do in each of these cases?',
          kind: 'match',
          pairs: [
            [
              'Two counts of silence before your answer',
              'You sound considered rather than hurried',
            ],
            ['Making a proposal and stopping', 'The other person gets room to react'],
            [
              'Naming a silence: “I am thinking for a moment”',
              'A long silence feels calm rather than awkward',
            ],
            [
              'A long silence under time pressure',
              'Can raise the pressure, so keep it short',
            ],
          ],
          why: 'If you are quiet for a moment, or say that you are thinking, it sounds calm. If you stop talking after a proposal, it is the other person’s turn. But when everyone is in a hurry, a long silence makes things more tense.',
        },
        {
          q: 'You lead a team and tell them that the break times are moving. Someone asks sharply: “And whose decision is that?” You know who decided. What is your best response?',
          options: [
            'Stay quiet for two counts and then calmly say who decides',
            'Explain at once why planning left no other choice',
            'Say you do not know yet and will come back to the decision',
            'Quietly ignore the question and carry on with the schedule',
          ],
          answer: 'Stay quiet for two counts and then calmly say who decides',
          why: 'They ask who decided, and that is what they hear. The short silence makes your answer sound calm, even though the question was sharp. If you explain at once why it had to be, it sounds as if you are defending yourself, and they still don’t know who.',
        },
      ],
      practice: [
        {
          hint: 'Imagine you are the one who has to decide. After each reaction, what would you think about what was asked?',
          q: 'You have just made a proposal and nobody says anything. Which reactions make your own proposal smaller? Select all that apply.',
          kind: 'all',
          options: [
            'Saying the same thing again straight away, in other words',
            'Keeping your mouth closed and your eyes on the group',
            'Adding that it is just a first idea',
            'Asking after a few seconds what they need in order to decide',
            'Quickly offering that a short trial would be fine too',
          ],
          answers: [
            'Saying the same thing again straight away, in other words',
            'Adding that it is just a first idea',
            'Quickly offering that a short trial would be fine too',
          ],
          why: 'Repeating and softening fill the silence and take weight away from your proposal. Staying quiet gives the other person room, and a question after a few seconds opens the talk without taking anything back.',
        },
      ],
      situation: {
        scene: 'In the management meeting you propose extending the night shift for one week. The director looks at you and says nothing. You feel the urge to soften your proposal.',
        ask: 'What do you do with that silence, and what do you say afterwards?',
        model: 'I wait. After three seconds I say: “I can see you are thinking about it. What do you need to decide?”',
        rubric: [
          'You do not fill the silence with a softening',
          'You keep it short enough not to get awkward',
          'Afterwards you open the conversation with a question',
        ],
      },
      sayIt: 'In a minute, say a proposal for your team, then stay quiet for two to three seconds and ask what they think.',
      terms: [
        {
          term: 'pace profile',
          def: 'What your takes show over the weeks about your pace, your pauses and your phrases.',
        },
        {
          term: 'craft',
          def: 'A choice you make on purpose and tune to the listener, rather than a habit.',
        },
      ],
    },
    {
      id: 'speak.voice.pitch',
      gist: 'Pitch is how high or low your voice sounds, and melody is how that pitch moves while you talk.',
      title: 'What pitch is',
      pre: [
        {
          q: 'Two colleagues read out the same update. Anna sounds calm: her voice stays at one height. Bram’s voice goes up and down, as in an ordinary conversation. From whom will you probably remember most?',
          options: ['From both equally, because they read out the same text', 'From Anna, because a calm voice distracts you less', 'Little from either, because reading out does not stick', 'From Bram, because a voice that moves keeps you with it'],
          answer: 'From Bram, because a voice that moves keeps you with it',
          why: 'You notice what changes without trying. With Bram you hear what is new or important, because his voice moves there. Anna sounds pleasantly calm, but with her every word sounds equally important: you have to work out for yourself what counts, and then your mind wanders sooner. The text is the same, but what you hear of it is not.',
        },
      ],
      parts: [
        {
          id: 'melody',
          title: 'High, low and melody',
          teach: [
            'Pitch is how high or low your voice sounds. Melody is how that pitch moves up and down while you talk.\n\nYou always talk with a melody, even if you do not notice it. It tells the listener what is new, what matters and whether you have finished your sentence.',
          ],
          why: [
            'A higher pitch comes from vocal folds that vibrate faster. While you talk you keep tightening and relaxing them a little, and that is how the melody arises.',
          ],
          ask: ['r0'],
        },
        {
          id: 'comfort',
          title: 'Your comfortable pitch',
          teach: [
            'Your comfortable pitch is where your voice works without effort. You find it with a soft “mm-hm”, the way you nod in agreement. Hold the last “mm” for a few seconds, relaxed, on the note that comes by itself.\n\nThere is no right note. A low voice is not better than a high one. It is your own starting point, which you come back to later. Here the app only measures how long you hold it; you judge the note yourself, with your ears.',
          ],
          why: [
            'On your own note your vocal folds and throat do not have to tighten or stretch. That is why your voice sounds relaxed there and talking costs the least effort.',
          ],
          voice: {
            kind: 'hold',
            seconds: 15,
            measure: ['pitch', 'phonation'],
            check: ['steadyTone', 'heardBack'],
            compare: 'none',
          },
          ask: ['r1'],
        },
        {
          id: 'flat',
          model: { id: 'speak.voice.pitch.flat', after: 0 },
          title: 'Flat or lively',
          teach: [
            'A flat voice stays almost on one note. It sounds calm, but the listener cannot hear what matters and drifts off sooner. A lively voice moves: higher on what is new or important, lower on what is finished.\n\nLively is not overdone. When you tell a friend something, your voice moves by itself. In front of a group we often do not dare, and we start reading aloud.',
          ],
          why: [
            'Your brain pays most attention to what changes. A voice on one note gives it nothing to notice, while a jump in pitch pulls attention to that word.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'siren',
          title: 'Siren on “oo”',
          teach: [
            'Say a soft “oo”, like a siren. Start on your lowest comfortable note, glide slowly up to your highest without squeezing, and glide back down. It is about a smooth line, not about how high you get.\n\nThe app shows how many semitones your voice moved: your range. That number is only for comparing with yourself later. If it hurts or you get hoarse, stop.',
          ],
          why: [
            'A gliding line passes through every note your voice can make. So you see where your range starts and ends, without words or stress distracting you.',
          ],
          voice: {
            kind: 'glide',
            seconds: 20,
            measure: ['pitch'],
            check: ['steadyTone', 'heardBack'],
            compare: 'previous',
          },
          ask: ['r3'],
        },
        {
          id: 'listen',
          title: 'Listen back',
          example: {
            kind: 'worked',
            text: 'Karim does the siren and sees that his voice moved about twelve semitones. He listens back and hears that the line wobbles at the top, because that is where he squeezes. Then he reads a sentence from his update and sees a much smaller number: three semitones. He writes down: “My voice can do much more than I use.” He does not want to speak higher or lower, but to move a bit more on the word that matters.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What speakers say: “I thought I was lively, until I saw how little my voice moved.”',
      recall: [
        {
          q: 'You listen back to a recording of yourself and notice how your voice goes up and down. What goes with each of these three?',
          kind: 'match',
          pairs: [
            ['Pitch', 'How high or low your voice sounds'],
            ['Melody', 'How your pitch moves up and down while you talk'],
            ['What your listener gets from the melody', 'What is new or important and whether your sentence is finished'],
          ],
          why: 'Pitch is how high you sound at one moment, melody is how that changes while you talk. If your voice goes up on a word, that word stands out. If it falls at the end, your sentence sounds finished. Does your recorded voice sound odd? Normally you hear yourself partly through your own skull.',
        },
        {
          q: 'A voice coach asks you to start an exercise at your comfortable pitch. Which note does he mean?',
          options: [
            'The highest note you can reach with your voice',
            'The note where your voice works easily',
            'The note that fits the people around you',
            'The lowest note you can still reach',
          ],
          answer: 'The note where your voice works easily',
          why: 'On that note you make no effort, so you can keep it up for long. If you look for your lowest or highest note, you tense your throat. What is comfortable for someone else may be too high or too low for you.',
        },
        {
          q: 'A colleague says your update sounds dull: every word has the same pitch. What is best to try first?',
          options: [
            'Let your voice move on the word that matters',
            'Speak louder from start to finish, to grab attention',
            'Speak a bit faster, so that it sounds livelier',
            'Raise your pitch for the whole update, to sound brighter',
          ],
          answer: 'Let your voice move on the word that matters',
          why: 'Movement on the key word gives the listener something to follow. Louder makes everything louder, not livelier.',
        },
        {
          q: 'You do the voice exercise called the siren, to see how far your pitch can move. What is true about it? Select all that apply.',
          kind: 'all',
          options: [
            'You glide smoothly up and down',
            'You go as high as you can, even if it squeezes',
            'You use the number to compare with yourself',
            'You stop if it hurts or you get hoarse',
          ],
          answers: [
            'You glide smoothly up and down',
            'You use the number to compare with yourself',
            'You stop if it hurts or you get hoarse',
          ],
          why: 'A smooth line without squeezing is the exercise. Squeezing or pushing through pain harms your voice and teaches you nothing.',
        },
        {
          q: 'You let the app measure how far your voice can go from low to high. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Say a soft siren on “oo”',
            'Look at how many semitones your voice moved',
            'Listen back for what the app showed',
            'Note your number, along with what you heard on playback',
          ],
          why: 'First record, then look, then listen, and only then keep it as a point to compare later takes with.',
        },
      ],
      practice: [
        {
          hint: 'For each colleague, separate what is about loud or soft, about fast or slow and about the tone.',
          q: 'Four colleagues give the same update. Which of them speaks in a flat voice?',
          options: [
            'Rob speaks softly; his tone stays the same until the news, then jumps up',
            'Ilse speaks slowly, with long pauses, and her tone moves up and down',
            'Daan speaks low and stays low, but drops even lower where a point is done',
            'Noor speaks loudly and varies her speed, but stays on almost one note',
          ],
          answer: 'Noor speaks loudly and varies her speed, but stays on almost one note',
          why: 'Flat is about how little the pitch moves. A soft, slow or low voice can be very lively, and a loud voice can be flat.',
        },
      ],
      situation: {
        scene: 'After your presentation a colleague says kindly that the content was right, but that their attention drifted halfway.',
        ask: 'What do you say, and what will you do with your voice next time?',
        model: 'Thanks for being honest. I think I sounded too flat. Next time I will let my voice move on the two things they must remember, and keep the rest calm.',
        rubric: [
          'You say thanks without defending yourself',
          'You name your voice as the cause without drama',
          'You name one concrete change, such as movement on the key word',
        ],
      },
      sayIt: 'In half a minute, say what pitch and melody are and why a voice that moves sticks better, as if you were explaining it to a colleague.',
      terms: [
        { term: 'pitch', def: 'How high or low your voice sounds.' },
        { term: 'melody', def: 'How your pitch moves up and down while you talk.' },
        { term: 'range', def: 'The difference between your lowest and your highest comfortable note, in semitones.' },
      ],
    },
    {
      id: 'speak.voice.stress',
      gist: 'Give the word that matters a clear stress, with pitch, length and volume, and use your range for it.',
      title: 'Stress on the word that matters',
      pre: [
        {
          q: 'You want your team to remember that the delivery comes on Friday, not Thursday. Which word do you stress most?',
          options: ['Delivery', 'The', 'Friday', 'Comes'],
          answer: 'Friday',
          why: 'The stress belongs on what is new or what they must remember. Here that is the day.',
        },
      ],
      parts: [
        {
          id: 'meaning',
          model: { id: 'speak.voice.stress.meaning', after: 0 },
          title: 'One sentence, four meanings',
          teach: [
            'Take the sentence: “I am sending the report tomorrow.” Stress “I” and it sounds as if someone else is not doing it. Stress “sending”: not bringing it. “Report”: not the quote. “Tomorrow”: not today.\n\nThe same words, a different message. The listener hears the stress as the answer to a silent question: who, what, when.',
          ],
          why: [
            'Stress points to the word that is new or set against something else. So the listener also hears what you rule out: stress on another word brings out another contrast.',
          ],
          ask: ['r0'],
        },
        {
          id: 'how',
          model: { id: 'speak.voice.stress.how', after: 0 },
          title: 'Stress with pitch, length and volume',
          teach: [
            'You can make a word stand out in three ways. You put it on a different note, usually higher or with a jump. You stretch it slightly. Or you say it a little louder.\n\nUse mostly the first two. Going louder alone can quickly sound like getting angry, and it costs your voice more effort. A slight rise on the vowel of the key word, a fraction longer: that is usually enough.',
          ],
          why: [
            'Listeners hear stress mainly through a jump in pitch and through length. Volume alone is a weak signal, and talking louder costs your voice more effort.',
          ],
          ask: ['r1'],
        },
        {
          id: 'twice',
          title: 'First flat, then with melody',
          teach: [
            'Read the text twice. The first time flat, as if reading a list. The second time with stress on the words that matter: “Friday”, “plan”, “right away”.\n\nAfter the first take tap “Again” and record the second. The app compares the two: you see whether your voice moved more. Whether it sounded better, you hear yourself when you listen back.',
          ],
          why: [
            'While you talk you attend to your words and hear your own pitch poorly. Only two takes one after the other let you hear the difference.',
          ],
          voice: {
            kind: 'read',
            text: 'Good morning everyone. | The delivery does not come on Thursday, | but on Friday. | So plan your work around that. | You can ask questions right away.',
            seconds: 40,
            measure: ['pitch', 'volume'],
            check: ['keyWord', 'heardBack'],
            compare: 'previous',
          },
          ask: ['r2'],
        },
        {
          id: 'bold',
          title: 'Reading with bold key words',
          teach: [
            'Now the key words are in bold. Give only those words stress, and keep the rest calm. A bold word does not make the sentence louder: it gets a small jump in pitch, and a little more time.\n\nIf everything is bold, nothing stands out. In your own texts, also choose only one or two words per sentence.',
          ],
          why: [
            'A jump in pitch only stands out against a calm background. The fewer words you mark, the bigger the difference the listener hears.',
          ],
          voice: {
            kind: 'read',
            text: 'We have **two** problems. | The **first** is the sensor. | The **second** is the planning. | I need a decision on that **today**.',
            seconds: 40,
            measure: ['pitch', 'volume'],
            check: ['keyWord', 'wholePhrases'],
            compare: 'previous',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'compare',
          title: 'Before and after',
          example: {
            kind: 'worked',
            text: 'Lotte reads out her weekly message and hears when she listens back that it sounds like a shopping list. Her range in the take is small: two semitones. She marks one word per sentence in the text and reads again, with a slight rise on those words. The second time the number is bigger, four semitones. What she notices most: the sentence “The delivery is Friday” now sounds like something to remember.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What colleagues say: “When you stretch a word a little, I know it matters.”',
      recall: [
        {
          q: 'Your boss wants to use the report in his meeting this afternoon. That will not work. You say: “I am sending the report tomorrow.” Which word do you stress, so that he hears it at once?',
          options: ['Tomorrow', 'I', 'Sending', 'Report'],
          answer: 'Tomorrow',
          why: 'The stress belongs on the word that differs from what he expects. He counts on this afternoon, so “tomorrow” is the news. If you stress “report”, he hears that there is something else you are not sending.',
        },
        {
          q: 'You are talking to five people in a quiet room. What is the best way to make a key word stand out?',
          kind: 'best',
          options: [
            'A slight rise in pitch and holding the word longer',
            'Saying the word much louder than the words around it',
            'Saying the word twice in a row, to hammer it home',
            'Saying the word faster, so it sounds short and strong',
          ],
          answer: 'A slight rise in pitch and holding the word longer',
          close: 'Saying the word much louder than the words around it',
          why: 'Pitch and length make a word stand out without you sounding angry, and in a quiet room that is enough. Louder is right when there is noise; here it is more likely to startle the five than to help them remember the word.',
        },
        {
          q: 'Colleagues find your voice monotonous. So you do an exercise: you read one text aloud twice, first flat and then with melody. What belongs to it? Select all that apply.',
          kind: 'all',
          options: [
            'The first time you read deliberately flat',
            'The second time you read louder',
            'The second time you stress the key words',
            'You look at whether your voice moved more the second time',
          ],
          answers: [
            'The first time you read deliberately flat',
            'The second time you stress the key words',
            'You look at whether your voice moved more the second time',
          ],
          why: 'If the first time is really flat, you hear the difference well. The second time your voice moves on the words that matter. Reading louder makes your voice louder, but not livelier.',
        },
        {
          hint: 'Say one sentence aloud, first with one strong word, then with five.',
          q: 'Why do you choose only one or two words per sentence for stress?',
          options: [
            'Stress belongs at the very start of a sentence',
            'More words than that wear your voice out sooner',
            'The listener cannot remember more than two words',
            'If everything gets stress, nothing stands out',
          ],
          answer: 'If everything gets stress, nothing stands out',
          why: 'A word stands out because the words around it sound calm. If you stress everything, the listener has to work out what matters.',
        },
        {
          q: 'Lotte reads a message twice. The second time she stresses the key words, and the app shows that her pitch moved more. What can she conclude from that?',
          options: [
            'Her voice moved more; she hears later if it sounds better',
            'A bigger number means the take has clearly got better',
            'From now on she must reach at least four semitones',
            'The number says nothing, so she does not need to listen back',
          ],
          answer: 'Her voice moved more; she hears later if it sounds better',
          why: 'The number shows movement, not quality. That judgement you make yourself, with your ears.',
        },
      ],
      practice: [
        {
          hint: 'First look at what your team already knows before you start to speak.',
          q: 'Your team knows a trial was running and a delivery was planned. You read out: “The trial worked, but the delivery comes later.” Which two words are news to them, so you put your stress there? Select all that apply.',
          kind: 'all',
          options: ['“trial”', '“worked”', '“delivery”', '“later”', '“but”'],
          answers: ['“worked”', '“later”'],
          why: 'Stress belongs on what is new: that it worked and that it will be later. They already knew about the trial and the delivery. Stress those too and the news stands out less.',
        },
      ],
      situation: {
        scene: 'In a meeting you pass on a schedule. The only thing that matters: the first series does not start on Monday, but on Wednesday.',
        ask: 'Say the sentence so it lands well, and say which word you give the stress.',
        model: 'The first series does not start on Monday, but on Wednesday. I give “Wednesday” the stress, with a slight rise, and keep the rest calm.',
        rubric: [
          'You pick one key word, not several',
          'You stress it with pitch and length, not only with volume',
          'You keep the rest of the sentence calm',
        ],
      },
      sayIt: 'In half a minute, say the sentence “I am sending the report tomorrow” in three ways, with the stress on a different word, and tell what each version means.',
      terms: [
        { term: 'stress', def: 'The word you make stand out with pitch, length or volume.' },
        { term: 'key word', def: 'The word in a sentence that the listener must remember.' },
      ],
    },
    {
      id: 'speak.voice.endings',
      gist: 'A falling end sounds like a decision, a rising end like a question or doubt.',
      title: 'Sentence endings',
      pre: [
        {
          q: 'You say “The delivery is Friday” and your voice goes up at the end. What does the listener often hear?',
          options: ['A question, or doubt', 'A decision', 'A finished statement', 'A firm request'],
          answer: 'A question, or doubt',
          why: 'A rising tone at the end is quickly read as a question. Even when you are making a statement.',
        },
      ],
      parts: [
        {
          id: 'fall',
          title: 'Falling sounds like a decision',
          teach: [
            'At the end of a statement, a decision or a request, you let your voice drop. The last word lands lower than the start. That sounds like: this is finished, I stand behind it.\n\nIt is about the last two or three syllables, not the whole sentence. A sentence that hangs high on its last words sounds as if more is coming.',
          ],
          why: [
            'Your pitch naturally drops as you breathe out. A falling end goes along with that movement, so the listener hears a voice come to rest: the sentence is finished.',
          ],
          ask: ['r0'],
        },
        {
          id: 'rise',
          model: { id: 'speak.voice.endings.rise', after: 0 },
          title: 'Rising sounds like a question',
          teach: [
            'A rising end belongs to a question, to a list where more is coming, and to doubt. If you use it on a decision or a request, the listener hears: are you sure?\n\nA small word like “I think” or “okay?” tacked on does the same. That can happen when you are nervous or want to please someone. A rise is not wrong: it belongs with a real question. What matters is that you choose it.',
          ],
          why: [
            'A rising tone is not finished: the voice does not come to rest. Listeners know it from questions and lists, where something follows, so they hear it that way in your decision too.',
          ],
          ask: ['r1'],
        },
        {
          id: 'five',
          title: 'Five decisions with a falling end',
          teach: [
            'Read the five sentences. After each bar you hold still for a count. On the last word of each sentence let your voice drop, as if you put in a full stop.\n\nAfterwards the app counts how many sentence ends were falling, rising or level. That works best with a pause between sentences, and it is an estimate, not a verdict. Listen back to hear whether each end sounds finished.',
          ],
          why: [
            'A habit of the muscles grows through repetition. Five short sentences in a row let your voice land again and again, without you having to think about the content.',
          ],
          voice: {
            kind: 'read',
            text: 'The line starts at six. | The sensor is replaced today. | We deliver on Friday. | I am taking this decision. | The report is ready tomorrow.',
            seconds: 45,
            measure: ['endings', 'pitch'],
            check: ['fallEnd', 'heardBack'],
            compare: 'previous',
          },
          ask: ['r2'],
        },
        {
          id: 'standup',
          title: 'Example: a date after stand-up',
          example: {
            kind: 'faded',
            text: 'You close the stand-up and want a meeting with Sanne about the new schedule. You say: “Sanne, could we go through the schedule tomorrow at ten?”, and your voice rises at the end. Sanne says: “Yes, maybe, I will have a look.”',
            ask: 'What changes in the sentence and in your ending, so that Sanne hears it as an appointment?',
            reveal: 'You turn it into a request: “Sanne, I want to go through the schedule tomorrow at ten. Does that work?” The first part is a statement and lands, so your voice drops. Only at “Does that work?” does your voice rise, because that is a real question. This way Sanne knows what you want, and there is still room to say no. You are not asking permission for the whole request.',
          },
          ask: ['r3'],
        },
        {
          id: 'request',
          title: 'The same request, now free',
          teach: [
            'Now without text. Make a request to a colleague that you really have to make this week, in two or three short sentences. End each sentence with a falling end and leave a small silence between the sentences.\n\nDo you hear a rise on a sentence that is a statement? Say that sentence once more, with a calm landing.',
          ],
          why: [
            'A falling end closes the sentence, so there is nothing left to negotiate. A rising end leaves it open, and the other person fills that opening in as: you decide.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['endings', 'pauses'],
            check: ['fallEnd', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What colleagues say: “As soon as your voice drops at the end, I know you mean it.”',
      recall: [
        {
          q: 'You announce a decision to your team. It is final, and you want them to hear that too. Which ending of your sentence fits that best?',
          options: [
            'It makes no difference to the listener',
            'Rising: that keeps it friendly',
            'Level: that sounds neutral',
            'Falling: the last word lands lower',
          ],
          answer: 'Falling: the last word lands lower',
          why: 'If your voice drops on the last word, it sounds finished. If it goes up, it seems like a question, and people may start discussing something that is already settled.',
        },
        {
          q: 'Sometimes your voice goes up at the end of a sentence. With which sentences does that fit well? Select all that apply.',
          kind: 'all',
          options: [
            'With a real question',
            'With a decision you announce',
            'With a list where more is coming',
            'With a request that has to sound firm',
          ],
          answers: ['With a real question', 'With a list where more is coming'],
          why: 'A rise says: more is coming, or I want an answer. It makes a decision or a firm request sound unsure.',
        },
        {
          q: 'You announce a decision and let your voice drop at the end, so that it sounds settled. What turns it back into a question?',
          options: [
            'A short silence directly after the sentence ends',
            'A small word like “I think” or “okay?” tacked on',
            'A calm, low landing of your voice on the last word',
            'A count of silence before you even say the decision',
          ],
          answer: 'A small word like “I think” or “okay?” tacked on',
          why: 'A doubt word at the end takes away the effect of a falling end. Silence and a calm landing strengthen it.',
        },
        {
          q: 'You ask a colleague: “Could we go through the schedule tomorrow?” It sounds unsure, because your voice goes up at the end. What is the best way to make it stronger?',
          options: [
            'Say: “I want to go through the schedule tomorrow.” Then ask: “OK?”',
            'Ask the question about the schedule again, but louder this time',
            'Ask twice in a row whether tomorrow is possible, to be sure',
            'Add the word “maybe” to the question, to keep it friendly',
          ],
          answer: 'Say: “I want to go through the schedule tomorrow.” Then ask: “OK?”',
          why: 'The other person first hears what you want, in a voice that falls at the end. After that they can still say no. If you ask the same question louder, your voice still goes up at the end.',
        },
        {
          q: 'You practise saying a sentence so that it sounds finished. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Start your sentence on your normal pitch',
            'Let your voice drop on the last word, as if you put in a full stop',
            'Hold still for a count',
            'Listen whether the end sounded finished',
          ],
          why: 'First the sentence, then the landing, then the silence it rests in, and only then listen back.',
        },
      ],
      practice: [
        {
          q: 'A colleague tells you something, but his voice goes up at the end of the sentence. How does that sentence usually sound?',
          options: [
            'Like a question or doubt',
            'Like a finished decision',
            'Like an order',
            'Like a joke',
          ],
          answer: 'Like a question or doubt',
          why: 'With a question your voice often goes up at the end. If people hear that in an ordinary sentence, they think you want an answer or are not sure. With a decision you let your voice drop instead.',
        },
      ],
      situation: {
        scene: 'At the coffee machine you ask a colleague to take over your extra shift tomorrow. You hear yourself say: “Could you take over my shift tomorrow?”, with a rising tone.',
        ask: 'Say it again, so that it sounds like a request and not like asking permission.',
        model: 'I need your help tomorrow. Can you take over my shift? I am asking because I have to be off.',
        rubric: [
          'You open with a statement with a falling end',
          'You then ask a short real question',
          'You add no doubt words',
        ],
      },
      sayIt: 'In half a minute, say three decisions for your team, each with a falling end, and leave a small silence after each one.',
      terms: [
        { term: 'falling end', def: 'Your voice drops on the last words of a sentence.' },
        { term: 'rising end', def: 'Your voice goes up on the last words of a sentence.' },
      ],
    },
    {
      id: 'speak.voice.melody',
      gist: 'Use your melody on purpose: back to your own note when you are nervous, lower and slower for weight, more movement for energy.',
      title: 'Using melody on purpose',
      pre: [
        {
          q: 'You are about to present the ordinary monthly figures to the management team. Tension makes your voice sound higher and thinner than usual. How do you start?',
          options: [
            'Breathe out calmly and start on your own pitch',
            'Breathe in deeply and start a bit louder than usual',
            'Deliberately start a good deal lower and slower',
            'Use the tension and make a lively start',
          ],
          answer: 'Breathe out calmly and start on your own pitch',
          why: 'Breathing out calmly takes tension away, and then you find your own pitch again. Lower and slower suits bad news or a decision, brisk and lively suits a kick-off. For ordinary monthly figures both sound odd. Talking louder often makes your pace rushed.',
        },
      ],
      parts: [
        {
          id: 'nerves',
          title: 'Nerves lift your voice',
          teach: [
            'Tension tightens your shoulders, neck and vocal folds, and you breathe higher. In many people your pitch rises as a result, and you sound thinner and tighter. You do not always notice it yourself.\n\nYou can go back to your own note with a short reset. Breathe out slowly, let your shoulders drop, take a soft “mm-hm” on your comfortable note from the Basic level, and start your first sentence on it. The first sentence sets the tone for the rest.',
          ],
          why: [
            'Tension tightens the muscles around your vocal folds. Tighter folds vibrate faster, and faster vibration is a higher pitch. A slow breath out and a soft “mm-hm” let that tension drop.',
          ],
          ask: ['r0'],
        },
        {
          id: 'weight',
          model: { id: 'speak.voice.melody.weight', after: 0 },
          title: 'Lower and slower for weight',
          teach: [
            'There are two kinds of melody. For weight, such as a decision, bad news or an agreement, you go a little lower, slower and with less movement. For energy, such as a kick-off or a compliment, you move more and speak a little faster and higher.\n\nBoth are good. It goes wrong when the melody does not fit the message: bad news in a cheerful voice sounds false, a kick-off on one low note sounds like a funeral.',
          ],
          why: [
            'Lower and slower sounds the way people sound when they are calm or serious, faster and higher the way they sound when excited. A listener reads that tone as the feeling behind the message, so the two have to match.',
          ],
          ask: ['r1'],
        },
        {
          id: 'dutch',
          title: 'Dutch and English melody',
          teach: [
            'Every language has its own melody. Dutch moves in sentences with a clear landing. British English on average uses a wider pitch range, and in many kinds of English a rise does not always mean a question.\n\nSo in English you can sound flatter than you mean to, and English colleagues may sometimes hear your direct, flat tone as distant. Listen to how colleagues in your team speak, and in English give your key words a little more movement.',
          ],
          why: [
            'You carry the pitch habits of your first language into another one without noticing. Research suggests that Dutch uses a narrower pitch range than British English on average.',
          ],
          ask: ['r2'],
        },
        {
          id: 'two',
          title: 'One message in two versions',
          teach: [
            'Read the message twice. The first time for weight: lower, slower, little movement, falling ends. The second time for energy: more movement, a touch faster, a lively tone.\n\nThe app compares the two takes: you see whether your voice moved more and went faster. Listen back and judge yourself which version fits which message.',
          ],
          why: [
            'When the words stay the same, any difference has to lie in pitch, pace and movement. So you hear what melody does to one and the same message.',
          ],
          voice: {
            kind: 'read',
            text: 'The night shift is extended by a week. | That is needed to catch up on the backlog. | From Monday there will be two extra people. | If you have questions, ask them now.',
            seconds: 50,
            measure: ['pitch', 'pace'],
            check: ['lowerSlower', 'moreMelody'],
            compare: 'previous',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'profile',
          title: 'Your melody profile',
          example: {
            kind: 'faded',
            text: 'After four weeks of practice you look at your takes of the same text. Your range varies between three and six semitones, and your flattest take is the one from the day before a difficult meeting. You also see that your sentence ends mostly drop when you pause.',
            ask: 'Which one habit do you choose to keep, and how do you deal with the variation?',
            reveal: 'You choose one habit, for example: before a difficult meeting, first a soft “mm-hm” on your own note. You do not need to make the three-to-six equal. You look at what your takes keep showing, not at one day. A flat day before tension is recognisable, and so can be adjusted. You only compare with yourself, preferably with the same text.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What experienced speakers say: “I now always start on my own note, and the rest follows.”',
      recall: [
        {
          q: 'You are tense, just before you say something. What often happens to your voice then, and what helps?',
          options: [
            'It rises; breathe out and start on your normal pitch',
            'It drops; go higher to make up for the lower pitch',
            'It stays the same; you need to do nothing about it',
            'It gets louder; speak more softly to compensate',
          ],
          answer: 'It rises; breathe out and start on your normal pitch',
          why: 'When you are tense, the muscles around your vocal folds tighten too, and that makes you sound higher. If you breathe out calmly first, you relax a little, and can start at your normal height again.',
        },
        {
          q: 'Your melody can fit your message or work against it. What goes with each of these?',
          kind: 'match',
          pairs: [
            ['A decision or bad news', 'Lower, slower, little movement'],
            ['A kick-off or compliment', 'More movement and a lively tone'],
            ['A bad message in a cheerful voice', 'Sounds false'],
            ['A kick-off on one low note', 'Sounds like a funeral'],
          ],
          why: 'Weight asks for calm, energy asks for movement. If the melody does not fit the message, it sounds false or lifeless.',
        },
        {
          q: 'What can go wrong if you speak English with the melody of your Dutch? Select all that apply.',
          kind: 'all',
          options: [
            'You can sound flatter than you mean',
            'Your key words stand out more by themselves',
            'Your direct tone can sound distant',
            'A rise can mean something different in English than in Dutch',
          ],
          answers: [
            'You can sound flatter than you mean',
            'Your direct tone can sound distant',
            'A rise can mean something different in English than in Dutch',
          ],
          why: 'Every language has its own melody. In British English the voice moves up and down more on average, and a rise is not always a question. With your Dutch melody you can sound flat or distant, even when you mean it kindly. It does not make your key words stand out by themselves.',
        },
        {
          q: 'You practise one message twice: first with weight, as if it were bad news, then with energy, as if you were kicking off something fun. What do you do differently the second time?',
          options: [
            'More movement in your voice and a touch faster',
            'Much louder than the first time',
            'Even slower and lower than in the first version',
            'Stay on the same tone, but add a big smile',
          ],
          answer: 'More movement in your voice and a touch faster',
          why: 'You hear something fun in a voice that goes up and down and is a little quicker. Speaking louder doesn’t sound more cheerful. And slower and lower was just how you brought the bad news.',
        },
        {
          q: 'You want to find out how your voice usually goes up and down when you speak. Put the steps over a few weeks in the right order.',
          kind: 'order',
          items: [
            'Always record the same text',
            'After a few weeks, look at what keeps coming back',
            'Choose one habit to keep',
            'Then record again, with that habit, and compare',
          ],
          why: 'One recording says little, because your voice doesn’t sound the same each day. What keeps coming back after a few weeks is your habit. Choose one, and check later whether it worked.',
        },
      ],
      practice: [
        {
          q: 'You tell your team that they have one more week of night shifts. Nobody is happy about that. How do you make your voice sound?',
          options: [
            'Lower, slower, with a falling end',
            'High and cheerful, like a kick-off',
            'As flat as possible, without movement',
            'With a rising end, like a question',
          ],
          answer: 'Lower, slower, with a falling end',
          why: 'That way your team hears that you take it seriously too. If you sound cheerful, you seem to miss their disappointment. And if your voice goes up at the end, they think it is still open for discussion.',
        },
      ],
      situation: {
        scene: 'As captain you open a kick-off for a new series. You are nervous and feel your voice starting high.',
        ask: 'What do you do with your voice in the first ten seconds?',
        model: 'I breathe out slowly, let my shoulders drop and say a soft “mm-hm” on my own note. Then I start with one calm, falling sentence. After that I let my voice move more, because this is a kick-off with energy.',
        rubric: [
          'You reset on your own note first',
          'You start with a calm sentence with a falling end',
          'You choose the melody that fits the message',
        ],
      },
      sayIt: 'In a minute, say the same announcement twice: first for weight, then for energy, and tell what difference you hear yourself.',
      terms: [
        { term: 'reset', def: 'A short exercise to go back to your own note before you start.' },
        { term: 'weight', def: 'A calm, lower melody with little movement, for a decision or bad news.' },
      ],
    },
    {
      id: 'speak.voice.breath',
      gist: 'Your voice is breath that sets your vocal folds vibrating, so calm, low breathing gives your voice a good base.',
      title: 'Breath makes voice',
      pre: [
        {
          q: 'Where does the sound of your voice come from?',
          options: [
            'Your tongue, which makes the sound',
            'Your mouth and lips by themselves',
            'Breath that sets your vocal folds vibrating',
            'Your lungs, which vibrate themselves and make the tone',
          ],
          answer: 'Breath that sets your vocal folds vibrating',
          why: 'Air from your lungs flows past your vocal folds and sets them vibrating. Throat, mouth and nose then give that sound its colour and shape.',
        },
      ],
      parts: [
        {
          id: 'machine',
          model: { id: 'speak.voice.breath.machine', after: 0 },
          title: 'Lungs, vocal folds, mouth',
          teach: [
            'Your voice has three parts. Your lungs supply the air. Your vocal folds, two folds of tissue in your larynx, vibrate as that air flows past them and make the sound. Your throat, mouth and nose give the sound colour and shape, and your tongue and lips turn it into words.\n\nSo forcing more air through does not make your voice stronger by itself. A calm, even stream of air works better.',
          ],
          why: [
            'Without an airflow your vocal folds do not vibrate, and without vibration there is no tone. With an even flow the vibration stays even, and so does the voice.',
          ],
          ask: ['r0'],
        },
        {
          id: 'lowhigh',
          model: { id: 'speak.voice.breath.lowhigh', after: 0 },
          title: 'Low and high breathing',
          teach: [
            'With low breathing your diaphragm moves down as you breathe in. Your belly and lower ribs move out a little and your shoulders stay calm. With high breathing you lift your shoulders and chest, and you take less air in a shorter breath.\n\nPut one hand on your belly and one on your chest and breathe in calmly. Which hand moves the most? For speaking, low breathing usually works better: it is calmer and more economical.',
            'Sit or stand with your feet flat on the floor, your knees loose and your back long without being stiff. Your chin is level, not raised and not on your chest, and your shoulders hang. That gives your ribs and diaphragm room and keeps your throat from kinking.\n\nCheck it briefly: can you breathe in and out calmly and swallow without anything pinching? Then you are sitting well.',
          ],
          why: [
            'Your diaphragm is the large muscle under your lungs. When it moves down, your lungs get room and air comes in without your shoulders having to lift.',
            'A slumped or tight posture presses on your ribs and belly, which gives your breath less room. An upright, loose posture lets your diaphragm move freely.',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'hold',
          title: 'A long sss, then aaa',
          teach: [
            'Breathe in calmly, as you always do, and let a soft “sss” run for as long as it stays easy. Breathe normally for a moment. Then say a soft “aaa” on your comfortable pitch, again only as long as it stays relaxed. Do not force anything and do not squeeze out the last air. If you feel light-headed, stop and just keep breathing.\n\nThe app shows how many stretches of sound you made and roughly how long they lasted. The number is only for comparing later, not a norm.',
          ],
          why: [
            'An even flow of air gives a sound that is long and steady. A voice that jolts or runs out quickly shows that the air is leaving unevenly or too fast.',
          ],
          voice: {
            kind: 'hold',
            seconds: 30,
            measure: ['phrases'],
            check: ['easyBreath', 'heardBack'],
            compare: 'none',
          },
          ask: ['r3'],
        },
        {
          id: 'warmup',
          title: 'A two-minute warm-up',
          teach: [
            'A short warm-up makes your voice supple before you speak. Do the steps in this order, softly and without effort. Gently stretch your shoulders and neck loose. Breathe low and calmly a few times. Hum a soft “mm” on your comfortable pitch. Let your lips flutter like a little motor and slide from low to high. Finish by saying a sentence aloud with a generous mouth.\n\nIf you feel pressure or pain in your throat, go softer or stop.',
          ],
          why: [
            'Your voice works with small muscles, and many voice coaches and speech therapists let them warm up gently before they have to do much. Humming and a lip flutter are soft, so they load your vocal folds very little.',
          ],
          ask: ['r4'],
        },
        {
          id: 'listen',
          title: 'Listen back',
          example: {
            kind: 'worked',
            text: 'Jorn does the long sss and the long aaa and sees that his aaa lasts shorter than his sss. He listens back and hears his voice tremble at the end, and he notices that he lifts his shoulders as he breathes in. The next day he breathes in low, lets his shoulders hang and takes his time. He writes: “My voice does not run out because of too little air, but because I try to do too much in one go.” For him the number is only a comparison with yesterday.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What speakers say: “I only noticed how high I was breathing when I put my hand on my belly.”',
      recall: [
        {
          q: 'When you talk, different parts of your body work together. What does each part do?',
          kind: 'match',
          pairs: [
            ['Lungs', 'Supply the air'],
            ['Vocal folds', 'Vibrate and make the sound'],
            ['Throat, mouth and nose', 'Give the sound colour and shape'],
            ['Tongue and lips', 'Turn it into words'],
          ],
          why: 'The air comes from your lungs, the sound arises in your vocal folds and the space above shapes it. Tongue and lips turn it into words.',
        },
        {
          q: 'A voice coach asks you to breathe in low before you start talking. What happens in your body then?',
          options: [
            'Your shoulders rise and your chest fills',
            'You hold your belly tight and fill mainly your chest with air',
            'Your diaphragm moves down and your belly moves out a little',
            'You breathe in as deeply as you can, until your lungs are completely full',
          ],
          answer: 'Your diaphragm moves down and your belly moves out a little',
          why: 'With low breathing your diaphragm moves down so your lungs get room. You do not have to breathe in as deeply as possible.',
        },
        {
          q: 'You want to breathe calmly and low before you start talking. What belongs to a posture that helps with that? Select all that apply.',
          kind: 'all',
          options: [
            'Shoulders pulled up, for support',
            'Feet flat on the floor',
            'A long back, without being stiff',
            'Chin raised, so your throat is free',
          ],
          answers: ['Feet flat on the floor', 'A long back, without being stiff'],
          why: 'Feet on the floor and a long, loose back give your ribs and diaphragm room. Pulled-up shoulders and a raised chin tense you up instead.',
        },
        {
          q: 'You do a voice exercise: you hold one “aaa” for as long as it stays relaxed. After a few seconds you feel your throat squeezing. What is best to do?',
          options: [
            'Keep pushing until your breath runs out',
            'Breathe in even deeper and then hold the sound a little longer',
            'Stop, keep breathing calmly and try again more softly',
            'Go louder, then it squeezes less',
          ],
          answer: 'Stop, keep breathing calmly and try again more softly',
          why: 'If it squeezes, you are using too much force, and that tires your voice. More softly it often does stay relaxed. It is not about who lasts longest. Stop as well if it hurts or if you feel light-headed.',
        },
        {
          q: 'You warm up your voice for a long day of talking. You start without sound and then make more and more of it. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Gently stretch your shoulders and neck loose',
            'With your shoulders loose, breathe low and calmly a few times',
            'Hum a soft “mm” on one normal pitch',
            'From that one pitch, go from low to high with fluttering lips',
            'Say a whole sentence aloud, with your mouth well open',
          ],
          why: 'First you loosen your body and breathe calmly. Then you start with one soft tone, and only after that you let your voice go from low to high. Talking asks the most, so that comes last.',
        },
        {
          q: 'Jorn does a breathing exercise every day. On one breath he holds a soft ‘sss’, and then an ‘aaa’. His ‘aaa’ stops sooner, and he notices that he tenses up. What is best for him to do?',
          options: [
            'He trains his lungs daily until the ‘aaa’ and the ‘sss’ last equally long',
            'He lets his shoulders and throat go loose and sees if tomorrow is better',
            'He is not suited to a lot of talking, because his ‘aaa’ is too short',
            'He takes a much deeper breath so that he can go longer',
          ],
          answer: 'He lets his shoulders and throat go loose and sees if tomorrow is better',
          why: 'Raised shoulders and a tight throat cost air, and that he can do something about. No fixed number of seconds is right: he compares with himself. A very deep breath only makes him more tense.',
        },
      ],
      practice: [
        {
          hint: 'Follow the air from your nose. Where can it go, and what moves in the meantime?',
          q: 'In low breathing your belly comes out. A colleague says: “So the air goes into your belly.” What really happens?',
          options: [
            'Your diaphragm drops and your belly moves; the air is in your lungs',
            'Your diaphragm drops and some of the air sinks with it into your belly',
            'Your belly muscles push forward and so draw air into your lungs',
            'Your lungs slide down below your ribs and so fill your belly',
          ],
          answer: 'Your diaphragm drops and your belly moves; the air is in your lungs',
          why: 'The diaphragm is the large muscle under your lungs. When it goes down, your lungs get room and what lies below is pushed down and forward: that is why your belly comes out.',
        },
      ],
      situation: {
        scene: 'A colleague hears you in a meeting for the first time and says: “Your voice sounds out of breath at the end of your sentences.”',
        ask: 'What do you say, and what will you do?',
        model: 'Thanks, that is good to hear. I often breathe high and short. I will practise breathing low and calmly before I start.',
        rubric: [
          'You thank them without defending yourself',
          'You name your breathing as the cause without drama',
          'You name one concrete change, such as breathing low and calmly',
        ],
      },
      sayIt: 'Say in half a minute how your voice is made and what low breathing is, as if you were explaining it to a colleague.',
      terms: [
        {
          term: 'vocal folds',
          def: 'Two folds in your larynx that vibrate as air flows past and so make the sound.',
        },
        {
          term: 'diaphragm',
          def: 'The large muscle under your lungs that moves down as you breathe in.',
        },
        {
          term: 'warm-up',
          def: 'A short, gentle series of exercises that makes your voice supple before you speak.',
        },
      ],
    },
    {
      id: 'speak.voice.breathpoints',
      gist: 'Breathe where a sentence has a pause, not in the middle of one, and choose those places beforehand.',
      title: 'Breathing at the pauses',
      pre: [
        {
          q: 'You read out a long sentence and have to gasp for air halfway. What could you best have done beforehand?',
          options: [
            'Speak faster, so you are done before the end',
            'Breathe in very deeply and then talk on without a breathing place',
            'Choose breathing places at the commas and sentence boundaries',
            'Read the sentence more softly so you use less air',
          ],
          answer: 'Choose breathing places at the commas and sentence boundaries',
          why: 'One breath is enough for a limited number of words. At a comma or full stop your listener already expects a pause, so a breath doesn’t stand out there. Talking faster or breathing in deeply helps for a moment, but you still have no place to breathe.',
        },
      ],
      parts: [
        {
          id: 'groups',
          title: 'Breath groups',
          teach: [
            'A breath group is the stretch you say in one breath. It usually coincides with a thought group: a stretch with one idea, such as “the line is down” or “from tomorrow at six”. Your breath and your sentence belong together there.\n\nA breath group of a few seconds is easy for most listeners to follow. Anyone who squeezes everything into one group speeds up and runs out of breath.',
          ],
          why: [
            'When you speak you breathe out slowly and evenly. A sentence that takes longer than your air forces you to rush, press or breathe in the middle of a word.',
          ],
          ask: ['r0'],
        },
        {
          id: 'places',
          model: { id: 'speak.voice.breathpoints.places', after: 0 },
          title: 'Breathing places in a text',
          teach: [
            'Mark in your text where you breathe. Good places are after a full stop, after a comma that closes off a stretch, and before a new idea. Bad places are in the middle of a group, such as between an article and its noun, or just before the last word of a sentence.\n\nPut a bar there and read aloud. Does a stretch not fit in one breath? Make the stretch shorter or choose an extra breathing place.',
          ],
          why: [
            'A breath at a sentence boundary sounds like a deliberate pause. A breath in the middle of a group breaks the meaning and sounds like searching or being out of breath.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'long',
          title: 'A long sentence in breath groups',
          teach: [
            'Read the text. At every bar you breathe in calmly, with your shoulders low. Speak between the bars at a calm pace so that each stretch fits in one breath.\n\nThe app shows the length of your stretches and where your pauses fell. It is not about a nice number: listen for whether you ran short of breath in the middle of a stretch.',
          ],
          why: [
            'Your voice lets you notice where your breath struggles. A stretch that is just too long you hear back as a voice that sinks, trembles or speeds up towards the end.',
          ],
          voice: {
            kind: 'read',
            text: 'Today we fix the plan for the coming weeks, | because the new machine is delivered on Thursday, | the operators get training on Friday | and the first production starts on Monday at six. | If any of that does not work out, | I would like to hear about it today.',
            seconds: 50,
            measure: ['phrases', 'pauses'],
            check: ['breathAtPauses', 'calmPace'],
            compare: 'none',
          },
          ask: ['r3'],
        },
        {
          id: 'daily',
          title: 'Your daily warm-up',
          teach: [
            'A warm-up works when you do it often, not when it is long. Pick four or five parts from the warm-up in the first lesson and do them every day in the same place, for example in the car or at the coffee machine before your first meeting.\n\nWrite your routine down in one sentence. A two-minute routine you do is worth more than a ten-minute one you skip.',
          ],
          why: [
            'A fixed place and time tie the exercise to something you already do. You then do not have to decide each time, and it lasts longer than a good intention.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'listen',
          title: 'Listen back',
          example: {
            kind: 'worked',
            text: 'Fatma marks her weekly update with bars and reads it out. She sees that her second stretch lasts almost four seconds longer than the rest and that she speeds up there. She listens back and hears that she takes no breath at “the new machine”. She puts an extra bar after “is delivered on Thursday” and reads again. The stretch is shorter and her pace more even. She notes: “If it is too long for one breath, I choose a place.”',
          },
          ask: ['r5'],
        },
      ],
      said: 'What speakers say: “All I needed was to know where I was allowed to breathe.”',
      recall: [
        {
          q: 'Reading a text aloud is easier if you divide it into breath groups beforehand. What is a breath group?',
          options: [
            'The number of words you say per minute',
            'The stretch you say in one breath, usually one idea',
            'A pause of a quarter of a second',
            'The breath you take just before your first sentence, as deep as you can',
          ],
          answer: 'The stretch you say in one breath, usually one idea',
          why: 'Usually that is just one idea. Then you breathe in a place where a pause fits anyway, and the listener hears what belongs together.',
        },
        {
          q: 'You are reading a text aloud. Where is it best to breathe? Select all that apply.',
          kind: 'all',
          options: [
            'Right between an article and its noun',
            'After a full stop',
            'At a comma that closes off a stretch',
            'Just before the last word of a sentence',
            'Before a new idea',
          ],
          answers: ['After a full stop', 'At a comma that closes off a stretch', 'Before a new idea'],
          why: 'In these places a bit is finished, so a breath sounds like a normal pause there. Between “the” and “door”, or just before the last word, you break something that belongs together.',
        },
        {
          q: 'You give a speech from paper and choose the places to breathe beforehand. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Read through your text and find the ideas',
            'Put a bar where a stretch ends',
            'Read aloud and see whether each stretch fits in one breath',
            'Shorten the stretch or choose an extra breathing place where it does not fit',
          ],
          why: 'Where an idea is finished is a good place to breathe, so you look for those ideas first. You notice whether one breath is enough when you read aloud. Then you also know which stretch has to be shorter.',
        },
        {
          q: 'You run out of breath in the middle of your update. What is the best approach for next time?',
          options: [
            'Speak louder and faster until the end',
            'Add a breathing place at a sentence boundary in the long stretch',
            'Breathe in extra deeply before you start, so that your air lasts to the very end',
            'Read the whole text more softly',
          ],
          answer: 'Add a breathing place at a sentence boundary in the long stretch',
          why: 'The stretch is too long for one breath. With an extra breathing point at the end of a sentence you breathe where nobody notices. Breathing in extra deeply at the start helps only a little, and speaking louder and faster costs you even more air.',
        },
        {
          hint: 'Think of a good intention you gave up on. What did it ask of you each day?',
          q: 'You want to warm up your voice every day, but after a week you keep forgetting. What helps you keep it up?',
          options: [
            'Keeping it short and tying it to a fixed place and time',
            'Making it as long as possible',
            'Doing a ten-minute warm-up whenever it happens to suit you',
            'Switching to a different warm-up now and then',
          ],
          answer: 'Keeping it short and tying it to a fixed place and time',
          why: 'If you do it every morning in the car or at the coffee machine, that place reminds you. And something short always fits. A long exercise for when it suits you keeps being put off.',
        },
        {
          q: 'Fatma puts marks in her weekly update where she wants to breathe. Then she reads it aloud. What does each of these tell her?',
          kind: 'match',
          pairs: [
            ['She reads faster and faster towards the end of a stretch', 'This stretch is probably too long for one breath'],
            ['There is a mark where an idea is finished', 'This is a good place to breathe'],
            ['There is a mark in the middle of an idea', 'This is not a good place to breathe'],
          ],
          why: 'When you have almost no air left, you start to hurry. Then the stretch is too long. If you breathe where an idea is finished, it sounds like a normal pause. In the middle of an idea the listener hears a stumble.',
        },
      ],
      practice: [
        {
          hint: 'Think about where in the text the silence falls, and what the listener expects at that point.',
          q: 'You marked your breathing places beforehand, each at the end of an idea, and you breathe in calmly there. What does your listener most likely hear?',
          options: [
            'Nothing special: your sentence runs on as if you had not breathed',
            'A long silence that sounds as if you lost your thread for a moment',
            'A short pause that sounds as if you meant it to be there',
            'A short pause that mainly shows that you had run out of air',
          ],
          answer: 'A short pause that sounds as if you meant it to be there',
          why: 'When an idea is finished, the listener expects a pause, and you can breathe. If you breathe in the middle of an idea, it rather seems as if you are searching or out of air.',
        },
      ],
      situation: {
        scene: 'You give the team update and notice that you run out of breath halfway through a sentence. A colleague asks afterwards whether everything went well.',
        ask: 'What do you say, and what will you do differently next time?',
        model: 'It went fine, but I ran out of breath in the long sentence. Next time I will mark where I breathe and split that sentence in two.',
        rubric: [
          'You stay honest and light',
          'You name the cause: a stretch too long for one breath',
          'You name one concrete change, such as an extra breathing place',
        ],
      },
      sayIt: 'Say in half a minute where you breathe in a long sentence and why that should fall on a pause, as if you were explaining it to a colleague.',
      terms: [
        {
          term: 'breath group',
          def: 'The stretch you say in one breath, usually one idea.',
        },
        {
          term: 'breathing place',
          def: 'The place in your text where you breathe in briefly, preferably at a pause.',
        },
      ],
    },
    {
      id: 'speak.voice.calm',
      gist: 'Tension shortens your breath, a long exhale helps you calm down and a restart halfway through a sentence restores your calm.',
      title: 'Breath under tension',
      pre: [
        {
          q: 'Five minutes before an important meeting you feel your heart pounding. What helps your breathing most?',
          options: [
            'Breathing in very deeply and quickly a few times',
            'Just carrying on, because your breathing will adjust by itself in time',
            'Holding your breath until you are calm',
            'Breathing in calmly and breathing out for longer than you breathe in',
          ],
          answer: 'Breathing in calmly and breathing out for longer than you breathe in',
          why: 'A long, calm exhale fits a calm body, and many people feel calmer for it. Breathing fast and deep can make you restless or dizzy instead.',
        },
      ],
      parts: [
        {
          id: 'stress',
          title: 'What tension does to your breath',
          teach: [
            'Under tension your body goes on alert. You breathe faster and higher in your chest, and your shoulders rise with it. Your breath gets shorter, so your sentences get shorter or you rush, and your voice often sounds higher and thinner.\n\nThat is not weakness but a bodily reaction. You cannot switch it off, but you can steer it with your breath.',
          ],
          why: [
            'Tension activates the part of your nervous system that readies you for action, and that raises your breathing rate. A short, high breath gives your vocal folds less steady air.',
          ],
          ask: ['r0'],
        },
        {
          id: 'exhale',
          model: { id: 'speak.voice.calm.exhale', after: 0 },
          title: 'A long exhale before a meeting',
          teach: [
            'Sit or stand upright. Breathe in calmly through your nose, as you always do, and then breathe out slowly through slightly pursed lips, for longer than you breathed in. Do this for about a minute and take your time.\n\nDo not breathe deeper or faster than normal: it is about the calm exhale. If you feel light-headed or your hands tingle, simply go back to normal breathing.',
          ],
          why: [
            'During a long exhale your heart rate usually slows a little, and many people feel calmer afterwards. Research on slow breathing is encouraging, but the effects are modest and differ from person to person.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'reset',
          title: 'A restart halfway',
          teach: [
            'If you notice you sound rushed, you do not interrupt yourself with an apology. You finish your phrase, hold still for two counts, let the air out calmly and then take a calm breath. Then you carry on with a slightly lower, calmer voice.\n\nRead the text and do the restart at two bars: still, breathe out, breathe in, carry on. The app shows your pace and your pauses. Whether you carried on more calmly after the silence, you hear for yourself when you listen back.',
          ],
          why: [
            'Two counts of silence give your body time to let the breath settle. The listener hears a pause and not panic, and you start the next stretch calmer.',
          ],
          voice: {
            kind: 'read',
            text: 'We need three things for the handover. | One: the work instruction must be ready on Friday. | Two: the operators get a short briefing on Monday. | Three: I want a short update from you on Wednesday. | If anything is unclear, | I would like to hear it now.',
            seconds: 60,
            measure: ['pace', 'pauses'],
            check: ['calmStart', 'breathAtPauses'],
            compare: 'previous',
          },
          ask: ['r3'],
        },
        {
          id: 'before',
          title: 'Five minutes before a management update',
          example: {
            kind: 'faded',
            text: 'It is ten to nine. At nine you give the management team update. You feel your heart pounding and your breath sits high. You have five minutes left and are standing in the corridor by the coffee machine.',
            ask: 'What do you do with your breath in those five minutes, and what do you do if you start to sound rushed halfway through your update?',
            reveal: 'You walk calmly to the room, let your shoulders drop and do the long exhale for about a minute, without breathing deeper or faster. Run through your first sentence once more. In the update you finish a phrase, hold still for two counts and breathe out and in calmly before you carry on. That keeps your voice calmer, and nobody hears a gap, only a pause.',
          },
          ask: ['r4', 'r5', 'c0'],
        },
      ],
      said: 'What speakers say: “As soon as I knew I was allowed to be silent for a moment, I got calmer.”',
      recall: [
        {
          q: 'You notice shortly before a meeting that you are tense. What does that tension usually do to your breath and sentences?',
          options: [
            'You breathe slower and deeper',
            'Your breath stays calm and even, but your voice gets louder and fuller by itself',
            'You breathe higher, faster and shorter, and your sentences get shorter',
            'You mainly breathe out for a long time through your mouth',
          ],
          answer: 'You breathe higher, faster and shorter, and your sentences get shorter',
          why: 'Tension makes you breathe high in your chest, and briefly. That leaves you less air for a long sentence, so you stop sooner.',
        },
        {
          q: 'You are tense before a presentation and do a breathing exercise: the long exhale. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Sit or stand upright',
            'Breathe in calmly through your nose',
            'Breathe out slowly through slightly pursed lips, for longer than you breathed in',
            'Repeat this for about a minute at your own pace',
          ],
          why: 'When you sit upright, your breath has room. Then you first breathe in calmly, because without air you can’t breathe out for long. Once often does little, so you keep going for about a minute.',
        },
        {
          q: 'Just before a meeting you do a breathing exercise to calm down: the long exhale. What is true about it? Select all that apply.',
          kind: 'all',
          options: [
            'You breathe in deeper than normal',
            'You breathe out for longer than in',
            'You just carry on if you get light-headed',
            'You go back to normal breathing if you tingle or feel dizzy',
            'Many people feel calmer from it',
          ],
          answers: [
            'You breathe out for longer than in',
            'You go back to normal breathing if you tingle or feel dizzy',
            'Many people feel calmer from it',
          ],
          why: 'The exercise is about a calm, long exhale, not about breathing deep or fast. If you feel dizzy or tingly, you go back to ordinary breathing.',
        },
        {
          hint: 'For each choice, ask what the listener would notice.',
          q: 'In the middle of your update you notice you sound rushed. What is the best restart?',
          options: [
            'Speak faster to make up the lost time',
            'Apologise briefly for the slip and then start the whole sentence over',
            'Finish the sentence, be still for two counts, breathe out and in',
            'Hold your breath until you feel calm again',
          ],
          answer: 'Finish the sentence, be still for two counts, breathe out and in',
          why: 'A silence with a calm breath sounds like a pause and costs you no credibility. An apology draws attention to your nerves instead.',
        },
        {
          q: 'You have a tense meeting and want to keep talking calmly. What do you do with your breath at each of these moments?',
          kind: 'match',
          pairs: [
            ['The meeting starts in five minutes', 'For about a minute, breathe out for longer than you breathe in'],
            ['You notice halfway through a sentence that you are rushing', 'Finish your sentence, be silent and breathe out and in calmly'],
            ['You have finished a point and move on to the next', 'Take one calm breath in the pause'],
          ],
          why: 'Beforehand you have time for a whole exercise. While talking you don’t: then you finish your sentence first and are silent for a moment. Between two points there is a pause anyway, so a calm breath doesn’t stand out there.',
        },
        {
          q: 'You talk too fast and notice it halfway through a sentence. You are silent for two counts, breathe and go on more calmly. Why does the listener usually not notice that you were tense?',
          options: [
            'Because you first explain aloud to the listener why you are stopping',
            'Because a silence of a few counts sounds like a pause',
            'Because you carry on with a softer voice',
            'Because you carry on faster',
          ],
          answer: 'Because a silence of a few counts sounds like a pause',
          why: 'To a listener a short silence is quite normal. They don’t know that you needed it. Only when you say sorry or start to hurry do they hear that something is up.',
        },
      ],
      practice: [
        {
          hint: 'For each colleague, check which number belongs to which part of the breath.',
          q: 'Some colleagues want to calm down before a meeting and count their breathing. Who breathes in the way that helps with that? Select all that apply.',
          kind: 'all',
          options: [
            'Sam: in for three counts and out for five',
            'Kim: in for five counts and out for three',
            'Bo: in for four counts and out for four',
            'Lou: in for three, hold for five, out for three',
            'Mo: in for four counts and out for seven',
          ],
          answers: ['Sam: in for three counts and out for five', 'Mo: in for four counts and out for seven'],
          why: 'What matters is that breathing out takes longer than breathing in. Equal or shorter is not that, and holding your breath does not make the exhale any longer.',
        },
      ],
      situation: {
        scene: 'Five minutes before your update you walk to the room with a colleague. Your colleague says: “You look tense.”',
        ask: 'What do you say, and what do you do with your breath?',
        model: 'True, a bit. I will breathe out calmly for a moment and take a minute to settle. Then I will be sharp again.',
        rubric: ['You acknowledge the tension without drama', 'You name a calm exhale', 'You stay brief and friendly'],
      },
      sayIt: 'Say in half a minute what tension does to your breath and how you calm your breathing before a meeting, as if you were explaining it to a colleague.',
      terms: [
        {
          term: 'exhale',
          def: 'The part of your breathing in which the air goes out, and in which your voice sounds.',
        },
        {
          term: 'restart',
          def: 'A short silence in the middle of a sentence in which you breathe out and in calmly before you carry on.',
        },
      ],
    },
    {
      id: 'speak.voice.voiceday',
      gist: 'Speaking all day loads your voice, so plan rest, water and gentle voice use, and watch for warning signs.',
      title: 'Your voice for a whole day',
      pre: [
        {
          q: 'You run a workshop for eight people, three days in a row, in a quiet room. What spares your voice most?',
          options: [
            'Setting out water, so you can drink the whole day',
            'Planning a quiet third day, when your voice gets tired',
            'Arranging a microphone, so you can speak more softly',
            'Planning tasks in which the group talks and you don’t',
          ],
          answer: 'Planning tasks in which the group talks and you don’t',
          why: 'Your voice gets tired from long talking, like a muscle. When the group talks, your voice rests, day after day. Water is a good extra, but it does not make you talk less. A microphone helps with a large group or noise, and that is not the case here.',
        },
      ],
      parts: [
        {
          id: 'load',
          title: 'A workshop day: load and rest',
          teach: [
            'A whole day of talking is a heavy load on your voice, especially in a noisy or dry room. Plan rest: short silences in between, group tasks in which you do not talk, and after a heavy day an evening without long phone calls if you can.\n\nDrink water regularly. Water you drink does not pass your vocal folds, but voice experts widely advise staying well hydrated, even though the evidence is modest.',
          ],
          why: [
            'Your vocal folds vibrate a hundred times a second or more, and when you speak for long they do so for hours on end. Rest moments let them recover, as with other muscles.',
          ],
          ask: ['r0'],
        },
        {
          id: 'signs',
          title: 'Warning signs and getting help',
          teach: [
            'Watch for signs that your voice is overloaded: a hoarse or rough voice, a dry or burning throat, pain when speaking, a voice that gets weaker towards the end of the day or that drops out. One hoarse day after a long day or a cold is usually no cause for concern. Rest and spare your voice.',
            'If your voice stays hoarse for longer than about three weeks, contact your GP, especially if you smoke, drink a lot of alcohol or are over 50. Contact them sooner with a lot of pain, trouble swallowing, coughing up blood, a lump in your neck or a voice that suddenly drops out for no clear reason. If you have trouble breathing, get urgent help straight away. The GP can refer you to an ear, nose and throat specialist or a speech therapist. This is general information, not medical advice.',
          ],
          why: [
            'A voice that becomes hoarse, painful or weak shows that your vocal folds and the muscles around them are overloaded. The body gives this signal to make you spare it.',
            'A voice that stays hoarse for weeks can have a cause that rest alone does not solve, and a doctor can check that. A speech therapist can help if the way you use your voice is the problem.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'floor',
          title: 'No shouting on the floor',
          teach: [
            'On a noisy floor you automatically speak louder and often higher. That is the natural reaction to noise, the Lombard effect, but it wears your voice. Shouting also helps little: your words often do not get clearer from it.\n\nRather walk up to the other person and speak from close by. Ask for attention with a gesture or a signal, use a microphone for a larger group, or find a quieter corner.',
          ],
          why: [
            'Noise drowns out your sound, so your body automatically pushes more air and tension into your voice. Speaking from close by shortens the distance, so you need less force.',
          ],
          ask: ['r3'],
        },
        {
          id: 'compare',
          title: 'Morning and end of the day',
          teach: [
            'Do the siren on “oo” at the start of your working day and again at the end, softly and without squeezing. Record both in the same place and at the same distance from your phone.\n\nThe app shows the two pictures side by side. It is not a medical measurement: phone recordings are not accurate enough for that. You listen: does the end of the day sound weaker, rougher or lower? Then it was a heavy day.',
          ],
          why: [
            'A tired voice often sounds rougher and reaches the high or soft tones less easily. Two recordings made the same way, side by side, let you hear that best.',
          ],
          voice: {
            kind: 'glide',
            seconds: 20,
            measure: ['pitch'],
            check: ['steadyTone', 'heardBack'],
            compare: 'previous',
          },
          ask: ['r4'],
        },
        {
          id: 'kaizen',
          title: 'Example: guiding a kaizen week',
          example: {
            kind: 'faded',
            text: 'You guide a kaizen week of five days. Every day you stand for eight hours in a noisy hall with a group of twelve people. On Wednesday you notice that your voice sounds hoarse at the end of the afternoon.',
            ask: 'What do you change for Thursday and Friday, and when do you see your GP?',
            reveal: 'You plan more silences: tasks in which you do not talk and a break without conversation. You walk up to the group, speak softly from close by and use a microphone for the big moments. You drink water and do not clear your throat. Your voice usually recovers after a few days of rest. If it stays hoarse for longer than about three weeks, you see your GP, and sooner with a lot of pain or trouble swallowing.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What speakers say: “Only when I planned rest did my voice last the whole week.”',
      recall: [
        {
          q: 'Tomorrow you teach for six hours in a dry room. You still want to sound good at four in the afternoon. What do you plan?',
          options: [
            'One long break around lunch, and talking on otherwise',
            'Short silences across the day, with some water at times',
            'A quiet evening afterwards, so your voice can recover',
            'A full jug of water, for when your throat feels dry',
          ],
          answer: 'Short silences across the day, with some water at times',
          why: 'With short silences your voice gets rest throughout the day. With one long break you talk for hours on end before and after it. A quiet evening is a good idea after such a day, but it does not help you at four. Water is a good extra, but does not replace the rest.',
        },
        {
          q: 'You have been talking a lot for a few days. How can you tell that you may be straining your voice? Select all that apply.',
          kind: 'all',
          options: [
            'A voice that sounds normal again after coffee',
            'Pain when speaking',
            'A voice that gets weaker towards the end of the day',
            'A hoarse or rough voice',
          ],
          answers: [
            'Pain when speaking',
            'A voice that gets weaker towards the end of the day',
            'A hoarse or rough voice',
          ],
          why: 'Pain, weakness and a rough voice are signs of overload. A voice that simply sounds normal gives no signal.',
        },
        {
          q: 'You smoke, and you have been hoarse for almost four weeks, since a busy week of teaching. You have no pain and you have already rested your voice for two weeks. What is the best step now?',
          options: [
            'Rest your voice for two more weeks and then see',
            'Let the GP take a look, who refers you if needed',
            'Practise with an app, so your voice gets stronger',
            'Teach less, and use a microphone from now on',
          ],
          answer: 'Let the GP take a look, who refers you if needed',
          why: 'If you smoke and stay hoarse for longer than about three weeks, you let the GP take a look, even without pain. There may be something rest does not solve, and two more weeks of rest puts that off. Resting fits in the first few days, a microphone helps to prevent it later.',
        },
        {
          q: 'On a noisy floor you can stand closer or speak louder. Why does standing closer help more?',
          options: [
            'You need less force to be heard',
            'Your voice then sounds higher and clearer',
            'The other person then listens better to you',
            'The noise around you gets quieter',
          ],
          answer: 'You need less force to be heard',
          why: 'Close by, the distance is smaller, so your voice has less to bridge. The noise itself stays the same.',
        },
        {
          q: 'You want to know whether your voice sounds different after a working day than in the morning. You use the siren: an “oo” that glides from low to high and back. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Record the siren in the morning',
            'Do the same siren at the end of the day in the same place',
            'Look at the two pictures side by side',
            'Listen whether you hear that difference yourself: weaker or rougher',
          ],
          why: 'First two recordings made the same way, then look side by side and finally listen yourself, because the app does not measure medically.',
        },
        {
          q: 'You talk a lot at work and want to take care of your voice. What do you do in each of these situations?',
          kind: 'match',
          pairs: [
            ['Noise on the floor', 'Speak from close by or use a microphone'],
            ['A dry voice after a long day', 'Rest, water and no throat clearing'],
            ['Hoarse for longer than about three weeks', 'Contact your GP'],
          ],
          why: 'In noise you start shouting without noticing, and coming closer prevents that. A tired voice usually recovers with rest and water, while clearing your throat irritates it. If you stay hoarse for weeks, a doctor should have a look.',
        },
      ],
      practice: [
        {
          q: 'A colleague gave eight hours of training today. His voice is hoarse and talking hurts a bit. Swallowing and breathing are fine, and he has never had this before. What do you advise him?',
          options: [
            'Ring the GP this evening, because talking hurts',
            'Find a speech therapist, to learn to spare his voice',
            'Drink plenty of water and teach as usual tomorrow',
            'Rest his voice, and ring the GP if it doesn’t pass',
          ],
          answer: 'Rest his voice, and ring the GP if it doesn’t pass',
          why: 'Hoarseness after one heavy day usually passes with rest; water alone does not give that rest. A speech therapist fits when it keeps coming back. A lot of pain, trouble swallowing, or still hoarse after three weeks? Then the GP. With trouble breathing you ring at once, 112 if serious.',
        },
      ],
      situation: {
        scene: 'A colleague who also runs workshops has been hoarse for two weeks and keeps talking every day. They ask you: “Does that just come with the job?”',
        ask: 'What do you say, without giving medical advice?',
        model: 'That does not simply come with the job. Spare your voice for a few days, and if it has not cleared up after about three weeks, see your GP. They can check whether something else is going on.',
        rubric: [
          'You stay friendly and give no diagnosis',
          'You mention rest and sparing',
          'You mention the GP if it persists',
        ],
      },
      sayIt: 'Say in half a minute how you spare your voice on a long day and when you see your GP, as if you were explaining it to a colleague.',
      terms: [
        {
          term: 'speech therapist',
          def: 'A specialist in voice and speech who can teach you to use your voice differently.',
        },
        {
          term: 'Lombard effect',
          def: 'The automatic tendency to speak louder, and often higher, in noise.',
        },
      ],
    },
    {
      id: 'speak.voice.volume',
      gist: 'A voice that carries is not louder but better aimed: calm breath, a forward sound and clear consonants.',
      title: 'Volume and projection',
      pre: [
        {
          hint: 'Test each option on the person furthest from you: what would they catch?',
          q: 'You have to reach a small hall with your voice. What helps most?',
          options: [
            'Shouting until the back row hears you',
            'Aiming your voice at the back row, calmly and with clear consonants',
            'Speaking very softly, so the hall goes quiet by itself and listens better',
            'Speaking faster, so the people at the back have no time to drift off',
          ],
          answer: 'Aiming your voice at the back row, calmly and with clear consonants',
          why: 'A voice that carries comes more from clarity than from force. Shouting costs your voice a lot and often makes words less clear.',
        },
      ],
      parts: [
        {
          id: 'loud',
          model: { id: 'speak.voice.volume.loud', after: 0 },
          title: 'Volume is not shouting',
          teach: [
            'Volume is how loud you sound. Projection is your voice reaching the listener without you having to force it. With projection you aim your voice at the place where your listener sits, you breathe out calmly and evenly and you speak clearly.\n\nSo you do not need to get louder than your body finds comfortable. A voice aimed at the back row also carries without shouting.',
          ],
          why: [
            'Sound gets weaker as the distance grows, and a strained voice tires you quickly. By aiming your voice and breathing on evenly, it keeps carrying without your throat doing the heavy work.',
          ],
          ask: ['r0'],
        },
        {
          id: 'hum',
          title: 'Resonance: a forward hum',
          teach: [
            'Resonance is what gives your voice colour and carrying power. It arises in your throat, mouth and nose. Hum a soft, long “mmm” and feel where it vibrates. Look for the place where it tickles, at your lips and nose: that is what we call a forward voice.\n\nThen say “mmm-yes, good morning” with the same tickle. The app cannot measure resonance. It only shows how much of the take you were making sound. You judge the feeling yourself.',
          ],
          why: [
            'The sound of your vocal folds is amplified in your throat, mouth and nose, the way a guitar body amplifies a string. A tickle at your lips is a useful feeling to steer by, not proof.',
          ],
          voice: {
            kind: 'hold',
            seconds: 15,
            measure: ['phonation'],
            check: ['frontHum', 'easyBreath'],
            compare: 'none',
          },
          ask: ['r1'],
        },
        {
          id: 'jaw',
          title: 'Jaw, lips and consonants',
          teach: [
            'Many people speak with an almost closed mouth and a stiff jaw. That dampens your resonance and makes words unclear. Let your jaw drop loose so the vowels get room, and use your lips and tongue actively for the consonants, such as p, t, k, s and f.\n\nConsonants carry much of what the listener needs to recognise words. A loud voice with slack consonants stays unclear, a calm voice with sharp consonants is understood.',
          ],
          why: [
            'Consonants carry little sound energy, so they disappear first in noise or at a distance. Yet the listener needs them to tell words apart.',
          ],
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'distance',
          title: 'The same sentence at three distances',
          teach: [
            'Read the text three times. First as if you are talking to someone next to you, then to someone across a table, then to someone at the far end of the hall. You do not shout. You aim your voice further away, with calm breath and clearer consonants.\n\nThe app shows the volume of each take, relative to your own recording. Those are relative numbers, because phones differ. Keep your phone in the same place each time.',
          ],
          why: [
            'Your voice has to carry further when the listener sits further away, so you adjust your effort to the distance. Doing it three times teaches your body what goes with which distance.',
          ],
          voice: {
            kind: 'read',
            text: 'Good morning, welcome to the start of the day. | We start in five minutes. | Are you ready?',
            seconds: 60,
            measure: ['volume'],
            check: ['carries', 'clearWords'],
            compare: 'none',
          },
          ask: ['r4'],
        },
        {
          id: 'listen',
          title: 'Listen back',
          example: {
            kind: 'worked',
            text: 'Emre reads the sentence at three distances and sees that the second and third takes were louder, but that his voice dropped at the end of each sentence. He listens back and hears that on the third take he shouts rather than aims. He tries again with calm breath and a jaw that is more open. Now the third take is not much louder, but clearer. He writes: “Further away means clearer, not louder.”',
          },
          ask: ['r5'],
        },
      ],
      said: 'What speakers say: “I thought I had to be louder, but I had to be clearer.”',
      recall: [
        {
          q: 'You want someone at the back of the room to hear you well. A voice coach uses three words for that. What does each word mean?',
          kind: 'match',
          pairs: [
            ['Volume', 'How loud you sound'],
            ['Projection', 'Getting your voice to the listener without shouting'],
            ['Resonance', 'The colour and carrying power of your voice'],
          ],
          why: 'Speaking louder is just one way to be heard, and it tires your voice. With projection and a full resonance you reach the back too, without shouting.',
        },
        {
          q: 'Speakers say your voice should sit “forward”, so that it carries better. How can you tell that it does?',
          options: [
            'Your throat feels tight and your voice sounds hard',
            'You hum as loudly as you can and feel it in your chest',
            'A soft mmm tickles at your lips and nose',
            'You no longer need any breath while speaking',
          ],
          answer: 'A soft mmm tickles at your lips and nose',
          why: 'The tickle at your lips and nose is the feeling you steer by. A tight throat or a hum as loud as possible does not belong.',
        },
        {
          q: 'A colleague speaks loudly enough, but mumbles: nobody can make out his words. What is the best tip?',
          options: [
            'Suggest letting the jaw go loose and making consonants sharp',
            'Suggest speaking even louder, so it rises above the noise around you',
            'Suggest speaking more softly',
            'Suggest pronouncing the words faster',
          ],
          answer: 'Suggest letting the jaw go loose and making consonants sharp',
          why: 'When someone mumbles, the mouth hardly opens and the consonants disappear. With a loose jaw and a clear p, t and k you hear again where a word starts and ends. If he speaks louder, you just get louder mumbling.',
        },
        {
          q: 'What helps you make consonants clear? Select all that apply.',
          kind: 'all',
          options: [
            'Keeping your mouth almost closed',
            'Letting your jaw drop loose',
            'Using your lips and tongue actively',
            'Speaking louder and faster',
            'Making your p, t and k sharp',
          ],
          answers: [
            'Letting your jaw drop loose',
            'Using your lips and tongue actively',
            'Making your p, t and k sharp',
          ],
          why: 'A loose jaw and active lips and tongue make the consonants sharp. An almost closed mouth or haste makes them slack.',
        },
        {
          q: 'You practise with one sentence how to make your voice travel further without shouting. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Read the sentence as if talking to someone next to you',
            'Read it as if talking to someone across the table',
            'Read it as if talking to someone at the far end of the hall',
            'Listen back for whether the sentence sounds clearer further away',
          ],
          why: 'You go from near to far, so you feel what changes, and only listen back at the end.',
        },
        {
          q: 'Emre says the same sentence at three distances. At the farthest he first starts shouting. Then he breathes calmly and opens his jaw more, and that sounds better. What does he learn from this?',
          options: [
            'Further away needs clearer, not louder',
            'He has to speak more softly from now on',
            'His phone measures the volume at a distance wrongly',
            'He should skip the third take from now on',
          ],
          answer: 'Further away needs clearer, not louder',
          why: 'Emre notices that shouting does not make him clearer. Calm breath, an open jaw and sharp consonants do.',
        },
      ],
      practice: [
        {
          hint: 'Separate what gives your voice its sound from what makes a letter recognisable.',
          q: 'A colleague’s t and k often get lost, so he wants to practise “from the throat”. What is the best advice?',
          options: [
            'Work on your throat, as that is where these letters get their shape',
            'Work on your breath, as more air makes a t and k sharp by itself',
            'Work on your nose, as that is where your sound moves forward',
            'Work on your tongue and a loose jaw, as your tongue makes these sounds',
          ],
          answer: 'Work on your tongue and a loose jaw, as your tongue makes these sounds',
          why: 'You make a t with the tip of your tongue just behind your upper teeth and a k with the back of your tongue against the roof of your mouth, and a loose jaw gives the tongue room. Throat and nose give the voice its sound, and more air does not sharpen a slack t.',
        },
      ],
      situation: {
        scene: 'A colleague in the back row tells you after your update: “I sometimes had trouble understanding you.”',
        ask: 'What do you say, and what will you do next time?',
        model: 'Thanks for telling me. Next time I will aim my voice towards the back and make my consonants clearer. If it still does not work, will you tell me straight away?',
        rubric: [
          'You thank them without defending yourself',
          'You name aiming and consonants, not just louder',
          'You invite your colleague to correct you straight away',
        ],
      },
      sayIt: 'Say in half a minute what projection is and why shouting does not help, as if you were explaining it to a colleague.',
      terms: [
        {
          term: 'projection',
          def: 'Getting your voice to the listener without shouting.',
        },
        {
          term: 'resonance',
          def: 'The colour and carrying power of your voice, formed in throat, mouth and nose.',
        },
        {
          term: 'consonant',
          def: 'A sound you make with your lips, tongue or teeth, such as p, t, k, s and f.',
        },
      ],
    },
    {
      id: 'speak.voice.finish',
      gist: 'Keep the end of your sentence as clear as the start: breathe on, finish the consonants and say the last word.',
      title: 'Clear to the end',
      pre: [
        {
          q: 'The last word of your sentences often fades. What is the most likely cause?',
          options: [
            'You speak too slowly, so the sentence takes too long',
            'Your air runs out and you stop minding that word',
            'Your jaw is open too far',
            'Your pitch is too high at the end',
          ],
          answer: 'Your air runs out and you stop minding that word',
          why: 'During a sentence you blow air out, so towards the end there is less left. If you do nothing about it, the volume of your last words drops.',
        },
      ],
      parts: [
        {
          id: 'fade',
          title: 'Fading sentence endings',
          teach: [
            'Many speakers get softer at the sentence ending. The last word is often the most important one, and it is not understood. That happens because you lose air during the sentence and your attention is already on the next one.\n\nThe fix is small: breathe on until the last word, say that word still clearly and then hold still for a moment. A shorter sentence helps too, because then your breath is not used up.',
          ],
          why: [
            'While you speak your lung volume decreases, and usually the pressure behind the outgoing air too. That is why your volume drops towards the end of a sentence by itself, unless you counter it.',
          ],
          ask: ['r0'],
        },
        {
          id: 'over',
          title: 'Over-articulating as an exercise',
          teach: [
            'Over-articulating is an exercise: you deliberately speak too precisely, with a big jaw, active lips and a clear t and k. In your own ears it sounds exaggerated. Do it in two or three sentences and then say the same sentences normally.\n\nThe aim is not to speak like that. The aim is that your normal speech becomes sharper for it, because your muscles know again how far they can go. To a listener it usually sounds less exaggerated than to you.',
          ],
          why: [
            'You hear your own voice partly through your bones, so you judge your clarity differently from the listener. A deliberately too big movement corrects your sense of what is already clear enough.',
          ],
          ask: ['r1'],
        },
        {
          id: 'twisters',
          title: 'Tongue twisters',
          teach: [
            'Read the tongue twisters slowly, with a loose jaw and sharp consonants. First get each sentence right slowly and only go faster while the words stay clear. Do you stumble? That is part of it, just start again.\n\nThe app cannot hear whether words are clear. It only shows your pace. You listen for whether every consonant was there.',
          ],
          why: [
            'A tongue twister makes your tongue and lips switch quickly between the same places. Starting slowly teaches the movements correctly, and afterwards they can go faster without smearing.',
          ],
          voice: {
            kind: 'read',
            text: 'She sells seashells by the seashore. | Red lorry, yellow lorry, red lorry, yellow lorry. | Peter Piper picked a peck of pickled peppers.',
            seconds: 45,
            measure: ['pace'],
            check: ['clearWords', 'heardBack'],
            compare: 'none',
          },
          ask: ['r2'],
        },
        {
          id: 'strong',
          model: { id: 'speak.voice.finish.strong', after: 0 },
          title: 'Reading with strong endings',
          teach: [
            'Read the text. Hold still for a count at each bar. Say the last word of each sentence as clearly as the first: breathe on, finish the last consonant and do not let your volume fade. Your pitch may fall, which sounds finished.\n\nThe app compares the volume of the last 0.3 seconds of each stretch with the rest of the stretch. That is an estimate of how strong your endings are, not a verdict.',
          ],
          why: [
            'Pitch and volume can be controlled separately. Your pitch may fall at the end for a finished feel, while volume and consonants stay, so that the word is understandable.',
          ],
          voice: {
            kind: 'read',
            text: 'The process is running stably. | The cause was a dirty sensor. | We have replaced it. | From tomorrow we check every day. | That is the agreement.',
            seconds: 45,
            measure: ['volume', 'phrases'],
            check: ['strongEnd', 'clearWords'],
            compare: 'previous',
          },
          ask: ['r3', 'r4', 'c0'],
        },
        {
          id: 'listen',
          title: 'Listen back',
          example: {
            kind: 'worked',
            text: 'Lotte reads the text and sees that the last words “sensor”, “replaced” and “agreement” are softer than the rest. She listens back and hears that she hardly pronounces the last consonant. She practises the sentences with over-articulation and then reads again. The endings are now almost as strong as the rest, and she sees the biggest difference at “agreement”. She writes: “The last word is the word they remember.”',
          },
          ask: ['r5'],
        },
      ],
      said: 'What colleagues say: “I often did not catch the last word, until you paid attention to it.”',
      recall: [
        {
          q: 'Colleagues often can’t make out the last words of your sentences, because your voice fades there. Why does that usually happen?',
          options: [
            'Because your jaw is too loose to pronounce the last word of a sentence sharply',
            'Because you speak too clearly for the room',
            'Because you start too loudly and then tire',
            'Because your air runs low and your attention is already on the next sentence',
          ],
          answer: 'Because your air runs low and your attention is already on the next sentence',
          why: 'There is less air left at the end of the sentence, and you are already thinking of what comes next. So the last word fades.',
        },
        {
          q: 'Colleagues say that you mumble. When you speak more clearly, it soon feels odd to you. What is the best exercise?',
          options: [
            'Mainly speaking more softly and more slowly',
            'Speaking faster, so that it automatically sounds tighter and sharper',
            'Reading the whole text in one breath',
            'Exaggerating the sounds in a few sentences, then saying them normally',
          ],
          answer: 'Exaggerating the sounds in a few sentences, then saying them normally',
          why: 'By exaggerating, your lips and tongue move more than you are used to. If you then say the sentence normally, some of that stays, and it sounds clearer. Just speaking more softly and slowly doesn’t help if your mouth stays almost shut.',
        },
        {
          q: 'You sometimes mumble, so you practise with a tongue twister: a sentence that is hard to say. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Read the sentence slowly with sharp consonants',
            'Repeat until every word is clear',
            'Only then make the pace a little faster',
            'Listen back for whether every consonant survived the faster pace',
          ],
          why: 'Slowly you learn to make the sounds well. Speed up too early, and you practise the mistakes too. Whether it was still clear at that higher pace, you hear when you listen back.',
        },
        {
          q: 'You want the last words of your sentences to be heard well and to stick. What helps with that? Select all that apply.',
          kind: 'all',
          options: [
            'Breathing on until the last word',
            'Finishing the last consonant',
            'Swallowing the last word',
            'Being still for a moment after the sentence',
            'Making your sentences longer',
          ],
          answers: [
            'Breathing on until the last word',
            'Finishing the last consonant',
            'Being still for a moment after the sentence',
          ],
          why: 'Breathing on and finishing the last consonant keep the word clear, and the silence after lets it land. Swallowing it or getting longer works against you.',
        },
        {
          q: 'In the app you read a text to practise keeping your sentences strong to the end. What does the app show afterwards?',
          options: [
            'Whether your last words were understandable to the listener at the back',
            'How much decibel volume you reached in total',
            'The volume of your last bit compared with the rest of the stretch',
            'Whether your sentences were grammatically correct',
          ],
          answer: 'The volume of your last bit compared with the rest of the stretch',
          why: 'The app compares your own endings with your own middle. Whether words are understandable and how many decibels you reach, it cannot hear.',
        },
        {
          q: 'Lotte is practising to speak more clearly. She asks your advice on three things. What do you tell her about each one?',
          kind: 'match',
          pairs: [
            ['“The ends of my sentences are too soft.”', 'Save some breath and finish the last sound too'],
            ['“I keep stumbling in that difficult practice sentence.”', 'Start again, and take it more slowly now'],
            ['“Can I always speak in this exaggerated, clear way?”', 'No, that is for practice, not for a conversation'],
          ],
          why: 'A soft ending often comes from too little air. Stumbling often comes from too much hurry. Speaking in an exaggerated way gets your mouth used to bigger movements, but in a normal conversation it sounds odd.',
        },
      ],
      practice: [
        {
          hint: 'For each part, think about what the back row needs to catch the final word.',
          q: 'You practise a text in which every sentence must sound good to the end. What do you do with each of these?',
          kind: 'match',
          pairs: [
            ['Your tone', 'May fall, so the sentence sounds finished'],
            ['Your volume', 'Stays up until the sentence is over'],
            ['The last consonant', 'Gets said in full'],
            ['The bar in the text', 'Is where you are still for one count'],
          ],
          why: 'You control tone and volume separately: the tone may drop, the volume should not. Finish the last consonant and then leave one count of silence.',
        },
      ],
      situation: {
        scene: 'After your update your team leader asks: “What was your decision again? I did not catch that last part.”',
        ask: 'What do you say, and what do you change?',
        model: 'My decision was: we replace the sensor on Friday. Sorry that it faded, from now on I will breathe on until the last word.',
        rubric: [
          'You repeat the decision clearly',
          'You do not make a drama of it',
          'You mention breathing on or finishing the last word',
        ],
      },
      sayIt: 'Say in half a minute three decisions for your team, each with a clear last word, and leave a small silence after each decision.',
      terms: [
        {
          term: 'sentence ending',
          def: 'The last words of a sentence, where volume and consonants often fade.',
        },
        {
          term: 'over-articulating',
          def: 'Deliberately speaking too precisely as an exercise, with a big jaw and sharp consonants.',
        },
        {
          term: 'tongue twister',
          def: 'A sentence in which the same sounds follow each other quickly, to train your tongue and lips.',
        },
      ],
    },
    {
      id: 'speak.voice.room',
      gist: 'Fit your voice to the place: noise asks for closeness and short sentences, a hall asks for aim, and a phone asks for clear consonants.',
      title: 'Fitting the room',
      pre: [
        {
          q: 'You have to give a short instruction next to a loud machine. The other person has to hear it all correctly, because a mistake is dangerous. What works best?',
          options: [
            'Standing at a distance and shouting louder',
            'Standing close, speaking briefly and asking for a repeat',
            'Giving the instruction in one long explanation',
            'Speaking more softly, so the other person automatically listens better',
          ],
          answer: 'Standing close, speaking briefly and asking for a repeat',
          why: 'Noise drowns out soft sounds in particular, and distance makes that worse. Standing close, speaking briefly and asking for a repeat reduces the chance of a misunderstanding.',
        },
      ],
      parts: [
        {
          id: 'noise',
          title: 'Noise on the shop floor',
          teach: [
            'In noise you automatically speak louder, but not necessarily more clearly. The listener mainly misses the soft sounds, such as s, f and the consonants at the end of words. Use short sentences, speak sharper instead of just louder, stand close and have the other person repeat what they understood.\n\nMany people read your mouth. So stand right in front of them and do not talk from the side.',
            'Hearing protection dampens the surroundings, and your own voice often sounds louder inside your head. That makes it easy to speak more softly, so check that you can still be heard. Under the European rules, which the Netherlands has in its Arbobesluit, your employer must make hearing protection available when the noise averaged over a working day is above 80 dB(A), and from 85 dB(A) you must wear it. Check what applies at your own workplace.',
          ],
          why: [
            'Noise drowns out soft sounds like s and f, and final consonants carry little sound. Short sentences and a repeat by the listener show whether your message has arrived.',
            'With a plug in, you hear your own voice through your bones louder than normal. So you judge your volume lower than the other person hears it.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'hall',
          title: 'The meeting room',
          teach: [
            'In a hall you speak to people at different distances, often with echo and a fan or projector making noise. Aim your voice at the back row, speak a little slower and leave longer pauses so the echo can die away. Look at the people, not at your screen.\n\nAsk briefly at the start: “Can you hear me well at the back?” That costs five seconds and saves an hour of people sitting silent.',
          ],
          why: [
            'In a room with echo a word keeps sounding for a moment while the next one is already coming. Speaking slower with pauses gives each word time to die away, and the listeners see your mouth too.',
          ],
          ask: ['r2'],
        },
        {
          id: 'call',
          title: 'Teams and phone',
          teach: [
            'On a phone or video call your voice is compressed. High sounds in particular, such as s and f, are often lost, and you cannot always see the other person. Speak a little slower, with clear consonants and short sentences, and keep a fixed distance from your microphone, about a hand’s width.\n\nWait a moment after a question, because there is often a short delay on the line. If you talk over each other, let one person start again. Use a headset or quiet room if you can.',
          ],
          why: [
            'A phone connection mainly lets low and middle tones through, and s and f are high sounds. So words with an s or f, such as six, five or seventeen, are easily misheard.',
          ],
          ask: ['r3'],
        },
        {
          id: 'twice',
          title: 'The same message, two rooms',
          teach: [
            'Read the same message twice. The first time for a meeting room: aimed at the back row, a little slower, with pauses. The second time on the shop floor next to a loud machine: shorter, close by, with sharp consonants and a voice that does not rise. You shout in neither.\n\nThe app shows the volume and pace of both takes side by side. The difference is a clue: did the floor version sound clearer, or just louder?',
          ],
          why: [
            'The same words carry differently depending on the place. If you say the same message for two places, you hear for yourself which adjustments you already make and which you do not yet.',
          ],
          voice: {
            kind: 'read',
            text: 'Attention, from tomorrow the new line starts at six. | The operators report to the team leader today. | Thank you.',
            seconds: 60,
            measure: ['volume', 'pace'],
            check: ['fitsRoom', 'clearWords'],
            compare: 'previous',
          },
          ask: ['r4'],
        },
        {
          id: 'toolbox',
          title: 'Example: the toolbox meeting',
          example: {
            kind: 'faded',
            text: 'You start the day on the floor with a short toolbox meeting for ten operators next to a running machine. Many of them wear hearing protection and the machine stays on.',
            ask: 'How do you adjust your voice and your message so everyone understands?',
            reveal: 'You stand in a half circle, close and visible to everyone. You say three short points with a pause between them, with sharp consonants but without shouting. You have one operator repeat what was said. You also write the most important point on a board. That way the message does not depend on your voice alone.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What speakers say: “On the floor I did not win by speaking louder, but by standing closer.”',
      recall: [
        {
          q: 'You have to give a short instruction on the shop floor next to a loud machine. What helps most to be understood?',
          options: [
            'Staying at a distance and simply speaking louder',
            'Rattling off the instruction quickly, so it is over quickly',
            'Short sentences, clear consonants, close by and a repeat',
            'Holding your hand in front of your mouth and speaking more softly',
          ],
          answer: 'Short sentences, clear consonants, close by and a repeat',
          why: 'Close and short, with sharp consonants and a repeat, catches what the noise drowns out. Simply speaking louder does not.',
        },
        {
          q: 'You are wearing hearing protection and talking with a colleague. What is true about that? Select all that apply.',
          kind: 'all',
          options: [
            'Your own voice often sounds louder inside your head',
            'You have to make yourself sound higher',
            'Because of that you soon speak too softly',
            'You do not have to check that the other person understands you',
            'The other person hears you muffled',
          ],
          answers: [
            'Your own voice often sounds louder inside your head',
            'Because of that you soon speak too softly',
            'The other person hears you muffled',
          ],
          why: 'With a plug your own voice often sounds louder, so you easily speak too softly. The other person also hears you muffled, so check that you are understood.',
        },
        {
          q: 'You give a presentation in a hall with a lot of echo: every sound hangs in the air for a moment. How do you make sure the people at the back can follow you too?',
          options: [
            'Going through your text as fast as you can',
            'Speaking more softly, so the echo bounces back less loudly in the hall',
            'Speaking a little slower with pauses, aimed at the back row',
            'Looking at your screen and speaking louder',
          ],
          answer: 'Speaking a little slower with pauses, aimed at the back row',
          why: 'Pauses let the echo die away and an aimed voice reaches the back row. Speaking more softly mostly makes your voice weaker.',
        },
        {
          q: 'Not every place calls for the same way of speaking. What do you do where?',
          kind: 'match',
          pairs: [
            ['Loud machine', 'Close by, short sentences and asking for a repeat'],
            ['Echoing hall', 'Slower with pauses, aimed at the back row'],
            ['Phone or Teams', 'Clear consonants and a fixed distance from the microphone'],
          ],
          why: 'Each place takes something different away: noise the soft sounds, echo the sharpness, a line the high sounds. A different adjustment fits each.',
        },
        {
          q: 'You read the same message twice: as for a hall and as on a noisy shop floor. Put the steps of this exercise in the right order.',
          kind: 'order',
          items: [
            'Read the message for the hall: aimed, slower, with pauses',
            'Then read the same message for the floor: close, short, sharp',
            'Look at the volume and pace of both side by side',
            'Listen whether the difference was real clarity or just volume',
          ],
          why: 'First two recordings for two places, then look side by side and listen for whether the difference was clarity and not just volume.',
        },
        {
          q: 'You hold a short briefing next to a running machine, for people wearing ear protection. Why do you also write the main point on a board?',
          options: [
            'Because someone can easily miss something in all that noise',
            'Because the rules on hearing protection require it for meetings on the floor',
            'Because short sentences do not work',
            'Because your voice does not carry anyway',
          ],
          answer: 'Because someone can easily miss something in all that noise',
          why: 'However well you speak, next to a machine someone will miss a word. What is on the board they can read again.',
        },
      ],
      practice: [
        {
          q: 'On the phone a supplier keeps getting your numbers wrong. What is the smartest thing to do?',
          options: [
            'Speak slower, with clear consonants, and ask for a repeat-back',
            'Speak louder and keep repeating the numbers at the same steady pace',
            'Speak faster so the call is over quickly',
            'End the call without agreeing anything',
          ],
          answer: 'Speak slower, with clear consonants, and ask for a repeat-back',
          why: 'On a line high sounds disappear, so sharp consonants and a repeat-back solve it. Speaking louder helps little there.',
        },
      ],
      situation: {
        scene: 'On the shop floor you have to pass a change to a colleague wearing hearing protection while the machine runs.',
        ask: 'What do you say, and how do you say it?',
        model: 'I walk over, stand close and right in front of my colleague and say briefly: “From now on line two, not line three.” Then I ask them to repeat it.',
        rubric: ['You stand close', 'You say it briefly and clearly, without shouting', 'You have them repeat it'],
      },
      sayIt: 'Say in half a minute how you adjust your voice for a loud shop floor, an echoing hall and a phone call.',
      terms: [
        {
          term: 'echo',
          def: 'The after-sound in a room, which makes a word keep sounding for a moment.',
        },
        {
          term: 'hearing protection',
          def: 'Earplugs or ear defenders that protect your hearing against noise.',
        },
      ],
    },
    {
      id: 'speak.voice.presence',
      gist: 'Presence is pace, pitch and volume together, fitted to the situation, and a voice profile from your recordings shows what to adjust.',
      title: 'One voice, many situations',
      pre: [
        {
          q: 'In a hall people listen to you well, online they drift off. You listen back to an online meeting: you are easy to hear and to follow, but every part sounds the same. What helps most?',
          options: [
            'Speak louder and lower, so your words carry weight',
            'Switch per part between brisk and slow, loud and soft',
            'Speak faster and higher, so there is more energy in it',
            'Speak slower with more pauses, so they can keep up',
          ],
          answer: 'Switch per part between brisk and slow, loud and soft',
          why: 'If you speak louder, faster or slower the whole time, it still sounds the same throughout. By switching, people hear what matters. Slower with more pauses helps when they cannot follow you, for instance in a second language. Here they follow you fine.',
        },
      ],
      parts: [
        {
          id: 'together',
          model: { id: 'speak.voice.presence.together', after: 0 },
          title: 'Pace, pitch and volume together',
          teach: [
            'Listeners do not hear separate parts, they hear one voice. Pace, pitch and volume influence each other: speaking faster often makes you higher and flatter too, and speaking loudly often makes your pace rushed. Presence arises when they fit together with what you want to say.\n\nFor an important point: a little slower, a little lower, a bit more volume and a pause. For energy: a bit faster, more movement and a little variation in volume. It is a choice per moment, not a fixed pattern.',
          ],
          why: [
            'Your body links these three: tension raises pace, pitch and volume at once. Whoever steers them together consciously keeps hold of the voice sooner than whoever tries to correct them one by one.',
          ],
          ask: ['r0'],
        },
        {
          id: 'third',
          title: 'Energy in the third hour',
          teach: [
            'After two or three hours of speaking your voice tires and you yourself get flatter. Your pace drops or you speed up to get finished, your pitch flattens and your endings get softer. So plan your energy: do not start at full power, build up to your most important moments, and take rest, water and a short reset in between.\n\nLet the group do something too. With a question or a task your voice rests and the energy stays in the room.',
          ],
          why: [
            'When you speak for a long time your voice use gets tired, and when tired your body uses smaller movements and less variation. Planning rest and letting the group work gives your voice recovery.',
          ],
          ask: ['r1'],
        },
        {
          id: 'profile',
          title: 'Your voice profile from your recordings',
          teach: [
            'Your recordings over the weeks make up your voice profile: your usual pitch, your range, your pace, your pauses per minute and your phrase length. The app compares you with yourself, not with a norm, and shows the trend if you read the baseline text again every four weeks.\n\nLook at the direction: is your range getting larger, your pauses clearer, your pace calmer? One recording says little, because some days you sound tired. A trend over weeks says more.',
          ],
          why: [
            'One recording depends on your day, your room and your phone. Over several recordings those accidents average out, so the trend shows better whether you really change.',
          ],
          ask: ['r2'],
        },
        {
          id: 'kickoff',
          title: 'A 60-second kick-off',
          teach: [
            'Give a one-minute kick-off as captain, without a text: why we are working together today, what the goal is and who does what. Use what you have learned: a calm breath beforehand, a pause before your key point, clear consonants and strong endings.\n\nThe app shows pace, pauses, pitch and volume. Listen back as someone else: would you follow this captain?',
          ],
          why: [
            'Presence is the interplay of everything at once, and you practise that best freely, without separate points. A free kick-off shows what sticks when you no longer think of each point.',
          ],
          voice: {
            kind: 'free',
            seconds: 60,
            measure: ['pauses', 'pace', 'pitch', 'volume'],
            check: ['together', 'strongEnd', 'calmPace'],
            compare: 'previous',
          },
          ask: ['r3', 'r4'],
        },
        {
          id: 'plan',
          title: 'Choose two points of attention',
          example: {
            kind: 'faded',
            text: 'Marcel looks at his voice profile after six weeks. His range is slightly larger and he pauses more often. Listening back to his recordings, he hears that his endings still fade, and colleagues say he speeds up in the third hour of a workshop. He does not want to tackle everything at once.',
            ask: 'Which two points does he choose, and how does he practise them?',
            reveal: 'He chooses strong endings and a calm pace in the third hour. For the endings he reads the text with strong endings for two minutes every day. For the pace he plans a short reset and a question to the group in the afternoon. In four weeks he compares his new recording with this one. Two points are enough: talking itself takes attention, so you can hardly watch more points at once.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What speakers say: “Only when I chose just two things did something really change.”',
      recall: [
        {
          q: 'You notice you start speaking faster and so sound higher and flatter. How do pace, pitch and volume relate?',
          options: [
            'They influence each other, so you adjust them together',
            'Pace, pitch and volume work independently, so you practise them separately',
            'Mostly the volume matters to a listener',
            'Mostly the pace matters to a listener',
          ],
          answer: 'They influence each other, so you adjust them together',
          why: 'If you speak faster, your voice often goes up too and you sound flatter. If you slow down again, your pitch and volume often follow by themselves. So practising them apart helps less.',
        },
        {
          q: 'You are in the third hour of a workshop and your voice is flattening. What helps your energy? Select all that apply.',
          kind: 'all',
          options: [
            'Not starting at full power',
            'A short reset or warm-up in between',
            'Talking on without a break',
            'Letting the group do something themselves',
            'Keeping your voice as loud as possible',
          ],
          answers: [
            'Not starting at full power',
            'A short reset or warm-up in between',
            'Letting the group do something themselves',
          ],
          why: 'You build and spread your energy: rest, a reset and work for the group. Carrying on without a break or getting louder wears your voice out instead.',
        },
        {
          q: 'Every few weeks you read out the same text, and an app measures your pace. Five times it was calm, today it is suddenly much faster. You had a busy day. What do you do with that result?',
          options: [
            'Practise a calm pace a bit more in the coming weeks',
            'Read the text again and keep the better recording',
            'Leave it in and watch the next few recordings',
            'Look up what pace is usual for public speakers',
          ],
          answer: 'Leave it in and watch the next few recordings',
          why: 'One recording depends on your day and your room; it takes a series to show whether you really change. Practising your pace fits when it is faster a few times in a row. If you keep just the best recording, your series is no longer true.',
        },
        {
          q: 'You are running a workshop. What do you do for each of these three?',
          kind: 'match',
          pairs: [
            ['An important point', 'A little slower, a little lower, with a pause'],
            ['Building energy', 'A bit faster, more movement, slight variation in volume'],
            ['The third hour, when everyone is tired', 'Rest, water, a short reset and letting the group work'],
          ],
          why: 'If you slow down and are silent for a moment, people notice that this point matters. A voice that goes faster and moves more sounds livelier. But when the group is tired after three hours, your voice can’t solve that: then they need to do something themselves.',
        },
        {
          q: 'You are going to kick off a project with a short talk. You practise it and record yourself. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Breathe out and in calmly before you start',
            'Say why, then the goal, then who does what',
            'To close: first a pause, then your key point',
            'Listen back as if you were someone in the audience',
          ],
          why: 'First a calm breath, so your first sentence doesn’t sound rushed. Once people know why the project exists, they also understand the goal and the tasks. Your key point comes last, because that is what stays. You can listen back once it is all recorded.',
        },
        {
          q: 'In his recordings Marcel hears five things he could improve in how he talks. He works on two of them for four weeks and saves the other three for later. Why is that sensible?',
          options: [
            'Because two good points are enough for an audience',
            'Because the other three will then improve by themselves',
            'Because he has little attention left while talking',
            'Because listeners mainly notice those two points',
          ],
          answer: 'Because he has little attention left while talking',
          why: 'Talking takes attention in itself. If he also watches five things, none of them goes well. The other three do not come along by themselves and are not unnecessary either: he saves them for later. What listeners notice helps to choose which points come first, not how many.',
        },
      ],
      practice: [
        {
          hint: 'What can be different when you record on another day?',
          q: 'Marcel practised for a week to make the last words of his sentences easier to hear. In a new recording they sound clear. “Done, fixed”, he says. What is the best reply?',
          options: [
            'Hold on: see whether you keep hearing this over the coming weeks',
            'Great: your endings are stronger now, so you have the habit',
            'Great: a week of practice is enough to make this stick',
            'Hold on: put your recording next to a colleague’s and compare them',
          ],
          answer: 'Hold on: see whether you keep hearing this over the coming weeks',
          why: 'One recording depends on the day, the room and the phone. Only when strong endings keep coming back over several weeks do you know that something has changed. Comparing with a colleague tells you nothing about that.',
        },
      ],
      situation: {
        scene: 'Your team leader asks you to do the kick-off for a new line: sixty people, a hall with echo and part of the team online.',
        ask: 'How do you fit your voice, and what do you choose as two points of attention?',
        model: 'For the hall I aim my voice to the back, a little slower and with pauses. For the online part I speak clearly, with a fixed distance from my microphone. My two points: strong endings and a calm pace.',
        rubric: [
          'You adjust your voice for the hall and for online',
          'You name pace, pitch and volume together',
          'You choose two concrete points of attention',
        ],
      },
      sayIt: 'Say in half a minute how pace, pitch and volume together shape your presence and which two points you will practise.',
      terms: [
        {
          term: 'presence',
          def: 'The effect of pace, pitch and volume together, fitting what you want to say.',
        },
        {
          term: 'voice profile',
          def: 'Your own figures over weeks: pitch, range, pace, pauses and phrase length.',
        },
      ],
    },
  ],
  // The set piece for gold: one recording of it that he rates himself (ui/spokencheck.js).
  setPiece: {
    task: 'Tell a team in about a minute about one change in your work, for example a daily stand-up that starts fifteen minutes earlier from Monday: what changes, why, and what you ask of them. Be quiet for a moment before your main point, stress the words that matter and let your voice fall at the end of each sentence.',
    voice: { kind: 'free', seconds: 75, measure: ['pauses', 'pace', 'pitch', 'endings'], check: ['pauseAtKey', 'keyWord', 'fallEnd', 'calmPace'], compare: 'none' },
  },
};
