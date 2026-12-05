import { IconChat, IconMail, IconPhone, IconPin, IconKlok } from './icons';
import { site, whatsappLink, routeLink } from '@/data/site';
import Blokken from './Blokken';

// Praktische contactinformatie onderaan de pagina's: adres, openingstijden en contact.
export default function ContactCTA() {
  const { adres, openingstijden } = site;
  return (
    <section id="contact" className="met-blokken wrap bezoek" aria-labelledby="bezoek-kop">
      <Blokken className="zacht" />
      <div className="sectie-kop" data-reveal>
        <h2 id="bezoek-kop" className="kop h2">
          Bezoek ons in Zaandam
        </h2>
      </div>
      <div className="bezoek-raster" data-reveal>
        <div className="bezoek-kol glas">
          <IconPin />
          <h3>Adres</h3>
          <p>
            {site.naam}
            <br />
            {adres.straat}
            <br />
            {adres.postcodePlaats}
          </p>
          <a className="link-pijl klein" href={routeLink()} target="_blank" rel="noopener">
            Route plannen →
          </a>
        </div>
        <div className="bezoek-kol glas">
          <IconKlok />
          <h3>Openingstijden</h3>
          <p>
            {openingstijden.map((t) => (
              <span key={t} className="blok-regel">
                {t}
              </span>
            ))}
          </p>
          <p className="bezoek-noot">Bezichtiging of proefrit? Maak even een afspraak, dan staat de auto voor je klaar.</p>
        </div>
        <div className="bezoek-kol glas">
          <IconPhone />
          <h3>Contact</h3>
          <ul className="bezoek-lijst">
            <li>
              <a href={site.telefoonLink}>
                <IconPhone /> {site.telefoon}
              </a>
            </li>
            <li>
              <a href={whatsappLink('Hoi Mazel Automotives! ')} target="_blank" rel="noopener">
                <IconChat /> WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>
                <IconMail /> {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
