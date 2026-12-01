'use client';
import { useEffect, useRef } from 'react';

// Verborgen veld met het moment waarop het formulier is geopend.
// De server weigert inzendingen die binnen een paar seconden komen (bots) of die het veld missen.
export default function Formcheck() {
  const ref = useRef(null);
  useEffect(() => {
    ref.current.value = String(Math.floor(Date.now() / 1000));
  }, []);
  return <input ref={ref} type="hidden" name="t" defaultValue="" />;
}
