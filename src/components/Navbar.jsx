import HoverLink from './HoverLink';
import { profile } from '../data/portfolioData';

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0b080c] via-[#0b080c]/75 to-transparent"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex w-[94%] max-w-[1920px] items-center justify-between gap-3 py-5 text-sm md:py-6 md:text-base">
        <a
          href="#top"
          className="shrink-0 text-xs font-bold tracking-[0.14em] uppercase text-[#eae5ec] transition-colors hover:text-[#c2a4ff] sm:text-base sm:tracking-[0.2em]"
        >
          {profile.brand}
        </a>

        <a
          href={`mailto:${profile.email}`}
          className="hidden text-sm font-medium tracking-wide text-[#eae5ec]/80 lg:inline-flex"
        >
          <HoverLink text={profile.email} />
        </a>

        <nav className="flex shrink-0 items-center gap-3.5 text-[11px] font-semibold tracking-[0.1em] uppercase sm:gap-8 sm:text-sm sm:tracking-[0.16em]">
          <HoverLink href="#about" text="ABOUT" />
          <HoverLink href="#work" text="WORK" />
          <HoverLink href="#contact" text="CONTACT" />
        </nav>
      </div>
    </header>
  );
}
