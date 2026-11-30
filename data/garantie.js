// Garantiepakketten. prijs: null → "Prijs op aanvraag".
// Alleen bij auto's vanaf deze verkoopprijs (null = prijs op aanvraag telt mee).
export const garantieVanaf = 6000;
export const pakketten = [
  {
    id: 'brons',
    naam: 'Brons',
    maanden: 3,
    prijs: null,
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
    prijs: null,
    punten: ['6 maanden garantie op motor en versnellingsbak'],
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
    prijs: null,
    populair: true,
    punten: [
      '12 maanden garantie op motor en versnellingsbak',
      'Volledige detailing, binnen en buiten',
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
