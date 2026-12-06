import React, { useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EventTimeline } from './components/EventTimeline';
import { EventLightbox } from './components/EventLightbox';
import { SymposiumTracks } from './components/SymposiumTracks';
import { SarAsellShowcase } from './components/SarAsellShowcase';
import { FintechCalculator } from './components/FintechCalculator';
import { Leadership } from './components/Leadership';
import { Resources } from './components/Resources';
import { Footer } from './components/Footer';
import { JoinModal } from './components/JoinModal';
import { LoadingScreen } from './components/LoadingScreen';
import { CODEMERCE_LOGO_URL, SARANATHAN_CAMPUS_URL } from './components/Logo';
import { useInitialLoader } from './hooks/useInitialLoader';
import { TimelineEvent } from './types';
import { TIMELINE_EVENTS } from './data/events';

export const App: React.FC = () => {
  const [lightboxEvents, setLightboxEvents] = useState<TimelineEvent[]>(TIMELINE_EVENTS);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [joinOpen, setJoinOpen] = useState(false);

  const criticalAssets = useMemo(
    () => [CODEMERCE_LOGO_URL, SARANATHAN_CAMPUS_URL],
    []
  );
  const { isLoading } = useInitialLoader(criticalAssets);

  return (
    <MotionConfig reducedMotion="user">
      <LoadingScreen visible={isLoading} />

      <div className="bg-porcelain-grid min-h-screen overflow-x-hidden text-[#111C43]">
        <Navbar onOpenJoin={() => setJoinOpen(true)} />

        <main>
          <Hero />

          <EventTimeline
            onSelectPhoto={(idx, visible) => {
              setLightboxEvents(visible);
              setLightboxIndex(idx);
            }}
          />

          <SymposiumTracks />

          {/* Student Innovations & Tools */}
          <section id="products" className="scroll-mt-24 bg-[#F5F7FC] py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#079B70]">
                    Campus Products &amp; FinTech Sandbox
                  </span>
                  <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#111C43] sm:text-4xl">
                    Student Innovations &amp; Tools
                  </h2>
                </div>
                <span className="font-mono text-xs font-medium text-[#687386]">
                  Full-Stack Engineering &amp; Financial Modeling
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <SarAsellShowcase />
                <FintechCalculator />
              </div>
            </div>
          </section>

          <Leadership />
          <Resources />
        </main>

        <Footer />

        <EventLightbox
          events={lightboxEvents}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(idx) => setLightboxIndex(idx)}
        />

        <JoinModal open={joinOpen} onClose={() => setJoinOpen(false)} />
      </div>
    </MotionConfig>
  );
};

export default App;
