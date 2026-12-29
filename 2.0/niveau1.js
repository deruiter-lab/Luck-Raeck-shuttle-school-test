/* Niveau 1: teksten en vragen, door Jos goedgekeurd op 26 december 2026 (s = scène, z = zinnen, p = wie krijgt het punt) */
export const NAAM = "Kennismaken";
export const LESSEN = [
 {
  "id": "spel-1",
  "t": "Het doel van badminton",
  "foto": "ground",
  "s": [
   {
    "s": "rally",
    "z": [
     "Bij badminton sla je de shuttle met je racket <strong>over het net</strong> naar de ander.",
     "De ander slaat hem terug.",
     "Zo gaat de shuttle heen en weer.",
     "Dat noemen we dan een <strong>rally</strong>."
    ]
   },
   {
    "s": "grond",
    "z": [
     "Je wilt dat de shuttle bij de <strong>ander op de grond</strong> komt.",
     "Lukt dat?",
     "Dan heb je de rally gewonnen en krijg <strong>jij</strong> een punt."
    ],
    "p": "b"
   },
   {
    "s": "net",
    "z": [
     "Je krijgt ook een punt als de ander een <strong>fout</strong> maakt.",
     "Bijvoorbeeld als de ander de shuttle <strong>in het net</strong> slaat."
    ],
    "p": "b"
   },
   {
    "s": "uit",
    "z": [
     "Of als de ander de shuttle <strong>uit</strong> slaat.",
     "Hij kan dan wel aan jouw kant op de grond komen, maar <strong>buiten de lijnen</strong>.",
     "Ook dan krijg jij het punt."
    ],
    "p": "b"
   },
   {
    "s": "terug",
    "z": [
     "De ander wil dat natuurlijk ook!",
     "Komt de shuttle naar jou?",
     "Sla hem dan <strong>terug</strong>, zodat hij niet aan jouw kant op de grond valt."
    ]
   }
  ],
  "v": [
   {
    "t": "plaat",
    "q": "Wat is de bedoeling bij badminton?",
    "o": [
     [
      "ground",
      "Dat de shuttle bij de ander op de grond komt"
     ],
     [
      "up",
      "Dat de shuttle zo hoog mogelijk gaat"
     ],
     [
      "run",
      "Zo hard mogelijk rennen"
     ]
    ],
    "why": "Komt de shuttle bij de ander op de grond, dan krijg jij een punt. Ook als de ander een fout maakt.",
    "h": "Denk aan wat je wilt bereiken: waar moet de shuttle terechtkomen om een punt te krijgen? En wat gebeurt er als de ander een fout maakt?"
   },
   {
    "t": "plaat",
    "q": "De ander slaat de shuttle naar jou. Wat doe je?",
    "o": [
     [
      "netover",
      "Terugslaan over het net"
     ],
     [
      "drop",
      "Laten vallen"
     ],
     [
      "hand",
      "Opvangen met je hand"
     ]
    ],
    "why": "Je slaat hem terug, zodat hij niet aan jouw kant op de grond valt.",
    "h": "Denk aan wat je wilt bereiken: waar moet de shuttle terechtkomen om een punt te krijgen? En wat gebeurt er als de ander een fout maakt?"
   },
   {
    "t": "punt",
    "s": "smash",
    "q": "De shuttle valt aan de kant van Oranje op de grond. Wie krijgt er nu een punt?",
    "a": 0,
    "why": "Hij valt bij Oranje op de grond, dus Blauw wint hier de rally.",
    "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt."
   },
   {
    "t": "punt",
    "s": "netBlauw",
    "q": "Blauw slaat de shuttle in het net. Wie krijgt nu het punt?",
    "a": 1,
    "why": "In het net is fout. Het punt gaat nu naar Oranje.",
    "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt."
   },
   {
    "t": "punt",
    "s": "uit",
    "q": "Oranje slaat de shuttle. Hij landt achter de achterste lijn van Blauw. Wie krijgt nu het punt?",
    "a": 0,
    "why": "Buiten de lijn is uit. Het punt gaat nu naar Blauw.",
    "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt."
   },
   {
    "t": "waar",
    "s": "rally",
    "q": "Je kunt alleen een punt krijgen als de shuttle bij de ander op de grond valt.",
    "a": 1,
    "why": "Ook als de ander een fout maakt, zoals in het net slaan of uit slaan, krijg jij het punt.",
    "h": "Denk aan wat je wilt bereiken: waar moet de shuttle terechtkomen om een punt te krijgen? En wat gebeurt er als de ander een fout maakt?"
   }
  ]
 },
 {
  "id": "lijnen-1",
  "t": "Binnen of buiten",
  "foto": "baanf",
  "s": [
   {
    "s": "baan",
    "z": [
     "Een badmintonbaan heeft <strong>lijnen</strong>.",
     "De shuttle moet <strong>binnen de lijnen</strong> op de grond komen.",
     "Welke lijnen precies meetellen, leer je in niveau 2."
    ]
   },
   {
    "s": "uitR",
    "z": [
     "Valt de shuttle <strong>buiten</strong> de lijnen op de grond?",
     "Dan is hij <strong>uit</strong>.",
     "Wie hem uit sloeg, verliest de rally."
    ],
    "p": "o"
   },
   {
    "s": "lijnR",
    "z": [
     "Valt de shuttle precies <strong>op de lijn</strong>?",
     "Dan is hij <strong>in</strong>!",
     "De lijn hoort erbij."
    ],
    "p": "b"
   }
  ],
  "v": [
   {
    "q": "Blauw slaat de shuttle. Hij landt achter de achterste lijn van Oranje. Wie krijgt nu het punt?",
    "why": "Buiten de lijn is uit. Wie uit slaat, verliest de rally, dus het punt gaat nu naar Oranje.",
    "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt.",
    "t": "punt",
    "s": "uitR",
    "a": 1
   },
   {
    "q": "Blauw slaat de shuttle. Hij landt precies op de achterste lijn van Oranje. Wie krijgt nu het punt?",
    "why": "Op de lijn is in! De shuttle valt bij Oranje, dus Blauw wint.",
    "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt.",
    "t": "punt",
    "s": "lijnR",
    "a": 0
   },
   {
    "q": "Oranje slaat de shuttle. Hij landt achter de achterste lijn van Blauw. Wie krijgt nu het punt?",
    "why": "Buiten de lijn is uit. Het punt gaat nu naar Blauw.",
    "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt.",
    "t": "punt",
    "s": "uit",
    "a": 0
   },
   {
    "q": "Een shuttle die buiten de lijnen valt, is uit.",
    "why": "Klopt! Buiten de lijnen is uit.",
    "h": "Kijk waar de shuttle op de grond komt: binnen de lijnen, op de lijn of erbuiten?",
    "t": "waar",
    "s": "rally",
    "a": 0
   },
   {
    "q": "Een shuttle op de lijn is uit.",
    "why": "De lijn hoort erbij, dus op de lijn is in!",
    "h": "Kijk waar de shuttle op de grond komt: binnen de lijnen, op de lijn of erbuiten?",
    "t": "waar",
    "s": "rally",
    "a": 1
   }
  ]
 },
 {
  "id": "service-1",
  "t": "Racket, shuttle en service",
  "foto": "servef",
  "s": [
   {
    "s": "grip",
    "z": [
     "Pak je racket vast alsof je iemand een <strong>hand</strong> geeft.",
     "Maar niet te hard knijpen hoor, het racket heb je losjes in je hand!"
    ]
   },
   {
    "s": "rok",
    "z": [
     "Een shuttle heeft een ronde <strong>dop</strong> en kan echte <strong>veertjes</strong> hebben.",
     "Onze shuttles zijn niet van echte veren maar van plastic gemaakt.",
     "Het plastic deel wordt ook wel de <strong>rok</strong> genoemd.",
     "Herken jij er géén rok in?",
     "Nou, tik er dan maar eens op!"
    ]
   },
   {
    "s": "sok",
    "z": [
     "Bij Luck Raeck spelen we dus met plastic shuttles.",
     "Om te serveren pak je de shuttle voorzichtig vast aan de rok, net als bij een <strong>vieze sok</strong>!"
    ]
   },
   {
    "s": "service",
    "z": [
     "Elke rally begint met de <strong>service</strong>.",
     "Je slaat de shuttle <strong>onderhands</strong>: van onder naar boven, over het net."
    ]
   },
   {
    "s": "slaap",
    "z": [
     "Je serveert pas als de ander <strong>klaar</strong> is."
    ]
   }
  ],
  "v": [
   {
    "q": "Hoe pak je je racket vast?",
    "why": "Je geeft je racket een hand. Rustig vasthouden.",
    "h": "Denk aan hoe je iemand een hand geeft. En denk aan de richting van de service: van onder naar …?",
    "t": "plaat",
    "o": [
     [
      "grip",
      "Alsof je iemand een hand geeft"
     ],
     [
      "blad",
      "Aan het blad"
     ],
     [
      "tweehand",
      "Met twee handen heel hard"
     ]
    ]
   },
   {
    "q": "Hoe pak je de shuttle vast?",
    "why": "Met je vingertoppen, net als een vieze sok.",
    "h": "Stel je voor dat een shuttle snel kapot gaat. Hoe pak je iets vast waar je voorzichtig mee moet zijn?",
    "t": "plaat",
    "o": [
     [
      "sok",
      "Voorzichtig, net als een vieze sok"
     ],
     [
      "vuist",
      "Met je hele vuist"
     ],
     [
      "mond",
      "Met je mond"
     ]
    ]
   },
   {
    "q": "Hoe sla je de service?",
    "why": "De service sla je onderhands, van onder naar boven.",
    "h": "Denk aan hoe je iemand een hand geeft. En denk aan de richting van de service: van onder naar …?",
    "t": "plaat",
    "o": [
     [
      "servef",
      "Onderhands, van onder naar boven"
     ],
     [
      "smashf",
      "Bovenhands, keihard"
     ],
     [
      "voet",
      "Met je voet"
     ]
    ]
   },
   {
    "q": "Je serveert pas als de ander klaar is.",
    "why": "Je wacht altijd tot de ander klaar staat.",
    "h": "Stel dat jij de shuttle krijgt terwijl je nog niet klaar staat. Is dat eerlijk?",
    "t": "waar",
    "s": "rally",
    "a": 0
   }
  ]
 },
 {
  "id": "telling-1",
  "t": "Punten tellen",
  "foto": "bord",
  "s": [
   {
    "s": "tel1",
    "z": [
     "Wie de rally wint, krijgt een <strong>punt</strong>.",
     "Tel hardop mee, zo blijft duidelijk wat de stand is en maak je minder fouten met de stand bijhouden!"
    ]
   },
   {
    "s": "telplus",
    "z": [
     "Elke rally komt er één punt bij.",
     "Van 3 naar 4, van 4 naar 5, en zo verder."
    ]
   },
   {
    "s": "tel21",
    "z": [
     "Wij spelen tot <strong>21</strong> punten.",
     "Dat is best veel, dus blijf maar goed meetellen!"
    ]
   }
  ],
  "v": [
   {
    "q": "Jij hebt 3 punten en wint de rally. Hoeveel punten heb je nu?",
    "why": "3 plus 1 is 4.",
    "h": "Tel er steeds één bij op. Tot hoeveel spelen wij ook alweer?",
    "t": "getal",
    "o": [
     [
      null,
      "4"
     ],
     [
      null,
      "3"
     ],
     [
      null,
      "5"
     ]
    ]
   },
   {
    "q": "Tot hoeveel punten spelen wij?",
    "why": "Bij Luck Raeck spelen we tot 21.",
    "h": "Denk terug aan de uitleg. Een set is niet heel kort, maar hij duurt ook geen uren.",
    "t": "getal",
    "o": [
     [
      null,
      "21"
     ],
     [
      null,
      "100"
     ],
     [
      null,
      "5"
     ]
    ]
   },
   {
    "q": "De shuttle valt aan de kant van Blauw op de grond. Wie krijgt nu het punt?",
    "why": "Hij valt bij Blauw op de grond, dus Oranje wint hier de rally.",
    "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt.",
    "t": "punt",
    "s": "smashL",
    "a": 1
   },
   {
    "q": "Wie de rally wint, krijgt een punt.",
    "why": "Klopt! Elke rally levert een punt op.",
    "h": "Tel er steeds één bij op. Tot hoeveel spelen wij ook alweer?",
    "t": "waar",
    "s": "rally",
    "a": 0
   }
  ]
 },
 {
  "id": "fouten-1",
  "t": "Fouten bij het net",
  "foto": "netf",
  "s": [
   {
    "s": "onder",
    "z": [
     "De shuttle moet <strong>over</strong> het net.",
     "Gaat hij <strong>onder</strong> het net door?",
     "Dan is dat dus fout!"
    ],
    "p": "o"
   },
   {
    "s": "netBlauw",
    "z": [
     "Komt de shuttle niet over het <strong>net</strong> en blijft hij in het net hangen?",
     "Dan is dat ook fout."
    ],
    "p": "o"
   },
   {
    "s": "raak",
    "z": [
     "Het net raak je <strong>nooit</strong> aan.",
     "Niet met je racket, niet met je hand en niet met je kleren.",
     "O ja, ook kruip je er niet onderdoor!"
    ],
    "p": "b"
   },
   {
    "s": "lijf",
    "z": [
     "Raakt de shuttle je <strong>lichaam</strong>?",
     "Dan is het ook fout, want je slaat de shuttle alleen met je racket."
    ],
    "p": "o"
   }
  ],
  "v": [
   {
    "q": "Blauw slaat de shuttle in het net. Wie krijgt nu het punt?",
    "why": "In het net is fout. Het punt gaat nu naar Oranje.",
    "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt.",
    "t": "punt",
    "s": "netBlauw",
    "a": 1
   },
   {
    "q": "Blauw slaat de shuttle onder het net door. Wie krijgt nu het punt?",
    "why": "Onder het net door is fout. Het punt gaat nu naar Oranje.",
    "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt.",
    "t": "punt",
    "s": "onder",
    "a": 1
   },
   {
    "q": "Oranje raakt met haar racket het net. Wie krijgt nu het punt?",
    "why": "Het net aanraken is fout. Het punt gaat nu naar Blauw.",
    "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt.",
    "t": "punt",
    "s": "raak",
    "a": 0
   },
   {
    "q": "Oranje slaat de shuttle tegen het lichaam van Blauw. Wie krijgt nu het punt?",
    "why": "De shuttle raakt het lichaam van Blauw, dat is een fout van Blauw, dus een punt voor Oranje.",
    "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt.",
    "t": "punt",
    "s": "lijf",
    "a": 1
   },
   {
    "q": "Je mag onder het net door kruipen om de shuttle te pakken.",
    "why": "Je blijft altijd aan je eigen kant van het net.",
    "h": "Wie deed iets bij het net, of werd geraakt door de shuttle? Die maakte de fout, en de ánder krijgt het punt.",
    "t": "waar",
    "s": "rally",
    "a": 1
   }
  ]
 },
 {
  "id": "let-1",
  "t": "Opnieuw spelen",
  "foto": "letf",
  "s": [
   {
    "s": "buurbaan",
    "z": [
     "Soms gebeurt er iets geks, bijvoorbeeld dat er een shuttle van de <strong>buurbaan</strong> op jullie baan terechtkomt."
    ]
   },
   {
    "s": "letopnieuw",
    "z": [
     "Dan speel je de rally gewoon <strong>opnieuw</strong>.",
     "Niemand krijgt een punt.",
     "Dat heet dan een <strong>let</strong>."
    ]
   }
  ],
  "v": [
   {
    "q": "Er komt een shuttle van een buurbaan op jullie baan, wat doe je?",
    "why": "Er gebeurt iets geks: je speelt de rally opnieuw. Dat is een let.",
    "h": "Kon iemand er iets aan doen? Of gebeurde er iets geks, van buitenaf?",
    "t": "plaat",
    "o": [
     [
      "servef",
      "De rally opnieuw spelen"
     ],
     [
      "weg",
      "Naar huis gaan"
     ],
     [
      "ander",
      "De ander krijgt een punt"
     ]
    ]
   },
   {
    "q": "Bij een let krijgt niemand een punt.",
    "why": "Klopt! De rally wordt gewoon opnieuw gespeeld.",
    "h": "Kon iemand er iets aan doen? Of gebeurde er iets geks, van buitenaf?",
    "t": "waar",
    "s": "rally",
    "a": 0
   },
   {
    "q": "Hoe heet het als je de rally opnieuw speelt?",
    "why": "Opnieuw spelen heet een let.",
    "h": "Niemand krijgt dan een punt. Welk woord roept de scheidsrechter?",
    "t": "tekst",
    "o": [
     [
      null,
      "Let"
     ],
     [
      null,
      "Fout"
     ],
     [
      null,
      "Smash"
     ]
    ]
   }
  ]
 },
 {
  "id": "dubbel-1",
  "t": "Samen met een maatje",
  "foto": "k4",
  "s": [
   {
    "s": "team",
    "z": [
     "Bij <strong>dubbelspel</strong> speel je met z'n tweeën tegen twee anderen.",
     "Jij en je maatje zijn dan een <strong>team</strong>."
    ]
   },
   {
    "s": "breed",
    "z": [
     "Bij dubbelspel is de baan <strong>breder</strong>, zo is er meer ruimte voor vier spelers."
    ]
   },
   {
    "s": "los",
    "z": [
     "Komt de shuttle naar jullie kant?",
     "Dan slaat <strong>één</strong> van jullie hem terug.",
     "Roep \"<strong>los!</strong>\" als jij hem neemt."
    ],
    "p": "b"
   }
  ],
  "v": [
   {
    "q": "Met hoeveel spelers speel je dubbelspel?",
    "why": "Twee teams van twee: samen vier spelers.",
    "h": "Hoeveel teams zijn er, en hoeveel spelers zitten in een team?",
    "t": "plaat",
    "o": [
     [
      "k4",
      "4"
     ],
     [
      "k2",
      "2"
     ],
     [
      "k1",
      "1"
     ]
    ]
   },
   {
    "q": "Bij dubbelspel mogen jij en je maatje de shuttle allebei raken voordat hij teruggaat.",
    "why": "Eén van jullie slaat hem terug. Daarom roep je \"los!\".",
    "h": "Hoeveel teams zijn er, en hoeveel spelers zitten in een team?",
    "t": "waar",
    "s": "rally",
    "a": 1
   },
   {
    "q": "Welke baan is breder?",
    "why": "Dubbelspel heeft een bredere baan.",
    "h": "Bij welk spel staan de meeste spelers op de baan? Die hebben natuurlijk meer ruimte nodig.",
    "t": "tekst",
    "o": [
     [
      null,
      "De baan voor dubbelspel"
     ],
     [
      null,
      "De baan voor enkelspel"
     ]
    ]
   }
  ]
 },
 {
  "id": "eerlijk-1",
  "t": "Netjes spelen",
  "foto": "five",
  "s": [
   {
    "s": "afleiden",
    "z": [
     "Roep niet en zwaai niet als de ander gaat slaan.",
     "De ander <strong>afleiden</strong> is niet eerlijk.",
     "En het is fout."
    ],
    "p": "o"
   },
   {
    "s": "klaarja",
    "z": [
     "Je doet altijd je <strong>best</strong>, en je wacht met serveren tot de ander klaar is."
    ]
   },
   {
    "s": "highfive",
    "z": [
     "Na het spelen geef je elkaar een <strong>high-five</strong> of een <strong>boks</strong>.",
     "Goed gespeeld!"
    ]
   }
  ],
  "v": [
   {
    "q": "Je mag hard roepen als de ander gaat slaan.",
    "why": "De ander afleiden is fout. Dat is niet eerlijk.",
    "h": "Wat is eerlijk? Denk aan hoe jij zou willen dat de ander met jou speelt.",
    "t": "waar",
    "s": "rally",
    "a": 1
   },
   {
    "q": "De ander is nog niet klaar. Wat doe je?",
    "why": "Je wacht tot de ander klaar is.",
    "h": "Wat is eerlijk? Denk aan hoe jij zou willen dat de ander met jou speelt.",
    "t": "plaat",
    "o": [
     [
      "wacht",
      "Wachten"
     ],
     [
      "servef",
      "Toch serveren"
     ],
     [
      "weg",
      "Weglopen"
     ]
    ]
   },
   {
    "q": "Na het spelen geef je elkaar een high-five of een boks.",
    "why": "Zo bedank je elkaar voor het spel.",
    "h": "Wat is eerlijk? Denk aan hoe jij zou willen dat de ander met jou speelt.",
    "t": "waar",
    "s": "rally",
    "a": 0
   }
  ]
 },
 {
  "id": "slagen-1",
  "t": "Onderhands en bovenhands",
  "foto": "smashf",
  "s": [
   {
    "s": "onderhands",
    "z": [
     "Komt de shuttle <strong>laag</strong>?",
     "Dan sla je <strong>onderhands</strong>: je racket is onder de shuttle en je slaat hem omhoog."
    ]
   },
   {
    "s": "bovenhands",
    "z": [
     "Komt de shuttle <strong>hoog</strong>?",
     "Dan sla je <strong>bovenhands</strong>, dat betekent dat je racket boven je hoofd is."
    ]
   },
   {
    "s": "fhbh",
    "z": [
     "Sla je met je <strong>handpalm</strong> naar de shuttle, zoals bij een high five?",
     "Dat heet <strong>forehand</strong> (binnenkant hand beweegt naar voren).",
     "Sla je met de <strong>rug van je hand</strong> naar de shuttle?",
     "Dat heet <strong>backhand</strong> (binnenkant hand beweegt naar achteren)."
    ]
   }
  ],
  "v": [
   {
    "q": "De shuttle komt laag bij jou. Hoe sla je hem terug?",
    "why": "Een lage shuttle sla je onderhands, dus van onder naar boven.",
    "h": "Hoe hoog komt de shuttle: laag of boven je hoofd?",
    "t": "tekst",
    "o": [
     [
      null,
      "Onderhands"
     ],
     [
      null,
      "Bovenhands"
     ],
     [
      null,
      "Met je voet"
     ]
    ]
   },
   {
    "q": "De shuttle komt hoog boven je hoofd. Hoe sla je hem terug?",
    "why": "Een hoge shuttle sla je bovenhands, met je racket boven je hoofd.",
    "h": "Hoe hoog komt de shuttle: laag of boven je hoofd?",
    "t": "tekst",
    "o": [
     [
      null,
      "Bovenhands"
     ],
     [
      null,
      "Onderhands"
     ],
     [
      null,
      "Je laat hem vallen"
     ]
    ]
   },
   {
    "q": "Je slaat met je handpalm naar de shuttle. Dat is een forehand.",
    "why": "Klopt! Handpalm naar de shuttle is forehand. Met de rug van je hand naar de shuttle is backhand.",
    "h": "Kijk eens naar je eigen hand. Er is een slag met je handpalm naar de shuttle, en een slag met de rug van je hand. Welke is welke?",
    "t": "waar",
    "s": "rally",
    "a": 0
   },
   {
    "q": "Kijk goed naar de slag van Blauw met de rode cirkel. Welke slag is dit?",
    "why": "Dit is onderhands: je raakt de shuttle laag, van onder naar boven.",
    "h": "Kijk waar de slag begint, laag of boven het hoofd, en hoe de shuttle vliegt: hoog en ver, zacht en kort, hard en steil, of hard en vlak.",
    "t": "keus2",
    "s": "onderhands",
    "a": 0,
    "o": [
     "Onderhands",
     "Bovenhands"
    ]
   }
  ]
 }
];
export const EXTRA = [
 {
  "t": "punt",
  "s": "smashL",
  "q": "De shuttle valt aan de kant van Blauw op de grond. Wie krijgt nu het punt?",
  "a": 1,
  "why": "Hij valt bij Blauw op de grond, dus Oranje wint hier de rally.",
  "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt."
 },
 {
  "t": "punt",
  "s": "smash",
  "q": "De shuttle valt aan de kant van Oranje op de grond. Wie krijgt er nu een punt?",
  "a": 0,
  "why": "Hij valt bij Oranje op de grond, dus Blauw wint hier de rally.",
  "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt."
 },
 {
  "t": "punt",
  "s": "netBlauw",
  "q": "Blauw slaat de shuttle in het net. Wie krijgt nu het punt?",
  "a": 1,
  "why": "In het net is fout. Het punt gaat nu naar Oranje.",
  "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt."
 },
 {
  "t": "punt",
  "s": "net",
  "q": "Oranje slaat de shuttle in het net. Wie krijgt nu het punt?",
  "a": 0,
  "why": "In het net is fout. Het punt gaat nu naar Blauw.",
  "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt."
 },
 {
  "t": "punt",
  "s": "raakL",
  "q": "Blauw raakt met zijn racket het net. Wie krijgt nu het punt?",
  "a": 1,
  "why": "Het net aanraken is fout. Het punt gaat nu naar Oranje.",
  "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt."
 },
 {
  "t": "punt",
  "s": "raak",
  "q": "Oranje raakt met haar racket het net. Wie krijgt nu het punt?",
  "a": 0,
  "why": "Het net aanraken is fout. Het punt gaat nu naar Blauw.",
  "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt."
 },
 {
  "t": "punt",
  "s": "onder",
  "q": "Blauw slaat de shuttle onder het net door. Wie krijgt nu het punt?",
  "a": 1,
  "why": "Onder het net door is fout. Het punt gaat nu naar Oranje.",
  "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt."
 },
 {
  "t": "punt",
  "s": "uitR",
  "q": "Blauw slaat de shuttle. Hij landt achter de achterste lijn van Oranje. Wie krijgt nu het punt?",
  "a": 1,
  "why": "Buiten de lijn is uit. Wie uit slaat, verliest de rally, dus het punt gaat nu naar Oranje.",
  "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt."
 },
 {
  "t": "punt",
  "s": "uit",
  "q": "Oranje slaat de shuttle. Hij landt achter de achterste lijn van Blauw. Wie krijgt nu het punt?",
  "a": 0,
  "why": "Buiten de lijn is uit. Het punt gaat nu naar Blauw.",
  "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt."
 },
 {
  "t": "punt",
  "s": "lijnR",
  "q": "Blauw slaat de shuttle. Hij landt precies op de achterste lijn van Oranje. Wie krijgt nu het punt?",
  "a": 0,
  "why": "Op de lijn is in! De shuttle valt bij Oranje, dus Blauw wint.",
  "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt."
 },
 {
  "t": "punt",
  "s": "lijf",
  "q": "Oranje slaat de shuttle tegen het lichaam van Blauw. Wie krijgt nu het punt?",
  "a": 1,
  "why": "De shuttle raakt het lichaam van Blauw, dat is een fout van Blauw, dus een punt voor Oranje.",
  "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt."
 },
 {
  "t": "punt",
  "s": "lijfR",
  "q": "Blauw slaat de shuttle tegen het lichaam van Oranje. Wie krijgt nu het punt?",
  "a": 0,
  "why": "De shuttle raakt het lichaam van Oranje, dat is een fout van Oranje, dus een punt voor Blauw.",
  "h": "Kijk goed: bij wie viel de shuttle op de grond, of wie deed iets wat niet mag? Dan krijgt de ánder het punt."
 }
];

/* Welk beeld hoort bij welke waar/niet waar-vraag. jij = labels "Jij" en "De ander"; tot = hier stopt het beeld even en begint het opnieuw (zonder tot: een doorlopende scène).
   Het beeld laat de situatie zien, niet het antwoord. */
const BEELD = {
  "Een shuttle die buiten de lijnen valt, is uit.": { s: 'uit' },
  "Een shuttle op de lijn is uit.": { s: 'lijnR' },
  "Je serveert pas als de ander klaar is.": { s: 'service', jij: 1 },
  "Wie de rally wint, krijgt een punt.": { s: 'smash' },
  "Je mag onder het net door kruipen om de shuttle te pakken.": { s: 'grond', jij: 1 },
  "Bij een let krijgt niemand een punt.": { s: 'buurbaan', tot: 4.6 },
  "Bij dubbelspel mogen jij en je maatje de shuttle allebei raken voordat hij teruggaat.": { s: 'dubbel', jij: 1 },
  "Je mag hard roepen als de ander gaat slaan.": { s: 'afleiden', jij: 1, tot: 2.75 },
  "Na het spelen geef je elkaar een high-five of een boks.": { s: 'naspel', jij: 1 },
  "Je slaat met je handpalm naar de shuttle. Dat is een forehand.": { s: 'fh', jij: 1 }
};
for (const l of LESSEN) for (const v of l.v) if (v.t === 'waar' && BEELD[v.q]) Object.assign(v, BEELD[v.q]);
