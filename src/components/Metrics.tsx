import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, Trophy, Lightbulb, ArrowUpRight } from 'lucide-react';

interface MetricCardData {
  id: string;
  value: string;
  caption: string;
  icon: React.ReactNode;
  iconTone: string;
  href?: string;
}

export const Metrics: React.FC = () => {
  const panelRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(panelRef, { once: true, amount: 0.25 });
  const [counts, setCounts] = useState({ members: 0, tracks: 0, pct: 0 });

  useEffect(() => {
    if (!isInView) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCounts({ members: 60, tracks: 6, pct: 100 });
      return;
    }

    let frame = 0;
    const totalFrames = 24;
    const timer = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      setCounts({
        members: Math.round(60 * progress),
        tracks: Math.max(1, Math.round(6 * progress)),
        pct: Math.round(100 * progress),
      });
      if (frame >= totalFrames) window.clearInterval(timer);
    }, 20);

    return () => window.clearInterval(timer);
  }, [isInView]);

  const items: MetricCardData[] = [
    {
      id: 'members',
      value: `${counts.members}+`,
      caption: 'Active Club Members',
      icon: <Users className="h-5 w-5 text-[#4035D8]" />,
      iconTone: 'bg-indigo-50 border-indigo-200/80',
    },
    {
      id: 'tracks',
      value: `${counts.tracks}`,
      caption: "INNOV8'26 Symposium Tracks",
      icon: <Trophy className="h-5 w-5 text-[#079B70]" />,
      iconTone: 'bg-emerald-50 border-emerald-200/80',
      href: '#events',
    },
    {
      id: 'innovations',
      value: `${counts.pct}%`,
      caption: 'Student-Driven Innovations',
      icon: <Lightbulb className="h-5 w-5 text-[#079B70]" />,
      iconTone: 'bg-emerald-50 border-emerald-200/80',
    },
  ];

  return (
    <motion.div
      ref={panelRef}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4 }}
      aria-label="CODEMERCE Achievement Metrics"
      className="relative z-20 rounded-2xl border border-indigo-200/70 bg-white/88 p-3 shadow-[0_16px_42px_rgba(17,28,67,0.08)] backdrop-blur-md sm:px-5 sm:py-4"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-indigo-100">
        {items.map((item) => {
          const inner = (
            <>
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${item.iconTone} transition-transform duration-200 group-hover:scale-105`}
              >
                {item.icon}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 font-display text-lg font-extrabold tracking-tight text-[#111C43] sm:text-[1.42rem] sm:leading-tight">
                  <span>{item.value}</span>
                  {item.href && (
                    <ArrowUpRight className="h-4 w-4 text-[#079B70] opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  )}
                </div>
                <div className="text-[11px] font-medium leading-snug text-[#687386] sm:text-xs">
                  {item.caption}
                </div>
              </div>
            </>
          );

          if (item.href) {
            return (
              <a
                key={item.id}
                href={item.href}
                className="group flex items-center gap-3 rounded-xl p-2 transition-all hover:bg-emerald-50/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#079B70] sm:justify-center sm:p-2.5 lg:px-6"
                aria-label="Jump to INNOV8'26 — 6 Symposium Tracks"
              >
                {inner}
              </a>
            );
          }

          return (
            <div
              key={item.id}
              className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-[#F5F7FC]/75 sm:justify-center sm:p-2.5 lg:px-6"
            >
              {inner}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};
