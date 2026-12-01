import PaginaKop from '@/components/PaginaKop';
import CookieLink from '@/components/CookieLink';
import { site } from '@/data/site';
import Blokken from '@/components/Blokken';

export const metadata = {
  title: 'Privacy- en cookieverklaring',
  description: 'Hoe Mazel Automotives omgaat met je persoonsgegevens en welke cookies deze website gebruikt.',
};

const BIJGEWERKT = '1 december 2026';

export default function PrivacyPagina() {
  const { adres } = site;
  return (
    <>
      <PaginaKop eyebrow="Privacy" titel="Privacy en cookies" rood="helder geregeld." intro="Wij gaan zorgvuldig om met je gegevens. Hieronder lees je welke gegevens we verwerken, waarom, en welke cookies deze website gebruikt." />
      <section className="met-blokken wrap tekstpagina">
        <Blokken className="zacht spiegel" />
        <p className="tekst-datum">Laatst bijgewerkt: {BIJGEWERKT}</p>

        <h2 className="kop">1. Wie zijn wij</h2>
        <p>
          {site.naam} is een handelsnaam van {site.bedrijf}, gevestigd aan {adres.straat}, {adres.postcodePlaats}, ingeschreven bij de
          Kamer van Koophandel onder nummer {site.kvk}. Wij zijn verantwoordelijk voor de verwerking van persoonsgegevens zoals
          beschreven in deze verklaring. Vragen? Mail naar <a href={`mailto:${site.email}`}>{site.email}</a> of bel{' '}
          <a href={site.telefoonLink}>{site.telefoon}</a>.
        </p>

        <h2 className="kop">2. Welke gegevens verwerken wij</h2>
        <p>Wij verwerken alleen gegevens die je zelf aan ons geeft, bijvoorbeeld via een formulier, WhatsApp, telefoon of e-mail:</p>
        <ul>
          <li>Contactgegevens: naam, telefoonnummer en e-mailadres.</li>
          <li>Bij inruilen of inkoop: kenteken, kilometerstand, gegevens over staat, schade en onderhoud, en eventueel foto&rsquo;s.</li>
          <li>Bij een importaanvraag: je wensen, zoals merk, model, budget en bouwjaar.</li>
          <li>De inhoud van je bericht of vraag.</li>
          <li>Bij een aankoop: de gegevens die nodig zijn voor de koopovereenkomst, de betaling en de tenaamstelling.</li>
        </ul>

        <h2 className="kop">3. Waarom wij deze gegevens gebruiken</h2>
        <ul>
          <li>Om je aanvraag te behandelen en contact met je op te nemen. Dat doen we omdat je ons daarom vraagt, met het oog op een mogelijke overeenkomst.</li>
          <li>Om een koop, inruil of import uit te voeren en af te ronden, inclusief tenaamstelling en garantie.</li>
          <li>Om te voldoen aan wettelijke verplichtingen, zoals de fiscale bewaarplicht.</li>
        </ul>
        <p>We gebruiken je gegevens niet voor andere doelen en verkopen ze nooit aan anderen.</p>

        <h2 className="kop">4. Hoe lang wij gegevens bewaren</h2>
        <p>
          We bewaren je gegevens niet langer dan nodig. Aanvragen die niet tot een koop of inruil leiden, verwijderen we uiterlijk
          12 maanden na het laatste contact. Gegevens die bij een koop horen, zoals facturen en koopovereenkomsten, bewaren we 7
          jaar, omdat de wet dat voorschrijft.
        </p>

        <h2 className="kop">5. Met wie wij gegevens delen</h2>
        <p>Wij delen je gegevens alleen als dat nodig is:</p>
        <ul>
          <li>Onze hostingpartij, die de website en e-mail voor ons beheert binnen de EU.</li>
          <li>De RDW: als je in het inruilformulier je kenteken invult, zoekt je browser de voertuiggegevens op via de open data van de RDW. Daarbij wordt alleen het kenteken gebruikt.</li>
          <li>Partijen die nodig zijn voor de koop, zoals de RDW voor de tenaamstelling of een garantie- of transportpartner.</li>
          <li>WhatsApp (Meta): alleen als je zelf via WhatsApp contact met ons opneemt.</li>
        </ul>
        <p>
          Deze website laadt lettertypes via Google Fonts. Daarbij maakt je browser verbinding met servers van Google, waarbij je
          IP-adres wordt gedeeld. Google plaatst hiervoor geen cookies.
        </p>

        <h2 className="kop">6. Cookies</h2>
        <p>
          Cookies en vergelijkbare technieken zijn kleine bestanden die in je browser worden opgeslagen. Deze website gebruikt
          op dit moment alleen functionele opslag die nodig is om de site goed te laten werken:
        </p>
        <div className="tabel-wrap">
          <table className="tabel">
            <thead>
              <tr>
                <th>Naam</th>
                <th>Doel</th>
                <th>Soort</th>
                <th>Bewaartermijn</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>mazel-cookies</td>
                <td>Onthoudt je cookiekeuze</td>
                <td>Functioneel (lokale opslag)</td>
                <td>12 maanden</td>
              </tr>
              <tr>
                <td>mazel-intro</td>
                <td>Toont de openingsanimatie maar één keer per bezoek</td>
                <td>Functioneel (sessieopslag)</td>
                <td>Tot je het venster sluit</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          We gebruiken nu geen statistiek- of marketingcookies. Gaan we dat in de toekomst wel doen, dan plaatsen we ze alleen
          als je daar via de cookiemelding toestemming voor hebt gegeven. Je kunt je keuze altijd aanpassen:
        </p>
        <p>
          <CookieLink className="knop knop-glas knop-klein" />
        </p>

        <h2 className="kop">7. Je rechten</h2>
        <p>
          Je hebt het recht om je gegevens in te zien, te laten corrigeren of te laten verwijderen. Ook kun je bezwaar maken
          tegen het gebruik ervan, het gebruik laten beperken of je gegevens laten overdragen. Stuur je verzoek naar{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>. We reageren binnen een maand. Ben je niet tevreden over hoe wij met je
          gegevens omgaan? Dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens.
        </p>

        <h2 className="kop">8. Beveiliging</h2>
        <p>
          We nemen passende maatregelen om je gegevens te beschermen. Zo verloopt alle communicatie met deze website via een
          beveiligde verbinding (HTTPS) en hebben alleen wij toegang tot de aanvragen die binnenkomen.
        </p>

        <h2 className="kop">9. Wijzigingen</h2>
        <p>
          We kunnen deze verklaring aanpassen, bijvoorbeeld als onze diensten veranderen. De datum bovenaan laat zien wanneer de
          verklaring voor het laatst is bijgewerkt.
        </p>
      </section>
    </>
  );
}
