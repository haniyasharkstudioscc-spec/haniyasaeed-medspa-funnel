import React from 'react';
import { ArrowRight } from 'lucide-react';
import { getInstagramBookingUrl } from '../constants/config';
import heroVideo from '../assets/luxury-med-spa-interior.mp4';
import './Hero.css';

export default function Hero() {
  const bookingUrl = getInstagramBookingUrl('Booking');

  return (
    <header className="hero-section" id="hero">
      {/* Cinematic Med Spa Background Video with Balanced Dark Warm Overlay */}
      <div className="hero-video-wrapper" aria-hidden="true">
        <video
          className="hero-video"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        {/* Soft, Dark Warm Espresso & Charcoal Cinematic Scrim */}
        <div className="hero-cinematic-scrim" />
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          {/* 1. Audience / Niche Kicker */}
          <span className="hero-kicker">
            FOR ESTABLISHED MED SPAS &amp; AESTHETIC CLINICS
          </span>

          {/* 2. Primary Focal Headline */}
          <h1 className="hero-headline">
            Turn More Patient Inquiries
            <br className="hero-br-desktop" /> Into Booked Appointments
          </h1>

          {/* 3. Distinct Core Promise */}
          <div className="hero-promise">
            10–15 Qualified Patient Appointments in 30 Days
          </div>

          {/* 4. Strategic Positioning */}
          <p className="hero-positioning">
            I fix the gap between inquiry and booking.
          </p>

          {/* 5. Refined Premium Booking Action */}
          <div className="hero-cta-box">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-booking-btn"
              aria-label="Book on Instagram"
            >
              <span>Booking</span>
              <ArrowRight size={16} strokeWidth={2.4} />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
