import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Linkedin, Instagram } from 'lucide-react';

export const HeroActions: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.14 }}
      className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center"
    >
      <a
        href="https://www.linkedin.com/in/codemerce-csbs-6813773aa/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#4035D8] to-[#3329B8] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(64,53,216,0.25)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(64,53,216,0.34)] active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4035D8] focus-visible:ring-offset-2 sm:w-auto"
      >
        <Linkedin className="h-4 w-4 shrink-0" />
        <span>Follow on LinkedIn</span>
        <ArrowRight className="h-4 w-4 shrink-0" />
      </a>

      <a
        href="https://www.instagram.com/codemerce_/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full border border-slate-300/90 bg-white/95 px-6 py-3 text-sm font-semibold text-[#111C43] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#4035D8]/45 hover:bg-white hover:shadow-md active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4035D8] focus-visible:ring-offset-2 sm:w-auto"
      >
        <Instagram className="h-4 w-4 shrink-0 text-[#4035D8]" />
        <span>Follow on Instagram</span>
      </a>
    </motion.div>
  );
};
