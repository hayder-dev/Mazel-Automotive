'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import { site, whatsappLink } from '@/data/site';
import { IconChat } from './icons';

const links = [
  ['/voorraad/', 'Voorraad'],
  ['/import/', 'Import'],
  ['/inruilen/', 'Inruilen'],
  ['/garantie/', 'Garantie'],
  ['/over-ons/', 'Over ons'],
  ['/contact/', 'Contact'],
];

export default function Header() {
  const pad = usePathname() || '/';
  const [vast, setVast] = useState(false);
  const [weg, setWeg] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pad]);

  useEffect(() => {
    let vorige = window.scrollY;
    let bezig = false;
    const op = () => {
      if (bezig) return;
      bezig = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setVast(y > 20);
        setWeg(y > 200 && y > vorige + 2);
        if (y < vorige - 2) setWeg(false);
        vorige = y;
        bezig = false;
      });
    };
    op();
    window.addEventListener('scroll', op, { passive: true });
    return () => window.removeEventListener('scroll', op);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (!open) return;
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  return (
    <header className={`header${vast ? ' vast' : ''}${weg && !open ? ' weg' : ''}${open ? ' open' : ''}`}>
      <nav className="wrap nav" aria-label="Hoofdmenu">
        <Link href="/" className="logo-link" aria-label="Mazel Automotives, naar de homepagina" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <div className="nav-links glas">
          {links.map(([h, t]) => (
            <Link key={h} href={h} className={`nav-link${pad.startsWith(h.replace(/\/$/, '')) ? ' actief' : ''}`}>
              <span data-tekst={t}>{t}</span>
            </Link>
          ))}
        </div>
        <div className="nav-acties">
          <a href={whatsappLink()} className="knop knop-glas knop-klein verberg-mobiel" target="_blank" rel="noopener">
            <IconChat />
            WhatsApp
          </a>
          <a href={site.telefoonLink} className="knop knop-rood knop-klein verberg-mobiel">
            Bel direct
          </a>
          <button
            type="button"
            className="burger"
            aria-expanded={open}
            aria-controls="mobiel-menu"
            aria-label={open ? 'Menu sluiten' : 'Menu openen'}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </nav>
      <div id="mobiel-menu" className="mobiel-menu" inert={!open}>
        <ul>
          {links.map(([h, t], i) => (
            <li key={h} style={{ '--i': i }}>
              <Link href={h} onClick={() => setOpen(false)}>
                <span className="mobiel-nr">{String(i + 1).padStart(2, '0')}</span>
                {t}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mobiel-contact">
          <a href={site.telefoonLink}>{site.telefoon}</a>
          <a href={whatsappLink()} target="_blank" rel="noopener">WhatsApp</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
    </header>
  );
}
