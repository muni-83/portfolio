import { Award, GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { EDUCATION_ITEMS } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          label="Education"
          title="Academic"
          highlight="timeline"
          subtitle="A consistent academic foundation leading into specialized undergraduate study in Artificial Intelligence and Data Science."
        />

        <div className="relative pl-7 sm:pl-10">
          {/* Timeline Gradient Line */}
          <div
            className="absolute bottom-3 left-[11px] top-3 w-[2px] rounded-full bg-gradient-to-b from-indigo-500 via-violet-500/75 to-sky-400/20 sm:left-[15px]"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {EDUCATION_ITEMS.map((edu, idx) => (
              <article
                key={edu.id}
                style={{ transitionDelay: `${idx * 75}ms` }}
                className="reveal relative"
              >
                {/* Node Icon */}
                <span
                  className="absolute -left-7 top-6 flex h-6 w-6 items-center justify-center rounded-full border border-indigo-300/60 bg-[#080f23] text-indigo-300 shadow-[0_0_18px_rgba(99,102,241,0.75)] sm:-left-10 sm:h-8 sm:w-8"
                  aria-hidden="true"
                >
                  <GraduationCap className="h-3 w-3 sm:h-4 sm:w-4" />
                </span>

                <div className="glass-card glass-card-hover rounded-3xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-indigo-400/25 bg-indigo-500/12 px-3 py-0.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-indigo-200">
                          {edu.badge}
                        </span>
                        <span className="font-mono text-xs text-slate-400">
                          {edu.period}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-[1.35rem]">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-300 sm:text-[15px]">
                        {edu.institution}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                        {edu.note}
                      </p>
                    </div>

                    {/* Score Pill */}
                    <div className="inline-flex shrink-0 items-center gap-2 rounded-2xl border border-violet-400/30 bg-gradient-to-br from-indigo-500/18 to-violet-500/18 px-4 py-2.5">
                      <Award className="h-4 w-4 text-violet-300" />
                      <span className="font-mono text-sm font-semibold text-white">
                        {edu.scoreLabel}
                      </span>
                    </div>
                  </div>

                  {/* Proportional Academic Score Bar */}
                  <div className="mt-5">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800/85">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-400"
                        style={{ width: `${edu.scorePercent}%` }}
                      />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
