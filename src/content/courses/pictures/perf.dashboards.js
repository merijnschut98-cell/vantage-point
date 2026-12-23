export default {
 "perf.dashboards.decide.sentence": {
  "kind": "table",
  "head": [
   {
    "en": "The decision sentence",
    "nl": "De besluitzin"
   },
   {
    "en": "Example",
    "nl": "Voorbeeld"
   }
  ],
  "rows": [
   [
    {
     "en": "Who",
     "nl": "Wie"
    },
    {
     "en": "the planner",
     "nl": "de planner"
    }
   ],
   [
    {
     "en": "Decides what",
     "nl": "Beslist wat"
    },
    {
     "en": "which late job gets priority",
     "nl": "welke late klus voorrang krijgt"
    }
   ],
   [
    {
     "en": "Which meeting",
     "nl": "Welk overleg"
    },
    {
     "en": "the Monday meeting",
     "nl": "het maandagoverleg"
    }
   ],
   [
    {
     "en": "Which number",
     "nl": "Welk cijfer"
    },
    {
     "en": "days late per job",
     "nl": "dagen te laat per klus"
    }
   ]
  ]
 },
 "perf.dashboards.sketch.steps": {
  "kind": "flow",
  "steps": [
   {
    "en": "Decision",
    "nl": "Besluit"
   },
   {
    "en": "Question",
    "nl": "Vraag"
   },
   {
    "en": "Number",
    "nl": "Cijfer"
   },
   {
    "en": "Sketch on paper",
    "nl": "Schets op papier"
   },
   {
    "en": "Test with the reader",
    "nl": "Proef met de lezer"
   }
  ]
 },
 "perf.dashboards.layers.ladder": {
  "kind": "flow",
  "steps": [
   {
    "label": {
     "en": "Must someone act on this number now?",
     "nl": "Moet iemand nu iets doen met dit cijfer?"
    },
    "note": {
     "en": "Yes: alert",
     "nl": "Ja: melding"
    }
   },
   {
    "label": {
     "en": "Does the decision of this meeting hang on it?",
     "nl": "Hangt het besluit van dit overleg eraan?"
    },
    "note": {
     "en": "Yes: first screen",
     "nl": "Ja: eerste scherm"
    }
   },
   {
    "label": {
     "en": "Does anyone use it to find something out?",
     "nl": "Gebruikt iemand het om iets uit te zoeken?"
    },
    "note": {
     "en": "Yes: a click deeper",
     "nl": "Ja: een klik dieper"
    }
   },
   {
    "label": {
     "en": "Three times no: report",
     "nl": "Drie keer nee: rapport"
    }
   }
  ]
 },
 "perf.dashboards.question.forms": {
  "kind": "chart",
  "title": {
   "en": "Fault reports in two districts",
   "nl": "Storingsmeldingen in twee districten"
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
   "min": 0,
   "max": 30,
   "step": 10
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "North",
     "nl": "Noord"
    },
    "values": [
     14,
     16,
     19,
     21,
     24,
     26
    ]
   },
   {
    "look": "outline",
    "label": {
     "en": "South",
     "nl": "Zuid"
    },
    "values": [
     22,
     21,
     23,
     20,
     22,
     21
    ]
   }
  ],
  "panels": [
   {
    "title": {
     "en": "Line: how does it move?",
     "nl": "Lijn: hoe loopt het?"
    },
    "type": "line"
   },
   {
    "title": {
     "en": "Columns: which is bigger?",
     "nl": "Kolommen: welke is groter?"
    },
    "type": "columns"
   }
  ]
 },
 "perf.dashboards.question.table": {
  "kind": "table",
  "head": [
   {
    "en": "month",
    "nl": "maand"
   },
   {
    "en": "North",
    "nl": "Noord"
   },
   {
    "en": "South",
    "nl": "Zuid"
   }
  ],
  "rows": [
   [
    {
     "en": "jan",
     "nl": "jan"
    },
    {
     "en": "14",
     "nl": "14"
    },
    {
     "en": "22",
     "nl": "22"
    }
   ],
   [
    {
     "en": "feb",
     "nl": "feb"
    },
    {
     "en": "16",
     "nl": "16"
    },
    {
     "en": "21",
     "nl": "21"
    }
   ],
   [
    {
     "en": "mar",
     "nl": "mrt"
    },
    {
     "en": "19",
     "nl": "19"
    },
    {
     "en": "23",
     "nl": "23"
    }
   ],
   [
    {
     "en": "apr",
     "nl": "apr"
    },
    {
     "en": "21",
     "nl": "21"
    },
    {
     "en": "20",
     "nl": "20"
    }
   ],
   [
    {
     "en": "may",
     "nl": "mei"
    },
    {
     "en": "24",
     "nl": "24"
    },
    {
     "en": "22",
     "nl": "22"
    }
   ],
   [
    {
     "en": "jun",
     "nl": "jun"
    },
    {
     "en": "26",
     "nl": "26"
    },
    {
     "en": "21",
     "nl": "21"
    }
   ]
  ]
 },
 "perf.dashboards.question.pick": {
  "kind": "chart",
  "small": true,
  "title": {
   "en": "Four charts to choose from",
   "nl": "Vier grafieken om uit te kiezen"
  },
  "axis": {
   "min": 0,
   "max": 40,
   "step": 20
  },
  "panels": [
   {
    "title": {
     "en": "A",
     "nl": "A"
    },
    "type": "bars",
    "x": {
     "labels": [
      {
       "en": "cable",
       "nl": "kabel"
      },
      {
       "en": "box",
       "nl": "kast"
      },
      {
       "en": "meter",
       "nl": "meter"
      }
     ]
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "reports",
       "nl": "meldingen"
      },
      "values": [
       38,
       29,
       20
      ]
     }
    ]
   },
   {
    "title": {
     "en": "B",
     "nl": "B"
    },
    "type": "bars",
    "x": {
     "labels": [
      {
       "en": "North",
       "nl": "Noord"
      },
      {
       "en": "West",
       "nl": "West"
      },
      {
       "en": "South",
       "nl": "Zuid"
      },
      {
       "en": "East",
       "nl": "Oost"
      }
     ]
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "reports",
       "nl": "meldingen"
      },
      "values": [
       26,
       23,
       21,
       17
      ]
     }
    ]
   },
   {
    "title": {
     "en": "C",
     "nl": "C"
    },
    "type": "columns",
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
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "reports",
       "nl": "meldingen"
      },
      "values": [
       22,
       21,
       23,
       20,
       22,
       21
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
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "reports",
       "nl": "meldingen"
      },
      "values": [
       14,
       16,
       19,
       21,
       24,
       26
      ]
     }
    ]
   }
  ]
 },
 "perf.dashboards.clean.two": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "On-time delivery of two teams",
   "nl": "Levering op tijd van twee teams"
  },
  "cut": true,
  "x": {
   "labels": [
    {
     "en": "Team A",
     "nl": "Team A"
    },
    {
     "en": "Team B",
     "nl": "Team B"
    }
   ]
  },
  "axis": {
   "min": 80,
   "max": 90,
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
     "en": "on time",
     "nl": "op tijd"
    },
    "values": [
     82,
     86
    ]
   }
  ]
 },
 "perf.dashboards.clean.beforeafter": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "On time per product group",
   "nl": "Op tijd per productgroep"
  },
  "panels": [
   {
    "title": {
     "en": "First: no order, axis from 60",
     "nl": "Eerst: door elkaar, as vanaf 60"
    },
    "cut": true,
    "axis": {
     "min": 60,
     "max": 100,
     "step": 10,
     "unit": {
      "en": "%",
      "nl": "%"
     }
    },
    "x": {
     "labels": [
      {
       "en": "pumps",
       "nl": "pompen"
      },
      {
       "en": "valves",
       "nl": "kleppen"
      },
      {
       "en": "motors",
       "nl": "motoren"
      },
      {
       "en": "shafts",
       "nl": "assen"
      },
      {
       "en": "frames",
       "nl": "frames"
      },
      {
       "en": "bearings",
       "nl": "lagers"
      }
     ]
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       72,
       88,
       66,
       91,
       79,
       84
      ]
     }
    ]
   },
   {
    "title": {
     "en": "Then: sorted, from zero",
     "nl": "Daarna: gesorteerd, vanaf nul"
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
    "x": {
     "labels": [
      {
       "en": "shafts",
       "nl": "assen"
      },
      {
       "en": "valves",
       "nl": "kleppen"
      },
      {
       "en": "bearings",
       "nl": "lagers"
      },
      {
       "en": "frames",
       "nl": "frames"
      },
      {
       "en": "pumps",
       "nl": "pompen"
      },
      {
       "en": "motors",
       "nl": "motoren"
      }
     ]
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
       88,
       84,
       79,
       72,
       66
      ]
     }
    ]
   }
  ]
 },
 "perf.dashboards.dense.target": {
  "kind": "chart",
  "type": "bullet",
  "title": {
   "en": "One number against its target",
   "nl": "Eén cijfer tegen het doel"
  },
  "x": {
   "labels": [
    {
     "en": "on time this week",
     "nl": "op tijd deze week"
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
    "role": "target",
    "at": 90,
    "label": {
     "en": "target",
     "nl": "doel"
    }
   }
  ],
  "bands": [
   {
    "to": 75,
    "label": {
     "en": "poor",
     "nl": "slecht"
    }
   },
   {
    "to": 85,
    "label": {
     "en": "fair",
     "nl": "matig"
    }
   },
   {
    "label": {
     "en": "good",
     "nl": "goed"
    }
   }
  ],
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "actual",
     "nl": "werkelijk"
    },
    "values": [
     82
    ]
   }
  ]
 },
 "perf.dashboards.dense.teams": {
  "kind": "chart",
  "type": "line",
  "small": true,
  "title": {
   "en": "Six teams, twelve weeks, % on time",
   "nl": "Zes teams, twaalf weken, % op tijd"
  },
  "x": {
   "from": 1
  },
  "axis": {
   "min": 60,
   "max": 100,
   "step": 20
  },
  "panels": [
   {
    "title": {
     "en": "Team A",
     "nl": "Team A"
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
       87,
       84,
       86,
       83,
       86,
       88,
       84,
       85,
       87,
       84,
       86
      ]
     }
    ]
   },
   {
    "title": {
     "en": "Team B",
     "nl": "Team B"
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
       90,
       86,
       88,
       89,
       85,
       88,
       87,
       89
      ]
     }
    ]
   },
   {
    "title": {
     "en": "Team C",
     "nl": "Team C"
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
       84,
       81,
       85,
       83,
       80,
       84,
       82,
       85,
       81,
       83,
       82
      ]
     }
    ]
   },
   {
    "title": {
     "en": "Team D",
     "nl": "Team D"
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
       85,
       83,
       82,
       81,
       79,
       77,
       76,
       74,
       72,
       71
      ]
     }
    ]
   },
   {
    "title": {
     "en": "Team E",
     "nl": "Team E"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       90,
       92,
       89,
       91,
       93,
       90,
       92,
       89,
       91,
       90,
       92,
       91
      ]
     }
    ]
   },
   {
    "title": {
     "en": "Team F",
     "nl": "Team F"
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
       82,
       86,
       83,
       85,
       87,
       84,
       83,
       86,
       84,
       82,
       85
      ]
     }
    ]
   }
  ]
 },
 "perf.dashboards.dense.four": {
  "kind": "chart",
  "type": "line",
  "small": true,
  "title": {
   "en": "% on time per team",
   "nl": "% op tijd per team"
  },
  "x": {
   "from": 1
  },
  "axis": {
   "min": 60,
   "max": 100,
   "step": 20
  },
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
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       86,
       83,
       87,
       85,
       82,
       86,
       84,
       87,
       83,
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
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       78,
       80,
       77,
       79,
       81,
       78,
       80,
       77,
       79,
       78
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
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       89,
       88,
       86,
       85,
       83,
       80,
       79,
       76,
       74,
       72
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
       "en": "on time",
       "nl": "op tijd"
      },
      "values": [
       92,
       90,
       93,
       91,
       92,
       94,
       91,
       93,
       92,
       91
      ]
     }
    ]
   }
  ]
 },
 "perf.dashboards.mislead.axis": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "72 and 75, drawn twice",
   "nl": "72 en 75, twee keer getekend"
  },
  "x": {
   "labels": [
    {
     "en": "supplier A",
     "nl": "leverancier A"
    },
    {
     "en": "supplier B",
     "nl": "leverancier B"
    }
   ]
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "on time",
     "nl": "op tijd"
    },
    "values": [
     72,
     75
    ]
   }
  ],
  "panels": [
   {
    "title": {
     "en": "Wrong: axis from 70",
     "nl": "Fout: as vanaf 70"
    },
    "axis": {
     "min": 70,
     "max": 76,
     "step": 2,
     "unit": {
      "en": "%",
      "nl": "%"
     }
    },
    "cut": true
   },
   {
    "title": {
     "en": "Right: axis from zero",
     "nl": "Goed: as vanaf nul"
    },
    "axis": {
     "min": 0,
     "max": 100,
     "step": 25,
     "unit": {
      "en": "%",
      "nl": "%"
     }
    }
   }
  ]
 },
 "perf.dashboards.mislead.measures": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "The scale makes the line steep",
   "nl": "De schaal maakt de lijn steil"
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
  "panels": [
   {
    "title": {
     "en": "Together, with a second axis",
     "nl": "Samen, met een tweede as"
    },
    "axis": {
     "min": 100,
     "max": 200,
     "step": 20,
     "unit": {
      "en": "hours",
      "nl": "uren"
     }
    },
    "badAxis": {
     "min": 29,
     "max": 34,
     "step": 1,
     "unit": {
      "en": "number",
      "nl": "aantal"
     },
     "label": {
      "en": "second axis",
      "nl": "tweede as"
     }
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "overtime",
       "nl": "overuren"
      },
      "values": [
       120,
       130,
       145,
       150,
       170,
       180
      ]
     },
     {
      "look": "outline",
      "label": {
       "en": "faults",
       "nl": "storingen"
      },
      "values": [
       30,
       31,
       31,
       32,
       33,
       33
      ]
     }
    ]
   },
   {
    "title": {
     "en": "Overtime hours from zero",
     "nl": "Overuren vanaf nul"
    },
    "axis": {
     "min": 0,
     "max": 200,
     "step": 50
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "overtime",
       "nl": "overuren"
      },
      "values": [
       120,
       130,
       145,
       150,
       170,
       180
      ]
     }
    ]
   },
   {
    "title": {
     "en": "Faults from zero",
     "nl": "Storingen vanaf nul"
    },
    "axis": {
     "min": 0,
     "max": 40,
     "step": 10
    },
    "series": [
     {
      "look": "outline",
      "label": {
       "en": "faults",
       "nl": "storingen"
      },
      "values": [
       30,
       31,
       31,
       32,
       33,
       33
      ]
     }
    ]
   }
  ]
 },
 "perf.dashboards.mislead.year": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Complaints per month, one year",
   "nl": "Klachten per maand, een jaar"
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
    },
    {
     "en": "jul",
     "nl": "jul"
    },
    {
     "en": "aug",
     "nl": "aug"
    },
    {
     "en": "sep",
     "nl": "sep"
    },
    {
     "en": "oct",
     "nl": "okt"
    },
    {
     "en": "nov",
     "nl": "nov"
    },
    {
     "en": "dec",
     "nl": "dec"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 40,
   "step": 10
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "complaints",
     "nl": "klachten"
    },
    "values": [
     18,
     22,
     31,
     27,
     23,
     19,
     21,
     24,
     20,
     22,
     19,
     21
    ]
   }
  ]
 },
 "perf.dashboards.samelook.four": {
  "kind": "chart",
  "type": "columns",
  "title": {
   "en": "Orders, four kinds of number",
   "nl": "Orders, vier soorten cijfers"
  },
  "x": {
   "labels": [
    {
     "en": "Q3",
     "nl": "K3"
    },
    {
     "en": "Q4",
     "nl": "K4"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 100,
   "step": 25
  },
  "series": [
   {
    "look": "light",
    "label": {
     "en": "last year",
     "nl": "vorig jaar"
    },
    "values": [
     72,
     78
    ]
   },
   {
    "look": "outline",
    "label": {
     "en": "plan",
     "nl": "plan"
    },
    "values": [
     80,
     84
    ]
   },
   {
    "look": "solid",
    "label": {
     "en": "actual",
     "nl": "werkelijk"
    },
    "values": [
     76,
     null
    ]
   },
   {
    "look": "hatched",
    "label": {
     "en": "forecast",
     "nl": "verwachting"
    },
    "values": [
     null,
     81
    ]
   }
  ]
 },
 "perf.dashboards.samelook.pages": {
  "kind": "chart",
  "type": "columns",
  "title": {
   "en": "Two pages from one report",
   "nl": "Twee pagina’s van één rapport"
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
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 100,
   "step": 50
  },
  "panels": [
   {
    "title": {
     "en": "Page 1, deliveries",
     "nl": "Pagina 1, leveringen"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "actual",
       "nl": "werkelijk"
      },
      "values": [
       72,
       78,
       66
      ]
     },
     {
      "look": "outline",
      "label": {
       "en": "plan",
       "nl": "plan"
      },
      "values": [
       80,
       80,
       80
      ]
     }
    ]
   },
   {
    "title": {
     "en": "Page 2, repairs",
     "nl": "Pagina 2, reparaties"
    },
    "series": [
     {
      "look": "outline",
      "label": {
       "en": "actual",
       "nl": "werkelijk"
      },
      "values": [
       44,
       52,
       47
      ]
     },
     {
      "look": "solid",
      "label": {
       "en": "plan",
       "nl": "plan"
      },
      "values": [
       50,
       50,
       50
      ]
     }
    ]
   }
  ]
 },
 "perf.dashboards.samelook.quiz": {
  "kind": "chart",
  "type": "columns",
  "title": {
   "en": "Inspections per month",
   "nl": "Inspecties per maand"
  },
  "x": {
   "labels": [
    {
     "en": "May",
     "nl": "mei"
    },
    {
     "en": "Jun",
     "nl": "jun"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 40,
   "step": 10
  },
  "series": [
   {
    "look": "outline",
    "label": {
     "en": "actual",
     "nl": "werkelijk"
    },
    "values": [
     28,
     33
    ]
   },
   {
    "look": "solid",
    "label": {
     "en": "plan",
     "nl": "plan"
    },
    "values": [
     30,
     30
    ]
   }
  ]
 },
 "perf.dashboards.variance.months": {
  "kind": "chart",
  "type": "columns",
  "title": {
   "en": "Maintenance costs per month",
   "nl": "Onderhoudskosten per maand"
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
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 60,
   "step": 20,
   "unit": {
    "en": "× €1,000",
    "nl": "× €1.000"
   }
  },
  "series": [
   {
    "look": "outline",
    "label": {
     "en": "plan",
     "nl": "plan"
    },
    "values": [
     50,
     50,
     50,
     50
    ]
   },
   {
    "look": "solid",
    "label": {
     "en": "actual",
     "nl": "werkelijk"
    },
    "values": [
     53,
     48,
     56,
     47
    ]
   }
  ]
 },
 "perf.dashboards.variance.diff": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "Difference with plan",
   "nl": "Verschil met het plan"
  },
  "axis": {
   "min": -10,
   "max": 10,
   "step": 5,
   "unit": {
    "en": "× €1,000",
    "nl": "× €1.000"
   }
  },
  "panels": [
   {
    "title": {
     "en": "Costs",
     "nl": "Kosten"
    },
    "x": {
     "labels": [
      {
       "en": "jan, bad",
       "nl": "jan, slecht"
      },
      {
       "en": "feb, good",
       "nl": "feb, goed"
      },
      {
       "en": "mar, bad",
       "nl": "mrt, slecht"
      },
      {
       "en": "apr, good",
       "nl": "apr, goed"
      }
     ]
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "difference",
       "nl": "verschil"
      },
      "values": [
       3,
       -2,
       6,
       -3
      ]
     }
    ]
   },
   {
    "title": {
     "en": "Sales",
     "nl": "Omzet"
    },
    "x": {
     "labels": [
      {
       "en": "jan, good",
       "nl": "jan, goed"
      },
      {
       "en": "feb, bad",
       "nl": "feb, slecht"
      },
      {
       "en": "mar, good",
       "nl": "mrt, goed"
      },
      {
       "en": "apr, bad",
       "nl": "apr, slecht"
      }
     ]
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "difference",
       "nl": "verschil"
      },
      "values": [
       4,
       -2,
       3,
       -5
      ]
     }
    ]
   }
  ]
 },
 "perf.dashboards.variance.quiz": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "June against plan",
   "nl": "Juni tegenover het plan"
  },
  "x": {
   "labels": [
    {
     "en": "scrap",
     "nl": "uitval"
    },
    {
     "en": "output",
     "nl": "productie"
    },
    {
     "en": "overtime",
     "nl": "overuren"
    },
    {
     "en": "complaints",
     "nl": "klachten"
    }
   ]
  },
  "axis": {
   "min": -10,
   "max": 10,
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
     "en": "difference",
     "nl": "verschil"
    },
    "values": [
     -4,
     -6,
     8,
     -2
    ]
   }
  ]
 },
 "perf.dashboards.standard.choices": {
  "kind": "table",
  "head": [
   {
    "en": "choice",
    "nl": "keuze"
   },
   {
    "en": "gives",
    "nl": "levert"
   },
   {
    "en": "costs",
    "nl": "kost"
   }
  ],
  "rows": [
   [
    {
     "en": "published standard",
     "nl": "gepubliceerde standaard"
    },
    {
     "en": "worked out already",
     "nl": "al uitgewerkt"
    },
    {
     "en": "learning time",
     "nl": "leertijd"
    }
   ],
   [
    {
     "en": "one-page house rule",
     "nl": "huisregel op één pagina"
    },
    {
     "en": "short and your own",
     "nl": "kort en eigen"
    },
    {
     "en": "upkeep",
     "nl": "onderhoud"
    }
   ],
   [
    {
     "en": "tool defaults",
     "nl": "instelling van het programma"
    },
    {
     "en": "ready at once",
     "nl": "meteen klaar"
    },
    {
     "en": "looks differ",
     "nl": "wisselende vormen"
    }
   ]
  ]
 },
 "perf.dashboards.convert.oldnew": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "Requests handled, old and new report",
   "nl": "Afgehandelde aanvragen, oud en nieuw"
  },
  "x": {
   "labels": [
    {
     "en": "Team North",
     "nl": "Team Noord"
    },
    {
     "en": "Team South",
     "nl": "Team Zuid"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 60,
   "step": 20
  },
  "panels": [
   {
    "title": {
     "en": "Old",
     "nl": "Oud"
    },
    "series": [
     {
      "look": "light",
      "label": {
       "en": "actual",
       "nl": "werkelijk"
      },
      "values": [
       54,
       47
      ]
     },
     {
      "look": "solid",
      "label": {
       "en": "plan",
       "nl": "plan"
      },
      "values": [
       50,
       50
      ]
     }
    ]
   },
   {
    "title": {
     "en": "New",
     "nl": "Nieuw"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "actual",
       "nl": "werkelijk"
      },
      "values": [
       54,
       47
      ]
     },
     {
      "look": "outline",
      "label": {
       "en": "plan",
       "nl": "plan"
      },
      "values": [
       50,
       50
      ]
     }
    ]
   }
  ]
 },
 "perf.dashboards.readboard.board": {
  "kind": "table",
  "head": [
   {
    "en": "Row",
    "nl": "Rij"
   },
   {
    "en": "Status",
    "nl": "Stand"
   },
   {
    "en": "Action",
    "nl": "Actie"
   }
  ],
  "rows": [
   [
    {
     "en": "Safety",
     "nl": "Veiligheid"
    },
    {
     "en": "0, plan 0, steady",
     "nl": "0, plan 0, blijft gelijk"
    },
    {
     "en": "none",
     "nl": "geen"
    }
   ],
   [
    {
     "en": "Quality",
     "nl": "Kwaliteit"
    },
    {
     "en": "5, plan 2, red, rising",
     "nl": "5, plan 2, rood, loopt op"
    },
    {
     "en": "Ali resets it at 10:00",
     "nl": "Ali stelt om 10:00 af"
    }
   ],
   [
    {
     "en": "Delivery",
     "nl": "Levering"
    },
    {
     "en": "46, plan 50, red, steady",
     "nl": "46, plan 50, rood, blijft gelijk"
    },
    {
     "en": "Noor calls at 9:00",
     "nl": "Noor belt om 9:00"
    }
   ],
   [
    {
     "en": "Cost",
     "nl": "Kosten"
    },
    {
     "en": "4, plan 6, falling",
     "nl": "4, plan 6, daalt"
    },
    {
     "en": "none",
     "nl": "geen"
    }
   ]
  ]
 },
 "perf.dashboards.board.hours": {
  "kind": "table",
  "head": [
   {
    "en": "Hour",
    "nl": "Uur"
   },
   {
    "en": "plan and actual",
    "nl": "plan en werkelijk"
   },
   {
    "en": "Reason",
    "nl": "Reden"
   }
  ],
  "rows": [
   [
    {
     "en": "7–8",
     "nl": "7–8"
    },
    {
     "en": "40 and 38",
     "nl": "40 en 38"
    },
    {
     "en": "jig changed",
     "nl": "mal gewisseld"
    }
   ],
   [
    {
     "en": "8–9",
     "nl": "8–9"
    },
    {
     "en": "40 and 29",
     "nl": "40 en 29"
    },
    {
     "en": "waiting for housings",
     "nl": "wachten op behuizingen"
    }
   ],
   [
    {
     "en": "9–10",
     "nl": "9–10"
    },
    {
     "en": "30 and 27",
     "nl": "30 en 27"
    },
    {
     "en": "started at 9:04",
     "nl": "pas om 9:04 gestart"
    }
   ]
  ]
 },
 "perf.dashboards.alive.dying": {
  "kind": "table",
  "head": [
   {
    "en": "Row",
    "nl": "Rij"
   },
   {
    "en": "date",
    "nl": "datum"
   },
   {
    "en": "Note or action",
    "nl": "Notitie of actie"
   }
  ],
  "rows": [
   [
    {
     "en": "Safety",
     "nl": "Veiligheid"
    },
    {
     "en": "2 March",
     "nl": "2 maart"
    },
    {
     "en": "empty",
     "nl": "leeg"
    }
   ],
   [
    {
     "en": "Quality",
     "nl": "Kwaliteit"
    },
    {
     "en": "2 March",
     "nl": "2 maart"
    },
    {
     "en": "red, no note",
     "nl": "rood, geen notitie"
    }
   ],
   [
    {
     "en": "Delivery",
     "nl": "Levering"
    },
    {
     "en": "2 March",
     "nl": "2 maart"
    },
    {
     "en": "no owner",
     "nl": "geen eigenaar"
    }
   ]
  ]
 },
 "perf.dashboards.story.titles": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "One line, two titles",
   "nl": "Eén lijn, twee titels"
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
    }
   ]
  },
  "axis": {
   "min": 60,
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
     82,
     83,
     84,
     86,
     88,
     89
    ]
   }
  ],
  "refs": [
   {
    "role": "target",
    "at": 90,
    "label": {
     "en": "target",
     "nl": "doel"
    }
   }
  ],
  "panels": [
   {
    "title": {
     "en": "Connections on time per month",
     "nl": "Aansluitingen op tijd per maand"
    }
   },
   {
    "title": {
     "en": "On time up from 82 to 89 percent, target 90",
     "nl": "Op tijd van 82 naar 89 procent, doel 90"
    }
   }
  ]
 },
 "perf.dashboards.test.regions": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "Open repairs per region, this morning",
   "nl": "Open reparaties per regio, vanochtend"
  },
  "x": {
   "labels": [
    {
     "en": "North",
     "nl": "Noord"
    },
    {
     "en": "Middle",
     "nl": "Midden"
    },
    {
     "en": "South",
     "nl": "Zuid"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 40,
   "step": 10
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "open repairs",
     "nl": "open reparaties"
    },
    "values": [
     14,
     33,
     18
    ]
   }
  ]
 },
 "perf.dashboards.test.mail": {
  "kind": "chart",
  "small": true,
  "title": {
   "en": "Time to answer a mail, in hours",
   "nl": "Antwoordtijd per mail, in uren"
  },
  "panels": [
   {
    "title": {
     "en": "A",
     "nl": "A"
    },
    "type": "bars",
    "x": {
     "labels": [
      {
       "en": "team 1",
       "nl": "team 1"
      },
      {
       "en": "team 2",
       "nl": "team 2"
      },
      {
       "en": "team 3",
       "nl": "team 3"
      }
     ]
    },
    "axis": {
     "min": 0,
     "max": 12,
     "step": 6
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "hours",
       "nl": "uren"
      },
      "values": [
       9,
       6,
       7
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
     "labels": [
      {
       "en": "8:00",
       "nl": "8:00"
      },
      {
       "en": "9:00",
       "nl": "9:00"
      },
      {
       "en": "10:00",
       "nl": "10:00"
      },
      {
       "en": "11:00",
       "nl": "11:00"
      },
      {
       "en": "12:00",
       "nl": "12:00"
      },
      {
       "en": "13:00",
       "nl": "13:00"
      },
      {
       "en": "14:00",
       "nl": "14:00"
      },
      {
       "en": "15:00",
       "nl": "15:00"
      }
     ]
    },
    "axis": {
     "min": 0,
     "max": 12,
     "step": 6
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "hours",
       "nl": "uren"
      },
      "values": [
       3,
       4,
       4,
       6,
       7,
       8,
       10,
       11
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
     "labels": [
      {
       "en": "wk 1",
       "nl": "wk 1"
      },
      {
       "en": "wk 2",
       "nl": "wk 2"
      },
      {
       "en": "wk 3",
       "nl": "wk 3"
      },
      {
       "en": "wk 4",
       "nl": "wk 4"
      },
      {
       "en": "wk 5",
       "nl": "wk 5"
      },
      {
       "en": "wk 6",
       "nl": "wk 6"
      },
      {
       "en": "wk 7",
       "nl": "wk 7"
      },
      {
       "en": "wk 8",
       "nl": "wk 8"
      }
     ]
    },
    "axis": {
     "min": 0,
     "max": 12,
     "step": 6
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "hours",
       "nl": "uren"
      },
      "values": [
       5,
       6,
       6,
       7,
       7,
       8,
       9,
       9
      ]
     }
    ]
   },
   {
    "title": {
     "en": "D",
     "nl": "D"
    },
    "type": "columns",
    "x": {
     "labels": [
      {
       "en": "Mon",
       "nl": "ma"
      },
      {
       "en": "Tue",
       "nl": "di"
      },
      {
       "en": "Wed",
       "nl": "wo"
      },
      {
       "en": "Thu",
       "nl": "do"
      },
      {
       "en": "Fri",
       "nl": "vr"
      }
     ]
    },
    "axis": {
     "min": 0,
     "max": 12,
     "step": 6
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "hours",
       "nl": "uren"
      },
      "values": [
       11,
       9,
       8,
       7,
       10
      ]
     }
    ]
   }
  ]
 },
 "perf.dashboards.test.desks": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Open questions per month",
   "nl": "Open vragen per maand"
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
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 30,
   "step": 10
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "open questions",
     "nl": "open vragen"
    },
    "values": [
     11,
     16,
     21,
     27,
     23,
     18
    ]
   }
  ]
 },
 "perf.dashboards.test.bymonth": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "Complaints per month",
   "nl": "Klachten per maand"
  },
  "x": {
   "labels": [
    {
     "en": "March",
     "nl": "maart"
    },
    {
     "en": "January",
     "nl": "januari"
    },
    {
     "en": "May",
     "nl": "mei"
    },
    {
     "en": "February",
     "nl": "februari"
    },
    {
     "en": "April",
     "nl": "april"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 50,
   "step": 10
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "complaints",
     "nl": "klachten"
    },
    "values": [
     44,
     38,
     33,
     27,
     21
    ]
   }
  ]
 },
 "perf.dashboards.test.untitled": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "Overview of figures",
   "nl": "Overzicht cijfers"
  },
  "x": {
   "labels": [
    {
     "en": "team Blue",
     "nl": "team Blauw"
    },
    {
     "en": "team Red",
     "nl": "team Rood"
    },
    {
     "en": "team Yellow",
     "nl": "team Geel"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 80,
   "step": 20
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "value",
     "nl": "waarde"
    },
    "values": [
     64,
     51,
     37
    ]
   }
  ]
 },
 "perf.dashboards.test.sites": {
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
     "labels": [
      {
       "en": "wk 1",
       "nl": "wk 1"
      },
      {
       "en": "wk 2",
       "nl": "wk 2"
      },
      {
       "en": "wk 3",
       "nl": "wk 3"
      },
      {
       "en": "wk 4",
       "nl": "wk 4"
      },
      {
       "en": "wk 5",
       "nl": "wk 5"
      },
      {
       "en": "wk 6",
       "nl": "wk 6"
      },
      {
       "en": "wk 7",
       "nl": "wk 7"
      },
      {
       "en": "wk 8",
       "nl": "wk 8"
      },
      {
       "en": "wk 9",
       "nl": "wk 9"
      },
      {
       "en": "wk 10",
       "nl": "wk 10"
      }
     ]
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
       73,
       71,
       74,
       72,
       70,
       73,
       71,
       74,
       72,
       73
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
     "labels": [
      {
       "en": "wk 1",
       "nl": "wk 1"
      },
      {
       "en": "wk 2",
       "nl": "wk 2"
      },
      {
       "en": "wk 3",
       "nl": "wk 3"
      },
      {
       "en": "wk 4",
       "nl": "wk 4"
      },
      {
       "en": "wk 5",
       "nl": "wk 5"
      },
      {
       "en": "wk 6",
       "nl": "wk 6"
      },
      {
       "en": "wk 7",
       "nl": "wk 7"
      },
      {
       "en": "wk 8",
       "nl": "wk 8"
      },
      {
       "en": "wk 9",
       "nl": "wk 9"
      },
      {
       "en": "wk 10",
       "nl": "wk 10"
      }
     ]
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
       86,
       85,
       87,
       86,
       84,
       62,
       85,
       87,
       86,
       85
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
     "labels": [
      {
       "en": "wk 1",
       "nl": "wk 1"
      },
      {
       "en": "wk 2",
       "nl": "wk 2"
      },
      {
       "en": "wk 3",
       "nl": "wk 3"
      },
      {
       "en": "wk 4",
       "nl": "wk 4"
      },
      {
       "en": "wk 5",
       "nl": "wk 5"
      },
      {
       "en": "wk 6",
       "nl": "wk 6"
      },
      {
       "en": "wk 7",
       "nl": "wk 7"
      },
      {
       "en": "wk 8",
       "nl": "wk 8"
      },
      {
       "en": "wk 9",
       "nl": "wk 9"
      },
      {
       "en": "wk 10",
       "nl": "wk 10"
      }
     ]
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
       95,
       93,
       92,
       90,
       88,
       87,
       85,
       83,
       82,
       80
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
     "labels": [
      {
       "en": "wk 1",
       "nl": "wk 1"
      },
      {
       "en": "wk 2",
       "nl": "wk 2"
      },
      {
       "en": "wk 3",
       "nl": "wk 3"
      },
      {
       "en": "wk 4",
       "nl": "wk 4"
      },
      {
       "en": "wk 5",
       "nl": "wk 5"
      },
      {
       "en": "wk 6",
       "nl": "wk 6"
      },
      {
       "en": "wk 7",
       "nl": "wk 7"
      },
      {
       "en": "wk 8",
       "nl": "wk 8"
      },
      {
       "en": "wk 9",
       "nl": "wk 9"
      },
      {
       "en": "wk 10",
       "nl": "wk 10"
      }
     ]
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
       93,
       90,
       92,
       89,
       92,
       91,
       93,
       90,
       92
      ]
     }
    ]
   }
  ]
 },
 "perf.dashboards.test.kept": {
  "kind": "chart",
  "type": "bullet",
  "title": {
   "en": "Appointments kept",
   "nl": "Afspraken nagekomen"
  },
  "x": {
   "labels": [
    {
     "en": "this week",
     "nl": "deze week"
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
    "role": "target",
    "at": 78,
    "label": {
     "en": "target",
     "nl": "doel"
    }
   }
  ],
  "bands": [
   {
    "to": 55,
    "label": {
     "en": "poor",
     "nl": "slecht"
    }
   },
   {
    "to": 70,
    "label": {
     "en": "fair",
     "nl": "matig"
    }
   },
   {
    "label": {
     "en": "good",
     "nl": "goed"
    }
   }
  ],
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "actual",
     "nl": "werkelijk"
    },
    "values": [
     64
    ]
   }
  ]
 },
 "perf.dashboards.test.solved": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Complaints solved within 5 days",
   "nl": "Klachten binnen 5 dagen opgelost"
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
    }
   ]
  },
  "axis": {
   "min": 90,
   "max": 96,
   "step": 2,
   "unit": {
    "en": "%",
    "nl": "%"
   }
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "solved",
     "nl": "opgelost"
    },
    "values": [
     91,
     92,
     92,
     93,
     94,
     95
    ]
   }
  ]
 },
 "perf.dashboards.test.trips": {
  "kind": "chart",
  "type": "columns",
  "title": {
   "en": "Trips per depot in May",
   "nl": "Ritten per depot in mei"
  },
  "x": {
   "labels": [
    {
     "en": "Assen",
     "nl": "Assen"
    },
    {
     "en": "Breda",
     "nl": "Breda"
    },
    {
     "en": "Ede",
     "nl": "Ede"
    },
    {
     "en": "Delft",
     "nl": "Delft"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 100,
   "step": 25
  },
  "series": [
   {
    "look": "outline",
    "label": {
     "en": "plan",
     "nl": "plan"
    },
    "values": [
     30,
     90,
     60,
     70
    ]
   },
   {
    "look": "solid",
    "label": {
     "en": "actual",
     "nl": "werkelijk"
    },
    "values": [
     36,
     86,
     41,
     65
    ]
   }
  ]
 },
 "perf.dashboards.test.downtime": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "Machine downtime against plan",
   "nl": "Stilstand van machines tegen plan"
  },
  "x": {
   "labels": [
    {
     "en": "January",
     "nl": "januari"
    },
    {
     "en": "February",
     "nl": "februari"
    },
    {
     "en": "March",
     "nl": "maart"
    },
    {
     "en": "April",
     "nl": "april"
    }
   ]
  },
  "axis": {
   "min": -20,
   "max": 20,
   "step": 10,
   "unit": {
    "en": "hours",
    "nl": "uren"
   }
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "difference",
     "nl": "verschil"
    },
    "values": [
     12,
     -8,
     5,
     -16
    ]
   }
  ]
 },
 "perf.dashboards.test.orders": {
  "kind": "chart",
  "type": "columns",
  "title": {
   "en": "Orders delivered per month",
   "nl": "Geleverde orders per maand"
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
    "look": "outline",
    "label": {
     "en": "plan",
     "nl": "plan"
    },
    "values": [
     80,
     80,
     80,
     80
    ]
   },
   {
    "look": "solid",
    "label": {
     "en": "actual",
     "nl": "werkelijk"
    },
    "values": [
     79,
     81,
     78,
     82
    ]
   }
  ]
 },
 "perf.dashboards.test.defaults": {
  "kind": "chart",
  "type": "columns",
  "title": {
   "en": "Hours worked, two pages",
   "nl": "Gewerkte uren, twee pagina’s"
  },
  "axis": {
   "min": 0,
   "max": 800,
   "step": 400
  },
  "panels": [
   {
    "title": {
     "en": "Page for January",
     "nl": "Pagina over januari"
    },
    "x": {
     "labels": [
      {
       "en": "Jan",
       "nl": "jan"
      }
     ]
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "plan",
       "nl": "plan"
      },
      "values": [
       560
      ]
     },
     {
      "look": "outline",
      "label": {
       "en": "actual",
       "nl": "werkelijk"
      },
      "values": [
       690
      ]
     }
    ]
   },
   {
    "title": {
     "en": "Page for February",
     "nl": "Pagina over februari"
    },
    "x": {
     "labels": [
      {
       "en": "Feb",
       "nl": "feb"
      }
     ]
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "actual",
       "nl": "werkelijk"
      },
      "values": [
       655
      ]
     },
     {
      "look": "outline",
      "label": {
       "en": "plan",
       "nl": "plan"
      },
      "values": [
       620
      ]
     }
    ]
   }
  ]
 },
 "perf.dashboards.test.oldnew": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "Claims handled in June",
   "nl": "Afgehandelde claims in juni"
  },
  "x": {
   "labels": [
    {
     "en": "team West",
     "nl": "team West"
    },
    {
     "en": "team East",
     "nl": "team Oost"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 60,
   "step": 20
  },
  "panels": [
   {
    "title": {
     "en": "Old report",
     "nl": "Oud rapport"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "handled",
       "nl": "afgehandeld"
      },
      "values": [
       48,
       39
      ]
     }
    ]
   },
   {
    "title": {
     "en": "New report",
     "nl": "Nieuw rapport"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "handled",
       "nl": "afgehandeld"
      },
      "values": [
       48,
       44
      ]
     }
    ]
   }
  ]
 },
 "perf.dashboards.test.hours": {
  "kind": "chart",
  "type": "columns",
  "title": {
   "en": "Crates packed per hour, today",
   "nl": "Ingepakte kratten per uur, vandaag"
  },
  "x": {
   "labels": [
    {
     "en": "6–7",
     "nl": "6–7"
    },
    {
     "en": "7–8",
     "nl": "7–8"
    },
    {
     "en": "8–9",
     "nl": "8–9"
    },
    {
     "en": "9–10",
     "nl": "9–10"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 30,
   "step": 10
  },
  "series": [
   {
    "look": "outline",
    "label": {
     "en": "plan",
     "nl": "plan"
    },
    "values": [
     24,
     24,
     24,
     24
    ]
   },
   {
    "look": "solid",
    "label": {
     "en": "actual",
     "nl": "werkelijk"
    },
    "values": [
     24,
     17,
     16,
     25
    ]
   }
  ]
 },
 "perf.dashboards.test.notes": {
  "kind": "chart",
  "type": "columns",
  "title": {
   "en": "Red boxes on the board per week",
   "nl": "Rode vakken op het bord per week"
  },
  "x": {
   "labels": [
    {
     "en": "wk 1",
     "nl": "wk 1"
    },
    {
     "en": "wk 2",
     "nl": "wk 2"
    },
    {
     "en": "wk 3",
     "nl": "wk 3"
    },
    {
     "en": "wk 4",
     "nl": "wk 4"
    },
    {
     "en": "wk 5",
     "nl": "wk 5"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 8,
   "step": 4
  },
  "series": [
   {
    "look": "outline",
    "label": {
     "en": "red boxes",
     "nl": "rode vakken"
    },
    "values": [
     6,
     5,
     3,
     2,
     1
    ]
   },
   {
    "look": "solid",
    "label": {
     "en": "with a note",
     "nl": "met notitie"
    },
    "values": [
     6,
     5,
     3,
     2,
     1
    ]
   }
  ]
 },
 "perf.dashboards.test.waiting": {
  "kind": "chart",
  "small": true,
  "title": {
   "en": "Waiting time, in days",
   "nl": "Wachttijd, in dagen"
  },
  "panels": [
   {
    "title": {
     "en": "A",
     "nl": "A"
    },
    "type": "columns",
    "x": {
     "labels": [
      {
       "en": "wk 1",
       "nl": "wk 1"
      },
      {
       "en": "wk 8",
       "nl": "wk 8"
      }
     ]
    },
    "axis": {
     "min": 0,
     "max": 16,
     "step": 8
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "days waiting",
       "nl": "dagen wachten"
      },
      "values": [
       13,
       6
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
     "labels": [
      {
       "en": "wk 1",
       "nl": "wk 1"
      },
      {
       "en": "wk 2",
       "nl": "wk 2"
      },
      {
       "en": "wk 3",
       "nl": "wk 3"
      },
      {
       "en": "wk 4",
       "nl": "wk 4"
      },
      {
       "en": "wk 5",
       "nl": "wk 5"
      },
      {
       "en": "wk 6",
       "nl": "wk 6"
      },
      {
       "en": "wk 7",
       "nl": "wk 7"
      },
      {
       "en": "wk 8",
       "nl": "wk 8"
      }
     ]
    },
    "axis": {
     "min": 0,
     "max": 16,
     "step": 8
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "days waiting",
       "nl": "dagen wachten"
      },
      "values": [
       13,
       13,
       12,
       13,
       13,
       12,
       13,
       6
      ]
     }
    ]
   },
   {
    "title": {
     "en": "C",
     "nl": "C"
    },
    "type": "bars",
    "x": {
     "labels": [
      {
       "en": "team 1",
       "nl": "team 1"
      },
      {
       "en": "team 2",
       "nl": "team 2"
      },
      {
       "en": "team 3",
       "nl": "team 3"
      }
     ]
    },
    "axis": {
     "min": 0,
     "max": 16,
     "step": 8
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "days waiting",
       "nl": "dagen wachten"
      },
      "values": [
       8,
       6,
       4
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
     "labels": [
      {
       "en": "wk 1",
       "nl": "wk 1"
      },
      {
       "en": "wk 2",
       "nl": "wk 2"
      },
      {
       "en": "wk 3",
       "nl": "wk 3"
      },
      {
       "en": "wk 4",
       "nl": "wk 4"
      },
      {
       "en": "wk 5",
       "nl": "wk 5"
      },
      {
       "en": "wk 6",
       "nl": "wk 6"
      },
      {
       "en": "wk 7",
       "nl": "wk 7"
      },
      {
       "en": "wk 8",
       "nl": "wk 8"
      }
     ]
    },
    "axis": {
     "min": 0,
     "max": 16,
     "step": 8
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "days waiting",
       "nl": "dagen wachten"
      },
      "values": [
       13,
       12,
       11,
       10,
       9,
       8,
       7,
       6
      ]
     }
    ]
   }
  ]
 }
};
