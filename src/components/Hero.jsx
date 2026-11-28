import React from 'react';
import { ArrowRight } from 'lucide-react';
import { INSTAGRAM_DM_URL } from '../constants/config';
import actualHeroVideo from '../assets/actual-hero-video.mp4';
import './Hero.css';

export default function Hero() {
  return (
    <header className="hero-section" id="hero">
      {/* Background Container with User's Actual Video fully visible */}
      <div className="hero-video-container" aria-hidden="true">
        <video
          className="hero-video"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={actualHeroVideo} type="video/mp4" />
        </video>
        <div className="hero-overlay-subtle" />
      </div>

      {/* Subtle Ambient Floating Glow Behind Hero Content */}
      <div className="hero-ambient-glow" aria-hidden="true" />

      <div className="container">
        <div className="hero-content">
          {/* Small, Elegant Niche Label */}
          <div className="hero-niche-label">
            FOR ESTABLISHED <span className="hero-niche-highlight">MED SPAS</span> &{' '}
            <span className="hero-niche-highlight">AESTHETIC CLINICS</span>
          </div>

          {/* Main Headline with Subtly Shimmering Accent */}
          <h1 className="hero-headline">
            Turn More Patient Inquiries Into{' '}
            <span className="hero-headline-highlight">Booked Appointments</span>
          </h1>

          {/* Appointment Promise — Bold & Visually Prominent */}
          <p className="hero-promise-text">
            <span className="hero-promise-highlight">10–15 Qualified Patient Appointments in 30 Days</span>
          </p>

          {/* Standalone Editorial Typography Positioning Statement */}
          <div className="hero-positioning-standalone">
            <p className="hero-positioning-text">
              I fix the gap between inquiry and booking.
            </p>
          </div>

          {/* Single Compact & Proportional CTA Button */}
          <div className="hero-cta-wrapper">
            <a
              href={INSTAGRAM_DM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary hero-btn-refined"
              aria-label="Get Started via Instagram Direct Message"
            >
              <span>Get Started</span>
              <ArrowRight size={16} strokeWidth={2.4} />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
