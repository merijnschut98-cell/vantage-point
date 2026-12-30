// eng.itbasics (EN): IT fundamentals, in 4 topics × 4 levels: networks, servers and cloud, databases and SQL, software and APIs.
export default {
  "lessons": [
    {
      "id": "eng.itbasics.ipaddress",
      "gist": "A subnet is a block of addresses; traffic to another subnet goes through a router, and DNS translates names into IP addresses.",
      "title": "IP addresses, LAN and DNS",
      "pre": [
        {
          "q": "In your plant, devices are in the same part of the network when the first three numbers of their address match. The screen at line 4 has address 10.20.5.40, the server 10.20.8.12. Both are wired into the same network cabinet. Can they reach each other just like that?",
          "options": [
            "Yes, because they are both in the same network cabinet and so on the same switch",
            "Yes, because addresses that start with 10 belong to one big network",
            "Probably not: they need a router between them, because the third number differs",
            "Yes, because both are private addresses, and those reach one another automatically"
          ],
          "answer": "Probably not: they need a router between them, because the third number differs",
          "why": "The third number is 5 for the screen and 8 for the server, so they are in two separate parts of the network (subnets). Traffic from one subnet to another goes through a router or firewall. The cabinet only tells you where the cables run, not which subnet a device is in."
        }
      ],
      "parts": [
        {
          "id": "subnet",
          "title": "Addresses and subnets",
          "teach": [
            "Every device on a network has an IP address (Internet Protocol address): a number such as 10.20.5.40, four numbers from 0 to 255. It works like a house number: messages, called packets, are sent to that address.\n\nIn factories you almost always see addresses that start with 10, with 172.16 to 172.31, or with 192.168. Those are private addresses from the standard RFC 1918: they work inside the company network, not on the internet.",
            "A LAN (local area network) is the network inside one building or site: cables, switches and Wi-Fi. A switch is the box with many network ports that connects devices in the same LAN to each other.\n\nA subnet is a block of addresses that belong together. 10.20.5.0/24 means: the first three numbers are fixed, the last one varies. That is 256 addresses, of which 254 can be used for devices; the first and the last are reserved."
          ],
          "why": [
            "A message has to know exactly where to go, so every device gets its own number. Private addresses are not passed on across the internet, so any company can reuse the same numbers inside its own network.",
            "A switch only passes traffic between devices in the same network. A subnet is such an agreed group, recognisable by the fixed numbers at the front of the address."
          ],
          "simpler": [
            "Think of a campsite where every pitch has a number. A courier looks up that number and knows straight away where the parcel goes. An IP address does the same for a message: the number says where it must be delivered.",
            "Think of the postcode of a street: every address there starts with the same digits. Same postcode means same area, so people can walk over to each other. A subnet works like that: the numbers at the front show which devices belong together."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "router",
          "title": "The router in between",
          "teach": [
            "A router connects subnets to each other and to the internet. If a PC in 10.20.5.0/24 wants to reach a server in 10.20.8.0/24, the traffic goes through the router: that PC’s default gateway.\n\nIn factories that router is often a firewall, or a heavy switch that also routes. When you hear “it can’t reach it”, the first question is: are they in the same subnet, and if not, is traffic between them allowed through?"
          ],
          "why": [
            "A device only knows the addresses in its own subnet. For everything else it hands the traffic to the router, its default gateway, which knows the way to other subnets."
          ],
          "simpler": [
            "Think of a school with a caretaker. Pupils in the same classroom simply talk to each other. A message for another building goes through the caretaker, who knows the way."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "dns",
          "title": "DNS: names and numbers",
          "teach": [
            "People don’t remember numbers. DNS (Domain Name System) is the network’s phone book: it translates a name such as historian01.plant.local into an IP address.\n\nIf an interface works on the number but not on the name, it is often a DNS problem. When a server moves to a new address, only the DNS record needs changing, as long as every system uses the name. Addresses typed by hand into machines are a classic trap when a server moves."
          ],
          "why": [
            "People remember names far better than numbers, and a number can change while the name stays the same. DNS keeps the link between name and number in a central place."
          ],
          "simpler": [
            "Think of the contact list on your phone. You tap a name and the phone finds the number itself. If the number changes, you update the list and every call works again."
          ],
          "ask": [
            "r1",
            "r3"
          ]
        },
        {
          "id": "floor",
          "title": "What you see on the floor",
          "teach": [
            "What you see on the floor: a network cabinet with blinking switches, and sometimes a sticker with the address on a machine. A PLC (the industrial computer that controls a machine) usually has a fixed address, a static IP; laptops get one automatically from a DHCP server. A DHCP server is a server that hands out addresses.\n\nSharp question for IT: “Is there an overview of which subnets the plant has and what is connected where?” The answer says a lot about how mature the network management is."
          ],
          "why": [
            "A machine has to be reachable at the same place every time, so it gets a fixed address. A laptop comes and goes, so it is handed a free address automatically when it connects."
          ],
          "simpler": [
            "Think of a hotel. Someone who lives there has a room of their own. A guest gets whichever room is free at reception. Devices in the plant work like that: some have a fixed address, others are given an address that is free."
          ],
          "example": {
            "kind": "worked",
            "text": "You want the MES terminal at line 4 (10.20.5.40, subnet 10.20.5.0/24) to fetch downtime data from the historian, a database that stores machine values with a timestamp, at 10.20.8.12.\n\nStep 1: same subnet? No: with /24 the first three numbers must match, and the third is 5 against 8. Step 2: so the traffic goes through the router or firewall. Step 3: IT must allow traffic from the terminal to the historian there. Step 4: put the name historian01.plant.local in the configuration, not the number, so the interface survives a server move."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "What IT says: “That terminal is in a different subnet from the historian, so it goes through the firewall. Who requested that rule?”",
      "recall": [
        {
          "q": "A machine builder wants to check your filler from their own office, over the ordinary internet. The filler has the address 192.168.10.40. Their engineer asks whether typing that in will work. What do you answer?",
          "options": [
            "Yes: the switch beside the filler passes messages from outside on to that number",
            "No: numbers like this belong inside your company and lead nowhere on the internet",
            "No: their laptop first needs a number that also starts with 192.168.10, to match",
            "Yes: a device number is unique, so the internet can deliver to it even from far away"
          ],
          "answer": "No: numbers like this belong inside your company and lead nowhere on the internet",
          "hint": "Look at how the address begins, and at where their computer is.",
          "why": "Addresses that start with 192.168 are private: they work inside the company network, not on the internet. Many companies use the same numbers, so a visitor from outside needs another, secured way in."
        },
        {
          hint: 'With the number it does work. So what is already fine, and which step is left?',
          "q": "A program opens if you type in the number of the server, its IP address. With the name of the server it does not work. Where do you look for the fault first?",
          "options": [
            "At DNS, the address book of the network",
            "At DHCP, which hands out numbers in the network",
            "At the firewall, which can hold back traffic",
            "At the server, which may have gone down"
          ],
          "answer": "At DNS, the address book of the network",
          "why": "With the number it works, so the server is on and the traffic gets through. Just the step from name to number goes wrong. DNS does that step, like the contacts in your phone. If a server gets a new number, you change it there. DHCP gives devices a number, but does not look up names."
        },
        {
          "q": "One device has address 10.20.5.17/24, another 10.20.6.10/24. The /24 means that the first three numbers show which part of the network a device is in. What is needed to let the two talk to each other?",
          "options": [
            "A router or firewall that lets the traffic through",
            "Nothing, because both addresses start with 10 and so sit in the same part of the network",
            "A faster switch with more ports in the network cabinet",
            "A name for both devices, so that one can look up the other’s address"
          ],
          "answer": "A router or firewall that lets the traffic through",
          "why": "The first three numbers are 10.20.5 and 10.20.6, so the devices are in two parts of the network (subnets). A router or firewall carries traffic from one subnet to the other. A faster switch does not help: it connects devices within one subnet."
        },
        {
          "q": "A machine’s settings hold the typed-in IP address of a server, not the name of that server. Why is that a risk?",
          "options": [
            "The network gets noticeably slower under heavy traffic",
            "The link stops working after a firmware update of the machine",
            "The address is visible from the internet to anyone who searches",
            "The link stops without notice when the server gets a new address"
          ],
          "answer": "The link stops without notice when the server gets a new address",
          "why": "With a name you only change the DNS record when a server moves. With a hard-coded address you have to visit every machine, and you always miss one."
        },
        {
          "q": "A laptop in the plant cannot find the controller of a machine (PLC) on the network. You look into it with IT. Which remarks are right? Select all that apply.",
          "kind": "all",
          "options": [
            "“With the address 10.20.5.17 you can also find the machine from home”",
            "“The PLC usually has a fixed address, so that others can find it”",
            "“They are in the same network cabinet, so in the same subnet”",
            "“The laptop got its address automatically from a server”",
            "“A list of the subnets helps: then you see what sits where”"
          ],
          "answers": [
            "“The PLC usually has a fixed address, so that others can find it”",
            "“The laptop got its address automatically from a server”",
            "“A list of the subnets helps: then you see what sits where”"
          ],
          "why": "Addresses that start with 10 are private addresses: they do not work on the internet. A laptop comes and goes and gets an address from a DHCP server; a PLC keeps its own. One cabinet can hold cables of different subnets, so look at the address and not at the cabinet."
        }
      ],
      "practice": [
        {
          "q": "Laptops, machines and servers talk to each other over a network. What does each of these do?",
          "kind": "match",
          "pairs": [
            [
              "Switch",
              "Connects devices within the same local network"
            ],
            [
              "Router",
              "Connects subnetworks (subnets) to each other and to the internet"
            ],
            [
              "DNS",
              "Translates a name into an IP address"
            ],
            [
              "DHCP server",
              "Hands out an address to laptops automatically"
            ]
          ],
          "why": "The switch is the distribution point in one part of the network. If traffic has to go to another part or to the internet, the router shows the way. People remember names and computers numbers, so DNS translates. And thanks to DHCP nobody has to type an address into each laptop."
        }
      ],
      "situation": {
        "scene": "At a food plant the production manager complains that the new OEE dashboard (OEE: overall equipment effectiveness, the share of truly productive time) for line 2 stays empty. The supplier says: “Everything works on our side, it’s a network thing.”",
        "ask": "What do you ask IT and the supplier to get this fixed quickly?",
        "model": "What IP addresses do the data collector at line 2 and the dashboard server have, and are they in the same subnet? If not: is there a firewall rule that allows that traffic? And does the interface use a server name or a hard-coded address, and does that name resolve properly through DNS? Then within an hour we know whether it’s the network, the firewall or the software.",
        "rubric": [
          "Asks for the addresses and whether they are in the same subnet",
          "Thinks of the router or firewall in between",
          "Checks whether the interface uses a name and DNS works"
        ]
      },
      "sayIt": "Explain to a production manager in 60 seconds what an IP address, a subnet and DNS are, using the plant as the example.",
      "terms": [
        {
          "term": "IP address",
          "def": "The number of a device on a network, such as 10.20.5.40, that messages are sent to."
        },
        {
          "term": "LAN",
          "def": "Local area network: the network inside one building or site."
        },
        {
          "term": "Switch",
          "def": "Network box with many ports that connects devices within the same LAN."
        },
        {
          "term": "Subnet",
          "def": "A block of addresses that belong together, such as 10.20.5.0/24 with 254 usable addresses."
        },
        {
          "term": "Router",
          "def": "Device that forwards traffic between subnets, and to the internet."
        },
        {
          "term": "DNS",
          "def": "Domain Name System: translates a name such as historian01.plant.local into an IP address."
        }
      ]
    },
    {
      "id": "eng.itbasics.vlan",
      "gist": "A VLAN splits one physical network into separate networks; a default-deny firewall allows only what a rule explicitly permits.",
      "title": "VLANs, firewalls and ports",
      "pre": [
        {
          "q": "IT says about a new interface: “The firewall is set to default deny.” What does that mean?",
          "options": [
            "Whatever a rule does not explicitly forbid gets through",
            "Nothing gets through, except what is explicitly allowed",
            "The firewall is switched off for planned maintenance",
            "Traffic to the internet is stopped; inside, traffic moves freely"
          ],
          "answer": "Nothing gets through, except what is explicitly allowed",
          "why": "If someone forgets a rule, an interface does not work and you notice at once. The other way round, with everything open, you notice a forgotten rule only when someone is inside. So for the new interface you have to request a rule of its own."
        }
      ],
      "parts": [
        {
          "id": "vlan",
          "title": "What a VLAN does",
          "teach": [
            "A VLAN (virtual LAN) splits one physical network into several separate networks. The same switch can put ports 1 to 12 in the office VLAN and ports 13 to 24 in the production VLAN. Devices in different VLANs then don’t see each other, as if there were two separate cabinets.\n\nThe standard is IEEE 802.1Q. A VLAN number is 12 bits, so in theory 4,094 are usable. Usually each VLAN has one subnet."
          ],
          "why": [
            "A switch decides per port which network a device is in. Ports in different VLANs count as separate networks, so traffic between them only goes through a router or firewall."
          ],
          "simpler": [
            "Think of a big hall divided by partition walls into separate meeting rooms. The hall stays the same, but whoever sits in a room does not hear the other rooms."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "firewall",
          "title": "Firewall, rule and port",
          "teach": [
            "A firewall is a device that blocks or passes traffic between networks, according to rules. A firewall rule says: from which address, to which address, through which port, allow or deny.\n\nThe usual safe setting is default deny: everything is forbidden, except what a rule explicitly allows. That is why a new interface often only works once someone has requested a rule, and at many companies that takes days to weeks.",
            "A port is a number that says which service on a server you want to reach, like a flat number in an apartment building. A few you hear in the plant: 443 for secure web traffic (HTTPS), 1433 for a Microsoft SQL Server database, 502 for Modbus TCP (an old, simple machine protocol) and 4840 for OPC UA (a modern standard for machine data).\n\nIf a supplier asks to “open all ports”, that is a red flag."
          ],
          "why": [
            "A firewall sits on the border between networks and checks for each message whether a rule allows it. With default deny everything stays shut until someone supplies a reason and a rule, so a hole cannot appear by accident.",
            "Several services run on one server at the same time. The port number says which service a message is for, which is why a firewall rule decides per port what may pass."
          ],
          "simpler": [
            "Think of the entrance to a festival site. A steward has a list. Anyone who is not on the list does not get in, however friendly they look.",
            "Think of a hospital with many wards behind the same entrance. The ward number says where you must go: some wards are open to visitors, others are not."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "request",
          "title": "A good rule request",
          "teach": [
            "A good rule request is specific: “From MES terminal 10.20.5.40 to historian 10.20.8.12, port 1433, read only, for OEE reporting, owner: production IT.” Then the network team can judge the risk and remove the rule later.\n\nVague requests (“MES must be able to reach the historian”) stall or get set up too wide. Rules that are too wide often stay for years, because nobody remembers what they were for."
          ],
          "why": [
            "Whoever has to judge a rule must be able to assess the risk and remove the rule later. That only works if it is recorded who, what, where to and what for."
          ],
          "simpler": [
            "Think of an application for a tree-felling permit. You do not write that you want to cut a tree down, but state which tree, where it stands, why, and who is responsible."
          ],
          "ask": [
            "r2",
            "r4"
          ]
        },
        {
          "id": "paper",
          "title": "Separation on paper only",
          "teach": [
            "What experts discuss: how fine-grained to make VLANs. One VLAN per line limits the damage when something goes wrong, but every link between lines then needs rules and upkeep.\n\nTypical failure: the production VLAN exists, but the firewall in between has a rule “any to any”. Then the separation exists only on paper. Sharp question: “How many rules sit between office and production, and when were they last reviewed?”"
          ],
          "why": [
            "A rule from any to any lets every message through, including one from an infected PC. Such a rule makes the separation between the VLANs worthless."
          ],
          "simpler": [
            "Think of a dike with a hole in it. The dike is there, but the water gets through all the same. Such a firewall rule does the same to the separation between networks."
          ],
          "example": {
            "kind": "worked",
            "text": "A new MES must read counter values from the historian every minute and fetch orders at night from the ERP (the business system for orders, stock and costs).\n\nStep 1: which systems, in which VLAN? MES server and historian in the production VLAN, ERP in the data-centre VLAN. Step 2: MES to historian stays inside one VLAN: no firewall rule needed. Step 3: MES to ERP goes through the firewall: one rule, from MES server to ERP server, port 443, that direction only. Step 4: request the rule with purpose and owner, and plan two weeks of lead time for it."
          },
          "ask": [
            "r3",
            "c0"
          ]
        }
      ],
      "said": "What IT says: “Give me source, destination, port and an owner, and I’ll open the rule. ‘Everything open for the supplier’ I won’t do.”",
      "recall": [
        {
          hint: 'The V stands for virtual: the split is not made by pulling new cables. So what can change?',
          "q": "The office and production hang on the same cables and switches. IT puts each in a VLAN of its own. What changes because of that?",
          "options": [
            "The traffic over the cables is now encrypted",
            "Production now has a secure line to the internet",
            "The office servers can now be found by name",
            "They are now separate networks on the same cables"
          ],
          "answer": "They are now separate networks on the same cables",
          "why": "The office and production can then use the same cables and switches and still not simply reach each other. So you do not have to buy a second network. Translating names is what DNS does, and a VLAN does not encrypt: it only separates."
        },
        {
          "q": "A supplier installs a server that talks to your machines. He asks: “Open all ports from our server to the production network.” A port is a numbered entrance for one kind of traffic. What is the best response?",
          "options": [
            "Ask which ports he needs and in which direction, and open only those",
            "Agree, it’s only for the start-up phase and it will be closed again after",
            "Agree, provided the supplier first signs a non-disclosure agreement",
            "Refuse: suppliers may never enter the production network at all"
          ],
          "answer": "Ask which ports he needs and in which direction, and open only those",
          "why": "Every open port is an entrance an intruder can use too, so you open only what the server really needs. “Everything open for now” sounds fair during start-up, but afterwards nobody feels responsible for closing it, so it often stays that way for years."
        },
        {
          "q": "Someone asks you to open port 4840 in the firewall to a database. In your list 1433 belongs to that database, and 4840 to exchanging data with machines (OPC UA). What do you do?",
          "options": [
            "Open port 4840, because that port is on your list",
            "Ask whether they need the database or a machine",
            "Open port 1433, because it belongs to the database",
            "Open both ports, then it will surely work"
          ],
          "answer": "Ask whether they need the database or a machine",
          "why": "The port and the target do not match, and you do not know which of the two is the mistake. If you open 4840, the database gives no answer. If you open 1433, you are guessing that they mean the database. And with both, an entrance stays open that nobody needs."
        },
        {
          "q": "Office and production have been put in separate virtual networks (VLANs). The rule on the firewall between them lets everything go from anywhere to anywhere. What does that mean?",
          "options": [
            "The traffic is strictly checked by the firewall because of it",
            "The production VLAN gets priority over the office traffic because of it",
            "The separation between the two now exists only on paper",
            "The traffic between office and production is encrypted because of it"
          ],
          "answer": "The separation between the two now exists only on paper",
          "why": "A VLAN draws a border, but the firewall decides who may cross it. If everything may, a virus on an office PC reaches the machines just as easily as without VLANs. The drawing shows two networks; in practice there is one."
        },
        {
          "q": "A machine has to send data to the MES (the production system), but the firewall blocks it. You request a new rule. What do you put in the request? Select all that apply.",
          "kind": "all",
          "options": [
            "The make and type of the firewall",
            "From which address to which address the traffic goes",
            "The name of the company that builds the interface",
            "Which port the traffic uses",
            "What the rule is for and who owns it",
            "Whether the rule may read or also write"
          ],
          "answers": [
            "From which address to which address the traffic goes",
            "Which port the traffic uses",
            "What the rule is for and who owns it",
            "Whether the rule may read or also write"
          ],
          "why": "The network team has to know which traffic may pass: from where, to where, through which port, and whether it may also change anything. The purpose and the owner are for later: if the connection goes away, someone knows whether the rule can go too. The brand of the firewall changes none of that."
        }
      ],
      "practice": [
        {
          "q": "A server uses a separate number, a port, for each kind of traffic. You read four port numbers in a firewall rule. Which traffic usually goes with each?",
          "kind": "match",
          "pairs": [
            [
              "443",
              "Opening a secure website (HTTPS)"
            ],
            [
              "1433",
              "Requesting data from a Microsoft database (SQL Server)"
            ],
            [
              "502",
              "Reading a machine with a simple, older protocol (Modbus TCP)"
            ],
            [
              "4840",
              "Reading a machine with a newer standard that can be secured (OPC UA)"
            ]
          ],
          "why": "The port number tells you what a firewall rule is meant for. If it says 502, someone can talk to a machine; 443 is web traffic. An administrator can set a different number, so ask when port and target do not fit together."
        }
      ],
      "situation": {
        "scene": "You are supporting a project for a new downtime-registration system at a metalworking company. The supplier wants to go live next week, but the firewall rule hasn’t been requested yet. The network team works with ten working days of lead time.",
        "ask": "What do you do, and what do you ask the supplier to deliver today?",
        "model": "I ask the supplier today for each connection’s source, destination, port and direction, and what goes over it. With that I file one specific request today, with the purpose and an owner. I discuss with the network team whether part of it can go faster, and I put the go-live in the plan after the rule, not before it.",
        "rubric": [
          "Asks for source, destination, port and direction per connection",
          "Files a specific request with purpose and owner",
          "Fits the plan to the lead time of the rule"
        ]
      },
      "sayIt": "Explain to a supplier in 60 seconds why “open all ports” won’t happen, and what you do need from them.",
      "terms": [
        {
          "term": "VLAN",
          "def": "Virtual LAN: a separate network inside the same switches, kept apart from the other VLANs."
        },
        {
          "term": "Firewall",
          "def": "Device that passes or blocks traffic between networks according to rules."
        },
        {
          "term": "Firewall rule",
          "def": "A rule with source, destination, port and allow or deny."
        },
        {
          "term": "Default deny",
          "def": "Setting where everything is forbidden, except what a rule explicitly allows."
        },
        {
          "term": "Port",
          "def": "Number that says which service on a server you reach, such as 443 for HTTPS or 4840 for OPC UA; on a switch, a socket for a cable."
        }
      ]
    },
    {
      "id": "eng.itbasics.segment",
      "gist": "OT is often hard to patch, so protect it mainly by segmentation: the office talks to production via a DMZ, never directly to machines.",
      "title": "Why the OT network stands apart",
      "pre": [
        {
          "q": "In the office a stolen file is often the worst a hacker can do. In the plant, machines are connected to the network. What is usually the worst there?",
          "options": [
            "That a hacker passes the recipes to a competitor",
            "That a machine stops or moves unexpectedly",
            "That the office gets no figures from the line for a day",
            "That the measurements of the plant disappear"
          ],
          "answer": "That a machine stops or moves unexpectedly",
          "why": "If a machine moves unexpectedly, someone can get hurt. If the line stands still, that costs money by the hour. So on the floor safety and keeping going come first. Stolen recipes and lost measurements are damage too, but nobody gets hurt by them and the line can go on."
        }
      ],
      "parts": [
        {
          "id": "itot",
          "title": "IT and OT differ",
          "teach": [
            "IT (information technology) is the office: email, ERP, laptops. OT (operational technology) is the technology that controls physical processes: PLCs, robots, operator screens (HMI), SCADA (the system that monitors and runs a whole installation).\n\nThe priorities differ. IT often puts confidentiality first. OT puts availability and safety first: a PLC that stops or misbehaves costs production or worse. A virus scan that slows the control PC is a nuisance in the office and a danger on the floor."
          ],
          "why": [
            "In the office a leaked file is the worst case, on the floor a machine that stops or moves wrongly. So each environment needs a different balance in its security."
          ],
          "simpler": [
            "Think of an archive and a fire station. In the archive everything is about confidentiality. At the fire station everything is about being able to leave immediately. What matters at the archive can get in the way at the fire station."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "patch",
          "title": "Why OT is hard to patch",
          "teach": [
            "OT equipment often lasts 15 to 25 years; office PCs about 4 to 5. So plants have PCs with old Windows versions, and PLCs with protocols such as Modbus without any password check: whoever gets onto the network can send commands.\n\nPatching (installing security updates) is often only possible during a shutdown, and sometimes it voids the machine builder’s warranty. That is why OT is protected mainly by segmentation: shielding the OT network from the office and the internet."
          ],
          "why": [
            "A security update often needs a restart or new software on a machine that has to keep running. Old controllers also often have no password check, so anyone who gets into the network can send commands."
          ],
          "simpler": [
            "Think of a listed building with old water pipes. You cannot just replace them without closing the building. So you protect it by locking it up well, not by rebuilding everything."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "dmz",
          "title": "The Purdue model and the DMZ",
          "teach": [
            "The reference model is the Purdue model, which splits the plant into levels: machines and sensors at the bottom, SCADA and MES in the middle, ERP and the office on top. Between office and production belongs a DMZ (demilitarised zone): an in-between network for systems that serve both sides, such as a copy of the historian.\n\nThe rule: no direct traffic from the office to machines. The office talks to the DMZ, the DMZ to production."
          ],
          "why": [
            "Seeing the plant in levels lets you decide per level who may talk to whom. An in-between network makes sure the office and the machines never have direct contact."
          ],
          "simpler": [
            "Think of an airlock at a clean room. Whoever comes from outside goes through the lock room between outside and inside. That way outside and inside are never directly connected."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "zones",
          "title": "Zones, conduits and jump host",
          "teach": [
            "The standard IEC 62443 (the international series for security of industrial automation) speaks of zones and conduits. A zone is a group of devices with the same security requirements, for example one production line. A conduit is the controlled connection between two zones, with the firewall and its rules.\n\nRemote maintenance by a machine builder should go through a jump host: a secured in-between computer the machine builder logs on to first, with logging, and which is only open when needed."
          ],
          "why": [
            "Devices with the same risks are watched as a group in one place. Every connection between groups passes a fixed point where you can apply rules and look along."
          ],
          "simpler": [
            "Think of a castle with courtyards. Each courtyard is a zone. Between the courtyards lie bridges with a guard on them. A visitor reports there and is written down."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "modem",
          "title": "The 4G modem as back door",
          "teach": [
            "What experts discuss: whether the Purdue model still fits now that machines want to send data straight to the cloud. Most keep the levels as a way of thinking, but route such traffic through the DMZ.\n\nTypical failure: a supplier’s 4G modem in the machine cabinet, bypassing every firewall. Sharp question on the floor: “How does the machine builder reach this machine remotely, and who turns that access on and off?”"
          ],
          "why": [
            "Any connection that bypasses the firewall undermines the rest of the design. A supplier’s modem is such a connection, because nobody sees or checks it."
          ],
          "simpler": [
            "Think of a swimming pool with a sturdy fence but a hole in the mesh behind the bushes. The fence gives false safety, because children find that hole easily."
          ],
          "example": {
            "kind": "faded",
            "text": "A plant has three zones: office, a DMZ and production. The ERP is in the office, the historian in production, a copy of the historian in the DMZ. Controllers in the office want to see downtime per line in Power BI (a reporting tool).\n\nNot: let Power BI read directly from the historian in production. Instead: the historian in production sends its data to the copy in the DMZ, and Power BI reads from that copy.",
            "ask": "Which two conduits do you need, and in which direction does the traffic start?",
            "reveal": "Conduit 1: production to DMZ, the historian sends its data to the copy; the traffic starts in production. Conduit 2: office to DMZ, Power BI reads from the copy; the traffic starts in the office.\n\nNo traffic at all starts in the office and ends in production. If the office gets infected with ransomware (software that encrypts files for a ransom), there is still a firewall and a DMZ between the virus and the lines."
          },
          "ask": [
            "r3",
            "c0"
          ]
        }
      ],
      "said": "What the OT engineer says: “The office may read in the DMZ, not in my PLCs. And that 4G modem from the machine builder comes out.”",
      "recall": [
        {
          "q": "In the office the PCs get a security update every month. The computers that control the machines are months behind. Why does it usually go more slowly there?",
          "options": [
            "An update for a machine takes a few days",
            "An update often needs a shutdown and can touch the warranty",
            "Suppliers do not make updates for such computers",
            "These devices need no security updates, as they are not on the internet"
          ],
          "answer": "An update often needs a shutdown and can touch the warranty",
          "why": "An office PC simply restarts in the evening, but a line has to stop for it. There are updates, but if you install something the machine builder has not tested, the warranty may lapse. Because updates come late, you shield the machines with a network part of their own and a firewall."
        },
        {
          hint: 'Think of a serving hatch between a kitchen and a dining room. What is it for, and who stays on which side?',
          "q": "The office wants production figures in a report. For that, IT puts a copy of the historian, the database of machine readings, in a DMZ: a network area between office and production. Why?",
          "options": [
            "So the office has a backup of the historian at another location",
            "So the office can read the figures without reaching the machines",
            "So the data reaches the office faster than via the production network",
            "So the data is encrypted on the way against hackers listening in"
          ],
          "answer": "So the office can read the figures without reaching the machines",
          "why": "The office reads the copy in the in-between network, so it needs no connection to the machines. If an office PC is infected, the infection gets no further than that copy. A copy that is constantly updated is not a backup: an error in the real database soon appears in the copy too."
        },
        {
          "q": "IEC 62443, a standard for securing plant systems, divides a network up. Traffic from the part with the machine controllers (PLCs) to the part with the machine database goes through a firewall with rules. What is that passage in the standard?",
          "options": [
            "A zone: a group of devices with the same security requirements",
            "A security level: how much protection a zone needs",
            "An asset: a device that has to be protected",
            "A conduit: the controlled connection between two zones"
          ],
          "answer": "A conduit: the controlled connection between two zones",
          "why": "The controllers form one part, the database the other; the standard calls such a part a zone. What runs between them and is checked is called a conduit. By sending all traffic through that one passage, you only have one place to guard what may pass."
        },
        {
          "q": "A machine builder has put a 4G modem in the machine cabinet for remote maintenance. What is the problem?",
          "options": [
            "4G is too slow for remote maintenance",
            "The modem costs too much every month",
            "The access bypasses every firewall and all logging",
            "There is no problem, as long as the modem has a password"
          ],
          "answer": "The access bypasses every firewall and all logging",
          "why": "A firewall can only stop traffic that passes it. This modem makes its own connection to the outside, so you cannot see who comes in or what they do. A password does not change that. It is better if the machine builder comes in through one secured computer where you can watch along (a jump host)."
        },
        {
          "q": "IT makes a separate, shielded network for everything that controls machines (OT). The rest stays on the office network. What do you put on the new network? Select all that apply.",
          "kind": "all",
          "options": [
            "The ERP system, where the orders come from",
            "A PLC that controls a machine",
            "The laptop on which the planner makes the weekly plan",
            "An operator screen (HMI) at a machine",
            "The server with the monthly downtime reports"
          ],
          "answers": [
            "A PLC that controls a machine",
            "An operator screen (HMI) at a machine"
          ],
          "why": "Ask yourself: does something in the plant move when this system gives a command? With a PLC and the operator screen of a machine it does, so that is OT. The ERP, the weekly plan and the reports are about production, but only process data. If such a report fails that is a nuisance, but no machine moves differently."
        }
      ],
      "practice": [
        {
          "q": "To secure a plant network you divide it up. What is each of these?",
          "kind": "match",
          "pairs": [
            [
              "Zone",
              "A group of devices with the same security requirements"
            ],
            [
              "Conduit",
              "The controlled connection between two zones"
            ],
            [
              "DMZ",
              "An in-between network that both the office and production can reach"
            ],
            [
              "Jump host",
              "A secured computer that someone from outside must log in to first"
            ]
          ],
          "why": "A zone groups devices, and a conduit is the passage between zones, so there is one place to check what may pass. The DMZ holds data the office needs, so nobody has to go straight to the machines. An outside technician lands on the jump host first, where you check and log them."
        }
      ],
      "situation": {
        "scene": "At a plastics processor the controller wants for your OEE project “just a connection from my laptop to the PLCs, then I’ll pull the counters myself”. The OT engineer looks at you and says nothing.",
        "ask": "What do you say to the controller, and what do you propose?",
        "model": "I get that you want numbers fast. Going straight from the office to the PLCs is exactly what we avoid: those PLCs often have no password check, and an infected laptop could then hit the line. Let’s bring the counters through the historian to a copy in the DMZ; you may read from there. I’ll plan that today with the OT engineer.",
        "rubric": [
          "Acknowledges the controller’s request",
          "Explains why the office doesn’t go straight to the PLCs",
          "Proposes the route through historian and DMZ, with the OT engineer"
        ]
      },
      "sayIt": "Explain to a controller in 60 seconds why the OT network stands apart and how the office still gets the data.",
      "terms": [
        {
          "term": "OT",
          "def": "Operational technology: the technology that controls physical processes, such as PLCs, robots and SCADA."
        },
        {
          "term": "Segmentation",
          "def": "Splitting a network into shielded parts with controlled connections between them."
        },
        {
          "term": "DMZ",
          "def": "In-between network between office and production, for systems that serve both sides."
        },
        {
          "term": "Zone",
          "def": "In IEC 62443: a group of devices with the same security requirements."
        },
        {
          "term": "Conduit",
          "def": "In IEC 62443: the controlled connection between two zones."
        },
        {
          "term": "Jump host",
          "def": "Secured in-between computer that remote maintenance goes through, with logging."
        }
      ]
    },
    {
      "id": "eng.itbasics.netdesign",
      "gist": "On a flat network one infected PC can reach every machine; assess with a diagram and asset inventory, and measure traffic before you segment.",
      "title": "Judging a plant network",
      "pre": [
        {
          "q": "In 2017 the NotPetya malware brought down companies worldwide, including shipping firm Maersk. Why did it spread so fast inside companies?",
          "options": [
            "Through email attachments that staff opened in large numbers",
            "Through USB sticks that were passed between computers on the network",
            "Through a bug in the offices’ Wi-Fi routers",
            "Through flat networks with no internal separation"
          ],
          "answer": "Through flat networks with no internal separation",
          "why": "NotPetya spread by itself across the internal network. Where there was little separation, it went from computer to computer in minutes."
        }
      ],
      "parts": [
        {
          "id": "flat",
          "title": "The flat network",
          "teach": [
            "A flat network is one big network without internal separation: every PC can reach every machine. It is easy, and that is why it is common in plants that have grown over the years.\n\nThe risk became visible in 2017: the NotPetya malware spread by itself through internal networks. Shipping firm Maersk estimated its damage at 250 to 300 million dollars. In a flat network one infected laptop can in principle hit everything, the lines included."
          ],
          "why": [
            "Without internal borders nothing stops malware that jumps from computer to computer. The flatter the network, the larger the part an infected laptop can reach."
          ],
          "simpler": [
            "Think of dominoes standing close together. If a stone falls, the whole row goes. Leave gaps between the stones and the fall stops there."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "inventory",
          "title": "Diagram and asset inventory",
          "teach": [
            "You judge a network with a network diagram: which zones, which switches, which connections. And with an asset inventory: the list of every device with its address, type, software version and owner. Without that list nobody knows what needs protecting.\n\nIn many plants the diagram is years old. An honest answer like “we don’t have it up to date” is more useful than a nice picture that is wrong."
          ],
          "why": [
            "You can only protect or restore what you know. A diagram and a list of devices make visible what is connected and where the weak spots are."
          ],
          "simpler": [
            "Think of an insurer asking what is in your home. Without a list you do not know after a burglary what is gone. A list made in advance shows what you own and what it is worth."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "bandwidth",
          "title": "Bandwidth of machine data",
          "teach": [
            "Also look at bandwidth: how much data per second a connection can carry, in megabits per second (Mbit/s). Machine data is usually small. A historian (the database that stores machine values) receives from 2,000 measuring points (tags) that each send a value every second about 0.3 Mbit/s in total: a fraction of an ordinary 1,000 Mbit/s network cable.\n\nCamera images for quality inspection are another story: those can fill a connection."
          ],
          "why": [
            "A connection can only carry a certain amount of data per second. Readings are small messages and images are big files, so the biggest filler is rarely the machine data."
          ],
          "simpler": [
            "Think of the drain of a wash basin. A dripping tap does not trouble the drain, but tip a whole bucket of water in and the basin fills up."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "spof",
          "title": "Single point of failure",
          "teach": [
            "A single point of failure is one part whose failure stops everything, such as one central switch that every line hangs off. Redundancy is a second path or a spare device that takes over; in plants you often see ring networks, in which traffic goes the other way round when a cable breaks.\n\nRedundancy costs money and upkeep. The question is what an hour without that one part costs, against the price of the second one."
          ],
          "why": [
            "If all traffic must pass one part, everything stops as soon as that part stops. A ring gives every point two routes, so when a cable breaks the traffic goes the other way round."
          ],
          "simpler": [
            "Think of a village where all roads meet at the bridge over the river. If the bridge is closed, nobody gets in or out. With an extra bridge the traffic keeps moving."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "measure",
          "title": "Measure before you segment",
          "teach": [
            "What experts discuss: how far to take segmentation in an existing plant. Changing everything at once needs a shutdown on every line; most start with the border between office and production, and then work line by line.\n\nTypical failure: segmenting without first knowing what traffic there is. Then after the change an interface nobody knew about goes silent. Sharp question: “Did we measure the traffic for a few weeks before we closed the rules?”"
          ],
          "why": [
            "An interface nobody knows about only goes silent once a new rule blocks the traffic. By measuring you see what traffic exists before you close anything."
          ],
          "simpler": [
            "Think of a renovation. Before you drill into a wall, you want to know which pipes are in it. Whoever checks beforehand does not drill straight through the water pipe."
          ],
          "example": {
            "kind": "faded",
            "text": "A historian collects 5,000 tags that each send one value per second. Per value, with timestamp and quality code, about 20 bytes go over the line, and uncompressed the historian stores roughly the same.\n\nOn the line that is about 0.8 Mbit/s: no problem for the connection.",
            "ask": "How big does the storage get per day, roughly, and what do you ask about a new historian?",
            "reveal": "Uncompressed about 8.6 GB per day, over 3 terabytes per year.\n\nHistorians usually compress strongly, by storing only changes, so in practice it is far less. But it shows why you ask, for a new historian: how many tags, how often, and how long do we keep it?"
          },
          "ask": [
            "r3",
            "c0"
          ]
        }
      ],
      "said": "What the network administrator says: “Every line hangs off one core switch in hall 1. If that goes, the whole plant is blind.”",
      "recall": [
        {
          hint: 'Picture a building without a single inner door. What would worry you most about that?',
          "q": "In a plant, office PCs, servers and machines all hang on one big network without separation, a flat network. The central switches are doubled and the cables are fast enough. What is then still the biggest risk?",
          "options": [
            "One broken switch can stop all the machines",
            "One infected computer can reach all the machines",
            "One busy camera can slow down all the machines",
            "One full server can shut out all the machines"
          ],
          "answer": "One infected computer can reach all the machines",
          "why": "If someone in the office opens an infected email, nothing stops the infection on its way to the machines. With separate parts and a firewall between them, the damage stays in one part. A broken switch is the big risk if there is just one central switch, but here a second one stands ready."
        },
        {
          "q": "The database for machine readings (historian) receives about 0.5 megabits per second from 3,000 measuring points together. The network cable can carry 1,000. You want more measuring points, and later cameras for quality inspection. What is right?",
          "options": [
            "For more measuring points the cable is too small, and for cameras too",
            "For more measuring points there is just enough room, for cameras not",
            "For more measuring points there is plenty of room, so for cameras too",
            "For more measuring points there is plenty of room; check cameras separately"
          ],
          "answer": "For more measuring points there is plenty of room; check cameras separately",
          "why": "A measuring point sends one number per second, so together they fill just a fraction of the cable. A camera sends whole images and can fill a connection. So plenty of room now says nothing yet about cameras. Ask how much data one camera produces per second."
        },
        {
          "q": "You check a plant network for a single point of failure: a part that brings the whole plant to a halt when it fails. Which setup is that?",
          "options": [
            "Two switches in a ring that take over each other’s work",
            "A spare power supply in every network cabinet",
            "One central switch that every line hangs off",
            "A second fibre link to the data centre"
          ],
          "answer": "One central switch that every line hangs off",
          "why": "If all lines hang on one switch and it breaks, all lines stop. A part like that, with no spare, is called a single point of failure. A second power supply, a second fibre or a ring of switches prevents exactly that: if one fails, the other takes over."
        },
        {
          "q": "A plant has one big network without separation, and the drawing of it is years old. You want to split the network into shielded parts. What do you do first?",
          "options": [
            "Close the border between office and production in a weekend",
            "Measure the traffic between the devices for a few weeks",
            "Put the oldest machines in a part of their own first",
            "Have the supplier set up standard rules for the network"
          ],
          "answer": "Measure the traffic between the devices for a few weeks",
          "why": "There are connections that nobody wrote down. If you simply put walls between them, something stops and you do not know why. After a few weeks of measuring you know which connections have to stay open. After that, the border between office and production is a good first step."
        },
        {
          "q": "You make a list of all devices in the plant network, an asset inventory. When a new security hole is reported, you want to see at once which devices are affected and whom to call. Which details do you put in it? Select all that apply.",
          "kind": "all",
          "options": [
            "The address of the device",
            "The installer of the network",
            "The type of device",
            "The software version",
            "The owner of the device"
          ],
          "answers": [
            "The address of the device",
            "The type of device",
            "The software version",
            "The owner of the device"
          ],
          "why": "A security hole is usually in one type of device with a certain software version, so that is what you search for. The address tells you where to find it, and the owner decides when it may stop. Who once laid the cables answers none of those questions."
        }
      ],
      "practice": [
        {
          "q": "You are assessing the network of a plant. What is each of these?",
          "kind": "match",
          "pairs": [
            [
              "Flat network",
              "One big network without internal separation"
            ],
            [
              "Asset inventory",
              "The list of every device with address, type, version and owner"
            ],
            [
              "Single point of failure",
              "One part whose failure stops everything"
            ],
            [
              "Redundancy",
              "A second path or spare device that takes over"
            ]
          ],
          "why": "In a flat network an infection can reach everything, so that is where you start separating. The inventory shows what is connected. You find a single point of failure by asking: what if this breaks? If the answer is ‘everything stops’, you arrange redundancy: a spare that takes over."
        }
      ],
      "situation": {
        "scene": "You are running an improvement project at a building-materials producer. In a meeting the IT manager says in passing: “Our network is fairly flat, but nothing has ever happened.” The managing director nods.",
        "ask": "What do you say, without undermining the IT manager?",
        "model": "It’s good that nothing has happened, but with a flat network luck decides how big the damage gets. Would it help to first map which devices and which traffic there are? Then we can separate the border between office and production as a first step, and we know what a day of downtime costs against what that project costs.",
        "rubric": [
          "Names the risk of a flat network without undermining the IT manager",
          "Proposes an inventory and traffic measurement first",
          "Proposes a first step: the office-production border, with the costs"
        ]
      },
      "sayIt": "Explain to a managing director in 60 seconds what a flat network is and why one infected laptop can stop the plant.",
      "terms": [
        {
          "term": "Flat network",
          "def": "One network without internal separation, in which every device can reach every other."
        },
        {
          "term": "Asset inventory",
          "def": "List of every device with its address, type, software version and owner."
        },
        {
          "term": "Bandwidth",
          "def": "How much data per second a connection can carry, usually in Mbit/s."
        },
        {
          "term": "Single point of failure",
          "def": "One part whose failure stops the whole system."
        },
        {
          "term": "Redundancy",
          "def": "A second path or spare device that takes over when the first one fails."
        }
      ]
    },
    {
      "id": "eng.itbasics.server",
      "gist": "Virtualisation lets one server run several VMs, but if that server fails, they all go down together.",
      "title": "Servers, virtualisation and the cloud",
      "pre": [
        {
          "q": "A plant uses three programs: the production system (MES), the database for machine values (historian) and a program that prints labels. Each needs a computer of its own. How many real computers does the plant usually have for that today?",
          "options": [
            "One or two: each program runs in an imitated computer on the same server",
            "Three: each program gets a server of its own, in a cabinet of its own",
            "One: the three programs run together on an ordinary PC of the IT person",
            "None: all three run in the cloud, with no computers of their own in the plant"
          ],
          "answer": "One or two: each program runs in an imitated computer on the same server",
          "why": "A strong server can imitate several computers in software, called virtual machines. Each program then behaves as if it has its own computer, while you buy and maintain only one or two boxes. Three separate servers is possible too, but they would stand almost idle most of the time."
        }
      ],
      "parts": [
        {
          "id": "onprem",
          "title": "Servers and on-prem",
          "teach": [
            "A server is a computer that provides services to other computers: a database, a website, an MES (the system that records and directs production). A server usually sits not under a desk but in a server cabinet (rack), runs day and night and often has dual power supplies and disks.\n\nOn-premises, on-prem for short, means: the server is at the company itself, in its own server room or in the plant. The company buys, runs and replaces it itself."
          ],
          "why": [
            "A server does the work for many users at once, so it must run day and night and is prepared for failure, with dual power supplies and disks. On-prem means the company arranges that itself."
          ],
          "simpler": [
            "Think of a pumping station that supplies water to a whole district. It runs day and night, has spare pumps and stands on its own site. On-prem is such a station that the company runs itself."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "vm",
          "title": "Virtual machines and hypervisor",
          "teach": [
            "A virtual machine (VM) is a computer in software: it has its own operating system and its own programs, but shares the real hardware with other VMs. The hypervisor is the software that arranges this, such as VMware ESXi or Microsoft Hyper-V.\n\nSo one powerful server might run ten VMs: MES, historian, print server, a test environment. That saves hardware, and a VM can be copied or moved to another server in minutes."
          ],
          "why": [
            "A hypervisor divides the processor, memory and disk of the physical server into portions. Each VM gets a portion of its own and does not notice that the hardware is shared."
          ],
          "simpler": [
            "Think of a coworking office. The building and the coffee machine are shared, but every tenant has a locked workspace of their own. A VM is such a workspace inside a shared server."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "cloud",
          "title": "The cloud and the line",
          "teach": [
            "The cloud is computing power and storage you rent in a provider’s data centres, such as Microsoft Azure, Amazon Web Services (AWS) or Google Cloud. You pay per use or per month, and the provider takes care of building, power, cooling and hardware.\n\nFor a plant one thing differs from the office: if the internet connection drops, the line must keep going. Systems that drive the line directly therefore usually still sit on-prem."
          ],
          "why": [
            "A cloud service sits in a distant data centre and can only be reached over the internet connection. If that drops, everything there is out of reach, even though the service itself still works."
          ],
          "simpler": [
            "Think of a storage unit you rent by the month in another part of town. The building, the security and the power belong to the landlord. But to fetch something, the road to it has to be open."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "life",
          "title": "How long a server lasts",
          "teach": [
            "Rule of thumb from practice: server hardware is replaced after about 5 years, because the warranty ends and parts get scarce. Software on the server, such as the operating system, has its own end date for support.\n\nFor OT it is harder: a server that runs a SCADA system (the system that monitors and operates the installation) can only be replaced once the supplier supports the new version. That is why plants have servers that are ten years old."
          ],
          "why": [
            "Manufacturers supply parts and warranty for a limited time only. After that a faulty server gets harder to repair, while software has an end date of its own and sometimes holds up a replacement."
          ],
          "simpler": [
            "Think of an old washing machine. After a while the warranty is over and parts become hard to find. You can still use the machine, but every repair becomes a gamble."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "limits",
          "title": "Virtual is not duplicated",
          "teach": [
            "What experts discuss: everything to the cloud, or a deliberate mix. Most plants choose a mix: ERP, email and reporting in the cloud; MES, historian and SCADA close to the line.\n\nTypical failure: assuming that “virtual” automatically means duplicated. Ten VMs on one physical server all stop at once when that one server fails. Sharp question: “On how many physical servers does our MES run, and what happens if one fails?”"
          ],
          "why": [
            "All VMs on a server share the same hardware, so everything depends on it at once. Only a second physical server that can take over gives real spare capacity."
          ],
          "simpler": [
            "Think of a power strip with many devices plugged into it. They are separate devices, but they hang on the same plug. If the power to that strip is lost, they all stop."
          ],
          "example": {
            "kind": "worked",
            "text": "A plant has four old separate servers: MES, historian, a database for quality measurements and a print server for labels. All four are 7 years old.\n\nStep 1: virtualise: the four systems become VMs. Step 2: they go on two new physical servers, so that if one fails the VMs can run on the other. Step 3: MES and label printing stay on-prem, because the line must keep labelling during an internet outage. Step 4: reporting from the quality database can go to the cloud, because an hour’s delay there stops no line."
          },
          "ask": [
            "r2",
            "c0"
          ]
        }
      ],
      "said": "What IT says: “The MES runs as a VM on the cluster in the server room; the reporting is in Azure.”",
      "recall": [
        {
          hint: 'Take the cloud as the opposite. Where is the server then, and who looks after it? Now turn that around.',
          "q": "A supplier sells its program in two forms: in the cloud or on-premises. You choose on-premises. Where does the program run then?",
          "options": [
            "On a server in the data centre of a cloud provider",
            "On a server in your own company, which you run yourself",
            "In the browser, without a server standing anywhere",
            "On a server that you rent from the supplier per month"
          ],
          "answer": "On a server in your own company, which you run yourself",
          "why": "On-premises literally means ‘on your own site’: the company has the server in its own building and also fixes its own failures. If you rent the server or it runs in a provider’s data centre, someone else looks after the machine. That is called cloud."
        },
        {
          hint: 'Several computers in software run in one box and know nothing of each other. What does that ask of the layer underneath?',
          "q": "Three imitated computers (virtual machines) run on one server, each with a program of its own. That server also has a hypervisor. What does it do?",
          "options": [
            "It monitors the temperature and the cooling of the server",
            "It makes a backup of the three programs at night",
            "It secures the connection between the server and the internet",
            "It divides the server’s memory and computing power among the three"
          ],
          "answer": "It divides the server’s memory and computing power among the three",
          "why": "The virtual machines know nothing of each other, so something must settle who gets how much memory, computing power and disk. The hypervisor does that; VMware ESXi and Hyper-V are examples. Backups and security are needed too, but other programs take care of those."
        },
        {
          "q": "A plant’s production system runs as a virtual machine (a computer in software) on one server. IT puts a copy beside it, on the same server. Does that help if the mainboard of that server breaks?",
          "options": [
            "Yes: the copy has an operating system of its own",
            "No: a copy of a virtual machine does not start up",
            "No: they both stop, because the server is gone",
            "Yes: the work moves over to the copy by itself"
          ],
          "answer": "No: they both stop, because the server is gone",
          "hint": "Ask yourself where the standby actually runs.",
          "why": "Virtual is not duplicated: both depend on the same server and stop together when it fails. For real spare capacity you need a second server that can take over. A copy normally does start up."
        },
        {
          "q": "Your reports are in the cloud, on a provider’s computers, and that works well. A colleague now wants to move the system that drives the line directly there too. What is the strongest objection?",
          "options": [
            "The cloud costs more per month than a server of your own",
            "If the internet drops, the production line stops",
            "No cloud software is for sale that can drive a line",
            "Your own server breaks down less often than one in the cloud"
          ],
          "answer": "If the internet drops, the production line stops",
          "why": "In the cloud every command to the line goes over the internet. One failure at the provider and everything stops. A server in your own building then keeps working. With reports that matters less: if one comes an hour later, the line does not notice."
        },
        {
          "q": "A server that is six years old monitors and operates the machines (SCADA). It still works. You discuss whether it has to be replaced. Which remarks are right? Select all that apply.",
          "kind": "all",
          "options": [
            "“The warranty has probably ended already”",
            "“As long as the computer works, updates for the operating system keep coming”",
            "“First ask whether the SCADA supplier supports a new version”",
            "“The software has an end date for support of its own”",
            "“The hardware still works, so waiting until it breaks is cheapest”"
          ],
          "answers": [
            "“The warranty has probably ended already”",
            "“First ask whether the SCADA supplier supports a new version”",
            "“The software has an end date for support of its own”"
          ],
          "why": "A server often goes after about five years: the warranty stops and parts become scarce. The maker of the software chooses an end date of its own, even if the computer is still fine. If you wait until it breaks, the machines stand still while you still have to find out what the supplier supports."
        }
      ],
      "practice": [
        {
          "q": "A virtual machine (VM) is a computer in software that runs on a real server, in house or at a cloud provider. What goes with each situation?",
          "kind": "match",
          "pairs": [
            [
              "Ten VMs run on one server and it fails",
              "All ten stop"
            ],
            [
              "A VM has to move to another server",
              "Takes minutes"
            ],
            [
              "How you pay for the cloud",
              "Per use or per month"
            ],
            [
              "What the cloud provider arranges for you",
              "Building, power and cooling"
            ]
          ],
          "why": "The ten VMs share one machine, so when it fails they stop together. Moving is fast, because a VM consists of files and not of a box. In the cloud you rent: you pay for what you use, and the provider takes care of building, power and cooling."
        }
      ],
      "situation": {
        "scene": "After a presentation a production director asks you: “Our IT partner says we should move the MES to the cloud. Is that smart?”",
        "ask": "What do you ask back, before giving an opinion?",
        "model": "Good question; it depends on what the MES does for the line. Does it drive the line directly, for example with orders, recipes or labels? What happens if the internet connection drops for an hour: does the line stop? And can the system keep working locally and catch up later? If that’s well arranged, cloud can be fine; if not, you keep the part that drives the line close to the line.",
        "rubric": [
          "Asks what the MES does for the line",
          "Asks what happens during an internet outage",
          "Gives conditional advice, not an off-the-cuff yes or no"
        ]
      },
      "sayIt": "Explain to a production director in 60 seconds what on-prem, a virtual machine and the cloud are.",
      "terms": [
        {
          "term": "Server",
          "def": "Computer that provides services to other computers, such as a database or an MES."
        },
        {
          "term": "On-premises",
          "def": "The server is at the company itself and run by the company; short: on-prem."
        },
        {
          "term": "Virtual machine",
          "def": "A computer in software, with its own operating system, that shares the hardware with others."
        },
        {
          "term": "Hypervisor",
          "def": "Software that lets several virtual machines run on one physical server."
        },
        {
          "term": "Cloud",
          "def": "Computing power and storage you rent in a provider’s data centres."
        }
      ]
    },
    {
      "id": "eng.itbasics.saas",
      "gist": "IaaS, PaaS and SaaS differ in how much the provider manages; access and data always stay with you.",
      "title": "IaaS, PaaS and SaaS",
      "pre": [
        {
          hint: 'Think of your webmail. When did you last install an update for it yourself, and what does that tell you?',
          "q": "Your company uses an MES (the production system) as a SaaS service. Who installs the updates of the MES software?",
          "options": [
            "Your own IT department, on a planned weekend",
            "The operators on the line themselves",
            "The machine builder, during the yearly maintenance on the line",
            "The provider that supplies the service"
          ],
          "answer": "The provider that supplies the service",
          "why": "With SaaS (software as a service) the program runs on the provider’s computers. So only the provider can get at it to update it, just as with your webmail. Your own IT department still has work: deciding who may log in and making sure your data are right."
        }
      ],
      "parts": [
        {
          "id": "models",
          "title": "IaaS and PaaS",
          "teach": [
            "Cloud comes in three flavours, as the American NIST defined them in 2011. IaaS (infrastructure as a service): you rent virtual machines, storage and network; you install and run the operating system and the software yourself.\n\nPaaS (platform as a service): you rent a platform, such as a ready-made database or an environment to run your own programs. The provider handles the operating system and its updates; you run your own application and data."
          ],
          "why": [
            "Each model moves the line between what the provider manages and what you manage. With IaaS your work starts at the operating system, with PaaS only at the application."
          ],
          "simpler": [
            "Think of renting business premises. Rent a bare hall and you fit it out yourself. Rent a space with floor, lighting and furniture and you only bring your own things."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "saas",
          "title": "SaaS: the provider does it all",
          "teach": [
            "SaaS (software as a service): you rent the complete software and use it through the browser, such as Microsoft 365, Salesforce or an MES as a service. The provider does everything: servers, updates, backups of its platform.\n\nCompare it with food: on-prem is cooking yourself, IaaS is renting a kitchen, PaaS is a meal kit, SaaS is eating out. The further towards SaaS, the less work, but also the less you decide yourself."
          ],
          "why": [
            "With SaaS everything runs at the provider, so you do not have to install or update anything. The price is that the provider also decides what the software looks like and when it changes."
          ],
          "simpler": [
            "Think of a subscription to a streaming service. You open the app and watch. The catalogue, the servers and the new features belong to the provider, and you only see changes when they are there."
          ],
          "ask": [
            "r4",
            "c0"
          ]
        },
        {
          "id": "shared",
          "title": "Shared responsibility",
          "model": { "id": "eng.itbasics.saas.shared", "after": 0 },
          "teach": [
            "Shared responsibility is the principle that the provider and the customer each do part of the security and management. Microsoft and Amazon publish tables for it.\n\nWhat stays with you in all three: who may log in, what data you put in, and whether it is correct. A SaaS provider makes sure its service runs; it does not make sure a dismissed employee loses their account."
          ],
          "why": [
            "A provider can secure its own platform, but does not know who joins or leaves your company. Who has access and what is stored is up to you, so that stays with you."
          ],
          "simpler": [
            "Think of a safe-deposit box at a bank. The bank takes care of the building and the security, but you decide who gets your key and what goes inside."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "latency",
          "title": "Latency and edge",
          "teach": [
            "For a plant latency matters: the delay of a message there and back, in milliseconds (ms). Inside the plant network it is usually under 1 ms; to a cloud data centre often 10 to 50 ms, depending on distance and connection. For a report that makes no difference; for a machine that must react within a few milliseconds it does.\n\nThat is why you see edge: a small computer at the line that does the fast work locally and sends summaries to the cloud."
          ],
          "why": [
            "Every message to the cloud travels a long way and waits for an answer. That travel time is latency and does not go away with a faster computer, only by doing the fast work close to the machine."
          ],
          "simpler": [
            "Think of a conversation with an astronaut in a space station. Every answer comes with a noticeable delay. For a relaxed chat that does not matter, but what must happen straight away you arrange with help that is close by."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "rhythm",
          "title": "The provider’s update rhythm",
          "teach": [
            "What experts discuss: SaaS saves management work, but you follow the provider’s update rhythm. A new version can change screens or interfaces at a moment that doesn’t suit you.\n\nTypical failure: choosing SaaS “because then IT doesn’t have to do anything”, and forgetting that interfaces, accounts and data quality are still work. Sharp question for a provider: “How often do you release a new version, and can we test it first?”"
          ],
          "why": [
            "The provider runs one version for all customers, so a new version arrives for everyone at the same time. That is why the provider picks the moment, even if it does not suit you."
          ],
          "simpler": [
            "Think of the train timetable. The railways decide when there are engineering works and when trains run differently. If that does not suit you, you still have to live with it."
          ],
          "example": {
            "kind": "worked",
            "text": "A plant chooses how to run a new quality system.\n\nOption 1, IaaS: a VM in Azure; the plant installs and patches Windows, the database and the software itself. Option 2, PaaS: the database as a service in Azure; the quality-system supplier installs its software on it; Windows updates are gone, application updates are not. Option 3, SaaS: the supplier runs everything, the plant logs in through the browser.\n\nIn all three the plant stays responsible for the accounts, the interface with the ERP (the business system) and the correctness of the measurements. It chooses SaaS, with a local paper fallback procedure for when the internet drops."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What IT says: “With SaaS we don’t have to patch, but accounts, interfaces and data are still ours.”",
      "recall": [
        {
          "q": "You rent virtual machines from a cloud provider and install the operating system and software yourself. Which model is that?",
          "options": [
            "IaaS: you rent the bare computers",
            "PaaS: you rent a full platform",
            "SaaS: you rent complete software",
            "On-premises: you buy your own computers"
          ],
          "answer": "IaaS: you rent the bare computers",
          "why": "Here you rent only the computers; the operating system and everything above it is yours to arrange. That is IaaS, infrastructure as a service. With PaaS the provider would already have taken care of the operating system, and on-premises you would buy the computers yourself."
        },
        {
          "q": "In the cloud you rent bare virtual computers (IaaS), a platform for your own program (PaaS) or ready-made software (SaaS). What stays your responsibility in all three?",
          "options": [
            "The physical security of the provider’s data centre",
            "Updating the software that divides up the servers",
            "Who may log in and what data is in it",
            "Replacing broken hardware in the servers"
          ],
          "answer": "Who may log in and what data is in it",
          "why": "The provider cannot know who has left your company or which data is confidential. So logins and data are yours to guard, even with ready-made software. The building and the real servers are always the provider’s job. With IaaS alone you also keep the operating system of your virtual computer up to date."
        },
        {
          "q": "An office screen fetches new report figures from the cloud every five seconds. The delay to the cloud (latency) is 40 milliseconds. What do you conclude?",
          "options": [
            "Too slow: the report belongs on a computer in the plant",
            "Too slow: there is probably something wrong with the line",
            "That is fine: for a report 40 ms makes no difference",
            "Too often: refreshing once a minute cuts the delay"
          ],
          "answer": "That is fine: for a report 40 ms makes no difference",
          "why": "Latency of 10 to 50 ms is normal for the cloud. For a report that refreshes every few seconds it makes no difference. Only work that must react within a few milliseconds belongs on a computer close to the machine (edge)."
        },
        {
          "q": "With software as a service (SaaS) the program runs at the provider. Which drawback of this is often forgotten?",
          "options": [
            "You follow the provider’s update rhythm, even when it suits you badly",
            "You have to buy and place the servers yourself and replace them after five years",
            "You have to install and update the SaaS software on the PCs yourself",
            "You have to keep patching the servers’ operating system yourself"
          ],
          "answer": "You follow the provider’s update rhythm, even when it suits you badly",
          "why": "Everyone runs the same version, so you usually cannot postpone an update. If it falls in your busiest week, a screen suddenly looks different or a connection stops working. So ask beforehand how often updates come and whether you can try them in a test environment first."
        },
        {
          "q": "From now on a factory rents its quality program as a service (SaaS) from a provider. The IT department asks what it still has to do. What is true? Select all that apply.",
          "kind": "all",
          "options": [
            "The inspectors open the program in their browser",
            "IT puts the program on the inspectors’ PCs",
            "The provider takes care of the servers and the updates",
            "IT updates the operating system of the servers",
            "The factory buys the program once and then manages it itself"
          ],
          "answers": [
            "The inspectors open the program in their browser",
            "The provider takes care of the servers and the updates"
          ],
          "why": "Compare it with webmail: you open the browser and log in. The computers, the operating system and the updates are the provider’s work, and you pay for using it. That saves work, but you also decide less yourself, for example when an update comes."
        }
      ],
      "practice": [
        {
          "q": "In the cloud you rent bare virtual computers (IaaS), a platform for your own program (PaaS) or ready-made software (SaaS). Who takes care of what?",
          "kind": "match",
          "pairs": [
            [
              "The operating system with IaaS",
              "You install it and keep it updated"
            ],
            [
              "The operating system with PaaS",
              "The provider, you supply your own program"
            ],
            [
              "Servers, updates and platform backups with SaaS",
              "The provider, you use the program"
            ],
            [
              "Your own application and data with PaaS",
              "You, even though it runs on someone else’s platform"
            ]
          ],
          "why": "The further towards SaaS, the more the provider manages. With IaaS your work starts at the operating system, with PaaS at your own application and data."
        }
      ],
      "situation": {
        "scene": "At a packaging company the project team must choose between an MES on its own servers and the same MES as SaaS. The buyer wants SaaS “because then we’re rid of the hassle”.",
        "ask": "Which three questions do you ask before the team chooses?",
        "model": "What happens on the line if the internet connection drops for an hour: can the MES keep going locally? How often does the provider release a new version, and can we test it before it goes live? And with SaaS, who still does the accounts, the interface with the ERP and the data quality, and how many hours a month is that? Then we compare fairly.",
        "rubric": [
          "Asks about working during an internet outage",
          "Asks about update rhythm and testing",
          "Names what stays with the company under SaaS"
        ]
      },
      "sayIt": "Explain to a buyer in 60 seconds the difference between IaaS, PaaS and SaaS, with what stays with the company in each.",
      "terms": [
        {
          "term": "IaaS",
          "def": "Infrastructure as a service: you rent virtual machines and storage, and run everything above them yourself."
        },
        {
          "term": "PaaS",
          "def": "Platform as a service: you rent a platform such as a database as a service; you run your own application."
        },
        {
          "term": "SaaS",
          "def": "Software as a service: you rent complete software through the browser; the provider runs everything."
        },
        {
          "term": "Shared responsibility",
          "def": "Provider and customer each do part of security and management; access and data stay with the customer."
        },
        {
          "term": "Latency",
          "def": "The delay of a message there and back, in milliseconds."
        },
        {
          "term": "Edge",
          "def": "Computing at the line that does fast work locally and passes on summaries."
        }
      ]
    },
    {
      "id": "eng.itbasics.backup",
      "gist": "A backup only counts once you have restored it; RPO is how much data you may lose, RTO how long the system may be down.",
      "title": "Backups, RPO and RTO",
      "pre": [
        {
          "q": "The backup of the MES (the production system) runs every night at 02:00. At 15:00 the server crashes and the disk can’t be saved. What have you lost?",
          "options": [
            "Nothing, because a backup of the MES exists",
            "The last minutes before the crash itself",
            "Everything entered since the backup at 02:00",
            "A whole week of production data from the MES"
          ],
          "answer": "Everything entered since the backup at 02:00",
          "why": "Everything after the last backup at 02:00 is gone, including what was entered later that day."
        }
      ],
      "parts": [
        {
          "id": "backup",
          "title": "Backup and restore test",
          "teach": [
            "A backup is a copy of data that you restore when the original is gone: through a broken disk, a mistake or ransomware. A backup that has never been restored is a hope, not a certainty.\n\nThat is why a backup needs a restore test: regularly restoring a backup for real onto a test environment and checking that the system works afterwards. Many companies only find out during a real crash that a backup was incomplete or unreadable."
          ],
          "why": [
            "A copy that has never been restored may be unreadable or incomplete without anyone knowing. Only a real restore shows whether the system works afterwards."
          ],
          "simpler": [
            "Think of a spare key in a drawer. As long as you have never tried it, you do not know whether the key fits the lock. Only by trying it do you know for sure."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "rporto",
          "title": "RPO and RTO",
          "teach": [
            "RPO (recovery point objective) is how much data you may lose at most, expressed as time back from the failure. A nightly backup gives an RPO of up to 24 hours: if the system crashes just before the next backup, a whole day is gone.\n\nRTO (recovery time objective) is how long the system may be down at most before it does unacceptable damage. An RTO of 4 hours means: within 4 hours it must run again, counted from the failure and not from the alert."
          ],
          "why": [
            "Data loss depends on the moment of the latest copy, so RPO looks back in time. Downtime depends on how fast everything runs again, so RTO looks forward."
          ],
          "simpler": [
            "Think of a word processor that saves automatically at regular intervals. If the computer fails, you only lose what you typed since the save. How long it takes before you can type again is a separate question."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "cost",
          "title": "What it costs",
          "model": { "id": "eng.itbasics.backup.cost", "after": 0 },
          "teach": [
            "The two look in different directions. RPO looks back: how much work is gone. RTO looks forward: how long are we stopped. Both cost money: an RPO of 15 minutes needs far more frequent backups or a live copy; an RTO of 1 hour needs a standby system that is ready to go.\n\nThe target comes from the business, not from IT: what does an hour of lost data cost, and what does an hour of downtime cost?"
          ],
          "why": [
            "A shorter RPO needs copying more often, a shorter RTO needs a standby system ready. Both cost money, and only the business knows what an hour of loss is worth."
          ],
          "simpler": [
            "Think of an emergency generator at an event. A generator that takes over immediately costs more than a generator you can only start after a while. What it is worth depends on what a power cut costs at that event."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "rule",
          "title": "The 3-2-1 rule",
          "model": { "id": "eng.itbasics.backup.rule", "after": 0 },
          "teach": [
            "A widely used rule of thumb is the 3-2-1 rule: 3 copies of your data, on 2 different kinds of storage, of which 1 is outside the building. Because ransomware also encrypts backups, many organisations add a copy that can’t be changed: an immutable backup, which even an administrator can’t delete or alter for a set time.\n\nFor OT there is one more thing: the PLC programs (the programs in the machine controller) and machine settings belong in the backup too."
          ],
          "why": [
            "Each copy can vanish for a different reason: a broken disk, fire or ransomware. Different storage, a different place and a copy that cannot be changed let at least one copy survive."
          ],
          "simpler": [
            "Think of family photos you keep on paper in a folder, on a disk and with a relative. If the disk breaks or your home catches fire, a copy still exists."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "limits",
          "title": "Not everything equally critical",
          "teach": [
            "What experts discuss: how strict to set RPO and RTO per system. Not everything is equally critical: the MES that sends orders to the line is, the archive of old reports isn’t.\n\nTypical failure: one RPO and RTO for everything, never agreed with production. Sharp question for IT: “When did you last restore the MES from a backup, and how long did it take?” The answer is your real recovery time."
          ],
          "why": [
            "Systems differ in what a loss costs: an MES that sends orders to the line costs production at once, an archive does not. One standard for everything is therefore too strict for one system and too loose for another."
          ],
          "simpler": [
            "Think of the security in a museum. The most famous paintings hang behind extra glass and an alarm, the ordinary posters in the corridor do not. The same security for everything is either too expensive or too loose."
          ],
          "example": {
            "kind": "faded",
            "text": "A historian makes a backup every 6 hours: at 00:00, 06:00, 12:00 and 18:00. Restoring onto a spare server took 3 hours in the last test, and reconnecting it to the lines another hour.\n\nRPO in the worst case: a crash just before the next backup, so almost 6 hours of data gone.",
            "ask": "What RTO do you actually achieve, and does it fit if production says: “After 2 hours without the historian we lose our quality records”?",
            "reveal": "Actual recovery time: 3 + 1 = 4 hours. That is 2 hours more than production accepts.\n\nOptions: a second historian running live alongside (more expensive, RTO in minutes), or recording the quality measurements temporarily on paper or locally on the machine during an outage. The decision belongs to production and IT together, with the cost of each option written down."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What IT says: “Our RPO for the MES is fifteen minutes, the RTO four hours. And last month we actually achieved that in a restore test.”",
      "recall": [
        {
          "q": "A customer demands that at most one hour of production data may be lost in a failure. Which agreement sets that?",
          "options": [
            "The RPO, the maximum data loss expressed in time",
            "The RTO, the maximum time the system may be down",
            "The retention period: how long old backups are kept",
            "The SLA agreement: how much of the month the system must be available"
          ],
          "answer": "The RPO, the maximum data loss expressed in time",
          "why": "The RPO looks back: how much work may be gone? With an RPO of an hour you must therefore make a copy at least once an hour. The RTO looks forward: how long may it take before everything runs again? A system can be back quickly and still miss a day of data."
        },
        {
          "q": "The production system crashes at 02:00, but the on-call team is only alerted at 03:30. At 07:00 everything runs again. The agreed recovery time (RTO) is 4 hours at most. The team says: “It took us 3.5 hours.” Was the agreement met?",
          "options": [
            "No, because the hour and a half without an alert counts too",
            "Yes, because recovery cannot start before there is an alert",
            "Yes, because production was at a standstill at night anyway",
            "You cannot tell until you know how much data was lost"
          ],
          "answer": "No, because the hour and a half without an alert counts too",
          "why": "The RTO is about how long the system may be down, and that was from 02:00 to 07:00: five hours. The team worked fast, but for the plant the whole standstill counts. So better monitoring helps more here than faster recovery. How much data may be lost is another agreement: the RPO."
        },
        {
          "q": "A plant keeps copies of its data on a disk next to the server. It also wants to be able to go on after a fire, or after ransomware that encrypts the whole network. Which agreement helps best with that?",
          "options": [
            "Three copies on two kinds of storage, in a cabinet in the server room",
            "Two copies on the same kind of disk, in a safe at the office",
            "Three copies on two kinds of storage, one in another town on the same network",
            "Three copies on two kinds of storage, one elsewhere and off the network"
          ],
          "answer": "Three copies on two kinds of storage, one elsewhere and off the network",
          "why": "This is the 3-2-1 rule, with one thing added. If a disk breaks, you still have copies. If the building burns down, there is one elsewhere. And ransomware encrypts everything it can reach, so that one copy has to be disconnected or impossible to change."
        },
        {
          "q": "IT says: “We have backups, so we’re safe.” What is the best follow-up question?",
          "options": [
            "How much does the backup software cost you per year in licences and support?",
            "When was a backup last restored, and how fast?",
            "Which brand and type of disks do you use for the backups?",
            "How many gigabytes is the nightly MES backup?"
          ],
          "answer": "When was a backup last restored, and how fast?",
          "why": "Only a restore test proves the backup works, and gives you the real recovery time. Until the first restore test it is Schrödinger’s backup: it both works and does not."
        },
        {
          "q": "You agree with IT how much data a system may lose (RPO) and how long recovery may take (RTO). Which agreements are sensible? Select all that apply.",
          "kind": "all",
          "options": [
            "A nightly backup, so we lose a quarter of an hour of data at most",
            "Stricter targets for the production system than for an old archive",
            "First find out what an hour of lost data and of downtime cost",
            "The same RPO and RTO for the whole company, which is simple",
            "Really restore once, to know the recovery time"
          ],
          "answers": [
            "Stricter targets for the production system than for an old archive",
            "First find out what an hour of lost data and of downtime cost",
            "Really restore once, to know the recovery time"
          ],
          "why": "The MES costs production at once and an archive does not, so the targets differ per system. The business sets the standard and a restore test gives the real recovery time. A nightly backup gives an RPO of a day."
        }
      ],
      "practice": [
        {
          "q": "You are looking at how a plant arranges its backups. What does each of these solve, or what does it mean?",
          "kind": "match",
          "pairs": [
            [
              "Restore test",
              "Shows that the backup really works"
            ],
            [
              "Copy outside the building",
              "Survives a fire in the server room"
            ],
            [
              "Immutable backup",
              "Survives ransomware that encrypts backups"
            ],
            [
              "A backup every night",
              "Up to a day of data can be lost"
            ]
          ],
          "why": "A backup you never restore is a gamble; the restore test takes that away. A copy outside the building is still there after a fire. Immutable means that nobody can change the copy, not even an attacker. And if you copy once a night, a crash costs you everything from that day."
        }
      ],
      "situation": {
        "scene": "After a power cut the MES at a supplier was down for 9 hours and 5 hours of production reports were lost. The operations director asks you and the IT manager for “never again”.",
        "ask": "How do you approach the conversation?",
        "model": "Let’s set per system what production finds acceptable: how many hours of data may be lost, that’s the RPO, and how long may it be down, that’s the RTO. For the MES I’d think of under fifteen minutes and a few hours. Then IT checks what it takes to meet that, with the cost, and we prove it with a restore test. “Never again” costs infinitely much; an agreed target we can meet.",
        "rubric": [
          "Turns “never again” into an RPO and RTO per system",
          "Lets production set the target and IT the solution and cost",
          "Asks for a restore test as proof"
        ]
      },
      "sayIt": "Explain to an operations director in 60 seconds the difference between RPO and RTO, with the MES as the example.",
      "terms": [
        {
          "term": "Backup",
          "def": "Copy of data that you restore when the original is gone."
        },
        {
          "term": "Restore test",
          "def": "Actually restoring a backup and checking that the system works afterwards."
        },
        {
          "term": "RPO",
          "def": "Recovery point objective: how much data you may lose at most, in time back from the failure."
        },
        {
          "term": "RTO",
          "def": "Recovery time objective: how long a system may be down at most."
        },
        {
          "term": "3-2-1 rule",
          "def": "Three copies, on two kinds of storage, of which one is outside the building."
        },
        {
          "term": "Immutable backup",
          "def": "Backup that nobody can delete or change for a set time, ransomware included."
        }
      ]
    },
    {
      "id": "eng.itbasics.availability",
      "gist": "Availability of a chain is the product of its links, and every extra 9 costs more; first ask what an hour of downtime costs.",
      "title": "Availability and what an outage costs",
      "pre": [
        {
          "q": "A cloud provider promises 99.9% availability per year. What does that promise mean?",
          "options": [
            "The system runs without a single interruption per year",
            "A small part of the time the system is allowed to be down",
            "The system is down once a year for maintenance",
            "The system is available on 99.9% of the days of the year"
          ],
          "answer": "A small part of the time the system is allowed to be down",
          "why": "The promise is about hours, not about days or the number of failures. 0.1% of a year is almost 9 hours. So the system may be down that long without the provider breaking its promise, in one go or spread out. So also ask what happens if it falls right in your shift."
        }
      ],
      "parts": [
        {
          "id": "sla",
          "title": "Percentages, hours and the SLA",
          "teach": [
            "Availability is the share of time a system works, in percent. A year has 8,760 hours. 99% available means up to 87.6 hours of outage per year; 99.9% up to 8.76 hours; 99.99% up to about 53 minutes.\n\nEvery extra 9 costs a lot more: duplicate servers, a second data centre, people who get up at night. So the question is never “how high can it go”, but “what does an hour of outage cost us, and when does it fall?”",
            "An SLA (service level agreement) is the agreement with a supplier on availability, response time and what happens if the supplier misses them. Read the SLA carefully: planned maintenance often doesn’t count, availability is measured per month, and the compensation for a miss is usually a discount on the monthly fee (service credits).\n\nThat discount rarely covers the real damage. A 99.9% SLA for an MES that drives the line doesn’t protect you from 8 hours of downtime on a busy day."
          ],
          "why": [
            "Each extra nine makes the allowed hours of outage roughly ten times smaller. To keep that up you need more and more spare capacity, and spare capacity costs money.",
            "An SLA records what the supplier promises and what it repays when things go wrong. The compensation is unrelated to your damage, so an SLA repays poor service but does not insure against downtime."
          ],
          "simpler": [
            "Think of an elevator that almost always works. If you want it to keep running at weekends and in storms too, you need spare parts and engineers on call. Every extra demand costs more.",
            "Think of a delivery service for wedding cakes that promises to be on time. If the cake is late you get your money back. But the wedding is spoiled by then and you get nothing for that."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "failover",
          "title": "Failover and store-and-forward",
          "teach": [
            "High availability is reached with duplicated systems. Failover is switching automatically to a standby system when the main system fails, within seconds to minutes.\n\nFor the floor it also matters what happens when everything fails anyway. Store-and-forward means a machine or edge computer keeps its data locally and sends it on as soon as the connection is back. That way a short outage loses no data."
          ],
          "why": [
            "With a second system running alongside, the work can move within seconds when the first one fails. Local storage catches data while the connection is gone and passes it on afterwards."
          ],
          "simpler": [
            "Think of an airplane. The co-pilot is already there and takes over right away if the captain cannot go on. The black box keeps everything meanwhile until it can be read out later."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "fallback",
          "title": "The fallback procedure",
          "teach": [
            "A fallback procedure is the alternative agreed in advance for when a system fails: orders on paper, labels from a local printer, counts on a form that is entered later. It only works if people know it and it is practised now and then.\n\nThe best availability for the line often comes from the combination: a reasonably reliable system, local buffering and a fallback procedure everyone knows, not from the highest SLA."
          ],
          "why": [
            "A system that fails only stops the line if there is no other path. An alternative agreed in advance keeps the work going, but only works if people know it and have practised it."
          ],
          "simpler": [
            "Think of an outdoor party with a plan for rain. A tent stands ready and everybody knows where the tables go. Without an agreement everybody gets muddled as soon as it starts to drizzle."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "chain",
          "title": "The whole chain counts",
          "teach": [
            "What experts discuss: whether you measure availability as “the server is running” or as “the operator can work”. A server can run 100% while the interface with the ERP has been stuttering for hours.\n\nTypical failure: buying a high SLA while the network connection to the cloud is a single cable. In a chain the availabilities multiply: 99.9% × 99.5% is about 99.4%, lower than either link. Sharp question: “What is the availability of the whole chain, from the operator to the data centre?”"
          ],
          "why": [
            "The whole only works when all links work at the same time. That is why the availability of the chain is below that of each link on its own."
          ],
          "simpler": [
            "Think of an old-fashioned string of lights with all bulbs wired in a row. If a bulb fails, the whole row goes out. The more bulbs, the greater the chance that the row is broken somewhere."
          ],
          "example": {
            "kind": "faded",
            "text": "The MES sends the orders to four lines. If it fails, the lines stop after fifteen minutes, because they get no new orders and labels. One hour of downtime on all four lines together costs €12,000 in lost contribution margin.\n\nOption A: one server, expected about 99.5% available: about 44 hours of outage per year.",
            "ask": "Option B is a cluster with failover, about 99.95% available, so about 4 hours of outage per year, for €40,000 a year extra. What is that difference worth per year, and is it worth it?",
            "reveal": "About 40 hours less outage per year. At €12,000 per hour that is roughly half a million euros per year, against €40,000 extra cost.\n\nOn paper well worth it. Two caveats: not every outage falls in production time, and a fallback procedure with local labels can already prevent part of the damage. Work out both before you decide."
          },
          "ask": [
            "r0",
            "r3"
          ]
        }
      ],
      "said": "What IT says: “The SLA is 99.9% per month, excluding planned maintenance. That says nothing yet about your lines on Monday morning.”",
      "recall": [
        {
          "q": "An operator needs two things to work: the production system in the cloud (99.95% available) and the plant’s internet line (99.0%). They fail independently of each other. How available are they together, roughly?",
          "options": [
            "About 99.95%: the better of the two counts",
            "Just under 99.0%: a little below the worst",
            "Equal to 99.0%: the worse of the two counts",
            "About 99.5%: the average of the two"
          ],
          "answer": "Just under 99.0%: a little below the worst",
          "hint": "Picture a year with outages of both. When can the operator not work?",
          "why": "You multiply the availabilities: 0.9995 × 0.99 is a little over 0.989. That is slightly below the worse of the two, because either one can stop the work."
        },
        {
          "q": "A short network outage stops a sensor from sending its readings to the server. The sensor uses store-and-forward. What happens to those readings?",
          "options": [
            "The readings still go to the server through a second cable",
            "The readings go to a server in another data centre meanwhile",
            "The readings wait near the sensor and are sent later",
            "The readings are estimated later from the previous ones"
          ],
          "answer": "The readings wait near the sensor and are sent later",
          "why": "Store-and-forward means keep and send on. The readings wait in memory near the sensor until the server can be reached again, so you miss nothing. If the outage lasts too long, that memory fills up. A second cable is called redundancy; switching to a standby system is called failover."
        },
        {
          "q": "A supplier promised a minimum availability in the contract (the SLA). The supplier misses it: your lines stood still for 8 hours. What do you usually get compensated?",
          "options": [
            "A discount on the monthly fee of the service",
            "The production damage of the eight hours of downtime",
            "Nothing, because an SLA is legally not enforceable",
            "The right to switch supplier immediately"
          ],
          "answer": "A discount on the monthly fee of the service",
          "why": "SLA compensation is usually service credits: part of the monthly fee back, far below the real damage. Do the sum too: 99.9% a month allows 43 minutes of downtime, and they will not politely fall in the break."
        },
        {
          "q": "The server of the production system (MES) ran the whole time this month and responds quickly. Yet on some days orders do not come through, for operators in all shifts. What is the best conclusion?",
          "options": [
            "The operators need more explanation about reporting orders",
            "The supplier of the server needs a stricter agreement",
            "The server has too little capacity for the busiest days",
            "The route from screen to business system must be measured"
          ],
          "answer": "The route from screen to business system must be measured",
          "why": "An order goes from the screen through the network to the server, and through an interface to the business system. If one step falters, the order does not get through, even though the server runs fine. Explanation fits if it goes wrong for a few people, more capacity if the server gets slow."
        },
        {
          "q": "Last week the production system went down and the line stood still for four hours. You write a fallback procedure, so that next time the line can keep running. What do you put in it? Select all that apply.",
          "kind": "all",
          "options": [
            "Using orders on paper",
            "Running on without counting and estimating the numbers later",
            "Printing labels on a local printer",
            "Counts on a form that is entered later",
            "Practising the procedure with the people who use it"
          ],
          "answers": [
            "Using orders on paper",
            "Printing labels on a local printer",
            "Counts on a form that is entered later",
            "Practising the procedure with the people who use it"
          ],
          "why": "If the system fails, the line has to go on with what is left: paper, a printer that does not depend on the network, and a form. Practise it beforehand, because during a failure there is no time to find out how it works. If you estimate the numbers afterwards, your stock is no longer right."
        }
      ],
      "practice": [
        {
          "q": "Three cloud providers promise how much of the year their system works. Put them in order, from the most to the fewest hours of outage you have to accept.",
          "kind": "order",
          "items": [
            "Available 99% of the year",
            "Available 99.9% of the year",
            "Available 99.99% of the year"
          ],
          "why": "It looks almost the same, but each extra nine makes the outage ten times smaller. With 99% the system may be down about 88 hours a year, with 99.9% about 9 hours and with 99.99% about 53 minutes."
        }
      ],
      "situation": {
        "scene": "At a dairy plant IT wants an expensive cluster with failover for the MES. The finance director finds it too expensive and asks you: “Is that really necessary?”",
        "ask": "How do you help the finance director decide?",
        "model": "Let’s work it out. What does an hour of line downtime cost when the MES fails, and how many hours of outage per year do we expect with and without the cluster? The difference times the cost per hour goes against the extra cost. We also look at what a fallback procedure with local labels already gives. Then you decide on numbers, not on IT’s or finance’s gut feeling.",
        "rubric": [
          "Asks the cost of an hour of downtime",
          "Compares expected outage with and without the cluster against the extra cost",
          "Names a cheaper alternative such as a fallback procedure"
        ]
      },
      "sayIt": "Explain to a finance director in 60 seconds what 99.9% availability means in hours and why an SLA doesn’t cover the damage.",
      "terms": [
        {
          "term": "Availability",
          "def": "The share of time a system works, in percent; 99.9% is up to 8.76 hours of outage per year."
        },
        {
          "term": "SLA",
          "def": "Service level agreement: agreement with a supplier on availability, response time and compensation."
        },
        {
          "term": "Failover",
          "def": "Switching automatically to a standby system when the main system fails."
        },
        {
          "term": "Store-and-forward",
          "def": "Keeping data locally during an outage and sending it on as soon as the connection is back."
        },
        {
          "term": "Fallback procedure",
          "def": "The alternative agreed in advance, such as working on paper, for when a system fails."
        }
      ]
    },
    {
      "id": "eng.itbasics.tables",
      "gist": "Every fact lives in one place: a primary key makes each row unique and a foreign key points to a row in another table.",
      "title": "Tables, rows and keys",
      "pre": [
        {
          "q": "In the production system (MES) there is a stop of “Press 3”. It turns out two machines have that name, in two halls. What would have prevented this confusion?",
          "options": [
            "A fixed list of names to choose from",
            "A column with the start time of the stop",
            "A check for typing errors in the name",
            "A number of its own for each machine"
          ],
          "answer": "A number of its own for each machine",
          "why": "From a fixed list you still choose “Press 3”, without knowing which. It was not a typing error either: both machines really have that name. A unique number per machine, the primary key, always points to one, even if a name changes. The start time does not say which hall it was."
        }
      ],
      "parts": [
        {
          "id": "basics",
          "title": "Database, table and column types",
          "teach": [
            "A database is an organised collection of data that a program can store, search and update. Behind almost every MES, ERP (business system) and historian (database for machine values) there is one; well-known brands are Microsoft SQL Server, Oracle and PostgreSQL.\n\nMost business systems use a relational database: the data sits in tables that refer to each other.",
            "A table looks like an Excel sheet with fixed rules. Each row is one thing: one order, one stop, one machine. Each column is one property of that thing: order number, start time, duration in minutes, reason.\n\nUnlike Excel, each column has a fixed type: a date, a number, text of at most 50 characters. Type “about 10” into a column for minutes and the database refuses it. That is annoying, and exactly the point."
          ],
          "why": [
            "A database keeps data in a fixed, searchable way. In a relational database it sits in tables that refer to each other, so a program can find and update it quickly.",
            "The database checks when you fill in a value whether it fits the type of the column. That keeps rubbish out of the data and lets you calculate with it reliably later."
          ],
          "simpler": [
            "Think of a car park with numbered bays. Every car has a bay of its own, and with the number you quickly find a car again. A database is such a car park for a program.",
            "Think of a sticker album with a slot for each sticker. Only the right sticker fits that slot, anything else does not fit. A column works like that: only data of the right kind fits in."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "keys",
          "title": "Primary and foreign key",
          "teach": [
            "A primary key is the column that makes each row unique, such as a machine number or order number. Two rows with the same key cannot exist.\n\nA foreign key is a column that points to the primary key of another table. The downtime table does not hold the machine name, but the machine number M-0317. If you want the name, you look up M-0317 in the machine table."
          ],
          "why": [
            "A primary key makes a row identifiable without ambiguity. A foreign key stores only that number, so you can always look up the rest in the other table."
          ],
          "simpler": [
            "Think of a citizen service number. Names can recur, but the number belongs to a person. A form that only gives that number still points to the right person."
          ],
          "ask": [
            "r0",
            "r1"
          ]
        },
        {
          "id": "oneplace",
          "title": "Every fact in one place",
          "model": { "id": "eng.itbasics.tables.oneplace", "after": 0 },
          "teach": [
            "Why the detour? Because then each piece of data is kept in only one place. If Press 3 gets a new name, you change one row in the machine table, and all 4,000 stops of that press are right again at once.\n\nIn Excel you would have to change 4,000 cells, and one always goes wrong. This principle, each piece of data in one place, is called normalisation."
          ],
          "why": [
            "If a piece of data sits in one place, a change means changing only that place. If it sits in many places, sooner or later an old version stays behind."
          ],
          "simpler": [
            "Think of a password manager. Change a password there and it works everywhere you use it. If the passwords are scattered on notes, you always overlook some."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "practice",
          "title": "What you see in practice",
          "teach": [
            "What you see in practice: tables with a hundred columns and names like ZZ_STOP_RSN_CD, because a supplier built them that way. Ask for a data model: a drawing of the tables and how they hang together.\n\nTypical failure: a machine or item that has a different number in two systems. Sharp question: “Is the machine number in the MES the same as in the maintenance system, and if not, where is the translation kept?”"
          ],
          "why": [
            "A supplier picks names and numbers for its own convenience. Without a drawing of the data model you have to guess how tables fit together, and two systems do not link up on their own."
          ],
          "simpler": [
            "Think of city maps on which the same street has a different name on each map. Without a list that links the names, you cannot find the street of a map on the others."
          ],
          "example": {
            "kind": "worked",
            "text": "An MES has three tables. Machines: machine number (primary key), name, hall. Orders: order number (primary key), item, quantity. Stops: stop number (primary key), machine number, order number, start time, minutes, reason.\n\nStep 1: in Stops, machine number and order number are foreign keys. Step 2: row 88412 says: M-0317, order 50021, 14:05, 23 minutes, “material”. Step 3: in Machines, M-0317 is “Press 3, hall B”. Step 4: so you know Press 3 in hall B stood still for 23 minutes on order 50021, without the name being stored in Stops."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What the data analyst says: “Don’t join on machine name, it isn’t unique. Use the machine number, that’s the key.”",
      "recall": [
        {
          "q": "In a table of machines “Press 3” appears twice, because two halls have one. Still, the database must find the right row each time. For that the table has a primary key. What is that?",
          "options": [
            "A column with a value that differs per row",
            "The password with which you open the table",
            "The most important table of the database",
            "The first row of a table, with the column names"
          ],
          "answer": "A column with a value that differs per row",
          "why": "Think of a staff number: two people can both be called John Smith, but each number belongs to one person. A table needs such a column to find exactly the right row. That is why the database refuses a second row with the same number."
        },
        {
          "q": "A database has a table of machines: one row per machine, each with its own number. Another table, of stops, also holds a machine number with every stop, for example M-0317. What does that number do in the table of stops?",
          "options": [
            "It gives the stop a number of its own that occurs just once",
            "It is a loose note that is not linked to any other table",
            "It points to the row of that machine in the other table",
            "It counts how many stops that machine has had so far"
          ],
          "answer": "It points to the row of that machine in the other table",
          "why": "Through M-0317 the database finds the name and hall of that machine, without anyone typing them again at every stop. Such a pointer is called a foreign key. It does not make a stop unique, because the same machine can stop ten times."
        },
        {
          "q": "The stop table refers to each operator by staff number. A shift leader wants every stop row to hold the operator’s mobile number as well, typed in with the stop. What is your view?",
          "options": [
            "Poor idea: if someone’s number changes, the older rows go on showing the old one",
            "Poor idea: a column may not repeat a value, so a second stop by one person is refused",
            "Good idea: the database renews the older copies by itself when a new number is typed",
            "Good idea: the copies in the rows act as a backup if the staff table is damaged"
          ],
          "answer": "Poor idea: if someone’s number changes, the older rows go on showing the old one",
          "hint": "Picture the stop table a year from now.",
          "why": "Each piece of data belongs in one place: the mobile number goes in the staff table, and the staff number in the stop row leads to it. Copied into many rows, it leaves old versions behind."
        },
        {
          "q": "In the field “minutes of downtime” the database accepts a number and refuses text. A shift leader wants operators to be able to enter “about 10” there too. What goes wrong then?",
          "options": [
            "Operators can then also leave the field empty",
            "The minutes can no longer be added up later",
            "The list of stops no longer fits on one screen",
            "Text can then get into the other fields too"
          ],
          "answer": "The minutes can no longer be added up later",
          "why": "A report cannot calculate with “about 10”, so the total per week is no longer right. In a database it is fixed per column what may go in. So refusing is not a fault, but a protection of your report. The rule holds per column, so other fields do not change with it."
        },
        {
          "q": "You want to put downtime from the production system next to repairs from the maintenance system. A machine has a different number in each system. What helps you? Select all that apply.",
          "kind": "all",
          "options": [
            "A backup of the two databases, because it shows how the tables hang together",
            "A data model: a drawing of the tables and how they hang together",
            "A list of which number in one system goes with which number in the other",
            "Linking the machines by name, because “Press 3” is the same everywhere",
            "Asking the supplier what a column like ZZ_STOP_RSN_CD means"
          ],
          "answers": [
            "A data model: a drawing of the tables and how they hang together",
            "A list of which number in one system goes with which number in the other",
            "Asking the supplier what a column like ZZ_STOP_RSN_CD means"
          ],
          "why": "With the data model you find the right tables, with the list you translate the numbers. The supplier chose the odd column names, so he can explain them. A name is not a good key: there can be a “Press 3” in two halls. A backup is a copy of the data and explains nothing."
        }
      ],
      "practice": [
        {
          "q": "You compare an Excel sheet of stops with a database, where data sits in tables that refer to each other. What goes together?",
          "kind": "match",
          "pairs": [
            [
              "In the database, Press 3 gets a new name",
              "You change one row"
            ],
            [
              "Agreeing to keep each piece of data in one place",
              "Normalisation"
            ],
            [
              "In Excel, Press 3 gets a new name",
              "You change every stop of that machine"
            ],
            [
              "Tables that refer to each other by number",
              "A relational database"
            ]
          ],
          "why": "In Excel the name is written with every stop, so you have to change them all and easily miss one. In a database the name is stored once, in the table of machines. Keeping each piece of data in one place is called normalisation; tables that refer to each other form a relational database."
        }
      ],
      "situation": {
        "scene": "At a furniture maker you want to link downtime from the MES to maintenance orders from the maintenance system. The analyst says: “That won’t work, the machine numbers differ between the two systems.”",
        "ask": "What do you ask to make it possible anyway?",
        "model": "Is there a list somewhere that puts the MES number next to the maintenance number, even an Excel file at the maintenance department? If not, can we build it together for the twenty most important machines? And who becomes owner of that translation, so a new machine goes in straight away? Then we can join on that table instead of on names.",
        "rubric": [
          "Looks for a translation table between the two numbers",
          "Proposes a practical first step if there is none",
          "Asks who becomes owner of the translation"
        ]
      },
      "sayIt": "Explain to a production manager in 60 seconds what a table, a primary key and a foreign key are.",
      "terms": [
        {
          "term": "Database",
          "def": "Organised collection of data that a program can store, search and update."
        },
        {
          "term": "Table",
          "def": "Data in rows and columns; in a database each column has a fixed type of data."
        },
        {
          "term": "Row",
          "def": "One thing in a table, such as one order or one stop; also called a record."
        },
        {
          "term": "Column",
          "def": "One property in a table, such as start time or reason; also called a field."
        },
        {
          "term": "Primary key",
          "def": "The column that makes each row in a table unique."
        },
        {
          "term": "Foreign key",
          "def": "Column that points to the primary key of another table."
        }
      ]
    },
    {
      "id": "eng.itbasics.sql",
      "gist": "In a SQL query SELECT picks the columns, FROM the table and WHERE the rows; a JOIN by default silently drops rows without a match.",
      "title": "Reading a SQL query",
      "pre": [
        {
          hint: 'SELECT says what you see, GROUP BY how rows are bundled. What does one line of the result stand for?',
          "q": "An analyst sends you this line: SELECT reason, SUM(minutes) FROM stops GROUP BY reason. What do you get back?",
          "options": [
            "The total minutes of downtime per reason",
            "The stops one by one, sorted by reason",
            "The number of different machines per stop reason",
            "Today’s longest stop, with its reason"
          ],
          "answer": "The total minutes of downtime per reason",
          "why": "GROUP BY puts all stops with the same reason on one pile. SUM then adds up the minutes per pile. So you get one line per reason, for example ‘breakdown, 120’. Counting how many stops there were is done by another word: COUNT."
        }
      ],
      "parts": [
        {
          "id": "intro",
          "title": "What SQL is",
          "teach": [
            "SQL (Structured Query Language) is the language for getting data out of a relational database. A query is one question to the database, such as “give me all stops from yesterday”. SQL has been a standard since 1986, and almost every system speaks it, with small dialect differences.\n\nYou don’t need to write SQL to talk with IT, but being able to read a query helps enormously: then you see what a report really counts."
          ],
          "why": [
            "A database does not understand ordinary sentences, so you ask in a fixed language. Reading a query shows which data a report really includes."
          ],
          "simpler": [
            "Think of a navigation app. You enter where you want to go in a fixed form, and the app finds the route. Without that fixed form the app does not understand you."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "basics",
          "title": "SELECT, FROM and WHERE",
          "teach": [
            "The basics have three parts. SELECT says which columns you want. FROM says from which table. The WHERE clause filters the rows.\n\nExample: SELECT machine_no, minutes FROM stops WHERE reason = 'changeover'. In words: give machine number and minutes of all stops with reason changeover. Whatever isn’t in the WHERE counts: forget a date filter and you get every changeover since the system existed."
          ],
          "why": [
            "Every query answers three questions: which columns, from which table, which rows. What the WHERE does not exclude ends up in the result, so a forgotten filter gives far too many rows."
          ],
          "simpler": [
            "Think of the filters on a job site. You choose what you want to see, where it comes from and which vacancies count. Switch no filter on and you get to see all vacancies."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "group",
          "title": "GROUP BY and functions",
          "teach": [
            "GROUP BY makes groups and calculates per group, together with functions such as SUM (add up), COUNT (count) and AVG (average). SELECT reason, SUM(minutes) FROM stops GROUP BY reason gives the total minutes per reason: the basis of a Pareto (a bar chart sorted from largest to smallest cause).\n\nCOUNT counts rows, SUM adds up values. Ten short stops and one long one of 60 minutes: COUNT says 11 stops, SUM adds up all the minutes."
          ],
          "why": [
            "GROUP BY puts rows with the same value together, and a function then calculates per group. COUNT looks at the number of rows, SUM at the values themselves, so they answer a different question."
          ],
          "simpler": [
            "Think of savings jars, each labelled with a goal. You put the notes together per goal and count per jar. The number of notes is something else than the amount in the jar."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "join",
          "title": "JOIN: linking tables",
          "model": { "id": "eng.itbasics.sql.join", "after": 0 },
          "teach": [
            "JOIN links two tables through a key. SELECT m.name, s.minutes FROM stops s JOIN machines m ON s.machine_no = m.machine_no gives the machine name with each stop.\n\nBy default a JOIN only shows rows that have a match in both tables. If a machine is missing from the machine table, its stops silently drop out of the result. That is a well-known source of “where did my minutes go?”"
          ],
          "why": [
            "A JOIN lays rows side by side where the key matches. A row without a partner has nothing to lie beside, so it drops out without any warning."
          ],
          "simpler": [
            "Think of a tournament with a player list and a match schedule. You link them through the player number. A player who is not on the schedule anywhere is missing from the combined overview."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "practice",
          "title": "A query in practice",
          "teach": [
            "What matters in practice: heavy queries on the production database of an MES (production system) can slow the system down while the line runs on it. That is why analysts often get read-only access, to a copy or a reporting database.\n\nTypical failure: a report that shows “downtime per line”, but whose WHERE only includes unplanned stops, without anyone knowing. Sharp question for its maker: “May I see the query, and what’s in the WHERE?”"
          ],
          "why": [
            "A heavy query asks a lot of work from the database the line also runs on. A copy takes over that work, so production notices nothing."
          ],
          "simpler": [
            "Think of a busy restaurant. Guests who want to know about the dishes read the menu instead of questioning the cook during service. The kitchen simply keeps working."
          ],
          "example": {
            "kind": "worked",
            "text": "You want to know which three reasons caused the most downtime on line 2 last week.\n\nStep 1, the table: FROM stops. Step 2, the filter: WHERE line = 2 AND date BETWEEN '2026-11-02' AND '2026-11-08'. Step 3, the groups: GROUP BY reason, with SUM(minutes) and COUNT(*) next to it. Step 4, sorting: ORDER BY SUM(minutes) DESC, from large to small.\n\nResult: changeover 410 minutes in 9 stops, material 260 minutes in 31 stops, press failure 180 minutes in 4 stops. Material has the most stops, changeover the most minutes: both true, and you must know which question you are asking."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What the data analyst says: “It’s in the WHERE: unplanned stops only. That’s why you’re missing the changeovers in that report.”",
      "recall": [
        {
          "q": "A report on stops is missing all the short ones. An analyst shows you the query, the question the report puts to the database. In which part do you look for the reason those rows are left out?",
          "options": [
            "SELECT reason, minutes",
            "FROM stops",
            "GROUP BY reason",
            "WHERE type = long"
          ],
          "answer": "WHERE type = long",
          "why": "WHERE is followed by a condition: here only rows with ‘long’ as their type take part, so short stops drop out. SELECT picks which columns you see, FROM which table they come from, and GROUP BY makes groups of the rows that remain."
        },
        {
          "q": "An analyst wants to know how many minutes a line stood still in total during the night shift. In the table every stop is a row with a number of minutes. Which piece of SQL does he use?",
          "options": [
            "COUNT(minutes)",
            "SUM(minutes)",
            "AVG(minutes)",
            "SELECT minutes"
          ],
          "answer": "SUM(minutes)",
          "why": "SUM adds the minutes of all rows together. COUNT counts how many rows there are, so the number of stops. AVG (average) gives the average length of a stop. With just SELECT you see the separate minutes in a list."
        },
        {
          "hint": "The link looks only at the staff number. What must be in the other table?",
          "q": "A report joins stops to the table of operators, on staff number. Every stop has that number filled in. Yet the report counts 40 minutes fewer than the stop log. Which stops are probably missing?",
          "options": [
            "The stops where the reason was not filled in",
            "The stops of a temp worker who is not in the operator table",
            "The oldest stops, because a JOIN shows at most 1,000 rows",
            "The stops of operators with several stops, because those become one row"
          ],
          "answer": "The stops of a temp worker who is not in the operator table",
          "why": "For every stop, a plain JOIN looks for the operator with the same staff number. If that person is not in the operator table, the stop drops out without a message. An empty reason does not matter: this link does not look at it. With a LEFT JOIN such stops stay, with an empty field."
        },
        {
          "q": "An analyst wants to query a whole year of stops from the production system (MES) that the line runs on. IT only gives her a copy of the database to read. What is the best reason for that?",
          "options": [
            "Privacy law forbids her to see production data",
            "A copy is more up to date than the database itself",
            "A heavy question can slow the MES while the line runs",
            "The real database is too complicated for her to read"
          ],
          "answer": "A heavy question can slow the MES while the line runs",
          "why": "A question about a whole year of stops makes the database work hard. If you do that on the system the line runs on, operators have to wait at their screens. On a copy it bothers nobody, and with read-only access an analyst cannot change anything by accident either."
        },
        {
          "q": "A report counts fewer stops than the crew saw. IT sends you the SQL query behind the report. You are startled, because you are not a programmer. What is true? Select all that apply.",
          "kind": "all",
          "options": [
            "SQL has been a standard since 1986, so many people can read it",
            "The query is the question the report asks the database",
            "You have to write SQL yourself to talk to IT about this",
            "In the query you can read which stops were counted",
            "In another database system the query can look slightly different"
          ],
          "answers": [
            "SQL has been a standard since 1986, so many people can read it",
            "The query is the question the report asks the database",
            "In the query you can read which stops were counted",
            "In another database system the query can look slightly different"
          ],
          "why": "With a query you ask the database a question, for example: how many stops did line 2 have? If you can read that question, you see whether short stops were counted. You do not have to write it yourself. The language has been agreed since 1986, but every database system has a few words of its own."
        }
      ],
      "practice": [
        {
          "q": "Reports often get their figures from a database with the language SQL. What does each of these words of that language do?",
          "kind": "match",
          "pairs": [
            [
              "SUM",
              "Adds up values"
            ],
            [
              "COUNT",
              "Counts rows"
            ],
            [
              "AVG",
              "Calculates the average"
            ],
            [
              "GROUP BY",
              "Makes groups and calculates per group"
            ]
          ],
          "why": "Say three stops lasted 5, 10 and 15 minutes. SUM then gives 30, COUNT gives 3 and AVG gives 10. With GROUP BY reason you get that result per stop reason instead of one number for everything. So the query shows you what a report counts."
        }
      ],
      "situation": {
        "scene": "At a printing company the downtime report for the offset press shows 12 hours a week. The shift leader says: “That’s wrong, we stop far more often.” The analyst who built the report is on holiday.",
        "ask": "What do you do to find out what the report counts?",
        "model": "I ask IT for the query behind the report. I look at what’s in the WHERE: only unplanned stops, only stops longer than a few minutes, or a certain period? And whether there’s a JOIN that drops stops without a machine or reason. Then I put it next to a week of the shift leader’s own stop log, and we know where the gap is.",
        "rubric": [
          "Asks for the query behind the report",
          "Checks the filters in the WHERE and the effect of a JOIN",
          "Compares with an independent count from the floor"
        ]
      },
      "sayIt": "Explain to a shift leader in 60 seconds what SELECT, WHERE and GROUP BY do, with downtime as the example.",
      "terms": [
        {
          "term": "SQL",
          "def": "Structured Query Language: the standard language for getting data out of a relational database."
        },
        {
          "term": "Query",
          "def": "One question to the database, written in SQL."
        },
        {
          "term": "WHERE clause",
          "def": "The part of a query that decides which rows count."
        },
        {
          "term": "GROUP BY",
          "def": "The part of a query that groups rows, to count or add up per group."
        },
        {
          "term": "JOIN",
          "def": "Linking two tables through a key; by default only rows with a match in both."
        }
      ]
    },
    {
      "id": "eng.itbasics.reports",
      "gist": "Two reports differ because they count something different: another definition, period, refresh moment or filter; fix one source of truth per figure.",
      "title": "Why two reports disagree",
      "pre": [
        {
          "q": "The MES (the production system) shows an OEE (the score for how well a machine is used) of 72% for yesterday, the financial controller’s Power BI report (a reporting program) 65%. What is the most common cause?",
          "options": [
            "One of the two systems simply calculates wrongly",
            "Power BI rounds percentages down",
            "The MES estimates OEE from a sample, Power BI uses the raw data",
            "They use different definitions and periods"
          ],
          "answer": "They use different definitions and periods",
          "why": "Usually both calculate correctly but measure something different: other planned time, another shift boundary, another refresh time."
        }
      ],
      "parts": [
        {
          "id": "causes",
          "title": "Four usual causes",
          "teach": [
            "Reports almost never disagree because a computer calculates wrongly. They disagree because they count something different. The four usual causes: a different definition, a different period, a different refresh time and a different filter.\n\nA definition: does a changeover count as downtime or as planned time? Does a 2-minute stop count, or only from 5? Two reports each with their own answer each give their own OEE."
          ],
          "why": [
            "Two reports do not count the same thing automatically, even when they sit on the same data. Any difference in definition, period, refresh time or filter changes what is counted."
          ],
          "simpler": [
            "Think of weather apps that show a different temperature. They do not measure at the same spot, at the same moment or with the same method. None of them calculates wrongly."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "time",
          "title": "Periods and UTC",
          "teach": [
            "Periods: many systems store time in UTC (the world standard time, an hour behind Dutch time in winter, two in summer). If one report counts the day from 00:00 to 00:00 UTC and the other from 06:00 to 06:00 local time, the start of the early shift, part of the night shift falls into another day.\n\nAround the change to summer or winter time, one night also has an hour more or less."
          ],
          "why": [
            "Whoever starts the day at a different time puts different hours in the same day. So part of a shift can belong to one day in one report and to another day in the other."
          ],
          "simpler": [
            "Think of a web shop that promises: ordered before midnight, delivered tomorrow. Midnight on which clock? Without an agreement on the clock you are sometimes in time and sometimes just too late."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "refresh",
          "title": "Refreshing and the data warehouse",
          "teach": [
            "Refresh: a data warehouse is a separate database where data from MES, ERP and other systems comes together for reporting. It is filled by ETL (extract, transform, load): a process that fetches the data, converts it and loads it, often once a night.\n\nSo the refresh time decides how old the numbers are. The MES screen shows now; the report from the data warehouse shows the state at 03:00 last night. Comparing in the afternoon means comparing two moments."
          ],
          "why": [
            "A data warehouse is a copy that is updated at set moments. Between two updates the copy stands still while the source system carries on, so the gap grows for the rest of the day."
          ],
          "simpler": [
            "Think of a morning paper and a news site. The paper shows the state from during the night, the site what is happening now. Read them side by side and they seem to contradict each other."
          ],
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "source",
          "title": "A single source of truth",
          "teach": [
            "The solution is a single source of truth: agreeing per number which system and which definition lead, and recording that in a glossary with formulas. Other reports refer to it or explain why they differ.\n\nThat is a conversation first, technology second. Production and finance must agree on what “available time” is; IT then puts it in place.",
            "What experts discuss: one central definition, or a variant per department that is named openly. Production wants OEE to see losses, finance wants utilisation to allocate costs: those may be different numbers, as long as they have different names.\n\nTypical failure: two reports both called “OEE” with different formulas. Sharp question when numbers clash: “Which period, which definition, which refresh time and which filter is in each of the two?”"
          ],
          "why": [
            "As long as each department picks its own definition, the numbers differ. Agreeing first what counts makes every report use the same basis.",
            "Differences are not always wrong, as long as the name makes clear what is measured. When numbers clash you have to compare four things side by side."
          ],
          "simpler": [
            "Think of the traffic rules. Everyone follows the same rules, so at every junction it is clear who has priority. If each driver followed rules of their own, it would clash all the time.",
            "Think of step counters from different brands. They do not count exactly the same and start at a different moment. Only when you know what each counter does can you compare the numbers."
          ],
          "example": {
            "kind": "faded",
            "text": "The MES says: line 3 made 9,800 good parts yesterday. The data-warehouse report says 9,150. What you know: the MES counts the day from 06:00 to 06:00 local time. The data warehouse counts from 00:00 to 00:00 UTC, and it is winter, so that is 01:00 to 01:00 local time. At night the line makes about 130 good parts an hour, and the ETL ran at 03:00 last night.\n\nFirst difference: the data warehouse starts 5 hours earlier and stops 5 hours earlier than the MES.",
            "ask": "Does the different day boundary explain the 650-part gap if the line ran all night, and what else would you check?",
            "reveal": "Tempting conclusion: five hours of night output is about 650 parts, exactly the gap. But the data warehouse misses 01:00 to 06:00 today, while it counts 01:00 to 06:00 of yesterday. If both nights ran equally well, those cancel out: the gap then doesn’t come from the day boundary.\n\nSo look at the other causes: did one of the nights run differently, with a breakdown or changeover? Does the data warehouse leave out rejects that were later accepted? And did corrections reach the MES after 03:00? The data warehouse only picks those up tomorrow."
          },
          "ask": [
            "r3",
            "c0"
          ]
        }
      ],
      "said": "What the controller says: “My report is the state at 03:00 last night, in UTC. Your MES screen is live, in local time. Of course they differ.”",
      "recall": [
        {
          "q": "Every night a program takes the stops from the production system (MES). It converts times and units, and then puts the result in the data warehouse, the database for reports. What is that process called?",
          "options": [
            "ETL: fetch, convert, load",
            "ELT: fetch, load, convert",
            "Backup: keeping a copy of the database",
            "Replication: copying the database live"
          ],
          "answer": "ETL: fetch, convert, load",
          "why": "ETL stands for extract, transform, load. The converting happens on the way here, before the loading. With ELT the raw data goes in first and is converted only there. A backup or a live copy does not change the data at all."
        },
        {
          "q": "The production system (MES) counts a day from 06:00 to 06:00 local time. Another report counts from 00:00 to 00:00 in UTC, the world time. What does that mean for the night shift?",
          "options": [
            "The figures are the same, because a day stays a day wherever you start it",
            "One report uses a different unit for the minutes than the other",
            "The MES leaves the night shift out of the count because it runs past midnight",
            "Part of the night shift falls on a different day in the two reports"
          ],
          "answer": "Part of the night shift falls on a different day in the two reports",
          "why": "The day starts at a different moment in each report. So part of the night shift belongs to one day in one report and to another day in the other report."
        },
        {
          "q": "In the afternoon the production system (MES) shows other quantities than a report from the data warehouse, a separate database for reporting. That database refreshes at 03:00. What is a logical explanation?",
          "options": [
            "The MES counts quantities less accurately than the data warehouse",
            "The data warehouse shows last night’s state, the MES shows now",
            "The data warehouse leaves the scrap out of the quantities",
            "The MES stores the quantities at night, the data warehouse right away"
          ],
          "answer": "The data warehouse shows last night’s state, the MES shows now",
          "why": "What was made after 03:00 is already in the MES but not yet in the data warehouse. So both are right, each for its own moment. If you want to compare them, take yesterday’s figures: those are in both."
        },
        {
          "q": "Production reports a machine score (OEE) of 78%, finance reports 64%. Each uses its own formula, and every meeting is about which figure is right. What is the best fix?",
          "options": [
            "Use the finance figure from now on and drop the production one",
            "One leading definition per number; variants get a different name",
            "Scrap both reports and let people analyse the raw data themselves",
            "Build a second data warehouse so both departments have their own"
          ],
          "answer": "One leading definition per number; variants get a different name",
          "why": "Both formulas can be sound, but under one name every meeting is about which figure is right. So agree what OEE means and give the other calculation a name of its own. If you drop the production figure, the crew loses sight of its losses. A second data warehouse leaves the two meanings side by side."
        },
        {
          "q": "Two reports give the same machine a different score over the same week. You find out how that happens. What are likely explanations? Select all that apply.",
          "kind": "all",
          "options": [
            "The computer added up wrongly in one report",
            "The reports call different things downtime",
            "One week holds more hours than the other",
            "In one report the short stops are filtered out",
            "The reports were refreshed at different times"
          ],
          "answers": [
            "The reports call different things downtime",
            "In one report the short stops are filtered out",
            "The reports were refreshed at different times"
          ],
          "why": "Reports usually differ because they count something different: another definition, another filter, another refresh time or another period. The period is the same here, so it explains nothing. And a computer rarely calculates wrongly."
        }
      ],
      "practice": [
        {
          "q": "An analyst explains how a production report gets its figures. What is each of these?",
          "kind": "match",
          "pairs": [
            [
              "ETL",
              "Fetching, converting and loading data"
            ],
            [
              "Data warehouse",
              "A separate database where data from several systems comes together"
            ],
            [
              "UTC",
              "The world standard time"
            ],
            [
              "Single source of truth",
              "Agreeing per number which system and definition lead"
            ]
          ],
          "why": "A report rarely takes its figures straight from the plant. ETL carries them from the source systems to the data warehouse. Systems often store times in UTC, so without converting them a stop lands an hour or more off. And the source of truth prevents arguments when two systems give different figures."
        }
      ],
      "situation": {
        "scene": "In the monthly meeting at a tyre plant the production manager (OEE 78%) and the controller (OEE 64%) clash. They both look at you, the Lean consultant.",
        "ask": "How do you take the heat out of it, and what do you propose?",
        "model": "I think you both calculate correctly but measure something different. Let’s put four things side by side: which period, which definition of planned time, which refresh time and which filters. I expect the gap is mostly in planned time: do changeovers and meetings count or not? Then we agree one leading OEE for this meeting, and give the other variant a different name.",
        "rubric": [
          "Removes the blame: both calculate correctly, they measure differently",
          "Walks through period, definition, refresh time and filters",
          "Proposes one leading definition, with another name for the variant"
        ]
      },
      "sayIt": "Explain to a management team in 60 seconds why two reports give a different OEE and how you fix it.",
      "terms": [
        {
          "term": "Data warehouse",
          "def": "Separate database where data from several systems comes together for reporting."
        },
        {
          "term": "ETL",
          "def": "Extract, transform, load: fetching, converting and loading data into a data warehouse."
        },
        {
          "term": "Refresh time",
          "def": "The moment a report or data warehouse last received new data."
        },
        {
          "term": "UTC",
          "def": "The world standard time; in the Netherlands it is an hour later in winter, two hours in summer."
        },
        {
          "term": "Single source of truth",
          "def": "Agreement per number on which system and which definition lead."
        }
      ]
    },
    {
      "id": "eng.itbasics.datamodel",
      "gist": "Joining two tables with many rows per key counts twice (fan-out), and NULL is unknown, not zero; compare row counts before and after the join.",
      "title": "Double counting, empty fields and the data model",
      "pre": [
        {
          "q": "Three operators worked on an order, and there were 4 stops. An analyst puts both in one table, linked only by the order number. The database makes a row for every combination. He adds up the downtime minutes. What happens?",
          "options": [
            "The minutes are right, because there really were 4 stops",
            "The stops drop out, because no operator belongs to them",
            "The minutes come out three times as high as they are",
            "The database gives an error, because 3 and 4 differ"
          ],
          "answer": "The minutes come out three times as high as they are",
          "why": "The database does not know which operator belongs to which stop, so it puts each stop next to all three operators: 12 rows instead of 4. Add up the minutes and you count them three times. There is no error message, because to the database this is an ordinary request."
        }
      ],
      "parts": [
        {
          "id": "fanout",
          "title": "Fan-out: counting twice",
          "model": { "id": "eng.itbasics.datamodel.fanout", "after": 0 },
          "teach": [
            "Fan-out is the double counting you get when you join two “many” tables through the same key. An order with 3 operators and 4 stops gives 12 rows after the join: each stop appears 3 times. Add up the minutes and they are tripled.\n\nThe result looks believable and gives no error. You only see it when you compare the number of rows before and after the join."
          ],
          "why": [
            "A join combines every row on the left with every matching row on the right. If there are several on the right, the left row is repeated and a sum counts that row several times."
          ],
          "simpler": [
            "Think of the gift list at a birthday party. If you write down the gifts again for each guest, the list looks far longer than the number of gifts. Count it all and you overcount."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "null",
          "title": "NULL means unknown",
          "teach": [
            "NULL in a database means: unknown, not filled in. It is not zero. A stop without a reason has NULL in the reason column; a stop of 0 minutes has the number 0.\n\nFunctions treat it differently. COUNT(reason) skips NULL, COUNT(*) counts every row. AVG(minutes) averages without the NULL rows. If 30% of stops have no duration, the average is only right for the 70% that were filled in."
          ],
          "why": [
            "An empty field says nothing about the value, while a zero is a value. Functions that make averages or counts have to choose what to do with the empty fields."
          ],
          "simpler": [
            "Think of a tax form. An empty box is something else than writing a zero. An empty box says nothing, a zero says the amount is zero. A calculator has to know the difference."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "star",
          "title": "The star schema",
          "model": { "id": "eng.itbasics.datamodel.star", "after": 0 },
          "teach": [
            "For reporting, analysts often build a star schema: in the middle a fact table with the events and numbers, such as each stop with its minutes, and around it dimension tables with the descriptions, such as machine, item, date and shift.\n\nThat makes reports fast and prevents fan-out, provided each dimension has only one row per key. Power BI (a reporting program) and most reporting tools work best with such a model."
          ],
          "why": [
            "The fact table keeps what happened, the dimension tables describe it. Because each description sits in its own table with one row per key, a join cannot multiply the facts."
          ],
          "simpler": [
            "Think of a pinboard with the appointments in the middle and cards around it explaining who or what is involved. The appointments stay short, and the explanation sits neatly on a card."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "owner",
          "title": "The data owner",
          "teach": [
            "Technology doesn’t solve everything. Data quality depends on who enters and maintains the data. A data owner is the person or department that decides what a piece of data means and makes sure it is right: production for stop reasons, maintenance for machine master data, planning for cycle times.\n\nWithout an owner IT patches symptoms in the report while the cause is on the floor: a reason code nobody understands, a field operators skip."
          ],
          "why": [
            "Only whoever creates and uses the data knows what a code means and when it is right. Improving a report does not change what is filled in on the floor."
          ],
          "simpler": [
            "Think of a broken street lamp. The municipality is the owner and decides whether it is fixed. A passer-by who replaces the bulb does not solve the problem for the whole street."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "practice",
          "title": "Source or report cleaning",
          "teach": [
            "What experts discuss: cleaning data in the report, or at the source. Cleaning in the report is fast, but every new report has to do it again. At the source is slower, but afterwards it is right everywhere.\n\nTypical failure: a dashboard with a nice average while half the fields are empty. Sharp question: “What percentage of stops has a reason and a duration, and how many rows did we have before and after the join?”"
          ],
          "why": [
            "Cleaning in the report repairs only that report. At the source you improve the data once, and every report afterwards uses the better version."
          ],
          "simpler": [
            "Think of a scale that shows too much. Adjust the scale itself and every weighing afterwards is right. Write a correction next to each weight and you have to do it again for every new weighing."
          ],
          "example": {
            "kind": "faded",
            "text": "A report shows 1,260 minutes of downtime on line 5 in week 44. The MES stop log says 420 minutes in 18 stops. The analyst joined the stop table to the table of assigned operators, through the order number. In week 44 line 5 ran every order with 3 operators.\n\nRatio: the report shows three times as much as the stop log.",
            "ask": "What happened, how do you recognise it, and how do you fix it?",
            "reveal": "Fan-out: each stop was joined to each of the 3 operators, so each stop counts 3 times. You recognise it from the row count: 18 stops became 54 rows.\n\nFix: first add up the minutes per order and only then join to the operators, or don’t join the operators at all if this question doesn’t need them. In a star schema, stops and staffing would be two separate fact tables, each with its own count."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "What the data analyst says: “Your number is exactly three times too high. That’s fan-out: you tied stops and operators together through the order.”",
      "recall": [
        {
          "q": "An analyst joins stops and operators to orders. There is no error message, but for some orders the downtime minutes are now twice as high as in the production system (MES), for others three times. What do you check first?",
          "options": [
            "Whether the join has added extra rows",
            "Whether the MES contains duplicate stops",
            "Whether some stops have no duration filled in",
            "Whether hours and minutes were mixed up"
          ],
          "answer": "Whether the join has added extra rows",
          "why": "If an order has two operators, each stop ends up in the table twice; with three operators, three times. So count the rows before and after the join. Duplicate stops in the MES would already count there too. A mistake with hours gives the same factor each time, and an empty duration lowers the total."
        },
        {
          "q": "In some rows the column with downtime minutes holds NULL. How do you read that, before you calculate an average?",
          "options": [
            "The stop lasted 0 minutes",
            "The stop was deleted from the system later",
            "The duration equals that of the previous stop",
            "The duration is unknown or not filled in"
          ],
          "answer": "The duration is unknown or not filled in",
          "why": "NULL means nothing was filled in; 0 is a number that was filled in. An average skips the empty rows. If the long stops are the ones often left empty, the average stop looks shorter than it is. So first count how many rows are empty."
        },
        {
          "q": "For reporting, an analyst arranges machine data in a star schema: one fact table in the middle and other tables around it. What goes into that fact table?",
          "options": [
            "The events with their numbers, such as stops with minutes",
            "The descriptions, such as the machine name, its type and the hall it stands in",
            "The report’s users and their rights and passwords",
            "The definitions and formulas of the indicators in the report"
          ],
          "answer": "The events with their numbers, such as stops with minutes",
          "why": "The fact table grows with every event: another stop, with its minutes and the machine number. The name, type and hall of the machine rarely change and are stored once in a table around it. That way you add up the facts per machine, hall or day without repeating everything."
        },
        {
          "q": "When the line stops, operators pick a reason from a list in the production system (MES). The list is messy: it holds both ‘fault’ and ‘breakdown’. Who should decide which reasons exist and what they mean?",
          "options": [
            "The IT department, because it runs the MES and can change the list",
            "The supplier of the MES, because it knows the lists of other customers",
            "Someone from production who is responsible for this data",
            "The analyst, because they have to build a report from the reasons"
          ],
          "answer": "Someone from production who is responsible for this data",
          "why": "Production knows what happens at a stop and steers by the figures, so the choice belongs there. Whoever carries that responsibility is called the data owner. IT can make the change in the system, but cannot judge whether ‘fault’ and ‘breakdown’ are the same thing on the floor."
        },
        {
          "q": "You make a report on downtime from two tables. For half of the stops the duration is empty, and there are wrong machine names. What do you do? Select all that apply.",
          "kind": "all",
          "options": [
            "Have the errors repaired in the source system, for every report after this",
            "Correct the errors in your report, then the next one is right too",
            "State next to the average that half is empty",
            "Not count the rows, because there was no error message",
            "Choose yourself what a field means, without the owner"
          ],
          "answers": [
            "Have the errors repaired in the source system, for every report after this",
            "State next to the average that half is empty"
          ],
          "why": "What you put right in one report is wrong again in the next. An average over half-empty fields misleads if you do not say so. When you join tables, rows can count double without an error message, so count them. And the owner of the data decides what a field means."
        }
      ],
      "practice": [
        {
          "q": "A table of machine stops has the columns reason and minutes. If a field has not been filled in, it says NULL. COUNT counts, AVG gives an average. Match each item with what holds for it.",
          "kind": "match",
          "pairs": [
            [
              "COUNT(reason)",
              "Counts the rows that have a reason"
            ],
            [
              "COUNT(*)",
              "Counts every row, the empty ones too"
            ],
            [
              "AVG(minutes)",
              "Divides the sum by the number of filled-in minutes"
            ],
            [
              "A stop of 0 minutes",
              "Is filled in with the number 0, so not NULL"
            ]
          ],
          "why": "Say three stops have 10 minutes, 20 minutes and NULL. COUNT(*) counts three rows. AVG(minutes) only looks at the two that are filled in and gives 15. Had it said 0 instead of NULL, that stop would have counted and the result would be 10. So an empty field changes your average without anyone noticing."
        }
      ],
      "situation": {
        "scene": "At a window-frame maker an analyst presents a new Power BI dashboard: downtime per line, per week, with a nicely falling trend. You know from the floor that operators often skip the reason and duration when it’s busy.",
        "ask": "Which questions do you ask before the dashboard goes to the management meeting?",
        "model": "What percentage of stops has a reason and a duration, per week? If that share is falling, downtime may only be falling on paper. How many rows do we have before and after the joins, to rule out double counting? And who in production owns the stop registration, so we tackle the cause at the source instead of in the dashboard?",
        "rubric": [
          "Asks for the share of filled-in fields per week",
          "Checks for fan-out with rows before and after joining",
          "Looks for a data owner to fix it at the source"
        ]
      },
      "sayIt": "Explain to an analyst in 60 seconds what fan-out and NULL are, and why they can make a dashboard lie.",
      "terms": [
        {
          "term": "Fan-out",
          "def": "Double counting because two many-tables are joined through the same key."
        },
        {
          "term": "NULL",
          "def": "Unknown or not filled in, in a database; not the same as zero."
        },
        {
          "term": "Star schema",
          "def": "Reporting model with a fact table in the middle and dimension tables around it."
        },
        {
          "term": "Fact table",
          "def": "Table with the events and their numbers, such as stops with minutes."
        },
        {
          "term": "Dimension table",
          "def": "Table with descriptions, such as machine, item, date or shift."
        },
        {
          "term": "Data owner",
          "def": "Person or department that decides what a piece of data means and makes sure it is right."
        }
      ]
    },
    {
      "id": "eng.itbasics.clientserver",
      "gist": "The client sends a request and the server does the work; if the server goes down, every client stops working.",
      "title": "Client, server and the layers of an application",
      "pre": [
        {
          "q": "The terminals along the line suddenly all say “No connection”. The terminals themselves are on and respond, and the machines keep running. Where is the problem most likely?",
          "options": [
            "In the server, or in the network leading to it",
            "In the terminals, which are missing an update",
            "In the controller of one of the machines",
            "In the password of the operators"
          ],
          "answer": "In the server, or in the network leading to it",
          "why": "A terminal is a window: the real work happens on one server. If that cannot be reached, all terminals notice at the same moment. An old terminal or a wrong password usually affects one. And with a broken controller a machine would stand still."
        }
      ],
      "parts": [
        {
          "id": "client",
          "title": "Client and server",
          "teach": [
            "Almost all business software works on the client-server model. The client is the program or device the user works with: a browser, a terminal at the line, an app on a tablet. The client sends a request; the server does the work and sends an answer back.\n\nIf the server drops out, none of the clients work any more, even though they are still switched on. That is why a single MES server (the server of the production system) is a weak spot for the whole plant."
          ],
          "why": [
            "The client shows and asks, the server calculates and stores. If the server drops out, the client has nothing to wait for, even though the screen is still on."
          ],
          "simpler": [
            "Think of a remote control and a television. The remote only sends commands, the television does the work. If the television is off, the remote does not help, however full the battery is."
          ],
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "web",
          "title": "Web application or thick client",
          "teach": [
            "A web application is software you use through the browser: you install nothing on the PC, you open an address. Most modern MES and quality systems work like that. Advantage: an update on the server reaches everyone at once. Drawback: without a connection to the server you can do nothing.\n\nOlder systems have a “thick” client: a program that has to be installed on every PC, and replaced on every PC with every update."
          ],
          "why": [
            "With a web application the software sits on the server, so an update is needed in that place only. A thick client sits on each PC, so each PC has to be updated."
          ],
          "simpler": [
            "Think of a dictionary on a shelf and an online dictionary. The online dictionary is updated at the source and everybody sees it right away. The book on the shelf has to be replaced each time, but it does work without internet."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "layers",
          "title": "The layers of an application",
          "teach": [
            "An application usually consists of layers. The presentation layer is what the user sees: screens and buttons. The application layer holds the rules: “an order may only start once the material has been scanned”. The database layer stores the data.\n\nThose layers often run on different servers. So a slow screen can be down to the network, to the application server that runs the rules, or to a database waiting on a heavy query."
          ],
          "why": [
            "Each layer does a task of its own: showing, applying rules, storing. They often run on other servers, so a slow response can arise at any layer or in the network between them."
          ],
          "simpler": [
            "Think of a stage play. The stage is what the audience sees, the director watches over how the play runs and the storeroom keeps the props. Delay can arise in any of those places."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "account",
          "title": "Accounts and rights",
          "teach": [
            "Every user logs in with a user account: a name and password, often tied to the central company account (Active Directory or Microsoft Entra ID). Rights hang off the account: an operator may report, a shift leader may correct, an administrator may change settings.\n\nOn the floor you often see a shared account, such as “line2” with the password on a sticker. Then nobody knows who did what any more, and that hurts quality and security."
          ],
          "why": [
            "A personal account ties every action to a person, and the rights decide what that person may do. With a shared account that link disappears, and so does traceability."
          ],
          "simpler": [
            "Think of a key card for an office building. Each card belongs to a person and opens only the doors that person may enter. If staff share a card, nobody knows who came in."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "practice",
          "title": "Where is the delay?",
          "model": { "id": "eng.itbasics.clientserver.practice", "after": 0 },
          "teach": [
            "What experts discuss: thick client or web application on the floor. The web application is easier to manage, but a thick client can sometimes keep working locally when the network stutters.\n\nTypical failure: complaints that “the system is slow” without knowing which layer. Sharp question for IT: “Is it slow in the screen, on the application server or in the database, and do you have measurements of that?”"
          ],
          "why": [
            "A complaint that the system is slow does not yet say which layer is the cause. Only measuring where the time goes shows where to look for the solution."
          ],
          "simpler": [
            "Think of a slow queue at a supermarket checkout. It may be the scanner, the cashier or the card terminal. Only when you measure where the time goes do you know what to fix."
          ],
          "example": {
            "kind": "worked",
            "text": "An operator scans a material slip on the terminal. What happens?\n\nStep 1, presentation layer: the browser on the terminal sends the scanned code to the MES server. Step 2, application layer: the server checks the rule “does this material fit the order on this line?” Step 3, database layer: the server looks up order and material in the database and records the scan. Step 4: the answer “OK, order started” goes back to the screen.\n\nIf it takes 8 seconds instead of 1, any of those steps can be the cause."
          },
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "What IT says: “The screen is fast, the application server too; the delay is in the database, which is waiting on a report someone is running on the same server.”",
      "recall": [
        {
          hint: 'Think of a restaurant: the guest asks, the kitchen makes. Who is the guest here, and what happens with what comes back?',
          "q": "An operator reports an order on the screen at the line. That screen is the client; somewhere else stands the server where all reports come in. What does the client do?",
          "options": [
            "It keeps the reports of the whole plant in one place",
            "It asks the server something and shows the answer",
            "It divides the reports over several servers",
            "It makes a backup of the server at night"
          ],
          "answer": "It asks the server something and shows the answer",
          "why": "The client is the window: it passes on what the operator reports and shows what comes back. The server processes and keeps everything. That is why you can simply swap a broken screen, while a broken server affects every line."
        },
        {
          "q": "Software is often built in layers, each with a task of its own. In which layer does the rule “an order may only start once the material has been scanned” sit?",
          "options": [
            "The presentation layer, which holds the screens and buttons",
            "The database layer, where the data is stored",
            "The network layer, which carries the messages back and forth",
            "The application layer, where the program decides what is allowed"
          ],
          "answer": "The application layer, where the program decides what is allowed",
          "why": "The rule is a decision: first check whether the material was scanned, only then start. That belongs in the application layer. If the rule sat only in the screen, it would not hold for another screen or an interface that starts the same order."
        },
        {
          "q": "The only server of the production system (MES) has failed. The line terminals still light up, but nothing gets through. A manager says: hand out the spare tablets, they are charged and open the same MES in their browser. Will that get reporting going?",
          "options": [
            "Yes: a charged tablet holds a copy of the MES, so it can take in reports without help",
            "Yes: the old terminals are stuck on a dead link, and a fresh device starts clean",
            "No: reports are kept on the old terminals, so a spare tablet would start empty",
            "No: a spare tablet also has to ask that server, and nothing is there to answer it"
          ],
          "answer": "No: a spare tablet also has to ask that server, and nothing is there to answer it",
          "hint": "Ask what a tablet does with a report once you tap OK.",
          "why": "A tablet is a client: it sends a request and the server does the work. With the only server down, no client gets an answer, however full its battery is."
        },
        {
          "q": "On line 2 all operators log in with the same account “line2”. What is the main problem?",
          "options": [
            "The account fills up faster with reports",
            "The system gets noticeably slower at busy moments",
            "Nobody can trace who reported or corrected what",
            "The password expires sooner and then the line stops"
          ],
          "answer": "Nobody can trace who reported or corrected what",
          "why": "If there is a wrong report in the system, all you see is ‘line2’. You cannot ask anyone what happened, and someone who leaves keeps access as long as the password stays the same. With an account per person you know who did what."
        },
        {
          "q": "A factory has 40 PCs. The old program sat on each PC itself (a thick client). You use the new program in the browser. What is true? Select all that apply.",
          "kind": "all",
          "options": [
            "For the new program you need not install anything on the PC",
            "For the old program one update on the server was enough",
            "Update the new program on the server, and everyone has it at once",
            "If the server fails, the new program simply keeps working",
            "An update of the old program had to be done on 40 PCs"
          ],
          "answers": [
            "For the new program you need not install anything on the PC",
            "Update the new program on the server, and everyone has it at once",
            "An update of the old program had to be done on 40 PCs"
          ],
          "why": "The new program is a web application: it sits on the server and your browser is the window onto it. So you update it in one place. There is a price: without a connection to the server you can do nothing."
        },
        {
          "q": "Operators complain that the system is slow all day. What do you ask IT first?",
          "options": [
            "Whether the operators can get a newer terminal with a faster processor",
            "Whether it is slow in the screen, on the application server or in the database",
            "Whether the server can be replaced by a pricier one with more memory",
            "Whether the operators can change their password and log in again"
          ],
          "answer": "Whether it is slow in the screen, on the application server or in the database",
          "why": "A click goes from the screen to the application server, then to the database and back again. The delay can sit in any of those three. If you buy a faster PC while the database is the problem, it stays just as slow. IT can measure where the time goes; then you know what to improve."
        }
      ],
      "practice": [
        {
          "q": "You log in to a company program that is built in layers. What does each part hold or do?",
          "kind": "match",
          "pairs": [
            [
              "Presentation layer",
              "Screens and buttons"
            ],
            [
              "Application layer",
              "The rules of the business"
            ],
            [
              "Database layer",
              "The stored data"
            ],
            [
              "User account",
              "Name and password, with rights attached"
            ]
          ],
          "why": "The layers follow what you do: you click a button (presentation), the program checks whether that is allowed (application) and records it (database). Your account stands beside them: it tells the program who you are, so it knows which rights you have."
        }
      ],
      "situation": {
        "scene": "At a packaging-film plant operators complain that the MES is “slow all day”. The IT manager says: “It works fine for us in the office.”",
        "ask": "How do you help IT and production find the problem?",
        "model": "Let’s first pin down what is slow: which screen, which action, at what time of day and on which terminals? Then IT can measure where the time goes: in the network to the hall, on the application server or in the database. I’m curious whether it coincides with heavy reports on the same database. Shall we note the times of a few fixed actions for a week?",
        "rubric": [
          "Makes “slow” specific: which screen, which action, when",
          "Has IT measure which layer the time goes into",
          "Proposes a simple measurement"
        ]
      },
      "sayIt": "Explain to an operator in 60 seconds what happens between the scan and the “OK” on the screen.",
      "terms": [
        {
          "term": "Client",
          "def": "Program or device the user works with; sends requests to a server."
        },
        {
          "term": "Web application",
          "def": "Software you use through the browser, without installing it on the PC."
        },
        {
          "term": "Presentation layer",
          "def": "The part of an application the user sees: screens and buttons."
        },
        {
          "term": "Application layer",
          "def": "The part of an application with the business rules."
        },
        {
          "term": "Database layer",
          "def": "The part of an application that stores the data."
        },
        {
          "term": "User account",
          "def": "Name and password of one person, with the rights that go with their role."
        }
      ]
    },
    {
      "id": "eng.itbasics.api",
      "gist": "An API is the agreed way programs talk to each other; a status code says how it went, and 4xx usually lies with the sender.",
      "title": "APIs and interfaces",
      "pre": [
        {
          "q": "Every morning the ERP (the business system) must send the production orders to the MES (the production system). How does that usually happen in a modern plant?",
          "options": [
            "A planner retypes them from the ERP in the morning",
            "Through an Excel list of production orders that the shift leader loads into the MES",
            "Through a list of production orders that the shift leader prints and enters in the MES",
            "Through an automatic interface between ERP and MES"
          ],
          "answer": "Through an automatic interface between ERP and MES",
          "why": "Retyping or loading a list takes time each day, and one typing error sets the line to the wrong work. An interface passes the orders on by itself. That usually goes through an API: a fixed agreement on how programs ask each other for something."
        }
      ],
      "parts": [
        {
          "id": "api",
          "title": "What an API is",
          "teach": [
            "An API (application programming interface) is the agreed way one program talks to another: which questions you may ask, in what form, and what you get back. Compare it with a counter at the town hall: you don’t need to know how it works behind the counter, as long as you fill in the form correctly.\n\nAn interface, in plant talk, is the working connection between two systems, for example ERP and MES, built on their APIs."
          ],
          "why": [
            "Two programs can only cooperate if both know which questions are allowed and what the answer looks like. The API fixes that, so the inside of the other system does not need to be known."
          ],
          "simpler": [
            "Think of a USB port. The shape of the plug and the agreements about power and data are fixed. Any device that follows them fits, without you knowing how the computer works inside."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "rest",
          "title": "REST, HTTP and JSON",
          "teach": [
            "The most common style is REST: one side sends a request over the web protocol HTTP, to an address such as https://mes.plant.local/api/orders, and gets an answer back. GET asks for something, POST sends something new.\n\nThe content is usually JSON: readable text with names and values, such as { \"order\": \"50021\", \"quantity\": 1200 }. Anyone who can read a JSON message sees straight away which data goes over the interface."
          ],
          "why": [
            "A request over HTTP has an address and a type of action, and the answer comes back as readable text. Because everybody knows that format, systems from different suppliers can understand each other."
          ],
          "simpler": [
            "Think of a smart speaker. You ask a question in a fixed form and get an answer in plain words. Whoever reads the question and the answer sees straight away what it is about."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "status",
          "title": "Status codes",
          "teach": [
            "Every answer carries a status code: a number that says how it went. 200 means success. 400 means the request was wrong, for example a missing field. 401 means: not logged in or no valid key. 404: not found. 500: an error on the server’s side.\n\nThe status code tells you at once whose problem it is: a 4xx code (anything from 400 to 499) usually lies with the sender, a 5xx code with the receiver."
          ],
          "why": [
            "The first digit of a status code says on which side it went wrong. With 4xx the request was wrong, with 5xx the receiver could not carry it out, so you know at once who has to look."
          ],
          "simpler": [
            "Think of a cash machine. Type a wrong PIN and the mistake is yours. If the screen says ‘out of order’, it is the bank’s problem. A message like that tells you straight away whose problem it is."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "pattern",
          "title": "What goes back and forth",
          "teach": [
            "In a plant you see a fixed pattern. ERP to MES: production orders, bills of materials, routings. MES to ERP: completion reports, material used, rejects. That back-and-forth decides whether stock and cost price in the ERP are right.\n\nBetween many systems there is often middleware: software that receives, translates and forwards messages between systems, so that not every system needs a separate link to every other. Well-known names are SAP Integration Suite, MuleSoft and Boomi."
          ],
          "why": [
            "The ERP knows what was planned, the MES what really happened. Both directions are needed for stock and cost price to be right. Middleware translates, so not every pair of systems needs a connection of its own."
          ],
          "simpler": [
            "Think of an interpreter at a meeting with guests from different countries. Everybody talks to the interpreter instead of to each guest separately. When a guest joins, they simply talk to the interpreter too."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "practice",
          "title": "Real-time, batch and ownership",
          "teach": [
            "What experts discuss: real-time interfaces or batches. Real-time is every message straight away; batch is, for example, one file an hour with all reports. Real-time gives current stock, but every outage is felt at once; batch is simpler, but the ERP is always behind.\n\nTypical failure: nobody owns the interface. Sharp question: “Who notices when the interface between MES and ERP rejects a message, and how fast?”"
          ],
          "why": [
            "Real-time gives current numbers, but every failure passes straight through. Batch is calmer, but lags behind. Without an owner nobody sees a rejected message, and the error grows unnoticed."
          ],
          "simpler": [
            "Think of a live broadcast and a recording. With live you see everything immediately, but a glitch is visible immediately. A recording is calmer, but you watch something from earlier."
          ],
          "example": {
            "kind": "worked",
            "text": "The MES reports an order complete to the ERP.\n\nStep 1: the MES sends a POST to the ERP’s API, with JSON: order 50021, 1,180 good, 20 rejects, operator 4412. Step 2: the ERP checks that the order exists and is open. Step 3: the ERP books the 1,180 parts into stock, books off the material used and answers with status code 200. Step 4: if the MES gets a 400 back, with the text “order closed”, it puts the message on a list of errors and someone has to sort it out.\n\nWho looks at that list? If the answer is “nobody”, in a month the stock is no longer right."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What the integration specialist says: “The MES call gets a 400 back: the ERP thinks the order is closed. That’s not a bug in the interface, that’s a process.”",
      "recall": [
        {
          "q": "A supplier says: “Our program has an API, so your ERP (business system) can fetch data from it by itself.” What is an API?",
          "options": [
            "A database in which the ERP stores its data",
            "A screen on which people type in data",
            "A fixed way for programs to ask each other things",
            "A safeguard that keeps viruses out of programs"
          ],
          "answer": "A fixed way for programs to ask each other things",
          "why": "An API works like a service desk: it is fixed which questions another program may ask, in what form, and what it gets back. So no person has to sit in between retyping data. The program behind it may change, as long as the desk stays the same."
        },
        {
          "q": "A reporting program automatically requests data from another system. Instead of data it gets the answer ‘401 Unauthorized’. The whole web uses fixed codes like that. What is probably the problem?",
          "options": [
            "The program is not logged in or uses an invalid key",
            "The other system has crashed and must be restarted",
            "The address the program asks for does not exist",
            "Nothing is wrong: the request was received and processed"
          ],
          "answer": "The program is not logged in or uses an invalid key",
          "why": "401 means the other system does not know who is asking. So look at the program’s password or key. The system itself still works, because it answered. A crash often shows as 500, a wrong address as 404, and 200 means success. 401 is the counter saying: ID first, please."
        },
        {
          "q": "An order is finished on the line. The production system (MES) reports that to the business system (ERP), which keeps track of stock and purchasing. Which data goes along?",
          "options": [
            "What the line must make, with the bill of materials",
            "What the sensors of the line measured per second",
            "What the operators earned on the order",
            "What was made, used up and rejected"
          ],
          "answer": "What was made, used up and rejected",
          "why": "With this data the ERP can update the stock and order material in time. What has to be made, with the bill of materials, goes the other way: from ERP to MES. The sensor values per second stay at the machine, because purchasing has no use for them."
        },
        {
          "q": "Six systems must exchange data. You can link each pair directly, or use a program in between (middleware). Why are fewer interfaces needed with middleware?",
          "options": [
            "The middleware makes the messages shorter, so fewer connections are needed",
            "The systems share a database, so they do not need to send anything to each other",
            "The middleware stores the data, so the systems no longer send messages",
            "Each system links only to the middleware, not to every other system separately"
          ],
          "answer": "Each system links only to the middleware, not to every other system separately",
          "why": "With middleware each system has one interface, to the middleware. A new system then costs one interface instead of one per existing system."
        },
        {
          "q": "A reporting program sends this request over the web: GET https://mes.fabriek.local/api/orders/50021. The production system answers: { \"order\": \"50021\", \"quantity\": 1200 }. What can you read from this? Select all that apply.",
          "kind": "all",
          "options": [
            "With GET the program asks for something",
            "The request changes the quantity to 1200",
            "Order 50021 is for 1200 pieces",
            "The request goes to an address, just as with a web page",
            "The answer is encrypted, which is why it has brackets"
          ],
          "answers": [
            "With GET the program asks for something",
            "Order 50021 is for 1200 pieces",
            "The request goes to an address, just as with a web page"
          ],
          "why": "GET asks for something and changes nothing; with POST you send something new. The answer is JSON: readable text with a name and a value each time, between brackets. If you can read that, you see for yourself which data go back and forth between two systems."
        }
      ],
      "practice": [
        {
          "q": "A system that sends a request over the web gets a status code back. What does each code mean?",
          "kind": "match",
          "pairs": [
            [
              "200",
              "Success"
            ],
            [
              "400",
              "The request was wrong, for example because of a missing field"
            ],
            [
              "A code that starts with a 4",
              "The fault usually lies with the sender"
            ],
            [
              "A code that starts with a 5",
              "The fault usually lies with the receiver"
            ]
          ],
          "why": "The first digit tells you whom to turn to. With a 4 the sender has something to fix, such as an empty field or a wrong address (400 is one of these). With a 5 it went wrong in the system that answers, so you call its administrator. 200 means it worked."
        }
      ],
      "situation": {
        "scene": "At a pump manufacturer the stock in the ERP keeps disagreeing with what is in the warehouse. The MES reports completions through an interface. Nobody knows exactly who runs that interface.",
        "ask": "What do you find out, and what do you propose?",
        "model": "First: are messages being rejected, and where do they end up? I ask IT for the interface’s error list over the last month: how many, which status codes and which reasons, such as closed orders. Then we see whether the cause is in the process or in the technology. And we appoint an owner who checks the error list daily, with an agreement on how fast errors get fixed.",
        "rubric": [
          "Asks about rejected messages and their status codes",
          "Looks at whether the cause is process or technology",
          "Appoints an owner with a fixed check"
        ]
      },
      "sayIt": "Explain to a planner in 60 seconds what an API and an interface are, with the orders from ERP to MES as the example.",
      "terms": [
        {
          "term": "API",
          "def": "Application programming interface: the agreed way programs talk to each other."
        },
        {
          "term": "Interface",
          "def": "The working connection between two systems, such as ERP and MES."
        },
        {
          "term": "REST",
          "def": "Common API style: requests over HTTP to an address, with GET to ask and POST to send."
        },
        {
          "term": "JSON",
          "def": "Readable text format with names and values, the usual content of API messages."
        },
        {
          "term": "Status code",
          "def": "Number in an answer that says how it went, such as 200 success or 500 server error."
        },
        {
          "term": "Middleware",
          "def": "Software that receives, translates and forwards messages between systems."
        }
      ]
    },
    {
      "id": "eng.itbasics.integration",
      "gist": "An asynchronous interface with a queue lets the MES keep working, idempotent processing makes a retry safe, and the error queue shows what fails.",
      "title": "Interfaces that break",
      "pre": [
        {
          "q": "The MES (the production system) sends a completion report to the ERP (the business system). The ERP processes it, but the answer is lost in a network glitch. The MES tries again. What can happen?",
          "options": [
            "The report is booked twice and the stock is too high",
            "Nothing, because the ERP spots a duplicate report by itself",
            "The order is closed automatically and can no longer be changed",
            "The MES stops working until someone restarts it"
          ],
          "answer": "The report is booked twice and the stock is too high",
          "why": "Without protection against duplicate messages the ERP books the second attempt as a new report."
        }
      ],
      "parts": [
        {
          "id": "queue",
          "title": "Synchronous, asynchronous and queue",
          "model": { "id": "eng.itbasics.integration.queue", "after": 0 },
          "teach": [
            "A synchronous interface waits for an answer: the MES sends a report and waits until the ERP says “done”. Simple, but if the ERP is slow or down, the MES waits too, and sometimes so does the operator.\n\nAn asynchronous interface doesn’t wait: the MES puts the message in a queue, an in-between store where messages wait in order, and carries on. The receiver picks up the messages when it can. If the ERP is down for an hour, the messages still go through afterwards."
          ],
          "why": [
            "With a synchronous interface the sender depends on the pace of the receiver. A queue decouples the two: the sender drops off the message and carries on."
          ],
          "simpler": [
            "Think of a doorbell and a letterbox. With a doorbell the other person has to open the door, or you stand waiting. In a letterbox you leave your message and walk on, and the other person reads it later."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "retry",
          "title": "Retry and idempotent",
          "teach": [
            "Networks glitch. That is why interfaces resend a failed message (retry). That is dangerous if the first message did arrive and only the answer was lost: then the ERP books the report twice.\n\nThe solution is idempotent processing: processing the same message twice gives the same result as once. Usually each message gets a unique number, and the ERP ignores a number it already knows."
          ],
          "why": [
            "If the answer is lost, the sender does not know whether the message arrived, so it sends again. Only a receiver that ignores a known number prevents the repeat from counting twice."
          ],
          "simpler": [
            "Think of a lamp with a separate on button. Press on again and the lamp stays on, nothing extra happens. A message that arrives again should work the same way."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "errorq",
          "title": "The error queue",
          "teach": [
            "Messages that still fail after a few attempts go into an error queue (also called a dead-letter queue). There they wait for a human.\n\nThe error queue is the most honest number about an interface. If it holds 300 messages from the past month, something is wrong: with stock, orders or master data. An interface without someone who looks at that queue daily slowly rots."
          ],
          "why": [
            "A message in the error queue is a report that did not reach the receiver. Without someone looking into it, the queue grows and the gap with reality gets ever larger."
          ],
          "simpler": [
            "Think of a lost property office. What nobody could deliver is kept there waiting for a person to sort it out. If nobody checks what is there, everything stays and nobody gets back what was lost."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "mapping",
          "title": "Mapping and units",
          "teach": [
            "Mapping is translating fields from one system to the other: “qty_good” in the MES becomes “Completed quantity” in the ERP. That is where the treacherous errors sit: units (pieces against boxes of 10, kilos against grams), rounding, or a field that is mandatory in one system and not in the other.\n\nA mapping error gives no error message. It just gives wrong numbers, for weeks."
          ],
          "why": [
            "Two systems often name and count things differently. A translation with a wrong unit still gives a valid number, so the system notices nothing and the error stays invisible."
          ],
          "simpler": [
            "Think of exchanging money abroad. Use the wrong rate and you get a neat amount back, but it is not what you should have got. Nobody notices at the moment itself."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "practice",
          "title": "Testing before going live",
          "teach": [
            "What experts discuss: how much logic an interface may hold. An interface that only passes things on is easy to manage; one that also calculates and decides becomes a hidden system nobody knows.\n\nTypical failure: testing with ten tidy messages and then going live. Sharp question: “What happens if the ERP is down for an hour, if the same message arrives twice, and if an order is already closed? Have we tested that?”"
          ],
          "why": [
            "Tidy messages only show that it works when everything goes well. Faults sit in the exceptions, so you have to cause them on purpose before the line depends on it."
          ],
          "simpler": [
            "Think of a dress rehearsal. A play practised only while everything goes well gets stuck at a real slip. That is why the company also rehearses what happens when something goes wrong."
          ],
          "example": {
            "kind": "faded",
            "text": "For each finished pallet the MES sends a completion report of 40 boxes to the ERP. On a busy day 150 reports go across. Because of network glitches, the answer to 4% of the reports doesn’t arrive, and the MES resends those. The ERP doesn’t handle unique message numbers, so every resend is booked again.\n\nResent reports: about six a day.",
            "ask": "What happens to the stock in the ERP, and what are two measures?",
            "reveal": "Six duplicate reports of 40 boxes: about 240 boxes too many in one day. After a month that is thousands of boxes of stock that does not exist.\n\nMeasures: give each report a unique message number and let the ERP ignore known numbers, so processing becomes idempotent. And compare daily the number of completion reports in the MES with the number of bookings in the ERP, so a gap shows up within a day."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "What the integration specialist says: “The retry is fine, but the processing isn’t idempotent. Every glitch is a double booking.”",
      "recall": [
        {
          "q": "An operator reports a pallet as finished in the production system (MES). The screen keeps spinning until the business system (ERP) answers. When the ERP is slow, he waits for minutes. Which change helps him most?",
          "options": [
            "Have the MES send every report again after a few seconds",
            "Have the MES report only once ten pallets are finished",
            "Have the MES put every report in a queue",
            "Have the MES run on a faster server"
          ],
          "answer": "Have the MES put every report in a queue",
          "why": "The interface is now synchronous: the MES waits for an answer. With a queue in between, the operator can go on at once; the ERP collects the report when it can. Sending again does not make the ERP faster and can book twice. A faster MES server does not help: the wait is for the ERP."
        },
        {
          "q": "Because of a glitch the production system (MES) sends the same report of 600 pieces to the business system (ERP) twice. The supplier says: “Don’t worry, the interface is idempotent.” What does the ERP show afterwards?",
          "options": [
            "An error, until someone removes one report",
            "1,200 pieces, because both reports count",
            "0 pieces, because duplicate reports both drop out",
            "600 pieces, as if the report came once"
          ],
          "answer": "600 pieces, as if the report came once",
          "why": "Idempotent means that repeating adds nothing. The ERP recognises the second report, by a unique message number for example, and does not book it again. So the MES can safely send again when it is not sure a message arrived."
        },
        {
          "q": "The production system (MES) reports quantities in pieces, the business system (ERP) counts in boxes of 12. A fault in the interface books 600 pieces as 600 boxes. What is the result?",
          "options": [
            "The ERP refuses the report with an error message",
            "Too few pieces are in stock in the ERP",
            "Far too many pieces in the ERP, with no error message",
            "The ERP corrects the unit by itself and nothing goes wrong"
          ],
          "answer": "Far too many pieces in the ERP, with no error message",
          "why": "A wrong translation between the fields (mapping error) gives no error message, only wrong numbers. Booking pieces as boxes gives far too many pieces in stock."
        },
        {
          hint: 'Think of a tray for post that could not be delivered. What would a full tray tell you about that office?',
          "q": "The production system sends completion reports to the business system (ERP). Messages that cannot be processed there go to a separate list, the error queue. It now holds 300 from the past month. What does that tell you?",
          "options": [
            "Nothing special: a list like that is where you keep old reports",
            "Reports are not arriving and nobody is fixing it",
            "The interface works well, because errors are caught neatly",
            "The server of the interface needs more memory"
          ],
          "answer": "Reports are not arriving and nobody is fixing it",
          "why": "Every message in that list is production the ERP does not know about, so its stock and orders are no longer right. Catching errors is good, but someone has to repair them afterwards. With 300 in a month, nobody does."
        },
        {
          "q": "The interface between the production system (MES) and the business system (ERP) goes live soon. What belongs to the testing beforehand? Select all that apply.",
          "kind": "all",
          "options": [
            "Stop testing after ten tidy messages",
            "What happens if the ERP is down for an hour",
            "What happens if the same message arrives twice",
            "What happens if an order is already closed",
            "What happens to a failed message in the error queue"
          ],
          "answers": [
            "What happens if the ERP is down for an hour",
            "What happens if the same message arrives twice",
            "What happens if an order is already closed",
            "What happens to a failed message in the error queue"
          ],
          "why": "Tidy messages only show the happy path. You also test an ERP that is down, a message that arrives twice, a closed order and what happens to a failed message."
        }
      ],
      "practice": [
        {
          "q": "Two systems send each other messages through an interface. What is each of these?",
          "kind": "match",
          "pairs": [
            [
              "Synchronous interface",
              "Waits for the answer of the receiver"
            ],
            [
              "Queue",
              "In-between store where messages wait in order"
            ],
            [
              "Error queue",
              "Failed messages waiting for a human"
            ],
            [
              "Mapping",
              "Translating fields from one system to the other"
            ]
          ],
          "why": "A synchronous interface works like a phone call: you wait for the answer. A queue works like a letterbox: the receiver collects it when it can. What cannot be processed goes to the error queue until someone repairs it. Mapping is needed because two systems give the same field different names."
        }
      ],
      "situation": {
        "scene": "A plant goes live in three weeks with a new interface between MES and ERP. The supplier reports: “All tests are green.” You ask what was tested: twenty ordinary completion reports.",
        "ask": "What do you ask the supplier to test before you give your approval?",
        "model": "Twenty tidy reports show it works when everything goes right. I also want to see what happens if the ERP is down for an hour, if the same message arrives twice, if an order is already closed, and with a unit that doesn’t fit. And who checks the error queue daily after go-live? If those four cases go well and there is an owner, I approve.",
        "rubric": [
          "Asks for tests of outage, duplicate messages and closed orders",
          "Names a mapping test on units",
          "Asks for an owner of the error queue after go-live"
        ]
      },
      "sayIt": "Explain to a project manager in 60 seconds why a retry without idempotent processing gives double bookings.",
      "terms": [
        {
          "term": "Synchronous",
          "def": "An interface that waits for an answer before it carries on."
        },
        {
          "term": "Asynchronous",
          "def": "An interface that doesn’t wait: messages go through a queue."
        },
        {
          "term": "Queue",
          "def": "In-between store where messages wait in order for the receiver."
        },
        {
          "term": "Idempotent",
          "def": "Processing the same message twice gives the same result as once."
        },
        {
          "term": "Error queue",
          "def": "Place where messages go that fail after repeated attempts, waiting for a human."
        },
        {
          "term": "Mapping",
          "def": "Translating fields and units from one system to the other."
        }
      ]
    },
    {
      "id": "eng.itbasics.releases",
      "gist": "A version number MAJOR.MINOR.PATCH hints at risk, but the release notes decide; an update goes through acceptance to production, with a rollback plan.",
      "title": "Versions, releases and updates",
      "pre": [
        {
          "q": "The supplier of your production system (MES) releases version 5.0.0; you run 4.7.2. What does that jump in the first number usually tell you?",
          "options": [
            "A few small bugs in the screens have been fixed",
            "New features were added that leave existing interfaces untouched",
            "It holds changes that can break interfaces",
            "It is a test version for a small group of customers, not yet meant for production"
          ],
          "answer": "It holds changes that can break interfaces",
          "why": "Many suppliers number by a fixed convention: a new first number means that the version no longer fits what is already there. So an interface that worked with 4.7.2 can break. Read the list of changes and test in a separate environment first."
        }
      ],
      "parts": [
        {
          "id": "version",
          "title": "Version numbers",
          "model": { "id": "eng.itbasics.releases.version", "after": 0 },
          "teach": [
            "A release is a new version of software that is put out. Many suppliers number under semantic versioning (semver.org): MAJOR.MINOR.PATCH, such as 4.7.2.\n\nPATCH (the 2) goes up for bug fixes. MINOR (the 7) for new features that don’t break what exists. MAJOR (the 4) for changes that are no longer compatible: an interface or report can then stop. Not every supplier sticks to it strictly; always read the release notes."
          ],
          "why": [
            "Each number in MAJOR.MINOR.PATCH goes with a different kind of change. The further left the number goes up, the greater the risk that something that used to work stops working."
          ],
          "simpler": [
            "Think of the editions of a book. A corrected misprint changes nothing in the content. A completely rewritten edition may reorder chapters, and references to old pages no longer fit."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "notes",
          "title": "Release notes",
          "teach": [
            "Release notes are the list of what changed in a new version: new features, fixed bugs, and above all known issues and changes you have to adapt to. That is where it says, for example: “the field qty_good is now called quantity_good”. If someone misses that line, the interface with the ERP breaks.\n\nGood question at every update: who reads the release notes, and who decides what has to be tested?"
          ],
          "why": [
            "The version number only gives an expectation, the release notes say what really changed. A renamed field breaks an interface, even with a small version step."
          ],
          "simpler": [
            "Think of the leaflet in a medicine box. The box says what it is for, but the leaflet says what changes and what to watch for. Whoever skips it is surprised later."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "otap",
          "title": "DTAP: four environments",
          "model": { "id": "eng.itbasics.releases.otap", "after": 0 },
          "teach": [
            "The usual setup is DTAP: development, test, acceptance, production. Development is where the software is built, test where IT tests it, acceptance where users check it in an environment that resembles production, and production is what the line runs on.\n\nFor an MES that means: an update never goes straight to production. An acceptance environment with real orders and a connected test ERP is not a luxury."
          ],
          "why": [
            "Each environment catches a different kind of fault before it reaches the line. In acceptance users see with real orders whether the update works, without production taking a risk."
          ],
          "simpler": [
            "Think of a scale model of a building. On the model you see that a staircase does not fit, before anything is built. Fixing errors on paper costs little, on the building site it costs a lot."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "support",
          "title": "End of support",
          "teach": [
            "End of support is the date after which a supplier delivers no more updates, not even security updates. Microsoft ended regular support for Windows 10 on 14 October 2025; companies can buy paid Extended Security Updates (ESU) for at most three more years, to October 2028. Industrial editions, such as Windows 10 IoT Enterprise LTSC 2021, run on to 2032.\n\nPlants still have many PCs on expired versions, because the machine’s software doesn’t run on a newer one. Those belong extra shielded in the OT network (the machine network)."
          ],
          "why": [
            "After the end date the supplier no longer provides security updates, so new weak spots stay open. Paid updates or shielding bridge that period until the machine is replaced."
          ],
          "simpler": [
            "Think of an old lock on your front door that the maker no longer improves. The lock still works, but new ways of breaking it open are no longer fixed. If you keep using it, you add an extra bolt."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "rollback",
          "title": "The rollback plan",
          "teach": [
            "A rollback is putting the previous version back when an update goes wrong. Plan it before you start: how long does it take, what happens to the data entered in the new version, and who decides? Count back from the restart of the lines.\n\nWhat experts discuss: every update straight away, or deliberately staying a few versions behind. Typical failure: an MES update in the week of a big customer delivery. Sharp question: “What is the rollback plan, and when is the last moment to decide?”"
          ],
          "why": [
            "Restoring takes time, and that time has to fit before the line starts. The last moment to decide therefore lies before that time, not after it, and the decision must already have an owner."
          ],
          "simpler": [
            "Think of a mountain hike with a turn-around time. You agree beforehand that you must turn back at a set hour, because the way back takes hours and it gets dark afterwards. Wait longer and you will not make it."
          ],
          "example": {
            "kind": "faded",
            "text": "Your MES runs 4.7.2. The supplier offers 4.7.3, 4.8.0 and 5.0.0. The release notes of 5.0.0 say: “API for completion reports renewed; old API discontinued.” The interface with the ERP uses that API. Peak season starts in four weeks.\n\n4.7.3 is a patch: bug fixes only, low risk; test the main screens and put it into production.",
            "ask": "What do you do with 4.8.0 and with 5.0.0, and when?",
            "reveal": "4.8.0 is a minor update: new features that shouldn’t break anything. Test it in acceptance with the interface included and take it along if there is time before peak season.\n\n5.0.0 is a major update that breaks the interface: the interface must be adapted and tested in acceptance with a test ERP. That doesn’t fit in four weeks before peak season. Plan it after, with a rollback plan, and ask the supplier until when 4.x will be supported."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What IT says: “Five-oh is a major. The completion API changes, so first rebuild the interface in acceptance. Not before peak season.”",
      "recall": [
        {
          "hint": "Do not look at how big the jump is, but at which of the three numbers changes.",
          "q": "Your production system runs on version 3.2.4. The supplier offers 3.2.19 and numbers by MAJOR.MINOR.PATCH. A colleague is alarmed: fifteen versions at once, that is bound to break our interfaces. What do you say?",
          "options": [
            "True: the bigger the jump in the number, the more can break",
            "It’s not that bad: new features are added and what you have keeps working",
            "It’s not that bad: bugs were fixed and what you have should keep working",
            "True: a jump like that means the program has been rewritten from scratch"
          ],
          "answer": "It’s not that bad: bugs were fixed and what you have should keep working",
          "why": "Only the last number changes, and that stands for bug fixes (a patch). Fifteen rounds of bug fixes are still bug fixes. New features show in the middle number, as in 3.3.0, and changes that can break something in the first, as in 4.0.0. Still read the list of changes, because not every supplier sticks to it."
        },
        {
          "q": "Your production system (MES) is going to version 4.8.0. The list of changes says that the field qty_good is now called quantity_good. The ERP reads that field from the MES. What do you do?",
          "options": [
            "Install it: a new middle number does not break anything",
            "Ask the supplier to keep the old name for your company",
            "Have the interface adapted, and test it together with the update",
            "Install it, and watch on day one whether the field comes through"
          ],
          "answer": "Have the interface adapted, and test it together with the update",
          "why": "If the ERP looks for a field that no longer exists, nothing comes in. A new middle number should not break anything, but the list says otherwise here, and it wins. Watching on day one is too late: you are already missing reports. A version of your own means work again at every update."
        },
        {
          "q": "The PC of a machine runs an ordinary Windows 10, which gets no more free security updates. The machine software does not work on Windows 11. The machine will be replaced in summer 2028. What is the soundest plan?",
          "options": [
            "Buy paid updates until the replacement, and shield the PC",
            "Buy paid updates, and put the PC on the office network",
            "Shield the PC, and skip updates until the replacement",
            "Replace the PC now with a Windows 11 one, and move the software"
          ],
          "answer": "Buy paid updates until the replacement, and shield the PC",
          "why": "Paid updates (Extended Security Updates) run to October 2028, so long enough. Shielding limits the damage if something gets in anyway. Shielding alone leaves known holes open for years; that is the last resort when no updates are for sale any more. Windows 11 is right as soon as the machine software works on it."
        },
        {
          "q": "An update of the production system (MES) starts on Saturday. On Monday at 06:00 the lines must run. Restoring the old version takes 4 hours, checking it afterwards 2 hours. Until when can you still decide to go back?",
          "options": [
            "Until Monday 00:00",
            "Until Monday 02:00",
            "Until Monday 04:00",
            "Until Monday 06:00"
          ],
          "answer": "Until Monday 00:00",
          "hint": "After choosing to go back, what work still has to be done, and by when must the lines run?",
          "why": "Count back from Monday 06:00: 2 hours of checking and 4 hours of restoring, 6 hours together. That brings you to 00:00, in the night from Sunday to Monday. If you wait until 02:00 you forget the checking and start with a version nobody knows is working."
        },
        {
          "q": "A small update for the production system is coming. Your company has four separate environments: development, test, acceptance and production. What do you agree with IT? Select all that apply.",
          "kind": "all",
          "options": [
            "The builders make the update in the development environment",
            "The line already runs on the new version in the test environment",
            "Users check it in acceptance, which resembles production",
            "After the test by IT it goes straight to production, as it is small",
            "The line runs on the version that is in production"
          ],
          "answers": [
            "The builders make the update in the development environment",
            "Users check it in acceptance, which resembles production",
            "The line runs on the version that is in production"
          ],
          "why": "In development they build, in test IT checks, in acceptance the users check, and the line runs on production. IT sees whether the program works; the users see whether it fits their work. A small update can stop the line too, so you do not skip that step."
        }
      ],
      "practice": [
        {
          "q": "A version number such as 4.7.2 has three parts: MAJOR, MINOR and PATCH. A new version also comes with release notes. What does each mean?",
          "kind": "match",
          "pairs": [
            [
              "PATCH",
              "Bug fixes"
            ],
            [
              "MINOR",
              "New features that do not break what exists"
            ],
            [
              "MAJOR",
              "Changes that are no longer compatible"
            ],
            [
              "Release notes",
              "The list of what changed"
            ]
          ],
          "why": "PATCH is bug fixes, MINOR new features and MAJOR breaking changes. The release notes say what really changed."
        }
      ],
      "situation": {
        "scene": "A metalworking company’s IT partner wants to update the MES to a new major version on Friday evening. On Monday a big order for the most important customer starts. The production manager asks what you think.",
        "ask": "What do you ask the IT partner, and what do you advise?",
        "model": "I ask three things. What in the release notes touches our interfaces or reports? Has the update been tested in acceptance with the interface to the ERP? And what is the rollback plan: how long does restoring take and until when can we decide? If any of those answers is unclear, I advise planning the update after the customer order. A major update just before a critical delivery is an unnecessary risk.",
        "rubric": [
          "Asks about release notes and impact on interfaces",
          "Asks about a test in acceptance",
          "Asks for the rollback plan and advises a delay if needed"
        ]
      },
      "sayIt": "Explain to a production manager in 60 seconds the difference between a patch, a minor and a major update.",
      "terms": [
        {
          "term": "Release",
          "def": "A new version of software that is put out."
        },
        {
          "term": "Semantic versioning",
          "def": "MAJOR.MINOR.PATCH: breaking change, new feature, bug fix."
        },
        {
          "term": "Release notes",
          "def": "List of what changed in a new version, including known issues."
        },
        {
          "term": "DTAP",
          "def": "Development, test, acceptance, production: the four environments software passes through."
        },
        {
          "term": "End of support",
          "def": "Date after which a supplier delivers no more updates, not even security updates."
        },
        {
          "term": "Rollback",
          "def": "Putting the previous version back when an update goes wrong."
        }
      ]
    }
  ]
};
