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
    'Mazel Automotives in Zaandam is opgericht door meneer Mazel: opgeleid als ICT’er in applicatieontwikkeling, cybersecurity en cloud engineering, met een levenslange passie voor auto’s.',
};

const WAARDEN = [
  ['Nauwkeurig', 'Een ICT’er werkt gestructureerd en kijkt naar de details. Zo kopen we auto’s ook in: zorgvuldig, en pas als het klopt.'],
  ['Eerlijk en helder', 'Een duidelijke prijs, een eerlijke omschrijving en duidelijke foto’s. Je weet precies wat je koopt, ook de minpunten.'],
  ['Snel en attent', 'We reageren vlot, denken met je mee en komen onze afspraken na. Dat is ook wat klanten het vaakst over ons zeggen.'],
  ['Digitaal gemak', 'Kenteken invullen, foto’s appen, online een bod aanvragen: we maken het je zo makkelijk mogelijk, zonder gedoe.'],
];

export default function OverOnsPagina() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: `${site.url}/over-ons/`,
    name: `Over ${site.naam}`,
    about: { '@id': `${site.url}/#bedrijf` },
    mainEntity: {
      '@type': 'Person',
      name: 'Mazel',
      honorificPrefix: 'Dhr.',
      jobTitle: 'Oprichter en eigenaar',
      worksFor: { '@id': `${site.url}/#bedrijf` },
      knowsAbout: ['ICT', 'applicatieontwikkeling', 'cybersecurity', 'cloud engineering', 'auto’s', 'auto-import'],
    },
  };

  return (
    <>
      <PaginaKop
        eyebrow="Over ons"
        titel="Over Mazel Automotives"
        rood="met passie gebouwd."
        intro="Mazel Automotives is opgericht door meneer Mazel: een ICT’er met een passie voor auto’s die hij al zijn hele leven heeft."
      />

      <section className="met-blokken wrap over-verhaal" aria-labelledby="verhaal-kop">
        <Blokken className="zacht" />
        <div className="over-raster">
          <div className="over-tekst" data-reveal>
            <p className="eyebrow">
              <Stripes className="eyebrow-stripes" />
              Het verhaal
            </p>
            <h2 id="verhaal-kop" className="kop h2">
              Van code
              <br />
              <span className="rood">naar carrosserie.</span>
            </h2>
            <p>
              Meneer Mazel is opgeleid als ICT’er. Hij begon in de applicatieontwikkeling en specialiseerde zich daarna in cybersecurity
              en cloud engineering. Een wereld van systemen, details en precisie.
            </p>
            <p>
              Maar auto’s waren er altijd. Van jongs af aan had hij er een passie voor: de techniek, het design en het gevoel van
              een goede auto. Met Mazel Automotives brengt hij die twee werelden samen.
            </p>
            <p>
              Wat hij het mooiste vindt? Auto’s zien en beoordelen, de juiste auto inkopen en die bij de juiste klant brengen. En
              vooral: een klant die tevreden wegrijdt.
            </p>
          </div>
          <aside className="over-feiten glas" data-reveal style={{ '--d': '0.1s' }}>
            <dl>
              <div>
                <dt>Oprichter</dt>
                <dd>Meneer Mazel</dd>
              </div>
              <div>
                <dt>Achtergrond</dt>
                <dd>ICT: applicatieontwikkeling, cybersecurity en cloud engineering</dd>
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
              Een ICT’er
              <br />
              <span className="rood">in de autohandel.</span>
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
