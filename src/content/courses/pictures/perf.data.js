export default {
 "perf.data.record.line": {
  "kind": "table",
  "head": [
   {
    "en": "Field",
    "nl": "Veld"
   },
   {
    "en": "This line",
    "nl": "Deze regel"
   }
  ],
  "rows": [
   [
    {
     "en": "order number",
     "nl": "ordernummer"
    },
    {
     "en": "4711",
     "nl": "4711"
    }
   ],
   [
    {
     "en": "line number",
     "nl": "regelnummer"
    },
    {
     "en": "2",
     "nl": "2"
    }
   ],
   [
    {
     "en": "agreed delivery date",
     "nl": "afgesproken leverdatum"
    },
    {
     "en": "12 May",
     "nl": "12 mei"
    }
   ],
   [
    {
     "en": "actual delivery date",
     "nl": "werkelijke leverdatum"
    },
    {
     "en": "14 May",
     "nl": "14 mei"
    }
   ]
  ]
 },
 "perf.data.routine.sheet": {
  "kind": "table",
  "head": [
   {
    "en": "Machine",
    "nl": "Machine"
   },
   {
    "en": "Minutes",
    "nl": "Minuten"
   },
   {
    "en": "Reason",
    "nl": "Reden"
   }
  ],
  "rows": [
   [
    {
     "en": "Press 1",
     "nl": "Pers 1"
    },
    {
     "en": "15",
     "nl": "15"
    },
    {
     "en": "no material",
     "nl": "geen materiaal"
    }
   ],
   [
    {
     "en": "Press 3",
     "nl": "Pers 3"
    },
    {
     "en": "40",
     "nl": "40"
    },
    {
     "en": "breakdown",
     "nl": "storing"
    }
   ],
   [
    {
     "en": "Press 2",
     "nl": "Pers 2"
    },
    {
     "en": "10",
     "nl": "10"
    },
    {
     "en": "changeover",
     "nl": "omstellen"
    }
   ]
  ]
 },
 "perf.data.error.dots": {
  "kind": "chart",
  "type": "dots",
  "title": {
   "en": "Six stops that each really took 12 minutes",
   "nl": "Zes stops die elk echt 12 minuten duurden"
  },
  "axis": {
   "min": 8,
   "max": 16,
   "step": 2,
   "unit": {
    "en": "min",
    "nl": "min"
   }
  },
  "refs": [
   {
    "role": "target",
    "at": 12,
    "label": {
     "en": "true value",
     "nl": "echte waarde"
    }
   }
  ],
  "panels": [
   {
    "title": {
     "en": "Always too low",
     "nl": "Steeds te laag"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "written down",
       "nl": "genoteerd"
      },
      "values": [
       9,
       10,
       10,
       10,
       10,
       11
      ]
     }
    ]
   },
   {
    "title": {
     "en": "Sometimes high, sometimes low",
     "nl": "Nu te hoog, dan te laag"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "written down",
       "nl": "genoteerd"
      },
      "values": [
       10,
       11,
       12,
       12,
       13,
       14
      ]
     }
    ]
   }
  ]
 },
 "perf.data.twoway.directions": {
  "kind": "table",
  "head": [
   {
    "en": "direction",
    "nl": "richting"
   },
   {
    "en": "system to floor",
    "nl": "van systeem naar vloer"
   },
   {
    "en": "floor to system",
    "nl": "van vloer naar systeem"
   }
  ],
  "rows": [
   [
    {
     "en": "where you start",
     "nl": "waar je begint"
    },
    {
     "en": "what is already there",
     "nl": "wat er al staat"
    },
    {
     "en": "what you see happen",
     "nl": "wat je ziet gebeuren"
    }
   ],
   [
    {
     "en": "what you look up",
     "nl": "wat je opzoekt"
    },
    {
     "en": "whether it happened",
     "nl": "of het zo is gebeurd"
    },
    {
     "en": "whether it was recorded",
     "nl": "of het is vastgelegd"
    }
   ],
   [
    {
     "en": "what you find",
     "nl": "wat je vindt"
    },
    {
     "en": "lines that are wrong",
     "nl": "regels die niet kloppen"
    },
    {
     "en": "what is missing",
     "nl": "wat ontbreekt"
    }
   ]
  ]
 },
 "perf.data.goodenough.range": {
  "kind": "table",
  "head": [
   {
    "en": "on the board",
    "nl": "op het bord"
   },
   {
    "en": "78",
    "nl": "78"
   },
   {
    "en": "91",
    "nl": "91"
   }
  ],
  "rows": [
   [
    {
     "en": "true value",
     "nl": "echte waarde"
    },
    {
     "en": "75 to 81",
     "nl": "75 tot 81"
    },
    {
     "en": "88 to 94",
     "nl": "88 tot 94"
    }
   ],
   [
    {
     "en": "action line of 90",
     "nl": "actiegrens van 90"
    },
    {
     "en": "stays below",
     "nl": "blijft eronder"
    },
    {
     "en": "can be below",
     "nl": "kan eronder liggen"
    }
   ],
   [
    {
     "en": "the error",
     "nl": "de fout"
    },
    {
     "en": "does not matter",
     "nl": "doet er niet toe"
    },
    {
     "en": "does matter",
     "nl": "doet er wel toe"
    }
   ]
  ]
 },
 "perf.data.ratings.scorers": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "Same workplaces, two assessors, score 0 to 5",
   "nl": "Zelfde werkplekken, twee beoordelaars, 0 tot 5"
  },
  "x": {
   "labels": [
    {
     "en": "Press 1",
     "nl": "Pers 1"
    },
    {
     "en": "Press 2",
     "nl": "Pers 2"
    },
    {
     "en": "Assembly",
     "nl": "Montage"
    },
    {
     "en": "Warehouse",
     "nl": "Magazijn"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 5,
   "step": 1
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "assessor A",
     "nl": "beoordelaar A"
    },
    "values": [
     2,
     3,
     3,
     2
    ]
   },
   {
    "look": "outline",
    "label": {
     "en": "assessor B",
     "nl": "beoordelaar B"
    },
    "values": [
     3,
     4,
     4,
     4
    ]
   }
  ]
 },
 "perf.data.path.steps": {
  "kind": "flow",
  "steps": [
   {
    "label": {
     "en": "something happens",
     "nl": "er gebeurt iets"
    },
    "note": {
     "en": "not noticed",
     "nl": "niet opgemerkt"
    }
   },
   {
    "label": {
     "en": "record",
     "nl": "vastleggen"
    },
    "note": {
     "en": "forgotten or estimated",
     "nl": "vergeten of geschat"
    }
   },
   {
    "label": {
     "en": "store",
     "nl": "opslaan"
    },
    "note": {
     "en": "overwritten",
     "nl": "overschreven"
    }
   },
   {
    "label": {
     "en": "select and calculate",
     "nl": "selecteren en rekenen"
    },
    "note": {
     "en": "outside the selection",
     "nl": "buiten de selectie"
    }
   },
   {
    "label": {
     "en": "board",
     "nl": "bord"
    },
    "note": {
     "en": "rounded",
     "nl": "afgerond"
    }
   }
  ]
 },
 "perf.data.reconcile.piles": {
  "kind": "table",
  "head": [
   {
    "en": "pile",
    "nl": "stapel"
   },
   {
    "en": "what you do",
    "nl": "wat je doet"
   }
  ],
  "rows": [
   [
    {
     "en": "in both and equal",
     "nl": "in beide en gelijk"
    },
    {
     "en": "done",
     "nl": "klaar"
    }
   ],
   [
    {
     "en": "in both but different",
     "nl": "in beide, maar verschillend"
    },
    {
     "en": "find the cause",
     "nl": "zoek de oorzaak"
    }
   ],
   [
    {
     "en": "only in A",
     "nl": "alleen in A"
    },
    {
     "en": "find the cause",
     "nl": "zoek de oorzaak"
    }
   ],
   [
    {
     "en": "only in B",
     "nl": "alleen in B"
    },
    {
     "en": "find the cause",
     "nl": "zoek de oorzaak"
    }
   ]
  ]
 },
 "perf.data.corrections.trace": {
  "kind": "table",
  "head": [
   {
    "en": "field",
    "nl": "veld"
   },
   {
    "en": "correction",
    "nl": "correctie"
   }
  ],
  "rows": [
   [
    {
     "en": "old value",
     "nl": "oude waarde"
    },
    {
     "en": "31",
     "nl": "31"
    }
   ],
   [
    {
     "en": "new value",
     "nl": "nieuwe waarde"
    },
    {
     "en": "28",
     "nl": "28"
    }
   ],
   [
    {
     "en": "who",
     "nl": "wie"
    },
    {
     "en": "the planner on duty",
     "nl": "de planner van dienst"
    }
   ],
   [
    {
     "en": "when",
     "nl": "wanneer"
    },
    {
     "en": "26 March",
     "nl": "26 maart"
    }
   ],
   [
    {
     "en": "why",
     "nl": "waarom"
    },
    {
     "en": "double reports",
     "nl": "dubbele meldingen"
    }
   ]
  ]
 },
 "perf.data.average.shapes": {
  "kind": "chart",
  "type": "dots",
  "title": {
   "en": "Same average, three shapes",
   "nl": "Zelfde gemiddelde, drie vormen"
  },
  "axis": {
   "min": 0,
   "max": 60,
   "step": 10,
   "unit": {
    "en": "days",
    "nl": "dagen"
   }
  },
  "refs": [
   {
    "role": "average",
    "at": 20,
    "label": {
     "en": "average",
     "nl": "gemiddelde"
    }
   }
  ],
  "panels": [
   {
    "title": {
     "en": "Bunched",
     "nl": "Dicht bijeen"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "one case",
       "nl": "één geval"
      },
      "values": [
       18,
       19,
       19,
       20,
       20,
       21,
       21,
       22
      ]
     }
    ]
   },
   {
    "title": {
     "en": "Long tail",
     "nl": "Lange staart"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "one case",
       "nl": "één geval"
      },
      "values": [
       10,
       11,
       12,
       13,
       14,
       16,
       24,
       60
      ]
     }
    ]
   },
   {
    "title": {
     "en": "Two groups",
     "nl": "Twee groepen"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "one case",
       "nl": "één geval"
      },
      "values": [
       9,
       10,
       10,
       11,
       29,
       30,
       30,
       31
      ]
     }
    ]
   }
  ]
 },
 "perf.data.summary.orders": {
  "kind": "chart",
  "type": "dots",
  "title": {
   "en": "20 orders, delivered and still open",
   "nl": "20 orders, geleverd en nog open"
  },
  "axis": {
   "min": 0,
   "max": 50,
   "step": 10,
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
     "en": "median",
     "nl": "mediaan"
    }
   },
   {
    "role": "target",
    "at": 20,
    "label": {
     "en": "promised",
     "nl": "beloofd"
    }
   }
  ],
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "delivered",
     "nl": "geleverd"
    },
    "values": [
     8,
     9,
     9,
     10,
     10,
     11,
     11,
     12,
     12,
     12,
     13,
     14,
     15,
     18,
     22,
     46
    ]
   },
   {
    "look": "outline",
    "label": {
     "en": "still open",
     "nl": "nog open"
    },
    "values": [
     16,
     25,
     31,
     38
    ]
   }
  ],
  "marks": [
   {
    "at": [
     16
    ],
    "label": {
     "en": "slowest delivered",
     "nl": "traagste geleverde"
    }
   }
  ]
 },
 "perf.data.mix.total": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "Each kind better, total worse",
   "nl": "Elke soort beter, totaal slechter"
  },
  "x": {
   "labels": [
    {
     "en": "small",
     "nl": "klein"
    },
    {
     "en": "large",
     "nl": "groot"
    },
    {
     "en": "total",
     "nl": "totaal"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 100,
   "step": 25,
   "unit": {
    "en": "% on time",
    "nl": "% op tijd"
   }
  },
  "series": [
   {
    "look": "light",
    "label": {
     "en": "month 1",
     "nl": "maand 1"
    },
    "values": [
     90,
     50,
     82
    ]
   },
   {
    "look": "solid",
    "label": {
     "en": "month 2",
     "nl": "maand 2"
    },
    "values": [
     95,
     55,
     71
    ]
   }
  ]
 },
 "perf.data.mix.jobs": {
  "kind": "table",
  "head": [
   {
    "en": "on time",
    "nl": "op tijd"
   },
   {
    "en": "month 1",
    "nl": "maand 1"
   },
   {
    "en": "month 2",
    "nl": "maand 2"
   }
  ],
  "rows": [
   [
    {
     "en": "small jobs",
     "nl": "kleine klussen"
    },
    {
     "en": "72 of 80",
     "nl": "72 van 80"
    },
    {
     "en": "38 of 40",
     "nl": "38 van 40"
    }
   ],
   [
    {
     "en": "large jobs",
     "nl": "grote klussen"
    },
    {
     "en": "10 of 20",
     "nl": "10 van 20"
    },
    {
     "en": "33 of 60",
     "nl": "33 van 60"
    }
   ],
   [
    {
     "en": "total",
     "nl": "totaal"
    },
    {
     "en": "82 of 100",
     "nl": "82 van 100"
    },
    {
     "en": "71 of 100",
     "nl": "71 van 100"
    }
   ]
  ]
 },
 "perf.data.blindspot.break": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Lead time per month",
   "nl": "Doorlooptijd per maand"
  },
  "x": {
   "labels": [
    {
     "en": "Jan",
     "nl": "jan"
    },
    {
     "en": "Feb",
     "nl": "feb"
    },
    {
     "en": "Mar",
     "nl": "mrt"
    },
    {
     "en": "Apr",
     "nl": "apr"
    },
    {
     "en": "May",
     "nl": "mei"
    },
    {
     "en": "Jun",
     "nl": "jun"
    },
    {
     "en": "Jul",
     "nl": "jul"
    },
    {
     "en": "Aug",
     "nl": "aug"
    },
    {
     "en": "Sep",
     "nl": "sep"
    },
    {
     "en": "Oct",
     "nl": "okt"
    },
    {
     "en": "Nov",
     "nl": "nov"
    },
    {
     "en": "Dec",
     "nl": "dec"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 20,
   "step": 5,
   "unit": {
    "en": "days",
    "nl": "dagen"
   }
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "lead time",
     "nl": "doorlooptijd"
    },
    "values": [
     14,
     15,
     14,
     13,
     14,
     14,
     9,
     10,
     9,
     9,
     10,
     9
    ]
   }
  ],
  "marks": [
   {
    "after": 6,
    "label": {
     "en": "from here: median, not average",
     "nl": "vanaf hier: mediaan, geen gemiddelde"
    }
   }
  ]
 },
 "perf.data.blindspot.both": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Same year, two calculations",
   "nl": "Zelfde jaar, twee rekenwijzen"
  },
  "x": {
   "labels": [
    {
     "en": "Jan",
     "nl": "jan"
    },
    {
     "en": "Feb",
     "nl": "feb"
    },
    {
     "en": "Mar",
     "nl": "mrt"
    },
    {
     "en": "Apr",
     "nl": "apr"
    },
    {
     "en": "May",
     "nl": "mei"
    },
    {
     "en": "Jun",
     "nl": "jun"
    },
    {
     "en": "Jul",
     "nl": "jul"
    },
    {
     "en": "Aug",
     "nl": "aug"
    },
    {
     "en": "Sep",
     "nl": "sep"
    },
    {
     "en": "Oct",
     "nl": "okt"
    },
    {
     "en": "Nov",
     "nl": "nov"
    },
    {
     "en": "Dec",
     "nl": "dec"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 20,
   "step": 5,
   "unit": {
    "en": "days",
    "nl": "dagen"
   }
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "average",
     "nl": "gemiddelde"
    },
    "values": [
     14,
     15,
     14,
     13,
     14,
     14,
     14,
     15,
     14,
     14,
     15,
     14
    ]
   },
   {
    "look": "outline",
    "label": {
     "en": "median",
     "nl": "mediaan"
    },
    "values": [
     9,
     10,
     9,
     9,
     10,
     9,
     9,
     10,
     9,
     9,
     10,
     9
    ]
   }
  ]
 },
 "perf.data.test.writers": {
  "kind": "chart",
  "small": true,
  "type": "dots",
  "title": {
   "en": "Changeovers as written down, in minutes",
   "nl": "Omstellingen zoals genoteerd, in minuten"
  },
  "axis": {
   "min": 10,
   "max": 35,
   "step": 5
  },
  "refs": [
   {
    "role": "target",
    "at": 20,
    "label": {
     "en": "true value",
     "nl": "echte waarde"
    }
   }
  ],
  "panels": [
   {
    "title": {
     "en": "A",
     "nl": "A"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "written down",
       "nl": "genoteerd"
      },
      "values": [
       15,
       16,
       16,
       17,
       17,
       18,
       18
      ]
     }
    ]
   },
   {
    "title": {
     "en": "B",
     "nl": "B"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "written down",
       "nl": "genoteerd"
      },
      "values": [
       15,
       17,
       18,
       22,
       23,
       24,
       28
      ]
     }
    ]
   },
   {
    "title": {
     "en": "C",
     "nl": "C"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "written down",
       "nl": "genoteerd"
      },
      "values": [
       23,
       24,
       24,
       25,
       25,
       26,
       28
      ]
     }
    ]
   },
   {
    "title": {
     "en": "D",
     "nl": "D"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "written down",
       "nl": "genoteerd"
      },
      "values": [
       22,
       23,
       25,
       26,
       27,
       29,
       30
      ]
     }
    ]
   }
  ]
 },
 "perf.data.test.assessors": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "Score per area, 0 to 5",
   "nl": "Score per afdeling, 0 tot 5"
  },
  "x": {
   "labels": [
    {
     "en": "Sawing",
     "nl": "Zagerij"
    },
    {
     "en": "Painting",
     "nl": "Spuiterij"
    },
    {
     "en": "Packing",
     "nl": "Inpak"
    },
    {
     "en": "Office",
     "nl": "Kantoor"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 5,
   "step": 1
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "assessor A",
     "nl": "beoordelaar A"
    },
    "values": [
     4,
     2,
     4,
     3
    ]
   },
   {
    "look": "outline",
    "label": {
     "en": "assessor B",
     "nl": "beoordelaar B"
    },
    "values": [
     4,
     4,
     2,
     3
    ]
   }
  ]
 },
 "perf.data.test.crews": {
  "kind": "chart",
  "small": true,
  "type": "dots",
  "title": {
   "en": "Days per job, four crews",
   "nl": "Dagen per klus, vier ploegen"
  },
  "axis": {
   "min": 0,
   "max": 60,
   "step": 10
  },
  "refs": [
   {
    "role": "average",
    "at": 15,
    "label": {
     "en": "average",
     "nl": "gemiddelde"
    }
   }
  ],
  "panels": [
   {
    "title": {
     "en": "A",
     "nl": "A"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "one job",
       "nl": "één klus"
      },
      "values": [
       8,
       8,
       9,
       9,
       10,
       10,
       11,
       55
      ]
     }
    ]
   },
   {
    "title": {
     "en": "B",
     "nl": "B"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "one job",
       "nl": "één klus"
      },
      "values": [
       7,
       8,
       8,
       9,
       21,
       22,
       22,
       23
      ]
     }
    ]
   },
   {
    "title": {
     "en": "C",
     "nl": "C"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "one job",
       "nl": "één klus"
      },
      "values": [
       13,
       14,
       14,
       15,
       15,
       16,
       16,
       17
      ]
     }
    ]
   },
   {
    "title": {
     "en": "D",
     "nl": "D"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "one job",
       "nl": "één klus"
      },
      "values": [
       3,
       4,
       5,
       21,
       21,
       22,
       22,
       22
      ]
     }
    ]
   }
  ]
 },
 "perf.data.test.quotes": {
  "kind": "chart",
  "type": "dots",
  "title": {
   "en": "Days per quote, ten quotes",
   "nl": "Dagen per offerte, tien offertes"
  },
  "axis": {
   "min": 0,
   "max": 40,
   "step": 10,
   "unit": {
    "en": "days",
    "nl": "dagen"
   }
  },
  "refs": [
   {
    "role": "average",
    "at": 10,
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
     "en": "one quote",
     "nl": "één offerte"
    },
    "values": [
     5,
     6,
     6,
     7,
     7,
     8,
     9,
     9,
     10,
     33
    ]
   }
  ]
 },
 "perf.data.test.promise": {
  "kind": "chart",
  "small": true,
  "type": "dots",
  "title": {
   "en": "Days per delivery, four branches",
   "nl": "Dagen per levering, vier filialen"
  },
  "axis": {
   "min": 0,
   "max": 30,
   "step": 10
  },
  "refs": [
   {
    "role": "target",
    "at": 10,
    "label": {
     "en": "promised",
     "nl": "beloofd"
    }
   }
  ],
  "panels": [
   {
    "title": {
     "en": "A",
     "nl": "A"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "one delivery",
       "nl": "één levering"
      },
      "values": [
       3,
       3,
       4,
       4,
       5,
       12,
       12,
       13
      ]
     }
    ]
   },
   {
    "title": {
     "en": "B",
     "nl": "B"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "one delivery",
       "nl": "één levering"
      },
      "values": [
       3,
       4,
       5,
       5,
       6,
       12,
       13,
       13
      ]
     }
    ]
   },
   {
    "title": {
     "en": "C",
     "nl": "C"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "one delivery",
       "nl": "één levering"
      },
      "values": [
       2,
       3,
       3,
       3,
       4,
       4,
       5,
       24
      ]
     }
    ]
   },
   {
    "title": {
     "en": "D",
     "nl": "D"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "one delivery",
       "nl": "één levering"
      },
      "values": [
       7,
       7,
       8,
       8,
       8,
       8,
       8,
       8
      ]
     }
    ]
   }
  ]
 },
 "perf.data.test.open": {
  "kind": "chart",
  "type": "dots",
  "title": {
   "en": "Days per order",
   "nl": "Dagen per order"
  },
  "axis": {
   "min": 0,
   "max": 30,
   "step": 5,
   "unit": {
    "en": "days",
    "nl": "dagen"
   }
  },
  "refs": [
   {
    "role": "target",
    "at": 15,
    "label": {
     "en": "promised",
     "nl": "beloofd"
    }
   }
  ],
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "delivered",
     "nl": "geleverd"
    },
    "values": [
     6,
     8,
     9,
     11,
     12,
     12,
     13,
     14,
     14,
     16
    ]
   }
  ]
 },
 "perf.data.test.kinds": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "Connections on time",
   "nl": "Aansluitingen op tijd"
  },
  "x": {
   "labels": [
    {
     "en": "homes",
     "nl": "woningen"
    },
    {
     "en": "business",
     "nl": "bedrijven"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 100,
   "step": 25,
   "unit": {
    "en": "% on time",
    "nl": "% op tijd"
   }
  },
  "series": [
   {
    "look": "light",
    "label": {
     "en": "May",
     "nl": "mei"
    },
    "values": [
     90,
     70
    ]
   },
   {
    "look": "solid",
    "label": {
     "en": "June",
     "nl": "juni"
    },
    "values": [
     90,
     55
    ]
   }
  ]
 },
 "perf.data.test.branches": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "On time per kind of work",
   "nl": "Op tijd per soort werk"
  },
  "x": {
   "labels": [
    {
     "en": "planned",
     "nl": "gepland"
    },
    {
     "en": "urgent",
     "nl": "spoed"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 100,
   "step": 25,
   "unit": {
    "en": "% on time",
    "nl": "% op tijd"
   }
  },
  "series": [
   {
    "look": "light",
    "label": {
     "en": "North",
     "nl": "Noord"
    },
    "values": [
     92,
     48
    ]
   },
   {
    "look": "solid",
    "label": {
     "en": "South",
     "nl": "Zuid"
    },
    "values": [
     96,
     56
    ]
   }
  ]
 },
 "perf.data.test.switch": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Lead time per month",
   "nl": "Doorlooptijd per maand"
  },
  "x": {
   "labels": [
    {
     "en": "Mar",
     "nl": "mrt"
    },
    {
     "en": "Apr",
     "nl": "apr"
    },
    {
     "en": "May",
     "nl": "mei"
    },
    {
     "en": "Jun",
     "nl": "jun"
    },
    {
     "en": "Jul",
     "nl": "jul"
    },
    {
     "en": "Aug",
     "nl": "aug"
    },
    {
     "en": "Sep",
     "nl": "sep"
    },
    {
     "en": "Oct",
     "nl": "okt"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 25,
   "step": 5,
   "unit": {
    "en": "days",
    "nl": "dagen"
   }
  },
  "series": [
   {
    "look": "outline",
    "label": {
     "en": "average, recalculated",
     "nl": "gemiddelde, nagerekend"
    },
    "values": [
     20,
     19,
     20,
     14,
     14,
     15,
     14,
     15
    ]
   },
   {
    "look": "solid",
    "label": {
     "en": "on the board",
     "nl": "op het bord"
    },
    "values": [
     20,
     19,
     20,
     14,
     14,
     9,
     8,
     9
    ]
   }
  ]
 }
};
