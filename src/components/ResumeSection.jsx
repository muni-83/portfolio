import { Download, Eye, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function ResumeSection({ onOpenResume }) {
  return (
    <section id="resume" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="reveal relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-500/45 via-violet-500/35 to-sky-400/30 p-[1.5px] shadow-[0_30px_80px_-28px_rgba(79,70,229,0.5)]">
          <div className="relative flex flex-col justify-between gap-8 overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[#070e22]/95 px-7 py-9 backdrop-blur-xl sm:px-10 sm:py-11 lg:flex-row lg:items-center">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-violet-600/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-blue-600/18 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative flex items-start gap-5">
              <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-violet-400/30 bg-gradient-to-br from-indigo-500/25 to-violet-600/30 text-violet-200 sm:flex">
                <FileText className="h-7 w-7" />
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-indigo-300">
                  07 / Resume
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Ready to review my full profile?
                </h2>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                  Preview my structured resume right here in the browser or download the PDF copy
                  covering education, AI &amp; ML internship experience, projects, and technical skills.
                </p>
                <p className="mt-2 font-mono text-[11px] text-slate-400">
                  File: {PROFILE.resumeFileName}
                </p>
              </div>
            </div>

            <div className="relative flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/35 bg-indigo-500/12 px-5 py-3 text-sm font-semibold text-indigo-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/60 hover:bg-indigo-500/22 hover:text-white"
              >
                <Eye className="h-4 w-4 text-violet-300" />
                <span>Preview Resume</span>
              </button>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="btn-glow inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white"
              >
                <Download className="h-4 w-4" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
