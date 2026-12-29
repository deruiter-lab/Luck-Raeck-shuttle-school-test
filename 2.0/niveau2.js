/* Niveau 2: teksten en vragen, door Jos goedgekeurd op 26 december 2026 (s = scène, z = zinnen, p = wie krijgt het punt) */
export const NAAM = "Samen rallyen";
export const LESSEN = [
 {
  "id": "spel-2",
  "t": "Een rally winnen",
  "foto": "plekf",
  "s": [
   {
    "s": "smash",
    "z": [
     "Een rally begint met de service, en is voorbij als de shuttle de grond raakt, in het net blijft, of als iemand een <strong>fout</strong> maakt."
    ],
    "p": "b"
   },
   {
    "s": "leeg",
    "z": [
     "Hoe win je een rally?",
     "Kijk waar de ander staat en probeer de shuttle dan naar een plek te spelen waar <strong>niemand</strong> staat."
    ]
   },
   {
    "s": "langkort",
    "z": [
     "Staat de ander vooraan?",
     "Speel dan ver naar <strong>achteren</strong>.",
     "Staat hij achteraan?",
     "Speel dan kort, vlak achter het net.",
     "Maar let op, het moet wel <strong>binnen de lijnen</strong> blijven!"
    ]
   }
  ],
  "v": [
   {
    "q": "Wanneer is een rally voorbij?",
    "why": "Is de shuttle op de grond gevallen of in het net gebleven, of maakt iemand een fout? Dan is de rally voorbij.",
    "h": "Wanneer hoeft niemand de shuttle nog terug te slaan?",
    "t": "mc",
    "o": [
     "Als de shuttle de grond raakt of iemand een fout maakt",
     "Als de trainer fluit",
     "Na tien slagen"
    ],
    "s": "rally"
   },
   {
    "q": "Tik op de plek aan de overkant waar jij de shuttle naartoe speelt. Kies een plek die ver bij de tegenstander vandaan is, maar wel binnen de lijnen.",
    "why": null,
    "h": "Kijk waar de tegenstander staat. Ver weg is goed, dus diep achterin, vlak achter het net of juist aan de andere kant. Maar blijf wel binnen de lijnen van de enkelspelbaan.",
    "t": "tik"
   },
   {
    "q": "Tik op de plek aan de overkant waar jij de shuttle naartoe speelt. Kies een plek die ver bij de tegenstander vandaan is, maar wel binnen de lijnen.",
    "why": null,
    "h": "Kijk waar de tegenstander staat. Ver weg is goed, dus diep achterin, vlak achter het net of juist aan de andere kant. Maar blijf wel binnen de lijnen van de enkelspelbaan.",
    "t": "tik"
   },
   {
    "q": "De ander staat vlak bij het net. Waar speel je de shuttle naartoe?",
    "why": "Je speelt waar de ander niet staat, en dat is hier achterin.",
    "h": "Zoek de plek die het verst bij de ander vandaan ligt, maar wel binnen de lijnen.",
    "t": "mc",
    "o": [
     "Ver naar achteren",
     "Vlak achter het net",
     "Recht op de ander af"
    ],
    "s": "voornet",
    "jij": 1
   }
  ]
 },
 {
  "id": "lijnen-2a",
  "t": "Lijnen bij enkelspel",
  "foto": "vakEf",
  "s": [
   {
    "s": "vakE",
    "z": [
     "Speel je <strong>enkelspel</strong>, dus één tegen één?",
     "Dan gelden de <strong>enkelspellijnen</strong>.",
     "We beginnen met de <strong>service</strong>.",
     "Die moet in het oranje vak <strong>schuin tegenover je</strong> landen.",
     "Bij enkelspel is dat vak <strong>smal en lang</strong>."
    ]
   },
   {
    "s": "baanE",
    "z": [
     "Is de service goed?",
     "Dan wordt het veld groter.",
     "<strong>Na de service</strong> telt namelijk de hele <strong>enkelspelbaan</strong>.",
     "Die is lang en smal, en ook het vak dat vlak achter het net ligt, telt mee.",
     "De smalle strook aan de zijkant hoort er bij enkelspel <strong>niet</strong> bij."
    ]
   },
   {
    "s": "dopin",
    "z": [
     "Je kijkt naar de plek waar de shuttle <strong>als eerste</strong> de grond raakt.",
     "Dat is bijna altijd het <strong>dopje</strong>.",
     "Raakt het dopje de lijn?",
     "Dan is hij <strong>in</strong>, ook al ligt de rok daarna buiten de lijn of als de shuttle verder buiten de baan schuift."
    ]
   },
   {
    "s": "dopuit",
    "z": [
     "Het kan ook andersom.",
     "Landt het dopje <strong>buiten</strong> de lijn?",
     "Dan is de shuttle <strong>uit</strong>, ook als de rok daarna over de lijn naar binnen valt."
    ]
   }
  ],
  "v": [
   {
    "q": "Bij de service gelden andere lijnen dan na de service.",
    "why": "Klopt! Bij de service moet de shuttle in het vak schuin tegenover je. Daarna telt de hele baan.",
    "h": "Denk aan het vak waar de service in moet. Is dat net zo groot als de hele baan?",
    "t": "waar",
    "a": 0,
    "s": "service"
   },
   {
    "q": "Bij enkelspel serveer jij van rechts. Is de service hier in of uit?",
    "why": "Te kort! De service moet voorbij de voorste serveerlijn komen, dus deze is uit.",
    "h": "Bij enkelspel telt alleen het smalle stuk. De lijn hoort bij het vak. Kijk waar het dopje als eerste landt.",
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
    ]
   },
   {
    "q": "Bij enkelspel valt de shuttle tijdens de rally op de grond, dus nadat er is geserveerd en overgespeeld. Is hij in of uit?",
    "why": "De shuttle valt binnen het oranje vak, dus hij is in!",
    "h": "Bij enkelspel telt alleen het smalle stuk. De lijn hoort bij het vak. Kijk waar het dopje als eerste landt.",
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
    ]
   },
   {
    "q": "Bij enkelspel valt de shuttle tijdens de rally op de grond, dus nadat er is geserveerd en overgespeeld. Is hij in of uit?",
    "why": "Het dopje landt precies op de lijn. De lijn hoort bij het vak, dus hij is in!",
    "h": "Bij enkelspel telt alleen het smalle stuk. De lijn hoort bij het vak. Kijk waar het dopje als eerste landt.",
    "t": "inuit",
    "mode": "enkel",
    "plek": [
     0.46,
     3
    ],
    "a": 0,
    "o": [
     "In",
     "Uit"
    ]
   },
   {
    "q": "Bij enkelspel valt de shuttle tijdens de rally op de grond, dus nadat er is geserveerd en overgespeeld. Is hij in of uit?",
    "why": "Bij enkelspel tellen de buitenste zijlijnen niet mee, dus hij is uit.",
    "h": "Bij enkelspel telt alleen het smalle stuk. De lijn hoort bij het vak. Kijk waar het dopje als eerste landt.",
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
    ]
   },
   {
    "q": "Het dopje landt op de lijn. De rok valt daarna buiten de lijn. Is dit in of uit?",
    "why": "Het dopje raakte als eerste de lijn, dus de shuttle is nu in.",
    "h": "Bij enkelspel telt alleen het smalle stuk. De lijn hoort bij het vak. Kijk waar het dopje als eerste landt.",
    "t": "keus2",
    "o": [
     "In",
     "Uit"
    ],
    "s": "dopin",
    "a": 0
   },
   {
    "q": "Het dopje landt net buiten de lijn. De rok valt daarna naar binnen. Is dit in of uit?",
    "why": "Het dopje raakte als eerste de grond buiten de lijn, dus de shuttle is uit.",
    "h": "Bij enkelspel telt alleen het smalle stuk. De lijn hoort bij het vak. Kijk waar het dopje als eerste landt.",
    "t": "keus2",
    "o": [
     "In",
     "Uit"
    ],
    "s": "dopuit",
    "a": 1
   }
  ]
 },
 {
  "id": "lijnen-2b",
  "t": "Lijnen bij dubbelspel",
  "foto": "baanDf",
  "s": [
   {
    "s": "vakD",
    "z": [
     "Speel je <strong>dubbelspel</strong>, dus twee tegen twee?",
     "Dan gelden de <strong>dubbelspellijnen</strong>.",
     "We beginnen weer met de <strong>service</strong>.",
     "Bij dubbelspel is het vak <strong>breed</strong>, maar wel <strong>korter</strong>.",
     "De smalle strook achteraan hoort er bij de service <strong>niet</strong> bij."
    ]
   },
   {
    "s": "baanD",
    "z": [
     "<strong>Na de service</strong> telt de hele <strong>dubbelspelbaan</strong> mee, dus helemaal tot de buitenste lijnen, aan de zijkant én achteraan."
    ]
   },
   {
    "s": "stroken",
    "z": [
     "We zetten de verschillen even op een rij.",
     "Bij enkelspel is de baan smal en telt de strook aan de zijkant nooit mee.",
     "Bij dubbelspel is de baan breed en telt die strook altijd mee.",
     "De strook <strong>achteraan</strong> telt ook altijd mee, behalve bij de service in het dubbelspel."
    ]
   }
  ],
  "v": [
   {
    "q": "Welke baan is breder?",
    "why": "Bij dubbelspel is de baan breed, dus de strook aan de zijkant hoort erbij.",
    "h": "Bij welk spel staan de meeste spelers op de baan? Die hebben natuurlijk meer ruimte nodig.",
    "t": "mc",
    "o": [
     "De dubbelspelbaan",
     "Ze zijn even breed",
     "De enkelspelbaan"
    ],
    "s": "baankaal"
   },
   {
    "q": "Bij dubbelspel valt de shuttle tijdens de rally op de grond, dus nadat er is geserveerd en overgespeeld. Is hij in of uit?",
    "why": "De shuttle valt binnen het oranje vak, dus hij is in!",
    "h": "Bij dubbelspel is de baan breder dan bij enkelspel. Alleen bij de service is het vak bij dubbelspel korter.",
    "t": "inuit",
    "mode": "dubbel",
    "plek": [
     0.23,
     4
    ],
    "a": 0,
    "o": [
     "In",
     "Uit"
    ]
   },
   {
    "q": "Bij enkelspel valt de shuttle tijdens de rally op de grond, dus nadat er is geserveerd en overgespeeld. Is hij in of uit?",
    "why": "Bij enkelspel tellen de buitenste zijlijnen niet mee, dus hij is uit.",
    "h": "Bij dubbelspel is de baan breder dan bij enkelspel. Alleen bij de service is het vak bij dubbelspel korter.",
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
    ]
   },
   {
    "q": "Bij dubbelspel serveer jij van rechts. Is de service hier in of uit?",
    "why": "Te lang! Bij de service in het dubbelspel telt de achterste lijn niet. Daar geldt de achterste serveerlijn voor dubbelspel, dus deze is uit.",
    "h": "Bij dubbelspel is de baan breder dan bij enkelspel. Alleen bij de service is het vak bij dubbelspel korter.",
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
    ]
   },
   {
    "q": "Bij dubbelspel valt de shuttle tijdens de rally op de grond, dus nadat er is geserveerd en overgespeeld. Is hij in of uit?",
    "why": "De shuttle valt binnen het oranje vak, dus hij is in!",
    "h": "Bij dubbelspel is de baan breder dan bij enkelspel. Alleen bij de service is het vak bij dubbelspel korter.",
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
    ]
   },
   {
    "q": "Bij welke service telt de strook achteraan niet mee?",
    "why": "Bij de service in het dubbelspel is de achterste serveerlijn de grens. Bij enkelspel telt de achterste lijn wel mee.",
    "h": "Bij één van de twee is het vak voor de service korter. Weet je nog bij welke?",
    "t": "mc",
    "o": [
     "Bij de service in dubbel",
     "Bij de service in enkel",
     "Bij allebei"
    ],
    "s": "strook"
   }
  ]
 },
 {
  "id": "service-2",
  "t": "Waar sta je bij de service?",
  "foto": "schuinf",
  "s": [
   {
    "s": "schuin",
    "z": [
     "Bij de service sta je in een <strong>serveervak</strong>.",
     "De ontvanger staat in het vak <strong>schuin</strong> tegenover je."
    ]
   },
   {
    "s": "invak",
    "z": [
     "Je staat <strong>in</strong> het vak, en niet op de lijnen.",
     "Dat geldt voor jou én voor de ontvanger."
    ]
   },
   {
    "s": "service",
    "z": [
     "Bij de service raak je de shuttle maar <strong>één keer</strong>.",
     "Je slaat onderhands, en de shuttle moet <strong>over het net</strong>."
    ]
   }
  ],
  "v": [
   {
    "q": "Waar staat de ontvanger bij de service?",
    "why": "De ontvanger staat in het vak schuin tegenover de serveerder.",
    "h": "Denk aan het woord \"schuin\". En wat doe je met de lijnen van je vak?",
    "t": "mc",
    "o": [
     "Schuin tegenover je",
     "Naast je",
     "Recht tegenover je"
    ],
    "s": "waarontv",
    "jij": 1
   },
   {
    "q": "Bij de service mag je op de lijn staan.",
    "why": "Je staat in het vak, en niet op de lijnen.",
    "h": "Denk aan het woord \"schuin\". En wat doe je met de lijnen van je vak?",
    "t": "waar",
    "a": 1,
    "s": "oplijn",
    "jij": 1
   },
   {
    "q": "Waar moet de service naartoe?",
    "why": "Ook de service moet over het net.",
    "h": "Denk aan het woord \"schuin\". En wat doe je met de lijnen van je vak?",
    "t": "mc",
    "o": [
     "Over het net",
     "Naar de buurbaan",
     "Onder het net"
    ],
    "s": "naartoe",
    "jij": 1
   }
  ]
 },
 {
  "id": "telling-2",
  "t": "Tellen tot 21",
  "foto": "bord2",
  "s": [
   {
    "s": "zeg32",
    "z": [
     "Wie serveert, noemt eerst zijn <strong>eigen</strong> punten.",
     "Heb jij er 3 en de ander 2?",
     "Dan zeg je dus <strong>3 – 2</strong>."
    ]
   },
   {
    "s": "tot21",
    "z": [
     "Wij spelen tot <strong>21</strong>.",
     "Een <strong>set</strong> is pas voorbij als iemand 21 punten haalt én minstens <strong>2 punten meer</strong> heeft dan de ander."
    ]
   },
   {
    "s": "tot30",
    "z": [
     "Staat het 20 – 20?",
     "Dan speel je door tot iemand 2 punten voorsprong heeft, bijvoorbeeld 22 – 20.",
     "Dat gaat door tot <strong>uiterlijk</strong> <strong>29 – 29</strong>.",
     "Wie daarna als eerste <strong>30</strong> punten haalt, wint."
    ]
   }
  ],
  "v": [
   {
    "q": "Het staat 20 – 18 voor jou. Jij wint de rally. Wat nu?",
    "why": "Je hebt 21 punten en meer dan 2 punten voorsprong, dus je hebt de set gewonnen!",
    "h": "Tel er één bij op. En denk terug: wat gebeurt er als het 20 – 20 staat?",
    "t": "mc",
    "o": [
     "Jij wint de set met 21 – 18",
     "Je moet nog door",
     "Het is gelijkspel"
    ],
    "s": "b2018"
   },
   {
    "q": "Jij serveert. Jij hebt 1 punt en de ander 3. Wat zeg je?",
    "why": "Wie serveert, noemt eerst zijn eigen punten, dus je zegt 1 – 3.",
    "h": "Je noemt de punten van jullie allebei. Van wie noem je de punten als eerste?",
    "t": "mc",
    "o": [
     "1 – 3",
     "4",
     "3 – 1"
    ],
    "s": "zegstand",
    "jij": 1
   },
   {
    "q": "Het staat 21 – 20. Is de set klaar?",
    "why": "Na 20 – 20 moet je 2 punten voorsprong hebben, dus de set gaat door.",
    "h": "Tel er één bij op. En denk terug: wat gebeurt er als het 20 – 20 staat?",
    "t": "mc",
    "o": [
     "Nee, je moet 2 punten meer hebben",
     "Ja"
    ],
    "s": "b2120"
   },
   {
    "q": "Het staat 29 – 29. Jij wint de rally. Wat nu?",
    "why": "Bij 29 – 29 wint wie als eerste 30 punten haalt. Verder dan 30 ga je nooit.",
    "h": "Tel er één bij op. En denk terug: wat gebeurt er als het 20 – 20 staat?",
    "t": "mc",
    "o": [
     "Jij wint de set met 30 – 29",
     "Je moet nog door tot 31 – 29",
     "Het is gelijkspel"
    ],
    "s": "b2929"
   }
  ]
 },
 {
  "id": "fouten-2",
  "t": "Eén keer raken en uit slaan",
  "foto": "tweef",
  "s": [
   {
    "s": "tweekeer",
    "z": [
     "Kijk, je raakt de shuttle hier één keer en daarna <strong>nog een keer</strong>, voordat hij over het net gaat.",
     "Twee keer achter elkaar raken is <strong>fout</strong>.",
     "Je raakt hem dus één keer, en dan is de ander aan de beurt."
    ],
    "p": "o"
   },
   {
    "s": "uitR",
    "z": [
     "Sla je de shuttle <strong>uit</strong>, dus buiten de lijnen?",
     "Dan is dat jouw fout en krijgt de ander het punt."
    ],
    "p": "o"
   },
   {
    "s": "lijf",
    "z": [
     "Raakt de shuttle het lichaam van een speler?",
     "Dan is dat de fout van die speler."
    ],
    "p": "o"
   }
  ],
  "v": [
   {
    "q": "Hoe vaak mag je de shuttle raken voordat hij over het net gaat?",
    "why": "Je raakt de shuttle één keer, en dan is de ander aan de beurt.",
    "h": "Stel dat jij de shuttle raakt, en hij blijft aan jouw kant. Mag je dan nog een keer slaan?",
    "t": "mc",
    "o": [
     "1 keer",
     "Zo vaak als je wilt",
     "2 keer"
    ],
    "s": "rally"
   },
   {
    "q": "Blauw tikt de shuttle eerst zelf omhoog en slaat hem daarna over het net. Wat beslis jij?",
    "why": "Twee keer achter elkaar raken mag niet, dus dat is fout.",
    "h": "Hoe vaak mag één speler de shuttle raken? En waar moet de shuttle landen?",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 0,
    "s": "tweekeer"
   },
   {
    "q": "Blauw slaat de shuttle. Hij landt achter de achterste lijn van Oranje. Wie krijgt nu het punt?",
    "why": "Buiten de lijn is uit. Wie uit slaat, verliest de rally, dus het punt gaat nu naar Oranje.",
    "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt.",
    "t": "punt",
    "s": "uitR",
    "a": 1
   },
   {
    "q": "Blauw slaat de shuttle tegen het lichaam van Oranje. Wie krijgt nu het punt?",
    "why": "De shuttle raakt het lichaam van Oranje, dat is een fout van Oranje, dus een punt voor Blauw.",
    "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt.",
    "t": "punt",
    "s": "lijfR",
    "a": 0
   }
  ]
 },
 {
  "id": "let-2",
  "t": "Let: was de ander klaar?",
  "foto": "letf2",
  "s": [
   {
    "s": "nietklaar",
    "z": [
     "Serveer je terwijl de ontvanger <strong>nog niet klaar</strong> was?",
     "Dan is het een <strong>let</strong> en wordt de rally opnieuw gespeeld."
    ]
   },
   {
    "s": "tochslaan",
    "z": [
     "Maar probeerde de ontvanger toch terug te slaan?",
     "Dan <strong>was</strong> hij dus klaar.",
     "Het is dan <strong>geen</strong> let, en de rally telt gewoon."
    ]
   }
  ],
  "v": [
   {
    "q": "Blauw serveert, maar Oranje stond nog niet klaar en probeerde niet terug te slaan. Wat beslis jij?",
    "why": "Oranje was nog niet klaar, dus dit is een let.",
    "h": "Kijk goed wat de ontvanger deed. Probeerde hij te slaan? Of niet?",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 2,
    "s": "nietklaarV"
   },
   {
    "q": "Blauw serveert. Oranje zegt \"ik was niet klaar\", maar probeerde wel terug te slaan. Wat beslis jij?",
    "why": "Wie probeert terug te slaan, was dus klaar. Het is geen let en de rally telt gewoon.",
    "h": "Kijk goed wat de ontvanger deed. Probeerde hij te slaan? Of niet?",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 1,
    "s": "tochslaanV"
   },
   {
    "q": "Na een let krijgt de serveerder een punt.",
    "why": "Bij een let krijgt niemand een punt.",
    "h": "Gebeurt er bij een let iets met de punten, of juist niet?",
    "t": "waar",
    "a": 1,
    "s": "letopnieuw",
    "tot": 2.3
   }
  ]
 },
 {
  "id": "dubbel-2",
  "t": "Wie mag de shuttle slaan?",
  "foto": "dubf",
  "s": [
   {
    "s": "dubserv",
    "z": [
     "Bij de service in het dubbelspel mag alleen de <strong>ontvanger</strong> de shuttle terugslaan.",
     "Dat is de speler die schuin tegenover de serveerder staat."
    ]
   },
   {
    "s": "dubbel",
    "z": [
     "Daarna mag <strong>elke speler</strong> slaan.",
     "Maar per keer slaat maar <strong>één</strong> speler van je team de shuttle terug."
    ]
   }
  ],
  "v": [
   {
    "q": "Sam serveert schuin naar Mo. Wie mag de service terugslaan?",
    "why": "Alleen de ontvanger mag dat. Die staat schuin tegenover de serveerder.",
    "h": "Kijk naar het woord \"schuin\". En hoeveel slagen per team zijn er per keer?",
    "t": "mc",
    "o": [
     "Alleen Mo",
     "Iedereen",
     "Mo of Lisa"
    ],
    "s": "dubstil",
    "namen": [
     "Sam",
     "Mo",
     "Noor",
     "Lisa"
    ]
   },
   {
    "q": "Na de service mogen beide spelers van een team slaan, maar niet allebei achter elkaar.",
    "why": "Klopt! Per keer slaat één speler van het team.",
    "h": "Kijk naar het woord \"schuin\". En hoeveel slagen per team zijn er per keer?",
    "t": "waar",
    "a": 0,
    "s": "dubbel",
    "jij": 1
   }
  ]
 },
 {
  "id": "eerlijk-2",
  "t": "Sportief spelen",
  "foto": "handf",
  "s": [
   {
    "s": "afleiden",
    "z": [
     "De ander afleiden is <strong>fout</strong>.",
     "Dus niet roepen, niet zwaaien en geen gekke gebaren maken als de ander slaat."
    ]
   },
   {
    "s": "best",
    "z": [
     "Je doet altijd je <strong>best</strong> om te winnen.",
     "Expres verliezen of een set weggeven mag niet."
    ]
   },
   {
    "s": "handen",
    "z": [
     "Verlies je?",
     "Geef de ander dan toch een <strong>boks</strong> of een <strong>high-five</strong>.",
     "Win je?",
     "Dan lach je de ander natuurlijk niet uit."
    ]
   }
  ],
  "v": [
   {
    "q": "Blauw roept hard \"MIS!\" terwijl Oranje gaat slaan. Wat beslis jij?",
    "why": "De tegenstander opzettelijk afleiden mag niet, dus dit is een fout van Blauw.",
    "h": "Wat is eerlijk en sportief, ook als je verliest?",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 0,
    "s": "mis"
   },
   {
    "q": "Je mag een set expres weggeven zonder te spelen.",
    "why": "Een set wordt altijd gespeeld, met serveren en ontvangen.",
    "h": "Wat is eerlijk en sportief, ook als je verliest?",
    "t": "waar",
    "a": 1,
    "s": "weggeef",
    "jij": 1
   },
   {
    "q": "Ook als je verliest, geef je de ander een boks of een high-five.",
    "why": "Sportief zijn hoort er altijd bij.",
    "h": "Wat is eerlijk en sportief, ook als je verliest?",
    "t": "waar",
    "a": 0,
    "s": "naspel",
    "jij": 1
   }
  ]
 },
 {
  "id": "slagen-2",
  "t": "Lob en drop",
  "foto": "lobf",
  "s": [
   {
    "s": "lob",
    "z": [
     "Een <strong>lob</strong> sla je van onderaf <strong>hoog en ver</strong> naar achteren.",
     "Zo krijg jij tijd om terug te lopen."
    ]
   },
   {
    "s": "drop",
    "z": [
     "Een <strong>drop</strong> sla je zacht, zodat de shuttle <strong>net over het net</strong> naar beneden valt.",
     "Dat is handig als de ander achterin staat."
    ]
   }
  ],
  "v": [
   {
    "q": "Kijk goed naar de slag van Blauw met de rode cirkel. Welke slag is dit?",
    "why": "Dit is een lob. Die sla je van onderaf hoog en ver naar achteren.",
    "h": "Kijk waar de slag begint, laag of boven het hoofd, en hoe de shuttle vliegt: hoog en ver, zacht en kort, hard en steil, of hard en vlak.",
    "t": "keus2",
    "s": "lob",
    "o": [
     "Lob",
     "Drop"
    ],
    "a": 0
   },
   {
    "q": "Kijk goed naar de slag van Blauw met de rode cirkel. Welke slag is dit?",
    "why": "Dit is een drop. Die sla je zacht, zodat hij net over het net naar beneden valt.",
    "h": "Kijk waar de slag begint, laag of boven het hoofd, en hoe de shuttle vliegt: hoog en ver, zacht en kort, hard en steil, of hard en vlak.",
    "t": "keus2",
    "s": "drop",
    "o": [
     "Lob",
     "Drop"
    ],
    "a": 1
   },
   {
    "q": "De ander staat ver achterin. Welke slag is slim?",
    "why": "Je speelt waar de ander niet staat, dus kort, vlak achter het net.",
    "h": "Gaat de shuttle hoog en ver? Of zacht en kort?",
    "t": "mc",
    "o": [
     "Een drop, net over het net",
     "Een lob, hoog naar achteren"
    ],
    "s": "achterin",
    "jij": 1
   },
   {
    "q": "Welke slag gaat hoog en ver naar achteren?",
    "why": "De lob gaat hoog en ver.",
    "h": "Gaat de shuttle hoog en ver? Of zacht en kort?",
    "t": "mc",
    "o": [
     "De lob",
     "De drop"
    ],
    "s": "rally"
   }
  ]
 }
];
