import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import GapSection from './components/GapSection';
import HowItWorks from './components/HowItWorks';
import MiddleCTA from './components/MiddleCTA';
import WhatQualifiedMeans from './components/WhatQualifiedMeans';
import WhoItsFor from './components/WhoItsFor';
import About from './components/About';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

/**
 * Haniya Saeed — Med Spa Marketing Funnel Page
 * 
 * 1. Navbar — Full desktop navigation & responsive mobile drawer (no divider line)
 * 2. Hero Section — Video background with dark dusty blue niche strip & prominent positioning statement
 * 3. Services — 4 core treatment marketing offerings
 * 4. The Gap — Oversized title & asymmetrical sequential problem reveal
 * 5. Process — Strict 1-row desktop timeline & alternating mobile sequence
 * 6. Middle CTA — Dual conversion options (Calendly Free Strategy Call + Instagram DM)
 * 7. Who It's For — Creative 3-tier qualification layout
 * 8. About Me — Personal introduction & proportional portrait
 * 9. Final CTA — Focused single Instagram Booking CTA
 * 10. Footer — Clean Instagram-only social footer
 */
export default function App() {
  React.useEffect(() => {
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        target.scrollIntoView({ behavior: 'instant' });
      }
    }
  }, []);

  return (
    <div className="funnel-app-root">
      {/* Navigation */}
      <Navbar />

      {/* Main Funnel Flow */}
      <main>
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. What I Do / Services */}
        <Services />

        {/* 3. The Gap */}
        <GapSection />

        {/* 4. Process */}
        <HowItWorks />

        {/* 5. Middle CTA: Calendly + Instagram */}
        <MiddleCTA />

        {/* 6. What Makes an Appointment Qualified? */}
        <WhatQualifiedMeans />

        {/* 7. Is This the Right Fit? */}
        <WhoItsFor />

        {/* 7. About Me */}
        <About />

        {/* 8. Final Call to Action */}
        <FinalCTA />
      </main>

      {/* 9. Footer */}
      <Footer />
    </div>
  );
}
