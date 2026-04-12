'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/voorraad', label: 'Voorraad' },
  { href: '/import', label: 'Import' },
  { href: '/inruilen', label: 'Inruilen' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-black/70 backdrop-blur-2xl shadow-[0_18px_60px_rgba(0,0,0,0.55)]'
          : 'border-b border-white/8 bg-black/35 backdrop-blur-xl'
      }`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,0,0,0.12),transparent_35%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-red-600/60 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-20 w-[34rem] -translate-x-1/2 bg-red-600/10 blur-3xl" />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="group relative flex items-center">
          <span className="pointer-events-none absolute -inset-x-6 -inset-y-4 rounded-full bg-red-600/0 blur-2xl transition duration-500 group-hover:bg-red-600/10" />
          <img
            src="/images/mazel-logo.svg"
            alt="Mazel Automotive"
            className="relative h-12 w-auto object-contain transition duration-300 group-hover:scale-[1.02] group-hover:drop-shadow-[0_0_18px_rgba(255,255,255,0.08)]"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
          {navItems.map((item) => {
            const isActive =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative rounded-full px-5 py-2.5 text-[15px] font-medium tracking-[0.02em] transition-all duration-300 ${
                  isActive ? 'text-white' : 'text-white/68 hover:text-white'
                }`}
              >
                <span className="relative z-10">{item.label}</span>

                <span
                  className={`absolute inset-0 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'bg-white/[0.07] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08),0_0_24px_rgba(255,255,255,0.03)]'
                      : 'bg-transparent group-hover:bg-white/[0.04]'
                  }`}
                />

                <span
                  className={`absolute left-1/2 bottom-[6px] h-[2px] -translate-x-1/2 rounded-full bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.65)] transition-all duration-300 ${
                    isActive
                      ? 'w-8 opacity-100'
                      : 'w-0 opacity-0 group-hover:w-6 group-hover:opacity-100'
                  }`}
                />

                {isActive && (
                  <span className="pointer-events-none absolute inset-x-5 top-[5px] h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/voorraad"
            className="group relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-[1px] hover:border-white/25 hover:bg-white/[0.09] hover:shadow-[0_12px_40px_rgba(255,255,255,0.06)]"
          >
            <span className="relative z-10">Bekijk voorraad</span>
            <span className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.08),transparent)]" />
          </Link>

          <Link
            href="/contact"
            className="group relative overflow-hidden rounded-2xl border border-red-500/30 bg-red-600/10 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-[1px] hover:border-red-400/45 hover:bg-red-600/15 hover:shadow-[0_0_24px_rgba(239,68,68,0.22)]"
          >
            <span className="relative z-10">Neem contact op</span>
            <span className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.06),transparent)]" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white transition hover:bg-white/[0.08] hover:shadow-[0_0_20px_rgba(255,255,255,0.06)]"
          aria-label="Open menu"
        >
          <div className="relative h-4 w-5">
            <span
              className={`absolute left-0 top-0 h-[2px] w-5 rounded-full bg-white transition-all duration-300 ${
                mobileOpen ? 'translate-y-[7px] rotate-45' : ''
              }`}
            />
            <span
              className={`absolute left-0 top-[7px] h-[2px] w-5 rounded-full bg-white transition-all duration-300 ${
                mobileOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute left-0 top-[14px] h-[2px] w-5 rounded-full bg-white transition-all duration-300 ${
                mobileOpen ? '-translate-y-[7px] -rotate-45' : ''
              }`}
            />
          </div>
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="border-t border-white/10 bg-black/80 backdrop-blur-2xl">
          <div className="mx-auto flex max-w-7xl flex-col px-6 py-4">
            <div className="mb-3 rounded-2xl border border-white/10 bg-white/[0.03] p-2">
              {navItems.map((item) => {
                const isActive =
                  item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`mb-1 flex items-center justify-between rounded-2xl px-4 py-3 text-base transition last:mb-0 ${
                      isActive
                        ? 'bg-white/[0.08] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]'
                        : 'text-white/75 hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.7)]" />
                    )}
                  </Link>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-3">
              <Link
                href="/voorraad"
                className="rounded-2xl border border-white/15 bg-white/[0.05] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/[0.08]"
              >
                Bekijk voorraad
              </Link>

              <Link
                href="/contact"
                className="rounded-2xl border border-red-500/30 bg-red-600/10 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-red-600/15 hover:shadow-[0_0_24px_rgba(239,68,68,0.2)]"
              >
                Neem contact op
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}