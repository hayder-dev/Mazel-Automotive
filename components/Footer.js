import Link from 'next/link';
import Logo from './Logo';
import BigWord from './BigWord';
import { site, whatsappLink, routeLink } from '@/data/site';
import CookieLink from './CookieLink';
import Blokken from './Blokken';

export default function Footer() {
  const { adres, openingstijden, kvk } = site;
  return (
    <footer className="met-blokken footer">
      <Blokken className="zacht" />
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-kol">
            <Logo />
            <p className="footer-slogan">Voorraad, import en inruil op één plek.</p>
          </div>
          <div className="footer-kol">
            <h3>Menu</h3>
            <Link href="/voorraad/">Voorraad</Link>
            <Link href="/import/">Import</Link>
            <Link href="/inruilen/">Inruilen</Link>
            <Link href="/garantie/">Garantie</Link>
            <Link href="/over-ons/">Over ons</Link>
            <Link href="/contact/">Contact</Link>
          </div>
          <div className="footer-kol">
            <h3>Contact</h3>
            <a href={site.telefoonLink}>{site.telefoon}</a>
            <a href={whatsappLink()} target="_blank" rel="noopener">
              WhatsApp
            </a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          {(adres.straat || openingstijden.length > 0) && (
            <div className="footer-kol">
              {adres.straat && (
                <>
                  <h3>Adres</h3>
                  <span>{adres.straat}</span>
                  <span>{adres.postcodePlaats}</span>
                  <a href={routeLink()} target="_blank" rel="noopener">
                    Route plannen →
                  </a>
                </>
              )}
              {openingstijden.length > 0 && (
                <>
                  <h3 className={adres.straat ? 'met-ruimte' : ''}>Openingstijden</h3>
                  {openingstijden.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </>
              )}
            </div>
          )}
        </div>
        <BigWord />
        <div className="footer-onder">
          <span>
            © {new Date().getFullYear()} {site.naam}
            {site.bedrijf ? ` · handelsnaam van ${site.bedrijf}` : ''}
            {kvk ? ` · KvK ${kvk}` : ''}
          </span>
          <span className="footer-juridisch">
            <Link href="/privacy/">Privacy &amp; cookies</Link>
            <CookieLink className="footer-cookie" />
          </span>
        </div>
      </div>
    </footer>
  );
}
