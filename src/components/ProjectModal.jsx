import { useEffect } from 'react';
import { CheckCircle2, Github, Info, Layers, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasDedicatedRepo = Boolean(project.repoUrl);
  const githubHref = project.repoUrl || project.githubProfileUrl;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#02050c]/80 p-4 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-indigo-400/25 bg-[#080f23] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.92)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#080f23] via-[#080f23]/30 to-transparent"
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#050a18]/80 text-slate-200 backdrop-blur-md transition hover:border-violet-400/60 hover:bg-violet-500/20 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-4 left-6 right-6">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-violet-300">
              <Layers className="h-3.5 w-3.5" />
              <span>
                Project {project.index} · {project.category}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-2xl font-bold text-white sm:text-[1.75rem]"
            >
              {project.title}
            </h3>
          </div>
        </div>

        {/* Body */}
        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
              Overview
            </h4>
            <p className="mt-2 text-[15px] leading-[1.75] text-slate-200">
              {project.overview}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-400">
                Application Domain
              </p>
              <p className="mt-1.5 text-sm font-medium text-white">{project.application}</p>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-400">
                Technologies Used
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-indigo-400/25 bg-indigo-500/12 px-2 py-0.5 font-mono text-[11px] text-indigo-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
              Key Highlights
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.architectureNote && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-indigo-400/20 bg-indigo-500/[0.08] px-4 py-3 text-xs text-indigo-200">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-indigo-300" />
              <span>{project.architectureNote}</span>
            </div>
          )}

          {/* Footer Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
            <p className="text-xs text-slate-400">
              {hasDedicatedRepo
                ? 'Source repository available on GitHub.'
                : 'Explore code and updates on Puttu’s GitHub profile.'}
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-white"
              >
                <Github className="h-4 w-4" />
                <span>{hasDedicatedRepo ? 'View Repository' : 'Visit GitHub Profile'}</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
