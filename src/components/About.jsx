import { Award, Building2, Calendar, GraduationCap, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { ABOUT_INFO_CARDS, PROFILE } from '../data/portfolio';

const ICON_MAP = {
  GraduationCap,
  Building2,
  Calendar,
  Award,
  Sparkles,
};

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          label="About Me"
          title="Turning data into"
          highlight="intelligent solutions"
          subtitle="A focused undergraduate profile combining academic rigor in AI & Data Science with practical internship and project experience."
        />

        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Narrative Bio Card */}
          <div className="reveal glass-card relative overflow-hidden rounded-3xl p-7 sm:p-9 lg:col-span-6">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-600/15 blur-3xl"
              aria-hidden="true"
            />
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-violet-300">
              Profile Summary
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold text-white">
              Building real-world AI applications with clarity &amp; purpose
            </h3>
            <p className="mt-5 text-[15.5px] leading-[1.82] text-slate-300">
              {PROFILE.aboutBio}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {['Machine Learning', 'Deep Learning', 'Computer Vision', 'Python'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] font-medium text-indigo-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Info Cards Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {ABOUT_INFO_CARDS.map((card, i) => {
              const Icon = ICON_MAP[card.icon] || Sparkles;
              return (
                <div
                  key={card.id}
                  style={{ transitionDelay: `${i * 55}ms` }}
                  className={`reveal glass-card glass-card-hover group rounded-2xl p-5 ${
                    card.spanWide ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/20 bg-gradient-to-br from-indigo-500/20 to-violet-600/20 text-violet-300 transition-transform duration-200 group-hover:scale-105 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
                        {card.label}
                      </p>
                      <p className="mt-1 font-display text-[15.5px] font-semibold leading-snug text-white">
                        {card.value}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
