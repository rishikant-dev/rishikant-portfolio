import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { profile, projects } from '../data/portfolioData';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-grid-pattern"
    >
      <div className="spotlight-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              {profile.graduation} · Open to SWE &amp; Frontend Roles
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {profile.name}
            </h1>

            <p className="mt-4 text-lg font-medium text-emerald-400 sm:text-xl">
              {profile.role}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {profile.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
              >
                Explore All {projects.length} Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/10"
              >
                <Mail className="h-4 w-4 text-emerald-400" />
                Contact Me
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-emerald-400" />
                {profile.location}
              </span>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-white"
              >
                <Github className="h-4 w-4 text-zinc-300" />
                {profile.githubHandle}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-cyan-400" />
                {profile.linkedinHandle}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-zinc-950/90 p-5 shadow-2xl backdrop-blur">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                  <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                  developer.config.js
                </span>
              </div>

              <pre className="mt-4 overflow-x-auto font-mono text-xs leading-6 text-zinc-300">
                <code>
                  <span className="text-zinc-500">// Portfolio &amp; Project Hub</span>
                  {'\n'}
                  <span className="text-emerald-400">const</span> developer = {'{'}
                  {'\n'}
                  {'  '}name:{' '}
                  <span className="text-amber-300">"{profile.name}"</span>,
                  {'\n'}
                  {'  '}focus:{' '}
                  <span className="text-amber-300">"Full-Stack &amp; AI Web Apps"</span>,
                  {'\n'}
                  {'  '}coreStack: [
                  <span className="text-cyan-300">"JavaScript"</span>,{' '}
                  <span className="text-cyan-300">"Node.js"</span>,{' '}
                  <span className="text-cyan-300">"PostgreSQL"</span>],
                  {'\n'}
                  {'  '}aiTools: [
                  <span className="text-cyan-300">"GPT-4o mini"</span>,{' '}
                  <span className="text-cyan-300">"Clerk"</span>],
                  {'\n'}
                  {'  '}projectsHub: [
                  {'\n'}
                  {projects
                    .map((p) => `    "${p.title.split('–')[0].trim()}"`)
                    .join(',\n')}
                  {'\n'}
                  {'  '}],
                  {'\n'}
                  {'}'};
                </code>
              </pre>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
                {profile.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5"
                  >
                    <div className="font-display text-xl font-bold text-white">
                      {stat.value}
                    </div>
                    <div className="text-xs text-zinc-400">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-3 py-2 text-xs text-emerald-300">
                <Sparkles className="h-4 w-4 shrink-0" />
                Modular project slots ready to connect live demos &amp; repos.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
