'use client';

import Link from 'next/link';
import { ChangeEvent, useMemo, useState } from 'react';

export default function InruilenPage() {
  const [files, setFiles] = useState<File[]>([]);

  const fileNames = useMemo(() => files.map((file) => file.name), [files]);

  const handleFilesChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files || []);
    setFiles(selectedFiles);
  };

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
              <p className="text-[11px] uppercase tracking-[0.34em] text-white/45">
                Inruilaanvraag
              </p>

              <h1 className="mt-6 max-w-5xl text-6xl font-semibold leading-[0.9] tracking-tight sm:text-7xl xl:text-[6.7rem]">
                <span className="chrome-text">Auto inruilen</span>
                <span className="block text-white/55">zonder gedoe.</span>
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-white/68">
                Wil je jouw huidige auto inruilen? Vul de gegevens in, stuur foto&apos;s
                mee en geef zo duidelijk mogelijk de staat van de auto door. Daarna
                bekijken wij de aanvraag en nemen wij contact op over de mogelijkheden.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/voorraad"
                  className="border border-white/15 bg-white px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-black transition hover:-translate-y-[1px] hover:shadow-[0_14px_34px_rgba(255,255,255,0.10)]"
                >
                  Bekijk voorraad
                </Link>

                <Link
                  href="/contact"
                  className="border border-red-500/30 bg-red-600/10 px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:-translate-y-[1px] hover:bg-red-600/15 hover:shadow-[0_0_30px_rgba(239,68,68,0.18)]"
                >
                  Contact opnemen
                </Link>
              </div>
            </div>

            <div className="glow-panel relative overflow-hidden border border-white/10 bg-white/[0.03] p-9 backdrop-blur-sm">
              <div className="chrome-line" />
              <div className="absolute inset-y-0 left-0 w-[4px] bg-red-600 shadow-[0_0_28px_rgba(239,68,68,0.68)]" />

              <p className="text-[11px] uppercase tracking-[0.34em] text-white/42">
                Aanpak
              </p>

              <div className="mt-6 space-y-6">
                <div>
                  <p className="chrome-text text-3xl font-semibold tracking-tight sm:text-4xl">
                    Kenteken + foto&apos;s
                  </p>
                  <p className="mt-2 text-white/60">
                    Hoe completer de aanvraag, hoe sneller wij kunnen schakelen.
                  </p>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-white/40">
                    E-mail
                  </p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    info@mazelautomotive.nl
                  </p>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-white/40">
                    Werkwijze
                  </p>
                  <p className="mt-2 text-white/62 leading-8">
                    Na ontvangst van de gegevens en foto&apos;s bekijken wij de auto
                    en nemen wij contact op over de mogelijkheden en een indicatie
                    van de inruilwaarde.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 px-6 py-10">
        <div className="mx-auto max-w-7xl">
          <form className="glow-panel relative overflow-hidden border border-white/10 bg-black/45 backdrop-blur-sm">
            <div className="chrome-line" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-600/75 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-red-600/75 to-transparent" />
            <div className="absolute inset-y-0 left-0 w-[4px] bg-red-600 shadow-[0_0_24px_rgba(239,68,68,0.65)]" />

            <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="border-b border-white/10 p-8 lg:border-b-0 lg:border-r lg:p-12">
                <p className="text-[11px] uppercase tracking-[0.34em] text-white/38">
                  Voertuiggegevens
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm text-white/62">Kenteken</span>
                    <input
                      type="text"
                      name="licensePlate"
                      placeholder="Bijv. AB-123-C"
                      className="w-full border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none transition focus:border-red-500/50 focus:bg-white/[0.05]"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm text-white/62">Kilometerstand</span>
                    <input
                      type="text"
                      name="mileage"
                      placeholder="Bijv. 182.450"
                      className="w-full border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none transition focus:border-red-500/50 focus:bg-white/[0.05]"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm text-white/62">Merk</span>
                    <input
                      type="text"
                      name="brand"
                      placeholder="Bijv. BMW"
                      className="w-full border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none transition focus:border-red-500/50 focus:bg-white/[0.05]"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm text-white/62">Model</span>
                    <input
                      type="text"
                      name="model"
                      placeholder="Bijv. 320d Touring"
                      className="w-full border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none transition focus:border-red-500/50 focus:bg-white/[0.05]"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm text-white/62">Bouwjaar</span>
                    <input
                      type="text"
                      name="year"
                      placeholder="Bijv. 2018"
                      className="w-full border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none transition focus:border-red-500/50 focus:bg-white/[0.05]"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm text-white/62">Kleur</span>
                    <input
                      type="text"
                      name="color"
                      placeholder="Bijv. Zwart"
                      className="w-full border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none transition focus:border-red-500/50 focus:bg-white/[0.05]"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm text-white/62">Brandstof</span>
                    <select
                      name="fuel"
                      className="w-full border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none transition focus:border-red-500/50 focus:bg-white/[0.05]"
                      defaultValue=""
                    >
                      <option value="" disabled className="text-black">
                        Kies brandstof
                      </option>
                      <option value="benzine" className="text-black">Benzine</option>
                      <option value="diesel" className="text-black">Diesel</option>
                      <option value="hybride" className="text-black">Hybride</option>
                      <option value="elektrisch" className="text-black">Elektrisch</option>
                      <option value="lpg" className="text-black">LPG</option>
                      <option value="overig" className="text-black">Overig</option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm text-white/62">Transmissie</span>
                    <select
                      name="transmission"
                      className="w-full border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none transition focus:border-red-500/50 focus:bg-white/[0.05]"
                      defaultValue=""
                    >
                      <option value="" disabled className="text-black">
                        Kies transmissie
                      </option>
                      <option value="handgeschakeld" className="text-black">Handgeschakeld</option>
                      <option value="automaat" className="text-black">Automaat</option>
                      <option value="semi-automaat" className="text-black">Semi-automaat</option>
                    </select>
                  </label>
                </div>

                <div className="mt-8">
                  <p className="text-[11px] uppercase tracking-[0.34em] text-white/38">
                    Staat van de auto
                  </p>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 block text-sm text-white/62">Schade aanwezig?</span>
                      <select
                        name="damage"
                        className="w-full border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none transition focus:border-red-500/50 focus:bg-white/[0.05]"
                        defaultValue=""
                      >
                        <option value="" disabled className="text-black">
                          Kies optie
                        </option>
                        <option value="nee" className="text-black">Nee</option>
                        <option value="ja" className="text-black">Ja</option>
                      </select>
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-sm text-white/62">Onderhoudshistorie aanwezig?</span>
                      <select
                        name="history"
                        className="w-full border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none transition focus:border-red-500/50 focus:bg-white/[0.05]"
                        defaultValue=""
                      >
                        <option value="" disabled className="text-black">
                          Kies optie
                        </option>
                        <option value="ja" className="text-black">Ja</option>
                        <option value="gedeeltelijk" className="text-black">Gedeeltelijk</option>
                        <option value="nee" className="text-black">Nee</option>
                      </select>
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-sm text-white/62">Aantal sleutels</span>
                      <input
                        type="text"
                        name="keys"
                        placeholder="Bijv. 2"
                        className="w-full border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none transition focus:border-red-500/50 focus:bg-white/[0.05]"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-sm text-white/62">Technische gebreken?</span>
                      <input
                        type="text"
                        name="defects"
                        placeholder="Kort omschrijven"
                        className="w-full border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none transition focus:border-red-500/50 focus:bg-white/[0.05]"
                      />
                    </label>
                  </div>

                  <label className="mt-4 block">
                    <span className="mb-2 block text-sm text-white/62">Extra opmerkingen</span>
                    <textarea
                      name="notes"
                      rows={5}
                      placeholder="Omschrijf de staat van de auto, schade, bijzonderheden of extra informatie."
                      className="w-full resize-none border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none transition focus:border-red-500/50 focus:bg-white/[0.05]"
                    />
                  </label>
                </div>
              </div>

              <div className="p-8 lg:p-12">
                <p className="text-[11px] uppercase tracking-[0.34em] text-white/38">
                  Contact + foto&apos;s
                </p>

                <div className="mt-6 grid gap-4">
                  <label className="block">
                    <span className="mb-2 block text-sm text-white/62">Naam</span>
                    <input
                      type="text"
                      name="name"
                      placeholder="Volledige naam"
                      className="w-full border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none transition focus:border-red-500/50 focus:bg-white/[0.05]"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm text-white/62">Telefoonnummer</span>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="06..."
                      className="w-full border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none transition focus:border-red-500/50 focus:bg-white/[0.05]"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm text-white/62">E-mailadres</span>
                    <input
                      type="email"
                      name="email"
                      placeholder="naam@email.nl"
                      className="w-full border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none transition focus:border-red-500/50 focus:bg-white/[0.05]"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm text-white/62">
                      Foto&apos;s uploaden
                    </span>
                    <div className="border border-dashed border-white/15 bg-white/[0.03] p-5">
                      <input
                        type="file"
                        name="photos"
                        multiple
                        accept="image/*"
                        onChange={handleFilesChange}
                        className="block w-full text-sm text-white/70 file:mr-4 file:border-0 file:bg-white file:px-4 file:py-3 file:text-sm file:font-semibold file:text-black"
                      />

                      <p className="mt-4 text-sm leading-7 text-white/55">
                        Voeg bij voorkeur foto&apos;s toe van de voorzijde, achterzijde,
                        zijkanten, interieur, dashboard/kilometerstand en eventuele schade.
                      </p>

                      {fileNames.length > 0 && (
                        <div className="mt-4 border-t border-white/10 pt-4">
                          <p className="text-sm font-semibold text-white">
                            Geselecteerde bestanden
                          </p>
                          <ul className="mt-3 space-y-2 text-sm text-white/60">
                            {fileNames.map((name) => (
                              <li key={name}>• {name}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </label>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="text-sm leading-8 text-white/60">
                    Deze aanvraag is bedoeld voor een eerste beoordeling. Voor het
                    daadwerkelijk versturen naar <span className="text-white">info@mazelautomotive.nl</span>
                    en het verwerken van uploads moet nog een backend-koppeling worden aangesloten.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <button
                    type="submit"
                    className="border border-white/15 bg-white px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-black transition hover:-translate-y-[1px] hover:shadow-[0_14px_34px_rgba(255,255,255,0.10)]"
                  >
                    Inruil aanvragen
                  </button>

                  <Link
                    href="/contact"
                    className="border border-red-500/30 bg-red-600/10 px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:-translate-y-[1px] hover:bg-red-600/15 hover:shadow-[0_0_30px_rgba(239,68,68,0.18)]"
                  >
                    Eerst overleggen
                  </Link>
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}