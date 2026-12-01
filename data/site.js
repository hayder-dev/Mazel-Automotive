// ─────────────────────────────────────────────────────────────
//  BEDRIJFSGEGEVENS — pas hier alles aan, de hele site past zich aan.
//  Lege velden ('' of []) worden op de site automatisch verborgen.
// ─────────────────────────────────────────────────────────────

export const site = {
  naam: 'Mazel Automotives', // handelsnaam
  bedrijf: 'Mazel Automotive B.V.', // officiële naam bij de KvK
  url: 'https://mazelautomotive.nl',

  telefoon: '06 84 49 13 76',
  telefoonLink: 'tel:+31684491376',
  whatsappNummer: '31684491376', // zonder + en zonder 0 aan het begin
  email: 'info@mazelautomotive.nl',

  adres: {
    straat: 'Zijtocht 1',
    postcodePlaats: '1507 CD Zaandam',
  },

  // bijv. ['Ma–vr 09:00–18:00', 'Za 10:00–16:00', 'Zo op afspraak']
  openingstijden: ['Ma–vr 09:00–17:00', 'Za–zo op afspraak'],
  // Zelfde tijden in het formaat dat Google begrijpt
  openingstijdenGoogle: ['Mo-Fr 09:00-17:00'],

  kvk: '99538733',
  geo: { lat: 52.4276577, lng: 4.8104653 },
  kaartUrl: 'https://www.google.com/maps/place/Zijtocht+1,+1507+CD+Zaandam',

  // Beoordelingen (werk deze af en toe bij)
  beoordelingen: [
    { naam: 'Marktplaats', url: 'https://www.marktplaats.nl/u/mazel-automotives/17781105/', score: '4,9', aantal: 19 },
    { naam: 'Google', url: 'https://share.google/XdUk9YWARxzXlAr1U', score: '4,4', aantal: 7 },
  ],
};

export function whatsappLink(tekst) {
  const basis = `https://wa.me/${site.whatsappNummer}`;
  return tekst ? `${basis}?text=${encodeURIComponent(tekst)}` : basis;
}

export function routeLink() {
  const q = `${site.adres.straat} ${site.adres.postcodePlaats}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}
