'use client';

import { useEffect, useState } from "react";

export default function MazelAutomotiveWelcomePage() {
  const [mounted, setMounted] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    setMounted(true);

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouse({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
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
    <main className="min-h-screen bg-black text-white overflow-hidden relative">
      <style>{`
        @keyframes introFade {
          0% { opacity: 0; transform: scale(1.04); }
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

        @keyframes letterReveal {
          0% { opacity: 0; transform: translateY(20px) rotateX(30deg); }
          100% { opacity: 1; transform: translateY(0) rotateX(0deg); }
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

        @keyframes engineStart {
          0% { opacity: 1; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.02); }
          100% { opacity: 0; transform: scale(1.08); visibility: hidden; }
        }

        @keyframes ringPulse {
          0%, 100% { opacity: .18; transform: scale(1); }
          50% { opacity: .35; transform: scale(1.08); }
        }

        .page-intro { animation: introFade 1.2s ease forwards; }
        .fade-up { animation: fadeUp 1s ease forwards; }
        .letter { opacity: 0; display: inline-block; animation: letterReveal .55s ease forwards; }
        .float-slow { animation: floatSlow 7s ease-in-out infinite; }
        .pulse-block { animation: heartbeat 3.8s ease-in-out infinite; transform-origin: center; }
        .rpm-block { animation: rpmPulse 2.8s ease-in-out infinite; }
        .ring-pulse { animation: ringPulse 3s ease-in-out infinite; }

        .shimmer::after {
          content: '';
          position: absolute;
          inset: -20%;
          background: linear-gradient(100deg, transparent 35%, rgba(255,255,255,.18) 50%, transparent 65%);
          animation: shimmer 5s linear infinite;
        }

        .speed-line-1 { animation: speedLineOne 5s linear infinite; }
        .speed-line-2 { animation: speedLineTwo 6.5s linear infinite; }
        .engine-start-overlay { animation: engineStart 1.9s cubic-bezier(.25,.9,.3,1) forwards; }

        .chrome-text {
          background: linear-gradient(180deg, #ffffff 0%, #f0f0f0 20%, #9e9e9e 42%, #ffffff 58%, #707070 80%, #f8f8f8 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          text-shadow: 0 0 20px rgba(255,255,255,.08);
        }
      `}</style>

      <div className="engine-start-overlay pointer-events-none absolute inset-0 z-30 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.18),rgba(255,0,0,0.08),rgba(0,0,0,0.96)_65%)]" />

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

      <section className="page-intro relative z-10 min-h-screen flex items-center justify-center px-6">
        <div className="w-full max-w-7xl grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 fade-up" style={{ animationDelay: "0.15s" }}>
            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm tracking-[0.24em] uppercase text-white/70 backdrop-blur-sm">
              Auto inkoop · Verkoop · Import
            </div>

            <div className="space-y-5">
              <div className="relative inline-flex items-center gap-2 rounded-full border border-red-500/15 bg-red-500/5 px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-red-200/85 backdrop-blur-sm overflow-hidden">
                <span className="relative z-10">Strak geregeld. Duidelijk in beeld.</span>
                <span className="absolute right-3 h-2 w-2 rounded-full bg-red-500 ring-pulse" />
              </div>

              <h1 className="text-5xl sm:text-6xl xl:text-7xl font-semibold tracking-tight leading-none">
                <span className="block chrome-text">
                  {["M", "A", "Z", "E", "L"].map((c, i) => (
                    <span
                      key={i}
                      className="letter"
                      style={{ animationDelay: `${0.15 + i * 0.08}s` }}
                    >
                      {c}
                    </span>
                  ))}
                </span>
                <span className="block text-white/90 mt-3 text-3xl sm:text-4xl xl:text-5xl tracking-[0.22em] font-light">
                  {["A", "U", "T", "O", "M", "O", "T", "I", "V", "E"].map((c, i) => (
                    <span
                      key={i}
                      className="letter"
                      style={{ animationDelay: `${0.65 + i * 0.05}s` }}
                    >
                      {c}
                    </span>
                  ))}
                </span>
              </h1>

              <p className="max-w-xl text-white/70 text-lg leading-8">
                Een nette en krachtige uitstraling voor voorraad, importaanvragen en inruil. Gewoon overzichtelijk, snel en goed gepresenteerd.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <button className="rounded-2xl px-6 py-4 bg-white text-black font-semibold hover:scale-[1.02] transition shadow-[0_10px_40px_rgba(255,255,255,.08)]">
                Bekijk voorraad
              </button>
              <button className="rounded-2xl px-6 py-4 border border-white/20 bg-white/5 text-white font-semibold hover:bg-white/10 transition backdrop-blur-sm">
                Import aanvragen
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center lg:justify-end fade-up" style={{ animationDelay: "0.35s" }}>
            <div
              className="relative w-full max-w-2xl aspect-[16/10] rounded-[32px] border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.03] backdrop-blur-sm shadow-2xl overflow-hidden shimmer transition-all duration-300"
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
              
              

              
              

              <div className="absolute inset-0 flex items-center justify-center px-8">
                <div className="flex items-center justify-center">
                  <img
                    src="/images/mazel-logo.svg"
                    alt="Mazel Automotive"
                    className={`max-w-[320px] w-full object-contain transition-all duration-500 ${
                      hovered
                        ? "scale-105 drop-shadow-[0_0_35px_rgba(255,0,0,.45)]"
                        : "drop-shadow-[0_0_20px_rgba(255,255,255,.08)]"
                    }`}
                  />
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/45 px-5 py-4 backdrop-blur-md">
                  <div>
                    <p className="text-xs uppercase tracking-[0.32em] text-white/45">Mazel Automotive</p>
                    <p className="mt-1 text-white/80">Voorraad, import en inruil</p>
                  </div>
                  <div className="h-3 w-24 rounded-full bg-gradient-to-r from-white/50 via-red-500 to-white/20" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
