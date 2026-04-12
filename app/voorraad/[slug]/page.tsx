import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cars } from '@/data/cars';

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function AutoDetailPage({ params }: PageProps) {
  const { slug } = await params;

  const car = cars.find((item) => item.slug === slug);

  if (!car) {
    notFound();
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      <style>{`
        @keyframes ambientPulse {
          0%, 100% {
            opacity: .34;
            transform: scale(1);
          }
          50% {
            opacity: .82;
            transform: scale(1.06);
          }
        }

        @keyframes lineRun {
          0% {
            transform: translateX(-140%) skewX(-24deg);
            opacity: 0;
          }
          14% {
            opacity: .82;
          }
          100% {
            transform: translateX(185%) skewX(-24deg);
            opacity: 0;
          }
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

        @keyframes heartbeat {
          0%,100% { opacity:.16; transform: scale(1) skewX(-18deg); }
          18% { opacity:.25; transform: scale(1.035) skewX(-18deg); }
          28% { opacity:.16; transform: scale(1) skewX(-18deg); }
          42% { opacity:.34; transform: scale(1.055) skewX(-18deg); }
          58% { opacity:.21; transform: scale(1.015) skewX(-18deg); }
        }

        @keyframes rpmPulse {
          0%, 100% { box-shadow: 0 0 0 rgba(255,0,0,0), 0 0 0 rgba(255,255,255,0); }
          30% { box-shadow: 0 0 18px rgba(255,0,0,.24), 0 0 30px rgba(255,255,255,.04); }
          55% { box-shadow: 0 0 28px rgba(255,0,0,.36), 0 0 48px rgba(255,255,255,.06); }
        }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) rotate(-16deg); }
          50% { transform: translateY(-12px) rotate(-16deg); }
        }

        .ambient-red {
          animation: ambientPulse 4.8s ease-in-out infinite;
        }

        .speed-line-1 {
          animation: lineRun 5.2s linear infinite;
        }

        .speed-line-2 {
          animation: lineRun 6.8s linear infinite;
        }

        .pulse-block {
          animation: heartbeat 3.8s ease-in-out infinite;
          transform-origin: center;
        }

        .rpm-block {
          animation: rpmPulse 2.8s ease-in-out infinite;
        }

        .float-slow {
          animation: floatSlow 7s ease-in-out infinite;
        }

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

        .glow-panel {
          position: relative;
          overflow: hidden;
          animation: panelGlow 4.8s ease-in-out infinite;
        }

        .glow-panel::after {
          content: '';
          position: absolute;
          top: 0;
          left: -30%;
          width: 44%;
          height: 2px;
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(239,68,68,0.00) 10%,
            rgba(239,68,68,0.95) 42%,
            rgba(255,255,255,0.88) 50%,
            rgba(239,68,68,0.95) 58%,
            rgba(239,68,68,0.00) 90%,
            transparent 100%
          );
          filter: blur(.65px);
          animation: lineRun 5.2s linear infinite;
          pointer-events: none;
        }

        .chrome-line {
          position: absolute;
          inset-inline: 20px;
          top: 0;
          height: 1px;
          background: linear-gradient(
            to right,
            transparent,
            rgba(255,255,255,0.3),
            transparent
          );
          pointer-events: none;
        }

        .hero-image-panel {
          position: relative;
          overflow: hidden;
          animation: panelGlow 4.8s ease-in-out infinite;
          background:
            linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.015));
        }

        .hero-image-panel::before {
          content: '';
          position: absolute;
          inset: 0;
          border: 1px solid rgba(255,255,255,0.08);
          pointer-events: none;
        }

        .hero-image-panel::after {
          content: '';
          position: absolute;
          top: 0;
          left: -28%;
          width: 38%;
          height: 2px;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(239,68,68,0.95),
            rgba(255,255,255,0.86),
            rgba(239,68,68,0.95),
            transparent
          );
          filter: blur(.5px);
          animation: lineRun 5s linear infinite;
          pointer-events: none;
        }
      `}</style>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,0,0,0.16),transparent_34%),radial-gradient(circle_at_bottom,rgba(255,255,255,0.06),transparent_30%)]" />

      <div className="pointer-events-none absolute left-[-20%] top-[18%] h-[2px] w-[40rem] bg-gradient-to-r from-transparent via-white/35 to-transparent blur-[1px] speed-line-1" />
      <div className="pointer-events-none absolute left-[-28%] top-[52%] h-[1px] w-[34rem] bg-gradient-to-r from-transparent via-red-500/42 to-transparent blur-[1px] speed-line-2" />
      <div className="pointer-events-none absolute left-[-12%] bottom-[14%] h-[2px] w-[30rem] bg-gradient-to-r from-transparent via-white/20 to-transparent blur-[1px] speed-line-2" />

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[4%] top-[22%] h-[22rem] w-32 -skew-x-[18deg] bg-red-600/18 blur-3xl ambient-red" />
        <div className="absolute left-[7%] top-[34%] h-[18rem] w-40 rounded-[14px] border border-red-500/10 bg-gradient-to-b from-red-500/10 via-transparent to-transparent -skew-x-[18deg] pulse-block rpm-block" />
        <div className="absolute left-[12%] top-[30%] h-[20rem] w-44 rounded-[14px] border border-white/10 bg-gradient-to-b from-white/10 via-transparent to-transparent -skew-x-[18deg] pulse-block" />
        <div className="absolute left-[-2%] top-[24%] h-[21rem] w-36 -skew-x-[18deg] bg-gradient-to-b from-red-500/20 via-red-700/10 to-transparent blur-sm float-slow pulse-block" />

        <div className="absolute right-[4%] top-[24%] h-72 w-36 -skew-x-[18deg] bg-red-600/12 blur-3xl ambient-red" />
        <div className="absolute right-[9%] top-[38%] h-60 w-36 rounded-[14px] border border-white/10 bg-gradient-to-b from-white/10 via-transparent to-transparent -skew-x-[18deg] pulse-block" />
        <div className="absolute right-[2%] bottom-[8%] h-56 w-32 rounded-[14px] bg-gradient-to-b from-red-500/14 to-transparent -skew-x-[18deg] blur-md pulse-block rpm-block" />
      </div>

      <section className="relative z-10 overflow-hidden border-b border-white/10 px-6 pb-16 pt-24">
        <div className="relative mx-auto max-w-7xl">
          <Link
            href="/voorraad"
            className="inline-flex border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/72 backdrop-blur-sm transition hover:bg-white/10"
          >
            ← Terug naar voorraad
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.18fr_0.82fr]">
            <div className="hero-image-panel">
              <div className="chrome-line" />
              <div className="absolute inset-y-0 left-0 z-10 w-[4px] bg-red-600 shadow-[0_0_28px_rgba(239,68,68,0.68)]" />

              <div className="relative aspect-[16/10]">
                <img
                  src={car.image}
                  alt={car.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/18 to-black/10" />

                <div className="absolute left-5 top-5 border border-white/10 bg-black/45 px-3 py-2 text-[10px] uppercase tracking-[0.28em] text-white/72 backdrop-blur-md">
                  Direct beschikbaar
                </div>

                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.26em] text-white/42">
                      Mazel Selectie
                    </p>
                    <p className="mt-2 text-3xl font-semibold text-white">
                      {car.price}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glow-panel relative overflow-hidden border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm">
              <div className="chrome-line" />
              <div className="absolute inset-y-0 left-0 w-[4px] bg-red-600 shadow-[0_0_28px_rgba(239,68,68,0.68)]" />

              <p className="text-[11px] uppercase tracking-[0.34em] text-white/42">
                Voertuig
              </p>

              <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
                <span className="chrome-text">{car.title}</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-white/68">
                {car.description}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <div className="border border-white/10 bg-black/35 px-4 py-4">
                  <p className="text-sm text-white/38">Bouwjaar</p>
                  <p className="mt-1 text-lg font-semibold text-white">{car.year}</p>
                </div>

                <div className="border border-white/10 bg-black/35 px-4 py-4">
                  <p className="text-sm text-white/38">Kilometerstand</p>
                  <p className="mt-1 text-lg font-semibold text-white">{car.mileage}</p>
                </div>

                <div className="border border-white/10 bg-black/35 px-4 py-4">
                  <p className="text-sm text-white/38">Brandstof</p>
                  <p className="mt-1 text-lg font-semibold text-white">{car.fuel}</p>
                </div>

                <div className="border border-white/10 bg-black/35 px-4 py-4">
                  <p className="text-sm text-white/38">Transmissie</p>
                  <p className="mt-1 text-lg font-semibold text-white">{car.transmission}</p>
                </div>

                <div className="border border-white/10 bg-black/35 px-4 py-4">
                  <p className="text-sm text-white/38">Kleur</p>
                  <p className="mt-1 text-lg font-semibold text-white">{car.color}</p>
                </div>

                <div className="border border-white/10 bg-black/35 px-4 py-4">
                  <p className="text-sm text-white/38">Vermogen</p>
                  <p className="mt-1 text-lg font-semibold text-white">{car.power}</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="border border-white/15 bg-white px-6 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-black transition hover:-translate-y-[1px] hover:shadow-[0_14px_34px_rgba(255,255,255,0.10)]"
                >
                  Vraag informatie aan
                </Link>

                <Link
                  href="/inruilen"
                  className="border border-red-500/30 bg-red-600/10 px-6 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-white transition hover:-translate-y-[1px] hover:bg-red-600/15 hover:shadow-[0_0_30px_rgba(239,68,68,0.18)]"
                >
                  Auto inruilen
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 px-6 py-10">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="glow-panel relative overflow-hidden border border-white/10 bg-black/45 p-8 backdrop-blur-sm">
            <div className="chrome-line" />
            <div className="absolute inset-y-0 left-0 w-[4px] bg-red-600 shadow-[0_0_24px_rgba(239,68,68,0.65)]" />

            <p className="text-[11px] uppercase tracking-[0.34em] text-white/38">
              Omschrijving
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              <span className="chrome-text">Over deze auto</span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-white/66">
              {car.description} Deze pagina is nu handmatig opgebouwd, maar kan
              later eenvoudig gekoppeld worden aan een echte voorraadfeed. Daardoor
              kun je voertuigen automatisch laten inladen zonder alles handmatig
              aan te passen.
            </p>
          </div>

          <div className="glow-panel relative overflow-hidden border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm">
            <div className="chrome-line" />
            <div className="absolute inset-y-0 left-0 w-[4px] bg-red-600 shadow-[0_0_24px_rgba(239,68,68,0.65)]" />

            <p className="text-[11px] uppercase tracking-[0.34em] text-white/38">
              Werkwijze
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              <span className="chrome-text">Duidelijk en snel geregeld</span>
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="border border-white/10 bg-black/35 p-5">
                <p className="text-sm text-white/38">Inruilmogelijkheid</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  Bespreekbaar op aanvraag
                </p>
              </div>

              <div className="border border-white/10 bg-black/35 p-5">
                <p className="text-sm text-white/38">Bezichtiging</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  Op afspraak mogelijk
                </p>
              </div>

              <div className="border border-white/10 bg-black/35 p-5">
                <p className="text-sm text-white/38">Importhulp</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  Ook op aanvraag
                </p>
              </div>

              <div className="border border-white/10 bg-black/35 p-5">
                <p className="text-sm text-white/38">Contact</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  Snel schakelen
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 px-6 pb-14 pt-4">
        <div className="mx-auto max-w-7xl">
          <div className="glow-panel relative overflow-hidden border border-white/10 bg-black/45 backdrop-blur-sm">
            <div className="chrome-line" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-600/75 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-red-600/75 to-transparent" />
            <div className="absolute inset-y-0 left-0 w-[4px] bg-red-600 shadow-[0_0_24px_rgba(239,68,68,0.65)]" />

            <div className="pointer-events-none absolute left-[6%] top-[18%] h-44 w-28 -skew-x-[18deg] bg-red-500/10 blur-2xl" />
            <div className="pointer-events-none absolute right-[7%] bottom-[16%] h-40 w-24 -skew-x-[18deg] bg-red-500/10 blur-2xl" />
            <div className="pointer-events-none absolute left-[42%] top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-white/10 to-transparent lg:block" />

            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="relative border-b border-white/10 p-8 lg:border-b-0 lg:border-r lg:p-12">
                <p className="text-[11px] uppercase tracking-[0.34em] text-white/38">
                  Volgende stap
                </p>

                <h2 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                  <span className="chrome-text">Interesse in deze auto?</span>
                  <span className="block text-white/50">dan schakelen we door.</span>
                </h2>

                <p className="mt-6 max-w-2xl text-lg leading-8 text-white/64">
                  Neem contact op voor beschikbaarheid, bezichtiging, import of
                  inruilmogelijkheden. We houden het overzichtelijk, snel en direct.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    className="border border-white/15 bg-white px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-black transition hover:-translate-y-[1px] hover:shadow-[0_14px_34px_rgba(255,255,255,0.10)]"
                  >
                    Neem contact op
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
                        Duidelijk gepresenteerd en direct zichtbaar.
                      </p>
                    </div>

                    <div>
                      <p className="chrome-text text-3xl font-semibold tracking-tight">
                        Afspraak
                      </p>
                      <p className="mt-3 text-sm leading-7 text-white/56">
                        Bezichtiging mogelijk op afspraak.
                      </p>
                    </div>

                    <div>
                      <p className="chrome-text text-3xl font-semibold tracking-tight">
                        Snel
                      </p>
                      <p className="mt-3 text-sm leading-7 text-white/56">
                        Korte lijnen bij serieuze interesse.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="relative p-8 lg:p-10">
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.035),transparent_52%)]" />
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
                    Geen onnodige omwegen, maar duidelijke communicatie en een aanpak
                    die past bij serieuze interesse.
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