'use client';
import { useEffect, useRef, useState } from 'react';
import CarOutline from './CarOutline';

// Toont de foto; ontbreekt die (of laadt hij niet), dan een getekende auto.
// Eigen foto's krijgen automatisch een WebP-versie (groot en klein), zodat de browser de lichtste kiest.
const webp = (src) => (src && src.startsWith('/images/') && /\.jpe?g$/i.test(src) ? src.replace(/\.jpe?g$/i, '') : null);

export default function Foto({ src, alt, className = '', teken = false, sizes = '(max-width: 960px) 100vw, 60vw', ...rest }) {
  const [kapot, setKapot] = useState(false);
  const ref = useRef(null);

  // Een foto kan al mislukt zijn voordat React klaar is met laden: controleer dat na het laden.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setKapot(true);
  }, [src]);

  if (!src || kapot) {
    return (
      <div className={`foto-leeg ${className}`}>
        <CarOutline className={teken ? 'teken' : ''} />
      </div>
    );
  }
  const img = <img ref={ref} src={src} alt={alt} className={className} onError={() => setKapot(true)} draggable="false" decoding="async" {...rest} />;
  const stam = webp(src);
  if (!stam) return img;
  return (
    <picture>
      <source type="image/webp" srcSet={`${stam}-800.webp 800w, ${stam}.webp 1600w`} sizes={sizes} />
      {img}
    </picture>
  );
}
