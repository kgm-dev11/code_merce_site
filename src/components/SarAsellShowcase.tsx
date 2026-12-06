import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, ExternalLink, Github, CheckCircle2, X } from 'lucide-react';

export const SarAsellShowcase: React.FC = () => {
  const [demoOpen, setDemoOpen] = useState(false);
  const [repoNotice, setRepoNotice] = useState(false);
  const [swapNote, setSwapNote] = useState('');

  const benefits = [
    'Modular React + Node.js + Tailwind architecture with verified student access',
    'Zero-commission peer commerce lowering student costs by up to 60%',
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4 }}
      className="cm-card flex h-full flex-col justify-between p-6 sm:p-7"
    >
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1 font-mono text-[11px] font-bold text-[#D97706]">
            Featured Product
          </span>
          <span className="font-mono text-xs text-[#687386]">By Tharaneetharan &amp; Team</span>
        </div>

        <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
          <div className="space-y-4 sm:col-span-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-[#D97706]">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-extrabold text-[#111C43]">
                SARASELL
              </h3>
            </div>

            <p className="text-sm leading-relaxed text-[#687386]">
              A campus marketplace built for students to buy, sell, and connect.
            </p>

            <div className="flex flex-wrap gap-1.5">
              {['React', 'Node.js', 'Tailwind CSS'].map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-slate-200 bg-[#F5F7FC] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#111C43]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <ul className="space-y-1.5 pt-1">
              {benefits.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-[#687386]">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#079B70]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-6">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#F5F7FC] p-3">
              <div className="rounded-lg border border-slate-200 bg-white p-2.5 shadow-2xs">
                <div className="mb-2 flex items-center justify-between border-b border-slate-100 pb-1.5">
                  <span className="font-mono text-[10px] font-bold text-[#4035D8]">SARASELL // CAMPUS</span>
                  <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#079B70]">
                    Verified
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { title: 'CSBS Notes', price: '₹180', bg: 'bg-indigo-50' },
                    { title: 'ESP32 Kit', price: '₹550', bg: 'bg-emerald-50' },
                    { title: 'Calc fx-991', price: '₹700', bg: 'bg-amber-50' },
                  ].map((card) => (
                    <div
                      key={card.title}
                      className="rounded-md border border-slate-100 bg-[#F5F7FC] p-1.5"
                    >
                      <div className={`mb-1 h-8 rounded ${card.bg}`} />
                      <div className="truncate text-[9px] font-semibold text-[#111C43]">{card.title}</div>
                      <div className="font-mono text-[9px] font-bold text-[#079B70]">{card.price}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-2 border-t border-slate-100 pt-5">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setSwapNote('');
              setDemoOpen(true);
            }}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#111C43] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1E2E68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4035D8]"
          >
            <span>Live Demo</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setRepoNotice((prev) => !prev)}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#111C43] transition-colors hover:bg-[#F5F7FC]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub Repository</span>
          </button>
        </div>

        {repoNotice && (
          <p className="font-mono text-[11px] text-[#687386]">
            Repository link placeholder — official SARASELL GitHub URL will be linked once published by the student dev team.
          </p>
        )}
      </div>

      {demoOpen && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="SARASELL Interactive Preview"
        >
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setDemoOpen(false)}
          />
          <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 bg-[#F5F7FC] px-5 py-3.5">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#079B70]">
                  Interactive Preview
                </span>
                <h4 className="font-display text-lg font-bold text-[#111C43]">
                  SARASELL Campus Marketplace
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setDemoOpen(false)}
                className="rounded-lg border border-slate-200 bg-white p-1.5 text-[#687386] hover:text-[#111C43]"
                aria-label="Close SARASELL preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  {
                    tag: 'TEXTBOOKS',
                    title: 'CSBS Engineering Maths & Stats Kit',
                    price: '₹320',
                    meta: '3rd Sem · Main Block Handover',
                  },
                  {
                    tag: 'HARDWARE',
                    title: 'ESP32 + Breadboard IoT Kit',
                    price: '₹650',
                    meta: 'Lab Tested · Hostel Block Pickup',
                  },
                ].map((listing) => (
                  <div
                    key={listing.title}
                    className="space-y-2 rounded-xl border border-slate-200 bg-[#F5F7FC] p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded bg-indigo-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#4035D8]">
                        {listing.tag}
                      </span>
                      <span className="font-mono text-sm font-bold text-[#079B70]">
                        {listing.price}
                      </span>
                    </div>
                    <div className="font-display text-sm font-bold text-[#111C43]">
                      {listing.title}
                    </div>
                    <div className="text-xs text-[#687386]">{listing.meta}</div>
                    <button
                      type="button"
                      onClick={() =>
                        setSwapNote(`✓ Simulated campus swap request sent for "${listing.title}".`)
                      }
                      className="w-full rounded-lg border border-emerald-200 bg-emerald-50 py-1.5 font-mono text-xs font-semibold text-[#079B70] hover:bg-emerald-100"
                    >
                      Request Campus Swap
                    </button>
                  </div>
                ))}
              </div>

              {swapNote && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 font-mono text-xs font-semibold text-[#079B70]">
                  {swapNote}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};
