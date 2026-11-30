'use client';
import { useEffect, useState } from 'react';
import { whatsappLink } from '@/data/site';
import { IconChat } from './icons';

export default function WhatsAppFloat() {
  const [zichtbaar, setZichtbaar] = useState(false);
  useEffect(() => {
    const op = () => setZichtbaar(window.scrollY > 700);
    op();
    window.addEventListener('scroll', op, { passive: true });
    return () => window.removeEventListener('scroll', op);
  }, []);
  return (
    <a
      href={whatsappLink('Hoi Mazel Automotives! ')}
      className={`wa-zwevend${zichtbaar ? ' aan' : ''}`}
      target="_blank"
      rel="noopener"
      aria-label="Stuur ons een WhatsApp-bericht"
      tabIndex={zichtbaar ? 0 : -1}
    >
      <IconChat width="26" height="26" />
    </a>
  );
}
