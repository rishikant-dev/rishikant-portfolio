import { ArrowUpRight } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Contact() {
  return (
    <footer
      id="contact"
      className="relative mx-auto w-[94%] max-w-[1400px] border-t border-white/10 py-24"
    >
      <h2 className="text-[44px] font-medium uppercase tracking-tight text-[#eae5ec] sm:text-[60px]">
        Contact
      </h2>

      <div className="mt-14 grid gap-12 md:grid-cols-3">
        <div className="space-y-6">
          <div>
            <h4 className="text-sm font-medium uppercase tracking-[0.18em] text-[#eae5ec]/60">
              Email
            </h4>
            <a
              href={`mailto:${profile.email}`}
              className="mt-1.5 inline-block text-lg text-[#eae5ec] transition-colors hover:text-[#c2a4ff]"
            >
              {profile.email}
            </a>
          </div>

          <div>
            <h4 className="text-sm font-medium uppercase tracking-[0.18em] text-[#eae5ec]/60">
              Phone
            </h4>
            <a
              href={`tel:${profile.phone.replace(/\s+/g, '')}`}
              className="mt-1.5 inline-block text-lg text-[#eae5ec] transition-colors hover:text-[#c2a4ff]"
            >
              {profile.phone}
            </a>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-medium uppercase tracking-[0.18em] text-[#eae5ec]/60">
            Social
          </h4>
          <ul className="space-y-3 text-lg">
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b border-white/25 pb-1 transition-colors hover:border-[#c2a4ff] hover:text-[#c2a4ff]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b border-white/25 pb-1 transition-colors hover:border-[#c2a4ff] hover:text-[#c2a4ff]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </li>
            <li>
              <a
                href={profile.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b border-white/25 pb-1 transition-colors hover:border-[#c2a4ff] hover:text-[#c2a4ff]"
              >
                <span>Live Portfolio</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col justify-between gap-6">
          <div>
            <h4 className="text-sm font-medium uppercase tracking-[0.18em] text-[#eae5ec]/60">
              Education
            </h4>
            <p className="mt-1.5 text-base font-medium text-[#eae5ec]">
              {profile.education.degree}
            </p>
            <p className="text-sm text-[#adacac]">
              {profile.education.school} · {profile.education.gpa}
            </p>
          </div>

          <div className="text-sm text-[#adacac]">
            <p className="font-medium text-[#eae5ec]">
              Designed &amp; Built by <span className="text-[#c2a4ff]">{profile.fullName}</span>
            </p>
            <p className="mt-1 text-xs">© {new Date().getFullYear()} · Mathura, India</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
