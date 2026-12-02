import Link from 'next/link';
import Foto from './Foto';
import { IconArrow } from './icons';
import { prijs, kmVan } from '@/lib/format';
const soorten = { motor: 'Motor', boot: 'Boot', set: 'Accessoires' };
export default function HomeAanbod({ autos, extra = false }) {
  return <div className={`home-aanbod-grid${extra ? ' home-aanbod-extra' : ''}`}>
    {autos.map((a) => <Link key={a.slug} href={`/voorraad/${a.slug}/`} className="home-autokaart">
      <div className="home-autokaart-foto">
        <Foto src={a.fotos?.[0]} alt={`${a.merk} ${a.model}`} loading="lazy" sizes="(max-width: 620px) 100vw, (max-width: 1100px) 50vw, 25vw" />
        {extra ? <span className="home-status home-status-soort">{soorten[a.soort]}</span> : <span className={`home-status${a.opBestelling ? ' home-status-import' : ''}`}>{a.opBestelling ? 'Import op bestelling' : 'Direct beschikbaar'}</span>}
      </div>
      <div className="home-autokaart-inhoud">
        <p className="home-autokaart-merk">{a.merk}</p>
        <h3 className="kop">{a.model}</h3>
        <p className="home-autokaart-specs">{[a.bouwjaar, kmVan(a), a.brandstof].filter(Boolean).join(' · ') || a.ondertitel}</p>
        {a.bouwjaar && <p className="home-autokaart-sub">{a.ondertitel}</p>}
        <div className="home-autokaart-voet"><strong>{prijs(a.prijs)}</strong><IconArrow /></div>
      </div>
    </Link>)}
  </div>;
}
