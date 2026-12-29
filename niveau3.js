/* Niveau 3: teksten en vragen, door Jos goedgekeurd op 26 december 2026 (s = scène, z = zinnen, p = wie krijgt het punt). plaats en stand worden in app.js opgebouwd */
export const NAAM = "Enkelspel en telling";
export const LESSEN = [
 {
  "id": "spel-3",
  "t": "Rally-point en de partij",
  "foto": "winf",
  "s": [
   {
    "s": "smash",
    "z": [
     "Elke rally levert een punt op.",
     "Het maakt niet uit wie er serveerde.",
     "Dat noemen we dan <strong>rally-point</strong>."
    ],
    "p": "b"
   },
   {
    "s": "wintserv",
    "z": [
     "Wie de rally <strong>wint</strong>, krijgt een punt en mag de volgende keer <strong>serveren</strong>."
    ]
   },
   {
    "s": "partij",
    "z": [
     "Een <strong>partij</strong> bestaat uit sets.",
     "Wie <strong>twee sets</strong> wint, wint de partij.",
     "Wie een set wint, mag in de volgende set als eerste serveren."
    ]
   }
  ],
  "v": [
   {
    "q": "Ook als de ontvanger de rally wint, krijgt hij een punt.",
    "why": "Bij rally-point levert elke rally een punt op.",
    "t": "waar",
    "a": 0,
    "s": "rally",
    "h": "Wie de rally wint, krijgt het punt. En wie mag er daarna serveren?"
   },
   {
    "q": "Jij serveert, maar de ander wint de rally. Wat gebeurt er?",
    "why": "Wie de rally wint, krijgt een punt en mag serveren.",
    "t": "mc",
    "o": [
     "De ander krijgt een punt en mag serveren",
     "Niemand krijgt een punt",
     "Jij krijgt toch een punt"
    ],
    "s": "smashL",
    "jij": 1,
    "h": "Wie de rally wint, krijgt het punt. En wie mag er daarna serveren?"
   },
   {
    "q": "Wanneer heb je de partij gewonnen?",
    "why": "Wie twee sets wint, wint de partij.",
    "t": "mc",
    "o": [
     "Als je 2 sets wint",
     "Na 1 punt",
     "Als je 21 punten hebt"
    ],
    "s": "rally",
    "jij": 1,
    "h": "Een partij bestaat uit sets. Hoeveel sets moet je er winnen?"
   },
   {
    "q": "Jij hebt de eerste set gewonnen. Wie serveert als eerste in set 2?",
    "why": "Wie een set wint, serveert als eerste in de volgende set.",
    "t": "mc",
    "o": [
     "Jij",
     "De ander",
     "We gooien een muntje"
    ],
    "s": "b2117",
    "jij": 1,
    "h": "Wie de rally wint, krijgt het punt. En wie mag er daarna serveren?"
   }
  ]
 },
 {
  "id": "lijnen-3",
  "t": "Lijnen bij enkelspel",
  "foto": "zijf",
  "s": [
   {
    "s": "vakE",
    "z": [
     "We beginnen met de <strong>service</strong>.",
     "Bij enkelspel is het servicevak <strong>smal en lang</strong>.",
     "Het loopt van de voorste serveerlijn tot en met de achterste lijn, en blijft binnen de binnenste zijlijn.",
     "Je serveert altijd schuin."
    ]
   },
   {
    "s": "baanE",
    "z": [
     "<strong>Na de service</strong> telt de hele <strong>enkelspelbaan</strong> mee, dus ook het stuk vlak achter het net, en links én rechts van de middenlijn."
    ]
   },
   {
    "s": "zijachter",
    "z": [
     "De <strong>buitenste zijlijn</strong> telt bij enkelspel <strong>nooit</strong> mee.",
     "De <strong>achterste lijn</strong> telt bij enkelspel <strong>altijd</strong> mee."
    ]
   }
  ],
  "v": [
   {
    "q": "Bij enkelspel serveer jij van rechts. Is de service hier in of uit?",
    "why": "Te kort! De service moet voorbij de voorste serveerlijn komen, dus deze is uit.",
    "t": "inuit",
    "mode": "enkelservice",
    "plek": [
     1.6,
     1.2
    ],
    "a": 1,
    "o": [
     "In",
     "Uit"
    ],
    "h": "Bij de service in het enkelspel is het vak smal en lang, en ligt het schuin tegenover je. Daarna telt de hele smalle baan."
   },
   {
    "q": "Bij enkelspel valt de shuttle tijdens de rally op de grond, dus nadat er is geserveerd en overgespeeld. Is hij in of uit?",
    "why": "De shuttle valt binnen het oranje vak, dus hij is in!",
    "t": "inuit",
    "mode": "enkel",
    "plek": [
     1.6,
     1.2
    ],
    "a": 0,
    "o": [
     "In",
     "Uit"
    ],
    "h": "Bij de service in het enkelspel is het vak smal en lang, en ligt het schuin tegenover je. Daarna telt de hele smalle baan."
   },
   {
    "q": "Bij enkelspel serveer jij van rechts. Is de service hier in of uit?",
    "why": "Dit is het verkeerde vak. De service moet schuin over het net naar het vak tegenover je, dus deze is uit.",
    "t": "inuit",
    "mode": "enkelservice",
    "plek": [
     4.4,
     4
    ],
    "a": 1,
    "o": [
     "In",
     "Uit"
    ],
    "h": "Bij de service in het enkelspel is het vak smal en lang, en ligt het schuin tegenover je. Daarna telt de hele smalle baan."
   },
   {
    "q": "Bij enkelspel valt de shuttle tijdens de rally op de grond, dus nadat er is geserveerd en overgespeeld. Is hij in of uit?",
    "why": "De shuttle valt binnen het oranje vak, dus hij is in!",
    "t": "inuit",
    "mode": "enkel",
    "plek": [
     4.4,
     4
    ],
    "a": 0,
    "o": [
     "In",
     "Uit"
    ],
    "h": "Bij de service in het enkelspel is het vak smal en lang, en ligt het schuin tegenover je. Daarna telt de hele smalle baan."
   },
   {
    "q": "Bij enkelspel valt de shuttle tijdens de rally op de grond, dus nadat er is geserveerd en overgespeeld. Is hij in of uit?",
    "why": "Bij enkelspel tellen de buitenste zijlijnen niet mee, dus hij is uit.",
    "t": "inuit",
    "mode": "enkel",
    "plek": [
     0.23,
     4
    ],
    "a": 1,
    "o": [
     "In",
     "Uit"
    ],
    "h": "Bij de service in het enkelspel is het vak smal en lang, en ligt het schuin tegenover je. Daarna telt de hele smalle baan."
   },
   {
    "q": "Bij enkelspel valt de shuttle tijdens de rally op de grond, dus nadat er is geserveerd en overgespeeld. Is hij in of uit?",
    "why": "Het dopje landt precies op de lijn. De lijn hoort bij het vak, dus hij is in!",
    "t": "inuit",
    "mode": "enkel",
    "plek": [
     3,
     6.7
    ],
    "a": 0,
    "o": [
     "In",
     "Uit"
    ],
    "h": "Bij de service in het enkelspel is het vak smal en lang, en ligt het schuin tegenover je. Daarna telt de hele smalle baan."
   }
  ]
 },
 {
  "id": "service-3a",
  "t": "Even rechts, oneven links",
  "foto": "evenf",
  "s": [
   {
    "s": "even",
    "z": [
     "Heb jij een <strong>even</strong> score, zoals 0, 2, 4 of 6?",
     "Dan serveer je vanuit je <strong>rechter</strong> vak.",
     "0 telt ook als even."
    ]
   },
   {
    "s": "oneven",
    "z": [
     "Heb jij een <strong>oneven</strong> score, zoals 1, 3, 5 of 7?",
     "Dan serveer je vanuit je <strong>linker</strong> vak.",
     "Een tip: je kunt in tweetjes springen, net als op school."
    ]
   },
   {
    "s": "beiderechts",
    "z": [
     "Je kijkt alleen naar de score van de <strong>serveerder</strong>.",
     "Serveer jij van rechts, dan staat de ontvanger óók rechts, vanuit zichzelf gezien."
    ]
   }
  ],
  "v": [
   {
    "q": "Jij hebt <strong>0</strong> punten en mag serveren. Tik op het vak waar je moet staan.",
    "why": "0 telt als even, dus je serveert van rechts.",
    "t": "vak",
    "n": 0,
    "a": 1,
    "dub": 0,
    "h": "Even getallen zijn 0, 2, 4, 6 en 8. Oneven getallen zijn 1, 3, 5, 7 en 9. Bij even serveer je van rechts en bij oneven van links. Is de score even of oneven?"
   },
   {
    "q": "Jij hebt <strong>7</strong> punten en mag serveren. Tik op het vak waar je moet staan.",
    "why": "7 is oneven, dus je serveert van links.",
    "t": "vak",
    "n": 7,
    "a": 0,
    "dub": 0,
    "h": "Even getallen zijn 0, 2, 4, 6 en 8. Oneven getallen zijn 1, 3, 5, 7 en 9. Bij even serveer je van rechts en bij oneven van links. Is de score even of oneven?"
   },
   {
    "q": "Jij hebt <strong>4</strong> punten en mag serveren. Tik op het vak waar je moet staan.",
    "why": "4 is even, dus je serveert van rechts.",
    "t": "vak",
    "n": 4,
    "a": 1,
    "dub": 0,
    "h": "Even getallen zijn 0, 2, 4, 6 en 8. Oneven getallen zijn 1, 3, 5, 7 en 9. Bij even serveer je van rechts en bij oneven van links. Is de score even of oneven?"
   },
   {
    "q": "Jij serveert met 3 punten. In welk vak staat de ontvanger, vanuit zichzelf gezien?",
    "why": "3 is oneven, dus jij serveert van links. De ontvanger staat schuin tegenover je, dus ook in zijn linkervak.",
    "t": "mc",
    "o": [
     "Links",
     "Rechts"
    ],
    "s": "ontv3",
    "jij": 1,
    "h": "Even getallen krijg je als je in tweetjes springt vanaf 0. Hoorde even bij rechts of bij links?"
   }
  ]
 },
 {
  "id": "service-3b",
  "t": "Schuin en ver genoeg",
  "foto": "kortf",
  "s": [
   {
    "s": "schuinL",
    "z": [
     "Je serveert altijd <strong>schuin</strong> over het net, dus naar het vak <strong>schuin tegenover</strong> je."
    ]
   },
   {
    "s": "tekort",
    "z": [
     "De service moet <strong>voorbij de voorste serveerlijn</strong> komen.",
     "Dat is de lijn dicht bij het net.",
     "Landt hij tussen het net en die lijn?",
     "Dan is hij <strong>uit</strong>."
    ]
   },
   {
    "s": "oplijnin",
    "z": [
     "Landt het dopje precies <strong>op</strong> de voorste serveerlijn of op de middenlijn?",
     "Dan is de service <strong>in</strong>."
    ]
   }
  ],
  "v": [
   {
    "q": "Bij enkelspel serveer jij van rechts. Is de service hier in of uit?",
    "why": "Te kort! De service moet voorbij de voorste serveerlijn komen, dus deze is uit.",
    "t": "inuit",
    "mode": "enkelservice",
    "plek": [
     2,
     1.2
    ],
    "a": 1,
    "o": [
     "In",
     "Uit"
    ],
    "h": "De service gaat schuin over het net, en moet verder komen dan de voorste serveerlijn."
   },
   {
    "q": "Bij enkelspel serveer jij van rechts. Is de service hier in of uit?",
    "why": "Het dopje landt precies op de lijn. De lijn hoort bij het vak, dus hij is in!",
    "t": "inuit",
    "mode": "enkelservice",
    "plek": [
     1.6,
     1.98
    ],
    "a": 0,
    "o": [
     "In",
     "Uit"
    ],
    "h": "De service gaat schuin over het net, en moet verder komen dan de voorste serveerlijn."
   },
   {
    "q": "Bij enkelspel serveer jij van rechts. Is de service hier in of uit?",
    "why": "Het dopje landt precies op de lijn. De lijn hoort bij het vak, dus hij is in!",
    "t": "inuit",
    "mode": "enkelservice",
    "plek": [
     3.05,
     4
    ],
    "a": 0,
    "o": [
     "In",
     "Uit"
    ],
    "h": "De service gaat schuin over het net, en moet verder komen dan de voorste serveerlijn."
   },
   {
    "t": "plaats",
    "q": "",
    "why": "",
    "h": "Kijk eerst of de score even of oneven is. Dan weet je of je rechts of links staat. Daarna gaat de service schuin over het net. Bij enkelspel is dat vak smal en lang."
   },
   {
    "q": "De service landt tussen het net en de voorste serveerlijn. Dat is goed.",
    "why": "De service moet voorbij de voorste serveerlijn komen. Landt hij daarvoor, dan is hij uit.",
    "t": "waar",
    "a": 1,
    "s": "kortV",
    "h": "De service gaat schuin over het net, en moet verder komen dan de voorste serveerlijn."
   }
  ]
 },
 {
  "id": "telling-3",
  "t": "Wie serveert en de stand",
  "foto": "zegf",
  "s": [
   {
    "s": "zegna",
    "z": [
     "Na elke rally zeg je de <strong>stand</strong>.",
     "Je noemt eerst de punten van wie nu serveert.",
     "Wint de ontvanger?",
     "Dan wordt hij de serveerder en komen zijn punten voorop."
    ]
   },
   {
    "s": "tot30",
    "z": [
     "Een set is voorbij als iemand <strong>21</strong> punten heeft met <strong>2 punten verschil</strong>.",
     "Is er geen 2 punten verschil?",
     "Dan speel je door, tot uiterlijk <strong>29 – 29</strong>.",
     "Wie dan 30 haalt, wint."
    ]
   }
  ],
  "v": [
   {
    "t": "stand",
    "q": "",
    "why": "",
    "h": "Wie de rally wint, krijgt het punt én serveert. Bij een even score is dat van rechts en bij oneven van links. De serveerder noemt eerst zijn eigen punten. Bij een let verandert er niets. De set is klaar bij 21 met 2 punten verschil, en uiterlijk bij 30."
   },
   {
    "t": "stand",
    "q": "",
    "why": "",
    "h": "Wie de rally wint, krijgt het punt én serveert. Bij een even score is dat van rechts en bij oneven van links. De serveerder noemt eerst zijn eigen punten. Bij een let verandert er niets. De set is klaar bij 21 met 2 punten verschil, en uiterlijk bij 30."
   },
   {
    "q": "Het staat 22 – 21. Is de set klaar?",
    "why": "Je hebt minstens 2 punten verschil nodig. Met 23 – 21 zou je dus wel winnen.",
    "t": "mc",
    "o": [
     "Nee, nog geen 2 punten verschil",
     "Ja, 22 is meer dan 21"
    ],
    "s": "b2221",
    "h": "Hoeveel punten verschil heb je nodig om de set te winnen?"
   },
   {
    "q": "Het staat 29 – 28. Wie 29 heeft, wint de rally. Wat nu?",
    "why": "30 punten is het maximum. Wie als eerste 30 haalt, wint dus altijd.",
    "t": "mc",
    "o": [
     "Set gewonnen met 30 – 28",
     "Door tot 31",
     "Opnieuw beginnen"
    ],
    "s": "b2928",
    "h": "Een set gaat niet eindeloos door. Bij hoeveel punten is hij altijd klaar?"
   }
  ]
 },
 {
  "id": "fouten-3",
  "t": "Fout, let of geen fout?",
  "foto": "dakf",
  "s": [
   {
    "s": "net",
    "z": [
     "Bij de scheidsrechtervragen kies je steeds uit drie dingen.",
     "Bij <strong>fout</strong> doet iemand iets wat niet mag, en krijgt de tegenstander het punt."
    ],
    "p": "b"
   },
   {
    "s": "buurbaan",
    "z": [
     "Bij een <strong>let</strong> telt de rally niet en speel je hem opnieuw."
    ]
   },
   {
    "s": "lijnR",
    "z": [
     "En bij géén fout is alles gewoon goed."
    ]
   },
   {
    "s": "driefout",
    "z": [
     "Het is fout als de shuttle <strong>buiten</strong> de lijnen valt, <strong>niet over</strong> het net gaat, of het <strong>plafond</strong> of de <strong>muur</strong> raakt."
    ]
   },
   {
    "s": "tweefout",
    "z": [
     "Het is ook fout als de shuttle een <strong>lichaam</strong> of kleren raakt, of als iemand het <strong>net</strong> raakt."
    ]
   }
  ],
  "v": [
   {
    "q": "Oranje slaat de shuttle en hij raakt de arm van Blauw. Wat beslis jij?",
    "why": "De shuttle raakt het lichaam van Blauw, dat is een fout van Blauw, dus een punt voor Oranje.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 0,
    "s": "arm",
    "h": "Doet iemand iets wat niet mag? Of gaat alles volgens de regels?"
   },
   {
    "q": "Blauw slaat de shuttle zo hoog dat hij het plafond raakt. Wat beslis jij?",
    "why": "Het plafond of de muur raken is fout. Het punt gaat nu naar Oranje.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 0,
    "s": "plafond",
    "h": "Doet iemand iets wat niet mag? Of gaat alles volgens de regels?"
   },
   {
    "q": "Blauw slaat de shuttle onder het net door. Wat beslis jij?",
    "why": "De shuttle moet over het net, dus dit is een fout van Blauw.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 0,
    "s": "onder",
    "h": "Doet iemand iets wat niet mag? Of gaat alles volgens de regels?"
   },
   {
    "q": "Bij enkelspel slaat Blauw de shuttle, en het dopje landt precies op de achterste lijn bij Oranje. Wat beslis jij?",
    "why": "Op de lijn is in. Blauw deed dus niets fout en er is geen let. Het punt gaat nu naar Blauw.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 1,
    "s": "lijnR",
    "h": "Doet iemand iets wat niet mag? Of gaat alles volgens de regels?"
   }
  ]
 },
 {
  "id": "let-3",
  "t": "Let: iets onverwachts",
  "foto": "buurf",
  "s": [
   {
    "s": "letopnieuw",
    "z": [
     "Bij een <strong>let</strong> telt de rally niet en krijgt <strong>niemand</strong> een punt.",
     "<strong>Dezelfde serveerder</strong> serveert dan opnieuw."
    ]
   },
   {
    "s": "tweelet",
    "z": [
     "Het is een let als er iets <strong>onverwachts</strong> gebeurt, bijvoorbeeld als er een shuttle van de buurbaan op jullie baan terechtkomt, of als de ontvanger nog niet klaar was."
    ]
   }
  ],
  "v": [
   {
    "q": "Midden in de rally komt er een shuttle van een buurbaan op de baan van Blauw en Oranje. Wat beslis jij?",
    "why": "Er gebeurt iets onverwachts, dus het is een let. Je speelt de rally opnieuw.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 2,
    "s": "buurrally",
    "h": "Kon iemand er iets aan doen? Of gebeurde er iets geks, van buitenaf?"
   },
   {
    "q": "Wie serveert er na een let?",
    "why": "Bij een let serveert dezelfde speler opnieuw.",
    "t": "mc",
    "o": [
     "Dezelfde serveerder, opnieuw",
     "De ander",
     "Niemand, de set stopt"
    ],
    "s": "letroep",
    "h": "Gebeurt er bij een let iets met de punten, of juist niet?"
   },
   {
    "q": "Het staat 7 – 5. Er is een let. Wat is daarna de stand?",
    "why": "Bij een let krijgt niemand een punt, dus de stand blijft 7 – 5.",
    "t": "mc",
    "o": [
     "7 – 5",
     "8 – 5",
     "7 – 6"
    ],
    "s": "b75",
    "h": "Gebeurt er bij een let iets met de punten, of juist niet?"
   }
  ]
 },
 {
  "id": "dubbel-3",
  "t": "Wie serveert in dubbel?",
  "foto": "dub3f",
  "s": [
   {
    "s": "dubeven",
    "z": [
     "Bij dubbelspel kijk je naar de score van je <strong>team</strong>.",
     "Is die even?",
     "Dan serveert de speler in het <strong>rechter</strong> vak.",
     "Is die oneven?",
     "Dan serveert de speler in het <strong>linker</strong> vak."
    ]
   },
   {
    "s": "vakD",
    "z": [
     "De <strong>ontvanger</strong> is de speler schuin tegenover de serveerder.",
     "Het servicevak is bij dubbelspel <strong>breed en kort</strong>."
    ]
   }
  ],
  "v": [
   {
    "bord": [
     6,
     2
    ],
    "q": "Jullie team heeft 6 punten en mag serveren. Wie van jullie serveert?",
    "why": "6 is even, dus de speler rechts serveert.",
    "t": "mc",
    "o": [
     "Wie in het rechter vak staat",
     "Wie in het linker vak staat",
     "Wie het snelst is"
    ],
    "s": "team",
    "jij": 1,
    "h": "Kijk naar de score van het hele team. Is die even of oneven?"
   },
   {
    "q": "Bij dubbelspel heeft jullie team <strong>9</strong> punten en jullie serveren. Vanuit welk vak doen jullie dat? Tik op het vak.",
    "why": "9 is oneven, dus je serveert van links.",
    "t": "vak",
    "n": 9,
    "a": 0,
    "dub": 1,
    "h": "Even getallen zijn 0, 2, 4, 6 en 8. Oneven getallen zijn 1, 3, 5, 7 en 9. Bij even serveer je van rechts en bij oneven van links. Is de score even of oneven?"
   },
   {
    "q": "Bij dubbelspel heeft jullie team <strong>2</strong> punten en jullie serveren. Vanuit welk vak doen jullie dat? Tik op het vak.",
    "why": "2 is even, dus je serveert van rechts.",
    "t": "vak",
    "n": 2,
    "a": 1,
    "dub": 1,
    "h": "Even getallen zijn 0, 2, 4, 6 en 8. Oneven getallen zijn 1, 3, 5, 7 en 9. Bij even serveer je van rechts en bij oneven van links. Is de score even of oneven?"
   },
   {
    "q": "Bij dubbelspel serveer jij van rechts. Is de service hier in of uit?",
    "why": "De service landt in het oranje vak, schuin tegenover je, dus hij is in!",
    "t": "inuit",
    "mode": "dubbelservice",
    "plek": [
     0.23,
     3.5
    ],
    "a": 0,
    "o": [
     "In",
     "Uit"
    ],
    "h": "Bij de service in het enkelspel is het vak smal en lang. Bij dubbelspel is het juist breed en kort."
   }
  ]
 },
 {
  "id": "eerlijk-3",
  "t": "Zonder scheidsrechter",
  "foto": "roepf",
  "s": [
   {
    "s": "roept",
    "z": [
     "Is er geen scheidsrechter?",
     "Dan beslissen jullie <strong>samen</strong> over in en uit.",
     "Ieder roept of de shuttles aan de <strong>eigen kant</strong> van het net in of uit zijn."
    ]
   },
   {
    "s": "oneens",
    "z": [
     "Ben je het niet eens, of zag niemand het goed?",
     "Speel dan een <strong>let</strong>.",
     "En tel altijd <strong>hardop en eerlijk</strong>."
    ]
   }
  ],
  "v": [
   {
    "q": "Er is geen scheidsrechter. Blauw en Oranje zijn het niet eens of een shuttle in was. Wat beslissen ze?",
    "why": "Zijn jullie het niet eens? Dan is het een let en speel je de rally opnieuw.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 2,
    "s": "oneensV",
    "h": "Wie kan het beste zien wat er aan zijn kant gebeurt? En wat doe je bij twijfel?"
   },
   {
    "q": "De shuttle landt aan de kant van Oranje. Wie roept in of uit?",
    "why": "Zonder scheidsrechter roept ieder of de shuttles aan de eigen kant in of uit zijn.",
    "t": "mc",
    "o": [
     "Oranje",
     "Blauw",
     "De trainer altijd"
    ],
    "s": "landO",
    "h": "Wie kan het beste zien wat er aan zijn kant gebeurt? En wat doe je bij twijfel?"
   },
   {
    "q": "Je mag de stand een beetje gunstiger zeggen als niemand het merkt.",
    "why": "Je telt altijd eerlijk.",
    "t": "waar",
    "a": 1,
    "s": "zegstand",
    "jij": 1,
    "h": "Stel dat de ander dat bij jou doet. Zou je dat eerlijk vinden?"
   }
  ]
 },
 {
  "id": "slagen-3",
  "t": "Clear, smash en drive",
  "foto": "smashf",
  "s": [
   {
    "s": "clear",
    "z": [
     "Een <strong>clear</strong> sla je bovenhands, <strong>hoog en ver</strong> naar de achterlijn van de ander."
    ]
   },
   {
    "s": "smash3",
    "z": [
     "Een <strong>smash</strong> sla je bovenhands, <strong>hard en steil</strong> naar beneden.",
     "Dat is de snelste slag."
    ]
   },
   {
    "s": "drive",
    "z": [
     "Een <strong>drive</strong> sla je <strong>hard en vlak</strong>, net over het net."
    ]
   }
  ],
  "v": [
   {
    "q": "Kijk goed naar de slag van Blauw met de rode cirkel. Welke slag is dit?",
    "why": "Dit is een clear. Die sla je bovenhands, hoog en ver naar de achterlijn.",
    "h": "Kijk waar de slag begint, laag of boven het hoofd, en hoe de shuttle vliegt: hoog en ver, zacht en kort, hard en steil, of hard en vlak.",
    "t": "keus2",
    "s": "clear",
    "o": [
     "Clear",
     "Drop",
     "Lob"
    ],
    "a": 0
   },
   {
    "q": "Kijk goed naar de slag van Blauw met de rode cirkel. Welke slag is dit?",
    "why": "Dit is een smash. Die sla je bovenhands, hard en steil naar beneden.",
    "h": "Kijk waar de slag begint, laag of boven het hoofd, en hoe de shuttle vliegt: hoog en ver, zacht en kort, hard en steil, of hard en vlak.",
    "t": "keus2",
    "s": "smash3",
    "o": [
     "Drive",
     "Clear",
     "Smash"
    ],
    "a": 2
   },
   {
    "q": "Kijk goed naar de slag van Blauw met de rode cirkel. Welke slag is dit?",
    "why": "Dit is een drive. Die sla je hard en vlak, net over het net.",
    "h": "Kijk waar de slag begint, laag of boven het hoofd, en hoe de shuttle vliegt: hoog en ver, zacht en kort, hard en steil, of hard en vlak.",
    "t": "keus2",
    "s": "drive",
    "o": [
     "Lob",
     "Drive",
     "Smash"
    ],
    "a": 1
   },
   {
    "q": "Welke slag gaat hard en steil naar beneden?",
    "why": "De smash is hard en steil.",
    "t": "mc",
    "o": [
     "De smash",
     "De clear",
     "De drop"
    ],
    "s": "rally",
    "h": "Begint de slag hoog of laag? En vliegt de shuttle hoog, vlak of steil?"
   }
  ]
 }
];
