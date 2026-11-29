import React from 'react';
import { getInstagramBookingUrl } from '../constants/config';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './FinalCTA.css';

export default function FinalCTA() {
  const [ctaRef, ctaRevealed] = useScrollReveal(0.12);
  const bookingUrl = getInstagramBookingUrl('Booking');

  return (
    <section className="final-cta-section" id="cta">
      {/* Ambient Glow */}
      <div className="final-cta-ambient-glow" aria-hidden="true" />

      <div className="container">
        <div
          ref={ctaRef}
          className={`final-cta-content reveal-init ${ctaRevealed ? 'reveal-active' : ''}`}
        >
          {/* ONLY this supporting text */}
          <p className="final-cta-supporting">
            DM me 'Booking' on Instagram.
          </p>

          {/* Only ONE button below it */}
          <div className="final-cta-button-container">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-cta-booking"
              aria-label="DM Booking on Instagram"
            >
              Booking
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
