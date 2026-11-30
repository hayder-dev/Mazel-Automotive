import Stripes from './Stripes';
import Blokken from './Blokken';

// Grote kop bovenaan de subpagina's (Voorraad, Import, Inruilen, Contact).
export default function PaginaKop({ eyebrow, titel, rood, intro, children }) {
  return (
    <section className="pagina-kop">
      <Blokken className="zacht" />
      <div className="wrap pagina-kop-in">
        <p className="eyebrow hero-in" style={{ '--d': '0s' }}>
          <Stripes className="eyebrow-stripes" />
          {eyebrow}
        </p>
        <h1 className="kop pagina-titel">
          <span className="regel"><span style={{ '--d': '0.05s' }}>{titel}</span></span>
          {rood && (
            <span className="regel"><span className="rood glim" style={{ '--d': '0.15s' }}>{rood}</span></span>
          )}
        </h1>
        {intro && (
          <p className="intro hero-in" style={{ '--d': '0.35s' }}>
            {intro}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
