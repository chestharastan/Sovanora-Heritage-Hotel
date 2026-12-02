import React, { useEffect } from 'react';
import { ScrollTrigger, startSmoothScroll } from './utils/motion';
import { BookingProvider } from './context/BookingContext';
import { Navbar } from './components/Navbar';
import { VideoHeroSection } from './components/VideoHeroSection';
import { StorySection } from './components/StorySection';
import { StatementSection } from './components/StatementSection';
import { StaySection } from './components/StaySection';
import { EstateExplorerSection } from './components/EstateExplorerSection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { DiningSection } from './components/DiningSection';
import { GallerySection } from './components/GallerySection';
import { ReservationSection } from './components/ReservationSection';
import { MobileBookingBar } from './components/MobileBookingBar';
import { SectionRail } from './components/SectionRail';
import { Footer } from './components/Footer';

export default function App() {
  useEffect(() => startSmoothScroll(), []);
  // Web fonts change text heights after first paint; re-measure every scroll animation then.
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return (
    <BookingProvider>
      <div className="min-h-screen bg-paper text-teak">
        <a
          href="#reservation"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:shadow"
        >
          Skip to booking
        </a>
        <Navbar />

        <main>
          {/* Scroll-driven arrival film, with the dates/guests bar */}
          <VideoHeroSection />
          {/* One statement, word by word (the page's dealt moment) */}
          <StatementSection />
          {/* What the hotel is, in a few lines */}
          <StorySection />
          {/* Rooms side by side, so they're easy to compare */}
          <StaySection />
          {/* Photo map of the grounds */}
          <EstateExplorerSection />
          {/* Local trips that can be added to a booking */}
          <ExperiencesSection />
          <DiningSection />
          <GallerySection />
          {/* Three-step booking form */}
          <ReservationSection />
        </main>

        <Footer />
        <SectionRail />
        <MobileBookingBar />
      </div>
    </BookingProvider>
  );
}
