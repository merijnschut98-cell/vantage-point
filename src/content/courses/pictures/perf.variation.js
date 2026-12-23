export default {
 "perf.variation.normal.row": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "83 is nothing new in this line",
   "nl": "83 is niet nieuw in deze rij"
  },
  "panels": [
   {
    "title": {
     "en": "One week",
     "nl": "Eén week"
    },
    "x": {
     "from": 20,
     "title": {
      "en": "Week",
      "nl": "Week"
     }
    },
    "axis": {
     "min": 70,
     "max": 95,
     "step": 5,
     "unit": {
      "en": "%",
      "nl": "%"
     }
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on-time delivery",
       "nl": "levering op tijd"
      },
      "values": [
       83
      ]
     }
    ],
    "marks": [
     {
      "at": [
       1
      ],
      "label": {
       "en": "this week",
       "nl": "deze week"
      }
     }
    ]
   },
   {
    "title": {
     "en": "The same week, last of twenty",
     "nl": "Dezelfde week, als laatste van twintig"
    },
    "x": {
     "from": 1,
     "title": {
      "en": "Week",
      "nl": "Week"
     }
    },
    "axis": {
     "min": 70,
     "max": 95,
     "step": 5,
     "unit": {
      "en": "%",
      "nl": "%"
     }
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on-time delivery",
       "nl": "levering op tijd"
      },
      "values": [
       86,
       83,
       87,
       84,
       86,
       82,
       85,
       88,
       84,
       86,
       83,
       84,
       87,
       84,
       82,
       86,
       85,
       88,
       86,
       83
      ]
     }
    ],
    "marks": [
     {
      "at": [
       20
      ],
      "label": {
       "en": "this week",
       "nl": "deze week"
      }
     }
    ]
   }
  ]
 },
 "perf.variation.readchart.noise": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Only noise, all between the limits",
   "nl": "Alleen ruis, alles tussen de grenzen"
  },
  "x": {
   "from": 1,
   "title": {
    "en": "Week",
    "nl": "Week"
   }
  },
  "axis": {
   "min": 70,
   "max": 95,
   "step": 5,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "refs": [
   {
    "role": "average",
    "at": 85,
    "label": {
     "en": "average",
     "nl": "gemiddelde"
    }
   },
   {
    "role": "limit",
    "at": 93,
    "label": {
     "en": "upper limit",
     "nl": "bovengrens"
    }
   },
   {
    "role": "limit",
    "at": 77,
    "label": {
     "en": "lower limit",
     "nl": "ondergrens"
    }
   }
  ],
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "on-time delivery",
     "nl": "levering op tijd"
    },
    "values": [
     86,
     83,
     87,
     84,
     86,
     82,
     85,
     88,
     84,
     86,
     83,
     84,
     87,
     84,
     82,
     86,
     85,
     88,
     86,
     83
    ]
   }
  ]
 },
 "perf.variation.readchart.signals": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Two signals, same lines",
   "nl": "Twee signalen, zelfde lijnen"
  },
  "x": {
   "from": 1,
   "title": {
    "en": "Week",
    "nl": "Week"
   }
  },
  "axis": {
   "min": 70,
   "max": 95,
   "step": 5,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "refs": [
   {
    "role": "average",
    "at": 85,
    "label": {
     "en": "average",
     "nl": "gemiddelde"
    }
   },
   {
    "role": "limit",
    "at": 93,
    "label": {
     "en": "upper limit",
     "nl": "bovengrens"
    }
   },
   {
    "role": "limit",
    "at": 77,
    "label": {
     "en": "lower limit",
     "nl": "ondergrens"
    }
   }
  ],
  "panels": [
   {
    "title": {
     "en": "One point outside",
     "nl": "Een punt erbuiten"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on-time delivery",
       "nl": "levering op tijd"
      },
      "values": [
       86,
       83,
       87,
       84,
       86,
       82,
       85,
       88,
       84,
       86,
       83,
       84,
       85,
       87,
       84,
       86,
       74,
       85,
       83,
       86
      ]
     }
    ],
    "marks": [
     {
      "at": [
       17
      ],
      "label": {
       "en": "outside the limits",
       "nl": "buiten de grenzen"
      }
     }
    ]
   },
   {
    "title": {
     "en": "Eight in a row",
     "nl": "Acht op een rij"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on-time delivery",
       "nl": "levering op tijd"
      },
      "values": [
       86,
       83,
       87,
       84,
       86,
       82,
       85,
       88,
       84,
       86,
       83,
       84,
       87,
       86,
       88,
       87,
       89,
       86,
       87,
       88
      ]
     }
    ],
    "marks": [
     {
      "from": 13,
      "to": 20,
      "label": {
       "en": "eight above the average",
       "nl": "acht boven het gemiddelde"
      }
     }
    ]
   }
  ]
 },
 "perf.variation.signals.four": {
  "kind": "grid",
  "cols": [
   {
    "en": "good enough",
    "nl": "goed genoeg"
   },
   {
    "en": "not good enough",
    "nl": "niet goed genoeg"
   }
  ],
  "rows": [
   {
    "en": "no signal",
    "nl": "geen signaal"
   },
   {
    "en": "a signal",
    "nl": "wel signaal"
   }
  ],
  "cells": [
   [
    {
     "en": "note it, no action",
     "nl": "noteren, geen actie"
    },
    {
     "en": "improvement project",
     "nl": "verbeterproject"
    }
   ],
   [
    {
     "en": "find the cause, keep or fix it",
     "nl": "oorzaak zoeken, houden of herstellen"
    },
    {
     "en": "find the cause and improvement project",
     "nl": "oorzaak zoeken en verbeterproject"
    }
   ]
  ]
 },
 "perf.variation.signals.ten": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Ten weeks of on-time delivery",
   "nl": "Tien weken levering op tijd"
  },
  "x": {
   "from": 1,
   "title": {
    "en": "Week",
    "nl": "Week"
   }
  },
  "axis": {
   "min": 70,
   "max": 100,
   "step": 10,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "refs": [
   {
    "role": "average",
    "at": 85,
    "label": {
     "en": "average and target",
     "nl": "gemiddelde en doel"
    }
   },
   {
    "role": "limit",
    "at": 96,
    "label": {
     "en": "upper limit",
     "nl": "bovengrens"
    }
   },
   {
    "role": "limit",
    "at": 74,
    "label": {
     "en": "lower limit",
     "nl": "ondergrens"
    }
   }
  ],
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "on-time delivery",
     "nl": "levering op tijd"
    },
    "values": [
     86,
     82,
     88,
     84,
     85,
     90,
     83,
     87,
     84,
     81
    ]
   }
  ]
 },
 "perf.variation.culture.red": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Nine red weeks, no signal",
   "nl": "Negen rode weken, geen signaal"
  },
  "x": {
   "from": 1,
   "title": {
    "en": "Week",
    "nl": "Week"
   }
  },
  "axis": {
   "min": 70,
   "max": 95,
   "step": 5,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "refs": [
   {
    "role": "average",
    "at": 83,
    "label": {
     "en": "average",
     "nl": "gemiddelde"
    }
   },
   {
    "role": "limit",
    "at": 90,
    "label": {
     "en": "upper limit",
     "nl": "bovengrens"
    }
   },
   {
    "role": "limit",
    "at": 76,
    "label": {
     "en": "lower limit",
     "nl": "ondergrens"
    }
   }
  ],
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "on-time delivery",
     "nl": "levering op tijd"
    },
    "values": [
     84,
     82,
     80,
     85,
     86,
     82,
     83,
     81,
     85,
     84,
     80,
     84
    ]
   }
  ],
  "marks": [
   {
    "at": [
     1,
     2,
     3,
     6,
     7,
     8,
     10,
     11,
     12
    ],
    "label": {
     "en": "below the target of 85",
     "nl": "onder het doel van 85"
    }
   }
  ]
 },
 "perf.variation.fair.six": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "Equally good, yet one team is last",
   "nl": "Even goed, en toch is er een laatste"
  },
  "x": {
   "labels": [
    {
     "en": "Team D",
     "nl": "Team D"
    },
    {
     "en": "Team B",
     "nl": "Team B"
    },
    {
     "en": "Team F",
     "nl": "Team F"
    },
    {
     "en": "Team A",
     "nl": "Team A"
    },
    {
     "en": "Team C",
     "nl": "Team C"
    },
    {
     "en": "Team E",
     "nl": "Team E"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 100,
   "step": 25,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "refs": [
   {
    "role": "average",
    "at": 85,
    "label": {
     "en": "average",
     "nl": "gemiddelde"
    }
   }
  ],
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "on time",
     "nl": "op tijd"
    },
    "values": [
     90,
     88,
     86,
     84,
     82,
     80
    ]
   }
  ]
 },
 "perf.variation.fair.two": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Two teams that take turns on top",
   "nl": "Twee teams, om en om bovenaan"
  },
  "x": {
   "from": 1,
   "title": {
    "en": "week",
    "nl": "week"
   }
  },
  "axis": {
   "min": 70,
   "max": 95,
   "step": 5,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "team A",
     "nl": "team A"
    },
    "values": [
     86,
     82,
     88,
     84,
     81,
     87,
     85,
     83,
     89,
     84,
     86,
     85
    ]
   },
   {
    "look": "outline",
    "label": {
     "en": "team B",
     "nl": "team B"
    },
    "values": [
     83,
     85,
     84,
     87,
     85,
     82,
     88,
     86,
     84,
     88,
     83,
     85
    ]
   }
  ]
 },
 "perf.variation.regress.three": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "Six equally good teams, nothing changed",
   "nl": "Zes even goede teams, niets veranderd"
  },
  "x": {
   "labels": [
    {
     "en": "Team A",
     "nl": "Team A"
    },
    {
     "en": "Team B",
     "nl": "Team B"
    },
    {
     "en": "Team C",
     "nl": "Team C"
    },
    {
     "en": "Team D",
     "nl": "Team D"
    },
    {
     "en": "Team E",
     "nl": "Team E"
    },
    {
     "en": "Team F",
     "nl": "Team F"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 100,
   "step": 25,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "refs": [
   {
    "role": "average",
    "at": 85,
    "label": {
     "en": "average",
     "nl": "gemiddelde"
    }
   }
  ],
  "panels": [
   {
    "title": {
     "en": "Week 1",
     "nl": "Week 1"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       87,
       78,
       86,
       84,
       90,
       85
      ]
     }
    ],
    "marks": [
     {
      "at": [
       2
      ],
      "label": {
       "en": "lowest team",
       "nl": "laagste team"
      }
     }
    ]
   },
   {
    "title": {
     "en": "Week 2",
     "nl": "Week 2"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       85,
       88,
       89,
       76,
       83,
       89
      ]
     }
    ],
    "marks": [
     {
      "at": [
       4
      ],
      "label": {
       "en": "lowest team",
       "nl": "laagste team"
      }
     },
     {
      "at": [
       2
      ],
      "label": {
       "en": "lowest last week",
       "nl": "vorige week laagste"
      }
     }
    ]
   },
   {
    "title": {
     "en": "Week 3",
     "nl": "Week 3"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       86,
       89,
       84,
       85,
       88,
       78
      ]
     }
    ],
    "marks": [
     {
      "at": [
       6
      ],
      "label": {
       "en": "lowest team",
       "nl": "laagste team"
      }
     },
     {
      "at": [
       4
      ],
      "label": {
       "en": "lowest last week",
       "nl": "vorige week laagste"
      }
     }
    ]
   }
  ]
 },
 "perf.variation.regress.blame": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Same bad week, two teams",
   "nl": "Dezelfde slechte week, twee teams"
  },
  "x": {
   "from": 1,
   "title": {
    "en": "week",
    "nl": "week"
   }
  },
  "axis": {
   "min": 70,
   "max": 95,
   "step": 5,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "refs": [
   {
    "role": "average",
    "at": 85,
    "label": {
     "en": "usual level",
     "nl": "gewone niveau"
    }
   }
  ],
  "panels": [
   {
    "title": {
     "en": "Team C, told off after week 6",
     "nl": "Team C, uitbrander na week 6"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       88,
       80,
       86,
       91,
       83,
       74,
       87,
       82,
       90,
       84
      ]
     }
    ],
    "marks": [
     {
      "at": [
       6
      ],
      "label": {
       "en": "bad week",
       "nl": "slechte week"
      }
     }
    ]
   },
   {
    "title": {
     "en": "Team D, nothing said",
     "nl": "Team D, niets gezegd"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       82,
       89,
       84,
       79,
       88,
       74,
       86,
       91,
       81,
       87
      ]
     }
    ],
    "marks": [
     {
      "at": [
       6
      ],
      "label": {
       "en": "bad week",
       "nl": "slechte week"
      }
     }
    ]
   }
  ]
 },
 "perf.variation.smallcounts.sites": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "The smallest sites are first and last",
   "nl": "De kleinste staan bovenaan en onderaan"
  },
  "x": {
   "labels": [
    {
     "en": "Site A, 5 orders",
     "nl": "A, 5 orders"
    },
    {
     "en": "Site B, 200 orders",
     "nl": "B, 200 orders"
    },
    {
     "en": "Site C, 300 orders",
     "nl": "C, 300 orders"
    },
    {
     "en": "Site D, 150 orders",
     "nl": "D, 150 orders"
    },
    {
     "en": "Site E, 250 orders",
     "nl": "E, 250 orders"
    },
    {
     "en": "Site F, 5 orders",
     "nl": "F, 5 orders"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 100,
   "step": 25,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "on time",
     "nl": "op tijd"
    },
    "values": [
     100,
     88,
     86,
     84,
     82,
     60
    ]
   }
  ],
  "marks": [
   {
    "at": [
     1,
     6
    ],
    "label": {
     "en": "small site",
     "nl": "kleine vestiging"
    }
   }
  ]
 },
 "perf.variation.smallcounts.funnel": {
  "kind": "chart",
  "type": "funnel",
  "title": {
   "en": "Orders on time, per site",
   "nl": "Orders op tijd, per vestiging"
  },
  "axis": {
   "min": 50,
   "max": 100,
   "step": 10,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "x": {
   "min": 0,
   "max": 400,
   "step": 100,
   "title": {
    "en": "orders",
    "nl": "orders"
   }
  },
  "refs": [
   {
    "role": "average",
    "label": {
     "en": "average",
     "nl": "gemiddelde"
    }
   },
   {
    "role": "limit",
    "label": {
     "en": "limits",
     "nl": "grenzen"
    }
   }
  ],
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "site",
     "nl": "vestiging"
    },
    "values": [
     18,
     24,
     35,
     51,
     66,
     87,
     122,
     122,
     193,
     228,
     278,
     348
    ],
    "of": [
     20,
     30,
     40,
     60,
     80,
     100,
     140,
     180,
     220,
     260,
     320,
     400
    ]
   }
  ],
  "marks": [
   {
    "at": [
     8
    ],
    "label": {
     "en": "outside the limits",
     "nl": "buiten de grenzen"
    }
   }
  ]
 },
 "perf.variation.boardcompare.years": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Eleven points down, yet an ordinary month",
   "nl": "Elf punten lager, toch een gewone maand"
  },
  "x": {
   "from": 1,
   "title": {
    "en": "month",
    "nl": "maand"
   }
  },
  "axis": {
   "min": 70,
   "max": 100,
   "step": 10,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "refs": [
   {
    "role": "average",
    "at": 85,
    "label": {
     "en": "usual level",
     "nl": "gewone niveau"
    }
   }
  ],
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "on-time delivery",
     "nl": "levering op tijd"
    },
    "values": [
     84,
     86,
     85,
     83,
     87,
     84,
     85,
     86,
     84,
     85,
     86,
     96,
     85,
     84,
     86,
     85,
     83,
     86,
     84,
     85,
     86,
     84,
     85,
     85
    ]
   }
  ],
  "marks": [
   {
    "at": [
     12
    ],
    "label": {
     "en": "same month last year",
     "nl": "dezelfde maand vorig jaar"
    }
   },
   {
    "at": [
     24
    ],
    "label": {
     "en": "this month",
     "nl": "deze maand"
    }
   }
  ]
 },
 "perf.variation.boardcompare.ytd": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Year above target, last months below",
   "nl": "Jaar boven het doel, laatste maanden eronder"
  },
  "x": {
   "labels": [
    {
     "en": "jan",
     "nl": "jan"
    },
    {
     "en": "feb",
     "nl": "feb"
    },
    {
     "en": "mar",
     "nl": "mrt"
    },
    {
     "en": "apr",
     "nl": "apr"
    },
    {
     "en": "may",
     "nl": "mei"
    },
    {
     "en": "jun",
     "nl": "jun"
    }
   ]
  },
  "axis": {
   "min": 75,
   "max": 100,
   "step": 5,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "refs": [
   {
    "role": "target",
    "at": 88,
    "label": {
     "en": "target",
     "nl": "doel"
    }
   }
  ],
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "per month",
     "nl": "per maand"
    },
    "values": [
     95,
     95,
     95,
     83,
     82,
     84
    ]
   },
   {
    "look": "outline",
    "label": {
     "en": "year to date",
     "nl": "jaar tot nu toe"
    },
    "values": [
     95,
     95,
     95,
     92,
     90,
     89
    ]
   }
  ]
 },
 "perf.variation.react.ways": {
  "kind": "grid",
  "cols": [
   {
    "en": "you react",
    "nl": "je reageert"
   },
   {
    "en": "you do not react",
    "nl": "je reageert niet"
   }
  ],
  "rows": [
   {
    "en": "something real",
    "nl": "iets bijzonders"
   },
   {
    "en": "nothing special",
    "nl": "niets bijzonders"
   }
  ],
  "cells": [
   [
    {
     "en": "rightly reacted",
     "nl": "terecht gereageerd"
    },
    {
     "en": "missed something real",
     "nl": "iets echts gemist"
    }
   ],
   [
    {
     "en": "reacted to noise",
     "nl": "gereageerd op ruis"
    },
    {
     "en": "rightly left alone",
     "nl": "terecht gelaten"
    }
   ]
  ]
 },
 "perf.variation.nextdata.route": {
  "kind": "flow",
  "steps": [
   {
    "en": "Which decision hangs on it?",
    "nl": "Welk besluit hangt eraan?"
   },
   {
    "en": "Write down the answers you could get",
    "nl": "Schrijf de uitkomsten op"
   },
   {
    "en": "Does any answer change the decision?",
    "nl": "Verandert een uitkomst het besluit?"
   },
   {
    "en": "No: decide now. Yes: weigh what waiting costs.",
    "nl": "Nee: beslis nu. Ja: weeg wat wachten kost."
   }
  ]
 },
 "perf.variation.threshold.lines": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Where the line sits decides what you catch",
   "nl": "De plek van de lijn bepaalt wat je vangt"
  },
  "x": {
   "from": 1,
   "title": {
    "en": "Week",
    "nl": "Week"
   }
  },
  "axis": {
   "min": 70,
   "max": 95,
   "step": 5,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "on-time delivery",
     "nl": "levering op tijd"
    },
    "values": [
     86,
     83,
     87,
     84,
     86,
     82,
     85,
     88,
     84,
     86,
     83,
     84,
     79,
     86,
     72,
     85,
     79,
     87,
     75,
     85
    ]
   }
  ],
  "panels": [
   {
    "title": {
     "en": "Earlier: action line at 80",
     "nl": "Eerder: actiegrens op 80"
    },
    "refs": [
     {
      "role": "average",
      "at": 85,
      "label": {
       "en": "average",
       "nl": "gemiddelde"
      }
     },
     {
      "role": "limit",
      "at": 77,
      "label": {
       "en": "lower limit",
       "nl": "ondergrens"
      }
     },
     {
      "role": "action",
      "at": 80,
      "label": {
       "en": "action line",
       "nl": "actiegrens"
      }
     }
    ],
    "marks": [
     {
      "at": [
       13,
       15,
       17,
       19
      ],
      "label": {
       "en": "below the action line",
       "nl": "onder de actiegrens"
      }
     }
    ]
   },
   {
    "title": {
     "en": "Later: action line at 74",
     "nl": "Later: actiegrens op 74"
    },
    "refs": [
     {
      "role": "average",
      "at": 85,
      "label": {
       "en": "average",
       "nl": "gemiddelde"
      }
     },
     {
      "role": "limit",
      "at": 77,
      "label": {
       "en": "lower limit",
       "nl": "ondergrens"
      }
     },
     {
      "role": "action",
      "at": 74,
      "label": {
       "en": "action line",
       "nl": "actiegrens"
      }
     }
    ],
    "marks": [
     {
      "at": [
       15
      ],
      "label": {
       "en": "below the action line",
       "nl": "onder de actiegrens"
      }
     }
    ]
   }
  ]
 },
 "perf.variation.pressure.four": {
  "kind": "grid",
  "cols": [
   {
    "en": "good outcome",
    "nl": "goede afloop"
   },
   {
    "en": "bad outcome",
    "nl": "slechte afloop"
   }
  ],
  "rows": [
   {
    "en": "good decision",
    "nl": "goed besluit"
   },
   {
    "en": "bad decision",
    "nl": "slecht besluit"
   }
  ],
  "cells": [
   [
    {
     "en": "extra van, on time",
     "nl": "extra bus, op tijd"
    },
    {
     "en": "extra van, still late",
     "nl": "extra bus, toch te laat"
    }
   ],
   [
    {
     "en": "nothing arranged, still on time",
     "nl": "niets geregeld, toch op tijd"
    },
    {
     "en": "nothing arranged, late",
     "nl": "niets geregeld, te laat"
    }
   ]
  ]
 },
 "perf.variation.test.odd": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Orders ready on time per week",
   "nl": "Orders op tijd klaar per week"
  },
  "x": {
   "from": 1,
   "title": {
    "en": "week",
    "nl": "week"
   }
  },
  "axis": {
   "min": 70,
   "max": 100,
   "step": 10,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "on time",
     "nl": "op tijd"
    },
    "values": [
     88,
     86,
     89,
     87,
     88,
     72,
     87,
     89,
     86,
     88,
     87,
     89,
     90,
     85
    ]
   }
  ]
 },
 "perf.variation.test.fourweeks": {
  "kind": "chart",
  "small": true,
  "title": {
   "en": "On time per week, in percent",
   "nl": "Op tijd per week, in procenten"
  },
  "panels": [
   {
    "title": {
     "en": "A",
     "nl": "A"
    },
    "type": "line",
    "x": {
     "from": 1
    },
    "axis": {
     "min": 60,
     "max": 100,
     "step": 20
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       84,
       86,
       83,
       85,
       87,
       84,
       66,
       85,
       83,
       86,
       84,
       85
      ]
     }
    ]
   },
   {
    "title": {
     "en": "B",
     "nl": "B"
    },
    "type": "line",
    "x": {
     "from": 1
    },
    "axis": {
     "min": 60,
     "max": 100,
     "step": 20
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       76,
       74,
       77,
       75,
       86,
       88,
       85,
       87,
       89,
       86,
       88,
       87
      ]
     }
    ]
   },
   {
    "title": {
     "en": "C",
     "nl": "C"
    },
    "type": "line",
    "x": {
     "from": 1
    },
    "axis": {
     "min": 60,
     "max": 100,
     "step": 20
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       82,
       87,
       84,
       89,
       83,
       86,
       81,
       88,
       85,
       83,
       87,
       84
      ]
     }
    ]
   },
   {
    "title": {
     "en": "D",
     "nl": "D"
    },
    "type": "line",
    "x": {
     "from": 1
    },
    "axis": {
     "min": 60,
     "max": 100,
     "step": 20
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       91,
       90,
       89,
       88,
       87,
       85,
       84,
       82,
       81,
       80,
       78,
       77
      ]
     }
    ]
   }
  ]
 },
 "perf.variation.test.better": {
  "kind": "chart",
  "small": true,
  "title": {
   "en": "Answered in time, in percent",
   "nl": "Op tijd beantwoord, in procenten"
  },
  "panels": [
   {
    "title": {
     "en": "A",
     "nl": "A"
    },
    "type": "line",
    "x": {
     "from": 1
    },
    "axis": {
     "min": 50,
     "max": 90,
     "step": 20
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       70,
       68,
       72,
       69,
       71,
       70,
       68,
       72,
       71,
       69,
       70,
       68,
       72,
       69,
       71,
       84
      ]
     }
    ],
    "refs": [
     {
      "role": "average",
      "at": 70,
      "label": {
       "en": "average before",
       "nl": "gemiddelde ervoor"
      }
     }
    ]
   },
   {
    "title": {
     "en": "B",
     "nl": "B"
    },
    "type": "line",
    "x": {
     "from": 15
    },
    "axis": {
     "min": 50,
     "max": 90,
     "step": 20
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       66,
       76
      ]
     }
    ],
    "refs": [
     {
      "role": "average",
      "at": 70,
      "label": {
       "en": "average before",
       "nl": "gemiddelde ervoor"
      }
     }
    ]
   },
   {
    "title": {
     "en": "C",
     "nl": "C"
    },
    "type": "line",
    "x": {
     "from": 1
    },
    "axis": {
     "min": 50,
     "max": 90,
     "step": 20
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       68,
       72,
       69,
       71,
       70,
       68,
       72,
       70,
       71,
       69,
       68,
       72,
       70,
       69,
       73,
       74
      ]
     }
    ],
    "refs": [
     {
      "role": "average",
      "at": 70,
      "label": {
       "en": "average before",
       "nl": "gemiddelde ervoor"
      }
     }
    ]
   },
   {
    "title": {
     "en": "D",
     "nl": "D"
    },
    "type": "line",
    "x": {
     "from": 1
    },
    "axis": {
     "min": 50,
     "max": 90,
     "step": 20
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       70,
       68,
       72,
       69,
       71,
       70,
       68,
       72,
       74,
       75,
       73,
       76,
       74,
       75,
       73,
       76
      ]
     }
    ],
    "refs": [
     {
      "role": "average",
      "at": 70,
      "label": {
       "en": "average before",
       "nl": "gemiddelde ervoor"
      }
     }
    ]
   }
  ]
 },
 "perf.variation.test.five": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Jobs ready on time per week",
   "nl": "Klussen op tijd klaar per week"
  },
  "x": {
   "from": 21,
   "title": {
    "en": "week",
    "nl": "week"
   }
  },
  "axis": {
   "min": 50,
   "max": 100,
   "step": 10,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "refs": [
   {
    "role": "average",
    "at": 76,
    "label": {
     "en": "average",
     "nl": "gemiddelde"
    }
   },
   {
    "role": "limit",
    "at": 91,
    "label": {
     "en": "upper limit",
     "nl": "bovengrens"
    }
   },
   {
    "role": "limit",
    "at": 61,
    "label": {
     "en": "lower limit",
     "nl": "ondergrens"
    }
   }
  ],
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "on time",
     "nl": "op tijd"
    },
    "values": [
     72,
     78,
     75,
     81,
     74
    ]
   }
  ]
 },
 "perf.variation.test.green": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Rooms ready on time per week",
   "nl": "Kamers op tijd klaar per week"
  },
  "x": {
   "from": 1,
   "title": {
    "en": "week",
    "nl": "week"
   }
  },
  "axis": {
   "min": 70,
   "max": 100,
   "step": 10,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "refs": [
   {
    "role": "average",
    "at": 88,
    "label": {
     "en": "average",
     "nl": "gemiddelde"
    }
   },
   {
    "role": "limit",
    "at": 80,
    "label": {
     "en": "lower limit",
     "nl": "ondergrens"
    }
   },
   {
    "role": "target",
    "at": 75,
    "label": {
     "en": "target",
     "nl": "doel"
    }
   }
  ],
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "on time",
     "nl": "op tijd"
    },
    "values": [
     89,
     87,
     91,
     86,
     90,
     88,
     85,
     90,
     88,
     89,
     86,
     91,
     87,
     86,
     85,
     87,
     84,
     86,
     85,
     86
    ]
   }
  ]
 },
 "perf.variation.test.high": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Panes delivered on time per week",
   "nl": "Ruiten op tijd geleverd per week"
  },
  "x": {
   "from": 1,
   "title": {
    "en": "week",
    "nl": "week"
   }
  },
  "axis": {
   "min": 70,
   "max": 100,
   "step": 10,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "refs": [
   {
    "role": "average",
    "at": 83,
    "label": {
     "en": "average",
     "nl": "gemiddelde"
    }
   },
   {
    "role": "limit",
    "at": 91,
    "label": {
     "en": "upper limit",
     "nl": "bovengrens"
    }
   },
   {
    "role": "limit",
    "at": 75,
    "label": {
     "en": "lower limit",
     "nl": "ondergrens"
    }
   }
  ],
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "on time",
     "nl": "op tijd"
    },
    "values": [
     83,
     86,
     82,
     85,
     81,
     84,
     86,
     83,
     80,
     85,
     81,
     80,
     84,
     81,
     95,
     82,
     79,
     85
    ]
   }
  ]
 },
 "perf.variation.test.periods": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "Parcels delivered on time",
   "nl": "Pakketten op tijd bezorgd"
  },
  "x": {
   "labels": [
    {
     "en": "North, week 31",
     "nl": "Noord, week 31"
    },
    {
     "en": "South, week 38",
     "nl": "Zuid, week 38"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 100,
   "step": 25,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "on time",
     "nl": "op tijd"
    },
    "values": [
     91,
     78
    ]
   }
  ]
 },
 "perf.variation.test.rota": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Repairs ready on time per week",
   "nl": "Reparaties op tijd klaar per week"
  },
  "x": {
   "from": 14,
   "title": {
    "en": "week",
    "nl": "week"
   }
  },
  "axis": {
   "min": 70,
   "max": 100,
   "step": 10,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "on time",
     "nl": "op tijd"
    },
    "values": [
     94,
     86,
     84,
     87,
     83,
     85,
     86,
     84
    ]
   }
  ]
 },
 "perf.variation.test.twocrews": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "On time, May and June",
   "nl": "Op tijd, mei en juni"
  },
  "x": {
   "labels": [
    {
     "en": "May",
     "nl": "mei"
    },
    {
     "en": "June",
     "nl": "jun"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 100,
   "step": 50,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "refs": [
   {
    "role": "average",
    "at": 84,
    "label": {
     "en": "usual level",
     "nl": "gewone niveau"
    }
   }
  ],
  "panels": [
   {
    "title": {
     "en": "Crew Red, morning start from June",
     "nl": "Ploeg Rood, dagstart vanaf juni"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       73,
       85
      ]
     }
    ]
   },
   {
    "title": {
     "en": "Crew Blue, no morning start",
     "nl": "Ploeg Blauw, geen dagstart"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       84,
       83
      ]
     }
    ]
   }
  ]
 },
 "perf.variation.test.sites": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "Delivered on time per site",
   "nl": "Op tijd geleverd per vestiging"
  },
  "x": {
   "labels": [
    {
     "en": "Lochem 20 (55–100)",
     "nl": "Lochem 20 (55–100)"
    },
    {
     "en": "Goor 100 (73–95)",
     "nl": "Goor 100 (73–95)"
    },
    {
     "en": "Borne 400 (79–90)",
     "nl": "Borne 400 (79–90)"
    },
    {
     "en": "Rijssen 100 (73–95)",
     "nl": "Rijssen 100 (73–95)"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 100,
   "step": 25,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "refs": [
   {
    "role": "average",
    "at": 85,
    "label": {
     "en": "chain average",
     "nl": "gemiddelde van de keten"
    }
   }
  ],
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "on time",
     "nl": "op tijd"
    },
    "values": [
     65,
     80,
     76,
     92
    ]
   }
  ]
 },
 "perf.variation.test.june": {
  "kind": "chart",
  "small": true,
  "title": {
   "en": "On time, in percent",
   "nl": "Op tijd, in procenten"
  },
  "panels": [
   {
    "title": {
     "en": "A",
     "nl": "A"
    },
    "type": "line",
    "x": {
     "from": 1
    },
    "axis": {
     "min": 70,
     "max": 100,
     "step": 10
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       85,
       83,
       87,
       84,
       86,
       85,
       86,
       84,
       87,
       85,
       86,
       84
      ]
     }
    ],
    "refs": [
     {
      "role": "average",
      "at": 85,
      "label": {
       "en": "12-month average",
       "nl": "gemiddelde 12 maanden"
      }
     }
    ]
   },
   {
    "title": {
     "en": "B",
     "nl": "B"
    },
    "type": "columns",
    "x": {
     "labels": [
      {
       "en": "Jun 25",
       "nl": "jun 25"
      },
      {
       "en": "Jun 26",
       "nl": "jun 26"
      }
     ]
    },
    "axis": {
     "min": 0,
     "max": 100,
     "step": 50
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       93,
       84
      ]
     }
    ]
   },
   {
    "title": {
     "en": "C",
     "nl": "C"
    },
    "type": "line",
    "x": {
     "from": 1
    },
    "axis": {
     "min": 70,
     "max": 100,
     "step": 10
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       86,
       84,
       87,
       85,
       86,
       84
      ]
     }
    ],
    "refs": [
     {
      "role": "target",
      "at": 90,
      "label": {
       "en": "budget",
       "nl": "budget"
      }
     }
    ]
   },
   {
    "title": {
     "en": "D",
     "nl": "D"
    },
    "type": "line",
    "x": {
     "from": 1
    },
    "axis": {
     "min": 70,
     "max": 100,
     "step": 10
    },
    "refs": [
     {
      "role": "average",
      "at": 85,
      "label": {
       "en": "12-month average",
       "nl": "gemiddelde 12 maanden"
      }
     }
    ],
    "series": [
     {
      "look": "outline",
      "label": {
       "en": "year to date",
       "nl": "jaar tot nu toe"
      },
      "values": [
       86,
       85,
       86,
       86,
       86,
       85
      ]
     }
    ]
   }
  ]
 },
 "perf.variation.test.complaints": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Complaints per week",
   "nl": "Klachten per week"
  },
  "x": {
   "from": 1,
   "title": {
    "en": "week",
    "nl": "week"
   }
  },
  "axis": {
   "min": 0,
   "max": 40,
   "step": 10
  },
  "refs": [
   {
    "role": "average",
    "at": 20,
    "label": {
     "en": "average",
     "nl": "gemiddelde"
    }
   },
   {
    "role": "limit",
    "at": 32,
    "label": {
     "en": "upper limit",
     "nl": "bovengrens"
    }
   }
  ],
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "complaints",
     "nl": "klachten"
    },
    "values": [
     18,
     23,
     17,
     22,
     19,
     24,
     16,
     21,
     20,
     23,
     18,
     22,
     19,
     21
    ]
   }
  ]
 },
 "perf.variation.test.leadtime": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Lead time per week",
   "nl": "Doorlooptijd per week"
  },
  "x": {
   "from": 1,
   "title": {
    "en": "week",
    "nl": "week"
   }
  },
  "axis": {
   "min": 5,
   "max": 25,
   "step": 5,
   "unit": {
    "en": "days",
    "nl": "dagen"
   }
  },
  "refs": [
   {
    "role": "average",
    "at": 12,
    "label": {
     "en": "average",
     "nl": "gemiddelde"
    }
   },
   {
    "role": "limit",
    "at": 17,
    "label": {
     "en": "upper limit",
     "nl": "bovengrens"
    }
   },
   {
    "role": "action",
    "at": 21,
    "label": {
     "en": "action line",
     "nl": "actiegrens"
    }
   }
  ],
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "lead time",
     "nl": "doorlooptijd"
    },
    "values": [
     11,
     13,
     12,
     10,
     14,
     12,
     11,
     13,
     12,
     11,
     13,
     12,
     14,
     19
    ]
   }
  ]
 },
 "perf.variation.test.run": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "On-time delivery per week",
   "nl": "Levering op tijd per week"
  },
  "x": {
   "from": 1,
   "title": {
    "en": "week",
    "nl": "week"
   }
  },
  "axis": {
   "min": 65,
   "max": 90,
   "step": 5,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "refs": [
   {
    "role": "average",
    "at": 84,
    "label": {
     "en": "average",
     "nl": "gemiddelde"
    }
   },
   {
    "role": "limit",
    "at": 75,
    "label": {
     "en": "lower limit",
     "nl": "ondergrens"
    }
   },
   {
    "role": "action",
    "at": 70,
    "label": {
     "en": "action line",
     "nl": "actiegrens"
    }
   }
  ],
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "on time",
     "nl": "op tijd"
    },
    "values": [
     85,
     82,
     86,
     84,
     87,
     81,
     85,
     83,
     86,
     82,
     85,
     83,
     82,
     80,
     83,
     79,
     81,
     82,
     80,
     81
    ]
   }
  ]
 }
};
