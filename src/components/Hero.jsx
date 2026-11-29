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
        {/* Subtle, Warm Charcoal/Brown 20-30% Overlay for Natural Interior Visibility */}
        <div className="hero-video-scrim" />
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          {/* 1. Top Niche Label */}
          <span className="hero-kicker">
            FOR ESTABLISHED MED SPAS &amp; AESTHETIC CLINICS
          </span>

          {/* 2. Main Headline — Exactly 2 Balanced Lines on Desktop */}
          <h1 className="hero-headline">
            <span className="hero-headline-line">Turn More Patient Inquiries</span>{' '}
            <span className="hero-headline-line">Into Booked Appointments</span>
          </h1>

          {/* 3. Appointment Promise */}
          <div className="hero-promise">
            10–15 Qualified Patient Appointments in 30 Days
          </div>

          {/* 4. Positioning Statement */}
          <p className="hero-positioning">
            I fix the gap between inquiry and booking.
          </p>

          {/* 5. Booking Button */}
          <div className="hero-cta-box">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-booking-btn"
              aria-label="Book on Instagram"
            >
              <span>Booking</span>
              <ArrowRight size={16} strokeWidth={2.2} />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
