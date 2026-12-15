import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { experiences } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-white/10 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-emerald-400">
          <Briefcase className="h-3.5 w-3.5" />
          Work History &amp; Training
        </div>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Experience
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {experiences.map((exp) => (
            <div
              key={`${exp.organization}-${exp.role}`}
              className="rounded-2xl border border-white/10 bg-zinc-900/40 p-6 transition hover:border-emerald-500/30"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-0.5 text-xs font-medium text-emerald-300">
                  {exp.type}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                  <Calendar className="h-3.5 w-3.5 text-zinc-500" />
                  {exp.period}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold text-white">{exp.role}</h3>

              <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-zinc-400">
                <span className="font-medium text-zinc-200">
                  {exp.organization}
                </span>
                <span className="inline-flex items-center gap-1 text-xs">
                  <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                  {exp.location}
                </span>
              </div>

              <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
                {exp.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
