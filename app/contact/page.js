import PaginaKop from '@/components/PaginaKop';
import ContactForm from '@/components/ContactForm';
import Scramble from '@/components/Scramble';
import { IconChat, IconMail, IconPhone } from '@/components/icons';
import { site, whatsappLink, routeLink } from '@/data/site';
import Blokken from '@/components/Blokken';

export const metadata = {
  title: 'Contact en route',
  description: 'Neem contact op met Mazel Automotives, Zijtocht 1, 1507 CD Zaandam. Bel of app 06 84 49 13 76 of mail info@mazelautomotive.nl. Ma–vr 09:00–17:00, weekend op afspraak.',
};

export default function ContactPagina() {
  const { adres, openingstijden } = site;
  return (
    <>
      <PaginaKop eyebrow="Contact" titel="Direct contact," rood="zoals het hoort." intro="Bel, app of mail ons. Of laat hieronder een bericht achter, dan reageren we zo snel mogelijk." />
      <section className="met-blokken wrap formulier-sectie">
        <Blokken className="zacht spiegel" />
        <div className="contact-info" data-reveal>
          <Scramble as="a" href={site.telefoonLink} tekst={site.telefoon} className="kop contact-nummer" />
          <div className="contact-tegels">
            <a href={site.telefoonLink} className="contact-tegel glas">
              <IconPhone />
              <span>Bellen</span>
              <strong>{site.telefoon}</strong>
            </a>
            <a href={whatsappLink('Hoi Mazel Automotives! ')} className="contact-tegel glas" target="_blank" rel="noopener">
              <IconChat />
              <span>WhatsApp</span>
              <strong>{site.telefoon}</strong>
            </a>
            <a href={`mailto:${site.email}`} className="contact-tegel glas">
              <IconMail />
              <span>E-mail</span>
              <strong>{site.email}</strong>
            </a>
          </div>
          {(adres.straat || openingstijden.length > 0) && (
            <div className="contact-extra">
              {adres.straat && (
                <div>
                  <h2 className="kop">Adres</h2>
                  <p>
                    {adres.straat}
                    <br />
                    {adres.postcodePlaats}
                  </p>
                  <a className="link-pijl klein" href={routeLink()} target="_blank" rel="noopener">
                    Route plannen →
                  </a>
                </div>
              )}
              {openingstijden.length > 0 && (
                <div>
                  <h2 className="kop">Openingstijden</h2>
                  <p>
                    {openingstijden.map((t) => (
                      <span key={t} className="blok-regel">
                        {t}
                      </span>
                    ))}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
        <div data-reveal style={{ '--d': '0.1s' }}>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
