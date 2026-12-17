import Hero3DScene from './Hero3DScene';
import { profile } from '../data/portfolioData';

export default function Landing() {
  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[100svh] w-full max-w-[1920px] items-center overflow-hidden"
    >
      {/* Ambient glows */}
      <div className="landing-circle1" />
      <div className="landing-circle2" />

      {/* Center 3D WebGL Sculpture + Rim Glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="character-rim" />
        <div className="h-[78svh] w-full max-w-[1200px] opacity-90">
          <Hero3DScene />
        </div>
        <div
          className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#0b080c] via-[#0b080c]/75 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Left / Right Split Hero Typography matching MoncyDev */}
      <div className="relative z-10 mx-auto flex w-[94%] max-w-[1920px] flex-col justify-between gap-14 pt-24 pb-16 lg:flex-row lg:items-center">
        <div className="lg:max-w-[44%]">
          <h2 className="text-[20px] font-normal tracking-[2px] text-[#c2a4ff] sm:text-[26px]">
            Hello! I&apos;m
          </h2>
          <h1 className="mt-2 text-[42px] font-semibold leading-[0.95] tracking-[1px] text-[#eae5ec] sm:text-[58px] xl:text-[68px]">
            {profile.firstName}
            <br />
            <span className="text-[#eae5ec]/90">{profile.lastName}</span>
          </h1>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#work"
              className="rounded-full bg-[#c2a4ff] px-6 py-3 text-xs font-bold tracking-[0.18em] uppercase text-[#0b080c] transition-transform hover:-translate-y-0.5 hover:bg-white"
            >
              Explore Work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/25 bg-[#0b080c]/60 px-6 py-3 text-xs font-bold tracking-[0.18em] uppercase text-[#eae5ec] backdrop-blur-md transition-colors hover:border-[#c2a4ff] hover:text-[#c2a4ff]"
            >
              Get in Touch
            </a>
          </div>
        </div>

        <div className="lg:text-right">
          <h3 className="text-[20px] font-normal tracking-[2px] text-[#c2a4ff] sm:text-[26px]">
            A Creative
          </h3>
          <div className="mt-2 h-[44px] overflow-hidden sm:h-[68px]">
            <div className="role-swap-track flex flex-col text-[26px] font-semibold leading-[44px] tracking-[0.5px] whitespace-nowrap text-white sm:text-[48px] sm:leading-[68px] sm:tracking-[1px]">
              <div className="flex items-center lg:justify-end gap-2 sm:gap-3">
                <span>Full-Stack</span>
                <span className="text-[#c2a4ff]">Developer</span>
              </div>
              <div className="flex items-center lg:justify-end gap-2 sm:gap-3">
                <span>Frontend</span>
                <span className="text-[#c2a4ff]">Engineer</span>
              </div>
            </div>
          </div>
          <p className="mt-3 text-xs font-medium tracking-[0.2em] uppercase text-[#adacac]">
            {profile.location} · B.Tech CSE &apos;27
          </p>
        </div>
      </div>
    </section>
  );
}
