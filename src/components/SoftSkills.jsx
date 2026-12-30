import { Clock, MessageSquare, Puzzle, Users, Zap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { SOFT_SKILLS } from '../data/portfolio';

const ICON_MAP = {
  Puzzle,
  Zap,
  Users,
  MessageSquare,
  Clock,
};

export default function SoftSkills() {
  return (
    <section id="soft-skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="06"
          label="Soft Skills"
          title="How I work &"
          highlight="collaborate"
          subtitle="Core personal strengths that support effective learning, project execution, and team contribution."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {SOFT_SKILLS.map((skill, idx) => {
            const Icon = ICON_MAP[skill.icon] || Puzzle;
            return (
              <div
                key={skill.name}
                style={{ transitionDelay: `${idx * 55}ms` }}
                className="reveal glass-card glass-card-hover group flex flex-col items-start rounded-2xl p-5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/25 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 text-violet-300 shadow-[0_8px_22px_-12px_rgba(124,58,237,0.75)] transition-transform duration-250 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-[15.5px] font-semibold text-white">
                  {skill.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {skill.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
