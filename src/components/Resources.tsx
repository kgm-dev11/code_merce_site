import React, { useState } from 'react';
import { BookOpen, FileSpreadsheet, Presentation, Clock, X } from 'lucide-react';

interface ResourceItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  status: string;
  icon: React.ReactNode;
  iconBox: string;
  previewTopics: string[];
}

const RESOURCES: ResourceItem[] = [
  {
    id: 'tcs-roadmap',
    title: 'TCS CSBS Preparation Roadmap',
    description:
      'Semester-by-semester curriculum guide aligning core Computer Science, Computational Statistics, and Business Systems.',
    tag: 'Roadmap',
    status: 'Upcoming Release',
    icon: <BookOpen className="h-5 w-5 text-[#4035D8]" />,
    iconBox: 'border-indigo-200 bg-indigo-50',
    previewTopics: [
      'Semesters 1–4: DSA, OS, DBMS & Financial Accounting',
      'Semesters 5–8: ML, Operations Research & Business Strategy',
    ],
  },
  {
    id: 'fintech-prep',
    title: 'FinTech Interview Preparation',
    description:
      'Curated technical and business case prep covering payment rails, ledger consistency, and risk analytics.',
    tag: 'Career Guide',
    status: 'Upcoming Release',
    icon: <FileSpreadsheet className="h-5 w-5 text-[#079B70]" />,
    iconBox: 'border-emerald-200 bg-emerald-50',
    previewTopics: [
      'Double-entry ledger systems & UPI settlement architecture',
      'Product & unit-economics case frameworks for FinTech roles',
    ],
  },
  {
    id: 'workshop-slides',
    title: 'Previous Workshop Slides',
    description:
      'Archived slide decks from CODEMERCE sessions on Prompt2Product AI prototyping, Figma Design Systems, and Shark Tank pitching.',
    tag: 'Slide Archive',
    status: 'Upcoming Release',
    icon: <Presentation className="h-5 w-5 text-[#D97706]" />,
    iconBox: 'border-amber-200 bg-amber-50',
    previewTopics: [
      'Prompt2Product: LLM workflows & rapid prototyping',
      'MOCKIT: Figma component tokens & auto-layout systems',
    ],
  },
];

export const Resources: React.FC = () => {
  const [selectedResource, setSelectedResource] = useState<ResourceItem | null>(null);

  return (
    <section id="resources" className="scroll-mt-24 border-t border-slate-200 bg-[#F5F7FC] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="cm-card p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D97706]">
                Curated Knowledge Base
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#111C43] sm:text-3xl">
                Resources Hub
              </h2>
              <p className="mt-1 text-sm text-[#687386]">
                Explore upcoming CSBS roadmaps, FinTech prep guides, and past workshop materials.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-amber-200 bg-amber-50 px-3 py-1 font-mono text-xs font-semibold text-[#D97706] md:self-auto">
              <Clock className="h-3.5 w-3.5" />
              <span>Resources Publishing Soon</span>
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {RESOURCES.map((res) => (
              <div
                key={res.id}
                className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-[#F5F7FC]/75 p-5 transition-all hover:border-slate-300 hover:bg-white hover:shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${res.iconBox}`}
                    >
                      {res.icon}
                    </div>
                    <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#687386]">
                      {res.status}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold text-[#111C43]">
                    {res.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#687386] sm:text-sm">
                    {res.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedResource(res)}
                  className="mt-5 min-h-[40px] w-full rounded-xl border border-slate-200 bg-white py-2 font-mono text-xs font-semibold text-[#111C43] transition-colors hover:border-[#4035D8] hover:text-[#4035D8]"
                >
                  View Syllabus Preview
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedResource && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedResource.title}
        >
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setSelectedResource(null)}
          />
          <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 bg-[#F5F7FC] px-5 py-3.5">
              <h4 className="font-display text-base font-bold text-[#111C43]">
                {selectedResource.title}
              </h4>
              <button
                type="button"
                onClick={() => setSelectedResource(null)}
                className="rounded-lg border border-slate-200 bg-white p-1 text-[#687386] hover:text-[#111C43]"
                aria-label="Close resource preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-4 p-5">
              <p className="text-sm text-[#687386]">{selectedResource.description}</p>
              <div className="rounded-xl border border-slate-200 bg-[#F5F7FC] p-4">
                <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4035D8]">
                  Included Outline
                </div>
                <ul className="space-y-1.5 text-xs text-[#111C43]">
                  {selectedResource.previewTopics.map((topic) => (
                    <li key={topic}>• {topic}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 font-mono text-xs text-[#B45309]">
                Status: {selectedResource.status} — Official PDF/slides will be linked here once uploaded by the CSBS committee.
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
