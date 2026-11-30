'use client';
import Wizard, { waarde, telefoonOk, emailOk } from './Wizard';
import { GetalVeld, Keuze, Lijst, Tekstvak, Veld } from './Velden';

const nu = new Date().getFullYear();
const JAREN = [['', 'Maakt niet uit'], ...Array.from({ length: 16 }, (_, i) => String(nu - i)).map((j) => [j, `Vanaf ${j}`])];
const KM = [['', 'Maakt niet uit'], ...[25000, 50000, 75000, 100000, 125000, 150000, 200000].map((k) => [String(k), `Max. ${k.toLocaleString('nl-NL')} km`])];

export default function ImportForm() {
  const stappen = [
    {
      titel: 'Jouw wens',
      inhoud: (
        <div className="raster">
          <Veld label="Merk" name="merk" placeholder="bijv. Audi" verplicht />
          <Veld label="Model" name="model" placeholder="bijv. RS6 Avant" verplicht />
          <Keuze className="vol" label="Brandstof" name="brandstof" opties={['Maakt niet uit', 'Benzine', 'Diesel', 'Hybride', 'Elektrisch']} standaard="Maakt niet uit" />
          <Keuze className="vol" label="Transmissie" name="transmissie" opties={['Maakt niet uit', 'Automaat', 'Handgeschakeld', 'Semi-automaat']} standaard="Maakt niet uit" />
        </div>
      ),
      check: (el) => (!waarde(el, 'merk') ? 'Vul in welk merk je zoekt.' : !waarde(el, 'model') ? 'Vul in welk model je zoekt.' : ''),
    },
    {
      titel: 'Eisen',
      inhoud: (
        <div className="raster">
          <GetalVeld label="Budget tot" name="budget" voorvoegsel="€" placeholder="bijv. 45.000" verplicht />
          <Lijst label="Bouwjaar" name="bouwjaar" opties={JAREN} />
          <Lijst label="Kilometerstand" name="kmmax" opties={KM} />
          <Veld label="Kleur" name="kleur" placeholder="bijv. zwart of grijs" optioneel />
          <Tekstvak className="vol" label="Uitvoering / opties" name="opties" optioneel placeholder="Bijv. panoramadak, trekhaak, M-pakket…" />
        </div>
      ),
      check: (el) => (!waarde(el, 'budget') ? 'Vul je budget in.' : ''),
    },
    {
      titel: 'Contact',
      inhoud: (
        <div className="raster">
          <Veld className="vol" label="Naam" name="naam" autoComplete="name" verplicht />
          <Veld label="Telefoonnummer" name="telefoon" type="tel" autoComplete="tel" verplicht />
          <Veld label="E-mailadres" name="email" type="email" autoComplete="email" optioneel />
        </div>
      ),
      check: (el) => {
        if (!waarde(el, 'naam')) return 'Vul je naam in.';
        if (!telefoonOk(waarde(el, 'telefoon'))) return 'Vul een geldig telefoonnummer in (10 cijfers).';
        if (!emailOk(waarde(el, 'email'))) return 'Dit e-mailadres klopt niet helemaal.';
        return '';
      },
    },
  ];
  return <Wizard type="import" stappen={stappen} knopTekst="Verstuur aanvraag" />;
}
