import React from 'react';
import { ExternalLink, Linkedin, Instagram, Globe, Sparkles } from 'lucide-react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#F5F7FC] text-white">
      {/* Layered Curved Top Edge */}
      <div className="w-full overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-14 lg:h-16"
        >
          <path
            d="M0,44 C320,4 680,68 1080,28 C1260,10 1370,18 1440,30 L1440,72 L0,72 Z"
            fill="#1D337F"
            opacity="0.35"
          />
          <path
            d="M0,52 C360,14 740,72 1120,34 C1280,18 1380,26 1440,38 L1440,72 L0,72 Z"
            fill="#111C43"
          />
        </svg>
      </div>

      {/* Deep Navy Footer Body */}
      <div className="bg-[#111C43] pt-8 pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-8 md:grid-cols-12 md:items-center">
            {/* Brand Logo + Motto + College ID */}
            <div className="space-y-3 md:col-span-5">
              <div className="inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm">
                <Logo size="footer" />
              </div>
              <div className="font-mono text-xs font-semibold tracking-[0.2em] text-emerald-300">
                CODE · INNOVATE · ELEVATE
              </div>
              <p className="text-xs leading-relaxed text-slate-300">
                Department of Computer Science &amp; Business Systems (CSBS)
                <br />
                Saranathan College of Engineering, Tiruchirappalli, Tamil Nadu.
              </p>
            </div>

            {/* Navigation Links */}
            <div className="space-y-2.5 md:col-span-3">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Explore
              </div>
              <nav className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-200 sm:flex-col sm:gap-y-2 sm:text-sm" aria-label="Footer Navigation">
                <a href="#events" className="hover:text-white">INNOV8'26 Tracks</a>
                <a href="#timeline" className="hover:text-white">Event History</a>
                <a href="#products" className="hover:text-white">SARASELL &amp; FinTech</a>
                <a href="#leadership" className="hover:text-white">Leadership</a>
                <a href="#resources" className="hover:text-white">Resources Hub</a>
              </nav>
            </div>

            {/* Official Social & Portal Links */}
            <div className="space-y-2.5 md:col-span-4">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Official Portals &amp; Socials
              </div>
              <div className="flex flex-col gap-2.5 text-xs font-medium text-slate-200 sm:text-sm">
                <a
                  href="https://www.linkedin.com/in/codemerce-csbs-6813773aa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Linkedin className="h-4 w-4 text-indigo-300" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Instagram className="h-4 w-4 text-pink-300" />
                  <span>Instagram</span>
                </a>

                <a
                  href="https://innov8-26.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-emerald-300"
                >
                  <Sparkles className="h-4 w-4 text-emerald-300" />
                  <span>INNOV8'26 Event Portal</span>
                  <ExternalLink className="h-3 w-3 opacity-70" />
                </a>

                <a
                  href="https://saranathan.ac.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Globe className="h-4 w-4 text-slate-300" />
                  <span>Saranathan College</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>
              © 2026 CODEMERCE · Dept. of CSBS, Saranathan College of Engineering.
            </p>
            <p className="font-mono text-[11px] font-semibold text-emerald-300">
              By Students For Students
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
