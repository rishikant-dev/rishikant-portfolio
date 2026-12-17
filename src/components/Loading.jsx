import { useEffect, useState } from 'react';
import { profile } from '../data/portfolioData';

export default function Loading({ onComplete }) {
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        const step = prev < 75 ? 9 : 5;
        return Math.min(100, prev + step);
      });
    }, 35);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (percent === 100) {
      const t = setTimeout(() => {
        setDone(true);
        onComplete?.();
      }, 280);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [percent, onComplete]);

  return (
    <div className={`loading-screen ${done ? 'is-done' : ''}`} aria-hidden={done}>
      <div className="mb-8 flex items-center gap-3 text-[#0b080c]">
        <span className="text-sm font-semibold uppercase tracking-[0.26em]">
          {profile.brand}
        </span>
        <span className="h-2 w-2 rounded-full bg-[#7f40ff]" />
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#5c4e6b]">
          Full-Stack Developer
        </span>
      </div>

      <div className="loading-pill">
        <div className="loading-pill-glow" />
        <div className="relative z-10 flex items-center gap-4 rounded-full bg-[#0b080c] px-8 py-4 text-sm font-medium uppercase tracking-[0.2em] text-[#eae5ec]">
          <span>{percent < 100 ? 'Loading Portfolio' : 'Welcome'}</span>
          <span className="tabular-nums text-[#c2a4ff]">{percent}%</span>
        </div>
      </div>

      <div className="mt-6 h-[2px] w-48 overflow-hidden rounded-full bg-[#0b080c]/15">
        <div
          className="h-full bg-gradient-to-r from-[#7f40ff] to-[#c2a4ff] transition-all duration-75"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
