import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { VideoHeroSection } from './components/VideoHeroSection';
import { EstateExplorerSection } from './components/EstateExplorerSection';
import { StorySection } from './components/StorySection';
import { StaySection } from './components/StaySection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { DiningSection } from './components/DiningSection';
import { HighlightsSection } from './components/HighlightsSection';
import { GallerySection } from './components/GallerySection';
import { ReservationSection } from './components/ReservationSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedRoomId, setSelectedRoomId] = useState<string | undefined>(undefined);

  return (
    <div className="min-h-screen bg-[#F4F0E8] text-[#101512]">
      <Navbar />

      <main>
        {/* 01 — Scroll-Controlled Cinematic Video Hero */}
        <VideoHeroSection />

        {/* 02 — Interactive Architectural Estate Explorer (Real Video-Captured Frames) */}
        <EstateExplorerSection />

        {/* 03 — Our Story */}
        <StorySection />

        {/* 04 — The Stay */}
        <StaySection onSelectRoomForReservation={setSelectedRoomId} />

        {/* 05 — Experiences */}
        <ExperiencesSection />

        {/* 06 — Dining: Lotus & Ember */}
        <DiningSection />

        {/* 07 — Hotel Highlights */}
        <HighlightsSection />

        {/* 08 — Photographic Gallery */}
        <GallerySection />

        {/* 09 — Reservation */}
        <ReservationSection preselectedRoomId={selectedRoomId} />
      </main>

      {/* 10 — Minimal Footer */}
      <Footer />
    </div>
  );
}
