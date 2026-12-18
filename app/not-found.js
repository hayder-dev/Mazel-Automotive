import Link from 'next/link';
import CarOutline from '@/components/CarOutline';
import { IconArrow } from '@/components/icons';
import Blokken from '@/components/Blokken';

export default function NietGevonden() {
  return (
    <section className="met-blokken wrap simpel">
      <Blokken className="zacht" />
      <CarOutline className="simpel-auto teken" />
      <h1 className="kop pagina-titel">
        <span className="regel"><span style={{ '--d': '0.05s' }}>404 · Deze is</span></span>
        <span className="regel"><span className="rood" style={{ '--d': '0.15s' }}>al weggereden.</span></span>
      </h1>
      <p className="intro hero-in" style={{ '--d': '0.3s' }}>
        De pagina die je zoekt bestaat niet (meer). Misschien staat er iets moois in de voorraad?
      </p>
      <div className="knoppen hero-in" style={{ '--d': '0.4s' }}>
        <Link href="/voorraad/" className="knop knop-rood knop-groot">
          Naar de voorraad <IconArrow />
        </Link>
        <Link href="/" className="knop knop-glas knop-groot">
          Naar home
        </Link>
      </div>
    </section>
  );
}
