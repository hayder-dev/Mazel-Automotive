import Link from 'next/link';
import { IconSchild, IconWissel, IconWereld, IconTruck } from './icons';

const VOORDELEN = [
  { icoon: IconSchild, titel: 'Tot 12 maanden garantie', tekst: 'Garantiepakketten bij auto’s vanaf € 6.000', href: '/garantie/' },
  { icoon: IconWissel, titel: 'Inruil mogelijk', tekst: 'Vrijblijvend bod op je huidige auto', href: '/inruilen/' },
  { icoon: IconWereld, titel: 'Import op aanvraag', tekst: 'Wij zoeken de auto die jij wilt', href: '/import/' },
  { icoon: IconTruck, titel: 'Aflevering aan huis', tekst: 'Na bezichtiging en betaling', href: '/garantie/#extra-kop' },
];

export default function Voordelen() {
  return (
    <section className="wrap voordelen" aria-label="Onze diensten">
      {VOORDELEN.map(({ icoon: Icoon, titel, tekst, href }) => (
        <Link key={titel} href={href} className="voordeel">
          <Icoon />
          <span>
            <strong>{titel}</strong>
            <small>{tekst}</small>
          </span>
        </Link>
      ))}
    </section>
  );
}
