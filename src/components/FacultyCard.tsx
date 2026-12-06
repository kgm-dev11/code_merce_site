import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { FacultyMember } from '../types';

interface FacultyCardProps {
  faculty: FacultyMember;
  index: number;
}

export const FacultyCard: React.FC<FacultyCardProps> = ({ faculty, index }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.32, delay: Math.min(index * 0.04, 0.24) }}
      className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-3.5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md sm:p-4"
    >
      <div>
        {/* Portrait Frame */}
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[160px] overflow-hidden rounded-xl border border-slate-200/80 bg-[#F8FAFC]">
          {!imgError ? (
            <img
              src={faculty.photo}
              alt={`${faculty.name}, ${faculty.designation} — CSBS`}
              loading="lazy"
              decoding="async"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-indigo-50 font-display text-2xl font-extrabold text-[#4F46E5]">
              {faculty.initials}
            </div>
          )}
        </div>

        {/* Name, Qualification & Designation */}
        <div className="mt-3.5 text-center">
          <h4 className="font-display text-sm font-bold leading-snug text-[#0F172A] sm:text-base">
            {faculty.name}
          </h4>
          <p className="mt-0.5 font-mono text-[11px] font-medium text-[#64748B]">
            {faculty.qualification}
          </p>
          <p className="mt-1 text-xs font-semibold text-[#4F46E5]">
            {faculty.designation}
          </p>
        </div>
      </div>

      {/* Verified Mailto Link */}
      <div className="mt-3 border-t border-slate-100 pt-2.5 text-center">
        <a
          href={`mailto:${faculty.email}`}
          className="inline-flex max-w-full items-center justify-center gap-1.5 rounded-lg px-2 py-1 font-mono text-[10px] font-medium text-[#64748B] transition-colors hover:bg-indigo-50 hover:text-[#4F46E5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] sm:text-[11px]"
          title={faculty.email}
        >
          <Mail className="h-3 w-3 shrink-0 text-[#059669]" />
          <span className="truncate">{faculty.email}</span>
        </a>
      </div>
    </motion.article>
  );
};
