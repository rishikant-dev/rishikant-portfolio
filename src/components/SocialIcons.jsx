import { FileText, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function SocialIcons() {
  return (
    <>
      {/* Bottom-left fixed vertical social rail */}
      <div className="fixed bottom-6 left-4 z-30 hidden flex-col gap-5 sm:left-8 md:flex">
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-[#eae5ec]/75 transition-all duration-200 hover:-translate-y-0.5 hover:text-[#c2a4ff]"
        >
          <Github className="h-5 w-5" />
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-[#eae5ec]/75 transition-all duration-200 hover:-translate-y-0.5 hover:text-[#c2a4ff]"
        >
          <Linkedin className="h-5 w-5" />
        </a>
        <a
          href={`mailto:${profile.email}`}
          aria-label="Email"
          className="text-[#eae5ec]/75 transition-all duration-200 hover:-translate-y-0.5 hover:text-[#c2a4ff]"
        >
          <Mail className="h-5 w-5" />
        </a>
      </div>

      {/* Bottom-right fixed Resume / Projects anchor pill matching MoncyDev */}
      <a
        href="#work"
        className="fixed bottom-6 right-4 z-30 hidden items-center gap-2 rounded-full border border-white/15 bg-[#0b080c]/75 px-4 py-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#eae5ec] backdrop-blur-md transition-all hover:border-[#c2a4ff]/60 hover:text-[#c2a4ff] sm:right-8 md:inline-flex"
      >
        <span>LIVE WORK</span>
        <FileText className="h-3.5 w-3.5 text-[#c2a4ff]" />
      </a>
    </>
  );
}
