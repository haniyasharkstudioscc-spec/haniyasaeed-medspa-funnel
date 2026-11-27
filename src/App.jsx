import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import GapSection from './components/GapSection';
import HowItWorks from './components/HowItWorks';
import WhoItsFor from './components/WhoItsFor';
import About from './components/About';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

/**
 * Haniya Saeed — Med Spa Marketing Funnel Page
 * 
 * Architecture (Burgundy & Warm Ivory Dominant):
 * 1. Navbar — Minimal & sticky with transparent-to-ivory transition
 * 2. Hero Section — Actual background video with Burgundy & neutral overlay
 * 3. What I Do — Coordinated editorial cards with subtle 3D tilt
 * 4. The Gap — Simplified 3-point problem layout without repeated CTAs
 * 5. How It Works — Compact horizontal connected timeline
 * 6. Who It's For — "Is This the Right Fit?" qualification layout
 * 7. About Me — Personal introduction featuring actual portrait
 * 8. Final CTA — Cohesive closing section
 * 9. Footer — Clean Burgundy & Dusty Blue footer with Instagram link
 */
export default function App() {
  return (
    <div className="funnel-app-root">
      {/* Navigation */}
      <Navbar />

      {/* Main Flow */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* What I Do */}
        <Services />

        {/* The Inquiry-To-Booking Problem */}
        <GapSection />

        {/* How It Works */}
        <HowItWorks />

        {/* Is This the Right Fit? */}
        <WhoItsFor />

        {/* About Me */}
        <About />

        {/* Final Call to Action */}
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
