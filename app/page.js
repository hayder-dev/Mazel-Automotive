import Link from 'next/link';
import Hero from '@/components/Hero';
import ZoekBalk from '@/components/ZoekBalk';
import Voordelen from '@/components/Voordelen';
import Aanbod from '@/components/Aanbod';
import Garantiepakketten from '@/components/Garantiepakketten';
import Verkocht from '@/components/Verkocht';
import InruilSnel from '@/components/InruilSnel';
import ContactCTA from '@/components/ContactCTA';
import Vragen from '@/components/Vragen';
import Reviews from '@/components/Reviews';
import { algemeneVragen } from '@/data/vragen';
import { IconArrow } from '@/components/icons';
import { teKoop, verkocht } from '@/data/autos';
import Blokken from '@/components/Blokken';

export default function Home() {
  return (
    <>
      <Hero slides={teKoop.filter((a) => a.soort !== 'set')} />
      <ZoekBalk autos={teKoop} />
      <Voordelen />

      <section id="aanbod" className="met-blokken aanbod wrap" aria-labelledby="aanbod-kop">
        <Blokken className="zacht spiegel" />
        <div className="sectie-kop" data-reveal>
          <h2 id="aanbod-kop" className="kop h2">
            Nu te koop
          </h2>
          {teKoop.length > 0 && (
            <Link href="/voorraad/" className="link-pijl">
              Bekijk de hele voorraad <IconArrow />
            </Link>
          )}
        </div>
        <Aanbod autos={teKoop} filters={false} max={5} roteer />
      </section>

      <InruilSnel />
      <Garantiepakketten />
      <Reviews />
      {verkocht.length > 0 && <Verkocht autos={verkocht} />}
      <Vragen vragen={algemeneVragen} />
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
