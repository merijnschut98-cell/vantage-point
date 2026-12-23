export default {
 "pm.perform.kpis.four": {
  "kind": "tree",
  "root": {
   "label": {
    "en": "delivering reliably",
    "nl": "betrouwbaar leveren"
   },
   "children": [
    {
     "label": {
      "en": "financial",
      "nl": "financieel"
     },
     "children": [
      {
       "label": {
        "en": "margin per order",
        "nl": "marge per order"
       }
      }
     ]
    },
    {
     "label": {
      "en": "customer",
      "nl": "klant"
     },
     "children": [
      {
       "label": {
        "en": "delivery reliability against the requested date",
        "nl": "leverbetrouwbaarheid tegen de gevraagde datum"
       }
      }
     ]
    },
    {
     "label": {
      "en": "internal processes",
      "nl": "interne processen"
     },
     "children": [
      {
       "label": {
        "en": "scrap on the press line",
        "nl": "uitval in de perslijn"
       }
      }
     ]
    },
    {
     "label": {
      "en": "learning and growth",
      "nl": "leren en groeien"
     },
     "children": [
      {
       "label": {
        "en": "the share of operators who can change over on their own",
        "nl": "het aandeel operators dat zelfstandig kan omstellen"
       }
      }
     ]
    }
   ]
  }
 },
 "perf.kpis.basket.levels": {
  "kind": "tree",
  "root": {
   "label": {
    "en": "customer minutes lost",
    "nl": "verloren klantminuten"
   },
   "children": [
    {
     "label": {
      "en": "outage crew",
      "nl": "storingsploeg"
     },
     "children": [
      {
       "label": {
        "en": "time to the first technician on site",
        "nl": "tijd tot de eerste monteur ter plaatse"
       }
      },
      {
       "label": {
        "en": "repeat outages within thirty days",
        "nl": "herhaalstoringen binnen dertig dagen"
       }
      }
     ]
    },
    {
     "label": {
      "en": "planning",
      "nl": "planning"
     },
     "children": [
      {
       "label": {
        "en": "jobs done on the planned day",
        "nl": "afspraken uitgevoerd op de geplande dag"
       }
      }
     ]
    },
    {
     "label": {
      "en": "maintenance crew",
      "nl": "onderhoudsploeg"
     },
     "children": [
      {
       "label": {
        "en": "preventive maintenance on time",
        "nl": "preventief onderhoud op tijd"
       }
      }
     ]
    }
   ]
  }
 },
 "perf.kpis.chain": {
  "kind": "table",
  "head": [
   {
    "en": "Step",
    "nl": "Stap"
   },
   {
    "en": "Grid operator",
    "nl": "Netbeheerder"
   },
   {
    "en": "Manufacturer",
    "nl": "Fabrikant"
   }
  ],
  "rows": [
   [
    {
     "en": "Input",
     "nl": "Input"
    },
    {
     "en": "crews that are scheduled",
     "nl": "ingeplande ploegen"
    },
    {
     "en": "raw material",
     "nl": "grondstof"
    }
   ],
   [
    {
     "en": "Activity",
     "nl": "Activiteit"
    },
    {
     "en": "carrying out jobs",
     "nl": "klussen uitvoeren"
    },
    {
     "en": "the press runs",
     "nl": "de pers draait"
    }
   ],
   [
    {
     "en": "Output",
     "nl": "Output"
    },
    {
     "en": "connections that are live",
     "nl": "aansluitingen die in bedrijf zijn"
    },
    {
     "en": "good parts",
     "nl": "goede onderdelen"
    }
   ],
   [
    {
     "en": "Outcome",
     "nl": "Outcome"
    },
    {
     "en": "customers who are satisfied",
     "nl": "klanten die tevreden zijn"
    },
    {
     "en": "order on time",
     "nl": "bestelling op tijd"
    }
   ]
  ]
 },
 "perf.kpis.twolines": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Two numbers of the same crew, 13 weeks",
   "nl": "Twee cijfers van dezelfde ploeg, 13 weken"
  },
  "x": {
   "from": 1,
   "title": {
    "en": "Week",
    "nl": "Week"
   }
  },
  "panels": [
   {
    "title": {
     "en": "Moves first",
     "nl": "Beweegt eerst"
    },
    "axis": {
     "min": 60,
     "max": 90,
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
       "en": "leading number",
       "nl": "voorlopend cijfer"
      },
      "values": [
       66,
       65,
       67,
       66,
       71,
       76,
       80,
       82,
       81,
       83,
       82,
       84,
       83
      ]
     }
    ]
   },
   {
    "title": {
     "en": "Moves later",
     "nl": "Beweegt later"
    },
    "axis": {
     "min": 80,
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
       "en": "result",
       "nl": "resultaat"
      },
      "values": [
       82,
       83,
       82,
       82,
       83,
       82,
       83,
       85,
       88,
       91,
       92,
       92,
       93
      ]
     }
    ]
   }
  ]
 },
 "perf.kpis.steer.four": {
  "kind": "tree",
  "root": {
   "label": {
    "en": "delivering reliably",
    "nl": "betrouwbaar leveren"
   },
   "children": [
    {
     "label": {
      "en": "financial",
      "nl": "financieel"
     },
     "children": [
      {
       "label": {
        "en": "margin per order",
        "nl": "marge per order"
       }
      }
     ]
    },
    {
     "label": {
      "en": "customer",
      "nl": "klant"
     },
     "children": [
      {
       "label": {
        "en": "delivery reliability against the requested date",
        "nl": "leverbetrouwbaarheid tegen de gevraagde datum"
       }
      }
     ]
    },
    {
     "label": {
      "en": "internal processes",
      "nl": "interne processen"
     },
     "children": [
      {
       "label": {
        "en": "scrap on the press line",
        "nl": "uitval in de perslijn"
       }
      }
     ]
    },
    {
     "label": {
      "en": "learning and growth",
      "nl": "leren en groeien"
     },
     "children": [
      {
       "label": {
        "en": "the share of operators who can change over on their own",
        "nl": "het aandeel operators dat zelfstandig kan omstellen"
       }
      }
     ]
    }
   ]
  }
 },
 "perf.kpis.tree.press": {
  "kind": "tree",
  "root": {
   "label": {
    "en": "weekly good output of a press line",
    "nl": "goede output van een perslijn per week"
   },
   "children": [
    {
     "label": {
      "en": "available hours",
      "nl": "beschikbare uren"
     },
     "children": [
      {
       "label": {
        "en": "owner: planning",
        "nl": "eigenaar: planning"
       }
      }
     ]
    },
    {
     "label": {
      "en": "share of those hours running",
      "nl": "aandeel van die uren dat hij draait"
     },
     "children": [
      {
       "label": {
        "en": "owner: maintenance",
        "nl": "eigenaar: onderhoud"
       }
      }
     ]
    },
    {
     "label": {
      "en": "parts per running hour",
      "nl": "stuks per draaiuur"
     },
     "children": [
      {
       "label": {
        "en": "owner: engineering",
        "nl": "eigenaar: engineering"
       }
      }
     ]
    },
    {
     "label": {
      "en": "share of good parts",
      "nl": "aandeel goede stuks"
     },
     "children": [
      {
       "label": {
        "en": "owner: quality",
        "nl": "eigenaar: kwaliteit"
       }
      }
     ]
    }
   ]
  }
 },
 "perf.kpis.kpicard.card": {
  "kind": "table",
  "head": [
   {
    "en": "field",
    "nl": "veld"
   },
   {
    "en": "filled in",
    "nl": "ingevuld"
   }
  ],
  "rows": [
   [
    {
     "en": "name and decision",
     "nl": "naam en besluit"
    },
    {
     "en": "on-time delivery: must planning step in?",
     "nl": "leverbetrouwbaarheid: moet de planning ingrijpen?"
    }
   ],
   [
    {
     "en": "formula",
     "nl": "formule"
    },
    {
     "en": "order lines complete and on time, divided by all order lines that were due",
     "nl": "orderregels volledig op tijd, gedeeld door alle orderregels die geleverd moesten worden"
    }
   ],
   [
    {
     "en": "included",
     "nl": "telt mee"
    },
    {
     "en": "customer order lines, against the first confirmed date",
     "nl": "klantorderregels, tegen de eerst bevestigde datum"
    }
   ],
   [
    {
     "en": "excluded",
     "nl": "telt niet mee"
    },
    {
     "en": "internal orders",
     "nl": "interne orders"
    }
   ],
   [
    {
     "en": "source",
     "nl": "bron"
    },
    {
     "en": "the ERP system",
     "nl": "het ERP-systeem"
    }
   ],
   [
    {
     "en": "frequency",
     "nl": "frequentie"
    },
    {
     "en": "every week",
     "nl": "elke week"
    }
   ],
   [
    {
     "en": "owner",
     "nl": "eigenaar"
    },
    {
     "en": "the planning lead",
     "nl": "de planningsleider"
    }
   ],
   [
    {
     "en": "target and trigger",
     "nl": "doel en actiegrens"
    },
    {
     "en": "target 92%; below 85% we look for the cause",
     "nl": "doel 92%; onder 85% zoeken we de oorzaak"
    }
   ],
   [
    {
     "en": "direction",
     "nl": "richting"
    },
    {
     "en": "higher is better",
     "nl": "hoger is beter"
    }
   ]
  ]
 },
 "perf.kpis.strategymap.map": {
  "kind": "flow",
  "steps": [
   {
    "en": "Learning and growth: operators learn quick changeovers",
    "nl": "Leren en groeien: operators leren snel omstellen"
   },
   {
    "en": "Internal processes: changeovers get shorter",
    "nl": "Interne processen: omstellingen worden korter"
   },
   {
    "label": {
     "en": "Customer: smaller batches and shorter lead time",
     "nl": "Klant: kleinere series en kortere doorlooptijd"
    },
    "note": {
     "en": "arrow into this box: not yet tested",
     "nl": "pijl hierheen: nog niet getest"
    }
   },
   {
    "en": "Financial: more special orders with less stock",
    "nl": "Financieel: meer speciale orders met minder voorraad"
   }
  ]
 },
 "perf.kpis.drivers.tree": {
  "kind": "tree",
  "root": {
   "label": {
    "en": "lead time of a new connection",
    "nl": "doorlooptijd van een nieuwe aansluiting"
   },
   "children": [
    {
     "label": {
      "en": "preparation",
      "nl": "voorbereiding"
     },
     "children": [
      {
       "label": {
        "en": "intake",
        "nl": "intake"
       }
      },
      {
       "label": {
        "en": "design and permits",
        "nl": "ontwerp en vergunningen"
       }
      }
     ]
    },
    {
     "label": {
      "en": "waiting for a crew",
      "nl": "wachten op een ploeg"
     },
     "children": [
      {
       "label": {
        "en": "too few crews",
        "nl": "te weinig ploegen"
       }
      },
      {
       "label": {
        "en": "jobs that are not ready to start",
        "nl": "klussen die niet klaar zijn voor de start"
       }
      }
     ]
    },
    {
     "label": {
      "en": "execution",
      "nl": "uitvoeren"
     },
     "children": [
      {
       "label": {
        "en": "the job itself",
        "nl": "de klus zelf"
       }
      },
      {
       "label": {
        "en": "fitting the meter",
        "nl": "meter plaatsen"
       }
      }
     ]
    }
   ]
  }
 },
 "perf.kpis.shape.depth": {
  "kind": "tree",
  "root": {
   "label": {
    "en": "duration of a power outage",
    "nl": "duur van een stroomstoring"
   },
   "children": [
    {
     "label": {
      "en": "detecting the fault",
      "nl": "de storing ontdekken"
     }
    },
    {
     "label": {
      "en": "travel",
      "nl": "reistijd"
     }
    },
    {
     "label": {
      "en": "finding the cause",
      "nl": "de oorzaak vinden"
     },
     "children": [
      {
       "label": {
        "en": "information from the control room",
        "nl": "informatie uit de verkeersleiding"
       }
      },
      {
       "label": {
        "en": "remote diagnosis",
        "nl": "diagnose op afstand"
       }
      },
      {
       "label": {
        "en": "the crew on site",
        "nl": "de ploeg ter plaatse"
       }
      }
     ]
    },
    {
     "label": {
      "en": "repair",
      "nl": "herstel"
     }
    },
    {
     "label": {
      "en": "switching back",
      "nl": "terugschakelen"
     }
    }
   ]
  }
 },
 "perf.kpis.test.delay": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Crew East, 14 weeks",
   "nl": "Ploeg Oost, 14 weken"
  },
  "x": {
   "from": 1,
   "title": {
    "en": "Week",
    "nl": "Week"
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
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "orders checked",
     "nl": "orders gecontroleerd"
    },
    "values": [
     62,
     63,
     61,
     62,
     71,
     78,
     80,
     79,
     81,
     69,
     68,
     67,
     68,
     69
    ]
   },
   {
    "look": "outline",
    "label": {
     "en": "result",
     "nl": "resultaat"
    },
    "values": [
     83,
     84,
     83,
     83,
     84,
     83,
     84,
     89,
     94,
     95,
     94,
     95,
     89,
     85
    ]
   }
  ]
 },
 "perf.kpis.test.rules": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Restored on time, two rules",
   "nl": "Op tijd hersteld, twee regels"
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
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "old rule",
     "nl": "oude regel"
    },
    "values": [
     93,
     94,
     92,
     95,
     93,
     94,
     93,
     92,
     94,
     93
    ]
   },
   {
    "look": "outline",
    "label": {
     "en": "new rule",
     "nl": "nieuwe regel"
    },
    "values": [
     91,
     80,
     90,
     83,
     89,
     76,
     91,
     79,
     90,
     81
    ]
   }
  ]
 }
};
