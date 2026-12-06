import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { Logo } from './Logo';

interface NavbarProps {
  onOpenJoin: () => void;
}

const NAV_LINKS = [
  { label: 'Events', href: '#events', hasDropdown: true },
  { label: 'Products', href: '#products' },
  { label: 'Resources', href: '#resources' },
  { label: 'About', href: '#leadership' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenJoin }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => {
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileOpen]);

  const handleMobileNavClick = (href: string) => {
    setMobileOpen(false);
    if (window.location.hash !== href) {
      window.history.pushState(null, '', href);
    }
    requestAnimationFrame(() => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Official Logo + College / CSBS Identification */}
          <div className="flex items-center gap-3.5">
            <a
              href="#hero"
              className="flex shrink-0 items-center rounded-lg py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4035D8]"
              aria-label="CODEMERCE Home"
            >
              <Logo size="navbar" />
            </a>
            <div className="hidden md:flex flex-col border-l border-slate-200 pl-3.5 leading-tight">
              <span className="text-xs font-semibold text-[#111C43]">
                Saranathan College of Engineering
              </span>
              <span className="font-mono text-[11px] font-medium text-[#687386]">
                Dept. of CSBS
              </span>
            </div>
          </div>

          {/* Right: Balanced Desktop Navigation + Join Us CTA */}
          <div className="hidden lg:flex items-center gap-2">
            <nav
              className="flex items-center gap-1.5 text-sm font-medium text-[#687386]"
              aria-label="Primary Navigation"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-1 rounded-lg px-3.5 py-2 transition-colors hover:bg-slate-100 hover:text-[#111C43]"
                >
                  <span>{link.label}</span>
                  {link.hasDropdown && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={onOpenJoin}
              className="ml-3 inline-flex items-center gap-1.5 rounded-full bg-[#4035D8] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4035D8] focus-visible:ring-offset-2"
            >
              <span>Join Us</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Mobile Hamburger / Close Toggle Button */}
          <div className="flex items-center lg:hidden">
            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#111C43] shadow-2xs transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4035D8]"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="fixed inset-0 z-[70] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-slate-900/35 backdrop-blur-xs"
              onClick={closeMenu}
              aria-hidden="true"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 z-[75] flex w-80 max-w-[86vw] flex-col justify-between overflow-y-auto border-l border-slate-200 bg-white p-5 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <Logo size="drawer" />
                  <button
                    type="button"
                    onClick={closeMenu}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#687386] transition-colors hover:bg-slate-100 hover:text-[#111C43]"
                    aria-label="Close navigation menu"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Mobile Links (44px+ touch targets) */}
                <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile Navigation Links">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleMobileNavClick(link.href);
                      }}
                      className="flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#111C43] transition-colors hover:bg-slate-100"
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-xs text-[#687386]">→</span>
                    </a>
                  ))}
                </nav>

                <button
                  type="button"
                  onClick={() => {
                    closeMenu();
                    onOpenJoin();
                  }}
                  className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#4035D8] py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
                >
                  <span>Join Us</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4 text-xs text-[#687386]">
                <p className="font-semibold text-[#111C43]">Department of CSBS</p>
                <p>Saranathan College of Engineering</p>
                <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#079B70]">
                  Tiruchirappalli, Tamil Nadu
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
