import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion';
import { Calendar, Maximize2, ArrowRight, ChevronUp, Navigation } from 'lucide-react';
import { TIMELINE_EVENTS } from '../data/events';
import { TimelineEvent } from '../types';
import { EventPlaceholderArt } from './EventPlaceholderArt';

interface EventTimelineProps {
  onSelectPhoto: (index: number, visibleEvents: TimelineEvent[]) => void;
}

export const EventTimeline: React.FC<EventTimelineProps> = ({
  onSelectPhoto,
}) => {
  const [showMore, setShowMore] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);

  const visibleEvents = showMore
    ? TIMELINE_EVENTS
    : TIMELINE_EVENTS.filter((e) => !e.extra);

  const [activeCount, setActiveCount] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Bidirectional scroll progress across the Our Journey timeline container
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 68%'],
  });

  const routeScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const markerTop = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  // Update active destination count bidirectionally when thresholds are crossed
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (prefersReducedMotion) return;
    const total = visibleEvents.length;
    let count = 0;
    for (let i = 0; i < total; i += 1) {
      const threshold = total > 1 ? 0.04 + (i / (total - 1)) * 0.84 : 0.05;
      if (latest >= threshold) {
        count += 1;
      }
    }
    setActiveCount((prev) => (prev !== count ? count : prev));
  });

  const effectiveActiveCount = prefersReducedMotion
    ? visibleEvents.length
    : activeCount;

  const accentActiveNodeMap = {
    indigo: 'bg-[#4035D8] border-white ring-indigo-200 shadow-[0_0_12px_rgba(64,53,216,0.45)]',
    emerald: 'bg-[#079B70] border-white ring-emerald-200 shadow-[0_0_12px_rgba(7,155,112,0.45)]',
    amber: 'bg-[#D97706] border-white ring-amber-200 shadow-[0_0_12px_rgba(217,119,6,0.45)]',
  };

  const accentBadgeMap = {
    indigo: 'border-indigo-200 bg-indigo-50 text-[#4035D8]',
    emerald: 'border-emerald-200 bg-emerald-50 text-[#079B70]',
    amber: 'border-amber-200 bg-amber-50 text-[#D97706]',
  };

  return (
    <section
      id="timeline"
      className="journey-bg relative scroll-mt-24 overflow-hidden py-16 sm:py-24"
    >
      {/* Subtle Dotted Architectural Grid Layer */}
      <div
        className="journey-dot-grid pointer-events-none absolute inset-0 z-0 opacity-70 md:opacity-90"
        aria-hidden="true"
      />

      {/* Desktop Cartographic SVG Layer (Contours, Dotted Routes, Waypoints, Coordinates) */}
      <div
        className="pointer-events-none absolute inset-0 z-0 hidden md:block"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          fill="none"
        >
          {/* Faint Topographic Contour Arcs */}
          <path
            d="M-60,160 C180,110 340,260 560,210 C780,160 980,60 1240,140 C1360,175 1440,150 1500,130"
            stroke="#4035D8"
            strokeOpacity="0.07"
            strokeWidth="1.2"
          />
          <path
            d="M-40,730 C220,670 420,810 690,740 C960,670 1160,790 1480,700"
            stroke="#079B70"
            strokeOpacity="0.08"
            strokeWidth="1.2"
          />

          {/* Delicate Curved Dotted Route Paths */}
          <path
            d="M70,220 C160,310 120,460 240,540 C320,595 380,570 440,610"
            stroke="#4035D8"
            strokeOpacity="0.16"
            strokeWidth="1.4"
            strokeDasharray="4 7"
            strokeLinecap="round"
          />
          <path
            d="M1370,250 C1270,340 1310,490 1180,570 C1100,620 1030,590 980,640"
            stroke="#079B70"
            strokeOpacity="0.18"
            strokeWidth="1.4"
            strokeDasharray="4 7"
            strokeLinecap="round"
          />

          {/* Subtle Location-Point Waypoints */}
          <g opacity="0.55">
            <circle cx="118" cy="268" r="9" stroke="#4035D8" strokeOpacity="0.22" strokeWidth="1" />
            <circle cx="118" cy="268" r="3" fill="#4035D8" fillOpacity="0.45" />

            <circle cx="1312" cy="306" r="9" stroke="#079B70" strokeOpacity="0.24" strokeWidth="1" />
            <circle cx="1312" cy="306" r="3" fill="#079B70" fillOpacity="0.45" />

            <circle cx="182" cy="500" r="7" stroke="#D97706" strokeOpacity="0.22" strokeWidth="1" />
            <circle cx="182" cy="500" r="2.5" fill="#D97706" fillOpacity="0.45" />

            <circle cx="1245" cy="525" r="7" stroke="#4035D8" strokeOpacity="0.22" strokeWidth="1" />
            <circle cx="1245" cy="525" r="2.5" fill="#4035D8" fillOpacity="0.4" />
          </g>
        </svg>

        {/* Subtle Coordinate-Style Annotations in Outer Margins */}
        <div className="absolute top-12 left-6 hidden font-mono text-[10px] tracking-widest text-[#687386]/55 xl:block">
          10.7905° N · 78.7047° E // TRICHY
        </div>
        <div className="absolute right-6 bottom-16 hidden font-mono text-[10px] tracking-widest text-[#687386]/55 xl:block">
          WAYPOINTS // CSBS_2024–2026
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#4035D8]">
            <Navigation className="h-3.5 w-3.5" />
            <span>Event History · Route Trace</span>
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111C43] sm:text-4xl">
            Our Journey
          </h2>
          <p className="mt-2 text-sm text-[#687386] sm:text-base">
            A timeline of innovation, learning, and student-led impact.
          </p>
        </div>

        {/* GPS Route-Tracing Timeline Container */}
        <div ref={timelineRef} className="relative mt-12 overflow-hidden py-2 sm:mt-16">
          {/* 1. Inactive Base Route Line (Left on mobile, Center on desktop) */}
          <div
            className="absolute top-3 bottom-3 left-4 w-[2px] bg-slate-200/90 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          {/* 2. Active Gradient Route Line (Draws down & retracts up with scroll) */}
          <motion.div
            style={{ scaleY: prefersReducedMotion ? 1 : routeScaleY }}
            className="absolute top-3 bottom-3 left-4 w-[2px] origin-top bg-gradient-to-b from-[#4035D8] via-[#2563EB] to-[#079B70] md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          {/* 3. Moving Glowing GPS Location Marker */}
          {!prefersReducedMotion && (
            <motion.div
              style={{ top: markerTop }}
              className="pointer-events-none absolute left-4 z-20 -translate-x-1/2 -translate-y-1/2 md:left-1/2"
              aria-hidden="true"
            >
              <div className="relative flex h-6 w-6 items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-[#4035D8]/20 animate-ping" />
                <span className="relative flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#4035D8] bg-white shadow-[0_0_14px_rgba(64,53,216,0.45)]">
                  <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#4035D8] to-[#079B70]" />
                </span>
              </div>
            </motion.div>
          )}

          {/* Milestone Nodes & Alternating Cards */}
          <div className="space-y-8 md:space-y-12">
            {visibleEvents.map((ev, idx) => {
              const isEven = idx % 2 === 0;
              const isActive = idx < effectiveActiveCount;

              return (
                <div
                  key={ev.id}
                  className="relative grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-12"
                >
                  {/* Destination Node Marker */}
                  <div
                    className={`absolute top-6 left-4 z-10 h-4 w-4 -translate-x-1/2 rounded-full border-2 ring-4 transition-all duration-300 md:top-1/2 md:left-1/2 md:-translate-y-1/2 ${
                      isActive
                        ? `scale-110 ${accentActiveNodeMap[ev.accent]}`
                        : 'scale-100 border-slate-300 bg-white ring-slate-100'
                    }`}
                    aria-hidden="true"
                  />

                  {/* Desktop Horizontal Connector Line */}
                  <div
                    className={`hidden md:block absolute top-1/2 h-[2px] w-8 transition-colors duration-300 ${
                      isEven ? 'right-1/2 mr-2' : 'left-1/2 ml-2'
                    } ${
                      isActive
                        ? 'bg-gradient-to-r from-[#4035D8] to-[#079B70]'
                        : 'bg-slate-200'
                    }`}
                    aria-hidden="true"
                  />

                  {/* Event Card (Smooth bidirectional activation) */}
                  <div
                    className={`pl-10 md:pl-0 ${
                      isEven ? 'md:col-start-1 md:pr-8' : 'md:col-start-2 md:pl-8'
                    }`}
                  >
                    <article
                      className={`group overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                        isActive
                          ? 'translate-y-0 opacity-100 border-indigo-300/90 shadow-[0_14px_34px_rgba(64,53,216,0.11)] hover:-translate-y-0.5'
                          : 'translate-y-2 opacity-50 border-slate-200/90 shadow-[0_4px_16px_rgba(17,28,67,0.04)]'
                      }`}
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-12">
                        {/* Clickable Thumbnail */}
                        <button
                          type="button"
                          onClick={() => onSelectPhoto(idx, visibleEvents)}
                          className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4035D8] sm:col-span-5 sm:aspect-auto sm:min-h-[175px] sm:border-r sm:border-b-0"
                          aria-label={`Open ${ev.title} photo in lightbox`}
                        >
                          <div className="h-full w-full transition-transform duration-300 group-hover:scale-105">
                            <EventPlaceholderArt
                              type={ev.placeholderType}
                              title={ev.title}
                              image={ev.image}
                              compact
                            />
                          </div>
                          <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white/95 px-2 py-1 font-mono text-[10px] font-semibold text-[#111C43] shadow-2xs transition-colors group-hover:border-[#4035D8] group-hover:text-[#4035D8]">
                            <Maximize2 className="h-3 w-3" />
                            <span>Inspect</span>
                          </span>
                        </button>

                        {/* Event Details */}
                        <div className="flex flex-col justify-between p-4 sm:col-span-7 sm:p-5">
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span
                                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold ${accentBadgeMap[ev.accent]}`}
                              >
                                {ev.number} — {ev.year}
                              </span>
                              <span className="inline-flex items-center gap-1 font-mono text-xs text-[#687386]">
                                <Calendar className="h-3.5 w-3.5" />
                                {ev.year}
                              </span>
                            </div>

                            <h3 className="font-display text-lg font-bold text-[#111C43]">
                              {ev.title}
                            </h3>

                            <p className="text-xs leading-relaxed text-[#687386] sm:text-sm">
                              {ev.devDescription}
                            </p>
                          </div>

                          <div className="mt-3 flex flex-wrap gap-1.5 pt-2">
                            {ev.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-slate-200 bg-[#F5F7FC] px-2 py-0.5 font-mono text-[10px] font-medium text-[#687386]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* View More Events Button (shown only if extra events exist) */}
        {TIMELINE_EVENTS.some((e) => e.extra) && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowMore((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#4035D8] px-6 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4035D8] focus-visible:ring-offset-2 sm:text-sm"
            >
              {showMore ? (
                <>
                  <span>Show Core Milestones</span>
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  <span>View More Events</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
