import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  FileText,
  Bug,
  TrendingUp,
  Gavel,
  Search,
  ArrowRight,
  Star,
  X,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { SYMPOSIUM_TRACKS } from '../data/tracks';
import { SymposiumTrack } from '../types';

const TRACK_ICONS: Record<
  SymposiumTrack['iconName'],
  { icon: React.ReactNode; boxClass: string }
> = {
  bot: {
    icon: <Bot className="h-5 w-5 text-[#E11D48]" />,
    boxClass: 'border-rose-200/80 bg-rose-50',
  },
  'file-text': {
    icon: <FileText className="h-5 w-5 text-[#E11D48]" />,
    boxClass: 'border-rose-200/80 bg-rose-50',
  },
  bug: {
    icon: <Bug className="h-5 w-5 text-[#E11D48]" />,
    boxClass: 'border-rose-200/80 bg-rose-50',
  },
  'trending-up': {
    icon: <TrendingUp className="h-5 w-5 text-[#D97706]" />,
    boxClass: 'border-amber-200/80 bg-amber-50',
  },
  gavel: {
    icon: <Gavel className="h-5 w-5 text-[#E11D48]" />,
    boxClass: 'border-rose-200/80 bg-rose-50',
  },
  search: {
    icon: <Search className="h-5 w-5 text-[#E11D48]" />,
    boxClass: 'border-rose-200/80 bg-rose-50',
  },
};

export const SymposiumTracks: React.FC = () => {
  const [selectedTrack, setSelectedTrack] = useState<SymposiumTrack | null>(null);

  return (
    <section
      id="events"
      className="relative scroll-mt-24 overflow-hidden border-y border-rose-100 bg-gradient-to-b from-white via-[#FFF8FA] to-[#FFF2F6] py-16 sm:py-24"
    >
      {/* Subtle Light Blush-Pink Atmospheric Accents */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-rose-100/60 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-12 h-80 w-80 rounded-full bg-pink-100/60 blur-3xl"
        aria-hidden="true"
      />

      {/* Subtle Floating Geometric Symbols (Circle, Triangle, Square) */}
      <svg
        viewBox="0 0 1440 700"
        className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full opacity-45 md:block"
        aria-hidden="true"
        fill="none"
      >
        <circle cx="96" cy="96" r="16" stroke="#F43F5E" strokeOpacity="0.22" strokeWidth="3" />
        <polygon points="1350,82 1368,114 1332,114" stroke="#E11D48" strokeOpacity="0.2" strokeWidth="2.5" />
        <rect x="1310" y="390" width="22" height="22" rx="3" stroke="#FB7185" strokeOpacity="0.22" strokeWidth="2.5" />
        <circle cx="80" cy="480" r="11" stroke="#FB7185" strokeOpacity="0.2" strokeWidth="2.5" />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-3">
            <span className="hidden h-px w-8 bg-rose-200 sm:inline-block" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50/90 px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#111C43] shadow-2xs">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#E11D48] text-white">
                <Star className="h-2.5 w-2.5 fill-current" />
              </span>
              <span>INNOV8'26</span>
            </span>
            <span className="hidden h-px w-8 bg-rose-200 sm:inline-block" aria-hidden="true" />
          </div>

          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111C43] sm:text-4xl">
            INNOV8'26 —{' '}
            <span className="bg-gradient-to-r from-[#E11D48] via-[#BE123C] to-[#9F1239] bg-clip-text text-transparent">
              6 Symposium Tracks
            </span>
          </h2>
          <p className="mt-2 text-sm text-[#687386] sm:text-base">
            Explore. Participate. Innovate.
          </p>
        </div>

        {/* Six Symposium Cards (3-col Desktop, 1-col Mobile) */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {SYMPOSIUM_TRACKS.map((track, idx) => {
            const style = TRACK_ICONS[track.iconName];
            return (
              <motion.button
                key={track.id}
                type="button"
                onClick={() => setSelectedTrack(track)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-rose-200/75 bg-white/92 p-5 text-left shadow-[0_8px_24px_rgba(190,18,60,0.05)] backdrop-blur-xs transition-all duration-200 hover:-translate-y-1 hover:border-rose-300 hover:shadow-[0_14px_34px_rgba(225,29,72,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] sm:p-6"
              >
                {/* Subtle Diagonal Pink Gradient Decoration in Bottom-Right Corner */}
                <div
                  className="pointer-events-none absolute -right-6 -bottom-6 h-28 w-44 -rotate-12 bg-gradient-to-tr from-rose-200/55 via-pink-100/40 to-transparent transition-opacity duration-200 group-hover:opacity-90"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute right-2 -bottom-4 h-16 w-28 -rotate-12 bg-gradient-to-tr from-rose-300/35 to-transparent"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${style.boxClass} shadow-2xs transition-transform duration-200 group-hover:scale-105`}
                    >
                      {style.icon}
                    </div>
                    <span className="rounded-full border border-rose-100 bg-rose-50/70 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#687386]">
                      {track.teamSize}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-base font-bold text-[#111C43] sm:text-lg">
                    {track.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#687386] sm:text-sm">
                    {track.devSummary}
                  </p>
                </div>

                <div className="relative z-10 mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#E11D48]">
                  <span>Learn More</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* =====================================================
            EXPLORE INNOV8'26 CINEMATIC PROMOTIONAL BANNER
        ====================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="relative mt-8 overflow-hidden rounded-2xl border border-rose-200/80 bg-[#FFF5F8] shadow-[0_18px_46px_rgba(190,18,60,0.12)] sm:rounded-3xl"
        >
          {/* Mobile Guard Header Strip (Cleanly stacked above text on < lg) */}
          <div
            className="relative aspect-[16/7] w-full overflow-hidden border-b border-rose-100 bg-cover bg-left bg-no-repeat lg:hidden"
            style={{ backgroundImage: "url('/images/innov8-banner-bg.webp')" }}
            aria-hidden="true"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#FFF5F8] via-transparent to-transparent" />
          </div>

          {/* Desktop Background Image Layer (16:5 wide cinematic framing) */}
          <div
            className="pointer-events-none absolute inset-0 hidden bg-cover bg-left bg-no-repeat lg:block"
            style={{ backgroundImage: "url('/images/innov8-banner-bg.webp')" }}
            aria-hidden="true"
          />

          {/* Subtle Center/Right Contrast Overlay on Desktop */}
          <div
            className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-transparent via-[#FFF5F8]/78 to-[#FFF5F8]/45 lg:block"
            aria-hidden="true"
          />

          {/* Real HTML Text & CTA Content */}
          <div className="relative z-10 flex flex-col items-start justify-between gap-5 px-5 py-6 sm:px-8 sm:py-8 lg:min-h-[210px] lg:flex-row lg:items-center lg:pl-64 xl:pl-72 lg:pr-12">
            <div className="space-y-1.5">
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#111C43] sm:text-3xl">
                Explore{' '}
                <span className="bg-gradient-to-r from-[#E11D48] to-[#BE123C] bg-clip-text text-transparent">
                  INNOV8'26
                </span>
              </h3>
              <p className="max-w-md text-sm text-[#687386] sm:text-base">
                Step into a world of innovation, competition and creativity.
              </p>
            </div>

            <a
              href="https://innov8-26.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E11D48] to-[#BE123C] px-7 py-3 text-sm font-bold text-white shadow-[0_10px_26px_rgba(225,29,72,0.32)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(225,29,72,0.42)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 sm:w-auto"
            >
              <span>Visit Event Portal</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Track Detail Modal */}
      {selectedTrack && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="track-modal-title"
        >
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setSelectedTrack(null)}
          />
          <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-rose-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-rose-100 bg-[#FFF8FA] px-6 py-4">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E11D48]">
                  INNOV8'26 // {selectedTrack.category}
                </span>
                <h3 id="track-modal-title" className="font-display text-xl font-bold text-[#111C43]">
                  {selectedTrack.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTrack(null)}
                className="rounded-lg border border-rose-200 bg-white p-1.5 text-[#687386] hover:text-[#111C43]"
                aria-label="Close track details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 p-6">
              <p className="text-sm text-[#687386]">{selectedTrack.devSummary}</p>
              <div className="rounded-xl border border-rose-100 bg-[#FFF8FA] px-4 py-3 font-mono text-xs text-[#111C43]">
                Team Format: <span className="font-bold">{selectedTrack.teamSize}</span>
              </div>
              <div className="space-y-2">
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#687386]">
                  Evaluation Criteria
                </div>
                <ul className="space-y-1.5">
                  {selectedTrack.rubric.map((r) => (
                    <li key={r} className="flex items-center gap-2 text-xs font-medium text-[#111C43]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E11D48]" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href="https://innov8-26.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E11D48] to-[#BE123C] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95"
              >
                <span>Open INNOV8'26 Portal</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
