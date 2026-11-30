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
//  prijs: null → "Prijs op aanvraag"
//  soort: 'motor' of 'boot' → teksten zeggen "deze motor" / "deze boot" i.p.v. "deze auto"
//  Ontbreekt een foto, dan toont de site automatisch een getekende auto.
//
//  voorbeeld: true → alleen zichtbaar tijdens "npm run dev", nooit op de live site.
// ─────────────────────────────────────────────────────────────

const lijst = [
  {
    slug: 'volkswagen-golf-7-gti-2016',
    merk: 'Volkswagen',
    model: 'Golf 7 GTI 2.0 TSI',
    bouwjaar: 2016,
    km: 225343,
    brandstof: 'Benzine',
    transmissie: 'Handgeschakeld (6)',
    vermogen: 220,
    kleur: 'Lichtbruin / beige',
    apk: '1 februari 2027',
    prijs: 10745,
    fotos: ['/images/volkswagen-golf-7-gti-2016/01.jpg', '/images/volkswagen-golf-7-gti-2016/02.jpg', '/images/volkswagen-golf-7-gti-2016/03.jpg', '/images/volkswagen-golf-7-gti-2016/04.jpg', '/images/volkswagen-golf-7-gti-2016/05.jpg', '/images/volkswagen-golf-7-gti-2016/06.jpg', '/images/volkswagen-golf-7-gti-2016/07.jpg', '/images/volkswagen-golf-7-gti-2016/08.jpg', '/images/volkswagen-golf-7-gti-2016/09.jpg', '/images/volkswagen-golf-7-gti-2016/10.jpg', '/images/volkswagen-golf-7-gti-2016/11.jpg', '/images/volkswagen-golf-7-gti-2016/12.jpg', '/images/volkswagen-golf-7-gti-2016/13.jpg', '/images/volkswagen-golf-7-gti-2016/14.jpg'],
    ondertitel: '220 pk · 19-inch R-velgen · dealer onderhouden',
    omschrijving:
      'Waanzinnig dikke Volkswagen Golf 7 2.0 TSI GTI uit 2016, in een unieke en chique lichtbruin/beige tint die deze GTI een onderscheidende uitstraling geeft.\n\nDeze 5-deurs Golf is volledig dealer onderhouden, de originele onderhoudsboekjes zijn aanwezig. Hij staat op strakke 19-inch R-velgen met 4 gloednieuwe banden. Met 162 kW (220 pk) en opties als Apple CarPlay, ACC en stoelverwarming is dit een GTI voor de echte liefhebber.\n\nBij aflevering: volle tank, nieuwe APK, complete detailing- en poetsbeurt en alle onderhoudsdocumentatie. Inruil en export zijn mogelijk.',
    opties: [
      '19-inch originele R-velgen met 4 nieuwe banden',
      'Apple CarPlay & Android Auto',
      'Adaptive Cruise Control (ACC)',
      'Stoelverwarming',
      'Climate control',
      'GTI-styling interieur en exterieur',
      'Volledig dealer onderhouden',
    ],
    uitgelicht: true,
  },
  {
    slug: 'tesla-model-y-performance-2024',
    merk: 'Tesla',
    model: 'Model Y Performance',
    bouwjaar: 2024,
    kmOpAanvraag: true,
    brandstof: 'Elektrisch',
    transmissie: 'Automaat',
    kleur: 'Zwart',
    prijs: 39745,
    fotos: ['/images/tesla-model-y-2024/01.jpg', '/images/tesla-model-y-2024/02.jpg', '/images/tesla-model-y-2024/03.jpg', '/images/tesla-model-y-2024/04.jpg', '/images/tesla-model-y-2024/05.jpg', '/images/tesla-model-y-2024/06.jpg', '/images/tesla-model-y-2024/07.jpg', '/images/tesla-model-y-2024/08.jpg', '/images/tesla-model-y-2024/09.jpg', '/images/tesla-model-y-2024/11.jpg', '/images/tesla-model-y-2024/12.jpg', '/images/tesla-model-y-2024/13.jpg', '/images/tesla-model-y-2024/14.jpg', '/images/tesla-model-y-2024/15.jpg', '/images/tesla-model-y-2024/16.jpg', '/images/tesla-model-y-2024/17.jpg', '/images/tesla-model-y-2024/18.jpg', '/images/tesla-model-y-2024/19.jpg', '/images/tesla-model-y-2024/20.jpg', '/images/tesla-model-y-2024/23.jpg'],
    ondertitel: 'Dual Motor AWD · Enhanced Autopilot · 21-inch Überturbine',
    omschrijving:
      'Tesla Model Y Performance uit 2024 in het zwart: de sportieve topuitvoering van de Model Y. Met Dual Motor vierwielaandrijving, verlaagd onderstel, Performance-remmen en 21-inch Überturbine-velgen combineert deze elektrische SUV indrukwekkende prestaties met veel ruimte en dagelijks comfort.\n\nDeze auto heeft het Enhanced Autopilot-pakket, met uitgebreidere rijhulpfuncties dan de standaard Autopilot. Een waardevolle optie die vooral lange ritten een stuk aangenamer maakt.\n\nInclusief laadkabels. Op zoek naar winterbanden? Een passende winterwielset staat ook in onze voorraad. Kilometerstand en verdere details op aanvraag. Neem contact op voor een bezichtiging of proefrit in Zaandam.',
    opties: [
      'Enhanced Autopilot',
      'Dual Motor vierwielaandrijving',
      '21-inch Überturbine-velgen',
      'Performance-remsysteem en verlaagd onderstel',
      'Panoramisch glazen dak',
      'Stoelverwarming voor en achter, stuurverwarming',
      'Warmtepomp',
      'Premium audiosysteem',
      'Elektrisch bedienbare achterklep',
      'Laadkabels aanwezig',
    ],
  },
  {
    slug: 'tesla-model-y-long-range-2023-a',
    merk: 'Tesla',
    model: 'Model Y Long Range',
    bouwjaar: 2023,
    km: 67500,
    kmCa: true,
    brandstof: 'Elektrisch',
    transmissie: 'Automaat',
    kleur: 'Zwart',
    prijs: null,
    opBestelling: true,
    fotos: ['/images/tesla-model-y-long-range-2023-a/01.jpg', '/images/tesla-model-y-long-range-2023-a/02.jpg', '/images/tesla-model-y-long-range-2023-a/03.jpg', '/images/tesla-model-y-long-range-2023-a/04.jpg', '/images/tesla-model-y-long-range-2023-a/05.jpg', '/images/tesla-model-y-long-range-2023-a/06.jpg', '/images/tesla-model-y-long-range-2023-a/07.jpg', '/images/tesla-model-y-long-range-2023-a/08.jpg', '/images/tesla-model-y-long-range-2023-a/09.jpg', '/images/tesla-model-y-long-range-2023-a/10.jpg', '/images/tesla-model-y-long-range-2023-a/11.jpg', '/images/tesla-model-y-long-range-2023-a/12.jpg', '/images/tesla-model-y-long-range-2023-a/13.jpg', '/images/tesla-model-y-long-range-2023-a/14.jpg', '/images/tesla-model-y-long-range-2023-a/15.jpg', '/images/tesla-model-y-long-range-2023-a/16.jpg', '/images/tesla-model-y-long-range-2023-a/17.jpg', '/images/tesla-model-y-long-range-2023-a/18.jpg', '/images/tesla-model-y-long-range-2023-a/19.jpg', '/images/tesla-model-y-long-range-2023-a/20.jpg', '/images/tesla-model-y-long-range-2023-a/21.jpg', '/images/tesla-model-y-long-range-2023-a/22.jpg'],
    ondertitel: 'Import · op bestelling · Dual Motor AWD',
    omschrijving:
      'Tesla Model Y Long Range Dual Motor uit 2023 in het zwart, met zwart interieur. Een ruime en efficiënte elektrische SUV met vierwielaandrijving en een grote actieradius: ideaal voor gezin, woon-werkverkeer en lange ritten.\n\nDeze auto is een importauto die wij op bestelling voor je inkopen en naar Nederland halen. Wij regelen het transport, de keuring en de Nederlandse kentekenregistratie, zodat je hem rijklaar ontvangt.\n\nDe kilometerstand is de stand op het moment van fotograferen en kan bij levering iets hoger liggen. Prijs, levertijd en verdere details op aanvraag. Neem contact op of stuur ons een appje.',
    opties: [
      'Long Range Dual Motor (AWD)',
      'Autopilot',
      'Full Self-Driving computer 3 (HW3)',
      'Panoramisch glazen dak',
      'Verwarmde voor- en achterstoelen',
      'Elektrisch verstelbare voorstoelen',
      '15-inch touchscreen',
      'Achteruitrijcamera',
      'Draadloos laden telefoon',
      'Elektrische achterklep',
      '19-inch lichtmetalen velgen',
      'Laadkabel',
    ],
  },
  {
    slug: 'tesla-model-y-long-range-2023-b',
    merk: 'Tesla',
    model: 'Model Y Long Range',
    bouwjaar: 2023,
    km: 86900,
    kmCa: true,
    brandstof: 'Elektrisch',
    transmissie: 'Automaat',
    kleur: 'Zwart',
    prijs: null,
    opBestelling: true,
    fotos: ['/images/tesla-model-y-long-range-2023-b/01.jpg', '/images/tesla-model-y-long-range-2023-b/02.jpg', '/images/tesla-model-y-long-range-2023-b/03.jpg', '/images/tesla-model-y-long-range-2023-b/04.jpg', '/images/tesla-model-y-long-range-2023-b/05.jpg', '/images/tesla-model-y-long-range-2023-b/06.jpg', '/images/tesla-model-y-long-range-2023-b/07.jpg', '/images/tesla-model-y-long-range-2023-b/08.jpg', '/images/tesla-model-y-long-range-2023-b/09.jpg', '/images/tesla-model-y-long-range-2023-b/10.jpg', '/images/tesla-model-y-long-range-2023-b/11.jpg', '/images/tesla-model-y-long-range-2023-b/12.jpg', '/images/tesla-model-y-long-range-2023-b/13.jpg', '/images/tesla-model-y-long-range-2023-b/14.jpg', '/images/tesla-model-y-long-range-2023-b/15.jpg', '/images/tesla-model-y-long-range-2023-b/16.jpg', '/images/tesla-model-y-long-range-2023-b/17.jpg', '/images/tesla-model-y-long-range-2023-b/18.jpg', '/images/tesla-model-y-long-range-2023-b/19.jpg', '/images/tesla-model-y-long-range-2023-b/20.jpg', '/images/tesla-model-y-long-range-2023-b/21.jpg', '/images/tesla-model-y-long-range-2023-b/22.jpg'],
    ondertitel: 'Import · op bestelling · Dual Motor AWD',
    omschrijving:
      'Tesla Model Y Long Range Dual Motor uit 2023 in het zwart, met zwart interieur. Een ruime en efficiënte elektrische SUV met vierwielaandrijving en een grote actieradius: ideaal voor gezin, woon-werkverkeer en lange ritten.\n\nDeze auto is een importauto die wij op bestelling voor je inkopen en naar Nederland halen. Wij regelen het transport, de keuring en de Nederlandse kentekenregistratie, zodat je hem rijklaar ontvangt.\n\nDe kilometerstand is de stand op het moment van fotograferen en kan bij levering iets hoger liggen. Prijs, levertijd en verdere details op aanvraag. Neem contact op of stuur ons een appje.',
    opties: [
      'Long Range Dual Motor (AWD)',
      'Autopilot',
      'Full Self-Driving computer 3 (HW3)',
      'Panoramisch glazen dak',
      'Verwarmde voor- en achterstoelen',
      'Elektrisch verstelbare voorstoelen',
      '15-inch touchscreen',
      'Achteruitrijcamera',
      'Draadloos laden telefoon',
      'Elektrische achterklep',
      '19-inch velgen met aerocaps',
      'Laadkabel',
    ],
  },
  {
    slug: 'tesla-model-y-winterwielset-19-inch',
    soort: 'set',
    merk: 'Tesla Model Y',
    model: 'Winterwielset 19 inch',
    prijs: 1450,
    fotos: ['/images/tesla-model-y-winterwielset/01.jpg', '/images/tesla-model-y-winterwielset/02.jpg', '/images/tesla-model-y-winterwielset/03.jpg'],
    ondertitel: 'Autec-velgen met Continental WinterContact 255/45 R19',
    omschrijving:
      'Complete winterwielset voor de Tesla Model Y: vier zwarte 19-inch Autec-velgen met Continental WinterContact winterbanden in de maat 255/45 R19 (XL, met sneeuwvlok-keurmerk).\n\nDirect klaar om te monteren, zodat je de winter veilig en zorgeloos doorkomt. Ophalen in Zaandam; neem contact op voor de profieldiepte of een afspraak.',
    opties: [
      '4 velgen met banden',
      '19-inch Autec-velgen, zwart',
      'Continental WinterContact winterbanden',
      'Maat 255/45 R19 XL',
      'Sneeuwvlok-keurmerk (3PMSF)',
      'Geschikt voor Tesla Model Y',
    ],
  },
  {
    slug: 'ktm-790-duke-2019',
    soort: 'motor',
    merk: 'KTM',
    model: '790 Duke',
    bouwjaar: 2019,
    km: 2123,
    brandstof: 'Benzine',
    transmissie: 'Handgeschakeld + Quickshifter+',
    vermogen: 105,
    kleur: 'Zwart / grijs / oranje',
    prijs: 8745,
    fotos: ['/images/ktm-790-duke-2019/01.jpg', '/images/ktm-790-duke-2019/02.jpg', '/images/ktm-790-duke-2019/03.jpg', '/images/ktm-790-duke-2019/04.jpg', '/images/ktm-790-duke-2019/05.jpg', '/images/ktm-790-duke-2019/06.jpg', '/images/ktm-790-duke-2019/07.jpg', '/images/ktm-790-duke-2019/08.jpg', '/images/ktm-790-duke-2019/09.jpg', '/images/ktm-790-duke-2019/10.jpg', '/images/ktm-790-duke-2019/11.jpg'],
    ondertitel: '1e eigenaar · 2.123 km · Akrapovič',
    omschrijving:
      'KTM 790 Duke in absolute nieuwstaat, in de sportieve zwart/grijs/oranje kleurstelling met originele MotoProWorks-stickerset (Diamond Gloss) en op Nederlands kenteken.\n\nAfkomstig van de eerste eigenaar (eind 2019), aantoonbaar slechts ca. 2.123 km gereden. Altijd verwarmd binnen gestald, uitsluitend op Euro 98 gereden. Eerste onderhoud bij 1.000 km uitgevoerd bij een officiële KTM-dealer; originele aankoopfactuur en onderhoudshistorie aanwezig.\n\nGeleverd met originele KTM-map, alle boekjes, twee sleutels, KTM Key Card en mobiliteitskaart, een volle tank Euro 98 en een complete detailing- en poetsbeurt.',
    opties: [
      'Akrapovič-uitlaat',
      'Volledig KTM Powerparts-pakket',
      'WP-vering en stuurdemper',
      'Track Pack: Track-modus, Launch Control, Anti-Wheelie',
      'Quickshifter+',
      'ABS en Motorcycle Traction Control',
      'Rijmodi: Track, Sport, Street en Rain',
      'Duopassagier met voetsteunen',
    ],
  },
  {
    slug: 'lago-amore-595-tender-2021',
    soort: 'boot',
    merk: 'Lago Amore',
    model: '595 Tender',
    bouwjaar: 2021,
    brandstof: 'Benzine',
    vermogen: 30,
    prijs: 21945,
    fotos: ['/images/lago-amore-595-tender-2021/01.jpg', '/images/lago-amore-595-tender-2021/02.jpg', '/images/lago-amore-595-tender-2021/03.jpg', '/images/lago-amore-595-tender-2021/04.jpg', '/images/lago-amore-595-tender-2021/05.jpg', '/images/lago-amore-595-tender-2021/06.jpg', '/images/lago-amore-595-tender-2021/07.jpg', '/images/lago-amore-595-tender-2021/08.jpg', '/images/lago-amore-595-tender-2021/09.jpg', '/images/lago-amore-595-tender-2021/10.jpg', '/images/lago-amore-595-tender-2021/11.jpg', '/images/lago-amore-595-tender-2021/12.jpg'],
    ondertitel: 'Suzuki 30 pk · vaarbewijsvrij · tot 8 personen',
    omschrijving:
      'Prachtige en luxe uitgevoerde Lago Amore 595 Tender uit 2021, voorzien van een Suzuki 30 pk buitenboordmotor. Deze moderne tender combineert een stijlvolle, sportieve uitstraling met een ruime en comfortabele indeling, en biedt plaats aan maximaal 8 personen. Ideaal voor vaartochten door de grachten, over de meren of een ontspannen dag op het water met familie en vrienden.\n\nMotor en onderhoud: de buitenboordmotor is recent onderhouden en voorzien van nieuwe olie. Ook zijn diverse onderdelen van de boot vernieuwd, waaronder het zeil. De onderhouds- en aankoopfacturen zijn aanwezig en ter inzage. Dankzij de beschermende coating is het oppervlak beter beschermd en gemakkelijker schoon te houden.\n\nComfort en vaarplezier: de moderne stuurconsole maakt zowel staand als zittend varen mogelijk, en met het Bluetooth-audiosysteem geniet u onderweg van uw eigen muziek. Het ruime zonnedek en het zwemplateau met zwemtrap maken de boot perfect voor een dag zwemmen en varen.\n\nInruil en financiering zijn bespreekbaar, export is mogelijk. Bezichtiging op afspraak in Zaandam.',
    opties: [
      'Suzuki 30 pk buitenboordmotor, recent onderhouden',
      'Vaarbewijsvrij bij een maximumsnelheid van 20 km/u',
      'Geschikt voor maximaal 8 personen',
      'Luxe stuurconsole met digitaal display',
      'Staand én zittend varen',
      'Bluetooth-multimediasysteem met geïntegreerde luidsprekers',
      'USB-aansluiting, muziek via Apple en Android',
      'Comfortabele zitkussens',
      'Ruim zonnedek',
      'Zwemplateau met zwemtrap',
      'Recent vernieuwd cabrio-/afdekzeil',
      'Beschermende coating',
      'Onderhouds- en aankoopfacturen aanwezig',
    ],
  },

  // ── Verkocht ──
  { slug: 'verkocht-volvo-xc90-2016', merk: 'Volvo', model: 'XC90', bouwjaar: 2016, verkocht: true, fotos: ['/images/verkocht-volvo-xc90-2016/01.jpg'] },
  { slug: 'verkocht-ford-transit-custom-2015', merk: 'Ford', model: 'Transit Custom', bouwjaar: 2015, verkocht: true, fotos: ['/images/verkocht-ford-transit-custom-2015/02.jpg'] },
  { slug: 'verkocht-peugeot-308-sw-2017', merk: 'Peugeot', model: '308 SW', bouwjaar: 2017, verkocht: true, fotos: ['/images/verkocht-peugeot-308-sw-2017/01.jpg'] },
  { slug: 'verkocht-honda-civic-2013', merk: 'Honda', model: 'Civic', bouwjaar: 2013, verkocht: true, fotos: ['/images/verkocht-honda-civic-2013/01.jpg'] },
  { slug: 'verkocht-hyundai-i10-2011-zwart', merk: 'Hyundai', model: 'i10', bouwjaar: 2011, verkocht: true, fotos: ['/images/verkocht-hyundai-i10-2011-zwart/01.jpg'] },
  { slug: 'verkocht-hyundai-i10-2011', merk: 'Hyundai', model: 'i10', bouwjaar: 2011, verkocht: true, fotos: ['/images/verkocht-hyundai-i10-2011/01.jpg'] },
];

const toonVoorbeelden = process.env.NODE_ENV !== 'production';

export const autos = lijst.filter((a) => toonVoorbeelden || !a.voorbeeld);
export const teKoop = sorteerUitgelicht(autos.filter((a) => !a.verkocht));
export const verkocht = autos.filter((a) => a.verkocht);

function sorteerUitgelicht(l) {
  return [...l].sort((a, b) => Number(!!b.uitgelicht) - Number(!!a.uitgelicht));
}
