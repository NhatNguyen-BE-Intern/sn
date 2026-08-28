"use client";

import React, { useState } from "react";
import IntroOverlay from "@/components/IntroOverlay";
import ParticleBackground from "@/components/ParticleBackground";
import HeroSection from "@/components/HeroSection";
import MemoryGallery from "@/components/MemoryGallery";
import GiftBoxSection from "@/components/GiftBoxSection";
import OutroSection from "@/components/OutroSection";

export default function HomePage() {
  const [introOpened, setIntroOpened] = useState(false);

  return (
    <main className="relative min-h-screen selection:bg-pink-400 selection:text-white">
      {/* 1. Fullscreen Intro Overlay (Curtain Reveal) */}
      <IntroOverlay onOpen={() => setIntroOpened(true)} />

      {/* 2. Floating Ambient Particles (Hearts & Petals) */}
      <ParticleBackground />

      {/* 3. Main Page Content */}
      <div className={`transition-opacity duration-1000 ${introOpened ? "opacity-100" : "opacity-90"}`}>
        {/* Hero Section */}
        <HeroSection />

        {/* Polaroid Memory Photo Gallery */}
        <MemoryGallery />

        {/* Interactive 3D Gift Box & Handwritten Letter */}
        <GiftBoxSection />

        {/* Outro & Conclusion */}
        <OutroSection />
      </div>
    </main>
  );
}
