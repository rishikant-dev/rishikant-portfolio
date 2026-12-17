import { useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { projects } from '../data/portfolioData';

export default function Work() {
  const trackRef = useRef(null);

  const scrollTrack = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 560, behavior: 'smooth' });
  };

  return (
    <section id="work" className="relative py-24 overflow-hidden">
      <div className="mx-auto flex w-[94%] max-w-[1920px] flex-wrap items-end justify-between gap-6">
        <h2 className="text-[48px] font-medium leading-none text-[#eae5ec] sm:text-[70px]">
          My <span className="text-[#c2a4ff]">Work</span>
        </h2>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={() => scrollTrack(-1)}
            aria-label="Scroll projects left"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[#eae5ec] transition-colors hover:border-[#c2a4ff] hover:text-[#c2a4ff] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack(1)}
            aria-label="Scroll projects right"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[#eae5ec] transition-colors hover:border-[#c2a4ff] hover:text-[#c2a4ff] cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Horizontal bordered card track matching MoncyDev's work-flex */}
      <div
        ref={trackRef}
        className="mt-14 flex snap-x snap-mandatory overflow-x-auto border-y border-[#363636] scrollbar-thin"
      >
        {projects.map((proj, index) => {
          const isEven = index % 2 === 1;
          return (
            <article
              key={proj.id}
              className={`group flex w-[88vw] shrink-0 snap-start flex-col justify-between gap-8 border-r border-[#363636] p-8 transition-colors hover:bg-white/[0.02] sm:w-[540px] sm:p-12 ${
                isEven ? 'lg:flex-col-reverse' : 'lg:flex-col'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-[44px] font-semibold leading-none text-white/90 tabular-nums sm:text-[52px]">
                    {proj.number}
                  </h3>
                  <div className="text-right">
                    <h4 className="text-lg font-medium text-[#eae5ec]">{proj.title}</h4>
                    <p className="mt-0.5 text-sm font-light text-[#adacac]">{proj.category}</p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#adacac]">{proj.summary}</p>

                <div className="mt-4">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#c2a4ff]">
                    Tools &amp; Stack
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#eae5ec]/80">{proj.tools}</p>
                </div>
              </div>

              {/* Preview Stage Card matching work-image */}
              <div className="relative overflow-hidden rounded-xl border border-white/15 bg-[#120e17] p-6">
                <div
                  className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full blur-3xl opacity-35 transition-opacity duration-300 group-hover:opacity-65"
                  style={{
                    background: `radial-gradient(circle, ${proj.palette[0]}, ${proj.palette[1]})`,
                  }}
                />

                <div className="relative z-10 flex min-h-[168px] flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#c2a4ff]">
                      {proj.previewBadge}
                    </span>
                    <span className="text-[11px] text-emerald-400 font-medium">● Live on Render</span>
                  </div>

                  <div className="my-5 space-y-2 opacity-80">
                    <div className="h-2.5 w-3/4 rounded-full bg-white/15" />
                    <div className="h-2.5 w-1/2 rounded-full bg-[#c2a4ff]/30" />
                    <div className="grid grid-cols-3 gap-2 pt-2">
                      <div className="h-10 rounded-lg border border-white/10 bg-white/[0.04]" />
                      <div className="h-10 rounded-lg border border-white/10 bg-white/[0.04]" />
                      <div className="h-10 rounded-lg border border-white/10 bg-white/[0.04]" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#eae5ec]/80 transition-colors hover:text-[#c2a4ff]"
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub Code</span>
                    </a>

                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open live demo for ${proj.title}`}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#0b080c] text-[#eae5ec] shadow-[0_0_16px_rgba(194,164,255,0.22)] transition-all group-hover:border-[#c2a4ff] group-hover:text-[#c2a4ff]"
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
