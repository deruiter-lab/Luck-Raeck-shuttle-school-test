/* Niveau 4: teksten en vragen, door Jos goedgekeurd op 26 december 2026 (s = scène, z = zinnen, p = wie krijgt het punt) */
export const NAAM = "Servicefouten en dubbel";
export const LESSEN = [
 {
  "id": "spel-4",
  "t": "Toss en wisselen",
  "foto": "tossf",
  "s": [
   {
    "s": "tossW",
    "z": [
     "Om te bepalen <strong>wie er mag beginnen</strong>, doe je voor de partij de <strong>toss</strong>.",
     "Je gooit een shuttle omhoog boven het net.",
     "Naar wie de <strong>dop</strong> wijst, is de winnaar."
    ]
   },
   {
    "s": "toss",
    "z": [
     "De winnaar mag <strong>één ding</strong> kiezen.",
     "Dat is wie er begint met serveren, of aan welke kant je speelt.",
     "Kiest de winnaar wie er serveert?",
     "Dan kiest de ander de kant.",
     "Andersom kan het natuurlijk ook."
    ]
   },
   {
    "s": "wissel",
    "z": [
     "Je wisselt van <strong>speelhelft</strong> na de eerste set.",
     "Komt er een derde set?",
     "Dan wissel je ook na de tweede.",
     "En in de derde set wissel je als iemand <strong>11</strong> punten heeft."
    ]
   },
   {
    "s": "wisselLaat",
    "z": [
     "Ben je vergeten te wisselen?",
     "Dan doe je dat alsnog zodra je het merkt.",
     "De stand blijft gewoon staan."
    ]
   }
  ],
  "v": [
   {
    "q": "Je wint de toss. Wat mag je kiezen?",
    "why": "De winnaar mag één ding kiezen. Kies jij wie er serveert? Dan kiest de ander de kant. Andersom kan het natuurlijk ook.",
    "t": "mc",
    "o": [
     "Wie er serveert, óf de speelhelft",
     "Allebei",
     "De eindstand"
    ],
    "s": "tossV",
    "jij": 1,
    "h": "Kies jij alles? Of mag de ander daarna ook nog iets kiezen?"
   },
   {
    "q": "Jullie spelen de derde set. Wanneer wissel je van helft?",
    "why": "In de derde set wissel je bij 11 punten.",
    "t": "mc",
    "o": [
     "Als iemand 11 punten heeft",
     "Bij 5 punten",
     "Nooit"
    ],
    "s": "rally",
    "jij": 1,
    "h": "Denk aan wanneer je wisselt, en of wisselen iets met de punten doet."
   },
   {
    "q": "Je merkt bij 14 – 12 in set 3 dat je vergeten bent te wisselen. Wat doe je?",
    "why": "Je wisselt alsnog, en de stand blijft gewoon staan.",
    "t": "mc",
    "o": [
     "Nu wisselen, stand blijft 14 – 12",
     "Terug naar 11 – 10",
     "Opnieuw beginnen"
    ],
    "s": "b1412",
    "h": "Denk aan wanneer je wisselt, en of wisselen iets met de punten doet."
   }
  ]
 },
 {
  "id": "lijnen-4a",
  "t": "Lijnen bij de service",
  "foto": "dubopf",
  "s": [
   {
    "s": "vakE",
    "z": [
     "Bij dubbelspel gelden bij de <strong>service</strong> andere lijnen dan tijdens de rally.",
     "We herhalen het nog even.",
     "Bij de service in het enkelspel is het vak <strong>smal en lang</strong>, tot de achterste lijn."
    ]
   },
   {
    "s": "vakD",
    "z": [
     "Bij de service in het dubbelspel is het vak breed, maar wel korter.",
     "De grens is de achterste serveerlijn voor dubbelspel.",
     "Dat is de tweede lijn van achteren."
    ]
   },
   {
    "s": "dubop",
    "z": [
     "Bij allebei moet de service <strong>schuin</strong> over het net en <strong>voorbij de voorste serveerlijn</strong>.",
     "En ook hier is op de lijn gewoon in."
    ]
   }
  ],
  "v": [
   {
    "q": "Bij dubbelspel serveer jij van rechts. Is de service hier in of uit?",
    "why": "Te lang! Bij de service in het dubbelspel telt de achterste lijn niet. Daar geldt de achterste serveerlijn voor dubbelspel, dus deze is uit.",
    "t": "inuit",
    "mode": "dubbelservice",
    "plek": [
     1.5,
     6.3
    ],
    "a": 1,
    "o": [
     "In",
     "Uit"
    ],
    "h": "Bij de service in het enkelspel is het vak smal en lang. Bij dubbelspel is het juist breed en kort."
   },
   {
    "q": "Bij dubbelspel serveer jij van rechts. Is de service hier in of uit?",
    "why": "De service landt in het oranje vak, schuin tegenover je, dus hij is in!",
    "t": "inuit",
    "mode": "dubbelservice",
    "plek": [
     0.23,
     4
    ],
    "a": 0,
    "o": [
     "In",
     "Uit"
    ],
    "h": "Bij de service in het enkelspel is het vak smal en lang. Bij dubbelspel is het juist breed en kort."
   },
   {
    "q": "Bij enkelspel serveer jij van rechts. Is de service hier in of uit?",
    "why": "De service landt in het oranje vak, schuin tegenover je, dus hij is in!",
    "t": "inuit",
    "mode": "enkelservice",
    "plek": [
     1.5,
     6.3
    ],
    "a": 0,
    "o": [
     "In",
     "Uit"
    ],
    "h": "Bij de service in het enkelspel is het vak smal en lang. Bij dubbelspel is het juist breed en kort."
   },
   {
    "q": "Bij enkelspel serveer jij van rechts. Is de service hier in of uit?",
    "why": "Bij enkelspel telt de buitenste zijlijn bij de service niet mee, dus hij is uit.",
    "t": "inuit",
    "mode": "enkelservice",
    "plek": [
     0.23,
     4
    ],
    "a": 1,
    "o": [
     "In",
     "Uit"
    ],
    "h": "Bij de service in het enkelspel is het vak smal en lang. Bij dubbelspel is het juist breed en kort."
   },
   {
    "q": "Bij dubbelspel serveer jij van rechts. Is de service hier in of uit?",
    "why": "Het dopje landt precies op de lijn. De lijn hoort bij het vak, dus hij is in!",
    "t": "inuit",
    "mode": "dubbelservice",
    "plek": [
     1.4,
     5.94
    ],
    "a": 0,
    "o": [
     "In",
     "Uit"
    ],
    "h": "Bij de service in het enkelspel is het vak smal en lang. Bij dubbelspel is het juist breed en kort."
   },
   {
    "q": "Bij dubbelspel serveer jij van rechts. Is de service hier in of uit?",
    "why": "Te kort! De service moet voorbij de voorste serveerlijn komen, dus deze is uit.",
    "t": "inuit",
    "mode": "dubbelservice",
    "plek": [
     1.4,
     1.5
    ],
    "a": 1,
    "o": [
     "In",
     "Uit"
    ],
    "h": "Bij de service in het enkelspel is het vak smal en lang. Bij dubbelspel is het juist breed en kort."
   }
  ]
 },
 {
  "id": "lijnen-4b",
  "t": "Lijnen na de service",
  "foto": "versf",
  "s": [
   {
    "s": "baanD",
    "z": [
     "<strong>Na de service</strong> telt bij dubbelspel de hele <strong>dubbelspelbaan</strong> mee, dus ook de buitenste zijlijn én de achterste lijn."
    ]
   },
   {
    "s": "verschil",
    "z": [
     "Let op het verschil!",
     "Bij de <strong>service</strong> <strong>in</strong> het dubbelspel is een shuttle achter de achterste serveerlijn <strong>uit</strong>.",
     "Tijdens de <strong>rally</strong> is hij daar gewoon in."
    ]
   }
  ],
  "v": [
   {
    "q": "Bij dubbelspel serveer jij van rechts. Is de service hier in of uit?",
    "why": "Te lang! Bij de service in het dubbelspel telt de achterste lijn niet. Daar geldt de achterste serveerlijn voor dubbelspel, dus deze is uit.",
    "t": "inuit",
    "mode": "dubbelservice",
    "plek": [
     1.5,
     6.3
    ],
    "a": 1,
    "o": [
     "In",
     "Uit"
    ],
    "h": "Na de service telt bij dubbelspel de hele brede baan mee. Bij de service is dat anders."
   },
   {
    "q": "Bij dubbelspel valt de shuttle tijdens de rally op de grond, dus nadat er is geserveerd en overgespeeld. Is hij in of uit?",
    "why": "De shuttle valt binnen het oranje vak, dus hij is in!",
    "t": "inuit",
    "mode": "dubbel",
    "plek": [
     1.5,
     6.3
    ],
    "a": 0,
    "o": [
     "In",
     "Uit"
    ],
    "h": "Na de service telt bij dubbelspel de hele brede baan mee. Bij de service is dat anders."
   },
   {
    "q": "Bij dubbelspel valt de shuttle tijdens de rally op de grond, dus nadat er is geserveerd en overgespeeld. Is hij in of uit?",
    "why": "De shuttle valt binnen het oranje vak, dus hij is in!",
    "t": "inuit",
    "mode": "dubbel",
    "plek": [
     0.23,
     5
    ],
    "a": 0,
    "o": [
     "In",
     "Uit"
    ],
    "h": "Na de service telt bij dubbelspel de hele brede baan mee. Bij de service is dat anders."
   },
   {
    "q": "Bij enkelspel valt de shuttle tijdens de rally op de grond, dus nadat er is geserveerd en overgespeeld. Is hij in of uit?",
    "why": "Bij enkelspel tellen de buitenste zijlijnen niet mee, dus hij is uit.",
    "t": "inuit",
    "mode": "enkel",
    "plek": [
     0.23,
     5
    ],
    "a": 1,
    "o": [
     "In",
     "Uit"
    ],
    "h": "Bij enkelspel telt alleen het smalle stuk. De lijn hoort bij het vak. Kijk waar het dopje als eerste landt."
   },
   {
    "q": "Bij dubbelspel valt de shuttle tijdens de rally op de grond, dus nadat er is geserveerd en overgespeeld. Is hij in of uit?",
    "why": "De shuttle valt buiten het oranje vak, dus hij is uit.",
    "t": "inuit",
    "mode": "dubbel",
    "plek": [
     6.5,
     3
    ],
    "a": 1,
    "o": [
     "In",
     "Uit"
    ],
    "h": "Na de service telt bij dubbelspel de hele brede baan mee. Bij de service is dat anders."
   },
   {
    "q": "Bij dubbelspel valt de shuttle tussen de achterste serveerlijn en de achterste lijn op de grond. Wanneer is hij in, en wanneer is hij uit?",
    "why": "Bij de service in het dubbelspel is de achterste serveerlijn de grens. Daarna telt de achterste lijn.",
    "t": "mc",
    "o": [
     "Bij de service uit, tijdens de rally in",
     "Altijd in",
     "Altijd uit"
    ],
    "s": "strook",
    "h": "Na de service telt bij dubbelspel de hele brede baan mee. Bij de service is dat anders."
   }
  ]
 },
 {
  "id": "service-4a",
  "t": "Service: shuttle en racket",
  "foto": "hoog4f",
  "s": [
   {
    "s": "laag115",
    "z": [
     "Bij de service moet de hele shuttle lager zijn dan 1,15 m boven de vloer op het moment dat je hem raakt.",
     "Is hij hoger?",
     "Dan is dat fout."
    ]
   },
   {
    "s": "dopraak",
    "z": [
     "Je racket raakt eerst de <strong>dop</strong> van de shuttle, en niet de rok.",
     "Je mag de shuttle ook <strong>geen draai</strong> geven, want een spinservice is verboden."
    ]
   },
   {
    "s": "svcgoed",
    "z": [
     "De shuttle gaat <strong>omhoog</strong> van je racket en <strong>over het net</strong>, naar het goede vak."
    ]
   }
  ],
  "v": [
   {
    "q": "Waar moet de shuttle zijn als je hem raakt bij de service?",
    "why": "De hele shuttle moet lager zijn dan 1,15 meter.",
    "t": "mc",
    "o": [
     "Helemaal onder 1,15 m",
     "Boven je hoofd",
     "Precies op nethoogte"
    ],
    "s": "zegstand",
    "jij": 1,
    "h": "Denk aan drie dingen. Hoe hoog raak je de shuttle, welk deel raak je eerst, en draait hij?"
   },
   {
    "q": "Blauw serveert en raakt de shuttle boven de 1,15 meter. Wat beslis jij?",
    "why": "De shuttle moet bij het raken onder de 1,15 meter zijn.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 0,
    "s": "svchoog",
    "h": "Denk aan drie dingen. Hoe hoog raak je de shuttle, welk deel raak je eerst, en draait hij?"
   },
   {
    "q": "Blauw serveert en raakt met het racket eerst de rok in plaats van de dop. Wat beslis jij?",
    "why": "Je racket moet eerst de dop raken, dus dit is fout.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 0,
    "s": "rokraak",
    "h": "Denk aan drie dingen. Hoe hoog raak je de shuttle, welk deel raak je eerst, en draait hij?"
   },
   {
    "q": "Blauw serveert en draait de shuttle bij het loslaten, zodat hij gaat tollen. Wat beslis jij?",
    "why": "Een spinservice is verboden, dus dit is fout.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 0,
    "s": "spin",
    "h": "Denk aan drie dingen. Hoe hoog raak je de shuttle, welk deel raak je eerst, en draait hij?"
   },
   {
    "q": "Blauw serveert. De shuttle raakt de netrand en valt toch in het goede vak van Oranje. Wat beslis jij?",
    "why": "Over is over. Valt hij in het goede vak? Dan is de service gewoon goed, dus het is géén fout.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 1,
    "s": "svcnetrand",
    "h": "Kijk waar de shuttle terechtkomt. Is hij over het net, en ligt hij in het goede vak?"
   }
  ]
 },
 {
  "id": "service-4b",
  "t": "Service: voeten en beweging",
  "foto": "voetf",
  "s": [
   {
    "s": "schuin",
    "z": [
     "Serveerder én ontvanger staan in hun vak, en raken de <strong>lijnen niet</strong> aan."
    ]
   },
   {
    "s": "voetstil",
    "z": [
     "Van allebei je voeten blijft een deel <strong>stil op de vloer</strong>, tot de service geslagen is.",
     "Dus geen stapje en geen sprongetje.",
     "Dat geldt voor de serveerder én de ontvanger."
    ]
   },
   {
    "s": "goedmis",
    "z": [
     "Je slaat in één beweging <strong>door naar voren</strong>.",
     "Halverwege stilstaan om de ander te foppen is fout.",
     "Sla je bij de service <strong>mis</strong>?",
     "Dan is dat ook fout."
    ]
   }
  ],
  "v": [
   {
    "q": "Blauw serveert en zet tijdens de service een stapje naar voren. Wat beslis jij?",
    "why": "Je voeten moeten blijven staan tot de shuttle geraakt is, dus dit is fout.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 0,
    "s": "svcstap",
    "h": "Kijk goed naar de voeten van Blauw. Mogen die tijdens de service bewegen?"
   },
   {
    "q": "Oranje ontvangt de service en staat met één voet op de middenlijn. Wat beslis jij?",
    "why": "Ook de ontvanger mag de lijnen niet raken, dus dit is een fout van Oranje.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 0,
    "s": "ontvlijn",
    "h": "Kijk goed waar de voet van Oranje staat. Gelden die regels ook voor de ontvanger?"
   },
   {
    "q": "Blauw serveert, maar stopt halverwege de zwaai even en slaat dan pas. Wat beslis jij?",
    "why": "De beweging moet in één keer doorgaan naar voren, dus dit is fout.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 0,
    "s": "svcstop",
    "h": "Kijk goed naar het racket van Blauw. Hoe moet je bij de service bewegen?"
   },
   {
    "q": "Blauw serveert en slaat helemaal mis. Wat beslis jij?",
    "why": "Misslaan bij de service is een fout.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 0,
    "s": "svcmis",
    "h": "De service is begonnen, maar wat gebeurt er met de shuttle? Mag je het dan nog een keer proberen?"
   }
  ]
 },
 {
  "id": "telling-4",
  "t": "De stand roepen",
  "foto": "roep4f",
  "s": [
   {
    "s": "stand2020",
    "z": [
     "Als scheidsrechter roep je na elke rally de <strong>stand</strong>, met de punten van de serveerder eerst.",
     "Bij 20 – 20 is er <strong>2 punten verschil</strong> nodig."
    ]
   },
   {
    "s": "gameF",
    "z": [
     "Is een set voorbij?",
     "Dan roep je wie de set wint en met welke stand.",
     "Bijvoorbeeld: \"Set, Fleur, 21 – 18\"."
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
    "t": "stand",
    "q": "",
    "why": "",
    "h": "Wie de rally wint, krijgt het punt én serveert. Bij een even score is dat van rechts en bij oneven van links. De serveerder noemt eerst zijn eigen punten. Bij een let verandert er niets. De set is klaar bij 21 met 2 punten verschil, en uiterlijk bij 30."
   },
   {
    "q": "Het staat 24 – 22. Is de set voorbij?",
    "why": "De winnaar heeft meer dan 21 punten en 2 punten voorsprong, dus de set is voorbij.",
    "t": "mc",
    "o": [
     "Ja",
     "Nee"
    ],
    "s": "b2422",
    "h": "Wie won de rally? Die serveert nu, en zijn punten komen eerst. Is er al 2 punten verschil?"
   }
  ]
 },
 {
  "id": "fouten-4",
  "t": "Fouten tijdens de rally",
  "foto": "fout4f",
  "s": [
   {
    "s": "netdoor",
    "z": [
     "Raak het <strong>net</strong> en de <strong>palen</strong> niet aan.",
     "Dus niet met je racket, niet met je lichaam en niet met je kleren.",
     "<strong>Doorzwaaien</strong> over het net mag wel, als je de shuttle maar aan je eigen kant raakte."
    ]
   },
   {
    "s": "drieraak",
    "z": [
     "Je mag de shuttle niet <strong>twee keer</strong> raken.",
     "Raakt hij in één slag tegelijk de rand en de snaren?",
     "Dan mag dat wél.",
     "De shuttle <strong>vasthouden</strong> en wegslingeren mag niet."
    ]
   },
   {
    "s": "storen",
    "z": [
     "Je mag de ander niet <strong>hinderen</strong> of <strong>afleiden</strong>.",
     "Dus niet roepen, geen gekke gebaren maken en niet onder het net door storen."
    ]
   }
  ],
  "v": [
   {
    "q": "Blauw raakt de shuttle aan de eigen kant en zwaait daarna met het racket door over het net. Wat beslis jij?",
    "why": "Doorzwaaien mag, als je de shuttle maar aan je eigen kant raakte. Het is dus géén fout.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 1,
    "s": "doorzwaai",
    "h": "Je raakt de shuttle alleen aan je eigen kant, één keer per slag, en je stoort niemand."
   },
   {
    "q": "Blauw reikt over het net om de shuttle aan de kant van Oranje te raken. Wat beslis jij?",
    "why": "Je mag de shuttle alleen aan je eigen kant raken, dus dit is een fout van Blauw.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 0,
    "s": "overnet",
    "h": "Je raakt de shuttle alleen aan je eigen kant, één keer per slag, en je stoort niemand."
   },
   {
    "q": "De shuttle raakt in één slag de rand en de snaren van het racket van Blauw, en gaat over het net. Wat beslis jij?",
    "why": "De rand en de snaren in één slag raken mag, dus het is géén fout.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 1,
    "s": "randsnaar",
    "h": "Je raakt de shuttle alleen aan je eigen kant, één keer per slag, en je stoort niemand."
   },
   {
    "q": "De shuttle blijft even op het racket van Blauw liggen, en Blauw slingert hem over het net. Wat beslis jij?",
    "why": "De shuttle vasthouden en wegslingeren mag niet, dus dit is fout.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 0,
    "s": "slinger",
    "h": "Je raakt de shuttle alleen aan je eigen kant, één keer per slag, en je stoort niemand."
   }
  ]
 },
 {
  "id": "let-4",
  "t": "Let of geen fout?",
  "foto": "dopf",
  "s": [
   {
    "s": "netrand",
    "z": [
     "Raakt de shuttle tijdens de rally de <strong>netrand</strong> en valt hij toch over het net?",
     "Dan is dat géén fout en speel je gewoon door!"
    ]
   },
   {
    "s": "stukdop",
    "z": [
     "Breekt er een stukje van de <strong>rok</strong>?",
     "Dat is géén fout, dus je speelt gewoon door.",
     "Valt de <strong>dop</strong> helemaal van de shuttle?",
     "Dan is het een <strong>let</strong>."
    ]
   },
   {
    "s": "plafond",
    "z": [
     "En raakt de shuttle het <strong>plafond</strong>?",
     "Dat is geen let, maar een <strong>fout</strong>."
    ],
    "p": "o"
   }
  ],
  "v": [
   {
    "q": "Tijdens de rally breekt een stukje van de rok af. De shuttle vliegt verder. Wat beslis jij?",
    "why": "Een kapotte rok is geen let en geen fout. Het spel gaat gewoon door.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 1,
    "s": "rokstuk",
    "h": "Kan de shuttle nog gewoon vliegen? En gebeurde er iets wat niemand kon helpen?"
   },
   {
    "q": "Tijdens de rally valt de dop helemaal van de shuttle af. Wat beslis jij?",
    "why": "De dop is helemaal los, dus het is een let.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 2,
    "s": "doplos",
    "h": "Kan de shuttle nog gewoon vliegen? En gebeurde er iets wat niemand kon helpen?"
   },
   {
    "q": "Tijdens de rally slaat Blauw de shuttle tegen de netrand. De shuttle valt toch over het net, naar de kant van Oranje. Wat beslis jij?",
    "why": "Over is over, dus het is géén fout. Het spel gaat gewoon door.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 1,
    "s": "netrand",
    "h": "Kan de shuttle nog gewoon vliegen? En gebeurde er iets wat niemand kon helpen?"
   },
   {
    "q": "Oranje slaat de shuttle tegen het plafond. Wat beslis jij?",
    "why": "Het plafond raken is geen let, maar een fout. Het punt gaat nu naar Blauw.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 0,
    "s": "plafondO",
    "h": "Doet iemand iets wat niet mag? Of gaat alles volgens de regels?"
   }
  ]
 },
 {
  "id": "dubbel-4",
  "t": "Ontvangen en om en om",
  "foto": "zichtf",
  "s": [
   {
    "s": "dubserv",
    "z": [
     "Alleen de <strong>ontvanger</strong> mag de service terugslaan.",
     "Raakt zijn partner de service?",
     "Dan is dat dus <strong>fout</strong>!"
    ]
   },
   {
    "s": "zicht",
    "z": [
     "De partners mogen overal op hun eigen helft staan, als ze het <strong>zicht</strong> van serveerder of ontvanger maar niet blokkeren."
    ]
   },
   {
    "s": "dubbel",
    "z": [
     "Na de service gaat het <strong>om en om</strong>, dus één slag per team.",
     "Jij en je partner raken de shuttle niet allebei voordat hij over het net gaat."
    ]
   }
  ],
  "v": [
   {
    "q": "Bij dubbelspel gaat de service naar Mo, maar zijn partner Lisa slaat hem terug. Wat beslis jij?",
    "why": "Alleen de ontvanger mag de service terugslaan, dus dit is een fout van Lisa en Mo.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 0,
    "s": "partnerslaat",
    "namen": [
     "Sam",
     "Mo",
     "Noor",
     "Lisa"
    ],
    "h": "Wie mag de service terugslaan? En hoeveel slagen heeft een team per keer?"
   },
   {
    "q": "De partner van de serveerder mag pal voor de ontvanger gaan staan om het zicht te blokkeren.",
    "why": "Partners mogen het zicht van serveerder en ontvanger niet blokkeren.",
    "t": "waar",
    "a": 1,
    "s": "zichtblok",
    "h": "Moet de ontvanger de shuttle kunnen zien aankomen?"
   },
   {
    "q": "Bij dubbelspel raakt Sam de shuttle eerst, en meteen daarna slaat zijn partner Noor hem over het net. Wat beslis jij?",
    "why": "Een speler en zijn partner mogen de shuttle niet achter elkaar raken, dus dit is fout.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 0,
    "s": "samnoor",
    "namen": [
     "Sam",
     "Mo",
     "Noor",
     "Lisa"
    ],
    "h": "Wie mag de service terugslaan? En hoeveel slagen heeft een team per keer?"
   },
   {
    "q": "Bij dubbelspel slaat Noor de shuttle over het net. Mo slaat hem terug, en nu slaat Noors partner Sam hem. Wat beslis jij?",
    "why": "Het gaat om en om per team. Na Mo mag Sam dus slaan, en het is géén fout.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 1,
    "s": "omenom",
    "namen": [
     "Sam",
     "Mo",
     "Noor",
     "Lisa"
    ],
    "h": "Wie mag de service terugslaan? En hoeveel slagen heeft een team per keer?"
   }
  ]
 },
 {
  "id": "eerlijk-4",
  "t": "Pauzes en coaching",
  "foto": "coachf",
  "s": [
   {
    "s": "pauzes",
    "z": [
     "Halverwege een set, als iemand <strong>11</strong> punten heeft, mag je <strong>60 seconden</strong> pauze nemen.",
     "Tussen twee sets mag je <strong>120 seconden</strong> pauze nemen."
    ]
   },
   {
    "s": "coachen",
    "z": [
     "Je mag niet zomaar stoppen om op adem te komen.",
     "Een coach mag alleen helpen als de shuttle <strong>niet in het spel</strong> is.",
     "En je verlaat de baan niet zonder toestemming."
    ]
   }
  ],
  "v": [
   {
    "q": "Hoe lang duurt de pauze tussen twee sets?",
    "why": "Tussen twee sets mag je maximaal 120 seconden pauze nemen.",
    "t": "mc",
    "o": [
     "120 seconden",
     "60 seconden",
     "10 minuten"
    ],
    "s": "b2115",
    "h": "In de set is er een korte pauze, en tussen de sets een langere. En wanneer mag de coach iets zeggen?"
   },
   {
    "q": "Wanneer is de pauze in de set?",
    "why": "Bij 11 punten mag je even pauzeren.",
    "t": "mc",
    "o": [
     "Als iemand 11 punten heeft",
     "Bij 5 punten",
     "Er is geen pauze"
    ],
    "s": "rally",
    "h": "In de set is er een korte pauze, en tussen de sets een langere. En wanneer mag de coach iets zeggen?"
   },
   {
    "q": "Je mag midden in de rally even stoppen om advies te vragen.",
    "why": "Coaching mag alleen als de shuttle niet in het spel is.",
    "t": "waar",
    "a": 1,
    "s": "rally",
    "jij": 1,
    "h": "In de set is er een korte pauze, en tussen de sets een langere. En wanneer mag de coach iets zeggen?"
   }
  ]
 },
 {
  "id": "slagen-4",
  "t": "Netdrop, korte en lange service",
  "foto": "netdropf",
  "s": [
   {
    "s": "netdrop",
    "z": [
     "Bij het net speel je een <strong>netdrop</strong>.",
     "Dat is een heel klein tikje, zodat de shuttle vlak over het net valt."
    ]
   },
   {
    "s": "svckort",
    "z": [
     "Een <strong>korte service</strong> valt vlak achter de voorste serveerlijn.",
     "Die zie je veel bij dubbelspel."
    ]
   },
   {
    "s": "svclang",
    "z": [
     "Een <strong>lange service</strong> gaat hoog en ver naar achteren.",
     "Die zie je veel bij enkelspel."
    ]
   }
  ],
  "v": [
   {
    "q": "Kijk goed naar de slag van Blauw met de rode cirkel. Welke slag is dit?",
    "why": "Dit is een netdrop. Dat is een klein tikje bij het net, zodat de shuttle er vlak overheen valt.",
    "h": "Kijk waar de slag begint, laag of boven het hoofd, en hoe de shuttle vliegt: hoog en ver, zacht en kort, hard en steil, of hard en vlak.",
    "t": "keus2",
    "s": "netdrop",
    "o": [
     "Netdrop",
     "Smash",
     "Lob"
    ],
    "a": 0
   },
   {
    "q": "Welke service zie je het meest bij dubbelspel?",
    "why": "Bij dubbelspel serveer je meestal kort.",
    "t": "mc",
    "o": [
     "De korte service",
     "De lange service"
    ],
    "s": "dubstil",
    "h": "Kijk waar de shuttle landt. Is dat vlak achter het net of helemaal achterin?"
   },
   {
    "q": "Welke service zie je het meest bij enkelspel?",
    "why": "Bij enkelspel serveer je vaak lang en hoog.",
    "t": "mc",
    "o": [
     "De lange service",
     "De korte service"
    ],
    "s": "startstil",
    "h": "Kijk waar de shuttle landt. Is dat vlak achter het net of helemaal achterin?"
   },
   {
    "q": "Kijk goed naar de slag van Blauw met de rode cirkel. Welke slag is dit?",
    "why": "Dit is een lange service. Die gaat hoog en ver naar achteren.",
    "h": "Kijk waar de slag begint, laag of boven het hoofd, en hoe de shuttle vliegt: hoog en ver, zacht en kort, hard en steil, of hard en vlak.",
    "t": "keus2",
    "s": "svclang",
    "o": [
     "Korte service",
     "Lange service",
     "Drop"
    ],
    "a": 1
   }
  ]
 }
];
