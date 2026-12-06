import React, { useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EventTimeline } from './components/EventTimeline';
import { EventLightbox } from './components/EventLightbox';
import { SymposiumTracks } from './components/SymposiumTracks';
import { SarAsellShowcase } from './components/SarAsellShowcase';
import { Leadership } from './components/Leadership';
import { Footer } from './components/Footer';
import { LoadingScreen } from './components/LoadingScreen';
import { CODEMERCE_LOGO_URL, SARANATHAN_CAMPUS_URL } from './components/Logo';
import { useInitialLoader } from './hooks/useInitialLoader';
import { TimelineEvent } from './types';
import { TIMELINE_EVENTS } from './data/events';

export const App: React.FC = () => {
  const [lightboxEvents, setLightboxEvents] = useState<TimelineEvent[]>(TIMELINE_EVENTS);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const criticalAssets = useMemo(
    () => [CODEMERCE_LOGO_URL, SARANATHAN_CAMPUS_URL],
    []
  );
  const { isLoading } = useInitialLoader(criticalAssets);

  return (
    <MotionConfig reducedMotion="user">
      <LoadingScreen visible={isLoading} />

      <div className="bg-porcelain-grid min-h-screen overflow-x-hidden text-[#111C43]">
        <Navbar />

        <main>
          <Hero />

          <EventTimeline
            onSelectPhoto={(idx, visible) => {
              setLightboxEvents(visible);
              setLightboxIndex(idx);
            }}
          />

          <SymposiumTracks />

          {/* Student Innovations & Tools — Featured Product: SARASELL */}
          <section id="products" className="scroll-mt-24 bg-[#F5F7FC] py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-10 max-w-2xl">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#079B70]">
                  CAMPUS PRODUCTS &amp; STUDENT INNOVATION
                </span>
                <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#111C43] sm:text-4xl">
                  Student Innovations &amp; Tools
                </h2>
                <p className="mt-2 text-sm text-[#687386] sm:text-base">
                  Flagship student-built software engineered inside CSBS to solve real campus needs.
                </p>
              </div>

              <SarAsellShowcase />
            </div>
          </section>

          <Leadership />
        </main>

        <Footer />

        <EventLightbox
          events={lightboxEvents}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(idx) => setLightboxIndex(idx)}
        />
      </div>
    </MotionConfig>
  );
};

export default App;
