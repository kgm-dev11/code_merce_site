import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Menu,
  X,
  Compass,
  Sparkles,
  ShoppingBag,
  Users,
} from 'lucide-react';
import { Logo } from './Logo';

const NAV_LINKS = [
  {
    label: 'Our Journey',
    href: '#timeline',
    id: 'timeline',
    icon: <Compass className="h-4 w-4" />,
  },
  {
    label: "INNOV8'26",
    href: '#events',
    id: 'events',
    icon: <Sparkles className="h-4 w-4" />,
  },
  {
    label: 'SARASELL',
    href: '#products',
    id: 'products',
    icon: <ShoppingBag className="h-4 w-4" />,
  },
  {
    label: 'Leadership',
    href: '#leadership',
    id: 'leadership',
    icon: <Users className="h-4 w-4" />,
  },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => {
    setMobileOpen(false);
  }, []);

  // Subtle shadow on scroll + active section tracking
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sectionIds = NAV_LINKS.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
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
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-200 ${
          scrolled
            ? 'border-slate-200/90 bg-white/95 shadow-[0_8px_28px_rgba(17,28,67,0.06)] backdrop-blur-md'
            : 'border-slate-200/70 bg-white/90 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
          {/* Left: Official Logo + College / CSBS Identification */}
          <div className="flex items-center gap-3.5">
            <a
              href="#hero"
              className="flex shrink-0 items-center rounded-lg py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4035D8]"
              aria-label="CODEMERCE Home"
            >
              <Logo size="navbar" />
            </a>
            <div className="hidden md:flex items-center gap-3.5">
              <span
                className="h-9 w-px bg-gradient-to-b from-transparent via-slate-300 to-transparent"
                aria-hidden="true"
              />
              <div className="flex flex-col leading-tight">
                <span className="font-display text-sm font-bold tracking-tight text-[#111C43] xl:text-[15px]">
                  Saranathan College of Engineering
                </span>
                <span className="mt-0.5 inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/85 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#079B70]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#079B70]" />
                  <span>Dept. of CSBS</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right: Attractive Pill Navigation Bar (Laptop & Desktop) */}
          <nav
            className="hidden lg:flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-[#F5F7FC] p-1.5 shadow-xs"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all xl:px-5 ${
                    isActive
                      ? 'bg-white text-[#4035D8] shadow-xs ring-1 ring-slate-200/80'
                      : 'text-[#687386] hover:bg-white/75 hover:text-[#111C43]'
                  }`}
                >
                  <span className={isActive ? 'text-[#4035D8]' : 'text-[#687386]/80'}>
                    {link.icon}
                  </span>
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Pill Button */}
          <div className="flex items-center lg:hidden">
            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-slate-200/90 bg-[#F5F7FC] px-3.5 py-2 text-xs font-semibold text-[#111C43] shadow-2xs transition-all hover:border-indigo-200 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4035D8]"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4 text-[#4035D8]" />
              ) : (
                <Menu className="h-4 w-4 text-[#4035D8]" />
              )}
              <span className="hidden min-[360px]:inline font-mono text-[11px]">
                {mobileOpen ? 'Close' : 'Menu'}
              </span>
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
                {/* Drawer Header */}
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <Logo size="drawer" />
                  <button
                    type="button"
                    onClick={closeMenu}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-[#F5F7FC] text-[#687386] transition-colors hover:bg-slate-100 hover:text-[#111C43]"
                    aria-label="Close navigation menu"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Mobile Links */}
                <div className="mt-5">
                  <div className="mb-2.5 px-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#687386]">
                    Explore CODEMERCE
                  </div>
                  <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation Links">
                    {NAV_LINKS.map((link) => {
                      const isActive = activeSection === link.id;
                      return (
                        <a
                          key={link.href}
                          href={link.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleMobileNavClick(link.href);
                          }}
                          className={`flex min-h-[48px] items-center justify-between rounded-2xl border px-3.5 py-2.5 text-sm font-semibold transition-all ${
                            isActive
                              ? 'border-indigo-200 bg-indigo-50/70 text-[#4035D8]'
                              : 'border-slate-100 bg-[#F5F7FC]/75 text-[#111C43] hover:border-slate-200 hover:bg-white'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={`flex h-8 w-8 items-center justify-center rounded-xl ${
                                isActive
                                  ? 'bg-white text-[#4035D8] shadow-2xs'
                                  : 'bg-white text-[#687386] shadow-2xs'
                              }`}
                            >
                              {link.icon}
                            </span>
                            <span>{link.label}</span>
                          </span>
                          <span className="font-mono text-xs text-[#687386]">→</span>
                        </a>
                      );
                    })}
                  </nav>
                </div>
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
