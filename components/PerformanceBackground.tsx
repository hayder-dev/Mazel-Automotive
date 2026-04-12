'use client';

import { useEffect, useState } from 'react';

type PerformanceBackgroundProps = {
  intensity?: 'light' | 'medium' | 'heavy';
};

export default function PerformanceBackground({
  intensity = 'medium',
}: PerformanceBackgroundProps) {
  const [mounted, setMounted] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setMounted(true);

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouse({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const softFactor = intensity === 'light' ? 8 : intensity === 'heavy' ? 16 : 12;
  const mediumFactor = intensity === 'light' ? 14 : intensity === 'heavy' ? 26 : 20;
  const strongFactor = intensity === 'light' ? 20 : intensity === 'heavy' ? 38 : 30;

  const parallaxSoft = mounted
    ? { transform: `translate3d(${mouse.x * softFactor}px, ${mouse.y * softFactor}px, 0)` }
    : undefined;

  const parallaxMedium = mounted
    ? { transform: `translate3d(${mouse.x * mediumFactor}px, ${mouse.y * (mediumFactor - 2)}px, 0)` }
    : undefined;

  const parallaxStrong = mounted
    ? { transform: `translate3d(${mouse.x * strongFactor}px, ${mouse.y * (strongFactor - 6)}px, 0)` }
    : undefined;

  return (
    <>
      <style>{`
        @keyframes heartbeat {
          0%,100% { opacity:.16; transform: scale(1) skewX(-18deg); }
          18% { opacity:.24; transform: scale(1.035) skewX(-18deg); }
          28% { opacity:.16; transform: scale(1) skewX(-18deg); }
          42% { opacity:.32; transform: scale(1.055) skewX(-18deg); }
          58% { opacity:.2; transform: scale(1.015) skewX(-18deg); }
        }

        @keyframes rpmPulse {
          0%, 100% { box-shadow: 0 0 0 rgba(255,0,0,0), 0 0 0 rgba(255,255,255,0); }
          30% { box-shadow: 0 0 18px rgba(255,0,0,.24), 0 0 30px rgba(255,255,255,.04); }
          55% { box-shadow: 0 0 26px rgba(255,0,0,.32), 0 0 44px rgba(255,255,255,.05); }
        }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) rotate(-16deg); }
          50% { transform: translateY(-10px) rotate(-16deg); }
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

        .mazel-pulse-block { animation: heartbeat 3.8s ease-in-out infinite; transform-origin: center; }
        .mazel-rpm-block { animation: rpmPulse 2.8s ease-in-out infinite; }
        .mazel-float-slow { animation: floatSlow 7s ease-in-out infinite; }
        .mazel-speed-line-1 { animation: speedLineOne 5s linear infinite; }
        .mazel-speed-line-2 { animation: speedLineTwo 6.5s linear infinite; }
      `}</style>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,0,0,0.16),transparent_34%),radial-gradient(circle_at_bottom,rgba(255,255,255,0.06),transparent_30%)]" />

      <div className="pointer-events-none absolute left-[-20%] top-[22%] h-[2px] w-[36rem] bg-gradient-to-r from-transparent via-white/35 to-transparent blur-[1px] mazel-speed-line-1" />
      <div className="pointer-events-none absolute left-[-30%] top-[55%] h-[1px] w-[32rem] bg-gradient-to-r from-transparent via-red-500/40 to-transparent blur-[1px] mazel-speed-line-2" />
      <div className="pointer-events-none absolute left-[-10%] bottom-[16%] h-[2px] w-[28rem] bg-gradient-to-r from-transparent via-white/20 to-transparent blur-[1px] mazel-speed-line-2" />

      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-[8%] top-[18%] h-80 w-48 rounded-[14px] border border-red-500/10 bg-gradient-to-b from-red-500/10 via-transparent to-transparent -skew-x-[18deg] mazel-pulse-block mazel-rpm-block"
          style={parallaxSoft}
        />
        <div
          className="absolute left-[16%] top-[24%] h-96 w-56 rounded-[14px] border border-white/10 bg-gradient-to-b from-white/10 via-transparent to-transparent -skew-x-[18deg] mazel-pulse-block"
          style={parallaxMedium}
        />
        <div
          className="absolute left-[-4%] top-[10%] h-72 w-44 rounded-[14px] bg-gradient-to-b from-red-500/20 via-red-700/10 to-transparent -skew-x-[18deg] blur-sm mazel-float-slow mazel-pulse-block"
          style={parallaxStrong}
        />

        <div
          className="absolute right-[-4%] bottom-[2%] h-72 w-44 rounded-[16px] bg-gradient-to-b from-red-500/15 to-transparent -skew-x-[18deg] blur-md mazel-pulse-block mazel-rpm-block"
          style={parallaxSoft}
        />
        <div
          className="absolute right-[8%] bottom-[10%] h-64 w-40 rounded-[16px] border border-white/10 bg-gradient-to-b from-white/10 to-transparent -skew-x-[18deg] mazel-pulse-block"
          style={parallaxMedium}
        />
        <div
          className="absolute right-[18%] bottom-[0%] h-56 w-36 rounded-[16px] border border-red-500/10 bg-gradient-to-b from-red-500/10 to-transparent -skew-x-[18deg] mazel-pulse-block"
          style={parallaxStrong}
        />
      </div>
    </>
  );
}