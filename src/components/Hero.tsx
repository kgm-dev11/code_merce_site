import React from 'react';
import { motion } from 'framer-motion';
import { CampusImage } from './CampusImage';
import { HeroActions } from './HeroActions';
import { Metrics } from './Metrics';

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="hero-editorial-bg relative overflow-hidden border-b border-slate-200/80"
    >
      {/* Fine Technical Architectural Grid */}
      <div
        className="hero-tech-grid pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
      />

      {/* Delicate Curved Connecting Arc & Restrained Coordinate Nodes (Desktop) */}
      <svg
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block"
        aria-hidden="true"
        fill="none"
      >
        <path
          d="M-40,420 C240,360 420,160 720,140 C980,122 1220,240 1480,150"
          stroke="#4035D8"
          strokeOpacity="0.09"
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />
        <circle cx="485" cy="222" r="4" fill="#4035D8" fillOpacity="0.35" />
        <circle cx="485" cy="222" r="10" stroke="#4035D8" strokeOpacity="0.16" strokeWidth="1" />
        <circle cx="720" cy="140" r="3.5" fill="#079B70" fillOpacity="0.45" />
      </svg>

      {/* Main Hero Canvas with Editorial Right-Aligned Campus Photograph */}
      <div className="relative pt-8 pb-8 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-28">
        <CampusImage variant="desktop" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl space-y-5 lg:max-w-[35rem]">
            {/* Identification Badge + Editorial Technical Annotation */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white/95 px-3.5 py-1.5 text-xs font-medium text-[#111C43] shadow-2xs">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#079B70]" />
                <span>CSBS · Saranathan College of Engineering</span>
              </span>
              <span className="hidden font-mono text-[10px] font-semibold tracking-widest text-[#687386]/80 sm:inline-block">
                10.79° N · 78.70° E
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="font-display font-extrabold tracking-[-0.025em] text-[#111C43] leading-[1.05] text-[clamp(2.05rem,4.4vw,3.6rem)]"
            >
              Where Computer
              <br />
              Science Meets
              <br />
              <span className="bg-gradient-to-r from-[#4035D8] via-[#2563EB] to-[#079B70] bg-clip-text text-transparent">
                Business Strategy.
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="max-w-md text-sm leading-relaxed text-[#687386] sm:text-base"
            >
              Empowering CSBS engineers to build scalable software, master financial technology, and drive business innovation.
            </motion.p>

            {/* Social CTA Buttons */}
            <HeroActions />

            {/* Mobile Campus Photograph */}
            <div className="pt-4 sm:pt-5 lg:hidden">
              <CampusImage variant="mobile" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating Achievement Metrics Panel */}
      <div className="relative z-20 mx-auto max-w-7xl px-4 pt-2 pb-8 sm:px-6 lg:-mt-16 lg:px-8 lg:pt-0 lg:pb-12">
        <Metrics />
      </div>

      {/* Curved, Layered Dark Navy Bottom Wave */}
      <div className="relative z-10 -mt-2 w-full overflow-hidden lg:-mt-10" aria-hidden="true">
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="hidden h-20 w-full lg:block xl:h-24"
        >
          <defs>
            <linearGradient id="navyWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0D1942" />
              <stop offset="55%" stopColor="#172A6E" />
              <stop offset="100%" stopColor="#0D1942" />
            </linearGradient>
          </defs>
          <path
            d="M0,18 C280,55 540,95 920,104 L1440,108 L1440,110 L0,110 Z"
            fill="#1D337F"
            opacity="0.45"
          />
          <path
            d="M0,26 C260,64 510,96 860,108 L1440,110 L0,110 Z"
            fill="url(#navyWaveGrad)"
          />
        </svg>

        <div className="pointer-events-none hidden lg:block">
          <div className="mx-auto -mt-10 flex max-w-7xl items-center justify-between px-8 pb-3.5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-indigo-400/70" />
              <span className="font-mono text-[11px] font-semibold tracking-[0.24em] text-slate-200">
                CODE · INNOVATE · ELEVATE
              </span>
            </div>
            <span className="font-mono text-2xl font-bold tracking-tighter text-slate-400/45">
              &lt;/&gt;
            </span>
          </div>
        </div>

        <div className="bg-[#111C43] py-3 text-center text-white lg:hidden">
          <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-slate-200">
            CODE · INNOVATE · ELEVATE
          </span>
        </div>
      </div>
    </section>
  );
};
