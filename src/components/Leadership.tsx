import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Mail, GraduationCap } from 'lucide-react';
import { ACADEMIC_ADVISOR, FACULTY_MEMBERS } from '../data/leadership';
import { FacultyCard } from './FacultyCard';

export const Leadership: React.FC = () => {
  const [hodImgError, setHodImgError] = useState(false);

  return (
    <section
      id="leadership"
      className="scroll-mt-24 border-t border-slate-200 bg-[#F8FAFC] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#4F46E5]">
            DEPARTMENT LEADERSHIP
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Our Leadership
          </h2>
          <p className="mt-2 text-sm text-[#64748B] sm:text-base">
            Guided by experienced academic leadership, driven by passionate CSBS students.
          </p>
        </div>

        {/* =====================================================
            A. HEAD OF DEPARTMENT (Featured Profile Card)
        ====================================================== */}
        <div className="mt-12">
          <div className="mb-4 flex items-center gap-2">
            <Award className="h-4 w-4 text-[#4F46E5]" />
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              Head of Department
            </h3>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35 }}
            className="group overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm transition-all hover:border-indigo-200 hover:shadow-md sm:p-7"
          >
            <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left">
              {/* HOD Portrait */}
              <div className="relative h-36 w-28 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] shadow-xs sm:h-40 sm:w-32">
                {!hodImgError ? (
                  <img
                    src={ACADEMIC_ADVISOR.photo}
                    alt={`${ACADEMIC_ADVISOR.name}, ${ACADEMIC_ADVISOR.designation}`}
                    loading="lazy"
                    decoding="async"
                    onError={() => setHodImgError(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-indigo-50 font-display text-2xl font-extrabold text-[#4F46E5]">
                    {ACADEMIC_ADVISOR.initials}
                  </div>
                )}
              </div>

              {/* HOD Details */}
              <div className="flex-1 space-y-2.5">
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <span className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#4F46E5]">
                    <Award className="h-3 w-3" />
                    {ACADEMIC_ADVISOR.role}
                  </span>
                  <span className="font-mono text-xs font-medium text-[#64748B]">
                    {ACADEMIC_ADVISOR.qualification}
                  </span>
                </div>

                <div>
                  <h4 className="font-display text-xl font-extrabold text-[#0F172A] sm:text-2xl">
                    {ACADEMIC_ADVISOR.name}
                  </h4>
                  <p className="mt-0.5 text-sm font-semibold text-[#059669]">
                    {ACADEMIC_ADVISOR.designation} · {ACADEMIC_ADVISOR.department}
                  </p>
                </div>

                <p className="max-w-2xl text-xs leading-relaxed text-[#64748B] sm:text-sm">
                  {ACADEMIC_ADVISOR.bio}
                </p>

                <div className="pt-1">
                  <a
                    href={`mailto:${ACADEMIC_ADVISOR.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 font-mono text-xs font-medium text-[#0F172A] transition-colors hover:border-[#4F46E5] hover:text-[#4F46E5]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#059669]" />
                    <span>{ACADEMIC_ADVISOR.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* =====================================================
            B. FACULTY MEMBERS (CSBS Department Directory)
        ====================================================== */}
        <div className="mt-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-[#059669]" />
              <h3 className="font-display text-lg font-bold text-[#0F172A]">
                Faculty Members
              </h3>
            </div>
            <span className="font-mono text-xs text-[#64748B]">
              DEPARTMENT OF CSBS · {FACULTY_MEMBERS.length} ASSISTANT PROFESSORS
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3.5 min-[360px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
            {FACULTY_MEMBERS.map((faculty, idx) => (
              <FacultyCard key={faculty.id} faculty={faculty} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
