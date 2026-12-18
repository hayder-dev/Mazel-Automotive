import Link from 'next/link';
import Blokken from './Blokken';

// Kop bovenaan de subpagina's, met kruimelpad.
export default function PaginaKop({ eyebrow, titel, rood, intro, children }) {
  return (
    <section className="pagina-kop">
      <Blokken className="zacht" />
      <div className="wrap pagina-kop-in">
        <nav className="kruimel hero-in" aria-label="Kruimelpad" style={{ '--d': '0s' }}>
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{eyebrow}</span>
        </nav>
        <h1 className="kop pagina-titel">
          <span className="regel"><span style={{ '--d': '0.05s' }}>{titel}</span></span>
          {rood && (
            <span className="regel"><span className="rood" style={{ '--d': '0.15s' }}>{rood}</span></span>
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
