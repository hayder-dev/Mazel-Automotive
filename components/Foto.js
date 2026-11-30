'use client';
import { useState } from 'react';
import CarOutline from './CarOutline';

// Toont de foto; ontbreekt die (of laadt hij niet), dan een getekende auto.
export default function Foto({ src, alt, className = '', teken = false, ...rest }) {
  const [kapot, setKapot] = useState(false);
  if (!src || kapot) {
    return (
      <div className={`foto-leeg ${className}`}>
        <CarOutline className={teken ? 'teken' : ''} />
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} onError={() => setKapot(true)} draggable="false" {...rest} />;
}
