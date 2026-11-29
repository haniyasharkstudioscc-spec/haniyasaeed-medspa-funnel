import React from 'react';
import { ArrowRight } from 'lucide-react';
import { getInstagramBookingUrl } from '../constants/config';
import heroVideo from '../assets/luxury-med-spa-interior.mp4';
import './Hero.css';

export default function Hero() {
  const bookingUrl = getInstagramBookingUrl('Booking');

  return (
    <header className="hero-section" id="hero">
      {/* Background Container with User's Med Spa Interior Video */}
      <div className="hero-video-container" aria-hidden="true">
        <video
          className="hero-video"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="hero-overlay-subtle" />
      </div>

      {/* Ambient Glow for Depth */}
      <div className="hero-ambient-glow" aria-hidden="true" />

      <div className="container">
        <div className="hero-content">
          {/* Small, Clearly Visible Niche Label */}
          <div className="hero-niche-label">
            FOR ESTABLISHED <span className="hero-niche-highlight">MED SPAS</span> &{' '}
            <span className="hero-niche-highlight">AESTHETIC CLINICS</span>
          </div>

          {/* Main Headline */}
          <h1 className="hero-headline">
            Turn More Patient Inquiries Into{' '}
            <span className="hero-headline-highlight">Booked Appointments</span>
          </h1>

          {/* Appointment Promise — Prominent & High Contrast */}
          <p className="hero-promise-text">
            <span className="hero-promise-highlight">10–15 Qualified Patient Appointments in 30 Days</span>
          </p>

          {/* Positioning Statement — Clear, High Contrast & Readable */}
          <div className="hero-positioning-standalone">
            <p className="hero-positioning-text">
              I fix the gap between inquiry and booking.
            </p>
          </div>

          {/* CTA Button: Booking */}
          <div className="hero-cta-wrapper">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary hero-btn-refined"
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
