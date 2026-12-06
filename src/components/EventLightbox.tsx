import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { TimelineEvent } from '../types';
import { EventPlaceholderArt } from './EventPlaceholderArt';

interface EventLightboxProps {
  events: TimelineEvent[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export const EventLightbox: React.FC<EventLightboxProps> = ({
  events,
  activeIndex,
  onClose,
  onNavigate,
}) => {
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + events.length) % events.length);
      } else if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % events.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, events.length, onClose, onNavigate]);

  const currentEvent = activeIndex !== null ? events[activeIndex] : null;

  return (
    <AnimatePresence>
      {currentEvent && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${currentEvent.title} Lightbox`}
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/55 backdrop-blur-xs"
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.18 }}
            onTouchStart={(e) => {
              touchStartX.current = e.changedTouches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const diff = e.changedTouches[0].clientX - touchStartX.current;
              if (diff > 50) {
                onNavigate((activeIndex - 1 + events.length) % events.length);
              } else if (diff < -50) {
                onNavigate((activeIndex + 1) % events.length);
              }
              touchStartX.current = null;
            }}
            className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#4F46E5]">
                  {currentEvent.number}
                </span>
                <h3 className="font-display text-base font-bold text-[#0F172A] sm:text-lg">
                  {currentEvent.title}
                </h3>
                <span className="hidden items-center gap-1 font-mono text-xs text-[#64748B] sm:inline-flex">
                  <Calendar className="h-3.5 w-3.5" />
                  {currentEvent.year}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-200 bg-white p-1.5 text-[#64748B] hover:text-[#0F172A]"
                aria-label="Close lightbox"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Event Visual */}
            <div className="aspect-[16/9] w-full border-b border-slate-200 bg-slate-50">
              <EventPlaceholderArt
                type={currentEvent.placeholderType}
                title={currentEvent.title}
                image={currentEvent.image}
              />
            </div>

            {/* Caption + Prev / Next Navigation */}
            <div className="flex flex-col justify-between gap-3 bg-white px-5 py-4 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <p className="text-sm font-medium text-[#0F172A]">
                  {currentEvent.photoCaption}
                </p>
                <p className="font-mono text-[11px] text-[#64748B]">
                  Image {activeIndex + 1} of {events.length} · Use ← → keys or swipe
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate((activeIndex - 1 + events.length) % events.length)
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-semibold text-[#0F172A] hover:bg-slate-100"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate((activeIndex + 1) % events.length)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-semibold text-[#0F172A] hover:bg-slate-100"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
