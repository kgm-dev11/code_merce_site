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
  Sparkles,
  X,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { SYMPOSIUM_TRACKS } from '../data/tracks';
import { SymposiumTrack } from '../types';

const TRACK_ICON_STYLES: Record<
  SymposiumTrack['iconName'],
  { icon: React.ReactNode; box: string }
> = {
  bot: {
    icon: <Bot className="h-5 w-5 text-[#4035D8]" />,
    box: 'border-indigo-200 bg-indigo-50',
  },
  'file-text': {
    icon: <FileText className="h-5 w-5 text-[#2563EB]" />,
    box: 'border-blue-200 bg-blue-50',
  },
  bug: {
    icon: <Bug className="h-5 w-5 text-[#079B70]" />,
    box: 'border-emerald-200 bg-emerald-50',
  },
  'trending-up': {
    icon: <TrendingUp className="h-5 w-5 text-[#D97706]" />,
    box: 'border-amber-200 bg-amber-50',
  },
  gavel: {
    icon: <Gavel className="h-5 w-5 text-[#079B70]" />,
    box: 'border-emerald-200 bg-emerald-50',
  },
  search: {
    icon: <Search className="h-5 w-5 text-[#4035D8]" />,
    box: 'border-indigo-200 bg-indigo-50',
  },
};

export const SymposiumTracks: React.FC = () => {
  const [selectedTrack, setSelectedTrack] = useState<SymposiumTrack | null>(null);

  return (
    <section id="events" className="scroll-mt-24 border-y border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#079B70]">
            Flagship Symposium
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111C43] sm:text-4xl">
            INNOV8'26 — 6 Symposium Tracks
          </h2>
          <p className="mt-2 text-sm text-[#687386] sm:text-base">
            Explore. Participate. Innovate.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SYMPOSIUM_TRACKS.map((track, idx) => {
            const style = TRACK_ICON_STYLES[track.iconName];
            return (
              <motion.button
                key={track.id}
                type="button"
                onClick={() => setSelectedTrack(track)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="cm-card group flex h-full min-h-[200px] flex-col justify-between p-6 text-left hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4035D8]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${style.box} transition-transform group-hover:scale-105`}
                    >
                      {style.icon}
                    </div>
                    <span className="rounded-full border border-slate-200 bg-[#F5F7FC] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#687386]">
                      {track.teamSize}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[#111C43]">
                    {track.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#687386]">
                    {track.devSummary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 font-mono text-[11px] font-semibold text-[#4035D8]">
                  <span>{track.category}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Highlighted MOCKIT Featured Banner */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="relative mt-8 overflow-hidden rounded-2xl bg-gradient-to-r from-[#4035D8] via-[#342AB8] to-[#1D3589] p-6 text-white shadow-lg sm:p-8 lg:p-10"
        >
          <div
            className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full border border-white/15 bg-white/5"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute right-20 -bottom-20 h-44 w-44 rounded-full border border-white/10"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-200">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Featured Design Hackathon</span>
              </div>
              <h3 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                MOCKIT — Figma UI/UX and Design Thinking Hackathon
              </h3>
              <p className="max-w-2xl text-sm leading-relaxed text-indigo-100 sm:text-base">
                Build scalable Figma component tokens, responsive user flows, and interactive product prototypes judged on design thinking and craft.
              </p>
            </div>

            <a
              href="https://innov8-26.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#4035D8] shadow-sm transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Explore on INNOV8'26</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>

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
          <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 bg-[#F5F7FC] px-6 py-4">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#079B70]">
                  INNOV8'26 // {selectedTrack.category}
                </span>
                <h3 id="track-modal-title" className="font-display text-xl font-bold text-[#111C43]">
                  {selectedTrack.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTrack(null)}
                className="rounded-lg border border-slate-200 bg-white p-1.5 text-[#687386] hover:text-[#111C43]"
                aria-label="Close track details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 p-6">
              <p className="text-sm text-[#687386]">{selectedTrack.devSummary}</p>
              <div className="rounded-xl border border-slate-200 bg-[#F5F7FC] px-4 py-3 font-mono text-xs text-[#111C43]">
                Team Format: <span className="font-bold">{selectedTrack.teamSize}</span>
              </div>
              <div className="space-y-2">
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#687386]">
                  Evaluation Criteria
                </div>
                <ul className="space-y-1.5">
                  {selectedTrack.rubric.map((r) => (
                    <li key={r} className="flex items-center gap-2 text-xs font-medium text-[#111C43]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#079B70]" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href="https://innov8-26.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#079B70] px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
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
