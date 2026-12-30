import {
  BookOpen,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  Eye,
  FileCode2,
  LineChart,
  Terminal,
  Wrench,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { SKILL_GROUPS } from '../data/portfolio';

const ICON_MAP = {
  Code2,
  BrainCircuit,
  Wrench,
  Terminal,
  Database,
  LineChart,
  Cpu,
  Eye,
  Cloud,
  BookOpen,
  FileCode2,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          label="Technical Skills"
          title="Tools, models &"
          highlight="core stack"
          subtitle="Focused capabilities across programming, machine learning, deep learning, computer vision, and interactive development workflows."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {SKILL_GROUPS.map((group, groupIdx) => {
            const GroupIcon = ICON_MAP[group.icon] || Code2;
            const isTools = group.id === 'tools';

            return (
              <article
                key={group.id}
                style={{ transitionDelay: `${groupIdx * 80}ms` }}
                className={`reveal glass-card relative flex flex-col overflow-hidden rounded-3xl p-6 sm:p-7 ${
                  isTools ? 'lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-gradient-to-br ${group.accent} blur-3xl`}
                  aria-hidden="true"
                />

                <div className="relative mb-6 flex items-start gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500/20 to-violet-600/25 text-indigo-200 shadow-[0_8px_24px_-10px_rgba(79,70,229,0.65)]">
                    <GroupIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {group.category}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <div
                  className={`relative grid gap-3.5 ${
                    isTools ? 'sm:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1'
                  }`}
                >
                  {group.skills.map((skill) => {
                    const SkillIcon = ICON_MAP[skill.icon] || Code2;
                    return (
                      <div
                        key={skill.name}
                        className="group rounded-2xl border border-white/[0.07] bg-slate-950/55 p-4 transition-all duration-250 hover:-translate-y-0.5 hover:border-violet-400/40 hover:bg-slate-900/75"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-300 transition group-hover:bg-violet-500/20 group-hover:text-white">
                              <SkillIcon className="h-4 w-4" />
                            </span>
                            <div>
                              <h4 className="font-display text-[15px] font-semibold text-white">
                                {skill.name}
                              </h4>
                              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-violet-300/85">
                                {skill.focus}
                              </p>
                            </div>
                          </div>
                        </div>
                        <p className="mt-3 text-xs leading-relaxed text-slate-400">
                          {skill.note}
                        </p>
                        {/* Subtle animated indicator track (no fabricated percentages) */}
                        <div
                          className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/85"
                          aria-hidden="true"
                        >
                          <div
                            className={`shimmer-bar h-full w-full rounded-full bg-gradient-to-r ${group.barGradient} opacity-80 transition-opacity duration-200 group-hover:opacity-100`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
