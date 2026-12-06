import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Code2 } from 'lucide-react';
import {
  ACADEMIC_ADVISOR,
  STUDENT_LEADERSHIP_BOARD,
  PRODUCT_LEAD,
} from '../data/leadership';

export const Leadership: React.FC = () => {
  const toneClasses = {
    indigo: 'border-indigo-200 bg-indigo-50 text-[#4035D8]',
    emerald: 'border-emerald-200 bg-emerald-50 text-[#079B70]',
    amber: 'border-amber-200 bg-amber-50 text-[#D97706]',
  };

  return (
    <section id="leadership" className="scroll-mt-24 border-t border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#4035D8]">
            Department Leadership
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111C43] sm:text-4xl">
            Our Leadership
          </h2>
          <p className="mt-2 text-sm text-[#687386] sm:text-base">
            Guided by experienced academic leadership, driven by passionate CSBS students.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Academic Advisor */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.35 }}
            className="cm-card flex flex-col justify-between bg-[#F5F7FC]/75 p-6 lg:col-span-5"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-indigo-200 bg-indigo-50 font-display text-lg font-extrabold text-[#4035D8]">
                {ACADEMIC_ADVISOR.initials}
              </div>
              <div>
                <span className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#4035D8]">
                  <Award className="h-3 w-3" />
                  {ACADEMIC_ADVISOR.role}
                </span>
                <h3 className="mt-1.5 font-display text-xl font-extrabold text-[#111C43]">
                  {ACADEMIC_ADVISOR.name}
                </h3>
                <p className="font-mono text-xs font-semibold text-[#079B70]">
                  {ACADEMIC_ADVISOR.title}
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#687386] sm:text-sm">
              {ACADEMIC_ADVISOR.bio}
            </p>
          </motion.div>

          {/* Full-Stack / Product Lead */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="cm-card flex flex-col justify-between bg-[#F5F7FC]/75 p-6 lg:col-span-4"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 font-display text-lg font-extrabold text-[#079B70]">
                {PRODUCT_LEAD.initials}
              </div>
              <div>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#079B70]">
                  <Code2 className="h-3 w-3" />
                  {PRODUCT_LEAD.role}
                </span>
                <h3 className="mt-1.5 font-display text-xl font-extrabold text-[#111C43]">
                  {PRODUCT_LEAD.name}
                </h3>
                <p className="mt-0.5 text-xs text-[#687386]">{PRODUCT_LEAD.focus}</p>
              </div>
            </div>
            <div className="mt-4 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-xs text-[#687386]">
              Product Ownership · Full-Stack Architecture
            </div>
          </motion.div>

          {/* Motto Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="flex flex-col justify-center rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-emerald-50 p-6 text-center shadow-2xs lg:col-span-3"
          >
            <div className="font-display text-lg font-extrabold tracking-tight text-[#111C43]">
              "CODE · INNOVATE · ELEVATE."
            </div>
            <div className="mt-2 font-mono text-xs font-semibold text-[#4035D8]">
              — CODEMERCE
            </div>
            <div className="mt-3 inline-flex justify-center">
              <span className="rounded-full border border-emerald-200 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-[#079B70]">
                By Students For Students
              </span>
            </div>
          </motion.div>
        </div>

        {/* Student Leadership Board */}
        <div className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-[#4035D8]" />
              <h3 className="font-display text-lg font-bold text-[#111C43]">
                Student Leadership Board
              </h3>
            </div>
            <span className="font-mono text-xs text-[#687386]">CSBS EXECUTIVE TEAM</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STUDENT_LEADERSHIP_BOARD.map((member, idx) => (
              <motion.article
                key={member.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="cm-card flex items-center gap-4 bg-[#F5F7FC]/65 p-4 hover:bg-white"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border font-display text-sm font-extrabold ${toneClasses[member.tone]}`}
                >
                  {member.initials}
                </div>
                <div className="min-w-0">
                  <h4 className="truncate font-display text-base font-bold text-[#111C43]">
                    {member.name}
                  </h4>
                  <p className="font-mono text-[11px] font-semibold text-[#4035D8]">
                    {member.role}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-[#687386]">{member.focus}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
