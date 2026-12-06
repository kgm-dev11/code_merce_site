import React, { useState } from 'react';
import { ImageIcon } from 'lucide-react';
import { TimelineEvent } from '../types';

interface EventPlaceholderArtProps {
  type: TimelineEvent['placeholderType'];
  title: string;
  image?: string;
  compact?: boolean;
}

const FALLBACK_EXTS = ['.jpg', '.jpeg', '.png', '.webp'];

/**
 * Displays the real event photograph from public/images/journey/ when present,
 * automatically trying common extensions (.jpg, .jpeg, .png, .webp) before
 * falling back cleanly to a replaceable visual slot.
 */
export const EventPlaceholderArt: React.FC<EventPlaceholderArtProps> = ({
  type,
  title,
  image,
  compact = false,
}) => {
  const [attemptIdx, setAttemptIdx] = useState(0);

  const candidates = React.useMemo(() => {
    if (!image) return [];
    const base = image.replace(/\.(jpe?g|png|webp)$/i, '');
    const list = [image, ...FALLBACK_EXTS.map((ext) => `${base}${ext}`)];
    return Array.from(new Set(list));
  }, [image]);

  React.useEffect(() => {
    setAttemptIdx(0);
  }, [image]);

  if (image && attemptIdx < candidates.length) {
    return (
      <img
        src={candidates[attemptIdx]}
        alt={title}
        loading="lazy"
        decoding="async"
        onError={() => setAttemptIdx((i) => i + 1)}
        className="h-full w-full object-cover object-center"
      />
    );
  }
  const palettes: Record<
    TimelineEvent['placeholderType'],
    { bg: string; accent: string; secondary: string; label: string }
  > = {
    sarasell: {
      bg: 'from-emerald-50 via-white to-indigo-50',
      accent: '#059669',
      secondary: '#4F46E5',
      label: 'SARASELL Launch · Photo Slot',
    },
    linkedin: {
      bg: 'from-blue-50 via-white to-indigo-50',
      accent: '#2563EB',
      secondary: '#4035D8',
      label: 'LinkedIn Session · Photo Slot',
    },
    mockit: {
      bg: 'from-indigo-50 via-white to-amber-50',
      accent: '#4F46E5',
      secondary: '#D97706',
      label: 'MOCKIT Hackathon · Photo Slot',
    },
    innov8: {
      bg: 'from-amber-50 via-white to-indigo-50',
      accent: '#D97706',
      secondary: '#4F46E5',
      label: "INNOV8'26 Symposium · Photo Slot",
    },
    fintech: {
      bg: 'from-emerald-50 via-white to-sky-50',
      accent: '#059669',
      secondary: '#2563EB',
      label: 'FinTech Lab · Photo Slot',
    },
    orientation: {
      bg: 'from-indigo-50 via-white to-slate-100',
      accent: '#4F46E5',
      secondary: '#059669',
      label: 'TCS CSBS Connect · Photo Slot',
    },
  };

  const p = palettes[type];

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br ${p.bg} ${
        compact ? 'p-4' : 'p-6'
      }`}
    >
      {/* Subtle geometric preview motif */}
      <svg
        viewBox="0 0 320 180"
        className="h-full w-full"
        aria-label={`${title} replaceable event photo placeholder`}
      >
        <rect x="16" y="16" width="288" height="148" rx="14" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
        <rect x="32" y="34" width="96" height="12" rx="6" fill={p.accent} fillOpacity="0.18" />
        <rect x="32" y="56" width="164" height="8" rx="4" fill="#E2E8F0" />
        <rect x="32" y="72" width="132" height="8" rx="4" fill="#E2E8F0" />

        {/* Stylized cards/nodes */}
        <rect x="32" y="96" width="76" height="50" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
        <rect x="120" y="96" width="76" height="50" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
        <rect x="208" y="96" width="76" height="50" rx="8" fill={p.secondary} fillOpacity="0.1" stroke={p.secondary} strokeOpacity="0.35" />

        <circle cx="70" cy="116" r="10" fill={p.accent} fillOpacity="0.2" />
        <circle cx="158" cy="116" r="10" fill={p.secondary} fillOpacity="0.2" />
        <path d="M226 132 L240 118 L252 126 L268 108" stroke={p.accent} strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </svg>

      {/* Clear Replaceable Placeholder Badge */}
      <div className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#64748B] shadow-2xs">
        <ImageIcon className="h-3 w-3 text-[#4F46E5]" />
        <span>{p.label}</span>
      </div>
    </div>
  );
};
