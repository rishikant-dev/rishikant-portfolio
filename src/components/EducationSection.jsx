import { Award, GraduationCap } from 'lucide-react';
import { certifications, education } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section id="education" className="border-b border-white/10 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-emerald-400">
              <GraduationCap className="h-3.5 w-3.5" />
              Academic Background
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Education
            </h2>

            <div className="mt-6 space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.institution}
                  className="rounded-2xl border border-white/10 bg-zinc-900/40 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-emerald-400">
                      {edu.period}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-medium text-zinc-200">
                      {edu.score}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    {edu.institution}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-emerald-400">
              <Award className="h-3.5 w-3.5" />
              Verified Credentials
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Certifications
            </h2>

            <div className="mt-6 space-y-3">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-zinc-900/40 p-4 transition hover:border-emerald-500/30"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                      <Award className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        {cert.title}
                      </h3>
                      <p className="text-xs text-zinc-400">{cert.issuer}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-zinc-400">
                    {cert.year}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
