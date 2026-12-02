import Link from 'next/link';
import Blokken from '@/components/Blokken';
import Hero from '@/components/Hero';
import ZoekBalk from '@/components/ZoekBalk';
import Voordelen from '@/components/Voordelen';
import HomeAanbod from '@/components/HomeAanbod';
import HomeVerhaal from '@/components/HomeVerhaal';
import Verkocht from '@/components/Verkocht';
import InruilSnel from '@/components/InruilSnel';
import ContactCTA from '@/components/ContactCTA';
import Vragen from '@/components/Vragen';
import Reviews from '@/components/Reviews';
import { algemeneVragen } from '@/data/vragen';
import { IconArrow } from '@/components/icons';
import { teKoop, verkocht } from '@/data/autos';
export const metadata = { title: 'Occasions met karakter. Persoonlijk geregeld in Zaandam', description: 'Ontdek het aanbod van Mazel Automotives in Zaandam. Persoonlijk contact, occasions, import op bestelling en inruil. Plan een bezichtiging aan de Zijtocht 1.' };
export default function Home() {
  const autos = teKoop.filter((a) => !a.soort);
  const extras = teKoop.filter((a) => a.soort);
  return <>
    <Hero slides={autos} />
    <ZoekBalk autos={autos} />
    <Voordelen />
    <section id="aanbod" className="home-aanbod met-blokken wrap" aria-labelledby="aanbod-kop"><Blokken className="zacht spiegel" />
      <div className="sectie-kop"><h2 id="aanbod-kop" className="kop h2">Vind jouw volgende auto.</h2><Link href="/voorraad/?categorie=auto" className="link-pijl">Bekijk alle auto’s <IconArrow /></Link></div>
      <p className="home-sectie-intro">Van sportief rijden tot elektrisch onderweg. Bekijk wat direct beschikbaar is of ontdek onze importauto’s op bestelling.</p>
      <HomeAanbod autos={autos} />
    </section>
    <HomeVerhaal />
    <Reviews />
    <InruilSnel />
    <section className="home-garantie wrap" aria-labelledby="home-garantie-kop"><div><p className="home-eyebrow">Ook de aflevering goed geregeld</p><h2 id="home-garantie-kop" className="kop">Kies het pakket dat bij je past.</h2><p>Bekijk de inhoud en voorwaarden van onze Brons-, Zilver- en Goud-pakketten. Samen bespreken we de mogelijkheden voor jouw auto.</p></div><Link href="/garantie/" className="knop knop-rand">Bekijk de garantiepakketten <IconArrow /></Link></section>
    {extras.length > 0 && <section className="home-extra met-blokken wrap" aria-labelledby="extra-kop"><Blokken className="zacht" /><div className="sectie-kop"><div><p className="home-eyebrow">Meer bij Mazel</p><h2 id="extra-kop" className="kop h2">Ook voor je vrije tijd.</h2></div></div><p className="home-sectie-intro">Naast auto’s vind je bij ons ook motoren, boten en accessoires. Elk met een eigen verhaal en uitgebreide informatie.</p><HomeAanbod autos={extras} extra /></section>}
    {verkocht.length > 0 && <Verkocht autos={verkocht} />}
    <Vragen vragen={algemeneVragen} />
    <ContactCTA />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: algemeneVragen.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }) }} />
  </>;
}
