import React from 'react';
import { ArrowRight } from 'lucide-react';
import { getInstagramBookingUrl } from '../constants/config';
import heroVideo from '../assets/luxury-med-spa-interior.mp4';
import './Hero.css';

export default function Hero() {
  const bookingUrl = getInstagramBookingUrl('Booking');

  return (
    <header className="hero-section" id="hero">
      {/* Background Container with Med Spa Interior Video */}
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
        {/* Soft, comfortable dark warm overlay preserving video visibility */}
        <div className="hero-video-scrim" />
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          {/* 1. Top Niche Label with Dark Dusty Blue Highlight Strip — Prominent & Readable */}
          <div className="hero-niche-strip">
            <span className="niche-line">FOR ESTABLISHED MED SPAS</span>{' '}
            <span className="niche-line">&amp; AESTHETIC CLINICS</span>
          </div>

          {/* 2. Main Headline: Bold Modern Sans-Serif with Champagne Accent */}
          <h1 className="hero-headline">
            <span className="hero-headline-line">Turn More Patient Inquiries</span>{' '}
            <span className="hero-headline-line">
              Into <span className="hero-champagne-highlight">Booked Appointments</span>
            </span>
          </h1>

          {/* 3. Appointment Promise — High Contrast, Generous Spacing, Prominently Visible */}
          <div className="hero-promise">
            10–15 Qualified Patient Appointments in 30 Days
          </div>

          {/* 4. Strategic Positioning Statement — Prominent Typographic Headline (Not a Button) */}
          <p className="hero-positioning">
            I fix the gap between <span className="hero-pos-accent">inquiry and booking.</span>
          </p>

          {/* 5. Booking Button in Burgundy (#632B3A) — The Single Primary CTA */}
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
