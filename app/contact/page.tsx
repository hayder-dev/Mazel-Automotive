import Link from 'next/link';

export default function ContactPage() {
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
          animation: panelGlow 4.8s ease-in-out infinite;
          overflow: hidden;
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

        .location-panel {
          position: relative;
          overflow: hidden;
          background:
            linear-gradient(180deg, rgba(255,255,255,0.035), rgba(255,255,255,0.015));
          animation: panelGlow 4.8s ease-in-out infinite;
        }

        .location-panel::before {
          content: '';
          position: absolute;
          inset: 0;
          border: 1px solid rgba(255,255,255,0.08);
          pointer-events: none;
        }

        .location-panel::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 4px;
          height: 100%;
          background: linear-gradient(
            180deg,
            rgba(239,68,68,0.98) 0%,
            rgba(239,68,68,0.76) 35%,
            rgba(239,68,68,0.92) 100%
          );
          box-shadow: 0 0 28px rgba(239,68,68,0.68);
          pointer-events: none;
        }

        .location-top-run {
          position: absolute;
          top: 0;
          left: 0;
          height: 2px;
          width: 100%;
          overflow: hidden;
          pointer-events: none;
        }

        .location-top-run::after {
          content: '';
          position: absolute;
          top: 0;
          left: -28%;
          width: 34%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(239,68,68,0.95),
            rgba(255,255,255,0.86),
            rgba(239,68,68,0.95),
            transparent
          );
          animation: lineRun 4.9s linear infinite;
          filter: blur(.55px);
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
          <div className="grid items-end gap-12 lg:grid-cols-[1.08fr_0.92fr]">
            <div className="relative">
              

              <h1 className="mt-6 max-w-5xl text-6xl font-semibold leading-[0.9] tracking-tight sm:text-7xl xl:text-[6.7rem]">
                <span className="chrome-text">Contact</span>
                <span className="block text-white/55">zoals het hoort.</span>
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-white/68">
                Heb je interesse in een auto uit onze voorraad, wil je een voertuig laten importeren of ben je benieuwd naar de mogelijkheden voor inruil van jouw huidige auto? Neem dan contact op met Mazel Automotive. Wij staan voor snel schakelen, heldere communicatie en een directe aanpak, zodat je zonder onnodig gedoe weet waar je aan toe bent.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/voorraad"
                  className="border border-white/15 bg-white px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-black transition hover:-translate-y-[1px] hover:shadow-[0_14px_34px_rgba(255,255,255,0.10)]"
                >
                  Bekijk voorraad
                </Link>

                <Link
                  href="/import"
                  className="border border-red-500/30 bg-red-600/10 px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:-translate-y-[1px] hover:bg-red-600/15 hover:shadow-[0_0_30px_rgba(239,68,68,0.18)]"
                >
                  Import aanvragen
                </Link>
              </div>
            </div>

            <div className="location-panel p-9 backdrop-blur-sm">
              <div className="location-top-run" />
              <div className="chrome-line" />

              <p className="text-[11px] uppercase tracking-[0.34em] text-white/42">
                Locatie
              </p>

              <div className="mt-6">
                <p className="chrome-text text-5xl font-semibold tracking-tight sm:text-6xl">
                  Zijtocht 1
                </p>
                <p className="mt-3 text-xl tracking-[0.18em] text-white/58">
                  1507 CD
                </p>
              </div>

              <div className="mt-10 border-t border-white/10 pt-6">
                <p className="max-w-xl text-base leading-8 text-white/62">
                  Bezoek en bezichtiging op afspraak. Deze sectie kunnen we later uitbreiden met een live Google Maps embed, routeknop of directe navigatielink.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 px-6 pb-14 pt-10">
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
                  Direct schakelen
                </p>

                <h2 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                  <span className="chrome-text">Voorraad, import en inruil</span>
                  <span className="block text-white/50">op één lijn.</span>
                </h2>

                <p className="mt-6 max-w-2xl text-lg leading-8 text-white/64">
                  Of je nu direct een auto wilt bekijken, een importwens hebt of jouw huidige auto wilt bespreken voor inruil — bij Mazel Automotive houden we het overzichtelijk, snel en duidelijk.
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
                        Direct
                      </p>
                      <p className="mt-3 text-sm leading-7 text-white/56">
                        Actuele auto’s, snel inzichtelijk en klaar om te bekijken.
                      </p>
                    </div>

                    <div>
                      <p className="chrome-text text-3xl font-semibold tracking-tight">
                        Op maat
                      </p>
                      <p className="mt-3 text-sm leading-7 text-white/56">
                        Zoekopdrachten, importwensen en inruil overzichtelijk besproken.
                      </p>
                    </div>

                    <div>
                      <p className="chrome-text text-3xl font-semibold tracking-tight">
                        Zaanstad
                      </p>
                      <p className="mt-3 text-sm leading-7 text-white/56">
                        Bezoek en bezichtiging op afspraak, duidelijk en direct geregeld.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="relative p-8 lg:p-10">
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.035),transparent_52%)]" />
                  <p className="text-[11px] uppercase tracking-[0.34em] text-white/38">
                    Wij proberen altijd met de beste zorg de diensten te verlenen, maar mocht je onverhoopt toch een vraag of opmerking hebben aarzel niet om contact op te nemen.
                  </p>

                  <div className="mt-5 flex flex-wrap items-end gap-x-8 gap-y-4">
                    <div>
                      <p className="chrome-text text-5xl font-semibold tracking-tight sm:text-6xl">
                        Snel
                      </p>
                    </div>
                    <div>
                      <p className="text-5xl font-semibold tracking-tight text-white/55 sm:text-6xl">
                        transparant
                      </p>
                    </div>
                    <div>
                      <p className="chrome-text text-5xl font-semibold tracking-tight sm:text-6xl">
                        geen gedoe
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 max-w-2xl text-base leading-8 text-white/60">
                    Bij ons is het belangrijk dat de klant altijd goed geïnformeerd is. Geen onnodige omwegen, maar heldere communicatie en snel schakelen.
                    Mocht je vragen hebben over onze speciale diensten of wil je direct iets bespreken, neem dan gerust contact op. 
                    We staan klaar om alles snel en transparant te regelen, zodat je zonder gedoe weet waar je aan toe bent.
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