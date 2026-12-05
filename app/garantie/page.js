import PaginaKop from '@/components/PaginaKop';
import Garantiepakketten from '@/components/Garantiepakketten';
import ContactCTA from '@/components/ContactCTA';
import Vragen from '@/components/Vragen';
import { extraDiensten, behandelingen, vergelijking, dekking, werkwijze, vragen, pakketten } from '@/data/garantie';
import { site } from '@/data/site';
import Blokken from '@/components/Blokken';

export const metadata = {
  title: 'Garantiepakketten Brons, Zilver en Goud',
  description:
    'Tot 12 maanden garantie op motor en versnellingsbak bij je occasion van Mazel Automotives in Zaandam. Brons € 495, Zilver € 745, Goud € 1.145, inclusief poets- of detailingbehandeling.',
};

function SectieKop({ titel, id }) {
  return (
    <div className="sectie-kop" data-reveal>
      <h2 id={id} className="kop h2">
        {titel}
      </h2>
    </div>
  );
}

const Cel = ({ v }) => (v === true ? <span className="vink" aria-label="Ja">✓</span> : v === false ? <span className="streep" aria-label="Nee">–</span> : v);

export default function GarantiePagina() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        mainEntity: vragen.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
      ...pakketten.map((p) => ({
        '@type': 'Product',
        name: `Garantiepakket ${p.naam}`,
        description: `${p.maanden} maanden garantie op motor en versnellingsbak. ${p.punten.slice(1).join('. ')}.${p.keuze ? ` Plus naar keuze: ${p.keuze.opties.map(([t, o]) => `${t.toLowerCase()} (${o.toLowerCase()})`).join(' of ')}.` : ''}`,
        brand: { '@type': 'Brand', name: site.naam },
        offers: { '@type': 'Offer', price: p.prijs, priceCurrency: 'EUR', availability: 'https://schema.org/InStock', seller: { '@type': 'AutoDealer', name: site.naam } },
      })),
    ],
  };

  return (
    <>
      <PaginaKop
        eyebrow="Garantie"
        titel="Garantie"
        rood="en aflevering"
        intro="Bij auto’s vanaf € 6.000 kies je een garantiepakket: 3, 6 of 12 maanden garantie op motor en versnellingsbak, met een poets- of detailingbehandeling."
      />
      <Garantiepakketten kop={false} />

      <section className="met-blokken wrap garantie-sectie" aria-labelledby="vergelijk-kop">
        <Blokken className="zacht spiegel" />
        <SectieKop titel="Pakketten vergelijken" id="vergelijk-kop" />
        <div className="tabel-wrap" data-reveal>
          <table className="tabel vergelijk">
            <thead>
              <tr>
                <th scope="col"><span className="sr-only">Onderdeel</span></th>
                {pakketten.map((p) => (
                  <th scope="col" key={p.id} className={`kol-${p.id}`}>
                    {p.naam}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {vergelijking.map(([naam, ...waarden]) => (
                <tr key={naam}>
                  <th scope="row">{naam}</th>
                  {waarden.map((v, i) => (
                    <td key={i}>
                      <Cel v={v} />
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="rij-prijs">
                <th scope="row">Prijs</th>
                {pakketten.map((p) => (
                  <td key={p.id}>€ {p.prijs.toLocaleString('nl-NL')},-</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="met-blokken wrap garantie-sectie" aria-labelledby="behandeling-kop">
        <Blokken className="zacht" />
        <SectieKop titel="Behandelingen" id="behandeling-kop" />
        <div className="behandelingen">
          {behandelingen.map((b, i) => (
            <article key={b.titel} className="behandeling glas" data-reveal style={{ '--d': `${i * 0.08}s` }}>
              <p className="behandeling-pakket">{b.pakket}</p>
              <h3 className="kop">{b.titel}</h3>
              <p>{b.tekst}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="met-blokken wrap garantie-sectie" aria-labelledby="dekking-kop">
        <Blokken className="zacht spiegel" />
        <SectieKop titel="Wat valt onder de garantie" id="dekking-kop" />
        <div className="dekking" data-reveal>
          <div className="dekking-kol glas">
            <h3 className="kop">Wel gedekt</h3>
            <ul className="dekking-lijst wel">
              {dekking.wel.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="dekking-kol glas">
            <h3 className="kop">Niet gedekt</h3>
            <ul className="dekking-lijst niet">
              {dekking.niet.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
        <ol className="uitleg-stappen werkwijze" data-reveal>
          {werkwijze.map(([t, p], i) => (
            <li key={t}>
              <span className="uitleg-nr">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="kop">{t}</h3>
                <p>{p}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="met-blokken wrap extra-diensten" aria-labelledby="extra-kop">
        <Blokken className="zacht" />
        <SectieKop titel="Aflevering en tenaamstelling" id="extra-kop" />
        <ol className="uitleg-stappen extra-lijst">
          {extraDiensten.map((d, i) => (
            <li key={d.titel} data-reveal style={{ '--d': `${i * 0.08}s` }}>
              <span className="uitleg-nr">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="kop">{d.titel}</h3>
                <p>{d.tekst}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <Vragen vragen={vragen} titel="Vragen over garantie" />
      <ContactCTA />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
