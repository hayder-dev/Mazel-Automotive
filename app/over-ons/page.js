import Link from 'next/link';
import PaginaKop from '@/components/PaginaKop';
import ContactCTA from '@/components/ContactCTA';
import Reviews from '@/components/Reviews';
import Blokken from '@/components/Blokken';
import { site } from '@/data/site';
import { IconArrow } from '@/components/icons';

export const metadata = {
  title: 'Over ons',
  description:
    'Mazel Automotives is een autobedrijf in Zaandam, gespecialiseerd in de verkoop, import en inkoop van kwaliteitsoccasions. Persoonlijke service, eerlijk advies en heldere afspraken.',
};

const WAARDEN = [
  ['Eerlijk en duidelijk', 'Elke auto heeft een duidelijke prijs, een eerlijke omschrijving en goede foto’s. Ook minpunten melden we.'],
  ['Zorgvuldig', 'Elke auto controleren we voordat hij in de verkoop gaat.'],
  ['Snel en attent', 'We reageren snel op vragen, denken mee en komen onze afspraken na.'],
  ['Alles op één adres', 'Inruil, import, tenaamstelling en aflevering aan huis regelen we voor je.'],
];

export default function OverOnsPagina() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: `${site.url}/over-ons/`,
    name: `Over ${site.naam}`,
    about: { '@id': `${site.url}/#bedrijf` },
    description: 'Autobedrijf in Zaandam voor de verkoop, import en inkoop van occasions.',
  };

  return (
    <>
      <PaginaKop
        eyebrow="Over ons"
        titel="Over Mazel Automotives"
        rood="occasions in Zaandam"
        intro="Mazel Automotives is een autobedrijf in Zaandam, gespecialiseerd in de verkoop, import en inkoop van kwaliteitsoccasions."
      />

      <section className="met-blokken wrap over-verhaal" aria-labelledby="verhaal-kop">
        <Blokken className="zacht" />
        <div className="over-raster">
          <div className="over-tekst" data-reveal>
            <h2 id="verhaal-kop" className="kop h2">
              Wie wij zijn
            </h2>
            <p>
              Bij Mazel Automotives vind je zorgvuldig geselecteerde occasions: van betaalbare dagelijkse auto’s tot elektrische
              auto’s, motoren en meer. Elke auto wordt duidelijk omschreven, met een heldere prijs en goede foto’s.
            </p>
            <p>
              Naast onze eigen voorraad importeren wij auto’s op maat en kopen wij auto’s in. Ook inruilen is mogelijk: zo maken
              we van je aankoop één overzichtelijke deal.
            </p>
            <p>
              Persoonlijke service, eerlijk advies en heldere afspraken staan bij ons centraal. Je bent welkom aan de{' '}
              {site.adres.straat} in Zaandam, van maandag tot en met vrijdag en in het weekend op afspraak.
            </p>
            <Link href="/voorraad/" className="link-pijl">
              Bekijk de voorraad <IconArrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="met-blokken wrap over-waarden" aria-labelledby="waarden-kop">
        <Blokken className="zacht spiegel" />
        <div className="sectie-kop" data-reveal>
          <h2 id="waarden-kop" className="kop h2">
            Hoe wij werken
          </h2>
        </div>
        <div className="waarden">
          {WAARDEN.map(([t, p], i) => (
            <article key={t} className="waarde glas" data-reveal style={{ '--d': `${i * 0.08}s` }}>
              <h3 className="kop">{t}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
      </section>

      <Reviews />
      <ContactCTA />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
