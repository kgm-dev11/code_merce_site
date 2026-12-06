import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShoppingBag,
  ExternalLink,
  Linkedin,
  Users,
  Package,
  IndianRupee,
  Server,
  Sparkles,
  Cpu,
  Layers,
  CheckCircle2,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';

interface ScreenshotItem {
  src: string;
  label: string;
  caption: string;
}

const SCREENSHOTS: ScreenshotItem[] = [
  {
    src: '/images/sarasell/sarasell-home.webp',
    label: 'SARASELL Homepage',
    caption: 'SARASELL Homepage — Buy. Sell. Save. Built exclusively for Saranathan students.',
  },
  {
    src: '/images/sarasell/sarasell-marketplace.webp',
    label: 'Marketplace Browsing',
    caption: 'SARASELL Marketplace — Category filters, search bar, and verified student listings.',
  },
];

const IMPACT_STATS = [
  {
    id: 'users',
    value: '480+',
    label: 'Active Users',
    icon: <Users className="h-5 w-5 text-[#4035D8]" />,
    tone: 'border-indigo-200 bg-indigo-50',
  },
  {
    id: 'products',
    value: '180+',
    label: 'Products Listed',
    icon: <Package className="h-5 w-5 text-[#079B70]" />,
    tone: 'border-emerald-200 bg-emerald-50',
  },
  {
    id: 'transactions',
    value: '₹6,000–₹7,000',
    label: 'Student-to-Student Transactions',
    icon: <IndianRupee className="h-5 w-5 text-[#D97706]" />,
    tone: 'border-amber-200 bg-amber-50',
  },
  {
    id: 'cost',
    value: '₹0',
    label: 'Infrastructure Cost (Free Tier)',
    icon: <Server className="h-5 w-5 text-[#4035D8]" />,
    tone: 'border-indigo-200 bg-indigo-50',
  },
];

const INFRA_PARTNERS = [
  'Netlify',
  'Aiven',
  'Microsoft Azure',
  'Google Cloud',
  'Cloudinary',
];

const CONTRIBUTORS = [
  {
    name: 'Theoudar Doss D',
    initials: 'TD',
    linkedin: 'https://www.linkedin.com/in/theoudar/',
  },
  {
    name: 'Vishnu Priyan D',
    initials: 'VP',
    linkedin: 'https://www.linkedin.com/in/vishnu-priyan-d-a48b572a3/',
  },
  {
    name: 'Abisheik Pandiarajan',
    initials: 'AP',
    linkedin: null,
  },
  {
    name: 'Sharan . S',
    initials: 'SS',
    linkedin: 'https://www.linkedin.com/in/sharan-s-429b5727a/',
  },
];

export const SarAsellShowcase: React.FC = () => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) => (i !== null ? (i - 1 + SCREENSHOTS.length) % SCREENSHOTS.length : null));
      }
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i !== null ? (i + 1) % SCREENSHOTS.length : null));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  return (
    <div className="space-y-8">
      {/* =====================================================
          1. HERO CASE STUDY CARD: IDENTITY + OVERLAPPING SCREENSHOTS
      ====================================================== */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4 }}
        className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_14px_40px_rgba(17,28,67,0.06)] sm:p-8 lg:p-10"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Product Identity, Stack & Actions */}
          <div className="space-y-5 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 font-mono text-[11px] font-bold text-[#D97706]">
                <Sparkles className="h-3 w-3" />
                <span>Featured Product</span>
              </span>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-semibold text-[#079B70]">
                Student-Built Campus Marketplace
              </span>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-indigo-200 bg-indigo-50 text-[#4035D8]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-3xl font-extrabold tracking-tight text-[#111C43] sm:text-4xl">
                  SARASELL
                </h3>
                <p className="font-mono text-xs text-[#687386]">
                  Student-Built Campus Marketplace
                </p>
              </div>
            </div>

            <p className="text-base leading-relaxed text-[#687386]">
              "A campus marketplace built for students to buy, sell, and connect."
            </p>

            {/* Primary SARASELL Website CTA */}
            <div className="pt-2">
              <a
                href="https://sarasell.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#4035D8] to-[#079B70] px-7 py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(64,53,216,0.25)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(64,53,216,0.34)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4035D8] focus-visible:ring-offset-2"
              >
                <span>Visit SARASELL</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <p className="mt-2.5 font-mono text-xs text-[#687386]">
                sarasell.netlify.app
              </p>
            </div>
          </div>

          {/* Right: Actual SARASELL Screenshots (Overlapping Desktop Browser Framing, Stacked Mobile) */}
          <div className="lg:col-span-7">
            <div className="relative space-y-4 lg:pb-12">
              {/* Primary Screenshot: SARASELL Homepage */}
              <button
                type="button"
                onClick={() => setLightboxIdx(0)}
                className="group block w-full overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-[0_14px_34px_rgba(17,28,67,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-[0_18px_42px_rgba(64,53,216,0.14)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4035D8] lg:w-[90%]"
                aria-label="Inspect SARASELL Homepage screenshot"
              >
                <div className="flex items-center justify-between border-b border-slate-100 bg-[#F5F7FC] px-3.5 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                    <span className="ml-2 font-mono text-[10px] font-medium text-[#687386]">
                      sarasell · homepage
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#4035D8]">
                    <Maximize2 className="h-3 w-3" />
                    <span>Zoom</span>
                  </span>
                </div>
                <div className="aspect-[16/9] w-full overflow-hidden bg-slate-50">
                  <img
                    src={SCREENSHOTS[0].src}
                    alt={SCREENSHOTS[0].caption}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              </button>

              {/* Secondary Screenshot: SARASELL Marketplace */}
              <button
                type="button"
                onClick={() => setLightboxIdx(1)}
                className="group block w-full overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-[0_14px_34px_rgba(17,28,67,0.1)] transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-[0_18px_42px_rgba(7,155,112,0.15)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#079B70] lg:absolute lg:right-0 lg:bottom-0 lg:w-[58%]"
                aria-label="Inspect SARASELL Marketplace screenshot"
              >
                <div className="flex items-center justify-between border-b border-slate-100 bg-[#F5F7FC] px-3 py-1.5">
                  <span className="font-mono text-[10px] font-medium text-[#687386]">
                    sarasell · browse marketplace
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#079B70]">
                    <Maximize2 className="h-3 w-3" />
                    <span>Zoom</span>
                  </span>
                </div>
                <div className="aspect-[16/9] w-full overflow-hidden bg-slate-50">
                  <img
                    src={SCREENSHOTS[1].src}
                    alt={SCREENSHOTS[1].caption}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* =====================================================
          2. IMPACT STATISTICS (Exact 4 Metrics, 2x2 Mobile / 4-col Desktop)
      ====================================================== */}
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4 lg:gap-5">
        {IMPACT_STATS.map((stat, idx) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md sm:p-5"
          >
            <div
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${stat.tone}`}
            >
              {stat.icon}
            </div>
            <div className="mt-3 font-display text-xl font-extrabold tracking-tight text-[#111C43] sm:text-2xl">
              {stat.value}
            </div>
            <div className="mt-1 text-xs font-medium text-[#687386] sm:text-sm">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>

      {/* =====================================================
          3. THE STORY BEHIND SARASELL (4-Stage Editorial Journey)
      ====================================================== */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4 }}
        className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8"
      >
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#4035D8]">
            The Story Behind SARASELL
          </span>
          <h3 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#111C43] sm:text-3xl">
            From Campus Idea to a Growing Student Marketplace
          </h3>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* Stage 1: The Beginning */}
          <div className="rounded-2xl border border-slate-200/80 bg-[#F5F7FC]/75 p-5">
            <span className="font-mono text-[11px] font-bold text-[#4035D8]">01 // THE BEGINNING</span>
            <h4 className="mt-2 font-display text-base font-bold text-[#111C43]">
              Simple Campus Commerce
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-[#687386] sm:text-sm">
              SARASELL was launched inside the college to make buying and selling between students simple and useful.
            </p>
          </div>

          {/* Stage 2: The Real Challenge */}
          <div className="rounded-2xl border border-slate-200/80 bg-[#F5F7FC]/75 p-5">
            <span className="font-mono text-[11px] font-bold text-[#D97706]">02 // THE REAL CHALLENGE</span>
            <h4 className="mt-2 font-display text-base font-bold text-[#111C43]">
              Driving Real Adoption
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[#687386]">
              The challenge was not just building the platform—it was getting students to actually use it:
            </p>
            <ul className="mt-2 space-y-1 text-xs text-[#111C43]">
              <li>• Monitored new user signups</li>
              <li>• Made small UI improvements</li>
              <li>• Worked through production logs</li>
              <li>• Focused on student usefulness</li>
            </ul>
          </div>

          {/* Stage 3: Growing Impact */}
          <div className="rounded-2xl border border-slate-200/80 bg-[#F5F7FC]/75 p-5">
            <span className="font-mono text-[11px] font-bold text-[#079B70]">03 // GROWING IMPACT</span>
            <h4 className="mt-2 font-display text-base font-bold text-[#111C43]">
              Campus-Wide Traction
            </h4>
            <ul className="mt-2.5 space-y-1.5 text-xs text-[#111C43]">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#079B70]" />
                <span>480+ active users</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#079B70]" />
                <span>180+ listed products</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#079B70]" />
                <span>₹6,000–₹7,000 in student transactions</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#079B70]" />
                <span>Professors also started purchasing</span>
              </li>
            </ul>
          </div>

          {/* Stage 4: Version 2 */}
          <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/45 p-5">
            <span className="font-mono text-[11px] font-bold text-[#4035D8]">04 // VERSION 2</span>
            <h4 className="mt-2 font-display text-base font-bold text-[#111C43]">
              Refined &amp; Smarter
            </h4>
            <ul className="mt-2.5 space-y-1.5 text-xs text-[#111C43]">
              <li>• Cleaner and more modern UI</li>
              <li>• Improved colors and overall experience</li>
              <li>• Updated logo and branding</li>
              <li>• Smoother performance</li>
              <li>• In-house AI assistant without third-party APIs</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* =====================================================
          4. TECHNICAL INNOVATION ("Built Beyond the Basics") + INFRASTRUCTURE
      ====================================================== */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Built Beyond the Basics */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/70 via-white to-indigo-50/60 p-6 shadow-2xs lg:col-span-6"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-200 bg-white text-[#079B70] shadow-2xs">
              <Cpu className="h-5 w-5" />
            </span>
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#079B70]">
                Technical Innovation Highlight
              </span>
              <h3 className="font-display text-xl font-extrabold text-[#111C43]">
                Built Beyond the Basics
              </h3>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#687386]">
            SARASELL introduced its own AI assistant to help students understand and navigate the marketplace, without relying on third-party AI APIs.
          </p>
        </motion.div>

        {/* Infrastructure & Technology */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs lg:col-span-6"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 text-[#4035D8]">
                <Layers className="h-5 w-5" />
              </span>
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#4035D8]">
                  Infrastructure &amp; Stack
                </span>
                <h3 className="font-display text-lg font-extrabold text-[#111C43]">
                  Zero-Cost Free-Tier Architecture
                </h3>
              </div>
            </div>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#079B70]">
              ₹0 Cost
            </span>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-[#687386] sm:text-sm">
            The project runs entirely on free-tier infrastructure, with no infrastructure cost, utilizing:
          </p>

          <div className="mt-3.5 flex flex-wrap gap-2">
            {INFRA_PARTNERS.map((partner) => (
              <span
                key={partner}
                className="rounded-xl border border-slate-200 bg-[#F5F7FC] px-3 py-1.5 font-mono text-xs font-semibold text-[#111C43]"
              >
                {partner}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* =====================================================
          5. BUILT BY STUDENTS (Contributors)
      ====================================================== */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#4035D8]">
              Built by Students
            </span>
            <h3 className="font-display text-lg font-extrabold text-[#111C43]">
              SARASELL Contributors
            </h3>
          </div>
          <a
            href="https://www.linkedin.com/in/sarasell-400aa73ab/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#4035D8] hover:underline"
          >
            <Linkedin className="h-3.5 w-3.5" />
            <span>SARASELL on LinkedIn ↗</span>
          </a>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CONTRIBUTORS.map((person) => (
            <div
              key={person.name}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-[#F5F7FC]/70 p-3.5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 font-display text-xs font-extrabold text-[#4035D8]">
                  {person.initials}
                </div>
                <span className="truncate font-display text-sm font-bold text-[#111C43]">
                  {person.name}
                </span>
              </div>

              {person.linkedin && (
                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${person.name} on LinkedIn`}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#4035D8] transition-colors hover:border-[#4035D8] hover:bg-indigo-50"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* =====================================================
          SCREENSHOT LIGHTBOX MODAL
      ====================================================== */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={SCREENSHOTS[lightboxIdx].label}
        >
          <div
            className="fixed inset-0 bg-slate-900/55 backdrop-blur-xs"
            onClick={() => setLightboxIdx(null)}
          />
          <div className="relative z-10 w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 bg-[#F5F7FC] px-5 py-3.5">
              <h4 className="font-display text-base font-bold text-[#111C43]">
                {SCREENSHOTS[lightboxIdx].label}
              </h4>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="rounded-lg border border-slate-200 bg-white p-1.5 text-[#687386] hover:text-[#111C43]"
                aria-label="Close screenshot preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-slate-100">
              <img
                src={SCREENSHOTS[lightboxIdx].src}
                alt={SCREENSHOTS[lightboxIdx].caption}
                className="max-h-[70vh] w-full object-contain"
              />
            </div>
            <div className="flex flex-col justify-between gap-3 border-t border-slate-200 bg-white px-5 py-3.5 sm:flex-row sm:items-center">
              <p className="text-xs text-[#687386] sm:text-sm">
                {SCREENSHOTS[lightboxIdx].caption}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx - 1 + SCREENSHOTS.length) % SCREENSHOTS.length)
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-semibold text-[#111C43] hover:bg-slate-100"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % SCREENSHOTS.length)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-semibold text-[#111C43] hover:bg-slate-100"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
