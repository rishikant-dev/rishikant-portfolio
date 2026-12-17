import { useState } from 'react';
import { whatIDo } from '../data/portfolioData';

export default function WhatIDo() {
  const [activeId, setActiveId] = useState('develop');

  return (
    <section
      id="whatido"
      className="relative mx-auto flex min-h-[85svh] w-[94%] max-w-[1920px] flex-col items-center justify-between gap-14 py-24 lg:flex-row"
    >
      {/* Left Oversized Heading matching MoncyDev */}
      <div className="w-full lg:w-[45%]">
        <h2 className="text-[48px] font-semibold leading-[0.95] text-[#eae5ec] sm:text-[68px] xl:text-[84px]">
          WHAT I <br />
          <span className="inline-flex items-baseline gap-3">
            <span className="italic text-[#eae5ec]">DO</span>
            <span className="h-3 w-3 rounded-full bg-[#c2a4ff]" />
          </span>
        </h2>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-[#adacac] sm:text-base">
          Hover or tap either discipline card to inspect the tools, frameworks, and architectures I use to ship production web software.
        </p>
      </div>

      {/* Right Stacked Dashed Crosshair Boxes */}
      <div className="flex w-full max-w-[540px] flex-col gap-5 lg:w-[50%]">
        {whatIDo.map((item) => {
          const isActive = activeId === item.id;
          return (
            <div
              key={item.id}
              onMouseEnter={() => setActiveId(item.id)}
              onClick={() => setActiveId(item.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setActiveId(item.id);
              }}
              className={`what-box-card cursor-pointer px-7 py-8 sm:px-10 ${
                isActive ? 'min-h-[270px] border-[#c2a4ff]/65 bg-[#c2a4ff]/[0.04]' : 'min-h-[160px]'
              }`}
            >
              <span className="what-corner-tl" aria-hidden="true" />
              <span className="what-corner-br" aria-hidden="true" />

              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[28px] font-semibold tracking-[1.5px] text-white sm:text-[36px]">
                  {item.title}
                </h3>
                <span className="text-xs uppercase tracking-[0.2em] text-[#c2a4ff]">
                  {isActive ? 'Active' : 'Inspect'}
                </span>
              </div>

              <h4 className="mt-1 text-xs font-light tracking-[1px] text-white/50 uppercase">
                {item.subtitle}
              </h4>

              <p
                className={`mt-4 text-sm leading-relaxed text-[#adacac] transition-opacity duration-300 ${
                  isActive ? 'opacity-100' : 'line-clamp-2 opacity-65'
                }`}
              >
                {item.description}
              </p>

              {isActive && (
                <div className="mt-5">
                  <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
                    Skillset &amp; Tools
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/25 bg-white/[0.06] px-3 py-1 text-xs font-medium text-[#eae5ec]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
