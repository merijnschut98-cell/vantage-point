// Charts of world.money. Data checked at the source on 23 December 2026; sources in the drafts’ README files.
export default {
 "world.money.prices": {
  "kind": "chart",
  "title": {
   "en": "Inflation and price level 2021 to 2025 (CBS)",
   "nl": "Inflatie en prijspeil 2021 tot 2025 (CBS)"
  },
  "panels": [
   {
    "type": "columns",
    "title": {
     "en": "Inflation per year, %",
     "nl": "Inflatie per jaar, %"
    },
    "axis": {
     "min": 0,
     "max": 12,
     "step": 3
    },
    "decimals": 1,
    "x": {
     "labels": [
      {
       "en": "2021",
       "nl": "2021"
      },
      {
       "en": "2022",
       "nl": "2022"
      },
      {
       "en": "2023",
       "nl": "2023"
      },
      {
       "en": "2024",
       "nl": "2024"
      },
      {
       "en": "2025",
       "nl": "2025"
      }
     ]
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "inflation",
       "nl": "inflatie"
      },
      "values": [
       2.7,
       10.0,
       3.8,
       3.3,
       3.3
      ]
     }
    ]
   },
   {
    "type": "line",
    "title": {
     "en": "Price level, 2020 = 100",
     "nl": "Prijspeil, 2020 = 100"
    },
    "axis": {
     "min": 100,
     "max": 130,
     "step": 10
    },
    "decimals": 1,
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "price level",
       "nl": "prijspeil"
      },
      "values": [
       102.7,
       113.0,
       117.3,
       121.1,
       125.1
      ]
     }
    ],
    "x": {
     "from": 2021
    }
   }
  ]
 },
 "world.money.weights": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "Weight in the 2026 CPI, in % (CBS)",
   "nl": "Gewicht in de CPI 2026, in % (CBS)"
  },
  "axis": {
   "min": 0,
   "max": 15,
   "step": 5
  },
  "decimals": 1,
  "x": {
   "labels": [
    {
     "en": "own home, imputed",
     "nl": "koophuis, toegerekend"
    },
    {
     "en": "food",
     "nl": "eten"
    },
    {
     "en": "rent",
     "nl": "huur"
    },
    {
     "en": "gas, power, heat",
     "nl": "gas, stroom, warmte"
    },
    {
     "en": "petrol and diesel",
     "nl": "benzine en diesel"
    }
   ]
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "weight",
     "nl": "gewicht"
    },
    "values": [
     12.2,
     10.6,
     6.3,
     3.5,
     2.5
    ]
   }
  ]
 },
 "world.money.rate": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Rate at the end of the year, % (ECB)",
   "nl": "Rente eind van het jaar, % (ECB)"
  },
  "x": {
   "from": 2014
  },
  "axis": {
   "min": -1,
   "max": 4,
   "step": 1
  },
  "decimals": 1,
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "deposit facility rate",
     "nl": "depositorente"
    },
    "values": [
     -0.2,
     -0.3,
     -0.4,
     -0.4,
     -0.4,
     -0.5,
     -0.5,
     -0.5,
     2.0,
     4.0,
     3.0,
     2.0
    ]
   }
  ],
  "refs": [
   {
    "role": "average",
    "at": 0,
    "label": {
     "en": "zero",
     "nl": "nul"
    }
   }
  ]
 },
 "world.money.research": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Inflation June 2021 to May 2023, % (CBS)",
   "nl": "Inflatie juni 2021 tot mei 2023, % (CBS)"
  },
  "x": {
   "labels": [
    {
     "en": "jun21",
     "nl": "jun21"
    },
    {
     "en": "jul21",
     "nl": "jul21"
    },
    {
     "en": "aug21",
     "nl": "aug21"
    },
    {
     "en": "sep21",
     "nl": "sep21"
    },
    {
     "en": "oct21",
     "nl": "okt21"
    },
    {
     "en": "nov21",
     "nl": "nov21"
    },
    {
     "en": "dec21",
     "nl": "dec21"
    },
    {
     "en": "jan22",
     "nl": "jan22"
    },
    {
     "en": "feb22",
     "nl": "feb22"
    },
    {
     "en": "mar22",
     "nl": "mrt22"
    },
    {
     "en": "apr22",
     "nl": "apr22"
    },
    {
     "en": "may22",
     "nl": "mei22"
    },
    {
     "en": "jun22",
     "nl": "jun22"
    },
    {
     "en": "jul22",
     "nl": "jul22"
    },
    {
     "en": "aug22",
     "nl": "aug22"
    },
    {
     "en": "sep22",
     "nl": "sep22"
    },
    {
     "en": "oct22",
     "nl": "okt22"
    },
    {
     "en": "nov22",
     "nl": "nov22"
    },
    {
     "en": "dec22",
     "nl": "dec22"
    },
    {
     "en": "jan23",
     "nl": "jan23"
    },
    {
     "en": "feb23",
     "nl": "feb23"
    },
    {
     "en": "mar23",
     "nl": "mrt23"
    },
    {
     "en": "apr23",
     "nl": "apr23"
    },
    {
     "en": "may23",
     "nl": "mei23"
    }
   ]
  },
  "axis": {
   "min": 0,
   "max": 15,
   "step": 5
  },
  "decimals": 1,
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "official",
     "nl": "officieel"
    },
    "values": [
     2.0,
     1.4,
     2.4,
     2.7,
     3.4,
     5.2,
     5.7,
     6.4,
     6.2,
     9.7,
     9.6,
     8.8,
     8.6,
     10.3,
     12.0,
     14.5,
     14.3,
     9.9,
     9.6,
     7.6,
     8.0,
     4.4,
     5.2,
     6.1
    ]
   },
   {
    "look": "outline",
    "label": {
     "en": "research series",
     "nl": "onderzoeksreeks"
    },
    "values": [
     1.7,
     1.0,
     2.0,
     2.1,
     2.4,
     3.4,
     3.4,
     3.2,
     3.5,
     4.3,
     5.1,
     5.6,
     6.2,
     6.9,
     7.0,
     7.8,
     9.1,
     10.9,
     11.3,
     11.6,
     11.5,
     10.8,
     10.3,
     9.9
    ]
   }
  ]
 },
 "world.money.ratio": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Netherlands 2009 to 2025 (Eurostat)",
   "nl": "Nederland 2009 tot 2025 (Eurostat)"
  },
  "x": {
   "from": 2009
  },
  "panels": [
   {
    "title": {
     "en": "Debt, billion euros",
     "nl": "Schuld, miljard euro"
    },
    "axis": {
     "min": 0,
     "max": 600,
     "step": 200
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "debt",
       "nl": "schuld"
      },
      "values": [
       355,
       379,
       402,
       433,
       447,
       456,
       446,
       438,
       420,
       406,
       395,
       436,
       450,
       481,
       482,
       491,
       524
      ]
     }
    ]
   },
   {
    "title": {
     "en": "Debt ratio, % of GDP",
     "nl": "Schuldquote, % van het bbp"
    },
    "axis": {
     "min": 0,
     "max": 80,
     "step": 20
    },
    "decimals": 1,
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "debt ratio",
       "nl": "schuldquote"
      },
      "values": [
       56.3,
       58.9,
       61.2,
       65.7,
       67.2,
       67.2,
       63.8,
       60.9,
       56.0,
       51.6,
       47.7,
       53.4,
       50.5,
       48.4,
       45.9,
       44.0,
       44.7
      ]
     }
    ]
   }
  ]
 },
 "world.money.spread": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "Debt and rate in 2025 (Eurostat)",
   "nl": "Schuld en rente in 2025 (Eurostat)"
  },
  "x": {
   "labels": [
    {
     "en": "Germany",
     "nl": "Duitsland"
    },
    {
     "en": "Netherlands",
     "nl": "Nederland"
    },
    {
     "en": "Italy",
     "nl": "Italië"
    }
   ]
  },
  "decimals": 1,
  "panels": [
   {
    "title": {
     "en": "Debt end of 2025, % of GDP",
     "nl": "Schuld eind 2025, % van het bbp"
    },
    "axis": {
     "min": 0,
     "max": 150,
     "step": 50
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "debt",
       "nl": "schuld"
      },
      "values": [
       62.8,
       44.7,
       136.7
      ]
     }
    ]
   },
   {
    "title": {
     "en": "Rate on ten-year money, %",
     "nl": "Rente op tienjarig geld, %"
    },
    "axis": {
     "min": 0,
     "max": 4,
     "step": 1
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "rate",
       "nl": "rente"
      },
      "values": [
       2.6,
       2.8,
       3.6
      ]
     }
    ]
   }
  ]
 },
 "world.money.yields": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Ten-year rate per year, % (Eurostat)",
   "nl": "Tienjaarsrente per jaar, % (Eurostat)"
  },
  "x": {
   "from": 2007
  },
  "axis": {
   "min": -2,
   "max": 6,
   "step": 2
  },
  "decimals": 1,
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "Italy",
     "nl": "Italië"
    },
    "values": [
     4.5,
     4.7,
     4.3,
     4.0,
     5.4,
     5.5,
     4.3,
     2.9,
     1.7,
     1.5,
     2.1,
     2.6,
     2.0,
     1.2,
     0.8,
     3.2,
     4.3,
     3.7,
     3.6
    ]
   },
   {
    "look": "outline",
    "label": {
     "en": "Germany",
     "nl": "Duitsland"
    },
    "values": [
     4.2,
     4.0,
     3.2,
     2.7,
     2.6,
     1.5,
     1.6,
     1.2,
     0.5,
     0.1,
     0.3,
     0.4,
     -0.3,
     -0.5,
     -0.4,
     1.1,
     2.4,
     2.3,
     2.6
    ]
   }
  ],
  "refs": [
   {
    "role": "average",
    "at": 0,
    "label": {
     "en": "zero",
     "nl": "nul"
    }
   }
  ]
 },
 "world.money.greece": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Greece 2020 to 2025 (Eurostat)",
   "nl": "Griekenland 2020 tot 2025 (Eurostat)"
  },
  "x": {
   "from": 2020
  },
  "panels": [
   {
    "title": {
     "en": "Debt, billion euros",
     "nl": "Schuld, miljard euro"
    },
    "axis": {
     "min": 0,
     "max": 400,
     "step": 100
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "debt",
       "nl": "schuld"
      },
      "values": [
       351,
       364,
       368,
       369,
       365,
       363
      ]
     }
    ]
   },
   {
    "title": {
     "en": "Debt ratio, % of GDP",
     "nl": "Schuldquote, % van het bbp"
    },
    "axis": {
     "min": 0,
     "max": 250,
     "step": 50
    },
    "decimals": 1,
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "debt ratio",
       "nl": "schuldquote"
      },
      "values": [
       209.4,
       197.3,
       177.8,
       164.0,
       153.5,
       145.4
      ]
     }
    ]
   }
  ]
 },
 "world.money.volume": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "GDP growth in 2024, % (CBS)",
   "nl": "Groei van het bbp in 2024, % (CBS)"
  },
  "axis": {
   "min": 0,
   "max": 8,
   "step": 2
  },
  "decimals": 1,
  "x": {
   "labels": [
    {
     "en": "in euros",
     "nl": "in euro’s"
    },
    {
     "en": "in volume",
     "nl": "in volume"
    }
   ]
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "growth",
     "nl": "groei"
    },
    "values": [
     6.2,
     1.1
    ]
   }
  ]
 },
 "world.money.years": {
  "kind": "chart",
  "type": "columns",
  "title": {
   "en": "GDP volume growth, % (CBS)",
   "nl": "Groei van het bbp in volume, % (CBS)"
  },
  "x": {
   "labels": [
    {
     "en": "2019",
     "nl": "2019"
    },
    {
     "en": "2020",
     "nl": "2020"
    },
    {
     "en": "2021",
     "nl": "2021"
    },
    {
     "en": "2022",
     "nl": "2022"
    },
    {
     "en": "2023",
     "nl": "2023"
    },
    {
     "en": "2024",
     "nl": "2024"
    }
   ]
  },
  "axis": {
   "min": -6,
   "max": 9,
   "step": 3
  },
  "decimals": 1,
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "growth",
     "nl": "groei"
    },
    "values": [
     2.3,
     -3.9,
     6.3,
     5.0,
     -0.6,
     1.1
    ]
   }
  ],
  "marks": [
   {
    "at": [
     5
    ],
    "label": {
     "en": "fall of 0.6",
     "nl": "krimp van 0,6"
    }
   }
  ]
 },
 "world.money.share": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Market sector 2000 to 2023, % (CBS)",
   "nl": "Marktsector 2000 tot 2023, % (CBS)"
  },
  "x": {
   "from": 2000
  },
  "axis": {
   "min": 65,
   "max": 85,
   "step": 5
  },
  "decimals": 1,
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "labour income share",
     "nl": "aiq"
    },
    "values": [
     79.7,
     78.1,
     78.1,
     79.0,
     77.3,
     75.2,
     73.7,
     72.5,
     74.2,
     77.7,
     76.9,
     77.1,
     78.2,
     78.0,
     77.7,
     74.8,
     74.5,
     73.7,
     74.3,
     73.5,
     74.4,
     70.5,
     69.8,
     70.0
    ]
   }
  ]
 },
 "world.money.tight": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Second quarter 2016 to 2025 (CBS)",
   "nl": "2e kwartaal 2016 tot 2025 (CBS)"
  },
  "x": {
   "from": 2016
  },
  "axis": {
   "min": 0,
   "max": 150,
   "step": 50
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "vacancies per 100 unemployed",
     "nl": "vacatures per 100 werklozen"
    },
    "values": [
     23,
     36,
     54,
     68,
     43,
     78,
     142,
     121,
     108,
     101
    ]
   }
  ],
  "refs": [
   {
    "role": "average",
    "at": 100,
    "label": {
     "en": "equal numbers",
     "nl": "evenveel"
    }
   }
  ]
 },
 "world.money.cents": {
  "kind": "chart",
  "type": "bars",
  "title": {
   "en": "Earned per euro of exports, 2025 (CBS)",
   "nl": "Verdiend per euro export in 2025 (CBS)"
  },
  "axis": {
   "min": 0,
   "max": 80,
   "step": 20,
   "unit": {
    "en": "cents",
    "nl": "cent"
   }
  },
  "x": {
   "labels": [
    {
     "en": "re-export",
     "nl": "wederuitvoer"
    },
    {
     "en": "own goods",
     "nl": "eigen makelij"
    },
    {
     "en": "services",
     "nl": "diensten"
    }
   ]
  },
  "series": [
   {
    "look": "solid",
    "label": {
     "en": "cents",
     "nl": "cent"
    },
    "values": [
     13,
     53,
     64
    ]
   }
  ]
 },
 "world.money.exportgdp": {
  "kind": "chart",
  "type": "line",
  "title": {
   "en": "Export earnings, % of GDP (CBS)",
   "nl": "Verdiend aan export, % van het bbp (CBS)"
  },
  "x": {
   "from": 2010
  },
  "axis": {
   "min": 0,
   "max": 20,
   "step": 5
  },
  "decimals": 1,
  "panels": [
   {
    "title": {
     "en": "Own goods",
     "nl": "Eigen makelij"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "own goods",
       "nl": "eigen makelij"
      },
      "values": [
       15.6,
       16.2,
       17.0,
       17.1,
       16.5,
       16.0,
       15.7,
       16.0,
       15.6,
       15.0,
       14.8,
       15.9,
       16.1,
       14.7,
       14.2,
       14.3
      ]
     }
    ]
   },
   {
    "title": {
     "en": "Re-export",
     "nl": "Wederuitvoer"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "re-export",
       "nl": "wederuitvoer"
      },
      "values": [
       3.0,
       3.2,
       3.4,
       3.6,
       3.7,
       4.1,
       4.2,
       4.5,
       4.3,
       4.3,
       3.8,
       4.2,
       4.1,
       3.7,
       3.6,
       3.7
      ]
     }
    ]
   },
   {
    "title": {
     "en": "Services",
     "nl": "Diensten"
    },
    "series": [
     {
      "look": "solid",
      "label": {
       "en": "services",
       "nl": "diensten"
      },
      "values": [
       10.4,
       10.8,
       11.2,
       11.9,
       13.0,
       14.9,
       13.8,
       14.0,
       14.3,
       14.9,
       14.2,
       13.9,
       15.5,
       16.2,
       16.3,
       16.1
      ]
     }
    ]
   }
  ]
 },
 // charts of the practice-test bank
  'world.money.test.hicp': { kind: 'chart', type: 'line', title: { nl: 'Inflatie per jaar (HICP)', en: 'Inflation per year (HICP)' }, decimals: 1, x: { from: 2019 }, axis: { min: 0, max: 12, step: 3, unit: { nl: 'procent', en: 'percent' } }, series: [{ look: 'solid', label: { nl: 'Nederland', en: 'Netherlands' }, values: [2.7, 1.1, 2.8, 11.6, 4.1, 3.2, 3] }, { look: 'outline', label: { nl: 'Duitsland', en: 'Germany' }, values: [1.4, 0.4, 3.2, 8.7, 6, 2.5, 2.3] }] },
  'world.money.test.balance': { kind: 'chart', type: 'columns', title: { nl: 'Saldo van de Nederlandse overheid', en: 'Balance of the Dutch government' }, decimals: 1, x: { labels: [{ nl: '2020', en: '2020' }, { nl: '2021', en: '2021' }, { nl: '2022', en: '2022' }, { nl: '2023', en: '2023' }, { nl: '2024', en: '2024' }, { nl: '2025', en: '2025' }] }, axis: { min: -40, max: 10, step: 10, unit: { nl: '€ miljard', en: '€ billion' } }, series: [{ look: 'solid', label: { nl: 'overschot of tekort', en: 'surplus or deficit' }, values: [-30.3, -20.2, 0, -3.6, -8.1, -18.9] }] },
  'world.money.test.spread': { kind: 'chart', type: 'line', title: { nl: 'Rente op tienjarige staatsleningen', en: 'Rate on ten-year government bonds' }, decimals: 1, x: { from: 2019 }, axis: { min: -2, max: 6, step: 2, unit: { nl: 'procent', en: 'percent' } }, series: [{ look: 'solid', label: { nl: 'Italië', en: 'Italy' }, values: [2, 1.2, 0.8, 3.2, 4.3, 3.7, 3.6] }, { look: 'outline', label: { nl: 'Duitsland', en: 'Germany' }, values: [-0.3, -0.5, -0.4, 1.1, 2.4, 2.3, 2.6] }] },
  'world.money.test.resale': { kind: 'chart', title: { nl: 'Twee soorten verkoop bij één klant (oefening)', en: 'Two kinds of sales at one client (practice)' }, type: 'bars', panels: [{ title: { nl: 'Omzet', en: 'Turnover' }, decimals: 1, x: { labels: [{ nl: 'Eigen machines', en: 'Own machines' }, { nl: 'Doorverkoop', en: 'Resale' }] }, axis: { min: 0, max: 8, step: 2, unit: { nl: '€ mln', en: '€ m' } }, series: [{ look: 'solid', label: { nl: 'dit jaar', en: 'this year' }, values: [2, 6] }] }, { title: { nl: 'Overgehouden', en: 'Kept' }, decimals: 1, x: { labels: [{ nl: 'Eigen machines', en: 'Own machines' }, { nl: 'Doorverkoop', en: 'Resale' }] }, axis: { min: 0, max: 1.5, step: 0.5, unit: { nl: '€ mln', en: '€ m' } }, series: [{ look: 'solid', label: { nl: 'dit jaar', en: 'this year' }, values: [1.1, 0.7] }] }] },
  'world.money.test.perhead': { kind: 'chart', type: 'columns', title: { nl: 'Groei in Nederland, zonder prijsstijging', en: 'Growth in the Netherlands, without price rises' }, decimals: 1, x: { labels: [{ nl: '2022', en: '2022' }, { nl: '2023', en: '2023' }, { nl: '2024', en: '2024' }, { nl: '2025', en: '2025' }] }, axis: { min: -2, max: 6, step: 2, unit: { nl: 'procent', en: 'percent' } }, series: [{ look: 'solid', label: { nl: 'hele economie', en: 'whole economy' }, values: [5, -0.6, 1.1, 1.6] }, { look: 'outline', label: { nl: 'per inwoner', en: 'per head' }, values: [4, -1.6, 0.4, 1] }] }
};
