import Stripes from './Stripes';
import Blokken from './Blokken';

// Veelgestelde vragen als uitklapbare blokken (werkt zonder JavaScript).
export default function Vragen({ vragen, titel = 'Veelgestelde', rood = 'vragen.', id = 'vragen-kop' }) {
  return (
    <section className="met-blokken wrap vragen-sectie" aria-labelledby={id}>
      <Blokken className="zacht" />
      <div className="sectie-kop" data-reveal>
        <div>
          <p className="eyebrow">
            <Stripes className="eyebrow-stripes" />
            Veelgestelde vragen
          </p>
          <h2 id={id} className="kop h2">
            {titel}
            <br />
            <span className="rood">{rood}</span>
          </h2>
        </div>
      </div>
      <div className="vragen" data-reveal>
        {vragen.map(([v, a]) => (
          <details key={v} className="vraag">
            <summary>
              <h3>{v}</h3>
              <span className="vraag-plus" aria-hidden="true" />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
