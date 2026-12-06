import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { SARANATHAN_CAMPUS_URL } from './Logo';

interface CampusImageProps {
  variant: 'desktop' | 'mobile';
}

export const CampusImage: React.FC<CampusImageProps> = ({ variant }) => {
  if (variant === 'mobile') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.14 }}
        className="relative -mx-1 overflow-hidden rounded-3xl shadow-[0_18px_42px_rgba(17,28,67,0.1)] lg:hidden"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF3F9] sm:aspect-[16/9]">
          <img
            src={SARANATHAN_CAMPUS_URL}
            alt="Saranathan College of Engineering campus building, Tiruchirappalli"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[58%_35%]"
          />
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#F5F7FC]/90 via-[#F5F7FC]/35 to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#EEF3F9] via-[#079B70]/15 to-transparent"
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/90 px-3 py-1 font-mono text-[10px] font-semibold text-[#111C43] shadow-xs backdrop-blur-xs">
            <MapPin className="h-3 w-3 text-[#079B70]" />
            <span>Saranathan Campus · Tiruchirappalli</span>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[66%]"
      aria-hidden="true"
    >
      <div
        className="relative h-full w-full overflow-hidden rounded-bl-[48px]"
        style={{
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.22) 13%, rgba(0,0,0,0.9) 32%, black 52%)',
          maskImage:
            'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.22) 13%, rgba(0,0,0,0.9) 32%, black 52%)',
        }}
      >
        <img
          src={SARANATHAN_CAMPUS_URL}
          alt="Saranathan College of Engineering campus building, Tiruchirappalli"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[64%_32%]"
        />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#FFFFFF]/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#EEF3F9] via-[#EEF3F9]/75 to-transparent" />
      </div>
    </motion.div>
  );
};
