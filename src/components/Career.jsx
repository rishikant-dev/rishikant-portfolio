import { useEffect, useRef, useState } from 'react';
import { careerTimeline } from '../data/portfolioData';

export default function Career() {
  const timelineRef = useRef(null);
  const [fillPct, setFillPct] = useState(35);

  useEffect(() => {
    const update = () => {
      const el = timelineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = Math.min(1, Math.max(0.12, (vh * 0.65 - rect.top) / Math.max(1, rect.height)));
      setFillPct(Math.round(progress * 100));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section
      id="career"
      className="relative mx-auto w-[90%] max-w-[1320px] py-28 md:px-10"
    >
      <h2 className="mx-auto mb-20 max-w-2xl bg-gradient-to-t from-[#7f40ff] to-white bg-clip-text text-center text-[42px] font-normal leading-tight text-transparent sm:text-[64px]">
        My career <span className="font-light">&amp; experience</span>
      </h2>

      <div ref={timelineRef} className="relative mx-auto flex flex-col gap-16 md:gap-20">
        {/* Center Vertical Glowing Line */}
        <div
          className="pointer-events-none absolute top-0 left-3 md:left-1/2 md:-translate-x-1/2 h-full w-[3px] bg-white/10"
          aria-hidden="true"
        >
          <div
            className="relative w-full bg-gradient-to-t from-[#aa42ff] via-[#c2a4ff] to-transparent transition-[height] duration-150"
            style={{ height: `${fillPct}%` }}
          >
            <span className="career-orb absolute bottom-0 left-1/2 h-3 w-3 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#c2a4ff]" />
          </div>
        </div>

        {careerTimeline.map((item) => (
          <div
            key={item.role}
            className="relative flex flex-col justify-between gap-6 pl-10 md:flex-row md:items-start md:pl-0"
          >
            <div className="flex flex-col justify-between gap-3 md:w-[43%] md:flex-row md:items-baseline">
              <div>
                <h3 className="text-[26px] font-medium leading-tight text-[#eae5ec] sm:text-[32px]">
                  {item.role}
                </h3>
                <h4 className="mt-1.5 text-base font-normal tracking-wide text-[#c2a4ff] sm:text-lg">
                  {item.company}
                </h4>
              </div>
              <span className="shrink-0 text-xl font-semibold text-white/80 tabular-nums sm:text-2xl">
                {item.year}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#adacac] md:w-[43%] sm:text-base">
              {item.summary}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
