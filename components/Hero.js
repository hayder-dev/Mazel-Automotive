import Link from 'next/link';
import Blokken from './Blokken';
import Foto from './Foto';
import { IconArrow } from './icons';
import { prijs, titel } from '@/lib/format';
import { whatsappLink } from '@/data/site';

export default function Hero({ slides = [] }) {
  const auto = slides.find((a) => a.uitgelicht) || slides[0];
  return (
    <section className="home-hero met-blokken wrap" aria-labelledby="home-titel">
      <Blokken className="zacht" />
      <div className="home-hero-tekst">
        <p className="home-eyebrow">Mazel Automotives · Zaandam</p>
        <h1 id="home-titel" className="kop">Occasions<br /><span>met karakter.</span></h1>
        <p className="home-hero-belofte">Persoonlijk geregeld.</p>
        <p className="home-hero-intro">Een auto kies je met je gevoel én met een goed verhaal. Bij Mazel nemen we de tijd voor jouw vragen, een bezichtiging en duidelijke afspraken over de aankoop.</p>
        <div className="knoppen">
          <Link className="knop knop-rood" href="#aanbod">Bekijk ons aanbod <IconArrow /></Link>
          <a className="knop knop-rand" href={whatsappLink('Hoi Hayder, ik wil graag een bezichtiging bij Mazel Automotives plannen.')} target="_blank" rel="noopener">Plan een bezichtiging</a>
        </div>
        <p className="home-hero-adres">Zijtocht 1, Zaandam <span>·</span> Bezichtiging op afspraak</p>
      </div>
      {auto && <Link href={`/voorraad/${auto.slug}/`} className="home-hero-beeld" aria-label={`Bekijk de ${titel(auto)}`}>
        <Foto src={auto.fotos?.[0]} alt={`${titel(auto)} uit ons aanbod`} fetchPriority="high" sizes="(max-width: 800px) 100vw, 55vw" />
        <span className="home-hero-label">Uit ons aanbod</span>
        <div className="home-hero-caption"><span><strong>{titel(auto)}</strong><small>{auto.ondertitel}</small></span><b>{prijs(auto.prijs)} <IconArrow /></b></div>
      </Link>}
    </section>
  );
}
