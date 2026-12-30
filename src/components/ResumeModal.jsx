import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  SOFT_SKILLS,
} from '../data/portfolio';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#02050c]/85 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-indigo-400/25 bg-[#080f23] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.94)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#060c1d] px-5 py-3.5 sm:px-6">
          <div className="min-w-0">
            <h3 id="resume-modal-title" className="font-display text-base font-semibold text-white">
              Resume Preview — {PROFILE.name}
            </h3>
            <p className="truncate font-mono text-[11px] text-slate-400">
              {PROFILE.resumeFileName}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-indigo-400/50 hover:text-white"
            >
              <Printer className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="btn-glow inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 transition hover:border-violet-400/50 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Sheet */}
        <div className="overflow-y-auto bg-slate-900/60 p-4 sm:p-6">
          <div
            id="printable-resume"
            className="mx-auto max-w-[720px] rounded-2xl bg-white p-7 text-slate-900 shadow-2xl sm:p-9"
          >
            {/* Header */}
            <header className="border-b-2 border-indigo-600 pb-4">
              <h1 className="font-display text-2xl font-bold tracking-tight text-[#0b1530] sm:text-3xl">
                {PROFILE.name.toUpperCase()}
              </h1>
              <p className="mt-1 text-xs font-medium text-indigo-700 sm:text-sm">
                {PROFILE.roleSummary}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-[11.5px] text-slate-600">
                <span>{PROFILE.email}</span>
                <span>|</span>
                <span>{PROFILE.phone}</span>
                <span>|</span>
                <span>{PROFILE.location}</span>
                <span>|</span>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="text-indigo-700 underline">
                  LinkedIn
                </a>
                <span>|</span>
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="text-indigo-700 underline">
                  GitHub
                </a>
              </div>
            </header>

            <div className="mt-5 space-y-5 text-[12.5px] leading-relaxed">
              {/* Summary */}
              <section>
                <h2 className="border-b border-slate-200 pb-1 font-display text-xs font-bold uppercase tracking-wider text-[#0b1530]">
                  Professional Summary
                </h2>
                <p className="mt-2 text-slate-700">{PROFILE.aboutBio}</p>
              </section>

              {/* Education */}
              <section>
                <h2 className="border-b border-slate-200 pb-1 font-display text-xs font-bold uppercase tracking-wider text-[#0b1530]">
                  Education
                </h2>
                <div className="mt-2 space-y-2.5">
                  {EDUCATION_ITEMS.map((edu) => (
                    <div key={edu.id} className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <p className="font-semibold text-[#0b1530]">{edu.degree}</p>
                        <p className="text-slate-600">{edu.institution}</p>
                      </div>
                      <p className="font-mono text-[11px] font-semibold text-indigo-700">
                        {edu.id === 'btech' ? `${edu.period} | ${edu.scoreLabel}` : edu.scoreLabel}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Experience */}
              <section>
                <h2 className="border-b border-slate-200 pb-1 font-display text-xs font-bold uppercase tracking-wider text-[#0b1530]">
                  Internship Experience
                </h2>
                {EXPERIENCE_ITEMS.map((exp) => (
                  <div key={exp.id} className="mt-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-[#0b1530]">{exp.position}</p>
                      <span className="font-mono text-[11px] font-semibold text-indigo-700">
                        {exp.duration}
                      </span>
                    </div>
                    <p className="text-slate-600">{exp.organization} · {exp.durationBadge}</p>
                    <p className="mt-1 text-slate-700">{exp.description}</p>
                  </div>
                ))}
              </section>

              {/* Projects */}
              <section>
                <h2 className="border-b border-slate-200 pb-1 font-display text-xs font-bold uppercase tracking-wider text-[#0b1530]">
                  Projects
                </h2>
                <div className="mt-2 space-y-2.5">
                  {PROJECTS.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-[#0b1530]">{proj.title}</p>
                        <span className="text-[11px] text-indigo-700">
                          {proj.technologies.join(', ')}
                        </span>
                      </div>
                      <p className="text-[11px] font-medium text-slate-500">
                        Application: {proj.application}
                      </p>
                      <p className="text-slate-700">{proj.shortDescription}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Technical Skills */}
              <section>
                <h2 className="border-b border-slate-200 pb-1 font-display text-xs font-bold uppercase tracking-wider text-[#0b1530]">
                  Technical Skills
                </h2>
                <div className="mt-2 grid gap-1 text-slate-700">
                  {SKILL_GROUPS.map((group) => (
                    <p key={group.id}>
                      <span className="font-semibold text-[#0b1530]">{group.category}: </span>
                      {group.skills.map((s) => s.name).join(', ')}
                    </p>
                  ))}
                </div>
              </section>

              {/* Soft Skills */}
              <section>
                <h2 className="border-b border-slate-200 pb-1 font-display text-xs font-bold uppercase tracking-wider text-[#0b1530]">
                  Soft Skills
                </h2>
                <p className="mt-2 text-slate-700">
                  {SOFT_SKILLS.map((s) => s.name).join(' · ')}
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
