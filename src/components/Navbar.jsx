import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-800/80 bg-[#04070f]/82 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8"
        aria-label="Primary navigation"
      >
        {/* Monogram Brand */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus-visible:rounded-lg"
          aria-label="Puttu Muni Narayana Home"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-600 to-purple-600 p-[1.5px] shadow-[0_0_20px_-6px_rgba(124,58,237,0.75)] transition-transform duration-200 group-hover:scale-105">
            <span className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#070d1e] font-display text-xs font-bold tracking-wider text-white">
              {PROFILE.monogram}
            </span>
          </span>
          <div className="hidden leading-tight sm:block">
            <p className="font-display text-sm font-semibold tracking-tight text-white">
              {PROFILE.name}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-indigo-300/80">
              AI &amp; Data Science
            </p>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.03] px-2 py-1.5 backdrop-blur-md lg:flex">
          {NAV_LINKS.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeSection === id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative block rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600/35 to-violet-600/35 text-white shadow-[inset_0_0_0_1px_rgba(167,139,250,0.35)]'
                      : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            className="hidden items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/12 px-4 py-2 text-xs font-semibold tracking-wide text-violet-200 transition-all duration-200 hover:border-violet-400/60 hover:bg-violet-500/22 hover:text-white sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/70 text-slate-200 transition hover:border-violet-400/50 hover:text-white lg:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-slate-800/80 bg-[#050a18]/95 px-5 pb-6 pt-4 backdrop-blur-2xl lg:hidden">
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => {
              const id = link.href.slice(1);
              const isActive = activeSection === id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? 'border border-violet-400/30 bg-violet-500/15 text-white'
                        : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            onClick={() => setMenuOpen(false)}
            className="btn-glow mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </a>
        </div>
      )}
    </header>
  );
}
