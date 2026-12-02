'use client';
import { useEffect } from 'react';
export default function Loader() {
  useEffect(() => { document.documentElement.classList.add('klaar'); }, []);
  return null;
}
