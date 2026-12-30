import { ArrowUpRight, Github, Layers } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { PROJECTS } from '../data/portfolio';

export default function Projects({ onSelectProject }) {
  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          label="Featured Projects"
          title="Selected work &"
          highlight="AI builds"
          subtitle="Projects across computer vision, supervised machine learning, and modern web development. Select any card for a full overview."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => {
            const hasDedicatedRepo = Boolean(project.repoUrl);
            const githubHref = project.repoUrl || project.githubProfileUrl;
            const githubLabel = hasDedicatedRepo ? 'View Code' : 'GitHub';
            const githubTitle = hasDedicatedRepo
              ? `View ${project.title} source code on GitHub`
              : 'Visit Puttu Muni Narayana on GitHub';

            return (
              <article
                key={project.id}
                style={{ transitionDelay: `${idx * 80}ms` }}
                className="reveal glass-card glass-card-hover group flex h-full flex-col overflow-hidden rounded-3xl"
              >
                {/* Project Visual Header */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-950 text-left"
                  aria-label={`Open details for ${project.title}`}
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081022] via-[#081022]/25 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="rounded-full border border-white/15 bg-[#050a18]/80 px-2.5 py-1 font-mono text-[10.5px] font-semibold tracking-wider text-violet-200 backdrop-blur-md">
                      {project.index}
                    </span>
                    {project.isCurrentSite && (
                      <span className="rounded-full border border-emerald-400/30 bg-emerald-950/75 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-300 backdrop-blur-md">
                        Live Site
                      </span>
                    )}
                  </div>
                </button>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="inline-flex w-fit items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-indigo-300">
                    <Layers className="h-3.5 w-3.5 text-violet-400" />
                    <span>{project.category}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-bold leading-snug text-white transition-colors group-hover:text-violet-200">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.7] text-slate-300">
                    {project.shortDescription}
                  </p>

                  {/* Application Callout */}
                  <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                      Application
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-200">
                      {project.application}
                    </p>
                  </div>

                  {/* Tech Chips */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-indigo-400/20 bg-indigo-500/[0.09] px-2.5 py-1 font-mono text-[11px] font-medium text-indigo-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-auto flex items-center gap-2.5 pt-6">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="btn-glow inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
                    >
                      <span>Project Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href={githubHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={githubTitle}
                      aria-label={githubTitle}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/70 px-3.5 py-2.5 text-xs font-medium text-slate-200 transition hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>{githubLabel}</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
