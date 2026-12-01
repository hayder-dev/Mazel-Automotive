// Garantiepakketten. prijs: null → "Prijs op aanvraag".
// Alleen bij auto's vanaf deze verkoopprijs (null = prijs op aanvraag telt mee).
export const garantieVanaf = 6000;
export const pakketten = [
  {
    id: 'brons',
    naam: 'Brons',
    maanden: 3,
    prijs: 495,
    kort: 'De zekere basis: rijklaar, fris en met drie maanden zekerheid.',
    punten: [
      '3 maanden garantie op motor en versnellingsbak',
      'Opfrisbeurt: binnen en buiten netjes schoongemaakt',
      'Afgeleverd met een halve tank of halve accu',
    ],
  },
  {
    id: 'zilver',
    naam: 'Zilver',
    maanden: 6,
    prijs: 745,
    kort: 'Een half jaar zekerheid en jij kiest waar je auto extra van opknapt.',
    punten: [
      '6 maanden garantie op motor en versnellingsbak',
      'Opfrisbeurt: binnen en buiten netjes schoongemaakt',
      'Afgeleverd met een volle tank of volle accu',
    ],
    keuze: {
      titel: 'Kies je pakket',
      opties: [
        ['Exterieur', '3-staps polijsten van de lak'],
        ['Interieur', 'Dieptereiniging van het interieur'],
      ],
    },
  },
  {
    id: 'goud',
    naam: 'Goud',
    maanden: 12,
    prijs: 1145,
    populair: true,
    kort: 'Een vol jaar zekerheid en een auto die eruitziet als nieuw.',
    punten: [
      '12 maanden garantie op motor en versnellingsbak',
      'Volledige detailing: 3-staps polijsten én dieptereiniging van het interieur',
      'Afgeleverd met een volle tank of volle accu',
    ],
  },
];

export const extraDiensten = [
  {
    titel: 'Aflevering aan huis',
    tekst:
      'Na bezichtiging en betaling kunnen we de auto bij je thuis afleveren. Liever zelf ophalen in Zaandam? Dat kan natuurlijk ook.',
  },
  {
    titel: 'Op jouw naam, eerste eigenaar in Nederland',
    tekst:
      'Bij een importauto regelen wij de tenaamstelling op jouw naam. Zo ben jij de eerste eigenaar in Nederland.',
  },
  {
    titel: 'Jong gebruikt en dealeronderhouden',
    tekst:
      'De meeste auto’s die wij importeren zijn jong gebruikt, komen meestal van de eerste eigenaar en zijn volledig dealeronderhouden.',
  },
];


// Wat er precies in elke behandeling zit (garantiepagina).
export const behandelingen = [
  {
    titel: 'Opfrisbeurt',
    pakket: 'Brons en Zilver',
    tekst: 'De auto wordt met de hand gewassen, inclusief velgen en ramen. Binnen zuigen we de auto volledig, nemen we het dashboard en de kunststof delen af en maken we de ramen streepvrij.',
  },
  {
    titel: '3-staps polijsten',
    pakket: 'Zilver (exterieur) en Goud',
    tekst: 'Eerst maken we de lak grondig schoon en ontvetten we hem. Daarna polijsten we in drie stappen: een voorpolijstbeurt die lichte krassen en swirls wegwerkt, een fijnpolijstbeurt voor diepe glans en tot slot een beschermlaag die de lak langer mooi houdt.',
  },
  {
    titel: 'Dieptereiniging interieur',
    pakket: 'Zilver (interieur) en Goud',
    tekst: 'Stoelen, vloermatten en tapijt worden dieptereinigd met een sproei-extractiemachine, waarbij vuil en vlekken diep uit de stof worden gehaald. Leder wordt gereinigd en gevoed, kunststof gereinigd en beschermd. Geuren worden geneutraliseerd.',
  },
  {
    titel: 'Volledige detailing',
    pakket: 'Goud',
    tekst: 'Alles uit Zilver in één keer: de lak 3-staps gepolijst en beschermd, en het interieur volledig dieptereinigd. Daarbovenop krijgen velgen, deurstijlen en details extra aandacht. De auto rijdt bij ons weg zoals hij hoort.',
  },
];

// Vergelijkingstabel: [omschrijving, brons, zilver, goud]
export const vergelijking = [
  ['Garantie op motor en versnellingsbak', '3 maanden', '6 maanden', '12 maanden'],
  ['Opfrisbeurt binnen en buiten', true, true, true],
  ['3-staps polijsten of dieptereiniging interieur', false, 'Keuze uit één', 'Allebei'],
  ['Volledige detailing', false, false, true],
  ['Brandstof of accu bij aflevering', 'Halve tank of accu', 'Volle tank of accu', 'Volle tank of accu'],
];

export const dekking = {
  wel: [
    'Motor: de inwendige, smerende en bewegende onderdelen, zoals zuigers, krukas, nokkenas, kleppen en oliepomp.',
    'Versnellingsbak: de inwendige onderdelen van handgeschakelde en automatische versnellingsbakken.',
    'Bij elektrische auto\u2019s: de elektromotor en de aandrijving.',
  ],
  niet: [
    'Slijtagedelen, zoals remmen, banden, ruitenwissers, de koppelingsplaat en de 12V-accu.',
    'Regulier onderhoud en vloeistoffen.',
    'Schade door een ongeval, verkeerd gebruik, aanpassingen of achterstallig onderhoud.',
    'Lak, carrosserie, interieur en elektronica buiten motor en versnellingsbak.',
  ],
};

export const werkwijze = [
  ['Neem contact op', 'Merk je iets aan motor of versnellingsbak? Bel of app ons direct, en rijd niet door als de auto dat aangeeft.'],
  ['Wij beoordelen het', 'We bekijken samen wat er aan de hand is en of het onder de garantie valt.'],
  ['Wij regelen de reparatie', 'Valt het onder de garantie? Dan laten we de reparatie uitvoeren, bij ons of na overleg bij een garage bij jou in de buurt.'],
];

export const vragen = [
  ['Wanneer kies ik een garantiepakket?', 'Je kiest het pakket bij de aankoop van je auto. Het gaat in op de dag dat je de auto ophaalt of dat wij hem afleveren.'],
  ['Bij welke auto\u2019s kan ik een pakket kiezen?', `Garantiepakketten zijn beschikbaar bij auto\u2019s vanaf € ${garantieVanaf.toLocaleString('nl-NL')}. Ook voor motoren kun je een pakket kiezen.`],
  ['Wat kost een garantiepakket?', 'Brons kost € 495, Zilver € 745 en Goud € 1.145. Dat bedrag betaal je eenmalig bij aankoop, bovenop de prijs van de auto.'],
  ['Wat is het verschil tussen de pakketten?', 'De pakketten verschillen in de duur van de garantie (3, 6 of 12 maanden) en in de behandeling van de auto: van een opfrisbeurt bij Brons tot volledige detailing bij Goud. Bij Zilver en Goud krijg je de auto met een volle tank of volle accu mee.'],
  ['Geldt de garantie ook voor elektrische auto\u2019s?', 'Ja. Bij een elektrische auto geldt de garantie voor de elektromotor en de aandrijving in plaats van motor en versnellingsbak.'],
  ['Wat moet ik doen om mijn garantie te behouden?', 'Laat de auto onderhouden volgens de voorschriften van de fabrikant en bewaar de facturen. Neem bij een probleem eerst contact met ons op voordat je een reparatie laat uitvoeren.'],
  ['Heb ik zonder pakket ook rechten?', 'Ja. Als particuliere koper heb je altijd je wettelijke rechten: de auto moet doen wat je er redelijkerwijs van mag verwachten. Een garantiepakket komt daar bovenop.'],
];
