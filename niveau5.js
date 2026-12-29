/* Niveau 5: teksten en vragen, door Jos goedgekeurd op 26 december 2026 (s = scène, z = zinnen, p = wie krijgt het punt) */
export const NAAM = "Het hele reglement";
export const LESSEN = [
 {
  "id": "spel-5",
  "t": "Zelf een partij spelen",
  "foto": "partijf",
  "s": [
   {
    "s": "voorbereid",
    "z": [
     "Voor je begint, ga je eerst even <strong>inspelen</strong>.",
     "Dan doe je de <strong>toss</strong> en spreek je af tot hoeveel je speelt."
    ]
   },
   {
    "s": "roepstand",
    "z": [
     "Tijdens de partij roept de <strong>serveerder</strong> voor elke service hardop de stand.",
     "Ieder roept of de shuttles aan de <strong>eigen kant</strong> van het net in of uit zijn."
    ]
   },
   {
    "s": "uitslag5",
    "z": [
     "Na afloop geef je elkaar een <strong>boks</strong> of een <strong>high-five</strong>, en geef je de <strong>uitslag</strong> door aan de trainer, bijvoorbeeld <strong>21 – 18, 19 – 21, 21 – 15</strong>.",
     "Wie twee sets won, heeft de partij gewonnen."
    ]
   }
  ],
  "v": [
   {
    "q": "Wie roept de stand voor elke service?",
    "why": "De serveerder roept voor elke service hardop de stand.",
    "t": "mc",
    "o": [
     "De serveerder",
     "De ontvanger",
     "Niemand"
    ],
    "s": "startstil",
    "h": "Wie kan het best zien wat er aan zijn kant gebeurt? En hoe tel je sets bij elkaar op?"
   },
   {
    "q": "De uitslag is 21 – 18, 19 – 21, 21 – 15 voor Tim. Wie heeft de partij gewonnen?",
    "why": "Tim won twee van de drie sets.",
    "t": "mc",
    "o": [
     "Tim",
     "Fleur",
     "Niemand, het is gelijk"
    ],
    "s": "driegames",
    "h": "Wie kan het best zien wat er aan zijn kant gebeurt? En hoe tel je sets bij elkaar op?"
   },
   {
    "q": "Voordat de partij begint, speel je eerst even in.",
    "why": "Inspelen hoort erbij. Zo word je warm en wen je aan de shuttle.",
    "t": "waar",
    "a": 0,
    "s": "rally",
    "jij": 1,
    "h": "Behalve bij de warming-up, hoe zorg je ervoor dat je spieren warm worden, en dat je aan de shuttle went?"
   },
   {
    "q": "De shuttle landt vlak bij de lijn aan jouw kant. Wie roept in of uit?",
    "why": "Ieder roept of de shuttles aan de eigen kant in of uit zijn.",
    "t": "mc",
    "o": [
     "Jij",
     "De ander",
     "Het publiek"
    ],
    "s": "lijnJ",
    "jij": 1,
    "h": "Wie kan het best zien wat er aan zijn kant gebeurt? En hoe tel je sets bij elkaar op?"
   }
  ]
 },
 {
  "id": "lijnen-5",
  "t": "Baan en net",
  "foto": "netf5",
  "s": [
   {
    "s": "nethoogte",
    "z": [
     "Het net hangt bij de palen op <strong>1,55 m</strong> en in het midden op <strong>1,524 m</strong>.",
     "De palen staan altijd op de zijlijnen van de dubbelbaan, ook bij enkelspel."
    ]
   },
   {
    "s": "maten",
    "z": [
     "De baan is <strong>13,40 m</strong> lang.",
     "Voor dubbelspel is hij <strong>6,10 m</strong> breed en voor enkelspel <strong>5,18 m</strong>.",
     "De lijnen horen bij het vak dat ze begrenzen."
    ]
   }
  ],
  "v": [
   {
    "q": "Waar is het net het laagst?",
    "why": "In het midden hangt het net op 1,524 m, en bij de palen op 1,55 m.",
    "t": "mc",
    "o": [
     "In het midden",
     "Bij de palen",
     "Overal even hoog"
    ],
    "s": "netkaal",
    "h": "Denk terug aan de plaatjes van het net en de baan in de les."
   },
   {
    "q": "Bij enkelspel staan de netpalen op de enkelspellijnen.",
    "why": "De palen staan altijd op de zijlijnen van de dubbelbaan.",
    "t": "waar",
    "a": 1,
    "s": "rally",
    "h": "Denk terug aan de plaatjes van het net en de baan in de les."
   },
   {
    "q": "Welke baan is breder?",
    "why": "Bij dubbelspel is de baan 6,10 m breed, en bij enkelspel 5,18 m.",
    "t": "mc",
    "o": [
     "De dubbelspelbaan, 6,10 m",
     "De enkelspelbaan, 5,18 m",
     "Ze zijn even breed"
    ],
    "s": "baankaal",
    "h": "Denk terug aan de plaatjes van het net en de baan in de les."
   }
  ]
 },
 {
  "id": "service-5",
  "t": "Lastige servicegevallen",
  "foto": "oprandf",
  "s": [
   {
    "s": "svcoprandU",
    "z": [
     "Blijft de shuttle bij de <strong>service</strong> in het net hangen, of op de netrand liggen?",
     "Dan is dat een <strong>fout</strong> van de serveerder."
    ]
   },
   {
    "s": "beidefoutU",
    "z": [
     "Maken serveerder én ontvanger <strong>tegelijk</strong> een fout bij de service?",
     "Dan is het een <strong>let</strong>."
    ]
   },
   {
    "s": "partnerfout",
    "z": [
     "Slaat de <strong>partner van de ontvanger</strong> de service terug?",
     "Dan is dat een fout van het ontvangende team."
    ]
   }
  ],
  "v": [
   {
    "q": "Blauw serveert. De shuttle blijft boven op de netrand liggen. Wat beslis jij?",
    "why": "Blijft de shuttle bij de service in of op het net hangen? Dan is dat een fout.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 0,
    "s": "svcoprand",
    "h": "Wie maakte er een fout? Was dat één speler, of allebei tegelijk?"
   },
   {
    "q": "Blauw zet bij de service een stap, en Oranje staat tegelijk op de lijn. Wat beslis jij?",
    "why": "De serveerder en de ontvanger maken allebei een fout bij de service, dus het is een let.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 2,
    "s": "beidefout",
    "h": "Wie maakte er een fout? Was dat één speler, of allebei tegelijk?"
   },
   {
    "q": "Blauw serveert en de shuttle landt precies op de middenlijn van het goede vak. Wat beslis jij?",
    "why": "De middenlijn hoort bij het vak, dus de service is goed.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 1,
    "s": "svcmid",
    "h": "Hoort de lijn bij het vak, of juist niet?"
   }
  ]
 },
 {
  "id": "telling-5",
  "t": "De nieuwe telling tot 15",
  "foto": "t15f",
  "s": [
   {
    "s": "tot15",
    "z": [
     "Bij Luck Raeck spelen we tot <strong>21</strong>.",
     "Maar de wereldbond BWF heeft besloten: vanaf <strong>4 januari 2027</strong> is de officiële telling tot <strong>15</strong>.",
     "Op toernooien kun je die tegenkomen."
    ]
   },
   {
    "s": "tot15v",
    "z": [
     "Bij de telling tot 15 heb je na <strong>14 – 14</strong> nog 2 punten voorsprong nodig.",
     "Staat het <strong>20 – 20</strong>?",
     "Dan beslist het volgende punt.",
     "Hoger dan 21 kom je dus nooit."
    ]
   },
   {
    "s": "wissel8",
    "z": [
     "Bij de telling tot 15 zijn de pauze en het wisselen in de derde set bij <strong>8</strong> punten, in plaats van bij 11.",
     "Welke telling geldt, wordt <strong>vooraf afgesproken</strong>."
    ]
   }
  ],
  "v": [
   {
    "q": "Je speelt met de telling tot 15. Het staat 15 – 14. Is de set klaar?",
    "why": "Vanaf 14 – 14 moet je 2 punten voorstaan, dus de set gaat door.",
    "t": "mc",
    "o": [
     "Nee, je hebt 2 punten verschil nodig",
     "Ja"
    ],
    "s": "b1514",
    "h": "De telling tot 15 werkt net als die tot 21, maar alles is een stukje lager."
   },
   {
    "q": "Je speelt met de telling tot 15. Het staat 20 – 20. Wat nu?",
    "why": "Staat het 20 – 20? Dan beslist het volgende punt. Wie als eerste 21 heeft, wint.",
    "t": "mc",
    "o": [
     "Het volgende punt beslist",
     "Door tot 30",
     "Gelijkspel"
    ],
    "s": "b2020",
    "h": "De telling tot 15 werkt net als die tot 21, maar alles is een stukje lager."
   },
   {
    "q": "Je speelt met de telling tot 15. Wanneer wissel je in de derde set?",
    "why": "Bij de telling tot 15 wissel je in de derde set bij 8 punten.",
    "t": "mc",
    "o": [
     "Bij 8 punten",
     "Bij 11 punten",
     "Bij 15 punten"
    ],
    "s": "rally",
    "jij": 1,
    "h": "De telling tot 15 werkt net als die tot 21, maar alles is een stukje lager."
   },
   {
    "t": "stand",
    "sys": 15,
    "q": "",
    "why": "",
    "h": "Wie de rally wint, krijgt het punt én serveert. Bij een even score is dat van rechts en bij oneven van links. De serveerder noemt eerst zijn eigen punten. Bij een let verandert er niets. Bij de telling tot 15 is de set klaar bij 15 met 2 punten verschil, en uiterlijk bij 21."
   }
  ]
 },
 {
  "id": "fouten-5",
  "t": "Lastige foutgevallen",
  "foto": "paalf",
  "s": [
   {
    "s": "nterug",
    "z": [
     "Raakt de shuttle het net of de paal en valt hij <strong>terug</strong> aan de kant van wie sloeg?",
     "Dan is hij niet over het net gegaan, dus dat is <strong>fout</strong>."
    ]
   },
   {
    "s": "ondernet",
    "z": [
     "Je kunt de ander ook <strong>onder</strong> het net door hinderen.",
     "Kom je met je voet of racket onder het net door en stoor je de ander?",
     "Dan is dat fout."
    ],
    "p": "b"
   },
   {
    "s": "doorofover",
    "z": [
     "Zwaaien over het net mag alleen als je de shuttle aan je <strong>eigen kant</strong> raakte.",
     "Dat is het verschil tussen doorzwaaien en over het net slaan."
    ]
   }
  ],
  "v": [
   {
    "q": "Blauw slaat de shuttle tegen de netpaal. Hij valt terug aan de kant van Blauw. Wat beslis jij?",
    "why": "De shuttle ging niet over het net, dus dit is een fout van Blauw.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 0,
    "s": "paal",
    "h": "Ging de shuttle echt over het net? En aan welke kant werd hij geraakt?"
   },
   {
    "q": "Oranje schuift met een voet onder het net door en hindert Blauw. Wat beslis jij?",
    "why": "De tegenstander onder het net door hinderen mag niet, dus dit is een fout van Oranje.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 0,
    "s": "ondernet",
    "h": "Mag je de ander hinderen, ook als je de shuttle niet raakt?"
   },
   {
    "q": "Blauw raakt de shuttle aan de kant van Oranje, boven het net. Wat beslis jij?",
    "why": "Je mag de shuttle alleen aan je eigen kant raken, dus dit is een fout van Blauw.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 0,
    "s": "overnet",
    "h": "Ging de shuttle echt over het net? En aan welke kant werd hij geraakt?"
   }
  ]
 },
 {
  "id": "let-5",
  "t": "Let voor gevorderden",
  "foto": "letf5",
  "s": [
   {
    "s": "rallyoprandU",
    "z": [
     "Blijft de shuttle <strong>na de terugslag van de service</strong> boven op het net liggen of erin hangen?",
     "Dan is het een <strong>let</strong>.",
     "Maar gebeurt het bij de service zelf, dan is het een fout!"
    ]
   },
   {
    "s": "letmeer",
    "z": [
     "Het is ook een let als iemand midden in de rally de baan op loopt, of als <strong>niemand</strong> kon zien waar de shuttle landde."
    ]
   }
  ],
  "v": [
   {
    "q": "Midden in de rally blijft de shuttle boven op de netrand liggen. Wat beslis jij?",
    "why": "Dit gebeurt na de terugslag van de service, dus het is een let.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 2,
    "s": "rallyoprand",
    "h": "Gebeurde het bij de service zelf, of later in de rally?"
   },
   {
    "q": "Een coach loopt midden in de rally de baan op. Wat beslis jij?",
    "why": "Iemand verstoort het spel, dus het is een let.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 2,
    "s": "coachloopt",
    "h": "Kon iemand er iets aan doen? Of gebeurde er iets geks, van buitenaf?"
   },
   {
    "q": "Blauw en Oranje konden allebei niet zien waar de shuttle landde. Wat beslis jij?",
    "why": "Niemand weet waar de shuttle landde, dus het is een let.",
    "t": "ref",
    "o": [
     "Fout",
     "Geen fout",
     "Let"
    ],
    "a": 2,
    "s": "nietgezien",
    "h": "Niemand weet het zeker. Is het dan eerlijk om iemand een punt te geven?"
   }
  ]
 },
 {
  "id": "dubbel-5a",
  "t": "Wisselen van vak",
  "foto": "wisself",
  "s": [
   {
    "s": "dubwint",
    "z": [
     "Winnen jullie een punt terwijl jullie <strong>serveren</strong>?",
     "Dan wisselt de serveerder van vak met zijn partner, en serveert <strong>dezelfde speler</strong> opnieuw."
    ]
   },
   {
    "s": "dubneemt",
    "z": [
     "Het team dat <strong>ontvangt</strong>, wisselt <strong>nooit</strong> van vak.",
     "Wint het ontvangende team de rally?",
     "Dan gaan zij serveren, en niemand wisselt.",
     "Wie in het juiste vak staat voor de nieuwe score, serveert."
    ]
   }
  ],
  "v": [
   {
    "t": "dub",
    "q": "",
    "why": "",
    "h": "Wie won de rally? Was dat het team dat serveerde, of het team dat ontving? Denk eraan, alleen de serveerder van een serverend team dat wint, wisselt van vak."
   },
   {
    "t": "dub",
    "q": "",
    "why": "",
    "h": "Wie won de rally? Was dat het team dat serveerde, of het team dat ontving? Denk eraan, alleen de serveerder van een serverend team dat wint, wisselt van vak."
   },
   {
    "t": "dub",
    "q": "",
    "why": "",
    "h": "Wie won de rally? Was dat het team dat serveerde, of het team dat ontving? Denk eraan, alleen de serveerder van een serverend team dat wint, wisselt van vak."
   },
   {
    "q": "Het ontvangende team wisselt van vak na elk punt.",
    "why": "Ontvangers wisselen nooit van vak.",
    "t": "waar",
    "a": 1,
    "s": "dubbel",
    "h": "Wie wisselt er van vak? Is dat het team dat serveert, of het team dat ontvangt? En wanneer?"
   }
  ]
 },
 {
  "id": "dubbel-5b",
  "t": "Fout in de opstelling",
  "foto": "verkf",
  "s": [
   {
    "s": "verkeerd",
    "z": [
     "Serveert iemand uit het <strong>verkeerde vak</strong>, of buiten de beurt?",
     "Of ontvangt de verkeerde speler?",
     "Dat noemen we dan een <strong>opstellingsfout</strong>."
    ]
   },
   {
    "s": "goedzetten",
    "z": [
     "Je verbetert het zodra de shuttle niet meer in het spel is.",
     "De <strong>stand blijft gewoon staan</strong>.",
     "En niemand ontvangt twee services achter elkaar, behalve na zo'n verbetering."
    ]
   }
  ],
  "v": [
   {
    "q": "Na de rally merken jullie dat iemand uit het verkeerde vak serveerde. Wat doe je?",
    "why": "Je verbetert de opstelling, en de stand blijft gewoon staan.",
    "t": "mc",
    "o": [
     "Opstelling goedzetten, stand blijft staan",
     "Terug naar 0 – 0",
     "De rally telt dubbel"
    ],
    "s": "verkeerdV",
    "jij": 1,
    "h": "Wat ging er eigenlijk mis? Waren dat de punten, of waar iemand stond?"
   },
   {
    "q": "Bij een opstellingsfout gaat de stand terug naar het begin van de set.",
    "why": "De stand blijft gewoon staan.",
    "t": "waar",
    "a": 1,
    "s": "b75",
    "h": "Wat ging er eigenlijk mis? Waren dat de punten, of waar iemand stond?"
   },
   {
    "t": "dub",
    "q": "",
    "why": "",
    "h": "Wie won de rally? Was dat het team dat serveerde, of het team dat ontving? Denk eraan, alleen de serveerder van een serverend team dat wint, wisselt van vak."
   }
  ]
 },
 {
  "id": "eerlijk-5",
  "t": "Wangedrag",
  "foto": "berispf",
  "s": [
   {
    "s": "wangedrag",
    "z": [
     "Sommige dingen mogen echt niet.",
     "Dat zijn <strong>expres vertragen</strong>, de shuttle <strong>kapotmaken</strong>, <strong>niet je best doen</strong>, en <strong>schelden</strong> of ander onsportief gedrag."
    ]
   },
   {
    "s": "straf",
    "z": [
     "Gebeurt het toch?",
     "Dan krijg je eerst een <strong>waarschuwing</strong>.",
     "Gebeurt het daarna nog een keer?",
     "Dan krijgt de ander een <strong>punt</strong>."
    ]
   },
   {
    "s": "standruzie",
    "z": [
     "Ben je het niet eens met de ander?",
     "Loop dan rustig samen de stand na, of vraag de trainer."
    ]
   }
  ],
  "v": [
   {
    "q": "Een speler maakt expres de shuttle kapot. Mag dat?",
    "why": "De shuttle expres kapotmaken is verboden.",
    "t": "mc",
    "o": [
     "Nee, dat is wangedrag",
     "Ja, als de shuttle oud is"
    ],
    "s": "kapot",
    "h": "Straffen worden stap voor stap zwaarder. En hoe los je het netjes op als je het niet eens bent?"
   },
   {
    "q": "Wat krijg je meestal als eerste bij onsportief gedrag?",
    "why": "Je krijgt eerst een waarschuwing. Gebeurt het daarna nog een keer? Dan krijgt de ander een punt.",
    "t": "mc",
    "o": [
     "Een waarschuwing",
     "Meteen een verloren partij",
     "Een extra set"
    ],
    "s": "berisp",
    "h": "Straffen worden stap voor stap zwaarder. En hoe los je het netjes op als je het niet eens bent?"
   },
   {
    "q": "Je denkt dat de ander de stand verkeerd telt. Wat doe je?",
    "why": "Je blijft rustig en loopt samen de stand na, of je haalt de trainer erbij.",
    "t": "mc",
    "o": [
     "Rustig samen de stand nalopen of de trainer vragen",
     "Boos weglopen",
     "Zelf een andere stand roepen"
    ],
    "s": "standruzie",
    "jij": 1,
    "h": "Straffen worden stap voor stap zwaarder. En hoe los je het netjes op als je het niet eens bent?"
   }
  ]
 },
 {
  "id": "slagen-5",
  "t": "Welke slag kies je?",
  "foto": "kiesf",
  "s": [
   {
    "s": "smash",
    "z": [
     "Komt de shuttle <strong>hoog bij jou</strong> en sta je goed?",
     "Dan is een <strong>smash</strong> je kans om te scoren."
    ],
    "p": "b"
   },
   {
    "s": "druk",
    "z": [
     "Sta je <strong>onder druk</strong>, diep achterin?",
     "Speel dan een <strong>lob</strong> of <strong>clear</strong>, hoog en ver.",
     "Zo win je tijd."
    ]
   },
   {
    "s": "langkort",
    "z": [
     "Staat de ander <strong>achterin</strong>?",
     "Speel dan kort met een <strong>drop</strong>.",
     "Staat hij <strong>vooraan</strong>?",
     "Speel hem dan voorbij met een lob of clear."
    ]
   }
  ],
  "v": [
   {
    "q": "De shuttle komt hoog bij jou en je staat goed. Wat kies je?",
    "why": "De shuttle komt hoog en dichtbij, dus dit is je kans voor een smash.",
    "t": "mc",
    "o": [
     "Een smash",
     "Een netdrop",
     "Een korte service"
    ],
    "s": "hoogvoor",
    "jij": 1,
    "h": "Moet je nu verdedigen, of kun je juist aanvallen?"
   },
   {
    "q": "Je staat diep achterin en bent te laat. Wat kies je?",
    "why": "Met een slag die hoog en ver gaat, heb je tijd om terug te komen.",
    "t": "mc",
    "o": [
     "Een lob of clear, hoog en ver",
     "Een smash",
     "Een drive"
    ],
    "s": "drukV",
    "jij": 1,
    "h": "Waar staat de ander? En hoe hoog komt de shuttle bij jou?"
   },
   {
    "q": "De ander staat vlak bij het net. Wat kies je?",
    "why": "Speel de shuttle over hem heen, naar achteren.",
    "t": "mc",
    "o": [
     "Een lob of clear naar achteren",
     "Een netdrop",
     "Een drop"
    ],
    "s": "voornet",
    "jij": 1,
    "h": "Waar staat de ander? En hoe hoog komt de shuttle bij jou?"
   },
   {
    "t": "slagmix",
    "q": "Kijk goed naar de slag van Blauw met de rode cirkel. Welke slag is dit?",
    "why": "",
    "h": "Kijk waar de slag begint, laag of boven het hoofd, en hoe de shuttle vliegt: hoog en ver, zacht en kort, hard en steil, of hard en vlak."
   }
  ]
 }
];
