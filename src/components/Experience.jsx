import { Briefcase, Calendar, CheckCircle2, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { EXPERIENCE_ITEMS } from '../data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          label="Internship Experience"
          title="Hands-on industry"
          highlight="experience"
          subtitle="Applying Artificial Intelligence and Machine Learning concepts to deliver real project outcomes."
        />

        <div className="relative pl-7 sm:pl-10">
          {/* Glowing Vertical Timeline Rail */}
          <div
            className="absolute bottom-2 left-[11px] top-3 w-[2px] rounded-full bg-gradient-to-b from-violet-500 via-indigo-500/70 to-transparent sm:left-[15px]"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {EXPERIENCE_ITEMS.map((item) => (
              <article
                key={item.id}
                className="reveal relative"
              >
                {/* Timeline Node */}
                <span
                  className="absolute -left-7 top-7 flex h-6 w-6 items-center justify-center rounded-full border border-violet-300/60 bg-[#080f23] shadow-[0_0_20px_rgba(124,58,237,0.8)] sm:-left-10 sm:h-8 sm:w-8"
                  aria-hidden="true"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-indigo-400 to-fuchsia-400 sm:h-3 sm:w-3" />
                </span>

                <div className="glass-card glass-card-hover relative overflow-hidden rounded-3xl p-6 sm:p-9">
                  <div
                    className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-indigo-500/15 blur-3xl"
                    aria-hidden="true"
                  />

                  {/* Top Badges Row */}
                  <div className="relative flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/35 bg-violet-500/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-violet-200">
                        <Briefcase className="h-3.5 w-3.5" />
                        {item.badge}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1 font-mono text-[11px] font-medium text-sky-300">
                        <Sparkles className="h-3 w-3" />
                        {item.durationBadge}
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/75 px-3.5 py-1.5 font-mono text-xs text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-indigo-300" />
                      <span>{item.duration}</span>
                    </div>
                  </div>

                  {/* Role & Organization */}
                  <div className="relative mt-5">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-[1.65rem]">
                      {item.position}
                    </h3>
                    <p className="mt-1.5 text-base font-medium text-indigo-300">
                      {item.organization}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="relative mt-5 max-w-3xl text-[15.5px] leading-[1.8] text-slate-300">
                    {item.description}
                  </p>

                  {/* Deliverable Highlight */}
                  <div className="relative mt-6 inline-flex flex-wrap items-center gap-2.5 rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.07] px-4 py-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-emerald-300">
                      Key Submission:
                    </span>
                    <span className="text-sm font-medium text-white">{item.deliverable}</span>
                  </div>

                  {/* Focus Tags */}
                  <div className="relative mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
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
