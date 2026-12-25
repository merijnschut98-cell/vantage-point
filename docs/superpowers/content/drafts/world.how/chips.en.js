// world.how (EN), topic chips: Chips, the internet and AI. Four levels as micro lessons. Draft; sources in README-chips.md.
export default {
  lessons: [
    {
      id: 'world.how.web',
      gist: 'Opening a website is your phone asking a computer far away, which sends the page back in small packets.',
      title: 'What happens when you open a website',
      pre: [
        {
          q: 'You look up a restaurant’s website on your phone and open it. Where does that page come from?',
          hint: 'Think about who changes the menu on the site when a dish is added.',
          options: ['From your phone, where the browser already kept it', 'From a computer somewhere else, a server', 'From the phone mast that is closest to you', 'From the service that looks up the address for a web name'],
          answer: 'From a computer somewhere else, a server',
          why: 'The site lives on a server: a computer that stands ready to send pages. Your phone asks for the page. The mast only passes it on, and the address service knows where the server is, not what is on it.',
        },
      ],
      parts: [
        {
          id: 'route',
          title: 'From your phone to a server',
          teach: [
            'You tap a link. Your phone sends a request through the air to a wifi box or a phone mast. From there it usually goes through cables, via your internet provider, to a server: a computer that stands ready day and night to send pages.\n\nThe server sends the page back, and you see it appear.',
          ],
          why: ['Usually only the first stretch is wireless. So a problem can be close to you, on the way, or at the server.'],
          simpler: ['Think of ordering a pizza. You call, the shop makes it, a driver brings it. If it goes wrong, that can be with you, on the road or in the kitchen.'],
          ask: ['r0', 'r4'],
          model: { id: 'world.how.web.route', after: 0 },
        },
        {
          id: 'address',
          title: 'From name to number',
          teach: [
            'You type a name, such as example.com. Devices send their messages to a number: the IP address. So your phone first asks a DNS server which number belongs to that name. DNS works like a phone book for the internet.\n\nThen the request goes to that number. More about networks is under Engineering, in IT basics.',
          ],
          why: ['People remember names more easily than rows of digits, and devices send by number. The address book links the two.'],
          simpler: ['In your contacts you tap “Mum”, not ten digits. Your phone looks up the number and calls that.'],
          ask: ['r1', 'c1'],
        },
        {
          id: 'packets',
          title: 'In packets',
          teach: [
            'The server does not send the page as one big block, but as many small packets. Each packet says where it has to go and which number it is. Your browser, the app you view sites with, puts them in order and shows the page.\n\nIf a packet gets lost, it is sent again.',
          ],
          why: ['Small pieces can be sent one by one. If one goes wrong, only that piece has to go again, not the whole page.'],
          simpler: ['A cupboard arrives in twelve boxes. If box 7 is missing, you have box 7 sent. You do not return the whole cupboard, however tempting that is on a Sunday afternoon.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'slow',
          title: 'Why it stalls',
          teach: [
            'A slow page on the train is often down to the wireless stretch. On the way your phone keeps having to move over to the next mast. The metal walls and coated windows of the train block part of the signal. And you share a mast with others.\n\nDoes one site fail while the rest work? Then it is more likely that site.',
          ],
          why: ['Any link can be the brake. Look at what still works, and you know which links you can skip.'],
          simpler: ['In a motorway jam you also check where it is stuck: everywhere, or only at your exit.'],
          example: {
            kind: 'worked',
            text: 'At the office the time-sheet app loads for nobody, but news sites do.\n\nStep 1: the network works, because other sites come in.\nStep 2: everyone has the problem, so it is not one phone.\nStep 3: you tell IT that the time-sheet app does not respond, and since when.',
          },
          ask: ['r3', 'r5', 'c2'],
        },
      ],
      said: 'What you hear: “The internet is down.”',
      recall: [
        {
          q: 'You are on the sofa at home and open a web shop on your phone, over wifi. Your housemate says: “So that all works without any cables.” What is right?',
          hint: 'Follow your request. Where is it once it has left your living room?',
          options: ['Yes, the signal goes through the air all the way to the shop', 'Yes, because wifi connects your phone straight to the shop', 'No, it goes through the air to your wifi box, then mainly through cables', 'No, your phone had already saved the shop and fetches nothing'],
          answer: 'No, it goes through the air to your wifi box, then mainly through cables',
          why: 'Wifi covers the bit inside your house. After that the request travels via your internet provider to the shop’s server, mostly through cables. So wifi is not a line to the shop itself.',
        },
        {
          q: 'A colleague types the name of a website and gets the message “address not found”. Other sites do work. Which step is probably failing here?',
          hint: 'What does your phone need to know before it can send anything to the site?',
          options: ['Looking up the server’s number for the name', 'Splitting the page into small packets', 'Making a connection with the wifi box', 'Putting the packets on the screen as a page'],
          answer: 'Looking up the server’s number for the name',
          why: 'Without a number the laptop does not know where the request should go. The wifi works, because other sites come in. First check whether the name was typed correctly.',
        },
        {
          q: 'You are downloading a manual on your phone. Halfway your signal drops for a moment. Then it carries on and the file is complete. How can that be?',
          hint: 'Think about the form a file has while it is on its way.',
          options: ['The server sends it as one piece, which stalls for a moment', 'It comes in pieces, and what is missing is sent again', 'Your phone guesses the missing lines from the rest of the text', 'The mast keeps the whole file until you have signal again'],
          answer: 'It comes in pieces, and what is missing is sent again',
          why: 'A file travels in numbered packets. That shows what is missing, and only that is sent once more. The mast passes things on and guesses nothing.',
        },
        {
          q: 'On a moving train a news photo loads very slowly. All around you passengers are watching video on their phones. Which causes can play a part? Select all that apply.',
          kind: 'all',
          hint: 'Follow the signal from outside the train into your hand, and see who shares it with you.',
          options: ['Your phone switches masts along the way', 'The walls and windows weaken the signal', 'Many people are using the same mast', 'The news site’s server slows down because you are moving', 'The photo has to start all over again at every new mast'],
          answers: ['Your phone switches masts along the way', 'The walls and windows weaken the signal', 'Many people are using the same mast'],
          why: 'The problem is in the wireless stretch: switching over, a train that blocks the signal and a crowded mast. The server does not know how fast you travel, and thanks to packets the photo need not start from scratch.',
        },
        {
          q: 'Your colleague cannot open a single website at the office. You sit next to her, on the same wifi network, and everything works for you. Where do you look first?',
          hint: 'What do you share, and what does she have to herself?',
          options: ['At the servers of the sites she is trying', 'At the office’s internet provider', 'At her own device and its wifi connection', 'At the phone mast next to the office'],
          answer: 'At her own device and its wifi connection',
          why: 'Provider and network work, because you get everywhere. Many different servers breaking at once is unlikely. What is left is her device: is wifi on and is it connected to the right network?',
        },
        {
          q: 'Ticket sales for a festival open at ten. The sales site then stops responding for almost everyone, while other sites load as usual. What is the most likely cause?',
          hint: 'What happens at ten o’clock in one place all at once?',
          options: ['The sales server is getting too many requests', 'The masts across the whole country fill up at that moment', 'The buyers’ phones do not have enough memory', 'The web address service has lost the name of the site'],
          answer: 'The sales server is getting too many requests',
          why: 'Thousands of people ask the same computer for something at the same moment. Other sites work, so network and masts are not the problem. Reloading again and again makes the queue even longer.',
        },
      ],
      practice: [
        {
          q: 'You type a web address and the page appears. Put the steps in the right order.',
          kind: 'order',
          hint: 'For each step ask: what must your phone already have before this can happen?',
          items: ['Your phone asks which number belongs to the name', 'It sends a request to the server with that number', 'The server sends the page back in packets', 'Your browser puts the packets together into a page'],
          why: 'First the address, then the question, then the answer, then the assembly. This usually happens in less time than it takes to read about it.',
        },
        {
          q: 'You open a website on your phone. Which part does what?',
          kind: 'match',
          hint: 'Think about who receives, who looks up, who stores and who shows.',
          pairs: [['Phone mast or wifi box', 'Picks up your phone’s wireless signal'], ['DNS server', 'Looks up the number for the name'], ['Web server', 'Stores the site and sends the pages'], ['Browser', 'Shows the page on your screen']],
          why: 'Four links, each with its own job. If one fails, you often only notice that the page does not come.',
        },
        {
          q: 'Your mother calls: the town council’s website will not load on her tablet. Which question helps most to find out where the problem is?',
          hint: 'Which answer rules out a large part of the route in one go?',
          options: ['Which tablet do you have exactly?', 'Do other websites work right now?', 'Did you type the address with or without www?', 'How long have you had this subscription?'],
          answer: 'Do other websites work right now?',
          why: 'If other sites work, tablet, wifi and provider are fine and it is probably the council’s site. If nothing works, you look at home. The type of tablet tells you little about that.',
        },
      ],
      situation: {
        scene: 'In a meeting a team leader says: “The system is slow, so the internet is down.”',
        ask: 'What do you ask to find out where the problem is?',
        model: 'Do other sites and programs work? Is everyone affected or one person? And is it on wifi, on the mobile network or both? Then we know whether it is the device, the network or the server, and who to call.',
        rubric: ['Asks what does still work', 'Asks who is affected', 'Does not jump to a conclusion'],
      },
      sayIt: 'Is it my connection, the way there, or the server?',
      terms: [
        { term: 'Server', def: 'A computer that stands ready to send things to other devices, such as a web page.' },
        { term: 'IP address', def: 'The number by which a device can be found on a network.' },
        { term: 'DNS', def: 'A service that looks up the IP address that belongs to a web name.' },
      ],
    },
  ],
};
