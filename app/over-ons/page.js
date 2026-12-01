import Link from 'next/link';
import PaginaKop from '@/components/PaginaKop';
import ContactCTA from '@/components/ContactCTA';
import Reviews from '@/components/Reviews';
import Stripes from '@/components/Stripes';
import Blokken from '@/components/Blokken';
import { site } from '@/data/site';
import { IconArrow } from '@/components/icons';

export const metadata = {
  title: 'Over ons',
  description:
    'Mazel Automotives is een autobedrijf in Zaandam, gespecialiseerd in de verkoop, import en inkoop van kwaliteitsoccasions. Persoonlijke service, eerlijk advies en heldere afspraken.',
};

const WAARDEN = [
  ['Eerlijk en helder', 'Een duidelijke prijs, een eerlijke omschrijving en duidelijke foto’s. Je weet precies wat je koopt, ook de minpunten.'],
  ['Zorgvuldig', 'We kopen niet zomaar in. Elke auto bekijken we eerst goed, pas als het klopt komt hij in onze voorraad.'],
  ['Snel en attent', 'We reageren vlot, denken met je mee en komen onze afspraken na. Dat is ook wat klanten het vaakst over ons zeggen.'],
  ['Makkelijk geregeld', 'Inruil, import, tenaamstelling en aflevering aan huis: we regelen het voor je, zonder gedoe.'],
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
        rood="jouw partner in occasions."
        intro="Mazel Automotives is een autobedrijf in Zaandam, gespecialiseerd in de verkoop, import en inkoop van kwaliteitsoccasions."
      />

      <section className="met-blokken wrap over-verhaal" aria-labelledby="verhaal-kop">
        <Blokken className="zacht" />
        <div className="over-raster">
          <div className="over-tekst" data-reveal>
            <p className="eyebrow">
              <Stripes className="eyebrow-stripes" />
              Wie wij zijn
            </p>
            <h2 id="verhaal-kop" className="kop h2">
              Goede occasions,
              <br />
              <span className="rood">eerlijk advies.</span>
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
          </div>
          <aside className="over-feiten glas" data-reveal style={{ '--d': '0.1s' }}>
            <dl>
              <div>
                <dt>Bedrijf</dt>
                <dd>{site.bedrijf}</dd>
              </div>
              <div>
                <dt>Op Marktplaats</dt>
                <dd>Al ruim 14 jaar actief</dd>
              </div>
              <div>
                <dt>Locatie</dt>
                <dd>
                  {site.adres.straat}, {site.adres.postcodePlaats}
                </dd>
              </div>
              <div>
                <dt>Openingstijden</dt>
                <dd>
                  {site.openingstijden.map((t) => (
                    <span key={t} className="blok-regel">
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt>KvK</dt>
                <dd>{site.kvk}</dd>
              </div>
            </dl>
            <Link href="/voorraad/" className="link-pijl">
              Bekijk de voorraad <IconArrow />
            </Link>
          </aside>
        </div>
      </section>

      <section className="met-blokken wrap over-waarden" aria-labelledby="waarden-kop">
        <Blokken className="zacht spiegel" />
        <div className="sectie-kop" data-reveal>
          <div>
            <p className="eyebrow">
              <Stripes className="eyebrow-stripes" />
              Zo werken wij
            </p>
            <h2 id="waarden-kop" className="kop h2">
              Waar je
              <br />
              <span className="rood">op kunt rekenen.</span>
            </h2>
          </div>
        </div>
        <div className="waarden">
          {WAARDEN.map(([t, p], i) => (
            <article key={t} className="waarde glas" data-reveal style={{ '--d': `${i * 0.08}s` }}>
              <span className="waarde-nr">{String(i + 1).padStart(2, '0')}</span>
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
