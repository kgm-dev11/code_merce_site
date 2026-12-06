import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Logo } from './Logo';

interface LoadingScreenProps {
  visible: boolean;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ visible }) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="codemerce-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.985 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#F8FAFC] px-6"
          role="status"
          aria-live="polite"
          aria-label="Loading CODEMERCE"
        >
          {/* Subtle gradient background decorations */}
          <div
            className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-indigo-100/60 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-emerald-100/60 blur-3xl"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex w-full max-w-xs flex-col items-center text-center"
          >
            {/* Official CODEMERCE Logo */}
            <Logo size="loader" />

            <h1 className="mt-4 font-display text-xl font-extrabold tracking-tight text-[#0F172A]">
              CODEMERCE
            </h1>
            <p className="mt-1 font-mono text-[11px] font-semibold tracking-widest text-[#64748B]">
              CODE · INNOVATE · ELEVATE
            </p>

            {/* Animated Indigo-to-Blue Indeterminate Progress Indicator */}
            <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div className="loader-progress-bar h-full w-1/2 rounded-full bg-gradient-to-r from-[#4F46E5] via-[#2563EB] to-[#059669]" />
            </div>

            <p className="mt-3 font-mono text-xs text-[#64748B]">
              Preparing your experience...
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
