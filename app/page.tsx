'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const slides = [
  {
    title: 'Audi RS6 Avant',
    subtitle: 'Sportief, luxe en direct leverbaar',
    image: '/images/car-1.jpg',
  },
  {
    title: 'BMW X5 M Sport',
    subtitle: 'Ruim, sterk en nette uitvoering',
    image: '/images/car-2.jpg',
  },
  {
    title: 'Mercedes GLE',
    subtitle: 'Comfort en uitstraling in één',
    image: '/images/car-3.jpg',
  },
];

const mazelLetters = ['M', 'a', 'z', 'e', 'l'];
const automotiveLetters = ['A', 'u', 't', 'o', 'm', 'o', 't', 'i', 'v', 'e'];

export default function MazelAutomotiveHomePage() {
  const [mounted, setMounted] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setMounted(true);

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouse({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);

    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(interval);
    };
  }, []);

  const parallaxSoft = mounted
    ? { transform: `translate3d(${mouse.x * 12}px, ${mouse.y * 12}px, 0)` }
    : undefined;

  const parallaxMedium = mounted
    ? { transform: `translate3d(${mouse.x * 20}px, ${mouse.y * 18}px, 0)` }
    : undefined;

  const parallaxStrong = mounted
    ? { transform: `translate3d(${mouse.x * 32}px, ${mouse.y * 24}px, 0)` }
    : undefined;

  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      <style>{`
        @keyframes introFade {
          0% { opacity: 0; transform: scale(1.02); }
          100% { opacity: 1; transform: scale(1); }
        }

        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(24px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        @keyframes heartbeat {
          0%,100% { opacity:.18; transform: scale(1) skewX(-18deg); }
          18% { opacity:.26; transform: scale(1.035) skewX(-18deg); }
          28% { opacity:.18; transform: scale(1) skewX(-18deg); }
          42% { opacity:.34; transform: scale(1.055) skewX(-18deg); }
          58% { opacity:.22; transform: scale(1.015) skewX(-18deg); }
        }

        @keyframes rpmPulse {
          0%, 100% { box-shadow: 0 0 0 rgba(255,0,0,0), 0 0 0 rgba(255,255,255,0); }
          30% { box-shadow: 0 0 18px rgba(255,0,0,.28), 0 0 30px rgba(255,255,255,.04); }
          55% { box-shadow: 0 0 26px rgba(255,0,0,.38), 0 0 44px rgba(255,255,255,.06); }
        }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) rotate(-16deg); }
          50% { transform: translateY(-10px) rotate(-16deg); }
        }

        @keyframes shimmer {
          0% { transform: translateX(-120%); opacity: 0; }
          30% { opacity: .5; }
          100% { transform: translateX(180%); opacity: 0; }
        }

        @keyframes speedLineOne {
          0% { transform: translateX(-120%) skewX(-24deg); opacity: 0; }
          12% { opacity: .65; }
          100% { transform: translateX(180%) skewX(-24deg); opacity: 0; }
        }

        @keyframes speedLineTwo {
          0% { transform: translateX(-140%) skewX(-24deg); opacity: 0; }
          20% { opacity: .35; }
          100% { transform: translateX(180%) skewX(-24deg); opacity: 0; }
        }

        @keyframes panelGlow {
          0%, 100% {
            box-shadow:
              0 0 0 rgba(239,68,68,0),
              inset 0 0 0 rgba(255,255,255,0);
          }
          50% {
            box-shadow:
              0 0 50px rgba(239,68,68,0.14),
              inset 0 0 28px rgba(255,255,255,0.018);
          }
        }

        @keyframes logoLetterIn {
          0% {
            opacity: 0;
            transform: translateY(26px) scale(0.92);
            filter: blur(8px);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }

        @keyframes stripeIn {
  0% {
    opacity: 0;
    transform: translateY(20px) scaleY(0.7) skewX(-15deg);
    box-shadow: 0 0 0 rgba(239,68,68,0);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scaleY(1) skewX(-15deg);
    box-shadow: 0 0 22px rgba(239,68,68,0.35);
  }
}

        @keyframes automotiveGlowIn {
          0% {
            opacity: 0;
            transform: translateY(18px);
            filter: blur(6px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }

        .page-intro { animation: introFade 1.2s ease forwards; }
        .fade-up { animation: fadeUp 1s ease forwards; }
        .float-slow { animation: floatSlow 7s ease-in-out infinite; }
        .pulse-block { animation: heartbeat 3.8s ease-in-out infinite; transform-origin: center; }
        .rpm-block { animation: rpmPulse 2.8s ease-in-out infinite; }
        .glow-panel { animation: panelGlow 4.8s ease-in-out infinite; }

        .chrome-text {
          background: linear-gradient(
            180deg,
            #ffffff 0%,
            #f3f3f3 14%,
            #cfcfcf 30%,
            #8d8d8d 42%,
            #f5f5f5 56%,
            #bdbdbd 70%,
            #ffffff 84%,
            #8a8a8a 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          text-shadow:
            0 0 1px rgba(255,255,255,0.12),
            0 0 18px rgba(255,255,255,0.03);
        }

        .logo-letter {
          display: inline-block;
          opacity: 0;
          animation: logoLetterIn .65s cubic-bezier(.2,.8,.2,1) forwards;
        }

        .logo-stripe {
          display: inline-block;
          opacity: 0;
          animation: stripeIn .55s cubic-bezier(.2,.8,.2,1) forwards;
        }

        .logo-automotive-letter {
          display: inline-block;
          opacity: 0;
          animation: automotiveGlowIn .6s cubic-bezier(.2,.8,.2,1) forwards;
        }

        .shimmer::after {
          content: '';
          position: absolute;
          inset: -20%;
          background: linear-gradient(100deg, transparent 35%, rgba(255,255,255,.18) 50%, transparent 65%);
          animation: shimmer 5s linear infinite;
        }

        .speed-line-1 { animation: speedLineOne 5s linear infinite; }
        .speed-line-2 { animation: speedLineTwo 6.5s linear infinite; }
      `}</style>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,0,0,0.16),transparent_34%),radial-gradient(circle_at_bottom,rgba(255,255,255,0.07),transparent_30%)]" />

      <div className="pointer-events-none absolute left-[-20%] top-[22%] h-[2px] w-[36rem] bg-gradient-to-r from-transparent via-white/35 to-transparent blur-[1px] speed-line-1" />
      <div className="pointer-events-none absolute left-[-30%] top-[55%] h-[1px] w-[32rem] bg-gradient-to-r from-transparent via-red-500/40 to-transparent blur-[1px] speed-line-2" />
      <div className="pointer-events-none absolute left-[-10%] bottom-[16%] h-[2px] w-[28rem] bg-gradient-to-r from-transparent via-white/20 to-transparent blur-[1px] speed-line-2" />

      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-[8%] top-[18%] h-80 w-48 rounded-[14px] border border-red-500/10 bg-gradient-to-b from-red-500/10 via-transparent to-transparent -skew-x-[18deg] pulse-block rpm-block"
          style={parallaxSoft}
        />
        <div
          className="absolute left-[16%] top-[24%] h-96 w-56 rounded-[14px] border border-white/10 bg-gradient-to-b from-white/10 via-transparent to-transparent -skew-x-[18deg] pulse-block"
          style={parallaxMedium}
        />
        <div
          className="absolute left-[-4%] top-[10%] h-72 w-44 rounded-[14px] bg-gradient-to-b from-red-500/20 via-red-700/10 to-transparent -skew-x-[18deg] blur-sm float-slow pulse-block"
          style={parallaxStrong}
        />

        <div
          className="absolute right-[-4%] bottom-[2%] h-72 w-44 rounded-[16px] bg-gradient-to-b from-red-500/15 to-transparent -skew-x-[18deg] blur-md pulse-block rpm-block"
          style={parallaxSoft}
        />
        <div
          className="absolute right-[8%] bottom-[10%] h-64 w-40 rounded-[16px] border border-white/10 bg-gradient-to-b from-white/10 to-transparent -skew-x-[18deg] pulse-block"
          style={parallaxMedium}
        />
        <div
          className="absolute right-[18%] bottom-[0%] h-56 w-36 rounded-[16px] border border-red-500/10 bg-gradient-to-b from-red-500/10 to-transparent -skew-x-[18deg] pulse-block"
          style={parallaxStrong}
        />
      </div>

      <section className="page-intro relative z-10 flex min-h-[calc(100vh-88px)] items-center px-6 pt-8">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div className="space-y-8 fade-up" style={{ animationDelay: '0.15s' }}>
            <div className="inline-flex items-center gap-3 border border-white/15 bg-white/5 px-4 py-2 text-sm uppercase tracking-[0.24em] text-white/70 backdrop-blur-sm">
              Auto inkoop · Verkoop · Import
            </div>

            <div className="space-y-5">
              <div className="relative inline-flex items-center gap-3 overflow-hidden border border-red-500/15 bg-red-500/5 px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-red-200/85 backdrop-blur-sm">
                <span className="relative z-10">Voorraad, import en inruil op één plek</span>
                <span className="h-2 w-2 rounded-full bg-red-500" />
              </div>

              <h1 className="text-5xl font-semibold leading-none tracking-tight sm:text-6xl xl:text-7xl">
                <span className="inline-flex items-center">
                  {mazelLetters.map((letter, index) => (
                    <span
                      key={`mazel-${index}`}
                      className="logo-letter chrome-text"
                      style={{ animationDelay: `${0.15 + index * 0.08}s` }}
                    >
                      {letter}
                    </span>
                  ))}
                </span>

                <span className="mx-4 inline-flex items-center gap-[10px] align-middle">
                 {[0, 1, 2].map((stripe, index) => (
  <span
    key={`stripe-${index}`}
    className="logo-stripe inline-block h-[62px] w-[18px] rounded-[2px] bg-red-600"
    style={{
      animationDelay: `${0.62 + index * 0.08}s`,
      transform: 'skewX(-15deg)',
    }}
  />
))}
                </span>

                <span className="inline-flex items-center font-light">
                  {automotiveLetters.map((letter, index) => (
                    <span
                      key={`auto-${index}`}
                      className="logo-automotive-letter chrome-text"
                      style={{ animationDelay: `${0.9 + index * 0.04}s` }}
                    >
                      {letter}
                    </span>
                  ))}
                </span>
              </h1>

              <p className="max-w-xl text-lg leading-8 text-white/70">
                Voorraad, import en inruil overzichtelijk gepresenteerd in een
                omgeving die snel, duidelijk en direct aanvoelt.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/voorraad"
                className="bg-white px-6 py-4 font-semibold text-black transition hover:scale-[1.02] shadow-[0_10px_40px_rgba(255,255,255,.08)]"
              >
                Bekijk voorraad
              </Link>
              <Link
                href="/import"
                className="border border-white/20 bg-white/5 px-6 py-4 font-semibold text-white transition backdrop-blur-sm hover:bg-white/10"
              >
                Import aanvragen
              </Link>
            </div>

            <div className="grid gap-4 pt-4 sm:grid-cols-3">
              <div className="glow-panel border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <p className="text-sm text-white/45">Voorraad</p>
                <p className="mt-2 text-lg font-semibold text-white">Direct zichtbaar</p>
              </div>
              <div className="glow-panel border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <p className="text-sm text-white/45">Import</p>
                <p className="mt-2 text-lg font-semibold text-white">Aanvraag op maat</p>
              </div>
              <div className="glow-panel border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <p className="text-sm text-white/45">Inruilen</p>
                <p className="mt-2 text-lg font-semibold text-white">Snel geregeld</p>
              </div>
            </div>
          </div>

          <div className="fade-up flex items-center justify-center lg:justify-end" style={{ animationDelay: '0.35s' }}>
            <div
              className="glow-panel shimmer relative aspect-[16/10] w-full max-w-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.03] shadow-2xl backdrop-blur-sm transition-all duration-300"
              style={
                mounted
                  ? {
                      transform: `perspective(1200px) rotateY(${mouse.x * 4}deg) rotateX(${mouse.y * -4}deg)`,
                    }
                  : undefined
              }
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              <img
                src={slides[activeSlide].image}
                alt={slides[activeSlide].title}
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                  hovered ? 'scale-[1.03]' : 'scale-100'
                }`}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/10" />

              <div className="absolute left-6 top-6 border border-white/15 bg-black/35 px-4 py-2 text-xs uppercase tracking-[0.28em] text-white/70 backdrop-blur-md">
                Uitgelichte auto
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <div className="border border-white/10 bg-black/45 px-5 py-5 backdrop-blur-md">
                  <p className="text-xs uppercase tracking-[0.32em] text-white/45">Selectie</p>
                  <h2 className="mt-2 text-2xl font-semibold">
                    <span className="chrome-text">{slides[activeSlide].title}</span>
                  </h2>
                  <p className="mt-1 text-white/80">{slides[activeSlide].subtitle}</p>

                  <div className="mt-5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      {slides.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setActiveSlide(index)}
                          className={`h-2.5 transition-all ${
                            activeSlide === index ? 'w-8 bg-red-600' : 'w-2.5 bg-white/35'
                          }`}
                          aria-label={`Ga naar slide ${index + 1}`}
                        />
                      ))}
                    </div>

                    <Link
                      href="/voorraad"
                      className="border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
                    >
                      Bekijk auto
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 px-6 pb-8 pt-2">
        <div className="mx-auto max-w-7xl">
          <div className="glow-panel relative overflow-hidden border border-white/10 bg-black/45 backdrop-blur-sm">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-600/75 to-transparent" />
            <div className="absolute inset-y-0 left-0 w-[4px] bg-red-600 shadow-[0_0_24px_rgba(239,68,68,0.65)]" />

            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="border-b border-white/10 p-8 lg:border-b-0 lg:border-r lg:p-12">
                <p className="text-[11px] uppercase tracking-[0.34em] text-white/38">
                  Mazel Automotive
                </p>

                <h2 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                  <span className="chrome-text">Voorraad, import en inruil</span>
                  <span className="block text-white/50">op één lijn.</span>
                </h2>

                <p className="mt-6 max-w-2xl text-lg leading-8 text-white/64">
                  Geen losse onderdelen of standaard pagina’s, maar een heldere
                  opzet waarin aanbod, importwensen en inruilmogelijkheden logisch
                  samenkomen.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/voorraad"
                    className="border border-white/15 bg-white px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-black transition hover:-translate-y-[1px] hover:shadow-[0_14px_34px_rgba(255,255,255,0.10)]"
                  >
                    Voorraad bekijken
                  </Link>

                  <Link
                    href="/inruilen"
                    className="border border-red-500/30 bg-red-600/10 px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:-translate-y-[1px] hover:bg-red-600/15 hover:shadow-[0_0_30px_rgba(239,68,68,0.18)]"
                  >
                    Inruil bespreken
                  </Link>
                </div>
              </div>

              <div className="grid">
                <div className="border-b border-white/10 p-8 lg:p-10">
                  <p className="text-[11px] uppercase tracking-[0.34em] text-white/38">
                    Kernpunten
                  </p>

                  <div className="mt-6 grid gap-6 sm:grid-cols-3">
                    <div>
                      <p className="chrome-text text-3xl font-semibold tracking-tight">
                        Actueel
                      </p>
                      <p className="mt-3 text-sm leading-7 text-white/56">
                        Voorraad overzichtelijk en direct zichtbaar.
                      </p>
                    </div>

                    <div>
                      <p className="chrome-text text-3xl font-semibold tracking-tight">
                        Op maat
                      </p>
                      <p className="mt-3 text-sm leading-7 text-white/56">
                        Importwensen en zoekopdrachten gericht besproken.
                      </p>
                    </div>

                    <div>
                      <p className="chrome-text text-3xl font-semibold tracking-tight">
                        Direct
                      </p>
                      <p className="mt-3 text-sm leading-7 text-white/56">
                        Snel schakelen bij serieuze interesse.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="relative p-8 lg:p-10">
                  <p className="text-[11px] uppercase tracking-[0.34em] text-white/38">
                    Onze aanpak
                  </p>

                  <div className="mt-5 flex flex-wrap items-end gap-x-8 gap-y-4">
                    <div>
                      <p className="chrome-text text-5xl font-semibold tracking-tight sm:text-6xl">
                        Snel
                      </p>
                    </div>
                    <div>
                      <p className="text-5xl font-semibold tracking-tight text-white/55 sm:text-6xl">
                        helder
                      </p>
                    </div>
                    <div>
                      <p className="chrome-text text-5xl font-semibold tracking-tight sm:text-6xl">
                        direct
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 max-w-2xl text-base leading-8 text-white/60">
                    De basis staat nu strak. Hierna kunnen we nog uitgelichte
                    voorraad of echte feed-data toevoegen.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}