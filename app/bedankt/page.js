import Link from 'next/link';
import Stripes from '@/components/Stripes';
import { IconArrow } from '@/components/icons';
import { site, whatsappLink } from '@/data/site';
import Blokken from '@/components/Blokken';

export const metadata = { title: 'Bedankt', robots: { index: false } };

export default function Bedankt() {
  return (
    <section className="met-blokken wrap simpel">
      <Blokken className="zacht" />
      <Stripes className="simpel-stripes hero-in" style={{ '--d': '0s' }} />
      <h1 className="kop pagina-titel">
        <span className="regel"><span style={{ '--d': '0.05s' }}>Top, je aanvraag</span></span>
        <span className="regel"><span className="rood" style={{ '--d': '0.15s' }}>is binnen!</span></span>
      </h1>
      <p className="intro hero-in" style={{ '--d': '0.3s' }}>
        We nemen zo snel mogelijk contact met je op. Haast? Bel of app ons op {site.telefoon}.
      </p>
      <div className="knoppen hero-in" style={{ '--d': '0.4s' }}>
        <Link href="/voorraad/" className="knop knop-rood knop-groot">
          Bekijk de voorraad <IconArrow />
        </Link>
        <a href={whatsappLink()} className="knop knop-glas knop-groot" target="_blank" rel="noopener">
          WhatsApp
        </a>
      </div>
    </section>
  );
}
