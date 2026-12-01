import Stripes from './Stripes';
import Magneet from './Magneet';
import Scramble from './Scramble';
import { IconChat, IconMail } from './icons';
import { site, whatsappLink } from '@/data/site';
import Blokken from './Blokken';

export default function ContactCTA() {
  return (
    <section id="contact" className="met-blokken cta wrap" aria-labelledby="cta-kop">
      <Blokken className="zacht" />
      <div className="cta-gloed" aria-hidden="true" />
      <p className="eyebrow" data-reveal>
        <Stripes className="eyebrow-stripes" />
        Contact
      </p>
      <h2 id="cta-kop" className="kop cta-kop" data-reveal>
        Klaar voor je
        <br />
        volgende auto?
      </h2>
      <Scramble as="a" href={site.telefoonLink} tekst={site.telefoon} className="kop cta-nummer" data-reveal />
      <div className="knoppen" data-reveal>
        <Magneet>
          <a href={whatsappLink('Hoi Mazel Automotives! ')} className="knop knop-rood knop-groot" target="_blank" rel="noopener">
            <IconChat /> App via WhatsApp
          </a>
        </Magneet>
        <Magneet>
          <a href={`mailto:${site.email}`} className="knop knop-glas knop-groot">
            <IconMail /> {site.email}
          </a>
        </Magneet>
      </div>
    </section>
  );
}
