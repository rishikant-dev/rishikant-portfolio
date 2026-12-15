import { Cpu, Database, Layout, Sparkles, Terminal } from 'lucide-react';
import { skillGroups } from '../data/portfolioData';

const groupIcons = [Terminal, Layout, Database, Sparkles];

export default function SkillsSection() {
  return (
    <section id="skills" className="border-b border-white/10 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-emerald-400">
          <Cpu className="h-3.5 w-3.5" />
          Technical Arsenal
        </div>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Skills &amp; Technologies
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, idx) => {
            const Icon = groupIcons[idx % groupIcons.length];
            return (
              <div
                key={group.title}
                className="rounded-2xl border border-white/10 bg-zinc-900/40 p-5 transition hover:border-white/20 hover:bg-zinc-900/70"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-base font-semibold text-white">
                    {group.title}
                  </h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
