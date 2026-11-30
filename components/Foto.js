'use client';
import { useEffect, useRef, useState } from 'react';
import CarOutline from './CarOutline';

// Toont de foto; ontbreekt die (of laadt hij niet), dan een getekende auto.
export default function Foto({ src, alt, className = '', teken = false, ...rest }) {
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
  return <img ref={ref} src={src} alt={alt} className={className} onError={() => setKapot(true)} draggable="false" {...rest} />;
}
