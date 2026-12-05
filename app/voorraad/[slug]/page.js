import Link from 'next/link';
import Garantiepakketten from '@/components/Garantiepakketten';
import AfspraakForm from '@/components/AfspraakForm';
import { garantieVanaf } from '@/data/garantie';
import { notFound } from 'next/navigation';
import Gallery from '@/components/Gallery';
import MobileVehicleContact from '@/components/MobileVehicleContact';
import Vergelijk, { VergelijkKnop } from '@/components/Vergelijk';
import CarCard from '@/components/CarCard';
import Stripes from '@/components/Stripes';
import Magneet from '@/components/Magneet';
import { IconArrow, IconChat, IconPhone } from '@/components/icons';
import { teKoop } from '@/data/autos';
import { site, whatsappLink, routeLink } from '@/data/site';
import { kmVan, prijs, specs, titel } from '@/lib/format';
import Blokken from '@/components/Blokken';

export const dynamicParams = false;

export function generateStaticParams() {
  const lijst = teKoop.map((a) => ({ slug: a.slug }));
  // Next.js wil minstens één pagina; zonder voorraad wordt dit een nette 404.
  return lijst.length ? lijst : [{ slug: 'geen-voorraad' }];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const auto = teKoop.find((a) => a.slug === slug);
  if (!auto) return { title: 'Niet gevonden' };
  const eerste = (auto.omschrijving || '').split('\n')[0].split(/(?<=\.)\s/)[0];
  const jaar = auto.bouwjaar ? ` ${auto.bouwjaar}` : '';
  return {
    title: `${titel(auto)}${jaar} te koop · ${prijs(auto.prijs)}`,
    description: `${eerste} ${[specs(auto), prijs(auto.prijs)].filter(Boolean).join(' · ')}. Te koop bij Mazel Automotives in Zaandam.`.slice(0, 300),
    openGraph: auto.fotos?.[0] ? { images: [auto.fotos[0]], type: 'product' } : undefined,
  };
}

export default async function AutoPagina({ params }) {
  const { slug } = await params;
  const auto = teKoop.find((a) => a.slug === slug);
  if (!auto) notFound();

  const soort = auto.soort || 'auto';
  const vergelijkbaar = soort === 'auto';
  const heeftGarantie = (!auto.soort || auto.soort === 'auto' || auto.soort === 'motor') && (auto.prijs == null || auto.prijs >= garantieVanaf);
  const anderen = teKoop.filter((a) => a.slug !== slug).slice(0, 3);
  const appTekst = `Hoi! Ik heb interesse in de ${titel(auto)} (${prijs(auto.prijs)}) op mazelautomotive.nl. Is hij nog beschikbaar? ${site.url}/voorraad/${auto.slug}/`;
  const rijen = [
    ['Bouwjaar', auto.bouwjaar],
    ['Kilometerstand', kmVan(auto)],
    ['Brandstof', auto.brandstof],
    ['Transmissie', auto.transmissie],
    ['Vermogen', auto.vermogen && `${auto.vermogen} pk`],
    ['Kleur', auto.kleur],
    ['APK tot', auto.apk],
  ].filter(([, v]) => v);

  const url = `${site.url}/voorraad/${auto.slug}/`;
  const voertuig = {
    '@type': auto.soort === 'boot' || auto.soort === 'set' ? 'Product' : auto.soort === 'motor' ? 'Motorcycle' : 'Car',
    '@id': `${url}#voertuig`,
    url,
    name: `${titel(auto)}${auto.bouwjaar ? ` ${auto.bouwjaar}` : ''}`,
    description: (auto.omschrijving || '').replace(/^## /gm, '').replace(/^- /gm, '').slice(0, 1000),
    itemCondition: 'https://schema.org/UsedCondition',
    ...(auto.kleur && { color: auto.kleur }),
    ...(auto.transmissie && !auto.soort && { vehicleTransmission: auto.transmissie }),
    brand: { '@type': 'Brand', name: auto.merk },
    model: auto.model,
    ...(auto.bouwjaar && { vehicleModelDate: String(auto.bouwjaar) }),
    ...(auto.km != null && !auto.kmCa && !auto.kmOpAanvraag && { mileageFromOdometer: { '@type': 'QuantitativeValue', value: auto.km, unitCode: 'KMT' } }),
    ...(auto.brandstof && { fuelType: auto.brandstof }),
    ...(auto.fotos?.length && { image: auto.fotos.map((f) => `${site.url}${f}`) }),
    ...(auto.prijs != null && {
      offers: {
        '@type': 'Offer',
        url,
        price: auto.prijs,
        priceCurrency: 'EUR',
        itemCondition: 'https://schema.org/UsedCondition',
        availability: auto.opBestelling ? 'https://schema.org/PreOrder' : 'https://schema.org/InStock',
        seller: { '@id': `${site.url}/#bedrijf` },
      },
    }),
  };
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      voertuig,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Voorraad', item: `${site.url}/voorraad/` },
          { '@type': 'ListItem', position: 3, name: voertuig.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <section className="detail-kop wrap">
        <Link href="/voorraad/" className="terug hero-in" style={{ '--d': '0s' }}>
          ← Terug naar voorraad
        </Link>
        <p className="eyebrow hero-in" style={{ '--d': '0.05s' }}>
          <Stripes className="eyebrow-stripes" />
          {auto.merk}
          {auto.voorbeeld && <span className="badge-voorbeeld statisch">Voorbeeld</span>}
        </p>
        <h1 className="kop detail-titel">
          <span className="regel">
            <span style={{ '--d': '0.1s' }}>{auto.model}</span>
          </span>
        </h1>
        {auto.ondertitel && (
          <p className="intro hero-in" style={{ '--d': '0.3s' }}>
            {auto.ondertitel}
          </p>
        )}
        <div className="detail-mobiel-samenvatting" aria-label="Prijs en kerngegevens">
          <strong className="kop">{prijs(auto.prijs)}</strong>
          <p>{[auto.bouwjaar, kmVan(auto), auto.transmissie].filter(Boolean).join(' · ')}</p>
        </div>
        <div className="detail-acties">
          <span className={`detail-beschikbaar${auto.opBestelling ? ' op-bestelling' : ''}`}>{auto.opBestelling ? 'Op bestelling' : 'Direct leverbaar'}</span>
          {vergelijkbaar && <VergelijkKnop auto={auto} />}
        </div>
        <nav className="detail-snelnav" aria-label="Op deze voertuigpagina">
          <a href="#gegevens">Gegevens</a>
          {auto.omschrijving && <a href="#omschrijving">Beschrijving</a>}
          {!!auto.opties?.length && <a href="#opties">Opties</a>}
          {heeftGarantie && <a href="#garantie">Garantie</a>}
        </nav>
      </section>

      <section className="met-blokken detail wrap">
        <Blokken className="zacht spiegel" />
        <div className="detail-media hero-in" style={{ '--d': '0.25s' }}>
          <Gallery fotos={auto.fotos} titel={titel(auto)} />
        </div>
        <aside className="detail-rechts hero-in" style={{ '--d': '0.35s' }}>
          <div className="detail-kaart glas">
            <span className="prijslabel groot">{prijs(auto.prijs)}</span>
            <dl className="spec-tegels" id="gegevens">
              {rijen.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <Magneet className="vol-breed">
              <a href={whatsappLink(appTekst)} className="knop knop-rood knop-groot knop-vol" target="_blank" rel="noopener">
                <IconChat /> App over deze {soort}
              </a>
            </Magneet>
            <a href={site.telefoonLink} className="knop knop-glas knop-groot knop-vol">
              <IconPhone /> Bel {site.telefoon}
            </a>
            {auto.soort !== 'set' && <AfspraakForm auto={auto.slug} titel={`${titel(auto)}${auto.bouwjaar ? ` (${auto.bouwjaar})` : ''}`} soort={soort} />}
            <Link href="/inruilen/" className="detail-inruil">
              Auto inruilen? Vraag een bod aan <IconArrow />
            </Link>
            <div className="detail-locatie"><strong>Bekijk deze {soort} in Zaandam</strong><span>{site.adres.straat} · {site.adres.postcodePlaats}</span><a href={routeLink()} target="_blank" rel="noopener">Plan je route →</a></div>
          </div>
        </aside>
        <div className="detail-links">
          {auto.omschrijving && (
            <div className="detail-blok" id="omschrijving" data-reveal>
              <h2 className="kop">Over deze {soort}</h2>
              <div className="omschrijving">
                {auto.omschrijving.split('\n\n').map((blok, i) => {
                  if (blok.startsWith('## ')) {
                    const [kop, ...rest] = blok.slice(3).split('\n');
                    return (
                      <div key={i}>
                        <h3 className="omschrijving-kop">{kop}</h3>
                        {rest.length > 0 && <Blok tekst={rest.join('\n')} />}
                      </div>
                    );
                  }
                  return <Blok key={i} tekst={blok} />;
                })}
              </div>
            </div>
          )}
          {auto.opties?.length > 0 && (
            <div className="detail-blok" id="opties" data-reveal>
              <h2 className="kop">Opties</h2>
              <ul className="opties">
                {auto.opties.map((o) => (
                  <li key={o}>
                    <Stripes className="optie-stripes" />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {heeftGarantie && (
            <div className="detail-blok detail-garantie" id="garantie" data-reveal>
              <h2 className="kop">Garantiepakket erbij?</h2>
              <Garantiepakketten auto={auto} kop={false} compact />
              <Link href="/garantie/" className="link-pijl">
                Garantie, aflevering en tenaamstelling <IconArrow />
              </Link>
            </div>
          )}
        </div>

      </section>

      <MobileVehicleContact auto={auto.slug} titel={titel(auto)} appUrl={whatsappLink(appTekst)} afspraak={auto.soort !== 'set'} />
      {vergelijkbaar && <Vergelijk />}

      {anderen.length > 0 && (
        <section className="met-blokken wrap meer" aria-labelledby="meer-kop">
          <Blokken className="zacht" />
          <div className="sectie-kop" data-reveal>
            <h2 id="meer-kop" className="kop h2">
              Meer uit de voorraad
            </h2>
          </div>
          <div className="autogrid" data-reveal>
            {anderen.map((a, i) => (
              <CarCard key={a.slug} auto={a} index={i} />
            ))}
          </div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}

// Een alinea, of een lijstje als alle regels met "- " beginnen.
function Blok({ tekst }) {
  const regels = tekst.split('\n');
  if (regels.every((r) => r.startsWith('- '))) {
    return (
      <ul className="omschrijving-lijst">
        {regels.map((r) => (
          <li key={r}>{r.slice(2)}</li>
        ))}
      </ul>
    );
  }
  return <p>{tekst}</p>;
}

