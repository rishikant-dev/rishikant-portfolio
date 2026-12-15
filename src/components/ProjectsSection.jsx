import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  FolderGit2,
  Layers,
  PlugZap,
  X,
} from 'lucide-react';
import { projects } from '../data/portfolioData';

const accentStyles = {
  emerald: {
    badge: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    glow: 'hover:border-emerald-500/40',
    dot: 'bg-emerald-400',
  },
  cyan: {
    badge: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
    glow: 'hover:border-cyan-500/40',
    dot: 'bg-cyan-400',
  },
  amber: {
    badge: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
    glow: 'hover:border-amber-500/40',
    dot: 'bg-amber-400',
  },
  violet: {
    badge: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
    glow: 'hover:border-violet-500/40',
    dot: 'bg-violet-400',
  },
};

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const categories = useMemo(
    () => ['All', ...new Set(projects.map((project) => project.category))],
    []
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="border-b border-white/10 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-emerald-400">
              <Layers className="h-3.5 w-3.5" />
              Featured Work &amp; Builds
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Projects Portfolio
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400 sm:text-base">
              Every project from my resume is showcased below with dedicated
              integration slots so live apps, repos, and demos can be plugged
              directly into this site.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-medium transition ${
                    active
                      ? 'bg-emerald-500 text-zinc-950'
                      : 'border border-white/10 bg-white/5 text-zinc-300 hover:border-white/20 hover:bg-white/10'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => {
            const style = accentStyles[project.accent] || accentStyles.emerald;
            const hasLive = Boolean(project.integration.liveUrl);

            return (
              <article
                key={project.id}
                className={`group flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-900/50 p-6 transition duration-300 hover:-translate-y-0.5 hover:bg-zinc-900/80 ${style.glow}`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${style.badge}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                      {project.shortTag}
                    </span>

                    <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
                      <PlugZap className="h-3 w-3 text-emerald-400" />
                      {hasLive ? 'Live App Connected' : project.integration.status}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-white transition group-hover:text-emerald-300">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-emerald-500 hover:text-zinc-950"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      View Project Details
                    </button>

                    {hasLive && (
                      <a
                        href={project.integration.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/25"
                      >
                        Live Demo
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}

                    <a
                      href={project.integration.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-white/25 hover:text-white"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" />
                      GitHub
                      <ArrowUpRight className="h-3 w-3 opacity-70" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-zinc-950 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                  {selectedProject.category} · {selectedProject.period}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="rounded-lg border border-white/10 p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {selectedProject.summary}
            </p>

            <div className="mt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Key Implemented Features
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selectedProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Technology Stack
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300">
                  <PlugZap className="h-4 w-4" />
                  {selectedProject.integration.liveUrl ? 'Live Deployment & Repository' : 'Project Integration Slot'}
                </span>
                <span className="rounded bg-black/40 px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                  {selectedProject.integration.status}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                {selectedProject.integration.nextStep}
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {selectedProject.integration.liveUrl && (
                  <a
                    href={selectedProject.integration.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-emerald-400"
                  >
                    Open Live App
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={selectedProject.integration.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-white/10"
                >
                  <FolderGit2 className="h-3.5 w-3.5" />
                  View Source on GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
