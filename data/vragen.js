import { site } from './site';
import { garantieVanaf } from './garantie';

// Algemene vragen op de homepage (ook als FAQPage voor Google en AI-zoekmachines).
export const algemeneVragen = [
  [
    'Waar zit Mazel Automotives?',
    `${site.naam} zit aan ${site.adres.straat}, ${site.adres.postcodePlaats}. We zijn open van maandag tot en met vrijdag van 09:00 tot 17:00. In het weekend ben je welkom op afspraak.`,
  ],
  [
    'Kan ik een auto bekijken of een proefrit maken?',
    `Ja. Maak een afspraak via ${site.telefoon} (bellen of WhatsApp), dan staat de auto voor je klaar in Zaandam.`,
  ],
  [
    'Kan ik mijn huidige auto inruilen of verkopen?',
    'Ja. Vul je kenteken in op de inruilpagina of stuur foto’s via WhatsApp. Wij beoordelen de auto en doen je een vrijblijvend bod op basis van de handelswaarde.',
  ],
  [
    'Kunnen jullie een auto voor mij importeren?',
    'Ja. Geef je wensen door, dan zoeken wij de auto voor je. Wij regelen transport, keuring en de tenaamstelling op jouw naam, zodat jij de eerste eigenaar in Nederland bent.',
  ],
  [
    'Bieden jullie garantie?',
    `Ja. Bij auto’s vanaf € ${garantieVanaf.toLocaleString('nl-NL')} kies je een garantiepakket: Brons (3 maanden, € 495), Zilver (6 maanden, € 745) of Goud (12 maanden, € 1.145) garantie op motor en versnellingsbak, inclusief een poets- of detailingbehandeling.`,
  ],
  [
    'Leveren jullie de auto ook thuis af?',
    'Ja. Na bezichtiging en betaling kunnen we de auto bij je thuis afleveren. Zelf ophalen in Zaandam kan natuurlijk ook.',
  ],
  [
    'Hoe neem ik contact op?',
    `Bel of app ${site.telefoon} of mail naar ${site.email}. We reageren zo snel mogelijk.`,
  ],
];
