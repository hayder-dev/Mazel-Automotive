import Stripes from './Stripes';
import Blokken from './Blokken';
import { site } from '@/data/site';
import { steekwoorden, reviewTekst } from '@/data/reviews';

const Sterren = ({ score }) => {
  const n = parseFloat(String(score).replace(',', '.'));
  return (
    <span className="review-sterren" aria-label={`${score} van 5 sterren`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className="ster" style={{ '--vul': `${Math.max(0, Math.min(1, n - i)) * 100}%` }} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  );
};

// Wat klanten over ons zeggen: scores van Marktplaats en Google plus de steekwoorden die het vaakst terugkomen.
export default function Reviews() {
  const beoordelingen = site.beoordelingen || [];
  return (
    <section className="met-blokken wrap reviews" aria-labelledby="reviews-kop">
      <Blokken className="zacht spiegel" />
      <div className="sectie-kop" data-reveal>
        <div>
          <p className="eyebrow">
            <Stripes className="eyebrow-stripes" />
            Ervaringen
          </p>
          <h2 id="reviews-kop" className="kop h2">
            Wat klanten
            <br />
            <span className="rood">over ons zeggen.</span>
          </h2>
        </div>
      </div>
      <div className="reviews-raster">
        <div className="reviews-scores" data-reveal>
          {beoordelingen.map((b) => (
            <a key={b.naam} href={b.url} target="_blank" rel="noopener" className="review-score glas">
              <span className="review-bron">{b.naam}</span>
              <span className="review-cijfer kop">{b.score}</span>
              <Sterren score={b.score} />
              <span className="review-aantal">{b.aantal} beoordelingen →</span>
            </a>
          ))}
        </div>
        <div className="reviews-woorden glas" data-reveal style={{ '--d': '0.1s' }}>
          <p className="reviews-intro">{reviewTekst}</p>
          <ul className="steekwoorden" aria-label="Wat klanten het vaakst noemen">
            {steekwoorden.map((s, i) => (
              <li key={s.woord} className={i < 3 ? 'top' : ''} style={{ '--i': i }}>
                {s.woord}
                {s.aantal && <b>{s.aantal}×</b>}
              </li>
            ))}
          </ul>
          <p className="reviews-bron">Steekwoorden uit de beoordelingen op Marktplaats.</p>
        </div>
      </div>
    </section>
  );
}
