import Link from 'next/link';
import Blokken from './Blokken';
import Foto from './Foto';
import { IconArrow } from './icons';
export default function HomeVerhaal() {
  return <section className="home-verhaal met-blokken wrap" aria-labelledby="verhaal-kop"><Blokken className="zacht spiegel" />
    <div className="home-verhaal-beeld"><Foto src="/images/tesla-model-y-2024/01.jpg" alt="Tesla Model Y uit het aanbod van Mazel Automotives" loading="lazy" sizes="(max-width: 800px) 100vw, 45vw" /><span>Met aandacht voor de auto én de koper.</span></div>
    <div className="home-verhaal-tekst">
      <p className="home-eyebrow">Het gezicht achter Mazel</p>
      <h2 id="verhaal-kop" className="kop h2">Een auto kopen begint<br />met goed contact.</h2>
      <p>Ik ben Hayder. Bij Mazel Automotives in Zaandam help ik je persoonlijk bij het vinden van een auto die bij je past. Je wilt weten wat je koopt, welke uitvoering je voor je hebt en hoe de aflevering wordt geregeld. Die vragen bespreken we samen.</p>
      <p>Mijn achtergrond in autoverzorging zie je terug in de aandacht voor de presentatie van onze auto’s. Een verzorgd interieur en een nette lak maken verschil. Ook de beschikbare voertuiggegevens en de afspraken rondom je aankoop verdienen die aandacht.</p>
      <p>Of je nu een occasion uit ons aanbod kiest, je huidige auto wilt inruilen of een specifieke auto wilt laten importeren: we nemen het traject stap voor stap met je door. Bel of app gerust, of kom op afspraak kijken aan de Zijtocht 1.</p>
      <Link href="/over-ons/" className="link-pijl">Meer over Mazel <IconArrow /></Link>
    </div>
  </section>;
}
