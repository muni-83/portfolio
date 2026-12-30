import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import NeuralCanvas from './NeuralCanvas';
import { HERO_HIGHLIGHTS, PROFILE } from '../data/portfolio';

function useTypewriter(words) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState(words[0] || '');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayed(words[0] || '');
      return;
    }

    const fullText = words[index % words.length];
    let timeoutId;

    if (!deleting && displayed === fullText) {
      timeoutId = setTimeout(() => setDeleting(true), 2100);
    } else if (deleting && displayed === '') {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
    } else {
      const stepMs = deleting ? 32 : 58;
      timeoutId = setTimeout(() => {
        setDisplayed(
          deleting
            ? fullText.slice(0, displayed.length - 1)
            : fullText.slice(0, displayed.length + 1)
        );
      }, stepMs);
    }

    return () => clearTimeout(timeoutId);
  }, [displayed, deleting, index, words]);

  return displayed;
}

export default function Hero() {
  const animatedRole = useTypewriter(PROFILE.animatedRoles);

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-20"
    >
      <NeuralCanvas />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Narrative & CTAs */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-500/[0.08] px-4 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[11px] font-medium tracking-wide text-emerald-300 sm:text-xs">
                {PROFILE.availabilityBadge}
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]">
              <span className="block text-slate-300 text-lg font-medium tracking-normal sm:text-xl mb-2">
                Hello, I&apos;m
              </span>
              <span className="text-gradient">{PROFILE.name}</span>
            </h1>

            {/* Animated Role Switcher */}
            <div className="mt-4 flex min-h-[2.25rem] items-center gap-2 font-mono text-base font-medium text-indigo-300 sm:text-lg">
              <span className="text-violet-400" aria-hidden="true">
                &gt;_
              </span>
              <span aria-live="polite">{animatedRole}</span>
              <span
                className="animate-caret inline-block h-5 w-[2px] bg-violet-400 align-middle"
                aria-hidden="true"
              />
            </div>

            <p className="mt-2 text-xs font-medium tracking-wide text-slate-400 sm:text-[13px]">
              {PROFILE.roleSummary}
            </p>

            <p className="mt-6 max-w-2xl text-[15px] leading-[1.78] text-slate-300 sm:text-base">
              {PROFILE.heroIntro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="btn-glow inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/35 bg-indigo-500/10 px-5 py-3 text-sm font-semibold text-indigo-100 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/60 hover:bg-indigo-500/20 hover:text-white"
              >
                <Download className="h-4 w-4 text-violet-300" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/50 px-5 py-3 text-sm font-medium text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-500 hover:bg-slate-800/70 hover:text-white"
              >
                <Mail className="h-4 w-4 text-slate-400" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Icons */}
            <div className="mt-7 flex items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">
                Connect
              </span>
              <span className="h-px w-8 bg-slate-800" aria-hidden="true" />
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile of Puttu Muni Narayana"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/65 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white hover:shadow-[0_0_20px_-6px_rgba(124,58,237,0.7)]"
              >
                <Github className="h-[18px] w-[18px]" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile of Puttu Muni Narayana"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/65 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/50 hover:bg-indigo-500/15 hover:text-white hover:shadow-[0_0_20px_-6px_rgba(79,70,229,0.7)]"
              >
                <Linkedin className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          {/* Right Column: Developer Avatar Showcase */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-[330px] sm:max-w-[360px]">
              {/* Back Halo Glow */}
              <div
                className="absolute -inset-6 rounded-[2.5rem] opacity-70 blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle at 30% 25%, rgba(79, 70, 229, 0.45), transparent 60%), radial-gradient(circle at 75% 78%, rgba(147, 51, 234, 0.42), transparent 60%)',
                }}
                aria-hidden="true"
              />

              {/* Outer Gradient Ring Card */}
              <div className="relative rounded-[2rem] bg-gradient-to-br from-indigo-500/55 via-violet-500/35 to-sky-400/35 p-[1.5px] shadow-[0_30px_80px_-20px_rgba(30,41,99,0.85)]">
                <div className="overflow-hidden rounded-[calc(2rem-1.5px)] bg-[#070d1e] p-2.5">
                  <div className="relative aspect-square overflow-hidden rounded-[1.4rem] bg-slate-950">
                    <img
                      src={PROFILE.avatarImage}
                      alt="Portrait photo of Puttu Muni Narayana"
                      className="h-full w-full object-cover object-[center_18%]"
                      loading="eager"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04070f]/60 via-transparent to-indigo-950/15"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>

              {/* Floating Tech Chip 1 */}
              <div className="animate-float-gentle absolute -left-3 bottom-8 flex items-center gap-2.5 rounded-2xl border border-indigo-400/25 bg-[#091125]/92 px-3.5 py-2.5 shadow-[0_18px_38px_-14px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:-left-8">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500/25 to-violet-500/25 text-indigo-300">
                  <BrainCircuit className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-semibold text-white">AI &amp; Data Science</p>
                  <p className="font-mono text-[10px] text-slate-400">B.Tech · 2023–2027</p>
                </div>
              </div>

              {/* Floating Tech Chip 2 */}
              <div className="animate-float-gentle-delayed absolute -right-2 top-8 flex items-center gap-2 rounded-2xl border border-violet-400/25 bg-[#0b1024]/92 px-3 py-2 shadow-[0_18px_38px_-14px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:-right-7">
                <Code2 className="h-4 w-4 text-violet-300" />
                <span className="font-mono text-[11px] font-medium text-slate-200">
                  Python · ML · CV
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Quick-Stats Ribbon */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:mt-16 sm:grid-cols-4 sm:gap-4">
          {HERO_HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="glass-card glass-card-hover rounded-2xl px-5 py-4 text-center sm:text-left"
            >
              <p className="font-display text-2xl font-bold tracking-tight text-white sm:text-[1.7rem]">
                {item.value}
              </p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Subtle Scroll Indicator */}
        <div className="mt-10 hidden justify-center lg:flex">
          <a
            href="#about"
            className="group inline-flex flex-col items-center gap-1.5 text-slate-500 transition hover:text-indigo-300"
            aria-label="Scroll to About Me section"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Scroll</span>
            <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
