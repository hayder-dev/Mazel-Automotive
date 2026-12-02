import Loader from './Loader';
import RevealObserver from './RevealObserver';
import Header from './Header';
import Footer from './Footer';
import WhatsAppFloat from './WhatsAppFloat';
import CookieBanner from './CookieBanner';
import { site } from '@/data/site';
export default function SiteShell({ children }) {
  const bedrijf = { '@context': 'https://schema.org', '@type': 'AutoDealer', '@id': `${site.url}/#bedrijf`, name: site.naam, legalName: site.bedrijf, url: site.url, telephone: '+31684491376', email: site.email, address: { '@type': 'PostalAddress', streetAddress: site.adres.straat, postalCode: site.adres.postcodePlaats.slice(0, 7), addressLocality: site.adres.postcodePlaats.slice(8), addressCountry: 'NL' }, openingHours: site.openingstijdenGoogle };
  return <><a href="#inhoud" className="sla-over">Ga direct naar de inhoud</a><Loader /><RevealObserver /><Header /><main id="inhoud">{children}</main><Footer /><WhatsAppFloat /><CookieBanner /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bedrijf) }} /></>;
}
