import Link from 'next/link';
import Hero from '@/components/Hero';
import Kruis from '@/components/Kruis';
import Aanbod from '@/components/Aanbod';
import Diensten from '@/components/Diensten';
import Garantiepakketten from '@/components/Garantiepakketten';
import Waarom from '@/components/Waarom';
import Verkocht from '@/components/Verkocht';
import InruilSnel from '@/components/InruilSnel';
import ContactCTA from '@/components/ContactCTA';
import Vragen from '@/components/Vragen';
import Reviews from '@/components/Reviews';
import { algemeneVragen } from '@/data/vragen';
import Stripes from '@/components/Stripes';
import { IconArrow } from '@/components/icons';
import { teKoop, verkocht } from '@/data/autos';
import Blokken from '@/components/Blokken';

export default function Home() {
  return (
    <>
      <Hero slides={teKoop.filter((a) => a.soort !== 'set')} />
      <Kruis items={['Voorraad', 'Import op maat', 'Inruil', 'Eerlijke prijzen', 'Mazel Automotives']} />

      <section id="aanbod" className="met-blokken aanbod wrap" aria-labelledby="aanbod-kop">
        <Blokken className="zacht spiegel" />
        <div className="schaduwwoord" aria-hidden="true">
          Voorraad
        </div>
        <div className="sectie-kop" data-reveal>
          <div>
            <p className="eyebrow">
              <Stripes className="eyebrow-stripes" />
              Nu te koop
            </p>
            <h2 id="aanbod-kop" className="kop h2">
              Uit onze voorraad
            </h2>
          </div>
          {teKoop.length > 0 && (
            <Link href="/voorraad/" className="link-pijl">
              Hele voorraad <IconArrow />
            </Link>
          )}
        </div>
        <Aanbod autos={teKoop} filters={false} max={5} roteer />
      </section>

      <Diensten />
      <Garantiepakketten />
      <Waarom />
      <Reviews />
      {verkocht.length > 0 && <Verkocht autos={verkocht} />}
      <InruilSnel />
      <Vragen vragen={algemeneVragen} titel="Goed om" rood="te weten." />
      <ContactCTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: algemeneVragen.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
          }),
        }}
      />
    </>
  );
}
