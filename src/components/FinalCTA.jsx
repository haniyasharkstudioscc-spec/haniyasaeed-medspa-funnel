import React from 'react';
import { getInstagramBookingUrl } from '../constants/config';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './FinalCTA.css';

export default function FinalCTA() {
  const [ctaRef, ctaRevealed] = useScrollReveal();
  const bookingUrl = getInstagramBookingUrl('BOOKING');

  return (
    <section className="final-cta-section" id="cta">
      {/* Subtle Ambient Backlight Glow */}
      <div className="final-cta-ambient-glow" aria-hidden="true" />

      <div className="container">
        <div
          ref={ctaRef}
          className={`final-cta-content reveal-init ${ctaRevealed ? 'reveal-active' : ''}`}
        >
          <h2 className="final-cta-heading">
            DM me &ldquo;BOOKING&rdquo; on Instagram.
          </h2>

          <p className="final-cta-supporting">
            Let's talk about turning more patient enquiries into booked consultations.
          </p>

          <div className="final-cta-button-container">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-cta-booking"
              aria-label="DM BOOKING on Instagram"
            >
              DM &ldquo;BOOKING&rdquo; on Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
