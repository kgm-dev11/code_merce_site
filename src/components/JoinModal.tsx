import React, { useState } from 'react';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';

interface JoinModalProps {
  open: boolean;
  onClose: () => void;
}

const QUESTIONS = [
  {
    q: '1. Which part of a project excites you most?',
    options: [
      { label: 'Full-Stack Engineering & AI Prototyping', track: 'Tech & Engineering' },
      { label: 'FinTech Modeling, Valuation & Strategy', track: 'FinTech & Strategy' },
      { label: 'Figma UI/UX & Product Thinking', track: 'Product & Design' },
      { label: 'Symposium Operations & Community Growth', track: 'Events & Operations' },
    ],
  },
  {
    q: "2. Which INNOV8'26 track would you jump into first?",
    options: [
      { label: 'Bug Hunt or Prompt2Product', track: 'Tech & Engineering' },
      { label: 'Shark Tank or IPL Auction', track: 'FinTech & Strategy' },
      { label: 'MOCKIT Design Hackathon', track: 'Product & Design' },
      { label: 'Organizing & Hosting Main Stage Tracks', track: 'Events & Operations' },
    ],
  },
];

export const JoinModal: React.FC<JoinModalProps> = ({ open, onClose }) => {
  const [step, setStep] = useState(0);
  const [pickedTrack, setPickedTrack] = useState<string | null>(null);

  if (!open) return null;

  const handleReset = () => {
    setStep(0);
    setPickedTrack(null);
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Join CODEMERCE"
    >
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-4">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#4F46E5]">
              CODEMERCE Onboarding
            </span>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              Join the CSBS Association
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              handleReset();
              onClose();
            }}
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-[#64748B] hover:text-[#0F172A]"
            aria-label="Close join modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-6">
          {step < QUESTIONS.length ? (
            <>
              <div className="font-mono text-xs text-[#64748B]">
                Step {step + 1} of {QUESTIONS.length}
              </div>
              <h4 className="font-display text-base font-bold text-[#0F172A]">
                {QUESTIONS[step].q}
              </h4>
              <div className="space-y-2">
                {QUESTIONS[step].options.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => {
                      setPickedTrack(opt.track);
                      setStep((s) => s + 1);
                    }}
                    className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-left text-sm font-medium text-[#0F172A] transition-colors hover:border-[#4F46E5] hover:bg-indigo-50/50"
                  >
                    <span>{opt.label}</span>
                    <ArrowRight className="h-4 w-4 text-[#64748B]" />
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#059669]">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>RECOMMENDED VERTICAL</span>
                </div>
                <div className="mt-1 font-display text-xl font-extrabold text-[#0F172A]">
                  {pickedTrack}
                </div>
                <p className="mt-1 text-xs text-[#64748B]">
                  Connect with the CODEMERCE executive board on LinkedIn or participate in INNOV8'26 to get started.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://www.linkedin.com/in/codemerce-csbs-6813773aa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center rounded-xl bg-[#059669] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#047857]"
                >
                  Connect on LinkedIn ↗
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-mono text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
                >
                  Retake
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
