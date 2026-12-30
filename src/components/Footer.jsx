import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-800/80 bg-[#03060d]/90">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Identity */}
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 p-[1.5px]">
                <span className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#070d1e] font-display text-xs font-bold text-white">
                  {PROFILE.monogram}
                </span>
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-white">
                  {PROFILE.name}
                </p>
                <p className="text-xs text-slate-400">
                  B.Tech AI &amp; Data Science · 2023–2027
                </p>
              </div>
            </a>
          </div>

          {/* Nav Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-slate-400 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials & Top */}
          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Puttu Muni Narayana"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition hover:border-violet-400/50 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition hover:border-violet-400/50 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition hover:border-indigo-400/50 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="ml-1 inline-flex h-9 items-center gap-1.5 rounded-lg border border-indigo-400/25 bg-indigo-500/10 px-3 text-xs font-medium text-indigo-200 transition hover:border-violet-400/50 hover:bg-indigo-500/20 hover:text-white"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Top</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>&copy; 2026 {PROFILE.name}. All rights reserved.</p>
          <p>Designed with React &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
