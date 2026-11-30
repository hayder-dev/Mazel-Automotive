// ─────────────────────────────────────────────────────────────
//  JE AUTO'S
//
//  Auto toevoegen: kopieer een blok { ... } hieronder en pas het aan.
//  Foto's: zet ze in public/images/ (liggend, ± 2000 px breed, .jpg of .webp)
//  bijv. public/images/golf-1.jpg, golf-2.jpg, ...
//  en zet de paden in "fotos": ['/images/golf-1.jpg', '/images/golf-2.jpg']
//
//  verkocht: true   → de auto verhuist naar "Recent verkocht"
//  uitgelicht: true → de auto staat groot bovenaan het aanbod
//
//  De 3 auto's hieronder komen uit je oude project (data/cars.ts).
//  Foto's: public/images/car-1.jpg, car-2.jpg, car-3.jpg. Ontbreekt een foto,
//  dan toont de site automatisch een getekende auto.
//
//  Auto's met voorbeeld: true (de verkochte hieronder) zijn nep-auto's om het
//  ontwerp te laten zien. Ze verschijnen ALLEEN tijdens "npm run dev" en NOOIT
//  op de live site. Zet je eigen verkochte auto's erin en gooi ze weg.
// ─────────────────────────────────────────────────────────────

const lijst = [
  {
    slug: 'audi-rs6-avant',
    merk: 'Audi',
    model: 'RS6 Avant',
    bouwjaar: 2020,
    km: 89214,
    brandstof: 'Benzine',
    transmissie: 'Automaat',
    vermogen: 600,
    kleur: 'Zwart',
    prijs: 64950,
    fotos: ['/images/car-1.jpg'],
    ondertitel: 'Sportief, luxe en direct leverbaar',
    omschrijving: 'Zeer nette Audi RS6 Avant met sportieve uitstraling, krachtige motorisering en een rijke uitvoering.',
    uitgelicht: true,
  },
  {
    slug: 'bmw-x5-m-sport',
    merk: 'BMW',
    model: 'X5 M Sport',
    bouwjaar: 2019,
    km: 112883,
    brandstof: 'Hybride',
    transmissie: 'Automaat',
    vermogen: 394,
    kleur: 'Grijs',
    prijs: 48950,
    fotos: ['/images/car-2.jpg'],
    ondertitel: 'Ruim, sterk en nette uitvoering',
    omschrijving: 'BMW X5 M Sport in nette staat, ruim uitgevoerd en geschikt voor wie comfort en uitstraling wil combineren.',
  },
  {
    slug: 'mercedes-gle',
    merk: 'Mercedes-Benz',
    model: 'GLE',
    bouwjaar: 2021,
    km: 76441,
    brandstof: 'Diesel',
    transmissie: 'Automaat',
    vermogen: 330,
    kleur: 'Zwart',
    prijs: 52950,
    fotos: ['/images/car-3.jpg'],
    ondertitel: 'Comfort en uitstraling in één',
    omschrijving: 'Strakke Mercedes GLE met luxe uitstraling, fijne rijeigenschappen en een sterke uitvoering.',
  },

  // ── Verkocht ──
  { slug: 'voorbeeld-verkocht-1', merk: 'Volkswagen', model: 'Polo GTI', bouwjaar: 2018, km: 71000, verkocht: true, fotos: [], voorbeeld: true },
  { slug: 'voorbeeld-verkocht-2', merk: 'Ford', model: 'Focus ST-Line', bouwjaar: 2019, km: 88000, verkocht: true, fotos: [], voorbeeld: true },
  { slug: 'voorbeeld-verkocht-3', merk: 'Kia', model: 'Ceed 1.0 T-GDi', bouwjaar: 2020, km: 54000, verkocht: true, fotos: [], voorbeeld: true },
  { slug: 'voorbeeld-verkocht-4', merk: 'Opel', model: 'Astra 1.4 Turbo', bouwjaar: 2017, km: 112000, verkocht: true, fotos: [], voorbeeld: true },
  { slug: 'voorbeeld-verkocht-5', merk: 'Renault', model: 'Clio 0.9 TCe', bouwjaar: 2019, km: 63000, verkocht: true, fotos: [], voorbeeld: true },
];

const toonVoorbeelden = process.env.NODE_ENV !== 'production';

export const autos = lijst.filter((a) => toonVoorbeelden || !a.voorbeeld);
export const teKoop = sorteerUitgelicht(autos.filter((a) => !a.verkocht));
export const verkocht = autos.filter((a) => a.verkocht);

function sorteerUitgelicht(l) {
  return [...l].sort((a, b) => Number(!!b.uitgelicht) - Number(!!a.uitgelicht));
}
